import { createHash } from "node:crypto";
import type { Prisma } from "@prisma/client";
import {
  mlTheoryBody,
  mlTheoryFirst,
} from "../packages/db/prisma/learning-content/uel/ml-theory-first";

const prefix = "machine-learning-";
const suffix = "-concept";
type Topic = keyof typeof mlTheoryFirst;

// Stock bilingual bodies after the earlier teaching-depth migrations.
const stock: Record<Topic, string> = {
  "learning-paradigms":
    "1a84eab2e22658529637d6985d20be6f627faf1f561477d8b2259271d68862af",
  "linear-line":
    "7de36f47b7e6f93858f991ab293b15cccc0f36f33701319c3431d7daed7437e0",
  "logistic-log-odds":
    "6335c7aea97bfefa5dc7b0303833e6b96ff2cfa52038f71e2e51dbbfe3124604",
  "neighbors-example-based":
    "25dd4acd2f1a6901115a671ac96d0cbfd4ee6ed6068ba6982e7751ba4ddde9ae",
  "bayes-bayes-rule":
    "a67a885b9e78cbf1fd6c95cfab60ee1e49e84f9f9ba78e61f77069442b66e796",
  "svm-margin":
    "cb1a89b1d4e596bafd3ee9c95f87464a47510cf4242ebb35b229b1fdc0783fe3",
  "trees-split":
    "405d9584f520150ee7b8664b66c8d019af7556623ca527269aa8e43a608ee3d6",
  "ensembles-bagging":
    "f2cb62887aa20f9681b3005f0161e0f1d77e8f8cea13485da7c1a40fb8e92bbf",
};

export async function provisionMlTheoryFirst(tx: Prisma.TransactionClient) {
  const scope = {
    type: "LESSON_TEXT",
    module: { courseId: "machine-learning" },
  } as const;
  const rows = await tx.session.findMany({
    where: {
      ...scope,
      id: { in: Object.keys(stock).map((key) => prefix + key + suffix) },
    },
    select: { id: true, content: true, contentVi: true },
  });
  let revised = 0;
  for (const row of rows) {
    const topic = row.id.slice(prefix.length, -suffix.length) as Topic;
    if (!row.content || !row.contentVi) continue;
    const fingerprint = createHash("sha256")
      .update(JSON.stringify([row.content, row.contentVi]))
      .digest("hex");
    if (fingerprint !== stock[topic]) continue;
    const theory = mlTheoryFirst[topic];
    const changed = await tx.session.updateMany({
      where: { ...scope, ...row },
      data: {
        content: mlTheoryBody(theory, row.content, 0),
        contentVi: mlTheoryBody(theory, row.contentVi, 1),
      },
    });
    revised += changed.count;
  }
  if (revised)
    console.info(
      "Machine Learning theory: " + revised + " opening readings expanded.",
    );
  return revised;
}
