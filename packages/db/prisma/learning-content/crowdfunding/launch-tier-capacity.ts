import { crowdLesson, t } from "./model";

export const rewardChapterSource =
  "https://link.springer.com/chapter/10.1007/978-3-030-46309-0_6";

export const readingLaunchTierCapacity = crowdLesson({
  key: "price-and-cap-reward-tiers-by-physical-output",
  title: t(
    "A two-kit reward uses two production slots",
    "Gói hai bộ dụng cụ chiếm hai suất sản xuất",
  ),
  concept: t(
    "A reward tier turns a payment into a delivery obligation. Capacity may be measured in units, work hours or shipping slots, not orders. A higher-priced order can take more capacity and leave less cash per unit of that scarce resource.",
    "Mỗi gói phần thưởng biến khoản tiền góp thành nghĩa vụ giao hàng. Năng lực có thể tính theo số sản phẩm, giờ làm hoặc suất vận chuyển, không nhất thiết theo số đơn. Đơn giá cao hơn có thể tốn nhiều năng lực hơn và để lại ít tiền hơn trên mỗi đơn vị nguồn lực đang thiếu.",
  ),
  method: t(
    "A clamp workshop can finish 100 kits by the promised date. All prices include shipping. The platform deducts 5% of gross contributions. Each kit costs 280 thousand VND to make; shipping costs 35 thousand for a single order and 50 thousand for a two-kit order. Assume no failed payments, no refunds, and no other variable costs. Keep the cap in physical units.",
    "Xưởng có thể làm xong 100 bộ kẹp trước hạn hẹn. Giá gói đã gồm vận chuyển. Nền tảng trừ 5% tiền góp gộp. Mỗi bộ tốn 280 nghìn đồng để làm; vận chuyển một đơn một bộ tốn 35 nghìn, một đơn hai bộ tốn 50 nghìn. Giả sử không có thanh toán lỗi, hoàn tiền hay biến phí khác. Giới hạn nhận đơn phải quy về số bộ.",
  ),
  worked: t(
    "| Tier | Kits per order | Price, thousand VND | Fee | Production and shipping | Amount left per order |\n| --- | ---: | ---: | ---: | ---: | ---: |\n| Single | 1 | 460 | 23 | 315 | 122 |\n| Pair | 2 | 820 | 41 | 610 | 169 |\n\nThe pair order contributes 169 / 2 = 84.5 thousand per kit toward fixed costs, compared with 122 for a single. A mix of 60 single orders and 25 pair orders is just 85 orders but requires 60 + 2 × 25 = 110 kits, exceeding the cap by 10. With 60 singles already promised, at most (100 − 60) / 2 = 20 pairs can fit. At that mix, the amount left is 60 × 122 + 20 × 169 = 10,700 thousand VND before fixed costs. Do not infer which tier will sell more from that calculation.",
    "| Gói | Số bộ mỗi đơn | Giá, nghìn đồng | Phí | Sản xuất và vận chuyển | Còn lại mỗi đơn |\n| --- | ---: | ---: | ---: | ---: | ---: |\n| Một bộ | 1 | 460 | 23 | 315 | 122 |\n| Hai bộ | 2 | 820 | 41 | 610 | 169 |\n\nGói hai bộ còn 169 / 2 = 84,5 nghìn trên mỗi bộ để bù chi phí cố định; gói một bộ còn 122 nghìn. Nếu có 60 đơn một bộ và 25 đơn hai bộ thì chỉ có 85 đơn, nhưng phải giao 60 + 2 × 25 = 110 bộ, vượt 10 bộ. Đã hứa 60 gói một bộ thì chỉ nhận thêm tối đa (100 − 60) / 2 = 20 gói hai bộ. Với cơ cấu đó, phần còn lại là 60 × 122 + 20 × 169 = 10.700 nghìn đồng, chưa trừ chi phí cố định. Phép tính không cho biết gói nào sẽ bán nhiều hơn.",
  ),
  variationTitle: t(
    "Change the delivery cap without changing the price",
    "Đổi năng lực giao hàng, giữ nguyên giá",
  ),
  variation: t(
    "A machine outage lowers the deadline cap to 95 kits. Keeping 60 singles leaves room for at most 17 pairs, with one kit slot unused because a pair cannot be split. At those quantities, 94 kits use the capacity and 10,193 thousand is left before fixed costs. Use the rule for promised quantities, not for an estimate of what backers will buy.",
    "Máy trục trặc làm năng lực trước hạn giảm còn 95 bộ. Giữ 60 gói một bộ thì chỉ nhận thêm tối đa 17 gói hai bộ, thừa chỗ cho một bộ vì không thể chia gói đôi. Tổng phải giao 94 bộ; còn 10.193 nghìn trước chi phí cố định. Đây là giới hạn lời hứa giao hàng, không phải dự báo nhu cầu.",
  ),
  practice: [
    t(
      "At the original cap of 100, there are now 54 singles and 22 pairs promised. Can the workshop accept one more pair? If so, calculate the amount left before fixed costs at the new mix.",
      "Với giới hạn gốc 100 bộ, xưởng đã hứa 54 gói một bộ và 22 gói hai bộ. Có thể nhận thêm một gói hai bộ không? Nếu có, tính số tiền còn lại trước chi phí cố định.",
    ),
    t(
      "The original promise uses 98 kits. One pair uses the final two slots. The amount left is 54 × 122 + 23 × 169 = 10,475 thousand VND.",
      "Đã hứa 98 bộ. Một gói hai bộ vừa hết hai suất. Phần còn lại là 54 × 122 + 23 × 169 = 10.475 nghìn đồng.",
    ),
  ],
  check: [
    t(
      "Why is an order cap of 100 unsafe for this mix?",
      "Vì sao giới hạn 100 đơn không bảo đảm giao kịp với cơ cấu gói này?",
    ),
    t(
      "A pair order uses two kit slots, so orders can be within 100 while promised kits exceed 100.",
      "Đơn hai bộ chiếm hai suất; số đơn không vượt 100 nhưng số bộ đã hứa vẫn có thể vượt 100.",
    ),
    t(
      "Every order always contains the same number of kits.",
      "Mọi đơn luôn có cùng số bộ.",
    ),
    t(
      "A larger payment proves the supplier can deliver more kits.",
      "Tiền góp cao hơn chứng minh nhà cung cấp giao được nhiều bộ hơn.",
    ),
  ],
  further: t(
    "Read the Chapter 6 discussion of what happens after a reward campaign ([Source](" +
      rewardChapterSource +
      ")). Identify a delivery risk the capacity check addresses and one it does not.",
    "Đọc phần sau chiến dịch có phần thưởng trong Chương 6 (tiếng Anh, [Source](" +
      rewardChapterSource +
      ")). Chỉ ra một rủi ro mà giới hạn sản lượng giúp kiểm soát và một rủi ro vẫn còn.",
  ),
  minutes: 40,
});
