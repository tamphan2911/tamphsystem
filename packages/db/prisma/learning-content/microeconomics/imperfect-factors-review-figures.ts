import { p, panel, value, type ReadingFigure } from "../lesson-figures/model";
import { chapterTable } from "./production-cost-figures";

export const imperfectFactorsReviewFigures = {
  "micro-chapter-differentiated-entry": chapterTable(
    "imperfect-textbook-differentiation-and-entry-v1",
    p(
      "Long-run outcomes under free entry",
      "Kết quả dài hạn khi tự do gia nhập",
    ),
    p("Feature", "Đặc điểm"),
    [
      p("Perfect competition", "Cạnh tranh hoàn hảo"),
      p("Monopolistic competition", "Cạnh tranh độc quyền"),
    ],
    [
      {
        label: p("Firm's demand", "Cầu đối với một doanh nghiệp"),
        cells: [
          p("Horizontal at market price", "Nằm ngang tại giá thị trường"),
          p("Downward-sloping", "Dốc xuống"),
        ],
      },
      {
        label: p("Economic profit", "Lợi nhuận kinh tế"),
        cells: [
          p("Zero at P = ATC", "Bằng 0 tại P = ATC"),
          p("Zero at P = ATC", "Bằng 0 tại P = ATC"),
        ],
      },
      {
        label: p("Price vs. marginal cost", "Giá so với chi phí cận biên"),
        cells: [value("P = MC"), value("P > MC")],
      },
      {
        label: p(
          "Output vs. minimum ATC",
          "Sản lượng so với điểm ATC thấp nhất",
        ),
        cells: [
          p("At the minimum", "Tại điểm thấp nhất"),
          p(
            "Below the output that minimizes ATC",
            "Thấp hơn lượng tại điểm ATC thấp nhất",
          ),
        ],
      },
    ],
    p(
      "These comparisons assume an interior choice and the standard smooth cost curves. The two price comparisons answer different questions.",
      "Bảng giả định nghiệm phía trong và các đường chi phí trơn dạng chuẩn. Hai phép so sánh về giá trả lời hai câu hỏi khác nhau.",
    ),
  ),
  "micro-chapter-oligopoly-payoffs": chapterTable(
    "imperfect-textbook-best-responses-v1",
    p(
      "Capacity game: payoff in a single period",
      "Trò chơi chọn công suất: lợi nhuận trong một kỳ",
    ),
    p("Firm A (row)", "Doanh nghiệp A (hàng)"),
    [
      p("Firm B: small", "Doanh nghiệp B: nhỏ"),
      p("Firm B: large", "Doanh nghiệp B: lớn"),
    ],
    [
      { label: p("Small", "Nhỏ"), cells: [value("(4; 4)"), value("(0; 6)")] },
      { label: p("Large", "Lớn"), cells: [value("(6; 0)"), value("(2; 2)")] },
    ],
    p(
      "The first number is A's profit; the second is B's. To test a unilateral deviation, change only the row or only the column.",
      "Số thứ nhất là lợi nhuận của A, số thứ hai là của B. Để xét một bên tự đổi lựa chọn, chỉ đổi hàng hoặc chỉ đổi cột.",
    ),
  ),
  "micro-chapter-hiring-schedule": chapterTable(
    "factors-textbook-marginal-revenue-product-v1",
    p(
      "Revenue from each additional worker per shift",
      "Doanh thu tăng thêm nhờ từng lao động trong một ca",
    ),
    p("Additional worker", "Lao động thuê thêm"),
    [
      p("MPL (units)", "MPL (sản phẩm)"),
      p("MRP (money units)", "MRP (đơn vị tiền)"),
      p("MRP minus wage", "MRP trừ lương"),
    ],
    [
      ["1", "10", "30", "16"],
      ["2", "7", "21", "7"],
      ["3", "4", "12", "−2"],
      ["4", "2", "6", "−8"],
    ].map(([label, ...cells]) => ({
      label: value(label!),
      cells: cells.map(value),
    })),
    p(
      "At a wage of 14, hiring a third worker would reduce profit by 2. Do not use the average revenue per worker to make the next hiring decision.",
      "Khi lương bằng 14, thuê người thứ ba làm lợi nhuận giảm 2. Không dùng doanh thu bình quân mỗi người để quyết định có thuê thêm người kế tiếp hay không.",
    ),
  ),
  "micro-chapter-factor-rent-table": chapterTable(
    "factors-textbook-factor-supply-and-rent-v1",
    p(
      "The same payment, different opportunity costs",
      "Cùng mức trả, khác chi phí cơ hội",
    ),
    p("Site", "Mặt bằng"),
    [
      p("Current payment", "Khoản đang nhận"),
      p("Best alternative", "Phương án thay thế tốt nhất"),
      p("Economic rent", "Tô kinh tế"),
    ],
    [
      { label: value("A"), cells: [value("18"), value("12"), value("6")] },
      { label: value("B"), cells: [value("18"), value("17"), value("1")] },
    ],
    p(
      "Amounts are money units per month. Site B has a better alternative, so less of its current payment is economic rent.",
      "Các khoản tính theo đơn vị tiền mỗi tháng. Mặt bằng B có phương án thay thế tốt hơn nên phần tô trong khoản đang nhận nhỏ hơn.",
    ),
  ),
  "micro-chapter-external-cost-wedge": {
    kind: "plots",
    inline: true,
    target: { id: "microeconomics-review-textbook-private-and-social-cost-v1" },
    title: p(
      "Private and efficient quantities with a production externality",
      "Sản lượng tư nhân và hiệu quả khi sản xuất gây ngoại tác",
    ),
    panels: [
      panel(
        [
          p("Output (units)", "Sản lượng (đơn vị)"),
          p(
            "Marginal value or cost per unit",
            "Lợi ích hoặc chi phí cận biên mỗi đơn vị",
          ),
        ],
        {
          lines: [
            {
              points: [
                [0, 20],
                [14, 6],
              ],
              tone: 0,
            },
            {
              points: [
                [0, 2],
                [14, 16],
              ],
              tone: 1,
              dashed: true,
            },
            {
              points: [
                [0, 6],
                [14, 20],
              ],
              tone: 2,
            },
          ],
          points: [
            { at: [9, 11], tone: 1 },
            { at: [7, 13], tone: 2 },
          ],
        },
        {
          xDomain: [0, 14],
          yDomain: [0, 20],
          xTicks: [
            [0, value("0")],
            [4, value("4")],
            [7, value("7")],
            [9, value("9")],
            [14, value("14")],
          ],
          legend: [
            p("Marginal benefit (MB)", "Lợi ích cận biên (MB)"),
            p("Private cost (MPC)", "Chi phí tư nhân (MPC)"),
            p("Social cost (MSC)", "Chi phí xã hội (MSC)"),
          ],
        },
      ),
    ],
    caption: p(
      "MB crosses MPC at 9 units and MSC at 7 units. At any fixed Q the vertical gap between social and private cost is damage per extra unit, here 4.",
      "MB cắt MPC tại 9 đơn vị và cắt MSC tại 7 đơn vị. Cùng một Q, độ chênh theo chiều đứng giữa chi phí xã hội và tư nhân là thiệt hại trên mỗi đơn vị tăng thêm, ở đây bằng 4.",
    ),
  },
  "micro-chapter-policy-instruments": chapterTable(
    "review-textbook-externality-policy-instruments-v1",
    p(
      "What each emissions instrument sets directly",
      "Đại lượng mỗi công cụ phát thải ấn định trực tiếp",
    ),
    p("Instrument", "Công cụ"),
    [
      p("Set by policy", "Chính sách ấn định"),
      p("Not known from the rule alone", "Chỉ biết quy định thì chưa suy ra"),
    ],
    [
      {
        label: p("Performance standard", "Tiêu chuẩn kết quả"),
        cells: [
          p("Requirement for each source", "Yêu cầu đối với từng nguồn"),
          p(
            "Source-by-source cost of compliance",
            "Chi phí tuân thủ của từng nguồn",
          ),
        ],
      },
      {
        label: p("Emissions fee", "Phí phát thải"),
        cells: [
          p("Price per measured unit", "Mức phí trên mỗi đơn vị đo được"),
          p(
            "Total covered emissions",
            "Tổng lượng phát thải trong phạm vi quản lý",
          ),
        ],
      },
      {
        label: p("Tradable cap", "Hạn mức kèm giấy phép mua bán"),
        cells: [
          p(
            "Maximum covered quantity",
            "Tổng lượng tối đa trong phạm vi quản lý",
          ),
          p("Market price of a permit", "Giá giao dịch một giấy phép"),
        ],
      },
    ],
    p(
      "The comparison assumes coverage and credible enforcement. A fee can meet a target under known costs, but it does not directly set the total.",
      "Bảng giả định phạm vi quản lý rõ và có thực thi. Phí có thể đạt mục tiêu nếu biết chi phí giảm, nhưng không trực tiếp ấn định tổng lượng.",
    ),
  ),
} satisfies Record<string, ReadingFigure>;
