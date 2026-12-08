import assert from "node:assert/strict";
import { test } from "node:test";
import { renameReadingSectionHeadings } from "../../../../scripts/provision-reading-headings";
import { studioReading, studioVariationHeading } from "./studios/model";
import { studyLabCatalog } from "./studios";
import { expandReading } from "./reading-depth";
import { pythonDepth } from "./reading-practice/depth-python";
import type { ReadingRow } from "./structured-readings";

function row(id: string, content: string, contentVi: string): ReadingRow {
  const courseId = id.startsWith("macroeconomics")
    ? "macroeconomics-1"
    : "financial-software-python";
  return {
    id,
    title: "Lesson",
    content,
    contentVi,
    module: {
      id: courseId + "-module",
      order: 1,
      course: { id: courseId, title: courseId },
    },
  };
}

test("lesson migration replaces vague headings with bilingual topic labels and leaves the source intact", () => {
  const id =
    "financial-software-python-python-uel-finance-python-python-reading";
  const backticks = "\x60\x60\x60";
  const unchanged = [
    backticks + "text",
    "## What changes?",
    "## Điều gì thay đổi?",
    backticks,
    "::reading-answer",
    "## What changes?",
    "::end-reading-answer",
    "## Instructor title",
    "Keep this paragraph.",
  ].join("\r\n\r\n");
  const lesson = row(
    id,
    "## What changes?\r\n\r\n" + unchanged,
    "## Điều gì thay đổi?\r\n\r\n" + unchanged,
  );
  const en = renameReadingSectionHeadings(lesson, 0);
  const vi = renameReadingSectionHeadings(lesson, 1);
  assert.equal(en, "## Fee rates and net proceeds\r\n\r\n" + unchanged);
  assert.equal(vi, "## Tỷ lệ phí và số tiền ròng\r\n\r\n" + unchanged);
  assert.equal(renameReadingSectionHeadings({ ...lesson, content: en }, 0), en);
});

test("limitations and the approved macro comparison have different headings", () => {
  const lesson = row(
    "financial-software-python-panels-pooled-fixed-concept",
    "## What changes?\n\nCaveat.",
    "## Điều gì thay đổi?\n\nGiới hạn.",
  );
  assert.match(
    renameReadingSectionHeadings(lesson, 0)!,
    /^## Limits and exceptions/m,
  );
  assert.match(
    renameReadingSectionHeadings(lesson, 1)!,
    /^## Giới hạn và ngoại lệ/m,
  );
  const sample = row(
    "macroeconomics-1-expenditure-multiplier",
    "## What is changing?\n\n## What changes if households save more?",
    "## Đại lượng nào thay đổi?\n\n## Nếu hộ gia đình tiết kiệm nhiều hơn thì sao?",
  );
  assert.equal(
    renameReadingSectionHeadings(sample, 0),
    "## Planned spending and equilibrium\n\n## Higher saving, a smaller multiplier",
  );
  assert.equal(
    renameReadingSectionHeadings(sample, 1),
    "## Chi tiêu dự kiến và cân bằng\n\n## Tiết kiệm nhiều hơn, số nhân nhỏ hơn",
  );
});

test("studio generation names the changed input when exactly one varies", () => {
  const studio = studyLabCatalog.find(
    ({ id }) => id === "ledger-signed-balances",
  )!;
  const other = { ...studio, id: "sample-ledger-without-authored-heading" };
  assert.deepEqual(studioVariationHeading(other), [
    "Scenario comparison: Payment",
    "So sánh tình huống: Khoản chi",
  ]);
  assert.match(studioReading(other, 0), /^## Scenario comparison: Payment$/m);
  assert.match(
    studioReading(studio, 1),
    /^## Khoản chi lớn hơn và thấu chi tạm thời$/m,
  );
});

test("a later expansion recognizes the tailored title as the same section", () => {
  const id = "financial-software-python-python-environment-concept";
  const body = [
    "## Concept and context",
    "Intro",
    "## How it works",
    "Method",
    "## Worked example",
    "Case",
    "## Hidden state and mismatched environments",
    "Keep this text.",
    "## Try it yourself",
    "Exercise",
  ].join("\n\n");
  const next = expandReading(body, pythonDepth[id], 0);
  assert.match(
    next,
    /## Hidden state and mismatched environments[\s\S]+## Try it yourself/,
  );
  assert.doesNotMatch(next, /^## A different case$/m);
});
