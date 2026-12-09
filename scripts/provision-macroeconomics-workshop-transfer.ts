import { Prisma } from "@prisma/client";
import {
  expandMacroWorkshop,
  type MacroWorkshopKey,
} from "../packages/db/prisma/learning-content/macroeconomics/workshop-transfer";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

const courseId = "macroeconomics-1";
const stock = {
  "expenditure-inventory-forecast":
    "d76354475f826d506ebe8e4fac2da2e7dc77a857972dab4a23996d383be74731",
  "expenditure-compare-mpc":
    "7303458043c2fd2424bdfcb3bb31ff2d273b874cb8286acf4350fb7b624de0ef",
  "fiscal-budget-brief":
    "7c59513ce922800ff29bfb710264276f718b4feb0988be8fc9f23f1d398f6fb6",
  "fiscal-stabilization-memo":
    "2c4fc124ebd4be5f1a008cf3c46596f8cee3c9312b4d850311cc38db747e6d1e",
  "inflation-inflation-case":
    "56da3bf9c60603929ee6641153cda01e4b7678f72c953f5414993678f11b541e",
  "inflation-phillips-data-case":
    "cbfad03db86a48c16b7c584772f8e0494f4a72230a09b2c8d2e3449bfe4c41f2",
  "islm-policy-coordination":
    "35736fd44d1fbb68669c64d0bfdf1b6b7e7030456a318e6470082f3bbd5187cb",
  "islm-model-choice":
    "1b9345b40e53895d6d0468c365350c258af589ca4c859821a7c0b8bc6ed5eb63",
  "measurement-basket-audit":
    "49c3f8386a3477bebd79320ef8c750ac824f1cabc42ded19f0dbb6ade983cc18",
  "measurement-national-ledger":
    "ed928f39452ada4cfc30af01b68c98361895e6123c35e13c660aa11225cbff4a",
  "money-bank-ledger":
    "70717f4064d53b70bb3a5f46a85530844c87b54e4d3ff9190c1422215d04f47d",
  "money-policy-rates-case":
    "78749b6ef9d6d4a0357596e94c4fea9e241c9e9040ae0e76d797a36dd08c1c7e",
  "open-contract-exposure":
    "592863ddef2b50c04b3597a4d7e358dac3dff1234413ca3f22a052cec14fc464",
  "open-policy-regime-brief":
    "043edbe1980e97d05e29135555c7087143eb1ee4c17de34eebf44ecfb53c0987",
  "overview-diagnose-quarter":
    "a7f00d327473487e7b3abc1a671bfe1ecb6c96e428c90e9ce015b90cc7e27e53",
  "overview-potential-revision":
    "8829c5f569d8c3561fbfac3f2deb45e3bc47654f836a2fdf5d8e0dd801bdda87",
} satisfies Record<MacroWorkshopKey, string>;

export async function provisionMacroeconomicsWorkshopTransfer(
  tx: Prisma.TransactionClient,
) {
  const scope = { module: { courseId }, type: "LESSON_WORKSHOP" } as const;
  const targets = new Map(
    (Object.keys(stock) as MacroWorkshopKey[]).map((key) => [
      `${courseId}-${key}`,
      key,
    ]),
  );
  const sessions = await tx.session.findMany({
    where: { ...scope, id: { in: [...targets.keys()] } },
    select: {
      id: true,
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
    const key = targets.get(row.id);
    if (
      !key ||
      !row.content ||
      !row.contentVi ||
      lessonContentFingerprint({ ...row, completionCheck }) !== stock[key]
    )
      continue;
    const content = expandMacroWorkshop(key, row.content, 0);
    const contentVi = expandMacroWorkshop(key, row.contentVi, 1);
    if (!content || !contentVi) continue;
    const result = await tx.session.updateMany({
      where: {
        ...scope,
        ...row,
        completionCheck: {
          equals: completionCheck === null ? Prisma.AnyNull : completionCheck,
        },
      },
      data: { content, contentVi, estimatedMinutes: 22 },
    });
    revised += result.count;
  }
  if (revised)
    console.info(`Macroeconomics I: ${revised} inherited workshops revised.`);
  return revised;
}
