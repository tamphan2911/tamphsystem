import type { LocalText } from "./types";

const p = (en: string, vi: string): LocalText => [en, vi];
const openStax =
  "https://openstax.org/books/principles-microeconomics-3e/pages/";
type Foundation = {
  text: LocalText;
  reading?: readonly [url: string, focus: LocalText];
};

export const microTheory = {
  "foundations-scarcity": {
    text: p(
      "**Identify the actual choice.** A constraint tells you what is feasible. Preferences or objectives tell you which feasible option is better. Keep those questions separate: an option can be attractive without being available. To find opportunity cost, list only alternatives you could still choose at the decision time. Compare their net benefits in the same units where possible; if a benefit cannot be valued credibly in money, describe it separately rather than treating it as zero. An economic model makes the trade-off visible, but its result changes if the constraints or the available options change.",
      "**Xác định lựa chọn thật sự còn mở.** Ràng buộc cho biết bạn có thể chọn gì; sở thích hoặc mục tiêu giúp xếp thứ tự các phương án đó. Đừng gộp hai câu hỏi: một phương án có thể hấp dẫn nhưng không còn thực hiện được. Để tìm chi phí cơ hội, chỉ liệt kê phương án còn khả thi lúc ra quyết định. Nếu quy đổi được, hãy so lợi ích ròng trên cùng đơn vị. Lợi ích khó định giá bằng tiền thì mô tả riêng, đừng mặc nhiên cho bằng 0. Mô hình cho thấy phải đánh đổi điều gì, nhưng kết luận sẽ đổi nếu ràng buộc hay các phương án thay đổi.",
    ),
    reading: [
      openStax +
        "2-1-how-individuals-make-choices-based-on-their-budget-constraint",
      p(
        "OpenStax §2.1, the budget constraint and opportunity cost. In Figure 2.2, locate a bundle the student cannot afford, then read what moving along the line gives up.",
        "OpenStax mục 2.1 về ràng buộc ngân sách và chi phí cơ hội (tiếng Anh). Trong Hình 2.2, tìm một giỏ hàng vượt ngân sách, rồi xem khi đi dọc đường ngân sách thì phải bớt mua món nào.",
      ),
    ],
  },
  "markets-market-boundary": {
    text: p(
      "**One quantity versus the whole schedule.** Quantity demanded is the amount buyers would buy at one specified price. Demand is the relationship at all prices under stated conditions. An own-price change moves along the same curve if income, other prices and preferences stay fixed. A change in one of those conditions can shift the curve: ask whether buyers would choose a different quantity at the same price. A market observation such as higher price and higher quantity is not enough to identify the shift by itself; both supply and demand may have changed.",
      "**Một lượng hay cả đường cầu?** Lượng cầu là số lượng người mua muốn và có khả năng mua tại một mức giá cụ thể. Cầu mô tả mối liên hệ ở nhiều mức giá khi giữ nguyên các điều kiện đã nêu. Nếu chỉ giá của chính mặt hàng đổi, ta di chuyển dọc đường cầu. Nếu thu nhập, giá hàng liên quan hoặc sở thích thay đổi, hãy hỏi: ở cùng một mức giá, người mua có chọn lượng khác không? Nếu có, đường cầu dịch chuyển. Chỉ thấy giá và lượng cùng tăng chưa đủ để biết đường nào đã dịch, vì cả cung lẫn cầu có thể đổi.",
    ),
  },
  "markets-price-elasticity": {
    text: p(
      "**Interpret the number before using it.** Demand is elastic when the absolute elasticity exceeds one: quantity changes by a larger percentage than price over the comparison. It is inelastic below one and unit elastic at one. Elasticity compares proportional changes, so switching from individual units to hundreds changes slope units but not elasticity. Even a straight demand curve can have different elasticities on different intervals. Compare two points on the same demand curve; two observed price and sales pairs are not enough if income, preferences or supply conditions changed the relevant comparison. A revenue gain is not a profit gain unless costs are also known.",
      "**Đọc ý nghĩa trước khi dùng hệ số.** Cầu co giãn khi trị tuyệt đối của hệ số lớn hơn 1: trong khoảng đang xét, lượng cầu thay đổi theo tỷ lệ phần trăm lớn hơn giá. Nhỏ hơn 1 là kém co giãn, bằng 1 là co giãn đơn vị. Chuyển từ từng suất sang trăm suất làm đổi đơn vị độ dốc nhưng không đổi độ co giãn. Ngay cả đường cầu thẳng cũng có thể có độ co giãn khác nhau ở các đoạn khác nhau. Hãy so hai điểm trên cùng một đường cầu; hai lần quan sát giá và doanh số chưa đủ nếu điều kiện thị trường thay đổi giữa hai lần. Doanh thu tăng chưa chắc lợi nhuận tăng nếu chưa biết chi phí.",
    ),
  },
  "consumer-concept-workshop": {
    text: p(
      "**Separate affordability from choice.** The budget set contains bundles whose spending does not exceed income. The budget line is its spending boundary. A price cut for just one good changes the slope and the intercept for that good; a rise in income at unchanged prices instead shifts the line in parallel. To explain a price change, compare the old choice with a hypothetical choice at the new relative prices but the old utility. That isolates substitution. Comparing the hypothetical choice with the actual new choice adds the purchasing-power effect. A normal good is bought more when purchasing power rises at fixed prices; for an inferior good, the income effect works in the opposite direction. Without preferences, a larger affordable set does not give an exact quantity prediction.",
      "**Mua được khác với sẽ mua.** Tập ngân sách gồm mọi giỏ hàng có tổng tiền không vượt thu nhập; đường ngân sách là ranh giới tiêu hết số tiền đó. Nếu chỉ giá một món giảm, đường đổi độ dốc và đổi giao điểm trên trục của món đó. Nếu thu nhập tăng mà giá giữ nguyên, đường dịch song song. Để tách hiệu ứng thay thế, so giỏ cũ với giỏ giả định theo giá tương đối mới nhưng vẫn giữ mức thỏa dụng cũ. So giỏ giả định với giỏ mới thực tế để thấy phần do sức mua thay đổi. Khi sức mua tăng ở cùng mức giá, người mua chọn nhiều hơn đối với hàng hóa thông thường; với hàng hóa thứ cấp, hiệu ứng thu nhập đi theo chiều ngược lại. Chưa biết sở thích thì chưa thể dự báo chính xác số lượng sẽ mua.",
    ),
  },
  "production-technology": {
    text: p(
      "**What the production function holds fixed.** A production function states the maximum feasible output from given inputs under a specified technology and period. The short run has at least one input that cannot yet be adjusted; the long run allows every input to change. They are not fixed calendar lengths. Apply diminishing marginal product by adding one input while holding others fixed. Apply returns to scale by multiplying all inputs by the same factor and comparing the factor change in output. The same technology can have diminishing marginal product of labor and constant returns to scale. Neither measure is a statement about monetary cost until input prices are specified.",
      "**Hàm sản xuất giữ điều gì không đổi?** Hàm sản xuất cho biết sản lượng tối đa có thể đạt với một tổ hợp đầu vào, theo công nghệ và khoảng thời gian đã nêu. Trong ngắn hạn, ít nhất một đầu vào chưa thể điều chỉnh. Trong dài hạn, mọi đầu vào đều có thể thay đổi. Hai khái niệm không tương ứng với một số ngày hay số tháng cố định. Muốn xét sản phẩm cận biên giảm dần, tăng một đầu vào và giữ các đầu vào khác. Muốn xét hiệu suất theo quy mô, nhân mọi đầu vào với cùng một hệ số rồi xem sản lượng tăng bao nhiêu lần. Cùng một công nghệ có thể có sản phẩm cận biên của lao động giảm dần nhưng hiệu suất theo quy mô không đổi. Nếu chưa biết giá đầu vào thì chưa kết luận được chi phí bằng tiền.",
    ),
  },
  "costs-economic-cost": {
    text: p(
      "**Use two separate classifications.** Explicit and implicit describe how a cost arises: actual payment versus the value of an alternative use of owned resources. Fixed and variable describe how cost changes with output over the stated horizon. Sunk and avoidable instead ask what the decision can still change. A fixed rent can be an explicit cost and still be avoidable if the contract allows cancellation. Compare alternatives over the same period, using the same resources and forgone options; do not count a cost twice merely because two descriptions apply.",
      "**Phân loại theo từng câu hỏi.** Chi phí hiện là khoản thực chi; chi phí ẩn là lợi ích phải bỏ qua khi dùng nguồn lực mình đã có. Chi phí cố định hay biến đổi lại nói về việc chi phí có đổi theo sản lượng trong kỳ đang xét không. Chi phí chìm hay tránh được trả lời câu hỏi khác: quyết định hôm nay còn thay đổi khoản nào? Tiền thuê có thể là khoản thực chi, không đổi theo sản lượng, nhưng vẫn tránh được nếu hợp đồng cho phép hủy. Khi so hai phương án, dùng cùng kỳ và cùng cách tính phần nguồn lực phải đánh đổi. Đừng cộng hai lần một khoản chỉ vì có thể gọi nó bằng hai cách.",
    ),
    reading: [
      openStax +
        "7-1-explicit-and-implicit-costs-and-accounting-and-economic-profit",
      p(
        "OpenStax §7.1: in the implicit-cost example, point out the resource whose alternative use does not appear as a payment.",
        "OpenStax mục 7.1 về chi phí hiện, chi phí ẩn và lợi nhuận (tiếng Anh). Trong ví dụ, chỉ ra nguồn lực có chi phí cơ hội dù doanh nghiệp không phải trả tiền.",
      ),
    ],
  },
  "competition-concept-workshop": {
    text: p(
      "**Profit, operation and exit are different decisions.** With a given market price, first find the best feasible positive output. On a smooth rising marginal-cost branch, price equal to marginal cost can identify it; when output is discrete or constrained, compare feasible alternatives. Then compare the best positive output with zero. If fixed costs are unavoidable today, the gain from operating rather than stopping is revenue minus variable cost. At a positive output, that is Q × (P − AVC). At equality either choice is equally profitable. Break-even instead means that revenue covers all costs, including fixed costs. Exiting in the long run can avoid costs that a temporary shutdown cannot. If an apparently fixed payment is recoverable today, reflect it in the direct comparison rather than applying the short-run shortcut unchanged.",
      "**Có lãi, có nên sản xuất và có nên rời thị trường là ba câu hỏi khác nhau.** Với giá thị trường đã cho, trước hết tìm mức sản lượng dương tốt nhất còn khả thi. Trên đoạn chi phí cận biên tăng và trơn, có thể xét điểm giá bằng chi phí cận biên. Nếu chỉ chọn được từng mức rời rạc hoặc bị giới hạn công suất, hãy so các phương án khả thi. Sau đó so mức tốt nhất với dừng hẳn. Nếu hôm nay không tránh được định phí, lợi ích của việc tiếp tục sản xuất bằng doanh thu trừ biến phí, tức Q × (P − AVC). Hai lựa chọn ngang nhau khi khoản này bằng 0. Hòa vốn lại cần doanh thu bù cả định phí. Rời thị trường về dài hạn có thể tránh những khoản mà dừng tạm thời vẫn phải trả. Nếu có khoản định phí được hoàn ngay hôm nay, đưa tiền hoàn vào phép so trực tiếp thay vì áp dụng máy móc quy tắc ngắn hạn.",
    ),
  },
  "monopoly-optimal-price": {
    text: p(
      "**Quantity and price come from different curves.** A single-price seller chooses a feasible pair on its demand curve. Marginal revenue counts the extra sale and the lost revenue from lowering the price on units already sold. Use the point where marginal profit goes from positive to negative as an interior candidate, then read the price buyers will pay for that quantity. Compare with boundaries such as zero output or a capacity limit when relevant. A market with price discrimination does not have the same marginal-revenue schedule as this uniform-price model.",
      "**Đọc sản lượng và giá trên hai đường khác nhau.** Nhà độc quyền áp dụng một mức giá phải chọn cặp giá và lượng nằm trên đường cầu. Doanh thu cận biên tính cả tiền thu từ phần bán thêm lẫn khoản mất do giảm giá cho những đơn vị vốn đã bán được. Điểm lợi nhuận tăng thêm chuyển từ dương sang âm là một ứng viên nằm trong khoảng lựa chọn. Khi đã có sản lượng, đọc mức giá người mua chấp nhận trên đường cầu. Nếu có giới hạn công suất hoặc có thể ngừng sản xuất, phải so cả các phương án đó. Khi bán cho các nhóm với mức giá khác nhau, đường doanh thu cận biên không còn giống mô hình một giá này.",
    ),
  },
  "imperfect-concept-workshop": {
    text: p(
      "**Ask what one firm can gain by switching alone.** A payoff table gives each firm's result for every pair of choices. Hold the second firm's action fixed and mark the first firm's best response; reverse roles for the second firm. A Nash equilibrium is a cell marked for both because neither can improve by switching alone. A dominant action is best against every rival action, but Nash equilibrium does not require one. There can be several pure-strategy equilibria or none. The method identifies stability given these payoffs and choices, not the most profitable joint outcome or what repeated interaction will produce.",
      "**Hỏi từng bên có lợi hơn nếu tự đổi quyết định không.** Ma trận lợi ích ghi kết quả của mỗi doanh nghiệp ứng với từng cặp hành động. Giữ nguyên lựa chọn của bên thứ hai rồi đánh dấu phản ứng tốt nhất của bên thứ nhất. Đổi vai để làm tương tự. Một ô được đánh dấu cho cả hai bên là cân bằng Nash: không bên nào có lợi hơn khi chỉ mình đổi lựa chọn. Chiến lược trội phải tốt nhất trước mọi hành động của đối thủ, nhưng cân bằng Nash không đòi hỏi có chiến lược trội. Có thể có nhiều cân bằng với lựa chọn xác định, hoặc không có cân bằng nào thuộc loại đó. Cách làm này chỉ xét tính ổn định theo lợi ích và lựa chọn đã cho; không tìm kết quả có tổng lợi nhuận cao nhất hay dự báo chắc chắn khi hai bên gặp nhau nhiều lần.",
    ),
  },
  "factors-derived-labor": {
    text: p(
      "**Why the employer wants another hour.** Labor demand is derived because workers help produce output the firm can sell. For the next hour, multiply extra output per hour by extra revenue per unit of output. That revenue is the market price only if the firm takes its output price as given. Compare the result with the extra cost per hour, including hiring costs that change at the margin. Higher productivity or a higher output price can raise labor demand at an unchanged wage; a wage change instead moves along a fixed labor-demand schedule. This is a firm's model, not a prediction of market wages without labor supply.",
      "**Vì sao doanh nghiệp cần thêm một giờ lao động?** Cầu lao động là cầu dẫn xuất vì lao động giúp tạo ra sản phẩm bán được. Lấy sản lượng tăng thêm trong một giờ nhân với doanh thu tăng thêm khi bán một đơn vị sản phẩm. Doanh thu trên đơn vị tăng thêm chỉ bằng giá thị trường nếu doanh nghiệp phải chấp nhận giá đầu ra. So kết quả với chi phí tăng thêm của một giờ làm, kể cả khoản tuyển dụng phát sinh nếu có. Năng suất hoặc giá đầu ra tăng có thể làm cầu lao động tăng ngay cả khi lương giữ nguyên; nếu chỉ lương đổi thì ta di chuyển dọc đường cầu lao động. Đây là mô hình quyết định của doanh nghiệp, chưa dự báo được tiền công thị trường nếu chưa xét cung lao động.",
    ),
  },
  "review-source-guide": {
    text: p(
      "**A change is not yet an effect.** A causal policy claim compares the outcome under the policy with the outcome the same group would have had at the same time without it. The second outcome is a counterfactual: we cannot observe both for the same group and period. A before-and-after comparison measures a change, but concurrent shifts in demand, capacity or rivals can contribute to it. A comparison group can make the claim more credible only when there is a reason to think the groups would otherwise have changed similarly. Record major differences and allow your conclusion to remain uncertain if no credible comparison is available.",
      "**Có thay đổi chưa có nghĩa là do chính sách.** Muốn nói một chính sách có tác động, cần so kết quả khi áp dụng với kết quả mà chính nhóm đó lẽ ra có trong cùng thời kỳ nếu không áp dụng. Ta không quan sát được cả hai kết quả đó cùng lúc. So trước và sau cho biết mức thay đổi, nhưng cầu, công suất hay đối thủ cũng có thể đã đổi trong thời gian đó. Nhóm đối chứng chỉ làm kết luận thuyết phục hơn nếu có lý do để tin rằng khi không có chính sách, hai nhóm sẽ biến động tương tự. Hãy ghi các khác biệt quan trọng và nêu rõ chưa thể kết luận nếu không có cách đối chiếu đáng tin.",
    ),
    reading: [
      "https://openstax.org/books/introductory-statistics-2e/pages/1-4-experimental-design-and-ethics",
      p(
        "OpenStax Introductory Statistics §1.4, experimental design. Find the distinction between comparing preexisting groups and assigning a treatment; identify one factor that might differ between groups.",
        "OpenStax Thống kê nhập môn, mục 1.4 về thiết kế thí nghiệm (tiếng Anh). Phân biệt so sánh hai nhóm có sẵn với chủ động phân nhóm để áp dụng biện pháp. Nêu một yếu tố có thể khác giữa hai nhóm.",
      ),
    ],
  },
  "review-external-cost": {
    text: p(
      "**Track the consequence outside the sale.** An externality arises when an action affects a third party and that effect is not fully reflected in the price facing the decision maker. A negative production externality makes marginal social cost equal to marginal private cost plus the additional harm caused by the next unit. A positive externality adds a benefit to others. Compare the next unit's social benefit with its social cost, not the full annual budget of an affected party. Counting a real cleanup cost once matters; a fee transferred from the firm to the campus is not itself a second resource cost. The result depends on the estimated harm and which third parties are affected.",
      "**Tính cả tác động lên người ngoài cuộc.** Ngoại tác xảy ra khi một hành động ảnh hưởng đến bên thứ ba mà mức giá người ra quyết định phải đối mặt chưa phản ánh đầy đủ tác động đó. Với ngoại tác tiêu cực trong sản xuất, chi phí cận biên xã hội bằng chi phí cận biên tư nhân cộng thiệt hại tăng thêm do đơn vị tiếp theo gây ra. Ngoại tác tích cực đem lại lợi ích cho người ngoài. Hãy so lợi ích xã hội và chi phí xã hội của đơn vị tăng thêm, không lấy cả ngân sách năm của bên chịu ảnh hưởng. Khoản dọn dẹp thực tế chỉ tính một lần; phí quầy nộp cho trường là khoản chuyển giao, không tự tạo thêm một chi phí nguồn lực. Kết quả phụ thuộc vào thiệt hại ước tính và những ai bị ảnh hưởng.",
    ),
  },
} satisfies Record<string, Foundation>;

const naturalTheoryVietnamese = [
  [
    "Cầu là biểu các lượng người mua muốn và có khả năng mua ứng với nhiều mức giá",
    "Bảng cầu ghi lượng người mua muốn và có khả năng mua tại từng mức giá",
  ],
  [
    "Chuyển biểu cung cầu thành đồ thị",
    "Chuyển bảng cung và bảng cầu thành đồ thị",
  ],
  [
    "Co giãn cầu theo giá thường âm; dùng trị tuyệt đối để phân loại co giãn, đơn vị hay kém co giãn.",
    "Độ co giãn của cầu theo giá thường mang dấu âm. Khi phân loại, ta so trị tuyệt đối của hệ số với 1.",
  ],
  [
    "Tại tối ưu nội bộ, tỷ lệ thay thế cận biên bằng tỷ số giá.",
    "Tại điểm tối ưu mua cả hai món và nằm ở chỗ tiếp xúc, tỷ lệ thay thế cận biên bằng tỷ số giá.",
  ],
  [
    "Độ dốc ngân sách phản ánh đánh đổi trên thị trường, không phải sở thích; nghiệm góc không nhất thiết có hai độ dốc bằng nhau.",
    "Độ dốc của đường ngân sách cho biết phải bớt mua bao nhiêu món này để mua thêm món kia theo giá thị trường. Đó không phải là sở thích. Nếu chỉ chọn mua một món, hai độ dốc không nhất thiết bằng nhau.",
  ],
  [
    "Năng suất ngắn hạn hỏi điều gì xảy ra khi một đầu vào đổi và các yếu tố khác cố định. Lợi suất theo quy mô hỏi điều gì xảy ra khi tất cả đầu vào đổi cùng tỷ lệ.",
    "Khi xét năng suất ngắn hạn, ta thay đổi một đầu vào và giữ nguyên các đầu vào khác. Khi xét hiệu suất theo quy mô, ta thay đổi tất cả đầu vào theo cùng một tỷ lệ.",
  ],
  [
    "phân biệt bình quân và biên, so sánh tối đa doanh thu với tối đa lợi nhuận.",
    "phân biệt chi phí bình quân với chi phí cận biên, và so sánh mục tiêu doanh thu cao nhất với mục tiêu lợi nhuận cao nhất.",
  ],
  [
    "Nhà độc quyền một giá đối diện cầu thị trường.",
    "Nhà độc quyền bán với cùng một mức giá cho mọi đơn vị và phải dựa vào đường cầu thị trường để biết bán được bao nhiêu ở giá đó.",
  ],
  [
    "phân tích tô và điều chỉnh theo thời gian.",
    "phân tích địa tô và cách thị trường điều chỉnh theo thời gian.",
  ],
] as const;

const caseHeading = [
  /^## (?:Worked example|Walk through the case|Compare like with like|The spillover)$/m,
  /^## (?:Ví dụ có lời giải|Tình huống có lời giải|So những tình huống có thể đối chiếu|Chi phí ảnh hưởng đến bên thứ ba)$/m,
] as const;

export function withMicroTheory(theory: Foundation, body: string, lang: 0 | 1) {
  const at = caseHeading[lang].exec(body)?.index;
  if (at === undefined) return body;
  const reading = theory.reading
    ? `[Source](${theory.reading[0]}). ${theory.reading[1][lang]}`
    : undefined;
  const opening = body.slice(0, at).trimEnd();
  const before = lang
    ? naturalTheoryVietnamese.reduce(
        (text, [from, to]) => text.replace(from, to),
        opening,
      )
    : opening;
  const figureAt = /^!\[/m.exec(before)?.index ?? before.length;
  return [
    before.slice(0, figureAt).trimEnd(),
    lang
      ? "## Hiểu mô hình trước khi tính"
      : "## Understand the model before calculating",
    theory.text[lang],
    reading,
    before.slice(figureAt),
    body.slice(at),
  ]
    .filter(Boolean)
    .join("\n\n");
}
