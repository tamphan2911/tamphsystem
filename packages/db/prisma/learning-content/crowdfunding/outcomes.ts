import { crowdIntroduction, t } from "./model";
import { readingOutcomesAlternative } from "./outcomes-alternative";
import { readingOutcomesAssignment } from "./outcomes-assignment";
import { readingOutcomesBudgetWorkshop } from "./outcomes-budget-workshop";
import { readingOutcomesCalibration } from "./outcomes-calibration";
import { readingOutcomesDrift } from "./outcomes-drift";
import { readingOutcomesFollowup } from "./outcomes-followup";
import {
  readingDistrictWeights,
  readingMetricUncertainty,
  readingNetworkBeforeLaunch,
  readingPreExposureCheck,
} from "./outcomes-interpretation";
import {
  readingCampaignDollarOutcome,
  readingDecisionTimeHistory,
  readingReviewBurden,
} from "./outcomes-measurement";
import { readingOutcomesMetrics } from "./outcomes-metrics";
import { readingOutcomesMissing } from "./outcomes-missing";
import { readingOutcomesNetwork } from "./outcomes-network";
import { readingOutcomesNetworkProjection } from "./outcomes-network-projection";
import { readingOutcomesPolicy } from "./outcomes-policy";
import { readingOutcomesPrediction } from "./outcomes-prediction";
import { readingOutcomesPrevalence } from "./outcomes-prevalence";
import { readingRolloutEvidence } from "./outcomes-rollout-workshop";
import { readingOutcomesValue } from "./outcomes-value";
import { readingOutcomesWorkshop } from "./outcomes-workshop";
import { evidenceTheory } from "./theory";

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
          "Distinguish description, prediction and causal evaluation",
          "Phân biệt mô tả, dự báo và đánh giá nhân quả",
        ),
        t(
          "Align follow-up windows, denominators and changes in cohort mix",
          "So cùng thời gian theo dõi, mẫu số và thay đổi cơ cấu nhóm",
        ),
        t(
          "Bound rates when repayment records are missing",
          "Tính giới hạn cho tỷ lệ khi thiếu hồ sơ trả nợ",
        ),
        t(
          "Check score calibration and test a review rule under fixed capacity",
          "Kiểm tra xác suất dự báo và thử quy tắc rà soát với số chỗ cố định",
        ),
        t(
          "Check shared-backer networks and alternative data coverage",
          "Kiểm tra mạng người góp chung và độ bao phủ của nguồn dữ liệu khác",
        ),
        t(
          "Separate measured changes from a policy's causal effect",
          "Phân biệt thay đổi quan sát được với tác động của chính sách",
        ),
        t(
          "Compare staffing costs and sensitivity without changing a frozen rule",
          "So chi phí và thử độ nhạy mà không đổi quy tắc đã chốt",
        ),
        t(
          "Test whether uncertain outcomes justify examining a rollout",
          "Xem kết quả còn thiếu có cho phép cân nhắc triển khai rộng hay chưa",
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
    evidenceTheory,
    readingOutcomesMetrics,
    readingCampaignDollarOutcome,
    readingOutcomesFollowup,
    readingOutcomesDrift,
    readingDistrictWeights,
    readingOutcomesMissing,
    readingDecisionTimeHistory,
    readingOutcomesPrediction,
    readingOutcomesCalibration,
    readingOutcomesPrevalence,
    readingReviewBurden,
    readingOutcomesNetwork,
    readingOutcomesNetworkProjection,
    readingNetworkBeforeLaunch,
    readingOutcomesAlternative,
    readingOutcomesPolicy,
    readingPreExposureCheck,
    readingOutcomesAssignment,
    readingMetricUncertainty,
    readingOutcomesValue,
    readingOutcomesWorkshop,
    readingOutcomesBudgetWorkshop,
    readingRolloutEvidence,
  ],
} as const;
