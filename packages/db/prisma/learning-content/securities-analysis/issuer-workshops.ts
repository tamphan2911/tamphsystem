import { readingBody, readingSection, type Locale } from "../reading-structure";
import { link, p } from "../textbook-path/model";
import { issuerWorksheet, securityIssuerReadings as r } from "./textbook";

const financials = {
  older: {
    weeks: 53,
    sales: 237710,
    fees: 4580,
    revenue: 242290,
    operatingIncome: 8114,
    cfo: 11068,
    capex: 4323,
  },
  newer: {
    weeks: 52,
    sales: 249625,
    fees: 4828,
    revenue: 254453,
    operatingIncome: 9285,
    cfo: 11339,
    capex: 4710,
  },
};
const growth = (before: number, after: number) => after / before - 1;
const fmt = (n: number, lang: Locale, digits = 2) =>
  n.toFixed(digits).replace(".", lang ? "," : ".");
const pct = (n: number, lang: Locale) => fmt(n * 100, lang) + "%";

export function issuerFilingWorkshop(lang: Locale) {
  const { older: a, newer: b } = financials;
  const sales = pct(growth(a.sales, b.sales), lang);
  const weekly = pct(growth(a.sales / a.weeks, b.sales / b.weeks), lang);
  const fees = pct(growth(a.fees, b.fees), lang);
  const marginA = pct(a.operatingIncome / a.revenue, lang);
  const marginB = pct(b.operatingIncome / b.revenue, lang);
  const marginChange = fmt(
    100 * (b.operatingIncome / b.revenue - a.operatingIncome / a.revenue),
    lang,
  );
  const usd = (value: number) =>
    new Intl.NumberFormat(lang ? "vi-VN" : "en-US").format(value);
  const table = [
    lang
      ? "| Chỉ tiêu (triệu USD, trừ số tuần) | Năm tài chính 2023 | Năm tài chính 2024 |"
      : "| Measure (USD millions, except weeks) | FY2023 | FY2024 |",
    "| --- | ---: | ---: |",
    ...(
      [
        [p("Weeks", "Số tuần"), "weeks"],
        [p("Net sales", "Doanh thu bán hàng thuần"), "sales"],
        [p("Membership fees", "Doanh thu phí thành viên"), "fees"],
        [p("Total revenue", "Tổng doanh thu"), "revenue"],
        [p("Operating income", "Lợi nhuận hoạt động"), "operatingIncome"],
        [p("Operating cash flow", "Dòng tiền kinh doanh"), "cfo"],
        [
          p(
            "Cash purchases of property and equipment (outflow magnitude)",
            "Chi tiền mua tài sản và thiết bị (ghi số dương)",
          ),
          "capex",
        ],
      ] as const
    ).map(
      ([label, key]) => `| ${label[lang]} | ${usd(a[key])} | ${usd(b[key])} |`,
    ),
  ].join("\n");
  return readingBody(
    {
      concept: p(
        "Use the annual report as evidence dated to when it was available, then make each comparison with a clearly stated scope. This is a historical exercise about Costco common stock, not a current trade recommendation.",
        "Dùng báo cáo năm làm bằng chứng kể từ thời điểm báo cáo được công bố. Khi so sánh, phải nói rõ đang tính trên phạm vi nào. Đây là bài đọc hồ sơ lịch sử của cổ phiếu phổ thông Costco, không phải khuyến nghị mua bán hiện nay.",
      )[lang],
      method: p(
        "Write down the reporting date, filing date and source location. Reconcile sales and fees to total revenue. Compare annual sales, sales per fiscal week and the issuer's comparable-sales measure as three different calculations. Use operating income divided by total revenue for operating margin in both years.",
        "Ghi ngày kết thúc kỳ, ngày nộp hồ sơ và vị trí tra cứu. Cộng doanh thu bán hàng và doanh thu phí để đối chiếu tổng doanh thu. Phân biệt tăng trưởng doanh thu năm, tăng trưởng doanh thu bình quân mỗi tuần và chỉ tiêu doanh thu trên cơ sở so sánh của doanh nghiệp. Cả hai năm đều tính biên lợi nhuận hoạt động bằng lợi nhuận hoạt động chia tổng doanh thu.",
      )[lang],
      assignedReading: readingSection(
        p("Open the filing and the worksheet", "Mở hồ sơ và bảng dữ liệu"),
        p(
          `Use the [comparison worksheet](${issuerWorksheet}) or the table below. Check the date in the ${link(r.index)}; use ${link(r.income)}, ${link(r.cash)} and ${link(r.discussion)} to reconcile the inputs. Keep figures in USD millions.`,
          `Dùng [bảng dữ liệu so sánh dạng CSV](${issuerWorksheet}) hoặc bảng bên dưới. Tra ngày ở ${link(r.index)}. Đối chiếu số liệu với báo cáo kết quả trong ${link(r.income)}, dòng tiền trong ${link(r.cash)} và phần giải trình trong ${link(r.discussion)}. Tất cả số tiền đều tính bằng triệu USD.`,
        )[lang],
        lang,
      ),
      worked: p(
        `**Cutoff: 10 October 2024.** The filing covers the year ended 1 September 2024 and was filed on 9 October. The cover identifies common stock COST on Nasdaq. Item 8 gives the amounts below; Item 7 explains how management compares operating performance.

${table}

1. Reported sales growth is (${usd(b.sales)} ÷ ${usd(a.sales)}) − 1 = **${sales}**.
2. Growth in average weekly sales is [(${usd(b.sales)} ÷ 52) ÷ (${usd(a.sales)} ÷ 53)] − 1 = **${weekly}**. This adjusts only for the number of weeks; it does not match stores, seasonality, gasoline prices, or exchange rates.
3. Management reports **5%** comparable sales growth using comparable retail weeks and its definition of eligible warehouses and e-commerce activity. Do not call the weekly average the issuer's comparable-sales figure just because both use weeks.
4. Fees grew **${fees}**. Sales plus fees match total revenue in both years. Operating margin rose from **${marginA}** to **${marginB}**, or **${marginChange} percentage points**. These results document a change, not how much any one driver caused.`,
        `**Thời điểm phân tích: 10/10/2024.** Năm tài chính kết thúc ngày 1/9/2024, còn hồ sơ được nộp ngày 9/10. Trang bìa ghi cổ phiếu phổ thông mã COST giao dịch trên Nasdaq. Mục 8 có số liệu dưới đây; mục 7 giải thích cách doanh nghiệp so sánh kết quả kinh doanh.

${table}

1. Tăng trưởng doanh thu bán hàng theo báo cáo: (${usd(b.sales)} ÷ ${usd(a.sales)}) − 1 = **${sales}**.
2. Tăng trưởng doanh thu bán hàng bình quân mỗi tuần: [(${usd(b.sales)} ÷ 52) ÷ (${usd(a.sales)} ÷ 53)] − 1 = **${weekly}**. Phép chia chỉ điều chỉnh số tuần, không ghép đúng các cửa hàng và không loại riêng yếu tố mùa vụ, giá xăng hay tỷ giá.
3. Doanh nghiệp công bố **5%** tăng trưởng doanh thu trên cơ sở so sánh. Chỉ tiêu này dùng các tuần bán lẻ tương ứng và chỉ tính cơ sở bán lẻ, hoạt động trực tuyến đáp ứng điều kiện. Không lấy tốc độ tăng doanh thu bình quân tuần thay cho chỉ tiêu của doanh nghiệp chỉ vì cả hai đều xét số tuần.
4. Doanh thu phí tăng **${fees}**. Cộng doanh thu bán hàng và phí ra đúng tổng doanh thu ở cả hai năm. Biên lợi nhuận hoạt động tăng từ **${marginA}** lên **${marginB}**, tức **${marginChange} điểm phần trăm**. Các kết quả cho thấy mức thay đổi, chưa cho biết mỗi yếu tố đóng góp bao nhiêu.`,
      )[lang],
      variation: p(
        `Move the cutoff back to 30 September. The ${link(r.release)} is available, but the 9 October filing is not. Figures independently published in the release can still be used and should be cited to the release. Do not cite Item 7 or Note 1 as evidence available at that earlier date merely because the year had already ended.`,
        `Lùi thời điểm phân tích về 30/9. ${link(r.release)} đã có nhưng hồ sơ nộp ngày 9/10 thì chưa. Số liệu đã được công bố riêng trong thông cáo vẫn dùng được, nhưng phải dẫn đúng nguồn là thông cáo đó. Không đưa mục 7 hoặc thuyết minh 1 của hồ sơ nộp sau vào danh sách bằng chứng chỉ vì kỳ tài chính đã kết thúc.`,
      )[lang],
      practice: [
        p(
          "For each year, calculate operating cash minus cash purchases of property and equipment. Report the change in USD millions and explain why the direction differs from operating margin. Give one question the filing would need to answer before you could use the difference to forecast cash, and explain why this difference is not automatically unlevered free cash flow.",
          "Với từng năm, lấy dòng tiền kinh doanh trừ tiền chi mua tài sản và thiết bị. Tính chênh lệch giữa hai năm bằng triệu USD và giải thích vì sao kết quả có thể giảm dù biên lợi nhuận hoạt động tăng. Nêu một câu hỏi cần tra trong hồ sơ trước khi dự báo dòng tiền từ số chênh lệch đó. Vì sao không tự gọi số này là dòng tiền tự do trước tài trợ?",
        ),
        p(
          `FY2023: ${usd(a.cfo)} − ${usd(a.capex)} = **${usd(a.cfo - a.capex)}**. FY2024: ${usd(b.cfo)} − ${usd(b.capex)} = **${usd(b.cfo - b.capex)}**. The difference fell by **116 million USD**: operating cash increased by 271, but investment spending increased by 387. Margin relates accrual operating earnings to revenue, not these cash outlays. Ask how much capital spending is needed to maintain the existing business versus expand it; Item 7 provides context, not a complete split. The starting measure is reported operating cash; its treatment of financing-related cash and taxes must be reconciled before labeling any estimate FCFF.`,
          `Năm 2023: ${usd(a.cfo)} − ${usd(a.capex)} = **${usd(a.cfo - a.capex)}**. Năm 2024: ${usd(b.cfo)} − ${usd(b.capex)} = **${usd(b.cfo - b.capex)}**. Số chênh lệch giảm **116 triệu USD**: dòng tiền kinh doanh tăng 271 triệu nhưng tiền chi đầu tư tăng 387 triệu. Biên lợi nhuận lấy lợi nhuận hoạt động theo kế toán dồn tích chia cho doanh thu, không tính trực tiếp các khoản chi tiền đó. Hãy hỏi chi bao nhiêu để duy trì hoạt động hiện tại và bao nhiêu để mở rộng. Mục 7 cho bối cảnh nhưng không tách đủ hai khoản. Vì xuất phát từ dòng tiền kinh doanh trên báo cáo, phải đối chiếu cách xử lý tiền liên quan đến tài trợ và thuế trước khi gọi số ước tính là FCFF.`,
        ),
      ],
    },
    lang,
  );
}

export function issuerNormalizationWorkshop(lang: Locale) {
  return readingBody(
    {
      concept: p(
        "Normalized operating earnings are an analyst's estimate of what the business could earn on a consistent basis. They are not a replacement for reported results. Start with the reported figure and show the sign, evidence, and assumptions behind every adjustment.",
        "Lợi nhuận hoạt động đã điều chỉnh là số nhà phân tích ước tính để so sánh kết quả trên cùng một cơ sở. Số này không thay kết quả trên báo cáo. Hãy bắt đầu từ số đã công bố, rồi ghi dấu cộng hay trừ, căn cứ và giả định cho từng khoản.",
      )[lang],
      method: p(
        "Remove a gain by subtracting it, reverse a nonrecurring expense by adding it back only if evidence warrants, and keep ordinary recurring costs. Then divide by revenue on the same scope and period. Keep cash paid in its actual period even if you exclude the related expense from the normalized profit comparison.",
        "Loại khoản lãi thì trừ ra. Chỉ cộng lại chi phí không lặp lại nếu có căn cứ; vẫn giữ chi phí thông thường. Sau đó chia cho doanh thu cùng phạm vi và kỳ. Dù loại một chi phí khi so lợi nhuận, không chuyển khoản tiền thực chi sang kỳ khác.",
      )[lang],
      worked: p(
        `A fictional building-products distributor reports revenue of **2,400 million VND** and operating income of **216 million VND**. It included a 60 million gain from selling its only old site and a 24 million severance expense after permanently closing that site. Annual maintenance of 18 million was also included; it is ordinary and recurs. Assume the gain and severance do not affect revenue, and that the notes support their stated scope.

| Bridge (million VND) | Change | Running total |
| --- | ---: | ---: |
| Reported operating income | — | 216 |
| Take out site sale gain | −60 | 156 |
| Add back supported closure cost | +24 | 180 |
| Keep maintenance expense | 0 | 180 |

Reported margin is 216 ÷ 2,400 = **9.0%**. The adjusted estimate is 180 ÷ 2,400 = **7.5%**. The 18 of maintenance was already deducted in the reported number; neither subtract it again nor add it back.`,
        `Một doanh nghiệp phân phối vật liệu giả định có doanh thu **2.400 triệu đồng** và lợi nhuận hoạt động **216 triệu đồng**. Trong lợi nhuận có lãi bán địa điểm cũ 60 triệu, chi phí trợ cấp thôi việc 24 triệu khi đóng địa điểm này vĩnh viễn và chi bảo trì thường kỳ 18 triệu. Giả sử lãi bán và trợ cấp không làm đổi doanh thu; thuyết minh xác nhận hai khoản này chỉ thuộc địa điểm trên.

| Bảng đối chiếu (triệu đồng) | Điều chỉnh | Số sau từng bước |
| --- | ---: | ---: |
| Lợi nhuận hoạt động trên báo cáo | — | 216 |
| Loại lãi bán địa điểm | −60 | 156 |
| Cộng lại chi phí đóng cửa có căn cứ | +24 | 180 |
| Giữ chi phí bảo trì | 0 | 180 |

Biên lợi nhuận theo báo cáo là 216 ÷ 2.400 = **9,0%**. Biên ước tính sau điều chỉnh là 180 ÷ 2.400 = **7,5%**. Chi phí bảo trì 18 triệu đã được trừ trong số báo cáo, không trừ thêm và cũng không cộng lại.`,
      )[lang],
      variation: p(
        "Suppose the company has closed sites and paid similar severance in three consecutive years. Removing all 24 is then harder to defend as a baseline. Keep it in a conservative estimate: 216 − 60 = 156, or 6.5%. The comparison between 6.5% and 7.5% shows what judgment about recurrence does to the input; do not quote either as the audited margin.",
        "Giả sử doanh nghiệp đã đóng địa điểm và chi trợ cấp tương tự ba năm liền. Khi đó khó bảo vệ giả định loại toàn bộ 24 triệu khỏi mức nền. Kịch bản thận trọng giữ chi phí này: 216 − 60 = 156 triệu, tương đương 6,5%. Khoảng từ 6,5% đến 7,5% cho thấy giả định về khả năng lặp lại ảnh hưởng thế nào. Không gọi một trong hai là biên đã kiểm toán.",
      )[lang],
      practice: [
        p(
          "A different distributor has revenue of 1,800 million VND and operating income of 126 million. The figure includes a 36 million one-time insurance reimbursement and an 18 million annual software support expense. It also includes a 27 million cost of relocating its only warehouse. Assume no revenue adjustment. Show adjusted operating income and margin with and without adding back the relocation cost. State the evidence that would change which figure you take forward.",
          "Một doanh nghiệp khác có doanh thu 1.800 triệu đồng và lợi nhuận hoạt động 126 triệu. Lợi nhuận đã gồm khoản bồi thường bảo hiểm một lần 36 triệu, chi phí hỗ trợ phần mềm hằng năm 18 triệu và chi phí di dời kho duy nhất 27 triệu. Giả sử không điều chỉnh doanh thu. Tính lợi nhuận hoạt động và biên lợi nhuận sau điều chỉnh trong hai trường hợp: cộng lại hoặc giữ chi phí di dời. Cần thêm bằng chứng nào để chọn số dùng cho bước tiếp theo?",
        ),
        p(
          "Both cases subtract the 36 gain and retain software support. Keeping relocation gives 126 − 36 = **90**, or **5.0%**. Adding it back gives 90 + 27 = **117**, or **6.5%**. Look for a completed lease move with no similar relocation or transition costs expected versus a pattern of facility moves. If the basis remains uncertain, show both margins rather than adopting management's preferred adjustment.",
          "Cả hai trường hợp đều trừ khoản bồi thường 36 triệu và giữ chi phí hỗ trợ phần mềm. Nếu giữ chi phí di dời thì 126 − 36 = **90 triệu**, biên **5,0%**. Nếu cộng lại khoản đó thì 90 + 27 = **117 triệu**, biên **6,5%**. Kiểm tra việc chuyển kho đã kết thúc chưa, còn chi phí chuyển tiếp nào không và doanh nghiệp có thường xuyên chuyển cơ sở không. Nếu chưa đủ căn cứ, trình bày cả hai biên thay vì mặc định theo số ban điều hành chọn.",
        ),
      ],
    },
    lang,
  );
}
