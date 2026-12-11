import { Prisma } from "@prisma/client";
import { isDeepStrictEqual } from "node:util";
import { companionLink } from "../packages/db/prisma/learning-content/coding-companions";
import {
  consoleCompanion,
  introConsoleNotebooks,
  type IntroConsoleNotebook,
} from "../packages/db/prisma/learning-content/python-finance-lessons/applied-notebooks";
import { beginnerPythonCourseId } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

const priorCopy: Readonly<Record<string, string>> = {
  "setup-applied-lab":
    "4192023c58f5da733234e0be2ba17b52ddbcb14178c116cbe7a3900195617640",
  "numbers-applied-lab":
    "82e8b1b327919dfcf4c50b326f8de738c75ff127bfd305b33d0fce8ddadcac91",
  "control-applied-lab":
    "9a3ddb17e64f23d6c01866fa5a839bc4a9b27eb14b4bf03e3ec4caab0bad4fb5",
  "functions-applied-lab":
    "3bdad139e7b8c0176671c75ea82b07c6443c91d7020484aaaf8fa405050c9bb4",
  "strings-applied-lab":
    "34ecd0e426112315a69047627b4f058fbea4de702c0c14fe04acedc3516ed5a0",
  "lists-applied-lab":
    "cf6a8ce5a8e7dfcb3a993caeaf9adaa02950fb7195f2249de80112556c51d2f8",
  "files-applied-lab":
    "af94f737e801cd6a3bc061c223ba01502b9e7669b433593b84ed4a8eddf65974",
  "tkinter-applied-lab":
    "022b2c39de9e34837c491bd5c58bc5ec7e4c9dace49824f036a17eaea20f9777",
  "signed-balances-studio-code":
    "735f9cf6e61471e707420c5eac2238a68cfe109858da9e1a9172154078b12be5",
  "integer-money-studio-code":
    "fdb2da3388e699b35e8ac97ff1510f9723de5c9f1995549e952b9783147fed60",
  "overdraft-boundary-studio-code":
    "f14c1d4fef8fee7e9bcc3709f73cc284fa40c1b01d20b76f49257c5d2272e6f3",
  "interest-function-studio-code":
    "7fd07652f2dba5a487803e6e6a46b57deff9deefb7b71588b723696cb1a897e0",
  "reference-format-studio-code":
    "aa64bb059ae086cad287c267f3b70d44fb8022c85015171497f18f0f40209cb5",
  "quote-label-studio-code":
    "b3bd5c695812b919296e17769ab85bd853f5960f84f659e84b4e318734fb7734",
  "minimum-cash-studio-code":
    "dd29be1d4e19efa7396ee21d5232fceaedf2d2d33c7b7f1e69b9a0537fdc0b51",
  "csv-reconcile-studio-code":
    "66fd9edbbb6fd09657366ef0425ece03107980fff7a0c1d1d76ed5264f61a122",
  "gui-validation-studio-code":
    "5c13634862a2c4f8ccbfd10aca0baf8316dc497ffb90979befb204bb10e0aa09",
};

const plans = new Map(introConsoleNotebooks.map((plan) => [plan.key, plan]));

export function introConsolePlan(id: string, moduleId: string) {
  const applied = /^python-finance-([a-z]+-applied-lab)$/.exec(id)?.[1];
  if (applied) return plans.get(applied);
  const prefix = `${moduleId}-study-studios-v1-ledger-`;
  if (!id.startsWith(prefix) || !id.endsWith("-code")) return;
  return plans.get(id.slice(prefix.length, -5) + "-studio-code");
}

export function consoleExerciseBody(plan: IntroConsoleNotebook, lang: 0 | 1) {
  const notebook = consoleCompanion(plan);
  return [
    plan.task[lang],
    plan.format[lang],
    lang ? "## Ví dụ kiểm thử" : "## Sample cases",
    plan.tests
      .slice(0, 2)
      .map((trial) => `- \`${trial.input}\` → \`${trial.expectedOutput}\``)
      .join("\n"),
    lang
      ? "Viết mã vào phần còn trống của chương trình. Chạy thử cả hai ví dụ rồi chọn **Kiểm thử bài làm** để chạy đủ năm ca."
      : "Fill in the missing part of the starter. Run both examples, then use **Check solution** to run all five cases.",
    lang
      ? `${companionLink(notebook, lang)} để chạy trong Jupyter. Khi nộp, chỉ chuyển phần mã bạn đã viết vào vị trí còn trống trên Learn.`
      : `${companionLink(notebook, lang)} to run the cases in Jupyter. Transfer only the code you wrote into the matching gap in Learn.`,
    "::reading-answer",
    plan.explanation[lang],
    companionLink(notebook, lang, true),
    "::end-reading-answer",
  ].join("\n\n");
}

export async function provisionBeginnerPythonConsole(
  tx: Prisma.TransactionClient,
) {
  const scope = {
    module: { courseId: beginnerPythonCourseId },
    type: "EXERCISE_CODING",
    codingLanguage: "python",
  } as const;
  const rows = await tx.session.findMany({
    where: {
      ...scope,
      OR: [
        { id: { endsWith: "-applied-lab" } },
        { id: { contains: "-study-studios-v1-ledger-", endsWith: "-code" } },
      ],
    },
    select: {
      id: true,
      moduleId: true,
      title: true,
      titleVi: true,
      content: true,
      contentVi: true,
      resourceUrl: true,
      initialCode: true,
      estimatedMinutes: true,
      expectedOutput: true,
      completionCheck: true,
      completionTests: true,
    },
  });
  let updated = 0;
  for (const row of rows) {
    const plan = introConsolePlan(row.id, row.moduleId);
    if (
      !plan ||
      row.resourceUrl ||
      row.expectedOutput !== null ||
      row.initialCode !== plan.initialCode ||
      !isDeepStrictEqual(row.completionTests, plan.priorTests) ||
      lessonContentFingerprint(row) !== priorCopy[plan.key]
    )
      continue;
    const { completionTests, completionCheck, ...previous } = row;
    const result = await tx.session.updateMany({
      where: {
        ...scope,
        ...previous,
        completionTests: { equals: [...plan.priorTests] },
        completionCheck: {
          equals: completionCheck === null ? Prisma.AnyNull : completionCheck,
        },
      },
      data: {
        content: consoleExerciseBody(plan, 0),
        contentVi: consoleExerciseBody(plan, 1),
        completionTests: [...plan.tests],
      },
    });
    updated += result.count;
  }
  return updated;
}
