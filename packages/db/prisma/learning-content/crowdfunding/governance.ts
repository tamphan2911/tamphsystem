import { readingGovernanceConflicts } from "./governance-conflicts";
import { readingGovernanceCustody } from "./governance-custody";
import { readingGovernanceDisclosure } from "./governance-disclosure";
import { readingGovernanceDisputes } from "./governance-disputes";
import { readingGovernanceEvidence } from "./governance-evidence";
import { readingGovernanceRules } from "./governance-rules";
import { readingGovernanceWorkshop } from "./governance-workshop";
import { crowdIntroduction, t } from "./model";

export const crowdGovernance = {
  key: "governance-and-controls",
  title: t(
    "Governance and payout controls",
    "Quản trị và kiểm soát việc chi tiền",
  ),
  lessons: [
    crowdIntroduction({
      title: t(
        "What must Foundry verify before sending money?",
        "Foundry phải kiểm tra gì trước khi chuyển tiền?",
      ),
      topics: [
        t(
          "Separate disclosure, recusal and independent approval",
          "Phân biệt khai báo lợi ích, rút khỏi quyết định và duyệt độc lập",
        ),
        t(
          "Verify destination evidence and reconcile campaign balances",
          "Xác minh tài khoản nhận và đối chiếu số dư chiến dịch",
        ),
        t(
          "Resolve delivery and refund disputes from dated evidence",
          "Xử lý tranh chấp về giao hàng và hoàn tiền dựa trên chứng từ có ngày",
        ),
        t(
          "Distinguish promises, platform policies and public rules",
          "Phân biệt cam kết, quy chế nền tảng và quy định pháp luật",
        ),
        t(
          "Correct mismatched performance claims and review payout requests",
          "Đính chính số liệu kết quả sai và rà soát đề nghị chuyển tiền",
        ),
      ],
      context: t(
        "Several fictional Foundry workshops are awaiting payouts. Each has a different issue: an approving manager with a financial interest, a changed destination, an unexplained ledger difference, or an open dispute. You must decide what the evidence supports and what still needs checking.",
        "Một số xưởng giả định trên Foundry đang đợi tiền. Có nơi người duyệt có lợi ích tài chính, có nơi vừa đổi tài khoản nhận, có nơi sổ còn lệch hoặc chưa giải quyết xong tranh chấp. Bạn cần chỉ ra điều gì đã có căn cứ và điều gì còn phải kiểm tra.",
      ),
      outcome: t(
        "Build a worksheet that records every reason to hold a payout and a short case record explaining your next action. This is a simulated platform decision, not guidance for a real transfer or a jurisdiction's legal requirements.",
        "Lập bảng ghi mọi lý do tạm giữ tiền và một biên bản ngắn nêu bước xử lý tiếp theo. Đây là bài mô phỏng quyết định của nền tảng, không phải hướng dẫn chuyển tiền thật hay yêu cầu pháp luật của một nơi cụ thể.",
      ),
    }),
    readingGovernanceConflicts,
    readingGovernanceEvidence,
    readingGovernanceCustody,
    readingGovernanceDisputes,
    readingGovernanceRules,
    readingGovernanceDisclosure,
    readingGovernanceWorkshop,
  ],
} as const;
