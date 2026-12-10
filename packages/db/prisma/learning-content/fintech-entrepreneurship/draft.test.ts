import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { readCompletionCheck } from "../../../../../apps/web/sites/learn/lib/completionRules";
import { ecosystem } from "./ecosystem";
import { funding } from "./funding";
import { credit } from "./credit";
import { fintechPractice } from "./model";
import { economics } from "./economics";
import { monitoring } from "./monitoring";
import { ecosystemReviewDraft } from "./ecosystem-review";
import { fintechDraft } from "./draft";

const lessons = fintechDraft.flatMap(({ lessons }) => lessons);

test("the draft starts in all eight sections of the course map", () => {
  assert.deepEqual(
    fintechDraft.map(({ key }) => key),
    [
      "ecosystem",
      "competition",
      "discovery",
      "canvas",
      "economics",
      "funding",
      "underwriting",
      "risk",
    ],
  );
  assert.ok(fintechDraft.every(({ lessons }) => lessons.length >= 1));
});

test("draft review questions keep bilingual choices aligned without reusing quick-check prompts", () => {
  assert.equal(ecosystemReviewDraft.questions.length, 8);
  for (const question of ecosystemReviewDraft.questions) {
    assert.ok(question.promptVi && question.definitionVi);
    assert.ok(
      lessons.every(
        (lesson) => lesson.completionCheck?.prompt !== question.prompt,
      ),
    );
    if ("correct" in question.definition && "correct" in question.definitionVi)
      assert.deepEqual(
        question.definition.correct,
        question.definitionVi.correct,
      );
  }
});

test("opening lessons teach a foundation, give a distinct transfer task and hide the solution in both languages", () => {
  assert.equal(new Set(lessons.map(({ key }) => key)).size, lessons.length);
  for (const lesson of lessons) {
    const check = readCompletionCheck(lesson.completionCheck);
    assert.ok(check?.explanation && check.explanationVi, lesson.key);
    assert.equal(check.options.length, 3);
    assert.equal(new Set(check.optionsVi).size, 3);
    for (const [lang, body] of [lesson.content, lesson.contentVi].entries()) {
      const headings = lang
        ? [
            "## Khái niệm",
            "## Cơ chế",
            "## Ví dụ có lời giải",
            "## Tự luyện tập",
          ]
        : [
            "## Concept",
            "## How it works",
            "## Worked example",
            "## Try it yourself",
          ];
      let previous = -1;
      for (const heading of [
        ...headings,
        "::reading-answer",
        "::end-reading-answer",
      ]) {
        const next = body.indexOf(heading);
        assert.ok(next > previous, `${lesson.key} ${heading}`);
        previous = next;
      }
    }
  }
});

test("the spreadsheet case reproduces the bilingual answers from the published fixture", () => {
  const filename = `${fintechPractice}/merchant-payout-events.csv`;
  const file = readFileSync(
    new URL(`../../../../../apps/web/public${filename}`, import.meta.url),
    "utf8",
  );
  const [, ...raw] = file.trim().split(/\r?\n/);
  // The fixture contains only unquoted IDs, codes, dates and integer amounts.
  const rows = raw.map((line) => line.split(","));
  const sum = (event: string) =>
    rows
      .filter(([, , type]) => type === event)
      .reduce((value, row) => value + Number(row[4]), 0);
  assert.equal(sum("approved"), 450_000);
  assert.equal(sum("merchant_payout"), 316_800);
  assert.deepEqual(
    rows
      .filter(([, , type]) =>
        ["payout_pending", "reversed_before_payout", "declined"].includes(
          type!,
        ),
      )
      .map(([id]) => id),
    ["P02", "P03", "P05"],
  );
  assert.match(ecosystem[1]!.content, /450,000 VND[\s\S]+316,800 VND/);
  assert.match(ecosystem[1]!.contentVi, /450\.000 đồng[\s\S]+316\.800 đồng/);
  assert.ok(ecosystem[1]!.content.includes(filename));
  assert.ok(ecosystem[1]!.contentVi.includes(filename));
});

test("ownership, break-even and credit practice amounts are internally consistent", () => {
  assert.deepEqual(
    [0.75 * 0.75, 0.25 * 0.75, 3 / (9 + 3)].map((v) => v * 100),
    [56.25, 18.75, 25],
  );
  assert.match(funding[0]!.content, /56\.25% \+ 18\.75% \+ 25% = 100%/);
  assert.equal(Math.ceil(13_000_000 / (180_000 - 60_000)), 109);
  assert.equal(109 * 120_000 - 13_000_000, 80_000);
  assert.equal(108 * 120_000 - 13_000_000, -40_000);
  assert.match(
    economics[0]!.contentVi,
    /dư 80\.000 đồng[\s\S]+thiếu 40\.000 đồng/,
  );
  const base = 50_000_000 * 0.02 * 0.3;
  const stress = 50_000_000 * 0.05 * 0.45;
  assert.deepEqual(
    [base, stress, stress - base],
    [300_000, 1_125_000, 825_000],
  );
  assert.match(
    credit[0]!.content,
    /300,000 VND[\s\S]+1,125,000 VND, up 825,000 VND/,
  );
});

test("monitoring uses the original roster for bounds, not the observed case count", () => {
  const [cohort, resolved, late] = [25, 20, 3];
  const rates = [
    late / resolved,
    resolved / cohort,
    late / cohort,
    (late + cohort - resolved) / cohort,
  ];
  assert.deepEqual(
    rates.map((v) => v * 100),
    [15, 80, 12, 32],
  );
  assert.match(monitoring[0]!.contentVi, /15%[\s\S]+80%[\s\S]+12%[\s\S]+32%/);
});
