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
import { microTextbookDepth } from "../packages/db/prisma/learning-content/textbook-path/micro-depth";
import { miningFoundations } from "../packages/db/prisma/learning-content/textbook-path/mining-foundations";
import { miningModels } from "../packages/db/prisma/learning-content/textbook-path/mining-models";
import { miningApplications } from "../packages/db/prisma/learning-content/textbook-path/mining-applications";
import { basicStatistics } from "../packages/db/prisma/learning-content/textbook-path/basic-data-statistics";
import { basicModels } from "../packages/db/prisma/learning-content/textbook-path/basic-data-models";
import { businessDraft } from "../packages/db/prisma/learning-content/business-analysis";
import { businessTextbookFoundations } from "../packages/db/prisma/learning-content/business-analysis/textbook-foundations";
import { businessTextbookDelivery } from "../packages/db/prisma/learning-content/business-analysis/textbook-delivery";
import { businessTextbookValidation } from "../packages/db/prisma/learning-content/business-analysis/textbook-validation";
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
import { lessonContentFingerprint } from "./lesson-content-fingerprint";
import { macroTwoStockIntroduction } from "./provision-macroeconomics-2";

export const businessTextbookPath = [
  ...businessTextbookFoundations,
  ...businessTextbookDelivery,
  ...businessTextbookValidation,
];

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
  "business-analysis": businessTextbookPath,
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
    section.moduleId.startsWith("business-analysis-") &&
    module.sessions[0]?.id !== intro?.id
  )
    return null;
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
    case "business-analysis":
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
      courseId === "basic-data-analysis" ||
      courseId === "business-analysis") &&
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
    if (courseId === "business-analysis") {
      const previous = businessDraft.find(
        ({ key }) => section.moduleId === courseId + "-" + key,
      )?.lessons[0];
      const chapter = businessTextbookPath.find(
        ({ moduleId }) => moduleId === section.moduleId,
      );
      if (!previous || previous.key !== "introduction" || !chapter)
        throw new Error("Missing Business Analysis chapter introduction.");
      for (const [title, content, lang] of [
        ["title", "content", 0],
        ["titleVi", "contentVi", 1],
      ] as const)
        await tx.session.updateMany({
          where: {
            id: intro.id,
            [title]: previous[title],
            [content]: previous[content],
          },
          data: {
            [title]: chapter.introTitle[lang],
            [content]: textbookMap(chapter, lang),
          },
        });
    } else if (stock) {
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
    const intro = courseIntroductions["macroeconomics-1"];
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
    (await provisionMicroTextbookDepth(tx)) +
    (await provisionBasicDataTextbookPath(tx))
  );
}

const microPracticeHashes: Readonly<Record<string, string>> = {
  "microeconomics-foundations":
    "238119d9c3eca2774e540460d2987c8316b05773083738f37666a314e82994fd",
  "microeconomics-markets":
    "54e124cf9613b1742c06674c37290d62e6a9def2e858e4ecb8ccae6bf6954a5a",
  "microeconomics-consumer":
    "b0b1658b81157a6cbed812eb0796cb070a08443fca7ecba0f118e160b8a1793e",
  "microeconomics-production":
    "f0acb422c7a40e43ccab7b355d5458540ef8d389e2abbcc16cb0bbeb8fbb1d77",
  "microeconomics-costs":
    "ab99bfaf3ba9193b816c8688fc4d52e773a0c87c0542dc6a17f672712a16ea96",
  "microeconomics-competition":
    "44bb1bde4771382accc2650f7ea3654da4e44e9d7f7f36c2d844f5905da4a740",
  "microeconomics-monopoly":
    "051c9063306bd4e923526f9dd977a36b912b54271540b78f8ed22bbc44d680fe",
  "microeconomics-imperfect":
    "8b8cd6b755bb49733ea99d7f194daf3c0b61f031923b942eda01f1f972eb11f9",
  "microeconomics-factors":
    "4fd5ccd1395b0e4ef2f244325e743d38cd2c86ec24adc3deed6ea30390a86e70",
  "microeconomics-review":
    "2e7e7981c6e81fc9da7a1d54da00b18c95a84d9be7b279b856f0da2c268b2dfe",
};

export async function provisionMicroTextbookDepth(
  tx: Prisma.TransactionClient,
) {
  const courseId = "microeconomics";
  const marker = `${courseId}-textbook-depth-v2`;
  if (
    !(await tx.learnProvisioning.findUnique({
      where: { key: `${courseId}-textbook-path-v1` },
    })) ||
    (await tx.learnProvisioning.findUnique({ where: { key: marker } }))
  )
    return 0;

  const modules = await courseSequence(tx, courseId);
  if (
    modules.map(({ id }) => id).join() !==
    microTextbookDepth.map(({ next }) => next.moduleId).join()
  )
    return 0;
  const drills = await tx.session.findMany({
    where: {
      id: { in: modules.map(({ id }) => id + "-new-calculation-practice") },
      type: "LESSON_WORKSHOP",
      assessmentKind: null,
      learnExercise: null,
    },
    select: {
      moduleId: true,
      id: true,
      content: true,
      contentVi: true,
      title: true,
      titleVi: true,
      estimatedMinutes: true,
      completionCheck: true,
    },
  });
  const plans = microTextbookDepth.map(({ previous, next }, index) => {
    const module = modules[index]!;
    const id = (key: string) => `${module.id}-${key}`;
    const saved = new Map(module.sessions.map((row) => [row.id, row]));
    const prior = lessonRows(previous);
    const authored = lessonRows(next);
    const intro = saved.get(id(next.introKey));
    const practice = saved.get(id(prior.review.key));
    const review = module.sessions.find(
      ({ assessmentKind }) => assessmentKind === "SECTION_REVIEW",
    );
    if (
      intro?.type !== "LESSON_INTRODUCTION" ||
      practice?.type !== "LESSON_EXPLORATION" ||
      !review ||
      prior.texts.some(({ key }) => saved.get(id(key))?.type !== "LESSON_TEXT")
    )
      return null;
    const newReadings = new Map(
      authored.texts
        .filter(({ key }) => !prior.texts.some((row) => row.key === key))
        .map(({ key, after: _, ...data }) => [id(key), data]),
    );
    if ([...newReadings.keys()].some((key) => saved.has(key))) return null;
    const theory = authored.texts.map(
      ({ key }) =>
        saved.get(id(key)) ?? {
          id: id(key),
          type: "LESSON_TEXT" as const,
          assessmentKind: null,
        },
    );
    const draft = drills.find(
      (row) => row.id === id("new-calculation-practice"),
    );
    const optionalDrill =
      draft &&
      lessonContentFingerprint(draft) === microPracticeHashes[module.id]
        ? draft
        : undefined;
    const anchored = new Set([
      intro.id,
      practice.id,
      ...theory.map(({ id }) => id),
    ]);
    const tail = module.sessions.filter(({ id }) => !anchored.has(id));
    tail.splice(
      tail.findIndex(({ id }) => id === review.id),
      0,
      practice,
    );
    const sequence = [intro, ...theory, ...tail].map((row, index) => ({
      ...row,
      ...(row.id === optionalDrill?.id && {
        type: "LESSON_EXPLORATION" as const,
      }),
      order: index + 1,
    }));
    return {
      module,
      previous,
      next,
      intro,
      practice,
      review,
      prior,
      authored,
      sequence,
      saved,
      newReadings,
      optionalDrill,
    };
  });
  const ready = plans.filter((plan) => plan !== null);
  if (ready.length !== modules.length) return 0;
  const before = assessmentPlacement(modules);
  const after = assessmentPlacement(
    ready.map(({ module, sequence }) => ({ ...module, sessions: sequence })),
  );
  if (
    !before ||
    !after ||
    before.midtermScope.join() !== after.midtermScope.join()
  ) {
    console.warn(
      "Microeconomics textbook depth skipped: exam coverage would change.",
    );
    return 0;
  }

  let added = 0;
  for (const {
    module,
    previous,
    next,
    intro,
    practice,
    review,
    prior,
    authored,
    sequence,
    saved,
    newReadings,
    optionalDrill,
  } of ready) {
    await tx.session.updateMany({
      where: {
        id: intro.id,
        content: textbookMap(previous, 0),
        contentVi: textbookMap(previous, 1),
      },
      data: { content: textbookMap(next, 0), contentVi: textbookMap(next, 1) },
    });
    await tx.session.updateMany({
      where: {
        id: practice.id,
        content: prior.review.content,
        contentVi: prior.review.contentVi,
      },
      data: {
        content: authored.review.content,
        contentVi: authored.review.contentVi,
        estimatedMinutes: 22,
      },
    });
    if (optionalDrill) {
      // Change the required path, not the material, its quick check, or saved work.
      const { completionCheck, ...drill } = optionalDrill;
      await tx.session.updateMany({
        where: {
          ...drill,
          type: "LESSON_WORKSHOP",
          ...(completionCheck !== null && {
            completionCheck: { equals: completionCheck },
          }),
        },
        data: { type: "LESSON_EXPLORATION" },
      });
    }
    for (const { id, type, order } of sequence) {
      const reading = newReadings.get(id);
      if (reading) {
        await tx.session.create({
          data: { ...reading, id, moduleId: module.id, type, order },
        });
        await creditPassedSection(tx, courseId, review.id, id);
        added++;
      } else if (saved.get(id)!.order !== order) {
        await tx.session.update({ where: { id }, data: { order } });
      }
    }
  }
  const intro = courseIntroductions.microeconomics;
  const revised = {
    ...intro,
    coverage: [
      "Follow the selected chapters of OpenStax Principles of Microeconomics 3e, beginning with economic models, scarcity and choice. Read the foundations of supply and demand before elasticity, then study consumers, production and costs, market structures, factor markets and external costs. Every section teaches concepts and assumptions before worked applications. Finish with untimed chapter practice and explained solutions before each graded review.",
      "Khóa học đi theo các chương được chọn trong giáo trình Principles of Microeconomics 3e của OpenStax, bắt đầu từ mô hình kinh tế, khan hiếm và lựa chọn. Học cung cầu trước độ co giãn, rồi đến hành vi người tiêu dùng, sản xuất và chi phí, cấu trúc thị trường, thị trường yếu tố và chi phí ngoại tác. Mỗi phần trình bày khái niệm và giả định trước khi vận dụng. Cuối mỗi phần có bài luyện tập không giới hạn thời gian, kèm lời giải, trước bài ôn tập tính điểm.",
    ] as const,
  };
  for (const [field, lang] of [
    ["description", 0],
    ["descriptionVi", 1],
  ] as const)
    await tx.course.updateMany({
      where: { id: courseId, [field]: formatCourseIntroduction(intro, lang) },
      data: { [field]: formatCourseIntroduction(revised, lang) },
    });
  await validateCourseAssessments(tx, courseId);
  await recalculateProvisionedProgress(tx, courseId);
  await tx.learnProvisioning.create({ data: { key: marker } });
  console.info(
    `Microeconomics textbook depth: ${added} theory readings and ${ready.length} chapter practice sets.`,
  );
  return added;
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

export async function provisionBusinessAnalysisTextbookPath(
  tx: Prisma.TransactionClient,
) {
  const courseId = "business-analysis";
  if (
    !(await tx.learnProvisioning.findUnique({
      where: { key: courseId + "-release-v1" },
    }))
  )
    return 0;
  const course = await tx.course.findUnique({
    where: { id: courseId },
    select: { isPublished: true },
  });
  return course?.isPublished ? rollOutPath(tx, courseId) : 0;
}
