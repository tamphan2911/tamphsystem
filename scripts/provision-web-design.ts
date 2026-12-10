import type { LearnAssessmentKind, Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentPlacement,
  assessmentTitle,
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { createEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import { outlineFor } from "../packages/db/prisma/learning-content/uel/outlines";
import {
  cssSection,
  defenseSection,
  designSection,
  domAsyncSection,
  htmlSection,
  internetSection,
  javascriptSection,
  jsonMigrationSection,
} from "../packages/db/prisma/learning-content/web-design-and-security/draft";
import { webCourseId as id } from "../packages/db/prisma/learning-content/web-design-and-security/model";
import { internetReview } from "../packages/db/prisma/learning-content/web-design-and-security/internet-review";
import { designReview } from "../packages/db/prisma/learning-content/web-design-and-security/design-review";
import { htmlReview } from "../packages/db/prisma/learning-content/web-design-and-security/html-review";
import { cssReview } from "../packages/db/prisma/learning-content/web-design-and-security/css-review";
import { javascriptReview } from "../packages/db/prisma/learning-content/web-design-and-security/js-review";
import { domAsyncReview } from "../packages/db/prisma/learning-content/web-design-and-security/dom-review";
import { catalogMigrationReview } from "../packages/db/prisma/learning-content/web-design-and-security/catalog-review";
import { defenseReview } from "../packages/db/prisma/learning-content/web-design-and-security/defense-review";
import { webExam } from "../packages/db/prisma/learning-content/web-design-and-security/release-assessments";
import { webDesignCapstone } from "../packages/db/prisma/learning-content/web-design-and-security/capstone";

const outline = outlineFor(id);
const draftKey = id + "-draft-v1";
const releaseKey = id + "-release-v1";
const planned = [
  [internetSection, "internet", 13, internetReview],
  [designSection, "design", 12, designReview],
  [htmlSection, "html", 10, htmlReview],
  [cssSection, "css", 10, cssReview],
  [javascriptSection, "js", 10, javascriptReview],
  [domAsyncSection, "dom", 7, domAsyncReview],
  [jsonMigrationSection, "json", 4, catalogMigrationReview],
  [defenseSection, "defense", 7, defenseReview],
] as const;

export function buildWebDesignModules() {
  if (
    outline.chapters.length !== planned.length ||
    planned.some(
      ([section, key, count], index) =>
        outline.chapters[index]?.[0] !== key ||
        section.lessons.length !== count,
    )
  ) {
    throw new Error(
      "Web Design needs the complete syllabus sequence before release.",
    );
  }

  const modules = planned.map(([section]) => {
    const moduleId = `${id}-${section.key}`;
    const rows = [
      section.introduction,
      ...section.lessons.flatMap((lesson) =>
        section.key === "javascript" &&
        lesson.key === "run-directory-hours-as-tested-code"
          ? [lesson, javascriptSection.logicPractice]
          : [lesson],
      ),
      section.practice,
    ];
    return {
      id: moduleId,
      title: section.title[0],
      titleVi: section.title[1],
      sessions: rows.map(({ key, ...row }, index) => ({
        ...row,
        id: `${moduleId}-${key}`,
        order: index + 1,
      })),
    };
  });
  const placement = assessmentPlacement(modules);
  if (
    !placement ||
    placement.midtermModuleId !== `${id}-javascript` ||
    placement.finalModuleId !== `${id}-defense`
  ) {
    throw new Error(
      "Web Design assessment placement no longer matches the teaching sequence.",
    );
  }
  const scope = modules.map(({ id, title, titleVi }) => ({
    id,
    title,
    titleVi,
  }));
  const midtermScope = scope.filter(({ id }) =>
    placement.midtermScope.includes(id),
  );
  const midterm = webExam(
    "MIDTERM",
    midtermScope.map(({ id }) => id),
  );
  const final = webExam(
    "FINAL",
    scope.map(({ id }) => id),
  );

  return modules.map((module, i) => {
    const sessions: Prisma.SessionCreateWithoutModuleInput[] = [
      ...module.sessions,
    ];
    const append = (
      kind: LearnAssessmentKind,
      key: string,
      bank: ReturnType<typeof webExam>,
      coverage: typeof scope,
    ) => {
      const title = assessmentTitle(kind, module);
      sessions.push({
        ...title,
        ...assessmentContent(coverage, kind, placement.midtermPercent),
        id: key,
        order: sessions.length + 1,
        type: "EXERCISE_QUIZ",
        assessmentKind: kind,
        learnExercise: {
          create: { seconds: bank.seconds, blueprint: bank.blueprint },
        },
        learnBank: {
          create: {
            ...title,
            questions: {
              createMany: {
                data: bank.questions.map(
                  ({ definition, definitionVi, ...question }) => ({
                    ...question,
                    definition: definition as Prisma.InputJsonValue,
                    ...(definitionVi && {
                      definitionVi: definitionVi as Prisma.InputJsonValue,
                    }),
                  }),
                ),
              },
            },
          },
        },
      });
    };
    append("SECTION_REVIEW", module.id + "-review", planned[i]![3](), [
      scope[i]!,
    ]);
    if (module.id === placement.midtermModuleId)
      append("MIDTERM", id + "-midterm", midterm, midtermScope);
    if (module.id === placement.finalModuleId) {
      append("FINAL", id + "-final", final, scope);
      sessions.push({ ...webDesignCapstone, order: sessions.length + 1 });
    }
    return {
      id: module.id,
      title: module.title,
      titleVi: module.titleVi,
      order: i + 1,
      sessions: { create: sessions },
    };
  });
}

async function lock(tx: Prisma.TransactionClient) {
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
}

export async function provisionWebDesignDraft(
  tx: Prisma.TransactionClient,
  authorId?: string,
) {
  if (!authorId) return false;
  await lock(tx);
  if (
    (await tx.course.findUnique({ where: { id }, select: { id: true } })) ||
    (await tx.learnProvisioning.count({
      where: { key: { in: [draftKey, releaseKey] } },
    }))
  )
    return false;
  await tx.course.create({
    data: {
      id,
      authorId,
      title: outline.title[0],
      titleVi: outline.title[1],
      description:
        outline.description[0] +
        " Primary textbook: Learning Web Design, sixth edition. No prior web programming required; use a browser, Node.js and a local Python server.",
      descriptionVi:
        outline.description[1] +
        " Giáo trình chính: Learning Web Design, ấn bản sáu. Không cần biết lập trình web trước; dùng trình duyệt, Node.js và máy chủ Python cục bộ.",
      level: outline.level,
      learnIcon: outline.icon,
      isPublished: false,
      modules: { create: buildWebDesignModules() },
    },
  });
  await validateCourseAssessments(tx, id);
  await tx.learnProvisioning.create({ data: { key: draftKey } });
  return true;
}

export async function releaseWebDesignCourse(tx: Prisma.TransactionClient) {
  await lock(tx);
  const markers = await tx.learnProvisioning.findMany({
    where: { key: { in: [draftKey, releaseKey] } },
  });
  if (markers.length !== 1 || markers[0]?.key !== draftKey) return false;
  const course = await tx.course.findUnique({
    where: { id },
    select: {
      isPublished: true,
      _count: { select: { enrollmentCodes: true } },
    },
  });
  if (!course || course.isPublished) return false;
  const actual = await courseSequence(tx, id);
  const expected = buildWebDesignModules();
  if (
    actual.length !== expected.length ||
    actual.some(({ id, sessions }, index) => {
      const module = expected[index]!;
      return (
        id !== module.id ||
        sessions.length !== module.sessions.create.length ||
        sessions.some((row, position) => {
          const reference = module.sessions.create[position]!;
          return (
            row.id !== reference.id ||
            row.type !== reference.type ||
            row.order !== reference.order ||
            row.assessmentKind !== (reference.assessmentKind ?? null)
          );
        })
      );
    })
  )
    return false;
  await validateCourseAssessments(tx, id);
  await tx.course.update({
    where: { id },
    data: {
      isPublished: true,
      ...(course._count.enrollmentCodes === 0 && {
        enrollmentCodes: {
          create: {
            code: createEnrollmentCode(),
            label: "Default enrollment code",
          },
        },
      }),
    },
  });
  await tx.learnProvisioning.create({ data: { key: releaseKey } });
  return true;
}
