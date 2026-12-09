import { Prisma } from "@prisma/client";
import {
  macroStudioInterpretation,
  type MacroStudioKey,
} from "../packages/db/prisma/learning-content/macroeconomics/studio-interpretation";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

const courseId = "macroeconomics-1";
const stock: Readonly<Record<string, string>> = {
  "expenditure-study-studios-v1-macro-inventory-lab":
    "3db9414471e7fdfa606780a8e1e081693e820fc0263f02f087f73538ac29a004",
  "expenditure-study-studios-v1-macro-inventory-practice":
    "5c93f06e5f8b8073fd7a3a1db23e0e3fa8d0fa1f02d21c7d0617e8849b32144b",
  "expenditure-study-studios-v1-macro-leakage-lab":
    "bd84884d1e817ca4e7beac6a326434115cf4e03829f0dde85e87a8d3073b5e86",
  "expenditure-study-studios-v1-macro-leakage-practice":
    "9e3142f5b5a6123c2b225633a4f739f55ca98516fb0a717a1c90b204d3a35aa1",
  "fiscal-study-studios-v1-macro-primary-lab":
    "45e2b092b473a8c5eabf54c33a5eb716bae3745427e0acf8f9009ea9139b5490",
  "fiscal-study-studios-v1-macro-primary-practice":
    "89c2cb2a34abd37e8b95523ea7e29c1316a02f7dbe2bd954ebe2c07b3401b1d2",
  "fiscal-study-studios-v1-macro-stabilizer-lab":
    "468d5580c2e4dfa2636af0999b6db32f0d3fd1f2dd5f0bcea53e4385443c1f1d",
  "fiscal-study-studios-v1-macro-stabilizer-practice":
    "7a0add97d2ecfedf764aea73f5ef445c3dd92e2d5b69c6fa59e1890ccf1e491b",
  "inflation-study-studios-v1-macro-disinflation-lab":
    "4187e791d72a72691ea4519a65e1b0a8ec862fb2e97a731db327d03c00ec85f5",
  "inflation-study-studios-v1-macro-disinflation-practice":
    "dfda830000687ac90b552f0b5ead3ae1a69a694cf2cbe83c6b57e7a9ff9ec7e8",
  "inflation-study-studios-v1-macro-phillips-shock-lab":
    "6cc1229e9dc298d0ef294f39a29a527d0d05098810754ed7634508e99bf24c79",
  "inflation-study-studios-v1-macro-phillips-shock-practice":
    "bb56bb0c355d7f97ee076dcf0bf72288ec9a20c77a1b0e28b542affaa71bc7d4",
  "islm-study-studios-v1-macro-is-interest-lab":
    "60f49d5602876bae39bb3680e168bd40cd287e6272b07e67b5a38fa59e5fbd9d",
  "islm-study-studios-v1-macro-is-interest-practice":
    "a85a0b330489820e4d8216f14603d274209e927b6aef000e797450ffc9539938",
  "islm-study-studios-v1-macro-lm-balance-lab":
    "bd8ba7be18626a1f7c7e9b5ae7a2ba2882a6ac5ddedb19eeb95c6897e762dd3f",
  "islm-study-studios-v1-macro-lm-balance-practice":
    "37d7a9ca478fd74c25808510d2a36b6b07eb5ce175de784c579d91efef3dc49a",
  "measurement-study-studios-v1-macro-deflate-lab":
    "b6810b78cafe06ef99f9c2cd20a748f9a93cfc17b87c4413b61e0851b8e4ef49",
  "measurement-study-studios-v1-macro-deflate-practice":
    "0d2f09c8be704193c5047774a55be3057f35dcdc73cb03b523824fd474d2397e",
  "measurement-study-studios-v1-macro-participation-lab":
    "b6b33275a3ca18860c018256d216e69247000c7dfc2a4ef7a567daa358a371c3",
  "measurement-study-studios-v1-macro-participation-practice":
    "6c67bd8825acd799c4626af15a6c43ad72c653e8badb613064e57fdbebcc6ec1",
  "money-study-studios-v1-macro-real-rate-lab":
    "670a4085ea7a9e5cabd7105920a6665e99417df3d58b9a71a6a65d0665b0f137",
  "money-study-studios-v1-macro-real-rate-practice":
    "b06f19df0e1e054ab5dde0abab36de9e5a42eb1671b8aa9915cd4fa781001ff8",
  "money-study-studios-v1-macro-reserves-lab":
    "d6ef433a26363e28211195ccad9b828624b0901acbf5f8c8a45c165ec1df195c",
  "money-study-studios-v1-macro-reserves-practice":
    "2a7e026c3e1a3aa342eeae0b1c7e832909678311eb85b1feda61b5435200e0f3",
  "open-study-studios-v1-macro-exchange-quote-lab":
    "35dd7aa813196cbc6f4829cd0b9971115b932348bf1cbb8c5937d5522ef7b491",
  "open-study-studios-v1-macro-exchange-quote-practice":
    "7c4f82d5753c95db5c24744f03c8fb4a0c6d8a5d5bcf334735537c53d3147abf",
  "open-study-studios-v1-macro-saving-investment-lab":
    "992c6096357b1e615f2f40015adc9bcd1d1f1fcc740c5f8e594d786e5f73c065",
  "open-study-studios-v1-macro-saving-investment-practice":
    "76483b85920c583be741b9ce34cbaf882c9138e0fd6444d827c0b0a7bc7bc4b7",
  "overview-study-studios-v1-macro-gap-lab":
    "49c6b886584d3076f5b654f541eb8e9755d1faeffed0c294354a230a33a9e37b",
  "overview-study-studios-v1-macro-gap-practice":
    "6c83d431c6dbd5925e6fff73205a2dd7526900ce62cbd13f14f669cbb9dcd8bd",
  "overview-study-studios-v1-macro-stocks-lab":
    "639db6ea584a68b6c0a686ead7a6b19bec93f978267d9256f8f494076747967f",
  "overview-study-studios-v1-macro-stocks-practice":
    "1801fd4210891e2fe6fe88b9b5cd8d645e1db1a28e2d9ffbb52c96f2e8e04e41",
};

export async function provisionMacroeconomicsStudioInterpretation(
  tx: Prisma.TransactionClient,
) {
  const scope = { module: { courseId } };
  const sessions = await tx.session.findMany({
    where: {
      ...scope,
      id: { in: Object.keys(stock).map((key) => courseId + "-" + key) },
    },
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
  for (const { completionCheck, ...row } of sessions) {
    if (
      lessonContentFingerprint({ ...row, completionCheck }) !==
      stock[row.id.slice(courseId.length + 1)]
    )
      continue;
    const match = /-study-studios-v1-(macro-[a-z-]+)-(lab|practice)$/.exec(
      row.id,
    );
    if (!match) continue;
    const key = match[1] as MacroStudioKey;
    const role = match[2] as "lab" | "practice";
    const lab = role === "lab";
    if (row.type !== (lab ? "LESSON_INTERACTIVE" : "LESSON_WORKSHOP")) continue;
    const result = await tx.session.updateMany({
      where: {
        ...scope,
        ...row,
        completionCheck: {
          equals: completionCheck === null ? Prisma.AnyNull : completionCheck,
        },
      },
      data: {
        content: macroStudioInterpretation(key, 0)[role],
        contentVi: macroStudioInterpretation(key, 1)[role],
        estimatedMinutes: lab ? 14 : 18,
      },
    });
    revised += result.count;
  }
  if (revised)
    console.info(
      `Macroeconomics I: ${revised} studio and practice lessons revised.`,
    );
  return revised;
}
