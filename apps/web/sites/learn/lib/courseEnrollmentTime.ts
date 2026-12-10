import type { LearnAssessmentKind, Prisma } from "@repo/db";
import { PASS_SCORE } from "./exerciseRules";

type CourseSection = {
  sessions: readonly {
    assessmentKind: LearnAssessmentKind | null;
    learnExercise: {
      attempts: readonly { submittedAt: Date | null; gradedAt: Date | null }[];
    } | null;
  }[];
};

export function courseAssessmentFinish(sections: readonly CourseSection[]) {
  if (!sections.length) return null;
  let midterm = false;
  let final = false;
  let finishedAt = -Infinity;
  for (const { sessions } of sections) {
    if (
      !sessions.some(
        ({ assessmentKind }) => assessmentKind === "SECTION_REVIEW",
      )
    )
      return null;
    for (const { assessmentKind, learnExercise } of sessions) {
      if (!assessmentKind) continue;
      let firstPass = Infinity;
      for (const { submittedAt, gradedAt } of learnExercise?.attempts ?? []) {
        if (submittedAt)
          firstPass = Math.min(firstPass, (gradedAt ?? submittedAt).getTime());
      }
      if (firstPass === Infinity) return null;
      finishedAt = Math.max(finishedAt, firstPass);
      midterm ||= assessmentKind === "MIDTERM";
      final ||= assessmentKind === "FINAL";
    }
  }
  return midterm && final ? new Date(finishedAt) : null;
}

export async function courseAssessmentFinishes(
  db: Pick<Prisma.TransactionClient, "module">,
  userId: string,
  courseIds: string[],
) {
  if (!courseIds.length) return new Map<string, Date | null>();
  const sections = await db.module.findMany({
    where: { courseId: { in: courseIds } },
    select: {
      courseId: true,
      sessions: {
        where: { assessmentKind: { not: null } },
        select: {
          assessmentKind: true,
          learnExercise: {
            select: {
              attempts: {
                where: {
                  userId,
                  submittedAt: { not: null },
                  score: { gte: PASS_SCORE },
                },
                select: { submittedAt: true, gradedAt: true },
              },
            },
          },
        },
      },
    },
  });
  const byCourse = new Map<string, CourseSection[]>();
  for (const section of sections) {
    const existing = byCourse.get(section.courseId);
    if (existing) existing.push(section);
    else byCourse.set(section.courseId, [section]);
  }
  return new Map(
    courseIds.map((id) => [id, courseAssessmentFinish(byCourse.get(id) ?? [])]),
  );
}

export const learnTimeZone = "Asia/Ho_Chi_Minh";
const calendar = new Intl.DateTimeFormat("en", {
  timeZone: learnTimeZone,
  year: "numeric",
  month: "numeric",
  day: "numeric",
});

function calendarDay(date: Date) {
  const parts = calendar.formatToParts(date);
  const read = (type: "year" | "month" | "day") =>
    Number(parts.find((part) => part.type === type)?.value);
  return Date.UTC(read("year"), read("month") - 1, read("day")) / 86_400_000;
}

export function enrollmentDays(
  enrolledAt: Date,
  finishedAt: Date | null,
  now: Date,
) {
  return Math.max(0, calendarDay(finishedAt ?? now) - calendarDay(enrolledAt));
}
