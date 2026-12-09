import { Prisma } from "@prisma/client";
import { isDeepStrictEqual } from "node:util";
import {
  assessmentPlacement,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { buildBank } from "../packages/db/prisma/learning-content/uel/bank";
import { dataMiningModules } from "../packages/db/prisma/learning-content/uel/data-mining";
import { dataMiningBank } from "../packages/db/prisma/learning-content/uel/data-mining-bank";
import { miningEvidenceQuestion } from "../packages/db/prisma/learning-content/uel/data-mining-evidence-questions";
import { buildUelCourse } from "../packages/db/prisma/learning-content/uel";
import {
  miningTeachingExtensionUpdates,
  miningTeachingUpdates,
} from "../packages/db/prisma/learning-content/uel/data-mining-teaching";
import fingerprints from "../packages/db/prisma/learning-content/uel/data-mining-teaching-stock.json";
import extensionFingerprints from "../packages/db/prisma/learning-content/uel/data-mining-teaching-extension-stock.json";
import inheritedFingerprints from "../packages/db/prisma/learning-content/uel/data-mining-inherited-stock.json";
import memoFingerprints from "../packages/db/prisma/learning-content/uel/data-mining-decision-memos-stock.json";
import { miningDecisionMemoUpdates } from "../packages/db/prisma/learning-content/uel/data-mining-decision-memos";
import { miningInheritedUpdates } from "../packages/db/prisma/learning-content/uel/data-mining-inherited";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

const marker = "data-mining-spreadsheet-weka-teaching-v2";
const baseline: Readonly<Record<string, string>> = fingerprints;

export async function provisionDataMiningTeaching(
  tx: Prisma.TransactionClient,
) {
  await updateStock(tx, marker, baseline, miningTeachingUpdates());
  await updateStock(
    tx,
    "data-mining-spreadsheet-weka-teaching-v3",
    extensionFingerprints,
    miningTeachingExtensionUpdates(),
  );
  await updateEvidenceQuestions(tx);
  await updateStock(
    tx,
    "data-mining-inherited-casework-v1",
    inheritedFingerprints,
    miningInheritedUpdates(),
  );
  await updateStock(
    tx,
    "data-mining-decision-memos-v1",
    memoFingerprints,
    miningDecisionMemoUpdates(),
  );
}

async function updateEvidenceQuestions(tx: Prisma.TransactionClient) {
  const marker = "data-mining-evidence-questions-v1";
  if (await tx.learnProvisioning.findUnique({ where: { key: marker } })) return;
  const courseId = "data-mining";
  const { modules } = buildUelCourse(courseId, dataMiningModules);
  const placement = assessmentPlacement(modules);
  if (!placement)
    throw new Error("Data Mining assessment placement is missing");
  const sessions = await tx.session.findMany({
    where: { module: { courseId }, assessmentKind: { not: null } },
    select: {
      id: true,
      moduleId: true,
      assessmentKind: true,
      learnBank: { select: { id: true } },
      learnExercise: { select: { blueprint: true } },
    },
  });
  if (!sessions.length) return;
  let count = 0;
  for (const session of sessions) {
    const { id, assessmentKind, learnBank, learnExercise } = session;
    if (!assessmentKind || !learnBank || !learnExercise) continue;
    const scope =
      assessmentKind === "SECTION_REVIEW"
        ? modules.filter((module) => module.id === session.moduleId)
        : assessmentKind === "MIDTERM"
          ? modules.filter((module) =>
              placement.midtermScope.includes(module.id),
            )
          : modules;
    if (!scope.length) continue;
    const current = dataMiningBank(
      id,
      buildBank(id, scope, assessmentKind).blueprint,
      scope,
    );
    if (!isDeepStrictEqual(current.blueprint, learnExercise.blueprint))
      continue;
    const evidence = current.questions.flatMap((stock) => {
      const index = Number(stock.id.split("-").at(-1));
      const data = miningEvidenceQuestion(stock, index);
      return data ? [{ stock, data }] : [];
    });
    const rows = await tx.learnBankQuestion.findMany({
      where: {
        bankId: learnBank.id,
        id: { in: evidence.map(({ stock }) => stock.id) },
      },
    });
    const byId = new Map(rows.map((row) => [row.id, row]));
    for (const { stock, data } of evidence) {
      const row = byId.get(stock.id);
      if (
        !row ||
        !Object.entries(stock).every(([key, value]) =>
          isDeepStrictEqual(row[key as keyof typeof row], value),
        )
      )
        continue;
      await tx.learnBankQuestion.update({ where: { id: stock.id }, data });
      count++;
    }
  }
  await validateCourseAssessments(tx, courseId);
  await tx.learnProvisioning.create({ data: { key: marker } });
  console.info(
    `Data Mining assessment revision: ${count} stock questions now use fresh evidence.`,
  );
}

async function updateStock(
  tx: Prisma.TransactionClient,
  marker: string,
  baseline: Readonly<Record<string, string>>,
  plans: ReturnType<typeof miningTeachingUpdates>,
) {
  if (await tx.learnProvisioning.findUnique({ where: { key: marker } })) return;
  const saved = await tx.session.findMany({
    where: {
      id: { in: plans.map(({ id }) => id) },
      module: { courseId: "data-mining" },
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
  for (const { id, ...data } of plans) {
    const row = rows.get(id);
    if (!row || lessonContentFingerprint(row) !== baseline[id]) continue;
    await tx.session.update({
      where: { id },
      data: { ...data, completionCheck: Prisma.DbNull },
    });
    changed++;
  }
  console.info(
    `Data Mining teaching revision: ${changed}/${plans.length} stock lessons rewritten.`,
  );
  await tx.learnProvisioning.create({ data: { key: marker } });
}
