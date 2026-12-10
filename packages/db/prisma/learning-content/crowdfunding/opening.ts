import { readingCampaignCash } from "./campaign-cash";
import { readingClaims } from "./claims";
import { readingFundingTrigger } from "./funding-trigger";
import { readingLaunchBreakEven } from "./launch-break-even";
import { readingLaunchMilestones } from "./launch-milestones";
import { readingLaunchModelFit } from "./launch-model-fit";
import { readingLaunchReplacements } from "./launch-replacements";
import { readingLaunchReservationWorkshop } from "./launch-reservation-workshop";
import { readingLaunchRestricted } from "./launch-restricted";
import { readingLaunchShipping } from "./launch-shipping";
import { readingLaunchTierCapacity } from "./launch-tier-capacity";
import { readingLaunchWorkshop } from "./launch-workshop";
import { crowdIntroduction, t } from "./model";
import { readingSettlementLedger } from "./settlement-ledger";
import { readingTiming } from "./timing";

const topics = [
  t(
    "Distinguish a reward, a donation, a loan and an ownership stake",
    "Phân biệt phần thưởng, khoản ủng hộ, khoản vay và cổ phần",
  ),
  t(
    "Choose a promise and check restrictions on the use of funds",
    "Chọn cam kết phù hợp và kiểm tra tiền được phép dùng vào đâu",
  ),
  t(
    "Read the collection threshold and close-time pledge total",
    "Đọc điều kiện thu tiền và xác định số cam kết lúc chốt",
  ),
  t(
    "Reconcile pledges, collected cash, fees and delivery costs",
    "Đối chiếu tiền cam kết, tiền thực thu, phí và chi phí giao hàng",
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
    "Test order quantities, shipping and replacements against the launch budget",
    "So số lượng, chi phí giao và đổi hàng với ngân sách triển khai",
  ),
  t(
    "Build two launch worksheets and compare the decisions",
    "Lập hai bảng tính triển khai và so các quyết định",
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
    readingClaims,
    readingLaunchModelFit,
    readingLaunchRestricted,
    readingFundingTrigger,
    readingCampaignCash,
    readingSettlementLedger,
    readingTiming,
    readingLaunchMilestones,
    readingLaunchBreakEven,
    readingLaunchTierCapacity,
    readingLaunchShipping,
    readingLaunchReplacements,
    readingLaunchReservationWorkshop,
    readingLaunchWorkshop,
  ],
} as const;
