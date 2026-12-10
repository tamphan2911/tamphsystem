import { crowdLesson, t } from "./model";

export const readingOutcomesDrift = crowdLesson({
  key: "separate-application-mix-change-from-within-group-risk-change",
  title: t(
    "The combined default rate can rise while each channel improves",
    "Tỷ lệ vỡ nợ chung có thể tăng dù từng nguồn cải thiện",
  ),
  concept: t(
    "An overall rate depends both on outcome rates within groups and on their shares of the total. To compare performance at the same composition, apply fixed group weights. The adjusted comparison is descriptive; it does not establish an intervention's effect.",
    "Tỷ lệ chung phụ thuộc cả kết quả trong từng nhóm và tỷ trọng của nhóm trong toàn bộ hồ sơ. Muốn so khi giữ cơ cấu, áp cùng bộ trọng số nhóm. Phép so đã điều chỉnh chỉ có tính mô tả, không chứng minh tác động của can thiệp.",
  ),
  method: t(
    "Foundry analyzes fully observed six-month defaults in two application channels. Early cohorts have 100 loans each quarter; use the first quarter's channel shares as fixed weights. Treat this as a count measure, not an amount of money lost.",
    "Foundry xét vỡ nợ trong sáu tháng trên hai nguồn hồ sơ đã theo dõi đủ. Mỗi quý có 100 khoản; dùng tỷ trọng nguồn của quý đầu làm trọng số cố định. Đây là tỷ lệ theo số khoản, không phải số tiền mất.",
  ),
  worked: t(
    "| Quarter | Established: loans, defaults | First-time: loans, defaults | Overall |\n| --- | ---: | ---: | ---: |\n| Q1 | 80, 8 (10%) | 20, 6 (30%) | 14 / 100 = 14% |\n| Q2 | 40, 2 (5%) | 60, 15 (25%) | 17 / 100 = 17% |\n\nThe raw rate rises 3 percentage points even though both channels fall 5 points. At the old weights, Q2 is 0.8 × 5% + 0.2 × 25% = 9%, below Q1's 14%. More Q2 loans come from the channel with higher observed risk, which helps explain the aggregate increase. Report the raw rate for the actual portfolio and the standardized rate for a fixed composition rather than picking the more favorable measure.",
    "| Quý | Nguồn cũ: số khoản, vỡ nợ | Nguồn mới: số khoản, vỡ nợ | Chung |\n| --- | ---: | ---: | ---: |\n| Quý 1 | 80, vỡ nợ 8 (10%) | 20, vỡ nợ 6 (30%) | 14 / 100 = 14% |\n| Quý 2 | 40, vỡ nợ 2 (5%) | 60, vỡ nợ 15 (25%) | 17 / 100 = 17% |\n\nTỷ lệ thô tăng 3 điểm phần trăm dù hai nguồn đều giảm 5 điểm. Theo tỷ trọng cũ, quý 2 có 0,8 × 5% + 0,2 × 25% = 9%, thấp hơn 14% của quý 1. Quý 2 có nhiều khoản hơn từ nguồn rủi ro quan sát cao hơn, góp phần giải thích vì sao tỷ lệ chung tăng. Báo tỷ lệ thô cho danh mục thật và tỷ lệ chuẩn hóa khi giữ cơ cấu, không chọn riêng số có lợi cho kết luận.",
  ),
  variationTitle: t(
    "Do not call every mix change model deterioration",
    "Không gọi mọi thay đổi cơ cấu là mô hình xuống cấp",
  ),
  variation: t(
    "A shift toward new applicants can change expected workload and the overall rate without changing a scoring model's mechanics. To evaluate the model, check performance on comparable later groups, complete outcomes and decision-time features. Changes in product or due dates can still confound comparisons within a channel.",
    "Tỷ trọng người nộp mới tăng có thể đổi khối lượng xử lý và tỷ lệ chung mà cách tính điểm không đổi. Muốn đánh giá mô hình, kiểm tra trên nhóm tương đương về sau, có đủ kết quả và đầu vào đúng lúc ra quyết định. Thay đổi sản phẩm hay hạn trả vẫn có thể làm lệch phép so ngay trong một nguồn.",
  ),
  practice: [
    t(
      "Q3 has 50 established loans with 4 defaults and 50 first-time loans with 10. Compute the overall rate and the Q1-weighted rate. Which measures the actual Q3 experience?",
      "Quý 3 có 50 khoản nguồn cũ, 4 vỡ nợ, và 50 khoản nguồn mới, 10 vỡ nợ. Tính tỷ lệ chung và tỷ lệ theo trọng số quý 1. Số nào phản ánh danh mục thật ở quý 3?",
    ),
    t(
      "Actual Q3 is 14 / 100 = 14%. At Q1 weights it is 0.8 × 8% + 0.2 × 20% = 10.4%. The latter asks what the rate would be if only the channel shares were held at Q1 levels.",
      "Thực tế quý 3 là 14 / 100 = 14%. Theo trọng số quý 1 là 0,8 × 8% + 0,2 × 20% = 10,4%. Số sau trả lời nếu chỉ giữ tỷ trọng nguồn ở mức quý 1 thì tỷ lệ sẽ là bao nhiêu.",
    ),
  ],
  check: [
    t(
      "What must stay fixed when comparing standardized rates over time?",
      "Khi so tỷ lệ chuẩn hóa theo thời gian, yếu tố nào phải giữ cố định?",
    ),
    t(
      "The group weights used for the comparison.",
      "Trọng số nhóm dùng để so.",
    ),
    t("The number of defaults in every group.", "Số vỡ nợ của từng nhóm."),
    t(
      "The aggregate rate under the actual mix.",
      "Tỷ lệ chung theo cơ cấu thật.",
    ),
  ],
  minutes: 36,
});
