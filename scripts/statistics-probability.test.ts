import assert from "node:assert/strict";
import { test } from "node:test";
import {
  drawQuestions,
  publicQuestions,
  scoreAttempt,
  type Answers,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { categorical } from "../packages/db/prisma/learning-content/statistics/categorical";
import { categoricalReview } from "../packages/db/prisma/learning-content/statistics/categorical-review";
import { distributions } from "../packages/db/prisma/learning-content/statistics/distributions";
import { distributionsReview } from "../packages/db/prisma/learning-content/statistics/distributions-review";
import { inference } from "../packages/db/prisma/learning-content/statistics/inference";
import { inferenceReview } from "../packages/db/prisma/learning-content/statistics/inference-review";
import { numerical } from "../packages/db/prisma/learning-content/statistics/numerical";
import { numericalReview } from "../packages/db/prisma/learning-content/statistics/numerical-review";
import { probability } from "../packages/db/prisma/learning-content/statistics/probability";
import { probabilityReview } from "../packages/db/prisma/learning-content/statistics/probability-review";
import { regression } from "../packages/db/prisma/learning-content/statistics/regression";
import { regressionReview } from "../packages/db/prisma/learning-content/statistics/regression-review";
import { statisticsSynthesis } from "../packages/db/prisma/learning-content/statistics/synthesis";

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
  {
    chapter: inference,
    bank: inferenceReview,
    pages: [190, 190, 192, 202, 207, 211, 216, 218, 223, 225],
    exercisePages: [200, 209, 210, 227, 228, 230],
    graded: [
      /eligible resident cards/,
      /500 independent samples/,
      /only two with a missing mark/,
      /editor asks for a 99% interval/,
      /eligible vouchers redeemed by Friday/,
      /30% policy benchmark/,
      /remove a valid label/,
      /test gives p-value 0.08/,
      /reduction of 0.3 percentage points/,
      /rate exceeds its cap/,
    ],
  },
  {
    chapter: categorical,
    bank: categoricalReview,
    pages: [233, 238, 243, 245, 257, 258, 271, 273],
    exercisePages: [240, 242, 254, 269, 276, 277, 278],
    graded: [
      /independent test of 100 lamps/,
      /no credible prior estimate/,
      /deliveries among 75/,
      /36 successes among 60/,
      /fixed three-class target mix/,
      /same absolute deviation of four/,
      /cross-classifies language preference/,
      /samples clients from three offices/,
    ],
  },
  {
    chapter: numerical,
    bank: numericalReview,
    pages: [282, 287, 295, 301, 314, 322, 327, 329],
    exercisePages: [292, 299, 310, 311, 321, 332, 334, 336],
    graded: [
      /sample of nine independent measurements/,
      /interval for mean energy use/,
      /tune-up on each of 16 trucks/,
      /samples from two mills/,
      /same power for a change of two minutes/,
      /has much larger residual variation/,
      /five materials and 45 independent specimens/,
      /three coating types/,
    ],
  },
  {
    chapter: regression,
    bank: regressionReview,
    pages: [342, 348, 355, 360, 362, 367, 370],
    exercisePages: [350, 352, 364, 369, 374, 377],
    graded: [
      /ride will take 36 minutes/,
      /middle of the temperature range/,
      /residual plot has a funnel/,
      /forecast is requested for a machine aged 25/,
      /codes remote work as D = 1/,
      /lies almost exactly on the prediction line/,
      /regression with intercept uses 22 independent observations/,
    ],
  },
] as const;

function normalRightTail(z: number) {
  const step = 0.001;
  let area = 0;
  for (let x = z + step / 2; x < 10; x += step) {
    area += (step * Math.exp((-x * x) / 2)) / Math.sqrt(2 * Math.PI);
  }
  return area;
}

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
        /16 of the 20|equipment center|300,000 eligible orders|fictional help center|fictional repair shop|fictional print shop/,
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
  const probabilities = [
    normalRightTail(2).toFixed(4),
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

test("inference workshop separates the null test, interval, and operational target", () => {
  const n = 10_000;
  const population = 300_000;
  const observed = 5_200 / n;
  const benchmark = 0.5;
  const target = 0.55;
  const standardError = (p: number) => Math.sqrt((p * (1 - p)) / n);
  assert.ok(n / population < 0.1);
  for (const p of [observed, benchmark]) {
    assert.ok(n * p >= 10 && n * (1 - p) >= 10);
  }
  const margin = 1.96 * standardError(observed);
  const lower = observed - margin;
  const upper = observed + margin;
  const z = (observed - benchmark) / standardError(benchmark);
  const pValue = 2 * normalRightTail(z);
  assert.ok(benchmark < lower && upper < target);
  assert.ok(pValue < 0.05);
  const expected = [
    (100 * lower).toFixed(2),
    (100 * upper).toFixed(2),
    pValue.toFixed(7),
  ];
  assert.deepEqual(expected, ["51.02", "52.98", "0.0000633"]);
  for (const [field, decimal] of [
    ["content", "."],
    ["contentVi", ","],
  ] as const) {
    const answer = readingBlocks(inference.lessons.at(-2)![field]).find(
      ({ kind }) => kind === "answer",
    );
    assert.ok(answer);
    const roundedInputResult = (
      2 * Number(normalRightTail(z).toFixed(7))
    ).toFixed(7);
    for (const value of [...expected.slice(0, 2), roundedInputResult]) {
      assert.ok(answer.content.includes(value.replace(".", decimal)));
    }
  }
});

test("the inference reading's normal interval can disagree with the matching-level null test", () => {
  const n = 100;
  const pHat = 28 / n;
  const p0 = 0.2;
  const margin = 1.96 * Math.sqrt((pHat * (1 - pHat)) / n);
  const pValue =
    2 * normalRightTail((pHat - p0) / Math.sqrt((p0 * (1 - p0)) / n));
  assert.ok(pHat - margin < p0 && p0 < pHat + margin);
  assert.ok(pValue < 0.05);
  const lesson = inference.lessons.find(
    ({ key }) => key === "textbook-hypotheses-and-benchmark-v1",
  );
  assert.ok(lesson);
  for (const [field, decimal] of [
    ["content", "."],
    ["contentVi", ","],
  ] as const) {
    for (const value of [
      (100 * (pHat - margin)).toFixed(2),
      (100 * (pHat + margin)).toFixed(2),
      pValue.toFixed(4),
    ]) {
      assert.ok(lesson[field].includes(value.replace(".", decimal)));
    }
  }
});

test("categorical workshop estimates two distinct chi-square comparisons and a planned contrast", () => {
  const lesson = categorical.lessons.at(-2)!;
  for (const [field, decimal] of [
    ["content", "."],
    ["contentVi", ","],
  ] as const) {
    const rows = Array.from(
      lesson[field].matchAll(/^\| [^|]+ \| (\d+) \| (\d+) \| (\d+) \|$/gm),
      (match) => match.slice(1).map(Number),
    );
    assert.deepEqual(rows, [
      [52, 16, 12],
      [54, 42, 24],
    ]);
    const rowTotals = rows.map((row) => row.reduce((a, b) => a + b));
    const columns = rows[0]!.map((_, j) =>
      rows.reduce((a, row) => a + row[j]!, 0),
    );
    const total = rowTotals.reduce((a, b) => a + b);
    assert.equal(total, 200);
    const targetExpected = [0.5, 0.3, 0.2].map((target) => target * total);
    const tableExpected = rowTotals.flatMap((n) =>
      columns.map((count) => (n * count) / total),
    );
    assert.equal(Math.min(...tableExpected), 14.4);
    const pearson = (observed: number[], expected: number[]) =>
      observed.reduce((sum, value, i) => sum + value ** 2 / expected[i]!, 0) -
      total;
    const fit = pearson(columns, targetExpected);
    const association = pearson(rows.flat(), tableExpected);
    const largest = Math.max(
      ...rows
        .flat()
        .map(
          (value, i) => (value - tableExpected[i]!) ** 2 / tableExpected[i]!,
        ),
    );
    assert.equal(largest.toFixed(3), "2.234");
    const fitP = Math.exp(-fit / 2);
    const associationP = Math.exp(-association / 2);
    assert.ok(fitP > 0.05 && associationP < 0.05);
    const rates = rows.map((row, i) => row[0]! / rowTotals[i]!);
    const difference = rates[0]! - rates[1]!;
    const variance = rates.reduce(
      (sum, rate, i) => sum + (rate * (1 - rate)) / rowTotals[i]!,
      0,
    );
    const margin = 1.96 * Math.sqrt(variance);
    const results = [
      fit.toFixed(3),
      fitP.toFixed(4),
      association.toFixed(3),
      associationP.toFixed(4),
      (100 * (difference - margin)).toFixed(2),
      (100 * (difference + margin)).toFixed(2),
    ];
    assert.deepEqual(results, [
      "0.827",
      "0.6614",
      "8.013",
      "0.0182",
      "6.27",
      "33.73",
    ]);
    const answer = readingBlocks(lesson[field]).find(
      ({ kind }) => kind === "answer",
    );
    assert.ok(answer);
    for (const result of results)
      assert.ok(answer.content.includes(result.replace(".", decimal)));
  }
});

test("planned sample size in the categorical reading rounds up to meet the requested margin", () => {
  const margin = (n: number) => 1.96 * Math.sqrt(0.25 / n);
  const size = Math.ceil(0.25 * (1.96 / 0.04) ** 2);
  assert.equal(size, 601);
  assert.ok(margin(size) <= 0.04 && margin(size - 1) > 0.04);
  const lesson = categorical.lessons.find(
    ({ key }) => key === "textbook-sample-size-for-a-proportion-v1",
  );
  assert.ok(lesson);
  assert.match(lesson.content, /600\.25[\s\S]*601/);
  assert.match(lesson.contentVi, /600,25[\s\S]*601/);
});

test("numerical workshop preserves pairing and reproduces the ANOVA comparison in both languages", () => {
  const average = (values: number[]) =>
    values.reduce((sum, value) => sum + value, 0) / values.length;
  const sumOfSquares = (values: number[], mean: number) =>
    values.reduce((sum, value) => sum + (value - mean) ** 2, 0);
  const workshop = numerical.lessons.at(-2)!;
  for (const [field, decimal] of [
    ["content", "."],
    ["contentVi", ","],
  ] as const) {
    const rows = Array.from(
      workshop[field].matchAll(/^\| (W\d+) \| (\d+) \| (\d+) \|$/gm),
      ([, id, before, after]) => ({
        id,
        change: Number(before) - Number(after),
      }),
    );
    assert.equal(new Set(rows.map(({ id }) => id)).size, 8);
    const differences = rows.map(({ change }) => change);
    assert.deepEqual(differences, [-1, 1, 2, 3, 3, 4, 5, 7]);
    const mean = average(differences);
    const sampleSD = Math.sqrt(
      sumOfSquares(differences, mean) / (differences.length - 1),
    );
    const se = sampleSD / Math.sqrt(differences.length);
    const tMargin = 2.3646 * se;
    const lower = mean - tMargin;
    const upper = mean + tMargin;
    assert.ok(lower > 0 && upper > lower);

    const groupValues = Array.from(
      workshop[field].matchAll(/[ABC] = \(([\d, ]+)\)/g),
      ([, values]) => values!.split(", ").map(Number),
    );
    assert.deepEqual(
      groupValues.map(({ length }) => length),
      [6, 6, 6],
    );
    const means = groupValues.map(average);
    assert.deepEqual(means, [18, 16, 13]);
    const grand = average(groupValues.flat());
    const withinGroup = groupValues.map((group, i) =>
      sumOfSquares(group, means[i]!),
    );
    assert.deepEqual(withinGroup, [28, 28, 28]);
    const within = withinGroup.reduce((sum, value) => sum + value, 0);
    const between = sumOfSquares(groupValues.flat(), grand) - within;
    assert.ok(Math.abs(between - 76) < 1e-9);
    const f = between / 2 / (within / 15);
    assert.ok(f > 3.6823);
    assert.equal(((15 / (15 + 2 * f)) ** (15 / 2)).toFixed(4), "0.0080");
    const expected = [
      mean.toFixed(2),
      sampleSD.toFixed(3),
      se.toFixed(3),
      lower.toFixed(2),
      upper.toFixed(2),
      grand.toFixed(2),
      between.toFixed(0),
      within.toFixed(0),
      f.toFixed(3),
    ];
    assert.deepEqual(expected, [
      "3.00",
      "2.449",
      "0.866",
      "0.95",
      "5.05",
      "15.67",
      "76",
      "84",
      "6.786",
    ]);
    const answer = readingBlocks(workshop[field]).find(
      ({ kind }) => kind === "answer",
    );
    assert.ok(answer);
    for (const value of expected)
      assert.ok(answer.content.includes(value.replace(".", decimal)));
  }
});

test("power example holds the rejection cutoffs fixed under the alternative", () => {
  const se = 2;
  const threshold = 1.96 * se;
  const effect = 6;
  const left = normalRightTail((threshold + effect) / se);
  const right = 1 - normalRightTail((effect - threshold) / se);
  assert.equal(threshold, 3.92);
  assert.equal((left + right).toFixed(3), "0.851");
  const reading = numerical.lessons.find(
    ({ key }) => key === "textbook-power-and-sample-size-for-means-v1",
  );
  assert.ok(reading);
  assert.match(reading.content, /3\.92[\s\S]+85\.1%/);
  assert.match(reading.contentVi, /3,92[\s\S]+85,1%/);
});

test("regression workshop reproduces both fits and the two types of interval", () => {
  type Point = readonly [x: number, y: number];
  function fit(points: Point[]) {
    const n = points.length;
    const [sumX, sumY, sumX2, sumXY] = points.reduce(
      ([sx, sy, sx2, sxy], [x, y]) =>
        [sx + x, sy + y, sx2 + x * x, sxy + x * y] as const,
      [0, 0, 0, 0] as readonly [number, number, number, number],
    );
    const centeredX2 = sumX2 - sumX ** 2 / n;
    const slope = (sumXY - (sumX * sumY) / n) / centeredX2;
    const intercept = (sumY - slope * sumX) / n;
    const residuals = points.map(([x, y]) => y - (intercept + slope * x));
    const squaredError = residuals.reduce((sum, value) => sum + value ** 2, 0);
    const totalVariation = points.reduce(
      (sum, [, y]) => sum + (y - sumY / n) ** 2,
      0,
    );
    return {
      slope,
      intercept,
      residuals,
      squaredError,
      r2: 1 - squaredError / totalVariation,
      centeredX2,
      centerX: sumX / n,
    };
  }
  for (const [field, decimal] of [
    ["content", "."],
    ["contentVi", ","],
  ] as const) {
    const workshop = regression.lessons.at(-2)![field];
    const points = Array.from(
      workshop.matchAll(/^\| B\d+ \| (\d+) \| (\d+) \|$/gm),
      ([, x, y]): Point => [Number(x), Number(y)],
    );
    assert.equal(points.length, 8);
    const routine = fit(points);
    assert.equal(routine.slope, 3);
    assert.equal(routine.intercept, 10);
    assert.equal(routine.squaredError, 8);
    assert.deepEqual(routine.residuals, [1, -1, -1, 1, 1, -1, -1, 1]);
    const rush = /R01[^\n]*x = (\d+)[^\n]*y = (\d+)/.exec(workshop);
    assert.ok(rush);
    assert.deepEqual(rush.slice(1), ["14", "42"]);
    const combined = fit([...points, [Number(rush[1]), Number(rush[2])]]);
    assert.ok(combined.r2 > 0.9 && routine.slope - combined.slope > 0.65);

    const x = 6;
    const predicted = routine.intercept + routine.slope * x;
    const residualVariance = routine.squaredError / (points.length - 2);
    const varianceOfFit =
      residualVariance / points.length +
      (residualVariance * (x - routine.centerX) ** 2) / routine.centeredX2;
    const meanMargin = 2.4469 * Math.sqrt(varianceOfFit);
    const individualMargin =
      2.4469 * Math.sqrt(varianceOfFit + residualVariance);
    assert.equal(predicted, 28);
    assert.ok(meanMargin < individualMargin);
    const expected = [
      routine.r2.toFixed(4),
      combined.slope.toFixed(4),
      combined.r2.toFixed(4),
      (predicted - meanMargin).toFixed(2),
      (predicted + meanMargin).toFixed(2),
      (predicted - individualMargin).toFixed(2),
      (predicted + individualMargin).toFixed(2),
    ];
    assert.deepEqual(expected, [
      "0.9793",
      "2.3091",
      "0.9442",
      "26.81",
      "29.19",
      "24.93",
      "31.07",
    ]);
    const answer = readingBlocks(workshop).find(
      ({ kind }) => kind === "answer",
    );
    assert.ok(answer);
    for (const value of expected)
      assert.ok(answer.content.includes(value.replace(".", decimal)));
    assert.ok(
      regression.lessons[7]![field].includes(
        "stat_more_inference_for_linear_regression#page=4",
      ),
    );
  }
});

test("the synthesis separates statistical evidence, the adoption criterion and unsupported extrapolation", () => {
  assert.equal(statisticsSynthesis.type, "LESSON_EXPLORATION");
  for (const [field, decimal] of [
    ["content", "."],
    ["contentVi", ","],
  ] as const) {
    const lesson = statisticsSynthesis[field];
    const arms = Array.from(
      lesson.matchAll(/^\| [AB] \| (\d+) \| (\d+) \|$/gm),
      ([, onTime, late]) => [Number(onTime), Number(late)],
    );
    assert.deepEqual(arms, [
      [56, 24],
      [44, 36],
    ]);
    const sizes = arms.map((counts) => counts[0]! + counts[1]!);
    const [a, b] = arms.map((counts, i) => counts[0]! / sizes[i]!);
    const se = Math.sqrt(
      arms.reduce((sum, counts, i) => {
        const n = sizes[i]!;
        return sum + (counts[0]! * counts[1]!) / n ** 3;
      }, 0),
    );
    const lower = a! - b! - 1.96 * se;
    const upper = a! - b! + 1.96 * se;
    assert.ok(0 < lower && lower < 0.1 && 0.1 < upper);

    const records = Array.from(
      lesson.matchAll(/^\| (\d+) \| (\d+) \|$/gm),
      ([, carts, minutes]) => [Number(carts), Number(minutes)],
    );
    const residuals = records.map(
      ([carts, minutes]) => minutes! - (5 + 2 * carts!),
    );
    assert.deepEqual(residuals, [2, 0, -1, -1, -1, -1, 0, 2]);
    assert.ok(Math.max(...records.map(([carts]) => carts!)) < 15);
    const blocks = readingBlocks(lesson);
    const answers = blocks.filter(({ kind }) => kind === "answer");
    assert.equal(answers.length, 1);
    for (const value of [
      (100 * lower).toFixed(2),
      (100 * upper).toFixed(2),
      "35",
    ]) {
      assert.ok(answers[0]!.content.includes(value.replace(".", decimal)));
    }
    assert.match(answers[0]!.content, /extrapolation|ngoại suy/);
  }
});
