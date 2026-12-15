import { createHash } from "node:crypto";
import type { Prisma } from "@prisma/client";
import { miningAuditConcept, miningAuditCases, miningAuditVideos, miningPracticeCorrections } from "../packages/db/prisma/learning-content/mining-depth/manual-concepts";
import { miningAuditReading, miningAuditUnits, miningFocusedReferences, type MiningAuditUnit } from "../packages/db/prisma/learning-content/mining-depth/manual-readings";
import { miningCutoff, miningTextWorksheet, miningWorkflowTask } from "../packages/db/prisma/learning-content/mining-depth/manual-workflow";
import { applyQualityAddition } from "./provision-learn-quality-pass";

const id = "data-mining";
const miningPractice = (unit: MiningAuditUnit, lang: 0 | 1) =>
  `[${lang ? "Bài luyện không tính điểm, có lời giải" : "Ungraded chapter practice with solutions"}](/courses/${id}/sessions/${id}-${unit}-textbook-chapter-practice-v1)`;

export function reviseMiningCutoff(body: string, lang: 0 | 1) {
  const heading = "\n\n" + miningCutoff.headings[lang];
  const place = body.indexOf(heading);
  if (place < 0) return body;
  const digest = createHash("sha256").update(body.slice(0, place).trimEnd()).digest("hex");
  if (digest !== miningCutoff.stockPrefix[lang]) return body;
  const rest = body.slice(place);
  const question = miningCutoff.secondQuestions[lang];
  return miningCutoff.definition[lang] + rest.replace(
    `${question}\n\n::reading-answer\n` + (lang
      ? "Chỉ phiên bản 08:50 dùng được lúc 09:00. Khôi phục từ nhật ký phiên bản hoặc bản chụp dữ liệu nếu có. Nếu không, bỏ biến bị ghi đè hoặc đánh dấu chưa có dữ liệu khi mô phỏng quá khứ, đồng thời nêu hạn chế. Không điền giá trị đã sửa vào chỗ trống."
      : "Only the 08:50 version could be used at 09:00. Recover it from a version log or a snapshot if available. Otherwise omit the overwritten feature or mark it unavailable in the historical replay and report the limitation. Do not substitute the corrected value."),
    `${miningCutoff.newQuestion[lang]}\n\n::reading-answer\n${miningCutoff.newAnswer[lang]}`,
  );
}

export function miningManualAdditions() {
  type Lang = 0 | 1;
  type Update = (body: string, lang: Lang) => string;
  const append = (render: (lang: Lang) => string): Update => (body, lang) =>
    applyQualityAddition(body, { after: [render(0), render(1)] }, lang);
  const insertReading = (unit: MiningAuditUnit): Update => (body, lang) => {
    const addition = miningAuditReading(unit, lang);
    if (body.includes(addition)) return body;
    const marker = `\n\n## ${lang ? "Tài liệu đọc và nguồn" : "Readings and sources"}`;
    const place = body.indexOf(marker);
    return place < 0 ? append((locale) => miningAuditReading(unit, locale))(body, lang)
      : body.slice(0, place) + "\n\n" + addition + body.slice(place);
  };
  const prep = (units: readonly MiningAuditUnit[]) => append((lang) => [
    lang ? "## Ôn tập trước khi làm bài" : "## Practice before starting",
    units.map((unit) => `- ${miningPractice(unit, lang)}`).join("\n"),
  ].join("\n\n"));
  return new Map<string, Update>([
    ...Object.entries(miningAuditCases).map(([key, item]) => [`${id}-${key}`, append((lang) => miningAuditConcept(item, lang))] as const),
    ...Object.entries(miningAuditVideos).map(([key, item]) => [`${id}-${key}`, append((lang) => miningAuditConcept(item, lang))] as const),
    ...Object.entries(miningFocusedReferences).map(([key, copy]) => [`${id}-${key}`, append((lang) => copy[lang])] as const),
    ...Object.entries(miningPracticeCorrections).map(([key, corrections]) => [
      `${id}-${key}`,
      ((body, lang) => corrections.reduce((current, [before, after]) => current.replace(before[lang], after[lang]), body)) as Update,
    ] as const),
    [`${id}-workflow-textbook-task-output-and-decision-v1`, append(miningWorkflowTask)],
    [`${id}-workflow-cutoff-concept`, reviseMiningCutoff],
    [`${id}-text-uel-mining-text-code`, (body, lang) => {
      const { before, starter, old, check } = miningTextWorksheet;
      if (body.includes(starter[lang])) return body;
      return body.replace(before[lang], `${starter[lang]}\n\n${before[lang]}`).replace(old[lang], check[lang]);
    }],
    ...miningAuditUnits.flatMap((unit) => [
      [`${id}-${unit}-${unit}-brief`, insertReading(unit)] as const,
      [`${id}-${unit}-section-review-v1`, prep([unit])] as const,
    ]),
    [`${id}-midterm-v1`, prep(miningAuditUnits.slice(0, 6))],
    [`${id}-final-v1`, prep(miningAuditUnits)],
  ]);
}

export async function provisionDataMiningManualAudit(tx: Prisma.TransactionClient) {
  const key = `learn-content:${id}:manual-review-v1`;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return 0;
  const updates = miningManualAdditions();
  const where = { module: { courseId: id } } as const;
  const rows = await tx.session.findMany({
    where: { ...where, id: { in: [...updates.keys()] } },
    select: { id: true, content: true, contentVi: true },
  });
  if (rows.length !== updates.size || rows.some(({ content, contentVi }) => !content || !contentVi)) return 0;
  let changed = 0;
  for (const row of rows) {
    const update = updates.get(row.id)!;
    const content = update(row.content!, 0);
    const contentVi = update(row.contentVi!, 1);
    if (row.content === content && row.contentVi === contentVi) continue;
    const result = await tx.session.updateMany({ where: { ...where, ...row }, data: { content, contentVi } });
    if (result.count !== 1) throw new Error("Data Mining lesson changed during audit: " + row.id);
    changed++;
  }
  await tx.learnProvisioning.create({ data: { key } });
  return changed;
}
