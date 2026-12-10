import { crowdIntroduction, t } from "./model";
import { readingPlatformCases } from "./platform-cases";
import { readingPlatformCohorts } from "./platform-cohorts";
import { readingPlatformFees } from "./platform-fees";
import { readingPlatformMatches } from "./platform-matches";
import { readingPlatformMechanisms } from "./platform-mechanisms";
import { readingPlatformNetwork } from "./platform-network";
import { readingPlatformSettlement } from "./platform-settlement";
import { readingPlatformWorkshop } from "./platform-workshop";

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
          "Choose among crowd work, funding and forecasting",
          "Chọn giữa huy động công sức, gọi vốn và thu thập dự báo",
        ),
        t(
          "Distinguish same-side and cross-side effects",
          "Phân biệt tác động cùng phía và chéo phía",
        ),
        t(
          "Compare who pays the fee at the same listed price",
          "So bên nào chịu phí khi giá niêm yết không đổi",
        ),
        t(
          "Align visitor cohorts and compare conversion",
          "Chọn nhóm người xem tương đương để so tỷ lệ chuyển đổi",
        ),
        t(
          "Match eligible requests to limited slots",
          "Ghép yêu cầu đủ điều kiện vào số suất có hạn",
        ),
        t(
          "Follow a match through settlement and payout",
          "Theo dõi từ lúc ghép, thực thu tới khi chuyển tiền",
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
    readingPlatformMechanisms,
    readingPlatformNetwork,
    readingPlatformFees,
    readingPlatformCohorts,
    readingPlatformMatches,
    readingPlatformSettlement,
    readingPlatformCases,
    readingPlatformWorkshop,
  ],
} as const;
