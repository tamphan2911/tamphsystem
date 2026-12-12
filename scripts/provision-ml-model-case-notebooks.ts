import { Prisma } from "@prisma/client";
import {
  addModelCaseNotebook,
  machineLearningCourseId,
  modelSectionKeys,
} from "../packages/db/prisma/learning-content/uel/machine-learning-remaster";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

const stock = {
  learning: "cfad92ca0dcd7cefd958478f6f4bf400df57549f986d5cae67c49d806d3a6f10",
  linear: "a0613c2bbb00d9b61f0a45e28cbab4815aaf086684f87b2f1092d00d15135966",
  logistic: "d61fefe9f202ecca8c4bd6ef20997c7a272f7eece33ff18c24079505d4bc5d78",
  neighbors: "42d8f47ac16bb64acd9179a28e8929e8a06c5fa7221d5c51fe40722123a735d4",
  bayes: "1a2117a81bf542dfe55a2d2aef330728a08fef6d0f5af8cba7f3d48706a37431",
  svm: "b90989e6ebd22731cc2b8673140a6c338441ddd789cb30733ee41778cf728dc9",
  trees: "d7b5b591b2a3d680c4054fd249cb4f97b86e90dd8c8634a0bfc3e6154e537605",
  ensembles: "055d9539104976cc4e71ec39a72f850356e09b4d574e1ba3f3d994bdd2c4a220",
};

export async function provisionMlModelCaseNotebooks(
  tx: Prisma.TransactionClient,
) {
  const scope = {
    type: "LESSON_TEXT",
    assessmentKind: null,
    module: { course: { id: machineLearningCourseId, isPublished: true } },
  } as const;
  const plans = new Map(
    modelSectionKeys.map((key) => [
      `${machineLearningCourseId}-${key}-model-case-v1`,
      key,
    ]),
  );
  const rows = await tx.session.findMany({
    where: { ...scope, id: { in: [...plans.keys()] } },
    select: {
      id: true,
      moduleId: true,
      title: true,
      titleVi: true,
      estimatedMinutes: true,
      content: true,
      contentVi: true,
      completionCheck: true,
    },
  });
  let revised = 0;
  for (const { completionCheck, ...row } of rows) {
    const key = plans.get(row.id);
    if (
      !key ||
      !row.content ||
      !row.contentVi ||
      lessonContentFingerprint({ ...row, completionCheck }) !== stock[key]
    )
      continue;
    const content = addModelCaseNotebook(row.content, key, 0);
    const contentVi = addModelCaseNotebook(row.contentVi, key, 1);
    if (content === row.content || contentVi === row.contentVi) continue;
    const result = await tx.session.updateMany({
      where: {
        ...scope,
        ...row,
        completionCheck: {
          equals: completionCheck === null ? Prisma.AnyNull : completionCheck,
        },
      },
      data: { content, contentVi },
    });
    revised += result.count;
  }
  return revised;
}
