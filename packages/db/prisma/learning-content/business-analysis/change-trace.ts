import { baLesson, chapter, t } from "./model";

export const changeTrace = [
  baLesson({
    key: "trace-requirements-in-both-directions",
    title: t(
      "Follow a requirement from need to test and back",
      "Lần theo yêu cầu từ nhu cầu đến kiểm thử và ngược lại",
    ),
    minutes: 28,
    concept: t(
      "Traceability links artifacts with a reason, such as supported by, realised by, or verified by. Backward tracing checks whether a requirement has a justified source; forward tracing finds designs, implementation and checks affected by it. Trace links often form a network: one goal can lead to multiple requirements and one test can address multiple rules.",
      "Truy vết nối các đầu mục bằng quan hệ rõ, chẳng hạn dựa vào, được thực hiện bởi hoặc được kiểm bằng. Lần ngược để biết yêu cầu có căn cứ nào; lần xuôi để tìm thiết kế, phần triển khai và ca kiểm chịu ảnh hưởng. Các liên kết thường thành mạng: một mục tiêu dẫn tới nhiều yêu cầu, một ca kiểm có thể chạm nhiều quy tắc.",
    ),
    method: t(
      "Keep identifiers stable and give links a type. Trace from the requested change back to its evidence and forward to acceptance scenarios. Inspect proposed and effective versions separately. Flag a missing link as a gap to verify rather than immediately deleting the artifact.",
      "Giữ mã ổn định và ghi loại quan hệ. Từ yêu cầu đổi, lần ngược về bằng chứng và lần xuôi tới các ca chấp nhận. Xem riêng bản đề nghị và bản đang có hiệu lực. Thấy thiếu liên kết thì đánh dấu để kiểm, không tự xóa mục.",
    ),
    reading: chapter(
      12,
      "Managing requirements",
      t(
        "Follow the impact of REQ-8 in both directions.",
        "Lần tác động của REQ-8 theo cả hai chiều.",
      ),
      [
        37,
        "Trace Requirements and Designs",
        t(
          "Distinguish upstream justification from downstream verification.",
          "Phân biệt căn cứ phía trước với kiểm chứng ở phía sau.",
        ),
      ],
    ),
    worked: t(
      "| ID | Item | Linked reason |\n| --- | --- | --- |\n| NEED-2 | Claimant needs to know the disposition | Supported by inquiry audit OBS-5 |\n| REQ-8 | Include the original claim ID in the decision notice | Addresses NEED-2 |\n| DES-4 | Notice template with a case-reference field | Realises REQ-8 |\n| TEST-9 | A notice references the original ID after resubmission | Verifies REQ-8 |\n\nIf REQ-8 changes to reference the most recent attachment instead, check NEED-2 and OBS-5 before agreeing. Downstream, DES-4 and TEST-9 are candidates for review; do not assume all notice requirements changed.",
      "| Mã | Nội dung | Lý do liên kết |\n| --- | --- | --- |\n| NEED-2 | Người nộp cần biết kết quả hồ sơ | Có căn cứ từ đối chiếu lượt hỏi OBS-5 |\n| REQ-8 | Thông báo quyết định phải có mã hồ sơ gốc | Đáp ứng NEED-2 |\n| DES-4 | Mẫu thông báo có trường tham chiếu hồ sơ | Thực hiện REQ-8 |\n| TEST-9 | Nộp lại vẫn gửi thông báo bằng mã gốc | Kiểm REQ-8 |\n\nNếu muốn đổi REQ-8 sang tham chiếu tệp gần nhất, kiểm lại NEED-2 và OBS-5 trước khi đồng ý. Ở phía sau, DES-4 và TEST-9 cần xem; không mặc định mọi yêu cầu về thông báo đều đổi.",
    ),
    variation: t(
      "A rule with no link to a test may already be covered under a poorly named check. Confirm coverage or add a missing test. The gap is real even if you later discover the implementation is correct.",
      "Quy tắc không thấy nối với ca kiểm có thể đã được kiểm nhưng đặt tên không rõ. Xác nhận lại phạm vi kiểm hoặc bổ sung ca thiếu. Liên kết chưa có vẫn là điểm cần sửa dù sau đó thấy phần triển khai đúng.",
    ),
    practice: [
      t(
        "REQ-31 limits who can order a manual retry. It supports NEED-9, is implemented by ROLE-MAP-5, and has no test link. Identify the backward reference, two downstream checks and a record repair.",
        "REQ-31 giới hạn ai được yêu cầu gửi lại thủ công. Yêu cầu đáp ứng NEED-9, thực hiện qua ROLE-MAP-5 và chưa có liên kết kiểm. Nêu tham chiếu ngược, hai kiểm tra phía sau và một việc sửa bản ghi.",
      ),
      t(
        "Confirm NEED-9 justifies the limit. Inspect ROLE-MAP-5 and run authorised and unauthorised retry scenarios. Link the scenarios to the correct requirement revision and keep the results in the review record.",
        "Xác nhận NEED-9 làm căn cứ cho giới hạn. Kiểm ROLE-MAP-5 và thử cả người được quyền lẫn không được quyền gửi lại. Nối hai ca vào đúng bản yêu cầu rồi lưu kết quả kiểm.",
      ),
    ],
    check: [
      t(
        "Which trace answers 'Which check will need to be reviewed if this rule changes?'",
        "Đường truy nào trả lời ‘Đổi quy tắc này thì cần xem lại ca kiểm nào?’",
      ),
      t(
        "Forward from requirement to the relevant acceptance scenario.",
        "Lần xuôi từ yêu cầu đến ca chấp nhận liên quan.",
      ),
      t(
        "Backward from the requirement to the original proposal only.",
        "Chỉ lần ngược từ yêu cầu về đề xuất gốc.",
      ),
      t(
        "No trace, because all checks must always be replaced.",
        "Không cần truy vì luôn phải thay mọi ca kiểm.",
      ),
    ],
  }),
  baLesson({
    key: "separate-latest-preference-from-mandatory-priority",
    title: t(
      "Prioritize requirements with constraints and dependencies visible",
      "Xếp ưu tiên khi đã thấy ràng buộc và phụ thuộc",
    ),
    minutes: 26,
    concept: t(
      "Priority ranks work in a stated context and horizon, not a permanent judgment of its worth. Mandatory requirements need a documented basis such as a service control or binding commitment. A prerequisite may move earlier because a higher-value output cannot be delivered without it. Popularity and recency alone do not establish priority.",
      "Ưu tiên là thứ tự làm trong bối cảnh và thời hạn nhất định, không phải đánh giá giá trị vĩnh viễn. Mục bắt buộc cần căn cứ như điều kiện kiểm dịch vụ hay cam kết có hiệu lực. Một đầu vào có thể phải làm sớm vì thiếu nó thì đầu ra quan trọng hơn không thực hiện được. Nhiều người thích hoặc mới đề nghị chưa đủ làm căn cứ.",
    ),
    method: t(
      "Confirm the release goal and time box, then screen mandatory items and dependencies. Compare optional rows by value, cost and risk in the same window. Ask the accountable owner to adjudicate conflicts and document deferred work and review triggers.",
      "Chốt mục tiêu đợt phát hành và khung thời gian; xác định mục bắt buộc và phụ thuộc trước. So việc tùy chọn về giá trị, công và rủi ro trong cùng kỳ. Khi bất đồng, để người chịu trách nhiệm chốt; ghi mục hoãn và điều kiện xem lại.",
    ),
    reading: chapter(
      12,
      "Managing requirements",
      t(
        "Check what would justify reordering the next release.",
        "Xem điều gì đủ căn cứ đổi thứ tự bản kế tiếp.",
      ),
      [
        39,
        "Prioritize Requirements and Designs",
        t(
          "Use value, urgency, dependency and risk as separate inputs.",
          "Xét riêng giá trị, mức gấp, phụ thuộc và rủi ro.",
        ),
      ],
    ),
    worked: t(
      "Four analyst days are available. A mandatory approval audit trail takes three and depends on a claim-ID mapping taking one. Satisfy both in the first release. A sort toggle needs one more day and improves convenience but is not mandatory here. Defer it with a named review date. Ranking by number of user votes would hide that the map is needed for the audit trail.",
      "Có bốn ngày công phân tích. Dấu vết duyệt bắt buộc tốn ba ngày và cần bảng ghép mã hồ sơ tốn một ngày. Làm cả hai trong bản đầu. Nút đổi thứ tự cần thêm một ngày, tiện hơn nhưng không bắt buộc ở đây. Hoãn và ghi ngày xem lại. Xếp theo phiếu người dùng sẽ làm chìm việc phải có bảng ghép mới truy duyệt được.",
    ),
    variation: t(
      "If a sponsor reduces capacity to three days, none of these same assumptions allows the mandatory path to fit. Ask for less release scope, more capacity or a later date. Do not demote the documented control to make the table balance.",
      "Nếu người bảo trợ giảm còn ba ngày, vẫn các giả định đó thì không đủ làm tuyến bắt buộc. Xin giảm phần bàn giao, tăng nguồn lực hoặc dời ngày. Không hạ mức kiểm đã có căn cứ chỉ để bảng vừa công.",
    ),
    practice: [
      t(
        "A one-day release can fix a one-day approval defect, or add a one-day preferred export. The defect violates a mandatory control. Make the priority decision and record what happens to the other item.",
        "Bản phát hành có một ngày công, đủ sửa lỗi duyệt hoặc thêm cách xuất tệp được ưa thích, mỗi việc tốn một ngày. Lỗi vi phạm điều kiện bắt buộc. Chọn việc và ghi phần còn lại.",
      ),
      t(
        "Fix the approval defect and verify the control first. Record export as deferred, with its owner and the next review window. Do not promise both under the same capacity.",
        "Sửa lỗi duyệt và kiểm lại điều kiện trước. Ghi cách xuất tệp là hoãn, có người phụ trách và mốc xem tiếp. Không hứa làm cả hai với cùng số công.",
      ),
    ],
    check: [
      t(
        "Can a low-visible prerequisite be scheduled ahead of an appealing screen if needed for a mandatory control?",
        "Có thể làm trước một đầu vào ít thấy thay vì giao diện được thích, nếu đầu vào cần cho điều kiện bắt buộc không?",
      ),
      t(
        "Yes, record the dependency and priority basis.",
        "Có, ghi phụ thuộc và căn cứ ưu tiên.",
      ),
      t(
        "No, visible features must always go first.",
        "Không, phần nhìn thấy luôn phải trước.",
      ),
      t(
        "Yes, but erase the parent requirement from the backlog.",
        "Có, nhưng xóa yêu cầu phụ thuộc khỏi danh sách.",
      ),
    ],
  }),
];
