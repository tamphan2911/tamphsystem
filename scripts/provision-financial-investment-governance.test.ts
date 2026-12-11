import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { courseReadings } from "../apps/web/sites/learn/lib/courseReadings";
import {
  drawQuestions,
  QUESTION_ROTATION,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { investmentGovernanceReview } from "../packages/db/prisma/learning-content/financial-investment/governance-review";
import {
  committeePractice,
  liquidityWorkshop,
} from "../packages/db/prisma/learning-content/financial-investment/governance-workshops";
import { investmentGovernance } from "../packages/db/prisma/learning-content/financial-investment/governance";
import {
  financialInvestmentId as id,
  investmentBondCurrencyId,
  investmentDiversificationId,
  investmentFactorsId,
  investmentGovernanceId as unit,
  investmentGovernanceReadings as readings,
  investmentPerformanceId,
  investmentPolicyId,
  investmentRebalancingId,
  investmentReturnsId,
} from "../packages/db/prisma/learning-content/financial-investment/textbook";
import {
  buildInvestmentGovernance,
  provisionFinancialInvestmentDraft,
  provisionInvestmentBondCurrency,
  provisionInvestmentDiversification,
  provisionInvestmentFactors,
  provisionInvestmentGovernance,
  provisionInvestmentPerformance,
  provisionInvestmentRebalancing,
  provisionInvestmentReturns,
} from "./provision-financial-investment";

const earlier = [
  investmentPolicyId,
  investmentReturnsId,
  investmentDiversificationId,
  investmentFactorsId,
  investmentBondCurrencyId,
  investmentRebalancingId,
  investmentPerformanceId,
];
const groupId = "investment-governance-readings";

test("the governance unit keeps definition and method before application in both languages", () => {
  const module = buildInvestmentGovernance();
  const sessions = module.sessions?.create;
  assert.ok(Array.isArray(sessions));
  assert.equal(module.order, 8);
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
  const urls = Object.values(readings).map(([, url]) => url);
  assert.equal(
    courseReadings(id, earlier).groups.some((g) => g.id === groupId),
    false,
  );
  assert.deepEqual(
    courseReadings(id, [...earlier, unit])
      .groups.find((g) => g.id === groupId)
      ?.items.map((x) => x.source),
    urls,
  );
  for (const [i, lesson] of investmentGovernance.lessons.entries()) {
    assert.notEqual(lesson.content, lesson.contentVi);
    for (const text of [lesson.content, lesson.contentVi]) {
      assert.deepEqual(
        text.match(/https:\/\/[^)\s]+/g) ?? [],
        i >= 1 && i <= 5 ? [urls[i - 1]] : [],
      );
      assert.equal(
        readingBlocks(text).filter((x) => x.kind === "answer").length,
        i === 8 ? 7 : i === 6 || i === 7 ? 1 : 0,
      );
    }
  }
});

function expectLine(text: string, values: string[]) {
  assert.ok(text.includes("| " + values.join(" | ") + " |"), values);
}

test("workshops reconcile each cutoff, correctly size funding, and keep the comparator", () => {
  const base: number[] = [],
    stress: number[] = [];
  let a = 90,
    b = 90;
  for (const [baseMove, stressMove] of [
    [60, 0],
    [-95, -95],
    [-25, -35],
    [0, 54],
  ] as const) {
    a += baseMove;
    b += stressMove;
    base.push(a);
    stress.push(b);
  }
  const firstPaymentGap = Math.max(0, -stress[1]!);
  const draw = Math.max(...stress.slice(1).map((v) => 20 - v));
  assert.deepEqual([firstPaymentGap, draw, 65 - draw], [5, 60, 5]);
  assert.equal(stress[3], 14);
  const cutoffs = [
    ["11:00", "12:00 after payment", "14:00 after call", "15:00 review"],
    [
      "11 giờ",
      "12 giờ, sau khoản thanh toán",
      "14 giờ, sau khoản ký quỹ",
      "15 giờ, lần kiểm tra cuối",
    ],
  ];
  for (const [lang, text] of liquidityWorkshop.entries()) {
    assert.match(text, lang ? /10 giờ 30/ : /10:30/);
    for (const [i, v] of stress.entries()) {
      const fmt = (n: number) => String(n).replace("-", "−");
      expectLine(text, [
        cutoffs[lang]![i]!,
        fmt(base[i]!),
        fmt(v),
        fmt(v + (i ? draw : 0)),
      ]);
    }
  }
  const revised = [126, 108].map((cash) => cash - 90 - 45);
  assert.deepEqual(revised, [-9, -27]);
  assert.deepEqual(
    revised.map((x) => 20 - x),
    [29, 47],
  );
  expectLine(committeePractice[0], [
    "Additional cash to pay and keep 20 reserve",
    "29",
    "47",
  ]);
  expectLine(committeePractice[1], [
    "Tiền cần thêm để trả đủ và còn dự phòng 20",
    "29",
    "47",
  ]);
  assert.match(committeePractice[0], /Keep the \*\*1\.20-point lag\*\*/);
  assert.match(
    committeePractice[1],
    /Giữ nguyên báo cáo \*\*kém chuẩn 1,20 điểm\*\*/,
  );
});

test("100 bilingual review items rotate and test both sides of inclusive boundaries", () => {
  const { questions, blueprint, seconds } = investmentGovernanceReview();
  assert.equal(seconds, 1920);
  assert.equal(questions.length, 100);
  const result = {
    normal: 0,
    warning: 0,
    breach: 0,
    atWarning: 0,
    atCeiling: 0,
    funding: 0,
    noFunding: 0,
    stressPass: 0,
    stressBreach: 0,
    stressExact: 0,
  };
  const answer = (options: string[], value: string) =>
    assert.ok(options.includes(value), JSON.stringify({ options, value }));
  for (const q of questions) {
    assert.equal(q.poolKey, unit);
    assert.ok(q.promptVi && q.prompt !== q.promptVi && q.definitionVi);
    assert.deepEqual(q.definition.correct, q.definitionVi.correct);
    for (const d of [q.definition, q.definitionVi])
      for (const list of [
        d.options,
        d.pairs?.map((x) => x.left),
        d.pairs?.map((x) => x.right),
      ])
        if (list) assert.equal(new Set(list).size, list.length, q.prompt);
    const keys =
      q.definition.correct?.map((i) => q.definition.options![i]) ?? [];
    const threshold = q.prompt.match(/Verified stock weight is ([\d.]+)%/);
    const cutoff = q.prompt.match(/At 09:00 usable cash is (\d+) million/);
    const source = q.prompt.match(/approved draw of (\d+) arrives/);
    const facility = q.prompt.match(
      /Under stress a (\d+) million net sale.*collateral of (\d+) at 14:00/,
    );
    const stress = q.prompt.match(/stocks lose ([\d.]+)% and bonds 2\.0%/);
    if (threshold) {
      const value = Number(threshold[1]);
      if (value === 58) result.atWarning++;
      if (value === 60) result.atCeiling++;
      if (value > 60) {
        result.breach++;
        answer(keys, "Hard breach: apply the policy cure");
      } else if (value >= 58) {
        result.warning++;
        answer(keys, "Warning: increase monitoring without declaring a breach");
      } else {
        result.normal++;
        answer(keys, "Normal: log and review on schedule");
      }
    }
    if (cutoff) {
      const balance = Number(cutoff[1]) - 95;
      answer(keys, "Cash after noon payment: " + balance);
      answer(
        keys,
        "Extra timely funding for the 20 reserve: " + Math.max(0, 20 - balance),
      );
    }
    if (source) {
      const balance = 82 + Number(source[1]) - 105;
      answer(keys, "Cash after payment: " + balance);
      answer(
        keys,
        "Further cash needed to keep the reserve of 15: " +
          Math.max(0, 15 - balance),
      );
    }
    if (facility) {
      const balance = 88 + Number(facility[1]) - 100;
      const draw = Math.max(
        0,
        20 - balance,
        20 - balance + Number(facility[2]),
      );
      result[draw <= 12 ? "funding" : "noFunding"]++;
      answer(keys, "Minimum net draw for the reserve: " + draw);
      answer(
        keys,
        draw <= 12
          ? "Facility can cover the modeled requirement if drawn before cutoff"
          : "Facility alone cannot meet the modeled requirement",
      );
    }
    if (stress) {
      const tenths = Math.round((600 * Number(stress[1])) / 10) + 80;
      const loss = tenths / 10;
      if (loss === 38) result.stressExact++;
      result[loss <= 38 ? "stressPass" : "stressBreach"]++;
      answer(keys, "Estimated loss (million VND): " + loss);
      answer(
        keys,
        loss <= 38
          ? "The specified scenario does not exceed the 3.8% loss limit"
          : "The specified scenario exceeds the 3.8% loss limit",
      );
    }
  }
  assert.deepEqual(result, {
    normal: 3,
    warning: 4,
    breach: 3,
    atWarning: 1,
    atCeiling: 1,
    funding: 5,
    noFunding: 5,
    stressPass: 3,
    stressBreach: 7,
    stressExact: 1,
  });
  const seen = new Set<string>();
  for (let i = 0; i < QUESTION_ROTATION; i++) {
    const form = drawQuestions(blueprint, questions, seen, (rows) => rows);
    assert.equal(form.length, 10);
    assert.equal(
      form.reduce((sum, q) => sum + q.points, 0),
      22,
    );
    for (const q of form) {
      assert.ok(q.vi && !seen.has(q.id));
      seen.add(q.id);
    }
  }
  assert.equal(seen.size, 100);
});

const url = process.env.FINANCIAL_INVESTMENT_TEST_DATABASE_URL;
test(
  "the eighth unit only appends to the intact private sequence and leaves earlier activity untouched",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback governance rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            assert.equal(await provisionInvestmentGovernance(tx), false);
            const user = await tx.user.create({
              data: {
                email: "investment-governance-rehearsal@example.test",
                passwordHash: "local only",
                roles: [],
              },
            });
            assert.equal(
              await provisionFinancialInvestmentDraft(tx, user.id),
              true,
            );
            for (const step of [
              provisionInvestmentReturns,
              provisionInvestmentDiversification,
              provisionInvestmentFactors,
              provisionInvestmentBondCurrency,
            ])
              assert.equal(await step(tx), true);
            assert.equal(await provisionInvestmentGovernance(tx), false);
            assert.equal(await provisionInvestmentRebalancing(tx), true);
            assert.equal(await provisionInvestmentGovernance(tx), false);
            assert.equal(await provisionInvestmentPerformance(tx), true);
            await tx.course.update({
              where: { id },
              data: { isPublished: true },
            });
            assert.equal(await provisionInvestmentGovernance(tx), false);
            await tx.course.update({
              where: { id },
              data: { isPublished: false },
            });
            await tx.module.update({
              where: { id: investmentPerformanceId },
              data: { order: 10 },
            });
            assert.equal(await provisionInvestmentGovernance(tx), false);
            await tx.module.update({
              where: { id: investmentPerformanceId },
              data: { order: 7 },
            });
            const lesson = await tx.session.update({
              where: { id: investmentPerformanceId + "-introduction" },
              data: { contentVi: "Bài mở đầu đã chỉnh." },
            });
            const prev = await tx.learnExercise.findUniqueOrThrow({
              where: { sessionId: investmentPerformanceId + "-review" },
            });
            const q = await tx.learnBankQuestion.findFirstOrThrow({
              where: { bank: { sessionId: prev.sessionId } },
            });
            const edited = await tx.learnBankQuestion.update({
              where: { id: q.id },
              data: { promptVi: "Câu hỏi đã chỉnh." },
            });
            const e = await tx.enrollment.create({
              data: { courseId: id, userId: user.id, progressPercentage: 61 },
            });
            const c = await tx.sessionCompletion.create({
              data: {
                courseId: id,
                userId: user.id,
                sessionId: lesson.id,
                completedAt: new Date("2025-07-01T10:00:00Z"),
              },
            });
            const a = await tx.learnExerciseAttempt.create({
              data: {
                userId: user.id,
                exerciseId: prev.id,
                deadlineAt: new Date(),
                questions: [{ id: q.id, prompt: edited.promptVi }],
              },
            });
            assert.equal(await provisionInvestmentGovernance(tx), true);
            assert.equal(await provisionInvestmentGovernance(tx), false);
            const draft = await tx.course.findUniqueOrThrow({
              where: { id },
              include: {
                modules: { orderBy: { order: "asc" }, select: { id: true } },
              },
            });
            assert.equal(draft.isPublished, false);
            assert.deepEqual(
              draft.modules.map((x) => x.id),
              [...earlier, unit],
            );
            assert.equal(
              await tx.learnBankQuestion.count({
                where: { bank: { sessionId: unit + "-review" } },
              }),
              100,
            );
            assert.deepEqual(
              await tx.session.findUnique({ where: { id: lesson.id } }),
              lesson,
            );
            assert.deepEqual(
              await tx.learnBankQuestion.findUnique({ where: { id: q.id } }),
              edited,
            );
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: e.id } }),
              e,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({ where: { id: c.id } }),
              c,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({ where: { id: a.id } }),
              a,
            );
            throw rollback;
          },
          { timeout: 30000 },
        ),
        (e) => e === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
