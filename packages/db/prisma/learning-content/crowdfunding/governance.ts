import { readingGovernanceAccess } from "./governance-access";
import {
  readingApprovalHeadroom,
  readingApprovalRevision,
  readingReserveOverlap,
} from "./governance-authority";
import { readingAuthorityWorkshop } from "./governance-authority-workshop";
import { readingGovernanceCloseWorkshop } from "./governance-close-workshop";
import { readingGovernanceConflicts } from "./governance-conflicts";
import { readingGovernanceControlSampling } from "./governance-control-sampling";
import { readingGovernanceCustody } from "./governance-custody";
import { readingGovernanceDisclosure } from "./governance-disclosure";
import { readingGovernanceDisputes } from "./governance-disputes";
import { readingGovernanceEscalation } from "./governance-escalation";
import { readingGovernanceEvidence } from "./governance-evidence";
import { readingGovernanceEvidenceWindow } from "./governance-evidence-window";
import { readingGovernanceMonitoring } from "./governance-monitoring";
import { readingGovernancePartialRelease } from "./governance-partial-release";
import { readingGovernanceReversals } from "./governance-reversals";
import {
  readingApprovalHandoff,
  readingDisputeAppeal,
  readingPolicyVersionSelection,
  readingRepairVerification,
} from "./governance-review-evidence";
import { readingGovernanceRules } from "./governance-rules";
import { readingGovernanceWorkshop } from "./governance-workshop";
import { crowdIntroduction, t } from "./model";
import { governanceTheory } from "./theory";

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
          "Explain governance, conflicts of interest and types of control",
          "Giải thích quản trị, xung đột lợi ích và các loại kiểm soát",
        ),
        t(
          "Separate disclosure, review authority and access to sensitive evidence",
          "Tách việc khai báo lợi ích, quyền duyệt và quyền xem chứng từ nhạy cảm",
        ),
        t(
          "Verify evidence at the decision date and reconcile cash and returns",
          "Kiểm tra chứng từ tại ngày quyết định và đối chiếu tiền cùng khoản trả về",
        ),
        t(
          "Resolve disputes, size reserves and decide investigation priority",
          "Xử lý tranh chấp, tính số cần giữ và xếp ưu tiên điều tra",
        ),
        t(
          "Distinguish promises, platform policies and public rules",
          "Phân biệt cam kết, quy chế nền tảng và quy định pháp luật",
        ),
        t(
          "Report holds, audit controls and reconstruct an earlier cash close",
          "Báo hồ sơ đang giữ, kiểm tra kiểm soát và dựng lại số dư ở mốc cũ",
        ),
        t(
          "Apply authority and cash limits to a proposed payment batch",
          "Đối chiếu thẩm quyền và tiền dùng được trước khi lập đợt chi",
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
    governanceTheory,
    readingGovernanceConflicts,
    readingGovernanceAccess,
    readingGovernanceEvidence,
    readingGovernanceEvidenceWindow,
    readingApprovalRevision,
    readingApprovalHeadroom,
    readingGovernanceCustody,
    readingGovernanceReversals,
    readingGovernanceDisputes,
    readingDisputeAppeal,
    readingGovernancePartialRelease,
    readingReserveOverlap,
    readingGovernanceEscalation,
    readingApprovalHandoff,
    readingGovernanceRules,
    readingPolicyVersionSelection,
    readingGovernanceDisclosure,
    readingGovernanceMonitoring,
    readingGovernanceControlSampling,
    readingRepairVerification,
    readingGovernanceCloseWorkshop,
    readingGovernanceWorkshop,
    readingAuthorityWorkshop,
  ],
} as const;
