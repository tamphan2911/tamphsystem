import { t } from "./model";

export const planningFeedback: Readonly<Record<string, ReturnType<typeof t>>> =
  {
    "decompose-analysis-work-by-verifiable-output": t(
      "The package produces an artifact someone can inspect: a rule table checked against three exception cases. A task named only for an activity, such as holding a meeting, does not say what evidence will show it is done.",
      "Gói công việc tạo ra thứ có thể kiểm tra: bảng quy tắc đã đối chiếu với ba tình huống ngoại lệ. Nếu chỉ ghi hoạt động như tổ chức họp, chưa biết dựa vào đâu để xác nhận đã xong.",
    ),
    "plan-evidence-checkpoints-around-delivery-style": t(
      "An iteration revisits and improves work. An increment adds a usable part of the solution. A label can be revised during a cycle without producing a new release or a delivered increment.",
      "Một vòng lặp là dịp xem lại và cải tiến công việc. Phần bàn giao tăng thêm là một phần chức năng dùng được. Sửa nhãn trong một vòng không nhất thiết tạo ra bản phát hành hay phần chức năng mới đã bàn giao.",
    ),
    "allocate-analysis-work-and-approval": t(
      "The analyst can write and explain the rule but that does not confer authority to approve it. Identify the role named in the approval arrangement and record which version that role approved.",
      "Người phân tích có thể soạn và giải thích quy tắc, nhưng như vậy chưa có quyền duyệt. Xác định vai trò được giao quyền theo quy trình và ghi rõ người đó duyệt phiên bản nào.",
    ),
    "plan-access-to-evidence-from-all-operating-shifts": t(
      "The manager's account is a source, but it is not the same as observing the evening shift or hearing from its operators. Record what the manager knows and leave a specific gap for direct evening evidence.",
      "Lời kể của quản lý là một nguồn, nhưng không thay được việc quan sát ca tối hay hỏi người trực tiếp làm ca đó. Ghi những gì quản lý biết và ghi riêng phần bằng chứng trực tiếp từ ca tối còn thiếu.",
    ),
    "choose-analysis-artifacts-and-review-depth": t(
      "A requirement that is costly to get wrong or hard to undo needs stronger review. Document length or the number of meetings does not tell you which decision deserves the closer check.",
      "Yêu cầu mà làm sai sẽ gây hậu quả lớn hoặc khó sửa lại thì cần kiểm tra kỹ hơn. Tài liệu dài hay họp nhiều không cho biết quyết định nào cần xem xét sâu.",
    ),
    "estimate-effort-from-preparation-through-rework": t(
      "The interview takes 1.5 hours on the clock. Both analysts are occupied for that entire period, so the effort is 2 × 1.5 = 3 person-hours, before any preparation or later write-up.",
      "Buổi phỏng vấn kéo dài 1,5 giờ. Cả hai người phân tích đều tham gia suốt buổi, nên tổng công là 2 × 1,5 = 3 giờ-người, chưa tính chuẩn bị hay viết lại kết quả sau đó.",
    ),
    "trace-schedule-dependencies-and-approval-windows": t(
      "The first input does not make a decision ready when both are required. Find when the second becomes available, then look for the next slot with someone authorized to approve. The later date alone does not guarantee immediate sign-off.",
      "Khi cần cả hai đầu vào, có đầu vào thứ nhất chưa đủ điều kiện quyết định. Xác định lúc có đầu vào còn lại, rồi tìm khung giờ tiếp theo của người có quyền duyệt. Có đủ tài liệu chưa chắc được duyệt ngay.",
    ),
    "re-estimate-when-evidence-changes-the-work": t(
      "The new work predicts a change only if someone approves it. Keep the published forecast for approved scope and show the estimate with the proposed package separately. Readers can then see the possible impact without mistaking it for a commitment.",
      "Công việc mới chỉ làm đổi kế hoạch nếu được duyệt. Giữ dự báo theo phạm vi đã duyệt và trình bày riêng ước tính nếu nhận thêm gói đề xuất. Người đọc thấy được tác động có thể có mà không nhầm là đã cam kết.",
    ),
    "level-a-plan-with-a-shared-specialist": t(
      "The two tasks cannot use the same person's time simultaneously, but neither must wait for the other's output. Resolve the capacity conflict by choosing an order or assigning another qualified person; do not invent a technical dependency.",
      "Hai việc không thể dùng cùng giờ công của một người, nhưng không việc nào cần kết quả của việc kia. Xử lý bằng cách xếp thứ tự hoặc bố trí người khác đủ năng lực, không coi là phụ thuộc đầu ra khi thực tế không có.",
    ),
    "protect-an-approval-slot-with-evidence-cutoffs": t(
      "The packet must be ready by the submission cutoff so reviewers can use it at the meeting. A packet finished before the meeting but after the cutoff can still miss the slot.",
      "Hồ sơ phải sẵn sàng trước hạn nộp để người duyệt có thể dùng trong cuộc họp. Làm xong trước giờ họp nhưng sau hạn nộp vẫn có thể lỡ lượt duyệt.",
    ),
    "measure-analysis-quality-not-just-activity": t(
      "A link only establishes traceability if it resolves to the evidence for this requirement and the relevant version. Counting links or reviewed items does not show whether a reviewer can reconstruct the decision.",
      "Đường dẫn chỉ giúp truy vết nếu dẫn tới đúng bằng chứng và đúng phiên bản của yêu cầu đang xét. Đếm liên kết hay số mục đã xem không cho biết người duyệt có lần lại được căn cứ quyết định hay không.",
    ),
    "plan-reversible-work-while-a-binding-decision-is-open": t(
      "Common terms and synthetic cases help compare the options regardless of which rule is chosen. Work that assumes the unresolved approval rule may need to be redone or may commit the team too early.",
      "Thuật ngữ chung và tình huống giả định vẫn dùng được để so các phương án dù chọn quy tắc nào. Nếu làm theo một quy tắc chưa được duyệt, nhóm có thể phải làm lại hoặc cam kết quá sớm.",
    ),
    "qualify-a-fallback-source-before-the-review": t(
      "A backup source is equivalent only if it can answer the same decision question at the agreed standard, such as covering the right shifts and dates. Being available sooner or looking similar does not establish equivalence.",
      "Nguồn thay thế chỉ tương đương nếu trả lời được cùng câu hỏi theo tiêu chuẩn đã thống nhất, chẳng hạn đủ các ca và ngày cần xét. Có sớm hơn hay trông giống nguồn cũ chưa chứng minh thay được.",
    ),
    "use-calibrated-review-samples-without-dropping-critical-checks": t(
      "Sampling can allocate scarce review time, but it does not waive an agreed mandatory check. Raise the schedule or capacity problem with the decision owner rather than approving on incomplete evidence.",
      "Lấy mẫu giúp phân bổ thời gian xét duyệt có hạn, nhưng không bỏ được bước đã thống nhất là bắt buộc. Báo vấn đề về lịch hoặc người làm cho người có quyền quyết, thay vì duyệt khi chưa đủ bằng chứng.",
    ),
    "plan-who-owns-evidence-after-a-handoff": t(
      "A file sent is not necessarily a handover completed. The authorized recipient must be able to find and use the right evidence and acknowledge who is responsible for the next action.",
      "Gửi tệp chưa chắc đã bàn giao xong. Người có quyền nhận phải tìm và dùng được đúng bằng chứng, đồng thời xác nhận trách nhiệm thực hiện bước tiếp theo.",
    ),
    "plan-a-deferral-with-an-owner-evidence-and-trigger": t(
      "A deferral changes when a decision will be made, not whether it matters. Record who owns it, what observable event reopens it, and how dependent work will be handled while it stays open.",
      "Hoãn nghĩa là chưa quyết lúc này, không phải yêu cầu hết quan trọng. Ghi ai phụ trách, sự kiện nào sẽ đưa yêu cầu ra xét lại và xử lý công việc phụ thuộc ra sao trong lúc chờ.",
    ),
    "secure-and-version-planning-evidence": t(
      "The stable ID identifies the requirement; the version identifies the wording actually reviewed. A link to the latest editable draft can change after approval and no longer show what the reviewer decided.",
      "Mã cố định cho biết yêu cầu nào, còn phiên bản cho biết nội dung nào thực sự được duyệt. Liên kết tới bản nháp mới nhất có thể đổi sau đó, không còn cho thấy người duyệt đã quyết trên nội dung nào.",
    ),
    "rehearse-the-requirements-work-plan": t(
      "The day-3 slot is useful only if G is ready before the review cutoff and the authorized approver is available. Finishing a different package earlier or asking someone without authority does not repair either condition.",
      "Khung duyệt ngày 3 chỉ dùng được nếu G sẵn sàng trước hạn gửi và đúng người có thẩm quyền có thể duyệt. Làm sớm một gói khác hoặc nhờ người không có quyền không giải quyết được hai điều kiện đó.",
    ),
  };
