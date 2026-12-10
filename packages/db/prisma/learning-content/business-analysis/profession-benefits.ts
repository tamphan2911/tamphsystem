import { baLesson, chapter, t } from "./model";

export const professionBenefits = [
  baLesson({
    key: "map-business-objectives-to-outcomes-and-measures",
    title: t(
      "Trace an objective through outputs to a measurable benefit",
      "Nối mục tiêu với đầu ra và lợi ích đo được",
    ),
    minutes: 28,
    concept: t(
      "An output is something the initiative delivers; an outcome is a change in behavior or condition. A benefit is an outcome valued by a stakeholder. An output count can establish delivery, not realization of a benefit. A benefits map states the assumptions that connect one to the next.",
      "Đầu ra là thứ dự án bàn giao; kết quả là thay đổi trong hành vi hoặc tình trạng thực tế. Lợi ích là kết quả có ích đối với một bên. Đếm đầu ra cho biết đã bàn giao, chưa cho biết lợi ích đã xuất hiện. Sơ đồ lợi ích ghi các giả định nối kết từng bước.",
    ),
    method: t(
      "Start with an objective and identify who benefits. Name an output, the behavior it should enable and the measurable outcome expected. Assign an owner to check the assumption. Keep an independent measure of harms so a benefit in one group does not hide a loss elsewhere.",
      "Bắt đầu từ mục tiêu và xác định ai hưởng lợi. Ghi đầu ra, hành vi mà đầu ra giúp thực hiện và kết quả đo được. Giao một người kiểm giả định nối hai bước. Đo riêng tác hại để lợi ích của nhóm này không che thiệt hại nhóm khác.",
    ),
    reading: chapter(
      4,
      "The strategic context for the BA service",
      t(
        "Explain which service objective a proposed deliverable contributes to.",
        "Giải thích đầu ra đề xuất phục vụ mục tiêu dịch vụ nào.",
      ),
      [
        52,
        "Measure Solution Performance",
        t(
          "Compare the delivery count with evidence of realized benefit.",
          "So số lượng đã bàn giao với bằng chứng lợi ích thật sự xuất hiện.",
        ),
      ],
    ),
    worked: t(
      "River distributes a revised notice to 100 eligible claimants. That count proves distribution under the stated delivery measure. If claimants understand their next action, fewer may repeat an inquiry. Compare two eligible cohorts with identical observation windows: 15 of 50 before and 9 of 50 after (30% and 18%). The 12 percentage-point difference supports a follow-up, but the changed wording is not automatically the cause. Keep a separate check for disclosures or lost access.",
      "River gửi thông báo mới cho 100 người đủ điều kiện. Số đó cho biết đã gửi theo cách đo đã nêu. Nếu hiểu bước tiếp theo, người dùng có thể hỏi lại ít hơn. So hai nhóm đủ điều kiện cùng thời gian theo dõi: trước có 15 trên 50, sau có 9 trên 50 (30% và 18%). Chênh 12 điểm phần trăm là căn cứ để tìm hiểu thêm, chưa chứng minh do câu chữ mới. Vẫn kiểm riêng việc lộ thông tin hoặc mất đường tiếp cận.",
    ),
    variation: t(
      "If an output is used by fewer people than expected, the missing link may be adoption rather than feature quality. Check access and awareness before modifying a feature already useful to its users.",
      "Nếu ít người dùng đầu ra hơn dự kiến, chỗ đứt có thể là chưa tiếp cận hoặc chưa biết có chức năng, không hẳn vì chức năng kém. Kiểm được dùng chưa trước khi sửa điều đang có ích với người sử dụng.",
    ),
    practice: [
      t(
        "A new guide is downloaded 180 times. Define an outcome, a useful measure and an assumption linking the guide to it.",
        "Hướng dẫn mới được tải 180 lượt. Nêu kết quả, chỉ số và giả định nối hướng dẫn với kết quả đó.",
      ),
      t(
        "A relevant outcome is fewer otherwise eligible submissions missing a required document. Compare the share in comparable cohorts and confirm applicants actually found and used the guidance before attributing any difference.",
        "Một kết quả phù hợp là giảm hồ sơ đủ các điều kiện khác nhưng thiếu chứng từ bắt buộc. So tỷ lệ trong các nhóm tương đương và kiểm người nộp có thật sự thấy, dùng hướng dẫn trước khi quy chênh lệch cho nó.",
      ),
    ],
    check: [
      t(
        "Which is an outcome rather than an output?",
        "Mục nào là kết quả thực tế thay vì đầu ra bàn giao?",
      ),
      t(
        "Fewer comparable claimants need follow-up to understand the next action.",
        "Ít người nộp trong nhóm tương đương phải hỏi lại mới biết bước tiếp theo.",
      ),
      t(
        "Two copies of a revised notice were saved.",
        "Đã lưu hai bản của thông báo sửa.",
      ),
      t(
        "A training slide deck was published.",
        "Đã phát bộ trang chiếu tập huấn.",
      ),
    ],
  }),
  baLesson({
    key: "record-a-business-assumption-and-its-disconfirming-test",
    title: t(
      "Write an assumption so someone can disprove it",
      "Ghi giả định theo cách có thể kiểm xem nó sai không",
    ),
    minutes: 28,
    concept: t(
      "An assumption is taken as true for planning until checked. A constraint is a limit the proposal must operate within. A dependency is something that must occur or be available before work can proceed. Treating an assumption as a fixed constraint can hide the need to test it.",
      "Giả định là điều tạm coi đúng để lập kế hoạch cho tới khi kiểm được. Ràng buộc là giới hạn mà phương án phải tuân theo. Phụ thuộc là việc hay đầu vào phải có trước thì mới tiếp tục được. Ghi giả định như một giới hạn chắc chắn có thể làm nhóm quên kiểm.",
    ),
    method: t(
      "Make the assumption specific, state the decision affected and name evidence that would contradict it. Set a verification owner and deadline. Record the fallback if it fails. Keep the original assumption in the register after updating its state.",
      "Ghi giả định cụ thể, quyết định nào dựa vào nó và bằng chứng nào có thể bác bỏ. Giao người kiểm và hạn. Nêu phương án nếu giả định sai. Khi cập nhật kết quả vẫn giữ giả định ban đầu trong sổ.",
    ),
    worked: t(
      "River's plan assumes 30 of the next 40 invited claimants can read the notice online without assistance. The policy that nobody may lose access is a constraint, not an assumption. The test needs a usable prototype and approved invitations. If only 22 can use it, the assumption fails and the team must compare an assisted or staffed channel before narrowing access.",
      "Kế hoạch River giả định 30 trong 40 người được mời tiếp theo tự đọc được thông báo trực tuyến. Quy tắc không được làm ai mất đường tiếp cận là ràng buộc, không phải giả định. Muốn thử phải có mẫu dùng được và lời mời đã được phép gửi. Nếu chỉ 22 người dùng được, giả định sai; cần so phương án có hỗ trợ hoặc giữ quầy trước khi thu hẹp kênh.",
    ),
    variation: t(
      "A test on a convenience sample can refute a confident claim about everyone, but it does not necessarily measure population prevalence. Put the finding and the remaining limitation in different fields.",
      "Kết quả trên nhóm người dễ mời có thể bác bỏ câu khẳng định chắc chắn về tất cả, nhưng chưa đo được tỷ lệ của cả tổng thể. Ghi phát hiện và giới hạn còn lại ở hai trường riêng.",
    ),
    practice: [
      t(
        "A plan assumes the review team can check 45 cases a day. Write a falsifiable assumption and contingency if the busy-day capacity is 35.",
        "Kế hoạch giả định nhóm xét được 45 hồ sơ mỗi ngày. Viết giả định có thể kiểm sai và cách xử lý nếu ngày bận chỉ làm được 35.",
      ),
      t(
        "For the agreed staffing and mix, require observed capacity of at least 45 on comparable busy days. At 35, don't promise 45; reduce pilot intake or obtain the authorized extra capacity and recheck quality.",
        "Với mức nhân sự và cơ cấu hồ sơ đã chốt, cần quan sát xử lý được ít nhất 45 trong ngày bận tương đương. Nếu chỉ 35 thì không cam kết 45; giảm hồ sơ vào đợt thử hoặc xin thêm công đúng thẩm quyền rồi kiểm lại chất lượng.",
      ),
    ],
    check: [
      t(
        "What makes a planning assumption useful?",
        "Điều gì làm giả định trong kế hoạch hữu ích?",
      ),
      t(
        "An explicit test, owner, deadline and consequence if it fails.",
        "Có cách kiểm, người phụ trách, hạn và cách xử lý nếu sai.",
      ),
      t(
        "It describes a wish without stating what would disprove it.",
        "Nêu mong muốn mà không nói bằng chứng nào bác bỏ được.",
      ),
      t(
        "It is converted to an observed fact before evidence is found.",
        "Đổi thành sự thật đã biết khi chưa có căn cứ.",
      ),
    ],
  }),
  baLesson({
    key: "agree-on-success-when-stakeholder-objectives-conflict",
    title: t(
      "Make competing service objectives explicit",
      "Nêu rõ khi các bên muốn kết quả khác nhau",
    ),
    minutes: 30,
    concept: t(
      "Stakeholders can rationally disagree because an alternative distributes effort, access and risk differently. Some objectives are negotiable; others come from mandatory obligations. A trade-off record shows whose outcome changes and who may accept that change. Consensus on a description is not authority to waive an obligation.",
      "Các bên có thể bất đồng dù đều có lý vì mỗi phương án phân bổ công việc, khả năng tiếp cận và rủi ro khác nhau. Có mục tiêu thương lượng được, có điều do nghĩa vụ bắt buộc. Biên bản đánh đổi phải cho thấy kết quả của ai thay đổi và ai có quyền chấp nhận. Thống nhất cách mô tả chưa cho quyền bỏ nghĩa vụ.",
    ),
    method: t(
      "Describe each goal in an observable way. For each option record benefits and burdens by role. Identify protected conditions before negotiating. Seek the authorized decision on the remaining trade-off and retain any unresolved position rather than claiming unanimous support.",
      "Mô tả từng mục tiêu bằng điều quan sát được. Với mỗi phương án, ghi ai được lợi và ai gánh thêm việc. Chốt điều phải giữ trước khi thương lượng. Xin quyết định đúng thẩm quyền về phần còn đánh đổi, và giữ ý kiến chưa thống nhất thay vì ghi mọi người đều đồng ý.",
    ),
    worked: t(
      "The River manager wants fewer interruptions at the counter; some students need to submit in person. Eliminating the counter could reduce interruptions but violate an access requirement. Keeping a staffed hour each weekday plus improving online instructions is a different option. Measure weekday interruption minutes and verify that eligible users still have an accessible way to submit. The service authority decides the hours after hearing both groups.",
      "Quản lý River muốn bớt việc gián đoạn ở quầy; một số sinh viên lại cần nộp trực tiếp. Bỏ quầy có thể giảm gián đoạn nhưng vi phạm yêu cầu tiếp cận. Giữ quầy một giờ mỗi ngày làm việc và sửa hướng dẫn trực tuyến là phương án khác. Đo số phút gián đoạn và kiểm người đủ điều kiện vẫn có cách nộp dùng được. Người có quyền chốt giờ sau khi nghe cả hai nhóm.",
    ),
    variation: t(
      "If the compromise moves work to another team, report that capacity burden explicitly. A lower measured workload in one team is not automatically a lower cost for the service.",
      "Nếu phương án dung hòa đẩy việc sang nhóm khác, ghi rõ phần công tăng. Một đội bớt việc chưa chắc toàn dịch vụ bớt chi phí.",
    ),
    practice: [
      t(
        "A new rule helps applicants get answers sooner but requires reviewers to cover one extra hour in the evening. Name one benefit measure, one burden measure and the decision needed.",
        "Quy tắc mới trả lời người nộp sớm hơn nhưng người xét phải trực thêm một giờ buổi tối. Nêu một chỉ số lợi ích, một chỉ số gánh nặng và việc cần chốt.",
      ),
      t(
        "Measure time to a reliable answer for comparable cases, and additional required evening staff-hours. Ask the service and staffing authorities to approve any schedule change while preserving required checks.",
        "Đo thời gian tới câu trả lời đáng tin ở nhóm hồ sơ tương đương và số giờ trực tối tăng thêm. Xin người phụ trách dịch vụ và nhân sự duyệt thay lịch mà vẫn giữ các bước kiểm bắt buộc.",
      ),
    ],
    check: [
      t(
        "When two goals conflict, what should the analyst keep visible?",
        "Khi hai mục tiêu xung đột, người phân tích cần làm rõ điều gì?",
      ),
      t(
        "Who gains or loses under each option and which conditions cannot be waived.",
        "Ai được lợi hay chịu thiệt ở mỗi phương án và điều nào không được bỏ.",
      ),
      t(
        "Only the views of the party who asked for the report.",
        "Chỉ ý kiến của bên yêu cầu báo cáo.",
      ),
      t(
        "An average preference rank as a substitute for approval.",
        "Xếp hạng sở thích bình quân thay quyết định phê duyệt.",
      ),
    ],
  }),
];
