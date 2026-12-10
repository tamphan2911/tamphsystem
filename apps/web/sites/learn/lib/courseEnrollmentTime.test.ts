import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  courseAssessmentFinish,
  courseAssessmentFinishes,
  enrollmentDays,
} from "./courseEnrollmentTime";

const day = (n: number) => new Date(Date.UTC(2026, 11, n, 5));
const assessment = (
  assessmentKind: "SECTION_REVIEW" | "MIDTERM" | "FINAL" | null,
  ...attempts: { submittedAt: Date | null; gradedAt?: Date }[]
) => ({
  assessmentKind,
  learnExercise: {
    attempts: attempts.map(({ submittedAt, gradedAt }) => ({
      submittedAt,
      gradedAt: gradedAt ?? null,
    })),
  },
});

test("finishes at the last first pass, respecting grading dates and ignoring retakes and practice", () => {
  const sections = [
    {
      sessions: [
        assessment(
          "SECTION_REVIEW",
          { submittedAt: day(2) },
          { submittedAt: day(28) },
        ),
        assessment("MIDTERM", { submittedAt: day(5) }),
        assessment(null),
      ],
    },
    {
      sessions: [
        assessment("SECTION_REVIEW", { submittedAt: day(7) }),
        assessment("FINAL", { submittedAt: day(10), gradedAt: day(12) }),
      ],
    },
  ];
  assert.deepEqual(courseAssessmentFinish(sections), day(12));
  assert.equal(
    enrollmentDays(day(1), courseAssessmentFinish(sections), day(29)),
    11,
  );
});

test("all sections, midterm and final need a pass; missing or unsubmitted assessments never finish", () => {
  const review = assessment("SECTION_REVIEW", { submittedAt: day(1) });
  const mid = assessment("MIDTERM", { submittedAt: day(2) });
  const final = assessment("FINAL", { submittedAt: day(3) });
  for (const sections of [
    [],
    [{ sessions: [review, mid] }],
    [{ sessions: [review, final] }],
    [{ sessions: [review, mid, final] }, { sessions: [] }],
    [{ sessions: [review, mid, assessment("FINAL")] }],
    [{ sessions: [review, mid, assessment("FINAL", { submittedAt: null })] }],
  ]) {
    assert.equal(courseAssessmentFinish(sections), null);
  }
});

test("counts Vietnam calendar days starting at zero, not 24-hour intervals or UTC day boundaries", () => {
  const enrolled = new Date("2026-12-31T16:59:00Z");
  assert.equal(enrollmentDays(enrolled, null, enrolled), 0);
  assert.equal(
    enrollmentDays(enrolled, null, new Date("2026-12-31T17:00:00Z")),
    1,
  );
  assert.equal(
    enrollmentDays(enrolled, null, new Date("2027-01-01T00:01:00Z")),
    1,
  );
  assert.equal(enrollmentDays(enrolled, day(28), day(29)), 0);
});

test(
  "queries only the student's submitted passing grades for the requested courses",
  { skip: !process.env.LEARN_ENROLLMENT_TIME_DB_TEST },
  async () => {
    const db = new PrismaClient();
    const rollback = new Error("rollback course enrollment time fixtures");
    try {
      await assert.rejects(
        db.$transaction(async (tx) => {
          const student = await tx.user.create({
            data: {
              name: "Enrollment time test",
              email: "elapsed-student@example.test",
              passwordHash: "unused",
            },
          });
          const other = await tx.user.create({
            data: {
              name: "Other student",
              email: "elapsed-other@example.test",
              passwordHash: "unused",
            },
          });
          const course = await tx.course.create({
            data: { title: "Enrollment time test", authorId: other.id },
          });
          const add = async (
            courseId: string,
            kinds: Array<"SECTION_REVIEW" | "MIDTERM" | "FINAL">,
          ) => {
            return tx.module.create({
              data: {
                courseId,
                order: 1,
                title: "Section",
                sessions: {
                  create: kinds.map((kind, i) => ({
                    order: i + 1,
                    title: kind,
                    type: "EXERCISE_QUIZ",
                    assessmentKind: kind,
                    learnExercise: { create: { seconds: 60, blueprint: [] } },
                  })),
                },
              },
              include: {
                sessions: {
                  orderBy: { order: "asc" },
                  include: { learnExercise: true },
                },
              },
            });
          };
          const first = await add(course.id, ["SECTION_REVIEW", "MIDTERM"]);
          const second = await add(course.id, ["SECTION_REVIEW", "FINAL"]);
          const addAttempt = (
            exerciseId: string,
            userId: string,
            score: number | null,
            submittedAt: Date | null,
            gradedAt?: Date,
          ) =>
            tx.learnExerciseAttempt.create({
              data: {
                exerciseId,
                userId,
                score,
                submittedAt,
                gradedAt,
                startedAt: day(1),
                deadlineAt: day(15),
                questions: [],
              },
            });
          await addAttempt(
            first.sessions[0]!.learnExercise!.id,
            student.id,
            7,
            day(2),
          );
          await addAttempt(
            first.sessions[1]!.learnExercise!.id,
            student.id,
            8,
            day(3),
          );
          await addAttempt(
            second.sessions[0]!.learnExercise!.id,
            student.id,
            7,
            day(6),
          );
          const final = second.sessions[1]!.learnExercise!.id;
          await addAttempt(final, other.id, 10, day(7));
          await addAttempt(final, student.id, 6.9, day(8));
          await addAttempt(final, student.id, null, day(9));
          await addAttempt(final, student.id, 10, null);
          assert.equal(
            (await courseAssessmentFinishes(tx, student.id, [course.id])).get(
              course.id,
            ),
            null,
          );
          await addAttempt(final, student.id, 7, day(10), day(12));
          await addAttempt(final, student.id, 10, day(14));
          assert.deepEqual(
            await courseAssessmentFinishes(tx, student.id, [
              course.id,
              "not-a-course",
            ]),
            new Map([
              [course.id, day(12)],
              ["not-a-course", null],
            ]),
          );
          throw rollback;
        }),
        (error) => error === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
