import { p } from "../textbook-path/model";

const reading = (unit: string, pages: string, en: string, vi: string) => ({
  href: `/course-materials/further-reading/securities-open-${unit}.pdf`,
  label: p(`OpenStax, pp. ${pages}: ${en}`, `OpenStax, tr. ${pages}: ${vi}`),
  source: "https://www.loc.gov/item/2021387744/",
});

export const securitiesAuditReadings = {
  claims: reading("claims", "284–286", "bond claims and contractual terms", "quyền đòi nợ và điều khoản trái phiếu"),
  issuer: reading("issuer", "143–146", "reconciling earnings to cash", "đối chiếu lợi nhuận với dòng tiền"),
  "valuation-foundations": reading("valuation-foundations", "450–452", "holding-period return", "tỷ suất sinh lời trong kỳ nắm giữ"),
  dividends: reading("dividends", "325–331", "constant and multistage dividend valuation", "định giá cổ tức tăng trưởng đều và nhiều giai đoạn"),
  "cash-flows": reading("cash-flows", "148–151", "operating cash and free cash flow", "dòng tiền hoạt động và dòng tiền tự do"),
  "comparative-valuation": reading("comparative-valuation", "320–325", "equity and enterprise multiples", "bội số vốn chủ và bội số giá trị doanh nghiệp"),
  "bond-pricing": reading("bond-pricing", "289–293", "bond cash-flow valuation and yield", "định giá dòng tiền và lợi suất trái phiếu"),
  "bond-risk": reading("bond-risk", "614–616", "rate shocks and duration intuition", "cú sốc lãi suất và trực giác về duration"),
};
