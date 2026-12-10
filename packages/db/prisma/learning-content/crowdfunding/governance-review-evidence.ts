import { crowdLesson, t } from "./model";

export const readingPolicyVersionSelection = crowdLesson({
  key: "apply-a-dated-platform-transition-rule-to-payout-requests",
  title: t(
    "Apply a policy change to the right requests",
    "Áp dụng quy chế mới cho đúng nhóm yêu cầu",
  ),
  concept: t(
    "A policy effective date is not enough to identify which requests follow it. Find the event named in the transition rule. A request submitted before the cutoff but materially revised later can follow a different rule from one that merely waits in the queue.",
    "Chỉ biết ngày quy chế có hiệu lực chưa đủ để chọn đúng quy tắc cho từng hồ sơ. Hãy tìm sự kiện được nêu trong điều khoản chuyển tiếp. Hồ sơ nộp trước mốc nhưng sửa thông tin quan trọng sau đó có thể khác hồ sơ chỉ nằm chờ xử lý.",
  ),
  method: t(
    "In the fictional Foundry rule, from 09:00 on 1 July an additional confirmation is required for requests of at least 25 million VND. The trigger is the timestamp of the current material revision. Earlier revisions retain the old threshold of 40. Payment processing may happen later without changing the applicable version. This is an internal training rule, not a legal threshold.",
    "Theo quy chế giả định của Foundry, từ 09:00 ngày 1/7, yêu cầu từ 25 triệu đồng trở lên cần xác nhận thêm. Mốc dùng để chọn quy chế là thời điểm của phiên bản gần nhất có sửa thông tin quan trọng. Bản có trước mốc vẫn dùng ngưỡng 40 triệu. Việc xử lý lệnh chi vào ngày sau không làm đổi phiên bản áp dụng. Đây là quy tắc nội bộ cho bài tập, không phải ngưỡng pháp luật.",
  ),
  worked: t(
    "A 30-million request filed at 08:50 with no subsequent material edit follows the old rule and does not need the additional confirmation. A 30-million request first filed at 08:45 but revised to a different verified destination at 09:10 follows the new rule and needs it. A 24.9-million request filed at 09:15 follows the new rule but is below its threshold. One request needs the extra check; all three still need routine review.",
    "Yêu cầu 30 triệu nộp lúc 08:50, không sửa thông tin quan trọng sau đó, dùng quy chế cũ nên không cần xác nhận thêm. Yêu cầu 30 triệu nộp lúc 08:45 nhưng đổi sang tài khoản nhận đã xác minh khác lúc 09:10 thì dùng quy chế mới và phải xác nhận thêm. Yêu cầu 24,9 triệu nộp lúc 09:15 dùng quy chế mới nhưng chưa tới ngưỡng. Chỉ một hồ sơ cần bước xác nhận thêm; cả ba vẫn qua kiểm tra thường lệ.",
  ),
  variationTitle: t(
    "State what happens at the boundary",
    "Xử lý đúng hồ sơ nằm ngay tại mốc",
  ),
  variation: t(
    "A request of exactly 25 at 09:00 meets both 'from 09:00' and 'at least 25'. Store the timestamp in the policy's stated timezone rather than rounding to the nearest hour.",
    "Yêu cầu đúng 25 triệu vào đúng 09:00 vừa thuộc 'từ 09:00' vừa đạt 'từ 25 triệu trở lên'. Lưu mốc giờ theo múi giờ quy chế chỉ rõ, không làm tròn theo giờ.",
  ),
  practice: [
    t(
      "A request for 38 is filed the evening before the change. At 11:00 the next day, an agent adds a note without changing any material detail. At 12:00 the workshop revises the request to 26. Does the extra confirmation apply at 11:00 and at 12:00?",
      "Yêu cầu 38 triệu nộp tối trước ngày đổi quy chế. Hôm sau lúc 11:00 nhân viên thêm ghi chú, không sửa mục quan trọng. Đến 12:00 xưởng sửa số xin chi còn 26. Lúc 11:00 và 12:00 có phải xác nhận thêm không?",
    ),
    t(
      "Not at 11:00: old version, 38 is below 40. Yes at 12:00: material revision, new version, 26 is at least 25.",
      "Lúc 11:00 thì không: dùng bản cũ, 38 dưới 40. Lúc 12:00 thì có: đã sửa thông tin quan trọng, dùng bản mới, 26 đạt ngưỡng 25.",
    ),
  ],
  check: [
    t(
      "Which timestamp chooses the applicable version in this exercise?",
      "Mốc giờ nào dùng để chọn quy chế áp dụng trong bài này?",
    ),
    t(
      "The timestamp of the current material revision.",
      "Mốc giờ của phiên bản hiện hành có nội dung quan trọng cần xét.",
    ),
    t(
      "Always the date on the bank statement.",
      "Luôn là ngày trên sao kê ngân hàng.",
    ),
    t(
      "Always the moment the campaign first opened.",
      "Luôn là thời điểm chiến dịch bắt đầu.",
    ),
  ],
  minutes: 26,
});

export const readingApprovalHandoff = crowdLesson({
  key: "budget-independent-review-time-before-a-payout-cutoff",
  title: t(
    "Plan both reviews before the payment cutoff",
    "Xếp đủ hai lượt duyệt trước giờ chốt chuyển tiền",
  ),
  concept: t(
    "Two independent review stages take time in sequence. A plan that checks the first reviewer's capacity but overlooks the second can promise payments that cannot clear by the cutoff. A handoff needs the actual completion time, not just the planned one.",
    "Hai bước duyệt độc lập phải làm lần lượt. Nếu chỉ kiểm tra thời gian của người thứ nhất mà quên người thứ hai, có thể hẹn những khoản không kịp chuyển trước giờ chốt. Khi bàn giao, ghi giờ xong thực tế chứ không chỉ giờ dự kiến.",
  ),
  method: t(
    "Use a 15:00 cutoff. Each file needs 12 minutes of primary review and six minutes of independent confirmation. Each reviewer works on one file at a time, and the second reviewer can begin as soon as the corresponding first review is done. A case counts as ready if both reviews finish by 15:00. Assume enough time to send already approved instructions and no other checks in the scheduling calculation.",
    "Chốt lúc 15:00. Mỗi hồ sơ cần 12 phút duyệt bước đầu và sáu phút xác nhận độc lập. Mỗi người chỉ làm một hồ sơ tại một thời điểm; người thứ hai có thể bắt đầu ngay khi hồ sơ đó xong bước đầu. Hồ sơ chỉ sẵn sàng nếu xong cả hai bước trước hoặc đúng 15:00. Giả sử vẫn đủ thời gian gửi lệnh đã duyệt; phép tính lịch này không thêm bước khác.",
  ),
  worked: t(
    "Three files are ready at 14:25. The first reviews finish at 14:37, 14:49 and 15:01. Independent confirmations would finish at 14:43, 14:55 and 15:07. Only two can be released in today's window. For the third, the gap is seven minutes even though a second reviewer is idle between earlier handoffs. Do not turn the two-stage policy into a single review to fit the window.",
    "Ba hồ sơ đủ đầu vào lúc 14:25. Bước đầu xong lần lượt lúc 14:37, 14:49 và 15:01. Xác nhận độc lập tương ứng xong lúc 14:43, 14:55 và 15:07. Chỉ hai hồ sơ kịp khung chuyển hôm nay. Hồ sơ thứ ba chậm bảy phút dù người thứ hai có lúc rảnh giữa các lần nhận bàn giao. Không bỏ bớt một bước duyệt chỉ để kịp giờ.",
  ),
  variationTitle: t(
    "A longer second review can become the bottleneck",
    "Nếu bước hai lâu hơn, đó có thể là khâu nghẽn",
  ),
  variation: t(
    "If confirmation takes 15 rather than six minutes, it finishes the first at 14:52. The second file reached its desk at 14:49 but cannot start until 14:52. It finishes at 15:07, so only the first meets the cutoff. Record both the wait and which reviewer was unavailable.",
    "Nếu xác nhận mất 15 thay vì sáu phút, người thứ hai xong hồ sơ đầu lúc 14:52. Hồ sơ thứ hai đã tới lúc 14:49 nhưng phải đợi đến 14:52 mới bắt đầu, xong lúc 15:07. Chỉ hồ sơ đầu kịp giờ chốt. Ghi cả thời gian đợi và khâu lúc đó chưa có người rảnh.",
  ),
  practice: [
    t(
      "Two new files arrive at 14:30. Primary review takes eight minutes per file and independent confirmation takes 12. At what times do both files finish? If a third arrives with them, does it fit?",
      "Hai hồ sơ mới tới lúc 14:30. Bước đầu mất tám phút mỗi hồ sơ; xác nhận độc lập mất 12. Từng hồ sơ xong cả hai bước lúc mấy giờ? Nếu có hồ sơ thứ ba tới cùng lúc thì có kịp không?",
    ),
    t(
      "The first finishes at 14:50. The second first clears primary at 14:46 and waits until 14:50 for confirmation; it finishes at 15:02. The third finishes at 15:14 if processed next. Only one meets the 15:00 cutoff.",
      "Hồ sơ đầu xong lúc 14:50. Hồ sơ thứ hai xong bước đầu lúc 14:46, đợi đến 14:50 mới xác nhận, xong lúc 15:02. Hồ sơ thứ ba nếu làm tiếp thì xong lúc 15:14. Chỉ một hồ sơ kịp 15:00.",
    ),
  ],
  check: [
    t(
      "When can the second review start for a case?",
      "Khi nào có thể bắt đầu bước duyệt thứ hai cho một hồ sơ?",
    ),
    t(
      "When that case has passed the first review and the independent reviewer is free.",
      "Khi hồ sơ đó xong bước đầu và người duyệt độc lập đã rảnh.",
    ),
    t(
      "Whenever the second reviewer is free, even before the first review is complete.",
      "Cứ khi nào người thứ hai rảnh, kể cả bước đầu chưa xong.",
    ),
    t(
      "Only after all primary reviews of the day have finished.",
      "Chỉ sau khi đã duyệt bước đầu toàn bộ hồ sơ trong ngày.",
    ),
  ],
  minutes: 29,
});

export const readingRepairVerification = crowdLesson({
  key: "distinguish-fixing-open-files-from-preventing-repeated-control-failures",
  title: t(
    "Verify that a control repair also works on new cases",
    "Kiểm tra biện pháp sửa lỗi có hiệu quả trên hồ sơ mới",
  ),
  concept: t(
    "Fixing old records does not prove future errors are prevented. A team can clear its known backlog and still create the same defect in new cases. Report corrective work and the follow-up check separately.",
    "Sửa hồ sơ cũ không chứng minh được lỗi sẽ không lặp lại. Nhóm có thể xử lý hết danh sách lỗi đã biết mà vẫn tạo lỗi cũ khi làm hồ sơ mới. Báo riêng kết quả xử lý tồn và kết quả kiểm tra sau khi sửa quy trình.",
  ),
  method: t(
    "Define a pass before testing: a changed payout destination must have a dated independent confirmation before being queued. Track how many previously defective open files were corrected. Separately test new eligible files created after the change against the same requirement and show the count inspected.",
    "Trước khi kiểm tra, xác định thế nào là đạt: khoản đổi tài khoản nhận phải có xác nhận độc lập kèm ngày, trước khi đưa vào hàng chờ chuyển. Đếm số hồ sơ lỗi đang mở đã sửa. Kiểm tra riêng các hồ sơ mới thuộc diện áp dụng sau khi đổi quy trình, dùng cùng tiêu chí và báo rõ đã kiểm bao nhiêu.",
  ),
  worked: t(
    "Foundry corrects all 14 known open files. It then inspects all 30 new changed-destination files from the first week. Two reached the queue without prior confirmation. Backlog correction is 14/14, while the new-file failure rate for that week is 2/30, about 6.7%. The known backlog was addressed, but recurrence was not prevented. Preserve both failures and test why the review step was skipped.",
    "Foundry sửa đủ 14 hồ sơ lỗi còn mở đã biết. Sau đó kiểm tra toàn bộ 30 hồ sơ đổi tài khoản mới trong tuần đầu. Có hai hồ sơ vào hàng chờ trước khi được xác nhận. Tỷ lệ sửa tồn là 14/14; tỷ lệ lỗi hồ sơ mới của tuần đó là 2/30, khoảng 6,7%. Đã xử lý tồn đã biết nhưng chưa ngăn lỗi lặp lại. Lưu hai ca lỗi và kiểm tra vì sao bước xác nhận bị bỏ qua.",
  ),
  variationTitle: t(
    "The second test still has a limited window",
    "Lần kiểm tra sau vẫn chỉ nói được về một khoảng thời gian",
  ),
  variation: t(
    "After another change, the team finds no failures in 25 eligible files in the next week. Report 0/25 for that week. It supports improvement under the observed conditions but does not prove all later files will pass. Keep the outcome definition constant when comparing checks.",
    "Sau lần sửa tiếp theo, nhóm không thấy lỗi trong 25 hồ sơ thuộc diện áp dụng của tuần sau. Báo 0/25 trong tuần đó. Đây là dấu hiệu tốt trong điều kiện đã quan sát, không bảo đảm mọi hồ sơ sau này đều đạt. Giữ nguyên tiêu chí lỗi khi so kết quả các lần kiểm tra.",
  ),
  practice: [
    t(
      "A review corrected 9 of 12 known files. In a complete review of 18 newly eligible files, three lacked timely confirmation. Report the two metrics and the first follow-up action on each.",
      "Đợt rà soát sửa được 9 trong 12 hồ sơ lỗi đã biết. Kiểm tra đủ 18 hồ sơ mới thuộc diện áp dụng thì ba hồ sơ thiếu xác nhận đúng lúc. Báo hai chỉ tiêu và bước tiếp theo cho từng nhóm.",
    ),
    t(
      "Backlog repair is 9/12 = 75%, with three known files still requiring action. The new-file failure rate is 3/18, about 16.7%; inspect how those cases entered the queue before approval and retest after correcting the process.",
      "Đã sửa 9/12 = 75% hồ sơ tồn, còn ba hồ sơ đã biết cần xử lý. Tỷ lệ lỗi hồ sơ mới là 3/18, khoảng 16,7%; tìm vì sao ba ca vào hàng chờ trước khi duyệt, rồi kiểm tra lại sau khi sửa quy trình.",
    ),
  ],
  check: [
    t(
      "Which finding directly shows that the defect recurred?",
      "Phát hiện nào trực tiếp cho thấy lỗi đã lặp lại?",
    ),
    t(
      "A new eligible case lacks confirmation before it is queued.",
      "Một hồ sơ mới thuộc diện kiểm tra vào hàng chờ trước khi có xác nhận.",
    ),
    t(
      "A corrected case still has its original audit history.",
      "Hồ sơ đã sửa vẫn lưu lịch sử ban đầu.",
    ),
    t(
      "The team cleared the count of old known cases.",
      "Nhóm đã sửa hết số ca cũ đã biết.",
    ),
  ],
  minutes: 27,
});

export const readingDisputeAppeal = crowdLesson({
  key: "keep-original-and-appeal-outcomes-in-a-dispute-register",
  title: t(
    "Track an appeal without erasing the first decision",
    "Theo dõi kết quả xem xét lại mà không xóa quyết định ban đầu",
  ),
  concept: t(
    "A review can overturn an earlier dispute decision. Track the same underlying dispute, the original determination and the later outcome separately. The number of appeals and the number of disputes are different denominators.",
    "Việc xem xét lại có thể làm thay đổi quyết định xử lý tranh chấp trước đó. Giữ cùng mã tranh chấp nhưng ghi riêng quyết định ban đầu và kết quả sau khi xem lại. Số hồ sơ đề nghị xem lại và số tranh chấp là hai mẫu số khác nhau.",
  ),
  method: t(
    "Use one original dispute ID per case, and store each decision as a dated entry. For the exercise, count only completed first decisions in the starting cohort. At the same cutoff report the number appealed, the number of appeals decided, and the number of those decisions that overturn the first outcome.",
    "Mỗi vụ dùng một mã tranh chấp gốc và lưu từng quyết định kèm ngày. Trong bài, nhóm ban đầu chỉ gồm những vụ đã có quyết định lần đầu. Tại cùng ngày chốt, báo số vụ đề nghị xem lại, số đề nghị đã có kết quả và số kết quả làm thay đổi quyết định ban đầu.",
  ),
  worked: t(
    "There are 40 first decisions. Ten cases are appealed. By month-end, eight of those appeals have a decision and three overturn the original; two are still pending. The appeal rate is 10/40 = 25%. Among decided appeals, 3/8 = 37.5% overturned. Record the eight appeal decisions under their original IDs; do not report 48 disputes or erase three first decisions. Do not call the two pending cases confirmed outcomes.",
    "Có 40 quyết định lần đầu. Mười vụ có đề nghị xem lại. Cuối tháng, tám đề nghị đã có kết quả, trong đó ba làm đổi quyết định ban đầu; hai đề nghị vẫn chờ. Tỷ lệ đề nghị xem lại là 10/40 = 25%. Trong số đã có kết quả, tỷ lệ thay đổi quyết định là 3/8 = 37,5%. Ghi tám kết quả dưới mã tranh chấp gốc; không báo thành 48 vụ hay xóa ba quyết định ban đầu. Hai hồ sơ đang chờ chưa phải kết quả đã xác nhận.",
  ),
  variationTitle: t(
    "A later resolution changes the later snapshot",
    "Có kết quả sau thì cập nhật báo cáo kỳ sau",
  ),
  variation: t(
    "In the next snapshot, suppose both pending appeals are decided and both uphold the first outcome. The resolved-appeal rate of overturn becomes 3/10 = 30% for the original cohort. The old snapshot remains correct for its own date.",
    "Ở kỳ sau, giả sử hai hồ sơ đang chờ đều có kết quả và đều giữ nguyên quyết định đầu. Với nhóm gốc, tỷ lệ thay đổi trong số đã xử lý nay là 3/10 = 30%. Báo cáo kỳ trước vẫn đúng tại ngày chốt cũ.",
  ),
  practice: [
    t(
      "For 60 first decisions, 12 are appealed. Nine have a result, of which three overturn the first decision. Report the rates and the number that remain pending.",
      "Trong 60 quyết định lần đầu, 12 vụ có đề nghị xem lại. Chín vụ đã có kết quả, trong đó ba vụ đổi quyết định ban đầu. Báo hai tỷ lệ và số còn chờ.",
    ),
    t(
      "12/60 = 20% were appealed. Among decided appeals, 3/9 is about 33.3% overturned. Three cases are still pending. The appeal result is not a failure rate for all 60 first reviews.",
      "Tỷ lệ đề nghị xem lại là 12/60 = 20%. Trong các hồ sơ đã có kết quả, 3/9, tức khoảng 33,3%, đổi quyết định. Còn ba vụ đang chờ. Không gọi tỷ lệ trong nhóm xem lại là tỷ lệ sai của cả 60 lần duyệt đầu.",
    ),
  ],
  check: [
    t(
      "Why keep the original decision when an appeal overturns it?",
      "Vì sao phải lưu quyết định ban đầu dù kết quả xem lại đã thay đổi nó?",
    ),
    t(
      "It shows what was decided then and lets a reviewer reconstruct the change.",
      "Để thấy quyết định tại thời điểm đó và truy lại được vì sao kết quả thay đổi.",
    ),
    t(
      "It counts as a separate underlying dispute.",
      "Vì phải tính thêm một vụ tranh chấp khác.",
    ),
    t(
      "It means the appeal cannot change the operative outcome.",
      "Vì xem lại không được thay đổi kết quả đang áp dụng.",
    ),
  ],
  minutes: 27,
});
