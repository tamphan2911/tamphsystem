import { baLesson, t } from "./model";

export const planningDecisions = [
  baLesson({
    key: "plan-reversible-work-while-a-binding-decision-is-open",
    title: t(
      "Keep useful work moving without pre-empting approval",
      "Tiếp tục việc có ích mà không làm thay quyết định phê duyệt",
    ),
    minutes: 27,
    concept: t(
      "A reversible activity can be stopped or discarded with limited cost and no lasting effect on the people served. A binding action creates a commitment, changes rights, or makes reversal expensive. Waiting for a decision need not stop the whole plan, but continuing work does not authorize a choice the owner has yet to make.",
      "Việc có thể quay lại là việc có thể dừng hoặc bỏ với chi phí thấp, không để lại tác động lâu dài cho người dùng. Việc có tính ràng buộc tạo cam kết, đổi quyền lợi hoặc rất tốn kém nếu phải đảo ngược. Chờ quyết định không nhất thiết phải dừng cả kế hoạch, nhưng làm tiếp không có nghĩa là được chọn thay người có thẩm quyền.",
    ),
    method: t(
      "List what each possible decision would invalidate. Prioritize outputs reusable in more than one outcome. Put a cap on speculative effort and identify the point at which real users, data or money would be affected. Suspend actions past that point unless the proper decision is recorded.",
      "Liệt kê mỗi quyết định có thể làm phần việc nào mất giá trị. Ưu tiên đầu ra dùng được cho nhiều phương án. Đặt trần công cho việc làm trước theo giả định và chỉ rõ từ bước nào có tác động đến người dùng, dữ liệu hoặc tiền thật. Không làm qua mốc đó khi chưa có quyết định đúng thẩm quyền.",
    ),
    worked: t(
      "Finance has not approved whether proof must arrive at intake or before payment. The analyst can draft common terms and create two miniature synthetic flows in an agreed three-hour envelope. They cannot tell applicants that a new rule is in force, or configure live claims to reject early. If the owner chooses proof before payment, the rejected branch is discarded; the common definition and test records remain useful.",
      "Tài chính chưa chốt cần chứng từ ngay lúc nhận hay chỉ cần trước khi chi. Trong ba giờ đã thống nhất, người phân tích có thể viết từ ngữ chung và phác hai luồng bằng hồ sơ giả lập. Chưa được thông báo cho người nộp rằng quy tắc mới đã có hiệu lực, cũng không được chỉnh luồng thật để từ chối sớm. Nếu người phụ trách chọn chứng từ trước lúc chi, bỏ nhánh còn lại nhưng giữ định nghĩa chung và hồ sơ thử.",
    ),
    variation: t(
      "An activity can appear reversible in software but not in the service: an incorrect eligibility notice can cause users to leave even if the switch is later turned off. Evaluate what the user would experience, not only whether it is easy to undo the configuration.",
      "Có việc dễ tắt trong phần mềm nhưng khó sửa hậu quả ngoài đời: một thông báo sai về điều kiện có thể khiến người dùng bỏ cuộc dù sau đó đã tắt chức năng. Hãy xét điều người dùng gặp phải, không chỉ xem có dễ trả cấu hình về cũ không.",
    ),
    practice: [
      t(
        "The board has not approved a fee waiver. Classify drafting two sample receipts, updating the live fee, and reviewing anonymized prior cases. State a boundary for early work.",
        "Hội đồng chưa duyệt miễn phí. Hãy xếp loại việc soạn hai mẫu biên nhận, sửa mức phí thật và xem hồ sơ cũ đã bỏ thông tin nhận diện. Nêu giới hạn cho việc làm trước.",
      ),
      t(
        "Prepare sample receipts and review permitted anonymized cases within a fixed effort budget. Do not change the live fee or communicate eligibility until the authorized decision is recorded.",
        "Có thể soạn mẫu và xem hồ sơ đã được phép sử dụng trong trần giờ đã chốt. Chưa sửa mức phí thật hay thông báo điều kiện miễn khi chưa có quyết định có thẩm quyền.",
      ),
    ],
    check: [
      t(
        "Which activity is usually reusable while the approval rule is undecided?",
        "Khi quy tắc duyệt chưa chốt, việc nào thường vẫn dùng lại được?",
      ),
      t(
        "Drafting common terms and synthetic cases.",
        "Soạn từ ngữ chung và ca giả lập.",
      ),
      t(
        "Changing live decisions for current users.",
        "Đổi quyết định thật của người dùng hiện tại.",
      ),
      t(
        "Promising one option to external partners.",
        "Cam kết một phương án với đối tác bên ngoài.",
      ),
    ],
  }),
  baLesson({
    key: "qualify-a-fallback-source-before-the-review",
    title: t(
      "Define what a substitute evidence source must prove",
      "Xác định nguồn thay thế cần chứng minh được gì",
    ),
    minutes: 30,
    concept: t(
      "A contingency source is an agreed alternative when a planned observation, interview or extract is unavailable. It is equivalent only for decisions it supports to an agreed standard. A faster or larger source is not a substitute if it cannot observe the necessary event, population or period.",
      "Nguồn dự phòng là cách lấy bằng chứng đã thống nhất khi không quan sát, phỏng vấn hoặc lấy tệp như dự kiến được. Nó chỉ tương đương với nguồn chính đối với quyết định mà nó đáp ứng đủ tiêu chuẩn đã chốt. Có nhanh hơn hay nhiều dòng hơn cũng không thay thế được nếu thiếu đúng sự kiện, nhóm hồ sơ hoặc thời kỳ cần xem.",
    ),
    method: t(
      "Before the cutoff, define the minimum required observations and the intended decision. For each backup, compare cohort, event, date and authority to use it. Specify who can accept the substitute and which findings must stay provisional. If the candidate misses a mandatory criterion, preserve the gap instead of relabeling it as proof.",
      "Trước hạn gửi, ghi rõ điều phải quan sát tối thiểu và quyết định cần ra. Với mỗi nguồn thay thế, so nhóm hồ sơ, sự kiện, ngày và quyền sử dụng. Chốt ai được chấp nhận nguồn đó và kết luận nào phải giữ ở mức tạm thời. Nếu thiếu điều bắt buộc, ghi rõ phần thiếu, không đổi nhãn thành bằng chứng đã đủ.",
    ),
    worked: t(
      "A weekday observation was needed to verify receipt timestamps and manual exception routing. The approved backup register contains complete receipt times for the same week, but it does not record the reason for rerouting. The owner accepts the backup for estimating receipt volume by hour, not for closing the manual-routing requirement. Keep the analysis of volume on schedule and carry the exception decision to the next authorized review.",
      "Đợt quan sát trong tuần nhằm xác minh giờ nhận và cách chuyển thủ công khi có ngoại lệ. Sổ dự phòng được phép dùng có đủ giờ nhận của đúng tuần nhưng không ghi lý do đổi luồng. Người phụ trách chấp nhận sổ để tính lượng hồ sơ theo giờ, không dùng để chốt yêu cầu chuyển ngoại lệ. Vẫn làm đúng lịch phần lượng hồ sơ, còn quyết định về ngoại lệ chuyển sang buổi duyệt có thẩm quyền kế tiếp.",
    ),
    variation: t(
      "A smaller backup may be sufficient for a specific decision if it includes every affected condition and reliable identifiers. A much larger sample from a different channel may be less useful even when it is easy to obtain.",
      "Nguồn dự phòng ít dòng vẫn có thể đủ cho một quyết định cụ thể nếu có mọi điều kiện liên quan và mã đáng tin cậy. Một tập lớn lấy từ kênh khác có thể kém hữu ích dù dễ xin hơn.",
    ),
    practice: [
      t(
        "A workshop to confirm authority is canceled. An approved policy names the approving role, but does not show which backup is authorized during absence. Is the policy enough to approve the after-hours process?",
        "Buổi làm việc để xác nhận thẩm quyền bị hủy. Quy định đã duyệt nêu vai trò chính nhưng không nói ai được thay khi vắng. Đủ để chốt quy trình ngoài giờ không?",
      ),
      t(
        "It confirms the normal authority only. Ask the policy owner for authorized backup rules and do not approve the after-hours route on evidence that omits the required substitute.",
        "Nguồn này chỉ xác nhận quyền trong giờ thường. Hỏi người phụ trách về quyền thay thế và chưa duyệt luồng ngoài giờ khi căn cứ còn thiếu phần đó.",
      ),
    ],
    check: [
      t(
        "What makes a fallback source equivalent?",
        "Điều gì giúp nguồn dự phòng thay được nguồn chính?",
      ),
      t(
        "It supports the same decision against agreed evidence criteria.",
        "Nó đủ căn cứ cho cùng quyết định theo tiêu chí đã thống nhất.",
      ),
      t(
        "It is larger regardless of who or what it measures.",
        "Nó nhiều dòng hơn, không cần biết đếm ai hay đếm gì.",
      ),
      t(
        "It arrived before the analyst opened the main file.",
        "Nó đến trước lúc người phân tích mở tệp chính.",
      ),
    ],
  }),
];
