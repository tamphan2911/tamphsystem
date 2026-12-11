import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { PrismaClient } from "@prisma/client";
import { assessmentPlacement, courseSequence, validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import { courseAssessmentFinishes } from "../apps/web/sites/learn/lib/courseEnrollmentTime";
import { redeemEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import { drawQuestions, publicQuestions, scoreAttempt, type Answers, type BankQuestion, type Rule } from "../apps/web/sites/learn/lib/exerciseRules";
import { recordSessionCompletion } from "../apps/web/sites/learn/lib/progress";
import { projectDownloadName, projectInstructionsFor, projectRubricFor, projectSlotsFor, projectUploadErrorFor, requiresProjectInstructor } from "../apps/web/sites/learn/lib/projectRules";
import { gradeProject, submitProject } from "../apps/web/sites/learn/lib/projectStore";
import vi from "../apps/web/sites/learn/lib/ui.vi.json";
import { replicationCapstoneId, replicationCsv, replicationRows } from "../packages/db/prisma/learning-content/econometrics-2/capstone-data";
import { replicationCapstone } from "../packages/db/prisma/learning-content/econometrics-2/capstone";
import { econometricsTwoExam, econometricsTwoExamId, econometricsTwoFinalScope, econometricsTwoMidtermScope } from "../packages/db/prisma/learning-content/econometrics-2/exams";
import { completeEconometricsTwoDraft, provisionEconometricsTwoDid, provisionEconometricsTwoDiscontinuity, provisionEconometricsTwoDraft, provisionEconometricsTwoGraphs, provisionEconometricsTwoInstruments, provisionEconometricsTwoOverlap, provisionEconometricsTwoPanel, provisionEconometricsTwoStaggered, provisionEconometricsTwoSynthetic, provisionEconometricsTwoTimeSeries, releaseEconometricsTwo } from "./provision-econometrics-two";

const root = new URL("../apps/web/public/course-materials/practice/econometrics-2/", import.meta.url);

function checkBank(blueprint: Rule[], questions: BankQuestion[], count: number, scope: readonly string[]) {
  const used = new Set<string>();
  for (let form = 0; form < 10; form++) {
    const draw = drawQuestions(blueprint, questions, used, (rows) => rows);
    assert.equal(draw.length, count);
    const topics = new Map<string, number>();
    const answers: Answers = {};
    for (const question of draw) {
      assert.ok(!used.has(question.id) && question.vi?.prompt && question.prompt !== question.vi.prompt);
      assert.ok(["SINGLE_CHOICE", "MULTIPLE_CHOICE", "MATCHING"].includes(question.kind));
      used.add(question.id);
      const pool = questions.find(({ id }) => id === question.id)!.poolKey!;
      topics.set(pool, (topics.get(pool) ?? 0) + 1);
      answers[question.id] = question.kind === "MATCHING"
        ? Object.fromEntries(question.matchIds.map((id, i) => [i, id]))
        : question.kind === "SINGLE_CHOICE"
          ? String(question.definition.correct![0])
          : question.definition.correct!.map(String);
    }
    assert.deepEqual([...topics.keys()].sort(), [...scope].sort());
    assert.ok([...topics.values()].every((n) => n === count / scope.length));
    assert.equal(scoreAttempt(draw, answers), 10);
    assert.equal(scoreAttempt(draw, {}), 0);
    assert.ok(publicQuestions(draw).every((q) => !("definition" in q) && !("matchIds" in q)));
  }
}

test("midterm and final support ten different bilingual forms each with no shared items", () => {
  const midterm = econometricsTwoExam("MIDTERM");
  const final = econometricsTwoExam("FINAL");
  assert.equal(midterm.seconds, 56 * 60);
  assert.equal(final.seconds, 80 * 60);
  const signature = ({ prompt, definition, poolKey }: BankQuestion) => JSON.stringify([poolKey, prompt, definition]);
  const first = new Set(midterm.questions.map(signature));
  assert.ok(final.questions.every((question) => !first.has(signature(question))));
  checkBank(midterm.blueprint, midterm.questions, 21, econometricsTwoMidtermScope);
  checkBank(final.blueprint, final.questions, 30, econometricsTwoFinalScope);
});

test("capstone files match the simulation and the project has two localized instructor-only PDF slots", () => {
  const csv = readFileSync(new URL(replicationCsv, root), "utf8").trimEnd().split(/\r?\n/);
  assert.equal(csv.shift(), "depot,period,adoption,adjacent,exposed,timely,manual");
  assert.deepEqual(csv, replicationRows.map((row) => Object.values(row).join(",")));
  assert.equal(new Set(replicationRows.map(({ depot, period }) => `${depot}-${period}`)).size, 80);
  assert.ok(requiresProjectInstructor(replicationCapstoneId));
  const slots = projectSlotsFor(replicationCapstoneId);
  assert.deepEqual(slots.map(({ kind, extension }) => [kind, extension]), [["PROPOSAL", "pdf"], ["LITERATURE_REVIEW", "pdf"]]);
  assert.equal(projectDownloadName(replicationCapstoneId, "PROPOSAL"), "replication-brief.pdf");
  const rubric = projectRubricFor(replicationCapstoneId);
  assert.equal(rubric.length, 5);
  for (const phrase of [...slots.map(({ label }) => label), ...rubric.flatMap(({ label, detail }) => [label, detail]), projectInstructionsFor(replicationCapstoneId), projectUploadErrorFor(replicationCapstoneId)]) {
    assert.ok(Object.hasOwn(vi, phrase), phrase);
  }
  assert.match(replicationCapstone.content, /replication-starter-en\.r/);
  assert.match(replicationCapstone.contentVi, /replication-starter-vi\.r/);
  assert.match(replicationCapstone.content, /`adoption`/);
  assert.match(replicationCapstone.contentVi, /`adoption`/);
  assert.ok(replicationCapstone.content.includes(replicationCsv) && replicationCapstone.contentVi.includes(replicationCsv));
});

test("both R starters run and a reproducible reference reconstructs all requested comparisons", () => {
  const installed = "C:/Program Files/R/R-4.5.3/bin/Rscript.exe";
  const rscript = process.env.ECONOMETRICS_TWO_RSCRIPT ?? (existsSync(installed) ? installed : "Rscript");
  const program = `run <- function(code) {
  env <- new.env()
  invisible(capture.output(eval(parse(text = code), envir = env)))
  env
}
for (lang in c("en", "vi")) {
  raw <- readLines(paste0("replication-starter-", lang, ".r"), encoding = "UTF-8")
  starter <- run(raw)
  stopifnot(nrow(starter$results) == 6L, all(is.na(starter$results$att)))
  key <- '  att <- NA_real_'
  stopifnot(sum(raw == key) == 1L)
  raw[raw == key] <- '  att <- if (any(control)) mean(paired$change[target]) - mean(paired$change[control]) else NA_real_'
  answer <- run(raw)
  close <- function(a,b) isTRUE(all.equal(as.numeric(a), as.numeric(b), tolerance = 1e-8))
  d <- answer$source_data
  clean <- answer$results
  stopifnot(close(clean$att, c(2,3,4,4,4,4)), all(clean$n_control == 2), identical(clean$n_treated, c(3L,3L,3L,2L,2L,2L)))
  sample <- subset(d, (adoption == 4 | depot %in% answer$clean_donors) & period %in% 3:4)
  model <- lm(timely ~ I(adoption == 4) * I(period == 4), sample)
  stopifnot(close(tail(coef(model), 1), clean$att[1]))
  exposed <- answer$run_plan(d, answer$changed_donors)
  stopifnot(close(exposed$att - clean$att, c(0,0,0,1,1,1)),
            close(answer$estimate_cell(d, 7, 7, answer$changed_donors, "manual")$att, 1),
            close(answer$estimate_cell(d, 7, 7, answer$clean_donors, "manual")$att, 0))
  no_support <- answer$run_plan(subset(d, !depot %in% answer$clean_donors), answer$clean_donors)
  stopifnot(all(no_support$n_control == 0), all(is.na(no_support$att)))
  profile <- function(cells) sapply(0:2, function(h) with(subset(cells, horizon == h), weighted.mean(att, n_treated)))
  stopifnot(close(profile(clean), c(2.8,3.4,4)), close(profile(exposed), c(3.2,3.8,4.4)))
  stopifnot(identical(d, answer$snapshot), identical(answer$run_plan(d[80:1, ], answer$clean_donors), clean))
  cat(lang, "replication R rehearsal passed\\n")
}`;
  const result = spawnSync(rscript, ["--vanilla", "-"], { input: program, cwd: fileURLToPath(root), encoding: "utf8", timeout: 35000 });
  assert.equal(result.status, 0, String(result.error ?? result.stderr));
  for (const language of ["en", "vi"]) assert.ok(result.stdout.includes(`${language} replication R rehearsal passed`));
});

const url = process.env.ECONOMETRICS_TWO_TEST_DATABASE_URL;
test("release preserves work, rejects an incomplete course and supports grading through completion", { skip: !url }, async () => {
  assert.equal(new URL(url!).hostname, "127.0.0.1");
  const db = new PrismaClient({ datasourceUrl: url });
  const courseId = "econometrics-2";
  const rollback = new Error("rollback Econometrics II release rehearsal");
  try {
    await assert.rejects(db.$transaction(async (tx) => {
      const author = await tx.user.create({ data: { email: "econometrics-two-release-author@example.test", passwordHash: "fixture" } });
      const learner = await tx.user.create({ data: { email: "econometrics-two-release-student@example.test", passwordHash: "fixture" } });
      const earlier = await tx.course.findUnique({ where: { id: "econometrics" } });
      assert.ok(await provisionEconometricsTwoDraft(tx, author.id));
      assert.equal(await completeEconometricsTwoDraft(tx), false);
      assert.equal(await releaseEconometricsTwo(tx), false);
      for (const append of [provisionEconometricsTwoGraphs, provisionEconometricsTwoOverlap, provisionEconometricsTwoDiscontinuity, provisionEconometricsTwoInstruments, provisionEconometricsTwoPanel, provisionEconometricsTwoDid, provisionEconometricsTwoStaggered, provisionEconometricsTwoSynthetic, provisionEconometricsTwoTimeSeries]) assert.ok(await append(tx));
      const original = await courseSequence(tx, courseId);
      const edited = await tx.session.update({ where: { id: original[0]!.sessions[0]!.id }, data: { contentVi: "Nội dung riêng của giảng viên." } });
      const enrollment = await tx.enrollment.create({ data: { courseId, userId: author.id, progressPercentage: 21 } });
      const completion = await tx.sessionCompletion.create({ data: { courseId, userId: author.id, sessionId: edited.id } });
      const reviewId = original[0]!.sessions.at(-1)!.id;
      const exercise = await tx.learnExercise.findUniqueOrThrow({ where: { sessionId: reviewId } });
      const bank = await tx.learnTestBank.findUniqueOrThrow({ where: { sessionId: reviewId }, include: { questions: true } });
      const questions = drawQuestions(exercise.blueprint as Rule[], bank.questions as BankQuestion[], new Set(), (rows) => rows);
      const frozen = await tx.learnExerciseAttempt.create({ data: { exerciseId: exercise.id, userId: author.id, questions, deadlineAt: new Date("2031-04-02T09:00:00Z") } });
      assert.ok(await completeEconometricsTwoDraft(tx));
      assert.equal(await completeEconometricsTwoDraft(tx), false);
      assert.equal((await tx.course.findUniqueOrThrow({ where: { id: courseId } })).isPublished, false);
      await tx.$executeRaw`SAVEPOINT removed_capstone`;
      await tx.session.delete({ where: { id: replicationCapstoneId } });
      await assert.rejects(releaseEconometricsTwo(tx), /lesson sequence changed/);
      await tx.$executeRaw`ROLLBACK TO SAVEPOINT removed_capstone`;
      assert.ok(await releaseEconometricsTwo(tx));
      assert.equal(await releaseEconometricsTwo(tx), false);
      await validateCourseAssessments(tx, courseId);
      const actual = await courseSequence(tx, courseId);
      assert.deepEqual(assessmentPlacement(actual)?.midtermScope, econometricsTwoMidtermScope);
      assert.equal(assessmentPlacement(actual)?.midtermPercent, 68);
      assert.deepEqual(actual.map(({ sessions }) => sessions.filter(({ id }) => id !== replicationCapstoneId && id !== econometricsTwoExamId("MIDTERM") && id !== econometricsTwoExamId("FINAL"))), original.map(({ sessions }) => sessions));
      assert.deepEqual(actual.at(-1)!.sessions.slice(-2).map(({ id }) => id), [econometricsTwoExamId("FINAL"), replicationCapstoneId]);
      assert.deepEqual(await tx.course.findUnique({ where: { id: "econometrics" } }), earlier);
      assert.deepEqual(await tx.session.findUnique({ where: { id: edited.id } }), edited);
      assert.deepEqual(await tx.enrollment.findUnique({ where: { id: enrollment.id } }), enrollment);
      assert.deepEqual(await tx.sessionCompletion.findUnique({ where: { id: completion.id } }), completion);
      assert.deepEqual(await tx.learnExerciseAttempt.findUnique({ where: { id: frozen.id } }), frozen);
      const course = await tx.course.findUniqueOrThrow({ where: { id: courseId }, include: { enrollmentCodes: true } });
      assert.ok(course.isPublished);
      assert.equal(course.enrollmentCodes.length, 1);
      const code = course.enrollmentCodes[0]!.code;
      await redeemEnrollmentCode(tx, learner.id, courseId, code);
      await redeemEnrollmentCode(tx, learner.id, courseId, code);
      assert.equal((await tx.learnEnrollmentCode.findUniqueOrThrow({ where: { code } })).usedCount, 1);
      const date = new Date("2026-02-11T10:00:00Z");
      for (const { id, type, assessmentKind } of actual.flatMap(({ sessions }) => sessions)) {
        if (type === "PROJECT" || type === "LESSON_EXPLORATION") continue;
        if (assessmentKind) {
          const timed = await tx.learnExercise.findUniqueOrThrow({ where: { sessionId: id } });
          const stored = await tx.learnTestBank.findUniqueOrThrow({ where: { sessionId: id }, include: { questions: true } });
          const draw = drawQuestions(timed.blueprint as Rule[], stored.questions as BankQuestion[], new Set(), (rows) => rows);
          await tx.learnExerciseAttempt.create({ data: { exerciseId: timed.id, userId: learner.id, questions: draw, deadlineAt: date, submittedAt: date, score: 10 } });
        }
        await recordSessionCompletion(tx, learner.id, courseId, id, assessmentKind ? "TIMED_EXERCISE" : "LEGACY", date);
      }
      assert.equal((await courseAssessmentFinishes(tx, learner.id, [courseId])).get(courseId)?.toISOString(), date.toISOString());
      const progress = () => tx.enrollment.findUniqueOrThrow({ where: { userId_courseId: { userId: learner.id, courseId } } });
      assert.ok((await progress()).progressPercentage < 100);
      const project = await submitProject(tx, replicationCapstoneId, learner.id, [
        { kind: "PROPOSAL", filename: "brief.pdf", data: Buffer.from("%PDF-1.7\n%%EOF") },
        { kind: "LITERATURE_REVIEW", filename: "appendix.pdf", data: Buffer.from("%PDF-1.7\n%%EOF") },
      ]);
      assert.equal(await tx.learnGradingJob.count({ where: { projectId: project.id } }), 0);
      await gradeProject(tx, project.id, author.id, { question: 2, literature: 2, methods: 2, search: 2, references: 2 }, "All six effects and the scope of each comparison reproduced.");
      assert.equal((await progress()).progressPercentage, 100);
      throw rollback;
    }, { timeout: 60000 }), (error) => error === rollback);
  } finally {
    await db.$disconnect();
  }
});
