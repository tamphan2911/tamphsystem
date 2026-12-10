import { chapterExercises, openStax, p, type TextbookSection } from "./model";

type Pair = ReturnType<typeof p>;
type Unit = {
  key: string;
  keys: string[];
  chapters: number[];
  map: Pair;
  slug: string;
  source: string;
  title: Pair;
  focus: Pair;
  definition: Pair;
  mechanism: Pair;
  limits: Pair;
  review: TextbookSection["review"];
};

function unit(u: Unit): TextbookSection {
  const chapters = u.chapters.join(", ");
  return {
    moduleId: "microeconomics-" + u.key,
    introKey: "campus-introduction-v1",
    coreKeys: u.keys,
    bookRange: p(
      `OpenStax, *Principles of Microeconomics 3e*, Ch. ${chapters}. Where this course adds a model, read it after the textbook foundations.`,
      `OpenStax, *Principles of Microeconomics 3e*, chương ${chapters}. Học phần mô hình mở rộng của khóa sau khi đã nắm kiến thức nền trong giáo trình.`,
    ),
    map: u.map,
    concepts: [
      {
        key: u.slug,
        after: u.keys[0]!,
        title: u.title,
        passage: openStax(
          "micro",
          u.source,
          "OpenStax, " + u.source.split("-").slice(0, 2).join("."),
        ),
        focus: u.focus,
        theory: [
          [p("Definition and scope", "Định nghĩa và phạm vi"), u.definition],
          [p("How the model works", "Cơ chế của mô hình"), u.mechanism],
          [p("Assumptions and limits", "Giả định và giới hạn"), u.limits],
        ],
      },
    ],
    review: u.review,
    reviewLinks: chapterExercises("micro", ...u.chapters),
  };
}

export const microModels = [
  unit({
    key: "consumer",
    keys: [
      "preferences",
      "budget",
      "indifference",
      "optimal-bundle",
      "derived-demand",
    ],
    chapters: [6],
    map: p(
      "Preferences and affordable choices; marginal utility per currency unit; indifference curves, optimum, and derived demand.",
      "Sở thích và khả năng chi trả; lợi ích cận biên trên mỗi đồng; đường bàng quan, lựa chọn tối ưu và cầu cá nhân.",
    ),
    slug: "marginal-utility",
    source: "6-1-consumption-choices",
    title: p(
      "Marginal utility and the consumer's allocation rule",
      "Lợi ích cận biên và cách phân bổ ngân sách",
    ),
    focus: p(
      "Identify why marginal utility per dollar is compared rather than marginal utility alone.",
      "Xem vì sao cần so sánh lợi ích tăng thêm trên mỗi đồng chứ không chỉ so lợi ích cận biên.",
    ),
    definition: p(
      "Total utility describes the satisfaction associated with the whole bundle in the model. Marginal utility is the added satisfaction from another unit, holding other quantities fixed. For a fixed budget the relevant comparison is marginal utility per currency unit, not satisfaction per physical item.",
      "Tổng lợi ích phản ánh mức thỏa mãn của cả giỏ hàng trong mô hình. Lợi ích cận biên là phần thỏa mãn tăng thêm khi có thêm một đơn vị hàng, giữ nguyên lượng các hàng khác. Với ngân sách cố định, cần so phần lợi ích tăng thêm trên mỗi đồng chi tiêu, không phải chỉ trên mỗi đơn vị hàng.",
    ),
    mechanism: p(
      "If an affordable reallocation moves money away from a lower-payoff use to a higher-payoff use, it improves the bundle. With divisible goods, smooth preferences and an interior optimum, marginal utility per currency unit is equal across goods; otherwise a small reallocation would improve the bundle.",
      "Nếu chuyển tiền từ khoản mua đem lại ít lợi ích tăng thêm sang khoản đem lại nhiều hơn mà vẫn trong ngân sách, giỏ hàng sẽ tốt hơn. Với hàng có thể chia nhỏ, sở thích thay đổi trơn và điểm tối ưu nằm ở phía trong, lợi ích cận biên trên mỗi đồng bằng nhau. Nếu chưa bằng, chuyển một phần nhỏ ngân sách vẫn có thể cải thiện giỏ hàng.",
    ),
    limits: p(
      "Equal ratios are an interior condition. A corner can use none of a good; indivisible goods instead require comparing feasible bundles. Utility represents an individual's ranking here, not a directly measured score comparable across people.",
      "Hai tỷ số bằng nhau là điều kiện tại điểm tối ưu phía trong. Ở điểm góc, có hàng không được mua chút nào; với hàng không thể chia nhỏ, phải so sánh các giỏ mua được. Lợi ích ở đây biểu diễn thứ tự ưa thích của một người, không phải điểm đo trực tiếp để so giữa nhiều người.",
    ),
    review: [
      [
        p(
          "Does an affordable bundle have to be preferred?",
          "Một giỏ mua được có nhất thiết được ưa thích hơn không?",
        ),
        p(
          "No. Prices and income determine affordability; preferences rank the affordable options.",
          "Không. Giá và thu nhập quyết định khả năng mua; sở thích quyết định thứ tự giữa các phương án đó.",
        ),
      ],
      [
        p(
          "One use yields more marginal utility per dollar. What can an interior consumer do?",
          "Một khoản mua đem lại nhiều lợi ích cận biên hơn trên mỗi đồng. Người mua đang ở điểm phía trong có thể làm gì?",
        ),
        p(
          "Shift a small amount of spending toward it until further reallocation no longer helps.",
          "Chuyển một phần chi tiêu sang khoản ấy cho tới khi chuyển thêm không còn làm giỏ hàng tốt hơn.",
        ),
      ],
      [
        p(
          "Must a corner solution satisfy equal marginal utility per dollar?",
          "Ở điểm góc, lợi ích cận biên trên mỗi đồng có bắt buộc bằng nhau không?",
        ),
        p(
          "No. The equality assumes both goods are bought and an infinitesimal reallocation in either direction is feasible.",
          "Không. Điều kiện bằng nhau giả định cả hai hàng đều được mua và có thể chuyển một khoản chi nhỏ theo cả hai hướng.",
        ),
      ],
    ],
  }),
  unit({
    key: "production",
    keys: ["technology", "productivity", "scale", "isocost", "min-cost"],
    chapters: [7],
    map: p(
      "Production functions; short-run total, average and marginal product; long-run scale and input choice.",
      "Hàm sản xuất; tổng, bình quân và cận biên trong ngắn hạn; quy mô và lựa chọn đầu vào trong dài hạn.",
    ),
    slug: "product-measures",
    source: "7-2-production-in-the-short-run",
    title: p(
      "Total, average, and marginal product",
      "Tổng sản phẩm, sản phẩm bình quân và sản phẩm cận biên",
    ),
    focus: p(
      "Read the production table once in levels and once in increments.",
      "Đọc bảng sản xuất một lần theo mức và một lần theo phần tăng thêm.",
    ),
    definition: p(
      "Total product is output at a stated input combination. Average product of labor is output per unit of labor. Marginal product of labor is the change in output per additional unit of labor while other inputs and technology are fixed. These are physical-output measures, not profit measures.",
      "Tổng sản phẩm là sản lượng tại một tổ hợp đầu vào xác định. Sản phẩm bình quân của lao động là sản lượng chia cho lượng lao động. Sản phẩm cận biên của lao động là sản lượng thay đổi trên mỗi đơn vị lao động tăng thêm khi đầu vào khác và công nghệ giữ nguyên. Các chỉ tiêu này đo sản lượng hiện vật, không đo lợi nhuận.",
    ),
    mechanism: p(
      "An extra worker can add less output than the previous worker while still adding output. Total output continues to rise when marginal product remains positive. Average product rises only when the added output per unit exceeds the previous average and falls when it falls short.",
      "Một lao động bổ sung có thể tạo ra ít sản lượng hơn lao động được thêm trước đó mà tổng sản lượng vẫn tăng. Tổng sản lượng còn tăng nếu sản phẩm cận biên vẫn dương. Sản phẩm bình quân tăng khi phần tăng thêm trên một đơn vị lớn hơn mức bình quân trước đó, và giảm nếu phần tăng thêm thấp hơn.",
    ),
    limits: p(
      "Diminishing marginal product changes one input with others fixed. Returns to scale change all inputs proportionally. Neither concept can be inferred from comparing two firms with different technologies and no record of their inputs.",
      "Sản phẩm cận biên giảm dần xét khi một đầu vào đổi còn các đầu vào khác giữ nguyên. Hiệu suất theo quy mô xét khi tất cả đầu vào đổi theo cùng tỷ lệ. Không thể suy ra hai hiện tượng này chỉ từ hai doanh nghiệp dùng công nghệ khác nhau và không có số liệu đầu vào.",
    ),
    review: [
      [
        p(
          "Can total product rise while marginal product falls?",
          "Tổng sản phẩm có thể tăng khi sản phẩm cận biên giảm không?",
        ),
        p(
          "Yes. Total product rises as long as marginal product stays positive.",
          "Có. Tổng sản phẩm còn tăng nếu sản phẩm cận biên vẫn dương.",
        ),
      ],
      [
        p(
          "Which comparison can reveal returns to scale?",
          "So sánh nào cho biết hiệu suất theo quy mô?",
        ),
        p(
          "Change all inputs by the same proportion under the same technology and compare the percentage change in output.",
          "Thay đổi tất cả đầu vào theo cùng tỷ lệ, giữ công nghệ không đổi rồi đối chiếu tỷ lệ thay đổi của sản lượng.",
        ),
      ],
      [
        p(
          "If ten workers produce 80 units and eleven produce 85, what is the added worker's marginal product?",
          "Mười lao động làm được 80 đơn vị, mười một lao động làm được 85. Sản phẩm cận biên của người được thêm là bao nhiêu?",
        ),
        p(
          "Five units, holding other inputs fixed. That is below the previous average of eight units per worker.",
          "Năm đơn vị khi đầu vào khác không đổi, thấp hơn mức bình quân cũ là tám đơn vị mỗi lao động.",
        ),
      ],
    ],
  }),
  unit({
    key: "costs",
    keys: [
      "economic-cost",
      "short-run-cost",
      "long-run-cost",
      "revenue-profit",
    ],
    chapters: [7],
    map: p(
      "Opportunity versus cash costs; fixed, variable and marginal costs; average cost and scale; revenue and profit.",
      "Chi phí cơ hội và chi phí bằng tiền; chi phí cố định, biến đổi và cận biên; chi phí bình quân, quy mô, doanh thu và lợi nhuận.",
    ),
    slug: "avoidable-vs-sunk",
    source: "7-3-costs-in-the-short-run",
    title: p(
      "Fixed, sunk, and avoidable costs",
      "Chi phí cố định, chi phí chìm và chi phí có thể tránh",
    ),
    focus: p(
      "Trace how fixed and variable costs enter total cost without assuming every fixed cost is sunk.",
      "Xem chi phí cố định và biến đổi đi vào tổng chi phí thế nào; không đồng nhất chi phí cố định với chi phí chìm.",
    ),
    definition: p(
      "A fixed cost does not vary with output over the stated horizon. An avoidable cost disappears if a particular activity stops. A sunk cost cannot be recovered under any choice now available. Fixed describes behavior as output changes; sunk describes whether a decision can change the cost.",
      "Chi phí cố định không thay đổi theo sản lượng trong kỳ đang xét. Chi phí có thể tránh biến mất nếu ngừng một hoạt động nhất định. Chi phí chìm không thu hồi được theo bất kỳ lựa chọn nào hiện có. Cố định nói về quan hệ với sản lượng; chìm nói về khả năng làm khoản chi thay đổi bằng quyết định hiện tại.",
    ),
    mechanism: p(
      "For an operating decision, compare the revenue that would be lost with the costs that would actually be saved. A contract cost can be fixed while production continues yet avoidable if the contract can be cancelled on exit. Conversely, a nonrefundable payment does not change either option's incremental payoff.",
      "Khi quyết định có tiếp tục hoạt động hay không, hãy so doanh thu sẽ mất với chi phí thực sự tiết kiệm được. Chi phí hợp đồng có thể cố định khi còn sản xuất nhưng tránh được nếu được hủy hợp đồng khi rút lui. Ngược lại, khoản đã thanh toán và không hoàn lại không làm đổi phần chênh lệch giữa hai lựa chọn.",
    ),
    limits: p(
      "The relevant horizon matters. Rent payable today may be unavoidable over this month but avoidable next year on renewal. State the decision date, cancellation terms and any alternative use of owned assets before classifying their cost.",
      "Khoảng thời gian phân tích có ý nghĩa. Tiền thuê tháng này có thể không tránh được, nhưng năm sau có thể không phải trả nếu không gia hạn. Trước khi phân loại, hãy nêu thời điểm quyết định, điều kiện hủy hợp đồng và cách dùng thay thế của tài sản đang sở hữu.",
    ),
    review: [
      [
        p(
          "Is every fixed cost sunk?",
          "Mọi chi phí cố định có phải là chi phí chìm không?",
        ),
        p(
          "No. A fixed charge recoverable or avoidable on exit is not sunk.",
          "Không. Khoản chi cố định thu hồi hoặc tránh được khi rút lui không phải chi phí chìm.",
        ),
      ],
      [
        p(
          "When does average cost fall as output rises?",
          "Khi sản lượng tăng, lúc nào chi phí bình quân giảm?",
        ),
        p(
          "It falls when marginal cost is below the current average cost.",
          "Chi phí bình quân giảm khi chi phí cận biên thấp hơn mức bình quân hiện tại.",
        ),
      ],
      [
        p(
          "Why can positive accounting profit coexist with negative economic profit?",
          "Vì sao lợi nhuận kế toán dương nhưng lợi nhuận kinh tế vẫn có thể âm?",
        ),
        p(
          "Economic cost also counts the value of forgone alternative uses of owned resources.",
          "Chi phí kinh tế còn tính giá trị của cách sử dụng thay thế đã từ bỏ đối với nguồn lực tự có.",
        ),
      ],
    ],
  }),
  unit({
    key: "competition",
    keys: ["price-taking", "profit-output", "shutdown", "industry-supply"],
    chapters: [8],
    map: p(
      "Price taking; marginal choice; short-run shutdown; long-run entry and exit.",
      "Chấp nhận giá; lựa chọn cận biên; ngừng sản xuất trong ngắn hạn; gia nhập và rút lui trong dài hạn.",
    ),
    slug: "entry-and-exit",
    source: "8-3-entry-and-exit-decisions-in-the-long-run",
    title: p(
      "Entry, exit, and normal profit",
      "Gia nhập, rút lui và lợi nhuận thông thường",
    ),
    focus: p(
      "Distinguish loss-minimizing short-run operation from the long-run entry or exit decision.",
      "Phân biệt tiếp tục sản xuất để giảm lỗ trong ngắn hạn với quyết định gia nhập hoặc rút lui trong dài hạn.",
    ),
    definition: p(
      "Shutdown stops production now; exit means leaving the industry. A firm may shut down and still owe a fixed cost. Economic profit subtracts explicit costs and the opportunity costs of owned resources. Zero economic profit includes a normal return on those resources.",
      "Ngừng sản xuất là dừng làm ra hàng trong kỳ này; rút lui là rời khỏi ngành. Doanh nghiệp có thể ngừng sản xuất mà vẫn phải chịu chi phí cố định. Lợi nhuận kinh tế trừ cả khoản chi trực tiếp và chi phí cơ hội của nguồn lực tự có. Lợi nhuận kinh tế bằng không vẫn bao gồm mức sinh lời thông thường của các nguồn lực đó.",
    ),
    mechanism: p(
      "In the competitive model, expected positive economic profit encourages entry. Greater supply tends to lower price. Persistent negative economic profit encourages exit; reduced supply tends to raise price. With free entry and similar costs, this adjustment can bring economic profit toward zero.",
      "Trong mô hình cạnh tranh, kỳ vọng lợi nhuận kinh tế dương khuyến khích doanh nghiệp gia nhập. Cung tăng thường làm giá giảm. Lỗ kinh tế kéo dài thúc đẩy doanh nghiệp rút lui; cung giảm thường làm giá tăng. Nếu việc gia nhập tự do và chi phí tương tự nhau, quá trình này có thể đưa lợi nhuận kinh tế về gần không.",
    ),
    limits: p(
      "The result depends on entry conditions and comparable costs. Capacity constraints and unique low-cost resources can prevent equal profits. Do not infer the industry is at long-run equilibrium from one firm's accounting statements.",
      "Kết quả phụ thuộc vào điều kiện gia nhập và mức độ tương đồng của chi phí. Giới hạn công suất và nguồn lực chi phí thấp đặc thù có thể khiến lợi nhuận khác nhau. Không thể kết luận cả ngành ở cân bằng dài hạn chỉ từ báo cáo kế toán của một doanh nghiệp.",
    ),
    review: [
      [
        p(
          "Can a firm run at a short-run loss?",
          "Doanh nghiệp có thể tiếp tục sản xuất dù đang lỗ ngắn hạn không?",
        ),
        p(
          "Yes, if revenue covers variable cost and contributes to unavoidable fixed cost.",
          "Có, nếu doanh thu bù được chi phí biến đổi và một phần chi phí cố định không tránh được.",
        ),
      ],
      [
        p(
          "What does entry tend to do to supply and price?",
          "Doanh nghiệp gia nhập thường tác động thế nào đến cung và giá?",
        ),
        p(
          "Supply expands, so price tends to fall with unchanged demand.",
          "Cung tăng, nên giá thường giảm nếu cầu không đổi.",
        ),
      ],
      [
        p(
          "Does zero economic profit mean owners earn no return?",
          "Lợi nhuận kinh tế bằng không có nghĩa chủ sở hữu không được hưởng lợi tức không?",
        ),
        p(
          "No. It means the return just covers the next-best use of their resources.",
          "Không. Lợi tức vừa đủ bù giá trị của cách sử dụng thay thế tốt nhất cho nguồn lực của họ.",
        ),
      ],
    ],
  }),
  unit({
    key: "monopoly",
    keys: [
      "barriers",
      "optimal-price",
      "welfare",
      "discrimination",
      "pricing-designs",
      "regulation",
    ],
    chapters: [9, 11],
    map: p(
      "Market boundaries and barriers; monopoly output and price; efficiency, pricing policies and regulation.",
      "Ranh giới thị trường và rào cản; sản lượng và giá độc quyền; hiệu quả, chính sách định giá và điều tiết.",
    ),
    slug: "price-and-marginal-revenue",
    source: "9-2-how-a-profit-maximizing-monopoly-chooses-output-and-price",
    title: p(
      "Why marginal revenue lies below price",
      "Vì sao doanh thu cận biên thấp hơn giá?",
    ),
    focus: p(
      "Separate the output decision on marginal revenue from the price read off demand.",
      "Tách việc chọn sản lượng theo doanh thu cận biên khỏi việc đọc giá trên đường cầu.",
    ),
    definition: p(
      "A single-price monopolist faces the market demand curve and charges the same price per unit. Marginal revenue is the change in total revenue from increasing output. Unlike a price-taking firm, this seller usually has to lower the price to sell more units.",
      "Doanh nghiệp độc quyền bán một giá đối mặt với đường cầu thị trường và áp dụng cùng mức giá cho mỗi đơn vị. Doanh thu cận biên là phần tổng doanh thu thay đổi khi tăng sản lượng. Khác doanh nghiệp chấp nhận giá, bên bán này thường phải giảm giá để bán thêm.",
    ),
    mechanism: p(
      "The extra unit brings in revenue, but selling at a lower uniform price reduces revenue on units that would already have been sold. This is why marginal revenue is below price with downward-sloping demand. For an interior profit maximum, compare marginal revenue with marginal cost to choose output, then read the selling price from demand.",
      "Đơn vị bán thêm đem lại doanh thu, nhưng hạ một mức giá chung cũng làm giảm số tiền thu được từ các đơn vị vốn đã bán được. Vì thế, với cầu dốc xuống, doanh thu cận biên nhỏ hơn giá. Để tìm điểm lợi nhuận tối đa phía trong, so doanh thu cận biên với chi phí cận biên để chọn lượng, rồi đọc giá bán trên đường cầu.",
    ),
    limits: p(
      "Equality of marginal revenue and cost alone does not establish a global maximum; check feasible boundaries. The price–revenue relationship can change when the seller charges different customers different prices.",
      "Doanh thu cận biên bằng chi phí cận biên chưa đủ để khẳng định đã tìm được lợi nhuận lớn nhất; cần kiểm tra cả các giới hạn khả thi. Quan hệ giữa giá và doanh thu cận biên có thể khác nếu bên bán áp dụng mức giá khác nhau cho từng khách hàng.",
    ),
    review: [
      [
        p(
          "Why is selling one more unit not equivalent to earning its price?",
          "Vì sao bán thêm một đơn vị không đồng nghĩa doanh thu tăng đúng bằng giá đơn vị đó?",
        ),
        p(
          "A uniform price cut reduces the revenue earned on existing units.",
          "Hạ giá chung làm doanh thu từ các đơn vị đã bán được giảm.",
        ),
      ],
      [
        p(
          "Where does a monopolist read the price for the chosen output?",
          "Doanh nghiệp độc quyền đọc giá ở đâu sau khi đã chọn sản lượng?",
        ),
        p(
          "On the demand curve, not the marginal-revenue curve.",
          "Trên đường cầu, không phải đường doanh thu cận biên.",
        ),
      ],
      [
        p(
          "Why can marginal-cost regulation be hard for a natural monopoly?",
          "Vì sao ấn định giá bằng chi phí cận biên có thể khó với độc quyền tự nhiên?",
        ),
        p(
          "If average cost exceeds marginal cost at the output supplied, that price may not cover total cost.",
          "Nếu chi phí bình quân lớn hơn chi phí cận biên tại mức sản lượng cung ứng, giá đó có thể không bù được tổng chi phí.",
        ),
      ],
    ],
  }),
  unit({
    key: "imperfect",
    keys: ["differentiation", "long-run", "game", "cournot", "bertrand"],
    chapters: [10],
    map: p(
      "Product differentiation and entry; strategic interaction; best responses; compare quantity and price competition.",
      "Khác biệt hóa sản phẩm và gia nhập; tương tác chiến lược; phản ứng tốt nhất; so sánh cạnh tranh theo lượng và theo giá.",
    ),
    slug: "best-responses",
    source: "10-2-oligopoly",
    title: p(
      "Best responses and Nash equilibrium",
      "Phản ứng tốt nhất và cân bằng Nash",
    ),
    focus: p(
      "Identify each firm's best choice given its rival's choice before looking for an equilibrium.",
      "Xác định lựa chọn tốt nhất của mỗi doanh nghiệp khi biết lựa chọn của đối thủ, rồi mới tìm cân bằng.",
    ),
    definition: p(
      "A best response maximizes one firm's payoff for a stated choice by its rival. A Nash equilibrium is a combination in which each firm is playing a best response to the other. Neither can gain by changing its own action alone at that combination.",
      "Phản ứng tốt nhất là lựa chọn đem lại kết quả cao nhất cho một doanh nghiệp khi đã biết lựa chọn của đối thủ. Cân bằng Nash là tổ hợp mà mỗi bên đều đang phản ứng tốt nhất với bên kia. Tại đó, không bên nào được lợi nếu chỉ mình họ đổi lựa chọn.",
    ),
    mechanism: p(
      "In a payoff table, hold the other firm's action fixed and compare one firm's payoffs. Repeat for the other firm. At a mutual best response both comparisons hold at once. With continuous choices, intersect the firms' best-response curves instead of searching table cells.",
      "Trong bảng lợi ích, giữ nguyên hành động của đối thủ rồi so các kết quả của doanh nghiệp đang xét. Làm tương tự với bên còn lại. Tại phản ứng tốt nhất lẫn nhau, cả hai điều kiện cùng thỏa. Nếu lựa chọn biến thiên liên tục, tìm giao điểm hai đường phản ứng tốt nhất thay vì dò các ô trong bảng.",
    ),
    limits: p(
      "The equilibrium need not maximize total firm profit or consumer welfare. Its prediction depends on what firms choose, when they choose, and what they know. Cournot changes quantities; Bertrand changes prices, so the two can imply different results.",
      "Cân bằng không nhất thiết tối đa hóa tổng lợi nhuận doanh nghiệp hay phúc lợi người tiêu dùng. Dự báo tùy biến mà doanh nghiệp chọn, thời điểm chọn và thông tin họ có. Cournot xét lựa chọn sản lượng; Bertrand xét lựa chọn giá, nên kết quả có thể khác nhau.",
    ),
    review: [
      [
        p(
          "When checking a best response, which choice stays fixed?",
          "Khi kiểm tra phản ứng tốt nhất, giữ nguyên lựa chọn nào?",
        ),
        p(
          "The rival's choice. Compare only feasible changes by the firm you are evaluating.",
          "Giữ nguyên lựa chọn của đối thủ. Chỉ so các thay đổi khả thi của doanh nghiệp đang xét.",
        ),
      ],
      [
        p(
          "Can both firms prefer a different outcome from their Nash equilibrium?",
          "Cả hai doanh nghiệp có thể cùng thích một kết quả khác cân bằng Nash không?",
        ),
        p(
          "Yes. A different joint action can help both while no unilateral change helps at equilibrium.",
          "Có. Hai bên cùng đổi có thể đều được lợi, dù tại cân bằng không bên nào được lợi nếu đổi một mình.",
        ),
      ],
      [
        p(
          "What must be specified before comparing Cournot and Bertrand predictions?",
          "Cần nêu điều gì trước khi so dự báo Cournot với Bertrand?",
        ),
        p(
          "Specify the choice variable, demand and costs, and whether products are identical or differentiated.",
          "Nêu biến doanh nghiệp lựa chọn, điều kiện cầu và chi phí, và sản phẩm đồng nhất hay khác biệt.",
        ),
      ],
    ],
  }),
  unit({
    key: "factors",
    keys: [
      "derived-labor",
      "labor-equilibrium",
      "capital",
      "land",
      "factor-policy",
    ],
    chapters: [4, 14],
    map: p(
      "Derived demand for labor; wages and employment; capital and land; implications of factor-market policies.",
      "Cầu lao động phái sinh; lương và việc làm; vốn và đất đai; tác động của chính sách trên thị trường yếu tố.",
    ),
    slug: "marginal-revenue-product",
    source: "4-1-demand-and-supply-at-work-in-labor-markets",
    title: p(
      "The value of marginal product and derived demand",
      "Giá trị sản phẩm cận biên và cầu yếu tố phái sinh",
    ),
    focus: p(
      "Identify which product-market and productivity changes shift labor demand.",
      "Xác định thay đổi nào của thị trường sản phẩm và năng suất làm cầu lao động dịch chuyển.",
    ),
    definition: p(
      "Factor demand is derived because firms hire inputs to produce output that can be sold. Marginal product is the extra output due to another unit of an input. Marginal revenue product is the extra revenue attributable to that input; with a competitive product price, it is marginal product times that price.",
      "Cầu yếu tố là cầu phái sinh vì doanh nghiệp thuê đầu vào để tạo sản phẩm bán được. Sản phẩm cận biên là phần sản lượng tăng thêm nhờ thêm một đơn vị đầu vào. Doanh thu sản phẩm cận biên là phần doanh thu tăng thêm nhờ đầu vào đó; nếu doanh nghiệp chấp nhận giá sản phẩm, nó bằng sản phẩm cận biên nhân với giá.",
    ),
    mechanism: p(
      "With a fixed wage for each additional worker, hiring another worker adds to profit when that worker's marginal revenue product exceeds the wage. Higher product demand can raise the value of added output and shift labor demand. A change in the wage alone, other determinants fixed, moves along labor demand.",
      "Khi mỗi lao động bổ sung được trả theo mức lương cho trước, thuê thêm làm lợi nhuận tăng nếu doanh thu sản phẩm cận biên lớn hơn lương. Cầu sản phẩm tăng có thể làm phần sản lượng bổ sung có giá trị hơn và khiến cầu lao động dịch chuyển. Nếu chỉ lương thay đổi, các yếu tố khác không đổi thì lượng lao động được thuê thay đổi dọc theo đường cầu.",
    ),
    limits: p(
      "Distinguish product price from marginal revenue when the seller faces a downward-sloping product demand curve. If a firm's wage rises as it hires more workers, compare marginal revenue product with the marginal cost of hiring, not necessarily the posted wage.",
      "Khi doanh nghiệp đối mặt với cầu sản phẩm dốc xuống, cần phân biệt giá sản phẩm với doanh thu cận biên. Nếu doanh nghiệp phải tăng mức lương khi tuyển thêm người, hãy so doanh thu sản phẩm cận biên với chi phí tuyển thêm, không mặc nhiên dùng mức lương niêm yết.",
    ),
    review: [
      [
        p(
          "What makes labor demand 'derived'?",
          "Vì sao cầu lao động là cầu phái sinh?",
        ),
        p(
          "Workers are hired to produce output. What firms can sell and earn affects the value of hiring.",
          "Doanh nghiệp thuê lao động để sản xuất. Khả năng bán hàng và doanh thu ảnh hưởng đến lợi ích của việc tuyển thêm.",
        ),
      ],
      [
        p(
          "If product price rises at unchanged productivity, what can happen to labor demand?",
          "Giá sản phẩm tăng trong khi năng suất không đổi có thể tác động gì đến cầu lao động?",
        ),
        p(
          "For a price-taking producer, each worker's extra output is worth more, so labor demand shifts outward.",
          "Với doanh nghiệp chấp nhận giá, phần sản lượng tăng thêm nhờ mỗi lao động có giá trị hơn, nên cầu lao động dịch sang phải.",
        ),
      ],
      [
        p(
          "What is wrong with using total team revenue to decide one more hire?",
          "Dùng tổng doanh thu của cả nhóm để quyết định tuyển thêm một người có gì sai?",
        ),
        p(
          "The decision compares the additional revenue from that hire with the additional cost, not the team's total revenue.",
          "Phải so doanh thu tăng thêm do người đó tạo ra với chi phí tăng thêm, không dùng tổng doanh thu cả nhóm.",
        ),
      ],
    ],
  }),
  unit({
    key: "review",
    keys: ["reading-method", "study-studios-v1-micro-externality-reading"],
    chapters: [3, 12],
    map: p(
      "Start with the baseline, affected groups, and criteria; distinguish private from social costs and benefits. Then compare policies using the model and stated evidence.",
      "Bắt đầu từ mốc so sánh, các nhóm chịu tác động và tiêu chí đánh giá; phân biệt chi phí, lợi ích riêng và xã hội. Sau đó dùng mô hình và bằng chứng đã nêu để so sánh chính sách.",
    ),
    slug: "private-and-social-cost",
    source: "12-1-the-economics-of-pollution",
    title: p(
      "Private decisions and social costs",
      "Quyết định tư nhân và chi phí xã hội",
    ),
    focus: p(
      "Distinguish costs paid by the decision-maker from costs passed to others.",
      "Phân biệt chi phí người ra quyết định phải chịu với chi phí chuyển sang người khác.",
    ),
    definition: p(
      "A negative externality is a cost imposed on people outside a transaction that the decision-maker does not bear. Marginal private cost is the extra cost paid by the producer. Marginal social cost adds the extra cost to others.",
      "Ngoại tác tiêu cực là chi phí mà giao dịch gây ra cho người ngoài cuộc nhưng người ra quyết định không phải chịu. Chi phí tư nhân cận biên là khoản chi tăng thêm mà người sản xuất phải trả. Chi phí xã hội cận biên cộng cả chi phí tăng thêm của những người bị ảnh hưởng.",
    ),
    mechanism: p(
      "If producers respond only to private cost, units can be profitable even though their social cost exceeds their benefit. A well-designed per-unit charge can make the private decision reflect more of the outside cost. Evaluate efficiency by comparing benefits and costs against the same baseline.",
      "Nếu người sản xuất chỉ xét chi phí của mình, họ có thể bán thêm những đơn vị vẫn có lãi dù chi phí xã hội vượt lợi ích. Khoản thu trên mỗi đơn vị được thiết kế phù hợp có thể đưa phần chi phí bên ngoài vào quyết định tư nhân. Khi đánh giá hiệu quả, cần so lợi ích và chi phí với cùng một mốc ban đầu.",
    ),
    limits: p(
      "The appropriate charge depends on the additional harm at the relevant quantity. Harms can vary by location and time. A gain in total surplus does not tell us which groups bear costs; report distribution separately.",
      "Khoản thu phù hợp phụ thuộc vào thiệt hại tăng thêm tại mức sản lượng đang xét. Thiệt hại có thể khác theo địa điểm và thời gian. Tổng thặng dư tăng không cho biết nhóm nào chịu chi phí; cần báo cáo phân phối tác động riêng.",
    ),
    review: [
      [
        p(
          "Does a cost have to be untaxed to count as external?",
          "Một chi phí có phải chưa bị đánh thuế mới được xem là ngoại tác không?",
        ),
        p(
          "No. The issue is whether the decision-maker bears the harm caused to others, not whether a tax exists.",
          "Không. Điều cần xét là người ra quyết định có phải gánh thiệt hại gây ra cho người khác không, chứ không chỉ là có thuế hay không.",
        ),
      ],
      [
        p(
          "Why must policy comparisons use the same baseline?",
          "Vì sao phải dùng cùng mốc ban đầu khi so chính sách?",
        ),
        p(
          "Otherwise the reported gains and losses mix changes in the starting conditions with the policy effect.",
          "Nếu không, lợi ích và tổn thất báo cáo sẽ lẫn ảnh hưởng của điều kiện ban đầu với tác động chính sách.",
        ),
      ],
      [
        p(
          "Can a policy raise total surplus while harming one group?",
          "Chính sách có thể tăng tổng thặng dư nhưng gây thiệt cho một nhóm không?",
        ),
        p(
          "Yes. Total surplus sums across groups; it does not guarantee every group gains.",
          "Có. Tổng thặng dư cộng tác động của các nhóm; nó không bảo đảm mọi nhóm đều được lợi.",
        ),
      ],
    ],
  }),
];
