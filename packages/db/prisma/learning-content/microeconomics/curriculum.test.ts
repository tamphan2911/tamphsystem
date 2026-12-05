import assert from "node:assert/strict";
import test from "node:test";
import {
  drawQuestions,
  hasRotationCapacity,
  isProgressive,
  scoreAttempt,
  type Answers,
} from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { readCompletionCheck } from "../../../../../apps/web/sites/learn/lib/completionRules";
import { buildMicroeconomics, microBlueprint } from "./index";
import { renderFigure } from "./figures";
import {
  choices,
  duopoly,
  elastic,
  firmChoice,
  inputMix,
  labor,
  marketTax,
  monopoly,
  rent,
} from "./calculations";

test("covers all nine syllabus chapters plus review with bilingual readings and original illustrations", () => {
  const chapters = buildMicroeconomics();
  assert.deepEqual(
    chapters.map((c) => c.key),
    [
      "foundations",
      "markets",
      "consumer",
      "production",
      "costs",
      "competition",
      "monopoly",
      "imperfect",
      "factors",
      "review",
    ],
  );
  const figures = new Set();
  const lessons = chapters.flatMap((c) => c.lessons);
  assert(lessons.length >= 65);
  for (const chapter of chapters) {
    assert(
      chapter.title[1] && chapter.lessons.length >= 5 && chapter.quizzes.length,
    );
    const keys = [...chapter.lessons, ...chapter.quizzes].map(({ key }) => key);
    assert.equal(new Set(keys).size, keys.length);
    for (const lesson of chapter.lessons) {
      assert(
        lesson.titleVi &&
          lesson.contentVi.includes("##") &&
          lesson.content.includes("##"),
      );
      assert(!lesson.content.includes("```"));
      assert(readCompletionCheck(lesson.completionCheck), lesson.key);
      for (const [locale, text] of [
        [0, lesson.content],
        [1, lesson.contentVi],
      ] as const) {
        for (const [, id, lang] of text.matchAll(
          /\/api\/learn\/microeconomics\/figures\/([\w-]+)\?lang=(en|vi)/g,
        )) {
          assert.equal(lang, locale ? "vi" : "en");
          const figure = renderFigure(id!, locale);
          assert(
            figure?.startsWith("<svg") &&
              figure.includes("<title>") &&
              figure.includes("<desc>"),
          );
          assert(!/NaN|Infinity/.test(figure));
          figures.add(id);
        }
      }
    }
  }
  assert(figures.size >= 15);
  assert.equal(renderFigure("constructor", 0), undefined);
});

test("all assessments have a rolling ten-attempt pool, ordered difficulty, and bilingual grading", () => {
  assert(isProgressive(microBlueprint));
  const quizzes = buildMicroeconomics().flatMap((chapter) => chapter.quizzes);
  assert.equal(quizzes.length, 11);
  for (const quiz of quizzes) {
    assert.equal(quiz.questions.length, 48);
    assert(hasRotationCapacity(microBlueprint, quiz.questions));
    assert.equal(
      new Set(quiz.questions.map((question) => question.prompt)).size,
      48,
      quiz.title[0],
    );
    const history: string[][] = [];
    for (let i = 0; i < 16; i++) {
      const recent = new Set(history.slice(-9).flat());
      const questions = drawQuestions(
        microBlueprint,
        quiz.questions,
        recent,
        (items) => items,
      );
      assert(
        questions.every((question) => question.vi && !recent.has(question.id)),
      );
      const response: Answers = Object.fromEntries(
        questions.map((q) => {
          const def = q.definition;
          const value =
            q.kind === "MULTIPLE_CHOICE"
              ? def.correct!.map(String)
              : q.kind === "SINGLE_CHOICE"
                ? String(def.correct![0])
                : q.kind === "SHORT_ANSWER"
                  ? def.accepted![0]!
                  : Object.fromEntries(
                      q.matchIds.map((id, index) => [index, id]),
                    );
          return [q.id, value];
        }),
      );
      assert.equal(scoreAttempt(questions, response), 10);
      history.push(questions.map((q) => q.id));
    }
  }
});

test("check representative worked calculations independently", () => {
  const solve = (item: typeof choices, n: number) =>
    item.caseAt(n).steps.map((step) => step.answer);
  assert.deepEqual(solve(marketTax, 1), [11, 20, 13.5]);
  assert.deepEqual(solve(elastic, 1).slice(0, 2), [270, 72]);
  assert.equal(solve(elastic, 1)[2]!.toFixed(2), "-0.42");
  assert.deepEqual(solve(choices, 1), [10, 10, 50]);
  assert.deepEqual(solve(inputMix, 1), [25, 10, 60]);
  assert.deepEqual(solve(firmChoice, 0), [5, 3, -16]);
  assert.deepEqual(solve(monopoly, 1), [10, 42, 50]);
  assert.deepEqual(solve(duopoly, 1), [30, 28, 56.25]);
  assert.deepEqual(solve(labor, 1), [9, 3, 18]);
  assert.deepEqual(solve(rent, 1), [13, 8, 180]);
});
