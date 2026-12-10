import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Markdown from "react-markdown";
import {
  drawQuestions,
  hasRotationCapacity,
  publicQuestions,
  scoreAttempt,
  slotCounts,
  validRules,
  type Answers,
} from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { rehypeLearnCode } from "../../../../../apps/web/sites/learn/lib/rehypeLearnCode";
import { analyticsReview, analyticsReviewBanks } from "./reviews";
import { baselineBank } from "./baseline-review";
import { distributedBank } from "./distributed-review";
import { analyticsOpening } from "./opening";
import { analyticsAnalysis } from "./analysis";
import { analyticsReport } from "./reproducibility";
import { joinBank } from "./join-review";
import { sqlBank } from "./sql-review";

const python = process.env.COURSE_ANALYTICS_PYTHON;
test("every drafted section has its own timed review", () => {
  const keys = [...analyticsOpening, ...analyticsAnalysis, analyticsReport].map(
    ({ key }) => key,
  );
  assert.deepEqual(Object.keys(analyticsReviewBanks), keys);
  const reviewQuestions = keys.flatMap((key) =>
    analyticsReview(key).questions.map(({ id }) => id),
  );
  assert.equal(new Set(reviewQuestions).size, 945);
});

test(
  "SQL traces reproduce NULL handling, conditional counts and post-join filtering",
  { skip: !python },
  () => {
    type Trace = [
      query: string,
      sql: string,
      params: (string | number | null)[][],
      expected: unknown[][],
    ];
    const traces: Trace[] = [];
    const query = (prompt: string) =>
      prompt.split("\x60\x60\x60sql\n")[1]!.split("\x60\x60\x60")[0]!;
    for (const { prompt } of sqlBank.easy.find(({ key }) => key === "count")!
      .cases) {
      const statement = query(prompt[0]);
      const [, hub, service] =
        statement.match(/hub = '([^']+)' AND service = '([^']+)'/) ?? [];
      traces.push([
        statement,
        "INSERT INTO shipments VALUES (?, ?, ?)",
        [
          [hub!, service!, 0],
          [hub!, service!, 9],
          [hub!, service!, null],
        ],
        [[2]],
      ]);
    }
    for (const { prompt } of sqlBank.medium.find(
      ({ key }) => key === "conditional-count",
    )!.cases) {
      const statement = query(prompt[0]);
      const [, threshold, hub] =
        statement.match(/elapsed_hours <= (\d+)[\s\S]+hub = '([^']+)'/) ?? [];
      const entries: Trace[2] = [
        [hub!, "x", +threshold!],
        [hub!, "x", +threshold! + 1],
        [hub!, "x", null],
      ];
      traces.push([
        statement,
        "INSERT INTO shipments VALUES (?, ?, ?)",
        entries,
        [[3]],
      ]);
      traces.push([
        statement.replace("COUNT(CASE", "SUM(CASE"),
        "INSERT INTO shipments VALUES (?, ?, ?)",
        entries,
        [[1]],
      ]);
    }
    for (const { prompt } of sqlBank.hard.find(
      ({ key }) => key === "where-before-group",
    )!.cases) {
      const statement = query(prompt[0]);
      traces.push([
        statement,
        "INSERT INTO shipments VALUES (?, ?, ?)",
        [
          ["C", "none", null],
          ["C", "x", null],
          ["C", "x", 4],
        ],
        [["C", "x", 1]],
      ]);
    }
    for (const { prompt } of joinBank.hard.find(({ key }) => key === "where")!
      .cases) {
      traces.push([
        query(prompt[0]),
        "INSERT INTO manifest VALUES (?, ?, ?)",
        [
          ["001", "B", "none"],
          ["002", "B", "blank"],
          ["003", "B", "known"],
        ],
        [["003"]],
      ]);
    }
    const observed = execFileSync(
      python!,
      [
        "-c",
        `import json, sqlite3, sys
results = []
for statement, insert, rows, expected in json.load(sys.stdin):
    with sqlite3.connect(":memory:") as db:
        db.executescript("""
          CREATE TABLE shipments(hub TEXT, service TEXT, elapsed_hours INT);
          CREATE TABLE manifest(shipment_id TEXT, hub TEXT, service TEXT);
          CREATE TABLE routes(hub TEXT, service TEXT, route_km INT);
          INSERT INTO routes VALUES ('B', 'blank', NULL), ('B', 'known', 25);
        """)
        db.executemany(insert, rows)
        results.append(db.execute(statement).fetchall())
print(json.dumps(results))`,
      ],
      { input: JSON.stringify(traces), encoding: "utf8" },
    );
    assert.deepEqual(
      JSON.parse(observed),
      traces.map((trace) => trace[3]),
    );
  },
);

test(
  "the baseline and partition-rate code traces reproduce their grading assumptions",
  { skip: !python },
  () => {
    const tests = [
      {
        cases: baselineBank.medium.find(({ key }) => key === "count-v-size")!
          .cases,
        result: "int(a), int(b)",
        expected: "(3, 2)",
      },
      {
        cases: baselineBank.hard.find(({ key }) => key === "zero-fill")!.cases,
        result: "int(measured), int(on_time)",
        expected: "(2, 1)",
      },
      {
        cases: baselineBank.hard.find(({ key }) => key === "truthiness")!.cases,
        result: "len(kept), on_time, 0 in kept",
        expected: "(1, 1, False)",
      },
    ];
    for (const { cases, result, expected } of tests) {
      for (const { prompt } of cases) {
        const code = prompt[0]
          .split("\x60\x60\x60python\n")[1]!
          .split("\x60\x60\x60")[0]!;
        assert.equal(
          execFileSync(
            python!,
            [
              "-c",
              "import pandas as pd\n" + code + "\nprint((" + result + "))",
            ],
            { encoding: "utf8" },
          ).trim(),
          expected,
        );
      }
    }
    const cases = distributedBank.hard.find(
      ({ key }) => key === "unweighted",
    )!.cases;
    for (const [index, { prompt }] of cases.entries()) {
      const code = prompt[0]
        .split("\x60\x60\x60python\n")[1]!
        .split("\x60\x60\x60")[0]!;
      const observed = Number(
        execFileSync(python!, ["-c", code + "\nprint(combined)"], {
          encoding: "utf8",
        }),
      );
      assert.notEqual(observed, 3 / (index + 8));
      assert.equal(observed, (1 + 2 / (index + 7)) / 2);
    }
  },
);

for (const key of Object.keys(
  analyticsReviewBanks,
) as (keyof typeof analyticsReviewBanks)[]) {
  test(`${key} has ten valid non-repeating bilingual draws without exposing grading keys`, () => {
    const { blueprint, questions, seconds } = analyticsReview(key);
    assert(validRules(blueprint));
    assert(hasRotationCapacity(blueprint, questions));
    assert.equal(seconds, 32 * 60);
    assert.equal(new Set(questions.map(({ id }) => id)).size, questions.length);
    assert.deepEqual(Object.values(slotCounts(questions, () => 1)), [
      key === "local-and-distributed"
        ? 80
        : key === "trustworthy-baseline"
          ? 40
          : key === "ingestion-and-storage"
            ? 75
            : key === "dataframe-transforms"
              ? 35
              : key === "sql-and-exploration"
                ? 55
                : key === "reproducible-report"
                  ? 25
                  : 20,
      key === "dataframe-transforms" ? 30 : 20,
      key === "dataframe-transforms"
        ? 50
        : key === "sql-and-exploration"
          ? 55
          : key === "ingestion-and-storage"
            ? 30
            : key === "trustworthy-baseline"
              ? 50
              : key === "reproducible-report"
                ? 55
                : key === "local-and-distributed"
                  ? 25
                  : 20,
      20,
      20,
    ]);

    let codePrompts = 0;
    for (const {
      kind,
      prompt,
      promptVi,
      definition,
      definitionVi,
    } of questions) {
      assert(promptVi);
      assert.notEqual(prompt, promptVi);
      const englishCode = prompt.split("\x60\x60\x60").slice(1, 2);
      assert.deepEqual(englishCode, promptVi.split("\x60\x60\x60").slice(1, 2));
      if (englishCode.length) codePrompts++;
      assert(definitionVi);
      if (kind === "MATCHING") {
        for (const localized of [definition, definitionVi]) {
          assert.equal(localized.pairs?.length, 3);
          assert.equal(
            new Set(localized.pairs!.map(({ left }) => left)).size,
            3,
          );
          assert.equal(
            new Set(localized.pairs!.map(({ right }) => right)).size,
            3,
          );
        }
      } else {
        assert(kind === "SINGLE_CHOICE" || kind === "MULTIPLE_CHOICE");
        assert.equal(
          definition.correct?.length,
          kind === "SINGLE_CHOICE" ? 1 : 2,
        );
        assert.deepEqual(definition.correct, definitionVi.correct);
        for (const localized of [definition, definitionVi]) {
          assert.equal(localized.options?.length, 4);
          assert.equal(new Set(localized.options).size, 4);
        }
      }
    }
    assert(codePrompts >= 15);
    const sample = questions.find(({ prompt }) =>
      /\x60\x60\x60(?:python|sql)/.test(prompt),
    )!;
    for (const body of [sample.prompt, sample.promptVi!]) {
      const html = renderToStaticMarkup(
        createElement(Markdown, {
          children: body,
          rehypePlugins: [rehypeLearnCode],
        }),
      );
      assert.match(html, /language-(?:python|sql)/);
      assert.match(html, /class="token /);
    }

    const previous = new Set<string>();
    for (let attempt = 0; attempt < 10; attempt++) {
      const frozen = drawQuestions(blueprint, questions, previous, (values) =>
        attempt % 2 ? [...values].reverse() : values,
      );
      assert.equal(frozen.length, 10);
      assert.equal(frozen[0]?.difficulty, "EASY");
      assert.equal(frozen.at(-1)?.difficulty, "HARD");
      const answers: Answers = {};
      for (const item of frozen) {
        assert(!previous.has(item.id), item.id);
        previous.add(item.id);
        assert(item.vi);
        assert.equal(item.vi.right.length, item.right.length);
        assert.deepEqual(
          item.vi.right.map(({ id }) => id),
          item.right.map(({ id }) => id),
        );
        answers[item.id] =
          item.kind === "MATCHING"
            ? Object.fromEntries(
                item.matchIds.map((id, index) => [String(index), id]),
              )
            : item.kind === "SINGLE_CHOICE"
              ? String(item.definition.correct![0])
              : item.definition.correct!.map(String);
      }
      assert.equal(scoreAttempt(frozen, answers), 10);
      assert.equal(scoreAttempt(frozen, {}), 0);
      assert(
        publicQuestions(frozen).every(
          (item) => !("definition" in item) && !("matchIds" in item),
        ),
      );
    }
    assert.equal(previous.size, 100);
  });
}
