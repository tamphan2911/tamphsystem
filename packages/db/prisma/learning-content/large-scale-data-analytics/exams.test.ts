import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { test } from "node:test";
import {
  drawQuestions,
  hasRotationCapacity,
  isProgressive,
  publicQuestions,
  scoreAttempt,
  validRules,
  type Answer,
  type BankQuestion,
} from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import {
  analyticsDraftSequence,
  analyticsExam,
  analyticsExamPlacement,
} from "./exams";
import { finalSql } from "./final-reporting";
import { analyticsReview, analyticsReviewBanks } from "./reviews";

test("the current midterm follows transformations and the final covers the full draft", () => {
  assert.equal(
    analyticsExamPlacement.midtermModuleId,
    "large-scale-data-analytics-dataframe-transforms",
  );
  assert.equal(analyticsExamPlacement.midtermPercent, 67);
  assert.equal(
    analyticsExamPlacement.finalModuleId,
    "large-scale-data-analytics-reproducible-report",
  );
  const scope = (kind: "MIDTERM" | "FINAL") => [
    ...new Set(analyticsExam(kind).blueprint.map(({ poolKey }) => poolKey)),
  ];
  assert.deepEqual(
    scope("MIDTERM"),
    analyticsDraftSequence.slice(0, 4).map(({ id }) => id),
  );
  assert.deepEqual(
    scope("FINAL"),
    analyticsDraftSequence.map(({ id }) => id),
  );
});

test("the full draft meets the instructional plan without counting the optional diagnostic", () => {
  const counts = analyticsDraftSequence.map(
    ({ sessions }) =>
      sessions.filter(({ type }) => type !== "LESSON_EXPLORATION").length,
  );
  assert.deepEqual(counts, [22, 25, 27, 26, 27, 23]);
  assert.equal(
    counts.reduce((a, b) => a + b, 0),
    150,
  );
});

test("exam questions are independent of section reviews and of each other", () => {
  const previous = new Set<string>();
  const ids = new Set<string>();
  function signatures(q: BankQuestion, lang: "en" | "vi") {
    const definition = lang === "en" ? q.definition : q.definitionVi!;
    const prompt = lang === "en" ? q.prompt : q.promptVi;
    return [
      JSON.stringify([
        q.poolKey,
        q.kind,
        lang,
        prompt,
        [...(definition.options ?? [])].sort(),
        [...(definition.pairs ?? [])]
          .map(({ left, right }) => [left, right])
          .sort(),
      ]),
    ];
  }
  for (const bank of [
    ...(
      Object.keys(analyticsReviewBanks) as (keyof typeof analyticsReviewBanks)[]
    ).map(analyticsReview),
    analyticsExam("MIDTERM"),
    analyticsExam("FINAL"),
  ]) {
    for (const q of bank.questions) {
      assert(!ids.has(q.id));
      ids.add(q.id);
      for (const lang of ["en", "vi"] as const) {
        for (const signature of signatures(q, lang)) {
          assert(!previous.has(signature), signature);
          previous.add(signature);
        }
      }
    }
  }
});

for (const [kind, size, minutes] of [
  ["MIDTERM", 12, 32],
  ["FINAL", 18, 48],
] as const) {
  test(`${kind} has ten fresh bilingual draws with correct weighting and private keys`, () => {
    const { blueprint, questions, seconds } = analyticsExam(kind);
    assert(validRules(blueprint));
    assert(isProgressive(blueprint));
    assert(hasRotationCapacity(blueprint, questions));
    assert.equal(seconds, minutes * 60);
    for (const q of questions) {
      assert(q.promptVi && q.definitionVi);
      assert.deepEqual(
        q.prompt.match(/\x60\x60\x60[\s\S]*?\x60\x60\x60/g),
        q.promptVi.match(/\x60\x60\x60[\s\S]*?\x60\x60\x60/g),
      );
      if (q.kind === "MATCHING") {
        for (const { pairs } of [q.definition, q.definitionVi]) {
          assert.equal(pairs?.length, 3);
          assert.equal(new Set(pairs!.map(({ left }) => left)).size, 3);
          assert.equal(new Set(pairs!.map(({ right }) => right)).size, 3);
        }
      } else {
        assert(q.kind === "SINGLE_CHOICE" || q.kind === "MULTIPLE_CHOICE");
        assert.deepEqual(q.definition.correct, q.definitionVi.correct);
        for (const { options, correct } of [q.definition, q.definitionVi]) {
          assert.equal(options?.length, 4);
          assert.equal(new Set(options).size, 4);
          assert.equal(correct?.length, q.kind === "SINGLE_CHOICE" ? 1 : 2);
        }
      }
    }
    const recent = new Set<string>();
    for (let attempt = 0; attempt < 10; attempt++) {
      const items = drawQuestions(blueprint, questions, recent, (xs) =>
        attempt % 2 ? [...xs].reverse() : xs,
      );
      assert.equal(items.length, size);
      for (const { id, vi } of items) {
        assert(!recent.has(id));
        recent.add(id);
        assert(vi);
      }
      const answers = Object.fromEntries(
        items.map((q): [string, Answer] => [
          q.id,
          q.kind === "MATCHING"
            ? Object.fromEntries(q.matchIds.map((id, i) => [String(i), id]))
            : q.kind === "SINGLE_CHOICE"
              ? String(q.definition.correct![0])
              : q.definition.correct!.map(String),
        ]),
      );
      assert.equal(scoreAttempt(items, answers), 10);
      assert.equal(scoreAttempt(items, {}), 0);
      assert(
        publicQuestions(items).every(
          (q) => !("definition" in q) && !("matchIds" in q),
        ),
      );
    }
    assert.equal(recent.size, size * 10);
  });
}

const python = process.env.COURSE_ANALYTICS_PYTHON;
test(
  "final SQL snippets preserve measured zero and expose the denominator bug",
  { skip: !python },
  () => {
    const query = (prompt: string) =>
      prompt.split("\x60\x60\x60sql\n")[1]!.split("\x60\x60\x60")[0]!;
    const read = finalSql.easy.find(({ key }) => key === "known-count")!.cases;
    const filter = finalSql.hard.find(
      ({ key }) => key === "wrong-filter",
    )!.cases;
    const levels = [5, 8, 11, 14, 17];
    const checks = read.flatMap(({ prompt }, i) => {
      const statement = query(prompt[0]);
      const hub = statement.match(/hub = '([^']+)'/)![1];
      return [
        { sql: statement, hub, result: [[levels[i]]] },
        {
          sql: query(filter[i]!.prompt[0]),
          hub,
          result: [["express", levels[i], levels[i]]],
        },
      ];
    });
    const raw = execFileSync(
      python!,
      [
        "-c",
        `import json, sqlite3, sys
levels, checks = json.load(sys.stdin)
out = []
for i, check in enumerate(checks):
    hub = check["hub"]
    with sqlite3.connect(":memory:") as db:
        db.execute("CREATE TABLE manifest(hub TEXT, service TEXT, elapsed_hours INTEGER)")
        count = levels[i // 2]
        values = [(hub, "express", hours) for hours in range(count)]
        values.append((hub, "standard", None))
        if i % 2:
            values.append((hub, "express", None))
        db.executemany("INSERT INTO manifest VALUES (?,?,?)", values)
        out.append(db.execute(check["sql"]).fetchall())
print(json.dumps(out))`,
      ],
      { encoding: "utf8", input: JSON.stringify([levels, checks]) },
    );
    assert.deepEqual(
      JSON.parse(raw),
      checks.map(({ result }) => result),
    );
  },
);
