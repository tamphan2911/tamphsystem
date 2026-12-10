import { crowdIntroduction, t } from "./model";
import { readingPlatformAccess } from "./platform-access";
import { readingCheckoutCapacity } from "./platform-capacity-workshop";
import { readingPlatformCases } from "./platform-cases";
import {
  readingBatchCutoff,
  readingFunnelAge,
  readingPilotWorkload,
  readingReservationExpiry,
  readingSharedInventory,
  readingVendorConcentration,
  readingVoucherFunding,
} from "./platform-clearing";
import { readingProcessorComparison } from "./platform-clearing-workshop";
import { readingPlatformCohorts } from "./platform-cohorts";
import { readingPlatformCrossPosting } from "./platform-cross-posting";
import { readingPlatformExperiments } from "./platform-experiments";
import { readingPlatformFees } from "./platform-fees";
import { readingPlatformMatches } from "./platform-matches";
import { readingPlatformMechanisms } from "./platform-mechanisms";
import { readingPlatformNetwork } from "./platform-network";
import { readingPayoutQueue } from "./platform-payout-queue";
import { readingPlatformQueue } from "./platform-queue";
import { readingPlatformRetries } from "./platform-retries";
import { readingPlatformSettlement } from "./platform-settlement";
import { readingPlatformUnitEconomics } from "./platform-unit-economics";
import { readingPlatformWorkshop } from "./platform-workshop";
import { marketplaceTheory } from "./theory";

export const crowdPlatform = {
  key: "platforms-and-matching",
  title: t(
    "Marketplace participation, matching and settlement",
    "Người tham gia, ghép giao dịch và thanh toán trên nền tảng",
  ),
  lessons: [
    crowdIntroduction({
      title: t(
        "Where does a crowd marketplace lose transactions?",
        "Giao dịch bị vướng ở đâu trên nền tảng gọi vốn?",
      ),
      topics: [
        t(
          "Explain how two-sided platforms connect groups and allocate fees",
          "Giải thích cách nền tảng hai phía kết nối các nhóm và phân bổ phí",
        ),
        t(
          "Choose among crowd work, funding and forecasting",
          "Chọn giữa huy động công sức, gọi vốn và thu thập dự báo",
        ),
        t(
          "Measure practical access, distinct supply and network effects",
          "Đo khả năng tham gia, số dự án không trùng và hiệu ứng mạng",
        ),
        t(
          "Compare fee allocation and contribution after payment costs",
          "So cách chia phí và phần tiền còn lại sau chi phí thanh toán",
        ),
        t(
          "Align visitor cohorts and compare conversion",
          "Chọn nhóm người xem tương đương để so tỷ lệ chuyển đổi",
        ),
        t(
          "Match scarce slots and account for spillovers in pilots",
          "Ghép suất có hạn và xét ảnh hưởng giữa các nhóm thử",
        ),
        t(
          "Track payment attempts, settlements, payouts and queues",
          "Theo dõi lượt thanh toán, thực thu, chuyển tiền và hàng chờ",
        ),
        t(
          "Reconcile deposits and test whether vendors can be paid on time",
          "Đối chiếu tiền về và kiểm tra có đủ trả cho xưởng đúng hạn không",
        ),
        t(
          "Compare historical platform roles and diagnose the bottleneck",
          "So vai trò các nền tảng qua trường hợp thực rồi tìm điểm nghẽn",
        ),
      ],
      context: t(
        "Foundry, a fictional marketplace for workshop projects, is deciding whether to add listings, recruit backers or improve checkout. More accounts do not necessarily mean more suitable matches or settled orders.",
        "Foundry, nền tảng giả định cho các dự án của xưởng, đang chọn giữa thêm dự án, mời người góp hoặc sửa bước thanh toán. Nhiều tài khoản hơn chưa chắc có thêm lượt ghép phù hợp hay đơn thực thu.",
      ),
      outcome: t(
        "Use comparable cohort rates and a simple allocation rule to support a recommendation. The worksheet works in a spreadsheet and does not require platform accounts or real money.",
        "Dùng tỷ lệ trên các nhóm có thể so sánh và quy tắc phân bổ đơn giản để đưa ra đề xuất. Bài thực hành dùng bảng tính, không cần tài khoản nền tảng hay tiền thật.",
      ),
    }),
    marketplaceTheory,
    readingPlatformMechanisms,
    readingPlatformAccess,
    readingPlatformNetwork,
    readingPlatformCrossPosting,
    readingSharedInventory,
    readingPlatformFees,
    readingVoucherFunding,
    readingPlatformUnitEconomics,
    readingPlatformCohorts,
    readingFunnelAge,
    readingPlatformMatches,
    readingPlatformQueue,
    readingReservationExpiry,
    readingPlatformExperiments,
    readingVendorConcentration,
    readingPlatformSettlement,
    readingPlatformRetries,
    readingBatchCutoff,
    readingPayoutQueue,
    readingPlatformCases,
    readingPilotWorkload,
    readingCheckoutCapacity,
    readingProcessorComparison,
    readingPlatformWorkshop,
  ],
} as const;
