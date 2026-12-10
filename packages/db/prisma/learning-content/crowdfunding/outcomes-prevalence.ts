import { crowdLesson, t } from "./model";

export const readingOutcomesPrevalence = crowdLesson({
  key: "transport-a-review-rule-when-the-late-payment-rate-changes",
  title: t(
    "The same rule can produce more false alarms in a lower-risk cohort",
    "Cùng quy tắc nhưng nhóm ít rủi ro có thể có nhiều cảnh báo nhầm hơn",
  ),
  concept: t(
    "Precision depends on how common the target event is, even if the rule catches the same fraction of late loans and flags the same fraction of on-time loans. Do not transport the share of useful contacts from one cohort to another without checking the base rate and the rule's behavior.",
    "Tỷ lệ cảnh báo đúng phụ thuộc việc trả trễ thường gặp đến đâu, ngay cả khi quy tắc phát hiện cùng tỷ lệ khoản trễ và báo nhầm cùng tỷ lệ khoản đúng hạn. Không lấy tỷ lệ liên hệ đúng từ nhóm này áp sang nhóm khác nếu chưa kiểm tra tỷ lệ trễ chung và cách quy tắc hoạt động.",
  ),
  method: t(
    "Compare two synthetic cohorts of 200 loans with complete outcomes at a common deadline. Hold recall at 75% and the false-positive rate at 10% for the scenario. Recall divides correctly flagged late cases by all late loans; the false-positive rate divides incorrectly flagged cases by all on-time loans.",
    "So hai nhóm giả định, mỗi nhóm 200 khoản có kết quả đầy đủ tại cùng hạn. Trong kịch bản, giữ tỷ lệ phát hiện khoản trễ ở 75% và tỷ lệ cảnh báo nhầm ở 10%. Tỷ lệ phát hiện lấy số trễ báo đúng chia tất cả khoản trễ; tỷ lệ báo nhầm lấy số đúng hạn bị báo chia tất cả khoản đúng hạn.",
  ),
  worked: t(
    "| Cohort | Late | On time | Correct flags | False flags | Precision among flags |\n| --- | ---: | ---: | ---: | ---: | ---: |\n| A | 40 | 160 | 30 | 16 | 30 / 46 ≈ 65.2% |\n| B | 20 | 180 | 15 | 18 | 15 / 33 ≈ 45.5% |\n\nThe rule's two conditional rates are the same, yet in B fewer than half of flagged loans are actually late. There are also 18 unnecessary contacts rather than 16. That is a scenario with fixed rates, not a claim that a real rule would preserve them across populations.",
    "| Nhóm | Trả trễ | Đúng hạn | Báo đúng khoản trễ | Báo nhầm khoản đúng hạn | Tỷ lệ đúng trong số báo |\n| --- | ---: | ---: | ---: | ---: | ---: |\n| A | 40 | 160 | 30 | 16 | 30 / 46 ≈ 65,2% |\n| B | 20 | 180 | 15 | 18 | 15 / 33 ≈ 45,5% |\n\nHai tỷ lệ theo kết quả trả nợ giữ nguyên nhưng ở B chưa tới nửa cảnh báo là khoản trễ. Số người bị liên hệ không cần thiết cũng tăng từ 16 lên 18. Đây là kịch bản giữ cố định hai tỷ lệ, không có nghĩa quy tắc thật sẽ giữ được chúng khi đổi nhóm.",
  ),
  variationTitle: t(
    "A capacity cap changes the deployed rule",
    "Giới hạn nhân sự làm quy tắc thực tế khác quy tắc trên giấy",
  ),
  variation: t(
    "With 35 available contacts, B fits and A does not. If A selects only the first 35 people, neither its precision nor recall can be inferred without their actual ordering and outcomes. Test the capped rule separately.",
    "Nếu chỉ liên hệ được 35 người, B phù hợp còn A vượt số chỗ. Nếu A chỉ lấy 35 người đầu, chưa tính được tỷ lệ báo đúng hay tỷ lệ phát hiện nếu không biết thứ tự và kết quả của họ. Phải đánh giá riêng quy tắc có giới hạn.",
  ),
  practice: [
    t(
      "For a cohort of 200 with 60 late loans, use the same rates. Count correct flags, false flags and the precision. Can a team with 55 contacts use all those flags?",
      "Nhóm 200 khoản có 60 khoản trễ, dùng hai tỷ lệ cũ. Tính số báo đúng, báo nhầm và tỷ lệ đúng trong số báo. Nhóm chỉ liên hệ được 55 người có xử lý hết không?",
    ),
    t(
      "Correct flags are 45 and false flags are 14. Precision is 45 / 59, about 76.3%. The team is four slots short; it needs another rule or more capacity.",
      "Có 45 báo đúng và 14 báo nhầm. Tỷ lệ đúng là 45 / 59, khoảng 76,3%. Nhóm thiếu bốn suất, cần quy tắc chọn tiếp hoặc tăng năng lực.",
    ),
  ],
  check: [
    t(
      "What is the denominator for precision in cohort B?",
      "Mẫu số của tỷ lệ cảnh báo đúng trong nhóm B là gì?",
    ),
    t("All 33 flagged loans.", "Toàn bộ 33 khoản được báo."),
    t("Only the 20 actually late loans.", "Chỉ 20 khoản thực tế trả trễ."),
    t("All 180 on-time loans.", "Toàn bộ 180 khoản đúng hạn."),
  ],
  minutes: 36,
});
