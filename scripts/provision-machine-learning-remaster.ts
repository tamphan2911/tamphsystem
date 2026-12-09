import { isDeepStrictEqual } from "node:util";
import { Prisma } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import { buildBank } from "../packages/db/prisma/learning-content/uel/bank";
import { structuredReading } from "../packages/db/prisma/learning-content/structured-readings";
import { buildUelCourse } from "../packages/db/prisma/learning-content/uel";
import { machineLearningModules } from "../packages/db/prisma/learning-content/uel/machine-learning";
import {
  machineLearningCourseId as courseId,
  modelCaseWork,
  modelSectionIntro,
  type ModelCaseKey,
} from "../packages/db/prisma/learning-content/uel/machine-learning-remaster";
import { machineLearningBank } from "../packages/db/prisma/learning-content/uel/machine-learning-remaster-bank";
import { mlSynthesis } from "../packages/db/prisma/learning-content/uel/machine-learning-synthesis";
import { naturalMachineLearningVietnamese } from "../packages/db/prisma/learning-content/uel/machine-learning-wording";
import { recalculateProvisionedProgress } from "./provision-course-assessments";

const rollout = "machine-learning-textbook-code-v1";
const json = (value: unknown) => value as Prisma.InputJsonValue;

export async function provisionMachineLearningRemaster(
  tx: Prisma.TransactionClient,
) {
  if (await tx.learnProvisioning.findUnique({ where: { key: rollout } }))
    return;
  const saved = await tx.module.findMany({
    where: { courseId },
    orderBy: [{ order: "asc" }, { id: "asc" }],
    include: {
      sessions: {
        orderBy: [{ order: "asc" }, { id: "asc" }],
        include: { learnExercise: true, learnBank: { select: { id: true } } },
      },
    },
  });
  if (!saved.length) return;
  const { modules } = buildUelCourse(courseId, machineLearningModules);
  const stockIds = new Set(modules.map(({ id }) => id));
  if (
    saved.length !== modules.length ||
    saved.some(({ id }) => !stockIds.has(id))
  ) {
    console.warn(
      "Machine Learning remaster skipped: instructor module structure differs.",
    );
    return;
  }

  for (const section of saved) {
    const stock = modules.find(({ id }) => id === section.id)!;
    const moduleKey = stock.material.key as ModelCaseKey;
    const initial = stock.sessions.find(
      ({ key }) => key === `${moduleKey}-brief`,
    )!;
    const oldCode = stock.sessions.find(
      ({ type }) => type === "EXERCISE_CODING",
    )!;
    const lessonKey = `${section.id}-model-case-v1`;
    const { worked, submit } = modelCaseWork(moduleKey);
    const structured = structuredReading(
      {
        id: `${section.id}-${initial.key}`,
        title: initial.title,
        content: initial.content,
        contentVi: initial.contentVi,
        module: {
          id: section.id,
          order: section.order,
          course: { id: courseId, title: "Machine Learning" },
        },
      },
      `${section.id}-${initial.key}`,
    );
    let order = 0;
    let hasWorked = false;
    for (const session of section.sessions) {
      const id = session.id;
      const isStockKey = (key: string) =>
        id === `${section.id}-${key}` || id === `${courseId}-${key}`;
      const patch: Prisma.SessionUpdateInput = {};
      const originalLesson = stock.sessions.find(({ key }) => isStockKey(key));
      if (originalLesson) {
        const structuredBody = structuredReading(
          {
            id: session.id,
            title: originalLesson.title,
            content: originalLesson.content,
            contentVi: originalLesson.contentVi,
            module: {
              id: section.id,
              order: section.order,
              course: { id: courseId, title: "Machine Learning" },
            },
          },
          session.id,
        );
        if (
          session.contentVi === originalLesson.contentVi ||
          (structuredBody && session.contentVi === structuredBody[1])
        ) {
          const next = naturalMachineLearningVietnamese(session.contentVi);
          if (next !== session.contentVi) patch.contentVi = next;
        }
        if (session.titleVi === originalLesson.titleVi) {
          const next = naturalMachineLearningVietnamese(session.titleVi);
          if (next !== session.titleVi) patch.titleVi = next;
        }
      }
      if (
        isStockKey(initial.key) &&
        ((session.content === initial.content &&
          session.contentVi === initial.contentVi) ||
          (structured &&
            session.content === structured[0] &&
            session.contentVi === structured[1]))
      ) {
        Object.assign(patch, modelSectionIntro(moduleKey), {
          completionCheck: Prisma.DbNull,
        });
      }
      if (!hasWorked && (isStockKey(oldCode.key) || session.assessmentKind)) {
        await tx.session.create({
          data: {
            ...worked,
            id: lessonKey,
            moduleId: section.id,
            order: ++order,
          },
        });
        hasWorked = true;
        const isStock =
          isStockKey(oldCode.key) &&
          "initialCode" in oldCode &&
          oldCode.initialCode === session.initialCode &&
          oldCode.content === session.content &&
          oldCode.contentVi === session.contentVi &&
          Array.isArray(session.completionTests) &&
          "completionTests" in oldCode &&
          isDeepStrictEqual(
            session.completionTests.map((value) =>
              value && typeof value === "object" && !Array.isArray(value)
                ? [value.input, value.expectedOutput]
                : value,
            ),
            oldCode.completionTests?.map(({ input, expectedOutput }) => [
              input,
              expectedOutput,
            ]),
          );
        if (isStock) Object.assign(patch, submit);
        else {
          await tx.session.create({
            data: {
              ...submit,
              id: `${section.id}-model-submission-v1`,
              moduleId: section.id,
              type: "EXERCISE_CODING",
              codingLanguage: "python",
              order: ++order,
            },
          });
        }
      }
      if (
        moduleKey === "ensembles" &&
        session.assessmentKind === "SECTION_REVIEW"
      ) {
        await tx.session.create({
          data: {
            ...mlSynthesis,
            id: `${section.id}-synthesis-v1`,
            moduleId: section.id,
            order: ++order,
          },
        });
      }
      await tx.session.update({
        where: { id },
        data: { ...patch, order: ++order },
      });

      if (
        !session.assessmentKind ||
        !session.learnExercise ||
        !session.learnBank
      )
        continue;
      const scope =
        session.assessmentKind === "SECTION_REVIEW"
          ? [stock]
          : session.assessmentKind === "FINAL"
            ? modules
            : modules.slice(0, modules.indexOf(stock) + 1);
      const old = buildBank(id, scope, session.assessmentKind);
      // JSONB can reorder property keys. The blueprint's actual fields and order
      // are what matter, not the order in which each object was serialized.
      if (!isDeepStrictEqual(session.learnExercise.blueprint, old.blueprint)) {
        console.warn(`Machine Learning remaster kept custom assessment: ${id}`);
        continue;
      }
      const { questions, blueprint } = machineLearningBank(id, old.blueprint);
      await tx.learnBankQuestion.createMany({
        data: questions.map(({ definition, definitionVi, ...question }) => ({
          ...question,
          bankId: session.learnBank!.id,
          definition: json(definition),
          definitionVi: json(definitionVi),
        })),
      });
      await tx.learnBankQuestion.updateMany({
        where: {
          bankId: session.learnBank.id,
          id: { in: old.questions.map(({ id }) => id) },
        },
        data: { poolKey: "machine-learning-previous" },
      });
      await tx.learnExercise.update({
        where: { id: session.learnExercise.id },
        data: { blueprint },
      });
      const instructions = {
        en: "Read the Python snippets and diagnose which rule is implemented or broken. Submit your own code in the section coding exercise; there are no typed numerical answers in this assessment.",
        vi: "Đọc đoạn mã Python, xác định quy tắc nào được áp dụng đúng hoặc sai. Bạn nộp mã ở bài lập trình của chương; bài kiểm tra này không yêu cầu nhập đáp số.",
      };
      await tx.session.update({
        where: { id },
        data: {
          content: [instructions.en, session.content]
            .filter(Boolean)
            .join("\n\n"),
          contentVi: [instructions.vi, session.contentVi]
            .filter(Boolean)
            .join("\n\n"),
        },
      });
    }
  }
  await validateCourseAssessments(tx, courseId);
  await recalculateProvisionedProgress(tx, courseId);
  await tx.learnProvisioning.create({ data: { key: rollout } });
}
