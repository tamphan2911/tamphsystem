import { crowdLesson, t } from "./model";

export const readingPlatformCohorts = crowdLesson({
  key: "compare-marketplace-conversion-on-equivalent-cohorts",
  title: t(
    "Compare conversion before and after traffic changes",
    "So tỷ lệ chuyển đổi khi nguồn truy cập thay đổi",
  ),
  concept: t(
    "The platform asks whether people who reached an eligible campaign went on to make a pledge. Calculate a conversion rate on a stated cohort, not on all registered accounts. The pooled rate can change because the mix of visitors changes, even if the rate in every channel stays the same.",
    "Nền tảng muốn biết những người đã xem dự án phù hợp có tiếp tục cam kết góp tiền không. Tính tỷ lệ trên đúng nhóm người được theo dõi, không chia cho mọi tài khoản đăng ký. Tỷ lệ chung có thể đổi do cơ cấu người truy cập đổi, dù tỷ lệ từng kênh giữ nguyên.",
  ),
  method: t(
    "Follow each first eligible visitor for seven days. Count a visitor once, using the channel of their first eligible visit. Organic visitors arrive without the paid campaign; paid visitors arrive through that campaign. The outcome is at least one pledge within the window. The counts below describe two synthetic weeks, both followed for the full window.",
    "Theo dõi mỗi người lần đầu xem được dự án phù hợp trong bảy ngày. Mỗi người chỉ tính một lần, theo nguồn của lượt xem phù hợp đầu tiên. Kênh tự nhiên không đến từ quảng cáo trả phí; kênh trả phí đến qua quảng cáo đó. Kết quả là có ít nhất một cam kết trong khoảng theo dõi. Hai tuần dưới đây là dữ liệu giả lập, đều đã theo dõi đủ ngày.",
  ),
  worked: t(
    "| Channel | Week 1: pledgers / visitors | Week 2: pledgers / visitors |\n| --- | ---: | ---: |\n| Organic | 60/100 = 60% | 30/50 = 60% |\n| Paid | 10/50 = 20% | 40/200 = 20% |\n| All visitors | 70/150 ≈ 46.7% | 70/250 = 28.0% |\n\nThe platform gets seventy pledgers in both weeks. Week 2 has more paid visitors and fewer organic visitors, so the pooled share falls. To compare at the Week 1 mix, apply Week 2's channel rates to 100 organic and 50 paid visitors: the standardized result is still 70/150.",
    "| Kênh | Tuần 1: số cam kết / số người xem | Tuần 2: số cam kết / số người xem |\n| --- | ---: | ---: |\n| Tự nhiên | 60/100 = 60% | 30/50 = 60% |\n| Trả phí | 10/50 = 20% | 40/200 = 20% |\n| Tất cả | 70/150 ≈ 46,7% | 70/250 = 28,0% |\n\nCả hai tuần đều có 70 người cam kết. Tuần 2 có nhiều người từ quảng cáo và ít người từ kênh tự nhiên, nên tỷ lệ chung giảm. Muốn so theo cơ cấu tuần 1, lấy tỷ lệ từng kênh của tuần 2 áp vào 100 người tự nhiên và 50 người trả phí. Kết quả theo cơ cấu cũ vẫn là 70/150.",
  ),
  variationTitle: t(
    "Keep outcome, cohort and cutoff aligned",
    "Giữ cùng cách tính kết quả, nhóm theo dõi và mốc chốt",
  ),
  variation: t(
    "Do not compare a finished seven-day cohort with a new one that has only two days to pledge. A missing outcome at day 2 could still become a pledge by day 7. Also keep pledges separate from settled payments: their denominators and business questions differ.",
    "Không so nhóm đã đủ bảy ngày với nhóm mới có hai ngày để cam kết. Chưa cam kết ở ngày 2 không có nghĩa tới ngày 7 vẫn vậy. Cũng cần tách cam kết khỏi thanh toán thành công, vì hai chỉ tiêu trả lời hai câu hỏi khác nhau và có mẫu số khác nhau.",
  ),
  practice: [
    t(
      "Edit Week 2 so that paid visitors produce sixty pledgers instead of forty. Recalculate both the pooled rate and the rate standardized to the Week 1 mix.",
      "Đổi tuần 2 thành 60 người cam kết ở kênh trả phí thay cho 40. Tính lại tỷ lệ chung và tỷ lệ theo cơ cấu tuần 1.",
    ),
    t(
      "The pooled rate is 90/250 = 36%. The paid rate is 30%; at the Week 1 mix, it gives 15 paid plus 60 organic pledgers out of 150, or 50%. The two comparisons answer different questions.",
      "Tỷ lệ chung là 90/250 = 36%. Kênh trả phí đạt 30%; theo cơ cấu tuần 1, có 15 người cam kết từ kênh này và 60 từ kênh tự nhiên trên 150 người, tức 50%. Hai phép so sánh trả lời hai câu hỏi khác nhau.",
    ),
  ],
  check: [
    t(
      "Pooled conversion falls but both channel rates stay fixed. What should you check first?",
      "Tỷ lệ chung giảm nhưng từng kênh giữ nguyên. Trước hết nên kiểm tra gì?",
    ),
    t(
      "Whether the share of visitors coming through each channel changed.",
      "Tỷ trọng người truy cập từ từng kênh có đổi không.",
    ),
    t(
      "Whether paid traffic necessarily caused a settlement failure.",
      "Có phải quảng cáo chắc chắn làm thanh toán thất bại không.",
    ),
    t(
      "Whether all accounts should be counted as visitors.",
      "Có nên coi mọi tài khoản là người đã truy cập không.",
    ),
  ],
  minutes: 34,
});
