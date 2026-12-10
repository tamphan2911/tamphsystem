import { crowdIntroduction, t } from "./model";
import { readingOutcomesAlternative } from "./outcomes-alternative";
import { readingOutcomesMetrics } from "./outcomes-metrics";
import { readingOutcomesMissing } from "./outcomes-missing";
import { readingOutcomesNetwork } from "./outcomes-network";
import { readingOutcomesPolicy } from "./outcomes-policy";
import { readingOutcomesPrediction } from "./outcomes-prediction";
import { readingOutcomesWorkshop } from "./outcomes-workshop";

export const crowdOutcomes = {
  key: "outcomes-and-network-evidence",
  title: t(
    "Outcomes, predictions and network evidence",
    "Đo kết quả, dự báo và phân tích mạng lưới",
  ),
  lessons: [
    crowdIntroduction({
      title: t(
        "What can Foundry conclude from its records?",
        "Foundry có thể kết luận gì từ hồ sơ hiện có?",
      ),
      topics: [
        t(
          "Use a distinct denominator for each outcome",
          "Chọn đúng mẫu số cho từng chỉ tiêu",
        ),
        t(
          "Bound rates when repayment records are missing",
          "Tính giới hạn cho tỷ lệ khi thiếu hồ sơ trả nợ",
        ),
        t(
          "Test a review rule under a fixed capacity",
          "Kiểm tra quy tắc rà soát với số chỗ cố định",
        ),
        t(
          "Measure shared backers and check alternative data coverage",
          "Đo mức trùng người góp và kiểm tra độ bao phủ của nguồn dữ liệu khác",
        ),
        t(
          "Separate measured changes from a policy's causal effect",
          "Phân biệt thay đổi quan sát được với tác động của chính sách",
        ),
      ],
      context: t(
        "Foundry reports more money collected and proposes a new follow-up process. Operations, lending, and research teams each need different evidence. You will check whether the counts refer to the same observation window, what is missing, and when each input became available.",
        "Foundry báo tiền huy động tăng và đề xuất cách liên hệ người vay mới. Nhóm vận hành, cho vay và nghiên cứu cần các loại bằng chứng khác nhau. Bạn sẽ kiểm tra số liệu có cùng mốc theo dõi không, hồ sơ nào còn thiếu và từng biến đầu vào có từ lúc nào.",
      ),
      outcome: t(
        "Produce a comparison with explicit denominators and run a precommitted review rule on original synthetic data. Say what each result supports and what it cannot tell you.",
        "Lập bảng so sánh ghi rõ mẫu số và áp dụng một quy tắc đã chốt trước lên dữ liệu giả định của bài. Nêu từng kết quả cho biết điều gì và không cho biết điều gì.",
      ),
    }),
    readingOutcomesMetrics,
    readingOutcomesMissing,
    readingOutcomesPrediction,
    readingOutcomesNetwork,
    readingOutcomesAlternative,
    readingOutcomesPolicy,
    readingOutcomesWorkshop,
  ],
} as const;
