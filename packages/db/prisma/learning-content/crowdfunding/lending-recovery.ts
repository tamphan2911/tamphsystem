import { crowdLesson, t } from "./model";

export const readingLendingRecovery = crowdLesson({
  key: "compare-credit-recovery-at-a-common-date",
  title: t(
    "Compare recovery offers after costs and delay",
    "So tiền thu hồi sau chi phí và độ trễ",
  ),
  concept: t(
    "A larger gross recovery can be worth less once collection costs and delays are included. Compare cash at the same date using an explicitly stated discount rate. Present value helps compare economic amounts, but it is not cash currently available.",
    "Thu hồi gộp nhiều hơn có thể kém giá trị hơn khi tính chi phí thu hồi và thời gian chờ. Quy các khoản về cùng ngày theo tỷ lệ chiết khấu đã nêu. Giá trị hiện tại dùng để so giá trị kinh tế, không phải tiền đang có sẵn.",
  ),
  method: t(
    "A defaulted loan has 80 million VND principal remaining. From today's decision date, option A yields 48 million immediately and costs 2 million at the same time. Option B yields 60 million in two years and costs 5 million on that future date. Discount both at 10% per year and assume the stated receipts occur for this comparison. No accrued interest is included in the claim.",
    "Khoản đã vỡ nợ còn 80 triệu đồng tiền gốc. Tại ngày quyết định, phương án A thu ngay 48 triệu, chi cùng lúc 2 triệu. Phương án B thu 60 triệu sau hai năm và chi 5 triệu vào chính ngày đó. Dùng chiết khấu 10% mỗi năm và giả sử thu được như đã nêu khi so. Quyền đòi tiền không tính lãi phát sinh.",
  ),
  worked: t(
    "| Option | Net cash at receipt (million VND) | Present value today | Value shortfall versus 80 today |\n| --- | ---: | ---: | ---: |\n| A | 48 − 2 = 46 | 46.00 | 34.00 |\n| B | 60 − 5 = 55 after two years | 55 / (1.10²) ≈ 45.45 | ≈ 34.55 |\n\nB pays 9 million more in nominal net cash, but yields roughly 0.55 million less in today's value at the stated rate. Label the last column a value shortfall, not an accounting impairment amount. If B may not collect as assumed, quantify that uncertainty separately.",
    "| Phương án | Tiền ròng tại lúc thu (triệu đồng) | Giá trị quy về hôm nay | Thiếu so với 80 triệu hôm nay |\n| --- | ---: | ---: | ---: |\n| A | 48 − 2 = 46 | 46,00 | 34,00 |\n| B | 60 − 5 = 55 sau hai năm | 55 / (1,10²) ≈ 45,45 | ≈ 34,55 |\n\nB thu ròng danh nghĩa nhiều hơn 9 triệu, nhưng giá trị hôm nay thấp hơn khoảng 0,55 triệu theo tỷ lệ đã cho. Gọi cột cuối là phần thiếu theo giá trị, không phải khoản suy giảm giá trị để ghi sổ. Nếu chưa chắc thu được như giả định ở B, đánh giá rủi ro đó riêng.",
  ),
  variationTitle: t(
    "Payment timing can reverse the choice",
    "Đổi ngày nhận có thể đảo thứ tự lựa chọn",
  ),
  variation: t(
    "If B pays the same 55 net after one year, its present value is 50.00 million, above A by 4.00. Verify the receipt date and the timing of costs rather than discounting a gross appraised value alone.",
    "Nếu B trả cùng 55 triệu ròng sau một năm, giá trị hiện tại là 50,00 triệu, cao hơn A 4,00 triệu. Kiểm tra ngày thu và ngày phát sinh chi phí, không chỉ chiết khấu số định giá gộp.",
  ),
  practice: [
    t(
      "Change only the discount rate to 8% per year. Keep B's original two-year delay. Compare the two present values, and say whether B can pay a bill due today.",
      "Chỉ đổi tỷ lệ chiết khấu còn 8% mỗi năm. Giữ độ trễ hai năm của B. So hai giá trị hiện tại và cho biết B có thanh toán được hóa đơn đến hạn hôm nay không.",
    ),
    t(
      "A stays at 46. B is 55 / (1.08²), about 47.15 million and higher at 8%. It still provides no cash today.",
      "A vẫn 46 triệu. B là 55 / (1,08²), khoảng 47,15 triệu và cao hơn ở mức 8%. Nhưng hôm nay B vẫn chưa có tiền dùng.",
    ),
  ],
  check: [
    t(
      "Why do we not compare 60 directly to 48 in this decision?",
      "Vì sao không so thẳng 60 với 48 khi quyết định?",
    ),
    t(
      "The figures are gross and arrive at different dates.",
      "Hai số là tiền gộp và về ở hai ngày khác nhau.",
    ),
    t(
      "All later payments are worth more than earlier ones.",
      "Mọi khoản nhận sau đều có giá trị hơn khoản nhận trước.",
    ),
    t(
      "The face value of the loan sets the date of both receipts.",
      "Số gốc hợp đồng ấn định cùng ngày thu cho hai phương án.",
    ),
  ],
  minutes: 37,
});
