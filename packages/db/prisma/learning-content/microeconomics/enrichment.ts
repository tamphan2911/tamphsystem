import {
  bilingual,
  calculationClinic,
  lab,
  note,
  video,
} from "../economics-sessions";
import {
  cost,
  duopoly,
  elastic,
  firmChoice,
  frontier,
  inputMix,
  labor,
  monopoly,
  rent,
  choices,
} from "./calculations";
import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";

function bridge(
  title: Bilingual,
  concept: Bilingual,
  caseStudy: Bilingual,
  question: Bilingual,
  choices: readonly Bilingual[],
  correct = 0,
) {
  return note(
    "concept-workshop",
    title,
    bilingual((lang) =>
      [
        concept[lang],
        lang ? "## Tình huống có lời giải" : "## Walk through the case",
        caseStudy[lang],
        lang
          ? "Hãy nêu giả định quyết định kết quả trước khi trả lời câu hỏi."
          : "State the assumption that drives your result before answering the check.",
      ].join("\n\n"),
    ),
    question,
    choices,
    { correct, minutes: 13, workshop: true },
  );
}

const workshops = {
  foundations: bridge(
    ["Think at the margin", "Tư duy ở biên"],
    [
      "An opportunity cost is the value of the best available alternative, not the sum of all alternatives. A marginal decision compares the added benefit of one more unit with its added opportunity cost. Money already spent and impossible to recover is sunk; it matters for accounting, but not for the next choice unless it changes future options.",
      "Chi phí cơ hội là giá trị phương án tốt nhất bị bỏ qua, không phải tổng các phương án. Quyết định cận biên so lợi ích tăng thêm của một đơn vị với chi phí cơ hội tăng thêm. Tiền đã chi và không thể thu hồi là chi phí chìm; có ý nghĩa kế toán nhưng không chi phối quyết định tiếp theo trừ khi làm thay đổi lựa chọn tương lai.",
    ],
    [
      "You paid 60,000 VND for a nonrefundable ticket. Attending now would be worth 90,000 VND to you, but tutoring at that hour pays 100,000 VND. The relevant comparison is 90,000 versus 100,000; the ticket is lost in either case. If the ticket could be resold, selling it would become a new forgone benefit of attending.",
      "Bạn đã trả 60.000 đồng cho vé không hoàn lại. Đi xem đáng giá 90.000 đồng với bạn, nhưng dạy kèm cùng giờ được 100.000 đồng. So 90.000 với 100.000; tiền vé đã mất ở cả hai lựa chọn. Nếu bán lại được vé, khoản bán lại sẽ là lợi ích mới bị bỏ qua khi đi xem.",
    ],
    [
      "Which option is better under the stated assumptions?",
      "Theo giả định trên, lựa chọn nào tốt hơn?",
    ],
    [
      ["Tutor instead", "Đi dạy kèm"],
      ["Attend to recover the ticket price", "Đi xem để thu hồi tiền vé"],
      [
        "Add both missed incomes to the cost",
        "Cộng cả hai thu nhập bị bỏ qua vào chi phí",
      ],
    ],
  ),
  markets: bridge(
    [
      "Label the cause before shifting a curve",
      "Gọi tên nguyên nhân trước khi dịch đường",
    ],
    [
      "Demand is a schedule of intended purchases at alternative own prices, other things equal. Quantity demanded is one point on that schedule. A substitute's price, income, taste, or the number of buyers may change the whole schedule. Supply shifts when costs or productive conditions change; your first question should be whether a fact changes the own price or a condition held fixed.",
      "Cầu là lịch mua dự kiến ở các mức giá của chính hàng hóa, khi yếu tố khác không đổi. Lượng cầu là một điểm trên lịch đó. Giá hàng thay thế, thu nhập, thị hiếu hoặc số người mua có thể đổi cả lịch. Cung dịch khi chi phí hoặc điều kiện sản xuất đổi; trước tiên hỏi dữ kiện đổi giá của chính hàng hóa hay một điều kiện từng giữ cố định.",
    ],
    [
      "Cheaper coffee beans shift café supply to the right. At the lower equilibrium coffee price, buyers purchase more along the existing demand curve. If tea becomes expensive at the same time, demand for coffee can also move right; both shifts increase coffee quantity but the sign of its price change becomes ambiguous without magnitudes.",
      "Hạt cà phê rẻ làm cung cà phê quán dịch phải. Ở giá cân bằng thấp hơn, người mua mua nhiều hơn dọc đường cầu cũ. Nếu trà đồng thời đắt lên, cầu cà phê cũng có thể dịch phải; cả hai làm lượng cà phê tăng nhưng chưa biết chiều giá nếu chưa biết độ lớn.",
    ],
    [
      "If cheaper beans are the only change, which curve moves?",
      "Nếu chỉ giá hạt giảm, đường nào dịch?",
    ],
    [
      ["Demand", "Cầu"],
      ["Supply", "Cung"],
      ["Neither", "Không đường nào"],
    ],
    1,
  ),
  consumer: bridge(
    [
      "Purchasing power and substitution are distinct",
      "Tách sức mua và thay thế",
    ],
    [
      "An indifference curve joins bundles the consumer ranks equally. Its slope in absolute value is the rate at which the consumer gives up one good for another at the same satisfaction. At an interior optimum this marginal rate equals the price ratio. A budget-line slope is a market trade-off, not a preference; corner choices need not equate the two slopes.",
      "Đường bàng quan nối các giỏ hàng được xếp hạng ngang nhau. Trị tuyệt đối độ dốc là tỷ lệ người tiêu dùng từ bỏ một hàng để có thêm hàng kia mà giữ thỏa dụng. Tại tối ưu nội bộ, tỷ lệ thay thế cận biên bằng tỷ số giá. Độ dốc ngân sách phản ánh đánh đổi trên thị trường, không phải sở thích; nghiệm góc không nhất thiết có hai độ dốc bằng nhau.",
    ],
    [
      "Suppose the price of bus trips falls and all prices and money income besides it stay fixed. The budget line pivots outward around the other-good intercept. Holding utility fixed, the substitution effect favors cheaper trips. The extra purchasing power can reinforce or offset some of that effect, depending on whether trips are a normal or inferior good.",
      "Giả sử giá vé xe buýt giảm còn giá khác và thu nhập tiền cố định. Đường ngân sách xoay ra ngoài quanh giao điểm của hàng kia. Giữ thỏa dụng không đổi, tác động thay thế nghiêng về chuyến xe rẻ hơn. Phần sức mua tăng có thể củng cố hoặc bù một phần tác động đó, tùy chuyến xe là hàng thông thường hay thứ cấp.",
    ],
    [
      "If only the price of bus trips falls, what happens to the other-good intercept?",
      "Nếu chỉ giá chuyến xe giảm, giao điểm trên trục hàng kia thay đổi thế nào?",
    ],
    [
      ["It is unchanged", "Không đổi"],
      ["It doubles", "Tăng gấp đôi"],
      ["It becomes zero", "Về không"],
    ],
  ),
  production: bridge(
    [
      "Diminishing marginal product is a short-run idea",
      "Sản phẩm biên giảm dần là ý niệm ngắn hạn",
    ],
    [
      "Total product is output; average product divides output by the input level; marginal product measures the additional output from one more input, holding other inputs fixed. Diminishing marginal product can begin while total product still rises. Returns to scale instead change all inputs together and compare the proportional change in output.",
      "Tổng sản phẩm là sản lượng; sản phẩm bình quân chia sản lượng cho mức đầu vào; sản phẩm cận biên đo lượng tăng khi thêm một đầu vào, giữ các đầu vào khác. Sản phẩm biên giảm dần có thể bắt đầu khi tổng sản phẩm vẫn tăng. Hiệu suất theo quy mô thay đổi mọi đầu vào cùng nhau và so tỷ lệ tăng sản lượng.",
    ],
    [
      "With one oven, 1, 2, and 3 workers make 12, 28, and 40 loaves. The second worker adds 16; the third adds 12. Output increases but the marginal product falls between those hires. To test returns to scale, compare two ovens and four workers with one oven and two workers; the supplied observations cannot answer that.",
      "Với một lò, 1, 2, 3 lao động làm được 12, 28, 40 ổ. Người thứ hai thêm 16; người thứ ba thêm 12. Sản lượng tăng nhưng sản phẩm biên giảm giữa hai lượt tuyển. Để xét quy mô, so hai lò và bốn người với một lò và hai người; số liệu trên chưa trả lời được.",
    ],
    [
      "How many additional loaves does the third worker produce?",
      "Người thứ ba làm tăng thêm bao nhiêu ổ bánh?",
    ],
    [
      ["12", "12"],
      ["40", "40"],
      ["13.33", "13,33"],
    ],
  ),
  costs: bridge(
    [
      "Ask which costs change with the decision",
      "Hỏi khoản chi phí nào đổi theo quyết định",
    ],
    [
      "Fixed cost does not vary with output in the relevant period. A sunk cost cannot be recovered; fixed costs are not necessarily sunk if a contract can still be cancelled. Marginal cost tracks the change in total cost; average variable cost is variable cost per unit. For operating today, compare revenue to avoidable cost, not to fixed cost you pay either way.",
      "Chi phí cố định không đổi theo sản lượng trong khoảng thời gian xét. Chi phí chìm không thể thu hồi; chi phí cố định chưa chắc chìm nếu còn hủy được hợp đồng. Chi phí cận biên đo phần tổng chi phí tăng; chi phí biến đổi bình quân là chi phí biến đổi mỗi đơn vị. Quyết định có hoạt động hôm nay xét doanh thu với chi phí tránh được, không phải chi phí vẫn trả dù đóng cửa.",
    ],
    [
      "A stall pays nonrefundable rent of 200 today. If it opens it expects revenue 160 and variable costs 110. Opening loses 150 overall; closing loses 200, so opening reduces the loss by 50. When its lease is up, rent becomes avoidable and the long-run decision may reverse.",
      "Một quầy trả tiền thuê không hoàn lại 200 hôm nay. Nếu mở, doanh thu dự kiến 160 và biến phí 110. Mở lỗ 150; đóng lỗ 200, nên mở giảm lỗ 50. Khi hợp đồng hết hạn, tiền thuê tránh được và quyết định dài hạn có thể đảo.",
    ],
    [
      "How much does opening improve the stall's short-run result?",
      "Mở cửa cải thiện kết quả ngắn hạn bao nhiêu?",
    ],
    [
      ["50", "50"],
      ["150", "150"],
      ["−50", "−50"],
    ],
  ),
  competition: bridge(
    [
      "Find the operating quantity, then test shutdown",
      "Tìm lượng vận hành rồi kiểm tra đóng cửa",
    ],
    [
      "A price-taking firm's marginal revenue equals the market price. On the rising segment of marginal cost, P = MC identifies a candidate operating quantity. Compare producing there with producing nothing: if price does not cover average variable cost, shutdown saves more than operating. The breakeven condition concerns average total cost, a separate test.",
      "Doanh thu biên của doanh nghiệp chấp nhận giá bằng giá thị trường. Trên đoạn chi phí biên dốc lên, P = MC cho lượng vận hành ứng viên. So với không sản xuất: nếu giá không bù chi phí biến đổi bình quân, đóng cửa có lợi hơn. Hòa vốn xét chi phí toàn bộ bình quân, là phép kiểm tra khác.",
    ],
    [
      "If P = 15 and the P = MC quantity is 10, AVC is 12 there and ATC is 18. Each unit contributes 3 toward unavoidable fixed cost but profit is −3 per unit. The firm produces short-run despite the loss; under sustained conditions it considers exit.",
      "Nếu P = 15 và lượng tại P = MC là 10, AVC ở đó là 12, ATC là 18. Mỗi đơn vị góp 3 bù định phí không tránh được nhưng lỗ 3 trên mỗi đơn vị. Doanh nghiệp vẫn sản xuất ngắn hạn; nếu kéo dài thì cân nhắc rời ngành.",
    ],
    [
      "When AVC < P < ATC at the candidate output, what does the firm do in this setup?",
      "Khi AVC < P < ATC tại lượng ứng viên, doanh nghiệp làm gì trong mô hình này?",
    ],
    [
      ["Produce at a loss in the short run", "Sản xuất dù lỗ trong ngắn hạn"],
      ["Shut down because profit is negative", "Đóng cửa chỉ vì lợi nhuận âm"],
      ["Earn a positive economic profit", "Có lợi nhuận kinh tế dương"],
    ],
  ),
  monopoly: bridge(
    [
      "Choose quantity on MR, read price on demand",
      "Chọn lượng theo MR, đọc giá trên cầu",
    ],
    [
      "A single-price monopolist must lower price to sell additional units. The extra unit earns its price, but lowering price reduces revenue on earlier units. So marginal revenue lies below the demand curve. Set rising or constant marginal cost equal to marginal revenue for an interior candidate, then read the price from demand at that quantity.",
      "Độc quyền một mức giá phải hạ giá để bán thêm. Đơn vị mới mang về giá của nó, nhưng hạ giá làm giảm doanh thu các đơn vị cũ. Vì vậy doanh thu biên nằm dưới cầu. Đặt chi phí biên tăng hoặc cố định bằng doanh thu biên để tìm ứng viên nội bộ, rồi đọc giá trên cầu tại lượng đó.",
    ],
    [
      "For inverse demand P = 90 − Q and MC = 20, MR = 90 − 2Q. Solving MR = MC gives Q = 35; P = 55 on demand. Competition at P = MC would trade 70. The lost gains from units 36 through 70 are distinct from transfers from buyers to the monopolist.",
      "Với cầu nghịch đảo P = 90 − Q và MC = 20, MR = 90 − 2Q. Giải MR = MC được Q = 35; trên cầu P = 55. Cạnh tranh ở P = MC sẽ giao dịch 70. Lợi ích mất đi ở các đơn vị từ 36 đến 70 khác với phần chuyển từ người mua sang nhà độc quyền.",
    ],
    [
      "Where do you read the actual monopoly price?",
      "Đọc giá độc quyền thực tế ở đâu?",
    ],
    [
      [
        "On the demand curve at the chosen quantity",
        "Trên cầu tại lượng đã chọn",
      ],
      [
        "On the marginal revenue curve at the chosen quantity",
        "Trên đường doanh thu biên tại lượng đã chọn",
      ],
      [
        "On the supply curve for all monopolists",
        "Trên đường cung của mọi hãng độc quyền",
      ],
    ],
  ),
  imperfect: bridge(
    [
      "Best responses before equilibrium",
      "Tìm phản ứng tốt nhất trước cân bằng",
    ],
    [
      "In oligopoly the profit from an action depends on rivals' choices. A best response maximizes profit holding the rival's action fixed. A Nash equilibrium is a pair of mutual best responses; a higher joint payoff is not automatically stable because a unilateral deviation may benefit one firm. Distinguish one-shot interaction from repeated interaction.",
      "Trong độc quyền nhóm, lợi nhuận của một hành động phụ thuộc lựa chọn đối thủ. Phản ứng tốt nhất tối đa lợi nhuận khi giữ hành động đối thủ cố định. Cân bằng Nash là cặp phản ứng tốt nhất lẫn nhau; tổng lợi nhuận cao hơn không tự ổn định vì một hãng có thể được lợi khi đơn phương đổi. Phân biệt tương tác một lượt với lặp lại.",
    ],
    [
      "Two kiosks choose high or low prices. If both choose high they earn 10 each. Cutting earns 13 when the other stays high; the high-price rival earns 3. Both at low earn 6 each. Cutting is best against either action, so low–low is Nash even though high–high earns more for both.",
      "Hai quầy chọn giá cao hoặc thấp. Cả hai đặt cao được 10 mỗi bên. Hạ giá được 13 khi quầy kia giữ cao; bên giữ cao được 3. Cả hai thấp được 6 mỗi bên. Hạ giá tốt nhất trước cả hai hành động nên thấp–thấp là Nash, dù cao–cao có lợi hơn cho cả hai.",
    ],
    [
      "What makes high–high unstable in this one-shot example?",
      "Điều gì khiến cao–cao thiếu ổn định trong ví dụ một lượt?",
    ],
    [
      [
        "Either firm can earn more by cutting alone",
        "Mỗi hãng có thể lợi hơn nếu hạ giá một mình",
      ],
      ["Low–low earns more for both", "Thấp–thấp lợi hơn cho cả hai"],
      ["Neither firm has a choice", "Không hãng nào có lựa chọn"],
    ],
  ),
  factors: bridge(
    [
      "Derive labor demand from what workers add",
      "Dẫn xuất cầu lao động từ phần đóng góp",
    ],
    [
      "A firm's labor demand depends on the additional revenue generated by one more worker. With competitive output price P, the value of marginal product is P × MPL. With product market power, use marginal revenue rather than price. Compare marginal revenue product to the added labor cost; a market wage need not equal the value of average output.",
      "Cầu lao động của hãng phụ thuộc doanh thu tăng thêm từ một lao động. Với giá đầu ra cạnh tranh P, giá trị sản phẩm biên là P × MPL. Khi có quyền lực thị trường đầu ra, dùng doanh thu biên thay giá. So doanh thu sản phẩm cận biên với chi phí lao động tăng thêm; lương thị trường không nhất thiết bằng giá trị sản lượng bình quân.",
    ],
    [
      "When one extra worker adds 8 units at P = 5, their marginal revenue product is 40 under competition. With wage 36, the extra worker adds 4 to profit before other changed costs. If marginal revenue were only 4 per unit, the relevant benefit would be 32 and that hiring decision would reverse.",
      "Một lao động làm thêm 8 đơn vị ở P = 5 có doanh thu sản phẩm biên 40 trong cạnh tranh. Với lương 36, người đó tăng lợi nhuận 4 trước chi phí thay đổi khác. Nếu doanh thu biên chỉ 4 mỗi đơn vị, lợi ích thích hợp là 32 và quyết định tuyển sẽ đảo.",
    ],
    [
      "A price taker sells at 5 and one worker adds 8 units. What is the worker's marginal revenue product?",
      "Hãng chấp nhận giá bán 5 và một lao động thêm 8 đơn vị. Doanh thu sản phẩm biên bằng bao nhiêu?",
    ],
    [
      ["40", "40"],
      ["13", "13"],
      ["1.6", "1,6"],
    ],
  ),
  review: bridge(
    [
      "Write a defensible policy comparison",
      "Viết so sánh chính sách có căn cứ",
    ],
    [
      "Policy analysis distinguishes efficiency (gains from trade net of costs) from distribution (who receives the gains or bears costs). Specify the counterfactual, then describe quantities, price wedges, and transfers before computing welfare. A transfer is not a deadweight loss; changes outside the model, such as congestion or pollution, may be relevant.",
      "Phân tích chính sách tách hiệu quả (lợi ích giao dịch ròng chi phí) khỏi phân phối (ai nhận lợi ích, ai chịu chi phí). Nêu tình huống đối chứng, rồi mô tả lượng, chênh lệch giá và khoản chuyển trước khi tính phúc lợi. Khoản chuyển không phải tổn thất vô ích; thay đổi ngoài mô hình như ùn tắc hoặc ô nhiễm có thể quan trọng.",
    ],
    [
      "A per-unit tax raises revenue and usually shrinks quantity in a competitive market without an externality. The tax revenue rectangle is a transfer, while the triangle of prevented beneficial trades is a loss. If the trade generates a previously unpriced external cost, the welfare calculation must value that avoided cost too.",
      "Thuế theo đơn vị tạo thu và thường làm giảm lượng trong thị trường cạnh tranh không có ngoại tác. Hình chữ nhật thu thuế là khoản chuyển; tam giác giao dịch có lợi bị mất là tổn thất. Nếu giao dịch gây chi phí ngoại tác chưa định giá, tính phúc lợi còn phải tính phần chi phí tránh được.",
    ],
    [
      "Which is the deadweight loss in the benchmark without an externality?",
      "Trong trường hợp chuẩn không ngoại tác, phần nào là tổn thất vô ích?",
    ],
    [
      [
        "Net gains from the transactions that no longer happen",
        "Lợi ích ròng của các giao dịch không còn diễn ra",
      ],
      ["Every đồng paid to the government", "Mọi đồng chuyển cho chính phủ"],
      [
        "All spending by buyers after the tax",
        "Mọi chi tiêu của người mua sau thuế",
      ],
    ],
  ),
};

type Key = keyof typeof workshops;
const clinicModel = {
  foundations: frontier,
  markets: elastic,
  consumer: choices,
  production: inputMix,
  costs: cost,
  competition: firmChoice,
  monopoly,
  imperfect: duopoly,
  factors: labor,
  review: rent,
} satisfies Record<Key, Parameters<typeof calculationClinic>[0]>;

const labs: Partial<Record<Key, ReturnType<typeof lab>>> = {
  foundations: lab(
    "frontier",
    [
      "Lab: move along a production frontier",
      "Thực hành: di chuyển dọc đường giới hạn",
    ],
    [
      "Each additional bicycle uses resources that could instead produce two helmets. The frontier shows the maximum helmets at each bicycle quantity.",
      "Mỗi xe đạp thêm dùng nguồn lực có thể sản xuất hai mũ. Đường giới hạn cho số mũ tối đa tại mỗi lượng xe.",
    ],
    [
      "Change production from 20 to 35 bicycles. Check how many helmets are forgone, then explain why the change is a movement along the frontier rather than a shift.",
      "Tăng sản xuất từ 20 lên 35 xe. Kiểm tra số mũ bỏ qua rồi giải thích vì sao đây là di chuyển dọc đường thay vì dịch chuyển.",
    ],
    [
      "What is the opportunity cost of 15 extra bicycles?",
      "Chi phí cơ hội của 15 xe đạp tăng thêm là gì?",
    ],
    [
      ["30 helmets", "30 mũ"],
      ["15 helmets", "15 mũ"],
      ["60 helmets", "60 mũ"],
    ],
  ),
  markets: lab(
    "market",
    [
      "Lab: shift demand, keep supply fixed",
      "Thực hành: dịch cầu, giữ cung cố định",
    ],
    [
      "The graph starts at Q = 60 and P = 50. A change in willingness to pay shifts demand without changing the suppliers' cost schedule.",
      "Đồ thị bắt đầu tại Q = 60 và P = 50. Mức sẵn lòng trả đổi làm cầu dịch mà không đổi lịch chi phí của bên cung.",
    ],
    [
      "Raise the demand intercept from 80 to 100. Solve 100 − 0.5Q = 20 + 0.5Q, then compare with the displayed point. Which curve does the economy move along?",
      "Tăng hệ số chặn cầu từ 80 lên 100. Giải 100 − 0,5Q = 20 + 0,5Q rồi so với điểm hiển thị. Nền kinh tế di chuyển dọc đường nào?",
    ],
    [
      "After the change, what are Q and P?",
      "Sau thay đổi, Q và P bằng bao nhiêu?",
    ],
    [
      ["80 and 60", "80 và 60"],
      ["100 and 20", "100 và 20"],
      ["60 and 50", "60 và 50"],
    ],
  ),
  consumer: lab(
    "budget",
    [
      "Lab: both intercepts respond to income",
      "Thực hành: thu nhập làm đổi hai giao điểm",
    ],
    [
      "A meal costs 4 and a trip costs 2. The line shows where 4 × meals + 2 × trips exactly uses the budget.",
      "Một bữa giá 4, một chuyến giá 2. Đường biểu diễn các giỏ mà 4 × số bữa + 2 × số chuyến vừa hết ngân sách.",
    ],
    [
      "Reduce the budget from 60 to 40. Read both intercepts. Compare the line's slope before and after. Explain why a budget cut is not the same as a price rise for only one good.",
      "Giảm ngân sách từ 60 xuống 40. Đọc hai giao điểm. So độ dốc trước và sau. Giải thích vì sao giảm ngân sách khác tăng giá một hàng.",
    ],
    [
      "At budget 40, what is the maximum number of trips?",
      "Ngân sách 40 mua tối đa bao nhiêu chuyến?",
    ],
    [
      ["20", "20"],
      ["10", "10"],
      ["40", "40"],
    ],
  ),
  competition: lab(
    "firm-cost",
    [
      "Lab: follow a price-taking firm’s output",
      "Thực hành: theo dõi lượng của hãng chấp nhận giá",
    ],
    [
      "Marginal cost is 10 + 0.75Q. Below, the price line crosses MC from above at the candidate positive output; assume price covers all variable costs in the displayed range.",
      "Chi phí biên bằng 10 + 0,75Q. Đường giá cắt MC tại lượng dương ứng viên; giả sử giá bù được biến phí trong miền hiển thị.",
    ],
    [
      "Move price from 40 to 55. Read the quantity and check MC there. Lower price again and explain why the firm, not the market price itself, adjusts output.",
      "Tăng giá từ 40 lên 55. Đọc lượng rồi thử MC tại đó. Hạ giá lại và giải thích vì sao hãng điều chỉnh lượng chứ không tự điều chỉnh giá thị trường.",
    ],
    [
      "What is the operating quantity at price 55?",
      "Ở giá 55, lượng vận hành là bao nhiêu?",
    ],
    [
      ["60", "60"],
      ["55", "55"],
      ["45", "45"],
    ],
  ),
  monopoly: lab(
    "monopoly",
    [
      "Lab: read monopoly price above marginal cost",
      "Thực hành: đọc giá độc quyền cao hơn chi phí biên",
    ],
    [
      "The firm uses MR = MC to choose Q; the highlighted point is on demand at that Q. The results also show the competitive quantity from demand = MC.",
      "Hãng dùng MR = MC để chọn Q; điểm đánh dấu nằm trên cầu tại Q đó. Kết quả cũng cho lượng cạnh tranh từ cầu = MC.",
    ],
    [
      "Set MC to 30. Calculate 90 − 2Q = 30 first, then read the price from demand. Compare the two quantity readouts and explain which potential trades go missing.",
      "Đặt MC bằng 30. Giải 90 − 2Q = 30 trước rồi đọc giá từ cầu. So hai lượng hiển thị và giải thích giao dịch tiềm năng nào bị mất.",
    ],
    [
      "At MC = 30, what is the monopolist's price?",
      "Khi MC = 30, giá độc quyền là bao nhiêu?",
    ],
    [
      ["60", "60"],
      ["30", "30"],
      ["90", "90"],
    ],
  ),
  factors: lab(
    "factor-market",
    [
      "Lab: a productivity shock changes labor demand",
      "Thực hành: cú sốc năng suất làm đổi cầu lao động",
    ],
    [
      "Labor demand slopes down here; labor supply slopes up. An improvement that raises workers' value of marginal product shifts labor demand right, at an unchanged labor supply.",
      "Cầu lao động dốc xuống, cung lao động dốc lên. Cải thiện làm tăng giá trị sản phẩm biên dịch cầu phải trong khi cung không đổi.",
    ],
    [
      "Change the demand intercept from 80 to 95. Read both the real wage and the number of workers. Discuss why employment need not respond much if available workers are nearly fixed; this diagram assumes an upward-sloping labor supply.",
      "Tăng hệ số chặn cầu từ 80 lên 95. Đọc lương thực và số lao động. Bàn vì sao việc làm có thể chỉ đổi ít nếu số người sẵn có gần cố định; hình đang giả định cung dốc lên.",
    ],
    [
      "With this lab's supply slope, what rises after the demand shift?",
      "Với độ dốc cung trong bài, điều gì tăng sau khi cầu dịch?",
    ],
    [
      ["Both employment and the real wage", "Cả việc làm và tiền lương thực"],
      ["The wage only; employment is fixed", "Chỉ lương, việc làm cố định"],
      ["Neither", "Không biến nào"],
    ],
  ),
};

const videos: Partial<Record<Key, ReturnType<typeof video>>> = {
  markets: video({
    id: "RBGHmCIBr9M",
    credit: "Marginal Revolution University",
    minutes: 10,
    title: [
      "Video: shortages under binding price ceilings",
      "Video: thiếu hụt khi trần giá có ràng buộc",
    ],
    focus: [
      "Mark the quantity buyers want and the quantity sellers offer at the same controlled price. What rationing might happen if price cannot rise?",
      "Đánh dấu lượng người mua muốn và lượng người bán cung tại cùng mức giá quy định. Có thể phân bổ theo cách nào khi giá không thể tăng?",
    ],
    summary: [
      "A ceiling below equilibrium causes excess demand. Waiting, reduced quality, or other rationing can raise the full cost of obtaining the good even when the posted price is low.",
      "Trần dưới cân bằng gây dư cầu. Chờ đợi, giảm chất lượng hoặc phân bổ khác có thể làm chi phí thực để mua hàng tăng dù giá niêm yết thấp.",
    ],
  }),
  production: video({
    id: "gguIcyQzSog",
    credit: "Marginal Revolution University",
    minutes: 15,
    title: [
      "Video: why supply responses differ",
      "Video: vì sao phản ứng cung khác nhau",
    ],
    focus: [
      "Compare a good that can be produced quickly with a product whose supply is limited by a fixed input. Which is more responsive to a price change?",
      "So một hàng sản xuất nhanh với hàng bị giới hạn bởi đầu vào cố định. Hàng nào phản ứng mạnh hơn khi giá đổi?",
    ],
    summary: [
      "Supply elasticity compares percentage changes, not absolute changes in units. Capacity, time, movable inputs, and cost increases affect the response. Use the midpoint method for two observed points.",
      "Độ co giãn cung so thay đổi phần trăm, không phải chênh lệch số đơn vị. Công suất, thời gian, khả năng chuyển đầu vào và chi phí ảnh hưởng phản ứng. Dùng phương pháp trung điểm khi có hai quan sát.",
    ],
  }),
  monopoly: video({
    id: "i605cdQmrhI",
    credit: "Marginal Revolution University",
    minutes: 10,
    title: [
      "Video: monopoly, lost gains, and innovation",
      "Video: độc quyền, lợi ích mất đi và đổi mới",
    ],
    focus: [
      "Separate lost trades from redistribution. Then ask why an innovator might want temporary exclusivity.",
      "Tách giao dịch mất đi khỏi phân phối lại. Sau đó hỏi vì sao bên đổi mới có thể muốn quyền độc quyền tạm thời.",
    ],
    summary: [
      "Output restriction can impose a static welfare loss. The possible incentive for research or entry is a different, dynamic question and needs evidence of its own.",
      "Hạn chế lượng có thể gây tổn thất phúc lợi tĩnh. Động lực nghiên cứu hay gia nhập là câu hỏi động khác và cần bằng chứng riêng.",
    ],
  }),
};

export function microEnrichment(
  key: string,
  position: number,
  style?: Parameters<typeof calculationClinic>[3],
) {
  if (!Object.hasOwn(workshops, key)) return null;
  const chapter = key as Key;
  return {
    workshop: workshops[chapter],
    lab: labs[chapter],
    video: videos[chapter],
    clinic: calculationClinic(
      clinicModel[chapter],
      "new-calculation-practice",
      21 + position,
      style,
    ),
    practice: ["markets", "consumer", "costs", "imperfect", "review"].includes(
      key,
    ),
  };
}
