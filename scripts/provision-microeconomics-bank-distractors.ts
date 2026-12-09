import type { Prisma } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import { validRules } from "../apps/web/sites/learn/lib/exerciseRules";
import {
  campusMisconceptionRevisions,
  isCampusSection,
} from "../packages/db/prisma/learning-content/microeconomics/campus-misconceptions";

const courseId = "microeconomics";
const prefix = `${courseId}-`;
const marker = "microeconomics-campus-misconceptions-v1";

export async function provisionMicroeconomicsBankDistractors(
  tx: Prisma.TransactionClient,
) {
  if (await tx.learnProvisioning.findUnique({ where: { key: marker } })) return;
  const banks = await tx.learnTestBank.findMany({
    where: { session: { module: { courseId } } },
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
  if (!banks.length) return;
  let questions = 0;
  let affectedBanks = 0;
  for (const bank of banks) {
    if (!bank.session.moduleId.startsWith(prefix)) continue;
    const section = bank.session.moduleId.slice(prefix.length);
    const blueprint = bank.session.learnExercise?.blueprint;
    if (!isCampusSection(section) || !validRules(blueprint)) continue;
    if (
      blueprint.some(
        ({ poolKey }) =>
          poolKey != null &&
          (!poolKey.startsWith(prefix) ||
            !isCampusSection(poolKey.slice(prefix.length))),
      )
    )
      continue;
    const revisions = campusMisconceptionRevisions(
      bank.session.id,
      blueprint,
      section,
    );
    if (!revisions.length) continue;
    // New draws only: no attempt snapshots or blueprint fields are rewritten.
    const amount = await tx.$executeRaw`
      UPDATE "LearnBankQuestion" AS q
      SET definition = r.updated->'definition', "definitionVi" = r.updated->'definitionVi'
      FROM jsonb_to_recordset(${JSON.stringify(revisions)}::jsonb) AS r(stock jsonb, updated jsonb)
      WHERE q."bankId" = ${bank.id} AND q.id = r.stock->>'id'
        AND q.kind::text = r.stock->>'kind' AND q.difficulty::text = r.stock->>'difficulty'
        AND q."poolKey" IS NOT DISTINCT FROM (r.stock->>'poolKey')
        AND q.prompt = r.stock->>'prompt' AND q."promptVi" IS NOT DISTINCT FROM (r.stock->>'promptVi')
        AND q.definition = r.stock->'definition' AND q."definitionVi" = r.stock->'definitionVi'
    `;
    if (amount) affectedBanks++;
    questions += amount;
  }
  if (questions) await validateCourseAssessments(tx, courseId);
  await tx.learnProvisioning.create({ data: { key: marker } });
  console.info(
    `Microeconomics: ${questions} stock questions now use case-specific distractors in ${affectedBanks} banks.`,
  );
  return { questions, banks: affectedBanks };
}
