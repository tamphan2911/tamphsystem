import assert from "node:assert/strict";
import { statSync } from "node:fs";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  assessmentPlacement,
  courseSequence,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { redeemEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { fintechCapstoneId } from "../apps/web/sites/learn/lib/projectRules";
import { fintechCourseId as id } from "../packages/db/prisma/learning-content/fintech-entrepreneurship/model";
import {
  buildFintechModules,
  provisionFintechDraft,
  releaseFintechCourse,
} from "./provision-fintech-entrepreneurship";

const links = (body: string) =>
  [...body.matchAll(/\]\(((?:https:\/\/|\/course-materials\/)[^ )]+)\)/g)].map(
    (match) => match[1]!,
  );

test("the full FinTech path teaches 150 lessons and all released assessments use the intended scope", () => {
  const modules = buildFintechModules();
  const flattened = modules.flatMap(({ sessions }) => sessions.create);
  assert.equal(modules.length, 8);
  assert.equal(flattened.length, 177);
  assert.equal(new Set(flattened.map(({ id }) => id)).size, flattened.length);
  assert.equal(flattened.at(-1)?.id, fintechCapstoneId);
  const sequence = modules.map(({ id, sessions }) => ({
    id,
    sessions: sessions.create,
  }));
  const placement = assessmentPlacement(sequence);
  assert.equal(placement?.midtermModuleId, id + "-funding");
  assert.equal(placement?.midtermPercent, 70);
  let teaching = 0;
  const assigned = new Map<string, string>();
  for (const module of modules) {
    const rows = module.sessions.create;
    assert.equal(rows[0]?.type, "LESSON_INTRODUCTION");
    const index = rows.findIndex((s) => s.assessmentKind === "SECTION_REVIEW");
    assert.ok(index > 0);
    assert.equal(rows[index - 1]!.type, "LESSON_EXPLORATION");
    for (const text of [rows[index - 1]!.content, rows[index - 1]!.contentVi]) {
      assert.equal(
        readingBlocks(text).filter(({ kind }) => kind === "answer").length,
        3,
      );
    }
    assert.deepEqual(
      rows.map((row) => row.order),
      rows.map((_, i) => i + 1),
    );
    for (const row of rows) {
      assert.ok(row.titleVi && row.content && row.contentVi, row.id);
      const en = links(row.content);
      assert.deepEqual(en, links(row.contentVi), row.id);
      if (row.type === "LESSON_TEXT" || row.type === "LESSON_WORKSHOP")
        teaching++;
      for (const link of new Set(
        en.filter((url) => url.startsWith("/course-materials/")),
      )) {
        assert.ok(
          statSync(new URL("../apps/web/public" + link, import.meta.url)).size >
            0,
        );
        assert.ok(
          !assigned.has(link),
          `Repeated download: ${link}, ${assigned.get(link)}`,
        );
        assigned.set(link, row.id!);
      }
      if (row.assessmentKind) {
        const questions = row.learnBank!.create!.questions!.createMany!.data;
        const expected = { SECTION_REVIEW: 100, MIDTERM: 180, FINAL: 240 }[
          row.assessmentKind
        ];
        assert.ok(Array.isArray(questions));
        assert.equal(questions.length, expected);
      }
    }
  }
  assert.equal(teaching, 150);
});

const url = process.env.FINTECH_RELEASE_TEST_DATABASE_URL;
test(
  "a populated database releases only the owned complete draft and leaves course, enrollment and attempts intact on rerun",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback FinTech rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            assert.equal(await tx.course.count({ where: { id } }), 0);
            assert.equal(await provisionFintechDraft(tx), false);
            assert.equal(await releaseFintechCourse(tx), false);
            const author = await tx.user.create({
              data: {
                email: "fintech-author-release@example.test",
                passwordHash: "unused",
              },
            });
            const learner = await tx.user.create({
              data: {
                email: "fintech-student-release@example.test",
                passwordHash: "unused",
              },
            });
            const manual = await tx.course.create({
              data: {
                id,
                authorId: author.id,
                title: "Instructor-owned draft",
              },
            });
            assert.equal(await provisionFintechDraft(tx, author.id), false);
            assert.equal(await releaseFintechCourse(tx), false);
            assert.deepEqual(
              await tx.course.findUnique({ where: { id } }),
              manual,
            );
            await tx.course.delete({ where: { id } });
            assert.equal(await provisionFintechDraft(tx, author.id), true);
            assert.equal(
              await tx.learnEnrollmentCode.count({ where: { courseId: id } }),
              0,
            );
            const first = (await courseSequence(tx, id))[0]!.sessions[1]!;
            await tx.session.update({
              where: { id: first.id },
              data: { order: 999 },
            });
            assert.equal(await releaseFintechCourse(tx), false);
            const edited = await tx.session.update({
              where: { id: first.id },
              data: {
                order: first.order,
                content: "Instructor amendment to preserve.",
              },
            });
            assert.equal(await releaseFintechCourse(tx), true);
            assert.equal(
              (await tx.course.findUniqueOrThrow({ where: { id } }))
                .isPublished,
              true,
            );
            const code = await tx.learnEnrollmentCode.findFirstOrThrow({
              where: { courseId: id },
            });
            await redeemEnrollmentCode(tx, learner.id, id, code.code);
            const enrollment = await tx.enrollment.findFirstOrThrow({
              where: { courseId: id, userId: learner.id },
            });
            const progress = await tx.learnSessionProgress.create({
              data: {
                userId: learner.id,
                sessionId: first.id,
                readingSeconds: 90,
              },
            });
            const exam = await tx.learnExercise.findFirstOrThrow({
              where: { session: { id: id + "-midterm" } },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                userId: learner.id,
                exerciseId: exam.id,
                deadlineAt: new Date(Date.now() + 60_000),
                questions: [{ id: "frozen" }],
                answers: { frozen: 1 },
              },
            });
            assert.equal(await provisionFintechDraft(tx, author.id), false);
            assert.equal(await releaseFintechCourse(tx), false);
            assert.equal(
              await tx.learnEnrollmentCode.count({ where: { courseId: id } }),
              1,
            );
            assert.deepEqual(
              await tx.session.findUnique({ where: { id: first.id } }),
              edited,
            );
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: enrollment.id } }),
              enrollment,
            );
            assert.deepEqual(
              await tx.learnSessionProgress.findUnique({
                where: {
                  userId_sessionId: { userId: learner.id, sessionId: first.id },
                },
              }),
              progress,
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
