import {
  independentPractice,
  readingSection,
  type Locale,
} from "../reading-structure";
import { p } from "../textbook-path/model";

export const fundingCase = {
  investment: 240,
  sharePrice: 10,
  debt: 100,
  interestRate: 0.08,
  taxRate: 0.25,
  strongEbit: 42,
  weakEbit: 12,
  openingCash: 5,
  weakCash: 21,
  strongCash: 50,
  principalDue: 24,
  delayedReceipts: 7,
} as const;

export const payoutCase = {
  available: 420,
  investment: 160,
  mandatory: 70,
  minimumCash: 100,
  shares: 200,
  equity: 6_000,
  aboveFairPrice: 36,
  profit: 300,
  weakerAvailable: 375,
} as const;

export function financingWorkshop(lang: Locale) {
  const t = (en: string, vi: string) => p(en, vi)[lang];
  return [
    readingSection(
      p(
        "Hold the investment and operating results fixed",
        "Giữ nguyên tài sản đầu tư và kết quả hoạt động",
      ),
      [
        t(
          "A fabricator needs **240 million VND** to install a line. It can finance everything with new common shares at 10 thousand VND each, or borrow 100 million at 8% and issue shares at the same price for the rest. Ignore issue fees. There are no old shares in this simplified stand-alone comparison. Both plans produce exactly the same EBIT: 42 million in a strong year or 12 million in a weak year. Use 25% tax on positive taxable profit, with full use of the interest deduction. Units: money totals in millions of VND, share counts in thousands, and EPS in thousands of VND per share.",
          "Một xưởng cần **240 triệu đồng** để lắp dây chuyền. Xưởng có thể phát hành toàn bộ cổ phần thường với giá 10 nghìn đồng mỗi cổ phiếu, hoặc vay 100 triệu với lãi suất 8% rồi phát hành cổ phiếu cùng giá cho phần còn lại. Bỏ qua phí phát hành. Trong phép so sánh đơn giản này không có cổ phiếu cũ. EBIT giống nhau ở cả hai phương án: 42 triệu trong năm thuận lợi hoặc 12 triệu trong năm khó khăn. Tính thuế 25% trên lợi nhuận chịu thuế dương và giả định được khấu trừ đủ lãi vay. Tổng số tiền tính bằng triệu đồng, số cổ phiếu tính bằng nghìn cổ phiếu, EPS tính bằng nghìn đồng mỗi cổ phiếu.",
        ),
        t(
          "| Funding item | Equity only | Debt plus equity |\n| --- | ---: | ---: |\n| Cash raised by issuing shares | 240 | 140 |\n| Cash raised by borrowing | 0 | 100 |\n| Principal due at first year-end | 0 | 24 |",
          "| Khoản mục | Chỉ phát hành cổ phiếu | Vay và phát hành cổ phiếu |\n| --- | ---: | ---: |\n| Tiền thu từ phát hành | 240 | 140 |\n| Tiền vay | 0 | 100 |\n| Gốc đến hạn cuối năm đầu | 0 | 24 |",
        ),
        t(
          "For the debt plan's first payment date, 5 million of unrestricted cash is already set aside. The cash forecast for that plan gives 50 million in the strong case or 21 million in the weak case available just before paying interest and principal, after all other obligations and cash taxes. These amounts exclude the 5 million and already reflect any tax effect. No new borrowing is available by the payment date.",
          "Với phương án vay, xưởng để riêng 5 triệu đồng có thể sử dụng vào ngày trả nợ đầu tiên. Dự báo cho chính phương án này cho thấy trước khi trả gốc và lãi còn 50 triệu nếu thuận lợi, hoặc 21 triệu nếu khó khăn. Các số đó đã trừ thuế thực trả và các nghĩa vụ khác, đã tính ảnh hưởng thuế nếu có, nhưng chưa gồm 5 triệu để riêng. Không thể vay thêm trước ngày trả nợ.",
        ),
      ].join("\n\n"),
      lang,
    ),
    readingSection(
      p(
        "Explain the difference between earnings and payment capacity",
        "Giải thích sự khác nhau giữa lợi nhuận và khả năng trả nợ",
      ),
      t(
        "1. Compute shares outstanding, interest, after-tax profit and EPS for both plans in both states. Find the EBIT at which the two EPS figures tie.\n2. In the weak case, compute EBIT/interest, then check actual cash against first-year debt service. Show why those checks do not give the same answer.\n3. Give a financing recommendation if the weak case is plausible and payment dates cannot change. Name one contractual change that could make debt easier to service.",
        "1. Tính số cổ phiếu, tiền lãi vay, lợi nhuận sau thuế và EPS cho cả hai phương án trong hai trạng thái. Tìm EBIT làm EPS hai phương án bằng nhau.\n2. Trong năm khó khăn, tính EBIT chia lãi vay rồi đối chiếu tiền thực có với nghĩa vụ trả nợ năm đầu. Vì sao hai phép kiểm tra cho nhận định khác nhau?\n3. Nêu khuyến nghị nếu năm khó khăn có thể xảy ra và không thể dời lịch trả. Nêu một thay đổi điều khoản có thể giúp doanh nghiệp dễ trả nợ hơn.",
      ),
      lang,
    ),
    "::reading-answer",
    t(
      "**Shares and earnings.** The equity-only plan issues 240/10 = **24 thousand shares**. The debt plan issues 140/10 = **14 thousand**, and owes **8 million** of first-year interest.\n\n| Plan and year | After-tax profit (million VND) | EPS (thousand VND) |\n| --- | ---: | ---: |\n| Equity only, strong | 31.50 | 1.3125 |\n| Debt plus equity, strong | 25.50 | 1.8214 |\n| Equity only, weak | 9.00 | 0.3750 |\n| Debt plus equity, weak | 3.00 | 0.2143 |\n\n**Where EPS ties.** Solve 0.75 × EBIT/24 = 0.75 × (EBIT − 8)/14, which gives EBIT **19.20 million VND**. The smaller share count helps only when operating profit is sufficiently high.\n\n**Cash check.** Weak-case EBIT/interest = 12/8 = **1.50 times**. But debt service is 8 interest + 24 principal = **32 million**. Cash available is 5 + 21 = **26 million**, leaving a **6 million** gap even though EBIT exceeds interest. The strong case has 55 available and a 23 million surplus after service. If the weak case is plausible and refinancing unavailable, equity avoids this fixed-payment gap. A smaller early principal instalment or a larger committed reserve could help; price and test the revised terms separately.",
      "**Cổ phiếu và lợi nhuận.** Phương án chỉ phát hành cần 240/10 = **24 nghìn cổ phiếu**. Phương án vay phát hành 140/10 = **14 nghìn** và phải trả **8 triệu** tiền lãi năm đầu.\n\n| Phương án và trạng thái | Lợi nhuận sau thuế (triệu đồng) | EPS (nghìn đồng) |\n| --- | ---: | ---: |\n| Chỉ phát hành, thuận lợi | 31,50 | 1,3125 |\n| Vay và phát hành, thuận lợi | 25,50 | 1,8214 |\n| Chỉ phát hành, khó khăn | 9,00 | 0,3750 |\n| Vay và phát hành, khó khăn | 3,00 | 0,2143 |\n\n**Điểm EPS bằng nhau.** Giải 0,75 × EBIT/24 = 0,75 × (EBIT − 8)/14, được EBIT **19,20 triệu đồng**. Ít cổ phiếu hơn chỉ làm EPS có lợi khi EBIT đủ cao.\n\n**Kiểm tra tiền mặt.** Khi khó khăn, EBIT/lãi vay = 12/8 = **1,50 lần**. Nhưng phải trả 8 tiền lãi + 24 tiền gốc = **32 triệu**. Tiền có thể dùng là 5 + 21 = **26 triệu**, nên **thiếu 6 triệu** dù EBIT cao hơn lãi vay. Khi thuận lợi có 55 triệu và sau trả nợ còn 23 triệu. Nếu năm khó khăn có thể xảy ra và không thể huy động lại, dùng cổ phần tránh được khoản thiếu do lịch trả cố định. Trả ít gốc hơn ở kỳ đầu hoặc cam kết giữ dự trữ lớn hơn có thể giúp; cần tính lại chi phí và thử điều khoản mới.",
    ),
    "::end-reading-answer",
    independentPractice(
      [
        p(
          "The weak case customers pay 7 million later than forecast but EBIT remains 12 million. What is the new cash gap, and what happens to interest coverage?",
          "Trong năm khó khăn, khách hàng trả chậm hơn dự báo 7 triệu nhưng EBIT vẫn là 12 triệu. Nay thiếu bao nhiêu tiền và khả năng trang trải lãi vay theo EBIT thay đổi thế nào?",
        ),
        p(
          "Available cash falls to 5 + (21 − 7) = 19, so the gap widens to **13 million VND**. Interest coverage remains 1.50 times because neither EBIT nor interest changes. A timing problem can get worse without changing accounting coverage.",
          "Tiền có thể dùng còn 5 + (21 − 7) = 19, nên **thiếu 13 triệu đồng**. EBIT/lãi vay vẫn là 1,50 lần vì cả EBIT và lãi vay đều không đổi. Thiếu tiền do chậm thu có thể nặng hơn dù chỉ tiêu kế toán giữ nguyên.",
        ),
      ],
      lang,
    ),
  ].join("\n\n");
}

export function payoutWorkshop(lang: Locale) {
  const t = (en: string, vi: string) => p(en, vi)[lang];
  return [
    readingSection(
      p(
        "Set the cash limit before choosing a payout method",
        "Tính số tiền tối đa trước khi chọn cách chi trả",
      ),
      [
        t(
          "A distributor has **420 million VND** of unrestricted cash available today. It must reserve 160 million for validated investments, 70 million for due obligations and at least 100 million for operating liquidity. Treat the reserved amounts as separate with no overlap. For the payout-price comparison, pre-payout equity is worth 6,000 million VND including the cash, with 200 thousand shares outstanding. Assume no taxes, fees, market reactions or other new information. Compare immediate transactions before spending any other reserved cash. Net income for the next year is assumed fixed at 300 million VND solely to compare forward EPS mechanically.",
          "Doanh nghiệp phân phối có **420 triệu đồng** có thể sử dụng hôm nay. Phải dành 160 triệu cho các khoản đầu tư đã thẩm định, 70 triệu cho nghĩa vụ đến hạn và ít nhất 100 triệu cho thanh khoản vận hành. Ba khoản này tách riêng, không trùng nhau. Để so giá sau chi trả, giả định vốn cổ phần ngay trước giao dịch trị giá 6.000 triệu đồng, đã gồm tiền đang giữ, với 200 nghìn cổ phiếu lưu hành. Bỏ qua thuế, phí, phản ứng thị trường và thông tin mới. So giao dịch ngay, trước khi chi các khoản đã dành riêng. Giữ lợi nhuận ròng năm tới ở mức 300 triệu chỉ để thấy tác động cơ học lên EPS dự kiến.",
        ),
        t(
          "| Proposal | How it uses the available payout cash |\n| --- | --- |\n| Cash dividend | Same amount per eligible share |\n| Fair-price repurchase | Buy at pre-payout fair value per share |\n| High-price repurchase | Buy at 36 thousand VND per share |",
          "| Đề xuất | Cách dùng số tiền có thể chia |\n| --- | --- |\n| Cổ tức bằng tiền | Cùng số tiền cho mỗi cổ phiếu đủ điều kiện |\n| Mua lại đúng giá trị | Mua theo giá trị mỗi cổ phiếu trước chi trả |\n| Mua lại giá cao | Mua ở mức 36 nghìn đồng mỗi cổ phiếu |",
        ),
      ].join("\n\n"),
      lang,
    ),
    readingSection(
      p(
        "Track both cash and value per continuing share",
        "Theo dõi cả tiền chi và giá trị mỗi cổ phiếu còn lại",
      ),
      t(
        "1. Find the maximum payout after protecting all cash requirements and calculate the fair value per share before the payout.\n2. Using the same cash for each proposal, calculate the dividend per share or shares repurchased, and value per remaining share. For the dividend, also give total value per share including cash received.\n3. Compare EPS before and after the high-price repurchase. Does the change in EPS prove that continuing shareholders benefit?",
        "1. Tính mức chi trả tối đa sau khi giữ đủ tiền cho các nhu cầu trên. Tính giá trị hợp lý mỗi cổ phiếu trước chi trả.\n2. Dùng cùng tổng số tiền cho từng đề xuất, tính cổ tức mỗi cổ phiếu hoặc số cổ phiếu mua lại, rồi tính giá trị mỗi cổ phiếu còn lại. Với cổ tức, tính thêm tổng giá trị mỗi cổ phiếu nếu cộng cả tiền nhận.\n3. So EPS trước và sau khi mua lại giá cao. EPS thay đổi có chứng minh cổ đông tiếp tục nắm giữ được lợi không?",
      ),
      lang,
    ),
    "::reading-answer",
    t(
      "**Cash available.** 420 − 160 − 70 − 100 = **90 million VND**. Before payout, 6,000/200 = **30.00 thousand VND per share**. All three versions distribute 90, so total remaining equity is **5,910 million VND**.\n\n**Cash dividend.** Each share gets 90/200 = **0.45 thousand VND** in cash. The share count stays 200 thousand and value per share drops to **29.55**. Share value plus cash equals 30.00 under the assumptions.\n\n**Repurchases.** At 30, the company buys **3.00 thousand shares**, leaving 197 thousand. Each remaining share is worth 5,910/197 = **30.00**. At 36, it buys **2.50 thousand**, leaving 197.50 thousand. Continuing holders have 5,910/197.50 ≈ **29.92 thousand VND per share**. The overpayment is (36 − 30) × 2.50 = **15 million VND** to selling holders relative to the starting fair value.\n\n**EPS.** The high-price option increases modeled EPS from 300/200 = **1.50** to 300/197.50 ≈ **1.52**, even though value to continuing holders falls. The smaller denominator alone is not a reason to approve the repurchase.",
      "**Tiền có thể chia.** 420 − 160 − 70 − 100 = **90 triệu đồng**. Trước chi trả, mỗi cổ phiếu có giá trị 6.000/200 = **30,00 nghìn đồng**. Cả ba cách đều chi 90, nên tổng giá trị vốn cổ phần còn **5.910 triệu đồng**.\n\n**Cổ tức bằng tiền.** Mỗi cổ phiếu nhận 90/200 = **0,45 nghìn đồng**. Vẫn có 200 nghìn cổ phiếu, nên giá trị mỗi cổ phiếu giảm còn **29,55**. Cộng cổ tức đã nhận, tổng vẫn là 30,00 theo giả định.\n\n**Mua lại.** Tại giá 30, công ty mua **3,00 nghìn cổ phiếu**, còn 197 nghìn. Giá trị mỗi cổ phiếu còn lại là 5.910/197 = **30,00**. Tại giá 36, công ty mua **2,50 nghìn**, còn 197,50 nghìn. Giá trị mỗi cổ phiếu của người tiếp tục nắm giữ là 5.910/197,50 ≈ **29,92 nghìn đồng**. So với giá trị hợp lý ban đầu, khoản trả cao hơn chuyển (36 − 30) × 2,50 = **15 triệu đồng** sang người bán.\n\n**EPS.** Mua giá cao làm EPS theo giả định tăng từ 300/200 = **1,50** lên 300/197,50 ≈ **1,52**, dù giá trị của người tiếp tục nắm giữ giảm. Mẫu số nhỏ hơn không phải lý do để duyệt mua lại.",
    ),
    "::end-reading-answer",
    independentPractice(
      [
        p(
          "Before a payout is declared, available cash falls to 375 million VND. The other three cash requirements are unchanged. Can the firm still pay the planned 90 million? Give a residual-policy recommendation.",
          "Trước khi công bố chi trả, tiền có thể dùng giảm còn 375 triệu đồng. Ba khoản cần giữ nguyên. Công ty còn có thể chi 90 triệu như dự kiến không? Đề xuất theo chính sách chia phần còn lại.",
        ),
        p(
          "The new maximum is 375 − 160 − 70 − 100 = **45 million VND**. Paying 90 would leave only 55 million after investment and obligations, or 45 below the minimum. Reduce or defer the payout rather than using the protected reserves.",
          "Mức tối đa mới là 375 − 160 − 70 − 100 = **45 triệu đồng**. Nếu vẫn chia 90, sau đầu tư và thanh toán chỉ còn 55 triệu, thấp hơn mức tối thiểu 45 triệu. Nên giảm hoặc hoãn chi thay vì dùng vào phần dự trữ cần giữ.",
        ),
      ],
      lang,
    ),
  ].join("\n\n");
}
