import type { Prisma } from "@prisma/client";
import {
  buildMacroeconomics,
  macroeconomics,
} from "../packages/db/prisma/learning-content/macroeconomics";
import {
  buildMicroeconomics,
  microeconomics,
} from "../packages/db/prisma/learning-content/microeconomics";
import { microEnrichment } from "../packages/db/prisma/learning-content/microeconomics/enrichment";
import type { SolutionStyle } from "../packages/db/prisma/learning-content/worked-solutions";

function calculationBodies(style: SolutionStyle) {
  const body = (
    prefix: string,
    lesson: { key: string; content: string; contentVi: string },
  ) => [`${prefix}-${lesson.key}`, [lesson.content, lesson.contentVi]] as const;
  return new Map([
    ...buildMicroeconomics(style).flatMap((chapter, index) => {
      const prefix = `${microeconomics.id}-${chapter.key}`;
      const clinic = microEnrichment(chapter.key, index, style)?.clinic;
      return [
        ...chapter.lessons.filter(({ key }) => key.endsWith("-workshop")),
        ...(clinic ? [clinic] : []),
      ].map((lesson) => body(prefix, lesson));
    }),
    ...buildMacroeconomics(style).flatMap((chapter) =>
      chapter.sequence
        .filter(({ key }) => key.startsWith("guided-calculation-"))
        .map((lesson) => body(`${macroeconomics.id}-${chapter.key}`, lesson)),
    ),
  ]);
}

export function reviseWorkedSolution(
  body: string | null,
  previous: string,
  next: string,
) {
  // Match the full generated workshop inside any surrounding reading enrichment.
  return body?.replace(previous, () => next) ?? null;
}

export async function provisionWorkedSolutions(tx: Prisma.TransactionClient) {
  const key = "worked-solutions-v1";
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return;
  const original = calculationBodies("legacy");
  const updated = calculationBodies("worked");
  const sessions = await tx.session.findMany({
    where: { id: { in: [...original.keys()] } },
    select: { id: true, content: true, contentVi: true },
  });
  if (!sessions.length) return;
  for (const row of sessions) {
    const prior = original.get(row.id);
    const next = updated.get(row.id);
    if (!prior || !next) continue;
    const content = reviseWorkedSolution(row.content, prior[0], next[0]);
    const contentVi = reviseWorkedSolution(row.contentVi, prior[1], next[1]);
    if (content === row.content && contentVi === row.contentVi) continue;
    await tx.session.updateMany({
      where: { id: row.id, content: row.content, contentVi: row.contentVi },
      data: { content, contentVi },
    });
  }
  await tx.learnProvisioning.create({ data: { key } });
}
