import type { LearnAssessmentKind, Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentPlacement,
  assessmentTitle,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { createEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import { buildBank } from "../packages/db/prisma/learning-content/uel/bank";
import {
  buildUelCourse,
  completedUELCourses,
} from "../packages/db/prisma/learning-content/uel";
import { appliedRSections } from "../packages/db/prisma/learning-content/uel/r-applied";
import { appliedReview } from "../packages/db/prisma/learning-content/uel/r-applied/model";
import {
  rFoundationsReview,
  rFoundationsReviewTitleVi,
} from "../packages/db/prisma/learning-content/uel/r-foundations-section";
import {
  rReturnsModuleId,
  rReturnsReview,
} from "../packages/db/prisma/learning-content/uel/r-returns-section";
import {
  rSeriesModuleId,
  rSeriesReview,
} from "../packages/db/prisma/learning-content/uel/r-series-section";
import {
  rVisualizationModuleId,
  rVisualizationReview,
} from "../packages/db/prisma/learning-content/uel/r-visualization-section";

type Tx = Prisma.TransactionClient;
const rReviewByModule: Partial<Record<string, readonly [string, string]>> = {
  ...Object.fromEntries(
    appliedRSections.map((section) => [
      `financial-software-r-${section.key}`,
      appliedReview(section),
    ]),
  ),
  "financial-software-r-r-basics": rFoundationsReview,
  [rReturnsModuleId]: rReturnsReview,
  [rVisualizationModuleId]: rVisualizationReview,
  [rSeriesModuleId]: rSeriesReview,
};

export async function provisionUELCourses(tx: Tx, authorId?: string) {
  if (!authorId) return;
  for (const { id, materials } of completedUELCourses) {
    const key = `uel-course-v1:${id}`;
    if (await tx.learnProvisioning.findUnique({ where: { key } })) continue;
    if (await tx.course.findUnique({ where: { id }, select: { id: true } })) {
      console.warn(
        `Course ${id} already exists; instructor content was not overwritten.`,
      );
      continue;
    }
    const { outline, modules } = buildUelCourse(id, materials);
    const placement = assessmentPlacement(modules);
    if (!placement) throw new Error(`Missing assessment placement for ${id}`);
    await tx.course.create({
      data: {
        id,
        authorId,
        title: outline.title[0],
        titleVi: outline.title[1],
        description: outline.description[0],
        descriptionVi: outline.description[1],
        level: outline.level,
        learnIcon: outline.icon,
        isPublished: false,
        enrollmentCodes: {
          create: {
            code: createEnrollmentCode(),
            label: "Default enrollment code",
          },
        },
        modules: {
          create: modules.map(({ id, title, titleVi, sessions }, i) => ({
            id,
            title,
            titleVi,
            order: i + 1,
            sessions: {
              createMany: {
                data: sessions.map(({ key, ...session }, j) => ({
                  ...session,
                  id: `${id}-${key}`,
                  order: j + 1,
                })),
              },
            },
          })),
        },
      },
    });
    const midtermScope = modules.filter((m) =>
      placement.midtermScope.includes(m.id),
    );
    for (const module of modules) {
      let order = module.sessions.length;
      async function add(kind: LearnAssessmentKind, scope: typeof modules) {
        const sessionId = `${kind === "SECTION_REVIEW" ? module.id : id}-${kind.toLowerCase().replaceAll("_", "-")}-v1`;
        const { blueprint, seconds, questions } = buildBank(
          sessionId,
          scope,
          kind,
        );
        const { title, titleVi: defaultTitleVi } = assessmentTitle(
          kind,
          module,
        );
        const foundationsReview =
          sessionId === "financial-software-r-r-basics-section-review-v1";
        const titleVi = foundationsReview
          ? rFoundationsReviewTitleVi
          : defaultTitleVi;
        const review =
          kind === "SECTION_REVIEW" ? rReviewByModule[module.id] : undefined;
        const content = review
          ? { content: review[0], contentVi: review[1] }
          : assessmentContent(scope, kind, placement!.midtermPercent);
        await tx.session.create({
          data: {
            id: sessionId,
            ...content,
            title,
            titleVi,
            moduleId: module.id,
            order: ++order,
            type: "EXERCISE_QUIZ",
            assessmentKind: kind,
            learnExercise: { create: { blueprint, seconds } },
            learnBank: {
              create: {
                title: `Question bank: ${title}`,
                titleVi: `Ngân hàng câu hỏi: ${titleVi}`,
                questions: { createMany: { data: questions } },
              },
            },
          },
        });
      }
      await add("SECTION_REVIEW", [module]);
      if (module.id === placement.midtermModuleId)
        await add("MIDTERM", midtermScope);
      if (module.id === placement.finalModuleId) await add("FINAL", modules);
    }
    await validateCourseAssessments(tx, id);
    await tx.course.update({ where: { id }, data: { isPublished: true } });
    await tx.learnProvisioning.create({ data: { key } });
  }
}
