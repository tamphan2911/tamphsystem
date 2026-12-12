import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { readingFigure } from "../packages/db/prisma/learning-content/lesson-figures";
import {
  microOpeningBody,
  microOpeningId,
} from "../packages/db/prisma/learning-content/microeconomics/section-opening-model";
import { microOpeningPlans } from "../packages/db/prisma/learning-content/microeconomics/section-openings";
import {
  provisionMicroSectionOpenings,
  stockMicroOpenings,
} from "./provision-micro-section-openings";

test("each opening teaches before the example and links every assigned PDF in both languages", () => {
  const keys = Object.keys(microOpeningPlans);
  assert.equal(keys.length, 10);
  for (const [key, plan] of Object.entries(microOpeningPlans)) {
    for (const lang of [0, 1] as const) {
      const body = microOpeningBody(key, plan, lang);
      const conceptsEnd = body.indexOf(plan.theory.at(-1)![1][lang]);
      assert.ok(
        conceptsEnd > 0 && conceptsEnd < body.indexOf(plan.example[lang]),
        key,
      );
      const blocks = readingBlocks(body);
      assert.equal(blocks[0]?.kind, "text", key);
      assert.equal(blocks.filter((b) => b.kind === "answer").length, 1, key);
      const figures = blocks.filter(({ kind }) => kind === "directive");
      assert.equal(figures.length, "exampleFigure" in plan ? 2 : 1, key);
      for (const { content } of figures)
        assert.deepEqual(
          readingFigure(content.split(" ")[1]!)?.target,
          { id: microOpeningId(key) },
          key,
        );
      assert.deepEqual(
        Array.from(
          body.matchAll(
            /\]\(\/course-materials\/further-reading\/([a-z-]+)\.pdf\)/g,
          ),
          (m) => m[1],
        ),
        plan.reading,
        key,
      );
      for (const pdf of plan.reading) {
        const data = readFileSync(
          `apps/web/public/course-materials/further-reading/${pdf}.pdf`,
        );
        assert.equal(data.subarray(0, 5).toString(), "%PDF-", pdf);
      }
    }
  }
});

const url = process.env.MICRO_OPENINGS_TEST_DATABASE_URL;
test(
  "a populated update touches only stock first sessions, preserving edits and assessment state",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = Error("Micro openings rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const list = () =>
              tx.session.findMany({
                where: { module: { courseId: "microeconomics" } },
                orderBy: { id: "asc" },
                include: { learnExercise: true },
              });
            const before = await list();
            const editedId = microOpeningId("markets");
            const reorderedId = microOpeningId("costs");
            const edited = before.find(({ id }) => id === editedId)!;
            const reordered = before.find(({ id }) => id === reorderedId)!;
            assert.ok(edited && reordered);
            await tx.session.update({
              where: { id: editedId },
              data: {
                contentVi: `${edited.contentVi}\n\nGhi chú của giảng viên.`,
              },
            });
            await tx.session.update({
              where: { id: reorderedId },
              data: { order: 500 },
            });
            assert.equal(await provisionMicroSectionOpenings(tx), 8);
            assert.ok(
              (
                await tx.session.findUniqueOrThrow({ where: { id: editedId } })
              ).contentVi?.endsWith("Ghi chú của giảng viên."),
            );
            await tx.session.update({
              where: { id: editedId },
              data: { contentVi: edited.contentVi },
            });
            await tx.session.update({
              where: { id: reorderedId },
              data: { order: reordered.order },
            });
            assert.equal(await provisionMicroSectionOpenings(tx), 2);
            assert.equal(await provisionMicroSectionOpenings(tx), 0);
            const after = await list();
            assert.equal(after.length, before.length);
            for (const [i, row] of after.entries()) {
              const old = before[i]!;
              if (old.type !== "LESSON_INTRODUCTION")
                assert.deepEqual(row, old);
              else {
                const key = old.moduleId.slice(
                  "microeconomics-".length,
                ) as keyof typeof microOpeningPlans;
                assert.ok(
                  stockMicroOpenings(key).some(
                    (stock) =>
                      stock.content === old.content &&
                      stock.contentVi === old.contentVi,
                  ),
                  row.id,
                );
                assert.deepEqual(row, {
                  ...old,
                  title: microOpeningPlans[key].title[0],
                  titleVi: microOpeningPlans[key].title[1],
                  content: microOpeningBody(key, microOpeningPlans[key], 0),
                  contentVi: microOpeningBody(key, microOpeningPlans[key], 1),
                  estimatedMinutes: 12,
                });
              }
            }
            await validateCourseAssessments(tx, "microeconomics");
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
