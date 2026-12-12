import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import {
  addMacroReadingPractice,
  macroShortReadingPractice,
} from "../packages/db/prisma/learning-content/macroeconomics/short-reading-practice";
import { provisionMacroShortReadingPractice } from "./provision-macro-short-reading-practice";

const courseId = "macroeconomics-1";
const prefix = courseId + "-";
const ids = Object.keys(macroShortReadingPractice).map((key) => prefix + key);

test("macro practice follows an existing explanation and uses a collapsed solution", () => {
  for (const exercise of Object.values(macroShortReadingPractice)) {
    for (const lang of [0, 1] as const) {
      const before = lang ? "## Khái niệm\n\nNội dung." : "## Concept\n\nText.";
      const blocks = readingBlocks(
        addMacroReadingPractice(before, exercise, lang),
      );
      assert.equal(blocks.length, 2);
      assert.equal(blocks[0]?.kind, "text");
      assert.ok(blocks[0]?.content.startsWith(before));
      assert.ok(blocks[0]?.content.includes(exercise.practice[0][lang]));
      assert.equal(blocks[1]?.kind, "answer");
      assert.equal(blocks[1]?.content.trim(), exercise.practice[1][lang]);
    }
  }
});

test("fresh indicator, saving, fiscal and IS–LM answers agree with their stated inputs", () => {
  const percentChange = (before: number, after: number) =>
    (100 * (after - before)) / before;
  const unemployment = (labor: number, employed: number) =>
    (100 * (labor - employed)) / labor;
  assert.equal(percentChange(200, 206), 3);
  assert.equal(percentChange(120, 126), 5);
  assert.equal(unemployment(100, 91) - unemployment(100, 90), -1);
  assert.equal(unemployment(105, 98).toFixed(2), "6.67");
  const equilibrium = (baseConsumption: number, investment: number) =>
    (baseConsumption + investment) / (1 - 0.75);
  assert.deepEqual(
    [equilibrium(30, 20), equilibrium(20, 20), equilibrium(20, 30)],
    [200, 160, 200],
  );
  assert.equal(200 - (20 + 0.75 * 200), 30);
  assert.equal(25 * 0.6, 15);
  const fixedBalances = (340 + 20 * 8) / (1 + 20 * 0.05);
  const fixedRate = 340 - 20 * 4;
  assert.deepEqual(
    [fixedBalances, 0.05 * fixedBalances - 8, fixedRate],
    [250, 4.5, 260],
  );
});

const url = process.env.MACRO_SHORT_READING_TEST_DATABASE_URL;
test(
  "only extends the matching readings and keeps instructor edits and grading",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = Error("Macro reading practice rehearsal");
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
            const custom = before.find((row) => row.id === ids[0])!;
            await tx.session.update({
              where: { id: custom.id },
              data: { contentVi: custom.contentVi + "\n\nGhi chú riêng." },
            });
            assert.equal(
              await provisionMacroShortReadingPractice(tx),
              ids.length - 1,
            );
            assert.equal(await provisionMacroShortReadingPractice(tx), 0);
            const kept = await tx.session.findUnique({
              where: { id: custom.id },
            });
            assert.ok(kept?.contentVi?.endsWith("Ghi chú riêng."));
            await tx.session.update({
              where: { id: custom.id },
              data: { contentVi: custom.contentVi },
            });
            assert.equal(await provisionMacroShortReadingPractice(tx), 1);
            const after = await sessions();
            assert.equal(after.length, before.length);
            for (const [i, row] of after.entries()) {
              const old = before[i]!;
              const exercise =
                macroShortReadingPractice[row.id.slice(prefix.length)];
              assert.deepEqual(
                row,
                exercise
                  ? {
                      ...old,
                      content: addMacroReadingPractice(
                        old.content!,
                        exercise,
                        0,
                      ),
                      contentVi: addMacroReadingPractice(
                        old.contentVi!,
                        exercise,
                        1,
                      ),
                    }
                  : old,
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
