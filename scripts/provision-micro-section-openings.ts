import type { Prisma } from "@prisma/client";
import { campusIntro } from "../packages/db/prisma/learning-content/microeconomics/campus-cases";
import {
  microFoundationsIntro,
  microFoundationsIntroTitle,
} from "../packages/db/prisma/learning-content/microeconomics/foundations-depth";
import {
  microOpeningBody,
  microOpeningId,
} from "../packages/db/prisma/learning-content/microeconomics/section-opening-model";
import { microOpeningPlans } from "../packages/db/prisma/learning-content/microeconomics/section-openings";
import { microTextbookDepth } from "../packages/db/prisma/learning-content/textbook-path/micro-depth";
import { textbookMap } from "../packages/db/prisma/learning-content/textbook-path/model";

type Key = keyof typeof microOpeningPlans;
type LocalizedLesson = {
  title: string;
  titleVi: string | null;
  content: string | null;
  contentVi: string | null;
};

export function stockMicroOpenings(key: Key): LocalizedLesson[] {
  const original = campusIntro(key);
  const versions = microTextbookDepth.find(
    ({ previous }) => previous.moduleId === `microeconomics-${key}`,
  );
  const stock: LocalizedLesson[] = [original];
  if (versions)
    for (const version of [versions.previous, versions.next])
      stock.push({
        title: original.title,
        titleVi: original.titleVi,
        content: textbookMap(version, 0),
        contentVi: textbookMap(version, 1),
      });
  if (key === "foundations")
    stock.push({
      title: microFoundationsIntroTitle[0],
      titleVi: microFoundationsIntroTitle[1],
      content: microFoundationsIntro[0],
      contentVi: microFoundationsIntro[1],
    });
  return stock;
}

export async function provisionMicroSectionOpenings(
  tx: Prisma.TransactionClient,
) {
  const scope = { courseId: "microeconomics" };
  const modules = await tx.module.findMany({
    where: scope,
    select: {
      id: true,
      sessions: {
        take: 1,
        orderBy: [{ order: "asc" }, { id: "asc" }],
        select: {
          id: true,
          order: true,
          type: true,
          assessmentKind: true,
          title: true,
          titleVi: true,
          content: true,
          contentVi: true,
          estimatedMinutes: true,
        },
      },
    },
  });
  let revised = 0;
  for (const {
    id,
    sessions: [first],
  } of modules) {
    const key = id.slice("microeconomics-".length) as Key;
    if (
      !Object.hasOwn(microOpeningPlans, key) ||
      first?.id !== microOpeningId(key) ||
      first.type !== "LESSON_INTRODUCTION" ||
      first.assessmentKind
    )
      continue;
    if (
      !stockMicroOpenings(key).some(
        (stock) =>
          stock.title === first.title &&
          stock.titleVi === first.titleVi &&
          stock.content === first.content &&
          stock.contentVi === first.contentVi,
      )
    )
      continue;
    const plan = microOpeningPlans[key];
    const result = await tx.session.updateMany({
      where: { ...first, moduleId: id, module: scope },
      data: {
        title: plan.title[0],
        titleVi: plan.title[1],
        content: microOpeningBody(key, plan, 0),
        contentVi: microOpeningBody(key, plan, 1),
        ...(first.estimatedMinutes === 6 ? { estimatedMinutes: 12 } : {}),
      },
    });
    revised += result.count;
  }
  return revised;
}
