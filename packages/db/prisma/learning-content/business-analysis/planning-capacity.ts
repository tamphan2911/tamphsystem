import { baLesson, chapter, t } from "./model";

export const planningCapacity = [
  baLesson({
    key: "level-a-plan-with-a-shared-specialist",
    title: t(
      "Resolve overlapping assignments for a shared analyst",
      "Xếp lại việc khi hai nhóm cần cùng một người phân tích",
    ),
    minutes: 30,
    concept: t(
      "A dependency means an output must exist before another task can proceed. A resource conflict means two tasks compete for the same capacity even if neither needs the other's output. Resource leveling moves tasks within their available slack or negotiates capacity. It keeps the work feasible without pretending that unrelated tasks have become logical prerequisites.",
      "Phụ thuộc nghĩa là phải có đầu ra của việc này rồi mới làm được việc kia. Xung đột nguồn lực xảy ra khi hai việc cần cùng một người, dù đầu ra của bên này không phải điều kiện của bên kia. Cân đối nguồn lực là dời việc trong khoảng còn dư hoặc xin thêm người. Cách này làm lịch khả thi mà không biến hai việc độc lập thành chuỗi phụ thuộc.",
    ),
    method: t(
      "List tasks, their true prerequisites and duration, then put the person's available hours on a calendar. Schedule immovable work first. Of the flexible work, use earliest deadlines and successors to decide order. If demand still exceeds capacity, change scope, timing or staffing explicitly.",
      "Ghi công việc, điều kiện phải xong trước và thời lượng, rồi đánh dấu giờ người phụ trách thực sự rảnh. Xếp việc không thể dời trước. Với phần còn linh hoạt, xem hạn gần nhất và việc nào sẽ bị chậm theo. Nếu vẫn quá tải, xin đổi phạm vi, lịch hoặc nhân sự một cách rõ ràng.",
    ),
    worked: t(
      "At River, Vy is available 3 hours Tuesday and 2 Wednesday. A fixed 2-hour Tuesday validation session must happen before a Tuesday decision. A separate 2-hour checklist can be written in two parts and must be complete Wednesday evening. Put the validation into two Tuesday hours and split the checklist into one hour Tuesday and one Wednesday. Of the five available hours, four are assigned; one remains on Wednesday. Do not mark the checklist as a prerequisite for the Tuesday decision.",
      "Tại River, Vy có ba giờ thứ Ba và hai giờ thứ Tư. Buổi xác nhận hai giờ không dời được, phải làm trước khi chốt vào thứ Ba. Một danh sách kiểm độc lập cần hai giờ, chia làm hai lượt được và phải xong tối thứ Tư. Xếp hai giờ xác nhận vào thứ Ba, rồi làm danh sách một giờ thứ Ba và một giờ thứ Tư. Trong năm giờ có thể dùng, đã xếp bốn giờ; còn một giờ thứ Tư. Không biến danh sách kiểm thành điều kiện của quyết định thứ Ba.",
    ),
    variation: t(
      "If the checklist cannot be split, it can still fit in the two uninterrupted Wednesday hours. If Wednesday availability falls to one hour, total effort may look manageable across the week, but the checklist no longer fits any single slot.",
      "Nếu không chia được danh sách kiểm, vẫn có thể dùng hai giờ liền thứ Tư. Nếu thứ Tư chỉ còn một giờ, nhìn tổng giờ trong tuần có vẻ đủ, nhưng không còn khung liền hai giờ cho việc đó.",
    ),
    practice: [
      t(
        "The checklist becomes a three-hour task that can be split, while the fixed validation stays at two hours. Show one feasible allocation and state what happens to contingency time.",
        "Danh sách kiểm tăng thành ba giờ, vẫn chia nhỏ được; buổi xác nhận giữ hai giờ. Hãy xếp một lịch khả thi và nêu còn giờ dự phòng không.",
      ),
      t(
        "Tuesday: two hours validation and one checklist hour. Wednesday: two checklist hours. The total now consumes all five available hours, so any additional work needs a decision.",
        "Thứ Ba: hai giờ xác nhận và một giờ làm danh sách. Thứ Tư: hai giờ làm danh sách. Dùng hết năm giờ, nên có việc phát sinh thì phải chốt cách xử lý.",
      ),
    ],
    check: [
      t(
        "Two tasks share an analyst but do not use each other's output. What does that imply?",
        "Hai việc cần cùng người nhưng không dùng đầu ra của nhau. Điều đó có nghĩa gì?",
      ),
      t(
        "There is a capacity conflict, not necessarily a dependency.",
        "Có thể trùng nguồn lực, không nhất thiết có quan hệ phụ thuộc.",
      ),
      t(
        "Both must start at the same time.",
        "Cả hai buộc phải bắt đầu cùng lúc.",
      ),
      t(
        "Whichever is scheduled first becomes a required input for the other.",
        "Việc xếp trước trở thành đầu vào bắt buộc của việc còn lại.",
      ),
    ],
  }),
  baLesson({
    key: "protect-an-approval-slot-with-evidence-cutoffs",
    title: t(
      "Plan backwards from the approval packet deadline",
      "Xếp lịch ngược từ hạn gửi hồ sơ xin duyệt",
    ),
    minutes: 29,
    concept: t(
      "An approval appointment is not the same as the evidence cutoff. Decision makers may require review time before the meeting. Backward planning identifies the latest acceptable finish for earlier work. Slack is time a work item can move without missing the next binding milestone under the stated resource assumptions.",
      "Giờ họp duyệt không phải hạn nộp bằng chứng. Người có quyền chốt có thể cần thời gian đọc trước. Lập lịch ngược giúp tìm lúc muộn nhất từng việc phải xong. Thời gian dư là khoảng có thể dời việc mà vẫn giữ được mốc bắt buộc kế tiếp, với điều kiện nguồn lực không đổi.",
    ),
    method: t(
      "Write the owner's meeting time and the actual packet deadline. Subtract focused work time for reviewing and assembling the pack, using real available slots. Then work backwards along each dependency. Do not divide a task across idle hours unless the team has agreed it can be split.",
      "Ghi giờ họp và hạn thực sự phải gửi bộ hồ sơ. Lần ngược qua các khung còn trống để dành thời gian đọc và tổng hợp, rồi lần tiếp qua từng đầu vào. Chỉ chia một việc vào nhiều khung lẻ nếu đã xác nhận việc đó làm ngắt quãng được.",
    ),
    worked: t(
      "The Finance decision is Friday 14:00, but the pack is due Thursday 15:00. The analyst has Thursday 12:00–15:00 and needs 90 uninterrupted minutes after both evidence files are final. Latest start is Thursday 13:30. The first file is ready Wednesday; the second is promised Thursday at 12:45, so it has 45 minutes of slack. A slip to 14:00 leaves only one hour, so the pack misses the cutoff even though the meeting is still a day away.",
      "Tài chính chốt lúc 14:00 thứ Sáu, nhưng hạn gửi hồ sơ là 15:00 thứ Năm. Người phân tích rảnh 12:00–15:00 thứ Năm và cần 90 phút liền sau khi cả hai tệp đã chốt. Muộn nhất phải bắt đầu 13:30 thứ Năm. Tệp đầu xong từ thứ Tư, tệp hai hẹn 12:45 thứ Năm nên còn dư 45 phút. Nếu trễ đến 14:00 thì chỉ còn 60 phút, không kịp nộp dù ngày hôm sau mới họp.",
    ),
    variation: t(
      "A reusable cover sheet can be prepared independently, but it saves decision time only if the remaining evidence work is genuinely shorter. Ask how much can be done before each file is final; do not simply move the deadline in the plan.",
      "Mẫu trang bìa có thể làm trước, nhưng chỉ cứu được lịch nếu phần còn lại thực sự ngắn hơn. Hỏi có thể làm xong phần nào trước khi từng tệp được chốt; không tự dời hạn trên kế hoạch.",
    ),
    practice: [
      t(
        "The pack is due 15:00. Validation must take 40 minutes before 50 minutes of assembly, by the same person. The final evidence is ready at 13:40. Would Friday approval remain feasible without an authorized change?",
        "Hạn nộp 15:00. Cùng một người cần kiểm 40 phút rồi tổng hợp 50 phút. Tệp cuối sẵn lúc 13:40. Nếu chưa được phép đổi cách làm, còn kịp lịch duyệt thứ Sáu không?",
      ),
      t(
        "No. Ninety minutes from 13:40 finishes at 15:10. Ask for an explicit change to the cutoff, a qualified second reviewer if permitted, or a new slot; do not omit validation silently.",
        "Không. Làm 90 phút từ 13:40 sẽ xong 15:10. Xin dời hạn chính thức, bổ sung người đủ điều kiện nếu được phép, hoặc chuyển lịch duyệt. Không tự bỏ bước kiểm.",
      ),
    ],
    check: [
      t(
        "Which date should the analyst plan backwards from for packet delivery?",
        "Muốn xếp lịch nộp hồ sơ, nên tính ngược từ mốc nào?",
      ),
      t(
        "The actual packet cutoff, not merely the approval meeting.",
        "Hạn thực sự phải gửi hồ sơ, không chỉ giờ họp duyệt.",
      ),
      t("The next payday.", "Ngày trả lương kế tiếp."),
      t(
        "The earlier of two unrelated layout tasks.",
        "Việc bố cục không liên quan nào xong sớm hơn.",
      ),
    ],
  }),
  baLesson({
    key: "measure-analysis-quality-not-just-activity",
    title: t(
      "Monitor analysis quality without rewarding empty activity",
      "Theo dõi chất lượng phân tích, không chỉ đếm số việc",
    ),
    minutes: 28,
    concept: t(
      "An activity measure counts work performed. A quality measure asks whether the work meets a stated standard. More interviews or more requirements do not prove stronger evidence. A leading indicator can flag a developing issue before release, while a lagging indicator records a consequence after it occurs. Pair measures so one incentive does not undermine the other.",
      "Chỉ số hoạt động đếm những việc đã làm. Chỉ số chất lượng hỏi sản phẩm của công việc có đạt tiêu chuẩn không. Phỏng vấn nhiều hay viết nhiều yêu cầu chưa chắc có bằng chứng tốt hơn. Chỉ số dự báo sớm báo hiệu vấn đề trước khi phát hành; chỉ số kết quả ghi nhận hệ quả sau khi xảy ra. Dùng chúng cùng nhau để không vì chạy theo một số mà làm hỏng mục tiêu kia.",
    ),
    method: t(
      "State a decision you want to make from the measure. Fix what counts as a reviewed requirement and an acceptable evidence link, then use the same population and cutoff in numerator and denominator. Track the leading measure before each review. Record a lagging consequence separately, such as the proportion returned for major rework.",
      "Nêu quyết định cần dùng chỉ số. Chốt thế nào là yêu cầu đã được xem và thế nào là liên kết bằng chứng đạt chuẩn. Tử và mẫu phải dùng cùng nhóm và cùng mốc chốt. Theo dõi chỉ số cảnh báo trước mỗi buổi duyệt; ghi riêng hệ quả sau đó, như tỷ lệ bị trả lại để sửa lớn.",
    ),
    reading: chapter(
      4,
      "The Business Analysis Service Framework",
      t(
        "Use the framework to identify what a requirements deliverable should support.",
        "Dùng khung dịch vụ để chỉ ra đầu ra phân tích cần hỗ trợ việc gì.",
      ),
      [
        31,
        "Identify Business Analysis Performance Improvements",
        t(
          "Note why measured variance should lead to a specific improvement rather than a count alone.",
          "Chú ý vì sao chênh lệch đo được cần dẫn đến cách cải thiện cụ thể, không chỉ báo số.",
        ),
      ],
    ),
    worked: t(
      "Before the review, 12 of 15 submitted rules have an evidence link that leads to the right source and version: 80%. The approver later returns 3 of the same 15 for major rework: 20%. Do not call the remaining 12 approvals without checking outcomes; others could still be pending. Even at 80% linkage, one missing evidence link on a mandatory control can warrant a hold.",
      "Trước buổi duyệt, 12 trong 15 quy tắc đã nộp có liên kết tới đúng nguồn và phiên bản: 80%. Sau đó người duyệt trả lại ba trong chính 15 quy tắc để sửa lớn: 20%. Không vội gọi 12 quy tắc còn lại là đã duyệt, vì có thể vẫn còn chờ. Dù 80% có liên kết, chỉ một điều kiện bắt buộc thiếu bằng chứng cũng có thể phải tạm dừng.",
    ),
    variation: t(
      "If a team adds any link to improve its ratio, check a sample for correct source, version and relevance. A genuine improvement is cleaner evidence, not a higher count of blue links.",
      "Nếu nhóm gắn liên kết bất kỳ để tăng tỷ lệ, kiểm mẫu xem đúng nguồn, đúng bản và có liên quan không. Cải thiện thật là bằng chứng tốt hơn, không phải có nhiều chữ xanh hơn.",
    ),
    practice: [
      t(
        "The next batch has 20 submitted rules, 16 traceable to the right evidence and one returned for major rework so far. Compare both indicators with 15 submitted, 12 traceable and three returned in a closed batch.",
        "Đợt sau nộp 20 quy tắc, 16 có căn cứ đúng và đến nay một quy tắc bị trả sửa lớn. So với đợt đã đóng gồm 15 quy tắc, 12 có căn cứ đúng và ba bị trả.",
      ),
      t(
        "Pre-review trace coverage is unchanged at 80%. Major rework observed so far is 5% versus 20%, but the recent batch is not yet closed. Use a comparable follow-up window before claiming less rework.",
        "Tỷ lệ có căn cứ trước duyệt vẫn 80%. Tỷ lệ quan sát bị trả sửa là 5% so với 20%, nhưng đợt mới chưa đóng. Chờ cùng khoảng theo dõi rồi mới kết luận ít phải sửa hơn.",
      ),
    ],
    check: [
      t(
        "What evidence addresses whether a requirement is traceable?",
        "Bằng chứng nào cho biết yêu cầu có thể truy lại căn cứ?",
      ),
      t(
        "The link leads to the relevant source and version.",
        "Liên kết dẫn tới đúng nguồn liên quan và đúng phiên bản.",
      ),
      t(
        "The team held many meetings this month.",
        "Nhóm đã họp nhiều lần trong tháng.",
      ),
      t(
        "The document contains a link of any kind.",
        "Trong tài liệu có một liên kết bất kỳ.",
      ),
    ],
  }),
];
