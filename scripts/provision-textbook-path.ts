import type { Prisma } from "@prisma/client";
import {
  assessmentPlacement,
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { macroIntroduction } from "../packages/db/prisma/learning-content/macroeconomics/policy-briefs";
import type { MacroChapterKey } from "../packages/db/prisma/learning-content/macroeconomics/calculations";
import {
  macroCaseFirstDescription,
  macroeconomics,
} from "../packages/db/prisma/learning-content/macroeconomics";
import {
  courseIntroductions,
  formatCourseIntroduction,
  macroPreviousCoverage,
} from "../packages/db/prisma/learning-content/course-introductions";
import {
  campusIntro,
  type CampusSection,
} from "../packages/db/prisma/learning-content/microeconomics/campus-cases";
import { macroMeasurement } from "../packages/db/prisma/learning-content/textbook-path/macro-measurement";
import {
  macroDetailedMeasurement,
  macroIndicatorsTheory,
  macroOverviewDepth,
} from "../packages/db/prisma/learning-content/textbook-path/macro-measurement-depth";
import { macroOverviewBody } from "../packages/db/prisma/learning-content/macroeconomics/overview-readings";
import { macroPolicy } from "../packages/db/prisma/learning-content/textbook-path/macro-policy";
import { macroOutcomes } from "../packages/db/prisma/learning-content/textbook-path/macro-outcomes";
import {
  macroOutcomesDepth,
  macroPolicyDepth,
} from "../packages/db/prisma/learning-content/textbook-path/macro-policy-depth";
import { macroTwoFoundations } from "../packages/db/prisma/learning-content/textbook-path/macro-two-foundations";
import { macroTwoPolicy } from "../packages/db/prisma/learning-content/textbook-path/macro-two-policy";
import { macroTwoOutcomes } from "../packages/db/prisma/learning-content/textbook-path/macro-two-outcomes";
import type { macroTwoDraft } from "../packages/db/prisma/learning-content/macroeconomics-2";
import { microFoundations } from "../packages/db/prisma/learning-content/textbook-path/micro-foundations";
import { microModels } from "../packages/db/prisma/learning-content/textbook-path/micro-models";
import { miningFoundations } from "../packages/db/prisma/learning-content/textbook-path/mining-foundations";
import { miningModels } from "../packages/db/prisma/learning-content/textbook-path/mining-models";
import { miningApplications } from "../packages/db/prisma/learning-content/textbook-path/mining-applications";
import { basicStatistics } from "../packages/db/prisma/learning-content/textbook-path/basic-data-statistics";
import { basicModels } from "../packages/db/prisma/learning-content/textbook-path/basic-data-models";
import {
  miningIntroduction,
  type MiningSection,
} from "../packages/db/prisma/learning-content/uel/data-mining-workshops";
import {
  lessonRows,
  textbookMap,
  type TextbookSection,
} from "../packages/db/prisma/learning-content/textbook-path/model";
import { recalculateProvisionedProgress } from "./provision-course-assessments";
import { macroTwoStockIntroduction } from "./provision-macroeconomics-2";

export const textbookPaths = {
  "macroeconomics-1": [...macroMeasurement, ...macroPolicy, ...macroOutcomes],
  microeconomics: [...microFoundations, ...microModels],
  "macroeconomics-2": [
    ...macroTwoFoundations,
    ...macroTwoPolicy,
    ...macroTwoOutcomes,
  ],
  "data-mining": [...miningFoundations, ...miningModels, ...miningApplications],
  "basic-data-analysis": [...basicStatistics, ...basicModels],
};
type Path = keyof typeof textbookPaths;
type SavedModule = Awaited<ReturnType<typeof courseSequence>>[number];

function modulePlan(section: TextbookSection, module: SavedModule) {
  const id = (key: string) => `${module.id}-${key}`;
  const saved = new Map(module.sessions.map((row) => [row.id, row]));
  const intro = saved.get(id(section.introKey));
  const core = section.coreKeys.map((key) => saved.get(id(key)));
  const review = module.sessions.find(
    (row) => row.assessmentKind === "SECTION_REVIEW",
  );
  if (
    intro?.type !==
      (section.inheritedBriefAsApplication
        ? "LESSON_TEXT"
        : "LESSON_INTRODUCTION") ||
    core.some((row) => row?.type !== "LESSON_TEXT") ||
    !review
  )
    return null;

  const authored = lessonRows(section);
  const { key: practiceKey, ...practiceBody } = authored.review;
  const newIntro = section.inheritedBriefAsApplication
    ? {
        id: id("textbook-introduction-v1"),
        type: "LESSON_INTRODUCTION" as const,
        title: "Chapter introduction: textbook and concepts",
        titleVi: "Giới thiệu chương: giáo trình và các khái niệm",
        content: textbookMap(section, 0),
        contentVi: textbookMap(section, 1),
        estimatedMinutes: 4,
      }
    : null;
  const added = [
    ...(newIntro ? [newIntro] : []),
    ...authored.texts.map(({ key, after: _, ...row }) => ({
      ...row,
      id: id(key),
      type: "LESSON_TEXT" as const,
    })),
    {
      ...practiceBody,
      id: id(practiceKey),
      type: "LESSON_EXPLORATION" as const,
    },
  ];
  if (added.some((row) => saved.has(row.id))) return null;
  const addedById = new Map(added.map((row) => [row.id, row]));
  const front = [
    newIntro ? { ...newIntro, assessmentKind: null } : intro,
    ...[section.introKey, ...section.coreKeys].flatMap((key) => [
      ...(key === section.introKey ? [] : [saved.get(id(key))!]),
      ...authored.texts
        .filter((row) => row.after === key)
        .map((row) => ({
          id: id(row.key),
          type: "LESSON_TEXT" as const,
          assessmentKind: null,
        })),
    ]),
  ];
  const frontIds = new Set(front.map((row) => row.id));
  const tail = module.sessions.filter((row) => !frontIds.has(row.id));
  const practice = {
    id: id(practiceKey),
    type: "LESSON_EXPLORATION" as const,
    assessmentKind: null,
  };
  tail.splice(
    tail.findIndex((row) => row.id === review.id),
    0,
    { ...practice, order: review.order },
  );
  const sequence = [...front, ...tail].map((row, i) => ({
    ...row,
    order: i + 1,
  }));
  if (sequence.length !== saved.size + added.length)
    throw new Error(`Incomplete textbook path for ${module.id}`);
  return {
    section,
    sequence,
    saved,
    intro,
    review,
    addedById,
    required: added.filter((row) => row.type !== "LESSON_EXPLORATION"),
  };
}

function replaceStockIntroduction(courseId: Path, section: TextbookSection) {
  const key = section.moduleId.slice(courseId.length + 1);
  switch (courseId) {
    case "macroeconomics-1":
      return macroIntroduction(key as MacroChapterKey);
    case "microeconomics":
      return campusIntro(key as CampusSection);
    case "macroeconomics-2":
      return macroTwoStockIntroduction(
        key as (typeof macroTwoDraft)[number]["key"],
      );
    case "data-mining": {
      const { content, contentVi } = miningIntroduction(key as MiningSection);
      return { content, contentVi };
    }
    case "basic-data-analysis":
      return undefined;
  }
}

async function creditPassedSection(
  tx: Prisma.TransactionClient,
  courseId: string,
  reviewId: string,
  id: string,
) {
  await tx.$executeRaw`
    INSERT INTO "SessionCompletion" ("id", "userId", "sessionId", "courseId", "completedAt", "method")
    SELECT gen_random_uuid()::text, e."userId", ${id}, e."courseId",
      COALESCE(r."completedAt", e."completedAt", NOW()), 'LEGACY'::"LearnCompletionMethod"
    FROM "Enrollment" e
    LEFT JOIN "SessionCompletion" r ON r."userId" = e."userId" AND r."sessionId" = ${reviewId}
    WHERE e."courseId" = ${courseId} AND
      (r."id" IS NOT NULL OR e."completedAt" IS NOT NULL OR e."progressPercentage" = 100)
    ON CONFLICT ("userId", "sessionId") DO NOTHING
  `;
}

async function rollOutPath(tx: Prisma.TransactionClient, courseId: Path) {
  const marker = `${courseId}-textbook-path-v1`;
  if (await tx.learnProvisioning.findUnique({ where: { key: marker } }))
    return 0;
  const modules = await courseSequence(tx, courseId);
  if (!modules.length) return 0;
  if (
    (courseId === "macroeconomics-2" ||
      courseId === "data-mining" ||
      courseId === "basic-data-analysis") &&
    textbookPaths[courseId].map(({ moduleId }) => moduleId).join() !==
      modules.map(({ id }) => id).join()
  ) {
    console.warn(
      `Textbook path skipped for ${courseId}: sections differ from the released order.`,
    );
    return 0;
  }
  const plans = textbookPaths[courseId].map((section) => {
    const module = modules.find(({ id }) => id === section.moduleId);
    return module && modulePlan(section, module);
  });
  if (plans.some((plan) => !plan)) {
    console.warn(
      `Textbook path skipped for ${courseId}: a foundation or review anchor differs.`,
    );
    return 0;
  }
  const ready = plans.filter((plan) => !!plan);
  const next = new Map(
    ready.map((plan) => [plan.section.moduleId, plan.sequence]),
  );
  const before = assessmentPlacement(modules);
  const after = assessmentPlacement(
    modules.map((module) => ({
      ...module,
      sessions: next.get(module.id) ?? module.sessions,
    })),
  );
  if (
    !before ||
    !after ||
    before.midtermScope.join() !== after.midtermScope.join() ||
    before.midtermAfterSessionId !== after.midtermAfterSessionId
  ) {
    console.warn(
      `Textbook path skipped for ${courseId}: proposed additions would move the midterm.`,
    );
    return 0;
  }

  let added = 0;
  for (const plan of ready) {
    const { section, sequence, saved, intro, review, addedById, required } =
      plan;
    const stock = replaceStockIntroduction(courseId, section);
    if (stock) {
      await tx.session.updateMany({
        where: { id: intro.id, ...stock },
        data: {
          content: textbookMap(section, 0),
          contentVi: textbookMap(section, 1),
        },
      });
    }
    for (const row of sequence) {
      const entry = addedById.get(row.id);
      if (entry) {
        await tx.session.create({
          data: { ...entry, order: row.order, moduleId: section.moduleId },
        });
        added++;
      } else if (saved.get(row.id)!.order !== row.order) {
        await tx.session.update({
          where: { id: row.id },
          data: { order: row.order },
        });
      }
    }
    // Keep already passed sections and previously completed courses complete.
    for (const { id } of required) {
      await creditPassedSection(tx, courseId, review.id, id);
    }
  }
  await validateCourseAssessments(tx, courseId);
  await recalculateProvisionedProgress(tx, courseId);
  await tx.learnProvisioning.create({ data: { key: marker } });
  console.info(
    `Textbook path: ${courseId}, ${added} new sessions in ${ready.length} sections.`,
  );
  return added;
}

export async function provisionTextbookPaths(tx: Prisma.TransactionClient) {
  let added = await rollOutPath(tx, "macroeconomics-1");
  const measurement = await provisionMacroDepth(
    tx,
    "measurement-depth-v2",
    macroMeasurement,
    [macroOverviewDepth, macroDetailedMeasurement],
  );
  if (measurement) {
    await tx.session.updateMany({
      where: {
        id: `${macroOverviewDepth.moduleId}-indicators`,
        content: macroOverviewBody("indicators", 0),
        contentVi: macroOverviewBody("indicators", 1),
      },
      data: {
        content: macroIndicatorsTheory(0),
        contentVi: macroIndicatorsTheory(1),
      },
    });
    added += measurement;
  }
  const policy = await provisionMacroDepth(
    tx,
    "policy-depth-v2",
    [...macroPolicy, ...macroOutcomes],
    [...macroPolicyDepth, ...macroOutcomesDepth],
    true,
  );
  if (policy) {
    const id = macroeconomics.id;
    const intro = courseIntroductions[id];
    const oldIntro = { ...intro, coverage: macroPreviousCoverage };
    for (const [field, locale] of [
      ["description", 0],
      ["descriptionVi", 1],
    ] as const) {
      await tx.course.updateMany({
        where: {
          id,
          [field]: {
            in: [
              macroCaseFirstDescription[field],
              formatCourseIntroduction(oldIntro, locale),
            ],
          },
        },
        data: { [field]: formatCourseIntroduction(intro, locale) },
      });
    }
    added += policy;
  }
  return added + (await rollOutPath(tx, "microeconomics"));
}

export async function provisionCoreTextbookPaths(tx: Prisma.TransactionClient) {
  return (
    (await provisionTextbookPaths(tx)) +
    (await provisionBasicDataTextbookPath(tx))
  );
}

async function provisionMacroDepth(
  tx: Prisma.TransactionClient,
  revision: string,
  originals: readonly TextbookSection[],
  sections: readonly TextbookSection[],
  standaloneFirst = false,
) {
  const courseId = "macroeconomics-1";
  const previous = `${courseId}-textbook-path-v1`;
  const marker = `${courseId}-${revision}`;
  if (
    !(await tx.learnProvisioning.findUnique({ where: { key: previous } })) ||
    (await tx.learnProvisioning.findUnique({ where: { key: marker } }))
  )
    return 0;

  const modules = await courseSequence(tx, courseId);
  const plans = sections.map((section, index) => {
    const original = originals[index]!;
    const module = modules.find(({ id }) => id === section.moduleId);
    const id = (key: string) => `${section.moduleId}-${key}`;
    const saved = new Map(module?.sessions.map((row) => [row.id, row]));
    const prior = lessonRows(original);
    const authored = lessonRows(section);
    const review = module?.sessions.find(
      (row) => row.assessmentKind === "SECTION_REVIEW",
    );
    if (
      saved.get(id(section.introKey))?.type !== "LESSON_INTRODUCTION" ||
      [...original.coreKeys, ...prior.texts.map(({ key }) => key)].some(
        (key) => saved.get(id(key))?.type !== "LESSON_TEXT",
      ) ||
      saved.get(id(prior.review.key))?.type !== "LESSON_EXPLORATION" ||
      !review
    )
      return null;

    const toAdd = new Map(
      authored.texts
        .filter(({ key }) => !prior.texts.some((row) => row.key === key))
        .map(({ key, after: _, ...data }) => [id(key), data]),
    );
    if ([...toAdd.keys()].some((key) => saved.has(key))) return null;
    const anchors = [section.introKey, ...section.coreKeys];
    const standalone = (key: string) =>
      authored.texts
        .filter((row) => row.after === key)
        .map((row) => id(row.key));
    const ordered = standaloneFirst
      ? [
          id(section.introKey),
          ...anchors.flatMap(standalone),
          ...section.coreKeys.map(id),
        ]
      : anchors.flatMap((key) => [id(key), ...standalone(key)]);
    const foundationIds = new Set(ordered);
    const sequence = [
      ...ordered.map(
        (key) =>
          saved.get(key) ?? {
            id: key,
            type: "LESSON_TEXT" as const,
            assessmentKind: null,
          },
      ),
      ...module!.sessions.filter(({ id }) => !foundationIds.has(id)),
    ].map((row, i) => ({ ...row, order: i + 1 }));
    return {
      id,
      section,
      original,
      prior,
      authored,
      review,
      sequence,
      saved,
      toAdd,
    };
  });
  if (plans.some((plan) => !plan)) {
    console.warn(
      `Macro I ${revision} skipped: the previous textbook path differs.`,
    );
    return 0;
  }
  const ready = plans.filter((plan) => !!plan);
  const after = assessmentPlacement(
    modules.map((module) => ({
      ...module,
      sessions:
        ready.find(({ section }) => section.moduleId === module.id)?.sequence ??
        module.sessions,
    })),
  );
  const before = assessmentPlacement(modules);
  if (
    !before ||
    !after ||
    before.midtermScope.join() !== after.midtermScope.join() ||
    before.midtermAfterSessionId !== after.midtermAfterSessionId
  ) {
    console.warn(`Macro I ${revision} skipped: exam coverage would change.`);
    return 0;
  }

  let added = 0;
  for (const {
    id,
    section,
    original,
    prior,
    authored,
    review,
    sequence,
    saved,
    toAdd,
  } of ready) {
    await tx.session.updateMany({
      where: {
        id: id(section.introKey),
        content: textbookMap(original, 0),
        contentVi: textbookMap(original, 1),
      },
      data: {
        content: textbookMap(section, 0),
        contentVi: textbookMap(section, 1),
      },
    });
    // Some installations received the original Ch. 12 Problems link before it was removed.
    const retiredLink =
      "\n- [Ch. 12: Problems](https://openstax.org/books/principles-macroeconomics-3e/pages/12-problems)";
    const legacyPractice =
      section.moduleId === "macroeconomics-1-inflation"
        ? [
            {
              content: prior.review.content + retiredLink,
              contentVi: prior.review.contentVi + retiredLink,
            },
          ]
        : [];
    await tx.session.updateMany({
      where: {
        id: id(prior.review.key),
        OR: [
          { content: prior.review.content, contentVi: prior.review.contentVi },
          ...legacyPractice,
        ],
      },
      data: {
        content: authored.review.content,
        contentVi: authored.review.contentVi,
        estimatedMinutes: 20,
      },
    });
    for (const row of sequence) {
      const entry = toAdd.get(row.id);
      if (entry) {
        await tx.session.create({
          data: {
            ...entry,
            id: row.id,
            order: row.order,
            moduleId: section.moduleId,
            type: row.type,
          },
        });
        await creditPassedSection(tx, courseId, review.id, row.id);
        added++;
      } else if (saved.get(row.id)!.order !== row.order) {
        await tx.session.update({
          where: { id: row.id },
          data: { order: row.order },
        });
      }
    }
  }
  await validateCourseAssessments(tx, courseId);
  await recalculateProvisionedProgress(tx, courseId);
  await tx.learnProvisioning.create({ data: { key: marker } });
  console.info(
    `Macro I ${revision}: ${added} new theory readings and ${sections.length} expanded chapter practice sets.`,
  );
  return added;
}

export function provisionMacroTwoTextbookPath(tx: Prisma.TransactionClient) {
  return rollOutPath(tx, "macroeconomics-2");
}

export function provisionDataMiningTextbookPath(tx: Prisma.TransactionClient) {
  return rollOutPath(tx, "data-mining");
}

export function provisionBasicDataTextbookPath(tx: Prisma.TransactionClient) {
  return rollOutPath(tx, "basic-data-analysis");
}
