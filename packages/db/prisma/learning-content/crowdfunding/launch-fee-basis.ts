import { crowdLesson, t } from "./model";

export const readingLaunchFeeBasis = crowdLesson({
  key: "allocate-refund-fees-to-the-correct-cash-base",
  title: t(
    "Read the fee and refund rules before comparing payout offers",
    "Đọc cách tính phí và hoàn tiền trước khi so tiền thực nhận",
  ),
  concept: t(
    "A quoted percentage is incomplete without the base and the order of deductions. If a fee is not returned on a refund, a cancellation can reduce the organizer's net cash by more than its post-fee value. Compare fixed charges separately and use the same number and value of orders.",
    "Mức phần trăm chưa đủ nếu không biết tính trên số nào và trừ theo thứ tự nào. Nếu không được hoàn lại phí khi hoàn tiền góp, một đơn hủy có thể làm thực nhận giảm nhiều hơn giá trị còn lại của đơn sau phí. Tách phí cố định và so trên cùng số đơn, cùng giá trị.",
  ),
  method: t(
    "The workshop collects 45 million VND from 90 orders, then refunds 5 million before payout. Under fictional quote A the platform charges 5% on all settled collections and retains that fee after refunds. Quote B charges 5.5% of cash left after refunds, plus 0.10 million fixed processing. No other deductions or costs apply.",
    "Xưởng thu 45 triệu đồng từ 90 đơn và hoàn 5 triệu trước lúc chuyển tiền. Theo báo giá giả định A, nền tảng tính 5% trên toàn bộ tiền đã thu, không hoàn phí khi hoàn tiền. B thu 5,5% trên tiền còn sau hoàn và thêm 0,10 triệu phí xử lý cố định. Không tính khoản trừ hay chi phí khác.",
  ),
  worked: t(
    "| Quote | Remaining after refunds (million VND) | Percentage fee | Fixed fee | Net payout |\n| --- | ---: | ---: | ---: | ---: |\n| A | 40 | 45 × 5% = 2.25 | 0 | 37.75 |\n| B | 40 | 40 × 5.5% = 2.20 | 0.10 | 37.70 |\n\nA leaves 0.05 million more at these inputs. B's smaller percentage fee almost offsets the fixed fee because the base is smaller. The all-or-nothing trigger and the later net payout remain two different checks; this example assumes the provider already collects successfully.",
    "| Báo giá | Còn sau hoàn (triệu đồng) | Phí theo phần trăm | Phí cố định | Thực nhận |\n| --- | ---: | ---: | ---: | ---: |\n| A | 40 | 45 × 5% = 2,25 | 0 | 37,75 |\n| B | 40 | 40 × 5,5% = 2,20 | 0,10 | 37,70 |\n\nVới đầu vào này A còn hơn 0,05 triệu. Số phí theo phần trăm của B thấp hơn do căn cứ tính nhỏ hơn, gần bù được phí cố định. Điều kiện thu đủ mục tiêu và tiền thực nhận về sau vẫn là hai bước khác nhau; bài giả sử đơn vị thanh toán đã thu thành công.",
  ),
  variationTitle: t(
    "A refund change can flip the preferred quote",
    "Đổi số tiền hoàn có thể đảo lựa chọn",
  ),
  variation: t(
    "With 8 million refunded, A still charges 2.25. Cash left after refunds is 37, so A pays 34.75. B charges 2.035 plus 0.10 and pays 34.865. B now leaves 0.115 million more. Higher refunds are not beneficial; both payout amounts fell. The effect is a change in their relative ordering.",
    "Nếu hoàn 8 triệu, A vẫn thu 2,25. Tiền còn sau hoàn là 37 nên A chuyển 34,75. B thu 2,035 cộng 0,10 và chuyển 34,865. B nay hơn 0,115 triệu. Không có nghĩa hoàn nhiều là tốt: thực nhận của cả hai đều giảm, chỉ thứ tự so sánh thay đổi.",
  ),
  practice: [
    t(
      "Keep 45 million collected. Find the refund amount where both quotes have the same fee. Show your comparison as a threshold, not as a refund recommendation.",
      "Giữ thực thu 45 triệu. Tìm số hoàn để hai báo giá có tổng phí bằng nhau. Trình bày đó là ngưỡng so sánh, không phải đề xuất hoàn bao nhiêu.",
    ),
    t(
      "B matches A when 0.055 × (45 − refund) + 0.10 = 2.25. Then 45 − refund = 2.15 / 0.055 ≈ 39.09, so refund is about 5.91 million. Above that, B charges less; below it, A does. This is conditional on the stated quote wording.",
      "B bằng A nếu 0,055 × (45 − tiền hoàn) + 0,10 = 2,25. Khi đó 45 − tiền hoàn = 2,15 / 0,055 ≈ 39,09, tức hoàn khoảng 5,91 triệu. Trên ngưỡng B thu ít hơn, dưới ngưỡng A thu ít hơn. Kết luận chỉ đúng với điều khoản đã nêu.",
    ),
  ],
  check: [
    t(
      "Which figure is the base for quote B's percentage fee?",
      "Căn cứ tính phần trăm phí của B là số nào?",
    ),
    t(
      "Settled cash remaining after refunds.",
      "Tiền thực thu còn lại sau hoàn.",
    ),
    t(
      "The posted funding target regardless of actual receipts.",
      "Mục tiêu trên trang, bất kể thực thu.",
    ),
    t(
      "The amount paid out after all fees.",
      "Tiền đã chuyển sau khi trừ mọi phí.",
    ),
  ],
  minutes: 36,
});
