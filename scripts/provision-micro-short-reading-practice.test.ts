import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import {
  addMicroReadingPractice,
  microShortReadingPractice,
} from "../packages/db/prisma/learning-content/microeconomics/short-reading-practice";
import { provisionMicroShortReadingPractice } from "./provision-micro-short-reading-practice";

const courseId = "microeconomics";

test("microeconomics tasks and solutions are separate and the calculations reconcile", () => {
  for (const exercise of Object.values(microShortReadingPractice)) {
    for (const lang of [0, 1] as const) {
      const original = "Worked story and [a graph](/some/figure).";
      const before = exercise.removeHeading
        ? `${original}\n\n## ${exercise.removeHeading[lang]}\n\nOld answer.`
        : original;
      const blocks = readingBlocks(
        addMicroReadingPractice(before, exercise, lang),
      );
      assert.equal(blocks.length, 2);
      assert.ok(blocks[0]?.content.startsWith(original));
      assert.ok(blocks[0]?.content.includes(exercise.practice[0][lang]));
      assert.ok(!blocks[0]?.content.includes("Old answer."));
      assert.equal(blocks[1]?.kind, "answer");
      assert.equal(blocks[1]?.content.trim(), exercise.practice[1][lang]);
    }
  }
  const hourlyNet = [90, 65, 35].map((benefit) => benefit - 70);
  assert.deepEqual(
    hourlyNet.map((_, i) =>
      hourlyNet.slice(0, i + 1).reduce((a, b) => a + b, 0),
    ),
    [20, 15, -20],
  );
  const missedGain = 0.5 * (24 - 12) * (14 - 5);
  assert.equal(missedGain, 54);
  assert.equal(missedGain * 100 * 1000, 5_400_000);
  assert.deepEqual(
    [7 * 100 - 600 - 300, -300, 5 * 100 - 600 - 300],
    [-200, -300, -400],
  );
  assert.equal(14 - 12 - 1, 1);
});

const url = process.env.MICRO_SHORT_READING_TEST_DATABASE_URL;
test(
  "all four readings and workshop are provisioned without changing checks or edited content",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = Error("Micro reading practice rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const id = `${courseId}-review-external-cost`;
            const sessions = () =>
              tx.session.findMany({
                where: { module: { courseId } },
                orderBy: { id: "asc" },
                include: { learnExercise: true },
              });
            const before = await sessions();
            const edited = before.find((r) => r.id === id)!;
            await tx.session.update({
              where: { id },
              data: { contentVi: edited.contentVi + "\n\nNội dung riêng." },
            });
            assert.equal(await provisionMicroShortReadingPractice(tx), 3);
            assert.equal(await provisionMicroShortReadingPractice(tx), 0);
            assert.ok(
              (
                await tx.session.findUnique({ where: { id } })
              )?.contentVi?.endsWith("Nội dung riêng."),
            );
            await tx.session.update({
              where: { id },
              data: { contentVi: edited.contentVi },
            });
            assert.equal(await provisionMicroShortReadingPractice(tx), 1);
            const after = await sessions();
            assert.equal(after.length, before.length);
            for (const [i, row] of after.entries()) {
              const prev = before[i]!;
              const exercise =
                microShortReadingPractice[row.id.slice(courseId.length + 1)];
              assert.deepEqual(
                row,
                exercise
                  ? {
                      ...prev,
                      content: addMicroReadingPractice(
                        prev.content!,
                        exercise,
                        0,
                      ),
                      contentVi: addMicroReadingPractice(
                        prev.contentVi!,
                        exercise,
                        1,
                      ),
                    }
                  : prev,
              );
            }
            await validateCourseAssessments(tx, courseId);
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
