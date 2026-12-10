import {
  chapterExercises as exercises,
  openStax,
  p,
  type TextbookSection,
} from "./model";

const introKey = "campus-introduction-v1";
export const microFoundations: readonly TextbookSection[] = [
  {
    moduleId: "microeconomics-foundations",
    introKey,
    coreKeys: ["scarcity", "margin", "ppf", "claims", "systems"],
    bookRange: p(
      "OpenStax, *Principles of Microeconomics 3e*, Ch. 1 for scope and models; Ch. 2 for constrained choices and the production frontier.",
      "OpenStax, *Principles of Microeconomics 3e*, chương 1 về phạm vi và mô hình; chương 2 về lựa chọn trong giới hạn nguồn lực và đường giới hạn sản xuất.",
    ),
    map: p(
      "Read in order: scarcity and opportunity cost; budget constraints and feasible choices; marginal decisions; the production possibilities frontier; economic claims and systems.",
      "Đọc lần lượt: khan hiếm và chi phí cơ hội; giới hạn ngân sách và lựa chọn khả thi; quyết định cận biên; đường giới hạn khả năng sản xuất; nhận định kinh tế và hệ thống kinh tế.",
    ),
    concepts: [
      {
        key: "budget-set",
        after: "scarcity",
        title: p(
          "Budget sets, trade-offs, and feasibility",
          "Tập hợp lựa chọn khả thi và sự đánh đổi trong ngân sách",
        ),
        passage: openStax(
          "micro",
          "2-1-how-individuals-make-choices-based-on-their-budget-constraint",
          "OpenStax §2.1",
        ),
        focus: p(
          "Distinguish points on, inside and outside the budget line, and identify the relative price.",
          "Phân biệt các điểm trên, trong và ngoài đường ngân sách; xác định giá tương đối.",
        ),
        theory: [
          [
            p("The budget set", "Tập hợp lựa chọn trong ngân sách"),
            p(
              "For two goods with positive prices, the budget set consists of all nonnegative combinations whose total cost does not exceed available income. The budget line is the boundary where all income is spent. A point inside is affordable and leaves money unspent; a point outside is unaffordable. Affordability does not tell us which option a person prefers.",
              "Với hai hàng hóa có giá dương, tập hợp lựa chọn trong ngân sách gồm những giỏ hàng có lượng không âm và tổng chi phí không vượt thu nhập. Đường ngân sách là ranh giới tại đó người mua dùng hết thu nhập. Điểm ở phía trong mua được và còn dư tiền; điểm ở phía ngoài không mua được. Biết một giỏ hàng có mua được hay không chưa cho biết người mua thích giỏ nào.",
            ),
          ],
          [
            p("Slope and changes", "Độ dốc và sự thay đổi"),
            p(
              "Along the line, obtaining one more unit of the horizontal-axis good requires giving up its price divided by the vertical-axis good's price, measured in units of that other good. Higher income at fixed prices expands both intercepts without changing this trade-off. A change in one price changes the trade-off and the intercept for that good.",
              "Dọc đường ngân sách, để mua thêm một đơn vị hàng trên trục ngang, người mua từ bỏ một lượng hàng trên trục đứng bằng giá hàng ngang chia cho giá hàng đứng. Thu nhập tăng khi hai giá giữ nguyên làm cả hai điểm cắt trục xa gốc hơn, nhưng không đổi tỷ lệ đánh đổi. Nếu giá một hàng đổi, tỷ lệ đánh đổi và điểm cắt trục của hàng đó cũng đổi.",
            ),
          ],
          [
            p("Model assumptions", "Giả định của mô hình"),
            p(
              "This simple line holds unit prices fixed and allows any quantity, including fractions. Minimum purchase sizes, quantity discounts or goods that must be purchased as a package can change the set of feasible choices.",
              "Đường đơn giản này giả định đơn giá cố định và cho phép mua lượng lẻ. Lượng mua tối thiểu, chiết khấu theo số lượng hoặc quy định phải mua theo gói có thể làm tập hợp lựa chọn khả thi thay đổi.",
            ),
          ],
        ],
      },
    ],
    review: [
      [
        p(
          "Why is scarcity still present when a workshop is free?",
          "Vì sao vẫn có sự khan hiếm khi một buổi hội thảo miễn phí?",
        ),
        p(
          "Attending uses limited time. The best feasible alternative use of that time still has value.",
          "Dự hội thảo chiếm quỹ thời gian có hạn. Phương án khả thi tốt nhất dùng thời gian đó vẫn có giá trị.",
        ),
      ],
      [
        p(
          "At unchanged prices, how does a larger budget affect the line and its slope?",
          "Khi giá giữ nguyên, ngân sách lớn hơn ảnh hưởng thế nào đến đường ngân sách và độ dốc?",
        ),
        p(
          "Both intercepts increase. Relative prices, and therefore the slope, stay unchanged.",
          "Cả hai điểm cắt trục tăng. Giá tương đối không đổi nên độ dốc giữ nguyên.",
        ),
      ],
      [
        p(
          "How does an interior production point differ from a point on the frontier?",
          "Điểm nằm trong đường giới hạn sản xuất khác gì với điểm nằm trên đường?",
        ),
        p(
          "An interior point is feasible but productively inefficient in this model. On the frontier, increasing one output requires giving up some of the other.",
          "Điểm bên trong khả thi nhưng chưa hiệu quả về sản xuất trong mô hình. Trên đường giới hạn, muốn tăng sản lượng một hàng phải giảm sản lượng hàng kia.",
        ),
      ],
    ],
    reviewLinks: exercises("micro", 2),
  },
  {
    moduleId: "microeconomics-markets",
    introKey,
    coreKeys: [
      "market-boundary",
      "supply-shifts",
      "equilibrium",
      "surplus",
      "controls",
      "price-elasticity",
      "other-elasticities",
      "tax-subsidy",
    ],
    bookRange: p(
      "OpenStax, *Principles of Microeconomics 3e*, Ch. 3 (demand and supply) and Ch. 5 (elasticity).",
      "OpenStax, *Principles of Microeconomics 3e*, chương 3 (cầu và cung), chương 5 (độ co giãn).",
    ),
    map: p(
      "Read in order: define the market; distinguish schedules and their shifts; derive equilibrium; measure responsiveness with elasticity. Then apply the model to taxes, prices and surplus.",
      "Đọc lần lượt: xác định thị trường; phân biệt các biểu cung, cầu và sự dịch chuyển; giải thích cân bằng; đo mức phản ứng bằng độ co giãn. Sau đó áp dụng mô hình vào thuế, giá và thặng dư.",
    ),
    concepts: [
      {
        key: "elasticity-and-slope",
        after: "equilibrium",
        title: p(
          "Price elasticity is not the slope of demand",
          "Độ co giãn theo giá không phải là độ dốc của đường cầu",
        ),
        passage: openStax(
          "micro",
          "5-1-price-elasticity-of-demand-and-price-elasticity-of-supply",
          "OpenStax §5.1",
        ),
        focus: p(
          "Compare the midpoint method with an ordinary change in quantity per unit change in price.",
          "So sánh cách tính theo trung điểm với chênh lệch lượng trên một đơn vị thay đổi của giá.",
        ),
        theory: [
          [
            p(
              "Responsiveness without units",
              "Mức phản ứng không phụ thuộc đơn vị đo",
            ),
            p(
              "Price elasticity of demand divides the percentage change in quantity demanded by the percentage change in its own price along a demand curve. The ratio is usually negative for demand. Its magnitude matters for classification: greater than one is elastic, less than one is inelastic, and one is unit elastic.",
              "Độ co giãn của cầu theo giá lấy phần trăm thay đổi của lượng cầu chia cho phần trăm thay đổi của giá chính mặt hàng đó, khi di chuyển dọc đường cầu. Tỷ số thường âm. Khi phân loại theo trị tuyệt đối: lớn hơn một là co giãn, nhỏ hơn một là kém co giãn và bằng một là co giãn đơn vị.",
            ),
          ],
          [
            p(
              "Slope, point, and interval",
              "Độ dốc, độ co giãn tại điểm và trên một khoảng",
            ),
            p(
              "Slope compares changes in levels, so it depends on units and on which variable is on each axis. Elasticity compares relative changes, so even a straight demand line with constant slope can have different elasticities at different points. For two observations use the midpoint quantities and prices as the bases, giving the same magnitude in either direction.",
              "Độ dốc so sánh chênh lệch tính theo mức, nên phụ thuộc vào đơn vị và cách đặt trục. Độ co giãn so sánh thay đổi tương đối, nên ngay cả đường cầu thẳng có độ dốc không đổi cũng có thể có độ co giãn khác nhau tại từng điểm. Khi có hai quan sát, lấy giá và lượng trung bình làm mốc để độ lớn không phụ thuộc vào chiều so sánh.",
            ),
          ],
          [
            p(
              "Identify the demand curve first",
              "Trước hết phải xác định đường cầu",
            ),
            p(
              "An observed price and quantity change after income or supply changes is not automatically a clean estimate of elasticity. A change in income can shift demand, so the observations may not be on the same demand curve. Interpret the statistic under the assumption that other determinants are held fixed or accounted for.",
              "Giá và lượng thay đổi sau khi thu nhập hoặc cung thay đổi chưa chắc cho biết độ co giãn. Thu nhập đổi có thể làm đường cầu dịch chuyển, khiến hai quan sát không nằm trên cùng một đường cầu. Chỉ diễn giải tỷ số khi các yếu tố khác được giữ nguyên hoặc đã được tính đến.",
            ),
          ],
        ],
      },
    ],
    review: [
      [
        p(
          "For the same good, does a higher own price shift the demand curve?",
          "Giá của chính mặt hàng tăng có làm đường cầu dịch chuyển không?",
        ),
        p(
          "No, when other determinants stay fixed. It changes quantity demanded along the existing demand curve.",
          "Không, nếu các yếu tố khác giữ nguyên. Lượng cầu thay đổi dọc theo đường cầu hiện có.",
        ),
      ],
      [
        p(
          "Input costs rise while buyer demand stays fixed. Which curve moves, and what is the usual equilibrium effect?",
          "Chi phí đầu vào tăng trong khi cầu không đổi. Đường nào dịch chuyển và giá, lượng cân bằng thường đổi ra sao?",
        ),
        p(
          "Supply shifts left. With a downward-sloping demand curve, equilibrium price rises and quantity falls, assuming no other shift.",
          "Đường cung dịch trái. Với đường cầu dốc xuống và không có dịch chuyển khác, giá cân bằng tăng còn lượng cân bằng giảm.",
        ),
      ],
      [
        p(
          "If a 5% price rise reduces quantity demanded by 10%, how would you classify demand?",
          "Nếu giá tăng 5% làm lượng cầu giảm 10%, cầu thuộc loại nào?",
        ),
        p(
          "The elasticity is −2 under the stated changes. Its magnitude exceeds one, so demand is elastic over the comparison.",
          "Theo các tỷ lệ đã cho, độ co giãn là −2. Trị tuyệt đối lớn hơn một nên cầu co giãn trong phép so sánh này.",
        ),
      ],
    ],
    reviewLinks: exercises("micro", 3, 5),
  },
];
