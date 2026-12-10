import { baLesson, chapter, t } from "./model";

export const changeDecisions = [
  baLesson({
    key: "bound-a-temporary-exception-with-an-expiry",
    title: t(
      "Write an exception that cannot silently become permanent",
      "Ghi ngoại lệ có thời hạn để không vô tình dùng mãi",
    ),
    minutes: 30,
    concept: t(
      "A temporary exception is permission to depart from an existing rule for a defined population and period. It does not replace the baseline. A compensating control reduces a risk while the normal procedure is unavailable. An exception without expiry or scope can gradually become an unapproved permanent rule.",
      "Ngoại lệ tạm thời cho phép làm khác quy tắc đang áp dụng trong một phạm vi và thời gian xác định. Nó không thay bộ quy tắc hiện hành. Biện pháp kiểm soát thay thế giúp giảm rủi ro khi chưa dùng được cách thông thường. Ngoại lệ không ghi hạn hay phạm vi dễ biến thành cách làm cố định chưa từng được duyệt.",
    ),
    method: t(
      "Record who can authorize the exception, its scope, start and expiry, alternative controls, and evidence to retain. Define how to handle cases spanning expiry. Assign an owner to verify expiration and to reopen the decision if the underlying need continues.",
      "Ghi ai có quyền duyệt ngoại lệ, phạm vi, lúc bắt đầu, lúc hết hiệu lực, biện pháp kiểm thay thế và bằng chứng cần giữ. Chốt cách xử lý hồ sơ còn dang dở lúc hết hạn. Giao một người kiểm ngoại lệ đã dừng đúng hạn và xin quyết định mới nếu vẫn còn nhu cầu.",
    ),
    reading: chapter(
      12,
      "Managing requirements",
      t(
        "Distinguish governing requirements from temporary arrangements.",
        "Phân biệt quy tắc chi phối hồ sơ với cách xử lý tạm.",
      ),
      [
        41,
        "Approve Requirements and Designs",
        t(
          "Map approval authority to the exact scope it may grant.",
          "Nối quyền duyệt với đúng phạm vi người duyệt được phép cho.",
        ),
      ],
    ),
    worked: t(
      "River's owner authorizes the staffed counter to use a paper receipt log from 08:00 until 16:00 on Tuesday only. Two designated staff reconcile it before entries are posted. An email case at 15:00 is outside scope. A counter claim received exactly at 16:00 uses the restored normal route under the stated exclusive end. Claims accepted under the exception remain linked to the paper log even after it expires.",
      "Người có quyền tại River cho quầy dùng sổ tiếp nhận giấy từ 08:00 đến trước 16:00 thứ Ba. Hai người được giao đối chiếu sổ trước khi nhập. Hồ sơ email lúc 15:00 nằm ngoài phạm vi. Hồ sơ quầy nhận đúng 16:00 dùng lại quy trình thường vì mốc kết thúc không bao gồm 16:00. Hồ sơ nhận trong thời gian ngoại lệ vẫn phải truy được về sổ giấy sau khi hết hạn.",
    ),
    variation: t(
      "If the normal system has not recovered at expiry, the team does not silently extend the exception. Follow the agreed hold or escalation until the authorized owner records a new decision.",
      "Nếu đến hạn mà hệ thống thường chưa khôi phục, nhóm không tự kéo dài ngoại lệ. Làm theo cách tạm dừng hoặc báo cấp có quyền đã thống nhất cho đến khi có quyết định mới.",
    ),
    practice: [
      t(
        "A draft says ‘allow manual review as needed’. Add four conditions that make the permission auditable.",
        "Bản nháp ghi ‘khi cần thì cho xét thủ công’. Bổ sung bốn điều để sau này kiểm lại được việc cho phép.",
      ),
      t(
        "Name the granting role, eligible cases, precise expiry and independent check. Also preserve the reason and case IDs for later reconciliation.",
        "Ghi vai trò có quyền cho phép, hồ sơ đủ điều kiện, giờ hết hiệu lực và bước kiểm độc lập. Giữ lý do cùng mã hồ sơ để sau này đối chiếu.",
      ),
    ],
    check: [
      t(
        "Who may extend a temporary exception beyond its recorded expiry?",
        "Ai được kéo dài ngoại lệ tạm thời quá hạn đã ghi?",
      ),
      t(
        "The authorized owner, through a new recorded decision.",
        "Người có thẩm quyền, bằng một quyết định mới được ghi lại.",
      ),
      t(
        "Anyone handling a case under the old exception.",
        "Bất kỳ người nào đang xử lý theo ngoại lệ cũ.",
      ),
      t(
        "The spreadsheet automatically, if cases are still open.",
        "Bảng tính tự kéo dài nếu còn hồ sơ mở.",
      ),
    ],
  }),
  baLesson({
    key: "join-independent-approvals-without-pooling-authority",
    title: t(
      "Keep different approval rights distinct",
      "Giữ riêng các quyền phê duyệt khác nhau",
    ),
    minutes: 28,
    concept: t(
      "Some changes require more than one decision because different owners govern different consequences. An approval rule must specify whether all designated approvals are required or any authorized substitute can act. Consultation offers expertise but does not transfer approval power. The number of people who agree cannot replace a missing decision.",
      "Có thay đổi cần hơn một quyết định vì từng người có thẩm quyền với hệ quả khác nhau. Quy tắc duyệt phải nói cần đủ mọi người đã chỉ định hay người thay được ủy quyền có thể chốt. Tham vấn giúp có ý kiến chuyên môn, không chuyển quyền phê duyệt. Nhiều người đồng tình cũng không bù được quyết định bắt buộc còn thiếu.",
    ),
    method: t(
      "List each required decision, owning role, precise scope and version. Mark whether it is approved, refused, conditional or still pending. Include an overall release state only after applying the required rule to all decisions and conditions. If opinions conflict, preserve both records and escalate.",
      "Liệt kê từng quyết định bắt buộc, vai trò có quyền, phạm vi và phiên bản. Đánh dấu đã duyệt, từ chối, có điều kiện hay còn chờ. Chỉ kết luận có phát hành được không sau khi đối chiếu đủ quyết định và điều kiện. Nếu có ý kiến trái nhau, giữ cả hai bản ghi và chuyển xin xử lý.",
    ),
    worked: t(
      "For a v4 notice change, the service owner approves wording but the information owner permits only synthetic-data testing. The policy requires both operational approval and clearance for any live data. The working state is ‘prototype only’, not ‘released’. Changing the display fields in v5 also means the v4 clearance cannot be assumed to apply.",
      "Với thông báo v4, người phụ trách dịch vụ duyệt nội dung nhưng người phụ trách dữ liệu chỉ cho thử bằng dữ liệu giả lập. Quy định cần cả quyết định vận hành lẫn cho phép dùng dữ liệu thật. Trạng thái đúng là ‘chỉ làm mẫu thử’, không phải ‘đã phát hành’. Nếu v5 đổi trường hiển thị, chưa được mặc định quyết định về v4 còn hiệu lực.",
    ),
    variation: t(
      "Two reviewers may each approve separate permissions, even if they report to the same manager. An escalation can resolve the conflict only if the escalation role has the relevant authority under the policy.",
      "Hai người xét có thể duyệt hai quyền khác nhau dù cùng báo cáo một cấp trên. Chuyển lên cấp trên chỉ giải quyết được xung đột nếu người đó có đúng quyền theo quy định.",
    ),
    practice: [
      t(
        "Finance approves the budget and Intake approves the weekday roster. The weekend roster was excluded. What is missing for weekend activation?",
        "Tài chính duyệt ngân sách, tiếp nhận duyệt lịch ngày thường. Ca cuối tuần không nằm trong quyết định. Còn thiếu gì để mở cuối tuần?",
      ),
      t(
        "The authorized weekend staffing decision is missing; neither existing approval grants it. Request that decision and verify any weekend-specific operational controls.",
        "Còn thiếu quyết định nhân sự cuối tuần từ người có thẩm quyền; hai lần duyệt cũ không thay được. Xin quyết định này và kiểm các điều kiện riêng cho cuối tuần.",
      ),
    ],
    check: [
      t(
        "The process requires two separate approvals. One is complete. What is the release state?",
        "Quy trình cần hai quyết định duyệt riêng, mới có một. Trạng thái phát hành là gì?",
      ),
      t(
        "Pending the other approval and any outstanding conditions.",
        "Còn chờ người duyệt thứ hai và các điều kiện chưa đáp ứng.",
      ),
      t(
        "Approved because half the required people have approved.",
        "Đã duyệt vì một nửa số người cần duyệt đã đồng ý.",
      ),
      t(
        "Approved if the approver was consulted by both teams.",
        "Đã duyệt nếu cả hai nhóm đều từng tham vấn người vừa ký.",
      ),
    ],
  }),
  baLesson({
    key: "check-a-release-before-closing-its-change-record",
    title: t(
      "Close a change only after checking what actually went live",
      "Chỉ đóng yêu cầu thay đổi sau khi đối chiếu bản đã triển khai",
    ),
    minutes: 29,
    concept: t(
      "Approval authorizes a version within a scope. Deployment makes a version available. Verification checks that the intended population receives the approved behavior. Closure means required evidence and ownership are in place. These states can diverge when a configuration differs between teams or when old instructions remain in circulation.",
      "Duyệt là cho phép dùng một phiên bản trong phạm vi xác định. Triển khai là đưa phiên bản đó vào nơi sử dụng. Kiểm sau triển khai xác nhận đúng nhóm hồ sơ nhận đúng cách xử lý đã chốt. Đóng thay đổi nghĩa là đã có đủ bằng chứng và người phụ trách phần còn lại. Các trạng thái này có thể lệch nhau nếu các nhóm dùng cấu hình khác hoặc vẫn phát hướng dẫn cũ.",
    ),
    method: t(
      "Record the effective version, a confirmed time and channels. Compare the approved scope to representative, controlled observations. Check job aids, escalation instructions and any rule that must remain unchanged. Link observations and outstanding corrections before closing. If a follow-up is deferred, explicitly assign it rather than losing it in the closure.",
      "Ghi phiên bản có hiệu lực, giờ đã xác minh và các kênh áp dụng. So phạm vi được duyệt với quan sát có kiểm soát ở các ca tiêu biểu. Kiểm hướng dẫn làm việc, cách báo vấn đề và quy tắc bắt buộc giữ nguyên. Gắn bằng chứng cùng việc còn sửa trước khi đóng. Nếu hoãn theo dõi, giao cụ thể để việc đó không biến mất sau khi đóng.",
    ),
    worked: t(
      "River approves v5 for both channels. Electronic requests display the new due date; the counter print template still displays v4. The underlying calculation is correct but the counter notice violates the change. Keep the change in partial rollout state, correct the template and recheck one request on each approved channel before closure.",
      "River duyệt v5 cho cả hai kênh. Hồ sơ điện tử hiện hạn mới, nhưng bản in ở quầy còn hiện v4. Hệ thống tính đúng hạn nhưng thông báo in vẫn sai so với nội dung đã chốt. Giữ trạng thái triển khai một phần, sửa mẫu in rồi kiểm lại một hồ sơ ở mỗi kênh trước khi đóng.",
    ),
    variation: t(
      "If the counter was deliberately excluded from v5, a v4 printed notice may be correct. Verify scope before treating differences between channels as defects.",
      "Nếu chủ đích loại quầy khỏi v5, bản in theo v4 có thể đúng. Phải kiểm phạm vi rồi mới gọi khác biệt giữa hai kênh là lỗi.",
    ),
    practice: [
      t(
        "The live portal is correct, but the staff manual routes exceptional cases to the old owner. What evidence should be required to close the change?",
        "Cổng thật đã đúng, nhưng hướng dẫn cho nhân viên vẫn chuyển hồ sơ ngoại lệ đến người cũ. Cần bằng chứng gì để đóng thay đổi?",
      ),
      t(
        "Publish the approved routing instruction and verify one synthetic exceptional case reaches the authorized owner without changing unrelated controls. Record the correct version and evidence.",
        "Phát hướng dẫn chuyển hồ sơ đã duyệt, rồi thử một ca ngoại lệ giả lập đến đúng người mà không làm đổi các bước kiểm không liên quan. Ghi lại phiên bản và bằng chứng.",
      ),
    ],
    check: [
      t(
        "What does a signed approval alone prove?",
        "Một quyết định đã ký tự nó chứng minh được gì?",
      ),
      t(
        "The approved change is authorized in the recorded scope, not that deployment matches it.",
        "Thay đổi được phép trong phạm vi đã ghi, chưa chứng minh triển khai đúng.",
      ),
      t(
        "Every channel is running the correct version.",
        "Mọi kênh đều đang chạy bản đúng.",
      ),
      t(
        "No follow-up is needed even if the tested route fails.",
        "Không cần theo dõi dù ca kiểm không đạt.",
      ),
    ],
  }),
];
