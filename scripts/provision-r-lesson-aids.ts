import { createHash } from "node:crypto";
import { Prisma } from "@prisma/client";
import { assessmentPlacement } from "../apps/web/sites/learn/lib/assessmentStructure";
import { rHoseClose } from "../packages/db/prisma/learning-content/market-snapshots";
import { buildUelCourse } from "../packages/db/prisma/learning-content/uel";
import { buildBank } from "../packages/db/prisma/learning-content/uel/bank";
import { financeRModules } from "../packages/db/prisma/learning-content/uel/finance-r";
import { addRLessonAids } from "../packages/db/prisma/learning-content/uel/r-lesson-aids";
import {
  marketPool,
  rMarketQuestion,
} from "../packages/db/prisma/learning-content/uel/r-market-bank";

const courseId = rHoseClose.courseId;
const aidsVersion = "r-lesson-aids-v1:";
const bankVersion = "r-market-bank:";
const stringify = (value: unknown) =>
  JSON.stringify(value, (_, item) =>
    item && typeof item === "object" && !Array.isArray(item)
      ? Object.fromEntries(
          Object.keys(item)
            .sort()
            .map((key) => [key, item[key]]),
        )
      : item,
  );
function fingerprint(row: {
  prompt: string;
  promptVi?: string | null;
  definition: unknown;
  definitionVi?: unknown;
}) {
  return createHash("sha256")
    .update(
      stringify([row.prompt, row.promptVi, row.definition, row.definitionVi]),
    )
    .digest("hex");
}

export async function provisionRLessonAids(tx: Prisma.TransactionClient) {
  const [sessions, marks] = await Promise.all([
    tx.session.findMany({
      where: { module: { courseId } },
      select: { id: true, moduleId: true, content: true, contentVi: true },
    }),
    tx.learnProvisioning.findMany({
      where: {
        OR: [
          { key: { startsWith: aidsVersion } },
          { key: { startsWith: bankVersion } },
        ],
      },
      select: { key: true },
    }),
  ]);
  if (!sessions.length) return { lessons: 0, questions: 0 };
  const done = new Set(marks.map(({ key }) => key));
  const markers: { key: string }[] = [];
  for (const { id, moduleId, content, contentVi } of sessions) {
    const key = aidsVersion + id;
    if (done.has(key) || !content || !contentVi) continue;
    const en = addRLessonAids(moduleId, id, content, 0);
    const vi = addRLessonAids(moduleId, id, contentVi, 1);
    if (en === content || vi === contentVi) continue;
    const saved = await tx.session.updateMany({
      where: { id, content, contentVi },
      data: { content: en, contentVi: vi },
    });
    if (saved.count) markers.push({ key });
  }
  const lessons = markers.length;

  const { modules } = buildUelCourse(courseId, financeRModules);
  const placement = assessmentPlacement(modules);
  if (!placement) throw new Error("R assessments are missing");
  const scopes = [
    [
      `${marketPool}-section-review-v1`,
      "SECTION_REVIEW",
      modules.filter(({ id }) => id === marketPool),
    ],
    [
      `${courseId}-midterm-v1`,
      "MIDTERM",
      modules.filter(({ id }) => placement.midtermScope.includes(id)),
    ],
    [`${courseId}-final-v1`, "FINAL", modules],
  ] as const;
  for (const [id, kind, scope] of scopes) {
    if (!sessions.some((s) => s.id === id)) continue;
    const source = buildBank(id, scope, kind).questions.filter(
      (q) => q.poolKey === marketPool && q.kind !== "SINGLE_CHOICE",
    );
    const questions = await tx.learnBankQuestion.findMany({
      where: { id: { in: source.map((q) => q.id) }, bank: { sessionId: id } },
    });
    const byId = new Map(questions.map((q) => [q.id, q]));
    const positions = new Map<string, number>();
    for (const seed of source) {
      const position = positions.get(seed.kind) ?? 0;
      positions.set(seed.kind, position + 1);
      const row = byId.get(seed.id);
      if (
        !row ||
        row.kind !== seed.kind ||
        row.difficulty !== seed.difficulty ||
        row.poolKey !== seed.poolKey
      )
        continue;
      const updated = rMarketQuestion(seed, position);
      const signature = fingerprint(row);
      const key = `${bankVersion}${row.id}:${fingerprint(updated)}`;
      if (done.has(key)) continue;
      if (
        signature !== fingerprint(seed) &&
        !done.has(`${bankVersion}${row.id}:${signature}`)
      )
        continue;
      const result = await tx.learnBankQuestion.updateMany({
        where: {
          id: row.id,
          prompt: row.prompt,
          promptVi: row.promptVi,
          definition: { equals: row.definition ?? Prisma.JsonNull },
          definitionVi: { equals: row.definitionVi ?? Prisma.DbNull },
        },
        data: updated,
      });
      if (result.count) markers.push({ key });
    }
  }
  if (markers.length)
    await tx.learnProvisioning.createMany({
      data: markers,
      skipDuplicates: true,
    });
  const questions = markers.length - lessons;
  console.info(
    `R visual and market refresh: ${lessons} bilingual lessons; ${questions} question variants.`,
  );
  return { lessons, questions };
}
