import { crowdLesson, t } from "./model";

export const readingTiming = crowdLesson({
  key: "check-campaign-cash-before-the-platform-payout",
  title: t(
    "Find the cash gap before payout",
    "Tìm khoản thiếu tiền trước ngày nền tảng chuyển tiền",
  ),
  concept: t(
    "A campaign can cover every stated cost and still be unable to pay the first supplier bill. Settlement is when payments clear; payout is when the platform transfers available cash to the workshop. A balance at the end of the project cannot tell you if a payment was affordable when it fell due.",
    "Một chiến dịch có thể đủ bù toàn bộ chi phí mà vẫn thiếu tiền trả nhà cung cấp đợt đầu. Giao dịch thanh toán thành công không đồng nghĩa tiền đã về tài khoản xưởng. Số dư cuối dự án không cho biết đến hạn trả từng hóa đơn, xưởng có đủ tiền hay không.",
  ),
  method: t(
    "Consider a revised workshop budget after the pledge deadline. There are 8 million VND in the bank at the start. The workshop must pay a 20 million tooling deposit on day 2. The platform will transfer 100 million after all fees on day 14. The remaining production and shipping bill of 78 million is due on day 30. Assume each listed flow occurs on its day; ignore borrowing costs.",
    "Xét một phương án đã sửa ngân sách sau khi chốt cam kết. Ban đầu xưởng có 8 triệu đồng trong tài khoản. Ngày 2 phải đặt cọc làm khuôn 20 triệu. Ngày 14 nền tảng chuyển 100 triệu sau khi trừ mọi phí. Ngày 30 đến hạn trả 78 triệu còn lại cho sản xuất và vận chuyển. Giả sử các khoản đến đúng ngày đã nêu; chưa tính chi phí vay.",
  ),
  worked: t(
    "| Day | Change, million VND | Running balance, million VND |\n| --- | ---: | ---: |\n| 0 | Start with 8 | 8 |\n| 2 | −20 | −12 |\n| 14 | +100 | 88 |\n| 30 | −78 | 10 |\n\nThe campaign itself brings in 100 million and pays out 98 million. It clears its stated budget by 2 million. But, without changes, the minimum running balance is −12 on day 2. The negative balance is the financing gap in the plan, not an assumption that the bank allows an overdraft.",
    "| Ngày | Dòng tiền, triệu đồng | Số dư lũy kế, triệu đồng |\n| --- | ---: | ---: |\n| 0 | Có sẵn 8 | 8 |\n| 2 | −20 | −12 |\n| 14 | +100 | 88 |\n| 30 | −78 | 10 |\n\nRiêng chiến dịch thu 100 triệu và chi 98 triệu, còn dư 2 triệu theo ngân sách. Nhưng số dư lũy kế thấp nhất là −12 vào ngày 2. Số âm cho biết kế hoạch thiếu 12 triệu, không giả định ngân hàng cho chi vượt số dư.",
  ),
  variationTitle: t(
    "Fix the due date or the gap, not the headline",
    "Xử lý hạn trả hoặc khoản thiếu, không sửa số tổng cho đẹp",
  ),
  variation: t(
    "If the supplier agrees to move the deposit to day 16, the new minimum balance is 8 million and the closing balance is still 10 million. If the platform instead delays payout beyond day 30, the workshop needs enough to cover both bills before funds arrive. Check exact dates and any fee or supplier terms changed by rescheduling.",
    "Nếu nhà cung cấp đồng ý dời cọc sang ngày 16, số dư thấp nhất là 8 triệu và cuối kỳ vẫn còn 10 triệu. Nếu nền tảng lùi chuyển tiền qua ngày 30 thì xưởng phải đủ trả cả hai hóa đơn trước khi tiền về. Cần kiểm tra ngày cụ thể và phí hay điều khoản có thay đổi khi dời lịch không.",
  ),
  practice: [
    t(
      "Keep the original dates but split the deposit: 8 million on day 2 and 12 million on day 16. Check the running balance and state what still needs confirmation.",
      "Giữ lịch ban đầu nhưng chia tiền cọc: 8 triệu ngày 2 và 12 triệu ngày 16. Tính số dư lũy kế rồi nêu điều còn cần xác nhận.",
    ),
    t(
      "Balances are 8, 0, 100, 88 and 10 million in time order. The plan does not go negative, but it has no buffer between days 2 and 14. Confirm the supplier accepts the split and the payout date is reliable.",
      "Số dư theo thời gian là 8, 0, 100, 88 và 10 triệu. Kế hoạch không âm nhưng không còn đệm tiền từ ngày 2 đến ngày 14. Cần xác nhận người bán chấp nhận chia cọc và nền tảng giữ đúng ngày chuyển tiền.",
    ),
  ],
  check: [
    t(
      "What is the relevant number for the minimum short-term cash support in the original plan?",
      "Theo lịch gốc, con số nào cho biết tối thiểu cần bù bao nhiêu tiền trong ngắn hạn?",
    ),
    t(
      "The 12 million needed to cover the lowest running balance.",
      "12 triệu cần bù để số dư thấp nhất không âm.",
    ),
    t("The 10 million closing balance.", "10 triệu số dư cuối kỳ."),
    t(
      "The amount by which pledges exceeded the goal.",
      "Phần tổng cam kết vượt mục tiêu.",
    ),
  ],
  minutes: 28,
});
