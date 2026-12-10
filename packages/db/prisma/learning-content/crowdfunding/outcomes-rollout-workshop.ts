import { crowdLesson, crowdPractice, t } from "./model";

export const rolloutEvidenceFile =
  crowdPractice + "/rollout-evidence-by-organizer.csv";

export const readingRolloutEvidence = crowdLesson({
  key: "assess-a-rollout-when-outcomes-are-not-fully-verified",
  title: t(
    "Decide whether pilot evidence clears a rollout threshold",
    "Xem bằng chứng thử nghiệm đã đủ để triển khai rộng chưa",
  ),
  concept: t(
    "A rollout decision needs a stated threshold and a comparison that keeps unknown outcomes in view. A confirmed-at-cutoff rate is not necessarily the final observed rate. Bound the contrast before making assumptions about missing records, and keep the separate question of causality open.",
    "Quyết định triển khai rộng cần có ngưỡng đã định và phép so không bỏ qua kết quả còn thiếu. Tỷ lệ đã xác nhận lúc chốt chưa chắc là tỷ lệ sau khi có đủ hồ sơ. Hãy tính khoảng chênh lệch có thể có trước khi giả định về phần thiếu, và xét riêng câu hỏi có phải do chính sách gây ra hay không.",
  ),
  method: t(
    "Open the original [rollout evidence CSV](" +
      rolloutEvidenceFile +
      "). The pilot regions volunteered; there was no random assignment. The outcome is delivery within 30 days on eligible closed campaigns. All campaigns are at least 30 days old. A and B identify the comparison arm and organizer history, C is number of campaigns, D verified on-time, E unknown, and F number on time in that arm and category in a separate earlier comparison period with the same counts and complete records. For the current period, every campaign not in D or E was verified late. The pre-set evidence rule is a platform-wide lower contrast of at least four percentage points and a lower contrast of at least zero for first-time organizers. Meeting the rule can justify continuing the rollout assessment, not a causal claim or automatic launch.",
    "Mở [CSV bằng chứng triển khai](" +
      rolloutEvidenceFile +
      "). Các khu thử tự đăng ký tham gia, không phân nhóm ngẫu nhiên. Kết quả cần đo là giao trong 30 ngày ở các chiến dịch đã đóng đủ điều kiện. Tất cả đều đã qua ít nhất 30 ngày. A và B ghi nhóm so sánh và kinh nghiệm tổ chức; C là số chiến dịch, D số đã xác nhận giao đúng hạn, E số chưa rõ, F số giao đúng hạn ở cùng nhóm, cùng loại trong một kỳ trước riêng biệt, với cùng số chiến dịch và đủ dữ liệu. Ở kỳ này, ngoài các trường hợp trong D hoặc E, còn lại đều đã xác nhận giao trễ. Quy tắc định trước: cận dưới chênh lệch toàn nền tảng phải đạt ít nhất bốn điểm phần trăm, và cận dưới ở nhóm tổ chức lần đầu không được âm. Đạt quy tắc thì có thể tiếp tục xem xét triển khai, chưa đủ để kết luận nhân quả hay tự động áp dụng.",
  ),
  worked: t(
    "With the header in row 1, enter =D2/C2 in G2 and =(D2+E2)/C2 in H2 for the lower and upper on-time rates, then fill down. Pilot repeat organizers yield 54/80 to 58/80, or 67.5% to 72.5%; comparison repeat organizers yield 61/100 to 65/100, or 61% to 65%. The smallest repeat-organizer contrast is 67.5% - 65% = 2.5 points; the largest is 72.5% - 61% = 11.5. The extremes ask what is possible if remaining records resolve in opposite directions. They are bounds from missing outcomes, not sampling confidence limits.",
    "Với dòng 1 làm tiêu đề, ở G2 nhập =D2/C2 và ở H2 nhập =(D2+E2)/C2 để tính cận dưới và cận trên của tỷ lệ đúng hạn, rồi sao chép xuống. Nhóm thử từng tổ chức có khoảng 54/80 đến 58/80, tức 67,5% đến 72,5%. Nhóm đối chiếu từng tổ chức có khoảng 61/100 đến 65/100, tức 61% đến 65%. Chênh lệch nhỏ nhất là 67,5% - 65% = 2,5 điểm; lớn nhất là 72,5% - 61% = 11,5 điểm. Hai cận xét trường hợp dữ liệu còn thiếu được xác minh theo hai hướng trái nhau. Đây là giới hạn do thiếu kết quả, không phải khoảng tin cậy do lấy mẫu.",
  ),
  variationTitle: t(
    "Resolve missing files without changing the denominator",
    "Xác minh hồ sơ thiếu mà không đổi mẫu số",
  ),
  variation: t(
    "Suppose two repeat and three first-time pilot records formerly unknown are verified on time, with no other changes. Pilot verified rises from 76 to 81 and its unknown count falls from ten to five. The overall lower contrast becomes 81/120 - 98/160 = 6.25 points. The first-time lower contrast rises to 25/40 - 33/60 = 7.5 points. Both guardrails now pass, but the regions that volunteered may still differ from comparison regions.",
    "Giả sử xác minh đúng hạn thêm hai hồ sơ chưa rõ của đơn vị từng tổ chức và ba hồ sơ của đơn vị lần đầu trong nhóm thử, không đổi gì khác. Số đúng hạn đã xác nhận tăng từ 76 lên 81, số chưa rõ giảm từ mười còn năm. Cận dưới toàn bộ thành 81/120 - 98/160 = 6,25 điểm. Cận dưới nhóm lần đầu tăng thành 25/40 - 33/60 = 7,5 điểm. Lúc này đạt cả hai điều kiện, nhưng khu tự đăng ký vẫn có thể khác khu đối chiếu.",
  ),
  practice: [
    t(
      "Use the original CSV. Pool counts before computing each arm's overall bounds. Find the overall and first-time contrast bounds and assess both preset thresholds. Use F to compare the earlier rates within each organizer category. In your recommendation state what checking that earlier record does and does not tell you.",
      "Dùng CSV gốc. Cộng số đếm trước rồi mới tính cận cho từng nhóm. Tính khoảng chênh lệch toàn bộ và riêng nhóm lần đầu, rồi đối chiếu với hai ngưỡng đặt trước. Dùng F so tỷ lệ ở kỳ trước trong từng loại đơn vị tổ chức. Trong đề xuất, nêu rõ kiểm tra kỳ trước cho biết và không cho biết điều gì.",
    ),
    t(
      "Overall, pilot is 76/120 to 86/120 and comparison 91/160 to 98/160. The contrast is roughly 2.08 to 14.79 points, so it does not clear the four-point lower bound. For first-time organizers the contrast is 22/40 - 33/60 through 28/40 - 30/60, or 0 to 20 points, meeting its guardrail. Prior rates match by category (60% repeat, 50% first-time); that cannot rule out selection, different trends or a new shock after the pilot began. Keep existing scope while verifying the missing cases. Do not describe the contrast as a proven effect of the workflow.",
      "Tính chung, nhóm thử từ 76/120 đến 86/120, nhóm đối chiếu từ 91/160 đến 98/160. Chênh khoảng 2,08 đến 14,79 điểm, chưa đạt yêu cầu cận dưới bốn điểm. Ở nhóm lần đầu, chênh từ 22/40 - 33/60 đến 28/40 - 30/60, tức 0 đến 20 điểm, đạt điều kiện riêng. Tỷ lệ kỳ trước bằng nhau trong từng loại (đã từng tổ chức 60%, lần đầu 50%); không vì thế mà loại được khác biệt do cách chọn khu, khác xu hướng hoặc biến động mới sau khi bắt đầu. Giữ phạm vi hiện tại để xác minh hồ sơ thiếu. Không báo mức chênh là tác động đã chứng minh của quy trình.",
    ),
  ],
  check: [
    t(
      "Which inputs give the worst-case pilot-minus-comparison contrast?",
      "Dùng số nào để tính chênh lệch thử trừ đối chiếu thấp nhất có thể?",
    ),
    t(
      "Pilot lower rate minus comparison upper rate.",
      "Cận dưới nhóm thử trừ cận trên nhóm đối chiếu.",
    ),
    t(
      "Pilot lower rate minus comparison lower rate.",
      "Cận dưới nhóm thử trừ cận dưới nhóm đối chiếu.",
    ),
    t(
      "Pilot upper rate minus comparison lower rate.",
      "Cận trên nhóm thử trừ cận dưới nhóm đối chiếu.",
    ),
  ],
  minutes: 49,
  workshop: true,
});
