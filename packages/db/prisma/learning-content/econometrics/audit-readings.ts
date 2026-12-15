import { p } from "../textbook-path/model";

export const econometricsOpenBook = "https://www.econometrics-with-r.org/ITER.pdf";
const assigned = {
  review: [p("§3.1, pp. 46–49: Estimating a mean", "Mục 3.1, tr. 46–49: Ước lượng trung bình"), p("Identify the parameter, sample and estimator before reading the R output.", "Xác định tham số, mẫu và công thức ước lượng trước khi đọc kết quả R.")],
  ols: [p("§4.2, pp. 77–80: The least-squares fit", "Mục 4.2, tr. 77–80: Đường hồi quy bình phương nhỏ nhất"), p("Explain what the residual measures and which quantity the fitted line minimizes.", "Giải thích phần dư đo gì và đường hồi quy làm nhỏ nhất đại lượng nào.")],
  multiple: [p("§6.2, pp. 128–131: Regression with several predictors", "Mục 6.2, tr. 128–131: Hồi quy với nhiều biến giải thích"), p("Name what is held fixed when you interpret a partial slope.", "Nêu những biến được giữ cố định khi diễn giải một hệ số góc riêng phần.")],
  inference: [p("§7.2, pp. 147–150: Joint restrictions", "Mục 7.2, tr. 147–150: Kiểm định đồng thời các ràng buộc"), p("Write the full null before making a comparison with the single-coefficient tests.", "Viết đầy đủ giả thuyết không trước khi đối chiếu với các kiểm định từng hệ số.")],
  forms: [p("Ch. 8, pp. 160–163: Comparing fitted functional forms", "Chương 8, tr. 160–163: So sánh dạng hàm qua đường dự báo"), p("Compare predictions at two stated input levels, rather than comparing coefficients with different units.", "So sánh dự báo tại hai mức đầu vào cụ thể thay vì so các hệ số khác đơn vị.")],
  diagnostics: [p("§5.4, pp. 111–114: Nonconstant error variance", "Mục 5.4, tr. 111–114: Phương sai sai số thay đổi"), p("Distinguish an issue with the variance of the errors from an issue with the mean equation.", "Phân biệt vấn đề về phương sai sai số với vấn đề về phương trình trung bình.")],
  time: [p("§14.2, pp. 310–313: Time order and serial correlation", "Mục 14.2, tr. 310–313: Thứ tự thời gian và tự tương quan"), p("Check exactly which dates form a lag pair and which variables would be known at the forecasting date.", "Kiểm tra hai thời điểm tạo thành một cặp trễ và những biến nào đã biết vào ngày lập dự báo.")],
  panel: [p("§10.3, pp. 234–237: Within-entity comparisons", "Mục 10.3, tr. 234–237: So sánh trong cùng một đơn vị"), p("Explain which variation remains after controlling for each entity's fixed level.", "Giải thích phần biến thiên còn lại sau khi kiểm soát mức cố định của từng đơn vị.")],
  binary: [p("§11.1, pp. 247–250: Linear probability models", "Mục 11.1, tr. 247–250: Mô hình xác suất tuyến tính"), p("Express the change between two predictions in percentage points and check the valid probability range.", "Diễn giải mức chênh giữa hai dự báo theo điểm phần trăm và kiểm tra miền hợp lệ của xác suất.")],
} as const;

export const econometricsAuditUnits = Object.keys(assigned) as (keyof typeof assigned)[];
export function econometricsAuditExcerpt(unit: keyof typeof assigned) {
  return { label: assigned[unit][0], pdf: `/course-materials/further-reading/econometrics-hanck-${unit}.pdf`, source: econometricsOpenBook };
}

export function econometricsStudy(unit: keyof typeof assigned, lang: 0 | 1) {
  const item = econometricsAuditExcerpt(unit);
  return [
    lang ? "## Đọc đối chiếu: phương pháp và kết quả" : "## Companion reading: method and results",
    `[${item.label[lang]} (${lang ? "tải PDF tiếng Anh" : "download English PDF"})](${item.pdf}). ${assigned[unit][1][lang]}`,
  ].join("\n\n");
}
