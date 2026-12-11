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
import { securitiesBondRiskReview } from "../packages/db/prisma/learning-content/securities-analysis/bond-risk-review";
import { securitiesBondRisk as unit } from "../packages/db/prisma/learning-content/securities-analysis/bond-risk";
import {
  securitiesAnalysisId as courseId,
  securityClaimsId as claims,
  securityIssuerId as issuer,
  securityValuationId as valuation,
  securityDividendsId as dividends,
  securityCashFlowsId as cash,
  securityComparativesId as comparative,
  securityBondPricingId as bonds,
  securityBondRiskId as risk,
  securityBondRiskReadings as r,
} from "../packages/db/prisma/learning-content/securities-analysis/textbook";
import {
  buildSecuritiesBondRisk,
  provisionSecuritiesAnalysisDraft,
  provisionSecuritiesIssuer,
  provisionSecuritiesValuationFoundations,
  provisionSecuritiesDividends,
  provisionSecuritiesCashFlows,
  provisionSecuritiesComparatives,
  provisionSecuritiesBondPricing,
  provisionSecuritiesBondRisk,
} from "./provision-securities-analysis";

const preceding = [
  claims,
  issuer,
  valuation,
  dividends,
  cash,
  comparative,
  bonds,
];
const otherUnits = [
  provisionSecuritiesIssuer,
  provisionSecuritiesValuationFoundations,
  provisionSecuritiesDividends,
  provisionSecuritiesCashFlows,
  provisionSecuritiesComparatives,
];

test("risk teachings precede workshops and the sidebar maps precise sources", () => {
  const lessons = buildSecuritiesBondRisk().sessions?.create;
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
    [r.duration],
    [r.convexity],
    [r.curve],
    [r.credit],
    [r.issuer],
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
  assert.equal(courseReadings(courseId, preceding).groups.length, 7);
  const group = courseReadings(courseId, [...preceding, risk]).groups.find(
    ({ id }) => id === "bond-risk-readings",
  );
  assert.deepEqual(
    group?.items.map(({ source }) => source),
    links.flatMap((row) => row.map(([, url]) => url)),
  );
});

test("duration, convexity and dated credit cases reconcile in both languages", () => {
  const fixed = (n: number) => n.toFixed(4);
  const analyze = (payments: readonly number[]) => {
    const discount = (y: number) =>
      payments.reduce((sum, x, i) => sum + x / (1 + y) ** (i + 1), 0);
    const y = 0.06,
      h = 0.00001,
      price = discount(y);
    const duration = (discount(y - h) - discount(y + h)) / (2 * h * price);
    const exactDuration =
      payments.reduce(
        (sum, x, i) => sum + ((i + 1) * x) / (1 + y) ** (i + 2),
        0,
      ) / price;
    const curvature =
      payments.reduce(
        (sum, x, i) => sum + ((i + 1) * (i + 2) * x) / (1 + y) ** (i + 3),
        0,
      ) / price;
    assert.ok(Math.abs(duration - exactDuration) < 1e-8);
    const shock = (dy: number) =>
      [
        price * (1 - exactDuration * dy),
        price * (1 - exactDuration * dy + (curvature * dy * dy) / 2),
        discount(y + dy),
      ].map(fixed);
    return {
      stats: [
        price,
        exactDuration,
        curvature,
        (price * exactDuration) / 10000,
      ].map(fixed),
      up: shock(0.015),
      down: shock(-0.015),
    };
  };
  const short = analyze([5, 105]),
    longer = analyze([7, 7, 7, 107]);
  assert.deepEqual(short.stats, ["98.1666", "1.8415", "5.1689", "0.0181"]);
  assert.deepEqual(short.up, ["95.4551", "95.5121", "95.5111"]);
  assert.deepEqual(short.down, ["100.8782", "100.9352", "100.9363"]);
  assert.deepEqual(longer.stats, ["103.4651", "3.4257", "15.6227", "0.0354"]);
  assert.deepEqual(longer.up, ["98.1484", "98.3303", "98.3253"]);
  const balances = ([
    open,
    cash,
    maintenance,
    interest,
    principal,
    shock,
  ]: readonly number[]) => {
    const base = open! + cash! - maintenance! - interest! - principal!;
    return [base, base - shock!];
  };
  assert.deepEqual(balances([34, 72, 35, 20, 45, 18]), [6, -12]);
  assert.deepEqual(balances([18, 56, 20, 14, 24, 14]), [16, 2]);
  assert.deepEqual(balances([25, 63, 23, 12, 45, 14]), [8, -6]);
  assert.equal(-6 + 10, 4);
  assert.equal(10 - (-12 + 15), 7);
  assert.equal((100 * 0.03 * (1 - 0.4)).toFixed(2), "1.80");
  for (const locale of ["content", "contentVi"] as const) {
    const contains = (i: number, values: string[]) => {
      for (const x of values)
        assert.ok(
          unit.lessons[i]![locale].includes(
            locale === "contentVi" ? x.replace(".", ",") : x,
          ),
          x,
        );
    };
    contains(6, [
      ...short.stats,
      ...short.up,
      ...short.down,
      ...longer.stats,
      ...longer.up,
    ]);
    contains(7, [
      "4.50",
      "3.50",
      "1.80",
      "**−12**",
      "**16**",
      "**2**",
      "**22",
      "**−6",
      "**4",
    ]);
  }
});

test("all 100 review items rotate and the applied answer keys are independently checked", () => {
  const { questions, blueprint } = securitiesBondRiskReview();
  assert.equal(questions.length, 100);
  const ids = new Set(
    securitiesBondPricingReview().questions.map(({ id }) => id),
  );
  const counts = [0, 0, 0, 0, 0];
  for (const q of questions) {
    assert.ok(!ids.has(q.id) && q.definitionVi && q.promptVi !== q.prompt);
    ids.add(q.id);
    assert.deepEqual(q.definition.correct, q.definitionVi.correct);
    for (const version of [q.definition, q.definitionVi]) {
      if (q.kind === "MATCHING") {
        assert.equal(new Set(version.pairs?.map(({ left }) => left)).size, 3);
        assert.equal(new Set(version.pairs?.map(({ right }) => right)).size, 3);
      } else {
        assert.equal(new Set(version.options).size, 4, q.prompt);
        assert.equal(
          version.correct?.length,
          q.kind === "SINGLE_CHOICE" ? 1 : 2,
        );
      }
    }
    const [a, b, c, d, e, f, g] = [...q.prompt.matchAll(/\d+/g)].map(([x]) =>
      Number(x),
    ) as [number, number, number, number, number, number, number];
    const keys = q.definition.correct?.map((i) => q.definition.options?.[i]);
    const expect = (s: string) =>
      assert.ok(keys?.includes(s), q.prompt + " => " + keys?.join(" | "));
    if (q.prompt.startsWith("EBIT is")) {
      expect((a / b).toFixed(2) + "×");
      counts[0]!++;
    } else if (q.prompt.startsWith("A bond's full price")) {
      assert.equal(b, 100);
      expect(`PVBP is ${(a * c * 0.0001).toFixed(4)} per 100`);
      expect(`Estimated price decline is ${(c * d * 0.01).toFixed(2)}%`);
      counts[1]!++;
    } else if (q.prompt.startsWith("A bond has fixed")) {
      expect(`Loss given default is ${100 - c}% of exposure`);
      const tenThousandths = a * b * (100 - c);
      const rounded = Math.floor((tenThousandths + 50) / 100) / 100;
      expect(`Expected loss is ${rounded.toFixed(2)} million VND`);
      counts[2]!++;
    } else if (q.prompt.startsWith("An option-free bond's")) {
      assert.equal(b, 100);
      const delta = e / 10000;
      expect(`Duration-only price is ${(a - a * c * delta).toFixed(4)}`);
      expect(
        `Duration-plus-convexity price is ${(a * (1 - c * delta + (d * delta ** 2) / 2)).toFixed(4)}`,
      );
      counts[3]!++;
    } else if (q.prompt.startsWith("Opening unrestricted")) {
      const base = a + b - c - d - e;
      expect(`Base cash after debt payments is ${base}`);
      expect(
        `Under stress, the gap relative to the reserve target is ${f + g - base}`,
      );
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
  "the final teaching unit appends only in sequence and does not publish or reset prior work",
  { skip: !url },
  async () => {
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("discard fixture");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const user = await tx.user.create({
              data: {
                email: "bond-risk-fixture@example.test",
                roles: [],
                passwordHash: "unused",
              },
            });
            assert.equal(
              await provisionSecuritiesAnalysisDraft(tx, user.id),
              true,
            );
            for (const step of otherUnits) assert.equal(await step(tx), true);
            assert.equal(await provisionSecuritiesBondRisk(tx), false);
            assert.equal(await provisionSecuritiesBondPricing(tx), true);
            const sessionId = bonds + "-introduction";
            await tx.session.update({
              where: { id: sessionId },
              data: { contentVi: "Bài đã sửa" },
            });
            const enrollment = await tx.enrollment.create({
              data: { courseId, userId: user.id, progressPercentage: 67 },
            });
            const done = await tx.sessionCompletion.create({
              data: { courseId, userId: user.id, sessionId },
            });
            const exercise = await tx.learnExercise.findUniqueOrThrow({
              where: { sessionId: bonds + "-review" },
            });
            const { questions, blueprint } = securitiesBondPricingReview();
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
            assert.equal(await provisionSecuritiesBondRisk(tx), false);
            await tx.course.update({
              where: { id: courseId },
              data: { isPublished: false },
            });
            await tx.module.update({
              where: { id: bonds },
              data: { order: 8 },
            });
            assert.equal(await provisionSecuritiesBondRisk(tx), false);
            await tx.module.update({
              where: { id: bonds },
              data: { order: 7 },
            });
            assert.equal(await provisionSecuritiesBondRisk(tx), true);
            assert.equal(await provisionSecuritiesBondRisk(tx), false);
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
                [risk, 10],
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
