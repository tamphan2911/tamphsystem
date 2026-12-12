import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import {
  economicsModels,
  economicsModelKey,
} from "../apps/web/sites/learn/lib/economicsModels";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { readingFigure } from "../packages/db/prisma/learning-content/lesson-figures";
import { expandChapterReading } from "../packages/db/prisma/learning-content/microeconomics/textbook-visual-model";
import {
  microChapterDepth,
  provisionMicroChapterVisuals,
} from "./provision-micro-chapter-visuals";

test("revised theoretical readings put explanations before the assigned visual and unseen practice", () => {
  assert.deepEqual(
    [
      ...new Set(
        Object.keys(microChapterDepth).map((key) => key.split("-textbook-")[0]),
      ),
    ],
    [
      "markets",
      "consumer",
      "production",
      "costs",
      "competition",
      "monopoly",
      "imperfect",
      "factors",
      "review",
    ],
  );
  assert.equal(Object.keys(microChapterDepth).length, 20);
  for (const [key, plan] of Object.entries(microChapterDepth)) {
    for (const lang of [0, 1] as const) {
      const heading = lang
        ? "## Đọc trong giáo trình"
        : "## Read in the textbook";
      const source = "[Original passage](https://example.test/)";
      const content = expandChapterReading(
        `Earlier theory.\n\n${heading}\n\n${source}`,
        plan,
        lang,
      );
      assert.ok(content.includes(source), key);
      assert.ok(
        content.indexOf(plan.theory.at(-1)![1][lang]) <
          content.indexOf(plan.illustration[lang]),
        key,
      );
      const blocks = readingBlocks(content);
      const figures = blocks.filter(
        (b) =>
          b.kind === "directive" && b.content.startsWith("::reading-figure"),
      );
      assert.equal(figures.length, 1, key);
      for (const figure of figures)
        assert.deepEqual(readingFigure(figure.content.split(" ")[1]!)?.target, {
          id: "microeconomics-" + key,
        });
      for (const block of blocks.filter((b) =>
        b.content.startsWith("::economics-lab"),
      ))
        assert.ok(economicsModelKey(block.content.split(" ")[1]!), key);
      assert.equal(blocks.filter((b) => b.kind === "answer").length, 1);
    }
  }
  const supply = economicsModels["chapter-demand-shift"];
  assert.deepEqual(supply.sample(40).point, [24, 8]);
  assert.deepEqual(supply.sample(52).point, [32, 10]);
  assert.deepEqual(supply.sample(40).curves[1], supply.sample(52).curves[1]);
});

test("the price-taking graph distinguishes a loss under operation from shutdown", () => {
  const { sample } = economicsModels["chapter-price-taker"];
  const values = (price: number) => sample(price).values.map(([, v]) => v);
  assert.deepEqual(values(1), [0, -8, -8]);
  assert.deepEqual(values(2), [0, -8, -8]);
  assert.deepEqual(values(5), [3, -3.5, -8]);
  assert.deepEqual(values(6), [4, 0, -8]);
  assert.deepEqual(sample(5).curves[1], sample(6).curves[1]);
  assert.deepEqual(economicsModels.monopoly.sample(30).point, [30, 60]);
});

const url = process.env.MICRO_CHAPTER_VISUAL_TEST_DATABASE_URL;
test(
  "the live-shaped update changes only the stock bilingual theory sessions",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = Error("Micro chapter rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const courseId = "microeconomics";
            const list = () =>
              tx.session.findMany({
                where: { module: { courseId } },
                orderBy: { id: "asc" },
                include: { learnExercise: true },
              });
            const before = await list();
            const ids = new Set(
              Object.keys(microChapterDepth).map((k) => `${courseId}-${k}`),
            );
            const custom = before.find((row) => ids.has(row.id))!;
            await tx.session.update({
              where: { id: custom.id },
              data: { contentVi: custom.contentVi + "\n\nGhi chú riêng." },
            });
            assert.equal(await provisionMicroChapterVisuals(tx), ids.size - 1);
            assert.ok(
              (
                await tx.session.findUniqueOrThrow({ where: { id: custom.id } })
              ).contentVi?.endsWith("Ghi chú riêng."),
            );
            await tx.session.update({
              where: { id: custom.id },
              data: { contentVi: custom.contentVi },
            });
            assert.equal(await provisionMicroChapterVisuals(tx), 1);
            assert.equal(await provisionMicroChapterVisuals(tx), 0);
            const after = await list();
            assert.equal(after.length, before.length);
            for (const [i, row] of after.entries()) {
              const old = before[i]!;
              if (!ids.has(row.id)) assert.deepEqual(row, old);
              else
                for (const field of ["content", "contentVi"] as const) {
                  assert.ok(row[field]!.length > old[field]!.length);
                  for (const match of old[field]!.matchAll(
                    /\]\((https?:\/\/[^)]+)\)/g,
                  ))
                    assert.ok(row[field]!.includes(match[1]!), row.id);
                }
            }
            await validateCourseAssessments(tx, courseId);
            throw rollback;
          },
          { timeout: 30000 },
        ),
        (e) => e === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
