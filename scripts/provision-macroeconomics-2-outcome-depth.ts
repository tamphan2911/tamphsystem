import type { Prisma } from "@prisma/client";
import { macroTwoOutcomeEvidence } from "../packages/db/prisma/learning-content/macroeconomics-2/outcome-reasoning";
import { macroTwoOutcomeDepth } from "../packages/db/prisma/learning-content/textbook-path/macro-two-outcome-depth";
import { macroTwoOutcomes } from "../packages/db/prisma/learning-content/textbook-path/macro-two-outcomes";
import {
  provisionMacroTwoDepth,
  provisionMacroTwoReasoningBank,
} from "./provision-macroeconomics-2-opening-depth";

const version = "outcome-depth-v1";

export async function provisionMacroTwoOutcomeDepth(
  tx: Prisma.TransactionClient,
) {
  const readings = await provisionMacroTwoDepth(tx, {
    version,
    previous: macroTwoOutcomes,
    target: macroTwoOutcomeDepth,
    optionalKeys: [],
  });
  if (
    !(await tx.learnProvisioning.findUnique({
      where: { key: `macroeconomics-2-${version}` },
    }))
  )
    return { readings, questions: 0 };
  const questions = await provisionMacroTwoReasoningBank(
    tx,
    version,
    macroTwoOutcomeEvidence,
    [
      "Match each independent observation to the conclusion it supports.",
      "Ghép từng quan sát độc lập với kết luận được dữ kiện đó hỗ trợ.",
    ],
  );
  return { readings, questions };
}
