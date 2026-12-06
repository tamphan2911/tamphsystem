import assert from "node:assert/strict";
import test from "node:test";
import { splitExercisePrompt } from "./exercisePrompt";
import { highlightLearnCode } from "./learnSyntax";

test("separates fenced Python and R from translated prose without changing code", () => {
  const source = "def fee(n):\n    return n // 10\n\nprint(fee(100))\n";
  const r = "fee <- function(n) {\n  floor(n / 10)\n}\n";
  assert.deepEqual(
    splitExercisePrompt(
      `Đọc hai đoạn mã.\r\n\r\n\`\`\`py\r\n${source}\`\`\`\r\n\r\nB:\n\`\`\`R\n${r}\`\`\``,
    ),
    [
      { kind: "text", text: "Đọc hai đoạn mã." },
      { kind: "code", language: "python", text: source },
      { kind: "text", text: "B:" },
      { kind: "code", language: "r", text: r },
    ],
  );
  for (const [code, language] of [
    [source, "python"],
    [r, "r"],
  ] as const) {
    const highlighted = highlightLearnCode(code, language);
    assert(
      highlighted?.children.some(
        (child) =>
          child.type === "element" &&
          Array.isArray(child.properties.className) &&
          child.properties.className.includes("token"),
      ),
    );
  }
});

test("recognizes separate programs in legacy prompts and leaves formulas in prose", () => {
  const prompt =
    "Compare A and B.\n\nA:\nx = 3\nprint(x)\n\nB:\ndef f():\n    return 6\n\nprint(f())";
  assert.deepEqual(splitExercisePrompt(prompt), [
    { kind: "text", text: "Compare A and B.\n\nA:" },
    { kind: "code", language: "python", text: "x = 3\nprint(x)" },
    { kind: "text", text: "B:" },
    {
      kind: "code",
      language: "python",
      text: "def f():\n    return 6\n\nprint(f())",
    },
  ]);
  const economics = "Compute total revenue.\n\nP = 12\nQ = 20\nR = P × Q";
  assert.deepEqual(splitExercisePrompt(economics), [
    { kind: "text", text: economics },
  ]);
});
