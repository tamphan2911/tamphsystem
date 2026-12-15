import type { Prisma } from "@prisma/client";
import { crowdAuditReadings, crowdAuditTheory } from "../packages/db/prisma/learning-content/crowdfunding/audit-practice";
import { crowdExamPlacement, crowdSequence } from "../packages/db/prisma/learning-content/crowdfunding/exams";
import { crowdCourseId as id } from "../packages/db/prisma/learning-content/crowdfunding/model";
import { independentPractice } from "../packages/db/prisma/learning-content/reading-structure";
import { applyQualityAddition } from "./provision-learn-quality-pass";

type Lang = 0 | 1;
type Unit = keyof typeof crowdAuditReadings;
const sessionUrl = (session: string) => `/courses/${id}/sessions/${session}`;
const study = (unit: string) => sessionUrl(`${unit}-textbook-chapter-practice-v1`);
const titles: Record<Unit, readonly [string, string]> = {
  "crowd-financing-models": ["Models and campaign rules", "Mô hình và quy tắc chiến dịch"],
  "platforms-and-matching": ["Platform and matching", "Nền tảng và ghép giao dịch"],
  "lending-and-investment": ["Lending and investment", "Cho vay và đầu tư"],
  "governance-and-controls": ["Governance and controls", "Quản trị và kiểm soát"],
  "outcomes-and-network-evidence": ["Outcomes and evidence", "Kết quả và bằng chứng"],
};
const useReading: Record<Unit, readonly [string, string]> = {
  "crowd-financing-models": ["Identify the contributor's legal or contractual claim first. Then mark which rule determines whether committed funds are collected or paid out. Do not use the campaign goal as the delivery budget.", "Xác định quyền của người góp theo hợp đồng trước. Sau đó đánh dấu điều kiện quyết định có thu hoặc chi tiền cam kết hay không. Không lấy mục tiêu huy động thay cho ngân sách giao hàng."],
  "platforms-and-matching": ["In the framework, mark separately what the platform does and what technology it uses. Explain how the same checkout channel can serve different roles; an interface does not establish who holds funds.", "Trong khung của sách, ghi riêng nghiệp vụ nền tảng thực hiện và công nghệ dùng để triển khai. Giải thích vì sao cùng một kênh thanh toán có thể dùng cho nhiều nghiệp vụ; giao diện không cho biết ai giữ tiền."],
  "lending-and-investment": ["Trace who provides principal and who collects installments. Then explain where a loss would land under the matching model, an own-balance-sheet loan and a limited guarantee.", "Theo dõi bên cấp tiền gốc và bên thu các kỳ trả. Sau đó xác định bên chịu lỗ khi ghép vốn, khi cho vay bằng vốn của nền tảng và khi có bảo lãnh giới hạn."],
  "governance-and-controls": ["Use the chapter table to distinguish the incentive that creates a risk from the action that reduces it. In the workshop, use the dated authorizations and ledger rather than assuming disclosure itself authorizes a payout.", "Dùng bảng trong chương để phân biệt động cơ gây rủi ro với biện pháp giảm rủi ro. Khi thực hành, đối chiếu quyền duyệt theo ngày và sổ, không coi việc công bố tự tạo quyền chi."],
  "outcomes-and-network-evidence": ["Write down the period, population and amount represented by the historical volume study. In the exercises, use distinct counts for eligible, mature and verified records before reporting an outcome rate.", "Ghi kỳ, phạm vi mẫu và đại lượng tiền trong nghiên cứu lịch sử. Trong bài tập, đếm riêng số hồ sơ đủ điều kiện, đủ thời gian theo dõi và đã xác minh trước khi báo tỷ lệ kết quả."],
};
const unitKey = (module: string) => module.slice(id.length + 1) as Unit;

function prep(scope: readonly string[], lang: Lang) {
  return [lang ? "## Luyện tập không tính điểm trước khi làm bài" : "## Ungraded practice before starting", ...scope.map((module) =>
    `- [${titles[unitKey(module)][lang]}](${study(module)})`,
  )].join("\n\n");
}

export function crowdAuditAdditions() {
  const pair = (f: (lang: Lang) => string) => ({ after: [f(0), f(1)] as const });
  return new Map([
    ...Object.entries(crowdAuditTheory).map(([unit, { key, worked, check }]) => [`${id}-${unit}-textbook-${key}-v1`, pair((lang) => [
      lang ? "## Ví dụ có lời giải" : "## Worked example", worked[lang], independentPractice(check, lang),
    ].join("\n\n"))] as const),
    ...Object.entries(crowdAuditReadings).map(([unit, r]) => [`${id}-${unit}-introduction`, pair((lang) => [
      lang ? "## Tải phần giáo trình và kiểm tra trước khi học" : "## Download the reading and check your starting point",
      `[${r.label[lang]} (${lang ? "PDF tiếng Anh" : "English PDF"})](${r.href})`, useReading[unit as Unit][lang],
      `[${lang ? "Tự kiểm tra theo chương (có lời giải)" : "Chapter practice with solutions"}](${study(`${id}-${unit}`)})`,
    ].join("\n\n"))] as const),
    ...crowdSequence.map(({ id: module }) => [`${module}-review`, pair((lang) => prep([module], lang))] as const),
    [`${id}-midterm`, pair((lang) => prep(crowdExamPlacement.midtermScope, lang))] as const,
    [`${id}-final`, pair((lang) => prep(crowdSequence.map(({ id: module }) => module), lang))] as const,
    [`${id}-operations-memo`, pair((lang) => [
      lang ? "## Bài luyện với bộ số liệu khác" : "## Rehearse on a different dataset",
      `[${lang ? "Kiểm tra các hồ sơ đang tạm giữ" : "Review payout holds"}](${sessionUrl(`${id}-governance-and-controls-run-a-payout-hold-and-release-review`)})`,
      `[${lang ? "Chọn ngưỡng rồi kiểm tra trên nhóm về sau" : "Choose a threshold and test on the later cohort"}](${sessionUrl(`${id}-outcomes-and-network-evidence-test-a-contact-budget-on-a-later-credit-cohort`)})`,
    ].join("\n\n"))] as const,
  ] as const);
}

export async function provisionCrowdManualAudit(tx: Prisma.TransactionClient) {
  const key = `learn-content:${id}:manual-review-v1`;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return 0;
  const additions = crowdAuditAdditions();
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
    if (content === row.content && contentVi === row.contentVi) continue;
    const result = await tx.session.updateMany({ where: { ...scope, ...row }, data: { content, contentVi } });
    if (result.count !== 1) throw new Error("Crowdfunding lesson changed during review: " + row.id);
    changed++;
  }
  await tx.learnProvisioning.create({ data: { key } });
  return changed;
}
