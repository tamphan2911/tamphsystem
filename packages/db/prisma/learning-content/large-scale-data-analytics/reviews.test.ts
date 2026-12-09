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

const python = process.env.COURSE_ANALYTICS_PYTHON;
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
    assert.deepEqual(
      Object.values(slotCounts(questions, () => 1)),
      [20, 20, 20, 20, 20],
    );

    let pythonPrompts = 0;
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
      if (englishCode.length) pythonPrompts++;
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
    assert(pythonPrompts >= 15);
    const sample = questions.find(({ prompt }) =>
      prompt.includes("\x60\x60\x60python"),
    )!;
    for (const body of [sample.prompt, sample.promptVi!]) {
      const html = renderToStaticMarkup(
        createElement(Markdown, {
          children: body,
          rehypePlugins: [rehypeLearnCode],
        }),
      );
      assert.match(html, /language-python/);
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
