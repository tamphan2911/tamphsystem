import type { Prisma } from "@prisma/client";
import { readCompletionCheck } from "../apps/web/sites/learn/lib/completionRules";
import { validRules } from "../apps/web/sites/learn/lib/exerciseRules";
import { masterclassQuestionAdditions } from "../packages/db/prisma/learning-content/data-science-audit-bank";
import { legacyScienceIds, masterclassId, masterclassSections } from "../packages/db/prisma/learning-content/data-science-audit-readings";
import { scienceAuditEdits } from "../packages/db/prisma/learning-content/data-science-audit-sessions";
import { legacyScienceHelloStarter } from "../packages/db/prisma/learning-content/data-science-coding-companions";

const revision = `learn-content:${masterclassId}:manual-review-v1`;
const sectionIds = masterclassSections.map(({ id }) => id);

export async function provisionScienceManualAudit(tx: Prisma.TransactionClient) {
  const scope = { module: { course: { id: masterclassId, isPublished: true } } } as const;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + masterclassId}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key: revision } })) return null;
  const planned = scienceAuditEdits();
  const rows = await tx.session.findMany({ where: scope, select: {
    id: true, moduleId: true, type: true, initialCode: true, expectedOutput: true,
    content: true, contentVi: true, completionCheck: true,
    learnExercise: { select: { blueprint: true } },
    learnBank: { select: { id: true } },
  } });
  if (!rows.length) return null;
  if (rows.length !== planned.size || rows.some(({ id, moduleId }) => planned.get(id)?.moduleId !== moduleId)) {
    console.warn("Masterclass curriculum differs from the reviewed inventory; skipped its content release.");
    return null;
  }

  let lessons = 0, questions = 0, banks = 0;
  for (const row of rows) {
    const { id, moduleId, content, contentVi, completionCheck } = row;
    const edit = planned.get(id)!;
    const en = edit.render(content ?? "", 0) || content;
    const vi = edit.render(contentVi ?? "", 1) || contentVi;
    if (id === legacyScienceIds.hello && (row.initialCode !== legacyScienceHelloStarter || row.expectedOutput?.trim() !== "Hello World!")) {
      console.warn("Masterclass first program no longer matches its reviewed notebook; retained the live exercise.");
    }

    const existingCheck = readCompletionCheck(completionCheck);
    const base = completionCheck as Prisma.InputJsonObject | null;
    const revisedCheck = existingCheck && base && edit.feedback
      ? { ...base, explanation: existingCheck.explanation || edit.feedback(0), explanationVi: existingCheck.explanationVi || edit.feedback(1) }
      : null;
    if (en !== content || vi !== contentVi || (revisedCheck && (!existingCheck?.explanation || !existingCheck?.explanationVi))) {
      const updated = await tx.session.updateMany({
        where: { ...scope, id, moduleId, content, contentVi, ...(base && { completionCheck: { equals: base } }) },
        data: { content: en, contentVi: vi, ...(revisedCheck && { completionCheck: revisedCheck }) },
      });
      if (updated.count !== 1) throw new Error(`Masterclass session changed during the review release: ${id}`);
      lessons++;
    }

    if (row.type !== "EXERCISE_QUIZ" || !row.learnBank || !validRules(row.learnExercise?.blueprint)) continue;
    const additions = masterclassQuestionAdditions(id, row.learnExercise.blueprint, sectionIds, moduleId);
    const created = await tx.learnBankQuestion.createMany({
      data: additions.map(({ definition, definitionVi, ...question }) => ({
        ...question, bankId: row.learnBank!.id,
        definition: definition as Prisma.InputJsonValue,
        definitionVi: definitionVi as Prisma.InputJsonValue,
      })),
      skipDuplicates: true,
    });
    banks++;
    questions += created.count;
  }
  await tx.learnProvisioning.create({ data: { key: revision } });
  return { sessions: rows.length, lessons, banks, questions };
}
