import { fintechLesson, fintechPractice, source, sources, t } from "./model";

export const pricingWorkshop = fintechLesson({
  key: "audit-a-pricing-change-before-adding-capacity",
  title: t(
    "Workshop: A discount grows accounts but not profit",
    "Thực hành: Giảm giá tăng số khách nhưng chưa chắc tăng kết quả kinh doanh",
  ),
  concept: t(
    "Pricing, customer mix and capacity affect one another. A scenario is a coherent combination of assumptions rather than independent best cases assembled into one plan. Evaluate both the result and the bottleneck: a price change can grow revenue or contribution before fixed costs and still make the operating result worse when another team is needed.",
    "Giá, cơ cấu khách và công suất ảnh hưởng lẫn nhau. Kịch bản là một nhóm giả định đi cùng nhau, không phải lấy kết quả đẹp nhất từ nhiều tình huống rồi ghép thành kế hoạch. Phải xem cả kết quả lẫn nút thắt: đổi giá có thể tăng doanh thu hoặc đóng góp trước chi phí cố định, nhưng kết quả vận hành vẫn xấu đi nếu cần thêm đội hỗ trợ.",
  ),
  method: t(
    "Keep one row per scenario and plan. Multiply accounts by net earned price, variable cost and support time separately. Sum by scenario before applying the capacity-band fixed cost and explicitly incremental campaign cost. Do not expense the same support payroll again if it is already in the capacity band. Keep a time measure as well as the number of accounts, because two plans can require different amounts of work.",
    "Giữ mỗi dòng cho một cặp kịch bản và gói. Nhân số khách riêng với giá thuần ghi nhận, chi phí biến đổi và thời gian hỗ trợ. Cộng theo kịch bản rồi áp chi phí cố định theo dải công suất và chi phí chiến dịch phát sinh riêng. Không tính lương hỗ trợ thêm lần nữa nếu đã nằm trong dải. Giữ cả số phút và số khách, vì hai gói có thể tốn công khác nhau.",
  ),
  worked: t(
    "An earlier clinic has 60 Standard accounts contributing 55,000 VND each and 20 Plus accounts contributing 125,000. They require 10 and 20 support minutes each: 1,000 minutes with 5.8 million VND contribution. Fixed cost is 5 million through 1,050 minutes and 6.4 million above that up to 1,600. The clinic makes 800,000 VND before other items. Ten extra Standard accounts lift contribution to 6.35 million but minutes to 1,100, so the revised result is a loss of 50,000 VND. The final ten are not all costless within the existing band.",
    "Một đợt trước có 60 tài khoản Cơ bản, đóng góp 55.000 đồng mỗi tài khoản, và 20 Nâng cao, đóng góp 125.000 đồng mỗi tài khoản. Hai gói tốn lần lượt 10 và 20 phút hỗ trợ: tổng 1.000 phút và đóng góp 5,8 triệu đồng. Chi phí cố định là 5 triệu đến 1.050 phút, 6,4 triệu nếu vượt mốc đó đến 1.600 phút. Kết quả trước các khoản khác là dương 800.000 đồng. Thêm mười tài khoản Cơ bản nâng đóng góp lên 6,35 triệu nhưng thời gian lên 1.100 phút, nên kết quả thành âm 50.000 đồng. Dải cũ không đáp ứng được cả mười tài khoản tăng thêm.",
  ),
  variation: t(
    "An offer may increase trial starts rather than paid active accounts. Count paid accounts at a comparable monthly cutoff and report renewal separately. Monday support delays can also break a service promise even when average monthly time fits. Check the timing of workload, not only its total.",
    "Đề nghị mới có thể chỉ làm tăng số bắt đầu dùng thử, không phải số khách đang dùng và đã trả tiền. Đếm khách trả tiền vào mốc tháng tương đương và báo riêng gia hạn. Dồn yêu cầu hỗ trợ vào thứ Hai vẫn có thể vi phạm cam kết dù tổng thời gian tháng còn trong công suất. Kiểm thời điểm phát sinh công việc, không chỉ tổng.",
  ),
  practice: [
    t(
      `Open [the scenario worksheet inputs](${fintechPractice}/plan-economics.csv). Each row is one plan under one monthly scenario. Use the earned price, not cash receipts. Fixed operating costs are 9.8 million VND at up to 1,200 support minutes and 11.5 million VND above 1,200 through 1,550 minutes; beyond 1,550 there is no modeled capacity, so flag rather than extrapolate. These full fixed costs include support staffing. Both promo scenarios add one 450,000 VND campaign charge; base does not. Calculate paid account counts, total earned revenue, variable cost, contribution, minutes, and operating result for each scenario. Compare the promotion with the base and name a pre-set condition that would have to improve before approving wider rollout.`,
      `Mở [dữ liệu các kịch bản](${fintechPractice}/plan-economics.csv) trong bảng tính. Mỗi dòng là một gói trong một kịch bản tháng. Dùng giá ghi nhận doanh thu, không dùng số tiền thực thu. Chi phí cố định là 9,8 triệu đồng nếu hỗ trợ không quá 1.200 phút; trên 1.200 đến 1.550 phút là 11,5 triệu đồng. Trên 1.550 phút chưa có công suất trong mô hình, cần đánh dấu thay vì tự tính tiếp. Các mức cố định là tổng và đã gồm nhân sự hỗ trợ. Mỗi kịch bản khuyến mãi có thêm một khoản chi chiến dịch 450.000 đồng; cơ sở không có. Tính số tài khoản trả phí, doanh thu, chi phí biến đổi, tổng đóng góp, số phút và kết quả vận hành cho từng kịch bản. So khuyến mãi với cơ sở rồi nêu một điều kiện phải chốt trước, cần cải thiện thì mới xem xét mở rộng.`,
    ),
    t(
      "Base: 114 accounts, 21.91 million VND revenue, 11.14 million variable cost, 10.77 million contribution, 1,110 minutes and +970,000 VND after fixed costs. Promotion: 144 accounts, 25.11 million revenue, 14.00 million variable cost, 11.11 million contribution, 1,386 minutes and −840,000 VND after fixed and campaign costs. Downside: 134 accounts, 23.07 million revenue, 12.94 million variable cost, 10.13 million contribution, 1,270 minutes and −1.82 million after fixed and campaign costs. More accounts are not enough: both promotion cases incur the higher band and produce a worse result. A defensible checkpoint requires total contribution after campaign costs and the correct support band to beat the comparable base, with no deterioration in resolution quality. Any redesigned price or process should be tested separately.",
      "Cơ sở: 114 tài khoản, doanh thu 21,91 triệu đồng, chi phí biến đổi 11,14 triệu, đóng góp 10,77 triệu, hỗ trợ 1.110 phút và còn dương 970.000 đồng sau chi phí cố định. Khuyến mãi: 144 tài khoản, doanh thu 25,11 triệu, biến đổi 14,00 triệu, đóng góp 11,11 triệu, 1.386 phút và âm 840.000 đồng sau chi cố định và chiến dịch. Bất lợi: 134 tài khoản, doanh thu 23,07 triệu, biến đổi 12,94 triệu, đóng góp 10,13 triệu, 1.270 phút và âm 1,82 triệu sau chi cố định và chiến dịch. Tăng tài khoản chưa đủ: hai kịch bản giảm giá cùng sang dải chi cao hơn và cho kết quả xấu hơn. Có thể đặt điều kiện phải vượt kết quả cơ sở tương đương sau chi chiến dịch và đúng dải hỗ trợ, đồng thời chất lượng xử lý không giảm. Đổi giá hoặc quy trình thì lập phép thử riêng.",
    ),
  ],
  reading: source(
    sources.viability,
    "Running Lean, chapter 3: target throughput and testing viability",
    t(
      "Name the assumption about throughput that must be verified before treating either forecast as achievable.",
      "Chỉ ra giả định về lượng khách có thể phục vụ mà nhóm cần kiểm trước khi tin dự báo có thể đạt.",
    ),
  ),
  check: [
    t(
      "The promotion adds paid accounts and raises contribution before fixed costs, but also pushes support over a staffing threshold. What belongs in the decision?",
      "Khuyến mãi tăng số khách trả tiền và tổng đóng góp trước chi phí cố định, nhưng làm hỗ trợ vượt ngưỡng nhân sự. Khi quyết định cần tính gì?",
    ),
    t(
      "The full new support band and the campaign cost, compared with base on the same period.",
      "Toàn bộ chi phí dải hỗ trợ mới và chi chiến dịch, so với cơ sở trong cùng kỳ.",
    ),
    t(
      "Only the change in paid account count.",
      "Chỉ mức thay đổi số khách trả tiền.",
    ),
    t(
      "The same support cost as before, because contribution already increased.",
      "Chi phí hỗ trợ như trước, vì đóng góp đã tăng.",
    ),
  ],
  explanation: t(
    "Positive incremental contribution before step costs does not guarantee a better operating result. Recognize both the capacity jump and the campaign charge.",
    "Đóng góp tăng trước chi phí theo nấc chưa bảo đảm kết quả vận hành tăng. Phải tính cả bước tăng công suất lẫn chi chiến dịch.",
  ),
  minutes: 28,
  workshop: true,
});
