import type { Prisma } from "@prisma/client";
import { independentPractice } from "../packages/db/prisma/learning-content/reading-structure";
import { securitiesAuditPractice, securitiesVietnamChecks } from "../packages/db/prisma/learning-content/securities-analysis/audit-practice";
import { securitiesAuditReadings } from "../packages/db/prisma/learning-content/securities-analysis/audit-readings";
import { securitiesFinalScope, securitiesMidtermScope } from "../packages/db/prisma/learning-content/securities-analysis/exams";
import { securitiesAnalysisId as id } from "../packages/db/prisma/learning-content/securities-analysis/textbook";
import { securitiesLaw2026, securitiesAmendment } from "../packages/db/prisma/learning-content/vietnam-securities-markets/reference";
import { applyQualityAddition } from "./provision-learn-quality-pass";

type Lang = 0 | 1;
type Unit = keyof typeof securitiesAuditReadings;
const lessonUrl = (session: string) => `/courses/${id}/sessions/${session}`;
const unitKey = (module: string) => module.slice(id.length + 1) as Unit;
const study = (module: string) => lessonUrl(`${module}-textbook-chapter-practice-v1`);
const sectionNames: Record<Unit, readonly [string, string]> = {
  claims: ["Claims and terms", "Quyền và điều khoản"], issuer: ["Issuer and industry", "Tổ chức phát hành và ngành"],
  "valuation-foundations": ["Rates and model choice", "Tỷ suất và cách chọn mô hình"], dividends: ["Dividend valuation", "Định giá theo cổ tức"],
  "cash-flows": ["Free cash-flow valuation", "Định giá theo dòng tiền tự do"], "comparative-valuation": ["Multiple and residual methods", "Bội số và thu nhập thặng dư"],
  "bond-pricing": ["Bond pricing and yields", "Giá và lợi suất trái phiếu"], "bond-risk": ["Bond risk and disclosures", "Rủi ro trái phiếu và công bố"],
};
const readFor: Record<Unit, readonly [string, string]> = {
  claims: ["Read the terms before comparing prices. Identify the obligor, scheduled cash, vote and liquidation rank separately.", "Đọc điều khoản trước khi so giá. Xác định riêng bên có nghĩa vụ, dòng tiền theo lịch, quyền biểu quyết và thứ tự khi thanh lý."],
  issuer: ["Use the statement bridge to see why accounting revenue and cash receipts differ. Trace each difference to a dated disclosure before forecasting.", "Dùng bảng đối chiếu để thấy doanh thu kế toán và tiền thu khác nhau vì sao. Tìm chứng từ có ngày cho từng khoản chênh trước khi dự báo."],
  "valuation-foundations": ["Split a holding-period result into cash and price changes. Then distinguish the observed return from the rate required to discount a forecast.", "Tách kết quả kỳ nắm giữ thành tiền thu và chênh lệch giá. Sau đó phân biệt tỷ suất quan sát với tỷ suất yêu cầu dùng để chiết khấu dự báo."],
  dividends: ["Mark which dividend is already paid, then identify the first dividend included in terminal value. Discount the terminal amount from the end of the explicit forecast.", "Đánh dấu khoản cổ tức đã trả và cổ tức đầu tiên nằm trong giá trị cuối kỳ. Chiết khấu giá trị cuối từ mốc kết thúc giai đoạn dự báo chi tiết."],
  "cash-flows": ["Reconcile operating cash and investment outlays, then label whether the discounted flow belongs to the firm or equity. Check the treatment of debt and surplus cash once, not twice.", "Đối chiếu tiền từ hoạt động với tiền chi đầu tư, rồi ghi rõ dòng tiền thuộc doanh nghiệp hay vốn chủ. Xử lý nợ và tiền dư một lần, không tính trùng."],
  "comparative-valuation": ["Compare the claims in each numerator with their earnings denominator. The extract supports the multiples; the local FPT lab and chart lessons use distinct datasets and methods.", "So phạm vi quyền lợi ở tử số với loại lợi nhuận ở mẫu số. Phần trích dùng cho bội số; bài FPT và các bài đồ thị dùng dữ liệu, phương pháp riêng."],
  "bond-pricing": ["Make the payment timeline first. Calculate accrued interest and a settlement price separately; distinguish a single yield from maturity-specific discount factors.", "Lập lịch dòng tiền trước. Tính riêng lãi tích lũy và giá thanh toán; phân biệt một mức lợi suất với hệ số chiết khấu theo từng kỳ hạn."],
  "bond-risk": ["Use the bond comparison to explain why matched rate shocks need not produce matched price moves. In the ACB case, separate a documented coupon, a discount-rate assumption and recovery.", "Dùng phép so trái phiếu để giải thích vì sao cùng cú sốc lãi suất nhưng giá thay đổi khác nhau. Trong bài ACB, tách lãi theo thông báo, giả định chiết khấu và khoản thu hồi."],
};

function prep(scope: readonly string[], lang: Lang) {
  return [lang ? "## Luyện tập không tính điểm trước khi làm bài" : "## Ungraded practice before starting", ...scope.map((module) =>
    `- [${sectionNames[unitKey(module)][lang]}](${study(module)})`,
  )].join("\n\n");
}

export function securitiesAuditAdditions() {
  const pair = (f: (lang: Lang) => string) => ({ after: [f(0), f(1)] as const });
  return new Map([
    ...Object.entries(securitiesAuditPractice).flatMap(([unit, checks]) => Object.entries(checks).map(([key, check]) =>
      [`${id}-${unit}-textbook-${key}-v1`, pair((lang) => independentPractice(check, lang))] as const,
    )),
    ...Object.entries(securitiesVietnamChecks).map(([key, check]) => [`${id}-${key}`, pair((lang) => {
      const practice = independentPractice(check, lang);
      if (key !== "claims-instruments-and-boundary") return practice;
      return [practice, lang
        ? `Đối chiếu [Điều 4, bản hợp nhất 102/VBHN-VPQH ngày 22/04/2026](${securitiesLaw2026}). Khi dùng cho một giao dịch cụ thể, tra thêm [luật sửa đổi được công bố sau bản hợp nhất](${securitiesAmendment}) và ngày có hiệu lực của điều khoản liên quan.`
        : `Check [Article 4 of the Vietnamese consolidation 102/VBHN-VPQH dated 22 April 2026](${securitiesLaw2026}). For a dated transaction, also check [amendments promulgated after that consolidation](${securitiesAmendment}) and the effective date of the relevant provision.`].join("\n\n");
    })] as const),
    ...Object.entries(securitiesAuditReadings).map(([key, reading]) => [`${id}-${key}-introduction`, pair((lang) => [
      lang ? "## Tải phần trích và đọc trước khi làm bài" : "## Download and read before practice",
      `[${reading.label[lang]} (${lang ? "PDF tiếng Anh" : "English PDF"})](${reading.href})`, readFor[key as Unit][lang],
      `[${lang ? "Tự kiểm tra theo chương (có lời giải)" : "Chapter self-checks with solutions"}](${study(`${id}-${key}`)})`,
    ].join("\n\n"))] as const),
    ...securitiesFinalScope.map((module) => [`${module}-review`, pair((lang) => prep([module], lang))] as const),
    [`${id}-midterm`, pair((lang) => prep(securitiesMidtermScope, lang))] as const,
    [`${id}-final`, pair((lang) => prep(securitiesFinalScope, lang))] as const,
    [`${id}-capstone`, pair((lang) => [
      lang ? "## Bài luyện với bộ số liệu khác" : "## Rehearse on a different dataset",
      `[${lang ? "Lập bảng nối giá trị hoạt động với vốn chủ" : "Bridge operating value to common equity"}](${lessonUrl(`${id}-cash-flows-firm-equity-workshop`)})`,
      `[${lang ? "Đối chiếu dòng tiền và rủi ro tín dụng" : "Reconcile cash and credit risk"}](${lessonUrl(`${id}-bond-risk-credit-workshop`)})`,
    ].join("\n\n"))] as const,
  ] as const);
}

export async function provisionSecuritiesManualAudit(tx: Prisma.TransactionClient) {
  const key = `learn-content:${id}:manual-review-v1`;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return 0;
  const additions = securitiesAuditAdditions();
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
    if (result.count !== 1) throw new Error("Securities Analysis lesson changed during review: " + row.id);
    changed++;
  }
  await tx.learnProvisioning.create({ data: { key } });
  return changed;
}
