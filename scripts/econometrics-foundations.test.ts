import assert from "node:assert/strict";
import { statSync } from "node:fs";
import { test } from "node:test";
import {
  drawQuestions,
  hasRotationCapacity,
  scoreAttempt,
  type Answers,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { isLessonPracticeFile } from "../apps/web/sites/learn/lib/lessonDownloads";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import {
  projectRubricFor,
  projectSlotsFor,
  requiresProjectInstructor,
} from "../apps/web/sites/learn/lib/projectRules";
import {
  econometricsCapstone,
  econometricsCapstoneId,
} from "../packages/db/prisma/learning-content/econometrics/capstone";
import { economicDataReview } from "../packages/db/prisma/learning-content/econometrics/economic-data-review";
import {
  econometricsExam,
  finalScope,
  midtermScope,
} from "../packages/db/prisma/learning-content/econometrics/exams";
import { inferenceReview } from "../packages/db/prisma/learning-content/econometrics/inference-review";
import { diagnosticsReview } from "../packages/db/prisma/learning-content/econometrics/diagnostics-review";
import { binaryOutcomesReview } from "../packages/db/prisma/learning-content/econometrics/binary-outcomes-review";
import {
  binaryOutcomes,
  binaryOutcomesRows,
} from "../packages/db/prisma/learning-content/econometrics/binary-outcomes";
import { panelDataReview } from "../packages/db/prisma/learning-content/econometrics/panel-data-review";
import {
  panelData,
  panelDataRows,
} from "../packages/db/prisma/learning-content/econometrics/panel-data";
import { timeSeriesReview } from "../packages/db/prisma/learning-content/econometrics/time-series-review";
import {
  timeSeries,
  timeSeriesRows,
} from "../packages/db/prisma/learning-content/econometrics/time-series";
import { functionalFormsReview } from "../packages/db/prisma/learning-content/econometrics/functional-forms-review";
import {
  functionalForms,
  functionalFormsRows,
} from "../packages/db/prisma/learning-content/econometrics/functional-forms";
import {
  economicDataRows,
  economicDataSection,
} from "../packages/db/prisma/learning-content/econometrics/economic-data";
import { simpleRegressionReview } from "../packages/db/prisma/learning-content/econometrics/regression-review";
import { multipleRegressionReview } from "../packages/db/prisma/learning-content/econometrics/multiple-regression-review";
import {
  simpleRegression,
  simpleRegressionRows,
} from "../packages/db/prisma/learning-content/econometrics/simple-regression";
import {
  multipleRegression,
  multipleRegressionRows,
} from "../packages/db/prisma/learning-content/econometrics/multiple-regression";
import {
  regressionInference,
  regressionInferenceRows,
} from "../packages/db/prisma/learning-content/econometrics/regression-inference";
import {
  regressionDiagnostics,
  regressionDiagnosticsRows,
} from "../packages/db/prisma/learning-content/econometrics/regression-diagnostics";

for (const [kind, scope, entries] of [
  ["MIDTERM", midtermScope, 280],
  ["FINAL", finalScope, 420],
] as const) {
  test(`${kind} rotates its complete scope without reusing chapter-review questions`, () => {
    const bank = econometricsExam(kind, scope);
    assert.equal(bank.seconds, scope.length * 8 * 60);
    assert.equal(bank.questions.length, entries);
    assert.deepEqual(
      [...new Set(bank.blueprint.map(({ poolKey }) => poolKey))],
      [...scope],
    );
    for (const malformed of [
      scope.slice(0, -1),
      [...scope, "econometrics-extra"],
      [...scope].reverse(),
    ]) {
      assert.throws(() => econometricsExam(kind, malformed), /scope/);
    }
    const signature = (question: (typeof bank.questions)[number]) =>
      JSON.stringify([question.kind, question.prompt, question.definition]);
    const reviews = [
      economicDataReview,
      simpleRegressionReview,
      multipleRegressionReview,
      inferenceReview,
      functionalFormsReview,
      diagnosticsReview,
      timeSeriesReview,
      panelDataReview,
      binaryOutcomesReview,
    ];
    const chapterQuestions = new Set(
      reviews.flatMap((review) => review().questions.map(signature)),
    );
    for (const question of bank.questions) {
      assert.ok(!chapterQuestions.has(signature(question)));
      assert.notEqual(question.prompt, question.promptVi);
      for (const definition of [question.definition, question.definitionVi!]) {
        if (definition.pairs) {
          assert.equal(
            new Set(definition.pairs.map(({ left }) => left)).size,
            3,
          );
          assert.equal(
            new Set(definition.pairs.map(({ right }) => right)).size,
            3,
          );
        } else {
          assert.equal(new Set(definition.options).size, 4, question.id);
          assert.deepEqual(definition.correct, question.definition.correct);
        }
      }
    }
    const used = new Set<string>();
    for (let attempt = 0; attempt < 10; attempt++) {
      const form = drawQuestions(
        bank.blueprint,
        bank.questions,
        used,
        (items) => items,
      );
      assert.equal(form.length, scope.length * 3);
      assert.equal(
        form.reduce((points, question) => points + question.points, 0),
        scope.length * 6,
      );
      const answers: Answers = {};
      for (const question of form) {
        assert.ok(question.vi?.prompt);
        assert.ok(!used.has(question.id));
        used.add(question.id);
        answers[question.id] =
          question.kind === "MATCHING"
            ? Object.fromEntries(
                question.matchIds.map((id, index) => [String(index), id]),
              )
            : question.kind === "SINGLE_CHOICE"
              ? String(question.definition.correct![0])
              : question.definition.correct!.map(String);
      }
      assert.equal(scoreAttempt(form, {}), 0);
      assert.equal(scoreAttempt(form, answers), 10);
    }
    assert.equal(used.size, scope.length * 30);
  });
}

test("bilingual chapter drafts teach concepts, point to matching scripts and disclose solutions separately", () => {
  const data = economicDataRows();
  const regression = simpleRegressionRows();
  const chapters = [
    {
      section: economicDataSection,
      ...data,
      stem: "panel-keys",
    },
    {
      section: simpleRegression,
      ...regression,
      stem: "simple-ols",
    },
    {
      section: multipleRegression,
      ...multipleRegressionRows(),
      stem: "multiple-ols",
    },
    {
      section: regressionInference,
      ...regressionInferenceRows(),
      stem: "joint-f",
    },
    {
      section: functionalForms,
      ...functionalFormsRows(),
      stem: "functional-forms",
    },
    {
      section: regressionDiagnostics,
      ...regressionDiagnosticsRows(),
      stem: "regression-diagnostics",
    },
    {
      section: timeSeries,
      ...timeSeriesRows(),
      stem: "monthly-lags",
    },
    {
      section: panelData,
      ...panelDataRows(),
      stem: "panel-effects",
    },
    {
      section: binaryOutcomes,
      ...binaryOutcomesRows(),
      stem: "binary-probability",
    },
  ];
  for (const {
    section,
    introduction,
    readings,
    lab,
    practice,
    stem,
  } of chapters) {
    assert.equal(
      readings.length,
      ["joint-f", "functional-forms"].includes(stem) ? 4 : 5,
    );
    assert.equal(introduction.type, "LESSON_INTRODUCTION");
    assert.equal(lab.type, "LESSON_WORKSHOP");
    assert.equal(practice.type, "LESSON_EXPLORATION");
    assert.ok(
      section.reviewLinks.every(
        ([, url]) => new URL(url).hostname === "www.econometrics-with-r.org",
      ),
    );
    for (const field of ["content", "contentVi"] as const) {
      for (const row of readings) {
        assert.equal(row.type, "LESSON_TEXT");
        assert.match(row[field], /^## /);
        assert.equal(row[field].match(/^## /gm)?.length, 4);
        assert.doesNotMatch(
          row[field],
          /::reading-answer|\/course-materials\/practice\//,
        );
      }
      const localPath = `/course-materials/practice/econometrics/${stem}${field === "contentVi" ? "-vi" : ""}.r`;
      assert.ok(lab[field].includes(localPath));
      assert.ok(isLessonPracticeFile(localPath));
      assert.ok(
        statSync(new URL("../apps/web/public" + localPath, import.meta.url))
          .size > 0,
      );
      assert.equal(
        readingBlocks(lab[field]).filter(({ kind }) => kind === "answer")
          .length,
        1,
      );
      assert.equal(
        readingBlocks(practice[field]).filter(({ kind }) => kind === "answer")
          .length,
        section.review.length,
      );
    }
  }
});

test("the econometrics capstone uses the instructor's two-PDF workflow and localized datasets", () => {
  assert.ok(requiresProjectInstructor(econometricsCapstoneId));
  assert.deepEqual(
    projectSlotsFor(econometricsCapstoneId).map(({ extension }) => extension),
    ["pdf", "pdf"],
  );
  assert.equal(
    new Set(projectRubricFor(econometricsCapstoneId).map(({ key }) => key))
      .size,
    5,
  );
  for (const [body, filename] of [
    [econometricsCapstone.content, "branch-study.r"],
    [econometricsCapstone.contentVi, "branch-study-vi.r"],
  ]) {
    const path = `/course-materials/practice/econometrics/${filename}`;
    assert.ok(body!.includes(path));
    assert.ok(isLessonPracticeFile(path));
    assert.ok(
      statSync(new URL("../apps/web/public" + path, import.meta.url)).size > 0,
    );
    assert.match(body!, /2019–2023/);
    assert.match(body!, /2024/);
  }
});

for (const [chapter, build] of [
  ["Economic data", economicDataReview],
  ["Simple regression", simpleRegressionReview],
  ["Multiple regression", multipleRegressionReview],
  ["Regression inference", inferenceReview],
  ["Functional forms", functionalFormsReview],
  ["Regression diagnostics", diagnosticsReview],
  ["Time-series regression", timeSeriesReview],
  ["Panel data", panelDataReview],
  ["Binary outcomes", binaryOutcomesReview],
] as const) {
  test(`${chapter} supports ten non-repeating timed forms with aligned bilingual answer keys`, () => {
    const { blueprint, questions, seconds } = build();
    assert.equal(seconds, 32 * 60);
    assert.equal(questions.length, 100);
    assert.ok(hasRotationCapacity(blueprint, questions));
    const taken = new Set<string>();
    for (let attempt = 0; attempt < 10; attempt++) {
      const form = drawQuestions(blueprint, questions, taken, (items) => items);
      assert.equal(form.length, 10);
      for (const item of form) {
        assert.ok(item.vi?.prompt);
        assert.ok(!taken.has(item.id));
        taken.add(item.id);
      }
    }
    assert.equal(taken.size, 100);
    for (const item of questions) {
      assert.notEqual(item.prompt, item.promptVi);
      assert.ok(item.definitionVi, item.id);
      if (item.definition.pairs) {
        assert.equal(item.definitionVi.pairs?.length, 3);
        for (const { left, right } of [
          item.definition,
          item.definitionVi,
        ].flatMap((x) => x.pairs ?? []))
          assert.ok(left && right);
      } else {
        assert.deepEqual(item.definition.correct, item.definitionVi.correct);
        for (const definition of [item.definition, item.definitionVi])
          assert.equal(new Set(definition.options).size, 4);
      }
    }
  });
}
