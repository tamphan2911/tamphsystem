import { crowdLesson, crowdPractice, t } from "./model";

export const launchStressFile = crowdPractice + "/campaign-joint-stress.csv";

export const readingLaunchStressWorkshop = crowdLesson({
  key: "select-a-launch-plan-under-a-joint-demand-and-delivery-stress",
  title: t(
    "Choose a launch plan that survives a shared disruption",
    "Chọn phương án mở chiến dịch chịu được cú sốc chung",
  ),
  concept: t(
    "A campaign can rank first on its expected budget but fail an imposed capacity or cash constraint. Compare plans on the same scenario definitions. Check feasibility before ranking the feasible plans, and report assumptions that could reverse the choice.",
    "Một chiến dịch có thể đứng đầu về ngân sách dự kiến nhưng không đạt yêu cầu về năng lực hay tiền. So các phương án trên cùng cách định nghĩa tình huống. Kiểm tra phương án nào khả thi trước khi xếp hạng, rồi nêu giả định nào có thể đảo kết quả.",
  ),
  method: t(
    "Open the [joint stress CSV](" +
      launchStressFile +
      "). Each row is an alternative launch plan for the same shop. B and C are base and disruption paid orders, D contribution per paid order after platform fees and materials but before delivery, E and F base and disrupted delivery cost per order, G fixed commitments, and H maximum deliverable kits. Each paid order requires one kit. Amounts use thousand VND. No other cash flows or taxes are modeled. The workshop requires at least 3,000 left in the base case, at least 1,000 under disruption, and enough capacity to serve all paid orders in both scenarios. These are planning assumptions, not estimates of probability or a dated cash calendar.",
    "Mở [CSV thử tình huống kết hợp](" +
      launchStressFile +
      "). Mỗi dòng là một phương án riêng cho cùng một xưởng. B và C là số đơn đã trả trong tình huống thường và khi gián đoạn; D là số tiền còn mỗi đơn sau phí nền tảng và vật liệu, chưa trừ tiền giao; E và F là tiền giao mỗi đơn ở hai tình huống; G là cam kết chi cố định; H là số bộ tối đa giao được. Mỗi đơn đã trả cần một bộ. Đơn vị: nghìn đồng. Bài không xét dòng tiền khác hay thuế. Yêu cầu: tình huống thường còn ít nhất 3.000, khi gián đoạn còn ít nhất 1.000, và đủ sức giao toàn bộ đơn ở cả hai. Đây là giả định lập kế hoạch, không phải ước lượng xác suất hay lịch tiền theo ngày.",
  ),
  worked: t(
    "In I2 enter =B2*(D2-E2)-G2. In J2 enter =C2*(D2-F2)-G2. In K2 enter =H2-MAX(B2,C2) for spare kit capacity under the higher demand scenario. Copy down and check each output against its own limit. For Harbor, 100 × (210 - 55) - 10,500 = 5,000 in the base case; 78 × (210 - 82) - 10,500 = -516 under disruption. Capacity spare is two. Harbor fails only the disruption cash floor. Do not mark the option viable on its base result alone.",
    "Ở I2 nhập =B2*(D2-E2)-G2. Ở J2 nhập =C2*(D2-F2)-G2. Ở K2 nhập =H2-MAX(B2,C2) để tính số bộ còn có thể giao trong tình huống nhiều đơn hơn. Sao chép xuống rồi so từng kết quả với giới hạn tương ứng. Với Harbor, tình huống thường còn 100 × (210 - 55) - 10.500 = 5.000; khi gián đoạn còn 78 × (210 - 82) - 10.500 = -516. Dư năng lực hai bộ. Harbor chỉ không đạt mức tiền tối thiểu khi gián đoạn. Không chọn chỉ vì số thường đẹp.",
  ),
  variationTitle: t(
    "Find a signed quote that could make a second plan feasible",
    "Tìm mức báo giá có thể làm phương án thứ hai đạt yêu cầu",
  ),
  variation: t(
    "Suppose Harbor can lock in a disrupted delivery rate of 62, with no extra charge and no change to its base terms or order counts. The stress remainder is 78 × (210 - 62) - 10,500 = 1,044, so Harbor now passes. At a whole-thousand rate of 63 it leaves 966 and fails. In the revised scenario Harbor has the higher base remainder, while Terrace retains a bigger disruption buffer. Keep the unsigned and confirmed quotes separate.",
    "Giả sử Harbor chốt được tiền giao khi gián đoạn ở mức 62, không phụ phí, không đổi điều khoản thường hay số đơn. Khi gián đoạn, phần còn lại là 78 × (210 - 62) - 10.500 = 1.044, đủ đạt. Nếu giá nguyên nghìn là 63 thì còn 966, không đạt. Trong kịch bản sửa, Harbor còn nhiều tiền hơn khi bình thường, Terrace giữ được phần dư lớn hơn khi gián đoạn. Phân biệt báo giá đang chờ với báo giá đã xác nhận.",
  ),
  practice: [
    t(
      "Finish both remaining rows using the original data. Identify all failed conditions and recommend a plan. For that plan find the fewest stressed orders that still leave 1,000, with disrupted delivery cost unchanged and no change in fixed cost.",
      "Hoàn thành hai dòng còn lại bằng dữ liệu gốc. Chỉ ra mọi điều kiện không đạt và đề xuất một phương án. Với phương án đó, khi giữ nguyên tiền giao lúc gián đoạn và chi cố định, cần ít nhất bao nhiêu đơn khi gián đoạn để vẫn còn 1.000?",
    ),
    t(
      "Terrace leaves 3,845 normally and 1,344 under disruption, with zero spare kits in the larger run. Summit's uncapped budget shows 6,140 and 292 and is five kits over capacity. It fails the disruption floor and capacity; do not treat its uncapped budget as deliverable. Only Terrace passes. Its disrupted contribution per paid order is 216 - 75 = 141. It needs at least 82 orders because 81 × 141 - 10,500 = 921 and 82 × 141 - 10,500 = 1,062. Separately verify dated receipts and payments before making commitments.",
      "Terrace còn 3.845 khi thường và 1.344 khi gián đoạn, không dư bộ nào ở tình huống nhiều đơn hơn. Bảng tính chưa giới hạn số đơn của Summit cho 6.140 và 292, nhưng vượt năng lực năm bộ. Summit không đạt mức tiền khi gián đoạn và không đủ số bộ; không coi ngân sách chưa áp giới hạn là phương án giao được. Chỉ Terrace đạt. Mỗi đơn khi gián đoạn còn 216 - 75 = 141. Cần ít nhất 82 đơn vì 81 × 141 - 10.500 = 921, còn 82 × 141 - 10.500 = 1.062. Trước khi cam kết, kiểm tra riêng ngày thu tiền và hạn trả.",
    ),
  ],
  check: [
    t(
      "Why is Summit not a valid choice in the original worksheet?",
      "Vì sao dữ liệu gốc không cho phép chọn Summit?",
    ),
    t(
      "It fails the downside cash floor and cannot serve every base-case order.",
      "Khi gián đoạn không đủ mức tiền yêu cầu, và tình huống thường không giao được mọi đơn.",
    ),
    t(
      "Its base-case budget remainder is lower than Terrace's.",
      "Phần còn lại khi bình thường thấp hơn Terrace.",
    ),
    t(
      "Its stressed case serves more orders than its base case.",
      "Khi gián đoạn có nhiều đơn hơn tình huống thường.",
    ),
  ],
  minutes: 48,
  workshop: true,
});
