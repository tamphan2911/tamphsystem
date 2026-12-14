import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { buildVietnamMarketUnits } from "./provision-vietnam-securities-markets";
import {
  marketDepthRelease,
  reviseMarketDepthBody,
} from "./provision-vietnam-market-depth";
import {
  qualityPass,
  applyQualityAddition,
} from "./provision-learn-quality-pass";
import {
  marketPdf,
  marketReadings,
  vietnamMarketCourseId as id,
} from "../packages/db/prisma/learning-content/vietnam-securities-markets/reference";

const first = qualityPass[id] as Record<
  string,
  Parameters<typeof applyQualityAddition>[1]
>;
const initial = buildVietnamMarketUnits().flatMap(
  ({ sessions }) =>
    (sessions?.create as {
      id: string;
      type: string;
      assessmentKind?: string;
      content: string;
      contentVi: string;
    }[]) ?? [],
);

test("the two releases cover the 35 market teaching sessions without touching nine assessments", () => {
  assert.equal(initial.length, 44);
  assert.equal(Object.keys(marketDepthRelease).length, 23);
  assert.ok(
    Object.keys(marketDepthRelease).every((key) => !Object.hasOwn(first, key)),
  );
  for (const row of initial) {
    const key = row.id.slice(id.length + 1);
    for (const lang of [0, 1] as const) {
      const base = lang ? row.contentVi : row.content;
      const before = first[key]
        ? applyQualityAddition(base, first[key], lang)
        : base;
      const saved = before + "\n\nAn instructor remark.";
      const next = reviseMarketDepthBody(row.id, saved, lang);
      assert.equal(next, reviseMarketDepthBody(row.id, next, lang), row.id);
      assert.ok(next.includes("An instructor remark."), row.id);
      if (row.assessmentKind) {
        assert.equal(next, saved);
        assert.ok(!first[key]);
        continue;
      }
      assert.ok(first[key] || Object.hasOwn(marketDepthRelease, key), row.id);
      const blocks = readingBlocks(next);
      if (row.type === "LESSON_INTRODUCTION") {
        assert.match(
          next,
          /\/course-materials\/further-reading\/vietnam-market-oecd-/,
        );
      } else {
        assert.ok(
          blocks.some(({ kind }) => kind === "answer"),
          row.id,
        );
        assert.ok(
          next.includes("| ---") || row.type === "LESSON_WORKSHOP",
          row.id,
        );
      }
      if (row.type === "LESSON_WORKSHOP")
        assert.equal(blocks.filter(({ kind }) => kind === "answer").length, 2);
      if (key === "trading-priority")
        assert.equal(
          blocks.filter(({ content }) => content === "::vietnam-order-book")
            .length,
          1,
        );
    }
  }
  for (const key of Object.keys(
    marketReadings,
  ) as (keyof typeof marketReadings)[])
    assert.ok(existsSync("apps/web/public" + marketPdf(key)));
});

test("historical law wording is upgraded narrowly and the future law isn't presented as already in force", () => {
  const previous =
    "The course uses consolidated Law text 24, (2015).\n\nThe instructor kept this note.";
  const next = reviseMarketDepthBody(id + "-regulation-hierarchy", previous, 0);
  assert.match(next, /102\/VBHN-VPQH/);
  assert.match(next, /Law 26\/2026\/QH16.*1 March 2027/);
  assert.match(next, /The instructor kept this note/);
  assert.doesNotMatch(next, /consolidated Law text 24/);
});
