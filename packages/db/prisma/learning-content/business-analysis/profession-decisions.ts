import { baLesson, chapter, t } from "./model";

export const professionDecisions = [
  baLesson({
    key: "write-a-problem-statement-without-asserting-a-cause",
    title: t(
      "Write a problem statement that evidence can refine",
      "Viết phát biểu vấn đề mà bằng chứng có thể làm rõ",
    ),
    minutes: 28,
    concept: t(
      "A problem statement names a gap between current and desired behavior for an affected group and period. A symptom is observable; a cause explains why it occurs. Do not write a proposed cause or product into the statement until the evidence warrants it. Too broad a problem cannot guide the next investigation; too narrow a statement can prevent useful alternatives.",
      "Phát biểu vấn đề nêu khoảng cách giữa thực tế và kết quả mong muốn cho một nhóm người trong một thời kỳ. Dấu hiệu là điều quan sát được; nguyên nhân giải thích vì sao có dấu hiệu đó. Đừng ghi nguyên nhân phỏng đoán hoặc sản phẩm định mua thành vấn đề khi chưa đủ căn cứ. Viết quá rộng thì không biết cần kiểm gì; quá hẹp thì dễ bỏ sót cách giải quyết tốt.",
    ),
    method: t(
      "Name the affected users, measured behavior, known period and consequence. Then document candidate explanations on separate lines, with one feasible check for each. If the count or target is not reliable, label it provisional or leave it open rather than inventing a baseline.",
      "Ghi ai bị ảnh hưởng, hành vi đã đo, khoảng thời gian đã biết và hệ quả. Tách từng cách giải thích có thể đúng thành dòng riêng, kèm một cách kiểm tra khả thi. Nếu chưa chắc số đếm hay mục tiêu, đánh dấu tạm thời hoặc ghi chưa biết, không tự đặt số mốc.",
    ),
    reading: chapter(
      4,
      "Situation investigation and problem analysis",
      t(
        "Use the separation between explaining the present problem and selecting a solution.",
        "Đọc để phân biệt tìm hiểu vấn đề đang có với chọn giải pháp.",
      ),
      [
        42,
        "Analyze Current State",
        t(
          "Look for the evidence about the present setting that should precede option comparison.",
          "Tìm bằng chứng về hiện trạng cần có trước khi so phương án.",
        ),
      ],
    ),
    worked: t(
      "At River, 18 of 60 eligible claims with two complete working days of follow-up generated a repeat inquiry in the first week. Each inquiry creates work for the intake team and delays the claimant's next decision. Two potential causes are late acknowledgement and unclear wording. Match receipt and notice events for the first; interview claimants using examples for the second. ‘Buy a new portal’ is not part of the problem statement.",
      "Tuần đầu tại River, 18 trên 60 hồ sơ đủ điều kiện và được theo dõi trọn hai ngày làm việc có phát sinh hỏi lại. Việc hỏi lại tốn thêm công tiếp nhận và làm người nộp chậm quyết định bước tiếp theo. Hai nguyên nhân có thể là báo đã nhận quá chậm hoặc lời báo khó hiểu. Đối chiếu mốc nhận với mốc gửi để kiểm nguyên nhân đầu; hỏi người nộp dựa trên thông báo mẫu để kiểm nguyên nhân sau. ‘Mua cổng mới’ không phải nội dung phát biểu vấn đề.",
    ),
    variation: t(
      "If follow-up is incomplete for a second channel, describe that gap without pooling the channel into the main rate. The problem statement can retain a focused claim and an explicit unanswered question.",
      "Nếu kênh thứ hai chưa được theo dõi đủ, nêu rõ chỗ thiếu thay vì gộp kênh đó vào tỷ lệ chính. Phát biểu vẫn có thể nêu kết quả ở phạm vi hẹp và ghi câu còn chưa trả lời.",
    ),
    practice: [
      t(
        "Rewrite ‘The obsolete portal makes every applicant come back’ using only the observation that 7 of 20 observed evening applicants returned within a week.",
        "Viết lại ‘Cổng lỗi thời khiến ai nộp cũng phải quay lại’ khi bằng chứng duy nhất là 7 trong 20 người được quan sát ở ca tối quay lại trong một tuần.",
      ),
      t(
        "Seven of 20 observed evening applicants returned within a week. Verify why they returned and whether the same pattern occurs in other shifts before attributing it to the portal.",
        "Bảy trong 20 người được quan sát ở ca tối quay lại trong một tuần. Cần xác minh lý do quay lại và xem ca khác có hiện tượng tương tự không trước khi quy cho cổng.",
      ),
    ],
    check: [
      t(
        "Which statement keeps observation and cause separate?",
        "Câu nào tách quan sát khỏi nguyên nhân?",
      ),
      t(
        "Seven people returned; the reason is not yet known.",
        "Bảy người quay lại; chưa rõ vì sao.",
      ),
      t(
        "Seven people returned because the interface is obsolete.",
        "Bảy người quay lại vì giao diện lỗi thời.",
      ),
      t(
        "A new portal will eliminate all returns.",
        "Cổng mới sẽ không còn ai quay lại.",
      ),
    ],
  }),
  baLesson({
    key: "set-a-guardrail-owned-by-someone-who-can-act",
    title: t(
      "Turn a serious risk into a measurable safeguard",
      "Biến rủi ro nghiêm trọng thành điều kiện kiểm được",
    ),
    minutes: 29,
    concept: t(
      "A success measure tells whether the intended outcome improves. A guardrail specifies a harm that must not exceed an agreed limit while pursuing that improvement. A guardrail is useful only when the team can measure it and somebody can act on a breach. Rare but serious events may require an absolute limit rather than a cohort average.",
      "Chỉ số thành công cho biết kết quả mong muốn có tốt lên không. Điều kiện bảo vệ đặt giới hạn cho tác hại có thể phát sinh khi theo đuổi cải thiện đó. Điều kiện chỉ hữu ích nếu đo được và có người được quyền xử lý khi vi phạm. Sự cố hiếm nhưng nghiêm trọng có thể cần giới hạn tuyệt đối thay vì lấy trung bình.",
    ),
    method: t(
      "Name the unwanted event, measurement window, valid denominator if needed and maximum allowed value. Decide what happens when records are missing. Assign an owner, a review cadence and a concrete response to a breach. Keep the guardrail separate from any weighted success score.",
      "Ghi sự cố không được phép, khoảng theo dõi, mẫu số hợp lệ nếu cần và giới hạn tối đa. Chốt cách xử lý khi thiếu bản ghi. Giao người phụ trách, lịch kiểm và hành động cụ thể nếu vi phạm. Không gộp điều kiện bảo vệ vào điểm thành công có trọng số.",
    ),
    worked: t(
      "The River pilot aims to reduce repeat inquiries. The owner separately sets a limit of zero releases without a recorded independent check. Of 65 releases, 64 have usable records and one record is missing. Do not report zero violations from 64 cases as proof of all 65. Hold further pilot releases under the agreed rule while the owner reconciles the missing case. If another metric improves, it does not override the hold.",
      "Đợt thử River nhằm giảm hỏi lại. Người phụ trách đặt điều kiện riêng: không được chuyển hồ sơ khi chưa ghi bước kiểm độc lập. Trong 65 hồ sơ đã chuyển, 64 có bản ghi sử dụng được và một hồ sơ bị thiếu. Không lấy kết quả không thấy vi phạm ở 64 hồ sơ để khẳng định cả 65 đều đạt. Tạm dừng các lượt chuyển tiếp theo theo quy tắc đã chốt, để người có quyền đối chiếu hồ sơ thiếu. Chỉ số khác tốt lên cũng không hủy được việc tạm dừng.",
    ),
    variation: t(
      "A school can tolerate a small increase in average intake time but forbid disclosure of bank data. That is not inconsistent: it reflects the different severity and reversibility of the outcomes.",
      "Có thể chấp nhận thời gian nhận hồ sơ trung bình tăng nhẹ nhưng cấm lộ dữ liệu ngân hàng. Hai điều đó không mâu thuẫn: mức nghiêm trọng và khả năng khắc phục của hai hậu quả khác nhau.",
    ),
    practice: [
      t(
        "A faster queue risks sending payment twice. Write one success measure, one independent guardrail, and an action when its data is missing.",
        "Hàng chờ nhanh hơn có thể gây chi hai lần. Viết một chỉ số thành công, một điều kiện bảo vệ riêng và cách xử lý khi thiếu dữ liệu kiểm.",
      ),
      t(
        "Measure comparable waiting times. Set zero confirmed duplicate payments for each observation window, give Finance a pause authority, and reconcile missing payout records instead of counting them as safe.",
        "Đo thời gian chờ trên nhóm tương đương. Yêu cầu không có khoản chi trùng đã xác nhận trong kỳ kiểm, giao tài chính quyền dừng và đối chiếu bản ghi chi bị thiếu thay vì coi là an toàn.",
      ),
    ],
    check: [
      t(
        "A mandatory safeguard fails, but the average service time improves. Which action is sound?",
        "Điều kiện bắt buộc bị vi phạm nhưng thời gian phục vụ bình quân tốt lên. Nên làm gì?",
      ),
      t(
        "Apply the agreed response to the safeguard failure.",
        "Thực hiện cách xử lý vi phạm đã chốt.",
      ),
      t(
        "Average the two results and release if the resulting score passes.",
        "Lấy trung bình hai kết quả rồi phát hành nếu đủ điểm.",
      ),
      t(
        "Remove the safeguard from the report.",
        "Bỏ điều kiện bảo vệ khỏi báo cáo.",
      ),
    ],
  }),
  baLesson({
    key: "set-an-evidence-threshold-proportionate-to-a-decision",
    title: t(
      "Match the strength of evidence to the decision's consequences",
      "Chọn mức bằng chứng phù hợp với hậu quả của quyết định",
    ),
    minutes: 30,
    concept: t(
      "An evidence threshold is what must be known before responsibly taking a decision. It depends on the cost of error, how hard the decision is to reverse, and who is affected. Weak evidence can justify a carefully bounded investigation. The same evidence may not justify restricting access or spending money irreversibly.",
      "Ngưỡng bằng chứng là những gì phải biết trước khi ra một quyết định có trách nhiệm. Ngưỡng phụ thuộc vào thiệt hại nếu quyết sai, độ khó khi quay lại và người chịu ảnh hưởng. Bằng chứng còn yếu có thể đủ để xin thử trong phạm vi nhỏ, nhưng chưa đủ để thu hẹp quyền tiếp cận hay chi khoản không thể lấy lại.",
    ),
    method: t(
      "State the exact decision and reversible alternatives. Name material gaps, the consequence of guessing wrong and which source could reduce uncertainty. Use a decision register to separate observation, recommendation and approval. If evidence is incomplete, reduce the commitment or state the condition for a later review.",
      "Ghi đúng việc cần chốt và các phương án có thể quay lại. Chỉ rõ chỗ thiếu quan trọng, hậu quả của đoán sai và nguồn nào giúp bớt chưa chắc. Dùng sổ quyết định để tách điều quan sát, đề xuất và việc đã duyệt. Nếu bằng chứng chưa đủ, giảm mức cam kết hoặc đặt điều kiện để xem lại.",
    ),
    worked: t(
      "A handful of River users says status labels are confusing. This supports spending one afternoon on a paper comprehension trial. It does not support closing the staffed counter: that would remove access, and the sample includes no people who cannot use the online form. For closure, require evidence from affected users, a working alternative, and an explicit decision by the service authority.",
      "Vài người dùng River nói nhãn trạng thái khó hiểu. Thông tin đó đủ để dành một buổi thử đọc hiểu bằng mẫu giấy. Chưa đủ để đóng quầy có nhân viên: đóng quầy sẽ làm mất một cách nộp hồ sơ, còn mẫu chưa có người không dùng được biểu mẫu trực tuyến. Muốn đóng quầy, cần ý kiến người chịu ảnh hưởng, phương án thay thế đã kiểm và quyết định rõ từ người có quyền.",
    ),
    variation: t(
      "A single confirmed serious exposure may justify pausing a pilot even when prevalence is unknown. Do not confuse evidence needed to stop a credible harm with evidence needed to estimate its frequency.",
      "Một ca lộ thông tin nghiêm trọng đã xác nhận có thể đủ để dừng đợt thử, dù chưa biết xảy ra phổ biến đến đâu. Đừng nhầm bằng chứng để ngăn một hậu quả có thật với bằng chứng để ước lượng tần suất.",
    ),
    practice: [
      t(
        "Two staff members predict many unpaid claims will be lost if a backlog is migrated. What could you authorize now without accepting their predicted loss rate as fact?",
        "Hai nhân viên dự đoán nhiều hồ sơ chưa chi sẽ bị mất khi chuyển dữ liệu tồn. Có thể cho làm gì ngay mà không coi tỷ lệ mất họ dự đoán là sự thật?",
      ),
      t(
        "Authorize a controlled rehearsal with synthetic or authorized copies and reconcile IDs against the original list. Do not authorize migration or publish a loss rate before measuring the outcome.",
        "Cho diễn tập có kiểm soát bằng hồ sơ giả lập hoặc bản được phép dùng, rồi đối chiếu mã với danh sách gốc. Chưa cho chuyển dữ liệu thật và chưa công bố tỷ lệ mất trước khi đo.",
      ),
    ],
    check: [
      t(
        "What distinguishes evidence for a paper trial from evidence for closing a staffed channel?",
        "Điều gì khác nhau giữa căn cứ cho thử mẫu giấy và căn cứ để đóng một kênh có nhân viên?",
      ),
      t(
        "The closure is harder to reverse and can remove access, so it needs stronger evidence and authority.",
        "Đóng kênh khó đảo ngược và có thể làm mất cách tiếp cận, nên cần căn cứ mạnh hơn và đúng thẩm quyền.",
      ),
      t(
        "The more consequential decision needs fewer checks.",
        "Quyết định hậu quả lớn cần ít kiểm tra hơn.",
      ),
      t(
        "The same favorable anecdote always supports both.",
        "Một lời kể thuận lợi luôn đủ cho cả hai việc.",
      ),
    ],
  }),
];
