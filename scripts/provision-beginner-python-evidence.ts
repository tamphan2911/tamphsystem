import type { Prisma } from "@prisma/client";
import { isDeepStrictEqual } from "node:util";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import {
  focusedBlueprint,
  moduleBlueprint,
} from "../packages/db/prisma/learning-content/applied-practice";
import {
  composeAssessment,
  moduleAssessmentBank,
} from "../packages/db/prisma/learning-content/assessment-banks";
import { modulePlans } from "../packages/db/prisma/learning-content/python-finance-lessons";
import {
  beginnerDiagnosticRevisions,
  beginnerEvidenceRevisions,
} from "../packages/db/prisma/learning-content/python-finance-lessons/bank-evidence";
import { beginnerPythonBank } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster-bank";
import type { LedgerKey } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster-cases";
import { beginnerPythonCourseId } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";

export function provisionBeginnerPythonEvidence(tx: Prisma.TransactionClient) {
  return provisionQuestionRevisions(
    tx,
    "beginner-python-ledger-v1",
    "beginner-python-evidence-bank-v1",
    beginnerEvidenceRevisions,
  );
}

export function provisionBeginnerPythonDiagnostics(
  tx: Prisma.TransactionClient,
) {
  return provisionQuestionRevisions(
    tx,
    "beginner-python-evidence-bank-v1",
    "beginner-python-diagnostics-bank-v1",
    beginnerDiagnosticRevisions,
  );
}

async function provisionQuestionRevisions(
  tx: Prisma.TransactionClient,
  baseMarker: string,
  marker: string,
  revisions: typeof beginnerEvidenceRevisions,
) {
  const courseId = beginnerPythonCourseId;
  const rollout = await tx.learnProvisioning.findMany({
    where: { key: { in: [baseMarker, marker] } },
    select: { key: true },
  });
  if (rollout.length !== 1 || rollout[0]?.key !== baseMarker) return 0;
  const modules = await tx.module.findMany({
    where: { courseId },
    orderBy: [{ order: "asc" }, { id: "asc" }],
    select: {
      id: true,
      sessions: {
        select: {
          id: true,
          assessmentKind: true,
          learnExercise: { select: { blueprint: true } },
          learnBank: { select: { id: true } },
        },
      },
    },
  });
  const moduleById = new Map<string, LedgerKey>();
  for (const { key } of modulePlans) {
    const matching = modules.filter(({ sessions }) =>
      sessions.some(({ id }) => id.startsWith(`python-finance-${key}-`)),
    );
    if (matching.length !== 1 || moduleById.has(matching[0]!.id)) return 0;
    moduleById.set(matching[0]!.id, key);
  }
  if (moduleById.size !== modules.length) return 0;
  const banks = new Map(
    modules.map(({ id }) => [
      id,
      moduleAssessmentBank(
        "finance",
        modulePlans.findIndex(({ key }) => key === moduleById.get(id)),
        id,
        "",
      ),
    ]),
  );
  let revised = 0;
  for (const [position, module] of modules.entries()) {
    const key = moduleById.get(module.id)!;
    for (const {
      id,
      assessmentKind,
      learnExercise,
      learnBank,
    } of module.sessions) {
      if (!learnExercise || !learnBank) continue;
      const scope =
        assessmentKind === "SECTION_REVIEW"
          ? [module]
          : assessmentKind === "MIDTERM"
            ? modules.slice(0, position + 1)
            : modules;
      const previous = assessmentKind
        ? composeAssessment(
            id,
            scope.map(({ id }) => banks.get(id)!),
            assessmentKind,
          ).blueprint
        : id === `python-finance-${key}-focused-exercise`
          ? focusedBlueprint
          : moduleBlueprint;
      const original = beginnerPythonBank(id, previous, moduleById, module.id);
      if (!isDeepStrictEqual(learnExercise.blueprint, original.blueprint))
        continue;
      const replacements = revisions(original.questions, moduleById).map(
        ({ stock, data }) => ({ stock, data }),
      );
      // Frozen attempts store their own questions. A customized row cannot match the original payload.
      revised += await tx.$executeRaw`
        UPDATE "LearnBankQuestion" AS q
        SET prompt = e.data->>'prompt', "promptVi" = e.data->>'promptVi',
            definition = e.data->'definition', "definitionVi" = e.data->'definitionVi'
        FROM jsonb_to_recordset(${JSON.stringify(replacements)}::jsonb) AS e(stock jsonb, data jsonb)
        WHERE q."bankId" = ${learnBank.id} AND q.id = e.stock->>'id'
          AND q.kind::text = e.stock->>'kind' AND q.difficulty::text = e.stock->>'difficulty'
          AND q."poolKey" IS NOT DISTINCT FROM (e.stock->>'poolKey')
          AND q.prompt = e.stock->>'prompt' AND q."promptVi" IS NOT DISTINCT FROM (e.stock->>'promptVi')
          AND q.definition = e.stock->'definition' AND q."definitionVi" = e.stock->'definitionVi'
      `;
    }
  }
  if (revised) await validateCourseAssessments(tx, courseId);
  await tx.learnProvisioning.create({ data: { key: marker } });
  console.info(`${marker}: ${revised} stock items updated.`);
  return revised;
}
