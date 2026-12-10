import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  copyFile,
  mkdtemp,
  readFile,
  rm,
  stat,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  assessmentPlacement,
  courseSequence,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { redeemEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import {
  drawQuestions,
  validRules,
  type BankQuestion,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { webDesignCapstoneId } from "../apps/web/sites/learn/lib/projectRules";
import { restoreFiles } from "../packages/db/prisma/learning-content/web-design-and-security/defensive-lessons";
import { webCourseId as id } from "../packages/db/prisma/learning-content/web-design-and-security/model";
import {
  buildWebDesignModules,
  provisionWebDesignDraft,
  releaseWebDesignCourse,
} from "./provision-web-design";

test("Web Design checks real release order, localized resources and ten fresh forms for each assessment", async () => {
  const modules = buildWebDesignModules();
  const placement = assessmentPlacement(
    modules.map(({ id, sessions }) => ({ id, sessions: sessions.create })),
  )!;
  assert.deepEqual(
    placement.midtermScope,
    ["internet", "design", "html", "css", "javascript"].map(
      (key) => id + "-" + key,
    ),
  );
  assert.equal(placement.finalModuleId, id + "-defense");
  assert.equal(modules.at(-1)?.sessions.create.at(-1)?.id, webDesignCapstoneId);
  let exams = 0;
  for (const {
    sessions: { create: rows },
  } of modules) {
    assert.equal(rows[0]?.type, "LESSON_INTRODUCTION");
    const review = rows.findIndex(
      (row) => row.assessmentKind === "SECTION_REVIEW",
    );
    assert.equal(rows[review - 1]?.type, "LESSON_EXPLORATION");
    for (const body of [rows[review - 1]?.content, rows[review - 1]?.contentVi])
      assert.equal(
        readingBlocks(body).filter(({ kind }) => kind === "answer").length,
        3,
      );
    for (const [index, row] of rows.entries()) {
      assert.equal(row.order, index + 1);
      assert.ok(row.content && row.contentVi && row.titleVi, row.id);
      for (const [, path] of (row.content + "\n" + row.contentVi).matchAll(
        /\]\((\/course-materials\/[^ )]+)\)/g,
      ))
        assert.ok(
          (await stat(new URL("../apps/web/public" + path, import.meta.url)))
            .size > 0,
          path,
        );
      if (!row.assessmentKind) continue;
      exams++;
      const { blueprint } = row.learnExercise!.create!;
      assert.ok(validRules(blueprint));
      const pool = row.learnBank!.create!.questions!.createMany!
        .data as BankQuestion[];
      assert.ok(Array.isArray(pool));
      const seen = new Set<string>();
      for (let attempt = 0; attempt < 10; attempt++) {
        const drawn = drawQuestions(blueprint, pool, seen, (items) => items);
        assert.equal(
          drawn.length,
          blueprint.reduce((sum, rule) => sum + rule.count, 0),
        );
        for (const question of drawn) {
          assert.ok(question.vi?.prompt && !seen.has(question.id), row.id);
          seen.add(question.id);
        }
      }
    }
  }
  assert.equal(exams, 10);
});

test("both localized restore checkers verify real input changes without modifying the baseline", async () => {
  const root = new URL(
    "../apps/web/public/course-materials/practice/web-design-and-security/",
    import.meta.url,
  );
  const work = await mkdtemp(join(tmpdir(), "lms-web-restore-"));
  try {
    for (const locale of ["en", "vi"] as const) {
      const [approval, candidate, snapshot, checker] = restoreFiles(locale);
      for (const file of [approval, candidate, snapshot])
        await copyFile(new URL(file, root), join(work, file));
      await copyFile(new URL(checker, root), join(work, "verify.mjs"));
      const check = (file: string, status: number) => {
        const result = spawnSync(
          process.execPath,
          ["verify.mjs", approval, file],
          { cwd: work, encoding: "utf8" },
        );
        assert.equal(result.status, status, result.stderr);
        return result.stdout ? JSON.parse(result.stdout) : null;
      };
      assert.deepEqual(check(candidate, 1), {
        decision: "HOLD",
        revisionMatches: false,
        missingOrChanged: ["help-desk"],
        unexpected: [],
      });
      const original = await readFile(join(work, snapshot), "utf8");
      const restored = JSON.parse(original);
      const pass = {
        decision: "PASS",
        revisionMatches: true,
        missingOrChanged: [],
        unexpected: [],
      };
      await copyFile(join(work, snapshot), join(work, "restored.json"));
      assert.deepEqual(check("restored.json", 0), pass);
      const row = restored.services.find(
        (service: { id: string }) => service.id === "help-desk",
      );
      row.room = "B7";
      await writeFile(join(work, "restored.json"), JSON.stringify(restored));
      assert.deepEqual(check("restored.json", 1), {
        ...pass,
        decision: "HOLD",
        missingOrChanged: ["help-desk"],
      });
      restored.services.push(row);
      await writeFile(join(work, "restored.json"), JSON.stringify(restored));
      assert.equal(check("restored.json", 2), null);
      assert.equal(await readFile(join(work, snapshot), "utf8"), original);
    }
  } finally {
    await rm(work, { recursive: true, force: true });
  }
});

const url = process.env.WEB_DESIGN_RELEASE_TEST_DATABASE_URL;
test(
  "populated rehearsal releases the owned complete course, enrolls and preserves the frozen midterm on rerun",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback Web Design rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            assert.equal(await tx.course.count({ where: { id } }), 0);
            assert.equal(await releaseWebDesignCourse(tx), false);
            assert.equal(await provisionWebDesignDraft(tx), false);
            const author = await tx.user.create({
              data: {
                email: "web-design-author@example.test",
                passwordHash: "not-a-login",
              },
            });
            const student = await tx.user.create({
              data: {
                email: "web-design-student@example.test",
                passwordHash: "not-a-login",
              },
            });
            assert.equal(await provisionWebDesignDraft(tx, author.id), true);
            const intro = (await courseSequence(tx, id))[0]!.sessions[0]!;
            await tx.session.update({
              where: { id: intro.id },
              data: { order: 0 },
            });
            assert.equal(await releaseWebDesignCourse(tx), false);
            await tx.session.update({
              where: { id: intro.id },
              data: { order: 1, contentVi: "Ghi chú giảng viên." },
            });
            assert.equal(await releaseWebDesignCourse(tx), true);
            const { code } = await tx.learnEnrollmentCode.findFirstOrThrow({
              where: { courseId: id },
            });
            await redeemEnrollmentCode(tx, student.id, id, code);
            const enrollment = await tx.enrollment.findFirstOrThrow({
              where: { userId: student.id, courseId: id },
            });
            const exam = await tx.learnExercise.findUniqueOrThrow({
              where: { sessionId: id + "-midterm" },
            });
            const bank = await tx.learnTestBank.findUniqueOrThrow({
              where: { sessionId: id + "-midterm" },
              include: { questions: true },
            });
            assert.ok(validRules(exam.blueprint));
            const questions = drawQuestions(
              exam.blueprint,
              bank.questions as BankQuestion[],
              new Set(),
              (items) => items,
            );
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: exam.id,
                userId: student.id,
                questions,
                deadlineAt: new Date(Date.now() + 600_000),
              },
            });
            assert.equal(await provisionWebDesignDraft(tx, author.id), false);
            assert.equal(await releaseWebDesignCourse(tx), false);
            assert.equal(
              (await tx.session.findUniqueOrThrow({ where: { id: intro.id } }))
                .contentVi,
              "Ghi chú giảng viên.",
            );
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: enrollment.id } }),
              enrollment,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: attempt.id },
              }),
              attempt,
            );
            throw rollback;
          },
          { timeout: 30_000 },
        ),
        (error) => error === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
