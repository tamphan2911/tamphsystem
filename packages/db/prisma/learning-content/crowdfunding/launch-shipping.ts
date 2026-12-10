import { crowdLesson, t } from "./model";

export const readingLaunchShipping = crowdLesson({
  key: "check-how-delivery-mix-changes-the-budget",
  title: t(
    "Delivery destinations change the cost of the same order count",
    "Cùng số đơn nhưng chi phí giao thay đổi theo nơi nhận",
  ),
  concept: t(
    "A single shipping average is valid only for a stated mix. If more backers need an expensive delivery zone, expected spending can rise without any change in how many kits are sold. When comparing plans, keep the units and quantities fixed until you can isolate the mix effect.",
    "Chi phí giao bình quân chỉ đúng với một cơ cấu đơn nhất định. Nếu nhiều người góp ở vùng giao hàng đắt hơn, chi phí có thể tăng dù bán đúng số bộ như cũ. Khi so phương án, giữ cùng đơn vị và số lượng để tách tác động do đổi cơ cấu nơi nhận.",
  ),
  method: t(
    "Foundry's workshop forecasts 100 one-kit orders in both scenarios. Each order costs 30 thousand VND to deliver nearby or 90 thousand for distant delivery. Each backer pays the same 45 thousand shipping charge on top of the reward pledge. Assume no fee applies to this separate shipping collection in the teaching case. Keep production costs outside this comparison.",
    "Xưởng trên Foundry dự kiến 100 đơn một bộ trong cả hai phương án. Giao gần tốn 30 nghìn đồng mỗi đơn, giao xa tốn 90 nghìn. Mọi người góp trả thêm 45 nghìn phí giao hàng ngoài tiền gói. Giả sử bài này không tính phí nền tảng trên phần thu vận chuyển riêng. Không đưa chi phí sản xuất vào phép so này.",
  ),
  worked: t(
    "| Scenario | Nearby orders | Distant orders | Shipping cost, thousand VND | Shipping receipts | Balance |\n| --- | ---: | ---: | ---: | ---: | ---: |\n| Initial plan | 80 | 20 | 4,200 | 4,500 | +300 |\n| Revised mix | 65 | 35 | 5,100 | 4,500 | −600 |\n\nThe change is 15 orders moving from nearby to distant, each costing 90 − 30 = 60 thousand more. Spending rises 15 × 60 = 900 thousand. The original average cost of 42 thousand would understate the revised 51 thousand per order. The shipping receipts stay unchanged because both price and order count stay fixed.",
    "| Kịch bản | Đơn giao gần | Đơn giao xa | Chi giao hàng (nghìn đồng) | Thu phí giao | Còn lại |\n| --- | ---: | ---: | ---: | ---: | ---: |\n| Kế hoạch gốc | 80 | 20 | 4.200 | 4.500 | +300 |\n| Cơ cấu mới | 65 | 35 | 5.100 | 4.500 | −600 |\n\nCó 15 đơn chuyển từ gần sang xa, mỗi đơn tốn thêm 90 − 30 = 60 nghìn. Tổng chi tăng 15 × 60 = 900 nghìn. Mức bình quân 42 nghìn của phương án gốc thấp hơn mức 51 nghìn mỗi đơn của cơ cấu mới. Tiền thu vận chuyển không đổi vì cả phí thu và số đơn đều giữ nguyên.",
  ),
  variationTitle: t(
    "Find the boundary for a uniform shipping charge",
    "Tìm giới hạn khi thu cùng một mức phí giao",
  ),
  variation: t(
    "Let D be the number of distant orders. Cost is 100 × 30 + 60 × D in thousand VND. Receipts are 4,500, so D can be at most (4,500 − 3,000) / 60 = 25 before the plan loses money on shipping. Separately check whether the platform can enforce a zone limit or price schedule before launch.",
    "Gọi D là số đơn giao xa. Chi phí tính theo nghìn đồng là 100 × 30 + 60 × D. Thu 4.500 nghìn nên chịu được tối đa (4.500 − 3.000) / 60 = 25 đơn xa trước khi phần giao hàng bị lỗ. Trước khi mở, kiểm tra riêng nền tảng có áp được giới hạn vùng giao hoặc biểu phí theo vùng không.",
  ),
  practice: [
    t(
      "The workshop changes the uniform charge to 48 thousand. What is the greatest number of distant orders that does not put shipping into a deficit? Check the next integer too.",
      "Xưởng đổi phí đồng nhất thành 48 nghìn. Có thể giao xa tối đa bao nhiêu đơn mà không lỗ phí giao? Kiểm tra cả số nguyên kế tiếp.",
    ),
    t(
      "Receipts are 4,800 thousand and the cap is (4,800 − 3,000) / 60 = 30 distant orders. At 31, cost is 4,860, a deficit of 60 thousand.",
      "Thu 4.800 nghìn nên giới hạn là (4.800 − 3.000) / 60 = 30 đơn xa. Nếu có 31 đơn thì chi 4.860, thiếu 60 nghìn.",
    ),
  ],
  check: [
    t(
      "With the original charge fixed, what explains the difference between the two scenarios?",
      "Giữ nguyên phí thu như ban đầu, đâu là nguyên nhân hai kịch bản có kết quả khác nhau?",
    ),
    t(
      "The share of expensive deliveries changes while total orders stay the same.",
      "Tỷ trọng đơn giao đắt hơn thay đổi dù tổng đơn giữ nguyên.",
    ),
    t("The total number of orders grew by 15.", "Tổng số đơn tăng 15."),
    t(
      "The workshop collected more for each distant order.",
      "Xưởng thu cao hơn trên mỗi đơn giao xa.",
    ),
  ],
  minutes: 35,
});
