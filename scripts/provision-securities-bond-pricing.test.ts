import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { courseReadings } from "../apps/web/sites/learn/lib/courseReadings";
import {
  drawQuestions,
  QUESTION_ROTATION,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { securitiesBondPricingReview } from "../packages/db/prisma/learning-content/securities-analysis/bond-pricing-review";
import { securitiesBondPricing as unit } from "../packages/db/prisma/learning-content/securities-analysis/bond-pricing";
import { securitiesComparativesReview } from "../packages/db/prisma/learning-content/securities-analysis/comparative-review";
import {
  securitiesAnalysisId as courseId,
  securityClaimsId as claims,
  securityIssuerId as issuer,
  securityValuationId as valuation,
  securityDividendsId as dividends,
  securityCashFlowsId as cash,
  securityComparativesId as comparative,
  securityBondPricingId as bonds,
  securityBondPricingReadings as r,
} from "../packages/db/prisma/learning-content/securities-analysis/textbook";
import {
  buildSecuritiesBondPricing,
  provisionSecuritiesAnalysisDraft,
  provisionSecuritiesIssuer,
  provisionSecuritiesValuationFoundations,
  provisionSecuritiesDividends,
  provisionSecuritiesCashFlows,
  provisionSecuritiesComparatives,
  provisionSecuritiesBondPricing,
} from "./provision-securities-analysis";

const preceding = [claims, issuer, valuation, dividends, cash, comparative];
const pv = (payments: readonly number[], y: number) =>
  payments.reduce((sum, x, i) => sum + x / (1 + y) ** (i + 1), 0);
const round = (x: number, digits = 2) => x.toFixed(digits);

test("bond teaching precedes application with focused reading and collapsed answers", () => {
  const lessons = buildSecuritiesBondPricing().sessions?.create;
  assert.ok(Array.isArray(lessons));
  assert.deepEqual(
    lessons.map((s) => s.type),
    [
      "LESSON_INTRODUCTION",
      ...Array(5).fill("LESSON_TEXT"),
      "LESSON_WORKSHOP",
      "LESSON_WORKSHOP",
      "LESSON_EXPLORATION",
      "EXERCISE_QUIZ",
    ],
  );
  assert.equal(lessons.at(-1)?.assessmentKind, "SECTION_REVIEW");
  const links = [
    [],
    [r.structure],
    [r.price],
    [r.quotes],
    [r.yield],
    [r.curve],
    [],
    [],
    [r.practice],
  ];
  for (const [i, lesson] of unit.lessons.entries()) {
    for (const content of [lesson.content, lesson.contentVi]) {
      assert.deepEqual(
        content.match(/https:\/\/[^)]+/g) ?? [],
        links[i]?.map(([, url]) => url),
      );
      assert.equal(
        readingBlocks(content).filter(({ kind }) => kind === "answer").length,
        i === 8 ? 7 : i === 6 || i === 7 ? 1 : 0,
      );
    }
  }
  assert.equal(courseReadings(courseId, preceding).groups.length, 6);
  const group = courseReadings(courseId, [...preceding, bonds]).groups.find(
    ({ id }) => id === "bond-pricing-readings",
  );
  assert.deepEqual(
    group?.items.map(({ source }) => source),
    links.flatMap((row) => row.map(([, url]) => url)),
  );
});

test("settlement, spot, par, YTM and forward workshop figures reconcile independently", () => {
  assert.deepEqual(
    [0.04, 0.05, 0.03].map((y) => round(pv([3, 3, 3, 3, 3, 103], y))),
    ["94.76", "89.85", "100.00"],
  );
  assert.equal(round(101.2 + (3 * 70) / 182, 6), "102.353846");
  assert.equal(round(100 * (1.04 ** 2 - 1)), "8.16");
  assert.deepEqual(
    [0.03, 0.02].map((y) => round(pv([2.5, 2.5, 2.5, 102.5], y))),
    ["98.14", "101.90"],
  );
  assert.equal(round(98.7 + (2.5 * 90) / 180), "99.95");
  const analyze = (flows: number[], spots: number[]) => {
    const d = spots.map((s, i) => (1 + s) ** (-1 - i));
    const [d1, d2, d3] = d as [number, number, number];
    return {
      price: flows.reduce((sum, x, i) => sum + x * d[i]!, 0),
      par: (1 - d3) / (d1 + d2 + d3),
      forward: d2 / d3 - 1,
      parts: flows.map((x, i) => x * d[i]!),
    };
  };
  const a = analyze([6, 6, 106], [0.04, 0.05, 0.06]);
  assert.deepEqual(
    a.parts.map((x) => round(x, 4)),
    ["5.7692", "5.4422", "88.9996"],
  );
  assert.deepEqual(
    [a.price, a.par * 100, a.forward * 100].map((x) => round(x, 4)),
    ["100.2111", "5.9221", "8.0287"],
  );
  let lo = 0,
    hi = 0.2;
  for (let i = 0; i < 50; i++) {
    const m = (lo + hi) / 2;
    if (pv([6, 6, 106], m) > a.price) lo = m;
    else hi = m;
  }
  assert.equal(round((100 * (lo + hi)) / 2, 4), "5.9212");
  const b = analyze([5, 5, 105], [0.03, 0.04, 0.05]);
  const c = analyze([5, 5, 105], [0.03, 0.045, 0.06]);
  assert.equal(b.parts[0], c.parts[0]);
  assert.deepEqual(
    [b.price, b.par * 100, b.forward * 100, c.price, c.forward * 100].map((x) =>
      round(x, 4),
    ),
    ["100.1801", "4.9347", "7.0289", "97.5930", "9.0649"],
  );
  for (const locale of ["content", "contentVi"] as const) {
    const check = (i: number, values: string[]) => {
      for (const x of values)
        assert.ok(
          unit.lessons[i]![locale].includes(
            locale === "contentVi" ? x.replace(".", ",") : x,
          ),
          x,
        );
    };
    check(6, [
      "94.76",
      "89.85",
      "102.353846",
      "8.16",
      "98.14",
      "101.90",
      "99.95",
    ]);
    check(7, [
      "5.7692",
      "5.4422",
      "88.9996",
      "100.2111",
      "5.9221",
      "8.0287",
      "5.9212",
      "100.1801",
      "4.9347",
      "7.0289",
      "97.5930",
      "9.0649",
    ]);
  }
});

test("100 bilingual items draw ten distinct forms and the numerical keys are independently checked", () => {
  const { questions, blueprint } = securitiesBondPricingReview();
  assert.equal(questions.length, 100);
  const ids = new Set<string>();
  const counts = [0, 0, 0, 0, 0];
  for (const q of questions) {
    assert.ok(!ids.has(q.id) && q.definitionVi && q.promptVi !== q.prompt);
    ids.add(q.id);
    assert.deepEqual(q.definition.correct, q.definitionVi.correct);
    for (const copy of [q.definition, q.definitionVi]) {
      if (q.kind === "MATCHING") {
        assert.equal(new Set(copy.pairs?.map(({ left }) => left)).size, 3);
        assert.equal(new Set(copy.pairs?.map(({ right }) => right)).size, 3);
      } else {
        assert.equal(new Set(copy.options).size, 4, q.prompt);
        assert.equal(copy.correct?.length, q.kind === "SINGLE_CHOICE" ? 1 : 2);
      }
    }
    const [a, b, c, d, e] = [...q.prompt.matchAll(/\d+/g)].map(([x]) =>
      Number(x),
    ) as [number, number, number, number, number];
    const answers = q.definition.correct?.map((i) => q.definition.options?.[i]);
    const check = (s: string) =>
      assert.ok(answers?.includes(s), q.prompt + " => " + answers?.join(" | "));
    if (q.prompt.startsWith("A bond with face")) {
      check(round((a * b) / 200) + " VND units");
      counts[0]!++;
    } else if (q.prompt.startsWith("Clean quote is")) {
      assert.equal(b, 100);
      const accrued = (c * e) / (2 * d);
      check(`Accrued interest is ${round(accrued)} per 100`);
      check(`Full price is ${round(a + accrued)} per 100`);
      counts[1]!++;
    } else if (q.prompt.startsWith("The yield per half-year")) {
      check(`Nominal annual yield is ${round(2 * a)}%`);
      check(
        `Effective annual yield is ${round(100 * ((1 + a / 100) ** 2 - 1))}%`,
      );
      counts[2]!++;
    } else if (q.prompt.startsWith("An option-free bond has face")) {
      assert.equal(a, 100);
      const cash = Array.from(
        { length: 2 * b },
        (_, i) => c / 2 + (i === 2 * b - 1 ? a : 0),
      );
      check(`Value is ${round(pv(cash, d / 200))} per 100`);
      check(c > d ? "The bond trades above par" : "The bond trades below par");
      counts[3]!++;
    } else if (q.prompt.startsWith("Annual one-year")) {
      assert.equal(d, 100);
      const d1 = 1 / (1 + a / 100),
        d2 = 1 / (1 + b / 100) ** 2;
      check(`Spot-discounted price is ${round(d1 * c + d2 * (c + d))} per 100`);
      check(`Year-one-to-two forward is ${round(100 * (d1 / d2 - 1))}%`);
      counts[4]!++;
    }
  }
  assert.deepEqual(counts, [10, 10, 10, 10, 10]);
  const used = new Set<string>();
  for (let i = 0; i < QUESTION_ROTATION; i++) {
    const form = drawQuestions(blueprint, questions, used, (items) => items);
    assert.equal(form.length, 10);
    for (const q of form) {
      assert.ok(q.vi?.prompt && !used.has(q.id));
      used.add(q.id);
    }
  }
  assert.equal(used.size, 100);
});

const url = process.env.SECURITIES_ANALYSIS_TEST_DATABASE_URL;
test(
  "provisioning unit seven is gated and preserves earlier edits, enrollment and attempts",
  { skip: !url },
  async () => {
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("discard test fixture");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const user = await tx.user.create({
              data: {
                email: "bond-pricing-fixture@example.test",
                roles: [],
                passwordHash: "unused",
              },
            });
            assert.equal(
              await provisionSecuritiesAnalysisDraft(tx, user.id),
              true,
            );
            for (const step of [
              provisionSecuritiesIssuer,
              provisionSecuritiesValuationFoundations,
              provisionSecuritiesDividends,
              provisionSecuritiesCashFlows,
            ])
              assert.equal(await step(tx), true);
            assert.equal(await provisionSecuritiesBondPricing(tx), false);
            assert.equal(await provisionSecuritiesComparatives(tx), true);
            const sessionId = comparative + "-introduction";
            await tx.session.update({
              where: { id: sessionId },
              data: { contentVi: "Bài đã sửa" },
            });
            const enrollment = await tx.enrollment.create({
              data: { courseId, userId: user.id, progressPercentage: 62 },
            });
            const done = await tx.sessionCompletion.create({
              data: { courseId, userId: user.id, sessionId },
            });
            const exercise = await tx.learnExercise.findUniqueOrThrow({
              where: { sessionId: comparative + "-review" },
            });
            const { questions, blueprint } = securitiesComparativesReview();
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: exercise.id,
                userId: user.id,
                deadlineAt: new Date("2099-01-01"),
                questions: JSON.parse(
                  JSON.stringify(
                    drawQuestions(
                      blueprint,
                      questions,
                      new Set(),
                      (items) => items,
                    ),
                  ),
                ),
              },
            });
            await tx.course.update({
              where: { id: courseId },
              data: { isPublished: true },
            });
            assert.equal(await provisionSecuritiesBondPricing(tx), false);
            await tx.course.update({
              where: { id: courseId },
              data: { isPublished: false },
            });
            await tx.module.update({
              where: { id: comparative },
              data: { order: 7 },
            });
            assert.equal(await provisionSecuritiesBondPricing(tx), false);
            await tx.module.update({
              where: { id: comparative },
              data: { order: 6 },
            });
            assert.equal(await provisionSecuritiesBondPricing(tx), true);
            assert.equal(await provisionSecuritiesBondPricing(tx), false);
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
                [dividends, 10],
                [cash, 10],
                [comparative, 11],
                [bonds, 10],
              ],
            );
            assert.equal(
              (await tx.session.findUniqueOrThrow({ where: { id: sessionId } }))
                .contentVi,
              "Bài đã sửa",
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUniqueOrThrow({
                where: { id: attempt.id },
              }),
              attempt,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUniqueOrThrow({
                where: { id: done.id },
              }),
              done,
            );
            assert.deepEqual(
              await tx.enrollment.findUniqueOrThrow({
                where: { id: enrollment.id },
              }),
              enrollment,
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
