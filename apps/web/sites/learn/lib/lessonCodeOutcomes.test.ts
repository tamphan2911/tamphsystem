import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Markdown from "react-markdown";
import recorded from "@repo/db/prisma/learning-content/code-outcomes.json";
import { repairCsvExample } from "../../../../../scripts/provision-lesson-code";
import {
  codeOutcomeKey,
  rehypeLessonOutcomes,
  verifiedLessonOutcome,
} from "./lessonCodeOutcomes";
import { rehypeLearnCode } from "./rehypeLearnCode";

const input = [
  "shares = int(input())",
  "price = float(input())",
  "amount = shares * price",
  'print(f"Trade total: {amount:.2f}")',
].join("\n");
const output = "Trade total: 130.00";
const fence = (code: string, language: string) =>
  ["\x60\x60\x60" + language, code, "\x60\x60\x60"].join("\n");

test("a recorded run preserves input and output and invalidates changed source", () => {
  const result = verifiedLessonOutcome("python", input);
  assert.equal(result?.input, "4\n32.50");
  assert.equal(result?.output, output);
  assert.equal(
    codeOutcomeKey("py", input.replaceAll("\n", "\r\n") + "\r\n"),
    codeOutcomeKey("python", input),
  );
  assert.equal(
    verifiedLessonOutcome("python", input.replace("*", "+")),
    undefined,
  );
});

test("only redundant adjacent output is removed; code highlighting is retained", () => {
  const html = renderToStaticMarkup(
    createElement(Markdown, {
      children: [
        fence(input, "python"),
        "Kết quả:",
        fence(output, "text"),
        fence(input, "python"),
        fence("A predicted result for other inputs.", "text"),
      ].join("\n\n"),
      rehypePlugins: [rehypeLessonOutcomes, rehypeLearnCode],
    }),
  );
  assert.equal(html.match(/data-learn-outcome=/g)?.length, 2);
  assert.match(html, /class="token string"/);
  assert.doesNotMatch(html, /Kết quả:|Trade total: 130\.00/);
  assert.match(html, /A predicted result for other inputs/);
});

test("published snapshots have bilingual notes, known statuses, and local figures", () => {
  assert(Object.keys(recorded).length >= 196);
  for (const [key, outcome] of Object.entries(recorded)) {
    assert.match(key, /^[0-9a-f]{64}$/);
    assert.equal(outcome.note.length, 2);
    assert(outcome.note.every((text) => text.trim()));
    assert.match(outcome.runtime, /^(Python|R) \d+\.\d+/);
    assert(["console", "error", "none", "visual"].includes(outcome.kind));
    if (outcome.kind === "error") {
      assert("error" in outcome && outcome.error.includes("NameError:"));
      assert(!outcome.error.includes("/private"));
    } else if (outcome.kind === "console") {
      assert("output" in outcome && outcome.output.length > 0);
    } else {
      assert(!("output" in outcome));
    }
    if ("figures" in outcome) {
      for (const file of outcome.figures) {
        assert.match(file, /^[a-z0-9-]+\.png$/);
        assert(
          existsSync(
            new URL(
              "../../public/course-materials/code-output/" + file,
              new URL("../", import.meta.url),
            ),
          ),
        );
      }
    }
  }
});

test("the legacy CSV correction repairs only Python fences and is idempotent", () => {
  const legacy = 'source = StringIO("amount\n120\n-20\n")';
  const example =
    "import csv\nfrom io import StringIO\n\n" +
    legacy +
    '\nrecords = csv.DictReader(source)\nprint(sum(int(row["amount"]) for row in records))';
  const repaired = example.replace(
    legacy,
    'source = StringIO("amount\\n120\\n-20\\n")',
  );
  const text = fence(example, "python") + "\n\n" + fence(legacy, "text");
  const next = fence(repaired, "python") + "\n\n" + fence(legacy, "text");
  assert.equal(repairCsvExample(text), next);
  assert.equal(repairCsvExample(next), next);
  assert.equal(verifiedLessonOutcome("python", repaired)?.output, "100");
});
