import type { Prisma } from "@prisma/client";
import { macroTwoAuditCases, macroTwoCaseText } from "../packages/db/prisma/learning-content/macroeconomics-2/audit-cases";
import { macroTwoAuditReading, macroTwoAuditUnits } from "../packages/db/prisma/learning-content/macroeconomics-2/audit-readings";
import { macroTwoId as id, t } from "../packages/db/prisma/learning-content/macroeconomics-2/model";
import { applyQualityAddition } from "./provision-learn-quality-pass";

type Unit = (typeof macroTwoAuditUnits)[number];
const titles: Record<Unit, ReturnType<typeof t>> = {
  labor: t("Labor market", "Thị trường lao động"), demand: t("Aggregate expenditure", "Tổng chi tiêu"),
  inflation: t("Inflation", "Lạm phát"), fiscal: t("Fiscal and monetary policy", "Chính sách tài khóa và tiền tệ"),
  banking: t("Banking", "Ngân hàng"), "open-economy": t("Open economies", "Kinh tế mở"),
  crisis: t("Financial instability", "Bất ổn tài chính"), growth: t("Growth and convergence", "Tăng trưởng và hội tụ"),
};

function prep(scope: readonly Unit[], lang: 0 | 1) {
  return [lang ? "## Luyện tập không tính điểm trước khi làm bài" : "## Ungraded practice before starting", ...scope.map((unit) =>
    `- [${titles[unit][lang]}](/courses/${id}/sessions/${id}-${unit}-textbook-chapter-practice-v1)`,
  )].join("\n\n");
}

export function macroTwoAuditAdditions() {
  const pair = (f: (lang: 0 | 1) => string) => ({ after: [f(0), f(1)] as const });
  return new Map([
    ...macroTwoAuditUnits.map((unit) => [`${id}-${unit}-introduction`, pair((lang) => macroTwoAuditReading(unit, lang))] as const),
    ...Object.entries(macroTwoAuditCases).map(([key, value]) => {
      const [unit, lesson] = key.split("/");
      return [`${id}-${unit}-textbook-${lesson}-v1`, pair((lang) => macroTwoCaseText(value, lang))] as const;
    }),
    ...macroTwoAuditUnits.map((unit) => [`${id}-${unit}-review`, pair((lang) => prep([unit], lang))] as const),
    [`${id}-midterm`, pair((lang) => prep(macroTwoAuditUnits.slice(0, 6), lang))] as const,
    [`${id}-final`, pair((lang) => prep(macroTwoAuditUnits, lang))] as const,
    [`${id}-policy-memo`, pair((lang) => {
      const url = `/courses/${id}/sessions/${id}-growth-policy-memo-practice-v1`;
      return lang ? `## Luyện trước bằng tình huống khác\n\n[Bài luyện viết bản ghi nhớ, có lời giải](${url}) dùng bộ số liệu riêng để luyện lập luận. Không dùng kết quả bài luyện để nộp đồ án.`
        : `## Rehearse on different data\n\nThe [ungraded policy-memo practice with solutions](${url}) uses a different dataset. Use it to check the reasoning process, not as a submission.`;
    })] as const,
  ]);
}

export async function provisionMacroTwoManualAudit(tx: Prisma.TransactionClient) {
  const key = `learn-content:${id}:manual-review-v1`;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return 0;
  const additions = macroTwoAuditAdditions();
  const scope = { module: { course: { id, isPublished: true } } } as const;
  const rows = await tx.session.findMany({
    where: { ...scope, id: { in: [...additions.keys()] } }, select: { id: true, content: true, contentVi: true },
  });
  if (rows.length !== additions.size || rows.some(({ content, contentVi }) => !content || !contentVi)) return 0;
  let changed = 0;
  for (const row of rows) {
    const addition = additions.get(row.id)!;
    const content = applyQualityAddition(row.content!, addition, 0);
    const contentVi = applyQualityAddition(row.contentVi!, addition, 1);
    if (row.content === content && row.contentVi === contentVi) continue;
    const result = await tx.session.updateMany({ where: { ...scope, ...row }, data: { content, contentVi } });
    if (result.count !== 1) throw new Error("Macroeconomics II lesson changed during review: " + row.id);
    changed++;
  }
  await tx.learnProvisioning.create({ data: { key } });
  return changed;
}
