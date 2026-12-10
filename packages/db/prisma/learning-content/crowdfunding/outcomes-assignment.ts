import { crowdLesson, t } from "./model";

export const readingOutcomesAssignment = crowdLesson({
  key: "measure-a-randomized-offer-without-dropping-nonparticipants",
  title: t(
    "Evaluate the reminder offer, not only borrowers who opened it",
    "Đánh giá việc gửi lời nhắc, không chỉ người đã mở xem",
  ),
  concept: t(
    "An evaluation of offering a reminder should keep everyone in the group to which they were assigned, including people who ignored the offer. Comparing only those who opened a reminder with the control group can reintroduce differences the original randomization was meant to balance.",
    "Muốn đánh giá việc gửi lời nhắc, hãy giữ mọi người trong nhóm được phân ban đầu, kể cả người không mở xem. Nếu chỉ so người đã mở với nhóm đối chiếu, có thể làm xuất hiện lại khác biệt giữa người vay mà cách chia ngẫu nhiên vốn giúp cân bằng.",
  ),
  method: t(
    "In a fictional randomized study, 100 eligible borrowers are assigned an offer of a reminder and 100 are assigned no new offer. Follow everyone to their original due date. All outcomes are recorded, assignment was implemented as planned, and assume no spillovers between groups. This analysis estimates a difference for the offer, not the act of reading.",
    "Trong thử nghiệm ngẫu nhiên giả định, 100 người đủ điều kiện được phân vào nhóm gửi lời nhắc và 100 người không nhận thêm lời nhắc mới. Theo dõi đến hạn ban đầu. Có đủ kết quả, phân nhóm đúng kế hoạch, và giả sử không có ảnh hưởng lan giữa hai nhóm. Phép so đo việc được gửi lời nhắc, không đo riêng việc đọc nó.",
  ),
  worked: t(
    "| Assignment | Assigned | Paid on time | On-time share |\n| --- | ---: | ---: | ---: |\n| Reminder offered | 100 | 78 | 78% |\n| No offer | 100 | 70 | 70% |\n\nThe observed assignment contrast is 8 percentage points. In the offered group, 60 opened the reminder and 54 of those paid on time (90%). The others paid on time in 24 of 40 cases (60%). Do not subtract 70% from 90% and call the 20 points the effect of reading: people who opened may differ in motivation, access, or repayment capacity. The eight-point contrast is a sample estimate with uncertainty.",
    "| Phân nhóm | Số được phân | Trả đúng hạn | Tỷ lệ đúng hạn |\n| --- | ---: | ---: | ---: |\n| Được gửi lời nhắc | 100 | 78 | 78% |\n| Không gửi thêm | 100 | 70 | 70% |\n\nChênh lệch theo nhóm được phân là 8 điểm phần trăm. Ở nhóm được gửi, 60 người mở và 54 trong số đó trả đúng hạn (90%). Nhóm còn lại có 24 trên 40 người đúng hạn (60%). Không lấy 90% trừ 70% rồi gọi 20 điểm là tác động của việc đọc: người mở có thể khác về động lực, khả năng tiếp cận hoặc khả năng trả nợ. Mức 8 điểm là ước lượng từ mẫu, vẫn có độ bất định.",
  ),
  variationTitle: t(
    "Keep an unknown outcome separate from a missed payment",
    "Tách kết quả không rõ khỏi khoản không trả đúng hạn",
  ),
  variation: t(
    "Suppose the control arm later finds six outcomes previously classified on time were not actually verified. Then only 64 of 100 are verified on time; at most 70 can be on time if all six unknowns turn out timely. Complete-case comparison would change the original denominator. Investigate the missing evidence and report a range of contrasts until verified.",
    "Giả sử sau đó phát hiện sáu khoản từng ghi đúng hạn ở nhóm không gửi thực ra chưa xác minh. Khi đó chỉ có 64 trên 100 đúng hạn đã xác nhận; nhiều nhất 70 nếu cả sáu khoản chưa rõ đều đúng hạn. Nếu chỉ tính hồ sơ đầy đủ thì mẫu số ban đầu bị đổi. Kiểm tra chứng từ thiếu và báo khoảng chênh lệch cho đến khi biết rõ.",
  ),
  practice: [
    t(
      "In another pilot, 50 were assigned an offer and 50 were not. On-time totals are 41 and 37. Only 25 of the offered borrowers opened it. Compute the assignment contrast and name an unanswered question.",
      "Thử nghiệm khác có 50 người được gửi và 50 người không. Đúng hạn lần lượt 41 và 37. Chỉ 25 người trong nhóm được gửi mở lời nhắc. Tính chênh lệch theo cách phân nhóm và nêu điều chưa trả lời được.",
    ),
    t(
      "The contrast is 41 / 50 − 37 / 50 = 8 percentage points. This does not isolate the effect of reading the message. It also does not prove the same benefit in a different population or justify a budget without costs and uncertainty.",
      "Chênh lệch là 41 / 50 − 37 / 50 = 8 điểm phần trăm. Số này chưa tách được tác động của việc đọc tin, cũng không bảo đảm lợi ích như vậy ở nhóm khác hay đủ căn cứ lập ngân sách khi chưa tính chi phí và độ bất định.",
    ),
  ],
  check: [
    t(
      "Where does a borrower who was offered but did not open a reminder belong?",
      "Người được gửi nhưng không mở lời nhắc vẫn thuộc nhóm nào khi phân tích?",
    ),
    t(
      "In the offered group as originally assigned.",
      "Nhóm được gửi theo phân bổ ban đầu.",
    ),
    t(
      "In the control group because they ignored the offer.",
      "Nhóm đối chiếu vì họ không mở.",
    ),
    t(
      "Outside the evaluation regardless of outcome.",
      "Loại khỏi phân tích dù kết quả thế nào.",
    ),
  ],
  minutes: 38,
});
