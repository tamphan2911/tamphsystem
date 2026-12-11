import type { Prisma } from "@prisma/client";
import { macroTwoPolicyEvidence } from "../packages/db/prisma/learning-content/macroeconomics-2/policy-reasoning";
import { macroTwoPolicy } from "../packages/db/prisma/learning-content/textbook-path/macro-two-policy";
import {
  macroTwoPolicyDepth,
  macroTwoPolicyOptionalKeys,
} from "../packages/db/prisma/learning-content/textbook-path/macro-two-policy-depth";
import {
  provisionMacroTwoDepth,
  provisionMacroTwoReasoningBank,
} from "./provision-macroeconomics-2-opening-depth";

const version = "policy-depth-v1";

export async function provisionMacroTwoPolicyDepth(
  tx: Prisma.TransactionClient,
) {
  const readings = await provisionMacroTwoDepth(tx, {
    version,
    previous: macroTwoPolicy,
    target: macroTwoPolicyDepth,
    optionalKeys: macroTwoPolicyOptionalKeys,
  });
  const marker = await tx.learnProvisioning.findUnique({
    where: { key: `macroeconomics-2-${version}` },
  });
  if (!marker) return { readings, questions: 0 };
  const questions = await provisionMacroTwoReasoningBank(
    tx,
    version,
    macroTwoPolicyEvidence,
    [
      "Match each independent observation to the conclusion it supports.",
      "Ghép từng quan sát độc lập với kết luận được dữ kiện đó hỗ trợ.",
    ],
  );
  return { readings, questions };
}
