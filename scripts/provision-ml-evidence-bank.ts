import { isDeepStrictEqual } from "node:util";
import type { Prisma } from "@prisma/client";
import {
  assessmentPlacement,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { buildUelCourse } from "../packages/db/prisma/learning-content/uel";
import { buildBank } from "../packages/db/prisma/learning-content/uel/bank";
import { machineLearningModules } from "../packages/db/prisma/learning-content/uel/machine-learning";
import { machineLearningBank } from "../packages/db/prisma/learning-content/uel/machine-learning-remaster-bank";
import { mlBankEvidence } from "../packages/db/prisma/learning-content/uel/ml-bank-evidence";
import { mlRegressionBank } from "../packages/db/prisma/learning-content/uel/ml-regression-bank";

const instructions = {
  en: [
    "Read the Python snippets and diagnose which rule is implemented or broken.",
    "Use the case evidence, model outputs, or Python snippets to choose the defensible result or action.",
  ],
  vi: [
    "Đọc đoạn mã Python, xác định quy tắc nào được áp dụng đúng hoặc sai.",
    "Dựa vào dữ liệu tình huống, kết quả mô hình hoặc đoạn mã Python để chọn kết quả hay cách xử lý có căn cứ.",
  ],
} as const;

export async function provisionMlEvidenceBank(tx: Prisma.TransactionClient) {
  return await provisionMlBankRevision(
    tx,
    "machine-learning-evidence-bank-v1",
    mlBankEvidence,
  );
}

export async function provisionMlRegressionBank(tx: Prisma.TransactionClient) {
  return await provisionMlBankRevision(
    tx,
    "machine-learning-regression-bank-v1",
    mlRegressionBank,
  );
}

async function provisionMlBankRevision(
  tx: Prisma.TransactionClient,
  marker: string,
  revise: typeof mlBankEvidence,
) {
  if (await tx.learnProvisioning.findUnique({ where: { key: marker } })) return;
  const courseId = "machine-learning";
  const { modules } = buildUelCourse(courseId, machineLearningModules);
  const placement = assessmentPlacement(modules);
  if (!placement)
    throw new Error("Machine Learning assessment placement missing");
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
  let revised = 0;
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
    const original = machineLearningBank(
      id,
      buildBank(id, scope, assessmentKind).blueprint,
    );
    if (!isDeepStrictEqual(learnExercise.blueprint, original.blueprint))
      continue;
    const evidence = revise(original.questions);
    if (!evidence.length) continue;
    // Update only stock entries; frozen attempts retain their own question text.
    const updated = await tx.$executeRaw`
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
    if (!updated) continue;
    revised += updated;
    await tx.$executeRaw`
      UPDATE "Session"
      SET content = CASE WHEN starts_with(content, ${instructions.en[0]})
            THEN ${instructions.en[1]} || substring(content FROM ${instructions.en[0].length + 1}::integer) ELSE content END,
          "contentVi" = CASE WHEN starts_with("contentVi", ${instructions.vi[0]})
            THEN ${instructions.vi[1]} || substring("contentVi" FROM ${instructions.vi[0].length + 1}::integer) ELSE "contentVi" END
      WHERE id = ${id}
    `;
  }
  if (revised) await validateCourseAssessments(tx, courseId);
  await tx.learnProvisioning.create({ data: { key: marker } });
  if (revised) console.info(`${marker}: ${revised} stock items updated.`);
  return revised;
}
