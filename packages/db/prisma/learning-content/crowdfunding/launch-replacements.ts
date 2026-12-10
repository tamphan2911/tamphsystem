import { crowdLesson, t } from "./model";

export const readingLaunchReplacements = crowdLesson({
  key: "reserve-cash-for-replacements-not-repeat-orders",
  title: t(
    "Plan for returned kits without counting another sale",
    "Dự trù hàng thay thế mà không tính thêm một lần bán",
  ),
  concept: t(
    "Replacing a kit uses production capacity and cash but does not generate a second pledge. Write a separate replacement allowance rather than inflating the sales count. A reserve for likely costs is neither permission to spend it elsewhere nor a guarantee against a worse batch failure.",
    "Đổi bộ dụng cụ lỗi tốn thêm năng lực và tiền nhưng không tạo khoản góp mới. Dự trù phần đổi hàng riêng, không tăng số đơn bán. Khoản dự phòng cho chi phí có thể phát sinh không phải tiền dư để chi tùy ý và không bảo đảm đủ nếu cả lô gặp lỗi lớn hơn dự kiến.",
  ),
  method: t(
    "Foundry's repair workshop owes 120 kits to backers. After all original production, shipping, and fees are paid, 4.5 million VND remains. Replacements use one new kit and one delivery, together costing 0.42 million per kit. The workshop has production time for at most 10 replacements and a stated one-for-one policy for verified defects. Use whole kits and no salvage proceeds.",
    "Xưởng trên Foundry còn nghĩa vụ giao 120 bộ. Sau khi trả toàn bộ chi phí sản xuất lô gốc, vận chuyển và phí, còn 4,5 triệu đồng. Mỗi lần đổi dùng một bộ mới và một lượt giao, tổng tốn 0,42 triệu. Xưởng chỉ còn thời gian làm tối đa 10 bộ thay thế. Theo điều khoản giả định, mỗi bộ xác minh có lỗi được đổi một bộ. Tính theo bộ nguyên, không tính thu từ hàng cũ.",
  ),
  worked: t(
    "| Replacement case | Kits required | New cash required (million VND) | Can both constraints be met? |\n| --- | ---: | ---: | --- |\n| Expected planning case | 6 | 2.52 | Yes; 1.98 million and four slots remain |\n| Tight case | 10 | 4.20 | Yes; 0.30 million remains, no slot left |\n| Batch failure | 12 | 5.04 | No; short 0.54 million and two slots |\n\nCash alone supports floor(4.50 / 0.42) = 10 replacements. Production also caps the count at 10. The 120 original paid orders are unchanged. At 12 defects, investigate additional capacity, timing and an agreed remedy rather than assuming more cash solves both shortages.",
    "| Kịch bản đổi hàng | Số bộ cần đổi | Tiền cần thêm (triệu đồng) | Có đủ cả tiền lẫn năng lực không? |\n| --- | ---: | ---: | --- |\n| Mức dùng để lập kế hoạch | 6 | 2,52 | Đủ; còn 1,98 triệu và bốn suất |\n| Sát giới hạn | 10 | 4,20 | Đủ; còn 0,30 triệu, hết suất |\n| Lô phát sinh nhiều lỗi | 12 | 5,04 | Không; thiếu 0,54 triệu và hai suất |\n\nRiêng tiền đủ làm tối đa phần nguyên của 4,50 / 0,42, tức 10 bộ. Năng lực sản xuất cũng giới hạn ở 10. Số đơn trả tiền ban đầu vẫn là 120. Nếu có 12 bộ lỗi, cần kiểm tra năng lực làm thêm, ngày giao và phương án xử lý đã thống nhất; chỉ thêm tiền chưa chắc gỡ được cả hai vướng mắc.",
  ),
  variationTitle: t(
    "More production slots do not create more cash",
    "Có thêm suất làm hàng không làm tăng tiền",
  ),
  variation: t(
    "If a paid supplier slot is already available at no extra fixed charge, raising the capacity to 12 only clears the capacity constraint. The 0.54 million cash gap remains. If a refund is proposed instead, compare its specific amount and date and check whether it is permitted under the terms; do not assume it costs the same.",
    "Nếu đã có suất thuê ngoài không phát sinh thêm phí cố định, tăng năng lực lên 12 chỉ giải quyết thiếu suất. Vẫn thiếu 0,54 triệu. Nếu đề xuất hoàn tiền thay vì đổi, so số tiền và hạn trả cụ thể, kiểm tra điều khoản có cho phép không; không mặc định chi phí bằng nhau.",
  ),
  practice: [
    t(
      "The workshop has 3.2 million left, each replacement costs 0.45 million, and eight slots remain. Find the maximum number that fits both limits and the shortfall if eight are needed.",
      "Xưởng còn 3,2 triệu; đổi mỗi bộ tốn 0,45 triệu và còn tám suất làm. Tính số bộ tối đa thỏa cả hai điều kiện và số tiền thiếu nếu cần đổi tám bộ.",
    ),
    t(
      "Seven fit: 7 × 0.45 = 3.15, leaving 0.05 million and one unused slot. Eight cost 3.60, so the shortfall is 0.40 million even though eight slots exist.",
      "Đổi được bảy bộ: 7 × 0,45 = 3,15, còn 0,05 triệu và một suất chưa dùng. Tám bộ tốn 3,60, thiếu 0,40 triệu dù còn đủ tám suất.",
    ),
  ],
  check: [
    t(
      "What should be increased when six paid orders need six replacement kits at no charge?",
      "Sáu đơn đã trả tiền cần đổi sáu bộ miễn phí. Chỉ tiêu nào tăng?",
    ),
    t(
      "Production and shipping obligations, not paid orders.",
      "Nghĩa vụ sản xuất và giao hàng, không phải số đơn có thu tiền.",
    ),
    t("The original paid order count.", "Số đơn đã trả tiền ban đầu."),
    t(
      "Cash revenue by six new pledge amounts.",
      "Doanh thu tiền mặt bằng sáu khoản góp mới.",
    ),
  ],
  minutes: 33,
});
