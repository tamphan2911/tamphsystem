import { Prisma } from "@prisma/client";
import {
  financeWalkthroughStudios,
  financeWalkthroughUpdate,
} from "../packages/db/prisma/learning-content/python-finance-lessons/studio-walkthroughs";
import { beginnerPythonCourseId } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";
import { studioSessions } from "../packages/db/prisma/learning-content/studios/model";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

const marker = "beginner-python-studio-walkthroughs-v1";
const prefix = "study-studios-v1-";
const roles = ["lab", "practice", "code"] as const;
type Role = (typeof roles)[number];

// Fingerprints of the last provisioned stock lab, practice, and code copy.
const fingerprints: Readonly<Record<string, readonly string[]>> = {
  "ledger-signed-balances": [
    "121b1da4d81a7b85d57b9e0709fa191829c18ac46ae195792e9be6a009d6535d",
    "cdece9f050e46cb3d457543c3859416a497d1949cc5b80009d519026aa948622",
    "735f9cf6e61471e707420c5eac2238a68cfe109858da9e1a9172154078b12be5",
  ],
  "ledger-integer-money": [
    "cc9df4f399e3dc3231763eebf4bbcdb5d9d6bdb63fe2096e75216ced62701112",
    "8b11a71c5f03e9013774c59d7a90823cf246c99288fe4c12b50a2abccad1b86f",
    "fdb2da3388e699b35e8ac97ff1510f9723de5c9f1995549e952b9783147fed60",
  ],
  "ledger-overdraft-boundary": [
    "6a4d579281b822392f50ef8fee29410bcf6c5741e32d70d6d36cd68379f1bbdc",
    "c39cc30011e683c64901d3999090e4b9541ca80e61aa42f81c5563ba2db507fa",
    "f14c1d4fef8fee7e9bcc3709f73cc284fa40c1b01d20b76f49257c5d2272e6f3",
  ],
  "ledger-interest-function": [
    "76100eb0bd1b8e40630583d144d99724ee86ef79b7eb0a0fd00980745028dc95",
    "9008a830a52f1140f7d1ef3192bfdb62f0579515d77c39690cc504e21996b905",
    "7fd07652f2dba5a487803e6e6a46b57deff9deefb7b71588b723696cb1a897e0",
  ],
  "ledger-reference-format": [
    "d5b74159d60eadd89806287f93c25125b07ff4daf5bc6a1a912c79e0e5fb9270",
    "edb8eb3e3cedce6db347396daed4f8cd1586a7401fbdd3623158c3061075f2e3",
    "aa64bb059ae086cad287c267f3b70d44fb8022c85015171497f18f0f40209cb5",
  ],
  "ledger-quote-label": [
    "e444f99c9f0d265c760de62280ea8bd759dfbc0e5b0bf3db6a7db1d5f4f12401",
    "ee14dca9e15d038ca5bc66bc3f3e3b4fc8042183626ddc4bb2b0e40719a7ee99",
    "b3bd5c695812b919296e17769ab85bd853f5960f84f659e84b4e318734fb7734",
  ],
  "ledger-minimum-cash": [
    "0d4d37b3a0c9ecc59e8ba5d7105e491c0b82ed136a9d2d6b59c53db8d87b7b7f",
    "17bd0c7891926b29ebc6ef81896b974e46ae56413397d8e752eabfd478372dc3",
    "dd29be1d4e19efa7396ee21d5232fceaedf2d2d33c7b7f1e69b9a0537fdc0b51",
  ],
  "ledger-csv-reconcile": [
    "2e2a38469c5f2fe7f13b9e4bbee1a2dc6c3763685c33ea13485d3d3277ff9a30",
    "766b1b7f5bc7e6170e0b156989e9d51823767a5f562f9078feaa6ca955121016",
    "66fd9edbbb6fd09657366ef0425ece03107980fff7a0c1d1d76ed5264f61a122",
  ],
  "ledger-gui-validation": [
    "037c0ee44e61b10eeaca8b149de60ab18fbb1fd842a2c2676f100efd1823b6f5",
    "aea4a60588ffefad698d477139e96d5bb2e73944221bb6d4f42ed1a1cb665527",
    "5c13634862a2c4f8ccbfd10aca0baf8316dc497ffb90979befb204bb10e0aa09",
  ],
};

export async function provisionBeginnerPythonWalkthroughs(
  tx: Prisma.TransactionClient,
) {
  if (await tx.learnProvisioning.findUnique({ where: { key: marker } })) return;
  const lessons = await tx.session.findMany({
    where: {
      module: { courseId: beginnerPythonCourseId },
      id: { contains: `${prefix}ledger-` },
      type: {
        in: ["LESSON_INTERACTIVE", "LESSON_WORKSHOP", "EXERCISE_CODING"],
      },
    },
    select: {
      id: true,
      moduleId: true,
      type: true,
      title: true,
      titleVi: true,
      content: true,
      contentVi: true,
      estimatedMinutes: true,
      completionCheck: true,
      initialCode: true,
      codingLanguage: true,
      completionTests: true,
    },
  });
  if (!lessons.length) return;
  const stock = new Map(
    financeWalkthroughStudios.map((studio) => [studio.id, studio]),
  );
  const changed: Record<Role, number> = { lab: 0, practice: 0, code: 0 };
  for (const lesson of lessons) {
    const {
      initialCode,
      codingLanguage,
      completionTests,
      completionCheck,
      ...fields
    } = lesson;
    const start = `${fields.moduleId}-${prefix}`;
    if (!fields.id.startsWith(start)) continue;
    const key = fields.id.slice(start.length);
    const role = roles.find((suffix) => key.endsWith(`-${suffix}`));
    if (!role) continue;
    const studio = stock.get(key.slice(0, -role.length - 1));
    if (!studio) continue;
    const baseline = fingerprints[studio.id]?.[roles.indexOf(role)];
    if (lessonContentFingerprint(lesson) !== baseline) continue;
    const next = financeWalkthroughUpdate(studio);
    const where: Prisma.SessionWhereInput = {
      ...fields,
      completionCheck: {
        equals: completionCheck === null ? Prisma.AnyNull : completionCheck,
      },
    };
    let data: Prisma.SessionUpdateManyMutationInput;
    if (role === "code") {
      const original = studioSessions(studio).find(
        (row) => row.type === "EXERCISE_CODING",
      );
      if (
        original?.type !== "EXERCISE_CODING" ||
        !original.completionTests ||
        codingLanguage !== original.codingLanguage ||
        initialCode !== original.initialCode ||
        !sameTests(completionTests, original.completionTests)
      )
        continue;
      Object.assign(where, {
        initialCode,
        codingLanguage,
        completionTests: { equals: original.completionTests },
      });
      data = {
        completionTests: [...original.completionTests, ...next.extraTests],
      };
    } else {
      data = next[role];
    }
    const result = await tx.session.updateMany({ where, data });
    changed[role] += result.count;
  }
  await tx.learnProvisioning.create({ data: { key: marker } });
  console.info(
    `Intro Python studios: ${changed.lab} labs, ${changed.practice} workshops, ${changed.code} coding suites revised.`,
  );
  return changed;
}

function sameTests(
  saved: Prisma.JsonValue,
  stock: readonly { input: string; expectedOutput: string }[],
) {
  return (
    Array.isArray(saved) &&
    saved.length === stock.length &&
    saved.every(
      (row, index) =>
        row !== null &&
        typeof row === "object" &&
        !Array.isArray(row) &&
        Object.keys(row).length === 2 &&
        row.input === stock[index]?.input &&
        row.expectedOutput === stock[index]?.expectedOutput,
    )
  );
}
