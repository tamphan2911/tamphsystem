import { createHash } from "node:crypto";
import type { Prisma } from "@prisma/client";
import { microInheritedLessons } from "../packages/db/prisma/learning-content/microeconomics/inherited-lessons";
import stockLessons from "../packages/db/prisma/learning-content/microeconomics/stock-lesson-fingerprints.json";

const courseId = "microeconomics";
const prefix = `${courseId}-` as const;
type Topic = keyof typeof microInheritedLessons;
const swappedDuopolyBody =
  "f94280d34961c8298cd81cdd54970d6e0b5840cd41533f0c288d2ad4185a272d";

export async function provisionMicroeconomicsInherited(
  tx: Prisma.TransactionClient,
) {
  const topics = Object.keys(microInheritedLessons) as Topic[];
  const scope = {
    module: { courseId },
    type: "LESSON_TEXT",
    assessmentKind: null,
  } as const;
  const rows = await tx.session.findMany({
    where: { ...scope, id: { in: topics.map((topic) => prefix + topic) } },
    select: {
      id: true,
      title: true,
      titleVi: true,
      content: true,
      contentVi: true,
    },
  });
  const changed: string[] = [];
  for (const row of rows) {
    const id = row.id as `${typeof prefix}${Topic}`;
    const topic = id.slice(prefix.length) as Topic;
    const draft = microInheritedLessons[topic];
    if (!draft) continue;
    const fingerprint = createHash("sha256")
      .update(JSON.stringify([row.content, row.contentVi]))
      .digest("hex");
    const isStock =
      fingerprint === stockLessons[id] ||
      (topic === "review-duopoly-workshop" &&
        fingerprint === swappedDuopolyBody);
    if (!isStock) continue;
    const oldTitle =
      topic === "review-market-tax-workshop"
        ? [
            "Calculation workshop: Equilibrium, tax incidence, and welfare",
            "Thực hành tính toán: Cân bằng, gánh nặng thuế và phúc lợi",
          ]
        : topic === "review-duopoly-workshop"
          ? [
              "Calculation workshop: Collusion, Cournot, and deviation incentives",
              "Thực hành tính toán: Hợp tác, Cournot và động cơ đi chệch",
            ]
          : draft.title;
    const rename = row.title === oldTitle[0] && row.titleVi === oldTitle[1];
    const result = await tx.session.updateMany({
      where: { ...scope, ...row },
      data: {
        content: draft.body[0],
        contentVi: draft.body[1],
        ...(rename && { title: draft.title[0], titleVi: draft.title[1] }),
      },
    });
    if (result.count) changed.push(row.id);
  }
  if (changed.length)
    console.info(
      `Microeconomics inherited lessons: ${changed.length} revised.`,
    );
  return changed.sort();
}
