import { crowdLesson, t } from "./model";

export const readingOutcomesValue = crowdLesson({
  key: "find-the-contact-benefit-needed-before-adopting-a-review-rule",
  title: t(
    "A better flag is worth paying for only if follow-up helps enough",
    "Cảnh báo tốt hơn chỉ đáng chi tiền nếu việc liên hệ giúp đủ nhiều",
  ),
  concept: t(
    "A flagged case is not a prevented loss. A decision model can ask how much benefit a follow-up would need to justify its cost. Keep a scenario value for a useful contact separate from the amount that would have been lost and from any causal effect that has actually been estimated.",
    "Báo đúng một hồ sơ chưa có nghĩa đã tránh được tổn thất. Mô hình ra quyết định có thể hỏi việc liên hệ phải đem lại bao nhiêu lợi ích mới bù được chi phí. Tách giá trị giả định của một lượt liên hệ đúng khỏi số tiền có thể mất và khỏi tác động nhân quả đã thực sự đo được.",
  ),
  method: t(
    "Two rules are tested on the same closed cohort's known late-payment labels, with no follow-up actually delivered. Rule A flags 30 borrowers, 12 of whom are late; B flags 40, 15 late. Assume every flagged borrower receives one contact, costing 40 thousand VND. For the scenario, only contacts to borrowers who would otherwise pay late produce a benefit. Call the assumed average monetary benefit per such contact V.",
    "Hai quy tắc được kiểm tra trên cùng nhóm đã có đủ kết quả, chưa áp dụng liên hệ thực tế. A báo 30 người, trong đó 12 trả trễ; B báo 40 người, trong đó 15 trễ. Giả sử mỗi người được báo sẽ được liên hệ một lần, chi phí 40 nghìn đồng. Trong kịch bản, chỉ liên hệ đúng người vốn sẽ trả trễ mới có lợi ích. Gọi V là lợi ích tiền tệ bình quân giả định trên một lượt như vậy.",
  ),
  worked: t(
    "| Rule | Flagged borrowers | Actually late among them | Cost, thousand VND | Scenario net |\n| --- | ---: | ---: | ---: | ---: |\n| A | 30 | 12 | 1,200 | 12V − 1,200 |\n| B | 40 | 15 | 1,600 | 15V − 1,600 |\n\nB adds three potentially useful contacts and costs another 400 thousand. B exceeds A only when 3V > 400, or V > about 133.33 thousand VND. At V = 100, A breaks even and B is −100; at V = 160, A yields 720 and B yields 800. The extra contacts alone do not prove a positive return.",
    "| Quy tắc | Số người được báo | Thực tế trễ trong số đó | Chi phí (nghìn đồng) | Còn lại theo kịch bản |\n| --- | ---: | ---: | ---: | ---: |\n| A | 30 | 12 | 1.200 | 12V − 1.200 |\n| B | 40 | 15 | 1.600 | 15V − 1.600 |\n\nB thêm ba lượt liên hệ có thể hữu ích và tốn thêm 400 nghìn. B hơn A chỉ khi 3V > 400, tức V phải trên khoảng 133,33 nghìn đồng. Với V = 100, A hòa vốn còn B là −100; với V = 160, A còn 720 còn B còn 800. Chỉ thấy thêm người được báo không chứng minh có lãi.",
  ),
  variationTitle: t(
    "Add a genuine capacity constraint",
    "Đưa giới hạn nhân sự thật vào phép so",
  ),
  variation: t(
    "With only 35 contact slots, B as defined is infeasible even at a high V. Keeping the first 35 cases is a different rule. Check its actual ordered list and outcome counts instead of scaling the old 15 proportionally.",
    "Chỉ có 35 suất liên hệ thì B như đã định nghĩa không khả thi dù V cao. Giữ 35 hồ sơ đầu là quy tắc khác. Xem danh sách có thứ tự và đếm kết quả thật, không lấy 15 nhân theo tỷ lệ.",
  ),
  practice: [
    t(
      "The cost rises to 55 thousand per contact and there are 45 slots. Compute the new threshold on V for preferring B to A, and say what evidence would support using it.",
      "Chi phí tăng lên 55 nghìn mỗi lượt và có 45 suất. Tính ngưỡng V mới để ưu tiên B hơn A, rồi nêu bằng chứng cần có để áp dụng quyết định đó.",
    ),
    t(
      "Ten added contacts now cost 550 thousand. B wins if three added useful contacts are each worth more than 550 / 3, about 183.33 thousand on average. Use outcome and spending records for estimated costs, and a causal follow-up design to estimate actual benefit.",
      "Mười lượt thêm tốn 550 nghìn. B hơn nếu lợi ích bình quân mỗi lượt trong ba lượt đúng tăng thêm vượt 550 / 3, khoảng 183,33 nghìn. Dùng hồ sơ chi để kiểm tra chi phí, và thiết kế đánh giá tác động để ước tính lợi ích do liên hệ.",
    ),
  ],
  check: [
    t(
      "What can you conclude once a higher-capacity rule has found three more borrowers who were late?",
      "Biết quy tắc dùng nhiều suất hơn tìm thêm ba người vốn trả trễ thì kết luận gì?",
    ),
    t(
      "Targeting improved in that scenario; financial benefit still depends on what contact changes.",
      "Chọn đúng đối tượng hơn trong kịch bản; lợi ích tiền tệ còn tùy việc liên hệ làm thay đổi gì.",
    ),
    t("Three late payments were prevented.", "Đã ngăn được ba khoản trả trễ."),
    t(
      "Every contact is worth the entire loan amount.",
      "Mỗi lượt liên hệ có giá trị bằng cả khoản vay.",
    ),
  ],
  minutes: 36,
});
