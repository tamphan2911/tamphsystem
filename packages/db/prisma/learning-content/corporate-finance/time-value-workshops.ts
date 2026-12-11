import {
  independentPractice,
  readingSection,
  type Locale,
} from "../reading-structure";
import { p } from "../textbook-path/model";

export const paymentOffers = {
  today: 119,
  dated: [28, 34, 34, 45],
  rates: [0.1, 0.12],
} as const;
export const loanOffer = {
  principal: 120,
  statedAnnualRate: 0.12,
  paymentsPerYear: 12,
  months: 12,
  fee: 0,
} as const;

export function timelineWorkshop(lang: Locale) {
  const t = (en: string, vi: string) => p(en, vi)[lang];
  return [
    readingSection(
      p(
        "Compare two ways to pay for the same equipment",
        "So sánh hai cách trả tiền cho cùng một thiết bị",
      ),
      [
        t(
          "A distributor can pay cash for a machine today or accept an instalment plan. Delivery, operating benefits and nonpayment risk are the same for both offers. Treat the figures as known, ignore taxes and fees, and use **millions of VND**. The firm compares payments at today's date and uses an effective annual discount rate.",
          "Một cơ sở phân phối có thể trả đủ tiền mua máy ngay hoặc trả theo lịch. Hai phương án có cùng ngày nhận máy, lợi ích sử dụng và rủi ro không thanh toán. Coi các số tiền đã biết chắc, không xét thuế hay phí. Đơn vị: **triệu đồng**. Doanh nghiệp quy các khoản phải trả về hôm nay và dùng lãi suất hiệu dụng năm để chiết khấu.",
        ),
        t(
          "| Payment date | Cash price | Instalment plan |\n| --- | ---: | ---: |\n| Today | 119 | 28 |\n| End of year 1 | 0 | 34 |\n| End of year 2 | 0 | 34 |\n| End of year 3 | 0 | 45 |",
          "| Ngày trả tiền | Trả đủ ngay | Trả theo lịch |\n| --- | ---: | ---: |\n| Hôm nay | 119 | 28 |\n| Cuối năm 1 | 0 | 34 |\n| Cuối năm 2 | 0 | 34 |\n| Cuối năm 3 | 0 | 45 |",
        ),
      ].join("\n\n"),
      lang,
    ),
    readingSection(
      p(
        "Use one date and test a timing change",
        "Quy về cùng ngày và thử thay đổi thời điểm trả",
      ),
      t(
        "1. Set today to period 0 and compute the present cost of each offer at 10% and at 12%. State which costs less at each rate and explain the change.\n2. At 10%, show a second calculation that treats the three future instalments as three year-end payments of 34 plus a separate payment of 11 in year 3.\n3. Identify the error in using a three-payment annuity of 45 for this plan. Then explain whether the lower-present-cost option is always feasible if the company has a cash limit today.",
        "1. Đặt hôm nay là kỳ 0 rồi tính chi phí hiện tại của mỗi cách trả ở 10% và 12%. Chọn cách có chi phí thấp hơn ở mỗi mức và giải thích vì sao kết quả thay đổi.\n2. Tại 10%, tính lại bằng cách tách ba khoản sau hôm nay thành ba khoản trả đều 34 vào cuối mỗi năm, cộng thêm 11 riêng ở năm 3.\n3. Chỉ ra lỗi nếu coi lịch này là ba khoản trả đều 45. Sau đó giải thích vì sao phương án có chi phí hiện tại thấp hơn vẫn có thể không khả thi nếu doanh nghiệp thiếu tiền hôm nay.",
      ),
      lang,
    ),
    "::reading-answer",
    t(
      "**Comparison.** At both rates, the immediate price has PV **119**. At 10%, the plan costs 28 + 34/1.10 + 34/1.10² + 45/1.10³ = **120.82**, so immediate payment costs 1.82 less at today's date. At 12%, the plan costs **117.49**, so it costs 1.51 less than immediate payment. A higher discount rate reduces the weight of later instalments; it does not change today's price or the actual sums later due.\n\n**Second check at 10%.** The annuity of 34 has PV 34 × [1 − (1.10)⁻³]/0.10 ≈ 84.55; the extra 11 in year 3 has PV 11/1.10³ ≈ 8.26. Add 28 at time 0; the unrounded sum is **120.82**. An annuity of 45 would overstate each of the first two future payments by 11.\n\n**Feasibility.** If only 100 is available today, paying 119 today is infeasible without separate funding even at 10%, although its PV cost is lower. Review the budget and later payment capacity separately.",
      "**So sánh.** Ở cả hai mức lãi suất, giá trị hiện tại của trả ngay là **119**. Tại 10%, chi phí của trả theo lịch là 28 + 34/1,10 + 34/1,10² + 45/1,10³ = **120,82**, nên trả ngay rẻ hơn 1,82 khi quy về hôm nay. Tại 12%, trả theo lịch có chi phí **117,49**, thấp hơn trả ngay 1,51. Lãi suất chiết khấu cao làm các khoản trả muộn có giá trị hiện tại thấp hơn; số tiền phải trả thực tế không đổi.\n\n**Tính lại tại 10%.** Ba khoản đều 34 có giá trị hiện tại 34 × [1 − (1,10)⁻³]/0,10 ≈ 84,55. Khoản trả thêm 11 cuối năm 3 có giá trị hiện tại 11/1,10³ ≈ 8,26. Cộng 28 tại kỳ 0; tổng dùng số chưa làm tròn là **120,82**. Nếu dùng niên kim 45 thì đã tính thừa 11 cho mỗi khoản trả cuối năm 1 và năm 2.\n\n**Khả năng chi trả.** Nếu hôm nay chỉ có 100, không thể trả ngay 119 nếu không huy động thêm, kể cả tại 10% khi trả ngay có chi phí hiện tại thấp hơn. Cần kiểm tra riêng ngân sách hôm nay và khả năng trả các kỳ sau.",
    ),
    "::end-reading-answer",
    independentPractice(
      [
        p(
          "An equivalent service contract costs 70 today or 31 at the end of each of the next two years plus 15 at the end of year 2. Compare at an effective annual rate of 8%. In which direction does the plan's present cost move if the extra 15 is instead due today? Amounts are in millions of VND.",
          "Hai cách mua cùng dịch vụ: trả 70 hôm nay, hoặc trả 31 vào cuối mỗi năm trong hai năm tới và thêm 15 vào cuối năm 2. So sánh tại lãi suất hiệu dụng năm 8%. Nếu phải trả 15 ngay hôm nay thay vì cuối năm 2, chi phí hiện tại của phương án trả sau tăng hay giảm? Đơn vị: triệu đồng.",
        ),
        p(
          "The plan costs 31/1.08 + 46/1.08² ≈ **68.14**, less than 70. Moving the extra 15 from year 2 to today increases its PV because it is no longer discounted. The plan then costs about **70.28**, just above the 70 cash price.",
          "Trả theo lịch có chi phí 31/1,08 + 46/1,08² ≈ **68,14**, thấp hơn 70. Chuyển khoản thêm 15 từ cuối năm 2 về hôm nay làm giá trị hiện tại tăng vì không còn chiết khấu khoản này. Khi đó, tổng chi phí khoảng **70,28**, nhỉnh hơn giá trả ngay 70.",
        ),
      ],
      lang,
    ),
  ].join("\n\n");
}

export function loanWorkshop(lang: Locale) {
  const t = (en: string, vi: string) => p(en, vi)[lang];
  return [
    readingSection(
      p(
        "Read the terms before calculating the payment",
        "Đọc điều khoản trước khi tính tiền trả mỗi kỳ",
      ),
      t(
        "A firm borrows **120 million VND today**. The lender quotes a nominal annual rate of **12% compounded monthly**. The firm will make **12 equal month-end payments**, starting one month from today. There are no fees, missed payments, additional charges or interim principal changes outside this schedule.",
        "Doanh nghiệp vay **120 triệu đồng hôm nay**. Bên cho vay công bố **lãi suất danh nghĩa năm 12%, ghép lãi hằng tháng**. Doanh nghiệp trả **12 khoản bằng nhau vào cuối tháng**, khoản đầu tiên sau đúng một tháng kể từ hôm nay. Không có phí, trả chậm, phụ phí hay thay đổi nợ gốc ngoài lịch này.",
      ),
      lang,
    ),
    readingSection(
      p(
        "Find the effective rate and reconcile outstanding principal",
        "Tính lãi suất hiệu dụng và đối chiếu dư nợ gốc",
      ),
      t(
        "1. Convert the quoted rate into the monthly rate and effective annual rate. Solve for the equal monthly payment by equating the present value of payments to the cash borrowed.\n2. For month 1, show opening principal, interest, principal repaid and closing principal. Repeat for month 2. Use the unrounded payment in your calculations; report millions rounded to two decimals.\n3. Find the loan's total interest. Explain why 12% of the original 120 is not the interest paid over the year. Check your schedule's final principal and explain why rounding each row before carrying it forward can leave a small residual.",
        "1. Đổi lãi suất công bố sang lãi suất tháng và lãi suất hiệu dụng năm. Tính khoản trả đều bằng cách cho giá trị hiện tại của các khoản trả bằng số tiền vay.\n2. Với tháng 1, trình bày gốc đầu kỳ, tiền lãi, gốc đã trả và gốc cuối kỳ. Làm tương tự cho tháng 2. Khi tính, giữ nguyên số tiền trả chưa làm tròn; khi trình bày dùng triệu đồng và hai chữ số thập phân.\n3. Tính tổng lãi. Giải thích vì sao không lấy 12% nhân nguyên số vay 120 để ra lãi thực trả trong năm. Kiểm tra dư nợ cuối lịch và giải thích vì sao làm tròn từng dòng trước khi tính tiếp có thể làm còn một số dư nhỏ.",
      ),
      lang,
    ),
    "::reading-answer",
    t(
      "**Rates and payment.** Monthly rate = 0.12/12 = **1%**. Effective annual rate = 1.01¹² − 1 ≈ **12.68%**. Payment = 120 × 0.01/[1 − (1.01)⁻¹²] ≈ **10.66** million VND.\n\n| Month | Opening principal | Interest | Principal paid | Closing principal |\n| --- | ---: | ---: | ---: | ---: |\n| 1 | 120.00 | 1.20 | 9.46 | 110.54 |\n| 2 | 110.54 | 1.11 | 9.56 | 100.98 |\n\n**Full schedule check.** Multiplying the unrounded payment by 12 and subtracting 120 gives total interest of **7.94** million. The interest charged each month is on opening principal, which falls as payments are made. With unrounded values the final principal is zero apart from numerical precision; a contract that rounds cash to currency units may need a slightly different final payment.",
      "**Lãi suất và khoản trả.** Lãi suất tháng = 0,12/12 = **1%**. Lãi suất hiệu dụng năm = 1,01¹² − 1 ≈ **12,68%**. Khoản trả tháng = 120 × 0,01/[1 − (1,01)⁻¹²] ≈ **10,66** triệu đồng.\n\n| Tháng | Gốc đầu kỳ | Lãi | Gốc đã trả | Gốc cuối kỳ |\n| --- | ---: | ---: | ---: | ---: |\n| 1 | 120,00 | 1,20 | 9,46 | 110,54 |\n| 2 | 110,54 | 1,11 | 9,56 | 100,98 |\n\n**Kiểm tra cả lịch.** Lấy khoản trả chưa làm tròn nhân 12 rồi trừ 120, tổng lãi khoảng **7,94** triệu đồng. Tiền lãi từng tháng tính trên gốc đầu tháng, giảm dần khi trả bớt gốc. Nếu giữ đủ độ chính xác, dư nợ cuối lịch bằng 0, ngoài sai số tính rất nhỏ. Hợp đồng làm tròn tiền thanh toán theo đơn vị tiền tệ có thể điều chỉnh nhẹ khoản trả cuối.",
    ),
    "::end-reading-answer",
    independentPractice(
      [
        p(
          "A different loan starts at 60 million VND and charges 1% monthly. The first instalment is 12 million at the end of month 1. Divide the payment between interest and principal, and calculate the interest due for month 2 if there are no other changes.",
          "Một khoản vay khác có gốc ban đầu 60 triệu đồng, lãi suất tháng 1%. Cuối tháng 1 trả 12 triệu. Tách phần gốc và lãi trong khoản trả đó, rồi tính lãi tháng 2 nếu không có thay đổi khác.",
        ),
        p(
          "First interest is **0.60**; principal repaid is **11.40**. Remaining principal is **48.60**, so interest for month 2 is **0.486** million VND before rounding. Do not compute the second month's interest on the original 60.",
          "Lãi tháng đầu **0,60**, gốc đã trả **11,40**. Dư nợ gốc còn **48,60**, nên lãi tháng 2 là **0,486** triệu đồng trước khi làm tròn. Không tính tiếp trên số vay ban đầu 60.",
        ),
      ],
      lang,
    ),
  ].join("\n\n");
}
