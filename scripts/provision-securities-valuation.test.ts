import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { courseReadings } from "../apps/web/sites/learn/lib/courseReadings";
import {
  drawQuestions,
  QUESTION_ROTATION,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { securitiesClaimsReview } from "../packages/db/prisma/learning-content/securities-analysis/claims-review";
import { securitiesIssuerReview } from "../packages/db/prisma/learning-content/securities-analysis/issuer-review";
import { securitiesValuationFoundations as unit } from "../packages/db/prisma/learning-content/securities-analysis/valuation-foundations";
import { securitiesValuationReview } from "../packages/db/prisma/learning-content/securities-analysis/valuation-review";
import {
  securitiesAnalysisId as courseId,
  securityClaimsId as claims,
  securityIssuerId as issuer,
  securityValuationId as valuation,
  securityValuationReadings as s,
} from "../packages/db/prisma/learning-content/securities-analysis/textbook";
import {
  buildSecuritiesValuationFoundations,
  provisionSecuritiesAnalysisDraft,
  provisionSecuritiesIssuer,
  provisionSecuritiesValuationFoundations,
} from "./provision-securities-analysis";

test("the valuation unit sequences theory before both workshops and maps seven relevant readings", () => {
  const rows = buildSecuritiesValuationFoundations().sessions?.create;
  assert.ok(Array.isArray(rows));
  assert.deepEqual(
    rows.map((r) => r.type),
    [
      "LESSON_INTRODUCTION",
      ...Array(5).fill("LESSON_TEXT"),
      "LESSON_WORKSHOP",
      "LESSON_WORKSHOP",
      "LESSON_EXPLORATION",
      "EXERCISE_QUIZ",
    ],
  );
  assert.equal(rows.at(-1)?.assessmentKind, "SECTION_REVIEW");
  const links = [
    [],
    [s.foundations],
    [s.process],
    [s.holding],
    [s.required],
    [s.forecast],
    [],
    [],
    [s.practice, s.problems],
  ];
  for (const [i, lesson] of unit.lessons.entries()) {
    for (const copy of [lesson.content, lesson.contentVi]) {
      assert.deepEqual(
        copy.match(/https:\/\/[^)]+/g) ?? [],
        links[i]?.map(([, url]) => url),
      );
      assert.equal(
        readingBlocks(copy).filter(({ kind }) => kind === "answer").length,
        i === 8 ? 7 : i === 6 || i === 7 ? 1 : 0,
      );
    }
  }
  assert.equal(courseReadings(courseId, [claims, issuer]).groups.length, 2);
  const chapter = courseReadings(courseId, [
    claims,
    issuer,
    valuation,
  ]).groups.find(({ id }) => id === "valuation-foundations-readings");
  assert.deepEqual(
    chapter?.items.map(({ source }) => source),
    links.flatMap((list) => list.map(([, url]) => url)),
  );
});

test("the published workshop figures match independent calculations in both languages", () => {
  const expected = (receipts: number[], weights: number[]) =>
    receipts.reduce((sum, amount, i) => sum + amount * weights[i]!, 0) / 100;
  const base = expected([36, 57, 74], [25, 50, 25]),
    stress = expected([36, 57, 74], [40, 40, 20]);
  assert.deepEqual([base, stress], [56, 52]);
  const required = (4 + (12 / 10) * 5) / 100;
  const fmt = (x: number) => x.toFixed(2);
  assert.deepEqual([base / (1 + required), stress / (1 + required)].map(fmt), [
    "50.91",
    "47.27",
  ]);
  assert.deepEqual(
    [(base - 50) / 50, (stress - 50) / 50, (46 + 1 - 50) / 50],
    [0.12, 0.04, -0.06],
  );
  const independent = (weights: number[]) =>
    expected([33, 45, 60], weights) / 1.102;
  assert.deepEqual(
    [independent([30, 50, 20]), independent([40, 40, 20])].map(fmt),
    ["40.29", "39.20"],
  );
  const cash = (
    units: number,
    price: number,
    cost: number,
    fixed: number,
    dep: number,
    capex: number,
    dwc: number,
  ) => {
    const operating = (units * (price - cost)) / 1000 - fixed;
    return operating - operating / 5 + dep - capex - dwc;
  };
  assert.deepEqual(
    [
      cash(11000, 200, 120, 540, 70, 150, 80),
      cash(9500, 195, 120, 540, 70, 150, 20),
      cash(11000, 200, 120, 540, 70, 150, 125),
      cash(11200, 200, 120, 540, 70, 150, 125),
      cash(12000, 210, 130, 600, 80, 180, 65),
      cash(12000, 210, 130, 600, 80, 180, 110),
    ].map(fmt),
    ["112.00", "38.00", "67.00", "79.80", "123.00", "78.00"],
  );
  for (const locale of ["content", "contentVi"] as const) {
    for (const n of ["50.91", "47.27", "40.29", "39.20"]) {
      assert.ok(
        unit.lessons[6]![locale].includes(
          locale === "contentVi" ? n.replace(".", ",") : n,
        ),
      );
    }
    assert.match(unit.lessons[7]![locale], /\*\*112\*\* \| \*\*38\*\*/);
    assert.match(unit.lessons[7]![locale], /79[.,]8/);
    assert.match(
      readingBlocks(unit.lessons[7]![locale]).find(
        ({ kind }) => kind === "answer",
      )!.content,
      /123.*78/,
    );
  }
});

test("100 questions rotate without repetition and numerical keys can be independently recomputed", () => {
  const { blueprint, questions } = securitiesValuationReview();
  const prior = new Set(
    [
      ...securitiesClaimsReview().questions,
      ...securitiesIssuerReview().questions,
    ].map(({ id }) => id),
  );
  const seen = new Set<string>();
  assert.equal(questions.length, 100);
  const checks = [0, 0, 0, 0, 0];
  for (const q of questions) {
    assert.ok(!prior.has(q.id) && q.promptVi !== q.prompt && q.definitionVi);
    prior.add(q.id);
    assert.deepEqual(q.definitionVi.correct, q.definition.correct);
    for (const d of [q.definition, q.definitionVi]) {
      if (q.kind === "MATCHING") {
        assert.equal(new Set(d.pairs?.map(({ left }) => left)).size, 3);
        assert.equal(new Set(d.pairs?.map(({ right }) => right)).size, 3);
      } else {
        assert.equal(new Set(d.options).size, 4, q.prompt);
        assert.equal(d.correct?.length, q.kind === "SINGLE_CHOICE" ? 1 : 2);
      }
    }
    const answers = q.definition.correct?.map((i) => q.definition.options?.[i]);
    const [a, b, c, d, e, f] = [...q.prompt.matchAll(/\d+(?:\.\d+)?/g)].map(
      ([n]) => Number(n),
    ) as [number, number, number, number, number, number];
    const contains = (pattern: string) =>
      assert.ok(
        answers?.some((text) => text?.includes(pattern)),
        q.prompt + " => " + answers?.join(" | "),
      );
    if (q.prompt.startsWith("An investor paid")) {
      contains((100 * ((b + c - a) / a)).toFixed(2) + "%");
      checks[0]!++;
    } else if (q.prompt.startsWith("Annual risk-free")) {
      const k = a + b * c;
      contains(k.toFixed(2) + "%");
      contains(d > k ? "above the benchmark" : "below the benchmark");
      checks[1]!++;
    } else if (q.prompt.startsWith("With no distributions")) {
      contains((b - a - (a * b) / 100).toFixed(2) + "%");
      checks[2]!++;
    } else if (q.prompt.startsWith("A share costs")) {
      contains(`Base-case value is ${(((b + c) * 50) / (100 + d)).toFixed(2)}`);
      contains(
        `Stressed value is ${((c * 100 - (c - b) * f) / (100 + d)).toFixed(2)}`,
      );
      checks[3]!++;
    } else if (q.prompt.startsWith("The operating forecast")) {
      const cash = a - a / 5 + b - c - d;
      contains(`Base FCFF is ${cash}`);
      contains(`reduces FCFF to ${cash - e}`);
      checks[4]!++;
    }
  }
  assert.deepEqual(checks, [10, 10, 10, 10, 10]);
  for (let i = 0; i < QUESTION_ROTATION; i++) {
    const form = drawQuestions(blueprint, questions, seen, (items) => items);
    assert.equal(form.length, 10);
    for (const item of form) {
      assert.ok(item.vi?.prompt && !seen.has(item.id));
      seen.add(item.id);
    }
  }
  assert.equal(seen.size, 100);
});

const url = process.env.SECURITIES_ANALYSIS_TEST_DATABASE_URL;
test(
  "unit three requires both exact predecessors and preserves the saved issuer review",
  { skip: !url },
  async () => {
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("discard local fixture");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const author = await tx.user.create({
              data: {
                email: "valuation-draft-fixture@example.test",
                roles: [],
                passwordHash: "unused",
              },
            });
            assert.equal(
              await provisionSecuritiesAnalysisDraft(tx, author.id),
              true,
            );
            assert.equal(
              await provisionSecuritiesValuationFoundations(tx),
              false,
            );
            assert.equal(await provisionSecuritiesIssuer(tx), true);
            const sessionId = issuer + "-introduction";
            await tx.session.update({
              where: { id: sessionId },
              data: { titleVi: "Nội dung đã sửa" },
            });
            const enrollment = await tx.enrollment.create({
              data: { courseId, userId: author.id, progressPercentage: 60 },
            });
            const completion = await tx.sessionCompletion.create({
              data: { courseId, userId: author.id, sessionId },
            });
            const exercise = await tx.learnExercise.findUniqueOrThrow({
              where: { sessionId: issuer + "-review" },
            });
            const bank = securitiesIssuerReview();
            const saved = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: exercise.id,
                userId: author.id,
                deadlineAt: new Date("2099-01-01"),
                questions: JSON.parse(
                  JSON.stringify(
                    drawQuestions(
                      bank.blueprint,
                      bank.questions,
                      new Set(),
                      (items) => items,
                    ),
                  ),
                ),
              },
            });
            await tx.module.update({
              where: { id: issuer },
              data: { order: 3 },
            });
            assert.equal(
              await provisionSecuritiesValuationFoundations(tx),
              false,
            );
            await tx.module.update({
              where: { id: issuer },
              data: { order: 2 },
            });
            await tx.course.update({
              where: { id: courseId },
              data: { isPublished: true },
            });
            assert.equal(
              await provisionSecuritiesValuationFoundations(tx),
              false,
            );
            await tx.course.update({
              where: { id: courseId },
              data: { isPublished: false },
            });
            assert.equal(
              await provisionSecuritiesValuationFoundations(tx),
              true,
            );
            assert.equal(
              await provisionSecuritiesValuationFoundations(tx),
              false,
            );
            const course = await tx.course.findUniqueOrThrow({
              where: { id: courseId },
              include: {
                modules: {
                  orderBy: { order: "asc" },
                  include: { _count: { select: { sessions: true } } },
                },
                _count: { select: { enrollmentCodes: true } },
              },
            });
            assert.equal(course.isPublished, false);
            assert.equal(course._count.enrollmentCodes, 0);
            assert.deepEqual(
              course.modules.map(({ id, _count }) => [id, _count.sessions]),
              [
                [claims, 10],
                [issuer, 11],
                [valuation, 10],
              ],
            );
            assert.equal(
              (await tx.session.findUniqueOrThrow({ where: { id: sessionId } }))
                .titleVi,
              "Nội dung đã sửa",
            );
            assert.deepEqual(
              await tx.enrollment.findUniqueOrThrow({
                where: { id: enrollment.id },
              }),
              enrollment,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUniqueOrThrow({
                where: { id: completion.id },
              }),
              completion,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUniqueOrThrow({
                where: { id: saved.id },
              }),
              saved,
            );
            throw rollback;
          },
          { timeout: 30000 },
        ),
        (error) => error === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
