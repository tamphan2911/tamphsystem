import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { courseReadings } from "../apps/web/sites/learn/lib/courseReadings";
import {
  drawQuestions,
  QUESTION_ROTATION,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { securitiesCashFlowsReview } from "../packages/db/prisma/learning-content/securities-analysis/cash-flow-review";
import { securitiesCashFlows as unit } from "../packages/db/prisma/learning-content/securities-analysis/cash-flows";
import { securitiesDividendsReview } from "../packages/db/prisma/learning-content/securities-analysis/dividend-review";
import {
  securitiesAnalysisId as courseId,
  securityClaimsId as claims,
  securityIssuerId as issuer,
  securityValuationId as valuation,
  securityDividendsId as dividends,
  securityCashFlowsId as cash,
  securityCashFlowReadings as r,
} from "../packages/db/prisma/learning-content/securities-analysis/textbook";
import {
  buildSecuritiesCashFlows,
  provisionSecuritiesAnalysisDraft,
  provisionSecuritiesIssuer,
  provisionSecuritiesValuationFoundations,
  provisionSecuritiesDividends,
  provisionSecuritiesCashFlows,
} from "./provision-securities-analysis";

test("readings match the teaching sequence and all independent answers are collapsed", () => {
  const lessons = buildSecuritiesCashFlows().sessions?.create;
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
    [r.cash],
    [r.equity],
    [r.wacc],
    [r.equity],
    [r.terminal],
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
  assert.equal(
    courseReadings(courseId, [claims, issuer, valuation, dividends]).groups
      .length,
    4,
  );
  const group = courseReadings(courseId, [
    claims,
    issuer,
    valuation,
    dividends,
    cash,
  ]).groups.find(({ id }) => id === "cash-flow-valuation-readings");
  assert.deepEqual(
    group?.items.map(({ source }) => source),
    [...new Set(links.flatMap((row) => row.map(([, url]) => url)))],
  );
});

test("firm and equity values reconcile and all terminal scenarios and practice figures agree", () => {
  const n = (x: number) => x.toFixed(2);
  const paths = [
    [176, 40, 0.12, 0.05, 0.2, 0.25],
    [218, 50, 0.32 / 3, 0.05, 0.2, 0.25],
  ] as const;
  for (const [fcff, debt, ke, kd, tax, d] of paths) {
    const afterInterest = debt * kd * (1 - tax);
    const w = ke * (1 - d) + kd * (1 - tax) * d;
    const op = fcff / (1 + w);
    assert.equal(n(op * d), n(debt));
    assert.equal(n(op - debt), n((fcff - afterInterest - debt) / (1 + ke)));
    assert.equal(n(op - debt), fcff === 176 ? "120.00" : "150.00");
  }
  const analyze = (
    a: number,
    b: number,
    income: number,
    g: number,
    roc: number,
    w: number,
    claims: number,
    shares: number,
  ) => {
    const nopat = income * (1 + g);
    const spend = (g * nopat) / roc;
    const fcff = nopat - spend;
    const end = fcff / (w - g);
    const operations = (a * (1 + w) + b + end) / (1 + w) ** 2;
    return {
      nopat,
      fcff,
      end,
      operations,
      equity: operations - claims,
      price: (operations - claims) / shares,
      share: (100 * end) / (1 + w) ** 2 / operations,
    };
  };
  const examples = [
    [0.03, 0.12, 0.1],
    [0.04, 0.12, 0.1],
    [0.04, 0.08, 0.1],
    [0.03, 0.12, 0.11],
  ] as const;
  const base = examples.map(([g, roc, w]) =>
    analyze(40, 55, 80, g, roc, w, 150, 20),
  );
  assert.deepEqual(
    base.map(({ price }) => n(price)),
    ["33.07", "34.79", "25.24", "27.88"],
  );
  assert.equal(base[0]!.share.toFixed(1), "89.9");
  assert.deepEqual(
    base
      .slice(0, 3)
      .map(({ fcff, end, operations, equity }) =>
        [fcff, end, operations, equity].map(n),
      ),
    [
      ["61.80", "882.86", "811.45", "661.45"],
      ["55.47", "924.44", "845.82", "695.82"],
      ["41.60", "693.33", "654.82", "504.82"],
    ],
  );
  const practice = [
    [0.03, 0.12],
    [0.04, 0.08],
  ] as const;
  assert.deepEqual(
    practice.map(([g, roc]) => {
      const { fcff, end, price } = analyze(30, 45, 60, g, roc, 0.1, 85, 15);
      return [fcff, end, price].map(n);
    }),
    [
      ["46.35", "662.14", "35.11"],
      ["31.20", "520.00", "27.28"],
    ],
  );
  for (const language of ["content", "contentVi"] as const) {
    const fmt = (x: string) =>
      language === "contentVi" ? x.replace(".", ",") : x;
    const worked = unit.lessons[7]![language];
    for (const v of ["882.86", "33.07", "34.79", "25.24", "27.88", "89.9"])
      assert.ok(worked.includes(fmt(v)), v);
    const solution = readingBlocks(worked).find(
      ({ kind }) => kind === "answer",
    )!.content;
    for (const v of ["35.11", "27.28"]) assert.ok(solution.includes(fmt(v)), v);
    assert.match(unit.lessons[6]![language], /134[.,]40/);
  }
});

test("the 100 bank questions have distinct choices and independently verified numerical keys", () => {
  const { questions, blueprint } = securitiesCashFlowsReview();
  assert.equal(questions.length, 100);
  const ids = new Set<string>();
  const audit = [0, 0, 0, 0, 0];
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
    const right = q.definition.correct?.map((i) => q.definition.options?.[i]);
    const [a, b, c, d, e] = [...q.prompt.matchAll(/\d+/g)].map(([x]) =>
      Number(x),
    ) as [number, number, number, number, number];
    const check = (prefix: string, x: number, suffix = " million VND") =>
      assert.ok(
        right?.includes(prefix + x.toFixed(2) + suffix),
        q.prompt + " => " + right?.join(" | "),
      );
    if (q.prompt.startsWith("EBIT is")) {
      check("", a - a / 5 + b - c - d);
      audit[0]!++;
    } else if (q.prompt.startsWith("FCFF is")) {
      check("Net borrowing is ", c - d);
      check("FCFE is ", a - b + b / 5 + c - d);
      audit[1]!++;
    } else if (q.prompt.startsWith("Debt is")) {
      check("WACC is ", (b * (100 - a) + c * (1 - d / 100) * a) / 100, "%");
      check("The rate for common FCFE is ", b, "%");
      audit[2]!++;
    } else if (q.prompt.startsWith("First stable-year")) {
      const flow = a - (a * b) / c;
      check("First stable-year FCFF is ", flow);
      check("Terminal value at the horizon is ", flow / ((d - b) / 100));
      audit[3]!++;
    } else if (q.prompt.startsWith("Operating value is")) {
      const v = a + b - (c + d);
      check("Common equity value is ", v);
      check(
        "The modeled common share value is ",
        v / e,
        " thousand VND per share",
      );
      audit[4]!++;
    }
  }
  assert.deepEqual(audit, [10, 10, 10, 10, 10]);
  const used = new Set<string>();
  for (let i = 0; i < QUESTION_ROTATION; i++) {
    const form = drawQuestions(blueprint, questions, used, (items) => items);
    assert.equal(form.length, 10);
    for (const item of form) {
      assert.ok(item.vi?.prompt && !used.has(item.id));
      used.add(item.id);
    }
  }
  assert.equal(used.size, 100);
});

const url = process.env.SECURITIES_ANALYSIS_TEST_DATABASE_URL;
test(
  "unit five appends once to the exact unpublished sequence without resetting prior work",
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
                email: "cash-flow-draft-fixture@example.test",
                passwordHash: "unused",
                roles: [],
              },
            });
            assert.equal(
              await provisionSecuritiesAnalysisDraft(tx, user.id),
              true,
            );
            assert.equal(await provisionSecuritiesIssuer(tx), true);
            assert.equal(
              await provisionSecuritiesValuationFoundations(tx),
              true,
            );
            assert.equal(await provisionSecuritiesCashFlows(tx), false);
            assert.equal(await provisionSecuritiesDividends(tx), true);
            const sessionId = dividends + "-introduction";
            await tx.session.update({
              where: { id: sessionId },
              data: { titleVi: "Giảng viên sửa tên" },
            });
            const enrollment = await tx.enrollment.create({
              data: { courseId, userId: user.id, progressPercentage: 48 },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                courseId,
                userId: user.id,
                sessionId,
                completedAt: new Date("2026-10-01"),
              },
            });
            const exercise = await tx.learnExercise.findUniqueOrThrow({
              where: { sessionId: dividends + "-review" },
            });
            const { blueprint, questions } = securitiesDividendsReview();
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: exercise.id,
                userId: user.id,
                deadlineAt: new Date("2099-10-01"),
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
            await tx.module.update({
              where: { id: dividends },
              data: { order: 5 },
            });
            assert.equal(await provisionSecuritiesCashFlows(tx), false);
            await tx.module.update({
              where: { id: dividends },
              data: { order: 4 },
            });
            await tx.course.update({
              where: { id: courseId },
              data: { isPublished: true },
            });
            assert.equal(await provisionSecuritiesCashFlows(tx), false);
            await tx.course.update({
              where: { id: courseId },
              data: { isPublished: false },
            });
            assert.equal(await provisionSecuritiesCashFlows(tx), true);
            assert.equal(await provisionSecuritiesCashFlows(tx), false);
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
              ],
            );
            assert.equal(
              (await tx.session.findUniqueOrThrow({ where: { id: sessionId } }))
                .titleVi,
              "Giảng viên sửa tên",
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUniqueOrThrow({
                where: { id: attempt.id },
              }),
              attempt,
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
            throw rollback;
          },
          { timeout: 30000 },
        ),
        (err) => err === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
