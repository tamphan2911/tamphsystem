import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  beginnerPythonCourseId,
  beginnerPythonModules,
} from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";
import {
  addPythonFoundation,
  pythonFoundations,
} from "../packages/db/prisma/learning-content/python-finance-lessons/theory-foundations";
import { provisionBeginnerPythonTheory } from "./provision-beginner-python-theory";

const pythonBlocks = (body: string) =>
  [...body.matchAll(/^\x60{3}python\n([\s\S]*?)^\x60{3}$/gm)].map(
    (match) => match[1],
  );

test("every foundation leads with an explanation, mechanism, limits and a precise passage", () => {
  for (const key of beginnerPythonModules) {
    for (const lang of [0, 1] as const) {
      const original =
        "## Existing example\n\n\x60\x60\x60python\nprint(1)\n\x60\x60\x60";
      const content = addPythonFoundation(key, original, lang);
      const headings = lang
        ? [
            "Định nghĩa và phạm vi",
            "Cơ chế hoạt động",
            "Khi nào nên dùng và cần lưu ý gì",
            "Đọc trước khi xem ví dụ",
          ]
        : [
            "Definition and scope",
            "How it works",
            "When it helps and what to watch for",
            "Read before the example",
          ];
      let previous = -1;
      for (const heading of headings) {
        const offset = content.indexOf("## " + heading);
        assert(offset > previous, key + ": " + heading);
        previous = offset;
      }
      assert.equal(content.split(pythonFoundations[key].source).length, 2);
      assert(
        content.indexOf(pythonFoundations[key].source) <
          content.indexOf(original),
      );
      assert(content.endsWith(original));
      assert.deepEqual(pythonBlocks(content), pythonBlocks(original));
    }
  }
});

const url = process.env.LEARN_PYTHON_THEORY_DATABASE_URL;
test(
  "stock openings are updated in place; edited text, progress and attempts survive",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1", "Use local PostgreSQL");
    const db = new PrismaClient({ datasourceUrl: url });
    class Rollback extends Error {}
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const course = await tx.course.findUniqueOrThrow({
              where: { id: beginnerPythonCourseId },
              include: {
                modules: {
                  orderBy: { order: "asc" },
                  include: {
                    sessions: {
                      orderBy: [{ order: "asc" }, { id: "asc" }],
                      include: { learnExercise: true },
                    },
                  },
                },
              },
            });
            assert.equal(course.modules.length, beginnerPythonModules.length);
            const first = course.modules[0]!.sessions[1]!;
            const review = course.modules[0]!.sessions.find(
              ({ assessmentKind }) => assessmentKind === "SECTION_REVIEW",
            );
            assert(review?.learnExercise);
            assert(
              !first.content!.includes("## Definition and scope"),
              "Run against the pre-rollout fixture",
            );
            const student = await tx.user.create({
              data: {
                email: "theory-student@example.test",
                passwordHash: "not-a-login",
              },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                userId: student.id,
                sessionId: first.id,
                courseId: course.id,
                method: "READING_TIME",
              },
            });
            const enrollment = await tx.enrollment.create({
              data: {
                userId: student.id,
                courseId: course.id,
                progressPercentage: 7,
              },
            });
            const progress = await tx.learnSessionProgress.create({
              data: {
                userId: student.id,
                sessionId: first.id,
                readingSeconds: 321,
              },
            });
            const frozen = await tx.learnExerciseAttempt.create({
              data: {
                userId: student.id,
                exerciseId: review.learnExercise.id,
                deadlineAt: new Date("2027-01-01T12:00Z"),
                questions: [{ id: "frozen", prompt: "Frozen item" }],
                answers: { frozen: "1" },
              },
            });
            const edited = course.modules.at(-1)!.sessions[1]!;
            await tx.session.update({
              where: { id: edited.id },
              data: { contentVi: "Giảng viên giữ bản giải thích riêng." },
            });
            assert.equal(await provisionBeginnerPythonTheory(tx), 7);
            assert.equal(await provisionBeginnerPythonTheory(tx), 0);
            const rows = await tx.session.findMany({
              where: { module: { courseId: course.id } },
              include: { learnExercise: true },
            });
            const byId = new Map(rows.map((row) => [row.id, row]));
            const original = course.modules.flatMap((m) => m.sessions);
            assert.equal(rows.length, original.length);
            for (const row of original) {
              const actual = byId.get(row.id)!;
              const { content, contentVi, ...unchanged } = row;
              const {
                content: newContent,
                contentVi: newVi,
                ...actualRest
              } = actual;
              assert.deepEqual(actualRest, unchanged);
              if (row.id === edited.id) {
                assert.equal(newContent, content);
                assert.equal(newVi, "Giảng viên giữ bản giải thích riêng.");
              } else if (newContent !== content) {
                assert(newContent!.endsWith(content!));
                assert(newVi!.endsWith(contentVi!));
                assert.deepEqual(
                  pythonBlocks(newContent!),
                  pythonBlocks(content!),
                );
                assert.deepEqual(
                  pythonBlocks(newVi!),
                  pythonBlocks(contentVi!),
                );
              } else {
                assert.equal(newVi, contentVi);
              }
            }
            // Restore the stock pair to exercise the eighth path in the same rollback fixture.
            await tx.session.update({
              where: { id: edited.id },
              data: { contentVi: edited.contentVi },
            });
            assert.equal(await provisionBeginnerPythonTheory(tx), 1);
            assert.equal(await provisionBeginnerPythonTheory(tx), 0);
            const opening = byId.get(first.id)!;
            const code = pythonBlocks(opening.content!)[0]!;
            const result = spawnSync(
              process.env.PYTHON_BIN ?? "python",
              ["-c", code],
              { encoding: "utf8", timeout: 6000 },
            );
            assert.equal(
              result.status,
              0,
              result.error?.message ?? result.stderr,
            );
            assert.equal(result.stdout.trim(), "1350");
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { id: completion.id },
              }),
              completion,
            );
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: enrollment.id } }),
              enrollment,
            );
            assert.deepEqual(
              await tx.learnSessionProgress.findUnique({
                where: {
                  userId_sessionId: { userId: student.id, sessionId: first.id },
                },
              }),
              progress,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: frozen.id },
              }),
              frozen,
            );
            throw new Rollback();
          },
          { timeout: 20_000 },
        ),
        Rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
