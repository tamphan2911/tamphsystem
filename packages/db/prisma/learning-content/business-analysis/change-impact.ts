import { baLesson, chapter, t } from "./model";

export const changeImpact = [
  baLesson({
    key: "tell-defects-from-new-requirements-and-requests",
    title: t(
      "Separate a defect from a new requirement or clarification",
      "Phân biệt lỗi, yêu cầu mới và việc làm rõ",
    ),
    minutes: 23,
    concept: t(
      "A defect is a mismatch against an applicable accepted expectation. A new requirement changes what must be delivered; a clarification makes an ambiguous part understandable but can reveal a substantive change. The comparison point is the current requirement and acceptance evidence for the affected release, not whichever draft is newest.",
      "Lỗi là khi kết quả không khớp điều đã chấp nhận và đang áp dụng. Yêu cầu mới đổi việc phải bàn giao. Làm rõ giúp hiểu chỗ mơ hồ nhưng đôi khi làm lộ ra một thay đổi thực chất. Mốc so là yêu cầu và bằng chứng nghiệm thu của bản đang xét, không phải bản nháp nào mới nhất.",
    ),
    method: t(
      "Record observed behavior and the relevant baseline version. Reproduce the case when possible, check the wording and release boundary, and identify who settles ambiguity. Categorize for triage; still assess and retest a fix that could affect neighboring behavior.",
      "Ghi cách hệ thống thực sự chạy và bản mốc liên quan. Nếu có thể, làm lại tình huống, kiểm câu chữ và phạm vi bản phát hành, rồi xác định ai xử lý chỗ mơ hồ. Phân loại để giao đúng luồng; sửa lỗi vẫn phải xem tác động và kiểm lại phần gần đó.",
    ),
    worked: t(
      "| Request | Accepted baseline | Treatment |\n| --- | --- | --- |\n| Notice missing original claim ID | Original ID required | Confirm and fix a defect |\n| Show original ID on a brand-new export | Export not included | Assess a change |\n| 'No later than close' depends on shift | Closing convention unspecified | Clarify with owner and agree a test |\n\nA developer can show the mismatch with a screenshot, but the screenshot cannot authorize a new export or settle shift policy.",
      "| Đề nghị | Mốc đã chấp nhận | Cách xử lý |\n| --- | --- | --- |\n| Thông báo thiếu mã hồ sơ gốc | Bắt buộc có mã gốc | Xác nhận và sửa lỗi |\n| Hiện mã gốc ở một tệp xuất mới | Chưa có tệp đó trong phạm vi | Đánh giá đề nghị thay đổi |\n| ‘Không muộn hơn giờ đóng’ tùy ca | Chưa quy định cách xác định giờ đóng | Hỏi người phụ trách và chốt ca kiểm |\n\nẢnh chụp có thể cho thấy chỗ không khớp, nhưng không thay được quyền duyệt tệp xuất mới hay quyền quy định giờ từng ca.",
    ),
    variation: t(
      "If wording is clarified without changing any boundary outcome, record it as clarification. If a late case that was previously accepted would now fail, the proposed wording has a substantive impact.",
      "Nếu làm rõ câu chữ mà các trường hợp sát ranh giới vẫn có cùng kết quả, ghi là làm rõ. Nếu hồ sơ trễ trước đây được chấp nhận nay bị loại, câu chữ mới đã thay đổi kết quả thực chất.",
    ),
    practice: [
      t(
        "Accepted REQ-6 requires preserving the leading zero in IDs. It disappears from one export. A manager also requests color labels never specified. Classify both.",
        "REQ-6 đã chấp nhận yêu cầu giữ số 0 đầu mã. Một tệp xuất làm mất số đó. Quản lý còn muốn thêm màu nhãn chưa từng ghi. Phân loại hai việc.",
      ),
      t(
        "Preserving the zero in the in-scope export is a defect fix. The color labels are a proposed change; assess who benefits and whether they affect accessibility before approving.",
        "Giữ số 0 ở tệp thuộc phạm vi là sửa lỗi. Nhãn màu là đề nghị mới; xét ai được lợi và có ảnh hưởng khả năng tiếp cận không trước khi duyệt.",
      ),
    ],
    check: [
      t(
        "What evidence distinguishes an accepted requirement defect from a suggestion?",
        "Bằng chứng nào phân biệt lỗi đối với yêu cầu đã chấp nhận và một đề nghị?",
      ),
      t(
        "The observed mismatch to the effective baseline and its test.",
        "Chỗ không khớp giữa quan sát với mốc hiệu lực và ca kiểm tương ứng.",
      ),
      t(
        "The requester's confidence that it should exist.",
        "Người yêu cầu rất tin là phải có.",
      ),
      t(
        "The date of the latest unapproved draft.",
        "Ngày của bản nháp mới nhất chưa duyệt.",
      ),
    ],
  }),
  baLesson({
    key: "analyse-change-impact-across-data-people-and-timing",
    title: t(
      "Assess a change across policy, data, operations and tests",
      "Đánh giá ảnh hưởng thay đổi lên quy định, dữ liệu, vận hành và ca kiểm",
    ),
    minutes: 30,
    concept: t(
      "Impact analysis identifies what changes if a proposal is accepted, not just the easiest field to edit. Check direct effects, dependent effects and unaffected controls. A change may be cheap to implement and expensive to operate. Separate evidence, assumptions and approval decisions.",
      "Phân tích tác động tìm những gì sẽ đổi nếu đề xuất được duyệt, không chỉ trường dễ sửa nhất. Kiểm phần đổi trực tiếp, phần phụ thuộc và các bước kiểm phải giữ. Sửa phần mềm có thể rẻ nhưng vận hành lại tốn. Tách bằng chứng, giả định và quyết định duyệt.",
    ),
    method: t(
      "Record old and proposed rules with their effective dates. Follow trace links to roles, workflows, data, partner commitments and tests; check indirect constraints too. Estimate the work and identify mandatory controls. Recommend accept, defer, reject or request more evidence and give a reason.",
      "Ghi quy tắc cũ, bản đề nghị và mốc dự kiến áp dụng. Theo liên kết tới vai trò, quy trình, dữ liệu, cam kết đối tác và ca kiểm; xét cả phụ thuộc gián tiếp. Ước công và chỉ ra điều kiện bắt buộc. Đề xuất duyệt, hoãn, từ chối hoặc xin thêm căn cứ, kèm lý do.",
    ),
    reading: chapter(
      12,
      "Managing requirements",
      t(
        "Compare the impact record to the business decision below.",
        "Đối chiếu bản ghi tác động với quyết định trong ví dụ.",
      ),
      [
        40,
        "Assess Requirement and Design Changes",
        t(
          "List effects that could change the recommendation even if the proposed feature is easy to build.",
          "Nêu tác động có thể làm đổi đề xuất dù chức năng dễ làm.",
        ),
      ],
    ),
    worked: t(
      "Change a response from three working days to two. The SLA test needs new expected dates over a holiday, task scheduling needs review-day availability, and the portal needs a revised due date. Completed cases keep the old rule if transition treatment applies only to new receipts. A test run reports 18 of 20 cases on time at three days but 13 at two days. The five-case gap is reason to validate staffing before making the promise, not to round 65% up to 90%.",
      "Đề nghị đổi hạn trả từ ba xuống hai ngày làm việc. Ca kiểm cam kết thời gian cần ngày dự kiến mới qua kỳ nghỉ; lịch bố trí xét cần kiểm ngày trực; cổng thông tin phải đổi hạn hiển thị. Hồ sơ đã xong giữ quy tắc cũ nếu điều kiện chuyển tiếp chỉ áp dụng hồ sơ mới. Chạy thử cho thấy 18/20 đúng hạn ở mức ba ngày, 13/20 ở mức hai ngày. Chênh năm hồ sơ là lý do kiểm nhân lực trước khi hứa, không thể làm tròn 65% lên 90%.",
    ),
    variation: t(
      "If the shorter period applies retroactively, add the effect on currently open records and communications. An applicant may already have received a valid deadline under the old rule.",
      "Nếu áp hạn ngắn hồi tố, bổ sung ảnh hưởng tới hồ sơ mở và các thông báo đã gửi. Có thể người nộp đã nhận hạn hợp lệ theo cách cũ.",
    ),
    practice: [
      t(
        "The proposal exempts claims under 100,000 VND from an independent check. Identify one boundary test, one hidden operating effect, and a condition before approval.",
        "Đề nghị miễn kiểm độc lập với hồ sơ dưới 100.000 đồng. Nêu một ca sát ngưỡng, một tác động vận hành dễ bỏ sót và điều kiện trước khi duyệt.",
      ),
      t(
        "Test 99,999 and exactly 100,000 to verify 'under'. Staff may need a new process for grouping split submissions and monitoring them. Verify the policy owner can change the control and that an audit trail remains before seeking approval.",
        "Thử 99.999 và đúng 100.000 để kiểm chữ ‘dưới’. Có thể phải thêm cách nhận biết hồ sơ tách nhỏ và theo dõi. Xác minh quyền đổi điều kiện kiểm của người phụ trách và vẫn truy được lịch sử trước khi xin duyệt.",
      ),
    ],
    check: [
      t(
        "Which is a valid basis to approve a proposed scope change?",
        "Căn cứ nào phù hợp khi duyệt đổi phạm vi?",
      ),
      t(
        "Trace the impacts, verify mandatory controls, and get a recorded decision by the authorised owner.",
        "Lần tác động, kiểm điều kiện bắt buộc và lưu quyết định của người có quyền.",
      ),
      t(
        "Approve because only one interface field changes.",
        "Duyệt vì chỉ đổi một trường giao diện.",
      ),
      t(
        "Assume previous tests prove the new wording works.",
        "Coi ca kiểm cũ đủ chứng minh cách mới chạy.",
      ),
    ],
  }),
  baLesson({
    key: "record-approval-decision-version-and-effective-date",
    title: t(
      "Record what was approved, who decided, and when it applies",
      "Ghi rõ duyệt phần nào, ai quyết và từ khi nào",
    ),
    minutes: 26,
    concept: t(
      "A change request records an idea, not permission to deploy. Acceptance, scheduled release and operational effect are distinct states. A valid decision records the exact version, authority, conditions, exceptions and dates. Separate withdrawing a proposal from reversing a deployed change.",
      "Phiếu đề nghị ghi một ý muốn, chưa phải quyền đưa vào dùng. Đã chấp nhận, đã xếp bản phát hành và đang áp dụng là các trạng thái khác nhau. Quyết định hợp lệ ghi đúng phiên bản, người có quyền, điều kiện, ngoại lệ và các mốc. Rút đề nghị khác với hoàn tác thứ đã chạy.",
    ),
    method: t(
      "Use a change log with stable request ID, submitted date, links, analysis, decision and owner. Capture conditional approvals with the evidence required to lift the condition. Communicate the exact effective release and transition rule. Retain earlier baselines and decision history when superseding a version.",
      "Dùng sổ thay đổi có mã bền, ngày gửi, liên kết, phân tích, quyết định và người phụ trách. Nếu duyệt có điều kiện, ghi bằng chứng nào giúp gỡ điều kiện. Báo đúng bản bắt đầu dùng và quy tắc chuyển tiếp. Khi thay phiên bản vẫn giữ mốc cũ và lịch sử quyết định.",
    ),
    worked: t(
      "`CR-15` proposes shorter reminders in `REQ-7 v1.2`. The service owner approves a trial for claims received from week 8 only if tested wording meets accessibility checks. It is not yet operational on signature day. `v1.1` remains effective for earlier receipts. Upon verification, notify staff using the version and cutoff, and keep a rollback condition for incorrect notices.",
      "`CR-15` đề nghị nhắc sớm hơn ở `REQ-7 v1.2`. Người phụ trách duyệt thử cho hồ sơ nhận từ tuần 8 với điều kiện câu chữ qua kiểm khả năng tiếp cận. Ngày ký chưa có hiệu lực. Hồ sơ nhận trước vẫn theo `v1.1`. Khi kiểm đạt, báo nhân viên đúng phiên bản và mốc áp dụng, kèm điều kiện quay lại nếu thông báo sai.",
    ),
    variation: t(
      "An emergency change can have an expedited decision once the correct role authorizes the minimum scope. Record the reason and perform the required follow-up; an emergency is not permission to lose the history.",
      "Thay đổi khẩn có thể được duyệt nhanh nếu đúng người cho phép phạm vi tối thiểu. Ghi lý do và việc phải kiểm sau; khẩn không có nghĩa được bỏ lịch sử.",
    ),
    practice: [
      t(
        "A policy owner signs a new rule on Wednesday for the following Monday, but only after the old cases have been tagged. What applies Thursday and what must be checked Monday?",
        "Người phụ trách ký quy tắc mới thứ Tư cho thứ Hai tới, nhưng chỉ sau khi gắn nhãn hồ sơ cũ. Thứ Năm dùng gì và thứ Hai cần kiểm gì?",
      ),
      t(
        "Use the old rule Thursday. Before switching Monday, confirm the prerequisite tags, the exact accepted version, and the treatment of earlier cases. If tagging is incomplete, hold or seek a revised authorised decision.",
        "Thứ Năm dùng quy tắc cũ. Trước khi đổi thứ Hai, kiểm nhãn bắt buộc, đúng bản được duyệt và cách xử lý hồ sơ cũ. Chưa gắn đủ thì tạm dừng hoặc xin người có quyền đổi quyết định.",
      ),
    ],
    check: [
      t(
        "What does an approval with an unsatisfied condition permit immediately?",
        "Duyệt có điều kiện nhưng điều kiện chưa đạt thì được làm gì ngay?",
      ),
      t(
        "Only what the decision explicitly permits; do not make the conditional release effective.",
        "Chỉ phần quyết định cho phép rõ; chưa cho bản có điều kiện có hiệu lực.",
      ),
      t(
        "Deploy the full change now because a signature exists.",
        "Triển khai toàn bộ ngay vì có chữ ký.",
      ),
      t(
        "Erase the old version and wait for users to report problems.",
        "Xóa bản cũ rồi chờ người dùng báo lỗi.",
      ),
    ],
  }),
];
