import type { Prisma } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import { validRules } from "../apps/web/sites/learn/lib/exerciseRules";
import {
  macroCourseId,
  macroPoolSection,
  macroReasoningRevisions,
} from "../packages/db/prisma/learning-content/macroeconomics/policy-reasoning-revisions";

const marker = `${macroCourseId}-diverse-policy-reasoning-v1`;

export async function provisionMacroeconomicsPolicyReasoning(
  tx: Prisma.TransactionClient,
) {
  if (await tx.learnProvisioning.findUnique({ where: { key: marker } }))
    return { banks: 0, questions: 0 };
  const banks = await tx.learnTestBank.findMany({
    where: { session: { module: { courseId: macroCourseId } } },
    select: {
      id: true,
      session: {
        select: {
          id: true,
          moduleId: true,
          learnExercise: { select: { blueprint: true } },
        },
      },
    },
  });
  let questions = 0;
  let affectedBanks = 0;
  for (const bank of banks) {
    const section = macroPoolSection(bank.session.moduleId);
    const blueprint = bank.session.learnExercise?.blueprint;
    if (!section || !validRules(blueprint)) continue;
    const revisions = macroReasoningRevisions(
      bank.session.id,
      blueprint,
      section,
    );
    if (!revisions.length) continue;
    // Match the stock question in both languages. Frozen attempts have their own copies.
    const count = await tx.$executeRaw`
      UPDATE "LearnBankQuestion" AS q
      SET prompt = r.data->>'prompt', "promptVi" = r.data->>'promptVi',
          definition = r.data->'definition', "definitionVi" = r.data->'definitionVi'
      FROM jsonb_to_recordset(${JSON.stringify(revisions)}::jsonb) AS r(stock jsonb, data jsonb)
      WHERE q."bankId" = ${bank.id} AND q.id = r.stock->>'id'
        AND q.kind::text = r.stock->>'kind' AND q.difficulty::text = r.stock->>'difficulty'
        AND q."poolKey" IS NOT DISTINCT FROM (r.stock->>'poolKey')
        AND q.prompt = r.stock->>'prompt' AND q."promptVi" IS NOT DISTINCT FROM (r.stock->>'promptVi')
        AND q.definition = r.stock->'definition' AND q."definitionVi" = r.stock->'definitionVi'
    `;
    if (count) affectedBanks++;
    questions += count;
  }
  if (questions) {
    await validateCourseAssessments(tx, macroCourseId);
    await tx.learnProvisioning.create({ data: { key: marker } });
    console.info(
      `Macroeconomics I: ${questions} reasoning questions revised across ${affectedBanks} banks.`,
    );
  }
  return { banks: affectedBanks, questions };
}
