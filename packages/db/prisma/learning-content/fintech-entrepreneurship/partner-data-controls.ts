import { fintechLesson, source, t } from "./model";

const privacy =
  "https://legalinstruments.oecd.org/public/doc/114/114.en.pdf#page=7";

export const partnerDataControls = [
  fintechLesson({
    key: "limit-support-access-by-role-purpose-and-time",
    title: t(
      "Give support only the access it needs",
      "Chỉ cấp quyền vừa đủ cho người hỗ trợ",
    ),
    concept: t(
      "The least-privilege principle limits what a role may access and do to what the task needs. A role describes responsibilities, not seniority. Seeing an exception, exporting source data, and approving new access are separate actions. Time limits and review records matter because a legitimate request today does not justify permanent access.",
      "Nguyên tắc quyền tối thiểu giới hạn dữ liệu và thao tác đúng phần công việc cần. Vai trò được xác định theo trách nhiệm, không phải cấp bậc. Xem một khoản lệch, xuất dữ liệu gốc và duyệt cấp quyền mới là ba thao tác khác. Cần giới hạn thời gian và lưu kết quả rà vì việc cần truy cập hôm nay không biện minh cho quyền vĩnh viễn.",
    ),
    method: t(
      "Write a row for each role, with purpose, scope, permitted actions, expiry and verifier. Begin with a synthetic case or an approved summary. In an exception, document why narrower access is insufficient, obtain authorized approval, and verify revocation after the task. Avoid pretending an access request itself is permission.",
      "Mỗi vai trò ghi một dòng: mục đích, phạm vi, thao tác được phép, hạn và người kiểm. Bắt đầu bằng hồ sơ giả hoặc bản tóm tắt đã duyệt. Khi có ngoại lệ, ghi vì sao quyền hẹp hơn chưa đủ, xin đúng người có thẩm quyền và kiểm đã thu hồi sau khi xong. Phiếu xin quyền chưa phải quyền đã cấp.",
    ),
    worked: t(
      "A support analyst needs to explain one payout mismatch. Give read-only access to the matched references and amounts for that merchant until the issue closes. The support task does not require a full export of all customer files. A separate operations owner approves the temporary access and checks the revocation record.",
      "Nhân viên hỗ trợ cần giải thích một khoản tiền về bị lệch. Chỉ cấp quyền đọc mã và số tiền đã ghép của đúng quầy đó đến khi xử lý xong. Việc này không cần xuất toàn bộ hồ sơ khách. Phụ trách vận hành duyệt quyền tạm riêng và kiểm nhật ký thu hồi.",
    ),
    variation: t(
      "If the analyst changes teams while the ticket is open, review whether anyone still needs access and reassign the investigation. Do not simply leave the old account active because the case remains unresolved.",
      "Nếu nhân viên chuyển nhóm khi phiếu còn mở, xem ai còn cần truy cập rồi giao người khác kiểm. Không để quyền người cũ hoạt động chỉ vì hồ sơ chưa xong.",
    ),
    practice: [
      t(
        "A vendor requests read and export access to twelve months of all merchant records to reproduce a one-day discrepancy for one shop. Construct a narrower authorized test and name two events to record in the access log.",
        "Đối tác xin quyền đọc và xuất hồ sơ 12 tháng của mọi quầy để kiểm một khoản lệch trong một ngày ở một quầy. Đề xuất phép thử có phạm vi hẹp hơn và nêu hai sự kiện phải ghi nhật ký quyền.",
      ),
      t(
        "Start with synthetic examples or the relevant approved one-day summary, limited to the named merchant and needed fields; do not allow bulk export. Record who approved the purpose and grant, and who verified that access expired or was revoked. Require a separate reason and approval before widening scope.",
        "Bắt đầu bằng ví dụ giả hoặc bản tóm tắt một ngày đã duyệt, giới hạn đúng quầy và đúng trường cần, không cho xuất hàng loạt. Ghi ai duyệt mục đích và quyền đã cấp, ai kiểm quyền hết hạn hoặc đã thu hồi. Nếu phải mở rộng, cần lý do và phê duyệt riêng.",
      ),
    ],
    reading: source(
      privacy,
      "OECD Privacy Guidelines, principles 9–11: purpose, use and safeguards",
      t(
        "Distinguish why data is used from how access is controlled. The case does not determine legal permission.",
        "Phân biệt dữ liệu dùng để làm gì với cách giới hạn quyền. Bài tập không kết luận về quyền pháp lý.",
      ),
    ),
    check: [
      t(
        "A support request for one ledger can be answered from an approved aggregate. What access follows from the task?",
        "Có thể trả lời yêu cầu hỗ trợ một sổ bằng bản tổng hợp đã duyệt. Việc này cần quyền nào?",
      ),
      t(
        "Use the approved aggregate and do not expand to raw files without a separate need and approval.",
        "Dùng bản tổng hợp đã duyệt; không mở tệp gốc nếu chưa có nhu cầu và phê duyệt riêng.",
      ),
      t(
        "Give permanent access to every merchant's raw files.",
        "Cấp quyền vĩnh viễn vào tệp gốc của mọi quầy.",
      ),
      t(
        "Approve raw export because the requester is senior.",
        "Cho xuất tệp gốc vì người xin có cấp bậc cao.",
      ),
    ],
    explanation: t(
      "Scope follows the verified task, not convenience or seniority. A narrower source is enough when it supplies the needed evidence.",
      "Phạm vi quyền theo việc đã xác minh, không theo sự tiện lợi hay cấp bậc. Dùng nguồn hẹp nếu vẫn đủ chứng từ.",
    ),
    minutes: 23,
  }),
  fintechLesson({
    key: "verify-retention-across-active-copies-and-restores",
    title: t(
      "Track what remains after a supplier handover",
      "Kiểm dữ liệu còn lại ở đâu sau khi bàn giao",
    ),
    concept: t(
      "A retention rule says how long a record is kept for a stated purpose. Revoking access, removing an active copy, and expiring a recovery backup are different actions. A removal receipt for one location does not prove every copy is gone. Where a record must be retained for an authorized reason, narrow its use and document the exception.",
      "Quy tắc lưu giữ nêu hồ sơ được giữ bao lâu và để làm gì. Thu hồi quyền, xóa bản đang dùng và để bản sao khôi phục hết hạn là ba việc khác. Xác nhận xóa ở một nơi không chứng minh mọi bản đã mất. Nếu có lý do được phép phải giữ hồ sơ, cần giới hạn cách dùng và ghi rõ ngoại lệ.",
    ),
    method: t(
      "List each active store, downstream export and backup separately. Record purpose, planned disposal date, authorized exceptions, and the evidence owner. During a test restore, verify that records no longer allowed for active use are not made available again. Report each incomplete step rather than marking the handover finished without evidence.",
      "Liệt kê riêng kho đang dùng, tệp xuất sang bên khác và bản sao lưu. Ghi mục đích, ngày xử lý dự kiến, ngoại lệ đã duyệt và người giữ chứng từ. Khi thử khôi phục, kiểm hồ sơ đã hết quyền dùng không bị đưa trở lại kho đang hoạt động. Báo từng bước chưa xong thay vì đánh dấu đã bàn giao khi thiếu căn cứ.",
    ),
    worked: t(
      "An old provider confirms removal of its active export on day 1 and revocation of support accounts. It still holds an isolated recovery copy scheduled to expire on day 30. The venture records active removal and access revocation as verified, backup expiry as pending, and checks that a restore does not reactivate retired merchant records before expiry. It does not claim that all copies disappeared on day 1.",
      "Bên cũ xác nhận đã xóa bản xuất đang dùng vào ngày 1 và thu hồi tài khoản hỗ trợ. Họ còn bản sao khôi phục cách ly, dự kiến hết hạn ngày 30. Dự án ghi đã xác minh xóa bản đang dùng và thu quyền, còn việc hết hạn bản sao vẫn chờ. Khi thử phục hồi trước ngày đó, phải kiểm hồ sơ quầy đã ngừng dùng không xuất hiện lại. Không báo mọi bản đã mất từ ngày 1.",
    ),
    variation: t(
      "If a named reviewer authorizes keeping an audit extract for a defined period, record it as a restricted exception and check how it is separated from routine support. This exercise uses fictional policy dates; live obligations depend on the applicable agreements and rules.",
      "Nếu người có quyền duyệt giữ bản trích kiểm toán trong thời hạn xác định, ghi đó là ngoại lệ bị giới hạn và kiểm cách tách khỏi hỗ trợ thường ngày. Mốc trong bài là giả định; nghĩa vụ thật phụ thuộc thỏa thuận và quy định áp dụng.",
    ),
    practice: [
      t(
        "After exit, the old vendor sends a receipt for removing one active database. A monthly exported copy is unaccounted for, a support account is still open, and an isolated backup expires in 21 days. Draft a status row for each item and a condition for declaring the handover verified.",
        "Sau khi rời đối tác, bên cũ xác nhận đã xóa một cơ sở dữ liệu đang dùng. Chưa rõ một bản xuất tháng nằm ở đâu, một tài khoản hỗ trợ vẫn mở, còn bản sao cách ly hết hạn sau 21 ngày. Viết trạng thái từng mục và điều kiện để xác nhận bàn giao đã được kiểm.",
      ),
      t(
        "Active database: verified removed. Monthly export: unresolved; trace the owner and evidence of disposition. Support account: revoke and verify. Isolated copy: expiry pending; verify scope, isolation, expiry and behavior on restore. Confirm closure only when required checks are evidenced or a named reviewer records an explicitly permitted exception.",
        "Kho đang dùng: đã xác minh xóa. Bản xuất tháng: chưa rõ; tìm người giữ và bằng chứng đã xử lý. Tài khoản hỗ trợ: thu hồi rồi kiểm. Bản sao cách ly: chờ hết hạn; kiểm phạm vi, cách ly, thời hạn và kết quả khi phục hồi. Chỉ xác nhận xong khi đủ chứng từ hoặc người có quyền ghi ngoại lệ được phép rõ ràng.",
      ),
    ],
    check: [
      t(
        "The current store has a removal receipt, but the archive has not been checked. Which claim is safe to record?",
        "Có xác nhận xóa kho đang dùng nhưng chưa kiểm kho lưu. Ghi kết luận nào có căn cứ?",
      ),
      t(
        "The current store was removed; the archive's status is still unresolved.",
        "Đã xóa kho đang dùng; kho lưu chưa rõ trạng thái.",
      ),
      t("All copies are confirmed deleted.", "Đã xác nhận mọi bản sao bị xóa."),
      t(
        "The archive must be empty because support lost access.",
        "Kho lưu chắc chắn rỗng vì hỗ trợ mất quyền.",
      ),
    ],
    explanation: t(
      "One verified action proves only what it covers. Verify each copy and each access path separately.",
      "Một việc đã xác minh chỉ chứng minh đúng phạm vi của việc đó. Cần kiểm từng bản sao và từng đường truy cập.",
    ),
    minutes: 24,
  }),
];
