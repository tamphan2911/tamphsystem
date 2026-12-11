import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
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
import {
  gradeProject,
  submitProject,
} from "../apps/web/sites/learn/lib/projectStore";
import {
  derivativesCapstone,
  derivativesCapstoneId,
} from "../packages/db/prisma/learning-content/derivatives-analysis/capstone";
import {
  derivativesExam,
  derivativesExamId,
  derivativesFinalScope,
  derivativesMidtermScope,
} from "../packages/db/prisma/learning-content/derivatives-analysis/exams";
import { derivativesAnalysisId as course } from "../packages/db/prisma/learning-content/derivatives-analysis/textbook";
import {
  assessedDerivativesSequence,
  completeDerivativesAnalysisDraft,
  provisionDerivativeBinomial,
  provisionDerivativeBsm,
  provisionDerivativeControls,
  provisionDerivativeForward,
  provisionDerivativeHedging,
  provisionDerivativeOptions,
  provisionDerivativeSwaps,
  provisionDerivativesAnalysisDraft,
  releaseDerivativesAnalysis,
} from "./provision-derivatives-analysis";

const f = (n: number, p: number) => Number(n.toFixed(p));
const order = (a: number, b: number) => a - b;

test("fresh exam banks rotate over the intended scopes and numeric answer keys follow the displayed assumptions", () => {
  const midKeys = new Set<string>();
  for (const kind of ["MIDTERM", "FINAL"] as const) {
    const mid = kind === "MIDTERM",
      scope = mid ? derivativesMidtermScope : derivativesFinalScope;
    const { questions, blueprint, seconds } = derivativesExam(kind);
    assert.equal(seconds, (mid ? 48 : 64) * 60);
    assert.equal(questions.length, (mid ? 18 : 24) * 10);
    assert.equal(new Set(questions.map((q) => q.id)).size, questions.length);
    const pools = new Map(questions.map((q) => [q.id, q.poolKey]));
    const seen = new Set<string>();
    for (let i = 0; i < QUESTION_ROTATION; i++) {
      const form = drawQuestions(blueprint, questions, seen, (x) => x);
      assert.equal(form.length, scope.length * 3);
      assert.equal(
        form.reduce((sum, q) => sum + q.points, 0),
        scope.length * 6,
      );
      for (const id of scope)
        assert.equal(form.filter((q) => pools.get(q.id) === id).length, 3);
      for (const q of form) {
        assert.ok(q.vi && !seen.has(q.id));
        seen.add(q.id);
      }
    }
    assert.equal(seen.size, questions.length);
    let numeric = 0;
    for (const q of questions) {
      assert.ok(q.promptVi && q.prompt !== q.promptVi);
      const en = q.definition,
        vi = q.definitionVi;
      assert.ok(vi);
      const key = JSON.stringify([q.poolKey, q.prompt, en]);
      if (mid) midKeys.add(key);
      else assert.ok(!midKeys.has(key), "Final reused midterm item");
      if ("pairs" in en && "pairs" in vi) {
        for (const list of [en.pairs, vi.pairs]) {
          assert.equal(list.length, 3);
          assert.equal(new Set(list.map((x) => x.left)).size, 3);
          assert.equal(new Set(list.map((x) => x.right)).size, 3);
        }
        continue;
      }
      assert.ok("options" in en && "options" in vi);
      assert.equal(new Set(en.options).size, 4, q.prompt);
      assert.equal(new Set(vi.options).size, 4, q.promptVi);
      assert.deepEqual(en.correct, vi.correct);
      const chosen = en.correct
        .map((i) => Number(en.options[i]!.split(": ").at(-1)))
        .sort(order);
      const selectedVi = vi.correct
        .map((i) =>
          Number(vi.options[i]!.split(": ").at(-1)!.replace(",", ".")),
        )
        .sort(order);
      const check = (...expected: number[]) => {
        numeric++;
        assert.deepEqual(chosen, expected.sort(order), q.prompt);
        assert.deepEqual(selectedVi, chosen, q.promptVi);
      };
      const parse = (rx: RegExp) => q.prompt.match(rx)!.slice(1).map(Number);
      if (q.prompt.startsWith("Tick invoice")) {
        const [n] = parse(/invoice: (\d+)/);
        check(-5 * n!);
      } else if (q.prompt.startsWith("Daily marks")) {
        const [n, a, b, c, fee] = parse(
          /short (\d+) units at (\d+), first settlement (\d+), final settlement (\d+). Total fee (\d+)/,
        );
        check((a! - b!) * n!, (a! - b! + (b! - c!)) * n! - fee!);
      } else if (q.prompt.startsWith("Basis convention")) {
        const [s, d] = parse(/spot (\d+), matched futures (\d+)/);
        check(s! - d!);
      } else if (q.prompt.startsWith("Partial sale hedge")) {
        const [q, h, p, a, b, fee] = parse(
          /sell (\d+) tonnes at (\d+) per tonne; hedge (\d+) tonnes short from (\d+) to (\d+). Total fee (\d+\.\d+)/,
        );
        check(q! * h!, q! * h! + p! * (a! - b!) - fee!);
      } else if (q.prompt.startsWith("Known income")) {
        const [s, i] = parse(/spot (\d+), income present value (\d+)/);
        check(f(((s! - i!) * 100) / 95, 2));
      } else if (q.prompt.startsWith("Swap cutoff")) {
        const [n, l] = parse(
          /on (\d+) billion VND pays 6.20% and receives (\d+\.\d+)%/,
        );
        check(f((n! * 1000 * 0.25 * (l! - 6.2)) / 100, 2));
      } else if (q.prompt.startsWith("Cross-currency")) {
        const [u, v, s] = parse(
          /receive (\d+) thousand USD principal.*pay (\d+) million VND principal.*spot (\d+) VND/,
        );
        const inUsd = u! + (u! * 0.04) / 2;
        check(
          f(inUsd, 2),
          f((inUsd * s! * 98) / 100000 - (v! + (v! * 0.07) / 2) * 0.95, 2),
        );
      } else if (q.prompt.startsWith("Call profit")) {
        const [k, p, s] = parse(
          /K=(\d+), premium (\d+\.\d+), terminal stock (\d+)/,
        );
        check(s! - k! - p!);
      } else if (q.prompt.startsWith("European parity")) {
        const [s, k, v, c] = parse(
          /spot (\d+), strike (\d+), D=0.945, dividend PV (\d+\.\d+), and call (\d+\.\d+)/,
        );
        const diff = (s! - v!) * 1000 - k! * 945;
        check(f(diff / 1000, 2), f(c! - diff / 1000, 2));
      } else if (q.prompt.startsWith("Tree weight")) {
        const [r] = parse(/bank factor (\d+\.\d+)/);
        check(f((r! * 100 - 82) / 40, 4));
      } else if (q.prompt.startsWith("Vega unit")) {
        const [v, d] = parse(/raw vega (\d+).*falls (\d+) percentage/);
        check(f((-v! * d!) / 100, 2));
      } else if (q.prompt.startsWith("BSM shock")) {
        const [s, full] = parse(
          /rises (\d+), volatility.*full repricing change (\d+\.\d+)/,
        );
        const est = s! * (0.58 + 0.012 * s!) + 0.75 - 51.1 / 365;
        check(f(est, 4), f(full! - est, 4));
      } else if (q.prompt.startsWith("Cutoff size")) {
        const [cash, reserve, im, vm] = parse(
          /cash (\d+), operating reserve (\d+), initial posting (\d+) and separate adverse VM (\d+)/,
        );
        let n = 0;
        while (cash! - (n + 1) * (im! + vm!) >= reserve!) n++;
        check(n);
      } else assert.fail(q.prompt);
    }
    assert.equal(numeric, mid ? 100 : 130);
  }
});

test("capstone bridges and timestamps reconcile, and both PDF slots and instructor criteria are localized", () => {
  const baseStress = (size: number) => 132 - size * (6.5 + 10 * (21.2 - 20.15));
  const gain = (size: number) => size * (10 * (20.15 - 18.7) - 0.25);
  const sizes = [...Array(15).keys()];
  const funded = sizes.filter((n) => baseStress(n) >= 20 - 1e-8).at(-1);
  assert.equal(funded, 6);
  assert.deepEqual(
    [18, 17.7].map((s) => sizes.find((n) => 140 * s + gain(n) >= 2600)),
    [6, 9],
  );
  assert.equal(f(20 - baseStress(9), 2), 41);
  assert.equal(f(baseStress(9) + 41, 2), 20);
  const cashAtClose = 132 - 9 * 6.5 + gain(9);
  assert.ok(132 - 9 * 6.5 >= 20);
  assert.ok(baseStress(9) < 20);
  assert.equal(f(cashAtClose, 2), 201.75);
  assert.equal(f(cashAtClose + 140 * 17.7 - 2500, 2), 179.75);
  const cashPut = (spot: number) => 132 - 140 * 0.75 + 140 * spot;
  assert.deepEqual(
    [18, 17.7].map((s) => Math.max(0, 2500 + 20 - cashPut(s))),
    [0, 15],
  );
  for (const s of [18, 17.7]) {
    const premium = 140 * 0.75,
      payout = 140 * (19.4 - s);
    assert.equal(f(s * 140 + payout - premium, 2), 2611);
    assert.ok(s * 140 - premium < 2600);
    assert.ok(cashPut(s) - 2500 + payout >= 20);
  }
  assert.equal(cashPut(17.7) - 2500 + 15, 20);
  assert.ok(cashPut(17.7) - 2500 < 20);
  assert.ok(requiresProjectInstructor(derivativesCapstoneId));
  assert.deepEqual(
    projectSlotsFor(derivativesCapstoneId).map((x) => [x.kind, x.extension]),
    [
      ["PROPOSAL", "pdf"],
      ["LITERATURE_REVIEW", "pdf"],
    ],
  );
  assert.equal(
    projectDownloadName(derivativesCapstoneId, "PROPOSAL"),
    "hedge-decision-memo.pdf",
  );
  const t = translator("vi");
  for (const key of [
    projectUploadErrorFor(derivativesCapstoneId),
    projectInstructionsFor(derivativesCapstoneId),
    ...projectSlotsFor(derivativesCapstoneId).map((x) => x.label),
    ...projectRubricFor(derivativesCapstoneId).flatMap((x) => [
      x.label,
      x.detail,
    ]),
  ])
    assert.notEqual(t(key), key);
  assert.match(derivativesCapstone.content, /2,500.*16:30/);
  assert.match(derivativesCapstone.contentVi, /2\.500.*16:30/);
});

const url = process.env.DERIVATIVES_ANALYSIS_TEST_DATABASE_URL;
test(
  "the assessed draft preserves prior records and the gated release supports instructor grading",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback assessment rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            assert.equal(await completeDerivativesAnalysisDraft(tx), false);
            assert.equal(await releaseDerivativesAnalysis(tx), false);
            const [author, student] = await Promise.all(
              ["teacher", "student"].map((name) =>
                tx.user.create({
                  data: {
                    email: "derivatives-" + name + "@example.invalid",
                    passwordHash: "only-local",
                    roles: [],
                  },
                }),
              ),
            );
            assert.ok(author && student);
            await provisionDerivativesAnalysisDraft(tx, author.id);
            for (const provision of [
              provisionDerivativeHedging,
              provisionDerivativeForward,
              provisionDerivativeSwaps,
              provisionDerivativeOptions,
              provisionDerivativeBinomial,
              provisionDerivativeBsm,
            ])
              assert.ok(await provision(tx));
            assert.equal(await completeDerivativesAnalysisDraft(tx), false);
            assert.ok(await provisionDerivativeControls(tx));
            assert.equal(await releaseDerivativesAnalysis(tx), false);
            const source = await assessedDerivativesSequence(tx, false);
            assert.ok(source);
            assert.equal(source.placement.midtermPercent, 74);
            const prior = source.sequence[2]!.sessions[0]!;
            const edited = await tx.session.update({
              where: { id: prior.id },
              data: { contentVi: "Bản sửa của giảng viên." },
            });
            const enrollment = await tx.enrollment.create({
              data: {
                courseId: course,
                userId: student.id,
                enrolledAt: new Date("2025-04-07T10:00:00Z"),
                progressPercentage: 38,
              },
            });
            const progress = await tx.learnSessionProgress.create({
              data: {
                sessionId: prior.id,
                userId: student.id,
                readingSeconds: 150,
              },
            });
            const done = await tx.sessionCompletion.create({
              data: {
                sessionId: prior.id,
                userId: student.id,
                courseId: course,
                completedAt: new Date("2025-04-09T11:00:00Z"),
              },
            });
            const review = await tx.learnExercise.findUniqueOrThrow({
              where: { sessionId: source.sequence[2]!.id + "-review" },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: review.id,
                userId: student.id,
                deadlineAt: new Date(),
                questions: [{ prompt: "Frozen prior attempt" }],
              },
            });
            const tail = source.sequence.at(-1)!.sessions.at(-1)!;
            await tx.session.update({
              where: { id: tail.id },
              data: { order: 99 },
            });
            assert.equal(await completeDerivativesAnalysisDraft(tx), false);
            await tx.session.update({
              where: { id: tail.id },
              data: { order: tail.order },
            });
            await tx.course.update({
              where: { id: course },
              data: { isPublished: true },
            });
            assert.equal(await completeDerivativesAnalysisDraft(tx), false);
            await tx.course.update({
              where: { id: course },
              data: { isPublished: false },
            });
            assert.ok(await completeDerivativesAnalysisDraft(tx));
            assert.equal(await completeDerivativesAnalysisDraft(tx), false);
            assert.equal(
              (await tx.course.findUniqueOrThrow({ where: { id: course } }))
                .isPublished,
              false,
            );
            assert.ok(await assessedDerivativesSequence(tx, true));
            await validateCourseAssessments(tx, course);
            assert.equal(
              await tx.session.count({
                where: { module: { courseId: course } },
              }),
              88,
            );
            for (const [kind, count] of [
              ["MIDTERM", 180],
              ["FINAL", 240],
            ] as const)
              assert.equal(
                await tx.learnBankQuestion.count({
                  where: { bank: { sessionId: derivativesExamId(kind) } },
                }),
                count,
              );
            assert.deepEqual(
              await tx.session.findUnique({ where: { id: prior.id } }),
              edited,
            );
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: enrollment.id } }),
              enrollment,
            );
            assert.deepEqual(
              await tx.learnSessionProgress.findUnique({
                where: {
                  userId_sessionId: { userId: student.id, sessionId: prior.id },
                },
              }),
              progress,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({ where: { id: done.id } }),
              done,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: attempt.id },
              }),
              attempt,
            );
            const files = projectSlotsFor(derivativesCapstoneId).map(
              ({ kind }) => ({
                kind,
                filename: kind + ".pdf",
                data: Buffer.from("%PDF-1.4\n%%EOF\n"),
              }),
            );
            const capstone = await tx.session.findUniqueOrThrow({
              where: { id: derivativesCapstoneId },
            });
            await tx.session.update({
              where: { id: capstone.id },
              data: { order: 99 },
            });
            await assert.rejects(
              releaseDerivativesAnalysis(tx),
              /missing required lessons, exams or its capstone/,
            );
            await tx.session.update({
              where: { id: capstone.id },
              data: { order: capstone.order },
            });
            await tx.$executeRaw`SAVEPOINT default_enrollment_code`;
            assert.ok(await releaseDerivativesAnalysis(tx));
            const generated = await tx.learnEnrollmentCode.findMany({
              where: { courseId: course },
            });
            assert.equal(generated.length, 1);
            assert.equal(generated[0]?.label, "Default enrollment code");
            assert.equal(generated[0]?.revokedAt, null);
            await tx.$executeRaw`ROLLBACK TO SAVEPOINT default_enrollment_code`;
            await tx.$executeRaw`RELEASE SAVEPOINT default_enrollment_code`;
            const code = await tx.learnEnrollmentCode.create({
              data: {
                courseId: course,
                code: "FIXTURE-VALID",
                label: "Instructor's code",
                maxUses: 2,
                usedCount: 1,
              },
            });
            assert.ok(await releaseDerivativesAnalysis(tx));
            assert.equal(await releaseDerivativesAnalysis(tx), false);
            assert.equal(
              (await tx.course.findUniqueOrThrow({ where: { id: course } }))
                .isPublished,
              true,
            );
            assert.deepEqual(
              await tx.learnEnrollmentCode.findMany({
                where: { courseId: course },
              }),
              [code],
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: attempt.id },
              }),
              attempt,
            );
            const { id } = await submitProject(
              tx,
              derivativesCapstoneId,
              student.id,
              files,
            );
            const submitted = await tx.learnProjectSubmission.findUniqueOrThrow(
              { where: { id }, include: { files: true, gradingJob: true } },
            );
            assert.equal(submitted.files.length, 2);
            assert.equal(submitted.gradingJob, null);
            const scores = Object.fromEntries(
              projectRubricFor(derivativesCapstoneId).map(({ key }) => [
                key,
                2,
              ]),
            );
            await gradeProject(
              tx,
              id,
              author.id,
              scores,
              "Confirmed chronology and stress amounts.",
            );
            const grade = await tx.learnProjectSubmission.findUniqueOrThrow({
              where: { id },
            });
            assert.equal(grade.score, 10);
            assert.equal(grade.graderId, author.id);
            const completion = await tx.sessionCompletion.findUniqueOrThrow({
              where: {
                userId_sessionId: {
                  userId: student.id,
                  sessionId: derivativesCapstoneId,
                },
              },
            });
            assert.equal(completion.method, "GRADED_PROJECT");
            await tx.course.update({
              where: { id: course },
              data: { isPublished: false },
            });
            assert.equal(await releaseDerivativesAnalysis(tx), false);
            throw rollback;
          },
          { timeout: 45000 },
        ),
        (e) => e === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
