import { Prisma } from "@prisma/client";
import { isDeepStrictEqual } from "node:util";
import {
  assessmentPlacement,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { buildBank } from "../packages/db/prisma/learning-content/uel/bank";
import { dataMiningModules } from "../packages/db/prisma/learning-content/uel/data-mining";
import { dataMiningBank } from "../packages/db/prisma/learning-content/uel/data-mining-bank";
import { miningAppliedQuestion } from "../packages/db/prisma/learning-content/uel/data-mining-applied-questions";
import { miningCompositeQuestion } from "../packages/db/prisma/learning-content/uel/data-mining-composite-questions";
import { miningWebEvidenceQuestion } from "../packages/db/prisma/learning-content/uel/data-mining-web-evidence";
import type { BankQuestion } from "../apps/web/sites/learn/lib/exerciseRules";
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
import { miningWalkthroughUpdates } from "../packages/db/prisma/learning-content/uel/data-mining-walkthroughs";
import walkthroughFingerprints from "../packages/db/prisma/learning-content/uel/data-mining-walkthroughs-stock.json";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";
import { provisionDataMiningReadingAudit } from "./provision-data-mining-reading-audit";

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
  await updateEvidenceQuestions(
    tx,
    "data-mining-evidence-questions-v1",
    (stock) =>
      miningEvidenceQuestion(stock, Number(stock.id.split("-").at(-1))),
  );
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
  await updateStock(
    tx,
    "data-mining-walkthroughs-v1",
    walkthroughFingerprints,
    miningWalkthroughUpdates(),
    true,
  );
  await updateEvidenceQuestions(
    tx,
    "data-mining-applied-recognition-v1",
    miningAppliedQuestion,
  );
  await provisionDataMiningReadingAudit(tx);
  await updateEvidenceQuestions(
    tx,
    "data-mining-composite-casework-v1",
    miningCompositeQuestion,
  );
}

type QuestionRevision = Pick<
  BankQuestion,
  "prompt" | "promptVi" | "definition" | "definitionVi"
>;

export function provisionDataMiningWebQuestions(tx: Prisma.TransactionClient) {
  return updateEvidenceQuestions(
    tx,
    "data-mining-web-evidence-v1",
    miningWebEvidenceQuestion,
    (stock) => miningCompositeQuestion(stock) ?? miningAppliedQuestion(stock),
  );
}

async function updateEvidenceQuestions(
  tx: Prisma.TransactionClient,
  marker: string,
  revise: (stock: BankQuestion) => QuestionRevision | undefined,
  previous?: (stock: BankQuestion) => QuestionRevision | undefined,
) {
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
  if (!sessions.length) return 0;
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
      const data = revise(stock);
      return data ? [{ stock: { ...stock, ...previous?.(stock) }, data }] : [];
    });
    if (!evidence.length) continue;
    // Compare the full original question at write time to preserve instructor edits.
    count += await tx.$executeRaw`
      UPDATE "LearnBankQuestion" AS q
      SET prompt = e.data->>'prompt', "promptVi" = e.data->>'promptVi',
          definition = e.data->'definition', "definitionVi" = e.data->'definitionVi'
      FROM jsonb_to_recordset(${JSON.stringify(evidence)}::jsonb) AS e(stock jsonb, data jsonb)
      WHERE q."bankId" = ${learnBank.id} AND q.id = e.stock->>'id'
        AND q.kind::text = e.stock->>'kind' AND q.difficulty::text = e.stock->>'difficulty'
        AND q."poolKey" IS NOT DISTINCT FROM (e.stock->>'poolKey')
        AND q.prompt = e.stock->>'prompt' AND q."promptVi" IS NOT DISTINCT FROM (e.stock->>'promptVi')
        AND q.definition = e.stock->'definition' AND q."definitionVi" = e.stock->'definitionVi'
    `;
  }
  await validateCourseAssessments(tx, courseId);
  await tx.learnProvisioning.create({ data: { key: marker } });
  if (count) console.info(`${marker}: ${count} stock questions updated.`);
  return count;
}

async function updateStock(
  tx: Prisma.TransactionClient,
  marker: string,
  baseline: Readonly<Record<string, string>>,
  plans: readonly {
    id: string;
    content: string;
    contentVi: string;
    estimatedMinutes: number;
    title?: string;
    titleVi?: string;
    completionCheck?: Prisma.InputJsonObject;
  }[],
  retainUnspecifiedCheck = false,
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
  for (const { id, completionCheck, ...data } of plans) {
    const row = rows.get(id);
    if (!row || lessonContentFingerprint(row) !== baseline[id]) continue;
    await tx.session.update({
      where: { id },
      data: {
        ...data,
        completionCheck:
          completionCheck ??
          (retainUnspecifiedCheck ? undefined : Prisma.DbNull),
      },
    });
    changed++;
  }
  console.info(
    `Data Mining teaching revision: ${changed}/${plans.length} stock lessons rewritten.`,
  );
  await tx.learnProvisioning.create({ data: { key: marker } });
}
