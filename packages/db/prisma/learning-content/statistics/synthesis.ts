import { p } from "../textbook-path/model";
import { workshopContent } from "./chapter-tools";

const pilotRows = "| A | 56 | 24 |\n| B | 44 | 36 |";
const historicalRows = [
  "| 2 | 11 |",
  "| 3 | 11 |",
  "| 4 | 12 |",
  "| 5 | 14 |",
  "| 6 | 16 |",
  "| 7 | 18 |",
  "| 8 | 21 |",
  "| 9 | 25 |",
].join("\n");

const [content, contentVi] = workshopContent(
  p(
    "A fictional distribution center must make two separate decisions. Keep the evidence for them distinct. Work on paper or in a spreadsheet.\n\n**Study 1: Which packing layout should the center adopt?** During one week, the center assigned 160 eligible orders at random, 80 to each layout. No two orders were from the same customer and no order switched layout. The outcome is completion within 30 minutes of assignment. Every outcome was recorded. Before the experiment, the center decided that adoption of A instead of B requires the entire 95% confidence interval for the improvement to be above +10 percentage points. Treat the units as independent for this exercise.\n\n| Assigned layout | Within 30 minutes | More than 30 minutes |\n| --- | ---: | ---: |\n" +
      pilotRows +
      "\n\n**Study 2: Can the center schedule a large transfer using its old model?** In a separate week, eight warehouse transfers run under B were recorded. Each row is a different transfer. The predictor is the count of carts; the response is staging time in minutes. An analyst gives the fitted line ŷ = 5 + 2x. A manager wants to promise a time for one future transfer requiring 15 carts.\n\n| Carts | Staging time (minutes) |\n| ---: | ---: |\n" +
      historicalRows +
      "\n\nFor the normal interval on the difference of rates, use 1.96 as the 95% critical value and use separate group rates to estimate uncertainty.",
    "Một trung tâm phân phối giả lập cần đưa ra hai quyết định riêng. Không trộn bằng chứng của hai nghiên cứu. Có thể làm trên giấy hoặc bảng tính.\n\n**Nghiên cứu 1: Nên áp dụng cách bố trí đóng gói nào?** Trong một tuần, trung tâm phân ngẫu nhiên 160 đơn đủ điều kiện, mỗi cách bố trí nhận 80 đơn. Không có hai đơn của cùng một khách và không đơn nào đổi cách bố trí. Kết quả cần xét là hoàn tất trong 30 phút kể từ khi phân đơn. Mọi kết quả đều được ghi nhận. Trước thử nghiệm, trung tâm quy định chỉ chọn A thay B nếu toàn bộ khoảng tin cậy 95% của mức cải thiện nằm trên +10 điểm phần trăm. Trong bài này, coi các đơn là độc lập.\n\n| Bố trí được phân | Trong 30 phút | Quá 30 phút |\n| --- | ---: | ---: |\n" +
      pilotRows +
      "\n\n**Nghiên cứu 2: Có dùng được mô hình cũ để xếp lịch cho một chuyến chuyển hàng lớn không?** Trong một tuần khác, trung tâm ghi lại tám chuyến chuyển hàng với cách bố trí B. Mỗi dòng là một chuyến riêng biệt. Biến giải thích là số xe đẩy; kết quả là số phút chuẩn bị hàng. Nhà phân tích cho đường ước lượng ŷ = 5 + 2x. Quản lý muốn cam kết số phút cho một chuyến mới cần 15 xe đẩy.\n\n| Số xe đẩy | Thời gian chuẩn bị (phút) |\n| ---: | ---: |\n" +
      historicalRows +
      "\n\nKhi lập khoảng chuẩn cho chênh lệch tỷ lệ, dùng hệ số tới hạn 95% là 1,96 và dùng tỷ lệ riêng của từng nhóm để tính độ bất định.",
  ),
  p(
    "Write a short recommendation for both decisions and include a one-page calculation appendix.\n\n1. Identify the unit, two denominators, and outcome in Study 1. Compute A minus B in percentage points and a 95% interval. State what random assignment helps establish, and what it does not establish about other weeks or sites.\n2. Compare the full interval with zero and with the +10-point adoption criterion. Keep the two conclusions separate. Say what evidence could change the adoption recommendation.\n3. Use the supplied line in Study 2 to calculate the eight residuals. Describe the residual pattern. Show the mechanical prediction at 15 and explain whether it is defensible for one future transfer. Explain why an interval for the average transfer would not provide the required individual bound.\n4. Propose one next measurement for each decision. In the appendix show the formulas, denominators, signs and units. Your report should let another reader reproduce the numbers and agree or disagree with your reasoning.",
    "Viết kiến nghị ngắn cho cả hai quyết định, kèm một trang phụ lục tính toán.\n\n1. Xác định đơn vị, hai mẫu số và kết quả của nghiên cứu 1. Tính A trừ B theo điểm phần trăm và lập khoảng tin cậy 95%. Trình bày phân công ngẫu nhiên giúp kết luận gì, và chưa cho biết gì về tuần khác hoặc cơ sở khác.\n2. So toàn bộ khoảng với 0 và với ngưỡng áp dụng +10 điểm. Trình bày hai kết luận riêng. Nêu bằng chứng nào có thể làm thay đổi kiến nghị áp dụng.\n3. Dùng đường đã cho trong nghiên cứu 2 để tính tám phần dư. Mô tả dạng phần dư. Tính kết quả khi thay 15 vào công thức và giải thích có đủ căn cứ dùng số đó cho một chuyến mới không. Giải thích vì sao khoảng cho thời gian trung bình không phải phạm vi dự đoán cần dùng cho một chuyến riêng lẻ.\n4. Đề xuất một phép đo tiếp theo cho mỗi quyết định. Trong phụ lục, ghi công thức, mẫu số, dấu và đơn vị. Báo cáo cần đủ rõ để người đọc kiểm lại từng số và đánh giá cách lập luận.",
  ),
  p(
    "**Decision 1: Do not adopt yet under the stated rule.** One order is one unit. A has 56/80 = 70% within 30 minutes and B has 44/80 = 55%. The estimated improvement is +15 percentage points. The unpooled SE is √(0.70 × 0.30/80 + 0.55 × 0.45/80) ≈ 0.07562. The 95% interval is about [+0.18, +29.82] percentage points. It excludes zero by a small amount under this method; this is not the same as clearing +10 points. The interval spans improvements smaller and larger than 10. Random assignment supports an effect comparison for the experiment under the stated conditions. It does not by itself establish a similar effect at other sites, weeks or for other order types. Repeat the randomized comparison on a larger set representing the planned operations, keeping the outcome, eligible unit and decision threshold fixed.\n\n**Decision 2: Do not promise a time from the old line.** Residuals in order of increasing carts are (+2, 0, −1, −1, −1, −1, 0, +2) minutes. The line tends to underestimate at the ends and overestimate in the middle. The data end at 9 carts; inserting 15 gives 35 minutes, but that is an unsupported extrapolation, not a service promise. An interval for a mean omits the variation of a new individual transfer. Even a correctly calculated prediction interval would rely on an appropriate model at 15 carts; the current data do not justify that assumption. Collect comparable B transfers near 15 carts, check whether a straight mean relationship fits, and use independent validation before making a scheduling claim.\n\n**Check before submitting:** Are the two studies separate, the rate difference in percentage points, the residuals in minutes, and both recommendations tied to evidence and its limits?",
    "**Quyết định 1: Chưa áp dụng A theo quy tắc đã đặt.** Đơn vị là một đơn hàng. Tỷ lệ hoàn tất trong 30 phút của A là 56/80 = 70%; của B là 44/80 = 55%. Mức cải thiện ước lượng là +15 điểm phần trăm. Sai số chuẩn không gộp bằng √(0,70 × 0,30/80 + 0,55 × 0,45/80) ≈ 0,07562. Khoảng tin cậy 95% xấp xỉ từ +0,18 đến +29,82 điểm phần trăm. Theo phương pháp này, khoảng vừa đủ để loại 0, nhưng không nằm hoàn toàn trên +10 điểm. Khoảng chứa cả mức cải thiện dưới lẫn trên 10. Phân công ngẫu nhiên giúp so tác động của hai cách bố trí trong điều kiện thử nghiệm; không tự xác nhận tác động tương tự ở cơ sở khác, tuần khác hay loại đơn khác. Nên lặp thử nghiệm ngẫu nhiên với nhiều đơn hơn, đại diện cho hoạt động dự kiến, đồng thời giữ nguyên kết quả cần đo, tiêu chí đủ điều kiện và ngưỡng quyết định.\n\n**Quyết định 2: Không cam kết thời gian dựa vào đường cũ.** Theo thứ tự tăng dần của số xe, phần dư là (+2, 0, −1, −1, −1, −1, 0, +2) phút. Đường có xu hướng dự đoán thấp ở hai đầu và cao ở giữa. Dữ liệu chỉ đến 9 xe; thay 15 vào công thức được 35 phút, nhưng đây là ngoại suy thiếu căn cứ, không phải cam kết. Khoảng cho trung bình không tính dao động của một chuyến riêng lẻ. Ngay cả khoảng dự đoán tính đúng công thức cũng cần mô hình phù hợp tại 15 xe; dữ liệu hiện tại chưa bảo đảm giả định đó. Hãy thu thêm chuyến tương đương theo bố trí B ở gần 15 xe, kiểm tra dạng quan hệ và kiểm chứng trên dữ liệu độc lập trước khi dùng để xếp lịch.\n\n**Tự kiểm trước khi nộp:** Đã tách hai nghiên cứu chưa? Chênh lệch tỷ lệ có ghi theo điểm phần trăm, phần dư theo phút không? Mỗi kiến nghị đã nêu rõ bằng chứng và giới hạn chưa?",
  ),
);

export const statisticsSynthesis = {
  id: "statistics-synthesis-evidence-and-decisions",
  type: "LESSON_EXPLORATION" as const,
  estimatedMinutes: 65,
  title: "Synthesis: Make two decisions from different kinds of evidence",
  titleVi: "Bài tổng hợp: dùng bằng chứng phù hợp cho hai quyết định",
  content,
  contentVi,
};
