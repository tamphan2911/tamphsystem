import type { Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentPlacement,
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import {
  studioBlock,
  studiocurricula,
} from "../packages/db/prisma/learning-content/studios";
import { financePractice } from "../packages/db/prisma/learning-content/finance-practice-units";
import { dataSciencePractice } from "../packages/db/prisma/learning-content/data-science-practice-units";
import { recalculateProvisionedProgress } from "./provision-course-assessments";

type Tx = Prisma.TransactionClient;
type Sequence = Awaited<ReturnType<typeof courseSequence>>;
const financeId = "introduction-to-python-in-finance";
const scienceTitle = "Python for Data Science Masterclass";
const marker = "study-studios-v1";

const plans = [
  {
    courseId: financeId,
    curriculum: "finance",
    sections: financePractice.map(({ key }) => key),
  },
  {
    courseId: "",
    curriculum: "science",
    sections: dataSciencePractice.map(({ key }) => key),
  },
  {
    courseId: "microeconomics",
    curriculum: "micro",
    sections: [
      "foundations",
      "markets",
      "consumer",
      "production",
      "costs",
      "competition",
      "monopoly",
      "imperfect",
      "factors",
      "review",
    ],
  },
  {
    courseId: "macroeconomics-1",
    curriculum: "macro",
    sections: [
      "overview",
      "measurement",
      "expenditure",
      "fiscal",
      "money",
      "islm",
      "inflation",
      "open",
    ],
  },
  {
    courseId: "research-methods-finance-banking",
    curriculum: "research",
    sections: [
      "foundations",
      "design",
      "search",
      "endnote",
      "measurement",
      "methods",
      "analysis",
      "journals",
      "writing",
    ],
  },
] as const;

function anchoredModule(
  modules: Sequence,
  curriculum: string,
  courseId: string,
  key: string,
) {
  if (curriculum === "science")
    return modules.find((module) =>
      module.sessions.some(
        (row) => row.id === `python-data-science-${key}-focused-exercise`,
      ),
    );
  if (curriculum === "finance")
    return modules.find((module) =>
      module.sessions.some(
        (row) => row.id === `python-finance-${key}-focused-exercise`,
      ),
    );
  return modules.find((module) => module.id === `${courseId}-${key}`);
}

type NewLesson = ReturnType<typeof studioBlock>[number];
async function insertBlocks(
  tx: Tx,
  module: Sequence[number],
  blocks: NewLesson[][],
) {
  const byPosition = new Map<number, NewLesson[]>();
  const review = module.sessions.findIndex(
    (row) => row.assessmentKind === "SECTION_REVIEW",
  );
  const end = review < 0 ? module.sessions.length : review;
  const positions = module.sessions.flatMap((row, i) =>
    i < end && !row.assessmentKind && row.type.startsWith("LESSON_")
      ? [i + 1]
      : [],
  );
  for (const [i, block] of blocks.entries()) {
    const slot =
      positions[
        Math.floor(((i + 1) * positions.length) / (blocks.length + 1))
      ] ?? end;
    byPosition.set(slot, [...(byPosition.get(slot) ?? []), ...block]);
  }
  const reordered: { id: string; order: number }[] = [];
  const additions: Prisma.SessionCreateManyInput[] = [];
  let order = 0;
  for (let i = 0; i <= module.sessions.length; i++) {
    for (const { key, ...row } of byPosition.get(i) ?? [])
      additions.push({
        ...row,
        id: `${module.id}-${marker}-${key}`,
        moduleId: module.id,
        order: ++order,
      });
    const existing = module.sessions[i];
    if (existing) {
      order++;
      if (existing.order !== order) reordered.push({ id: existing.id, order });
    }
  }
  await tx.session.createMany({ data: additions });
  for (const { id, order } of reordered)
    await tx.session.update({ where: { id }, data: { order } });
}

export async function provisionStudyStudios(tx: Tx) {
  for (const plan of plans) {
    const course = await tx.course.findFirst({
      where: plan.courseId
        ? { id: plan.courseId }
        : { title: scienceTitle, isPublished: true },
      orderBy: { createdAt: "asc" },
      select: { id: true },
    });
    if (!course) continue;
    const markerKey = `${marker}:${course.id}`;
    if (await tx.learnProvisioning.findUnique({ where: { key: markerKey } }))
      continue;
    const modules = await courseSequence(tx, course.id);
    const before = assessmentPlacement(modules);
    if (!before)
      throw new Error(`Missing assessment placement for ${course.id}.`);
    const sources = new Set(
      (
        await tx.session.findMany({
          where: { module: { courseId: course.id }, videoUrl: { not: null } },
          select: { videoUrl: true },
        })
      ).map(({ videoUrl }) => videoUrl),
    );
    for (const [index, section] of studiocurricula[plan.curriculum].entries()) {
      const key = plan.sections[index]!;
      const module = anchoredModule(modules, plan.curriculum, course.id, key);
      if (!module)
        throw new Error(
          `Cannot match the original section ${course.id}/${key}.`,
        );
      const blocks = section.map((item) =>
        studioBlock(item).filter((lesson) => {
          if (!("videoUrl" in lesson) || !lesson.videoUrl) return true;
          if (sources.has(lesson.videoUrl)) return false;
          sources.add(lesson.videoUrl);
          return true;
        }),
      );
      await insertBlocks(tx, module, blocks);
    }
    const updated = await courseSequence(tx, course.id);
    const after = assessmentPlacement(updated);
    if (!after || before.midtermModuleId !== after.midtermModuleId)
      throw new Error(
        `The expanded curriculum must keep the existing midterm scope for ${course.id}.`,
      );
    if (
      updated.reduce((total, section) => total + section.sessions.length, 0) <
      150
    )
      throw new Error(
        `The expanded curriculum must contain at least 150 sessions for ${course.id}.`,
      );
    if (before.midtermPercent !== after.midtermPercent) {
      const scope = modules.filter((module) =>
        before.midtermScope.includes(module.id),
      );
      await tx.session.updateMany({
        where: {
          moduleId: before.midtermModuleId,
          assessmentKind: "MIDTERM",
          ...assessmentContent(scope, "MIDTERM", before.midtermPercent),
        },
        data: assessmentContent(scope, "MIDTERM", after.midtermPercent),
      });
    }
    await validateCourseAssessments(tx, course.id);
    await recalculateProvisionedProgress(tx, course.id);
    await tx.learnProvisioning.create({ data: { key: markerKey } });
  }
}
