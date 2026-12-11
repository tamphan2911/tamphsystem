import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { companionPath } from "../packages/db/prisma/learning-content/coding-companions";
import {
  notebookReadingBody,
  readingNotebook,
} from "../packages/db/prisma/learning-content/python-finance-lessons/notebook-reading";
import { beginnerPythonCourseId as courseId } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";
import {
  foundationReadings,
  provisionBeginnerPythonFoundationsNotebooks,
} from "./provision-beginner-python-foundations-notebooks";

test("52 localized notebooks execute and their solution links are separated from the task", () => {
  assert.equal(Object.keys(foundationReadings).length, 13);
  for (const [key, reading] of Object.entries(foundationReadings)) {
    for (const lang of [0, 1] as const) {
      const body = notebookReadingBody(reading, key, lang);
      const blocks = readingBlocks(body);
      assert(body.includes(reading.source));
      assert.equal(blocks.filter((block) => block.kind === "answer").length, 1);
      assert.equal(
        blocks.some(
          (block) =>
            block.kind === "directive" &&
            block.content === "::reading-figure python-fee-boundaries",
        ),
        key === "control-tiered-rules",
      );
      for (const solution of [false, true]) {
        const path = companionPath(readingNotebook(key), lang, solution);
        assert.deepEqual(
          blocks
            .filter((block) => block.content.includes(path))
            .map((block) => block.kind),
          [solution ? "answer" : "text"],
          path,
        );
        const { nbformat, cells } = JSON.parse(
          readFileSync("apps/web/public" + path, "utf8"),
        ) as {
          nbformat: number;
          cells: { cell_type: string; source: string }[];
        };
        assert.equal(nbformat, 4);
        assert(cells[0]?.source.includes(reading.title[lang]));
        const code = cells
          .filter((cell) => cell.cell_type === "code")
          .map((cell) => cell.source);
        assert.deepEqual(code, [
          reading.worked.code,
          solution ? reading.answer.code : reading.starterCode,
        ]);
        const run = spawnSync(
          process.env.PYTHON_BIN ?? "python",
          ["-X", "utf8", "-c", code.join("\n\n")],
          {
            encoding: "utf8",
            timeout: 6000,
          },
        );
        assert.equal(run.status, 0, path + ": " + (run.stderr || run.error));
        assert.equal(
          run.stdout.trimEnd().replaceAll("\r\n", "\n"),
          solution
            ? reading.worked.result + "\n" + reading.answer.result
            : reading.worked.result,
          path,
        );
      }
    }
  }
});

const dbUrl = process.env.LEARN_INTRO_FOUNDATIONS_NOTEBOOKS_DATABASE_URL;
test(
  "updates original lessons and quiz introductions while preserving edits and learner history",
  { skip: !dbUrl },
  async () => {
    const target = new URL(dbUrl!);
    assert.equal(target.hostname, "127.0.0.1");
    assert.match(target.pathname, /^\/intro_python_.*review$/);
    const db = new PrismaClient({ datasourceUrl: dbUrl });
    const rollback = new Error("rollback foundation notebook rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const sessions = () =>
              tx.session.findMany({
                where: { module: { courseId } },
                orderBy: { id: "asc" },
                include: { learnExercise: true },
              });
            const before = await sessions();
            assert.equal(before.length, 188);
            const reading = before.find(
              ({ id }) => id === "python-finance-strings-string-positions",
            )!;
            const quiz = before.find(
              ({ title }) => title === "Conditions and loops exercise",
            )!;
            const student = await tx.user.create({
              data: {
                email: "intro-foundations-review@example.invalid",
                passwordHash: "fixture",
              },
            });
            const enrollment = await tx.enrollment.create({
              data: { courseId, userId: student.id, progressPercentage: 17 },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                sessionId: reading.id,
                courseId,
                userId: student.id,
                method: "READING_CHECK",
              },
            });
            const exerciseId = quiz.learnExercise!.id;
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId,
                userId: student.id,
                deadlineAt: new Date("2027-05-02Z"),
                questions: [{ id: "saved" }],
              },
            });
            await tx.session.update({
              where: { id: reading.id },
              data: { contentVi: "Nội dung riêng của lớp." },
            });
            await tx.session.update({
              where: { id: quiz.id },
              data: { contentVi: "Hướng dẫn riêng của lớp." },
            });
            assert.deepEqual(
              await provisionBeginnerPythonFoundationsNotebooks(tx),
              { readings: 12, orientations: 7 },
            );
            const edited = await sessions();
            assert.equal(
              edited.find(({ id }) => id === reading.id)?.contentVi,
              "Nội dung riêng của lớp.",
            );
            assert.equal(
              edited.find(({ id }) => id === quiz.id)?.contentVi,
              "Hướng dẫn riêng của lớp.",
            );
            await tx.session.update({
              where: { id: reading.id },
              data: { contentVi: reading.contentVi },
            });
            await tx.session.update({
              where: { id: quiz.id },
              data: { contentVi: quiz.contentVi },
            });
            assert.deepEqual(
              await provisionBeginnerPythonFoundationsNotebooks(tx),
              { readings: 1, orientations: 1 },
            );
            assert.deepEqual(
              await provisionBeginnerPythonFoundationsNotebooks(tx),
              { readings: 0, orientations: 0 },
            );
            const after = await sessions();
            assert.equal(after.length, before.length);
            let revised = 0;
            for (const [
              i,
              { content, contentVi, ...fields },
            ] of after.entries()) {
              const prior = before[i]!;
              assert.deepEqual(
                {
                  ...fields,
                  content: prior.content,
                  contentVi: prior.contentVi,
                },
                prior,
              );
              if (content === prior.content) continue;
              revised++;
              assert.notEqual(contentVi, prior.contentVi);
              if (fields.type === "EXERCISE_QUIZ") {
                assert(content?.startsWith("## Timed practice\n"));
                assert(
                  contentVi?.startsWith("## Luyện tập có giới hạn thời gian\n"),
                );
              } else {
                for (const relativeId of content!.matchAll(
                  /\]\(\/courses\/introduction-to-python-in-finance\/sessions\/([^\)]+)\)/g,
                ))
                  assert(
                    before.some(({ id }) => id === relativeId[1]),
                    relativeId[1],
                  );
              }
            }
            assert.equal(revised, 21);
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: enrollment.id } }),
              enrollment,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { id: completion.id },
              }),
              completion,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: attempt.id },
              }),
              attempt,
            );
            throw rollback;
          },
          { timeout: 30000 },
        ),
        (error) => error === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
