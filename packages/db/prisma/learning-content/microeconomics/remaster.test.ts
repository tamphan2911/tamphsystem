import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { readCompletionCheck } from "../../../../../apps/web/sites/learn/lib/completionRules";
import {
  drawQuestions,
  scoreAttempt,
  type Answers,
} from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { composeAssessment, moduleAssessmentBank } from "../assessment-banks";
import { withAuditedEconomicsReading } from "../economics-assigned-readings";
import { readingLink } from "../reading-guides";
import {
  buildMicroeconomics,
  microAssessmentVariants,
  microBlueprint,
} from "./index";
import { campusBank } from "./campus-bank";
import {
  campus,
  campusIntro,
  campusWorkshop,
  type CampusSection,
} from "./campus-cases";
import { campusModels, appliedResult } from "./campus-assessment-cases";
import { externalCost } from "./campus-extensions";
import { microEnrichment } from "./enrichment";
import { microResources } from "./resource-plan";
import { microVietnamese } from "./wording";

const id = "microeconomics";
const chapters = buildMicroeconomics();
const resource = /\/further-reading\/(micro-[\w-]+)\.pdf/g;
const language = [0, 1] as const;

test("each section's direct-entry case has bilingual inputs, a variation, and a self-contained check", () => {
  assert.deepEqual(
    Object.keys(campus),
    chapters.map(({ key }) => key),
  );
  for (const [key, authored] of Object.entries(campus)) {
    const section = key as CampusSection;
    const intro = campusIntro(section);
    const session = campusWorkshop(section);
    assert.equal(intro.type, "LESSON_INTRODUCTION");
    assert.equal(session.type, "LESSON_WORKSHOP");
    assert(!intro.content.includes("[Source]"));
    assert(!intro.contentVi.includes("[Source]"));
    assert(session.content.includes("::reading-answer"));
    assert(session.contentVi.includes("::reading-answer"));
    const check = readCompletionCheck(session.completionCheck);
    assert.ok(check?.prompt.includes(authored.input[0]), key);
    assert.ok(check.promptVi?.includes(authored.input[1]), key);
    for (const body of [session.content, session.contentVi]) {
      assert.ok(!body.includes("\x60\x60\x60"), key);
    }
  }
  const demand = (pb: number) => 40 - 2 * pb;
  const supply = (ps: number) => 4 * ps - 8;
  assert.equal(demand(8), supply(8));
  assert.equal((demand(6) - supply(6)) * 100, 1200);
  assert.equal(demand(6), supply(9));
  assert.equal(demand(6) * 100 * 3000, 8_400_000);
  assert(Math.abs(demand(20 / 3) * 100 * 2000 - 5_333_333.33333) < 0.01);
  assert(campus.review.work[0].includes("8.4 million"));
  assert(campus.review.work[1].includes("8,4 triệu"));
});

test("each licensed excerpt appears once, under the exact concept it supports", () => {
  const placements = chapters.flatMap(({ key: section, lessons }, index) =>
    [
      ...lessons,
      microEnrichment(section, index)!.workshop,
      ...(section === "review" ? [externalCost] : []),
    ].map((row) => [section, row] as const),
  );
  const seen = new Set();
  for (const [section, row] of placements) {
    const expected = microResources[section + "-" + row.key];
    for (const lang of language) {
      const before = lang ? row.contentVi : row.content;
      const legacy =
        before +
        "\n\n" +
        (lang ? "Đọc thêm" : "Further reading") +
        ": " +
        readingLink("micro-choices", lang);
      const module = id + "-" + section;
      const session = module + "-" + row.key;
      const next = withAuditedEconomicsReading(
        id,
        module,
        session,
        legacy,
        lang,
      )!;
      assert.deepEqual(
        [...next.matchAll(resource)].map((m) => m[1]),
        expected ? [expected] : [],
        session,
      );
      assert.equal(
        withAuditedEconomicsReading(id, module, session, next, lang),
        next,
      );
      if (expected && !lang) seen.add(expected);
    }
  }
  assert.equal(seen.size, 11);
  for (const filename of seen) {
    const bytes = readFileSync(
      new URL(
        "../../../../../apps/web/public/course-materials/further-reading/" +
          filename +
          ".pdf",
        import.meta.url,
      ),
    );
    assert.equal(bytes.subarray(0, 4).toString(), "%PDF");
  }
  const custom =
    "Giải thích doanh thu biên. [Tài liệu](https://example.org/doanh thu biên)";
  assert.equal(
    microVietnamese(custom),
    "Giải thích doanh thu cận biên. [Tài liệu](https://example.org/doanh thu biên)",
  );
});

test("bilingual test banks retain their points and section scope through rotating and grading", () => {
  const modules = chapters.map(({ key }, i) =>
    moduleAssessmentBank("micro", i, id + "-" + key, key),
  );
  const formal = [
    ...chapters.map(
      ({ key }, index) => [key, "SECTION_REVIEW", [modules[index]!]] as const,
    ),
    ["monopoly", "MIDTERM", modules.slice(0, 7)] as const,
    ["review", "FINAL", modules] as const,
  ].map(([key, kind, scope]) => {
    const bankId =
      id +
      "-" +
      (kind === "SECTION_REVIEW"
        ? key + "-section-review"
        : kind.toLowerCase()) +
      "-v1";
    return { key, bankId, ...composeAssessment(bankId, scope, kind) };
  });
  const practice = chapters.flatMap(({ key, quizzes }, i) => [
    ...quizzes.map((q) => ({
      key,
      bankId: id + "-" + key + "-" + q.key,
      blueprint: microBlueprint,
      questions: q.questions,
    })),
    ...(["markets", "consumer", "costs", "imperfect", "review"].includes(key)
      ? [
          {
            key,
            bankId: id + "-" + key + "-additional-practice",
            blueprint: microBlueprint,
            questions: microAssessmentVariants(key, 90 + i),
          },
        ]
      : []),
  ]);
  assert.equal(formal.length + practice.length, 28);
  for (const { key, bankId, blueprint, questions } of [
    ...formal,
    ...practice,
  ]) {
    const revised = campusBank(
      bankId,
      blueprint,
      key as CampusSection,
      questions,
    );
    assert.deepEqual(
      revised.blueprint.map(({ kind: _, ...slot }) => slot),
      blueprint.map(({ kind: _, ...slot }) => slot),
    );
    assert(!revised.blueprint.some(({ kind }) => kind === "SHORT_ANSWER"));
    for (const q of revised.questions.filter(({ id }) =>
      id.includes("-campus-v2-"),
    )) {
      assert(q.promptVi && q.definitionVi, q.id);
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
      assert.deepEqual(q.definition.correct, q.definitionVi.correct, q.id);
      const match = q.definition.pairs ?? [];
      assert.equal(
        new Set(match.map(({ right }) => right)).size,
        match.length,
        q.id,
      );
    }
    const history: string[][] = [];
    for (let i = 0; i < 20; i++) {
      const recent = new Set(history.slice(-9).flat());
      const draw = drawQuestions(
        revised.blueprint,
        revised.questions,
        recent,
        (rows) => rows,
      );
      assert(
        draw.every((row) => row.vi?.prompt && !recent.has(row.id)),
        bankId,
      );
      const answers: Answers = Object.fromEntries(
        draw.map((q) => [
          q.id,
          q.kind === "MULTIPLE_CHOICE"
            ? q.definition.correct!.map(String)
            : q.kind === "SINGLE_CHOICE"
              ? String(q.definition.correct![0])
              : Object.fromEntries(
                  q.matchIds.map((match, index) => [String(index), match]),
                ),
        ]),
      );
      assert.equal(scoreAttempt(draw, answers), 10, bankId);
      assert.equal(scoreAttempt(draw, {}), 0, bankId);
      history.push(draw.map(({ id }) => id));
    }
  }
});

test("representative campus bank calculations agree with independent examples", () => {
  const expected = [83, 2.5, 9, 0.61, 2, 0, 14, 11, 19, 50, 26, 15, 10, 168];
  const selected = [
    ...campusModels.foundations,
    ...campusModels.markets.slice(0, 2),
    ...campusModels.consumer,
    ...campusModels.production,
    campusModels.costs[0],
    campusModels.competition[0],
    campusModels.monopoly[0],
    campusModels.imperfect[0],
    campusModels.factors[0],
    campusModels.review[0],
  ];
  for (const [i, model] of selected.entries()) {
    const item = model(1);
    assert.equal(Number(item.value.toFixed(2)), expected[i], item.ask[0]);
    assert(appliedResult(item, item.value)[0].includes(item.unit[0]));
  }
});
