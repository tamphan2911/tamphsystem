import { core, t } from "./model";

const source = "https://openstax.org/details/books/principles-macroeconomics-2e";
const plan = {
  labor: ["01-supply-side-macroeconomy-06-wage-setting.html", "§1.6", t("§8.1, pp. 190–192: Measuring unemployment", "Mục 8.1, tr. 190–192: Đo thất nghiệp"), t("Use the excerpt to fix the denominators. Use CORE to explain why the wage- and price-setting schedules need not imply full employment.", "Dùng trích đoạn để xác định đúng mẫu số. Dùng CORE để giải thích vì sao giao điểm xác lập lương và giá không nhất thiết là toàn dụng lao động.")],
  demand: ["03-aggregate-demand-06-introducing-multiplier-model.html", "§3.6", t("Appendix B, pp. 542–545: The expenditure schedule", "Phụ lục B, tr. 542–545: Đường tổng chi tiêu"), t("Identify the equality between planned expenditure and output; state which prices and capacity constraints the example holds fixed.", "Xác định điều kiện tổng chi tiêu dự kiến bằng sản lượng, rồi nêu giá và giới hạn công suất được giả định không đổi trong ví dụ.")],
  inflation: ["04-inflation-and-employment-04-inflation-unemployment-conflicting-claims.html", "§4.4", t("§12.3, pp. 306–309: The Phillips curve", "Mục 12.3, tr. 306–309: Đường Phillips"), t("Compare changes along a curve with shifts in that curve. The history is a textbook illustration, not a current forecast.", "So dịch chuyển dọc đường với sự dịch chuyển của cả đường. Số liệu lịch sử là minh họa của giáo trình, không phải dự báo hiện tại.")],
  fiscal: ["05-macroeconomic-policy-02-government-fiscal-monetary-policy.html", "§5.2", t("§17.5, pp. 421–423: Automatic stabilizers", "Mục 17.5, tr. 421–423: Cơ chế ổn định tự động"), t("Identify changes triggered by existing rules before inferring a discretionary fiscal action. Separate the overall balance from the primary balance later in the unit.", "Nhận diện các thay đổi theo quy định sẵn có trước khi kết luận có quyết định tài khóa mới. Phần sau sẽ tách cán cân tổng thể khỏi cán cân sơ cấp.")],
  banking: ["06-financial-sector-04-introducing-a-bank.html", "§6.4", t("§14.3, pp. 341–344: Reading a bank balance sheet", "Mục 14.3, tr. 341–344: Đọc bảng cân đối ngân hàng"), t("Identify whose asset and whose liability each entry is. Read the local lab, not the U.S. institutional numbers, for the exercise mechanics.", "Xác định mỗi khoản là tài sản của ai và nghĩa vụ của ai. Dùng bài thực hành của khóa để học cách ghi nhận; không lấy số liệu thể chế Hoa Kỳ áp trực tiếp.")],
  "open-economy": ["07-macroeconomic-policy-global-economy-02-exchange-rate-regimes-monetary-policy-inflation.html", "§7.2", t("§16.4, pp. 397–400: Exchange-rate regimes", "Mục 16.4, tr. 397–400: Chế độ tỷ giá"), t("Before comparing a peg and a float, declare which currency is in the numerator and which authority is acting.", "Trước khi so neo tỷ giá với thả nổi, nêu đồng tiền ở tử số và cơ quan thực hiện chính sách.")],
  crisis: ["08-financial-environmental-crises-09-vulnerabilities-of-banks.html", "§8.9", t("§15.2, pp. 360–361: Bank runs and safeguards", "Mục 15.2, tr. 360–361: Rút tiền hàng loạt và cơ chế bảo vệ"), t("Separate cash that is available now from solvency after valuing assets; the institutional examples are historical and from the United States.", "Tách tiền dùng được ngay khỏi khả năng thanh toán dài hạn sau khi định giá tài sản. Ví dụ thể chế là dữ liệu lịch sử của Hoa Kỳ.")],
  growth: ["09-uneven-development-04-capital-accumulation-growth-rate.html", "§9.4", t("§§7.3–7.4, pp. 174–175 and 178–180: Growth and convergence", "Mục 7.3–7.4, tr. 174–175 và 178–180: Tăng trưởng và hội tụ"), t("Separate capital per worker from technology and compare growth rates and resulting income levels over the same period.", "Tách vốn trên mỗi lao động khỏi công nghệ và so cả tốc độ lẫn mức thu nhập đạt được trong cùng khoảng thời gian.")],
} as const;

export const macroTwoAuditUnits = Object.keys(plan) as (keyof typeof plan)[];

export function macroTwoExcerpt(unit: keyof typeof plan) {
  return { label: plan[unit][2], pdf: `/course-materials/further-reading/macro-ii-openstax-${unit}.pdf`, source };
}

export function macroTwoAuditReading(unit: keyof typeof plan, lang: 0 | 1) {
  const [slug, section, , focus] = plan[unit];
  const { label, pdf } = macroTwoExcerpt(unit);
  return [lang ? "## Trình tự đọc: giáo trình và phần đối chiếu" : "## Reading sequence: primary and companion text",
    `- [CORE Econ ${section}: ${lang ? "đọc giáo trình chính" : "primary textbook reading"}](${core + slug})`,
    `- [${label[lang]} (${lang ? "tải PDF tiếng Anh" : "download English PDF"})](${pdf})`, focus[lang]].join("\n\n");
}
