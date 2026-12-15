import assert from "node:assert/strict";
import { test } from "node:test";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { drawQuestions, hasRotationCapacity, scoreAttempt } from "../apps/web/sites/learn/lib/exerciseRules";
import { marketAssessmentUnits, marketAssessmentUpdates } from "../packages/db/prisma/learning-content/vietnam-securities-markets/assessment-preparation";
import { vietnamMarketAssessment } from "../packages/db/prisma/learning-content/vietnam-securities-markets/exams";
import { vietnamMarketCourseId as id } from "../packages/db/prisma/learning-content/vietnam-securities-markets/reference";
import { buildVietnamMarketUnits } from "./provision-vietnam-securities-markets";

test("all nine Securities Markets assessments point only to preparation within their evaluated scope", () => {
  const units = buildVietnamMarketUnits();
  const sessions = units.flatMap(({ sessions }) => sessions!.create as { id: string; assessmentKind?: "SECTION_REVIEW" | "MIDTERM" | "FINAL"; type: string }[]);
  const updates = marketAssessmentUpdates();
  const graded = sessions.filter(({ assessmentKind }) => assessmentKind);
  assert.equal(sessions.length, 44);
  assert.equal(graded.length, 9);
  assert.equal(Object.keys(updates).length, graded.length);
  for (const session of graded) {
    const kind = session.assessmentKind!;
    const modules = kind === "MIDTERM"
      ? marketAssessmentUnits.slice(0, 5)
      : kind === "SECTION_REVIEW"
        ? marketAssessmentUnits.filter((unit) => session.id === id + "-" + unit + "-review")
        : marketAssessmentUnits;
    for (const body of updates[session.id]) {
      const routes = [...body.matchAll(/\/sessions\/([\w-]+)/g)].map((match) => match[1]);
      assert.deepEqual(routes, modules.map((unit) => `${id}-${unit}-application`));
      assert.ok(routes.every((route) => sessions.find(({ id }) => id === route)?.type === "LESSON_WORKSHOP"));
      assert.ok(readingBlocks(body).every(({ kind }) => kind === "text"));
    }
    const bank = vietnamMarketAssessment(session.id, modules, kind);
    assert.ok(hasRotationCapacity(bank.blueprint, bank.questions));
    for (const q of bank.questions) {
      assert.ok(q.promptVi && q.definitionVi?.options && q.definition.options);
      assert.equal(q.definitionVi.options.length, q.definition.options.length);
      assert.deepEqual(q.definitionVi.correct, q.definition.correct);
    }
    const used = new Set<string>();
    for (let i = 0; i < 10; i++) {
      const draw = drawQuestions(bank.blueprint, bank.questions, used, (list) => list);
      assert.equal(draw.length, kind === "MIDTERM" ? 15 : kind === "FINAL" ? 21 : 8);
      const answers = Object.fromEntries(draw.map((q) => {
        used.add(q.id);
        const correct = q.definition.correct!.map(String);
        return [q.id, q.kind === "MULTIPLE_CHOICE" ? correct : correct[0]!];
      }));
      assert.equal(scoreAttempt(draw, answers, new Map()), 10);
    }
  }
});
