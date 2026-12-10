import { crowdLesson, t } from "./model";

export const readingGovernanceMonitoring = crowdLesson({
  key: "design-a-control-dashboard-that-distinguishes-stock-age-and-throughput",
  title: t(
    "A smaller hold queue does not mean older cases were resolved",
    "Ít hồ sơ bị giữ hơn chưa chắc đã xử lý các ca tồn lâu",
  ),
  concept: t(
    "A dashboard needs a specific denominator, a time boundary, and a status definition. Pending holds are a stock at a point in time; resolutions are a flow within a window. Aging and money describe different dimensions. A case returned for more evidence is not resolved just because staff processed it.",
    "Bảng theo dõi phải ghi rõ mẫu số, mốc thời gian và cách xác định trạng thái. Hồ sơ còn giữ là số tại một mốc; hồ sơ xử lý dứt điểm là số phát sinh trong kỳ. Tuổi hồ sơ và số tiền phản ánh hai khía cạnh khác nhau. Hồ sơ được trả lại để bổ sung chứng từ chưa được giải quyết chỉ vì nhân viên đã xem.",
  ),
  method: t(
    "At Monday's opening, Foundry has 25 held payouts with requests totaling 210 million VND. By close 8 new holds add requests totaling 66 million; 12 older holds are resolved, with 70 million in associated requests. No other movements occur. A case is aged if it is still held at cutoff and has been open at least seven elapsed days.",
    "Đầu thứ Hai, Foundry có 25 khoản đang giữ với tổng đề nghị 210 triệu đồng. Cuối ngày phát sinh thêm 8 hồ sơ, đề nghị tổng 66 triệu; 12 hồ sơ cũ được xử lý dứt điểm, liên quan 70 triệu. Không có thay đổi khác. Hồ sơ tồn lâu là hồ sơ còn giữ tại mốc chốt và đã mở ít nhất bảy ngày.",
  ),
  worked: t(
    "| Measure | Calculation or observation |\n| --- | --- |\n| Held count at close | 25 + 8 − 12 = 21 |\n| Held requested amount at close | 210 + 66 − 70 = 206 million VND |\n| Aged at open | 6 of 25 = 24% |\n| Aged at close | 7 of 21 ≈ 33.3% |\n\nThe queue shrank by four, while the number of older cases rose by one: some open files can cross the age threshold during the day. The amount held is what was requested, not a loss estimate. Report both counts and the associated amounts, and ask which evidence is missing on the seven aged cases.",
    "| Chỉ tiêu | Phép tính hoặc quan sát |\n| --- | --- |\n| Số hồ sơ còn giữ cuối ngày | 25 + 8 − 12 = 21 |\n| Tổng tiền đề nghị còn giữ cuối ngày | 210 + 66 − 70 = 206 triệu đồng |\n| Hồ sơ tồn lâu đầu ngày | 6 trên 25 = 24% |\n| Hồ sơ tồn lâu cuối ngày | 7 trên 21 ≈ 33,3% |\n\nHàng chờ giảm bốn hồ sơ, nhưng số tồn lâu tăng một: trong ngày có hồ sơ chưa xong vừa qua ngưỡng tuổi. Số tiền đang giữ là số được xin chuyển, không phải tiền ước tính đã mất. Báo cả số hồ sơ và số tiền đi kèm, rồi hỏi bảy hồ sơ tồn lâu còn thiếu chứng từ gì.",
  ),
  variationTitle: t(
    "A change in definition is not an improvement in service",
    "Đổi định nghĩa không phải cải thiện chất lượng xử lý",
  ),
  variation: t(
    "If management moves the aged threshold from seven days to ten, a lower aged share could follow with no case resolved. Keep the old series, label the new rule, and where possible report both definitions on overlapping dates before judging a trend.",
    "Nếu quản lý đổi ngưỡng tồn lâu từ bảy lên mười ngày, tỷ lệ có thể giảm dù chưa xử lý thêm hồ sơ nào. Giữ dãy số cũ, ghi rõ quy tắc mới và nếu có thể báo cả hai định nghĩa ở các ngày trùng để so xu hướng.",
  ),
  practice: [
    t(
      "Next day opens with 21 held and 206 million in requests. Six new holds concern 84 million, while seven resolutions concern 51 million. Calculate both closing stock measures and describe them without assuming any money was recovered.",
      "Ngày sau bắt đầu với 21 hồ sơ và số tiền đề nghị 206 triệu. Có sáu hồ sơ mới trị giá 84 triệu; bảy hồ sơ xử lý xong liên quan 51 triệu. Tính hai số cuối ngày và mô tả mà không giả định đã thu hồi tiền.",
    ),
    t(
      "Twenty holds remain and they carry 239 million VND in requests. Fewer requests remain but they concern more money. Resolution can be approval, denial or another final decision; the figures do not measure recovery.",
      "Còn 20 hồ sơ giữ, tổng đề nghị 239 triệu đồng. Số hồ sơ giảm nhưng số tiền liên quan tăng. Xử lý xong có thể là duyệt, từ chối hoặc kết luận khác; đây không phải số tiền đã thu hồi.",
    ),
  ],
  check: [
    t(
      "Which extra input is needed to report age rather than queue size?",
      "Muốn báo thời gian tồn thay vì độ dài hàng chờ, cần thêm dữ liệu gì?",
    ),
    t(
      "Each case's start timestamp and the report's cutoff.",
      "Thời điểm mở từng hồ sơ và mốc chốt báo cáo.",
    ),
    t(
      "The percentage fee charged on paid-out orders.",
      "Tỷ lệ phí trên đơn đã chuyển tiền.",
    ),
    t("The total count of registered workshops.", "Tổng số xưởng đã đăng ký."),
  ],
  minutes: 33,
});
