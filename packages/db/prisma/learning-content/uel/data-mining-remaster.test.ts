import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { assessmentPlacement } from "../../../../../apps/web/sites/learn/lib/assessmentStructure";
import { readCompletionCheck } from "../../../../../apps/web/sites/learn/lib/completionRules";
import {
  drawQuestions,
  scoreAttempt,
} from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { buildBank } from "./bank";
import { dataMiningModules } from "./data-mining";
import { dataMiningBank } from "./data-mining-bank";
import { miningEvidenceQuestion } from "./data-mining-evidence-questions";
import { miningCompositeQuestion } from "./data-mining-composite-questions";
import {
  miningAppliedQuestion,
  miningRecognitionPrompt,
} from "./data-mining-applied-questions";
import { miningReadings } from "./data-mining-readings";
import {
  dataMiningWorkshops,
  miningIntroduction,
  miningSynthesis,
  miningWorkshop,
  type MiningSection,
} from "./data-mining-workshops";
import { buildUelCourse } from "./index";

const { modules } = buildUelCourse("data-mining", dataMiningModules);
const asset = (name: string) =>
  readFileSync(
    new URL(
      "../../../../../apps/web/public/course-materials/practice/data-mining/" +
        name,
      import.meta.url,
    ),
    "utf8",
  ).replace(/\r\n/g, "\n");

test("Data Mining has a complete bilingual spreadsheet or Weka path", () => {
  assert.deepEqual(
    Object.keys(dataMiningWorkshops),
    dataMiningModules.map(({ key }) => key),
  );
  for (const { id, material, sessions } of modules) {
    const key = material.key as MiningSection;
    const intro = miningIntroduction(key);
    const lab = miningWorkshop(key);
    assert.equal(intro.type, "LESSON_INTRODUCTION");
    assert.ok(intro.content.includes("Topics covered"), id);
    assert.ok(intro.contentVi.includes("Nội dung chính"), id);
    assert.equal(lab.type, "LESSON_WORKSHOP");
    assert.ok(readCompletionCheck(lab.completionCheck), id);
    assert.ok(!intro.content.includes("[Source]"), id);
    for (const body of [lab.content, lab.contentVi]) {
      assert.ok(!body.includes("\x60\x60\x60"), id);
      for (const link of body.matchAll(
        /\/course-materials\/practice\/data-mining\/([a-z.-]+)/g,
      ))
        assert.ok(asset(link[1]!), link[1]);
    }
    assert.ok(
      sessions.some((row) => row.type === "EXERCISE_CODING"),
      "old session should remain addressable",
    );
  }
  for (const key of Object.keys(miningReadings))
    assert(
      modules.some((m) =>
        m.sessions.some((s) => m.material.key + "-" + s.key === key),
      ),
      key,
    );
  assert.ok(readCompletionCheck(miningSynthesis.completionCheck));
});

test("synthetic ARFF and event files produce the workshop results", () => {
  const parse = (name: string) =>
    asset(name).split("@data\n")[1]!.trim().split("\n");
  const values = parse("handling-times.arff")
    .filter((v) => v !== "?")
    .map(Number);
  assert.deepEqual(
    [values.length, values[2], values.reduce((a, b) => a + b) / values.length],
    [5, 6, 16],
  );
  const jan = parse("january-orders.arff").map((x) => x.split(","));
  const feb = parse("february-orders.arff").map((x) => x.split(","));
  assert.equal(
    asset("january-orders.arff").split("@data")[0],
    asset("february-orders.arff").split("@data")[0],
  );
  assert.equal(jan.filter((r) => r[2] === r[3]).length, 12);
  assert.deepEqual(
    ["yes,yes", "yes,no", "no,yes", "no,no"].map(
      (pair) => feb.filter((r) => r.slice(2).join(",") === pair).length,
    ),
    [1, 2, 1, 4],
  );
  const events = asset("checkout-events.csv")
    .trim()
    .split("\n")
    .slice(1)
    .map((x) => x.split(","));
  assert.deepEqual(
    ["eligible", "complete"].map(
      (type) =>
        new Set(events.filter((r) => r[3] === type).map((r) => r[1])).size,
    ),
    [3, 2],
  );
});

test("all eleven bilingual banks fit ten non-repeating draws and preserve scope and points", () => {
  const placement = assessmentPlacement(modules)!;
  const groups = [
    ...modules.map((module) => ({
      id: module.id + "-section-review-v1",
      kind: "SECTION_REVIEW" as const,
      scope: [module],
    })),
    {
      id: "data-mining-midterm-v1",
      kind: "MIDTERM" as const,
      scope: modules.filter(({ id }) => placement.midtermScope.includes(id)),
    },
    { id: "data-mining-final-v1", kind: "FINAL" as const, scope: modules },
  ];
  const compositeCounts = { matching: 0, multi: 0 };
  for (const { id, kind, scope } of groups) {
    const old = buildBank(id, scope, kind);
    const bank = dataMiningBank(id, old.blueprint, scope);
    const { blueprint } = bank;
    let evidenceCount = 0;
    let appliedCount = 0;
    const questions = bank.questions.map((question) => {
      const composite = miningCompositeQuestion(question);
      if (composite) {
        assert.notEqual(composite.prompt, question.prompt);
        assert.notEqual(composite.prompt, composite.promptVi);
        if (question.kind === "MATCHING") {
          compositeCounts.matching++;
          assert.equal(composite.definition.pairs?.length, 3);
          assert.equal(composite.definitionVi.pairs?.length, 3);
        } else {
          compositeCounts.multi++;
          assert.equal(new Set(composite.definition.options).size, 4);
          assert.equal(new Set(composite.definitionVi.options).size, 4);
          assert.equal(composite.definition.correct?.length, 2);
          assert.deepEqual(
            composite.definition.correct,
            composite.definitionVi.correct,
          );
        }
        const revised = { ...question, ...composite };
        const rule = blueprint.find(
          (r) =>
            r.kind === revised.kind &&
            r.difficulty === revised.difficulty &&
            r.poolKey === revised.poolKey,
        )!;
        const [frozen] = drawQuestions(
          [{ ...rule, count: 1 }],
          [revised],
          new Set(),
          (x) => x.reverse(),
        );
        assert.ok(frozen);
        const answer =
          revised.kind === "MATCHING"
            ? Object.fromEntries(frozen.matchIds.map((value, i) => [i, value]))
            : frozen.definition.correct!.map(String).reverse();
        const wrong =
          revised.kind === "MATCHING"
            ? Object.fromEntries(
                frozen.matchIds.map((_, i) => [
                  i,
                  frozen.matchIds[(i + 1) % 3],
                ]),
              )
            : [0, 1, 2, 3]
                .filter((i) => !frozen.definition.correct!.includes(i))
                .map(String);
        assert.equal(scoreAttempt([frozen], { [frozen.id]: answer }), 10);
        assert.equal(scoreAttempt([frozen], { [frozen.id]: wrong }), 0);
        return revised;
      }
      const index = Number(question.id.split("-").at(-1));
      const evidence = miningEvidenceQuestion(question, index);
      if (!evidence) {
        const applied = miningAppliedQuestion(question);
        if (!applied) return question;
        appliedCount++;
        assert.deepEqual(
          applied.definition.correct,
          applied.definitionVi.correct,
        );
        assert.equal(new Set(applied.definition.options).size, 3);
        assert.equal(new Set(applied.definitionVi.options).size, 3);
        return { ...question, ...applied };
      }
      evidenceCount++;
      assert.equal(question.difficulty, "HARD");
      assert.equal(question.kind, "SINGLE_CHOICE");
      assert.deepEqual(
        evidence.definition.correct,
        evidence.definitionVi.correct,
      );
      assert.notEqual(evidence.prompt, evidence.promptVi);
      return { ...question, ...evidence };
    });
    assert.equal(evidenceCount, 2 * scope.length, id);
    assert.equal(appliedCount, 16 * scope.length, id);
    assert.ok(
      !questions.some(({ prompt }) => prompt.includes(miningRecognitionPrompt)),
    );
    for (const { id: poolKey } of scope) {
      for (const difficulty of ["EASY", "MEDIUM"]) {
        const prompts = questions.filter(
          (q) =>
            q.poolKey === poolKey &&
            q.difficulty === difficulty &&
            q.kind === "SINGLE_CHOICE",
        );
        assert.equal(
          new Set(prompts.map(({ prompt }) => prompt)).size,
          prompts.length,
        );
      }
    }
    assert.equal(
      blueprint.reduce((n, rule) => n + rule.points * rule.count, 0),
      old.blueprint.reduce((n, rule) => n + rule.points * rule.count, 0),
    );
    assert.deepEqual(
      new Set(blueprint.map((r) => r.poolKey)),
      new Set(scope.map(({ id }) => id)),
    );
    const history: string[][] = [];
    for (let i = 0; i < 20; i++) {
      const recent = new Set(history.slice(-9).flat());
      const draw = drawQuestions(blueprint, questions, recent, (x) => x);
      for (const question of draw) {
        assert.ok(!recent.has(question.id), id);
        assert.ok(question.vi?.prompt, question.id);
        assert.equal(
          new Set(question.options).size,
          question.options.length,
          question.id,
        );
        assert.equal(
          new Set(question.vi.options).size,
          question.vi.options.length,
          question.id,
        );
        assert.equal(
          new Set(question.left).size,
          question.left.length,
          question.id,
        );
        assert.equal(
          new Set(question.right.map((x) => x.text)).size,
          question.right.length,
          question.id,
        );
      }
      history.push(draw.map(({ id }) => id));
    }
  }
  assert.deepEqual(compositeCounts, { matching: 408, multi: 384 });
});
