import { baLesson, t } from "./model";

export const planningEstimates = [
  baLesson({
    key: "estimate-effort-from-preparation-through-rework",
    title: t(
      "Estimate preparation, meetings, synthesis and checking",
      "Ước công chuẩn bị, trao đổi, tổng hợp và kiểm lại",
    ),
    minutes: 28,
    concept: t(
      "Effort is the person-hours spent doing work; duration is the time from start to finish. Estimate effort by output and role. Two analysts in one one-hour session use two hours of analyst effort, while the session lasts one hour. Expected rework should be visible and attached to the conditions that cause it.",
      "Công là tổng giờ từng người làm; thời lượng là khoảng từ bắt đầu đến xong. Ước công theo đầu ra và theo vai trò. Hai người phân tích dự cùng một buổi một giờ dùng hai giờ công, nhưng buổi chỉ kéo dài một giờ. Phần dự kiến làm lại cần ghi rõ, gắn với điều kiện khiến phải làm lại.",
    ),
    method: t(
      "For comparable activity, estimate setup plus time per unit, then add separate synthesis and checking. Record the included roles and what is outside the estimate. Provide a range for different evidence scenarios rather than hiding an arbitrary percentage.",
      "Với các việc tương tự nhau, tính công chuẩn bị cộng công trên mỗi lượt, rồi cộng riêng tổng hợp và kiểm. Ghi rõ đã tính vai trò nào, chưa tính gì. Đưa một khoảng theo các tình huống bằng chứng khác nhau thay vì giấu một tỷ lệ dự phòng đặt tùy ý.",
    ),
    worked: t(
      "One analyst needs 1.5 hours for preparation, four 45-minute interviews, 30 minutes of notes per interview, and 2 hours to compare accounts. Baseline analyst effort is 1.5 + 3 + 2 + 2 = 8.5 hours. If one account conflicts, allow another 45-minute interview and 30 minutes of notes: 9.75 hours. A reviewer who spends 1.5 hours reading adds 1.5 reviewer hours, not 1.5 analyst hours.",
      "Một người phân tích cần 1,5 giờ chuẩn bị, bốn cuộc phỏng vấn mỗi cuộc 45 phút, ghi chép mỗi cuộc 30 phút và hai giờ so lời kể. Công cơ sở là 1,5 + 3 + 2 + 2 = 8,5 giờ. Nếu có một ý kiến mâu thuẫn, tính thêm 45 phút hỏi và 30 phút ghi: thành 9,75 giờ. Người xem tài liệu mất 1,5 giờ thì ghi 1,5 giờ ở vai trò xem, không cộng vào giờ người phân tích.",
    ),
    variation: t(
      "If a short survey adds many responses, reading and coding responses takes effort even when the questionnaire sends automatically. Count respondent time separately if the sponsor needs that measure.",
      "Bảng hỏi ngắn gửi tự động vẫn tốn công đọc và phân loại câu trả lời. Nếu người bảo trợ cần biết thời gian người trả lời bỏ ra, tính riêng.",
    ),
    practice: [
      t(
        "Preparation 2 hours; three sessions each 40 minutes; notes 20 minutes each; 1.5 hours synthesis. A fourth session requires the same session and notes time. Give both analyst effort estimates.",
        "Chuẩn bị 2 giờ; ba buổi mỗi buổi 40 phút; ghi 20 phút mỗi buổi; tổng hợp 1,5 giờ. Nếu thêm buổi thứ tư, công buổi và ghi tương tự. Tính hai mức công.",
      ),
      t(
        "Baseline is 2 + 2 + 1 + 1.5 = 6.5 hours; four sessions take 7.5 hours. These numbers exclude any calendar wait for participants.",
        "Mức cơ sở là 2 + 2 + 1 + 1,5 = 6,5 giờ; bốn buổi là 7,5 giờ. Chưa gồm số ngày phải chờ người tham gia.",
      ),
    ],
    check: [
      t(
        "One 90-minute interview is attended by two analysts for the whole session. How much analyst effort is used?",
        "Hai người phân tích cùng dự đủ một buổi phỏng vấn 90 phút. Dùng bao nhiêu giờ công phân tích?",
      ),
      t("Three person-hours.", "Ba giờ công."),
      t("Ninety person-hours.", "Chín mươi giờ công."),
      t("One and a half person-hours.", "Một giờ rưỡi công."),
    ],
  }),
  baLesson({
    key: "trace-schedule-dependencies-and-approval-windows",
    title: t(
      "Find the latest prerequisite before a decision",
      "Tìm việc phải chờ lâu nhất trước khi chốt",
    ),
    minutes: 27,
    concept: t(
      "A dependency means a task or decision cannot proceed until another output, person or event is ready. The longest required chain constrains the earliest finish under the stated assumptions. A short approval task can delay a schedule because it is only offered at a specific time. Work parallel on genuinely independent tasks, not on guesses about completed prerequisites.",
      "Phụ thuộc nghĩa là một việc chưa thể chạy cho đến khi có đầu ra, người phụ trách hoặc sự kiện cần thiết. Với các giả định đã nêu, chuỗi bắt buộc lâu nhất giới hạn mốc xong sớm nhất. Duyệt chỉ mất ít công vẫn có thể làm chậm lịch nếu người duyệt chỉ rảnh một khung giờ. Chỉ làm song song việc thật sự độc lập, không đánh cược rằng đầu vào đã xong.",
    ),
    method: t(
      "Draw an arrow for each dependency. Use one working calendar and resource limits. At a join, take the latest prerequisite finish. If a gate can occur only on fixed days, select the next available gate after the information is ready. Calculate both a baseline and one plausible slip.",
      "Vẽ mũi tên cho từng phụ thuộc. Dùng chung lịch làm việc và nêu giới hạn nhân lực. Tại chỗ nhập, lấy mốc xong muộn nhất. Nếu chỉ duyệt vào một số ngày cố định, chọn lần duyệt đầu tiên sau khi có đủ dữ liệu. Tính một lịch cơ sở và một trường hợp trễ có thể xảy ra.",
    ),
    worked: t(
      "| Workstream | Evidence ready | Required for |\n| --- | --- | --- |\n| Interview counter staff | Tuesday evening | Ownership decision |\n| Read Finance exceptions | Thursday noon | Ownership decision |\n| Sketch low-risk screen layout | Wednesday evening | Prototype review only |\n\nThe ownership decision needs both evidence streams, not the layout. Reviewers meet Thursday morning and Monday noon. The Thursday slot is too early; earliest approval is Monday noon. Moving the layout sketch does not help. Moving the Finance evidence to Wednesday could recover Thursday if the approver can read it before that meeting.",
      "| Nhóm việc | Lúc đủ bằng chứng | Dùng để |\n| --- | --- | --- |\n| Hỏi nhân viên quầy | Tối thứ Ba | Chốt người phụ trách |\n| Đọc ngoại lệ của tài chính | Trưa thứ Năm | Chốt người phụ trách |\n| Phác bố cục ít rủi ro | Tối thứ Tư | Chỉ dùng khi xem bản mẫu |\n\nChốt trách nhiệm cần đủ hai nguồn, không cần bố cục. Người duyệt họp sáng thứ Năm và trưa thứ Hai. Thứ Năm quá sớm; duyệt sớm nhất trưa thứ Hai. Dời phác bố cục không thay đổi gì. Nếu có bằng chứng tài chính từ thứ Tư, có thể kịp thứ Năm với điều kiện người duyệt đọc được trước họp.",
    ),
    variation: t(
      "If two tasks look independent but use the same analyst at the same time, the resource creates a scheduling constraint. Reserve the analyst rather than assuming both start together.",
      "Hai việc trông độc lập nhưng cùng cần một người phân tích vào một giờ thì vướng nguồn lực. Xếp thời gian người đó trước thay vì coi cả hai bắt đầu cùng lúc.",
    ),
    practice: [
      t(
        "Sign-off happens Wednesday morning or Friday afternoon. The necessary walkthrough finishes Wednesday noon and the other input finishes Tuesday. Which sign-off fits? What would recover Wednesday?",
        "Chỉ có lịch chốt sáng thứ Tư hoặc chiều thứ Sáu. Buổi kiểm quy trình bắt buộc xong trưa thứ Tư, đầu vào kia xong thứ Ba. Họp buổi nào? Muốn kịp thứ Tư cần gì?",
      ),
      t(
        "Friday is first feasible. Shift the walkthrough and its documented conclusion early enough for the owner to review before Wednesday morning, or obtain an authorized equivalent input.",
        "Chiều thứ Sáu là mốc đầu có thể. Muốn kịp thứ Tư, làm buổi kiểm và ghi kết luận đủ sớm để người chốt đọc trước sáng thứ Tư, hoặc có đầu vào tương đương được chấp nhận.",
      ),
    ],
    check: [
      t(
        "Two evidence inputs are required; the first is ready and the second is still pending. What determines earliest sign-off?",
        "Chốt cần hai nguồn; một đã có, một còn chờ. Điều gì quyết định mốc chốt sớm nhất?",
      ),
      t(
        "The later input and the next available authorised review after it.",
        "Nguồn đến sau và lần duyệt có thẩm quyền đầu tiên sau đó.",
      ),
      t("The earlier input only.", "Chỉ nguồn đến sớm."),
      t(
        "The sum of all meeting lengths regardless of availability.",
        "Cộng độ dài mọi cuộc họp, không cần xem khi nào họp được.",
      ),
    ],
  }),
  baLesson({
    key: "re-estimate-when-evidence-changes-the-work",
    title: t(
      "Revise the estimate transparently as evidence changes",
      "Cập nhật ước lượng minh bạch khi có bằng chứng mới",
    ),
    minutes: 24,
    concept: t(
      "A rolling estimate separates work already spent from the forecast to finish. The original baseline remains a comparison point, not an obligation to pretend the old estimate is still right. Distinguish a change in scope from a change in productivity or an assumption that was wrong.",
      "Ước lượng cập nhật tách phần công đã dùng khỏi công dự tính còn lại. Bản ban đầu là mốc so, không bắt ta giả vờ dự tính cũ vẫn đúng. Phải phân biệt phạm vi đổi, năng suất đổi và giả định ban đầu sai.",
    ),
    method: t(
      "At review, record actual work for completed packages and estimate remaining work by item. Explain each difference from baseline and owner of follow-up. If new work changes what stakeholders will receive, raise a scope decision instead of silently adding it to a time estimate.",
      "Khi xem lại, ghi công thực tế của gói đã xong và ước từng phần chưa xong. Giải thích chênh với mốc cũ và ghi ai xử lý. Nếu việc phát sinh làm thay đổi đầu ra cam kết, xin quyết định phạm vi thay vì lặng lẽ cộng giờ.",
    ),
    worked: t(
      "The baseline was 20 analyst hours. Already spent: 9. Work still expected: mapping 4, checking the exception policy 3, and final review preparation 2. Forecast total is 18 hours. A further accessibility pilot is outside the approved package and estimated at 5 hours. Present 18 for the current scope and 23 only if change is approved, with a separate reviewer slot.",
      "Mốc ban đầu là 20 giờ công. Đã dùng 9. Phần còn lại dự tính: vẽ quy trình 4, kiểm quy tắc ngoại lệ 3 và chuẩn bị xem cuối 2. Tổng dự tính hiện tại là 18 giờ. Thử khả năng tiếp cận mới nằm ngoài gói đã duyệt, ước thêm 5 giờ. Báo 18 giờ nếu giữ phạm vi; 23 giờ chỉ khi duyệt bổ sung, kèm lịch xem riêng.",
    ),
    variation: t(
      "If both options call for the same analyst but a different reviewer is required under the changed scope, report reviewer availability as a new dependency even when analyst effort barely changes.",
      "Nếu vẫn cùng người phân tích nhưng phạm vi mới cần người duyệt khác, ghi lịch người duyệt là phụ thuộc mới, dù công phân tích thay đổi ít.",
    ),
    practice: [
      t(
        "Original estimate 24. Actual so far 11. Known work remaining is 10; a supplier meeting adds 4 only if an external interface is selected. State both forecasts and the trigger.",
        "Mốc cũ 24 giờ; thực tế đã dùng 11. Phần còn chắc là 10; chỉ khi chọn kết nối ngoài mới thêm bốn giờ họp nhà cung cấp. Báo hai dự tính và điều kiện.",
      ),
      t(
        "Current: 21 hours. If the interface option is approved: 25. Record the decision and supplier availability rather than assuming the meeting is already in scope or changing the original baseline.",
        "Hiện tại 21 giờ. Nếu duyệt phương án kết nối thì 25. Ghi quyết định và lịch nhà cung cấp; không coi cuộc họp đã thuộc phạm vi hoặc sửa mốc cũ.",
      ),
    ],
    check: [
      t(
        "How should an unapproved new analysis package affect the reported forecast?",
        "Gói phân tích mới chưa duyệt ảnh hưởng dự tính báo cáo thế nào?",
      ),
      t(
        "Show its conditional impact separately from the approved scope.",
        "Báo phần ảnh hưởng có điều kiện riêng với phạm vi đã duyệt.",
      ),
      t(
        "Always add it silently to completed work.",
        "Luôn âm thầm cộng vào công đã xong.",
      ),
      t("Erase the original estimate.", "Xóa ước lượng ban đầu."),
    ],
  }),
];
