import {
  node,
  p,
  panel,
  value,
  type ReadingFigure,
} from "../lesson-figures/model";

const target = (key: string) => ({ id: `microeconomics-foundations-${key}` });

export const microFoundationsFigures = {
  "micro-foundation-circular-flow": {
    kind: "exchange",
    inline: true,
    target: target("textbook-scope-and-models-v1"),
    title: p(
      "Circular flow: households and firms",
      "Dòng luân chuyển giữa hộ gia đình và doanh nghiệp",
    ),
    left: p("Households", "Hộ gia đình"),
    right: p("Firms", "Doanh nghiệp"),
    markets: [
      {
        name: p(
          "Market for goods and services",
          "Thị trường hàng hóa và dịch vụ",
        ),
        leftToRight: p("Consumer spending", "Tiền mua hàng"),
        rightToLeft: p("Goods and services", "Hàng hóa và dịch vụ"),
        payment: "right",
      },
      {
        name: p("Labor market", "Thị trường lao động"),
        leftToRight: p("Labor services", "Sức lao động"),
        rightToLeft: p("Wages", "Tiền lương"),
        payment: "left",
      },
    ],
    caption: p(
      "Solid lines show real flows; dashed lines show payments. The same household can buy output and supply labor. Arrow lengths do not indicate quantities. Original figure based on the two-sector model in OpenStax §1.3.",
      "Nét liền biểu thị dòng hàng hóa, dịch vụ hoặc lao động; nét đứt biểu thị dòng tiền. Cùng một hộ vừa có thể mua sản phẩm, vừa cung ứng lao động. Độ dài mũi tên không thể hiện số lượng. Hình tự dựng dựa trên mô hình hai khu vực trong OpenStax, mục 1.3.",
    ),
  },
  "micro-foundation-allocation": {
    kind: "matrix",
    inline: true,
    target: target("systems"),
    title: p(
      "Three ways to allocate a scarce resource",
      "Ba cách phân bổ một nguồn lực khan hiếm",
    ),
    corner: p("Mechanism", "Cơ chế"),
    columns: [
      p("What guides allocation", "Dựa vào đâu"),
      p("What to check", "Cần xem xét gì"),
    ],
    rows: [
      {
        label: p("Market", "Thị trường"),
        cells: [
          p("Price and voluntary exchange", "Giá và trao đổi tự nguyện"),
          p(
            "Ability to pay; effects on others",
            "Khả năng chi trả; tác động đến người khác",
          ),
        ],
      },
      {
        label: p("Administrative rule", "Quy tắc hành chính"),
        cells: [
          p(
            "A priority, quota or eligibility rule",
            "Ưu tiên, chỉ tiêu hoặc điều kiện được nhận",
          ),
          p(
            "Information needed; who is left out",
            "Thông tin cần có; ai không được tiếp cận",
          ),
        ],
      },
      {
        label: p("Custom", "Tập quán"),
        cells: [
          p("An established practice", "Cách làm đã thành lệ"),
          p(
            "Predictability; ability to adapt",
            "Có dễ dự đoán và dễ thay đổi không",
          ),
        ],
      },
    ],
    caption: p(
      "Start with how access is decided. One organization can combine all three mechanisms; this is not a ranking of countries.",
      "Hãy bắt đầu từ cách xác định ai được tiếp cận nguồn lực. Một tổ chức có thể dùng cả ba cơ chế; bảng này không dùng để xếp hạng các quốc gia.",
    ),
  },
  "micro-foundation-opportunity-cost": {
    kind: "flow",
    inline: true,
    target: target("scarcity"),
    title: p(
      "Find the opportunity cost of a choice",
      "Xác định chi phí cơ hội của một lựa chọn",
    ),
    steps: [
      node(
        p("Set the boundary", "Xác định giới hạn"),
        p(
          "Name the hours, money and other resources available now.",
          "Xác định thời gian, tiền và nguồn lực hiện có.",
        ),
      ),
      node(
        p("Filter alternatives", "Lọc các phương án"),
        p(
          "Keep only options that fit those same constraints.",
          "Chỉ giữ những phương án đáp ứng các giới hạn đó.",
        ),
      ),
      node(
        p("Rank what you give up", "Xếp hạng phương án phải bỏ"),
        p(
          "Use the value of the best forgone option, not a sum of incompatible options.",
          "Tính giá trị của phương án tốt nhất phải bỏ, không cộng những việc không thể làm cùng nhau.",
        ),
      ),
    ],
    caption: p(
      "A change in the feasible alternatives can change the opportunity cost even if the price of your chosen option stays the same.",
      "Các phương án khả thi thay đổi thì chi phí cơ hội có thể thay đổi, dù giá của phương án bạn chọn vẫn giữ nguyên.",
    ),
  },
  "micro-foundation-budget-bundles": {
    kind: "matrix",
    inline: true,
    target: target("textbook-budget-set-v1"),
    title: p(
      "Classify bundles against a weekly budget of 120,000 VND",
      "Xét các giỏ hàng với ngân sách 120.000 đồng mỗi tuần",
    ),
    corner: p("Bundle (meals, trips)", "Giỏ hàng (suất ăn; lượt đi)"),
    columns: [
      p("Cost (thousand VND)", "Chi phí (nghìn đồng)"),
      p("Position", "Vị trí"),
    ],
    rows: [
      {
        label: value("A · (2; 4)"),
        cells: [value("100"), p("Inside; 20 left", "Trong; còn dư 20")],
      },
      {
        label: value("B · (2; 6)"),
        cells: [value("120"), p("On the line", "Nằm trên đường")],
      },
      {
        label: value("C · (3; 4)"),
        cells: [value("130"), p("Outside; 10 short", "Ngoài; thiếu 10")],
      },
    ],
    caption: p(
      "A meal costs 30,000 VND and a trip costs 10,000 VND. At two meals the boundary is six trips: up to six are affordable. The table says nothing about which of A or B the household prefers.",
      "Mỗi suất ăn giá 30.000 đồng, mỗi lượt đi giá 10.000 đồng. Nếu mua hai suất, hộ có thể mua tối đa sáu lượt đi. Bảng không cho biết hộ thích giỏ A hay giỏ B hơn.",
    ),
  },
  "micro-foundation-marginal-chart": {
    kind: "plots",
    inline: true,
    target: target("margin"),
    title: p(
      "Marginal benefit and cost by additional hour",
      "Lợi ích và chi phí cận biên của từng giờ học thêm",
    ),
    panels: [
      panel(
        [
          p("Additional hour", "Giờ học tăng thêm"),
          p("Value (points)", "Giá trị (điểm quy đổi)"),
        ],
        {
          rects: [
            [0.7, 1.3, 0, 82, 0],
            [1.7, 2.3, 0, 61, 0],
            [2.7, 3.3, 0, 45, 0],
            [3.7, 4.3, 0, 29, 0],
          ],
          lines: [
            {
              points: [
                [0.5, 45],
                [4.5, 45],
              ],
              tone: 1,
              dashed: true,
            },
          ],
        },
        {
          xDomain: [0.5, 4.5],
          yDomain: [0, 90],
          xTicks: [1, 2, 3, 4].map((i) => [i, value(String(i))] as const),
          legend: [
            p("Marginal benefit", "Lợi ích cận biên"),
            p("Marginal cost", "Chi phí cận biên"),
          ],
        },
        undefined,
        "bar-chart",
      ),
    ],
    caption: p(
      "The bars show benefit of 82, 61, 45 and 29 points. The dashed line shows a cost of 45 each hour. The first two hours increase net benefit, the third leaves it unchanged, and the fourth lowers it. The scale is synthetic and not measured study performance.",
      "Các cột lần lượt biểu diễn lợi ích 82, 61, 45 và 29 điểm. Nét đứt là chi phí 45 điểm mỗi giờ. Hai giờ đầu làm lợi ích ròng tăng, giờ thứ ba không làm đổi lợi ích ròng, giờ thứ tư làm lợi ích ròng giảm. Đây là số liệu giả định, không phải kết quả đo việc học.",
    ),
  },
  "micro-foundation-claims": {
    kind: "flow",
    inline: true,
    target: target("claims"),
    title: p(
      "Separate the three claims in a recommendation",
      "Tách ba phần trong một kiến nghị",
    ),
    steps: [
      node(
        p("Observation", "Quan sát"),
        p(
          "What changed? Name the measure, group and period.",
          "Điều gì đã thay đổi? Nêu chỉ tiêu, nhóm và thời gian.",
        ),
      ),
      node(
        p("Causal explanation", "Giải thích nguyên nhân"),
        p(
          "What would likely have happened without that change?",
          "Nếu không có tác động đang xét, kết quả có thể ra sao?",
        ),
      ),
      node(
        p("Value judgment", "Đánh giá"),
        p(
          "What goal or criterion would justify the recommendation?",
          "Dựa vào mục tiêu hay tiêu chí nào để đưa ra kiến nghị?",
        ),
      ),
    ],
    caption: p(
      "An observation can be valid without proving a cause. A causal estimate can inform a choice without deciding which outcome we should prioritize.",
      "Quan sát có thể đúng mà chưa chứng minh được nguyên nhân. Ước lượng tác động có ích khi ra quyết định, nhưng không thay ta chọn kết quả cần ưu tiên.",
    ),
  },
  "micro-foundation-frontier-positions": {
    kind: "matrix",
    inline: true,
    target: target("ppf"),
    title: p(
      "Read the four labels on the production frontier",
      "Đọc bốn điểm đánh dấu trên hình đường giới hạn",
    ),
    corner: p("Point (rice; vegetables)", "Điểm (gạo; rau)"),
    columns: [p("Position", "Vị trí"), p("Reason", "Vì sao")],
    rows: [
      {
        label: value("A · (10; 25)"),
        cells: [
          p("On", "Trên đường"),
          p("25 is the limit at 10", "10 bao: tối đa 25 giỏ"),
        ],
      },
      {
        label: value("B · (20; 15)"),
        cells: [
          p("On", "Trên đường"),
          p("15 is the limit at 20", "20 bao: tối đa 15 giỏ"),
        ],
      },
      {
        label: value("C · (10; 10)"),
        cells: [
          p("Inside", "Trong đường"),
          p("10 is less than 25", "10 giỏ ít hơn 25 giỏ"),
        ],
      },
      {
        label: value("D · (20; 25)"),
        cells: [
          p("Outside", "Ngoài đường"),
          p("25 exceeds 15", "25 giỏ vượt giới hạn 15 giỏ"),
        ],
      },
    ],
    caption: p(
      "For each point, hold its rice output fixed and compare its vegetable output with the boundary. Moving from C to A need not require a better technology; moving to D does require a change in what is feasible.",
      "Với mỗi điểm, giữ nguyên số bao gạo rồi so số giỏ rau với giới hạn. Từ C lên A không nhất thiết cần công nghệ mới; muốn đạt D thì phạm vi sản xuất khả thi phải thay đổi.",
    ),
  },
} satisfies Readonly<Record<string, ReadingFigure>>;
