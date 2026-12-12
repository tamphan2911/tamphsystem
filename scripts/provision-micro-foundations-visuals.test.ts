import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { economicsModels } from "../apps/web/sites/learn/lib/economicsModels";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { microFoundationsFigures as figures } from "../packages/db/prisma/learning-content/microeconomics/foundations-figures";
import {
  provisionMicroFoundationsDepth,
  microFoundationsModule,
} from "./provision-micro-foundations-depth";
import { provisionMicroFoundationsVisuals } from "./provision-micro-foundations-visuals";

test("flows, bundle classifications, marginal values and frontier comparisons agree with their visuals", () => {
  const exchange = figures["micro-foundation-circular-flow"].markets;
  assert.deepEqual(
    exchange.map(({ payment }) => payment),
    ["right", "left"],
  );
  const models = economicsModels;
  const income = models["foundation-budget-income"];
  assert.deepEqual(
    income.referencePoints.map(({ at }) => 30 * at[0] + 10 * at[1]),
    [100, 120, 130],
  );
  assert.deepEqual(
    income.sample(180).values.map(([, v]) => v),
    [6, 18, 3],
  );
  assert.deepEqual(income.sample(120).curves[0]?.slice(1), [12, -3]);
  assert.deepEqual(
    models["foundation-budget-price"].sample(20).values.map(([, v]) => v),
    [6, 12, 2],
  );
  const technology = models["foundation-frontier-technology"];
  assert.deepEqual(technology.sample(10).point, [6, 8]);
  assert.deepEqual(technology.sample(20).point, [6, 14]);
  assert.equal(technology.sample(20).values[0]?.[1], 20);
  const chart =
    figures["micro-foundation-marginal-chart"].panels[0].plot.frames[0]!;
  const cost = chart.lines![0]!.points[0]![1];
  assert.deepEqual(
    chart.rects!.map((bar) => bar[3] - cost),
    [37, 16, 0, -16],
  );
});

const url = process.env.MICRO_FOUNDATION_VISUAL_TEST_DATABASE_URL;
test(
  "deploys all visuals in their intended bilingual lesson and preserves existing assessment content",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = Error("Microeconomics visual rehearsal");
    try {
      await assert.rejects(
        db.$transaction(async (tx) => {
          await provisionMicroFoundationsDepth(tx);
          const lessons = () =>
            tx.session.findMany({
              where: { moduleId: microFoundationsModule },
              orderBy: { id: "asc" },
            });
          const before = await lessons();
          const edited = before.find(({ id }) => id.endsWith("-systems"))!;
          await tx.session.update({
            where: { id: edited.id },
            data: { contentVi: edited.contentVi + "\n\nGhi chú riêng." },
          });
          assert.equal(await provisionMicroFoundationsVisuals(tx), 7);
          assert.ok(
            (
              await tx.session.findUniqueOrThrow({ where: { id: edited.id } })
            ).contentVi?.endsWith("Ghi chú riêng."),
          );
          await tx.session.update({
            where: { id: edited.id },
            data: { contentVi: edited.contentVi },
          });
          assert.equal(await provisionMicroFoundationsVisuals(tx), 1);
          assert.equal(await provisionMicroFoundationsVisuals(tx), 0);
          const after = await lessons();
          const assigned = new Map(
            Object.entries(figures).map(([key, visual]) => [
              visual.target.id,
              `::reading-figure ${key}`,
            ]),
          );
          assert.equal(after.length, before.length);
          for (const [i, row] of after.entries()) {
            const prev = before[i]!;
            assert.deepEqual(
              {
                ...row,
                content: prev.content,
                contentVi: prev.contentVi,
                estimatedMinutes: prev.estimatedMinutes,
              },
              prev,
            );
            for (const field of ["content", "contentVi"] as const) {
              const blocks = readingBlocks(row[field]);
              const figure = assigned.get(row.id);
              if (figure)
                assert.equal(
                  blocks.filter(
                    (b) => b.kind === "directive" && b.content === figure,
                  ).length,
                  1,
                );
              for (const answer of readingBlocks(prev[field]).filter(
                (b) => b.kind === "answer",
              ))
                assert.ok(
                  blocks.some(
                    (b) => b.kind === "answer" && b.content === answer.content,
                  ),
                );
            }
          }
          const labs = after.flatMap(({ content }) =>
            readingBlocks(content)
              .filter(
                (b) =>
                  b.kind === "directive" &&
                  b.content.startsWith("::economics-lab foundation-"),
              )
              .map((b) => b.content),
          );
          assert.equal(labs.length, 3);
          throw rollback;
        }),
        (error) => error === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
