import type { OpeningLesson } from "./section-opening-model";
import { t } from "./textbook-visual-model";

export const openingFoundations = {
  foundations: {
    title: t(
      "Economics and the economy: choice and trade-offs",
      "Kinh tế học và nền kinh tế: lựa chọn và đánh đổi",
    ),
    goals: [
      t(
        "Identify a constraint and the best feasible alternative forgone.",
        "Xác định giới hạn nguồn lực và phương án khả thi tốt nhất phải từ bỏ.",
      ),
      t(
        "Separate a model's prediction from a claim about what someone should do.",
        "Phân biệt dự đoán của mô hình với nhận định về điều nên làm.",
      ),
    ],
    theory: [
      [
        t(
          "Scarcity, choice, and opportunity cost",
          "Khan hiếm, lựa chọn và chi phí cơ hội",
        ),
        t(
          "Scarcity exists because available time, productive resources, and income cannot satisfy every competing use at once. It does not mean stores are temporarily out of stock. A constraint defines the options that are feasible. The opportunity cost of a choice is the value of the best feasible alternative you give up, not the sum of everything else you could have done. Some of that value can be time or convenience rather than a cash payment.",
          "Nguồn lực khan hiếm vì thời gian, tư liệu sản xuất và thu nhập hiện có không đủ để đáp ứng đồng thời mọi nhu cầu. Khan hiếm không có nghĩa là cửa hàng tạm thời hết hàng. Giới hạn nguồn lực cho biết những phương án nào thực hiện được. Chi phí cơ hội của một lựa chọn là giá trị của phương án khả thi tốt nhất mà ta phải bỏ qua, không phải tổng giá trị của tất cả phương án còn lại. Giá trị đó có thể là thời gian hay sự thuận tiện, chứ không nhất thiết là tiền phải trả.",
        ),
      ],
      [
        t(
          "From individual choices to economic models",
          "Từ lựa chọn cá nhân đến mô hình kinh tế",
        ),
        t(
          "Microeconomics examines how households and firms choose and how those choices interact. Macroeconomics studies economy-wide outcomes such as total output. Both use models: deliberately simplified descriptions that isolate a mechanism by holding specified influences fixed. A budget line describes what a consumer can afford; a production possibilities frontier describes what an economy can produce at most with the resources and technology assumed. Neither diagram, by itself, tells us what people prefer or who should receive the output.",
          "Kinh tế vi mô xem hộ gia đình và doanh nghiệp ra quyết định thế nào và các quyết định đó tác động qua lại ra sao. Kinh tế vĩ mô xét kết quả của cả nền kinh tế, chẳng hạn tổng sản lượng. Cả hai dùng mô hình: ta chủ động đơn giản hóa để thấy rõ một cơ chế và nêu những yếu tố được giữ nguyên. Đường ngân sách cho biết người tiêu dùng mua được gì. Đường giới hạn khả năng sản xuất cho biết nền kinh tế có thể sản xuất tối đa những gì với nguồn lực và công nghệ đã nêu. Riêng hai đường này không cho biết người dân thích gì hoặc ai nên nhận sản phẩm.",
        ),
      ],
    ],
    comparison: [
      [
        t("Feasibility", "Tính khả thi"),
        t(
          "Can the option fit within the available resources?",
          "Phương án có nằm trong giới hạn nguồn lực không?",
        ),
      ],
      [
        t("Marginal choice", "Quyết định ở mức cận biên"),
        t(
          "Does taking one more unit add more benefit than it costs?",
          "Thêm một đơn vị có đem lại lợi ích lớn hơn chi phí tăng thêm không?",
        ),
      ],
      [
        t("Normative judgment", "Nhận định chuẩn tắc"),
        t(
          "Which objective or value makes an option desirable?",
          "Mục tiêu hay giá trị nào khiến phương án đó đáng chọn?",
        ),
      ],
    ],
    example: t(
      "You have one free hour. You can earn a net 90,000 VND tutoring, or prepare notes you value at 70,000 VND. If you tutor, the best alternative forgone is preparing notes, valued at 70,000 VND. The net gain relative to that alternative is 20,000 VND. A two-hour shift paying 200,000 VND does not enter this comparison because it does not fit the one-hour limit.",
      "Bạn có một giờ rảnh. Dạy kèm đem lại 90.000 đồng sau khi trừ chi phí; soạn bài đem lại lợi ích mà bạn định giá 70.000 đồng. Nếu chọn dạy kèm, phương án tốt nhất bị bỏ qua là soạn bài, trị giá 70.000 đồng. Dạy kèm có lợi hơn phương án đó 20.000 đồng. Ca làm hai giờ trả 200.000 đồng không thuộc phép so sánh vì vượt quá thời gian bạn có.",
    ),
    practice: [
      t(
        "A production point lies on the frontier. Does that prove the output mix is the one society should choose? Explain what can be inferred and what is missing.",
        "Một điểm nằm trên đường giới hạn khả năng sản xuất. Điều đó có chứng minh xã hội nên chọn đúng cơ cấu sản lượng đó không? Hãy nêu điều suy ra được và điều còn thiếu.",
      ),
      t(
        "The point is feasible and productively efficient under the model. Choosing among frontier points also requires information about benefits, preferences, or distribution goals.",
        "Điểm đó khả thi và đạt hiệu quả sản xuất theo mô hình. Muốn chọn giữa các điểm trên đường giới hạn còn phải biết người dân coi trọng lợi ích nào hoặc mục tiêu phân phối là gì.",
      ),
    ],
    reading: ["micro-choices"],
    route: [
      t(
        "Start with economic questions, assumptions, and how households and firms interact.",
        "Bắt đầu với câu hỏi kinh tế, vai trò của giả định và cách hộ gia đình tương tác với doanh nghiệp.",
      ),
      t(
        "Study scarcity, budgets, and marginal decisions; then read the production frontier and distinguish evidence from value judgments.",
        "Học về khan hiếm, ngân sách và quyết định cận biên. Sau đó đọc đường giới hạn sản xuất và phân biệt bằng chứng với đánh giá chủ quan.",
      ),
      t(
        "Use the workshops and the untimed chapter practice before the graded review.",
        "Làm các bài thực hành và bài luyện tập cuối chương không giới hạn thời gian trước bài ôn tập tính điểm.",
      ),
    ],
  },
  markets: {
    exampleFigure: true,
    title: t(
      "Demand, supply, and market equilibrium: the basic model",
      "Cung, cầu và cân bằng thị trường: mô hình cơ bản",
    ),
    goals: [
      t(
        "Read demand and supply as two schedules in the same market.",
        "Đọc biểu cung và biểu cầu của cùng một thị trường.",
      ),
      t(
        "Distinguish a curve shift, a movement along a curve, and a restriction on price.",
        "Phân biệt dịch chuyển cả đường, di chuyển dọc đường và giới hạn về giá.",
      ),
    ],
    theory: [
      [
        t(
          "Define the market before comparing quantities",
          "Xác định thị trường trước khi so sánh lượng",
        ),
        t(
          "Name the product, location, period, and unit. Demand gives the quantities buyers are willing and able to buy at each price, while supply gives the quantities sellers are willing and able to offer. Each schedule describes plans under specified conditions, not completed transactions. Equilibrium is the price and quantity at which both plans agree. If price is below that level, planned purchases can exceed planned sales, even though every actual purchase has a seller.",
          "Hãy nêu rõ mặt hàng, địa bàn, kỳ tính và đơn vị đo. Cầu cho biết lượng người mua sẵn lòng và có khả năng mua ở mỗi mức giá. Cung cho biết lượng người bán sẵn lòng và có khả năng chào bán. Các biểu mô tả dự định trong những điều kiện nhất định, không phải giao dịch đã hoàn tất. Ở điểm cân bằng, lượng hai bên dự định mua và bán bằng nhau. Khi giá thấp hơn mức cân bằng, lượng muốn mua có thể lớn hơn lượng chào bán, dù mỗi giao dịch thực tế vẫn có đủ người mua và người bán.",
        ),
      ],
      [
        t("What moved first?", "Điều gì thay đổi trước?"),
        t(
          "A change in the good's own price causes a movement along each existing schedule. A change in income, preferences, or input costs can change the quantity at the same price and shift a schedule. A price ceiling works differently: if it is below equilibrium, it prevents the old clearing price from being used but does not itself shift either schedule. Elasticity measures the percentage response of quantity to a change in price or another variable. It tells us how large a response is, not which event caused it.",
          "Giá của chính mặt hàng thay đổi thì lượng thay đổi dọc các đường đang có. Thu nhập, thị hiếu hay chi phí đầu vào thay đổi có thể làm lượng đổi ngay cả khi giữ nguyên giá, tức là làm dịch đường. Giá trần tác động theo cách khác: nếu nằm dưới giá cân bằng, nó không cho phép dùng mức giá cân bằng cũ nhưng không tự làm dịch cung hay cầu. Độ co giãn đo lượng thay đổi bao nhiêu phần trăm khi giá hoặc một yếu tố khác thay đổi. Nó cho biết mức độ phản ứng, không cho biết sự kiện nào gây ra phản ứng đó.",
        ),
      ],
    ],
    comparison: [
      [
        t("Own price falls", "Giá của chính mặt hàng giảm"),
        t(
          "Move along the demand curve; quantity demanded rises along a downward-sloping curve.",
          "Di chuyển dọc đường cầu. Trên đường cầu dốc xuống, lượng cầu tăng.",
        ),
      ],
      [
        t("Demand rises", "Cầu tăng"),
        t(
          "At the same price buyers want more; draw a new demand curve.",
          "Tại cùng mức giá, người mua muốn mua nhiều hơn. Vẽ đường cầu mới.",
        ),
      ],
      [
        t("Price ceiling is imposed", "Áp dụng giá trần"),
        t(
          "Compare it with the clearing price; keep both schedules fixed for the first comparison.",
          "So giá trần với giá cân bằng. Giữ nguyên cả hai đường trong phép so sánh ban đầu.",
        ),
      ],
    ],
    example: t(
      "A market clears at 20,000 VND per unit. At a legal ceiling of 16,000 VND, buyers want 65 units and sellers offer 45 in the same afternoon. The shortage is 20 units; no more than 45 can be traded through this market at the ceiling. The model does not tell us which buyers obtain them. Lower input prices would be a different event: they could shift supply rather than restrict the legal price.",
      "Thị trường cân bằng ở giá 20.000 đồng một đơn vị. Nếu giá trần là 16.000 đồng, trong cùng một buổi chiều người mua muốn mua 65 đơn vị còn người bán chào bán 45 đơn vị. Thiếu hụt là 20 đơn vị; ở giá trần, thị trường này giao dịch được tối đa 45 đơn vị. Mô hình chưa cho biết ai mua được hàng. Giảm giá đầu vào là một sự kiện khác: nó có thể làm dịch cung chứ không giới hạn giá bán hợp pháp.",
    ),
    practice: [
      t(
        "Demand increases and a new market equilibrium has a higher price and more sales. Does the rise in sales prove that supply shifted?",
        "Cầu tăng, cân bằng mới có giá cao hơn và lượng giao dịch lớn hơn. Lượng tăng có chứng minh cung đã dịch chuyển không?",
      ),
      t(
        "No. If supply is unchanged and slopes upward, the higher price raises quantity supplied along the original curve. To infer a supply shift, compare what sellers offer at the same price before and after the event.",
        "Không. Nếu cung giữ nguyên và dốc lên, giá cao hơn làm lượng cung tăng dọc đường cũ. Muốn kết luận cung dịch, hãy so lượng chào bán tại cùng một giá trước và sau sự kiện.",
      ),
    ],
    reading: ["micro-market", "micro-elasticity"],
    route: [
      t(
        "Build the baseline from demand, supply, and equilibrium, then analyze shifts.",
        "Dựng mốc ban đầu từ cung, cầu và cân bằng, rồi xét dịch chuyển.",
      ),
      t(
        "Use the same baseline to study price controls, surplus, and taxes; use elasticity to assess response sizes.",
        "Dùng cùng mốc để phân tích kiểm soát giá, thặng dư và thuế; dùng độ co giãn để xét mức phản ứng.",
      ),
      t(
        "Finish with the chapter practice before the graded review.",
        "Làm bài luyện tập cuối chương trước bài ôn tập tính điểm.",
      ),
    ],
  },
  consumer: {
    exampleFigure: true,
    title: t(
      "Consumer choice: budgets, preferences, and demand",
      "Lựa chọn của người tiêu dùng: ngân sách, sở thích và cầu",
    ),
    goals: [
      t(
        "Separate the affordable set from the ranking of bundles.",
        "Tách các giỏ mua được khỏi cách xếp hạng giỏ hàng.",
      ),
      t(
        "Explain how a change in income differs from a change in one price.",
        "Giải thích vì sao thay đổi thu nhập khác với thay đổi giá của một mặt hàng.",
      ),
    ],
    theory: [
      [
        t(
          "The budget defines what can be bought",
          "Ngân sách xác định những gì có thể mua",
        ),
        t(
          "A consumption bundle states a quantity of each good. At given prices, the budget set contains every bundle whose spending is no greater than income; the budget line marks bundles that spend it all. The slope gives the market trade-off: how many units of the vertical-axis good must be forgone to buy one more unit of the horizontal-axis good. More income at fixed prices shifts the line outward without changing this trade-off. A change in one price changes it and pivots the line around the other intercept.",
          "Một giỏ hàng ghi lượng của từng hàng hóa. Với các mức giá cho trước, tập ngân sách gồm mọi giỏ có tổng chi không vượt thu nhập; đường ngân sách gồm những giỏ dùng hết tiền. Độ dốc cho biết mức đánh đổi theo giá thị trường: mua thêm một đơn vị hàng trên trục ngang phải bớt bao nhiêu đơn vị hàng trên trục đứng. Tăng thu nhập mà giữ nguyên giá làm đường dịch ra ngoài nhưng không đổi mức đánh đổi. Đổi giá một hàng làm đổi mức đánh đổi và làm đường xoay quanh giao điểm của hàng còn lại.",
        ),
      ],
      [
        t(
          "Preferences rank bundles, not prices",
          "Sở thích dùng để xếp hạng giỏ hàng, không phải mức giá",
        ),
        t(
          "Preferences describe which bundles a consumer ranks higher. Utility is a way of representing that ranking; its score does not compare satisfaction between people. An indifference curve collects bundles ranked equally. The consumer chooses the most preferred feasible bundle. Under the usual smooth interior assumptions, the preferred trade-off matches the price trade-off at a tangency. Check boundary choices too: a best bundle may contain none of one good. A price change can affect both relative attractiveness and purchasing power, so the consumer's response is not purely a substitution effect.",
          "Sở thích cho biết người tiêu dùng thích giỏ nào hơn. Thỏa dụng là cách biểu diễn thứ tự đó; không dùng điểm thỏa dụng để so mức hài lòng giữa hai người. Đường bàng quan nối những giỏ được ưa thích ngang nhau. Người tiêu dùng chọn giỏ mình thích nhất trong số giỏ mua được. Với các đường trơn và khi mua cả hai hàng, tại tiếp điểm mức sẵn lòng đánh đổi bằng mức đánh đổi theo giá. Vẫn cần kiểm tra lựa chọn ở biên: giỏ tốt nhất có thể không chứa một trong hai hàng. Giá đổi vừa làm thay đổi sức hấp dẫn tương đối vừa làm thay đổi sức mua, nên phản ứng quan sát được không chỉ là hiệu ứng thay thế.",
        ),
      ],
    ],
    comparison: [
      [
        t("Budget line", "Đường ngân sách"),
        t(
          "Ask which bundles exhaust income at the given prices.",
          "Dùng để xem giỏ nào dùng hết tiền ở các mức giá đã cho.",
        ),
      ],
      [
        t("Indifference curve", "Đường bàng quan"),
        t(
          "Ask which bundles the consumer ranks equally.",
          "Dùng để xem người tiêu dùng thích các giỏ nào ngang nhau.",
        ),
      ],
      [
        t("Demand curve", "Đường cầu"),
        t(
          "Trace the quantity selected when that good's price changes.",
          "Theo dõi lượng được chọn khi giá của chính hàng đó thay đổi.",
        ),
      ],
    ],
    example: t(
      "A traveler has 120,000 VND. Meals cost 30,000 and trips cost 15,000, so the intercepts are 4 meals and 8 trips. If meals fall to 20,000, the meal intercept rises to 6 while the trip intercept stays at 8. A meal now costs 4/3 trips instead of 2. Those facts describe the new spending possibilities; preferences are still needed to predict the actual bundle.",
      "Một người có 120.000 đồng. Mỗi suất ăn giá 30.000 đồng, mỗi lượt đi giá 15.000 đồng. Nếu dành hết tiền cho một loại, họ mua được 4 suất ăn hoặc 8 lượt đi. Khi giá suất ăn giảm còn 20.000 đồng, số suất tối đa tăng lên 6, còn số lượt đi tối đa vẫn là 8. Một suất ăn nay phải đánh đổi 4/3 lượt đi thay vì 2. Các con số cho biết khả năng chi tiêu mới; muốn biết họ thực sự chọn giỏ nào còn phải xét sở thích.",
    ),
    practice: [
      t(
        "Both prices stay fixed and income doubles. Can you conclude that demand for each good doubles? What changes for certain?",
        "Giá hai hàng giữ nguyên còn thu nhập tăng gấp đôi. Có thể kết luận lượng mua của mỗi hàng tăng gấp đôi không? Điều gì chắc chắn thay đổi?",
      ),
      t(
        "Both budget intercepts double and the price ratio stays unchanged. Quantities chosen depend on preferences and need not double; demand for an inferior good can even fall.",
        "Hai giao điểm của đường ngân sách tăng gấp đôi, còn tỷ lệ giá giữ nguyên. Lượng mua còn tùy sở thích nên không nhất thiết tăng gấp đôi; với hàng hóa thứ cấp, lượng mua thậm chí có thể giảm.",
      ),
    ],
    reading: ["micro-consumer"],
    route: [
      t(
        "Start with marginal utility and the allocation rule, then compare income and price changes.",
        "Học thỏa dụng cận biên và cách phân bổ chi tiêu trước, sau đó so tác động khi thu nhập và giá thay đổi.",
      ),
      t(
        "Use indifference curves to compare an interior optimum and a boundary choice; trace a demand curve from repeated choices.",
        "Dùng đường bàng quan để so lựa chọn mua cả hai hàng với lựa chọn ở biên, rồi dựng đường cầu từ nhiều lần chọn.",
      ),
      t(
        "Try the untimed chapter practice before the graded review.",
        "Làm bài luyện tập cuối chương không giới hạn thời gian trước bài ôn tập tính điểm.",
      ),
    ],
  },
} satisfies Record<string, OpeningLesson>;
