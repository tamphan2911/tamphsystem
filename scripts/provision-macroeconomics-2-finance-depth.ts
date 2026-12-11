import type { Prisma } from "@prisma/client";
import { macroTwoFinanceEvidence } from "../packages/db/prisma/learning-content/macroeconomics-2/finance-reasoning";
import {
  macroTwoFinanceDepth,
  macroTwoFinanceOptionalKeys,
} from "../packages/db/prisma/learning-content/textbook-path/macro-two-finance-depth";
import { macroTwoOutcomes } from "../packages/db/prisma/learning-content/textbook-path/macro-two-outcomes";
import { macroTwoPolicy } from "../packages/db/prisma/learning-content/textbook-path/macro-two-policy";
import {
  provisionMacroTwoDepth,
  provisionMacroTwoReasoningBank,
} from "./provision-macroeconomics-2-opening-depth";

const version = "finance-depth-v1";

export async function provisionMacroTwoFinanceDepth(
  tx: Prisma.TransactionClient,
) {
  const readings = await provisionMacroTwoDepth(tx, {
    version,
    previous: [...macroTwoPolicy, ...macroTwoOutcomes],
    target: macroTwoFinanceDepth,
    optionalKeys: macroTwoFinanceOptionalKeys,
  });
  const marker = await tx.learnProvisioning.findUnique({
    where: { key: `macroeconomics-2-${version}` },
  });
  if (!marker) return { readings, questions: 0 };
  const questions = await provisionMacroTwoReasoningBank(
    tx,
    version,
    macroTwoFinanceEvidence,
    [
      "Match each independent observation to the conclusion it supports.",
      "Ghép từng quan sát độc lập với kết luận được dữ kiện đó hỗ trợ.",
    ],
  );
  return { readings, questions };
}
