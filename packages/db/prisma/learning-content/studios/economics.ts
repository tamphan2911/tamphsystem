import { pair as p, topic as t, type Studio } from "./model";

type Labels = Parameters<typeof t>[3];
type CaseSpec = [string, string, number, number, number];
const caseAt = ([en, vi, a, b, c]: CaseSpec) => [p(en, vi), [a, b, c]] as const;
const cases = (
  first: CaseSpec,
  second: CaseSpec,
  third: CaseSpec,
): Studio["examples"] => [caseAt(first), caseAt(second), caseAt(third)];

export const microStudios = [
  [
    t(
      "micro-budget-time",
      p("Opportunity cost of a study hour", "Chi phí cơ hội của một giờ học"),
      p(
        "Opportunity cost is the value of the best feasible alternative you give up. For a paid shift at a fixed hourly wage, the forgone cash depends on how much time overlaps with paid work. The value of study itself is not an input to this cost.",
        "Chi phí cơ hội là giá trị của phương án khả thi tốt nhất bị từ bỏ. Với ca trả công cố định theo giờ, tiền mất phụ thuộc số giờ học trùng giờ có thể làm. Giá trị của việc học không phải đầu vào của chi phí này.",
      ),
      [
        "Study hours",
        "Study hours outside shift",
        "Pay per hour",
        "Forgone pay (thousand VND)",
      ],
      [
        "Giờ học",
        "Giờ học ngoài ca",
        "Lương mỗi giờ",
        "Lương từ bỏ (nghìn đồng)",
      ],
      p(
        "Subtract the hours outside the shift from total study hours, then multiply by the hourly wage. Assume hours outside the shift do not exceed study hours.",
        "Lấy tổng giờ học trừ giờ ngoài ca rồi nhân lương theo giờ. Giả sử giờ ngoài ca không vượt tổng giờ học.",
      ),
      cases(
        ["Normal shift", "Ca thường", 5, 2, 40],
        ["More study off-shift", "Học ngoài ca nhiều hơn", 5, 4, 40],
        ["Weekend work", "Làm cuối tuần", 4, 1, 65],
      ),
      p(
        "A wage increase raises this money cost only for overlapping hours. Free time can also have value, but that is outside this example.",
        "Tăng lương chỉ tăng chi phí tiền trên giờ trùng. Giờ rảnh cũng có giá trị nhưng nằm ngoài ví dụ này.",
      ),
      (a, b, c) => (a - b) * c,
    ),
  ],
  [
    t(
      "micro-elastic-revenue",
      p(
        "Revenue and the elasticity test",
        "Doanh thu và phép kiểm tra co giãn",
      ),
      p(
        "Price elasticity measures the responsiveness of quantity to price. If demand is elastic over a price rise, total expenditure falls as quantity falls proportionally more. Use actual revenues to check this comparison.",
        "Co giãn theo giá đo mức lượng phản ứng với giá. Nếu cầu co giãn khi giá tăng thì tổng chi giảm vì lượng giảm mạnh hơn theo tỷ lệ. Hãy so doanh thu thực tế trong ví dụ.",
      ),
      [
        "New price",
        "New quantity",
        "Old revenue (price × quantity)",
        "Change in revenue",
      ],
      [
        "Giá mới",
        "Lượng mới",
        "Doanh thu cũ (giá × lượng)",
        "Thay đổi doanh thu",
      ],
      p(
        "Compute new price × new quantity and subtract old revenue. A positive result means revenue rises, not necessarily profit.",
        "Tính giá mới × lượng mới rồi trừ doanh thu cũ. Số dương là doanh thu tăng, không nhất thiết lợi nhuận tăng.",
      ),
      cases(
        ["Large demand response", "Cầu phản ứng mạnh", 12, 70, 1000],
        ["Small demand response", "Cầu phản ứng yếu", 12, 95, 1000],
        ["New ticket price", "Giá vé mới", 18, 125, 2400],
      ),
      p(
        "To infer elasticity, also confirm that the comparison follows the same demand curve; a demand shift can change revenue for unrelated reasons.",
        "Muốn suy luận co giãn, xác nhận hai điểm trên cùng đường cầu; dịch chuyển cầu có thể làm doanh thu đổi vì lý do khác.",
      ),
      (a, b, c) => a * b - c,
    ),
  ],
  [
    t(
      "micro-budget-slack",
      p(
        "Is a consumption bundle affordable?",
        "Giỏ tiêu dùng có mua được không?",
      ),
      p(
        "The budget set includes every bundle whose total cost does not exceed income. The budget line is its boundary; a basket inside the set need not be the consumer’s optimal choice.",
        "Tập ngân sách gồm mọi giỏ có tổng chi không vượt thu nhập. Đường ngân sách là biên; giỏ trong tập chưa chắc là lựa chọn tối ưu.",
      ),
      [
        "Income",
        "Spending on good X",
        "Spending on good Y",
        "Budget remaining (thousand VND)",
      ],
      [
        "Thu nhập",
        "Chi cho hàng X",
        "Chi cho hàng Y",
        "Ngân sách còn (nghìn đồng)",
      ],
      p(
        "Subtract both expenditures from income. Zero is on the budget line. A negative result means the basket is infeasible.",
        "Trừ hai khoản chi khỏi thu nhập. Bằng 0 là trên đường ngân sách. Số âm là giỏ không khả thi.",
      ),
      cases(
        ["Inside the set", "Trong tập", 180, 65, 85],
        ["Exactly on the line", "Đúng trên đường", 180, 65, 115],
        ["Unaffordable bundle", "Giỏ vượt ngân sách", 160, 75, 110],
      ),
      p(
        "A price decrease can make a previously unaffordable bundle affordable. It does not tell us which bundle will be chosen without information about preferences.",
        "Giảm giá có thể khiến giỏ trước kia không mua được trở nên khả thi. Chưa biết sở thích thì không biết giỏ được chọn.",
      ),
      (a, b, c) => a - b - c,
    ),
  ],
  [
    t(
      "micro-marginal-product",
      p(
        "Marginal product of the additional shift",
        "Sản phẩm cận biên của ca làm thêm",
      ),
      p(
        "Marginal product is extra output per added unit of input, holding other inputs fixed. Average output per worker need not rise when total output rises.",
        "Sản phẩm cận biên là sản lượng tăng thêm mỗi đơn vị đầu vào bổ sung, giữ các đầu vào khác cố định. Bình quân mỗi lao động không nhất thiết tăng khi tổng tăng.",
      ),
      [
        "Old output",
        "New output",
        "Added worker-hours",
        "Output per added worker-hour",
      ],
      [
        "Sản lượng cũ",
        "Sản lượng mới",
        "Giờ lao động thêm",
        "Sản lượng mỗi giờ tăng thêm",
      ],
      p(
        "Divide the difference in output by the positive increase in worker-hours.",
        "Chia chênh lệch sản lượng cho số giờ lao động tăng dương.",
      ),
      cases(
        ["Normal line", "Dây chuyền thường", 40, 58, 3],
        ["Crowded line", "Dây chuyền chật", 40, 46, 3],
        ["Added evening team", "Thêm nhóm tối", 100, 112, 4],
      ),
      p(
        "This is an average increment over a finite change. It is most informative about one extra unit when the change is small.",
        "Đây là mức tăng bình quân trên thay đổi hữu hạn. Muốn nói về một đơn vị tăng thêm thì thay đổi nhỏ sẽ giàu thông tin hơn.",
      ),
      (a, b, c) => (b - a) / c,
    ),
  ],
  [
    t(
      "micro-avoidable-cost",
      p(
        "Compare a special order with avoidable costs",
        "So đơn hàng đặc biệt với chi phí tránh được",
      ),
      p(
        "An avoidable cost disappears if the firm declines an order. An already-paid fee that is non-refundable is sunk and should not change the accept/reject decision.",
        "Chi phí tránh được mất đi nếu doanh nghiệp từ chối đơn. Phí đã trả và không hoàn lại là chi phí chìm, không nên làm đổi quyết định.",
      ),
      [
        "Order revenue",
        "Avoidable order costs",
        "Already-paid fixed fee",
        "Incremental benefit",
      ],
      [
        "Doanh thu đơn",
        "Chi phí tránh được",
        "Phí cố định đã trả",
        "Lợi ích tăng thêm",
      ],
      p(
        "Subtract avoidable cost from the order revenue. Leave out the sunk fee. Assume no capacity opportunity cost.",
        "Lấy doanh thu đơn trừ chi phí tránh được. Không đưa phí chìm vào. Giả sử không mất cơ hội sử dụng công suất.",
      ),
      cases(
        ["Spare capacity", "Dư công suất", 150, 105, 80],
        ["Costlier material", "Vật liệu đắt hơn", 150, 163, 80],
        ["One-time order", "Đơn một lần", 95, 73, 55],
      ),
      p(
        "If accepting this order crowds out a more profitable one, include the forgone margin. That is an opportunity cost, not a sunk cost.",
        "Nếu nhận đơn làm mất đơn có lãi hơn, đưa lãi bị mất vào. Đó là chi phí cơ hội, không phải chi phí chìm.",
      ),
      (a, b) => a - b,
    ),
  ],
  [
    t(
      "micro-price-taking",
      p(
        "Expand output only while the next unit pays",
        "Chỉ tăng lượng khi đơn vị kế tiếp bù chi phí",
      ),
      p(
        "A competitive firm takes market price as given. For a trial batch, compare its additional revenue with additional cost rather than comparing market price with historical average cost.",
        "Doanh nghiệp cạnh tranh nhận giá thị trường. Với lô thử, so doanh thu tăng với chi phí tăng, không so giá với chi phí bình quân quá khứ.",
      ),
      [
        "Market price",
        "Extra batch size",
        "Cost of extra batch",
        "Incremental profit",
      ],
      [
        "Giá thị trường",
        "Cỡ lô bổ sung",
        "Chi phí lô bổ sung",
        "Lợi nhuận tăng thêm",
      ],
      p(
        "Multiply price by batch size, then subtract the cost of the extra batch. Assume all additional units sell at that price.",
        "Nhân giá với cỡ lô rồi trừ chi phí lô bổ sung. Giả sử mọi đơn vị tăng thêm bán đúng giá đó.",
      ),
      cases(
        ["Profitable batch", "Lô có lãi", 18, 7, 112],
        ["Market price falls", "Giá thị trường giảm", 14, 7, 112],
        ["Near break-even", "Gần hòa vốn", 22, 6, 130],
      ),
      p(
        "Positive incremental profit justifies this particular expansion, not necessarily every further batch.",
        "Lợi nhuận tăng thêm dương ủng hộ lô đang xét, không tự động ủng hộ mọi lô sau.",
      ),
      (a, b, c) => a * b - c,
    ),
  ],
  [
    t(
      "micro-monopoly-repricing",
      p(
        "Sales gained versus revenue lost on old units",
        "Lượng bán thêm và doanh thu mất trên lượng cũ",
      ),
      p(
        "A single-price monopolist typically must lower price on existing units to sell more. Marginal revenue includes gains on new units minus the revenue surrendered on existing units.",
        "Nhà độc quyền một giá thường phải hạ giá cả lượng cũ để bán thêm. Doanh thu cận biên gồm thu trên lượng mới trừ doanh thu mất trên lượng cũ.",
      ),
      [
        "New units sold",
        "New price",
        "Revenue lost on old units",
        "Change in total revenue",
      ],
      [
        "Lượng bán thêm",
        "Giá mới",
        "Doanh thu mất trên lượng cũ",
        "Thay đổi tổng doanh thu",
      ],
      p(
        "Multiply the number of new units by the new price, then subtract the known revenue loss on the old units.",
        "Nhân lượng mới với giá mới rồi trừ doanh thu mất đã biết trên lượng cũ.",
      ),
      cases(
        ["Small discount", "Giảm giá nhẹ", 6, 12, 40],
        ["Deep discount", "Giảm giá mạnh", 6, 12, 90],
        ["Phone plan change", "Đổi gói điện thoại", 9, 18, 142],
      ),
      p(
        "Compare this revenue gain with incremental production cost before deciding whether profits rise.",
        "So thu tăng với chi phí sản xuất tăng trước khi kết luận lợi nhuận tăng.",
      ),
      (a, b, c) => a * b - c,
    ),
  ],
  [
    t(
      "micro-best-response",
      p(
        "A best response depends on the rival’s move",
        "Đáp ứng tốt nhất phụ thuộc hành động đối thủ",
      ),
      p(
        "A best response maximizes your payoff conditional on a fixed rival action. Finding one firm’s best response does not by itself establish a Nash equilibrium; both firms must be best responding.",
        "Đáp ứng tốt nhất tối đa hóa lợi ích của bạn khi giữ hành động đối thủ cố định. Tìm đáp ứng của một hãng chưa đủ có cân bằng Nash; cả hai phải đáp ứng tốt nhất.",
      ),
      [
        "Own payoff at high price",
        "Own payoff at low price",
        "Rival payoff at same profile",
        "Advantage of choosing low",
      ],
      [
        "Lợi ích ta khi giá cao",
        "Lợi ích ta khi giá thấp",
        "Lợi ích đối thủ tại phương án",
        "Lợi thế khi chọn giá thấp",
      ],
      p(
        "Holding the rival’s choice fixed, subtract your high-price payoff from your low-price payoff. Ignore the rival’s payoff for this calculation.",
        "Giữ lựa chọn đối thủ cố định, lấy lợi ích ta giá thấp trừ lợi ích ta giá cao. Không dùng lợi ích đối thủ trong phép tính này.",
      ),
      cases(
        ["Rival keeps a high price", "Đối thủ giữ giá cao", 45, 61, 48],
        ["Rival discounts", "Đối thủ giảm giá", 36, 28, 40],
        ["Two equally good responses", "Hai đáp ứng ngang nhau", 32, 32, 25],
      ),
      p(
        "Zero means a tie between the two listed actions, not a requirement to pick one of them.",
        "Bằng 0 nghĩa là hai hành động được liệt kê ngang nhau, không buộc chọn một hành động nhất định.",
      ),
      (a, b) => b - a,
    ),
  ],
  [
    t(
      "micro-labor-mrp",
      p(
        "Value of the next hour of labor",
        "Giá trị của giờ lao động tiếp theo",
      ),
      p(
        "Marginal revenue product is the extra revenue from an additional unit of an input. For a price-taking seller, multiply the input’s marginal physical product by output price.",
        "Sản phẩm doanh thu cận biên là doanh thu tăng khi thêm một đơn vị đầu vào. Với hãng nhận giá, nhân sản phẩm vật chất cận biên của đầu vào với giá đầu ra.",
      ),
      [
        "Extra units per hour",
        "Price per unit",
        "Wage per hour",
        "Net contribution of an extra hour",
      ],
      [
        "Sản phẩm thêm mỗi giờ",
        "Giá mỗi sản phẩm",
        "Lương mỗi giờ",
        "Đóng góp ròng của giờ thêm",
      ],
      p(
        "Multiply extra output by product price and subtract the wage. Assume other incremental costs are zero.",
        "Nhân sản lượng thêm với giá rồi trừ lương. Giả sử các chi phí tăng khác bằng 0.",
      ),
      cases(
        ["Productive hour", "Giờ năng suất cao", 8, 13, 80],
        ["Wage rises", "Lương tăng", 8, 13, 120],
        ["Later shift", "Ca muộn", 5, 18, 90],
      ),
      p(
        "A rise in output price can raise derived demand for labor even if worker productivity stays unchanged.",
        "Giá đầu ra tăng có thể làm cầu lao động dẫn xuất tăng dù năng suất không đổi.",
      ),
      (a, b, c) => a * b - c,
    ),
  ],
  [
    t(
      "micro-externality",
      p("Compare private and social costs", "So chi phí tư nhân và xã hội"),
      p(
        "A negative externality imposes a cost on people not involved in a transaction. Social surplus accounts for the benefit, private production cost, and harm to third parties.",
        "Ngoại tác tiêu cực áp chi phí lên người ngoài giao dịch. Thặng dư xã hội tính lợi ích, chi phí sản xuất tư nhân và thiệt hại với bên thứ ba.",
      ),
      [
        "Buyer benefit",
        "Private production cost",
        "Third-party damage",
        "Net social surplus",
      ],
      [
        "Lợi ích người mua",
        "Chi phí tư nhân",
        "Thiệt hại bên thứ ba",
        "Thặng dư xã hội ròng",
      ],
      p(
        "Subtract both private and external cost from the buyer’s benefit. Use comparable monetary units.",
        "Trừ cả chi phí tư nhân lẫn ngoại tác khỏi lợi ích người mua. Dùng cùng đơn vị tiền.",
      ),
      cases(
        ["Moderate pollution", "Ô nhiễm vừa", 100, 55, 20],
        ["Costly pollution", "Ô nhiễm nặng", 100, 55, 65],
        ["Cleaner process", "Quy trình sạch hơn", 88, 61, 12],
      ),
      p(
        "A profitable private transaction can destroy social surplus. Transfers such as taxes are not automatically real resource costs.",
        "Giao dịch tư nhân có lãi vẫn có thể làm mất thặng dư xã hội. Chuyển giao như thuế không tự động là chi phí nguồn lực thực.",
      ),
      (a, b, c) => a - b - c,
    ),
  ],
] as const;

function macro(
  id: string,
  title: ReturnType<typeof p>,
  definition: ReturnType<typeof p>,
  en: Labels,
  vi: Labels,
  rule: ReturnType<typeof p>,
  a: CaseSpec,
  b: CaseSpec,
  c: CaseSpec,
  interpretation: ReturnType<typeof p>,
  calculate: Studio["calculate"],
) {
  return t(
    `macro-${id}`,
    title,
    definition,
    en,
    vi,
    rule,
    cases(a, b, c),
    interpretation,
    calculate,
  );
}

export const macroStudios = [
  [
    macro(
      "gap",
      p(
        "Output gaps versus output growth",
        "Khoảng cách sản lượng và tăng trưởng",
      ),
      p(
        "Potential output is a sustainable benchmark, not the maximum physically possible output. Actual output can grow and still remain below potential.",
        "Sản lượng tiềm năng là mốc bền vững, không phải mức tối đa vật lý. Sản lượng thực tế có thể tăng mà vẫn thấp hơn tiềm năng.",
      ),
      [
        "Potential GDP",
        "Current GDP",
        "Previous GDP",
        "Output gap (% of potential)",
      ],
      [
        "GDP tiềm năng",
        "GDP hiện tại",
        "GDP kỳ trước",
        "Khoảng cách (% tiềm năng)",
      ],
      p(
        "Divide current minus potential by potential and multiply by 100; previous GDP is not used for this gap.",
        "Chia GDP hiện tại trừ tiềm năng cho tiềm năng rồi nhân 100; không dùng GDP kỳ trước để tính khoảng cách.",
      ),
      ["Recovering below potential", "Phục hồi dưới tiềm năng", 1000, 960, 930],
      ["At potential", "Đúng tiềm năng", 1000, 1000, 960],
      ["Demand boom", "Bùng nổ cầu", 1200, 1230, 1190],
      p(
        "The negative gap in the recovery is compatible with positive growth. The benchmark itself must be estimated.",
        "Khoảng cách âm khi phục hồi tương thích với tăng trưởng dương. Chính mốc tiềm năng phải được ước tính.",
      ),
      (a, b) => (100 * (b - a)) / a,
    ),
    macro(
      "stocks",
      p(
        "Stocks, flows, and a fiscal year",
        "Tồn lượng, luồng và năm ngân sách",
      ),
      p(
        "A stock is measured at a point in time, for example public debt at year-end. A flow is measured over an interval, such as a year’s new borrowing.",
        "Tồn lượng đo tại một thời điểm, ví dụ nợ công cuối năm. Luồng đo trong một khoảng, chẳng hạn vay mới trong năm.",
      ),
      ["Opening debt", "New borrowing", "Principal repaid", "Closing debt"],
      ["Nợ đầu năm", "Vay mới", "Gốc đã trả", "Nợ cuối năm"],
      p(
        "Add new borrowing to opening debt and subtract principal repaid. Ignore valuation changes and other adjustments.",
        "Cộng vay mới vào nợ đầu kỳ rồi trừ gốc đã trả. Bỏ thay đổi định giá và điều chỉnh khác.",
      ),
      ["Debt accumulates", "Nợ tích lũy", 500, 80, 45],
      ["Refinancing only", "Chỉ đảo nợ", 500, 80, 80],
      ["Net repayment", "Trả nợ ròng", 640, 50, 85],
      p(
        "Interest payments are an expenditure flow but are not themselves principal repayments.",
        "Trả lãi là luồng chi tiêu nhưng không phải trả gốc.",
      ),
      (a, b, c) => a + b - c,
    ),
  ],
  [
    macro(
      "deflate",
      p("Deflate a nominal value", "Giảm phát một giá trị danh nghĩa"),
      p(
        "A price index compares a price level with a base period set to 100. Dividing a nominal amount by the index expressed as a ratio converts it to base-period purchasing power.",
        "Chỉ số giá so mức giá với kỳ gốc bằng 100. Chia giá trị danh nghĩa cho chỉ số dưới dạng tỷ số đưa nó về sức mua kỳ gốc.",
      ),
      [
        "Nominal output",
        "GDP price index",
        "Base index",
        "Real output at base prices",
      ],
      [
        "Sản lượng danh nghĩa",
        "Chỉ số giá GDP",
        "Chỉ số gốc",
        "Sản lượng thực theo giá gốc",
      ],
      p(
        "Multiply nominal output by the base index, then divide by the current GDP price index.",
        "Nhân sản lượng danh nghĩa với chỉ số gốc rồi chia cho chỉ số giá GDP hiện tại.",
      ),
      ["Prices above the base", "Giá trên mức gốc", 1320, 110, 100],
      [
        "Same nominal output, higher prices",
        "Cùng GDP danh nghĩa, giá cao hơn",
        1320,
        120,
        100,
      ],
      ["Base-year equivalent", "Tương đương giá gốc", 960, 120, 100],
      p(
        "Use the index appropriate to the series; the consumer basket is not identical to all domestic production.",
        "Dùng chỉ số phù hợp chuỗi số liệu; giỏ tiêu dùng không đồng nhất với toàn bộ sản xuất trong nước.",
      ),
      (a, b, c) => (a * c) / b,
    ),
    macro(
      "participation",
      p(
        "Unemployment and the participation margin",
        "Thất nghiệp và biên tham gia",
      ),
      p(
        "The labor force includes employed people and unemployed people actively seeking work and available under the relevant definition. Nonparticipants are not added to the unemployment-rate denominator.",
        "Lực lượng lao động gồm người có việc và người thất nghiệp đang tìm việc, sẵn sàng làm theo định nghĩa áp dụng. Người không tham gia không thuộc mẫu số tỷ lệ thất nghiệp.",
      ),
      [
        "Employed",
        "Active job seekers",
        "Not in labor force",
        "Unemployment rate (%)",
      ],
      [
        "Có việc",
        "Đang tìm việc",
        "Ngoài lực lượng lao động",
        "Tỷ lệ thất nghiệp (%)",
      ],
      p(
        "Divide active job seekers by employed plus active job seekers; multiply by 100.",
        "Chia số đang tìm việc cho số có việc cộng số đang tìm việc; nhân 100.",
      ),
      ["Initial survey", "Khảo sát đầu", 90, 10, 20],
      ["Two stop searching", "Hai người ngừng tìm", 90, 8, 22],
      ["Hiring recovery", "Tuyển dụng phục hồi", 114, 6, 30],
      p(
        "The unemployment rate can fall when people stop searching rather than when jobs are created. Inspect participation alongside it.",
        "Tỷ lệ thất nghiệp có thể giảm do người ngừng tìm, không phải do tạo việc làm. Hãy xem cùng tỷ lệ tham gia.",
      ),
      (a, b) => (100 * b) / (a + b),
    ),
  ],
  [
    macro(
      "inventory",
      p("Inventories and planned expenditure", "Tồn kho và chi tiêu dự kiến"),
      p(
        "If firms produce more than buyers plan to purchase, unsold production is unplanned inventory investment. It counts in actual output even though it signals weaker-than-expected demand.",
        "Nếu hãng sản xuất nhiều hơn mức người mua dự kiến, sản lượng chưa bán là đầu tư tồn kho ngoài kế hoạch. Nó vẫn thuộc sản lượng thực dù cho thấy cầu yếu hơn dự kiến.",
      ),
      [
        "Actual production",
        "Planned final sales",
        "Planned inventory accumulation",
        "Unplanned inventory accumulation",
      ],
      [
        "Sản xuất thực",
        "Bán cuối dự kiến",
        "Tăng kho theo kế hoạch",
        "Tăng kho ngoài kế hoạch",
      ],
      p(
        "Subtract planned final sales and planned stockbuilding from actual production.",
        "Trừ bán cuối dự kiến và tăng kho theo kế hoạch khỏi sản xuất thực.",
      ),
      ["Unsold goods build up", "Hàng chưa bán tích lại", 102, 94, 3],
      [
        "Sales stronger than planned production",
        "Bán cao so với sản lượng",
        102,
        106,
        3,
      ],
      ["Plans balance", "Kế hoạch cân bằng", 120, 116, 4],
      p(
        "An unplanned accumulation gives firms a reason to cut future output; it is not proof that output already fell.",
        "Tăng kho ngoài kế hoạch tạo lý do giảm sản lượng tương lai, không chứng minh sản lượng đã giảm.",
      ),
      (a, b, c) => a - b - c,
    ),
    macro(
      "leakage",
      p(
        "The multiplier with taxes and import leakage",
        "Số nhân với thuế và rò rỉ nhập khẩu",
      ),
      p(
        "In a fixed-price model, only part of each income round returns as extra domestic expenditure. Saving, proportional taxes, and imports dampen the total response.",
        "Trong mô hình giá cố định, chỉ một phần mỗi vòng thu nhập quay về thành chi tiêu nội địa thêm. Tiết kiệm, thuế tỷ lệ và nhập khẩu làm yếu phản ứng.",
      ),
      [
        "Autonomous spending shock",
        "Domestic propensity before import leakage (%)",
        "Import leakage (% of income)",
        "Change in equilibrium output",
      ],
      [
        "Cú sốc chi tự định",
        "Xu hướng chi nội địa trước nhập khẩu (%)",
        "Rò rỉ nhập khẩu (% thu nhập)",
        "Thay đổi sản lượng cân bằng",
      ],
      p(
        "Assume both propensities are measured per unit of total income. Net induced spending share = (second input minus third) / 100. Divide the shock by one minus that share.",
        "Giả sử đều đo theo thu nhập tổng. Tỷ trọng chi cảm ứng ròng = (đầu vào hai trừ ba) / 100. Chia cú sốc cho một trừ tỷ trọng này.",
      ),
      ["Small leakage", "Rò rỉ nhỏ", 40, 70, 10],
      ["Larger leakage", "Rò rỉ lớn", 40, 70, 30],
      ["Smaller shock", "Cú sốc nhỏ hơn", 24, 80, 20],
      p(
        "This model assumes idle resources and no interest-rate response. Its multiplier is not a universal forecast.",
        "Mô hình giả định nguồn lực dư và không có phản ứng lãi suất. Số nhân không phải dự báo phổ quát.",
      ),
      (a, b, c) => (100 * a) / (100 - b + c),
    ),
  ],
  [
    macro(
      "primary",
      p(
        "From primary balance to overall balance",
        "Từ cán cân sơ cấp đến cán cân tổng thể",
      ),
      p(
        "The primary fiscal balance omits net interest expense. The overall balance includes it, so an economy can run a primary surplus and still have a headline deficit.",
        "Cán cân tài khóa sơ cấp loại chi lãi ròng. Cán cân tổng thể gồm lãi, nên có thể thặng dư sơ cấp mà thâm hụt tổng.",
      ),
      [
        "Revenue",
        "Noninterest spending",
        "Net interest",
        "Overall fiscal balance",
      ],
      ["Thu", "Chi ngoài lãi", "Lãi ròng", "Cán cân tổng thể"],
      p(
        "Subtract noninterest expenditure and net interest from revenue; report surplus as positive.",
        "Trừ chi ngoài lãi và lãi ròng khỏi thu; thặng dư mang dấu dương.",
      ),
      [
        "Interest exceeds primary surplus",
        "Lãi vượt thặng dư sơ cấp",
        125,
        118,
        11,
      ],
      ["Lower interest expense", "Chi lãi thấp hơn", 125, 118, 5],
      ["Primary deficit", "Thâm hụt sơ cấp", 140, 147, 9],
      p(
        "Do not infer the change in the debt ratio directly from this flow. GDP growth and valuation matter too.",
        "Không suy thay đổi tỷ lệ nợ trực tiếp từ luồng này. Tăng trưởng GDP và định giá cũng có vai trò.",
      ),
      (a, b, c) => a - b - c,
    ),
    macro(
      "stabilizer",
      p(
        "A tax stabilizer cushions disposable income",
        "Thuế tự ổn định làm đệm cho thu nhập khả dụng",
      ),
      p(
        "An automatic stabilizer changes receipts or transfers without a new policy vote. When income falls under a proportional tax, taxes fall too, cushioning disposable income.",
        "Cơ chế tự ổn định đổi thu hoặc chuyển giao mà không cần quyết định chính sách mới. Thu nhập giảm dưới thuế tỷ lệ làm thuế giảm, đệm thu nhập khả dụng.",
      ),
      [
        "Gross income before downturn",
        "Gross income after downturn",
        "Proportional tax rate (%)",
        "Change in disposable income",
      ],
      [
        "Thu nhập trước suy giảm",
        "Thu nhập sau suy giảm",
        "Thuế tỷ lệ (%)",
        "Thay đổi thu nhập khả dụng",
      ],
      p(
        "Multiply the gross income change by the after-tax share: (after − before) × (1 − tax rate / 100). Hold transfers fixed.",
        "Nhân thay đổi thu nhập gộp với phần sau thuế: (sau − trước) × (1 − thuế / 100). Giữ chuyển giao cố định.",
      ),
      ["Twenty-percent tax", "Thuế hai mươi phần trăm", 100, 80, 20],
      ["No tax stabilizer", "Không có đệm thuế", 100, 80, 0],
      ["Gradual recovery", "Phục hồi dần", 210, 225, 20],
      p(
        "The stabilizer reduces the absolute response; it does not reverse the direction of the income change.",
        "Cơ chế giảm độ lớn phản ứng; không đảo chiều thay đổi thu nhập.",
      ),
      (a, b, c) => (b - a) * (1 - c / 100),
    ),
  ],
  [
    macro(
      "real-rate",
      p(
        "Nominal and expected real interest",
        "Lãi danh nghĩa và lãi thực kỳ vọng",
      ),
      p(
        "A nominal rate measures money growth. The expected real rate measures purchasing power after expected inflation, which matters to intertemporal choices.",
        "Lãi danh nghĩa đo tiền tăng. Lãi thực kỳ vọng đo sức mua sau lạm phát kỳ vọng, có ý nghĩa cho lựa chọn liên thời gian.",
      ),
      [
        "Nominal interest (%)",
        "Expected inflation (%)",
        "Past inflation (%)",
        "Expected real rate (%)",
      ],
      [
        "Lãi danh nghĩa (%)",
        "Lạm phát kỳ vọng (%)",
        "Lạm phát quá khứ (%)",
        "Lãi thực kỳ vọng (%)",
      ],
      p(
        "Use the exact relation: 100 × ((100 + nominal)/(100 + expected inflation) − 1). Do not use last year’s inflation in place of expectations.",
        "Dùng quan hệ chính xác: 100 × ((100 + danh nghĩa)/(100 + lạm phát kỳ vọng) − 1). Không thay kỳ vọng bằng lạm phát năm trước.",
      ),
      ["Moderate inflation expected", "Kỳ vọng lạm phát vừa", 8, 4, 3],
      ["Expectations rise", "Kỳ vọng tăng", 8, 10, 3],
      ["Expected deflation", "Kỳ vọng giảm phát", 5, -2, 6],
      p(
        "Subtracting expected inflation is an approximation. The exact ratio matters more when rates are large.",
        "Lấy hiệu với lạm phát kỳ vọng là xấp xỉ. Tỷ số chính xác quan trọng hơn khi lãi và lạm phát cao.",
      ),
      (a, b) => (100 * (a - b)) / (100 + b),
    ),
    macro(
      "reserves",
      p("A bank’s reserve buffer", "Đệm dự trữ của ngân hàng"),
      p(
        "A reserve buffer is the amount by which held reserves exceed a stated minimum. It is a simplified position check, not a forecast that the bank will lend the full difference.",
        "Đệm dự trữ là phần dự trữ đang giữ vượt mức tối thiểu. Đây là kiểm tra trạng thái đơn giản, không dự báo ngân hàng cho vay toàn bộ phần vượt.",
      ),
      [
        "Deposits",
        "Actual reserves",
        "Required reserve rate (%)",
        "Excess reserves",
      ],
      ["Tiền gửi", "Dự trữ thực", "Tỷ lệ bắt buộc (%)", "Dự trữ vượt"],
      p(
        "Compute required reserves as deposits times the rate divided by 100, then subtract them from actual reserves.",
        "Tính dự trữ bắt buộc bằng tiền gửi nhân tỷ lệ chia 100 rồi trừ khỏi dự trữ thực.",
      ),
      ["Above the floor", "Trên mức sàn", 1200, 165, 10],
      ["Floor increased", "Sàn tăng", 1200, 165, 15],
      ["Larger bank", "Ngân hàng lớn hơn", 3000, 330, 10],
      p(
        "Liquidity is not the same as capital adequacy. This example makes no claim about any country’s actual reserve rules.",
        "Thanh khoản khác an toàn vốn. Ví dụ không nói về quy định dự trữ hiện hành của quốc gia.",
      ),
      (a, b, c) => b - (a * c) / 100,
    ),
  ],
  [
    macro(
      "is-interest",
      p(
        "Trace a demand shock along a simple IS rule",
        "Theo dõi cú sốc cầu qua quy tắc IS giản lược",
      ),
      p(
        "At a given interest rate the IS relation describes goods-market equilibrium. A purchase shock shifts the relation, while a rate change moves the economy along a fixed relation.",
        "Tại lãi suất cho trước, quan hệ IS mô tả cân bằng hàng hóa. Cú sốc mua sắm dịch chuyển quan hệ; đổi lãi suất làm dịch chuyển dọc đường cố định.",
      ),
      [
        "Output at zero interest",
        "Spending contribution to output",
        "Rate (percentage points)",
        "Goods-market equilibrium output",
      ],
      [
        "Sản lượng tại lãi suất 0",
        "Đóng góp chi vào sản lượng",
        "Lãi suất (điểm phần trăm)",
        "Sản lượng cân bằng hàng hóa",
      ],
      p(
        "In this numerical model each rate point reduces output by 12 units. Add baseline and spending contribution, then subtract 12 times the rate.",
        "Trong mô hình số này mỗi điểm lãi làm giảm 12 đơn vị sản lượng. Cộng mức gốc và đóng góp chi rồi trừ 12 lần lãi suất.",
      ),
      ["Given interest rate", "Lãi suất cho trước", 780, 36, 4],
      ["Rate response dampens demand", "Phản ứng lãi làm giảm cầu", 780, 36, 6],
      ["Stronger spending shock", "Cú sốc chi lớn hơn", 780, 78, 5],
      p(
        "The spending term is already an output contribution after goods-market feedback. Do not apply another multiplier to it.",
        "Số chi ở đây đã là đóng góp vào sản lượng sau phản hồi thị trường hàng hóa. Không nhân số nhân lần nữa.",
      ),
      (a, b, c) => a + b - 12 * c,
    ),
    macro(
      "lm-balance",
      p("Real balances and money demand", "Số dư thực và cầu tiền"),
      p(
        "At a fixed nominal money stock, a higher price level lowers real balances. Comparing real supply with desired holdings identifies a monetary-market imbalance before rates or output adjust.",
        "Với cung tiền danh nghĩa cố định, giá cao hơn làm giảm số dư thực. So cung thực với mức muốn giữ cho thấy lệch cân bằng trước khi lãi hay sản lượng điều chỉnh.",
      ),
      [
        "Nominal money",
        "Price index (base 100)",
        "Desired real balances",
        "Excess real balances",
      ],
      [
        "Tiền danh nghĩa",
        "Chỉ số giá (gốc 100)",
        "Số dư thực mong muốn",
        "Số dư thực vượt cầu",
      ],
      p(
        "Deflate nominal money using the price index, then subtract desired real balances. A negative number means excess demand for money.",
        "Đổi tiền danh nghĩa sang số dư thực theo chỉ số giá rồi trừ cầu thực. Số âm là cầu tiền vượt cung.",
      ),
      ["Initial prices", "Mức giá đầu", 720, 120, 570],
      ["Prices rise", "Giá tăng", 720, 144, 570],
      ["Money supply rises", "Tăng cung tiền", 840, 120, 660],
      p(
        "This is a partial comparison at fixed desired balances. In an IS–LM model desired balances change with output and interest.",
        "Đây là so sánh riêng phần giữ cầu cố định. Trong IS–LM, cầu tiền đổi theo sản lượng và lãi.",
      ),
      (a, b, c) => (100 * a) / b - c,
    ),
  ],
  [
    macro(
      "disinflation",
      p(
        "Disinflation is not deflation",
        "Giảm tốc lạm phát không phải giảm phát",
      ),
      p(
        "Disinflation is a falling inflation rate; deflation is a declining price level. If inflation drops from 8% to 3%, the price level can still rise.",
        "Giảm tốc lạm phát là tỷ lệ lạm phát đi xuống; giảm phát là mức giá giảm. Khi lạm phát từ 8% xuống 3%, mức giá vẫn có thể tăng.",
      ),
      [
        "Initial index",
        "First-period inflation (%)",
        "Second-period inflation (%)",
        "Price index after two periods",
      ],
      [
        "Chỉ số đầu",
        "Lạm phát kỳ một (%)",
        "Lạm phát kỳ hai (%)",
        "Chỉ số giá sau hai kỳ",
      ],
      p(
        "Multiply the initial index by each period’s growth factor in order: index × (1 + first/100) × (1 + second/100).",
        "Nhân chỉ số gốc lần lượt với hệ số từng kỳ: chỉ số × (1 + kỳ một/100) × (1 + kỳ hai/100).",
      ),
      ["Slower inflation", "Lạm phát chậm lại", 100, 8, 3],
      ["Deflation in period two", "Giảm phát kỳ hai", 100, 8, -3],
      ["Offsetting rates?", "Hai tỷ lệ triệt tiêu?", 100, 10, -10],
      p(
        "Equal positive and negative rates do not cancel exactly because they operate on different bases.",
        "Tỷ lệ dương và âm cùng độ lớn không triệt tiêu đúng vì áp trên nền khác nhau.",
      ),
      (a, b, c) => (a * (100 + b) * (100 + c)) / 10000,
    ),
    macro(
      "phillips-shock",
      p(
        "Expected inflation, slack, and supply shocks",
        "Lạm phát kỳ vọng, độ chùng và cú sốc cung",
      ),
      p(
        "An expectations-augmented Phillips relation allows inflation to change with expected inflation, cyclical slack, and temporary cost pressures. It does not imply a fixed long-run menu.",
        "Quan hệ Phillips có kỳ vọng cho phép lạm phát đổi theo kỳ vọng, độ chùng chu kỳ và áp lực chi phí ngắn hạn. Nó không hàm ý đánh đổi dài hạn cố định.",
      ),
      [
        "Expected inflation (%)",
        "Unemployment above reference (points)",
        "Cost shock (points)",
        "Illustrative inflation (%)",
      ],
      [
        "Lạm phát kỳ vọng (%)",
        "Thất nghiệp vượt mốc (điểm)",
        "Cú sốc chi phí (điểm)",
        "Lạm phát minh họa (%)",
      ],
      p(
        "In this example subtract half the unemployment gap from expected inflation, then add the cost shock.",
        "Trong ví dụ này trừ nửa khoảng cách thất nghiệp khỏi lạm phát kỳ vọng rồi cộng cú sốc chi phí.",
      ),
      ["Slack with no shock", "Có độ chùng, không sốc", 4, 2, 0],
      ["Adverse supply shock", "Cú sốc cung xấu", 4, 2, 3],
      ["Labor market above trend", "Thị trường lao động nóng", 3, -2, 1],
      p(
        "Inflation can rise even when there is slack if the supply shock is large. The coefficient here is illustrative.",
        "Lạm phát có thể tăng dù có độ chùng nếu cú sốc cung lớn. Hệ số ở đây chỉ để minh họa.",
      ),
      (a, b, c) => a - b / 2 + c,
    ),
  ],
  [
    macro(
      "exchange-quote",
      p("Read the direction of an exchange-rate quote", "Đọc chiều yết tỷ giá"),
      p(
        "In a domestic-currency-per-foreign-unit quote, an increase means one foreign unit costs more domestic currency: the domestic currency depreciates under that convention.",
        "Khi yết nội tệ trên một đơn vị ngoại tệ, số tăng nghĩa là mua một ngoại tệ cần nhiều nội tệ hơn: nội tệ mất giá theo quy ước này.",
      ),
      [
        "Foreign invoice units",
        "Old domestic price per foreign unit",
        "New domestic price per foreign unit",
        "Change in domestic invoice cost",
      ],
      [
        "Số ngoại tệ trên hóa đơn",
        "Giá nội tệ cũ mỗi ngoại tệ",
        "Giá nội tệ mới mỗi ngoại tệ",
        "Thay đổi chi phí hóa đơn nội tệ",
      ],
      p(
        "Multiply the foreign invoice amount by the new minus old quote. Assume no hedging and no fees.",
        "Nhân số tiền hóa đơn ngoại tệ với tỷ giá mới trừ cũ. Giả sử không phòng hộ, không phí.",
      ),
      ["Domestic depreciation", "Nội tệ mất giá", 20, 24, 26],
      ["Domestic appreciation", "Nội tệ lên giá", 20, 24, 22],
      ["Larger invoice", "Hóa đơn lớn hơn", 65, 23, 24],
      p(
        "Import volumes may respond later. This calculation is the immediate conversion of a fixed foreign-currency invoice.",
        "Lượng nhập có thể phản ứng sau. Đây là đổi tiền ngay cho hóa đơn ngoại tệ cố định.",
      ),
      (a, b, c) => a * (c - b),
    ),
    macro(
      "saving-investment",
      p(
        "Saving, investment, and the external balance",
        "Tiết kiệm, đầu tư và cán cân đối ngoại",
      ),
      p(
        "In a simplified national accounting setup, the current account equals national saving minus investment. Private saving and public saving together constitute national saving.",
        "Trong hạch toán quốc gia giản lược, tài khoản vãng lai bằng tiết kiệm quốc gia trừ đầu tư. Tiết kiệm tư nhân và công hợp thành tiết kiệm quốc gia.",
      ),
      [
        "Private saving",
        "Public saving",
        "Domestic investment",
        "Current-account balance",
      ],
      ["Tiết kiệm tư", "Tiết kiệm công", "Đầu tư nội địa", "Cán cân vãng lai"],
      p(
        "Add private and public saving (including a public deficit as negative saving), then subtract investment.",
        "Cộng tiết kiệm tư và công (thâm hụt công là tiết kiệm âm) rồi trừ đầu tư.",
      ),
      ["Saving above investment", "Tiết kiệm vượt đầu tư", 120, 10, 105],
      ["Government deficit", "Thâm hụt công", 120, -30, 105],
      ["Investment accelerates", "Đầu tư tăng nhanh", 150, 20, 185],
      p(
        "An accounting identity does not identify causality. A changed fiscal balance may coincide with a response in private saving and investment.",
        "Đồng nhất thức kế toán không xác định nhân quả. Cán cân tài khóa đổi có thể cùng lúc với phản ứng tiết kiệm tư và đầu tư.",
      ),
      (a, b, c) => a + b - c,
    ),
  ],
] as const;
