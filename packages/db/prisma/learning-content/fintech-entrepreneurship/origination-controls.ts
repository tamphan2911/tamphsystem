import { originationLesson as lesson } from "./origination-foundation";
import { t } from "./model";

const process = [
  "§§10.40–10.44",
  t(
    "Identify the evidence, responsible roles, and review steps that support a credit decision.",
    "Xác định chứng từ, người chịu trách nhiệm và các bước rà soát làm căn cứ cho quyết định tín dụng.",
  ),
] as const;
export const originationControls = [
  lesson(
    "distinguish-risk-rating-from-admission-and-decision",
    t(
      "Risk rating, policy eligibility, and approval",
      "Xếp hạng rủi ro, điều kiện chính sách và phê duyệt",
    ),
    [
      t(
        "A risk rating summarizes a direction or level of assessed risk. Eligibility checks whether a request is within the product's permitted scope. Approval is a recorded decision by someone acting within delegated authority. A favorable rating does not make an ineligible file eligible.",
        "Xếp hạng rủi ro tóm tắt mức rủi ro được đánh giá. Điều kiện chính sách xác định hồ sơ có thuộc phạm vi sản phẩm được phép xử lý không. Phê duyệt là quyết định có ghi nhận của người trong phạm vi được giao quyền. Hạng tốt không làm hồ sơ ngoài phạm vi trở thành đủ điều kiện.",
      ),
      t(
        "Record the input data window, how the rating was produced, and which hard conditions were checked. Route incomplete or ineligible files according to the written policy rather than selecting an outcome from the score alone. Reassess when terms or relevant evidence change.",
        "Lưu kỳ dữ liệu đầu vào, cách tạo hạng và các điều kiện bắt buộc đã kiểm. Xử lý hồ sơ thiếu hay ngoài phạm vi theo chính sách đã viết, không quyết định chỉ từ điểm. Đánh giá lại khi điều khoản hoặc chứng từ liên quan thay đổi.",
      ),
      t(
        "A score is not a calibrated probability unless validation supports that interpretation for a defined population and period. A category such as low risk cannot replace evidence of borrower identity, permitted scope or commitment limits.",
        "Điểm không phải xác suất đã hiệu chỉnh nếu chưa có bằng chứng xác thực trên nhóm và kỳ xác định. Nhãn như rủi ro thấp không thay cho chứng từ nhận diện người vay, điều kiện phạm vi hoặc trần cam kết.",
      ),
    ],
    [
      t(
        "A fictional pilot's model gives a file grade A, but the product is limited to six months and the request is for nine months. The grade does not override the tenor limit; the file must be reconsidered on revised terms if policy permits.",
        "Mô hình giả định chấm hồ sơ hạng A nhưng sản phẩm tối đa sáu tháng, còn đề nghị là chín tháng. Hạng A không vượt được trần kỳ hạn; chỉ xét lại với điều khoản sửa nếu chính sách cho phép.",
      ),
      t(
        "If the applicant agrees to six months, test cash under the new schedule; a shorter tenor can raise each installment.",
        "Nếu khách chấp nhận sáu tháng, kiểm dòng tiền theo lịch mới; kỳ hạn ngắn hơn có thể tăng số phải trả mỗi kỳ.",
      ),
    ],
    [
      t(
        "A low-risk grade is unchanged after edits, but a previously unrecorded loan uses the same group cap. What information and decision must be refreshed?",
        "Hạng rủi ro thấp không đổi sau cập nhật, nhưng vừa phát hiện khoản vay chưa ghi nhận thuộc cùng trần nhóm. Cần cập nhật thông tin và quyết định nào?",
      ),
      t(
        "Update the group's commitments, rerun the proposed approval against the group cap and document the decision. A grade does not establish room under an exposure cap.",
        "Cập nhật cam kết nhóm, kiểm lại khoản đề nghị với trần nhóm và ghi quyết định. Hạng rủi ro không chứng minh nhóm còn hạn mức.",
      ),
    ],
    [
      t(
        "Can a good risk score by itself authorize a transfer?",
        "Điểm rủi ro tốt có tự cho phép chuyển tiền không?",
      ),
      t(
        "No; authorization and release conditions are separate.",
        "Không; thẩm quyền và điều kiện giải ngân phải kiểm riêng.",
      ),
      t(
        "Yes, regardless of release conditions.",
        "Có, bất kể điều kiện giải ngân.",
      ),
      t(
        "Yes, if the score displays a green label.",
        "Có nếu điểm hiển thị nhãn xanh.",
      ),
    ],
    t(
      "A score is an input; approval and payment each require an accountable, authorized decision.",
      "Điểm là thông tin đầu vào; phê duyệt và trả tiền cần quyết định đúng thẩm quyền, có người chịu trách nhiệm.",
    ),
    process,
  ),
  lesson(
    "separate-approval-conditions-from-disbursement",
    t(
      "Approval, conditions before disbursement, and actual funding",
      "Phê duyệt, điều kiện trước giải ngân và tiền thực giải ngân",
    ),
    [
      t(
        "A conditional approval sets the terms the approver permits if named conditions are met. A condition before disbursement is evidence or a state that must be satisfied before release. Disbursement is an actual transfer; its amount and date are events to be reconciled, not inferred from approval.",
        "Phê duyệt có điều kiện nêu điều khoản mà người duyệt chấp nhận nếu các yêu cầu đã ghi được đáp ứng. Điều kiện trước giải ngân là chứng từ hoặc trạng thái phải đủ trước khi xuất tiền. Giải ngân là giao dịch chuyển tiền thực tế; số tiền và ngày phải được đối chiếu, không suy từ quyết định duyệt.",
      ),
      t(
        "Name a verifier and expiry date for each condition. Before releasing cash, compare the signed terms, verified beneficiary and latest limits to the approval. Record separately when evidence clears, when the transfer is authorized, and when it settles.",
        "Chỉ định người xác minh và thời hạn cho từng điều kiện. Trước khi xuất tiền, đối chiếu điều khoản đã ký, người thụ hưởng đã xác minh và hạn mức mới nhất với quyết định duyệt. Ghi riêng lúc đủ chứng từ, lúc cho phép chuyển và lúc tiền đã chuyển thành công.",
      ),
      t(
        "Do not regard an unsigned proposal as an obligation or an authorized transfer. A new beneficiary, material terms change, or expired approval can require renewed review under written policy.",
        "Không coi đề xuất chưa ký là nghĩa vụ hoặc khoản chuyển đã được phép. Đổi người thụ hưởng, đổi điều khoản quan trọng hoặc quyết định duyệt hết hạn có thể phải rà lại theo chính sách.",
      ),
    ],
    [
      t(
        "A file is conditionally approved for 12 million VND provided an account ownership check clears by Friday. The amount counts under the pilot's reservation rule, but a discrepancy means no funds were sent. Record 'approved, on hold', not 'disbursed'.",
        "Hồ sơ được duyệt có điều kiện 12 triệu đồng nếu xác minh chủ tài khoản xong trước thứ Sáu. Đợt thử giữ chỗ trong hạn mức theo quy tắc, nhưng có sai khác nên chưa chuyển tiền. Ghi ‘đã duyệt, đang chờ’, không ghi ‘đã giải ngân’.",
      ),
      t(
        "If the account changes after verification, repeat the check on the new account; an old verification cannot authenticate it.",
        "Nếu tài khoản đổi sau khi xác minh, kiểm lại tài khoản mới; kết quả cũ không xác minh được thông tin mới.",
      ),
    ],
    [
      t(
        "The approval expires at 17:00 on Tuesday. A required document is verified at 17:20. The policy requires reapproval after expiry. What statuses and next action should be recorded?",
        "Quyết định duyệt hết hiệu lực lúc 17 giờ thứ Ba. Chứng từ bắt buộc được xác minh lúc 17 giờ 20. Chính sách yêu cầu duyệt lại khi hết hạn. Ghi trạng thái và bước nào?",
      ),
      t(
        "Record evidence verified after the expiry and no disbursement. Refer for renewed approval; do not backdate verification or reuse the expired authority.",
        "Ghi chứng từ được xác minh sau khi hết hiệu lực, chưa giải ngân. Chuyển duyệt lại; không lùi ngày xác minh hay dùng lại quyền đã hết hạn.",
      ),
    ],
    [
      t(
        "Which record shows funding occurred?",
        "Chứng từ nào cho thấy tiền thực sự đã được giải ngân?",
      ),
      t(
        "A reconciled settled transfer with amount and date.",
        "Giao dịch đã thanh toán, đối chiếu được số tiền và ngày.",
      ),
      t("A successful preliminary screen.", "Kết quả sàng lọc ban đầu đạt."),
      t(
        "An unconfirmed payout instruction.",
        "Lệnh chi tiền chưa được xác nhận.",
      ),
    ],
    t(
      "Screening and instructions may precede settlement but do not prove it happened.",
      "Sàng lọc và lập lệnh có thể xảy ra trước, nhưng không chứng minh đã thanh toán.",
    ),
    process,
  ),
  lesson(
    "prevent-a-conflict-with-independent-approval",
    t(
      "Independence, conflicts of interest, and decision logs",
      "Độc lập, xung đột lợi ích và nhật ký quyết định",
    ),
    [
      t(
        "A conflict of interest exists when a person's competing interest can affect judgment. Segregation of duties splits preparation, approval and release so one person does not control the entire decision. Independent review means the reviewer can challenge information and has no disqualifying interest in the case.",
        "Xung đột lợi ích xảy ra khi một lợi ích khác của người xử lý có thể ảnh hưởng đến nhận định. Tách nhiệm vụ là chia các khâu lập hồ sơ, duyệt và giải ngân để không ai kiểm soát toàn bộ. Người rà độc lập phải có quyền chất vấn dữ liệu và không có lợi ích khiến họ không đủ điều kiện tham gia.",
      ),
      t(
        "Require disclosure and remove the conflicted person from approval. Route to someone with documented delegated authority. Record the policy version, input evidence and cutoff, reviewer identity, approval conditions and timestamps. Store changes as new entries with reasons.",
        "Yêu cầu khai báo và không để người có xung đột duyệt. Chuyển người có thẩm quyền được ghi rõ. Lưu phiên bản chính sách, chứng từ và mốc chốt, người rà, điều kiện và thời điểm duyệt. Khi sửa, ghi bản mới kèm lý do.",
      ),
      t(
        "A second signature is not meaningful if both people share the same conflicting incentive or if the reviewer cannot see the original inputs. Never route a case around a hard limit under the guise of independent review.",
        "Chữ ký thứ hai không có nhiều ý nghĩa nếu cả hai cùng hưởng lợi từ quyết định hoặc người rà không thấy chứng từ gốc. Không dùng danh nghĩa rà độc lập để lách một giới hạn bắt buộc.",
      ),
    ],
    [
      t(
        "The originator is paid only on approvals and their sibling owns the applicant. They can preserve the intake record, but the case is assigned to an independent officer. The relationship and the handoff are logged.",
        "Nhân viên nhận hồ sơ chỉ được thưởng khi duyệt, và người nhà của họ sở hữu cơ sở xin vay. Họ có thể lưu hồ sơ tiếp nhận nhưng phải chuyển quyết định sang người độc lập. Quan hệ và việc bàn giao đều được ghi lại.",
      ),
      t(
        "A colleague sharing the same bonus and reporting to the originator may not provide a credible independent check.",
        "Đồng nghiệp cùng hưởng thưởng và chịu quản lý của người tiếp nhận có thể không rà soát độc lập được.",
      ),
    ],
    [
      t(
        "A reviewer is not related to the borrower but receives a commission on its approval. The file exceeds their delegated amount. Name two separate controls before proceeding.",
        "Người rà không có quan hệ với khách nhưng được hoa hồng nếu hồ sơ duyệt. Số tiền cũng vượt quyền được giao. Nêu hai kiểm soát riêng trước khi xử lý tiếp.",
      ),
      t(
        "Remove the reviewer from the decision because of the incentive. Then route to another independent reviewer with authority for the amount and log both reasons.",
        "Loại người rà khỏi quyết định vì lợi ích hoa hồng. Chuyển người khác độc lập, có thẩm quyền với số tiền đó, và ghi cả hai lý do.",
      ),
    ],
    [
      t(
        "Why may two signatures still fail to provide independent approval?",
        "Vì sao hai chữ ký vẫn có thể không bảo đảm duyệt độc lập?",
      ),
      t(
        "Both reviewers can have the same disqualifying incentive.",
        "Cả hai người có thể cùng chịu một xung đột lợi ích.",
      ),
      t(
        "Independence always requires exactly four signatures.",
        "Độc lập luôn đòi đúng bốn chữ ký.",
      ),
      t(
        "Only handwritten decisions can be independent.",
        "Chỉ quyết định viết tay mới có thể độc lập.",
      ),
    ],
    t(
      "Independence concerns the authority and incentives of the roles, not merely the signature count.",
      "Độc lập phụ thuộc quyền hạn và động cơ của từng vai trò, không chỉ số chữ ký.",
    ),
    [
      "§§10.40–10.45",
      t(
        "Read how approval roles and arm's-length review complement each other.",
        "Đọc cách phân quyền duyệt và rà soát độc lập bổ trợ cho nhau.",
      ),
    ],
  ),
  lesson(
    "reassess-an-amendment-as-a-new-decision",
    t(
      "Renewals, amendments, and reassessment",
      "Gia hạn, sửa điều khoản và thẩm định lại",
    ),
    [
      t(
        "An amendment changes operating terms of an existing obligation; a renewal extends or replaces its authorized period. A request to change is not an approved change, and the original contract is not automatically superseded. The decision needs current evidence and a consistent snapshot of legacy and proposed obligations.",
        "Sửa điều khoản làm thay đổi nghĩa vụ hiện tại; gia hạn kéo dài hoặc thay thời hạn được phép. Yêu cầu sửa không phải quyết định đã duyệt, và hợp đồng cũ không tự mất hiệu lực. Khi quyết định, cần chứng từ mới và số liệu nhất quán về cả nghĩa vụ cũ lẫn nghĩa vụ đề xuất.",
      ),
      t(
        "Compare the old and new due dates and amounts, update the cash forecast and group limits, and check authority. Keep the old terms and decision record; record any approval and effective date separately. If an old commitment is released, confirm the release before reducing exposure.",
        "So ngày đến hạn và số tiền của lịch cũ với lịch mới, cập nhật dự báo tiền và trần nhóm, rồi kiểm thẩm quyền. Giữ điều khoản và quyết định cũ; ghi riêng quyết định mới và ngày hiệu lực. Nếu bỏ cam kết cũ, chỉ giảm số cam kết khi đã xác nhận giải phóng.",
      ),
      t(
        "A smaller next installment does not prove improved overall capacity: the final payment or interest cost may rise. A new proposal does not erase prior performance or change an earlier reporting snapshot.",
        "Kỳ tới phải trả ít hơn chưa chứng minh tổng khả năng trả nợ tốt hơn: khoản cuối hoặc tổng lãi có thể tăng. Đề xuất mới không xóa lịch sử trả nợ hay làm đổi báo cáo đã chốt.",
      ),
    ],
    [
      t(
        "An operator proposes moving 3 million VND from month 2 to month 4. Month 2 clears under the proposal but month 4 falls below its cash buffer. The old terms remain active until authorized terms take effect; the proposal should not be treated as a cure.",
        "Đơn vị đề xuất dời 3 triệu đồng từ tháng 2 sang tháng 4. Theo đề xuất, tháng 2 đủ nhưng tháng 4 xuống dưới mức đệm. Lịch cũ còn hiệu lực cho đến khi lịch sửa được duyệt và có hiệu lực; đề xuất chưa giải quyết được vấn đề.",
      ),
      t(
        "If a new contract actually replaces the first, use the effective date and release evidence so the two commitments are not wrongly counted together afterwards.",
        "Nếu hợp đồng mới thực sự thay hợp đồng cũ, dùng ngày hiệu lực và chứng từ giải phóng để không tiếp tục cộng cả hai cam kết.",
      ),
    ],
    [
      t(
        "A borrower requests refinancing. Existing commitment is 12 million VND and the new proposed line is 15 million. The original facility is to be closed only after new approval. What amounts should the reviewer note for current, potential overlap and post-release exposure?",
        "Khách xin tái cấp vốn. Cam kết hiện tại 12 triệu đồng, hạn mức mới đề xuất 15 triệu. Hạn mức cũ chỉ đóng sau khi duyệt mới. Ghi số hiện tại, số nếu hai cam kết trùng thời điểm và số sau khi đóng khoản cũ.",
      ),
      t(
        "Current 12 million; overlap 27 million unless a controlled simultaneous close prevents it; after verified release 15 million. Review the binding cap at each possible state.",
        "Hiện tại 12 triệu; nếu cùng tồn tại là 27 triệu, trừ khi quy trình kiểm soát đóng đồng thời; sau khi xác nhận đóng khoản cũ là 15 triệu. Kiểm trần tại mỗi trạng thái có thể xảy ra.",
      ),
    ],
    [
      t(
        "Which date controls when the revised schedule replaces the old schedule?",
        "Ngày nào xác định khi nào lịch mới thay lịch cũ?",
      ),
      t(
        "The documented effective date of an authorized change.",
        "Ngày hiệu lực có chứng từ của thay đổi đã được cấp thẩm quyền duyệt.",
      ),
      t(
        "The date an applicant first mentioned a change.",
        "Ngày khách lần đầu nhắc đến việc sửa.",
      ),
      t(
        "Any reporting period with a lower projected ratio.",
        "Bất kỳ kỳ báo cáo nào có hệ số dự phóng thấp hơn.",
      ),
    ],
    t(
      "A request changes nothing by itself; the approved effective date links the decision to the operative schedule.",
      "Đề nghị chưa tự làm thay đổi nghĩa vụ; ngày hiệu lực được duyệt nối quyết định với lịch thực sự áp dụng.",
    ),
    process,
  ),
];
