import { createHash } from "node:crypto";
import type { Prisma } from "@prisma/client";
import { sectionOpenings } from "../packages/db/prisma/learning-content/section-openings";
import {
  openingBody,
  openingId,
} from "../packages/db/prisma/learning-content/section-openings/model";
import history from "./section-opening-stock.json";

const stock: Readonly<Record<string, Readonly<Record<string, string>>>> =
  history;

export async function provisionSectionOpenings(tx: Prisma.TransactionClient) {
  const revised: Record<string, number> = {};
  const modules = await tx.module.findMany({
    where: { courseId: { in: Object.keys(sectionOpenings) } },
    select: {
      id: true,
      courseId: true,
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
        },
      },
    },
  });
  for (const {
    id,
    courseId,
    sessions: [first],
  } of modules) {
    const key = id.slice(courseId.length + 1);
    const plan = sectionOpenings[courseId]?.[key];
    if (
      !plan ||
      first?.id !== openingId(courseId, key) ||
      first.type !== "LESSON_INTRODUCTION" ||
      first.assessmentKind
    )
      continue;
    const fingerprint = createHash("sha256")
      .update(
        JSON.stringify([
          first.title,
          first.titleVi,
          first.content,
          first.contentVi,
        ]),
      )
      .digest("hex");
    if (fingerprint !== stock[courseId]?.[key]) continue;
    const { count } = await tx.session.updateMany({
      where: { ...first, moduleId: id, module: { courseId } },
      data: {
        title: plan.title[0],
        titleVi: plan.title[1],
        content: openingBody(courseId, key, plan, 0),
        contentVi: openingBody(courseId, key, plan, 1),
      },
    });
    revised[courseId] = (revised[courseId] ?? 0) + count;
  }
  return revised;
}
