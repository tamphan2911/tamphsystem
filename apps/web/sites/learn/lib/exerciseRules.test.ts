import assert from "node:assert/strict";
import { test } from "node:test";

test("Vietnamese options keep the same answer IDs, and bilingual grading keeps rubrics private", () => {
  const poolVi: BankQuestion[] = [
    {
      id: "match",
      kind: "MATCHING",
      difficulty: "EASY",
      prompt: "Match.",
      promptVi: "Ghép cặp.",
      definition: {
        pairs: [
          { left: "Debit", right: "Outflow" },
          { left: "Credit", right: "Inflow" },
        ],
      },
      definitionVi: {
        pairs: [
          { left: "Ghi nợ", right: "Dòng tiền ra" },
          { left: "Ghi có", right: "Dòng tiền vào" },
        ],
      },
    },
    {
      id: "short",
      kind: "SHORT_ANSWER",
      difficulty: "EASY",
      prompt: "Term?",
      promptVi: "Thuật ngữ nào?",
      definition: { accepted: ["balance"] },
      definitionVi: { accepted: ["số dư"] },
    },
  ];
  const result = drawQuestions(
    poolVi.map(({ kind, difficulty }) => ({
      kind,
      difficulty,
      count: 1,
      points: 1,
    })),
    poolVi,
    new Set(),
    (values) => [...values].reverse(),
  );
  const safe = publicQuestions(result);
  assert.deepEqual(
    safe[0]?.right.map(({ id }) => id),
    safe[0]?.vi?.right.map(({ id }) => id),
  );
  assert.equal(safe[0]?.vi?.right[0]?.text, "Dòng tiền vào");
  assert(!JSON.stringify(safe).includes("accepted"));
  assert.equal(
    scoreAttempt(result, { match: { "0": "1", "1": "0" }, short: "Số dư" }),
    10,
  );
});
import {
  drawQuestions,
  hasRotationCapacity,
  isProgressive,
  QUESTION_ROTATION,
  publicQuestions,
  scoreAttempt,
  validAnswer,
  validRules,
  type BankQuestion,
  type Rule,
} from "./exerciseRules";

const rules: Rule[] = [
  { kind: "SINGLE_CHOICE", difficulty: "EASY", count: 1, points: 1 },
  { kind: "TRUE_FALSE", difficulty: "EASY", count: 1, points: 1 },
  { kind: "MULTIPLE_CHOICE", difficulty: "MEDIUM", count: 1, points: 2 },
  { kind: "SHORT_ANSWER", difficulty: "MEDIUM", count: 1, points: 2 },
  { kind: "MATCHING", difficulty: "MEDIUM", count: 1, points: 2 },
  { kind: "ESSAY", difficulty: "HARD", count: 1, points: 2 },
];
const definitions: BankQuestion["definition"][] = [
  { options: ["First", "Second"], correct: [1] },
  { options: ["True", "False"], correct: [0] },
  { options: ["First", "Second", "Third"], correct: [0, 2] },
  { accepted: ["net income"] },
  {
    pairs: [
      { left: "Revenue", right: "Sales" },
      { left: "Profit", right: "Sales minus cost" },
    ],
  },
  { rubric: [["validate", "check"], ["balance"]] },
];
const pool = ["a", "b"].flatMap((prefix) =>
  rules.map(
    ({ kind, difficulty }, index): BankQuestion => ({
      id: prefix + index,
      prompt: kind,
      kind,
      difficulty,
      definition: definitions[index]!,
    }),
  ),
);
const unchanged = <T>(items: T[]) => items;

test("draws ordered, weighted slots and prefers fresh questions on retakes", () => {
  const first = drawQuestions(rules, pool, new Set(), unchanged);
  assert.deepEqual(
    first.map(({ kind, difficulty, points }) => ({ kind, difficulty, points })),
    rules.map(({ kind, difficulty, points }) => ({ kind, difficulty, points })),
  );
  const retake = drawQuestions(
    rules,
    pool,
    new Set(first.map(({ id }) => id)),
    unchanged,
  );
  assert(retake.every(({ id }) => id.startsWith("b")));
  assert(
    publicQuestions(first).every(
      (question) =>
        !Object.hasOwn(question, "definition") &&
        !Object.hasOwn(question, "matchIds"),
    ),
  );
  assert.throws(
    () =>
      drawQuestions(
        [rules[0]!, rules[0]!, rules[0]!],
        pool,
        new Set(),
        unchanged,
      ),
    /ten non-repeating/,
  );
  assert.equal(validRules(rules), true);
  assert.equal(validRules([{ ...rules[0], points: 0 }]), false);
});

test("keeps an entire rolling ten-attempt window unique even with shared slots", () => {
  const starter = { ...rules[0]! };
  const challenge = { ...rules.at(-1)! };
  const ordered = [starter, starter, challenge];
  const questions = Array.from(
    { length: QUESTION_ROTATION * 3 },
    (_, i): BankQuestion => ({
      ...(i < QUESTION_ROTATION * 2 ? starter : challenge),
      id: String(i),
      prompt: String(i),
      definition: {},
    }),
  );
  assert.equal(isProgressive(ordered), true);
  assert.equal(isProgressive([challenge, starter]), false);
  assert.equal(hasRotationCapacity(ordered, questions), true);
  assert.equal(hasRotationCapacity(ordered, questions.slice(1)), false);
  const attempts: string[][] = [];
  for (let i = 0; i < 24; i++) {
    const recent = new Set(attempts.slice(-(QUESTION_ROTATION - 1)).flat());
    const draw = drawQuestions(ordered, questions, recent, unchanged);
    assert(draw.every(({ id }) => !recent.has(id)));
    assert.equal(new Set(draw.map(({ id }) => id)).size, ordered.length);
    attempts.push(draw.map(({ id }) => id));
  }
});

test("grades all six types and validates exactly the rendered choice indexes", () => {
  const questions = drawQuestions(rules, pool, new Set(), unchanged);
  const answers = {
    a0: "1",
    a1: "0",
    a2: ["2", "0"],
    a3: " NET   INCOME ",
    a4: { 0: "0", 1: "1" },
    a5: "Check the balance.",
  };
  assert.equal(scoreAttempt(questions, answers), 10);
  assert.equal(
    scoreAttempt(questions, {
      ...answers,
      a2: ["0"],
      a4: { 0: "0" },
      a5: "Unchecked balance.",
    }),
    6,
  );
  assert.equal(validAnswer(questions[0]!, "2"), false);
  assert.equal(validAnswer(questions[2]!, ["0", "0"]), false);
  assert.equal(validAnswer(questions[4]!, { 2: "0" }), false);
  const [matching] = drawQuestions([rules[4]!], pool, new Set(), (items) =>
    [...items].reverse(),
  );
  assert.deepEqual(
    matching?.right.map(({ id, text }) => [id, text]),
    [
      ["0", "Sales minus cost"],
      ["1", "Sales"],
    ],
  );
  assert.equal(
    scoreAttempt([matching!], { [matching!.id]: { 0: "1", 1: "0" } }),
    10,
  );
});
