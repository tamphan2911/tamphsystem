import { Prisma } from "@prisma/client";
import {
  deepenMiningConcept,
  miningConceptDepth,
} from "../packages/db/prisma/learning-content/uel/data-mining-concept-depth";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

const courseId = "data-mining";
const stock: Readonly<Record<string, string>> = {
  "workflow-cutoff-concept":
    "cd9229d7b86f356db371a4f42b8f9abbb121c4b618a34d2b7536e4ea73c842cb",
  "workflow-evidence-concept":
    "f20bb4ffb115198b0570d7a9d7875718a56c3c4934f32cfa785013394a0013c7",
  "preparation-types-concept":
    "55606a31f2c7130c306f1beed097586d15094720212999ac42e93664ae8e3a2b",
  "visualization-distribution-concept":
    "75cd420b2e059c0aad7774a38575049ef74c8b21d04fc3e314980f843350fa71",
  "features-filters-concept":
    "23ec571948b1b4b1b9730781d4b4ff79646d32b9493fda0d919fab7b88e373e9",
  "generalization-regularize-concept":
    "c00d99678dad8f83c05ca3cbcc26688beefc640dee3465b1a53a6a31b4c1de5b",
  "evaluation-matrix-concept":
    "cb69499ceceeea5951c7e33dcbdee0500e4ba4a387a82e1124e4105c8216b0bd",
  "web-event-concept":
    "84f17ef6e752f3b0f654029cb7268d9e6401941a7f955ccef79af3ff328fb2c1",
  "text-tokens-concept":
    "f77aa47a496fca6c038a215ab4e6950c16afacfa475b2d82226ade35b2352b98",
  "similarity-neighborhood-concept":
    "fe7f49c048c8542c3abd5fd7c853096c36f8b55ec63a66bc8a2fbff4e24efdff",
};

export async function provisionDataMiningConceptDepth(
  tx: Prisma.TransactionClient,
) {
  if (
    !(await tx.learnProvisioning.findUnique({
      where: { key: "data-mining-textbook-path-v1" },
    }))
  )
    return 0;
  const scope = {
    module: { course: { id: courseId, isPublished: true } },
    type: "LESSON_TEXT",
    assessmentKind: null,
  } as const;
  const rows = await tx.session.findMany({
    where: {
      ...scope,
      id: { in: Object.keys(stock).map((key) => `${courseId}-${key}`) },
    },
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
  let changed = 0;
  for (const { completionCheck, ...row } of rows) {
    const key = row.id.slice(courseId.length + 1);
    const expansion = miningConceptDepth[key];
    if (
      !expansion ||
      !row.content ||
      !row.contentVi ||
      lessonContentFingerprint({ ...row, completionCheck }) !== stock[key]
    )
      continue;
    const { count } = await tx.session.updateMany({
      where: {
        ...scope,
        ...row,
        completionCheck: {
          equals: completionCheck === null ? Prisma.AnyNull : completionCheck,
        },
      },
      data: {
        content: deepenMiningConcept(row.content, expansion, 0),
        contentVi: deepenMiningConcept(row.contentVi, expansion, 1),
      },
    });
    changed += count;
  }
  return changed;
}
