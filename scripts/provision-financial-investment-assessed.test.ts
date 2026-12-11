import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  assessmentPlacement,
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import {
  drawQuestions,
  QUESTION_ROTATION,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { translator } from "../apps/web/sites/learn/lib/language";
import {
  projectDownloadName,
  projectInstructionsFor,
  projectRubricFor,
  projectSlotsFor,
  projectUploadErrorFor,
  requiresProjectInstructor,
} from "../apps/web/sites/learn/lib/projectRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import {
  investmentCapstone,
  investmentCapstoneId,
} from "../packages/db/prisma/learning-content/financial-investment/capstone";
import {
  investmentExam,
  investmentExamId,
  investmentFinalScope,
  investmentMidtermScope,
} from "../packages/db/prisma/learning-content/financial-investment/exams";
import { investmentLiquidityReadingUpdate } from "../packages/db/prisma/learning-content/financial-investment/governance";
import {
  financialInvestmentId as id,
  investmentGovernanceId,
} from "../packages/db/prisma/learning-content/financial-investment/textbook";
import {
  completeFinancialInvestmentDraft,
  provisionFinancialInvestmentDraft,
  provisionInvestmentPerformance,
  provisionInvestmentGovernance,
  provisionInvestmentBondCurrency,
  provisionInvestmentRebalancing,
  provisionInvestmentFactors,
  provisionInvestmentReturns,
  provisionInvestmentDiversification,
  releaseFinancialInvestmentCourse,
} from "./provision-financial-investment";

test("both timed exams cover their complete scope with ten distinct bilingual forms", () => {
  const all = new Set<string>();
  const signatures = new Set<string>();
  for (const kind of ["MIDTERM", "FINAL"] as const) {
    const { blueprint, questions, seconds } = investmentExam(kind);
    const scope =
      kind === "MIDTERM" ? investmentMidtermScope : investmentFinalScope;
    assert.equal(seconds, scope.length * 8 * 60);
    assert.equal(questions.length, scope.length * 3 * QUESTION_ROTATION);
    for (const question of questions) {
      assert.ok(!all.has(question.id));
      all.add(question.id);
      const signature = JSON.stringify([question.prompt, question.definition]);
      assert.ok(!signatures.has(signature));
      signatures.add(signature);
      assert.ok(question.promptVi && question.promptVi !== question.prompt);
      const vi = question.definitionVi!;
      assert.ok(vi);
      for (const def of [question.definition, vi]) {
        for (const values of [
          def.options,
          def.pairs?.map((p) => p.left),
          def.pairs?.map((p) => p.right),
        ]) {
          if (values)
            assert.equal(new Set(values).size, values.length, question.prompt);
        }
        if (def.options) assert.ok(def.correct?.every((c) => def.options![c]));
      }
      assert.deepEqual(vi.correct, question.definition.correct);
    }
    const seen = new Set<string>();
    for (let i = 0; i < QUESTION_ROTATION; i++) {
      const form = drawQuestions(blueprint, questions, seen, (rows) => rows);
      assert.equal(form.length, 3 * scope.length);
      assert.equal(
        form.reduce((total, q) => total + q.points, 0),
        6 * scope.length,
      );
      for (const [i, q] of form.entries()) {
        assert.ok(!seen.has(q.id));
        assert.ok(q.vi && q.vi.prompt !== q.prompt);
        assert.equal(
          questions.find((item) => item.id === q.id)?.poolKey,
          scope[i % scope.length],
        );
        seen.add(q.id);
      }
    }
  }
});

test("check exam quantities from case inputs, including every difficult matching variant", () => {
  const totals = new Map<string, number>();
  const count = (id: string) => totals.set(id, (totals.get(id) ?? 0) + 1);
  for (const kind of ["MIDTERM", "FINAL"] as const) {
    for (const q of investmentExam(kind).questions) {
      const keys =
        q.definition.correct?.map((i) => q.definition.options![i]) ?? [];
      const caseCheck = (re: RegExp, answer: (x: number) => string[]) => {
        const hit = q.prompt.match(re);
        if (!hit) return;
        count(q.poolKey!);
        assert.deepEqual(
          keys.toSorted(),
          answer(Number(hit[1])).toSorted(),
          q.prompt,
        );
      };
      caseCheck(/portfolio has (\d+) million VND usable/, (x) => [
        "Cash after payment: " + (x - 180).toFixed(2),
        "Further funding: " + Math.max(0, 210 - x).toFixed(2),
      ]);
      caseCheck(/no-flow account earns (\d+)%/, (x) => {
        const factors = [1 + x / 100, 0.94];
        const nominal = factors[0]! * factors[1]!;
        return [
          "Nominal: " + ((nominal - 1) * 100).toFixed(2),
          "Real: " + ((nominal / 1.04 - 1) * 100).toFixed(2),
        ];
      });
      caseCheck(/market factor falls (\d+)%/, (x) => [
        "Actual (points): " + (-x * 1.1).toFixed(2),
        "Active (points): " + (-x * 0.3).toFixed(2),
      ]);
      caseCheck(/earns (\d+)% in USD/, (x) => [
        "Unhedged VND return (points): " + ((x * 93 - 700) / 100).toFixed(2),
        "USD still exposed: " + (x * 100).toFixed(2),
      ]);
      caseCheck(/Stock returns are (\d+)% actual/, (x) => [
        "Allocation: 0.30",
        "Pure selection: " + ((x - 8) / 2).toFixed(2),
      ]);
      if (q.difficulty !== "HARD") continue;
      for (const card of q.definition.pairs ?? []) {
        count(q.poolKey!);
        const label = card.left;
        const div = label.match(/Both sleeves have volatility (\d+)%/);
        const rebal = label.match(
          /Net sale cash before purchase fee is ([\d.]+)/,
        );
        const gov = label.match(/cash 140, payout (\d+), and reserve 20/);
        if (div)
          assert.equal(
            card.right,
            Math.sqrt(Number(div[1]) ** 2 / 2).toFixed(2),
          );
        else if (rebal)
          assert.equal(card.right, (Number(rebal[1]) / 1.01).toFixed(2));
        else if (gov)
          assert.equal(card.right, (Number(gov[1]) - 120).toFixed(2));
        else assert.fail("Unverified hard matching case: " + label);
      }
    }
  }
  assert.equal(totals.size, 8);
  assert.ok([...totals.values()].every((n) => n >= 10));
});

test("the memo data produce a single feasible allocation, a fee bridge and the changed funding gap", () => {
  const plans = [
    [58, 32, 10, 0.6],
    [53, 32, 15, 1],
    [47, 33, 20, 1.6],
  ] as const;
  const rows = plans.map(([stock, bond, cash, cost]) => {
    const expected = (stock * 8.5 + bond * 4.7 + cash * 2.5) / 100;
    const adverse = (stock * 20 + bond * 9) / 100;
    const remaining = cash * 10 - cost - 120;
    return { expected, adverse, remaining, cost };
  });
  assert.deepEqual(
    rows.map((x) => x.expected >= 6.1 && x.adverse <= 14 && x.remaining >= 20),
    [false, true, false],
  );
  assert.deepEqual(
    rows.map((x) => x.remaining.toFixed(1)),
    ["-20.6", "29.0", "78.4"],
  );
  assert.equal(20 - (rows[1]!.remaining - 12), 3);
  assert.equal((rows[1]!.expected - rows[1]!.cost / 10).toFixed(3), "6.284");
  const wp = [58, 37, 5],
    wb = [55, 40, 5],
    rp = [6, 2.1, 0.7],
    rb = [5.4, 1.6, 0.7];
  const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
  const base = sum(wb.map((w, i) => (w * rb[i]!) / 100));
  const actual = sum(wp.map((w, i) => (w * rp[i]!) / 100));
  const alloc = sum(wp.map((w, i) => ((w - wb[i]!) * (rb[i]! - base)) / 100));
  const selection = sum(wb.map((w, i) => (w * (rp[i]! - rb[i]!)) / 100));
  const interaction = sum(
    wp.map((w, i) => ((w - wb[i]!) * (rp[i]! - rb[i]!)) / 100),
  );
  assert.deepEqual(
    [actual, base, alloc, selection, interaction, actual - base - 0.15].map(
      (x) => x.toFixed(3),
    ),
    ["4.292", "3.645", "0.114", "0.530", "0.003", "0.497"],
  );
  for (const text of [
    investmentCapstone.content,
    investmentCapstone.contentVi,
  ]) {
    assert.equal(
      readingBlocks(text).filter((x) => x.kind === "answer").length,
      1,
    );
    assert.match(text, /140/);
    assert.match(text, /D\+5/);
    assert.match(text, /D\+6/);
    assert.doesNotMatch(text, /https?:/);
  }
  assert.ok(requiresProjectInstructor(investmentCapstoneId));
  assert.deepEqual(
    projectSlotsFor(investmentCapstoneId).map((x) => [x.kind, x.extension]),
    [
      ["PROPOSAL", "pdf"],
      ["LITERATURE_REVIEW", "pdf"],
    ],
  );
  assert.equal(
    projectDownloadName(investmentCapstoneId, "PROPOSAL"),
    "portfolio-committee-memo.pdf",
  );
  assert.equal(
    projectDownloadName(investmentCapstoneId, "LITERATURE_REVIEW"),
    "allocation-attribution-appendix.pdf",
  );
  const t = translator("vi"),
    rubric = projectRubricFor(investmentCapstoneId);
  assert.equal(rubric.length, 5);
  for (const key of [
    ...rubric.flatMap((x) => [x.label, x.detail]),
    ...projectSlotsFor(investmentCapstoneId).map((x) => x.label),
    projectInstructionsFor(investmentCapstoneId),
    projectUploadErrorFor(investmentCapstoneId),
  ])
    assert.notEqual(t(key), key);
});

const url = process.env.FINANCIAL_INVESTMENT_TEST_DATABASE_URL;
test(
  "assessed release is guarded, atomic and preserves instructor edits and saved progress",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("roll back assessed investment rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            assert.equal(await releaseFinancialInvestmentCourse(tx), false);
            const author = await tx.user.create({
              data: {
                email: "investment-assessments-fixture@example.test",
                passwordHash: "fixture",
                roles: [],
              },
            });
            assert.equal(
              await provisionFinancialInvestmentDraft(tx, author.id),
              true,
            );
            for (const provision of [
              provisionInvestmentReturns,
              provisionInvestmentDiversification,
              provisionInvestmentFactors,
              provisionInvestmentBondCurrency,
              provisionInvestmentRebalancing,
              provisionInvestmentPerformance,
            ])
              assert.equal(await provision(tx), true);
            assert.equal(await completeFinancialInvestmentDraft(tx), false);
            assert.equal(await provisionInvestmentGovernance(tx), true);
            assert.equal(await releaseFinancialInvestmentCourse(tx), false);
            const original = await courseSequence(tx, id);
            const { previous, current } = investmentLiquidityReadingUpdate;
            const liquidityId = `${investmentGovernanceId}-${current.key}`;
            const customizedVi =
              previous.contentVi + "\n\nGhi chú riêng của giảng viên.";
            await tx.session.update({
              where: { id: liquidityId },
              data: { content: previous.content, contentVi: customizedVi },
            });
            const intro = await tx.session.update({
              where: { id: original[0]!.sessions[0]!.id },
              data: { contentVi: "Nội dung giảng viên vừa cập nhật." },
            });
            const enrollment = await tx.enrollment.create({
              data: { userId: author.id, courseId: id, progressPercentage: 42 },
            });
            const completion = await tx.sessionCompletion.create({
              data: { userId: author.id, courseId: id, sessionId: intro.id },
            });
            const { learnBank, learnExercise } =
              await tx.session.findUniqueOrThrow({
                where: { id: `${original[0]!.id}-review` },
                include: {
                  learnBank: { include: { questions: { take: 1 } } },
                  learnExercise: true,
                },
              });
            const question = await tx.learnBankQuestion.update({
              where: { id: learnBank!.questions[0]!.id },
              data: { promptVi: "Đề đã được giảng viên sửa." },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: learnExercise!.id,
                userId: author.id,
                deadlineAt: new Date(),
                questions: [{ id: question.id, prompt: question.promptVi }],
              },
            });
            await tx.session.update({
              where: { id: intro.id },
              data: { order: 999 },
            });
            assert.equal(await completeFinancialInvestmentDraft(tx), false);
            await tx.session.update({
              where: { id: intro.id },
              data: { order: intro.order },
            });
            assert.equal(await completeFinancialInvestmentDraft(tx), true);
            assert.equal(await completeFinancialInvestmentDraft(tx), false);
            const assessed = await courseSequence(tx, id);
            assert.deepEqual(
              await tx.session.findUniqueOrThrow({
                where: { id: liquidityId },
                select: { content: true, contentVi: true },
              }),
              { content: current.content, contentVi: customizedVi },
            );
            const placement = assessmentPlacement(assessed);
            assert.equal(placement?.midtermModuleId, original[5]!.id);
            assert.equal(
              assessed[5]?.sessions.at(-1)?.id,
              investmentExamId("MIDTERM"),
            );
            assert.deepEqual(
              assessed[7]?.sessions.slice(-2).map((s) => s.id),
              [investmentExamId("FINAL"), investmentCapstoneId],
            );
            assert.deepEqual(
              assessed.map((u) =>
                u.sessions.filter(
                  (s) =>
                    s.type !== "PROJECT" &&
                    s.assessmentKind !== "MIDTERM" &&
                    s.assessmentKind !== "FINAL",
                ),
              ),
              original.map((u) => u.sessions),
            );
            assert.equal(
              (await tx.course.findUniqueOrThrow({ where: { id } }))
                .isPublished,
              false,
            );
            await validateCourseAssessments(tx, id);
            const exam = await tx.learnExercise.findUniqueOrThrow({
              where: { sessionId: investmentExamId("FINAL") },
            });
            await tx.learnExercise.update({
              where: { id: exam.id },
              data: { blueprint: [] },
            });
            await assert.rejects(
              releaseFinancialInvestmentCourse(tx),
              /Prepare a ready section review/,
            );
            await tx.learnExercise.update({
              where: { id: exam.id },
              data: { blueprint: investmentExam("FINAL").blueprint },
            });
            const capstone = assessed[7]!.sessions.at(-1)!;
            await tx.session.update({
              where: { id: capstone.id },
              data: { order: 999 },
            });
            await assert.rejects(
              releaseFinancialInvestmentCourse(tx),
              /missing required lessons, exams or its capstone/,
            );
            await tx.session.update({
              where: { id: capstone.id },
              data: { order: capstone.order },
            });
            const code = await tx.learnEnrollmentCode.create({
              data: {
                courseId: id,
                label: "Rehearsal existing code",
                code: "FIXTURE-INVESTMENT-ONLY",
              },
            });
            assert.equal(await releaseFinancialInvestmentCourse(tx), true);
            assert.equal(await releaseFinancialInvestmentCourse(tx), false);
            assert.equal(await completeFinancialInvestmentDraft(tx), false);
            const published = await tx.course.findUniqueOrThrow({
              where: { id },
              include: { enrollmentCodes: true },
            });
            assert.equal(published.isPublished, true);
            assert.deepEqual(published.enrollmentCodes, [code]);
            assert.equal(
              (await tx.session.findUniqueOrThrow({ where: { id: intro.id } }))
                .contentVi,
              intro.contentVi,
            );
            assert.deepEqual(
              await tx.learnBankQuestion.findUnique({
                where: { id: question.id },
              }),
              question,
            );
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: enrollment.id } }),
              enrollment,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { id: completion.id },
              }),
              completion,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: attempt.id },
              }),
              attempt,
            );
            await tx.course.update({
              where: { id },
              data: { isPublished: false },
            });
            assert.equal(await releaseFinancialInvestmentCourse(tx), false);
            assert.equal(
              (await tx.course.findUniqueOrThrow({ where: { id } }))
                .isPublished,
              false,
            );
            throw rollback;
          },
          { timeout: 30_000 },
        ),
        (e) => e === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
