import { crowdLesson, t } from "./model";

export const readingLaunchDemand = crowdLesson({
  key: "turn-a-waitlist-into-a-paid-order-scenario",
  title: t(
    "A waitlist is not a paid order forecast",
    "Danh sách quan tâm chưa phải dự báo số đơn đã trả tiền",
  ),
  concept: t(
    "Count people, pledges, and cleared payments separately. Estimated participation applies to a stated population and cutoff. A conversion scenario helps decide whether to open a campaign, but it does not satisfy a collection condition that requires actual funds.",
    "Tách số người quan tâm, số cam kết và số khoản đã thanh toán. Tỷ lệ dự kiến phải gắn với một nhóm và một khoảng thời gian cụ thể. Kịch bản chuyển đổi giúp cân nhắc có mở chiến dịch không, nhưng không thay được tiền thực thu khi điều khoản đòi đã thu đủ.",
  ),
  method: t(
    "A tool-kit workshop deduplicates its waitlist to 150 people. Each can pledge for one kit priced at 500 thousand VND. Assume 70% pledge by close and 90% of those payments clear within the stated collection window. Its proposed trigger is settled contributions of at least 45 million VND. These are planning assumptions; use whole orders when checking the trigger and show the continuous expectation separately.",
    "Xưởng lọc danh sách quan tâm còn 150 người khác nhau. Mỗi người có thể góp cho một bộ giá 500 nghìn đồng. Giả sử 70% cam kết trước hạn, và 90% khoản trong số đó thanh toán thành công trong thời gian thu. Điều kiện dự kiến là thực thu ít nhất 45 triệu đồng. Đây là giả định để lập kế hoạch; khi xét ngưỡng dùng số đơn nguyên và báo riêng số kỳ vọng chưa làm tròn.",
  ),
  worked: t(
    "Expected pledges are 150 × 0.70 = 105. Expected settlements are 105 × 0.90 = 94.5, equivalent to 47.25 million VND in a continuous budget. Exactly 90 cleared orders are needed, because 45 / 0.5 = 90. If the observed count is 94, settled cash is 47 million and the trigger is met. If only 89 clear, cash is 44.5 million and it is not. Do not round the expectation into an assertion that 95 people will pay.",
    "Số cam kết kỳ vọng là 150 × 0,70 = 105. Số thanh toán thành công kỳ vọng là 105 × 0,90 = 94,5, tương ứng 47,25 triệu đồng trong dự toán dùng số chưa làm tròn. Cần đúng 90 đơn đã thu để đạt ngưỡng vì 45 / 0,5 = 90. Nếu quan sát thấy 94 đơn, thu 47 triệu và đạt. Nếu chỉ 89 đơn, thu 44,5 triệu và chưa đạt. Không làm tròn số kỳ vọng rồi khẳng định sẽ có 95 người trả tiền.",
  ),
  variationTitle: t(
    "Where is the fragile step?",
    "Bước nào dễ làm kế hoạch hụt mục tiêu?",
  ),
  variation: t(
    "If the pledge share stays at 70% but only 82% of those payments clear, the expected settled count drops to 86.1. A better campaign page might improve pledges, but payment follow-up or a different collection method addresses the changed assumption more directly. Verify failure reasons instead of billing a backer twice.",
    "Nếu tỷ lệ cam kết vẫn 70% nhưng chỉ 82% trong số đó trả thành công, số thực thu kỳ vọng giảm còn 86,1 đơn. Trang giới thiệu tốt hơn có thể tăng cam kết, nhưng hỗ trợ bước thanh toán hoặc đổi cách thu phù hợp hơn với giả định vừa đổi. Kiểm tra lý do lỗi thay vì thu người góp lần nữa khi chưa rõ.",
  ),
  practice: [
    t(
      "Suppose 100 people make one commitment each. What minimum share of those payments must clear to reach 45 million at the same price? What if there are 95 commitments?",
      "Giả sử 100 người cam kết mỗi người một đơn. Với cùng giá, tối thiểu bao nhiêu phần trăm phải thanh toán thành công để đủ 45 triệu? Nếu chỉ còn 95 cam kết thì sao?",
    ),
    t(
      "Ninety must clear in both cases. That is 90 / 100 = 90% or 90 / 95 ≈ 94.74%, respectively. The required share changes because the count of pledges changes, while the funding condition stays fixed.",
      "Cả hai đều cần 90 đơn đã thu. Tỷ lệ cần là 90 / 100 = 90% hoặc 90 / 95 ≈ 94,74%. Tỷ lệ đổi vì số cam kết đổi, còn điều kiện tiền thu giữ nguyên.",
    ),
  ],
  check: [
    t(
      "Which observation is enough to declare that the stated collection trigger was met?",
      "Quan sát nào đủ để kết luận đã đạt điều kiện thu của bài?",
    ),
    t(
      "At least 90 valid payments had cleared within the collection window.",
      "Có ít nhất 90 khoản hợp lệ đã thanh toán thành công trong khoảng thu.",
    ),
    t("The waitlist exceeded 90 people.", "Danh sách quan tâm vượt 90 người."),
    t(
      "The expected settled count rounds above 90.",
      "Số đơn thực thu kỳ vọng làm tròn vượt 90.",
    ),
  ],
  minutes: 34,
});
