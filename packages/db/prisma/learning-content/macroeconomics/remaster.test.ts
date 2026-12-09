import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { readCompletionCheck } from "../../../../../apps/web/sites/learn/lib/completionRules";
import {
  drawQuestions,
  scoreAttempt,
  type Answers,
} from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { composeAssessment, conceptual } from "../assessment-banks";
import { readingLink } from "../reading-guides";
import { microBlueprint } from "../microeconomics";
import { buildMacroeconomics, macroAssessmentData } from "./index";
import { macroPolicyBank } from "./policy-bank";
import { macroPolicyCases, localizedNumber } from "./policy-bank-cases";
import { macroReasoningRevisions } from "./policy-reasoning-revisions";
import {
  macroBrief,
  macroIntroduction,
  macroSynthesis,
  policyBriefs,
} from "./policy-briefs";
import { auditedMacroBody } from "./resource-plan";
import { macroVietnamese } from "./wording";

const course = "macroeconomics-1";
const chapters = buildMacroeconomics();

test("all chapters have independent entry points, worked evidence, and fresh bilingual checks", () => {
  assert.deepEqual(
    Object.keys(policyBriefs),
    chapters.map(({ key }) => key),
  );
  for (const { key } of chapters) {
    const lesson = macroBrief(key);
    const intro = macroIntroduction(key);
    assert.equal(intro.type, "LESSON_INTRODUCTION");
    assert(!intro.content.includes("http"));
    assert(!intro.contentVi.includes("http"));
    assert(
      lesson.content.includes("::reading-answer") &&
        lesson.contentVi.includes("::reading-answer"),
    );
    const check = readCompletionCheck(lesson.completionCheck);
    assert(check, key);
    assert(check.prompt.includes(policyBriefs[key].inputs[0]), key);
    assert(check.promptVi?.includes(policyBriefs[key].inputs[1]), key);
  }
  assert(readCompletionCheck(macroSynthesis.completionCheck));
  assert.equal(
    macroVietnamese(
      "**Chỉ số giảm phát GDP** [gốc](https://example.com/giảm phát GDP)",
    ),
    "**Chỉ số điều chỉnh GDP** [gốc](https://example.com/giảm phát GDP)",
  );
});

test("independent values reproduce the major worked results and representative bank keys", () => {
  const verified = [
    ((490 - 485) / 485) * 100,
    ((110 * 22 + 55 * 44) / (110 * 20 + 55 * 40)) * 100,
    (120 + 12) / (1 - 0.6),
    40 * (1 - (0.75 * 0.8 - 0.2)),
    30 - 20,
    (360 + 160) / (1 + 20 * 0.05),
    100 * (1.03 / 1.05 - 1),
    (20_000 * (25_000 - 24_000)) / 1_000_000,
  ].map((number) => Number(number.toFixed(2)));
  assert.deepEqual(verified, [1.03, 110, 330, 24, 10, 260, -1.9, 20]);
  assert.equal(360 - 20 * 4, 280);
  assert.equal(10_000_000, 10_000 * (25_000 - 24_000));
  assert.equal(180 - 205, -25);
  assert.equal(((480 - 500) / 500) * 100, -4);
  assert.equal(((123 - 120) / 120) * 100, 2.5);
  const expected = [5, 9.73, 9.6, 12, 36, 12, 3, 11];
  for (const [i, { key }] of chapters.entries()) {
    const item = macroPolicyCases[key](1);
    assert.equal(Number(item.right.toFixed(2)), expected[i], key);
    assert(
      !item.wrong
        .map((n) => localizedNumber(n, 0))
        .includes(localizedNumber(item.right, 0)),
      key,
    );
  }
});

test("all 13 licensed excerpts appear only once and the two IS–LM variants have different references", () => {
  for (const lang of [0, 1] as const) {
    const files: string[] = [];
    const old =
      (lang ? "Đọc thêm" : "Further reading") +
      ": " +
      readingLink("macro-prices", lang);
    for (const { key, sequence } of chapters) {
      for (const item of sequence) {
        const original = (lang ? item.contentVi : item.content) + "\n\n" + old;
        const next = auditedMacroBody(original, key, item.key, lang);
        assert.equal(auditedMacroBody(next, key, item.key, lang), next);
        for (const [, filename] of next.matchAll(
          /\/further-reading\/(macro-[\w-]+)\.pdf/g,
        ))
          files.push(filename!);
      }
    }
    assert.equal(files.length, 13);
    assert.equal(new Set(files).size, 13);
    for (const file of files) {
      assert.equal(
        readFileSync(
          new URL(
            "../../../../../apps/web/public/course-materials/further-reading/" +
              file +
              ".pdf",
            import.meta.url,
          ),
        )
          .subarray(0, 4)
          .toString(),
        "%PDF",
      );
    }
    assert.match(
      auditedMacroBody("core", "islm", "joint", lang),
      /lec03\.pdf#page=11/,
    );
    assert.match(
      auditedMacroBody("core", "islm", "quarterly-policy-case-v1", lang),
      /37:15/,
    );
    assert.match(
      auditedMacroBody("core", "money", "quarterly-policy-case-v1", lang),
      /bankofengland\.co\.uk/,
    );
    assert.equal(
      auditedMacroBody("core\n\n" + old, "inflation", "inflation-types", lang),
      "core",
    );
  }
});

test("all 26 revised banks preserve scope and points across 20 rolling attempts each", () => {
  const modules = chapters.map(({ key }, i) => {
    const { terms, applied } = macroAssessmentData(key, i);
    return {
      id: course + "-" + key,
      questions: [
        ...applied,
        ...conceptual(terms.map(([term, meaning]) => ({ term, meaning }))),
      ],
    };
  });
  const exams = [
    ...chapters.map(({ key }, i) => ({
      key,
      scope: [modules[i]!],
      id: modules[i]!.id + "-section-review-v1",
      kind: "SECTION_REVIEW" as const,
    })),
    {
      key: "islm" as const,
      scope: modules.slice(0, 6),
      id: course + "-midterm-v1",
      kind: "MIDTERM" as const,
    },
    {
      key: "open" as const,
      scope: modules,
      id: course + "-final-v1",
      kind: "FINAL" as const,
    },
  ].map(({ key, scope, id, kind }) => ({
    key,
    id,
    ...composeAssessment(id, scope, kind),
  }));
  const practice = chapters.flatMap(({ key, checkpoint, quiz }) =>
    [checkpoint, quiz].map((item) => ({
      key,
      id: course + "-" + key + "-" + item.key,
      blueprint: microBlueprint,
      questions: item.questions,
    })),
  );
  assert.equal(exams.length + practice.length, 26);
  let revisedCount = 0;
  for (const { key, id, blueprint, questions } of [...exams, ...practice]) {
    const revised = macroPolicyBank(id, blueprint, key, questions);
    const changes = new Map(
      macroReasoningRevisions(id, revised.rules, key).map((r) => [
        r.stock.id,
        r,
      ]),
    );
    assert.ok(changes.size >= 18, id);
    for (const [questionId, { stock, data }] of changes) {
      assert.deepEqual(
        stock,
        revised.questions.find((q) => q.id === questionId),
      );
      assert.equal(stock.kind, "SINGLE_CHOICE");
      assert.equal(stock.difficulty, "HARD");
      assert.notEqual(data.prompt, stock.prompt);
    }
    revisedCount += changes.size;
    const pool = revised.questions.map((q) => ({
      ...q,
      ...changes.get(q.id)?.data,
    }));
    assert.deepEqual(
      revised.rules.map(({ kind: _, ...r }) => r),
      blueprint.map(({ kind: _, ...r }) => r),
      id,
    );
    assert(!revised.rules.some(({ kind }) => kind === "SHORT_ANSWER"));
    assert.equal(
      new Set(revised.questions.map((q) => q.id)).size,
      revised.questions.length,
      id,
    );
    for (const q of pool) {
      assert(q.promptVi && q.definitionVi, q.id);
      assert.deepEqual(q.definition.correct, q.definitionVi.correct, q.id);
      assert.equal(
        new Set(q.definition.options).size,
        q.definition.options?.length ?? 0,
        q.id,
      );
      assert.equal(
        new Set(q.definitionVi.options).size,
        q.definitionVi.options?.length ?? 0,
        q.id,
      );
    }
    const history: string[][] = [];
    for (let i = 0; i < 20; i++) {
      const recent = new Set(history.slice(-9).flat());
      const draw = drawQuestions(revised.rules, pool, recent, (items) =>
        i % 2 ? items.reverse() : items,
      );
      const answers: Answers = Object.fromEntries(
        draw.map((q) => [
          q.id,
          q.kind === "MATCHING"
            ? Object.fromEntries(q.matchIds.map((m, j) => [String(j), m]))
            : q.kind === "MULTIPLE_CHOICE"
              ? q.definition.correct!.map(String)
              : String(q.definition.correct![0]),
        ]),
      );
      assert(
        draw.every((q) => q.vi?.prompt && !recent.has(q.id)),
        id,
      );
      assert.equal(scoreAttempt(draw, answers), 10, id);
      assert.equal(scoreAttempt(draw, {}), 0, id);
      history.push(draw.map((q) => q.id));
    }
  }
  assert.equal(revisedCount, 594);
});
