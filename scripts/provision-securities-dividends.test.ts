import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { courseReadings } from "../apps/web/sites/learn/lib/courseReadings";
import {
  drawQuestions,
  QUESTION_ROTATION,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { securitiesDividendsReview } from "../packages/db/prisma/learning-content/securities-analysis/dividend-review";
import { securitiesDividends } from "../packages/db/prisma/learning-content/securities-analysis/dividends";
import { securitiesValuationReview } from "../packages/db/prisma/learning-content/securities-analysis/valuation-review";
import {
  securitiesAnalysisId as courseId,
  securityClaimsId as claims,
  securityDividendsId as dividends,
  securityDividendsReadings as r,
  securityIssuerId as issuer,
  securityValuationId as valuation,
} from "../packages/db/prisma/learning-content/securities-analysis/textbook";
import {
  buildSecuritiesDividends,
  provisionSecuritiesAnalysisDraft,
  provisionSecuritiesDividends,
  provisionSecuritiesIssuer,
  provisionSecuritiesValuationFoundations,
} from "./provision-securities-analysis";

test("the dividend unit maps assigned passages and collapses all independent solutions", () => {
  const sessions = buildSecuritiesDividends().sessions?.create;
  assert.ok(Array.isArray(sessions));
  assert.deepEqual(
    sessions.map((s) => s.type),
    [
      "LESSON_INTRODUCTION",
      ...Array(5).fill("LESSON_TEXT"),
      "LESSON_WORKSHOP",
      "LESSON_WORKSHOP",
      "LESSON_EXPLORATION",
      "EXERCISE_QUIZ",
    ],
  );
  assert.equal(sessions.at(-1)?.assessmentKind, "SECTION_REVIEW");
  const assigned = [
    [],
    [r.payout],
    [r.gordon],
    [r.gordon],
    [r.stages],
    [r.stages],
    [],
    [],
    [r.practice],
  ];
  for (const [i, lesson] of securitiesDividends.lessons.entries()) {
    for (const text of [lesson.content, lesson.contentVi]) {
      assert.deepEqual(
        text.match(/https:\/\/[^)]+/g) ?? [],
        assigned[i]?.map(([, href]) => href),
      );
      assert.equal(
        readingBlocks(text).filter(({ kind }) => kind === "answer").length,
        i === 8 ? 7 : i === 6 || i === 7 ? 1 : 0,
      );
    }
  }
  assert.equal(
    courseReadings(courseId, [claims, issuer, valuation]).groups.length,
    3,
  );
  const group = courseReadings(courseId, [
    claims,
    issuer,
    valuation,
    dividends,
  ]).groups.find(({ id }) => id === "dividend-valuation-readings");
  assert.deepEqual(
    group?.items.map(({ source }) => source),
    [...new Set(assigned.flatMap((rows) => rows.map(([, href]) => href)))],
  );
});

test("both calculation tables, discount dates and comparison reversals reconcile", () => {
  const fixed = (x: number) => x.toFixed(2);
  assert.deepEqual(
    [
      (2.4 * 104) / 6,
      (3.2 * 104) / 6,
      10 - (2.4 * 104) / 45,
      (2.4 * 104) / 7,
      180 / 6,
      9 - 180 / 32,
      180 / 5,
    ].map(fixed),
    ["41.60", "55.47", "4.45", "35.66", "30.00", "3.38", "36.00"],
  );
  const explicit = [2.052, 2.33928, 2.6667792];
  function split(cash: number[], k: number, g: number) {
    const first = cash.at(-1)! * (1 + g);
    const future = first / (k - g);
    const parts = cash.map((x, i) => x / (1 + k) ** (i + 1));
    const early = parts.reduce((a, b) => a + b, 0);
    const terminal = future / (1 + k) ** cash.length;
    return { first, future, parts, early, terminal, total: early + terminal };
  }
  const base = split(explicit, 0.11, 0.035),
    stress = split(explicit, 0.12, 0.035);
  assert.deepEqual(
    base.parts.map((x) => x.toFixed(4)),
    ["1.8486", "1.8986", "1.9499"],
  );
  assert.deepEqual(
    [base.early, base.terminal, base.total, stress.total].map(fixed),
    ["5.70", "26.91", "32.61", "28.71"],
  );
  assert.equal(((100 * base.terminal) / base.total).toFixed(1), "82.5");
  const practice = split([1.8, 2.025], 0.1, 0.04),
    lower = split([1.8, 2.025], 0.1, 0.03);
  assert.deepEqual(
    [
      practice.future,
      practice.early,
      practice.terminal,
      practice.total,
      lower.total,
    ].map(fixed),
    ["35.10", "3.31", "29.01", "32.32", "27.94"],
  );
  for (const lang of ["content", "contentVi"] as const) {
    const check = (text: string, values: string[]) => {
      for (const v of values)
        assert.ok(
          text.includes(lang === "contentVi" ? v.replace(".", ",") : v),
          v,
        );
    };
    const single = securitiesDividends.lessons[6]![lang];
    const stages = securitiesDividends.lessons[7]![lang];
    check(single, ["41.60", "55.47", "4.45", "35.66", "3.375"]);
    check(stages, [
      "1.8486",
      "1.8986",
      "1.9499",
      "36.8016",
      "26.9090",
      "32.61",
      "28.71",
      "82.5",
      "32.32",
      "27.94",
    ]);
  }
});

test("all 100 bank items rotate on ten forms and numerical answer keys reconcile", () => {
  const { questions, blueprint } = securitiesDividendsReview();
  assert.equal(questions.length, 100);
  const checked = [0, 0, 0, 0, 0];
  const ids = new Set<string>();
  for (const q of questions) {
    assert.ok(!ids.has(q.id) && q.definitionVi && q.promptVi !== q.prompt);
    ids.add(q.id);
    assert.deepEqual(q.definitionVi.correct, q.definition.correct);
    for (const copy of [q.definition, q.definitionVi]) {
      if (q.kind === "MATCHING") {
        assert.equal(new Set(copy.pairs?.map(({ left }) => left)).size, 3);
        assert.equal(new Set(copy.pairs?.map(({ right }) => right)).size, 3);
      } else {
        assert.equal(new Set(copy.options).size, 4, q.prompt);
        assert.equal(copy.correct?.length, q.kind === "SINGLE_CHOICE" ? 1 : 2);
      }
    }
    const correct = q.definition.correct?.map((i) => q.definition.options?.[i]);
    const check = (prefix: string, amount: number, suffix: string) =>
      assert.ok(
        correct?.includes(prefix + amount.toFixed(2) + suffix),
        q.prompt + " => " + correct?.join(" | "),
      );
    const [a, b, c, d, e, f, g] = [...q.prompt.matchAll(/\d+(?:\.\d+)?/g)].map(
      ([n]) => Number(n),
    ) as [number, number, number, number, number, number, number];
    if (q.prompt.startsWith("A noncallable perpetual preferred")) {
      check("", a / (b / 100), " thousand VND");
      checked[0]!++;
    } else if (q.prompt.startsWith("A share just paid")) {
      const next = a + (a * b) / 100;
      check("Use a first dividend of ", next, " thousand VND");
      check("Estimated value is ", next / ((c - b) / 100), " thousand VND");
      checked[1]!++;
    } else if (q.prompt.startsWith("Assume stable return")) {
      check("Before the change the benchmark is ", a - (a * b) / 100, "%");
      check("After the change the benchmark is ", a - (a * c) / 100, "%");
      checked[2]!++;
    } else if (q.prompt.startsWith("A share trades")) {
      check("Implied growth is ", c - (100 * b) / a, "%");
      checked[3]!++;
    } else if (q.prompt.startsWith("Explicit dividends")) {
      assert.deepEqual([b, d, e], [1, 2, 3]);
      const terminal = (c + (c * f) / 100) / ((g - f) / 100);
      const k = g / 100;
      check("Terminal value at year 2 is ", terminal, " thousand VND");
      check(
        "Total value today is ",
        a / (1 + k) + c / (1 + k) ** 2 + terminal / (1 + k) ** 2,
        " thousand VND",
      );
      checked[4]!++;
    }
  }
  assert.deepEqual(checked, [10, 10, 10, 10, 10]);
  const seen = new Set<string>();
  for (let i = 0; i < QUESTION_ROTATION; i++) {
    const form = drawQuestions(blueprint, questions, seen, (items) => items);
    assert.equal(form.length, 10);
    for (const q of form) {
      assert.ok(q.vi?.prompt && !seen.has(q.id));
      seen.add(q.id);
    }
  }
  assert.equal(seen.size, 100);
});

const url = process.env.SECURITIES_ANALYSIS_TEST_DATABASE_URL;
test(
  "appending unit four preserves an earlier attempt, existing progress and edited text",
  { skip: !url },
  async () => {
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("discard test data");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const user = await tx.user.create({
              data: {
                email: "dividend-draft-fixture@example.test",
                passwordHash: "unused",
                roles: [],
              },
            });
            assert.equal(
              await provisionSecuritiesAnalysisDraft(tx, user.id),
              true,
            );
            assert.equal(await provisionSecuritiesIssuer(tx), true);
            assert.equal(await provisionSecuritiesDividends(tx), false);
            assert.equal(
              await provisionSecuritiesValuationFoundations(tx),
              true,
            );
            const sessionId = valuation + "-introduction";
            await tx.session.update({
              where: { id: sessionId },
              data: { contentVi: "Giảng viên sửa bài" },
            });
            const enrollment = await tx.enrollment.create({
              data: { courseId, userId: user.id, progressPercentage: 40 },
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
              where: { sessionId: valuation + "-review" },
            });
            const { blueprint, questions } = securitiesValuationReview();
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
            await tx.course.update({
              where: { id: courseId },
              data: { isPublished: true },
            });
            assert.equal(await provisionSecuritiesDividends(tx), false);
            await tx.course.update({
              where: { id: courseId },
              data: { isPublished: false },
            });
            assert.equal(await provisionSecuritiesDividends(tx), true);
            assert.equal(await provisionSecuritiesDividends(tx), false);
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
              ],
            );
            assert.equal(
              (await tx.session.findUniqueOrThrow({ where: { id: sessionId } }))
                .contentVi,
              "Giảng viên sửa bài",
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
