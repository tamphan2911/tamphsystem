import type { Prisma } from "@prisma/client";
import {
  assessmentPlacement,
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import {
  evidenceChapter,
  governanceChapter,
  lendingChapter,
} from "../packages/db/prisma/learning-content/crowdfunding/chapter-evidence";
import {
  fundingChapter,
  platformChapter,
} from "../packages/db/prisma/learning-content/crowdfunding/chapter-funding";
import { crowdCourseId as courseId } from "../packages/db/prisma/learning-content/crowdfunding/model";
import { crowdDraft } from "../packages/db/prisma/learning-content/crowdfunding";
import { recalculateProvisionedProgress } from "./provision-course-assessments";

export const crowdChapterPath = [
  fundingChapter,
  platformChapter,
  lendingChapter,
  governanceChapter,
  evidenceChapter,
];
const marker = `${courseId}-textbook-chapters-v1`;

export async function provisionCrowdfundingTextbook(
  tx: Prisma.TransactionClient,
) {
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${marker}))`;
  const prior = await tx.learnProvisioning.findMany({
    where: { key: { in: [marker, `${courseId}-release-v1`] } },
    select: { key: true },
  });
  if (prior.length !== 1 || prior[0]!.key === marker) return 0;
  const course = await tx.course.findUnique({
    where: { id: courseId },
    select: { isPublished: true },
  });
  if (!course?.isPublished) return 0;

  const existing = await courseSequence(tx, courseId);
  const chapterIds = crowdChapterPath.map(({ moduleId }) => moduleId);
  if (existing.map(({ id }) => id).join() !== chapterIds.join()) return 0;
  const plans = crowdChapterPath.map((chapter, index) => {
    const { moduleId, rows } = chapter;
    const { sessions } = existing[index]!;
    const introId = `${moduleId}-introduction`;
    const intro = sessions[0];
    const review = sessions.find(
      ({ assessmentKind }) => assessmentKind === "SECTION_REVIEW",
    );
    const foundation = sessions.find(
      ({ id }) => id === `${moduleId}-${chapter.existingFoundation}`,
    );
    if (
      intro?.id !== introId ||
      intro.type !== "LESSON_INTRODUCTION" ||
      foundation?.type !== "LESSON_TEXT" ||
      !review
    )
      return null;
    const { key: practiceKey, ...practice } = rows.review;
    const readings = rows.texts.map(({ key, after: _, ...data }) => ({
      ...data,
      id: `${moduleId}-${key}`,
      type: "LESSON_TEXT" as const,
    }));
    const practiceRow = {
      ...practice,
      id: `${moduleId}-${practiceKey}`,
      type: "LESSON_EXPLORATION" as const,
    };
    const additions = new Map(
      [...readings, practiceRow].map((row) => [row.id, row]),
    );
    if (sessions.some(({ id }) => additions.has(id))) return null;
    const order = new Map(sessions.map(({ id, order }) => [id, order]));
    const sequence = sessions.flatMap<
      (typeof sessions)[number] | (typeof readings)[number] | typeof practiceRow
    >((row) => {
      if (row.id === introId) return [row, ...readings];
      if (row.id === review.id) return [practiceRow, row];
      return [row];
    });
    const original = crowdDraft[index]?.lessons[0];
    if (
      crowdDraft[index]?.key !== chapter.key ||
      original?.key !== "introduction"
    )
      return null;
    return {
      ...chapter,
      introId,
      original,
      reviewId: review.id,
      order,
      sequence,
      additions,
    };
  });
  const ready = plans.filter((plan) => plan !== null);
  if (ready.length !== existing.length) {
    console.warn(
      "Crowd funding textbook chapters skipped: an existing foundation or section review differs.",
    );
    return 0;
  }
  const before = assessmentPlacement(existing);
  const after = assessmentPlacement(
    ready.map(({ moduleId, sequence }) => ({
      id: moduleId,
      sessions: sequence,
    })),
  );
  if (
    !before ||
    !after ||
    before.midtermScope.join() !== after.midtermScope.join()
  ) {
    console.warn(
      "Crowd funding textbook chapters skipped: the changes would move the midterm.",
    );
    return 0;
  }

  let added = 0;
  for (const plan of ready) {
    const {
      introduction,
      introId,
      original,
      sequence,
      additions,
      order,
      moduleId,
      reviewId,
    } = plan;
    for (const [title, body] of [
      ["title", "content"],
      ["titleVi", "contentVi"],
    ] as const)
      await tx.session.updateMany({
        where: {
          id: introId,
          [title]: original[title],
          [body]: original[body],
        },
        data: { [title]: introduction[title], [body]: introduction[body] },
      });
    for (const [index, { id }] of sequence.entries()) {
      const row = additions.get(id);
      const position = index + 1;
      if (row) {
        await tx.session.create({
          data: { ...row, moduleId, order: position },
        });
        if (row.type === "LESSON_TEXT")
          await tx.$executeRaw`
            INSERT INTO "SessionCompletion" ("id", "userId", "sessionId", "courseId", "completedAt", "method")
            SELECT gen_random_uuid()::text, e."userId", ${id}, e."courseId",
              COALESCE(r."completedAt", e."completedAt", NOW()), 'LEGACY'::"LearnCompletionMethod"
            FROM "Enrollment" e
            LEFT JOIN "SessionCompletion" r ON r."userId" = e."userId" AND r."sessionId" = ${reviewId}
            WHERE e."courseId" = ${courseId}
              AND (r."id" IS NOT NULL OR e."completedAt" IS NOT NULL OR e."progressPercentage" = 100)
            ON CONFLICT ("userId", "sessionId") DO NOTHING
          `;
        added++;
      } else if (order.get(id) !== position) {
        await tx.session.update({ where: { id }, data: { order: position } });
      }
    }
  }
  await validateCourseAssessments(tx, courseId);
  await recalculateProvisionedProgress(tx, courseId);
  await tx.learnProvisioning.create({ data: { key: marker } });
  return added;
}
