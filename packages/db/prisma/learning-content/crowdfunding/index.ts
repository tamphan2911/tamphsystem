import { crowdGovernance } from "./governance";
import { crowdGovernanceReview } from "./governance-review";
import { crowdLending } from "./lending";
import { crowdLendingReview } from "./lending-review";
import { crowdOpening } from "./opening";
import { crowdOpeningReview } from "./opening-review";
import { crowdOutcomes } from "./outcomes";
import { crowdOutcomesReview } from "./outcomes-review";
import { crowdPlatform } from "./platform";
import { crowdPlatformReview } from "./platform-review";
import { fundingTransfer } from "./transfer-funding";
import { platformTransfer } from "./transfer-platform";
import { lendingTransfer } from "./transfer-lending";
import { governanceTransfer } from "./transfer-governance";
import { evidenceTransfer } from "./transfer-evidence";
import { transferQuestions } from "./transfer-assessment";
import { crowdCourseId, t } from "./model";
import { legacyPlatformCases, readingPlatformCases } from "./platform-cases";
import type { EconomicsSession } from "../economics-sessions";

export const crowdBaseDraft = [
  { ...crowdOpening, review: crowdOpeningReview },
  {
    ...crowdPlatform,
    lessons: crowdPlatform.lessons.map((lesson) =>
      lesson.key === legacyPlatformCases.key ? legacyPlatformCases : lesson,
    ),
    review: crowdPlatformReview,
  },
  { ...crowdLending, review: crowdLendingReview },
  { ...crowdGovernance, review: crowdGovernanceReview },
  { ...crowdOutcomes, review: crowdOutcomesReview },
] as const;

const transferPlan = [
  [
    fundingTransfer,
    [
      "separate-earmarked-support-from-usable-cash",
      "trace-cancellation-effects-before-and-after-committing-a-supplier-order",
      "turn-a-waitlist-into-a-paid-order-scenario",
    ],
    t(
      "Donor restrictions, the cost of keeping cancellation rights, and pre-launch signals",
      "Điều kiện của người góp, chi phí giữ quyền hủy và tín hiệu trước khi mở",
    ),
  ],
  [
    platformTransfer,
    [
      "compare-platform-roles-in-reward-funding-and-marketplace-lending",
      "measure-compatible-matches-under-capacity",
      "distinguish-crowdsourcing-funding-and-prediction",
    ],
    t(
      "Who bears risk, which bids clear, and how to interpret a prediction quote",
      "Ai chịu rủi ro, lệnh nào được khớp và cách đọc báo giá dự đoán",
    ),
  ],
  [
    lendingTransfer,
    [
      "separate-interest-rate-from-fee-and-payment-frequency",
      "find-shared-exposures-behind-different-borrower-names",
      "distinguish-default-probability-exposure-and-loss-severity",
    ],
    t(
      "Comparable borrowing costs, shared defaults, and incentives before and after lending",
      "So chi phí vay, vỡ nợ do cú sốc chung và động cơ trước, sau khi cho vay",
    ),
  ],
  [
    governanceTransfer,
    [
      "separate-promises-platform-policies-and-applicable-rules",
      "correct-a-misleading-investor-dashboard",
      "reproduce-then-correct-a-close-with-late-records",
    ],
    t(
      "Withholding, understandable disclosures, and continuity of servicing",
      "Khấu trừ tại nguồn, công bố dễ hiểu và bàn giao công tác thu nợ",
    ),
  ],
  [
    evidenceTransfer,
    [
      "separate-application-mix-change-from-within-group-risk-change",
      "measure-shared-backer-exposure-from-verified-edges",
      "compare-a-platform-pilot-against-a-counterfactual",
    ],
    t(
      "Adjusted associations, breadth versus weight of connections, and placebo checks",
      "Mối liên hệ sau điều chỉnh, số người so với giá trị kết nối và kiểm tra bằng mốc giả",
    ),
  ],
] as const;

export const crowdDraft = crowdBaseDraft.map((module, index) => {
  const [extra, anchors, topics] = transferPlan[index]!;
  const additions = new Map<string, EconomicsSession>(
    extra.map(({ lesson }, i) => [anchors[i]!, lesson]),
  );
  const lessons = module.lessons.flatMap((lesson) => {
    if (lesson.key === "introduction") {
      return [
        {
          ...lesson,
          content: lesson.content.replace(
            "\n\n## Case",
            "\n\n- " + topics[0] + "\n\n## Case",
          ),
          contentVi: lesson.contentVi.replace(
            "\n\n## Tình huống",
            "\n\n- " + topics[1] + "\n\n## Tình huống",
          ),
        },
      ];
    }
    const current =
      lesson.key === readingPlatformCases.key ? readingPlatformCases : lesson;
    const extension = additions.get(lesson.key);
    return extension ? [current, extension] : [current];
  });
  return {
    ...module,
    lessons,
    review() {
      const base = module.review();
      return {
        ...base,
        questions: [
          ...base.questions,
          ...transferQuestions(crowdCourseId + "-" + module.key, index),
        ],
      };
    },
  };
});
