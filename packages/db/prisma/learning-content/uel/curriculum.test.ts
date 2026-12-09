import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { assessmentPlacement } from "../../../../../apps/web/sites/learn/lib/assessmentStructure";
import {
  drawQuestions,
  isProgressive,
  scoreAttempt,
  slotKey,
  validAnswer,
  type Answers,
  type FrozenQuestion,
} from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import {
  isAcknowledgment,
  readCompletionCheck,
  parseCodingTests,
} from "../../../../../apps/web/sites/learn/lib/completionRules";
import { studyLab } from "../studios";
import { buildBank } from "./bank";
import { buildUelCourse, completedUELCourses } from "./index";
import { outlines } from "./outlines";
import { financeRModules } from "./finance-r";
import { readingFigure } from "../lesson-figures";

function response({ kind, definition: def, matchIds }: FrozenQuestion) {
  switch (kind) {
    case "SINGLE_CHOICE":
      return String(def.correct![0]);
    case "MULTIPLE_CHOICE":
      return def.correct!.map(String);
    case "MATCHING":
      return Object.fromEntries(matchIds.map((value, i) => [i, value]));
    case "SHORT_ANSWER":
      return def.accepted![0]!;
    default:
      throw new Error(`Unexpected question type ${kind}`);
  }
}

test("maps all twelve source syllabi using unique stable identities and original bilingual scope", () => {
  assert.deepEqual(
    outlines.map(({ source }) => source).sort((a, b) => a - b),
    [34, 36, 37, 38, 41, 45, 49, 52, 55, 56, 58, 59],
  );
  assert.equal(new Set(outlines.map(({ id }) => id)).size, 12);
  assert.equal(new Set(outlines.map(({ icon }) => icon)).size, 12);
  for (const course of outlines) {
    assert.equal(
      new Set(course.chapters.map(([key]) => key)).size,
      course.chapters.length,
    );
    assert(
      course.chapters.every(
        ([, title, scope]) => title[0] && title[1] && scope[0] && scope[1],
      ),
    );
  }
  for (const id of [
    "data-mining",
    "business-analysis",
    "large-scale-data-analytics",
    "financial-software-r",
    "financial-software-python",
    "machine-learning",
  ]) {
    assert.equal(
      outlines.find((course) => course.id === id)?.level,
      "INTERMEDIATE",
      id,
    );
  }
});

test("the Weka lab's stated import checks match the downloadable dataset", () => {
  const path = new URL(
    "../../../../../apps/web/public/course-materials/basic-data-analysis/appointments.arff",
    import.meta.url,
  );
  const [header, data] = readFileSync(path, "utf-8").split(/^@data$/m) as [
    string,
    string,
  ];
  assert.deepEqual(
    [...header.matchAll(/^@attribute (\S+)/gm)].map((row) => row[1]),
    ["lead_days", "prior_misses", "reminder", "outcome"],
  );
  const rows = data
    .trim()
    .split(/\r?\n/)
    .map((row) => row.split(","));
  assert.equal(rows.length, 20);
  assert.equal(rows.filter(([lead]) => lead === "?").length, 2);
  assert.equal(rows.filter((row) => row[3] === "missed").length, 6);
  assert.equal(rows.filter((row) => row[3] === "attended").length, 14);
  assert(rows.every((row) => row.length === 4));
  assert(rows.some(([lead]) => lead === "0"));
});

test("R foundations explorations follow their core practice without moving exams", () => {
  const id = "financial-software-r";
  const { modules } = buildUelCourse(id, financeRModules);
  const first = modules[0]!.sessions;
  const core = modules.map((module) => ({
    ...module,
    sessions: module.sessions.filter(({ type }) => type !== "LESSON_EXPLORATION"),
  }));
  assert.deepEqual(assessmentPlacement(modules), assessmentPlacement(core));
  assert.equal(first.filter(({ type }) => type === "LESSON_EXPLORATION").length, 3);
  for (const [anchor, key] of [
    ["uel-finance-r-r-basics-lab", "explore-calculations"],
    ["import-practice", "explore-file-formats"],
    ["first-plots-practice", "explore-chart-types"],
  ]) {
    const index = first.findIndex((session) => session.key === anchor);
    assert(index >= 0);
    const extra = first[index + 1]!;
    assert.equal(extra.key, key);
    assert.equal(extra.type, "LESSON_EXPLORATION");
    assert(!("completionTests" in extra));
    assert(!("completionCheck" in extra));
    assert("initialCode" in extra && extra.initialCode);
    for (const content of [extra.content, extra.contentVi]) {
      assert(content.includes(extra.initialCode));
      assert.match(content, /https:\/\//);
    }
  }
  assert(readingFigure("r-explore-expense-bars"));
  assert(modules.slice(2).every(({ sessions }) => sessions.every(({ type }) => type !== "LESSON_EXPLORATION")));
});

for (const { id, materials } of completedUELCourses) {
  const { modules, sessionCount } = buildUelCourse(id, materials);
  const midterm = assessmentPlacement(modules)!;

  test(`${id}: lesson flow, working figures, bilingual checks and exam placement`, () => {
    assert(sessionCount >= 150);
    assert(midterm.midtermPercent >= 62 && midterm.midtermPercent <= 77);
    for (const { material, sessions } of modules) {
      assert.equal(
        new Set(sessions.map(({ key }) => key)).size,
        sessions.length,
      );
      assert(sessions.some(({ type }) => type === "LESSON_INTERACTIVE"));
      if (id === "financial-software-r") {
        assert.equal(sessions[0]?.type, "LESSON_INTRODUCTION");
        assert.match(sessions[0]!.content, /## Learning outcomes/);
        if (material.key === "r-basics") {
          assert.match(sessions[0]!.content, /^## Topics covered\n\n- /);
          assert.match(sessions[0]!.contentVi, /^## Nội dung phần học\n\n- /);
          assert(
            sessions[0]!.contentVi.indexOf("## Tình huống Riverbank") >
              sessions[0]!.contentVi.indexOf("**Biểu đồ theo ngày:**"),
          );
        }
      }
      assert(sessions.some(({ type }) => type === "LESSON_WORKSHOP"));
      assert.equal(
        sessions.some(({ type }) => type === "EXERCISE_CODING"),
        id !== "basic-data-analysis",
      );
      for (const session of sessions) {
        assert(
          session.titleVi &&
            session.contentVi.length > 100 &&
            session.content.length > 100,
        );
        assert(session.estimatedMinutes);
        if (
          id === "financial-software-r" &&
          ["r-basics", "r-structures", "r-charts", "r-series"].includes(material.key) &&
          !isAcknowledgment(session.type)
        ) {
          assert(
            "completionTests" in session &&
              parseCodingTests(session.completionTests).length,
          );
          assert("initialCode" in session && session.initialCode);
          assert(!("completionCheck" in session));
        } else if (
          session.type !== "EXERCISE_CODING" &&
          session.type !== "LESSON_VIDEO" &&
          !isAcknowledgment(session.type)
        )
          assert(
            "completionCheck" in session &&
              readCompletionCheck(session.completionCheck),
            `${material.key}/${session.key}`,
          );
        for (const locale of [session.content, session.contentVi])
          for (const [, key] of locale.matchAll(/^::study-lab (\S+)$/gm)) {
            const figure = studyLab(key!);
            assert(
              figure?.scenarios.every(({ value }) => Number.isFinite(value)),
            );
          }
      }
      const [a, b] = material.studio.examples;
      assert.equal(
        a[1].filter((value, i) => value !== b[1][i]).length,
        1,
        `${material.key}: controlled experiment`,
      );
    }
    assert(
      modules
        .flatMap(({ sessions }) => sessions)
        .filter(({ type }) => type === "LESSON_VIDEO").length >= 2,
    );
  });
  test(`${id}: timed reviews and exams maintain scope, fairness, grading and ten distinct attempts`, () => {
    const banks = [
      ...modules.map((m) => buildBank(`${m.id}-review`, [m], "SECTION_REVIEW")),
      buildBank(
        `${id}-midterm`,
        modules.filter((m) => midterm.midtermScope.includes(m.id)),
        "MIDTERM",
      ),
      buildBank(`${id}-final`, modules, "FINAL"),
    ];
    for (const bank of banks) {
      assert(isProgressive(bank.blueprint));
      assert(bank.seconds >= 1800);
      const fingerprint = bank.blueprint.flatMap((rule) =>
        Array.from({ length: rule.count }, () => [slotKey(rule), rule.points]),
      );
      const history: string[][] = [];
      for (let i = 0; i < 13; i++) {
        const recent = new Set(history.slice(-9).flat());
        const questions = drawQuestions(
          bank.blueprint,
          bank.questions,
          recent,
          (items) => items,
        );
        const slot = (q: FrozenQuestion) => {
          const original = bank.questions.find(({ id }) => id === q.id)!;
          return [slotKey(original), q.points];
        };
        assert.deepEqual(questions.map(slot), fingerprint);
        assert(questions.every((q) => !recent.has(q.id) && q.vi));
        const answers: Answers = Object.fromEntries(
          questions.map((q) => {
            const answer = response(q);
            assert(validAnswer(q, answer), q.prompt);
            return [q.id, answer];
          }),
        );
        assert.equal(scoreAttempt(questions, answers), 10);
        assert.equal(scoreAttempt(questions, {}), 0);
        history.push(questions.map(({ id }) => id));
      }
      for (const q of bank.questions.filter(
        ({ kind }) => kind === "MATCHING",
      )) {
        const pairs = q.definition.pairs!;
        assert.equal(
          new Set(pairs.map(({ right }) => right)).size,
          pairs.length,
        );
        assert.equal(new Set(pairs.map(({ left }) => left)).size, pairs.length);
        assert.equal(q.definitionVi!.pairs!.length, pairs.length);
      }
    }
  });
}
