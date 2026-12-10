import { baLesson, baPractice, chapter, t } from "./model";

export const elicitationConfirmation = [
  baLesson({
    key: "confirm-scope-and-definition-before-resolving-a-conflict",
    title: t(
      "Reconcile conflicting accounts without forcing agreement",
      "Đối chiếu lời kể khác nhau mà không ép thành đồng thuận",
    ),
    minutes: 26,
    concept: t(
      "Triangulation uses different, preferably independent sources to understand a claim. Apparent contradiction can come from different definitions, time periods, versions, roles or samples. Confirmation checks whether the elicited statement fits available evidence; it is not approval of a requirement.",
      "Đối chứng là dùng nhiều nguồn, tốt nhất độc lập, để làm rõ một nhận định. Hai nguồn trông trái nhau có thể do khác định nghĩa, kỳ, phiên bản, vai trò hoặc mẫu. Xác nhận thông tin là kiểm nhận định có khớp căn cứ không, chưa phải duyệt một yêu cầu.",
    ),
    method: t(
      "Write each claim with scope and source. Put definitions and time windows side by side. For differences that remain, ask for a concrete artifact or observation and record who can resolve it. Use states such as confirmed, limited to a segment, contradicted, and unresolved. Do not erase dissent merely to simplify a slide.",
      "Ghi từng nhận định cùng phạm vi và nguồn. Đặt định nghĩa và kỳ quan sát cạnh nhau. Với phần vẫn khác, xin một bản ghi hoặc lượt quan sát cụ thể và ghi ai có thể làm rõ. Dùng trạng thái như đã xác nhận, chỉ đúng cho một nhóm, có bằng chứng ngược, chưa rõ. Không xóa ý khác chỉ để trình bày gọn.",
    ),
    worked: t(
      "A supervisor says notices are sent on the decision date; a claimant says they saw the notice two days later. Both can be true: the first describes an outbound event, the second reports viewing. Compare the event clock and identifiers for one case. If no receipt evidence exists, confirm only the send time and mark delivery status unresolved. Do not report either account as false by comparing different events.",
      "Quản lý nói gửi thông báo trong ngày quyết định; người nộp nói hai ngày sau mới xem. Cả hai có thể đúng: một bên nói lúc gửi, bên kia nói lúc xem. Đối chiếu mốc và mã của cùng hồ sơ. Nếu không có bằng chứng giao, chỉ xác nhận giờ gửi và để việc đã giao còn chưa rõ. Không nói ai kể sai chỉ vì hai người nói hai mốc khác.",
    ),
    variation: t(
      "Two reports built from the same missing export are not independent confirmation. Seek the original event log or an observation rather than counting both reports as separate witnesses.",
      "Hai báo cáo dùng cùng một tệp xuất thiếu không phải hai nguồn độc lập. Tìm sổ sự kiện gốc hoặc quan sát khác thay vì đếm hai báo cáo như hai bằng chứng riêng.",
    ),
    practice: [
      t(
        "Frontline staff say every case gets an explanation; one export has blank reasons. Design an evidence check without assuming either claim is correct.",
        "Nhân viên nói hồ sơ nào cũng có giải thích; một tệp xuất có ô lý do trống. Thiết kế phép kiểm mà chưa giả định bên nào đúng.",
      ),
      t(
        "Match the same cases in the original decision log and export. Record the effective rule and any version difference. Check whether reasons were entered but omitted in export. Verify a sample of both blank and filled results; leave unsupported cases unresolved.",
        "Ghép đúng hồ sơ giữa sổ quyết định và tệp xuất. Ghi quy tắc hiện hành và khác biệt phiên bản nếu có. Xem có nhập lý do mà không chuyển sang tệp không. Kiểm mẫu cả ô trống lẫn ô có chữ; ca chưa đủ bằng chứng để riêng.",
      ),
    ],
    check: [
      t(
        "Are copies of one underlying log two independent sources?",
        "Hai bản chép cùng một sổ có phải hai nguồn độc lập không?",
      ),
      t(
        "No; check the shared dependency before treating them as corroboration.",
        "Không; kiểm nguồn dùng chung trước khi coi chúng đối chứng cho nhau.",
      ),
      t("Yes if they have separate filenames.", "Có nếu tên tệp khác nhau."),
      t("Yes if two managers read them.", "Có nếu hai quản lý đọc."),
    ],
  }),
  baLesson({
    key: "publish-confirmed-findings-without-inventing-approval",
    title: t(
      "Turn checked findings into candidate requirements",
      "Từ phát hiện đã kiểm đến yêu cầu đề xuất",
    ),
    minutes: 23,
    concept: t(
      "A finding states what the evidence supports under known boundaries. A candidate requirement proposes what the service should do. An approval decides whether the candidate belongs in the accepted baseline. Keep the three distinct so readers can see where judgment enters and can revisit the evidence.",
      "Phát hiện ghi điều bằng chứng ủng hộ trong giới hạn đã biết. Yêu cầu đề xuất nêu dịch vụ nên làm gì. Phê duyệt quyết có đưa đề xuất vào bộ đã chốt không. Tách ba phần để người đọc biết lúc nào mình suy luận và có thể kiểm lại căn cứ.",
    ),
    method: t(
      "Write an observation with source and scope. State the need inferred and identify which role is affected. Draft a testable candidate, give it a stable ID and separate confidence in the finding from the candidate's approval status. Assign the person who can authorize it.",
      "Viết quan sát kèm nguồn và phạm vi. Nêu nhu cầu suy ra và vai trò bị ảnh hưởng. Soạn đề xuất kiểm được, gắn mã ổn định, tách độ tin của phát hiện khỏi trạng thái duyệt. Ghi người có quyền chốt.",
    ),
    reading: chapter(
      10,
      "Requirements elicitation",
      t(
        "Trace how the checked finding gives rise to, but does not approve, the proposal.",
        "Lần từ phát hiện đã kiểm đến đề xuất, nhưng không coi đó là bước duyệt.",
      ),
      [
        34,
        "Confirm Elicitation Results",
        t(
          "Identify what can be confirmed and what still needs authorization.",
          "Chỉ ra phần nào xác nhận được, phần nào còn cần duyệt.",
        ),
      ],
    ),
    worked: t(
      "Finding: in four matched evening exceptions, two still lacked an acknowledgment after the agreed check time. Need: claimants and staff should know whether Review has taken responsibility. Candidate EL-7: show ‘awaiting Review receipt’ until a receiving role acknowledges the original case ID. Verification: run an unacknowledged and an acknowledged case. No decision owner has accepted EL-7 yet, so keep the status ‘proposed’.",
      "Phát hiện: trong bốn ca tối ngoại lệ ghép được, hai ca hết mốc kiểm đã thống nhất vẫn chưa có xác nhận. Nhu cầu: người nộp và nhân viên cần biết nhóm xét đã nhận trách nhiệm chưa. Đề xuất EL-7: hiện ‘đang chờ nhóm xét xác nhận’ đến khi bên nhận ghi nhận đúng mã gốc. Kiểm ca đã xác nhận và chưa xác nhận. Chưa có người chốt EL-7; giữ trạng thái ‘đề xuất’.",
    ),
    variation: t(
      "If four exceptions are all taken on one busy evening, keep that boundary in the finding. A broader requirement may still be proposed, but verify relevance on other shifts before recommending it.",
      "Nếu cả bốn lấy vào một tối đông, ghi giới hạn đó. Vẫn có thể đề xuất áp rộng hơn, nhưng kiểm các ca khác trước khi khuyến nghị.",
    ),
    practice: [
      t(
        "A script walkthrough confirms that a user cannot distinguish a draft from a submitted record. Write a finding, a candidate requirement, and a check.",
        "Diễn thử cho thấy người dùng không phân biệt được bản nháp và hồ sơ đã nộp. Viết phát hiện, một yêu cầu đề xuất và ca kiểm.",
      ),
      t(
        "Finding: in the walkthrough both states were displayed identically. Candidate: show a distinct submitted label only after the receipt event, with an accessible text label. Verify by saving a draft then submitting it; exercise both states. Send the candidate to the owner as proposed.",
        "Phát hiện: trong buổi thử, hai trạng thái hiện giống hệt. Đề xuất: chỉ hiện nhãn ‘đã nộp’ sau mốc nhận hợp lệ, bằng chữ dễ tiếp cận. Thử lưu nháp rồi nộp, kiểm cả hai trạng thái. Gửi người có quyền xem dưới trạng thái đề xuất.",
      ),
    ],
    check: [
      t(
        "What must follow confirmation before a finding changes the baseline?",
        "Sau khi xác nhận phát hiện, còn cần gì để đổi bộ yêu cầu đã chốt?",
      ),
      t(
        "An explicit decision on the proposed requirement by the authorised role.",
        "Quyết định rõ về yêu cầu đề xuất, do người có quyền đưa ra.",
      ),
      t(
        "Only restating the finding more confidently.",
        "Chỉ cần nhắc lại phát hiện với giọng chắc hơn.",
      ),
      t("Deleting contrary observations.", "Xóa quan sát trái chiều."),
    ],
  }),
  baLesson({
    key: "audit-interview-and-record-claims-in-a-worksheet",
    title: t(
      "Check a disputed handoff claim against synthetic evidence",
      "Kiểm nhận định còn tranh cãi bằng dữ liệu bàn giao giả định",
    ),
    minutes: 39,
    workshop: true,
    concept: t(
      "When two sources describe different stages, neither number can stand in for the other. Matched evidence can confirm elapsed time for a case. Unmatched cases and impossible sequences are evidence gaps, not zero-minute handoffs. A policy target or recollection does not add a measured event.",
      "Nếu hai nguồn ghi hai bước khác nhau, không lấy số nguồn này thay nguồn kia. Sự kiện ghép đúng mã có thể xác nhận thời gian của hồ sơ đó. Thiếu mốc hoặc thứ tự vô lý là chỗ thiếu bằng chứng, không phải bàn giao mất 0 phút. Mục tiêu hay lời nhớ lại không thêm được mốc đo.",
    ),
    method: t(
      "Load [the synthetic evidence log](" +
        baPractice +
        "/elicitation-evidence-log.csv). The values for the log are minute numbers on the same clock. Match sent and acknowledged events by claim ID. Accept only a complete pair with acknowledgment at or after send. Flag single-sided or reversed events. Compute the mean gap for valid pairs by channel, but do not infer coverage or causality from these small samples.",
      "Mở [sổ bằng chứng giả định](" +
        baPractice +
        "/elicitation-evidence-log.csv). Các mốc trong sổ dùng chung đồng hồ tính phút. Ghép mốc gửi và nhận theo mã hồ sơ. Chỉ tính cặp đủ mốc và giờ nhận không sớm hơn giờ gửi. Đánh dấu ca thiếu một phía hoặc đảo giờ. Tính chờ trung bình của các cặp hợp lệ theo kênh; mẫu nhỏ chưa cho phép suy toàn bộ ca hay kết luận nguyên nhân.",
    ),
    worked: t(
      "| Channel | Valid gaps, min | Mean, min | Records requiring follow-up |\n| --- | --- | ---: | --- |\n| Counter | C31: 15; C32: 5 | 10 | C33 send only; C34 receipt only |\n| Email | M41: 21; M43: 6 | 13.5 | M42 reversed times; M44 has no event pair |\n\nThe training guide and interview for M44 say 10 and 8 minutes, but neither supplies matched timestamps. Do not treat their average as measured time. Confirm the discrepancy on M42 with both log owners before revising any wider requirement.",
      "| Kênh | Khoảng hợp lệ, phút | Trung bình, phút | Mục cần xác minh |\n| --- | --- | ---: | --- |\n| Quầy | C31: 15; C32: 5 | 10 | C33 chỉ có giờ gửi; C34 chỉ có giờ nhận |\n| Email | M41: 21; M43: 6 | 13,5 | M42 đảo giờ; M44 không có cặp mốc |\n\nHướng dẫn và phỏng vấn về M44 nêu 10 và 8 phút, nhưng không có mốc ghép được. Không lấy trung bình hai số làm thời gian đo. Hỏi cả hai bên quản lý sổ về M42 trước khi đề nghị sửa yêu cầu chung.",
    ),
    variation: t(
      "Suppose the M42 receipt is confirmed to be minute 39, not 29. Its valid wait is 4, and the email mean becomes (21 + 6 + 4)/3 = 10.33 minutes. A single corrected pair materially changes the small-sample comparison.",
      "Giả sử xác minh M42 nhận phút 39, không phải 29. Chờ hợp lệ 4 phút, trung bình email thành (21 + 6 + 4)/3 ≈ 10,33 phút. Sửa một cặp đã làm phép so mẫu nhỏ thay đổi rõ.",
    ),
    practice: [
      t(
        "Use only the original valid pairs. How many had a wait strictly greater than 10 minutes, and what data should you ask for to check the two single-sided counter records?",
        "Chỉ dùng cặp gốc hợp lệ. Có mấy ca chờ trên 10 phút, và cần xin gì để kiểm hai dòng quầy chỉ có một phía?",
      ),
      t(
        "Two of four: C31 and M41. Request C33's acknowledgment and C34's original send event, each tied to its original ID; do not join the two incomplete records merely because they were close in time.",
        "Hai trong bốn: C31 và M41. Xin xác nhận nhận C33 và mốc gửi gốc của C34, mỗi mốc có đúng mã gốc. Không ghép hai dòng thiếu chỉ vì gần giờ.",
      ),
    ],
    check: [
      t(
        "When M42 has receipt earlier than send in the source table, what do you report?",
        "Khi bảng nguồn ghi M42 nhận trước lúc gửi, nên báo gì?",
      ),
      t(
        "Flag an inconsistent pair and verify both versions before timing it.",
        "Đánh dấu cặp không nhất quán, kiểm hai nguồn rồi mới tính.",
      ),
      t("Set the wait to zero.", "Đặt chờ bằng 0."),
      t(
        "Use the absolute difference and call it confirmed.",
        "Lấy trị tuyệt đối và coi đã xác nhận.",
      ),
    ],
  }),
];
