import { crowdLesson, t } from "./model";

export const readingLaunchCancellation = crowdLesson({
  key: "trace-cancellation-effects-before-and-after-committing-a-supplier-order",
  title: t(
    "Canceling a reward does not always cancel its cost",
    "Hủy phần thưởng chưa chắc hủy được chi phí",
  ),
  concept: t(
    "The refund changes money received; the date of cancellation determines which commitments can still be reduced. Label production costs as avoidable or already committed for the decision at hand. Do not assign resale proceeds to spare stock unless there is evidence of a separate sale.",
    "Hoàn tiền làm giảm số thu; thời điểm hủy quyết định khoản chi nào còn giảm được. Với quyết định đang xét, ghi rõ chi phí sản xuất nào còn tránh được và khoản nào đã cam kết. Không ghi tiền bán lại hàng dư khi chưa có bằng chứng có giao dịch bán riêng.",
  ),
  method: t(
    "A workshop sold 90 kits for 500 thousand VND each. Manufacturing is 300 thousand per kit and shipping is 40 thousand per kit. It has placed an irrevocable order for all 90 but has not purchased postage. Five customers cancel under the teaching contract and receive full refunds. There are no fees or fixed costs in this example.",
    "Xưởng bán 90 bộ với giá 500 nghìn đồng mỗi bộ. Làm mỗi bộ tốn 300 nghìn và giao tốn 40 nghìn. Đã đặt cả 90 bộ, không hủy được, nhưng chưa mua dịch vụ giao. Năm khách hủy theo hợp đồng trong bài và được hoàn đủ tiền. Ví dụ không tính phí hoặc chi phí cố định.",
  ),
  worked: t(
    "| Measure (thousand VND) | Before cancellations | After cancellations |\n| --- | ---: | ---: |\n| Cash from customers after refunds | 45,000 | 42,500 |\n| Manufacturing committed | 27,000 | 27,000 |\n| Shipping | 3,600 | 3,400 |\n| Remaining before other costs | 14,400 | 12,100 |\n\nThe change is −2,500 refunded plus 200 shipping avoided, or −2,300 thousand. Five kits remain unassigned. Reducing the number manufactured to 85 would overstate cash by another 1,500 thousand under the signed supplier order.",
    "| Chỉ tiêu (nghìn đồng) | Trước khi hủy | Sau khi hủy |\n| --- | ---: | ---: |\n| Tiền từ khách sau hoàn | 45.000 | 42.500 |\n| Tiền sản xuất đã cam kết | 27.000 | 27.000 |\n| Tiền giao | 3.600 | 3.400 |\n| Còn trước chi phí khác | 14.400 | 12.100 |\n\nThay đổi là −2.500 do hoàn và +200 tránh được phí giao, tổng −2.300 nghìn. Còn năm bộ chưa có người nhận. Nếu tự giảm số phải làm xuống 85 thì số tiền còn sẽ bị tính cao thêm 1.500 nghìn so với đơn đặt hàng đã ký.",
  ),
  variationTitle: t(
    "Check the same cancellation before the commitment date",
    "So cùng số đơn hủy trước ngày chốt đơn mua",
  ),
  variation: t(
    "If the same five cancel before placing the supplier order and the supplier has no minimum, buying only 85 saves another 1,500 thousand. The revised remainder is 13,600 instead of 12,100. No backer behavior changed between the cases, only when the workshop could adjust its commitment.",
    "Nếu cũng năm người hủy nhưng trước khi đặt hàng, và nhà cung cấp không có số tối thiểu, mua 85 bộ tiết kiệm thêm 1.500 nghìn. Khi đó còn 13.600 thay vì 12.100. Hành vi của người góp không đổi giữa hai kịch bản, chỉ khác lúc xưởng còn điều chỉnh được đơn mua.",
  ),
  practice: [
    t(
      "Return to cancellations after the irrevocable order. The carrier now says two of the five parcels already have nonrefundable postage. Recompute the amount left before other costs.",
      "Quay lại trường hợp hủy sau khi đơn mua không còn sửa được. Hãng giao báo hai trong năm gói đã mua cước không hoàn lại. Tính lại số tiền còn trước chi phí khác.",
    ),
    t(
      "Only three shipping charges are avoided, saving 120 rather than 200. The new remainder is 12,020 thousand, or 80 below the prior post-cancellation result.",
      "Chỉ tránh được cước của ba gói, tiết kiệm 120 thay vì 200 nghìn. Số còn là 12.020 nghìn, ít hơn kết quả sau hủy trước đó 80 nghìn.",
    ),
  ],
  check: [
    t(
      "Which cost remains committed after the five cancellations in the original example?",
      "Khoản nào vẫn phải chi sau năm đơn hủy trong ví dụ gốc?",
    ),
    t(
      "Manufacturing all 90 kits under the irrevocable order.",
      "Tiền làm cả 90 bộ theo đơn mua không hủy được.",
    ),
    t(
      "Postage for all 90 orders even if none was purchased yet.",
      "Cước cả 90 gói dù chưa mua dịch vụ giao.",
    ),
    t(
      "A second full refund for the five canceled orders.",
      "Hoàn đủ lần thứ hai cho năm đơn hủy.",
    ),
  ],
  minutes: 35,
});
