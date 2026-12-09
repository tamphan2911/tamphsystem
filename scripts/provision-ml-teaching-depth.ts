import { Prisma } from "@prisma/client";
import { mlInheritedUpdates } from "../packages/db/prisma/learning-content/uel/ml-inherited";
import classifiersStock from "../packages/db/prisma/learning-content/uel/ml-inherited-classifiers-stock.json";
import modelsStock from "../packages/db/prisma/learning-content/uel/ml-inherited-models-stock.json";
import regressionStock from "../packages/db/prisma/learning-content/uel/ml-inherited-regression-stock.json";
import inheritedStock from "../packages/db/prisma/learning-content/uel/ml-inherited-stock.json";
import { modelCaseWork } from "../packages/db/prisma/learning-content/uel/machine-learning-remaster";
import { mlMemoUpdates } from "../packages/db/prisma/learning-content/uel/ml-section-memos";
import studioStock from "../packages/db/prisma/learning-content/uel/ml-studio-stock.json";
import { mlWalkthroughUpdates } from "../packages/db/prisma/learning-content/uel/ml-walkthroughs";
import { mlTeachingUpdates } from "../packages/db/prisma/learning-content/uel/ml-teaching";
import fingerprints from "../packages/db/prisma/learning-content/uel/ml-teaching-stock.json";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

export async function provisionMlTeachingDepth(tx: Prisma.TransactionClient) {
  const inherited = mlInheritedUpdates();
  const teaching = mlTeachingUpdates();
  await reviseStock(
    tx,
    "machine-learning-instruction-workbooks-v2",
    fingerprints,
    teaching,
  );
  await reviseStock(
    tx,
    "machine-learning-inherited-learning-v1",
    inheritedStock,
    inherited,
  );
  const generalizationId = "machine-learning-learning-generalization-concept";
  await reviseStock(
    tx,
    "machine-learning-generalization-reading-v1",
    {
      [generalizationId]:
        "347076bb1e7025f6b1aaef7c02c9d67e40c6c5b8577ba0380d82b3b070e534d4",
    },
    inherited.filter(({ id }) => id === generalizationId),
  );
  await reviseStock(
    tx,
    "machine-learning-inherited-regression-v1",
    regressionStock,
    [...mlInheritedUpdates("linear"), ...mlInheritedUpdates("logistic")],
  );
  await reviseStock(
    tx,
    "machine-learning-inherited-classifiers-v1",
    classifiersStock,
    [...mlInheritedUpdates("neighbors"), ...mlInheritedUpdates("bayes")],
  );
  await reviseStock(tx, "machine-learning-inherited-models-v1", modelsStock, [
    ...mlInheritedUpdates("svm"),
    ...mlInheritedUpdates("trees"),
    ...mlInheritedUpdates("ensembles"),
  ]);
  const bayesConcept = "machine-learning-bayes-bayes-rule-concept";
  const bayesCase = "machine-learning-bayes-model-case-v1";
  const { type: _type, ...worked } = modelCaseWork("bayes").worked;
  await reviseStock(
    tx,
    "machine-learning-bayes-reading-audit-v1",
    {
      [bayesConcept]:
        "2953047ac55fa2e1bb88519f4dc15561c0d6e5e9fd2ed9d282a2542eed244345",
      [bayesCase]:
        "54b4aa897c555b052983214669c31997966680429b19f985e164871d7eb3eb22",
    },
    [
      ...teaching.filter(({ id }) => id === bayesConcept),
      { id: bayesCase, ...worked },
    ],
  );
  await reviseStock(
    tx,
    "machine-learning-studio-evidence-v1",
    studioStock,
    [...mlMemoUpdates(), ...mlWalkthroughUpdates()],
    true,
  );
}

async function reviseStock(
  tx: Prisma.TransactionClient,
  marker: string,
  baseline: Readonly<Record<string, string>>,
  plans: Array<{
    id: string;
    content: string;
    contentVi: string;
    title?: string;
    titleVi?: string;
    estimatedMinutes: number;
    completionCheck?: Prisma.InputJsonValue;
  }>,
  keepUnspecifiedCheck = false,
) {
  if (await tx.learnProvisioning.findUnique({ where: { key: marker } })) return;
  const saved = await tx.session.findMany({
    where: {
      id: { in: plans.map(({ id }) => id) },
      module: { courseId: "machine-learning" },
    },
    select: {
      id: true,
      title: true,
      titleVi: true,
      content: true,
      contentVi: true,
      estimatedMinutes: true,
      completionCheck: true,
    },
  });
  if (!saved.length) return;
  const rows = new Map(saved.map((row) => [row.id, row]));
  let changed = 0;
  for (const { id, completionCheck, ...data } of plans) {
    const row = rows.get(id);
    if (!row || lessonContentFingerprint(row) !== baseline[id]) continue;
    await tx.session.update({
      where: { id },
      data: {
        ...data,
        completionCheck:
          completionCheck ?? (keepUnspecifiedCheck ? undefined : Prisma.DbNull),
      },
    });
    changed++;
  }
  console.info(
    "Machine Learning teaching revision: " +
      changed +
      "/" +
      plans.length +
      " stock lessons rewritten.",
  );
  await tx.learnProvisioning.create({ data: { key: marker } });
}
