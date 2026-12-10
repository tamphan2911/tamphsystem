import { crowdLesson, t } from "./model";

export const readingPlatformFees = crowdLesson({
  key: "compare-who-pays-the-platform-with-the-same-total-fee",
  title: t(
    "Compare fee splits with the same total charge",
    "So cách chia phí khi tổng phí không đổi",
  ),
  concept: t(
    "The platform can charge a fee to either side. Keep the sum fixed to see what changing the split does to the buyer's bill and the workshop's proceeds. Participants respond to their own amounts and to the value of the other side; equal platform revenue per completed transaction does not guarantee equal activity.",
    "Nền tảng có thể thu phí ở một hoặc cả hai phía. Giữ tổng phí không đổi để thấy thay cách chia phí làm đổi số người mua trả và số xưởng nhận thế nào. Mỗi bên quan tâm số tiền của mình và lợi ích mà bên kia mang lại; nền tảng thu như nhau trên mỗi giao dịch chưa chắc có số giao dịch như nhau.",
  ),
  method: t(
    "Use one reward priced at 1,000,000 VND before fees. Foundry charges a total of 80,000 VND per settled order without refunds, between the two sides. Ignore pass-through changes in the listed price, taxes and transaction processing costs for this comparison. Hold the displayed reward price fixed.",
    "Xét một phần thưởng giá 1.000.000 đồng chưa tính phí. Foundry thu tổng cộng 80.000 đồng trên mỗi đơn đã thu tiền, không có hoàn, chia giữa hai bên. Khi so, bỏ qua việc chuyển phí vào giá niêm yết, thuế và chi phí xử lý thanh toán. Giữ nguyên giá phần thưởng.",
  ),
  worked: t(
    "| Fee on backer / workshop | Backer pays | Workshop receives | Platform fee |\n| --- | ---: | ---: | ---: |\n| 0 / 80,000 VND | 1,000,000 | 920,000 | 80,000 |\n| 20,000 / 60,000 VND | 1,020,000 | 940,000 | 80,000 |\n| 60,000 / 20,000 VND | 1,060,000 | 980,000 | 80,000 |\n\nMoving 40,000 of the charge from workshops to backers (second to third row) raises both the backer's bill and the workshop's receipts by 40,000. The difference between the two still equals the platform fee. If backers are more sensitive to checkout prices, the third split could reduce completed orders; that is a hypothesis, not a result from this table.",
    "| Phí bên góp / xưởng | Người góp trả | Xưởng nhận | Nền tảng thu |\n| --- | ---: | ---: | ---: |\n| 0 / 80.000 đồng | 1.000.000 | 920.000 | 80.000 |\n| 20.000 / 60.000 đồng | 1.020.000 | 940.000 | 80.000 |\n| 60.000 / 20.000 đồng | 1.060.000 | 980.000 | 80.000 |\n\nChuyển 40.000 đồng phí từ xưởng sang người góp (dòng hai sang dòng ba) làm số người góp trả và số xưởng nhận cùng tăng 40.000. Chênh lệch giữa hai số vẫn là phí. Nếu người góp nhạy với giá lúc thanh toán, cách chia thứ ba có thể làm giảm số đơn thành công; bảng trên chưa kiểm chứng điều đó.",
  ),
  variationTitle: t(
    "Measure conversion and project participation separately",
    "Đo tỷ lệ thanh toán và số dự án tham gia riêng",
  ),
  variation: t(
    "A rollout might increase new workshop listings but reduce paid orders per eligible visit. Compare platform fee revenue using completed orders, while also reporting the two measures separately. Do not count a price-induced reduction in checkout completion as evidence that workshop participation fell.",
    "Một lần đổi phí có thể giúp tăng số dự án mới nhưng làm giảm số đơn đã trả tiền trên mỗi lượt truy cập phù hợp. Khi so doanh thu phí, dùng số đơn hoàn tất và vẫn báo riêng hai chỉ tiêu đó. Đừng suy từ việc ít người thanh toán hơn rằng số xưởng tham gia đã giảm.",
  ),
  practice: [
    t(
      "The first split settles 75 orders and the third split settles 60 in otherwise comparable pilot groups. Calculate total fees before costs. What conclusion is still out of reach?",
      "Trong hai nhóm thí điểm có thể so sánh, cách chia đầu thu thành công 75 đơn, cách thứ ba thu thành công 60 đơn. Tính tổng phí trước chi phí. Còn điều gì chưa kết luận được?",
    ),
    t(
      "Fees are 6.0 million versus 4.8 million VND. That describes the pilot. You still need evidence on acquisition cost and workshop participation; it does not establish long-term profit or the best split in other markets.",
      "Tổng phí là 6,0 so với 4,8 triệu đồng. Đây là kết quả thí điểm. Cần thêm chi phí thu hút người dùng và mức tham gia của xưởng; chưa thể kết luận lợi nhuận dài hạn hay cách chia tốt nhất ở nơi khác.",
    ),
  ],
  check: [
    t(
      "What stays fixed per settled order when 40,000 VND of fees move from the workshop to the backer?",
      "Khi chuyển 40.000 đồng phí từ xưởng sang người góp, khoản nào giữ nguyên trên mỗi đơn đã thu tiền?",
    ),
    t(
      "The total platform fee for that order.",
      "Tổng phí nền tảng thu trên đơn đó.",
    ),
    t(
      "The backer's final checkout price.",
      "Số tiền người góp trả lúc thanh toán.",
    ),
    t("The workshop's net receipts.", "Số tiền xưởng nhận sau phí."),
  ],
  minutes: 33,
});
