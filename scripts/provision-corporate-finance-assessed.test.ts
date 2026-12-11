import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import { unified } from "unified";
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
  corporateFinanceCapstone,
  financeCapstoneCase as c,
  financeCapstoneId,
} from "../packages/db/prisma/learning-content/corporate-finance/capstone";
import { financeBudgetReview } from "../packages/db/prisma/learning-content/corporate-finance/capital-budgeting-review";
import {
  corporateFinanceExam,
  financeExamId,
  financeFinalScope,
  financeMidtermScope,
} from "../packages/db/prisma/learning-content/corporate-finance/exams";
import { financeStructureReview } from "../packages/db/prisma/learning-content/corporate-finance/financing-structure-review";
import { corporateFinanceFoundationsReview } from "../packages/db/prisma/learning-content/corporate-finance/foundations-review";
import { financeLiquidityReview } from "../packages/db/prisma/learning-content/corporate-finance/liquidity-review";
import { financeRiskReview } from "../packages/db/prisma/learning-content/corporate-finance/project-risk-review";
import { corporateFinanceId } from "../packages/db/prisma/learning-content/corporate-finance/textbook";
import { financeTimeValueReview } from "../packages/db/prisma/learning-content/corporate-finance/time-value-review";
import { financeValuationReview } from "../packages/db/prisma/learning-content/corporate-finance/valuation-review";
import {
  completeCorporateFinanceDraft,
  provisionCorporateFinanceBudget,
  provisionCorporateFinanceDraft,
  provisionCorporateFinanceLiquidity,
  provisionCorporateFinanceRisk,
  provisionCorporateFinanceStructure,
  provisionCorporateFinanceTimeValue,
  provisionCorporateFinanceValuation,
  releaseCorporateFinanceCourse,
} from "./provision-corporate-finance";

test("separate exam banks cover every required unit on ten unique bilingual attempts", () => {
  const reviews = [
    corporateFinanceFoundationsReview,
    financeTimeValueReview,
    financeBudgetReview,
    financeRiskReview,
    financeValuationReview,
    financeStructureReview,
    financeLiquidityReview,
  ].flatMap((build) => build().questions);
  const signature = ({ prompt, definition }: (typeof reviews)[number]) =>
    JSON.stringify([
      prompt,
      definition.pairs?.map(({ left, right }) => [left, right]).sort(),
    ]);
  const priorSignatures = new Set(reviews.map(signature));
  const priorIds = new Set(reviews.map((q) => q.id));
  for (const kind of ["MIDTERM", "FINAL"] as const) {
    const scope = kind === "MIDTERM" ? financeMidtermScope : financeFinalScope;
    const { blueprint, questions, seconds } = corporateFinanceExam(kind);
    assert.deepEqual(
      [...new Set(blueprint.map((slot) => slot.poolKey))],
      scope,
    );
    assert.equal(questions.length, scope.length * 30);
    assert.equal(seconds, scope.length * 8 * 60);
    for (const question of questions) {
      const {
        id,
        prompt,
        promptVi,
        definition,
        definitionVi,
        kind: format,
      } = question;
      assert.ok(promptVi && promptVi !== prompt && definitionVi);
      assert.ok(
        !priorIds.has(id) && !priorSignatures.has(signature(question)),
        prompt,
      );
      priorIds.add(id);
      priorSignatures.add(signature(question));
      assert.deepEqual(definition.correct, definitionVi.correct);
      for (const copy of [definition, definitionVi]) {
        if (format === "MATCHING") {
          assert.equal(new Set(copy.pairs?.map(({ left }) => left)).size, 3);
          assert.equal(new Set(copy.pairs?.map(({ right }) => right)).size, 3);
        } else {
          assert.equal(new Set(copy.options).size, 4, prompt);
          assert.equal(
            new Set(copy.correct).size,
            format === "SINGLE_CHOICE" ? 1 : 2,
          );
          assert.ok(copy.correct?.every((index) => copy.options?.[index]));
        }
      }
    }
    const byId = new Map(questions.map((question) => [question.id, question]));
    const seen = new Set<string>();
    for (let i = 0; i < QUESTION_ROTATION; i++) {
      const form = drawQuestions(blueprint, questions, seen, (items) => items);
      assert.equal(form.length, scope.length * 3);
      assert.equal(
        form.reduce((sum, q) => sum + q.points, 0),
        scope.length * 6,
      );
      for (const unit of scope)
        assert.equal(
          form.filter((q) => byId.get(q.id)?.poolKey === unit).length,
          3,
        );
      for (const q of form) {
        assert.ok(q.vi?.prompt && !seen.has(q.id));
        seen.add(q.id);
      }
    }
    assert.equal(seen.size, questions.length);
  }
});

test("the capstone's operating cash, fees, dilution, and timing stress reconcile independently", () => {
  const initial = c.machine + c.workingCapital;
  const netExit = c.disposalPrice - (c.disposalPrice - c.disposalBasis) * c.tax;
  const operatingNpv = (saving: number) => {
    const dep = (c.machine - c.disposalBasis) / c.years;
    const margin = saving - c.lostContribution;
    const cash = margin - (margin - dep) * c.tax;
    const receipts = Array.from(
      { length: c.years },
      (_, i) =>
        (cash + (i + 1 === c.years ? netExit + c.workingCapital : 0)) /
        (1 + c.rate) ** (i + 1),
    );
    return receipts.reduce((total, amount) => total + amount, -initial);
  };
  const base = operatingNpv(c.pretaxSavings);
  assert.deepEqual(
    [base.toFixed(2), operatingNpv(c.revisedSavings).toFixed(2)],
    ["3.00", "-8.94"],
  );
  const draw = (gross: number, fee: number) =>
    c.cash + gross * (1 - fee) - initial;
  const debtCash = draw(c.grossDebt, c.debtFee);
  const equityCash = draw(c.grossEquity, c.equityFee);
  assert.deepEqual(
    [debtCash.toFixed(2), equityCash.toFixed(2)],
    ["33.60", "43.16"],
  );
  assert.deepEqual(
    [base - c.grossDebt * c.debtFee, base - c.grossEquity * c.equityFee].map(
      (n) => n.toFixed(2),
    ),
    ["-2.40", "0.16"],
  );
  const newShares = c.grossEquity / c.equityPrice;
  const oldShares = c.equityBeforeIssue / c.equityPrice;
  assert.equal(
    ((100 * newShares) / (newShares + oldShares)).toFixed(2),
    "23.99",
  );
  const schedule = (withDebt: boolean, late: number) => {
    let cash = withDebt ? debtCash : equityCash;
    let debt = withDebt ? Number(c.grossDebt) : 0;
    return c.monthlyCash.map((flow, i) => {
      const principal = withDebt ? c.principal[i]! : 0;
      cash += flow + [0, -late, late][i]! - debt * c.monthlyRate - principal;
      debt -= principal;
      return [cash, debt] as const;
    });
  };
  for (const [withDebt, late, expected] of [
    [true, 0, ["44.25", "34.90", "57.73"]],
    [true, c.deferredCollection, ["44.25", "9.90", "57.73"]],
    [false, 0, ["55.16", "65.16", "89.16"]],
    [false, c.deferredCollection, ["55.16", "40.16", "89.16"]],
  ] as const) {
    const rows = schedule(withDebt, late);
    assert.deepEqual(
      rows.map(([cash]) => cash.toFixed(2)),
      expected,
    );
    assert.deepEqual(
      rows.map(([, debt]) => debt),
      withDebt ? [135, 117, 117] : [0, 0, 0],
    );
  }
  assert.equal(
    (c.reserve - schedule(true, c.deferredCollection)[1]![0]).toFixed(2),
    "20.10",
  );
});

test("both capstone versions render tables, keep checkpoints separate, and have translated instructor grading", () => {
  const parser = unified().use(remarkParse).use(remarkGfm);
  for (const markdown of [
    corporateFinanceCapstone.content,
    corporateFinanceCapstone.contentVi,
  ]) {
    const blocks = readingBlocks(markdown);
    assert.equal(blocks.filter(({ kind }) => kind === "answer").length, 1);
    assert.equal(
      blocks.flatMap(({ content }) =>
        parser.parse(content).children.filter(({ type }) => type === "table"),
      ).length,
      2,
    );
    assert.doesNotMatch(markdown, /23[.,]99|20[.,]10|57[.,]73/);
    for (const ref of ["P1", "P2", "P3", "P4", "P5", "F1", "F2", "F3"])
      assert.ok(markdown.includes(ref));
  }
  const t = translator("vi");
  assert.ok(requiresProjectInstructor(financeCapstoneId));
  const slots = projectSlotsFor(financeCapstoneId);
  const rubric = projectRubricFor(financeCapstoneId);
  assert.deepEqual(
    slots.map(({ extension, maxMB }) => [extension, maxMB]),
    [
      ["pdf", 4],
      ["pdf", 8],
    ],
  );
  assert.deepEqual(
    rubric.map(({ key }) => key),
    ["question", "literature", "methods", "search", "references"],
  );
  for (const label of [
    ...slots.map((slot) => slot.label),
    ...rubric.flatMap(({ label, detail }) => [label, detail]),
    projectInstructionsFor(financeCapstoneId),
    projectUploadErrorFor(financeCapstoneId),
  ])
    assert.notEqual(t(label), label);
  assert.equal(
    projectDownloadName(financeCapstoneId, "PROPOSAL"),
    "investment-decision-brief.pdf",
  );
  assert.equal(
    projectDownloadName(financeCapstoneId, "LITERATURE_REVIEW"),
    "valuation-liquidity-appendix.pdf",
  );
});

const url = process.env.CORPORATE_FINANCE_TEST_DATABASE_URL;
test(
  "append exams and capstone only to the intact private draft and preserve existing records on rerun",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const client = new PrismaClient({ datasourceUrl: url });
    const rollBack = new Error(
      "rollback Corporate Finance assessment rehearsal",
    );
    try {
      await assert.rejects(
        client.$transaction(
          async (tx) => {
            assert.equal(await completeCorporateFinanceDraft(tx), false);
            const author = await tx.user.create({
              data: {
                email: "finance-assessments-fixture@example.test",
                passwordHash: "fixture",
                roles: [],
              },
            });
            await provisionCorporateFinanceDraft(tx, author.id);
            assert.equal(await releaseCorporateFinanceCourse(tx), false);
            for (const step of [
              provisionCorporateFinanceTimeValue,
              provisionCorporateFinanceBudget,
              provisionCorporateFinanceRisk,
              provisionCorporateFinanceValuation,
              provisionCorporateFinanceStructure,
            ])
              assert.equal(await step(tx), true);
            assert.equal(await completeCorporateFinanceDraft(tx), false);
            assert.equal(await provisionCorporateFinanceLiquidity(tx), true);
            const original = await courseSequence(tx, corporateFinanceId);
            const intro = await tx.session.update({
              where: { id: original[0]!.sessions[0]!.id },
              data: { contentVi: "Nội dung đã chỉnh sửa." },
            });
            const enrollment = await tx.enrollment.create({
              data: {
                courseId: corporateFinanceId,
                userId: author.id,
                progressPercentage: 42,
              },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                courseId: corporateFinanceId,
                userId: author.id,
                sessionId: intro.id,
              },
            });
            const stock = await tx.learnBankQuestion.findFirstOrThrow({
              where: {
                bank: { sessionId: `${financeMidtermScope[0]}-review` },
              },
            });
            const custom = await tx.learnBankQuestion.update({
              where: { id: stock.id },
              data: { promptVi: "Câu hỏi đã chỉnh sửa." },
            });
            const review = await tx.learnExercise.findUniqueOrThrow({
              where: { sessionId: `${financeMidtermScope[0]}-review` },
            });
            const reviewBank = corporateFinanceFoundationsReview();
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: review.id,
                userId: author.id,
                deadlineAt: new Date(Date.now() + 30 * 60 * 1000),
                questions: JSON.parse(
                  JSON.stringify(
                    drawQuestions(
                      reviewBank.blueprint,
                      reviewBank.questions,
                      new Set(),
                      (items) => items,
                    ),
                  ),
                ),
              },
            });
            await tx.course.update({
              where: { id: corporateFinanceId },
              data: { isPublished: true },
            });
            assert.equal(await completeCorporateFinanceDraft(tx), false);
            await tx.course.update({
              where: { id: corporateFinanceId },
              data: { isPublished: false },
            });
            await tx.session.update({
              where: { id: intro.id },
              data: { order: 100 },
            });
            assert.equal(await completeCorporateFinanceDraft(tx), false);
            await tx.session.update({
              where: { id: intro.id },
              data: { order: intro.order },
            });
            assert.equal(await completeCorporateFinanceDraft(tx), true);
            assert.equal(await completeCorporateFinanceDraft(tx), false);
            await validateCourseAssessments(tx, corporateFinanceId);
            const complete = await courseSequence(tx, corporateFinanceId);
            assert.equal(complete.flatMap((unit) => unit.sessions).length, 76);
            assert.equal(assessmentPlacement(complete)?.midtermPercent, 69);
            assert.equal(
              complete[4]?.sessions.at(-1)?.id,
              financeExamId("MIDTERM"),
            );
            assert.deepEqual(
              complete
                .at(-1)
                ?.sessions.slice(-2)
                .map((s) => s.id),
              [financeExamId("FINAL"), financeCapstoneId],
            );
            assert.deepEqual(
              complete.map((unit) =>
                unit.sessions.filter(
                  (session) =>
                    session.assessmentKind !== "MIDTERM" &&
                    session.assessmentKind !== "FINAL" &&
                    session.type !== "PROJECT",
                ),
              ),
              original.map((unit) => unit.sessions),
            );
            assert.equal(
              (
                await tx.course.findUniqueOrThrow({
                  where: { id: corporateFinanceId },
                })
              ).isPublished,
              false,
            );
            assert.deepEqual(
              await tx.session.findUnique({ where: { id: intro.id } }),
              intro,
            );
            assert.deepEqual(
              await tx.learnBankQuestion.findUnique({
                where: { id: custom.id },
              }),
              custom,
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
            const final = await tx.session.findUniqueOrThrow({
              where: { id: financeExamId("FINAL") },
            });
            await tx.session.update({
              where: { id: final.id },
              data: { order: 100 },
            });
            await assert.rejects(
              releaseCorporateFinanceCourse(tx),
              /missing its required units, exams or capstone/,
            );
            await tx.session.update({
              where: { id: final.id },
              data: { order: final.order },
            });
            const retainedCode = await tx.learnEnrollmentCode.create({
              data: {
                courseId: corporateFinanceId,
                code: "FINANCEFIXTURE22",
                label: "Existing code",
              },
            });
            assert.equal(await releaseCorporateFinanceCourse(tx), true);
            assert.equal(await releaseCorporateFinanceCourse(tx), false);
            assert.deepEqual(
              await tx.learnEnrollmentCode.findMany({
                where: { courseId: corporateFinanceId },
              }),
              [retainedCode],
            );
            assert.equal(
              (
                await tx.course.findUniqueOrThrow({
                  where: { id: corporateFinanceId },
                })
              ).isPublished,
              true,
            );
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: enrollment.id } }),
              enrollment,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: attempt.id },
              }),
              attempt,
            );
            await tx.course.update({
              where: { id: corporateFinanceId },
              data: { isPublished: false },
            });
            assert.equal(await releaseCorporateFinanceCourse(tx), false);
            assert.equal(
              (
                await tx.course.findUniqueOrThrow({
                  where: { id: corporateFinanceId },
                })
              ).isPublished,
              false,
            );
            throw rollBack;
          },
          { timeout: 30_000 },
        ),
        (error) => error === rollBack,
      );
    } finally {
      await client.$disconnect();
    }
  },
);
