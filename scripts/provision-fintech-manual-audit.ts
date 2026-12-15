import type { Prisma } from "@prisma/client";
import { fintechAuditFigures } from "../packages/db/prisma/learning-content/fintech-entrepreneurship/audit-figures";
import { fintechAuditUnits, fintechOpeningStudy } from "../packages/db/prisma/learning-content/fintech-entrepreneurship/audit-readings";
import { fintechSandboxStudy } from "../packages/db/prisma/learning-content/fintech-entrepreneurship/audit-sandbox";
import { fintechCourseId as id } from "../packages/db/prisma/learning-content/fintech-entrepreneurship/model";
import { outlineFor } from "../packages/db/prisma/learning-content/uel/outlines";
import { applyQualityAddition } from "./provision-learn-quality-pass";

type Lang = 0 | 1;
type Format = (lang: Lang) => string;
const chapters = new Map(outlineFor(id).chapters.map(([key, title]) => [key, title]));

function prep(units: readonly string[], lang: Lang) {
  return [
    lang ? "## Luyện tập trước khi làm bài" : "## Practice before starting",
    ...units.map((unit) => `- ${chapters.get(unit)![lang]}: [${lang ? "bài luyện không tính điểm, có lời giải" : "ungraded practice with solutions"}](/courses/${id}/sessions/${id}-${unit}-chapter-practice)`),
  ].join("\n\n");
}

export function fintechAuditAdditions() {
  const after = (f: Format) => ({ after: [f(0), f(1)] as const });
  return new Map([
    ...fintechAuditUnits.map((unit) => [`${id}-${unit}-introduction`, after((lang) => fintechOpeningStudy(unit, lang))] as const),
    [`${id}-competition-separate-user-permission-from-data-need`, after(fintechSandboxStudy)] as const,
    ...fintechAuditUnits.map((unit) => [`${id}-${unit}-review`, after((lang) => prep([unit], lang))] as const),
    [`${id}-midterm`, after((lang) => prep(fintechAuditUnits.slice(0, 6), lang))] as const,
    [`${id}-final`, after((lang) => prep(fintechAuditUnits, lang))] as const,
    [`${id}-capstone`, after((lang) => prep(["canvas", "economics", "funding", "risk"], lang))] as const,
  ]);
}

export function placeFintechAuditFigure(content: string, figure: string, lang: Lang) {
  const directive = `::reading-figure ${figure}`;
  if (content.includes(directive)) return content;
  const before = lang ? "\n\n## Tình huống đối chiếu" : "\n\n## A different case";
  if (!content.includes(before)) throw new Error("Missing worked-example boundary for " + figure);
  return content.replace(before, `\n\n${directive}${before}`);
}

export async function provisionFintechManualAudit(tx: Prisma.TransactionClient) {
  const key = `learn-content:${id}:manual-review-v1`;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return 0;
  const additions = fintechAuditAdditions();
  const figures = new Map<string, string>(Object.entries(fintechAuditFigures).map(([name, value]) => [value.target.id, name]));
  const targets = [...new Set([...additions.keys(), ...figures.keys()])];
  const scope = { module: { course: { id, isPublished: true } } } as const;
  const rows = await tx.session.findMany({
    where: { ...scope, id: { in: targets } }, select: { id: true, content: true, contentVi: true },
  });
  if (rows.length !== targets.length || rows.some(({ content, contentVi }) => !content || !contentVi)) return 0;
  let changed = 0;
  for (const row of rows) {
    const addition = additions.get(row.id);
    const figure = figures.get(row.id);
    const render = (body: string, lang: Lang) => {
      const corrected = row.id === `${id}-capstone` && lang === 1 ? body.replace("một cải tiến có thể kiểm so", "một cải tiến có thể kiểm chứng") : body;
      const revised = figure ? placeFintechAuditFigure(corrected, figure, lang) : corrected;
      return addition ? applyQualityAddition(revised, addition, lang) : revised;
    };
    const content = render(row.content!, 0);
    const contentVi = render(row.contentVi!, 1);
    if (row.content === content && row.contentVi === contentVi) continue;
    const result = await tx.session.updateMany({ where: { ...scope, ...row }, data: { content, contentVi } });
    if (result.count !== 1) throw new Error("FinTech lesson changed during review: " + row.id);
    changed++;
  }
  await tx.learnProvisioning.create({ data: { key } });
  return changed;
}
