import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { economicsModelKey } from "../apps/web/sites/learn/lib/economicsModels";
import { readingFigure } from "../packages/db/prisma/learning-content/lesson-figures";
import { macroTextbookReadings } from "../packages/db/prisma/learning-content/macroeconomics/textbook-depth";
import {
  deepenMacroTextbookReading,
  keyFor,
} from "../packages/db/prisma/learning-content/macroeconomics/textbook-reading-depth-model";
import { provisionMacroTextbookVisuals } from "./provision-macroeconomics-textbook-visuals";

test("bilingual theory precedes worked examples and the cited text and PDF remain available", () => {
  for (const [key, plan] of Object.entries(macroTextbookReadings))
    for (const lang of [0, 1] as const) {
      const heading = lang ? "Đọc trong giáo trình" : "Read in the textbook";
      const source = "[Assigned chapter](https://example.test/read)";
      const body = deepenMacroTextbookReading(
        key,
        `Prior text\n\n## ${heading}\n\n${source}`,
        plan,
        lang,
      );
      const text = plan.sections.at(-1)![1][lang];
      assert.ok(
        body.indexOf(text) >= 0 &&
          body.indexOf(text) < body.indexOf(plan.worked[lang]),
        key,
      );
      assert.ok(body.includes(source), key);
      assert.equal(
        readingBlocks(body).filter((b) => b.kind === "answer").length,
        1,
        key,
      );
      assert.ok(body.includes(`::reading-figure ${keyFor(key)}`), key);
      assert.deepEqual(readingFigure(keyFor(key))?.target, {
        id: `macroeconomics-1-${key}`,
      });
      if (plan.lab) assert.ok(economicsModelKey(plan.lab), key);
      if (plan.excerpt)
        assert.equal(
          readFileSync(
            `apps/web/public/course-materials/further-reading/${plan.excerpt}.pdf`,
          )
            .subarray(0, 5)
            .toString(),
          "%PDF-",
        );
    }
});

const url = process.env.MACRO_TEXTBOOK_VISUAL_DB;
test(
  "exact stock content is deepened once, instructor edits are kept, and assessment paths are unchanged",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = Error("Rollback rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const courseId = "macroeconomics-1";
            const query = () =>
              tx.session.findMany({
                where: { module: { courseId } },
                orderBy: { id: "asc" },
                include: { learnExercise: true },
              });
            const before = await query();
            const ids = new Set(
              Object.keys(macroTextbookReadings).map(
                (key) => courseId + "-" + key,
              ),
            );
            const edited = before.find((row) => ids.has(row.id))!;
            await tx.session.update({
              where: { id: edited.id },
              data: { contentVi: edited.contentVi + "\n\nGhi chú riêng." },
            });
            assert.equal(await provisionMacroTextbookVisuals(tx), ids.size - 1);
            assert.ok(
              (
                await tx.session.findUniqueOrThrow({ where: { id: edited.id } })
              ).contentVi?.endsWith("Ghi chú riêng."),
            );
            await tx.session.update({
              where: { id: edited.id },
              data: { contentVi: edited.contentVi },
            });
            assert.equal(await provisionMacroTextbookVisuals(tx), 1);
            assert.equal(await provisionMacroTextbookVisuals(tx), 0);
            const after = await query();
            assert.equal(before.length, after.length);
            for (const [i, row] of after.entries()) {
              const prior = before[i]!;
              if (!ids.has(row.id)) assert.deepEqual(row, prior);
              else {
                assert.deepEqual(row, {
                  ...prior,
                  content: row.content,
                  contentVi: row.contentVi,
                });
                for (const field of ["content", "contentVi"] as const) {
                  assert.ok(
                    row[field]!.length > 1.5 * prior[field]!.length,
                    row.id,
                  );
                  for (const link of prior[field]!.matchAll(
                    /\]\((https:\/\/[^)]+)\)/g,
                  ))
                    assert.ok(row[field]!.includes(link[1]!), row.id);
                }
              }
            }
            await validateCourseAssessments(tx, courseId);
            throw rollback;
          },
          { timeout: 30000 },
        ),
        (err) => err === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
