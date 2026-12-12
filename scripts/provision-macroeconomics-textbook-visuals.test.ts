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
  extendInheritedMacroReading,
  macroInheritedDepth,
} from "../packages/db/prisma/learning-content/macroeconomics/inherited-depth-extensions";
import {
  deepenMacroTextbookReading,
  keyFor,
} from "../packages/db/prisma/learning-content/macroeconomics/textbook-reading-depth-model";
import {
  provisionMacroCaseDepth,
  provisionMacroTextbookVisuals,
} from "./provision-macroeconomics-textbook-visuals";
import {
  extendMacroCase,
  macroCaseDepth,
} from "../packages/db/prisma/learning-content/macroeconomics/case-depth";

test("bilingual theory precedes worked examples and the cited text and PDF remain available", () => {
  assert.equal(Object.keys(macroTextbookReadings).length, 27);
  assert.equal(Object.keys(macroInheritedDepth).length, 48);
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

test("inherited lessons preserve their worked text, links and figures after the new concept explanation", () => {
  for (const [key, plan] of Object.entries(macroInheritedDepth))
    for (const lang of [0, 1] as const) {
      const old =
        "Worked calculation.\n\n[Source](https://example.test/)\n\n::reading-figure original";
      const body = extendInheritedMacroReading(key, old, lang);
      assert.ok(body.indexOf(plan.theory[lang]) < body.indexOf(old), key);
      assert.ok(body.includes(old), key);
      assert.equal(
        readingBlocks(body).filter((b) => b.kind === "answer").length,
        1,
        key,
      );
      assert.deepEqual(readingFigure(`macro-inherited-depth-${key}`)?.target, {
        id: `macroeconomics-1-${key}`,
      });
    }
});

test("the CPI lesson moves its existing theory ahead of the worked example and keeps both", () => {
  for (const lang of [0, 1] as const) {
    const key = "measurement-prices";
    const marker = macroInheritedDepth[key]!.theoryMarker![lang];
    const body = extendInheritedMacroReading(
      key,
      `Prior example\n\n${marker}\n\nExisting theory and source.`,
      lang,
    );
    assert.ok(
      body.indexOf("Existing theory and source.") <
        body.indexOf("Prior example"),
    );
    assert.ok(!body.includes(marker));
  }
});

const url = process.env.MACRO_TEXTBOOK_VISUAL_DB;
test("case theory and figures precede the original tasks in both languages", () => {
  for (const key of Object.keys(
    macroCaseDepth,
  ) as (keyof typeof macroCaseDepth)[])
    for (const lang of [0, 1] as const) {
      const original =
        "Task data\n\n::reading-answer\n\nWorked answer\n\n::end-reading-answer";
      const body = extendMacroCase(key, original, lang);
      assert.ok(body.endsWith(original));
      assert.ok(
        body.indexOf(macroCaseDepth[key].concept[lang]) <
          body.indexOf(original),
      );
      assert.deepEqual(readingFigure(`macro-case-depth-${key}`)?.target, {
        id: `macroeconomics-1-${key}-quarterly-policy-case-v1`,
      });
    }
});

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
            const candidates = [
              ...Object.keys(macroTextbookReadings),
              ...Object.keys(macroInheritedDepth),
            ];
            const ids = new Set(candidates.map((key) => courseId + "-" + key));
            const pending = before.filter(
              (row) =>
                ids.has(row.id) &&
                !row.content?.includes("::reading-figure macro-depth-") &&
                !row.content?.includes(
                  "::reading-figure macro-inherited-depth-",
                ),
            );
            const pendingCases = before.filter(
              (row) =>
                row.id.endsWith("-quarterly-policy-case-v1") &&
                !row.content?.includes("::reading-figure macro-case-depth-"),
            );
            assert.ok(
              pending.length || pendingCases.length,
              "Use a fixture with stock lessons for this pass.",
            );
            const pendingIds = new Set(pending.map((row) => row.id));
            const edited = pending[0] ?? pendingCases[0]!;
            await tx.session.update({
              where: { id: edited.id },
              data: { contentVi: edited.contentVi + "\n\nGhi chú riêng." },
            });
            assert.equal(
              await provisionMacroTextbookVisuals(tx),
              pending.length - (pending.length ? 1 : 0),
            );
            assert.equal(
              await provisionMacroCaseDepth(tx),
              pendingCases.length - (pending.length ? 0 : 1),
            );
            assert.ok(
              (
                await tx.session.findUniqueOrThrow({ where: { id: edited.id } })
              ).contentVi?.endsWith("Ghi chú riêng."),
            );
            await tx.session.update({
              where: { id: edited.id },
              data: { contentVi: edited.contentVi },
            });
            assert.equal(
              await provisionMacroTextbookVisuals(tx),
              pending.length ? 1 : 0,
            );
            assert.equal(
              await provisionMacroCaseDepth(tx),
              pending.length ? 0 : 1,
            );
            assert.equal(await provisionMacroTextbookVisuals(tx), 0);
            assert.equal(await provisionMacroCaseDepth(tx), 0);
            const after = await query();
            assert.equal(before.length, after.length);
            for (const [i, row] of after.entries()) {
              const prior = before[i]!;
              if (pendingCases.some((candidate) => candidate.id === row.id)) {
                assert.deepEqual(row, {
                  ...prior,
                  content: row.content,
                  contentVi: row.contentVi,
                });
                assert.ok(row.content?.endsWith(prior.content!));
                assert.ok(row.contentVi?.endsWith(prior.contentVi!));
              } else if (!pendingIds.has(row.id)) assert.deepEqual(row, prior);
              else {
                assert.deepEqual(row, {
                  ...prior,
                  content: row.content,
                  contentVi: row.contentVi,
                });
                for (const field of ["content", "contentVi"] as const) {
                  const key = row.id.slice(courseId.length + 1);
                  const minimum = macroInheritedDepth[key]
                    ? prior[field]!.length + 440
                    : 1.5 * prior[field]!.length;
                  assert.ok(row[field]!.length > minimum, row.id);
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
