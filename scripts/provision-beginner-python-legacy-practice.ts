import { createHash } from "node:crypto";
import { Prisma } from "@prisma/client";
import {
  legacyPractice,
  legacyPracticeFields,
} from "../packages/db/prisma/learning-content/python-finance-lessons/legacy-practice";
import { beginnerPythonCourseId } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";

const select = {
  codingLanguage: true,
  content: true,
  contentVi: true,
  expectedOutput: true,
  initialCode: true,
  title: true,
  titleVi: true,
} satisfies Prisma.SessionSelect;

// These fingerprints cover only the released prompts, titles, and code contract.
const stock: Readonly<Record<string, string>> = {
  "python-finance-setup-cash-movements":
    "783ee233a65ee3b5fa20ba0e5bbca57a31bf027292c0de035fa08a3d42d88e72",
  "9332cd10-0e6f-4201-93ca-8ebff97e1f01":
    "2f60b3d28bb74de0af17a7fea2c4de01b4f2330ea9d43622bb607ef098e0909f",
  "2cc6a523-fd77-48e3-8dec-c466f1824096":
    "86048100955327ddc1adf42cab7e8aeb251060d51a3602445e0af181bd3a3e33",
  "python-finance-numbers-trade-commission":
    "fc9e12f6754b1c512e1fb280b0c84266021b5ee8202165c572248fcd409c2c34",
  "python-finance-control-approval-lab":
    "027dab02ebd597007c4c444dad7882b8c6355a922cffe46df0b9230253c26899",
  "python-finance-control-ledger-lab":
    "5a02b3c801e2d24452c2f5c969cb071a74bcf20de578460bc0e070238df07a9d",
  "37991b0f-0ebe-4c70-9fd4-60278bce7187":
    "a153c1dc82a0bd094a435485ae448af63b0d6f54e1497d0f991ceb1cc9cd298c",
  "python-finance-functions-function-contract-lab":
    "01a6da88c24ee3fe946d9d98684fdaed93204ad955cd2853d303f2687798a6dd",
  "b6c1bb46-524a-4e82-96f1-450c80d2aa31":
    "518580f879471800fe41883679a4ea586968b477e0a69e85edaf55dd4d90d030",
  "python-finance-strings-normalize-export":
    "8fba530a4e62f0e1448c709abad7121a3e8952d7bc6e75d0593d9141241cd6ef",
  "a9d3cfd8-5819-4d46-a5bf-8c5316007ab3":
    "f2258c1e0538e2fb425968f9674ab676aef4e5a5ea243e1ad207f633775f6556",
  "6523e2a3-7ddb-48b7-b242-de489040a578":
    "57a4157071ccfead68bbbf8e0223fbf7caf864a328ae27433f8c798092dae5ff",
  "python-finance-lists-balance-path":
    "3fb3cb17f7cbe84b107fbe1e0f6fc7027b400108aded8f45dd795b3b915dc2e7",
  "606f3a3f-adbe-49c0-b959-0d47109d2892":
    "6586147db90d5130368675f8e81975cc8888c03e683fce0353cc785dab2707b5",
  "python-finance-files-read-and-report":
    "acb5a1861df714a43cfa146b93a92e4bbf00c97cb0b7a31d85dc81ca06244f7f",
  "d0e3b8aa-dc8d-4132-b63c-50234535f469":
    "d465a9105526aceb3586ba4cb722f870203bc515a69b1e634b65362018c1c724",
  "python-finance-tkinter-savings-projection":
    "faf814bdacf19556c0bd696e576d03c5f5a18b9d387ded121b0bfa57ee5613ed",
};

const plansByFingerprint = new Map(
  legacyPractice.map((plan) => [stock[plan.id]!, plan]),
);
const migrated = legacyPractice.map((plan) => ({
  plan,
  before: legacyPracticeFields(plan, false),
}));

export async function provisionBeginnerPythonLegacyPractice(
  tx: Prisma.TransactionClient,
) {
  const scope = {
    type: "EXERCISE_CODING",
    module: { courseId: beginnerPythonCourseId },
  } as const;
  const rows = await tx.session.findMany({
    where: scope,
    select: { ...select, id: true, completionTests: true },
  });
  let revised = 0;
  for (const { id, completionTests, ...before } of rows) {
    if (completionTests !== null) {
      const match = migrated.find(
        ({ before: fields }) =>
          before.content === fields.content &&
          before.contentVi === fields.contentVi &&
          before.initialCode === fields.initialCode &&
          before.expectedOutput === null &&
          before.codingLanguage === "python",
      );
      if (!match) continue;
      const { content, contentVi } = legacyPracticeFields(match.plan);
      const changed = await tx.session.updateMany({
        where: {
          ...scope,
          id,
          ...before,
          completionTests: { equals: match.before.completionTests },
        },
        data: { content, contentVi },
      });
      revised += changed.count;
      continue;
    }
    const plan = plansByFingerprint.get(
      createHash("sha256")
        .update(
          JSON.stringify(
            Object.keys(select)
              .sort()
              .map((key) => before[key as keyof typeof select]),
          ),
        )
        .digest("hex"),
    );
    if (!plan || before.expectedOutput !== plan.cases[0][1]) continue;
    const changed = await tx.session.updateMany({
      where: {
        ...scope,
        id,
        ...before,
        completionTests: { equals: Prisma.AnyNull },
      },
      data: legacyPracticeFields(plan),
    });
    revised += changed.count;
  }
  if (revised)
    console.info(`Intro Python practice: ${revised} inherited tasks updated.`);
  return revised;
}
