import assert from "node:assert/strict";
import { test } from "node:test";
import {
  economicsModels,
  type EconomicsModel,
} from "../../../../../apps/web/sites/learn/lib/economicsModels";
import {
  drawQuestions,
  hasRotationCapacity,
  isProgressive,
  validRules,
} from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { conceptual, composeAssessment } from "../assessment-banks";
import { buildMicroeconomics, microBlueprint } from "../microeconomics";
import { microEnrichment } from "../microeconomics/enrichment";
import { buildMacroeconomics, macroAssessmentData } from "./index";
import { macroCalculations } from "./calculations";

test("Macroeconomics covers all eight chapters with extended bilingual, varied sequences", () => {
  const course = buildMacroeconomics();
  assert.deepEqual(
    course.map((x) => x.key),
    Object.keys(macroCalculations),
  );
  const withoutExams = course.flatMap((chapter) => [
    ...chapter.sequence,
    chapter.caseStudy,
    chapter.quiz,
    chapter.checkpoint,
  ]);
  assert.equal(withoutExams.length, 94);
  for (const chapter of course) {
    const types = chapter.sequence.map((item) => item.type);
    assert.ok(
      types.includes("LESSON_INTERACTIVE") && types.includes("LESSON_WORKSHOP"),
    );
    assert.ok(
      !types.some(
        (item, i) =>
          item === "LESSON_TEXT" &&
          types[i + 1] === item &&
          types[i + 2] === item,
      ),
    );
    for (const item of [...chapter.sequence, chapter.caseStudy]) {
      assert.ok(
        item.title &&
          item.titleVi &&
          item.content &&
          item.contentVi &&
          item.estimatedMinutes > 0,
      );
      if (item.type === "LESSON_VIDEO") {
        assert.ok(
          item.videoUrl?.startsWith("https://www.youtube.com/watch?v="),
        );
        assert.match(item.content, /English-language video/);
        assert.match(item.contentVi, /Video tiếng Anh/);
      } else {
        assert.ok(
          item.completionCheck?.optionsVi.length ===
            item.completionCheck?.options.length,
        );
      }
    }
    for (const quiz of [chapter.quiz, chapter.checkpoint])
      assert.ok(hasRotationCapacity(microBlueprint, quiz.questions));
  }
});

test("Macro reviews and exams preserve scoped blueprints across full ten-attempt windows", () => {
  const modules = buildMacroeconomics().map(({ key }, index) => {
    const { terms, applied } = macroAssessmentData(key, index);
    return {
      id: key,
      questions: [
        ...applied,
        ...conceptual(terms.map(([term, meaning]) => ({ term, meaning }))),
      ],
    };
  });
  for (const [index, modulesInScope] of [
    ...modules.map((module) => ({
      kind: "SECTION_REVIEW" as const,
      scope: [module],
    })),
    { kind: "MIDTERM" as const, scope: modules.slice(0, 6) },
    { kind: "FINAL" as const, scope: modules },
  ].entries()) {
    const { blueprint, questions } = composeAssessment(
      `macro-test-${index}`,
      modulesInScope.scope,
      modulesInScope.kind,
    );
    assert.ok(validRules(blueprint) && isProgressive(blueprint));
    const used: string[][] = [];
    const ref = new Map(questions.map((item) => [item.id, item.poolKey]));
    const shape = blueprint.flatMap((rule) =>
      Array.from({ length: rule.count }, () => [
        rule.kind,
        rule.difficulty,
        rule.points,
        rule.poolKey,
      ]),
    );
    for (let attempt = 0; attempt < 20; attempt++) {
      const recent = new Set(used.slice(-9).flat());
      const draw = drawQuestions(blueprint, questions, recent, (items) =>
        attempt % 2 ? items.reverse() : items,
      );
      assert.ok(draw.every((item) => item.vi && !recent.has(item.id)));
      assert.deepEqual(
        draw.map((item) => [
          item.kind,
          item.difficulty,
          item.points,
          ref.get(item.id),
        ]),
        shape,
      );
      used.push(draw.map((item) => item.id));
    }
  }
});

test("interactive models move predictably and have finite values at slider endpoints", () => {
  for (const model of Object.values(economicsModels) as EconomicsModel[]) {
    const [min, max, initial] = model.slider;
    assert.ok(min < max && initial >= min && initial <= max);
    for (const value of [min, initial, max]) {
      const snapshot = model.sample(value);
      assert.ok(snapshot.values.every(([, amount]) => Number.isFinite(amount)));
      if (snapshot.point)
        assert.ok(
          snapshot.point.every(
            (position, axis) => position >= 0 && position <= model.range[axis]!,
          ),
        );
    }
  }
  assert.deepEqual(
    economicsModels["keynesian-cross"].sample(120).point,
    [480, 480],
  );
  assert.deepEqual(economicsModels["money-market"].sample(140).point, [140, 3]);
  assert.deepEqual(economicsModels.monopoly.sample(30).point, [30, 60]);
  assert.equal(economicsModels.deflator.sample(2.5).values[2]?.[1], 125);
});

test("Microeconomics enrichment adds different formats without replacing original lessons", () => {
  const chapters = buildMicroeconomics();
  const additions = chapters.map(({ key }, index) =>
    microEnrichment(key, index),
  );
  assert.ok(
    additions.every(
      (item) =>
        item?.clinic.type === "LESSON_WORKSHOP" && item.workshop.contentVi,
    ),
  );
  assert.equal(additions.filter((item) => item?.lab).length, 6);
  assert.equal(additions.filter((item) => item?.video).length, 3);
  assert.equal(additions.filter((item) => item?.practice).length, 5);
});
