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
  securitiesCapstone,
  securitiesCapstoneId,
} from "../packages/db/prisma/learning-content/securities-analysis/capstone";
import {
  securitiesExam,
  securitiesExamId,
  securitiesFinalScope,
  securitiesMidtermScope,
} from "../packages/db/prisma/learning-content/securities-analysis/exams";
import { securitiesAnalysisId as id } from "../packages/db/prisma/learning-content/securities-analysis/textbook";
import {
  completeSecuritiesAnalysisDraft,
  provisionSecuritiesAnalysisDraft,
  provisionSecuritiesBondPricing,
  provisionSecuritiesBondRisk,
  provisionSecuritiesCashFlows,
  provisionSecuritiesComparatives,
  provisionSecuritiesDividends,
  provisionSecuritiesIssuer,
  provisionSecuritiesValuationFoundations,
  releaseSecuritiesAnalysisCourse,
} from "./provision-securities-analysis";

test("both timed exams cover their complete scope with ten distinct bilingual forms", () => {
  const all = new Set<string>();
  const signatures = new Set<string>();
  for (const kind of ["MIDTERM", "FINAL"] as const) {
    const { blueprint, questions, seconds } = securitiesExam(kind);
    const scope =
      kind === "MIDTERM" ? securitiesMidtermScope : securitiesFinalScope;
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

test("quantitative exam keys agree with independently calculated examples", () => {
  const final = securitiesExam("FINAL").questions;
  const question = (prefix: string) =>
    final.find((q) => q.prompt.startsWith(prefix))!;
  const keys = (prefix: string) => {
    const q = question(prefix);
    return q.definition.correct!.map((n) => q.definition.options![n]);
  };
  const pair = (prefix: string) =>
    final
      .flatMap((q) => q.definition.pairs ?? [])
      .find((p) => p.left.startsWith(prefix))!.right;
  assert.ok(keys("FCFF is 136,").includes("FCFE: 132"));
  assert.equal(
    pair("Risk-free return 4%; market premium 5%; beta 1.65"),
    "CAPM required return: 12.25%",
  );
  assert.ok(
    keys("Buy on a coupon date. A two-year bond pays 5 ").includes(
      `Price per 100: ${(5 / 1.04 + 105 / 1.1236).toFixed(2)}`,
    ),
  );
  assert.equal(
    pair(
      "One-year default probability 4%; unsecured recovery 25% conditional on default; exposure 310",
    ),
    "Simplified expected loss: 9.30",
  );
  assert.equal(
    pair(
      "Cash before debt service 51; interest 12; principal 20; required minimum cash after payments 52",
    ),
    "Extra funding to pay debt and meet the reserve: 33",
  );
  assert.equal(
    pair("Recognized sales 200; reported operating profit 46;"),
    "Adjusted operating margin: 20.50%",
  );
});

test("the memo is traceable, reproducible, bilingual, and instructor-graded", () => {
  const steady = 360 - 360 * (3 / 12);
  const equity = (w: number) =>
    (210 / (1 + w) + (234 + steady / (w - 0.03)) / (1 + w) ** 2 - 600 + 100) /
    100;
  assert.equal(steady, 270);
  assert.equal(equity(0.12).toFixed(2), "22.66");
  assert.equal(equity(0.13).toFixed(2), "19.84");
  assert.equal(((325 - 25) * 8 - 600 + 100) / 100, 19);
  assert.equal((7 / 1.062 + 107 / 1.072 ** 2).toFixed(2), "99.70");
  assert.equal((7 / 1.082 + 107 / 1.092 ** 2).toFixed(2), "96.20");
  assert.equal(200 - 40 - 135, 25);
  assert.equal(40 + 135 - (200 - 35), 10);
  assert.equal(40 + 135 + 20 - (200 - 35), 30);
  for (const content of [
    securitiesCapstone.content,
    securitiesCapstone.contentVi,
  ]) {
    assert.equal(
      readingBlocks(content).filter(({ kind }) => kind === "answer").length,
      1,
    );
    assert.deepEqual(
      [...content.matchAll(/^\| (F[12]|Q[1-4]|L[12]) \|/gm)].map((m) => m[1]),
      ["F1", "F2", "Q1", "Q2", "Q3", "Q4", "L1", "L2"],
    );
    assert.doesNotMatch(content, /\b(?:19[.,]84|22[.,]66|99[.,]70|96[.,]20)\b/);
  }
  assert.equal(requiresProjectInstructor(securitiesCapstoneId), true);
  const slots = projectSlotsFor(securitiesCapstoneId);
  const rubric = projectRubricFor(securitiesCapstoneId);
  assert.deepEqual(
    slots.map(({ kind, extension }) => [kind, extension]),
    [
      ["PROPOSAL", "pdf"],
      ["LITERATURE_REVIEW", "pdf"],
    ],
  );
  assert.equal(
    projectDownloadName(securitiesCapstoneId, "PROPOSAL"),
    "security-research-memo.pdf",
  );
  assert.equal(
    projectDownloadName(securitiesCapstoneId, "LITERATURE_REVIEW"),
    "evidence-valuation-appendix.pdf",
  );
  assert.equal(rubric.length, 5);
  const t = translator("vi");
  for (const key of [
    ...slots.map((s) => s.label),
    ...rubric.flatMap((r) => [r.label, r.detail]),
    projectInstructionsFor(securitiesCapstoneId),
    projectUploadErrorFor(securitiesCapstoneId),
  ])
    assert.notEqual(t(key), key);
});

const url = process.env.SECURITIES_ANALYSIS_TEST_DATABASE_URL;
test(
  "assessed release is guarded, atomic and preserves instructor edits and saved progress",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("roll back assessed securities rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            assert.equal(await releaseSecuritiesAnalysisCourse(tx), false);
            const author = await tx.user.create({
              data: {
                email: "securities-assessments-fixture@example.test",
                passwordHash: "fixture",
                roles: [],
              },
            });
            assert.equal(
              await provisionSecuritiesAnalysisDraft(tx, author.id),
              true,
            );
            for (const provision of [
              provisionSecuritiesIssuer,
              provisionSecuritiesValuationFoundations,
              provisionSecuritiesDividends,
              provisionSecuritiesCashFlows,
              provisionSecuritiesComparatives,
              provisionSecuritiesBondPricing,
            ])
              assert.equal(await provision(tx), true);
            assert.equal(await completeSecuritiesAnalysisDraft(tx), false);
            assert.equal(await provisionSecuritiesBondRisk(tx), true);
            assert.equal(await releaseSecuritiesAnalysisCourse(tx), false);
            const original = await courseSequence(tx, id);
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
            assert.equal(await completeSecuritiesAnalysisDraft(tx), false);
            await tx.session.update({
              where: { id: intro.id },
              data: { order: intro.order },
            });
            assert.equal(await completeSecuritiesAnalysisDraft(tx), true);
            assert.equal(await completeSecuritiesAnalysisDraft(tx), false);
            const assessed = await courseSequence(tx, id);
            const placement = assessmentPlacement(assessed);
            assert.equal(placement?.midtermModuleId, original[5]!.id);
            assert.equal(
              assessed[5]?.sessions.at(-1)?.id,
              securitiesExamId("MIDTERM"),
            );
            assert.deepEqual(
              assessed[7]?.sessions.slice(-2).map((s) => s.id),
              [securitiesExamId("FINAL"), securitiesCapstoneId],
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
              where: { sessionId: securitiesExamId("FINAL") },
            });
            await tx.learnExercise.update({
              where: { id: exam.id },
              data: { blueprint: [] },
            });
            await assert.rejects(
              releaseSecuritiesAnalysisCourse(tx),
              /Prepare a ready section review/,
            );
            await tx.learnExercise.update({
              where: { id: exam.id },
              data: { blueprint: securitiesExam("FINAL").blueprint },
            });
            const capstone = assessed[7]!.sessions.at(-1)!;
            await tx.session.update({
              where: { id: capstone.id },
              data: { order: 999 },
            });
            await assert.rejects(
              releaseSecuritiesAnalysisCourse(tx),
              /missing its required lessons, exams or capstone/,
            );
            await tx.session.update({
              where: { id: capstone.id },
              data: { order: capstone.order },
            });
            const code = await tx.learnEnrollmentCode.create({
              data: {
                courseId: id,
                label: "Rehearsal existing code",
                code: "FIXTURE-SECURITIES-ONLY",
              },
            });
            assert.equal(await releaseSecuritiesAnalysisCourse(tx), true);
            assert.equal(await releaseSecuritiesAnalysisCourse(tx), false);
            assert.equal(await completeSecuritiesAnalysisDraft(tx), false);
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
