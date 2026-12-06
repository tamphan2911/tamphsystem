import assert from "node:assert/strict";
import { test } from "node:test";
import { composeAssessment } from "../assessment-banks";
import {
  drawQuestions,
  hasRotationCapacity,
  validRules,
  isProgressive,
} from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { simulatedRepayment } from "../../../../../apps/web/sites/learn/lib/researchMix";
import { buildResearchMethods } from "./index";
import { researchEnrichment, researchFinalProject } from "./final-project";
import { researchPracticeBlueprint, researchQuestionBank } from "./bank";

test("the syllabus and three applied tools sections are bilingual", () => {
  const sections = buildResearchMethods();
  assert.deepEqual(
    sections.map((item) => item.key),
    [
      "foundations",
      "design",
      "search",
      "endnote",
      "measurement",
      "methods",
      "analysis",
      "journals",
      "writing",
    ],
  );
  assert.equal(sections.flatMap((item) => item.sessions).length, 55);
  for (const section of sections) {
    assert.ok(section.sessions.some((item) => item.type === "LESSON_WORKSHOP"));
    for (const session of section.sessions) {
      assert.ok(
        session.titleVi && session.contentVi && session.estimatedMinutes > 0,
      );
      if (session.type === "LESSON_VIDEO") {
        assert.match(session.content, /English-language video/i);
        assert.match(session.contentVi, /Video tiếng Anh/);
      } else {
        const check = session.completionCheck;
        assert.ok(
          check &&
            check.optionsVi.length === check.options.length &&
            check.correct < check.options.length,
        );
      }
    }
  }
  const journal = sections.find((section) => section.key === "journals")!;
  assert.ok(
    journal.sessions.some(
      (item) =>
        item.content.includes("3126-3259") &&
        item.contentVi.includes("2588-1051"),
    ),
  );
  assert.ok(
    sections
      .find((section) => section.key === "endnote")!
      .sessions.some((item) => item.content.includes("endnote-practice.ris")),
  );
});

test("practice and exams draw stable, scoped questions for ten-attempt windows", () => {
  const modules = buildResearchMethods().map(({ key, questions }) => {
    const assessment = researchQuestionBank(key, "assessment");
    assert.ok(hasRotationCapacity(researchPracticeBlueprint, questions));
    assert.ok(questions.every((q) => q.promptVi && q.definitionVi));
    assert.ok(assessment.every((q) => q.promptVi && q.definitionVi));
    assert.notDeepEqual(
      questions.find((q) => q.kind === "SINGLE_CHOICE")?.definition,
      assessment.find((q) => q.kind === "SINGLE_CHOICE")?.definition,
    );
    return {
      id: key,
      questions: assessment,
      hardKind: "MULTIPLE_CHOICE" as const,
    };
  });
  for (const [i, item] of [
    ...modules.map((module) => ({
      kind: "SECTION_REVIEW" as const,
      scope: [module],
    })),
    { kind: "MIDTERM" as const, scope: modules.slice(0, 7) },
    { kind: "FINAL" as const, scope: modules },
  ].entries()) {
    const { blueprint, questions } = composeAssessment(
      `research-test-${i}`,
      item.scope,
      item.kind,
    );
    assert.ok(validRules(blueprint) && isProgressive(blueprint));
    const scope = new Map(questions.map((q) => [q.id, q.poolKey]));
    const shape = blueprint.flatMap((rule) =>
      Array.from({ length: rule.count }, () => [
        rule.kind,
        rule.difficulty,
        rule.points,
        rule.poolKey,
      ]),
    );
    const history: string[][] = [];
    for (let attempt = 0; attempt < 20; attempt++) {
      const recent = new Set(history.slice(-9).flat());
      const draw = drawQuestions(blueprint, questions, recent, (items) =>
        attempt % 2 ? items.reverse() : items,
      );
      assert.ok(draw.every((q) => q.vi && !recent.has(q.id)));
      assert.deepEqual(
        draw.map((q) => [q.kind, q.difficulty, q.points, scope.get(q.id)]),
        shape,
      );
      history.push(draw.map((q) => q.id));
    }
  }
});

test("Simpson lab reverses the pooled comparison as composition changes", () => {
  assert.deepEqual(simulatedRepayment(70), {
    reminder: 55,
    comparison: 70,
    standardizedReminder: 80,
    comparisonHigh: 20,
  });
  assert.equal(simulatedRepayment(20).reminder, 80);
  assert.equal(simulatedRepayment(40).reminder, 70);
});

test("all nine sections have new bilingual proposal-preparation sessions", () => {
  const sections = buildResearchMethods();
  const added = sections.flatMap(({ key }, i) => researchEnrichment(key, i));
  assert.equal(added.length, 28);
  assert.ok(
    added.every(
      (item) => item.contentVi && item.completionCheck?.optionsVi.length === 3,
    ),
  );
  assert.equal(researchFinalProject.type, "PROJECT");
  assert.match(researchFinalProject.content, /RIS/);
  assert.match(researchFinalProject.contentVi, /UTF-8/);
});
