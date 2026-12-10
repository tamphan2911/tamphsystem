import { Prisma } from "@prisma/client";
import {
  macroTwoCourse,
  macroTwoDraft,
} from "../packages/db/prisma/learning-content/macroeconomics-2";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

// Fingerprints of the released bilingual bodies, metadata and checks before this revision.
const stock: Record<string, string> = {
  "labor-wage-setting":
    "01c4ea2c3ad7fa390c23f5b21e96aa50ebcb492399448599820da1ceffcd1e71",
  "labor-price-setting":
    "0ea5d540b94892297cf06a679c734bc2e2aad9ab29e9d199c1c3ccca1da64b1a",
  "labor-wage-price-lab":
    "4d343fabccc42716983c44391bf37da183658ee164ff6c10cc059fcf648231db",
  "labor-wage-bill-case":
    "94ea325b90316b4651c00c10317e558dcc2e8761f1ed905ae86647738a4e3f71",
  "demand-income-news":
    "9d42b6e7513f4e1384f7f8904c7f2fb68ca1749cf4fc39cecc7f035599e30f36",
  "demand-borrowing-lab":
    "660741d87923067c6b4135bf5f9b3e455c4e0d9b832911f037823565dcb924a1",
  "demand-investment-hurdle":
    "645f25b5c95e46d5187714978220236c72ef20dea971cbc24b73014c70751742",
  "inflation-phillips-decomposition":
    "e7d36cfcf8423b7f763298ce6164b4bf81adc63011207eed9d0a065109b67011",
  "inflation-expectations-after-shock":
    "d1b8f6afcddf46ea5968d81b57bb51796a5dd707462173ea37a4c385d33ba413",
  "inflation-monetary-response-lag":
    "2c446e257ec686f68bc590e391941e96ac104d5b47c5e1057bdd5212db3205f2",
  "inflation-inflation-brief":
    "5a150f11c52e46e156f7c9b90400a628b7ff513d92026db9c5141f96de94dc1c",
  "fiscal-automatic-stabilizers":
    "4f95a6a8569e5e2141a35f9deb3bb536449bb9795d8e9a6c7edefc243b17f551",
  "fiscal-debt-ratio-reconciliation":
    "fa18c64e46a0c5a31fe915e4156981b17f903f9e19725c5ed59ebe91a7f12ffd",
  "fiscal-timing-and-multiplier":
    "9773422f7f96d99b0961073d227d30ea3e51e67b387f5d62755ecf449331171b",
  "fiscal-debt-scenarios-brief":
    "3803cdad14aa2623128f77f6115aa8654f6bf74d3940257f024c81e6cb7c99c1",
  "banking-payments-and-reserves":
    "fd7cabcb98ce945b51642da09ea760061bf866ff792268e08726bf81a1413e3b",
  "banking-loan-deposit-settlement":
    "d2cd3b8554b3879a9d8fde734d0254971b37d1502f00790d2d12573b8855ee7c",
  "banking-liquidity-capital":
    "014f807d2505fb951cb69c84d24f9790f03d8bb021d1210793808b5be5081fae",
  "banking-banking-ledger-brief":
    "82a775d5a2ee2684609a0b5a92c660b57d043dec5a76f19d00c4574bf4052280",
  "open-economy-exchange-rate-quote":
    "9f4fa2a1e95494f328b3ed4ce6cb5b935b4b6447830042172c4c051608838f8a",
  "open-economy-comparing-currency-returns":
    "86e43e226f98a6a4704b87ed04586594bf3c61e3154db84a0fb850a35884822d",
  "open-economy-float-or-defend":
    "2e5b5c8968743c0657b71907d7bb82cdd1dee0d6308714e2663d0b5c8f8f1d11",
  "open-economy-reserves-scenario-brief":
    "ebf75535b2e3ea063a891e023b2466b6a5ea28e0deb399fb2e9adcf5b375949c",
  "crisis-collateral-and-haircut":
    "0b223fcab0fecd0ae0c8271941486952e8316c08dbe48c21475ed857dfae304f",
  "crisis-fire-sale-feedback":
    "814f101688e2d8b08d69b3fa770dbf6f1f1c517e19d2b08b079138a87d03db15",
  "crisis-crisis-financing-and-capital":
    "bac01f1544c471a37288f474b49c465bbc6a7e84c03f4b0535ed1873cabb7213",
  "crisis-counterparty-crisis-brief":
    "73e26bfa2ea01dc530e6be28c1cfe8406c304ff3a19e02a66f7d5a09ee219e75",
  "growth-growth-accounting":
    "5b465fd378f25bb04aba6cb2a19b4d6feaa130b3c056758bcd5813c0e215fa65",
  "growth-capital-replacement":
    "612b3b3642855b2e0522e2a6b06c71a5006c7a362e82ad307fb0b3c4b849ef5b",
  "growth-steady-state-level-growth":
    "ce527c273bd6b274416e6be21addf2fbcdaf0622fe4f1b8cee56f0038d9999d7",
  "growth-conditional-convergence-brief":
    "71888c34ed4e9e3f353a3bd3918f976b2283a0aaebf0c488ed24a5be8703e77f",
};

export async function provisionMacroeconomicsTwoTheory(
  tx: Prisma.TransactionClient,
) {
  const courseId = macroTwoCourse.id;
  const targets = new Map(
    macroTwoDraft.flatMap(({ key, lessons }) =>
      lessons.flatMap((lesson) => {
        const suffix = `${key}-${lesson.key}`;
        return stock[suffix]
          ? [
              [
                `${courseId}-${suffix}`,
                { lesson, fingerprint: stock[suffix] },
              ] as const,
            ]
          : [];
      }),
    ),
  );
  const saved = await tx.session.findMany({
    where: { module: { courseId }, id: { in: [...targets.keys()] } },
    select: {
      id: true,
      type: true,
      title: true,
      titleVi: true,
      content: true,
      contentVi: true,
      estimatedMinutes: true,
      completionCheck: true,
    },
  });
  let revised = 0;
  for (const { completionCheck, ...row } of saved) {
    const target = targets.get(row.id);
    if (
      !target ||
      row.type !== target.lesson.type ||
      lessonContentFingerprint({ ...row, completionCheck }) !==
        target.fingerprint
    )
      continue;
    const { count } = await tx.session.updateMany({
      where: {
        ...row,
        module: { courseId },
        completionCheck: {
          equals: completionCheck === null ? Prisma.AnyNull : completionCheck,
        },
      },
      data: {
        content: target.lesson.content,
        contentVi: target.lesson.contentVi,
      },
    });
    revised += count;
  }
  return revised;
}
