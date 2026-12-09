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
  beginnerPythonCourseId as courseId,
  beginnerPythonLedger,
} from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";
import type { LedgerKey } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster-cases";
import { beginnerPythonBank } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster-bank";
import { reviseBeginnerVietnamese } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster-wording";
import { recalculateProvisionedProgress } from "./provision-course-assessments";

const rollout = "beginner-python-ledger-v1";
const json = (value: unknown) => value as Prisma.InputJsonValue;

export async function provisionBeginnerPythonRemaster(
  tx: Prisma.TransactionClient,
) {
  if (await tx.learnProvisioning.findUnique({ where: { key: rollout } }))
    return;
  const modules = await tx.module.findMany({
    where: { courseId },
    orderBy: [{ order: "asc" }, { id: "asc" }],
    include: {
      sessions: {
        orderBy: [{ order: "asc" }, { id: "asc" }],
        include: { learnExercise: true, learnBank: { select: { id: true } } },
      },
    },
  });
  if (!modules.length) return;
  const moduleById = new Map<string, LedgerKey>();
  for (const { key } of modulePlans) {
    const section = modules.find(({ sessions }) =>
      sessions.some(({ id }) => id.startsWith(`python-finance-${key}-`)),
    );
    if (!section) {
      console.warn(
        `Beginner Python remaster skipped: unmatched section ${key}.`,
      );
      return;
    }
    moduleById.set(section.id, key);
  }
  if (modules.length !== moduleById.size) {
    console.warn(
      "Beginner Python remaster skipped: additional or unmatched instructor sections.",
    );
    return;
  }
  const knownBanks = new Map(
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
  for (const module of modules) {
    const key = moduleById.get(module.id)!;
    const [intro, worked, submit] = beginnerPythonLedger(key);
    let order = 0;
    const add = async (
      lesson: ReturnType<typeof beginnerPythonLedger>[number],
    ) => {
      const { key: suffix, ...fields } = lesson;
      await tx.session.create({
        data: {
          ...fields,
          id: `python-finance-${key}-${suffix}`,
          moduleId: module.id,
          order: ++order,
        },
      });
    };
    await add(intro!);
    let addedWorked = false;
    let addedSubmit = false;
    for (const session of module.sessions) {
      if (!addedWorked && session.id === `python-finance-${key}-guided-trace`) {
        await add(worked!);
        addedWorked = true;
      }
      if (!addedSubmit && session.assessmentKind) {
        if (!addedWorked) {
          await add(worked!);
          addedWorked = true;
        }
        await add(submit!);
        addedSubmit = true;
      }
      const contentVi = reviseBeginnerVietnamese(session.id, session.contentVi);
      await tx.session.update({
        where: { id: session.id },
        data: {
          order: ++order,
          ...(contentVi !== session.contentVi && { contentVi }),
        },
      });
      if (!session.learnExercise || !session.learnBank) continue;
      const current = session.learnExercise.blueprint;
      const original = session.assessmentKind
        ? composeAssessment(
            session.id,
            (session.assessmentKind === "SECTION_REVIEW"
              ? [module]
              : session.assessmentKind === "FINAL"
                ? modules
                : modules.slice(
                    0,
                    modules.findIndex(({ id }) => id === module.id) + 1,
                  )
            ).map(({ id }) => knownBanks.get(id)!),
            session.assessmentKind,
          )
        : undefined;
      const expected =
        original?.blueprint ??
        (session.id === `python-finance-${key}-focused-exercise`
          ? focusedBlueprint
          : moduleBlueprint);
      if (!isDeepStrictEqual(current, expected)) {
        console.warn(
          `Beginner Python remaster preserved instructor blueprint: ${session.id}`,
        );
        continue;
      }
      const { blueprint, questions } = beginnerPythonBank(
        session.id,
        expected,
        moduleById,
        module.id,
      );
      await tx.learnBankQuestion.createMany({
        data: questions.map(({ definition, definitionVi, ...question }) => ({
          ...question,
          bankId: session.learnBank!.id,
          definition: json(definition),
          definitionVi: json(definitionVi),
        })),
      });
      if (original) {
        // Old stock questions do not participate in the new draws. Attempts
        // already contain complete snapshots, and their question rows remain.
        await tx.learnBankQuestion.updateMany({
          where: {
            bankId: session.learnBank.id,
            id: { in: original.questions.map(({ id }) => id) },
          },
          data: { poolKey: "beginner-python-previous" },
        });
      }
      await tx.learnExercise.update({
        where: { id: session.learnExercise.id },
        data: { blueprint },
      });
    }
    if (!addedSubmit)
      throw new Error(
        `Beginner Python is missing a section review: ${module.id}`,
      );
  }
  await validateCourseAssessments(tx, courseId);
  await recalculateProvisionedProgress(tx, courseId);
  await tx.learnProvisioning.create({ data: { key: rollout } });
}
