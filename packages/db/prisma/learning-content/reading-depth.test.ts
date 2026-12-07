import assert from "node:assert/strict";
import { test } from "node:test";
import { readingBlocks } from "../../../../apps/web/sites/learn/lib/readingBlocks";
import { readingExpansions } from "../../../../scripts/provision-reading-depth";
import { expandReading, readingProseWordCount } from "./reading-depth";
import { readingHeadings } from "./reading-structure";
import { editedErrorCostReading } from "./reading-practice/depth-models";

const fence = [
  "\x60\x60\x60python",
  'print("original")',
  "# ## Worked example",
  "\x60\x60\x60",
].join("\n");

test("the skipped reading can keep all saved writing and exact code under the worked example", () => {
  const edits = [
    "How does the result change if just the third input is reduced?",
    "Kết quả đổi ra sao nếu chỉ giảm đầu vào thứ ba?",
  ];
  for (const lang of [0, 1] as const) {
    const source = [edits[lang], fence, "https://example.com/source"].join(
      "\n\n",
    );
    const body = expandReading(
      source,
      readingExpansions[editedErrorCostReading]!,
      lang,
      "worked",
    );
    for (const heading of Object.values(readingHeadings))
      assert(body.includes("## " + heading[lang]));
    assert(
      body.indexOf(source) > body.indexOf("## " + readingHeadings.worked[lang]),
    );
    assert(
      body.indexOf(source) <
        body.indexOf("## " + readingHeadings.variation[lang]),
    );
    assert.equal(
      readingBlocks(body).filter((block) => block.kind === "answer").length,
      1,
    );
  }
});

test("expanding an existing reading fills gaps without rewriting original lines, figures, or references", () => {
  const original = [
    "# Private draft title",
    "## Concept and context",
    "Keep this instructor wording.",
    "## Worked example",
    fence,
    "::reading-figure research-balance-distribution",
    "## Try it yourself",
    "An existing question.",
    "::reading-answer",
    "An existing explanation.",
    "::end-reading-answer",
    "Further reading: [Source](https://example.com/reading).",
  ].join("\n\n");
  const addition =
    readingExpansions["research-methods-finance-banking-analysis-summarize"]!;
  const next = expandReading(original, addition, 0);
  const lines = next.split("\n");
  let cursor = 0;
  for (const line of original.split("\n")) {
    const index = lines.indexOf(line, cursor);
    assert(index >= cursor, "Modified or dropped: " + line);
    cursor = index + 1;
  }
  assert(next.indexOf("## How it works") < next.indexOf("## Worked example"));
  assert(
    next.indexOf("### Transfer exercise") < next.indexOf("Further reading:"),
  );
  assert(next.includes(fence));
  assert.equal(
    readingBlocks(next).filter((block) => block.kind === "answer").length,
    2,
  );
});

test("unrecognized instructor structure stays intact after a complete bilingual lesson", () => {
  const old =
    "## Custom opening\r\n\r\n" + fence.replaceAll("\n", "\r\n") + "\r\n";
  const addition =
    readingExpansions["financial-software-python-python-environment-concept"]!;
  const next = expandReading(old, addition, 1);
  assert(next.endsWith(old));
  assert(next.includes("## Cơ chế và cách áp dụng"));
  assert(next.includes("## Nội dung gốc của buổi học"));
});

test("the depth audit excludes headings, fenced code and hidden answer text", () => {
  const words = [
    "## Heading",
    "Two words.",
    fence,
    "::reading-answer",
    "Not counted as visible text.",
    "::end-reading-answer",
  ].join("\n");
  assert.equal(readingProseWordCount(words), 2);
});
