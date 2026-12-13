import assert from "node:assert/strict";
import { test } from "node:test";
import { splitExercisePrompt } from "../apps/web/sites/learn/lib/exercisePrompt";
import {
  drawQuestions,
  hasRotationCapacity,
  isProgressive,
  publicQuestions,
  QUESTION_ROTATION,
  scoreAttempt,
  validRules,
  type Rule,
} from "../apps/web/sites/learn/lib/exerciseRules";
import {
  miningBlueprint,
  miningQuestions,
  miningSections,
} from "../packages/db/prisma/learning-content/mining-depth/assessment/bank";

const pools = miningSections.map(({ key }) => "data-mining-" + key);
const configuration = (scope: readonly string[], quiz: boolean): Rule[] =>
  (
    [
      ["EASY", "SINGLE_CHOICE", quiz ? 2 : 1, 1],
      ["MEDIUM", "MATCHING", quiz ? 2 : 1, 2],
      ...(quiz ? [["MEDIUM", "MULTIPLE_CHOICE", 2, 2] as const] : []),
      ["HARD", "SINGLE_CHOICE", quiz ? 2 : 1, 3],
    ] as const
  ).flatMap(([difficulty, kind, count, points]) =>
    scope.map((poolKey) => ({ difficulty, kind, count, points, poolKey })),
  );

const assessments = [
  ...pools.map((poolKey) => ({
    id: poolKey + "-section-review-v1",
    scope: [poolKey],
    quiz: true,
    count: 8,
  })),
  {
    id: "data-mining-midterm-v1",
    scope: pools.slice(0, 6),
    quiz: false,
    count: 18,
  },
  { id: "data-mining-final-v1", scope: pools, quiz: false, count: 27 },
];

test("new Data Mining tests keep count, points, section scope and difficulty while guaranteeing evidence", () => {
  for (const { id, scope, quiz, count } of assessments) {
    const oldRules = configuration(scope, quiz);
    const rules = miningBlueprint(oldRules);
    const pool = miningQuestions(id, rules);
    assert(
      validRules(rules) &&
        isProgressive(rules) &&
        hasRotationCapacity(rules, pool),
      id,
    );
    assert.equal(
      rules.reduce((n, row) => n + row.count, 0),
      count,
    );
    const maxPoints = (rows: Rule[]) =>
      rows.reduce((n, row) => n + row.count * row.points, 0);
    assert.equal(maxPoints(rules), maxPoints(oldRules));
    assert.deepEqual(
      new Set(pool.map(({ poolKey }) => poolKey)),
      new Set(scope),
    );
    assert.equal(new Set(pool.map((q) => q.id)).size, pool.length);
    assert.equal(new Set(pool.map((q) => q.prompt)).size, pool.length);
    assert.equal(new Set(pool.map((q) => q.promptVi)).size, pool.length);
    for (const q of pool) {
      assert(
        q.lessonId.endsWith("-concept") &&
          q.rationale.every((part) => part.length > 20),
      );
      assert.deepEqual(q.definition.correct, q.definitionVi?.correct);
      for (const definition of [q.definition, q.definitionVi!]) {
        assert.equal(
          definition.correct!.length,
          q.kind === "MULTIPLE_CHOICE" ? 2 : 1,
        );
        assert.equal(
          definition.options!.length,
          new Set(definition.options).size,
          q.id,
        );
        assert(
          definition.correct!.every(
            (index) => index < definition.options!.length,
          ),
        );
      }
      if (q.hasChart) {
        const en = splitExercisePrompt(q.prompt).find(
          (x) => x.kind === "chart",
        )?.chart;
        const vi = splitExercisePrompt(q.promptVi!).find(
          (x) => x.kind === "chart",
        )?.chart;
        assert(en && vi && en.title !== vi.title, q.id);
        assert.deepEqual(
          en.series.map((series) => series.values),
          vi.series.map((series) => series.values),
          q.id,
        );
      } else {
        assert(
          q.prompt.includes("| --- |") && q.promptVi!.includes("| --- |"),
          q.id,
        );
      }
    }
    const recent = new Set<string>();
    const guaranteed = scope.filter((key) =>
      /-(visualization|generalization|evaluation)$/.test(key),
    );
    assert(
      rules.every(
        (rule) =>
          rule.difficulty !== "HARD" ||
          !guaranteed.includes(rule.poolKey!) ||
          pool
            .filter(
              (item) =>
                item.poolKey === rule.poolKey && item.difficulty === "HARD",
            )
            .every((item) => item.hasChart),
      ),
    );
    for (let take = 0; take < QUESTION_ROTATION; take++) {
      const drawn = drawQuestions(rules, pool, recent, (values) => values);
      assert.equal(drawn.length, count);
      for (const q of drawn) {
        assert(!recent.has(q.id) && q.vi?.prompt);
        recent.add(q.id);
      }
      assert.equal(
        scoreAttempt(
          drawn,
          Object.fromEntries(
            drawn.map((q) => [
              q.id,
              q.kind === "MULTIPLE_CHOICE"
                ? q.definition.correct!.map(String)
                : String(q.definition.correct![0]),
            ]),
          ),
        ),
        10,
      );
      assert(publicQuestions(drawn).every((q) => !("definition" in q)));
    }
  }
});
