import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import {
  drawQuestions,
  publicQuestions,
  scoreAttempt,
  validRules,
  type Answers,
} from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { economicsModels } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import { isLessonPracticeFile } from "../../../../../apps/web/sites/learn/lib/lessonDownloads";
import { macroTwoOpening } from "./index";
import { macroTwoReview } from "./review";
import { macroTwoInflation } from "./inflation";

const materials = new URL(
  "../../../../../apps/web/public/course-materials/practice/macroeconomics-2/",
  import.meta.url,
);
const csv = (file: string) =>
  readFileSync(new URL(file, materials), "utf8")
    .trim()
    .split(/\r?\n/)
    .slice(1)
    .map((row) => row.split(","));
const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-8);

test("opening lessons have bilingual worked and transfer practice and focused resources", () => {
  const assigned = new Set();
  const downloads = new Set();
  for (const { lessons } of macroTwoOpening) {
    assert.equal(lessons.length, 4);
    assert.equal(
      lessons.filter((x) => x.type === "LESSON_INTERACTIVE").length,
      1,
    );
    assert.equal(lessons.filter((x) => x.type === "LESSON_WORKSHOP").length, 1);
    for (const { content, contentVi, completionCheck, type } of lessons) {
      assert.ok(content.length > 1600 && contentVi.length > 1600);
      for (const body of [content, contentVi])
        assert.match(
          body,
          /::reading-answer\n\n[\s\S]+?\n\n::end-reading-answer/,
        );
      assert.ok(completionCheck);
      assert.equal(
        completionCheck.options.length,
        completionCheck.optionsVi.length,
      );
      assert.ok(
        completionCheck.correct >= 0 &&
          completionCheck.correct < completionCheck.options.length,
      );
      const links = (body: string) =>
        [
          ...body.matchAll(
            /\]\((https:\/\/books\.core-econ\.org\/[^\s)]+|\/course-materials\/[^\s)]+)\)/g,
          ),
        ].map((m) => m[1]!);
      assert.deepEqual(links(content), links(contentVi));
      for (const href of links(content)) {
        assert.ok(!assigned.has(href), "Avoid repeating a supporting resource");
        assigned.add(href);
        if (href.endsWith(".csv")) {
          assert.equal(type, "LESSON_WORKSHOP");
          assert.ok(isLessonPracticeFile(href));
          const file = href.split("/").at(-1)!;
          assert.ok(csv(file).length >= 4);
          downloads.add(file);
        }
      }
      assert.equal(
        content.includes("::economics-lab macro-two-"),
        type === "LESSON_INTERACTIVE",
      );
    }
  }
  assert.equal(assigned.size, 9);
  assert.deepEqual([...downloads].sort(), [
    "household-scenarios.csv",
    "labor-scenarios.csv",
  ]);
});

test("labor workshop data and slider reproduce the published examples", () => {
  const expected: Record<string, number[]> = {
    baseline: [70, 7.2, 504],
    "productivity-only": [78, 7.68, 599.04],
    "two-shocks": [58, 7.68, 445.44],
    "higher-markup": [50, 6, 300],
    "outside-option": [60, 7.2, 432],
  };
  for (const [scenario, ...numbers] of csv("labor-scenarios.csv")) {
    const [force, productivity, markup, intercept, slope] = numbers.map(
      Number,
    ) as [number, number, number, number, number];
    const wage = productivity / (1 + markup);
    const employment = (wage - intercept) / slope;
    const answer = expected[scenario!]!;
    assert.ok(employment > 0 && employment <= force);
    [employment, wage, employment * wage].forEach((value, i) =>
      near(value, answer[i]!),
    );
  }
  const model = economicsModels["macro-two-wage-price"];
  for (const [markup, n, w] of [
    [0, 100, 9],
    [25, 70, 7.2],
    [50, 50, 6],
  ] as const) {
    const sample = model.sample(markup);
    near(sample.point![0], n);
    near(sample.point![1], w);
  }
});

test("household data measure first-round spending and the graph respects the borrowing limit", () => {
  const aggregate: Record<string, number> = {};
  for (const [scenario, _household, ...numbers] of csv(
    "household-scenarios.csv",
  )) {
    const [income, later, cap, transfer] = numbers.map(Number) as [
      number,
      number,
      number,
      number,
    ];
    const chosen = Math.min(
      (income + later + transfer) / 2,
      income + transfer + cap,
    );
    aggregate[scenario!] = (aggregate[scenario!] ?? 0) + chosen;
  }
  assert.deepEqual(aggregate, {
    baseline: 100,
    "all-to-limited": 112,
    "all-to-unlimited": 106,
    split: 109,
  });
  const model = economicsModels["macro-two-consumption"];
  for (const [cap, now, later, borrow] of [
    [0, 30, 90, 0],
    [15, 45, 75, 15],
    [30, 60, 60, 30],
    [40, 60, 60, 30],
  ] as const) {
    const sample = model.sample(cap);
    assert.deepEqual(sample.point, [now, later]);
    assert.equal(sample.vertical[1], 30 + cap);
    assert.equal(sample.values.at(-1)![1], borrow);
  }
});

for (const { key } of [...macroTwoOpening, macroTwoInflation]) {
  test(`${key} review draws complete graded bilingual attempts without recent repeats`, () => {
    const { blueprint, questions, seconds } = macroTwoReview(key);
    assert.ok(validRules(blueprint));
    assert.equal(seconds, 1920);
    assert.equal(
      new Set(questions.map((row) => row.id)).size,
      questions.length,
    );
    assert.ok(questions.length >= 100);
    for (const question of questions) {
      const { definition, definitionVi } = question;
      assert.ok(question.promptVi && definitionVi);
      assert.deepEqual(definition.correct, definitionVi.correct);
      const options =
        definition.options ?? definition.pairs!.map((p) => p.right);
      const optionsVi =
        definitionVi.options ?? definitionVi.pairs!.map((p) => p.right);
      assert.equal(options.length, optionsVi.length);
      assert.equal(new Set(options).size, options.length);
      assert.equal(new Set(optionsVi).size, optionsVi.length);
      assert.ok(options.every(Boolean) && optionsVi.every(Boolean));
      if (definition.correct) {
        assert.equal(
          definition.correct.length,
          question.kind === "SINGLE_CHOICE" ? 1 : 2,
        );
        assert.ok(
          definition.correct.every((i) => i >= 0 && i < options.length),
        );
      }
    }
    const uses: string[][] = [];
    for (let i = 0; i < 23; i++) {
      const recent = new Set(uses.slice(-9).flat());
      const draw = drawQuestions(
        blueprint,
        questions,
        recent,
        (values) => values,
      );
      assert.equal(draw.length, 10);
      assert.equal(new Set(draw.map((q) => q.id)).size, 10);
      assert.ok(draw.every((q) => !recent.has(q.id)));
      assert.ok(
        publicQuestions(draw).every((q) => q.vi && !("definition" in q)),
      );
      const answers: Answers = Object.fromEntries(
        draw.map((q) => [
          q.id,
          q.kind === "MATCHING"
            ? Object.fromEntries(
                q.matchIds.map((id, index) => [String(index), id]),
              )
            : q.kind === "SINGLE_CHOICE"
              ? String(q.definition.correct![0])
              : q.definition.correct!.map(String),
        ]),
      );
      assert.equal(scoreAttempt(draw, answers), 10);
      assert.equal(scoreAttempt(draw, {}), 0);
      uses.push(draw.map((q) => q.id));
    }
  });
}
