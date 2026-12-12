import type { OpeningLesson } from "./section-opening-model";
import { t } from "./textbook-visual-model";

export const openingStrategy = {
  imperfect: {
    title: t(
      "Imperfect competition: differentiation and strategic choice",
      "Cạnh tranh không hoàn hảo: khác biệt hóa và lựa chọn chiến lược",
    ),
    goals: [
      t(
        "Distinguish monopolistic competition from oligopoly without relying on product variety alone.",
        "Phân biệt cạnh tranh độc quyền với độc quyền nhóm mà không chỉ nhìn vào sự đa dạng sản phẩm.",
      ),
      t(
        "Find a best response and explain what makes a Nash equilibrium stable.",
        "Tìm phản ứng tối ưu và giải thích vì sao một kết cục là cân bằng Nash.",
      ),
    ],
    theory: [
      [
        t("Differentiation and entry", "Khác biệt hóa và gia nhập thị trường"),
        t(
          "In monopolistic competition, many firms sell products that are imperfect substitutes. A firm faces downward-sloping demand for its own variety, so it can set a price above marginal cost. If entry is easy, new varieties draw customers away when profits are high. In the standard long-run benchmark, the firm's price covers average total cost without necessarily equaling marginal cost. A markup and zero economic profit can therefore coexist.",
          "Trong cạnh tranh độc quyền, nhiều doanh nghiệp bán sản phẩm thay thế được cho nhau nhưng không giống hệt nhau. Cầu đối với sản phẩm riêng của mỗi doanh nghiệp dốc xuống, nên họ có thể định giá cao hơn chi phí cận biên. Nếu dễ gia nhập, khi doanh nghiệp cũ có lãi, sản phẩm mới sẽ thu hút bớt khách của họ. Trong mô hình dài hạn chuẩn, giá vừa đủ bù chi phí toàn bộ bình quân mà không nhất thiết bằng chi phí cận biên. Vì vậy giá cao hơn chi phí cận biên vẫn có thể đi cùng lợi nhuận kinh tế bằng 0.",
        ),
      ],
      [
        t(
          "Strategic dependence and mutual best responses",
          "Phụ thuộc chiến lược và phản ứng tối ưu của hai bên",
        ),
        t(
          "In an oligopoly, a few firms are large enough that one firm's price, output, or capacity can materially change the others' returns. State the players, choices, timing, and payoffs before seeking an outcome. A best response maximizes one player's payoff given the others' choices. A pure-strategy Nash equilibrium is a combination in which no player can gain by changing alone. Different assumptions about whether firms choose quantities, choose prices, or move sequentially can change the equilibrium.",
          "Trong độc quyền nhóm, một số ít doanh nghiệp đủ lớn để giá, sản lượng hoặc công suất của một bên làm kết quả của các bên kia thay đổi đáng kể. Trước khi tìm kết cục, hãy nêu ai ra quyết định, họ chọn được gì, chọn theo trình tự nào và nhận kết quả nào. Phản ứng tối ưu đem lại kết quả cao nhất cho một bên khi giữ nguyên lựa chọn của các bên còn lại. Cân bằng Nash theo chiến lược thuần là tổ hợp mà không bên nào có thể tự đổi để có lợi hơn. Kết quả có thể khác nếu doanh nghiệp chọn lượng, chọn giá hoặc lần lượt ra quyết định.",
        ),
      ],
    ],
    comparison: [
      [
        t(
          "Many sellers, differentiated products",
          "Nhiều người bán, sản phẩm khác biệt",
        ),
        t(
          "Ask how customers substitute and whether entry erodes economic profit.",
          "Xét khách hàng có thể đổi sang hàng nào và gia nhập có làm giảm lợi nhuận kinh tế không.",
        ),
      ],
      [
        t(
          "Few strategically important sellers",
          "Ít người bán đủ sức ảnh hưởng lẫn nhau",
        ),
        t(
          "Ask how one firm's choice changes a rival's best response.",
          "Xét lựa chọn của doanh nghiệp này làm phản ứng tối ưu của đối thủ đổi ra sao.",
        ),
      ],
      [
        t("A stable outcome", "Kết cục ổn định"),
        t(
          "Check whether any one firm could improve by changing its choice on its own.",
          "Kiểm tra xem có doanh nghiệp nào tự đổi lựa chọn mà được lợi hơn không.",
        ),
      ],
    ],
    example: t(
      "If B keeps capacity low, A earns 12 with low capacity and 15 with high capacity, so high is A's best response to low. If B instead sets high capacity, A earns 7 with low and 4 with high, so its best response switches. This is enough to describe A's responses, but not enough to find a Nash equilibrium because B's payoffs are missing.",
      "Nếu B giữ công suất thấp, A lãi 12 khi chọn thấp và lãi 15 khi chọn cao, nên cao là phản ứng tối ưu của A. Nếu B chọn công suất cao, A lãi 7 khi chọn thấp và lãi 4 khi chọn cao, nên A chuyển sang chọn thấp. Chừng đó đủ để tìm phản ứng của A, nhưng chưa đủ để tìm cân bằng Nash vì chưa có lợi nhuận của B.",
    ),
    practice: [
      t(
        "Two firms are happy with their combined result, but one could increase its own profit by changing its choice alone. Is the current outcome Nash?",
        "Hai doanh nghiệp hài lòng với kết quả chung, nhưng một bên có thể tự đổi lựa chọn để tăng lợi nhuận của mình. Kết cục hiện tại có phải cân bằng Nash không?",
      ),
      t(
        "No. Nash equilibrium rules out a profitable unilateral change. Satisfaction with the combined result does not establish that condition.",
        "Không. Cân bằng Nash đòi hỏi không bên nào có lợi khi chỉ mình đổi lựa chọn. Việc hài lòng với kết quả chung chưa đáp ứng điều kiện đó.",
      ),
    ],
    reading: ["micro-oligopoly"],
    route: [
      t(
        "Start with differentiation and entry, then learn to read a payoff matrix.",
        "Học khác biệt hóa và gia nhập trước, rồi học cách đọc ma trận kết quả.",
      ),
      t(
        "Compare quantity competition with price competition; state the assumptions behind each.",
        "So cạnh tranh về lượng với cạnh tranh về giá, nêu giả định của từng mô hình.",
      ),
      t(
        "Use the strategic workshop and chapter practice before the graded review.",
        "Làm bài thực hành chiến lược và bài luyện tập cuối chương trước bài ôn tập tính điểm.",
      ),
    ],
  },
  factors: {
    title: t(
      "Factor markets: labor, capital, and land",
      "Thị trường yếu tố sản xuất: lao động, vốn và đất đai",
    ),
    goals: [
      t(
        "Explain how the value of output creates demand for an input.",
        "Giải thích vì sao giá trị đầu ra tạo ra cầu đối với đầu vào.",
      ),
      t(
        "Distinguish payment for a service from the asset price and from economic rent.",
        "Phân biệt tiền trả để sử dụng đầu vào, giá mua tài sản và tô kinh tế.",
      ),
    ],
    theory: [
      [
        t(
          "Inputs are demanded for the output they help produce",
          "Doanh nghiệp cần đầu vào vì đầu vào giúp tạo sản phẩm",
        ),
        t(
          "A factor market trades the services of an input: hours of labor, machine time, or access to a site. Demand for the input is derived from demand for what it produces. The marginal product of labor measures extra output from one more unit of labor; marginal revenue product measures the extra revenue it generates. For a firm taking the output price as given, the latter is marginal product times price. To decide whether to hire, compare the extra revenue with the extra cost of hiring in the same period.",
          "Thị trường yếu tố giao dịch quyền sử dụng đầu vào: giờ lao động, giờ máy chạy hoặc quyền sử dụng một mặt bằng. Cầu đối với đầu vào bắt nguồn từ cầu đối với sản phẩm làm ra. Sản phẩm cận biên của lao động đo lượng tăng thêm khi có thêm một đơn vị lao động; doanh thu sản phẩm cận biên đo doanh thu do phần lượng đó tạo ra. Nếu doanh nghiệp chấp nhận giá đầu ra thì lấy sản phẩm cận biên nhân với giá. Muốn biết có nên thuê thêm hay không, hãy so doanh thu tăng thêm với chi phí thuê thêm trong cùng kỳ.",
        ),
      ],
      [
        t(
          "What the payment buys and what the supplier gives up",
          "Khoản trả để mua gì, và bên cung phải từ bỏ điều gì?",
        ),
        t(
          "The payment for using a machine for one month is a rental flow; the price of buying it is an asset value today. The two are connected by expected future net income, timing, and discounting, but are not the same measure. For any factor, its best alternative use determines the minimum payment needed to keep it where it is. Actual payment above that minimum is economic rent. A contractual rent payment can partly compensate the owner for forgoing another use, so it is not necessarily all economic rent.",
          "Tiền thuê máy một tháng là khoản trả theo kỳ; giá mua máy là giá trị tài sản tại thời điểm hiện tại. Hai khoản có liên hệ qua thu nhập ròng dự kiến, thời điểm nhận tiền và việc chiết khấu, nhưng không phải cùng một thước đo. Với bất kỳ đầu vào nào, phương án thay thế tốt nhất quyết định mức trả tối thiểu để giữ đầu vào đó ở công dụng hiện tại. Phần thực nhận vượt mức tối thiểu gọi là tô kinh tế. Tiền thuê theo hợp đồng có thể bù cho chủ phần thu nhập bỏ qua ở công dụng khác, nên không nhất thiết toàn bộ là tô kinh tế.",
        ),
      ],
    ],
    comparison: [
      [
        t("Wage or rental rate", "Mức lương hoặc tiền thuê"),
        t(
          "Price of one unit of factor service in a stated period.",
          "Giá của một đơn vị dịch vụ đầu vào trong kỳ đã nêu.",
        ),
      ],
      [
        t("Asset price", "Giá tài sản"),
        t(
          "Payment today for ownership and the right to future services.",
          "Khoản trả hôm nay để sở hữu và có quyền hưởng dịch vụ trong tương lai.",
        ),
      ],
      [
        t("Economic rent", "Tô kinh tế"),
        t(
          "Payment minus the minimum required to retain the factor in this use.",
          "Khoản thực nhận trừ mức tối thiểu để giữ yếu tố ở công dụng này.",
        ),
      ],
    ],
    example: t(
      "An extra hour of labor produces 3 more units, each sold for 8. At the given output price, the hour adds 24 in revenue. If it costs the firm 20 to add that hour, profit rises by 4. The calculation uses the additional output, not the total units already produced by the team.",
      "Thêm một giờ làm tạo thêm 3 sản phẩm, mỗi sản phẩm bán giá 8. Với giá đầu ra cho trước, giờ làm đó đem lại thêm 24 doanh thu. Nếu doanh nghiệp tốn thêm 20 để thuê giờ đó thì lợi nhuận tăng 4. Phép tính dùng lượng tăng thêm, không dùng toàn bộ sản lượng mà cả nhóm đã làm được.",
    ),
    practice: [
      t(
        "A site receives 18 per month. The owner's best alternative would bring 15 net per month. What is economic rent, and does the answer tell you the asset's purchase price?",
        "Một mặt bằng nhận 18 mỗi tháng. Phương án tốt nhất khác đem về 15 mỗi tháng sau chi phí. Tô kinh tế là bao nhiêu, và kết quả đó có cho biết giá mua mặt bằng không?",
      ),
      t(
        "Economic rent is 3 per month. The asset price is a separate value today and depends on future net flows and discounting; a single month's rent is not enough to determine it.",
        "Tô kinh tế là 3 mỗi tháng. Giá tài sản là một giá trị riêng tại hiện tại, phụ thuộc dòng tiền ròng tương lai và mức chiết khấu. Tiền thuê của một tháng không đủ để tính giá mua.",
      ),
    ],
    reading: ["micro-labor"],
    route: [
      t(
        "Follow output demand to hiring, then distinguish the firm's decision from labor-market equilibrium.",
        "Đi từ cầu đầu ra đến quyết định thuê người, rồi phân biệt quyết định của một hãng với cân bằng thị trường lao động.",
      ),
      t(
        "Compare wages and wage floors, then apply the factor framework to capital and land.",
        "Xét lương và mức lương tối thiểu, rồi áp dụng khung phân tích yếu tố cho vốn và đất đai.",
      ),
      t(
        "Use the factor-market lab and chapter practice before the graded review.",
        "Dùng đồ thị tương tác và bài luyện tập cuối chương trước bài ôn tập tính điểm.",
      ),
    ],
  },
  review: {
    title: t(
      "Applied review: model choice, external costs, and policy",
      "Ôn tập vận dụng: chọn mô hình, chi phí ngoại tác và chính sách",
    ),
    goals: [
      t(
        "Choose a baseline and explain what changes in a policy comparison.",
        "Chọn mốc so sánh và giải thích yếu tố nào đổi khi có chính sách.",
      ),
      t(
        "Keep market predictions, total gains, and distributional judgments separate.",
        "Phân biệt dự đoán thị trường, tổng lợi ích và đánh giá về phân phối.",
      ),
    ],
    theory: [
      [
        t(
          "Start from a baseline, not from a policy preference",
          "Bắt đầu từ mốc so sánh, không phải từ chính sách mình thích",
        ),
        t(
          "A baseline describes what is predicted to happen without the proposed change. Choose a model that matches the decision and market structure: a competitive market, a firm with market power, or a factor market. State the quantities, prices, and assumptions that would remain fixed when isolating the intervention. A change in posted price, quantity traded, or hiring is a prediction about behavior. It is not yet a conclusion about total welfare or fairness.",
          "Mốc so sánh mô tả điều dự kiến xảy ra nếu không có thay đổi đang đề xuất. Chọn mô hình phù hợp với quyết định và cấu trúc thị trường: thị trường cạnh tranh, doanh nghiệp có quyền lực thị trường hay thị trường yếu tố. Nêu lượng, giá và những giả định cần giữ nguyên để xét riêng tác động của chính sách. Giá niêm yết, lượng giao dịch hay lượng lao động thay đổi là dự đoán về hành vi, chưa phải kết luận về tổng phúc lợi hay công bằng.",
        ),
      ],
      [
        t(
          "Include costs the market price leaves out",
          "Tính cả chi phí mà giá thị trường bỏ sót",
        ),
        t(
          "An external cost is real harm from an activity borne by people outside the decision and not accounted for by the decision-maker. Add marginal external damage to marginal private cost to obtain marginal social cost. Without other distortions, the efficient quantity balances marginal social cost and marginal benefit. A payment transferred between groups does not by itself use up resources. In a policy comparison, count real gains and costs separately from the question of who pays and who benefits.",
          "Chi phí ngoại tác là thiệt hại thực mà hoạt động gây cho người ngoài quyết định, trong khi bên ra quyết định chưa tính đến. Cộng thiệt hại ngoại tác cận biên vào chi phí tư nhân cận biên để được chi phí xã hội cận biên. Nếu không có sai lệch nào khác, sản lượng hiệu quả nằm ở nơi lợi ích cận biên bằng chi phí xã hội cận biên. Tiền chuyển từ nhóm này sang nhóm khác không tự làm hao tốn nguồn lực. Khi so chính sách, hãy tính lợi ích và chi phí thực riêng với câu hỏi ai trả và ai hưởng.",
        ),
      ],
    ],
    comparison: [
      [
        t("Prediction", "Dự đoán"),
        t(
          "What changes relative to the same baseline?",
          "Điều gì thay đổi so với cùng một mốc?",
        ),
      ],
      [
        t("Efficiency", "Hiệu quả"),
        t(
          "Which real benefits and costs change, including spillovers?",
          "Những lợi ích và chi phí thực nào đổi, kể cả ngoại tác?",
        ),
      ],
      [
        t("Distribution", "Phân phối"),
        t(
          "Who gets the gains or bears the burden, and under which criterion?",
          "Ai hưởng lợi, ai chịu chi phí và ta đánh giá theo tiêu chí nào?",
        ),
      ],
    ],
    example: t(
      "One extra unit is worth 14 to its buyer and costs the seller 10 to make. The trade creates a private gain of 4. If it also causes 6 in additional uncompensated cleanup cost for neighbors, that unit reduces total surplus by 2. The buyer and seller can both be better off while total surplus falls; this calculation does not tell us which intervention would work best.",
      "Người mua sẵn lòng trả 14 cho một đơn vị tăng thêm; người bán tốn 10 để làm ra. Giao dịch tạo lợi ích tư nhân bằng 4. Nếu đơn vị đó khiến hàng xóm phải chịu thêm 6 tiền dọn dẹp mà không được bù, tổng thặng dư giảm 2. Cả người mua lẫn người bán có thể có lợi trong khi tổng thặng dư giảm. Phép tính chưa cho biết nên dùng biện pháp nào.",
    ),
    practice: [
      t(
        "A fee reduces the activity, but the remaining emissions are more harmful in one neighborhood than elsewhere. What must you measure before claiming total harm fell?",
        "Một khoản phí làm hoạt động giảm, nhưng lượng phát thải còn lại gây hại ở một khu dân cư nhiều hơn nơi khác. Trước khi kết luận tổng thiệt hại giảm, cần đo gì?",
      ),
      t(
        "Compare emissions and damage by location before and after, not total emissions alone. Then state who bears the remaining harm separately from the total change.",
        "So lượng phát thải và thiệt hại theo từng địa điểm trước và sau, không chỉ so tổng lượng phát thải. Sau đó nêu riêng ai chịu phần thiệt hại còn lại, tách khỏi mức thay đổi của tổng thiệt hại.",
      ),
    ],
    reading: ["micro-externalities"],
    route: [
      t(
        "Start with private versus social costs, then compare policy tools and what each can control.",
        "Phân biệt chi phí tư nhân với chi phí xã hội trước, rồi so công cụ chính sách theo đại lượng mà từng công cụ kiểm soát.",
      ),
      t(
        "Choose a model and evaluate the evidence before writing a policy comparison.",
        "Chọn mô hình và đánh giá bằng chứng trước khi viết bài so sánh chính sách.",
      ),
      t(
        "Use the cumulative and chapter practice before the graded review and final exam.",
        "Làm bài luyện tập tổng hợp và bài luyện tập cuối chương trước bài ôn tập tính điểm và thi cuối kỳ.",
      ),
    ],
  },
} satisfies Record<string, OpeningLesson>;
