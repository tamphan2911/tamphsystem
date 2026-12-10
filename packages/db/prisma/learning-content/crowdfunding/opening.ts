import { readingCampaignCash } from "./campaign-cash";
import { readingClaims } from "./claims";
import { readingFundingTrigger } from "./funding-trigger";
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
    "Find the lowest running cash balance before payout",
    "Tìm số dư tiền thấp nhất trước khi nền tảng chuyển tiền",
  ),
  t(
    "Build and stress-test a launch budget in a worksheet",
    "Lập và thử độ nhạy của ngân sách trên bảng tính",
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
    readingFundingTrigger,
    readingCampaignCash,
    readingSettlementLedger,
    readingTiming,
    readingLaunchWorkshop,
  ],
} as const;
