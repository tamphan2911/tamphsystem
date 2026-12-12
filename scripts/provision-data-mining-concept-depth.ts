import { Prisma } from "@prisma/client";
import {
  deepenMiningConcept,
  miningConceptDepth,
} from "../packages/db/prisma/learning-content/uel/data-mining-concept-depth";
import { miningDiagnosticsDepth } from "../packages/db/prisma/learning-content/uel/data-mining-diagnostics-depth";
import { miningMethodDepth } from "../packages/db/prisma/learning-content/uel/data-mining-method-depth";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

const courseId = "data-mining";
const earlierNeighborhood =
  "dc2502b7b541a3b495e2e8265bf96161cf5e6325fee38cc2085edbc5d562c2b9";
export const miningDepthTargets = {
  ...miningConceptDepth,
  ...miningMethodDepth,
  ...miningDiagnosticsDepth,
};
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
  "preparation-scale-concept":
    "3b73980a24797c06b9321c257f32b6b2cddfc529995eca2c7bf6f75b00a8b6d8",
  "preparation-ordered-transform-concept":
    "82962ff7cd22c717d7185af2ba4081ab4e367f89d588973e103a7f99d74096bd",
  "visualization-time-plots-concept":
    "dd88b810599432bc28284a74e8ad383501519d44b028da915ce9fb8279ab1c9a",
  "visualization-encoding-concept":
    "b38746f92efeb298f5a9dddd10da7ca49fcd67477679056746eee961dc00b367",
  "features-wrappers-concept":
    "ec54d94d290c78f94d0411be444eaf4679e66b7ec10c19521d6c7d9850be7492",
  "features-holdout-concept":
    "c311c48d642dca09501fe556f8165297ecaf277f28986d09b24671ece7ab38fe",
  "generalization-curve-concept":
    "6f98ad17b84b10ead08faa5e52d974de53f7c68fa13883d040ef219ec6a6ce64",
  "evaluation-comparison-concept":
    "aa17daa6a6e35156f0c76b736c66dd4af486cec04acdb812282f32c1afa0b79e",
  "text-text-evaluation-concept":
    "5f8514858847adc1ef5c8251e2e148dbcbbf55627da6dba22e62581470b9c84e",
  "similarity-distance-concept":
    "5ee224daa7a7ad1d4748ce87bb9a8afba81f16ff3989a09b68188c9901314c7e",
  "similarity-hierarchy-concept":
    "6c8dcf9b362c566f704a623121a077cd7c22c2dc1759607aa66d79a0a5b53e93",
  "evaluation-regression-concept":
    "a28a6dd6696817d4f821e1d0adc1ddac474efd2f22869874e6988bee60567e36",
  "web-permission-concept":
    "9748f725523bf7bd6ba387698728f303c3149cb4555b8e6a1603769f648d744b",
  "web-provenance-concept":
    "882184338e7cd4b8e913109c4c0e89da7f6c60fa2b47004a1413a05c96cafaf9",
  "text-corpus-concept":
    "b2db0102ccf541a29a850738f5d6661ac28622ec9fc4c8adaf9bc7e795c0dbec",
  "workflow-decision-concept":
    "43aa97468de8f2168fd1cbbf217cd46a14cecf5671be72f3ece56c932a57e7fe",
  "generalization-errors-concept":
    "e3082b612b9377ffd7aaa67ceaf77f53e7e63a5fbda71299c9cad060ece8b75a",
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
    const expansion = miningDepthTargets[key];
    const fingerprint = lessonContentFingerprint({ ...row, completionCheck });
    if (
      !expansion ||
      !row.content ||
      !row.contentVi ||
      (fingerprint !== stock[key] &&
        !(
          key === "similarity-neighborhood-concept" &&
          fingerprint === earlierNeighborhood
        ))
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
