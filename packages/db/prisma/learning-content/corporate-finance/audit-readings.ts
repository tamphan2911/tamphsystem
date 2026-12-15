import { independentPractice } from "../reading-structure";
import { p } from "../textbook-path/model";
import {
  corporateFinanceId,
  financeBudgetReadings,
  financeFoundationsReadings,
  financeLiquidityReadings,
  financeRiskReadings,
  financeStructureReadings,
  financeTimeValueReadings,
  financeValuationReadings,
} from "./textbook";

const entries = {
  foundations: [financeFoundationsReadings.firmCash, "148–149", p("Operating cash and reinvestment", "Dòng tiền hoạt động và tái đầu tư")],
  "time-value": [financeTimeValueReadings.single, "193–195", p("Align dates and rates", "Ghép đúng ngày và kỳ lãi suất")],
  "capital-budgeting": [financeBudgetReadings.npv, "482–484", p("Choose the relevant discount rate and calculate NPV", "Chọn suất chiết khấu phù hợp và tính NPV")],
  "project-risk": [financeRiskReadings.portfolio, "458–460", p("How correlation changes portfolio risk", "Tương quan làm đổi rủi ro danh mục thế nào")],
  valuation: [financeValuationReadings.wacc, "512–514", p("Debt, equity and weighted cost of capital", "Nợ, vốn cổ phần và chi phí vốn bình quân")],
  "financing-structure": [financeStructureReadings.distress, "520–522", p("Debt benefits and distress", "Lợi ích của nợ và kiệt quệ tài chính")],
  liquidity: [financeLiquidityReadings.credit, "575–577", p("Compare trade credit with other short-term funding", "So tín dụng thương mại với nguồn vốn ngắn hạn khác")],
} as const;

type Unit = keyof typeof entries;
export const corporateAuditUnits = Object.keys(entries) as Unit[];
const study = {
  foundations: [
    p("Classify the decision before you calculate. Reconcile revenue to operating cash, then subtract reinvestment to get cash available to investors. Check distributions and borrowing separately in the annual cash workshop.", "Phân loại quyết định trước khi tính. Từ doanh thu, đối chiếu sang tiền từ hoạt động; sau đó trừ khoản tái đầu tư để tính tiền dành cho nhà đầu tư. Bài thực hành cuối phần sẽ theo dõi riêng tiền phân phối và tiền vay."),
    p("A customer pays the same invoice a month later without any other change. Which goes down in the original month: reported revenue, operating cash, or both?", "Khách hàng trả cùng hóa đơn chậm một tháng và không có thay đổi nào khác. Trong tháng ban đầu, doanh thu đã ghi nhận giảm, tiền từ hoạt động giảm, hay cả hai?"),
    p("Operating cash falls in the original month. If the sale was already recognized and remains valid, revenue stays unchanged and receivables remain outstanding longer.", "Tiền từ hoạt động giảm trong tháng ban đầu. Nếu doanh thu đã đủ điều kiện ghi nhận và giao dịch không đổi, doanh thu giữ nguyên và khoản phải thu tồn tại lâu hơn."),
  ],
  "time-value": [
    p("Put every amount on a dated timeline. Move a single cash flow first, then build a discounting schedule for several payments. Use the payment workshop to check your rate conversion and the loan workshop to separate principal from interest.", "Đặt từng khoản tiền vào đúng ngày trên trục thời gian. Quy đổi một khoản trước, rồi lập bảng chiết khấu cho nhiều khoản. Ở bài so sánh phương án thanh toán, kiểm tra cách đổi lãi suất; ở bài khoản vay, tách gốc khỏi lãi."),
    p("Could a 12% effective annual rate be used as 1% per month in an exact monthly schedule? State the conversion you would use.", "Có thể dùng 1%/tháng thay cho lãi suất hiệu dụng 12%/năm trong lịch trả nợ tính chính xác theo tháng không? Nêu cách đổi."),
    p("No. Use (1.12)^(1/12) − 1, about 0.949% per month. The monthly factor must reproduce 1.12 after 12 months.", "Không. Dùng (1,12)^(1/12) − 1, xấp xỉ 0,949%/tháng. Hệ số theo tháng phải nhân dồn thành 1,12 sau 12 tháng."),
  ],
  "capital-budgeting": [
    p("Define the no-project alternative before estimating cash flows. Date the investment, operating and end-of-project amounts; compare present values before using payback or IRR as secondary information. Rebuild the keep-versus-replace comparison before defending your selection.", "Xác định phương án không đầu tư trước khi dự báo dòng tiền. Ghi đúng thời điểm chi vốn, thu chi vận hành và thanh lý; so giá trị hiện tại trước khi dùng hoàn vốn hoặc IRR làm thông tin bổ sung. Lập lại bảng giữ hay thay thiết bị trước khi bảo vệ lựa chọn."),
    p("The firm paid a nonrefundable VND 9 million feasibility fee last month. A warehouse it already owns could otherwise earn VND 2 million per month in rent. Which is relevant to today's decision?", "Tháng trước doanh nghiệp đã trả 9 triệu đồng phí khảo sát và không được hoàn. Kho sẵn có có thể cho thuê 2 triệu đồng/tháng nếu không làm dự án. Khoản nào liên quan đến quyết định hôm nay?"),
    p("Include forgone rent at the relevant dates, adjusting for any stated costs or tax. Exclude the past fee because choosing either alternative cannot change it.", "Tính tiền thuê bị bỏ lỡ theo đúng thời điểm, có điều chỉnh chi phí hay thuế nếu đề bài nêu. Bỏ phí đã trả vì chọn phương án nào cũng không thay đổi khoản ấy."),
  ],
  "project-risk": [
    p("Separate a one-input sensitivity test from a scenario in which several inputs change together. Find the break-even threshold that answers the decision, then distinguish diversifiable risk from market risk when choosing a required return.", "Tách phân tích độ nhạy (đổi một đầu vào) khỏi kịch bản (nhiều đầu vào cùng đổi). Tìm ngưỡng hòa vốn phù hợp với quyết định, rồi phân biệt rủi ro có thể đa dạng hóa với rủi ro thị trường khi chọn tỷ suất sinh lời yêu cầu."),
    p("Your downside projection lowers sales and raises unit costs together. Is it a one-input sensitivity test? What else is needed before calling the result an expected NPV?", "Kịch bản bất lợi vừa giảm doanh số vừa tăng chi phí đơn vị. Đây có phải phân tích độ nhạy một đầu vào không? Còn thiếu gì trước khi gọi kết quả là NPV kỳ vọng?"),
    p("It is a joint scenario. Expected NPV requires a set of mutually exclusive, exhaustive outcomes with stated probabilities, not just the adverse outcome.", "Đây là một kịch bản thay đổi đồng thời. Tính NPV kỳ vọng cần tập kịch bản không trùng nhau, bao quát các khả năng và có xác suất, không chỉ một kết quả bất lợi."),
  ],
  valuation: [
    p("Identify who receives the cash flow before selecting its discount rate. Build costs and capital weights, justify the risk of the project, then move from operating value to equity and test sensitivity to terminal assumptions.", "Xác định dòng tiền thuộc về ai trước khi chọn suất chiết khấu. Tính chi phí và tỷ trọng từng nguồn vốn, giải thích rủi ro của dự án, rồi từ giá trị hoạt động suy ra giá trị vốn cổ phần và kiểm tra độ nhạy với giả định cuối kỳ."),
    p("An analyst discounts cash available to common shareholders at WACC and subtracts debt from the result. Which two choices are inconsistent?", "Nhà phân tích dùng WACC để chiết khấu dòng tiền dành cho cổ đông phổ thông rồi trừ tiếp nợ vay. Hai điểm nào không nhất quán?"),
    p("Equity cash flows require the cost of equity; that present value is already equity value. WACC instead pairs with firm cash flows, followed by the operating-to-equity bridge.", "Dòng tiền cho cổ đông phải dùng chi phí vốn cổ phần; giá trị hiện tại tính theo cách đó đã là giá trị vốn cổ phần. WACC dùng với dòng tiền của doanh nghiệp rồi mới đối chiếu từ giá trị hoạt động sang giá trị vốn cổ phần."),
  ],
  "financing-structure": [
    p("Compare the contractual rights and dated obligations of each funding option. Test the downside cash schedule before interpreting EPS. Contrast a dividend and a buyback at the same cash cost, including what happens to continuing shareholders.", "So quyền theo hợp đồng và nghĩa vụ thanh toán theo ngày của từng nguồn vốn. Kiểm tra lịch dòng tiền khi kết quả xấu trước khi diễn giải EPS. So cổ tức với mua lại cổ phần ở cùng mức chi và xét tác động lên cổ đông tiếp tục nắm giữ."),
    p("The debt plan has higher modeled EPS but leaves cash below the required reserve at the first payment date. Can you conclude it is the better plan?", "Phương án vay cho EPS dự kiến cao hơn nhưng tiền mặt xuống dưới mức dự trữ yêu cầu vào ngày trả đầu tiên. Có thể kết luận phương án này tốt hơn không?"),
    p("No. EPS does not show whether the firm can meet dated commitments. Reassess debt size, terms or available cash under the downside case before ranking the plans.", "Không. EPS không cho biết doanh nghiệp có đủ tiền đúng hạn hay không. Kiểm tra lại số tiền vay, điều khoản hoặc tiền sẵn có trong kịch bản bất lợi trước khi xếp hạng."),
  ],
  liquidity: [
    p("Translate sales into collection and payment dates; do not treat forecast profit as cash. Calculate the cash conversion cycle, build the cash budget against a reserve, and compare funding that will still be available on the date cash is needed.", "Chuyển dự báo doanh thu thành lịch thu và chi; không coi lợi nhuận dự kiến là tiền. Tính chu kỳ chuyển đổi tiền, lập ngân sách tiền đối chiếu với mức dự trữ, rồi so các nguồn vốn còn sử dụng được đúng ngày cần tiền."),
    p("A customer still pays in full but two weeks later, and the supplier date stays unchanged. What changes first in the cash plan?", "Khách vẫn trả đủ nhưng muộn hai tuần, còn hạn trả nhà cung cấp không đổi. Điều gì thay đổi trước trong kế hoạch tiền?"),
    p("Move the receipt to the new date and recalculate the minimum cash and peak borrowing. The extra financing need can appear even when the forecast profit stays the same.", "Dời khoản thu sang ngày mới rồi tính lại mức tiền thấp nhất và số tiền vay cao nhất. Nhu cầu vốn có thể tăng dù lợi nhuận dự kiến không đổi."),
  ],
} as const satisfies Record<Unit, readonly [ReturnType<typeof p>, ReturnType<typeof p>, ReturnType<typeof p>]>;

export const corporateExcerptSource = "https://www.loc.gov/item/2021387744/";
export function corporateExcerpt(unit: Unit) {
  const [[section, online], pages, title] = entries[unit];
  return {
    label: p(`${section}: ${title[0]} (pp. ${pages})`, `${section}: ${title[1]} (tr. ${pages})`),
    pdf: `/course-materials/further-reading/corporate-finance-openstax-${unit}.pdf`,
    source: corporateExcerptSource,
    online,
  };
}

export function corporateOpeningExcerpt(unit: Unit, lang: 0 | 1) {
  const item = corporateExcerpt(unit);
  const detail = p(
    "This excerpt is from Dahlquist and Knight's 2022 OpenStax text, an open companion to the Ross chapter sequence. Use its explanation with the VND lesson, not its example numbers as local market inputs.",
    "Đây là bản trích giáo trình OpenStax 2022 của Dahlquist và Knight, bổ sung cho mạch chương theo Ross. Dùng phần giải thích cùng ví dụ bằng đồng trong bài, không dùng số liệu ví dụ của sách thay cho đầu vào ở Việt Nam.",
  );
  return [
    lang ? "## Bản trích giáo trình bổ sung" : "## Assigned companion textbook excerpt",
    `[${item.label[lang]} (${lang ? "tải PDF tiếng Anh" : "download English PDF"})](${item.pdf}). ${detail[lang]} [${lang ? "Đọc mục đầy đủ" : "Read the complete section"}](${item.online}).`,
  ].join("\n\n");
}

export function corporateExamPreparation(units: readonly Unit[], lang: 0 | 1) {
  return [
    lang ? "## Luyện tập trước khi làm bài" : "## Practice before starting",
    units.map((unit) =>
      `- ${entries[unit][2][lang]}: [${lang ? "bài tập không tính điểm, có lời giải" : "ungraded practice with solutions"}](/courses/${corporateFinanceId}/sessions/${corporateFinanceId}-${unit}-textbook-chapter-practice-v1)`,
    ).join("\n"),
  ].join("\n\n");
}

export function corporateOpeningStudy(unit: Unit, lang: 0 | 1) {
  const [sequence, question, answer] = study[unit];
  return [
    lang ? "## Cách học phần này" : "## How to study this unit",
    sequence[lang],
    independentPractice([question, answer], lang),
  ].join("\n\n");
}
