import assert from "node:assert/strict";
import { test } from "node:test";
import { readingSamples } from "../../../../../packages/db/prisma/learning-content/reading-samples";
import { readingFigure } from "../../../../../packages/db/prisma/learning-content/lesson-figures";
import { readingBlocks } from "./readingBlocks";

test("samples keep the same figures, practice structure, and runnable code across languages", () => {
  assert.equal(readingSamples.length, 3);
  for (const sample of readingSamples) {
    const original = readingBlocks(sample.body[0]);
    const translated = readingBlocks(sample.body[1]);
    assert.deepEqual(
      original.map(({ kind }) => kind),
      translated.map(({ kind }) => kind),
      sample.id,
    );
    assert.equal(original.filter(({ kind }) => kind === "answer").length, 1);
    const diagrams = original.filter(({ kind }) => kind === "directive");
    assert.equal(diagrams.length, 1);
    for (const { content } of diagrams) {
      assert(
        readingFigure(content.replace("::reading-figure ", "")),
        sample.id,
      );
    }
    const code = (body: string) =>
      [...body.matchAll(/```python\n([\s\S]*?)\n```/g)].map(
        (match) => match[1],
      );
    assert.deepEqual(code(sample.body[0]), code(sample.body[1]), sample.id);
  }
});

test("a fenced example is not parsed as lesson markers", () => {
  const fenced = [
    "```python",
    'text = """',
    "::reading-figure not-a-figure",
    "::reading-answer",
    "::end-reading-answer",
    '"""',
    "```",
  ].join("\n");
  const blocks = readingBlocks(
    fenced + "\n\n::study-lab ledger-signed-balances\n",
  );
  assert.equal(blocks[0]?.kind, "text");
  assert.equal(blocks[0]?.content.trim(), fenced);
  assert.equal(blocks[1]?.content, "::study-lab ledger-signed-balances");
});

test("missing end markers do not hide content", () => {
  assert.deepEqual(readingBlocks("Before\n::reading-answer\nStill readable."), [
    { kind: "text", content: "Before" },
    { kind: "text", content: "::reading-answer\nStill readable." },
  ]);
});
