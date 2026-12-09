import assert from "node:assert/strict";
import { test } from "node:test";
import {
  drawQuestions,
  scoreAttempt,
  hasRotationCapacity,
  type Rule,
} from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { campusQuestions } from "./campus-bank";
import {
  campusMisconceptionRevisions,
  isCampusSection,
} from "./campus-misconceptions";
import { campusModels } from "./campus-assessment-cases";

test("all scenario types replace only the generic distractor, retaining points, keys, and rotation", () => {
  const distinct = new Set<string>();
  for (const section of Object.keys(campusModels)) {
    if (!isCampusSection(section)) assert.fail(section);
    const id = `microeconomics-${section}-example`;
    const rules: Rule[] = [
      {
        poolKey: `microeconomics-${section}`,
        kind: "SINGLE_CHOICE",
        difficulty: "HARD",
        points: 2,
        count: 2,
      },
    ];
    const source = campusQuestions(id, rules, section, []).questions;
    const update = campusMisconceptionRevisions(id, rules, section);
    assert.equal(update.length, 24);
    const replacements = new Map(
      update.map(({ stock, updated }) => [stock.id, updated]),
    );
    for (const { stock, updated } of update) {
      const { definition: before, definitionVi: beforeVi, ...original } = stock;
      const { definition: after, definitionVi: afterVi, ...same } = updated;
      assert.deepEqual(same, original);
      assert.deepEqual(after.correct, before.correct);
      assert.deepEqual(afterVi!.correct, beforeVi!.correct);
      const changed = before.options!.flatMap((option, i) =>
        option !== after.options![i] ? [i] : [],
      );
      assert.equal(changed.length, 1);
      const [index] = changed;
      assert.notEqual(index, before.correct![0]);
      assert.equal(new Set(after.options).size, 3);
      assert.equal(new Set(afterVi!.options).size, 3);
      distinct.add(after.options![index!]!);
    }
    const bank = source.map((q) => replacements.get(q.id) ?? q);
    assert.ok(hasRotationCapacity(rules, bank));
    const recent = new Set<string>();
    for (let draw = 0; draw < 10; draw++) {
      const frozen = drawQuestions(rules, bank, recent, (items) => items);
      for (const q of frozen) {
        assert.ok(!recent.has(q.id));
        recent.add(q.id);
      }
      const answer = Object.fromEntries(
        frozen.map((q) => [q.id, String(q.definition.correct![0])]),
      );
      assert.equal(scoreAttempt(frozen, answer), 10);
    }
  }
  assert.equal(distinct.size, 14);
});
