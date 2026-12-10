import { readingCampaignCash } from "./campaign-cash";
import { readingClaims } from "./claims";
import { readingFundingTrigger } from "./funding-trigger";
import { readingLaunchBreakEven } from "./launch-break-even";
import { readingLaunchCancellation } from "./launch-cancellation";
import { readingLaunchChangeConsent } from "./launch-change-consent";
import {
  readingPaidAddOns,
  readingStretchCommitment,
  readingSupplierCredit,
} from "./launch-commitments";
import { readingLaunchDemand } from "./launch-demand";
import {
  readingJointDisruption,
  readingPackagingSteps,
  readingStopOrContinue,
  readingTopContributorExposure,
} from "./launch-downside";
import { readingLaunchFeeBasis } from "./launch-fee-basis";
import { readingLaunchMatchingGrant } from "./launch-matching-grant";
import { readingLaunchMilestones } from "./launch-milestones";
import { readingLaunchModelFit } from "./launch-model-fit";
import { readingLaunchProcurement } from "./launch-procurement";
import { readingLaunchProcurementWorkshop } from "./launch-procurement-workshop";
import { readingLaunchQualityYield } from "./launch-quality-yield";
import { readingLaunchReplacements } from "./launch-replacements";
import { readingLaunchReservationWorkshop } from "./launch-reservation-workshop";
import { readingLaunchRestricted } from "./launch-restricted";
import { readingLaunchShipping } from "./launch-shipping";
import { readingLaunchStressWorkshop } from "./launch-stress-workshop";
import { readingLaunchTierCapacity } from "./launch-tier-capacity";
import { readingLaunchWorkshop } from "./launch-workshop";
import { crowdIntroduction, t } from "./model";
import { readingSettlementLedger } from "./settlement-ledger";
import { crowdfundingTheory } from "./theory";
import { readingTiming } from "./timing";

const topics = [
  t(
    "Define crowdfunding and compare its participants, models and tradeoffs",
    "Định nghĩa gọi vốn cộng đồng, phân biệt vai trò, mô hình và ưu nhược điểm",
  ),
  t(
    "Distinguish a reward, a donation, a loan and an ownership stake",
    "Phân biệt phần thưởng, khoản ủng hộ, khoản vay và cổ phần",
  ),
  t(
    "Choose a promise and check restrictions on the use of funds",
    "Chọn cam kết phù hợp và kiểm tra tiền được phép dùng vào đâu",
  ),
  t(
    "Track demand, pledges and settled funds against a collection trigger",
    "Theo dõi nhu cầu, cam kết và tiền thực thu để xét điều kiện thu",
  ),
  t(
    "Reconcile campaign cash, fee terms, refunds and sponsor commitments",
    "Đối chiếu tiền chiến dịch, cách tính phí, tiền hoàn và cam kết tài trợ",
  ),
  t(
    "Reconcile refunds and payouts at a stated cutoff",
    "Đối chiếu hoàn tiền và chuyển tiền tại mốc chốt",
  ),
  t(
    "Use the payment calendar to measure cash gaps before releases",
    "Dùng lịch thu chi để đo tiền thiếu trước mỗi đợt chuyển",
  ),
  t(
    "Compare supplier terms, passing kits, delivery costs and remedies",
    "So điều khoản mua, số bộ đạt, chi phí giao và cách xử lý khi có vướng mắc",
  ),
  t(
    "Compare launch plans under both budget and cash-timing constraints",
    "So phương án triển khai theo cả ngân sách và ngày thu chi",
  ),
  t(
    "Test combined disruptions before making commitments",
    "Thử các sự cố đi cùng nhau trước khi cam kết",
  ),
];

export const crowdOpening = {
  key: "crowd-financing-models",
  title: t(
    "From crowdfunding contract to launch budget",
    "Từ cam kết gọi vốn đến ngân sách triển khai",
  ),
  lessons: [
    crowdIntroduction({
      title: t(
        "Can the workshop afford to deliver its first batch?",
        "Xưởng có đủ tiền giao lô đầu tiên không?",
      ),
      topics,
      context: t(
        "A repair workshop needs tooling for its first run of tool kits. The campaign can hit its pledge goal and still leave the workshop without money to pay a supplier. Which contract and cash evidence would justify going ahead?",
        "Một xưởng sửa chữa cần làm khuôn cho lô dụng cụ đầu tiên. Chiến dịch có thể đạt mục tiêu cam kết mà xưởng vẫn thiếu tiền trả nhà cung cấp. Cần kiểm tra điều khoản nào và số tiền nào trước khi quyết định làm?",
      ),
      outcome: t(
        "Classify the backer's claim, determine whether money will be collected, and build a reproducible spreadsheet that supports a launch or hold recommendation. You need percentages and running balances; no programming is required for this section.",
        "Phân loại quyền lợi của người góp, xác định có thu tiền không, rồi lập bảng tính có công thức để đề xuất mở hay tạm hoãn chiến dịch. Phần này dùng tỷ lệ phần trăm và số dư lũy kế, không cần lập trình.",
      ),
    }),
    crowdfundingTheory,
    readingClaims,
    readingLaunchModelFit,
    readingLaunchRestricted,
    readingLaunchDemand,
    readingFundingTrigger,
    readingTopContributorExposure,
    readingCampaignCash,
    readingLaunchFeeBasis,
    readingSettlementLedger,
    readingLaunchMatchingGrant,
    readingTiming,
    readingLaunchMilestones,
    readingLaunchBreakEven,
    readingLaunchProcurement,
    readingSupplierCredit,
    readingLaunchTierCapacity,
    readingPaidAddOns,
    readingStretchCommitment,
    readingLaunchQualityYield,
    readingLaunchShipping,
    readingPackagingSteps,
    readingJointDisruption,
    readingLaunchReplacements,
    readingLaunchCancellation,
    readingStopOrContinue,
    readingLaunchChangeConsent,
    readingLaunchReservationWorkshop,
    readingLaunchProcurementWorkshop,
    readingLaunchStressWorkshop,
    readingLaunchWorkshop,
  ],
} as const;
