import assert from "node:assert/strict";
import { test } from "node:test";
import {
  drawQuestions,
  publicQuestions,
  scoreAttempt,
  type Answers,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { distributions } from "../packages/db/prisma/learning-content/statistics/distributions";
import { distributionsReview } from "../packages/db/prisma/learning-content/statistics/distributions-review";
import { probability } from "../packages/db/prisma/learning-content/statistics/probability";
import { probabilityReview } from "../packages/db/prisma/learning-content/statistics/probability-review";

const chapterChecks = [
  {
    chapter: probability,
    bank: probabilityReview,
    pages: [91, 107, 115, 125, 128, 140],
    exercisePages: [104, 122, 127, 139, 144, 145],
    // In concept order, target a distinct, standalone graded decision.
    graded: [
      /submission as late/,
      /what share of returns/,
      /rare bird call/,
      /slips are sampled/i,
      /unequal probabilities/,
      /continuous density/,
    ],
  },
  {
    chapter: distributions,
    bank: distributionsReview,
    pages: [149, 152, 162, 167, 177, 183],
    exercisePages: [160, 166, 175, 182, 185, 186],
    graded: [
      /z-score of/,
      /90% of calls/,
      /until the first response/,
      /continuity-corrected/,
      /stops when four/,
      /20-minute window/,
    ],
  },
] as const;

for (const { chapter, bank, pages, exercisePages, graded } of chapterChecks) {
  test(`${chapter.key} teaches each topic before its workshop and assigns relevant book practice`, () => {
    const { lessons, section } = chapter;
    assert.deepEqual(
      lessons.map(({ type }) => type),
      [
        "LESSON_INTRODUCTION",
        ...Array(pages.length).fill("LESSON_TEXT"),
        "LESSON_WORKSHOP",
        "LESSON_EXPLORATION",
      ],
    );
    assert.equal(new Set(lessons.map(({ key }) => key)).size, lessons.length);
    assert.deepEqual(
      section.concepts.map(({ passage }) =>
        Number(new URL(passage[1]).hash.slice(6)),
      ),
      pages,
    );
    assert.deepEqual(
      section.reviewLinks.map(([, url]) => Number(new URL(url).hash.slice(6))),
      exercisePages,
    );
    assert.equal(section.review.length, pages.length);
    for (const field of ["content", "contentVi"] as const) {
      for (const [index, page] of pages.entries()) {
        const reading = lessons[index + 1]![field];
        assert.match(reading, new RegExp(`#page=${page}\\)`));
        assert.ok(reading.startsWith("## "));
        assert.doesNotMatch(
          reading,
          /::reading-answer|workshop-quality-screening|workshop-model-choice/,
        );
      }
      const practice = lessons.at(-1)![field];
      for (const page of exercisePages)
        assert.match(practice, new RegExp(`#page=${page}\\)`));
      assert.equal(
        readingBlocks(practice).filter(({ kind }) => kind === "answer").length,
        pages.length,
      );
      assert.equal(
        readingBlocks(lessons.at(-2)![field]).filter(
          ({ kind }) => kind === "answer",
        ).length,
        1,
      );
    }
  });

  test(`${chapter.key} timed bank covers each topic and supports ten non-repeating private draws`, () => {
    const { blueprint, questions, seconds } = bank();
    assert.equal(questions.length, 115);
    assert.equal(seconds, 32 * 60);
    for (const conceptQuestion of graded) {
      assert.ok(
        questions.some(({ prompt }) => conceptQuestion.test(prompt)),
        `No graded scenario matching ${conceptQuestion}`,
      );
    }
    const practice = chapter.section.review.flatMap(([question]) => question);
    for (const question of questions) {
      const { definition, definitionVi, prompt, promptVi } = question;
      assert.ok(definitionVi && promptVi && promptVi !== prompt);
      assert.ok(!practice.includes(prompt) && !practice.includes(promptVi));
      assert.doesNotMatch(
        prompt,
        /16 of the 20|race to the first recheck|equipment center/,
      );
      if (question.kind === "MATCHING") {
        for (const language of [definition, definitionVi]) {
          assert.equal(
            new Set(language.pairs?.map(({ left }) => left)).size,
            3,
          );
          assert.equal(
            new Set(language.pairs?.map(({ right }) => right)).size,
            3,
          );
        }
      } else {
        assert.equal(new Set(definition.options).size, 4);
        assert.equal(new Set(definitionVi.options).size, 4);
        assert.deepEqual(definitionVi.correct, definition.correct);
      }
    }
    const seen = new Set<string>();
    for (let i = 0; i < 10; i++) {
      const draw = drawQuestions(blueprint, questions, seen, (items) =>
        items.reverse(),
      );
      assert.equal(draw.length, 10);
      const answers: Answers = {};
      for (const q of draw) {
        assert.ok(q.vi?.prompt && !seen.has(q.id));
        seen.add(q.id);
        answers[q.id] =
          q.kind === "MATCHING"
            ? Object.fromEntries(
                q.matchIds.map((id, index) => [String(index), id]),
              )
            : q.kind === "SINGLE_CHOICE"
              ? String(q.definition.correct![0])
              : q.definition.correct!.map(String);
      }
      assert.equal(scoreAttempt(draw, answers, new Map()), 10);
      assert.equal(scoreAttempt(draw, {}, new Map()), 0);
      assert.ok(
        publicQuestions(draw).every(
          (q) => !("definition" in q) && !("matchIds" in q),
        ),
      );
    }
  });
}

test("screening workshop results use the correct conditioning group and cost denominators", () => {
  const total = 200;
  const errors = 20;
  const flaggedErrors = 16;
  const falseFlags = 18;
  const flags = flaggedErrors + falseFlags;
  const detection = flaggedErrors / errors;
  const falseRate = falseFlags / (total - errors);
  const newRate = 0.05;
  const newTrue = newRate * detection;
  const newShare = newTrue / (newTrue + (1 - newRate) * falseRate);
  const percentages = [
    ((flaggedErrors / flags) * 100).toFixed(2),
    (newShare * 100).toFixed(2),
    ((flags * 4 + (errors - flaggedErrors) * 100) / total).toFixed(2),
  ];
  assert.deepEqual(percentages, ["47.06", "29.63", "2.68"]);
  for (const [field, decimal] of [
    ["content", "."],
    ["contentVi", ","],
  ] as const) {
    const answer = readingBlocks(probability.lessons.at(-2)![field]).find(
      ({ kind }) => kind === "answer",
    );
    for (const value of percentages)
      assert.ok(answer?.content.includes(value.replace(".", decimal)));
  }
});

test("distribution workshop matches independent enumeration and both language solutions", () => {
  const trialProbability = (value: number) => (value ? 0.2 : 0.8);
  const frequency = (
    trials: number,
    check: (observations: number[]) => boolean,
  ) =>
    Array.from({ length: 2 ** trials }, (_, sequence) =>
      Array.from({ length: trials }, (_, trial) => (sequence >> trial) & 1),
    )
      .filter(check)
      .reduce(
        (sum, sequence) =>
          sum +
          sequence.reduce(
            (weight, value) => weight * trialProbability(value),
            1,
          ),
        0,
      );
  const count = (sequence: number[]) =>
    sequence.reduce((total, v) => total + v, 0);
  const normalDensity = (z: number) =>
    Math.exp((-z * z) / 2) / Math.sqrt(2 * Math.PI);
  const normalTail = Array.from(
    { length: 8000 },
    (_, i) => normalDensity(2 + (i + 0.5) / 1000) / 1000,
  ).reduce((a, b) => a + b, 0);
  const probabilities = [
    normalTail.toFixed(4),
    frequency(5, (trials) => count(trials) === 2).toFixed(4),
    frequency(3, (trials) => trials.join("") === "001").toFixed(3),
    frequency(
      4,
      (trials) => count(trials.slice(0, 3)) === 1 && trials[3] === 1,
    ).toFixed(4),
    (1 - Math.exp(-2)).toFixed(4),
  ];
  assert.deepEqual(probabilities, [
    "0.0228",
    "0.2048",
    "0.128",
    "0.0768",
    "0.8647",
  ]);
  for (const [field, decimal] of [
    ["content", "."],
    ["contentVi", ","],
  ] as const) {
    const answer = readingBlocks(distributions.lessons.at(-2)![field]).find(
      ({ kind }) => kind === "answer",
    );
    for (const value of probabilities)
      assert.ok(answer?.content.includes(value.replace(".", decimal)));
  }
});
