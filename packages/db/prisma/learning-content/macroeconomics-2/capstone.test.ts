import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { assessmentPlacement } from "../../../../../apps/web/sites/learn/lib/assessmentStructure";
import {
  drawQuestions,
  hasRotationCapacity,
  scoreAttempt,
  type Answers,
} from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { isLessonPracticeFile } from "../../../../../apps/web/sites/learn/lib/lessonDownloads";
import { readingBlocks } from "../../../../../apps/web/sites/learn/lib/readingBlocks";
import { macroTwoCapstone } from "./capstone";
import { debtPath } from "./fiscal-path";
import { macroTwoDraft } from "./index";
import { macroTwoId, macroTwoPractice } from "./model";
import { macroTwoExam } from "./review";
import { memoPractice, memoPracticeData } from "./policy-memo-practice";

const keys = macroTwoDraft.map(({ key }) => key);
const id = (key: string) => `${macroTwoId}-${key}`;
const round = (value: number) => Number(value.toFixed(3));

test("the separate memo practice is optional and its bilingual solution matches its own data", () => {
  assert.equal(memoPractice.type, "LESSON_EXPLORATION");
  assert.ok(isLessonPracticeFile(memoPracticeData));
  const original = macroTwoPractice + "/policy-memo-data.csv";
  const [heading, ...lines] = readFileSync(
    new URL(
      "../../../../../apps/web/public" + memoPracticeData,
      import.meta.url,
    ),
    "utf8",
  )
    .trim()
    .split(/\r?\n/);
  const labels = heading!.split(",");
  const cases = lines.map(
    (line) =>
      Object.fromEntries(
        line
          .split(",")
          .map((value, index) => [
            labels[index]!,
            index === 0 ? value : Number(value),
          ]),
      ) as { quarter: string } & Record<string, number>,
  );
  assert.deepEqual(
    cases.map(({ quarter }) => quarter),
    ["Q0", "Q1", "Q2", "Q3"],
  );
  const table = cases.slice(1).map((r, i) => {
    const gap =
      (100 * (r.real_output! - r.potential_output!)) / r.potential_output!;
    const inflation = 100 * (r.cpi! / cases[i]!.cpi! - 1);
    const primary = r.tax_revenue! - r.purchases! - r.transfers!;
    const residual =
      inflation - r.expected_quarterly_inflation_pct! - 0.5 * gap;
    return [gap, inflation, primary, primary - r.interest_bill!, residual].map(
      round,
    );
  });
  assert.deepEqual(table, [
    [-1.6, 1, 0, -2, 0.9],
    [-4, 2, -6, -8, 2.9],
    [-3.125, 1, -3, -5, 1.463],
  ]);
  const revisedGap = (100 * (cases[3]!.real_output! - 250)) / 250;
  assert.equal(
    round(
      table[2]![1]! -
        cases[3]!.expected_quarterly_inflation_pct! -
        0.5 * revisedGap,
    ),
    0.3,
  );
  assert.deepEqual(
    [0.01, 0.06].map((nominalGrowth) =>
      Number(
        debtPath(48, [
          {
            nominalRate: 0.04,
            nominalGrowth,
            primaryBalance: 0.75,
            stockFlow: 0.4,
          },
        ])[0]!.ratio.toFixed(2),
      ),
    ),
    [49.08, 46.74],
  );
  assert.equal(4 * 0.65, 2.6);
  assert.equal(2 / 4, 0.5);
  for (const [lang, body] of [
    [0, memoPractice.content],
    [1, memoPractice.contentVi],
  ] as const) {
    const blocks = readingBlocks(body);
    assert.deepEqual(
      blocks.map(({ kind }) => kind),
      ["text", "answer"],
    );
    assert.ok(blocks[0]!.content.includes(memoPracticeData));
    assert.ok(!body.includes(original));
    const result = lang ? "49,08%" : "49.08%";
    assert.ok(!blocks[0]!.content.includes(result));
    assert.ok(blocks[1]!.content.includes(result));
    assert.ok(
      !macroTwoCapstone[lang ? "contentVi" : "content"].includes(
        memoPracticeData,
      ),
    );
  }
});

test("the exams cover the intended sections and sustain at least ten distinct attempts", () => {
  const plan = assessmentPlacement(
    macroTwoDraft.map(({ key, lessons }) => ({
      id: id(key),
      sessions: lessons,
    })),
  )!;
  assert.equal(plan.midtermModuleId, id("open-economy"));
  assert.equal(plan.midtermPercent, 75);
  assert.equal(plan.finalModuleId, id("growth"));
  for (const [kind, scope] of [
    ["MIDTERM", keys.slice(0, 6)],
    ["FINAL", keys],
  ] as const) {
    const { questions, blueprint, seconds } = macroTwoExam(kind, scope);
    assert.deepEqual(
      [...new Set(blueprint.map((rule) => rule.poolKey))],
      scope.map(id),
    );
    assert.equal(seconds, 60 * scope.length * 8);
    assert.ok(hasRotationCapacity(blueprint, questions));
    const draws: string[][] = [];
    for (let i = 0; i < 23; i++) {
      const recent = new Set(draws.slice(-9).flat());
      const draw = drawQuestions(
        blueprint,
        questions,
        recent,
        (values) => values,
      );
      assert.equal(draw.length, scope.length * 3);
      assert.ok(draw.every((q) => q.vi && !recent.has(q.id)));
      const answers: Answers = Object.fromEntries(
        draw.map((q) => [
          q.id,
          q.kind === "MATCHING"
            ? Object.fromEntries(
                q.matchIds.map((value, index) => [String(index), value]),
              )
            : q.kind === "SINGLE_CHOICE"
              ? String(q.definition.correct![0])
              : q.definition.correct!.map(String),
        ]),
      );
      assert.equal(scoreAttempt(draw, answers), 10);
      draws.push(draw.map((q) => q.id));
    }
  }
});

test("policy memo data reproduce the budget, inflation, debt and sensitivity checks", () => {
  const path = macroTwoPractice + "/policy-memo-data.csv";
  assert.ok(isLessonPracticeFile(path));
  assert.ok(
    macroTwoCapstone.content.includes(path) &&
      macroTwoCapstone.contentVi.includes(path),
  );
  const file = new URL(
    "../../../../../apps/web/public" + path,
    import.meta.url,
  );
  const rows = readFileSync(file, "utf8")
    .trim()
    .split(/\r?\n/)
    .slice(1)
    .map((r) => r.split(",").slice(1).map(Number));
  const actual = rows
    .slice(1)
    .map(
      (
        [
          output,
          potential,
          cpi,
          expected,
          ,
          ,
          ,
          ,
          ,
          ,
          tax,
          purchases,
          transfers,
          interest,
        ],
        i,
      ) => {
        const gap = (100 * (output! - potential!)) / potential!;
        const inflation = 100 * (cpi! / rows[i]![2]! - 1);
        const primary = tax! - purchases! - transfers!;
        return [
          gap,
          inflation,
          primary,
          primary - interest!,
          inflation - expected! - 0.5 * gap,
        ].map(round);
      },
    );
  assert.deepEqual(actual, [
    [-1, 2, -1, -3, 1.6],
    [-3, 2, -5, -7, 2.4],
    [-2.488, 1, -4, -6, 1.044],
  ]);
  assert.equal(round(actual[2]![4]! - 0.5), 0.544);
  assert.equal(round(1 - 1.2 - (0.5 * 100 * (196 - 198)) / 198), 0.305);
  assert.deepEqual(
    [0.02, 0.07].map((nominalGrowth) =>
      round(
        debtPath(60, [
          { nominalRate: 0.05, nominalGrowth, primaryBalance: 1, stockFlow: 0 },
        ])[0]!.ratio,
      ),
    ),
    [60.765, 57.879],
  );
});
