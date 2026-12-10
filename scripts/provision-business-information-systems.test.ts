import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  assessmentPlacement,
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { courseReadings } from "../apps/web/sites/learn/lib/courseReadings";
import { redeemEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import {
  drawQuestions,
  scoreAttempt,
  type Answers,
  type BankQuestion,
  type Rule,
} from "../apps/web/sites/learn/lib/exerciseRules";
import {
  gradeProject,
  submitProject,
} from "../apps/web/sites/learn/lib/projectStore";
import { bisCapstoneId } from "../packages/db/prisma/learning-content/business-information-systems/capstone";
import {
  bisExam,
  bisMidtermScope,
  bisScope,
} from "../packages/db/prisma/learning-content/business-information-systems/exams";
import { bisCourseId as id } from "../packages/db/prisma/learning-content/business-information-systems/model";
import {
  buildBusinessInformationSystemsModules,
  provisionBusinessInformationSystems,
} from "./provision-business-information-systems";

const moduleId = (key: string) => `${id}-${key}`;
const answerFor = (question: ReturnType<typeof drawQuestions>[number]) => {
  if (question.kind === "MATCHING")
    return Object.fromEntries(
      question.matchIds.map((value, index) => [String(index), value]),
    );
  const values = question.definition.correct!.map(String);
  return question.kind === "SINGLE_CHOICE" ? values[0]! : values;
};

test("all eight sections follow textbook order and both exams use distinct bilingual evidence", () => {
  const modules = buildBusinessInformationSystemsModules();
  assert.deepEqual(
    modules.map(({ id }) => id),
    bisScope.map(moduleId),
  );
  const schedule = modules.map(({ id, sessions }) => ({
    id,
    sessions: sessions.create,
  }));
  const placement = assessmentPlacement(schedule)!;
  assert.deepEqual(placement.midtermScope, bisMidtermScope.map(moduleId));
  assert.equal(placement.midtermPercent, 75);
  const all = schedule.flatMap(({ sessions }) => sessions);
  assert.equal(all.length, 63);
  assert.equal(all.at(-1)?.id, bisCapstoneId);
  assert.equal(new Set(all.map(({ id }) => id)).size, all.length);
  const signature = (q: BankQuestion) =>
    JSON.stringify([q.kind, q.prompt, q.definition]);
  const reviewQuestions = new Set<string>();
  for (const { sessions } of schedule) {
    const reviewIndex = sessions.findIndex(
      ({ assessmentKind }) => assessmentKind === "SECTION_REVIEW",
    );
    assert.equal(sessions[0]?.type, "LESSON_INTRODUCTION");
    assert.ok(
      sessions
        .slice(1, reviewIndex - 2)
        .every(({ type }) => type === "LESSON_TEXT"),
    );
    assert.equal(sessions[reviewIndex - 2]?.type, "LESSON_WORKSHOP");
    assert.equal(sessions[reviewIndex - 1]?.type, "LESSON_EXPLORATION");
    for (const [index, row] of sessions.entries()) {
      assert.equal(row.order, index + 1);
      assert.ok(row.titleVi && row.content && row.contentVi);
    }
    const bank =
      sessions[reviewIndex]!.learnBank!.create!.questions!.createMany!.data;
    for (const item of bank as BankQuestion[])
      reviewQuestions.add(signature(item));
  }
  const usedPrompts = new Set<string>();
  for (const kind of ["MIDTERM", "FINAL"] as const) {
    const exam = bisExam(kind);
    const scope = kind === "MIDTERM" ? bisMidtermScope : bisScope;
    assert.equal(exam.seconds, scope.length * 8 * 60);
    assert.deepEqual(
      [...new Set(exam.blueprint.map(({ poolKey }) => poolKey))],
      scope.map(moduleId),
    );
    for (const question of exam.questions) {
      const sig = signature(question);
      assert.ok(
        !reviewQuestions.has(sig) && !usedPrompts.has(sig),
        question.prompt,
      );
      usedPrompts.add(sig);
      assert.ok(question.promptVi && question.definitionVi);
      for (const definition of [question.definition, question.definitionVi]) {
        if (definition.pairs) {
          assert.equal(
            new Set(definition.pairs.map(({ left }) => left)).size,
            3,
          );
          assert.equal(
            new Set(definition.pairs.map(({ right }) => right)).size,
            3,
          );
        } else {
          assert.equal(new Set(definition.options).size, 4);
          assert.deepEqual(definition.correct, question.definition.correct);
        }
      }
    }
    const seen = new Set<string>();
    for (let attempt = 0; attempt < 10; attempt++) {
      const draw = drawQuestions(
        exam.blueprint,
        exam.questions,
        seen,
        (values) => values.reverse(),
      );
      assert.equal(draw.length, scope.length * 3);
      const answers: Answers = Object.fromEntries(
        draw.map((q) => [q.id, answerFor(q)]),
      );
      for (const question of draw) {
        assert.ok(question.vi?.prompt && !seen.has(question.id));
        seen.add(question.id);
      }
      assert.equal(scoreAttempt(draw, {}, new Map()), 0);
      assert.equal(scoreAttempt(draw, answers, new Map()), 10);
    }
  }
  assert.match(courseReadings(id).book!.author, /Magal and Jeffrey Word/);
});

const url = process.env.BIS_TEST_DATABASE_URL;
test(
  "release guards existing courses and preserves saved learning, assessments, and instructor edits",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback BIS release rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            assert.ok(await tx.course.count({ where: { isPublished: true } }));
            const author = await tx.user.create({
              data: {
                email: "bis-author@example.test",
                passwordHash: "not-a-login",
              },
            });
            const student = await tx.user.create({
              data: {
                email: "bis-student@example.test",
                passwordHash: "not-a-login",
              },
            });
            await tx.course.create({
              data: {
                id,
                authorId: author.id,
                title: "Existing private course",
              },
            });
            assert.equal(
              await provisionBusinessInformationSystems(tx, author.id),
              false,
            );
            assert.equal(
              (await tx.course.delete({ where: { id } })).title,
              "Existing private course",
            );
            assert.equal(await provisionBusinessInformationSystems(tx), false);
            const existing = await tx.course.create({
              data: {
                id: "bis-rehearsal-existing-icon",
                authorId: author.id,
                title: "Other course",
                learnIcon: "business-systems",
              },
            });
            assert.equal(
              await provisionBusinessInformationSystems(tx, author.id),
              true,
            );
            const { isPublished, learnIcon } =
              await tx.course.findUniqueOrThrow({ where: { id } });
            assert.equal(isPublished, true);
            assert.equal(learnIcon, null);
            assert.deepEqual(
              await tx.course.findUnique({ where: { id: existing.id } }),
              existing,
            );
            const sequence = await courseSequence(tx, id);
            const lessonId = sequence[0]!.sessions[1]!.id;
            await tx.session.update({
              where: { id: lessonId },
              data: { contentVi: "Giữ phần chỉnh sửa của giảng viên." },
            });
            const { code } = await tx.learnEnrollmentCode.findFirstOrThrow({
              where: { courseId: id },
            });
            await redeemEnrollmentCode(tx, student.id, id, code);
            await redeemEnrollmentCode(tx, student.id, id, code);
            const enrollment = await tx.enrollment.findUniqueOrThrow({
              where: { userId_courseId: { userId: student.id, courseId: id } },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                courseId: id,
                sessionId: lessonId,
                userId: student.id,
                method: "LEGACY",
              },
            });
            const finalId = `${id}-final`;
            const exam = await tx.learnExercise.findUniqueOrThrow({
              where: { sessionId: finalId },
            });
            const bank = await tx.learnTestBank.findUniqueOrThrow({
              where: { sessionId: finalId },
              include: { questions: true },
            });
            const questions = drawQuestions(
              exam.blueprint as Rule[],
              bank.questions as BankQuestion[],
              new Set(),
              (values) => values,
            );
            assert.equal(questions.length, 24);
            const savedAttempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: exam.id,
                userId: student.id,
                questions,
                deadlineAt: new Date(Date.now() + 600_000),
              },
            });
            const submission = await submitProject(
              tx,
              bisCapstoneId,
              student.id,
              (["PROPOSAL", "LITERATURE_REVIEW"] as const).map((kind) => ({
                kind,
                filename: kind + ".pdf",
                data: Buffer.from("%PDF-1.4\n%%EOF\n"),
              })),
            );
            await gradeProject(
              tx,
              submission.id,
              author.id,
              {
                question: 2,
                literature: 2,
                methods: 2,
                search: 1,
                references: 1,
              },
              "Reconciled.",
            );
            assert.equal(
              (
                await tx.sessionCompletion.findUniqueOrThrow({
                  where: {
                    userId_sessionId: {
                      userId: student.id,
                      sessionId: bisCapstoneId,
                    },
                  },
                })
              ).method,
              "GRADED_PROJECT",
            );
            const progress = await tx.enrollment.findUniqueOrThrow({
              where: { id: enrollment.id },
            });
            assert.equal(
              await provisionBusinessInformationSystems(tx, author.id),
              false,
            );
            await validateCourseAssessments(tx, id);
            assert.deepEqual(await courseSequence(tx, id), sequence);
            assert.equal(
              await tx.learnTestBank.count({
                where: { session: { module: { courseId: id } } },
              }),
              10,
            );
            assert.equal(
              await tx.learnEnrollmentCode.count({ where: { courseId: id } }),
              1,
            );
            assert.equal(
              (await tx.session.findUniqueOrThrow({ where: { id: lessonId } }))
                .contentVi,
              "Giữ phần chỉnh sửa của giảng viên.",
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: savedAttempt.id },
              }),
              savedAttempt,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { id: completion.id },
              }),
              completion,
            );
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: enrollment.id } }),
              progress,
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
