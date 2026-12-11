import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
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
import { securitiesIssuer } from "../packages/db/prisma/learning-content/securities-analysis/issuer";
import {
  issuerWorksheet,
  securitiesAnalysisId,
  securityClaimsId,
  securityIssuerId,
  securityIssuerReadings as s,
} from "../packages/db/prisma/learning-content/securities-analysis/textbook";
import {
  buildSecuritiesIssuer,
  provisionSecuritiesAnalysisDraft,
  provisionSecuritiesIssuer,
} from "./provision-securities-analysis";

test("the issuer unit assigns only relevant passages and keeps practice answers collapsed", () => {
  const sessions = buildSecuritiesIssuer().sessions?.create;
  assert.ok(Array.isArray(sessions));
  assert.deepEqual(
    sessions.map(({ type }) => type),
    [
      "LESSON_INTRODUCTION",
      ...Array(6).fill("LESSON_TEXT"),
      "LESSON_WORKSHOP",
      "LESSON_WORKSHOP",
      "LESSON_EXPLORATION",
      "EXERCISE_QUIZ",
    ],
  );
  assert.equal(sessions.at(-1)?.assessmentKind, "SECTION_REVIEW");
  const expected = [
    [],
    [s.industry],
    [s.industry],
    [s.business],
    [s.financials, s.notes],
    [s.ratios],
    [s.methods],
    [s.index, s.income, s.cash, s.discussion, s.release],
    [],
    [s.practice],
  ];
  for (const [i, lesson] of securitiesIssuer.lessons.entries()) {
    for (const copy of [lesson.content, lesson.contentVi]) {
      assert.deepEqual(
        copy.match(/https:\/\/[^)]+/g) ?? [],
        expected[i]?.map(([, url]) => url),
      );
      assert.equal(copy.includes(issuerWorksheet), i === 7);
      assert.equal(
        readingBlocks(copy).filter(({ kind }) => kind === "answer").length,
        i === 7 || i === 8 ? 1 : i === 9 ? 7 : 0,
      );
    }
  }
  assert.equal(
    courseReadings(securitiesAnalysisId, [securityClaimsId]).groups.length,
    1,
  );
  const group = courseReadings(securitiesAnalysisId, [
    securityClaimsId,
    securityIssuerId,
  ]).groups.find(({ id }) => id === "issuer-analysis-readings");
  assert.deepEqual(
    new Set(group?.items.map(({ source }) => source)),
    new Set(expected.flatMap((links) => links.map(([, url]) => url))),
  );
});

test("the downloadable filing data and both workshops reconcile without mixing measures", () => {
  const rows = Object.fromEntries(
    readFileSync("apps/web/public" + issuerWorksheet, "utf8")
      .trim()
      .split(/\r?\n/)
      .slice(1)
      .map((row) => {
        const [metric, , a, b, source] = row.split(",");
        assert.ok(metric && source?.startsWith("Costco FY2024 Form 10-K"));
        return [metric, [a, b]];
      }),
  );
  assert.deepEqual(rows.period_end, ["2023-09-03", "2024-09-01"]);
  assert.deepEqual(rows.fiscal_weeks, ["53", "52"]);
  const value = (metric: string, year: number) => Number(rows[metric]![year]);
  for (const year of [0, 1]) {
    assert.equal(
      value("net_sales", year) + value("membership_fee_revenue", year),
      value("total_revenue", year),
    );
  }
  const sales = (value("net_sales", 1) / value("net_sales", 0) - 1) * 100;
  const perWeek =
    ((value("net_sales", 1) * 53) / (value("net_sales", 0) * 52) - 1) * 100;
  assert.equal(sales.toFixed(2), "5.01");
  assert.equal(perWeek.toFixed(2), "7.03");
  assert.deepEqual(rows.comparable_sales_growth_reported, ["", "5"]);
  const margin = (year: number) =>
    (100 * value("operating_income", year)) / value("total_revenue", year);
  assert.deepEqual(
    [margin(0), margin(1), margin(1) - margin(0)].map((x) => x.toFixed(2)),
    ["3.35", "3.65", "0.30"],
  );
  const cash = (year: number) =>
    value("operating_cash_flow", year) -
    value("property_and_equipment_cash_spending", year);
  assert.deepEqual([cash(0), cash(1), cash(1) - cash(0)], [6745, 6629, -116]);
  for (const [i, locale] of ["content", "contentVi"].entries()) {
    const filing =
      securitiesIssuer.lessons[7]![locale as "content" | "contentVi"];
    for (const number of ["5.01%", "7.03%", "5.41%", "3.35%", "3.65%", "0.30"])
      assert.ok(filing.includes(i ? number.replace(".", ",") : number), number);
    assert.match(
      readingBlocks(filing).find(({ kind }) => kind === "answer")!.content,
      /116/,
    );
    const bridge =
      securitiesIssuer.lessons[8]![locale as "content" | "contentVi"];
    assert.match(bridge, /\| \+24 \| 180 \|/);
    assert.equal((216 - 60 + 24) / 2400, 0.075);
    assert.equal((216 - 60) / 2400, 0.065);
    assert.equal((126 - 36 + 27) / 1800, 0.065);
    const answer = readingBlocks(bridge).find(
      ({ kind }) => kind === "answer",
    )!.content;
    assert.match(answer, /90/);
    assert.match(answer, /117/);
  }
});

test("review forms are distinct, bilingual, and independently checked for numerical keys", () => {
  const { blueprint, questions } = securitiesIssuerReview();
  const prior = new Set(securitiesClaimsReview().questions.map(({ id }) => id));
  assert.equal(questions.length, 100);
  const checked = { share: 0, margin: 0, bridge: 0, period: 0 };
  for (const {
    id,
    kind,
    prompt,
    promptVi,
    definition,
    definitionVi,
  } of questions) {
    assert.ok(
      !prior.has(id) && promptVi && definitionVi && promptVi !== prompt,
    );
    prior.add(id);
    assert.deepEqual(definition.correct, definitionVi.correct);
    const correct = (definition.correct ?? []).map(
      (i) => definition.options?.[i],
    );
    for (const d of [definition, definitionVi]) {
      if (kind === "MATCHING") {
        assert.equal(new Set(d.pairs?.map(({ left }) => left)).size, 3);
        assert.equal(new Set(d.pairs?.map(({ right }) => right)).size, 3);
      } else {
        assert.equal(new Set(d.options).size, 4, prompt);
        assert.equal(d.correct?.length, kind === "SINGLE_CHOICE" ? 1 : 2);
      }
    }
    const [a, b, c, d] = [...prompt.matchAll(/\d+/g)].map(([n]) =>
      Number(n),
    ) as [number, number, number, number];
    if (prompt.startsWith("A supplier sells")) {
      assert.deepEqual(correct, [((100 * a) / c).toFixed(2) + "%"]);
      checked.share++;
    } else if (prompt.startsWith("Total revenue was")) {
      assert.ok(
        correct.includes(
          `Current operating margin is ${((100 * d) / c).toFixed(2)}%`,
        ),
      );
      assert.ok(
        correct.includes(
          `The margin rose ${(100 * (d / c - b / a)).toFixed(2)} percentage points`,
        ),
      );
      checked.margin++;
    } else if (prompt.startsWith("A firm reports")) {
      assert.ok(a - b < d && a - b + c >= d);
      assert.ok(
        correct.some((text) =>
          text?.includes(`gives ${a - b} million VND and fails`),
        ),
      );
      assert.ok(
        correct.some((text) =>
          text?.includes(`gives ${a - b + c} million VND and passes`),
        ),
      );
      checked.bridge++;
    } else if (prompt.startsWith("A chain had")) {
      assert.ok(
        correct.includes(
          `Reported annual sales changed by ${(100 * (c / a - 1)).toFixed(2)}%`,
        ),
      );
      assert.ok(
        correct.includes(
          `Average weekly sales changed by ${(100 * ((c * b) / (a * d) - 1)).toFixed(2)}%`,
        ),
      );
      checked.period++;
    }
  }
  assert.deepEqual(checked, { share: 15, margin: 10, bridge: 10, period: 10 });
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
  "the second unit appends once, preserves the first unit and rejects unsafe layouts",
  { skip: !url },
  async () => {
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("discard local test fixture");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            assert.equal(await provisionSecuritiesIssuer(tx), false);
            const user = await tx.user.create({
              data: {
                email: "issuer-draft-fixture@example.test",
                passwordHash: "unused",
                roles: [],
              },
            });
            assert.equal(
              await provisionSecuritiesAnalysisDraft(tx, user.id),
              true,
            );
            const sessionId = securityClaimsId + "-introduction";
            await tx.session.update({
              where: { id: sessionId },
              data: { contentVi: "Nội dung giảng viên lưu lại" },
            });
            const exercise = await tx.learnExercise.findUniqueOrThrow({
              where: { sessionId: securityClaimsId + "-review" },
            });
            const oldReview = securitiesClaimsReview();
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: exercise.id,
                userId: user.id,
                deadlineAt: new Date("2099-06-01"),
                questions: JSON.parse(
                  JSON.stringify(
                    drawQuestions(
                      oldReview.blueprint,
                      oldReview.questions,
                      new Set(),
                      (items) => items,
                    ),
                  ),
                ),
              },
            });
            const enrollment = await tx.enrollment.create({
              data: {
                courseId: securitiesAnalysisId,
                userId: user.id,
                progressPercentage: 37,
              },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                courseId: securitiesAnalysisId,
                userId: user.id,
                sessionId,
                completedAt: new Date("2026-10-01"),
              },
            });
            await tx.course.update({
              where: { id: securitiesAnalysisId },
              data: { isPublished: true },
            });
            assert.equal(await provisionSecuritiesIssuer(tx), false);
            await tx.course.update({
              where: { id: securitiesAnalysisId },
              data: { isPublished: false },
            });
            await tx.module.update({
              where: { id: securityClaimsId },
              data: { order: 3 },
            });
            assert.equal(await provisionSecuritiesIssuer(tx), false);
            await tx.module.update({
              where: { id: securityClaimsId },
              data: { order: 1 },
            });
            assert.equal(await provisionSecuritiesIssuer(tx), true);
            assert.equal(await provisionSecuritiesIssuer(tx), false);
            const draft = await tx.course.findUniqueOrThrow({
              where: { id: securitiesAnalysisId },
              include: {
                modules: {
                  orderBy: { order: "asc" },
                  include: { _count: { select: { sessions: true } } },
                },
                _count: { select: { enrollmentCodes: true } },
              },
            });
            assert.equal(draft.isPublished, false);
            assert.equal(draft._count.enrollmentCodes, 0);
            assert.deepEqual(
              draft.modules.map(({ id, _count }) => [id, _count.sessions]),
              [
                [securityClaimsId, 10],
                [securityIssuerId, 11],
              ],
            );
            assert.equal(
              (await tx.session.findUniqueOrThrow({ where: { id: sessionId } }))
                .contentVi,
              "Nội dung giảng viên lưu lại",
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
          { timeout: 30_000 },
        ),
        (error) => error === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
