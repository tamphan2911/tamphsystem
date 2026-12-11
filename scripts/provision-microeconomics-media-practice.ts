import { Prisma } from "@prisma/client";
import {
  microMediaPractice,
  microVideoAlternative,
  microVideoBody,
  type MicroVideoKey,
} from "../packages/db/prisma/learning-content/microeconomics/media-practice";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

const courseId = "microeconomics";
const plans = new Map(
  (Object.keys(microMediaPractice) as MicroVideoKey[]).map((key) => [
    courseId + "-" + microMediaPractice[key].id,
    key,
  ]),
);

export async function provisionMicroeconomicsMediaPractice(
  tx: Prisma.TransactionClient,
) {
  const scope = {
    module: { courseId },
    type: "LESSON_VIDEO",
    resourceUrl: null,
    transcriptUrl: null,
    transcriptUrlVi: null,
  } as const;
  const rows = await tx.session.findMany({
    where: { ...scope, id: { in: [...plans.keys()] } },
    select: {
      id: true,
      content: true,
      contentVi: true,
      title: true,
      titleVi: true,
      estimatedMinutes: true,
      completionCheck: true,
      videoUrl: true,
    },
  });
  let revised = 0;
  for (const { completionCheck, ...prior } of rows) {
    const key = plans.get(prior.id)!;
    if (
      completionCheck !== null ||
      prior.videoUrl !== `https://www.youtube.com/watch?v=${key}` ||
      lessonContentFingerprint({ ...prior, completionCheck }) !==
        microMediaPractice[key].fingerprint
    )
      continue;
    const { count } = await tx.session.updateMany({
      where: {
        ...scope,
        ...prior,
        completionCheck: { equals: Prisma.AnyNull },
      },
      data: {
        ...microVideoAlternative(key),
        content: microVideoBody(key, 0),
        contentVi: microVideoBody(key, 1),
      },
    });
    revised += count;
  }
  if (revised)
    console.info(`Microeconomics: ${revised} video study guides updated.`);
  return revised;
}
