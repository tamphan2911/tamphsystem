import { crowdLesson, t } from "./model";

export const readingPlatformUnitEconomics = crowdLesson({
  key: "test-marketplace-contribution-after-costs-and-failed-attempts",
  title: t(
    "A higher gross fee can leave less to cover platform costs",
    "Thu nhiều phí hơn chưa chắc còn nhiều tiền hơn",
  ),
  concept: t(
    "For a platform, fee revenue is not the full order amount and does not measure contribution after costs. Separate costs incurred per attempt from costs incurred only on success. Define the unit and the period before using a break-even calculation.",
    "Với nền tảng, doanh thu phí không phải toàn bộ tiền đơn hàng, cũng chưa phải số còn lại sau chi phí. Tách chi phí phát sinh mỗi lượt thử với chi phí chỉ phát sinh khi giao dịch thành công. Xác định đơn vị và kỳ tính trước khi tìm điểm hòa vốn.",
  ),
  method: t(
    "Each of two fictional checkout flows records 100 payment attempts in the same window. A charges the platform 4 thousand VND per attempt, including failures; B charges 9 thousand. Each settlement costs either platform another 10 thousand in support allocation. The service fee per settled order is 28 thousand for A and 33 thousand for B. A has 75 settlements and B has 80. Each order has at most one attempt in these cohorts; exclude fixed costs for this calculation.",
    "Hai quy trình thanh toán giả định đều có 100 lượt thử trong cùng kỳ. A tốn 4 nghìn đồng cho mỗi lượt thử, kể cả lỗi; B tốn 9 nghìn. Mỗi đơn thực thu ở cả hai phương án còn phải phân bổ 10 nghìn chi phí hỗ trợ. Phí dịch vụ thu trên một đơn thành công là 28 nghìn ở A và 33 nghìn ở B. A có 75 đơn thực thu, B có 80. Trong hai nhóm này, mỗi đơn thử tối đa một lần; chưa tính chi phí cố định.",
  ),
  worked: t(
    "| Flow | Fee revenue | Attempt cost | Settled-order cost | Contribution (thousand VND) |\n| --- | ---: | ---: | ---: | ---: |\n| A | 75 × 28 = 2,100 | 100 × 4 = 400 | 75 × 10 = 750 | 950 |\n| B | 80 × 33 = 2,640 | 100 × 9 = 900 | 80 × 10 = 800 | 940 |\n\nB settles more orders and earns more fees, but leaves 10 thousand less to cover fixed costs. Both serve the same number of attempts. Direct comparison per attempt therefore gives 9.50 versus 9.40 thousand. This comparison does not say customers would make the same number of attempts at a different price.",
    "| Quy trình | Doanh thu phí | Chi theo lượt thử | Chi theo đơn thực thu | Còn lại (nghìn đồng) |\n| --- | ---: | ---: | ---: | ---: |\n| A | 75 × 28 = 2.100 | 100 × 4 = 400 | 75 × 10 = 750 | 950 |\n| B | 80 × 33 = 2.640 | 100 × 9 = 900 | 80 × 10 = 800 | 940 |\n\nB có nhiều đơn thực thu và nhiều doanh thu phí hơn nhưng còn ít hơn 10 nghìn để bù chi phí cố định. Cả hai cùng có 100 lượt thử, nên chia mỗi lượt còn 9,50 so với 9,40 nghìn. Phép so chưa cho biết nếu đổi giá thì khách vẫn thử thanh toán với số lượng như cũ.",
  ),
  variationTitle: t(
    "Compare against a target, not just against zero",
    "So với phương án đối chiếu, không chỉ so với 0",
  ),
  variation: t(
    "At 100 attempts, B needs 23S − 900 at least 950, where S is settled orders. Eighty settlements give 940, and the next integer, 81, gives 963. Use this as a scenario boundary, not a forecast.",
    "Khi vẫn có 100 lượt thử, B cần 23S − 900 ít nhất bằng 950, với S là số đơn thực thu. 80 đơn cho 940; số nguyên kế tiếp là 81 cho 963. Đây là ngưỡng của kịch bản, không phải dự báo số đơn.",
  ),
  practice: [
    t(
      "B's processor offers 8 instead of 9 thousand per attempt. Keep the original counts. Recompute the difference versus A and explain what changed.",
      "Bên xử lý của B giảm giá mỗi lượt từ 9 còn 8 nghìn. Giữ số đếm ban đầu. Tính lại chênh so với A và giải thích yếu tố thay đổi.",
    ),
    t(
      "Attempt costs fall by 100 thousand. B now contributes 1,040 versus A's 950, a 90-thousand advantage. No settlement count or fee revenue changed.",
      "Chi phí lượt thử giảm 100 nghìn. B nay còn 1.040 so với 950 của A, cao hơn 90 nghìn. Số đơn thực thu và doanh thu phí không đổi.",
    ),
  ],
  check: [
    t(
      "Which count applies to a fee charged for every attempt whether it clears or not?",
      "Khoản chi tính trên mọi lượt thử, dù thành công hay không, dùng số đếm nào?",
    ),
    t(
      "All payment attempts in the stated window.",
      "Tất cả lượt thử thanh toán trong kỳ đã nêu.",
    ),
    t("Only settled orders.", "Chỉ các đơn thực thu."),
    t(
      "Only orders already paid out to workshops.",
      "Chỉ các đơn đã chuyển tiền cho xưởng.",
    ),
  ],
  minutes: 37,
});
