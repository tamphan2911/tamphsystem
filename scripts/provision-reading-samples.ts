import { createHash } from "node:crypto";
import type { Prisma } from "@prisma/client";
import { readingSamples } from "../packages/db/prisma/learning-content/reading-samples";

const digest = (body: string) =>
  createHash("sha256").update(body).digest("hex");

export async function provisionReadingSamples(tx: Prisma.TransactionClient) {
  for (const sample of readingSamples) {
    const key = `reading-sample-v1:${sample.id}`;
    if (await tx.learnProvisioning.findUnique({ where: { key } })) continue;
    const lesson = await tx.session.findFirst({
      where: {
        id: sample.id,
        type: "LESSON_TEXT",
        module: { courseId: sample.courseId },
      },
      select: { id: true, content: true, contentVi: true, titleVi: true },
    });
    if (!lesson?.content || !lesson.contentVi) continue;

    // Both languages must match the published version before replacing either.
    if (
      digest(lesson.content) !== sample.previous[0] ||
      digest(lesson.contentVi) !== sample.previous[1]
    ) {
      console.warn(
        `Reading sample ${sample.id} has changed; keeping the saved content.`,
      );
      continue;
    }

    const result = await tx.session.updateMany({
      where: lesson,
      data: {
        content: sample.body[0],
        contentVi: sample.body[1],
        estimatedMinutes: sample.minutes,
        titleVi:
          sample.titleVi?.[0] === lesson.titleVi
            ? sample.titleVi[1]
            : undefined,
      },
    });
    if (result.count) await tx.learnProvisioning.create({ data: { key } });
  }
}
