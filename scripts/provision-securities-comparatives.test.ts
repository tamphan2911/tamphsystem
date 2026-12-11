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
import { securitiesComparativesReview } from "../packages/db/prisma/learning-content/securities-analysis/comparative-review";
import { securitiesComparatives as unit } from "../packages/db/prisma/learning-content/securities-analysis/comparatives";
import {
  securitiesAnalysisId as courseId,
  securityClaimsId as claims,
  securityIssuerId as issuer,
  securityValuationId as valuation,
  securityDividendsId as dividends,
  securityCashFlowsId as cash,
  securityComparativesId as comparative,
  securityComparativeReadings as r,
} from "../packages/db/prisma/learning-content/securities-analysis/textbook";
import {
  buildSecuritiesComparatives,
  provisionSecuritiesAnalysisDraft,
  provisionSecuritiesIssuer,
  provisionSecuritiesValuationFoundations,
  provisionSecuritiesDividends,
  provisionSecuritiesCashFlows,
  provisionSecuritiesComparatives,
} from "./provision-securities-analysis";

test("theory precedes workshops, with the same precise reading and answer placement in both languages", () => {
  const lessons = buildSecuritiesComparatives().sessions?.create;
  assert.ok(Array.isArray(lessons));
  assert.deepEqual(
    lessons.map((s) => s.type),
    [
      "LESSON_INTRODUCTION",
      ...Array(6).fill("LESSON_TEXT"),
      "LESSON_WORKSHOP",
      "LESSON_WORKSHOP",
      "LESSON_EXPLORATION",
      "EXERCISE_QUIZ",
    ],
  );
  assert.equal(lessons.at(-1)?.assessmentKind, "SECTION_REVIEW");
  const links = [
    [],
    [r.ratios],
    [r.multiples],
    [r.multiples],
    [r.residual],
    [r.residual],
    [r.private],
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
        i === 9 ? 8 : i === 7 || i === 8 ? 1 : 0,
      );
    }
  }
  const prior = [claims, issuer, valuation, dividends, cash];
  assert.equal(courseReadings(courseId, prior).groups.length, 5);
  const group = courseReadings(courseId, [...prior, comparative]).groups.find(
    ({ id }) => id === "comparative-valuation-readings",
  );
  assert.deepEqual(
    group?.items.map(({ source }) => source),
    [...new Set(links.flatMap((row) => row.map(([, url]) => url)))],
  );
});

test("workshop figures reconcile to discounted dividends, market multiples and dated cash in both languages", () => {
  const fixed = (x: number) => x.toFixed(2);
  assert.deepEqual([810 / 90, 700 / 100, 1040 / 130].sort(), [7, 8, 9]);
  const price = (m: number, eb: number) => (m * eb + 30 - 160 - 20) / 20;
  assert.deepEqual(
    [price(8, 90), price(8, 100), price(8, 80), price(7.5, 90)].map(fixed),
    ["28.50", "32.50", "24.50", "26.25"],
  );
  assert.deepEqual(
    [72, 78].map((eb) => fixed((7 * eb + 14 - 90) / 15)),
    ["28.53", "31.33"],
  );
  const reconcile = (
    b0: number,
    i1: number,
    d1: number,
    i2: number,
    d2: number,
    k: number,
    fade: number,
  ) => {
    const b1 = b0 + i1 - d1,
      b2 = b1 + i2 - d2;
    const ri1 = i1 - k * b0,
      ri2 = i2 - k * b1;
    const noFade = b0 + ri1 / (1 + k) + ri2 / (1 + k) ** 2;
    const dividendView = d1 / (1 + k) + (d2 + b2) / (1 + k) ** 2;
    assert.equal(fixed(noFade), fixed(dividendView));
    return [noFade, noFade + (ri2 * fade) / (1 + k - fade) / (1 + k) ** 2].map(
      fixed,
    );
  };
  assert.deepEqual(reconcile(500, 78, 38, 81.6, 36, 0.12, 0.6), [
    "529.46",
    "544.92",
  ]);
  assert.deepEqual(reconcile(320, 48, 32, 49, 30, 0.1, 0.5), [
    "347.27",
    "357.88",
  ]);
  assert.deepEqual([120 / 1.12, (120 / 1.12) * 0.9].map(fixed), [
    "107.14",
    "96.43",
  ]);
  for (const locale of ["content", "contentVi"] as const) {
    const contains = (i: number, numbers: string[]) => {
      for (const n of numbers)
        assert.ok(
          unit.lessons[i]![locale].includes(
            locale === "contentVi" ? n.replace(".", ",") : n,
          ),
          n,
        );
    };
    contains(7, ["28.50", "32.50", "24.50", "26.25", "28.53", "31.33"]);
    contains(8, ["529.46", "544.92", "347.27", "357.88"]);
    contains(9, ["107.14", "96.43"]);
  }
});

test("the 100-item bank has unique bilingual choices and independently verified applied answers", () => {
  const { questions, blueprint } = securitiesComparativesReview();
  assert.equal(questions.length, 100);
  const seen = new Set<string>();
  const counts = [0, 0, 0, 0, 0];
  for (const q of questions) {
    assert.ok(!seen.has(q.id) && q.definitionVi && q.promptVi !== q.prompt);
    seen.add(q.id);
    assert.deepEqual(q.definition.correct, q.definitionVi.correct);
    for (const cop of [q.definition, q.definitionVi]) {
      if (q.kind === "MATCHING") {
        assert.equal(new Set(cop.pairs?.map(({ left }) => left)).size, 3);
        assert.equal(new Set(cop.pairs?.map(({ right }) => right)).size, 3);
      } else {
        assert.equal(new Set(cop.options).size, 4, q.prompt);
        assert.equal(cop.correct?.length, q.kind === "SINGLE_CHOICE" ? 1 : 2);
      }
    }
    const [a, b, c, d, e, f] = [...q.prompt.matchAll(/\d+/g)].map(([x]) =>
      Number(x),
    ) as [number, number, number, number, number, number];
    const answers = q.definition.correct?.map((i) => q.definition.options?.[i]);
    const check = (exp: string) =>
      assert.ok(
        answers?.includes(exp),
        q.prompt + " => " + answers?.join(" | "),
      );
    if (q.prompt.startsWith("A common share trades")) {
      check((a / b).toFixed(2) + "×");
      counts[0]!++;
    } else if (q.prompt.startsWith("Reported EBITDA is")) {
      check(`Normalized EBITDA is ${a - b + c}`);
      check(`Operating value is ${(a - b + c) * d}`);
      counts[1]!++;
    } else if (q.prompt.startsWith("Opening common book equity")) {
      check(`Ending common book equity is ${a + b - c}`);
      check(`Residual income is ${(b - a * (d / 100)).toFixed(2)}`);
      counts[2]!++;
    } else if (q.prompt.startsWith("Use a peer EV/EBITDA")) {
      const equity = a * b + c - d - e;
      check(`Common value is ${equity} million VND`);
      check(`Per-share value is ${(equity / f).toFixed(2)} thousand VND`);
      counts[3]!++;
    } else if (q.prompt.startsWith("Today's common book")) {
      const k = 1 + d / 100;
      const base = (a * k ** 2 + b * k + c) / k ** 2;
      const withFade =
        base +
        Array.from(
          { length: 160 },
          (_, i) => (c * (e / 100) ** (i + 1)) / k ** (i + 3),
        ).reduce((x, y) => x + y, 0);
      check(`Value without later excess is ${base.toFixed(2)}`);
      check(`Value with gradual fade is ${withFade.toFixed(2)}`);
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
  "appending unit six requires the unpublished sequence and preserves prior learner and author data",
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
                email: "comparative-draft-fixture@example.test",
                roles: [],
                passwordHash: "unused",
              },
            });
            assert.equal(
              await provisionSecuritiesAnalysisDraft(tx, user.id),
              true,
            );
            for (const add of [
              provisionSecuritiesIssuer,
              provisionSecuritiesValuationFoundations,
              provisionSecuritiesDividends,
            ])
              assert.equal(await add(tx), true);
            assert.equal(await provisionSecuritiesComparatives(tx), false);
            assert.equal(await provisionSecuritiesCashFlows(tx), true);
            const sessionId = cash + "-introduction";
            await tx.session.update({
              where: { id: sessionId },
              data: { contentVi: "Bài đã chỉnh sửa" },
            });
            const enrollment = await tx.enrollment.create({
              data: { courseId, userId: user.id, progressPercentage: 55 },
            });
            const completion = await tx.sessionCompletion.create({
              data: { courseId, userId: user.id, sessionId },
            });
            const exercise = await tx.learnExercise.findUniqueOrThrow({
              where: { sessionId: cash + "-review" },
            });
            const { questions, blueprint } = securitiesCashFlowsReview();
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
            await tx.module.update({ where: { id: cash }, data: { order: 6 } });
            assert.equal(await provisionSecuritiesComparatives(tx), false);
            await tx.module.update({ where: { id: cash }, data: { order: 5 } });
            await tx.course.update({
              where: { id: courseId },
              data: { isPublished: true },
            });
            assert.equal(await provisionSecuritiesComparatives(tx), false);
            await tx.course.update({
              where: { id: courseId },
              data: { isPublished: false },
            });
            assert.equal(await provisionSecuritiesComparatives(tx), true);
            assert.equal(await provisionSecuritiesComparatives(tx), false);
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
              ],
            );
            assert.equal(
              (await tx.session.findUniqueOrThrow({ where: { id: sessionId } }))
                .contentVi,
              "Bài đã chỉnh sửa",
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
        (error) => error === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
