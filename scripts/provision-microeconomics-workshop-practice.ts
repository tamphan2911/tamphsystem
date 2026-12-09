import { Prisma } from "@prisma/client";
import {
  workshopPractice,
  workshopSections,
} from "../packages/db/prisma/learning-content/microeconomics/workshop-practice";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

const stock = {
  foundations:
    "d294f29cfca264318fab1ab8307581939842c1f47f34d86ac3a53afe4d70c69c",
  markets: "5344a7087ee4eff36128e74af911f1d0557d90feca1341e77775e84067fd939a",
  consumer: "898a28cf70e7deceb4aaef4938555c027411a616e6c9d8e6c65152a7a94cc748",
  production:
    "90b944192429e851df30619f6941e574280a208ba488b4251191a6267daeecb2",
  costs: "01c2b26e349fdaba37b875bcbba01c7d7ba6d72f5d5c6b0242e1d09709c6aed8",
  competition:
    "1f2aa1f480229bd97e002f3734b04dcb23575f8f9bdab6fb43a87f81e00fa755",
  monopoly: "17d7c2677c677edb0bb49f48463c53afa828d61ab8b6a9aeda110d7133a555bd",
  imperfect: "b9618c7891d983de82558b6501e7e78f0d1babe719f32aadb49d7462f23161c1",
  factors: "6c1e5f8f26015fc78c6e946876c53779eabc0836017f838245d092e6ee0c4c30",
  review: "6618fc97437244dc4e23bb2fb9432c4599654b888d5d4cbbf9478efb1f0bb8d3",
};

export async function provisionMicroeconomicsWorkshopPractice(
  tx: Prisma.TransactionClient,
) {
  const scope = {
    module: { courseId: "microeconomics" },
    type: "LESSON_WORKSHOP",
  } as const;
  const sections = new Map(
    workshopSections.map((key) => [
      `microeconomics-${key}-concept-workshop`,
      key,
    ]),
  );
  const rows = await tx.session.findMany({
    where: { ...scope, id: { in: [...sections.keys()] } },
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
  for (const { completionCheck, ...row } of rows) {
    const key = sections.get(row.id);
    if (
      !key ||
      !row.content ||
      !row.contentVi ||
      lessonContentFingerprint({ ...row, completionCheck }) !== stock[key]
    )
      continue;
    const result = await tx.session.updateMany({
      where: {
        ...scope,
        ...row,
        completionCheck: {
          equals: completionCheck === null ? Prisma.AnyNull : completionCheck,
        },
      },
      data: {
        content: workshopPractice(key, row.content, 0),
        contentVi: workshopPractice(key, row.contentVi, 1),
        estimatedMinutes: 18,
      },
    });
    revised += result.count;
  }
  if (revised)
    console.info(
      `Microeconomics: ${revised} concept workshops gained independent practice.`,
    );
  return revised;
}
