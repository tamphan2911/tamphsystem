import {
  node,
  p,
  panel,
  value,
  type ReadingFigure,
} from "../lesson-figures/model";

const target = (id: string) => ({ id: `microeconomics-${id}` });
const q = p("Quantity (hundred meals/week)", "Lượng (trăm suất/tuần)");
const price = p("Price (thousand VND/meal)", "Giá (nghìn đồng/suất)");
const demand = p("Demand", "Cầu");
const supply = p("Supply", "Cung");

export const marketConsumerFigures = {
  "micro-chapter-market-schedule": {
    kind: "matrix",
    inline: true,
    target: target("markets-textbook-market-adjustment-v1"),
    title: p(
      "Market schedules at the same price",
      "So lượng cung và lượng cầu tại cùng một giá",
    ),
    corner: p("Price P", "Giá P"),
    columns: [
      p("Quantity demanded", "Lượng cầu"),
      p("Quantity supplied", "Lượng cung"),
      p("Market signal", "Tín hiệu"),
    ],
    rows: [
      {
        label: value("6"),
        cells: [value("28"), value("16"), p("Shortage: 12", "Thiếu: 12")],
      },
      {
        label: value("8"),
        cells: [value("24"), value("24"), p("Clears", "Cân bằng")],
        tone: "result",
      },
      {
        label: value("10"),
        cells: [value("20"), value("32"), p("Surplus: 12", "Dư: 12")],
      },
    ],
    caption: p(
      "Prices are thousand VND per meal. Quantities are hundreds of meals per week. The row difference is excess demand or supply, not a discrepancy in actual sales.",
      "Giá tính bằng nghìn đồng mỗi suất. Lượng tính bằng trăm suất mỗi tuần. Chênh lệch trong mỗi dòng cho biết cầu vượt cung hay cung vượt cầu, không phải số bán ghi thiếu.",
    ),
  },
  "micro-chapter-price-ceiling": {
    kind: "plots",
    inline: true,
    target: target("markets-textbook-price-rules-and-surplus-v1"),
    title: p(
      "A binding price ceiling creates a gap between two plans",
      "Giá trần có hiệu lực tạo chênh lệch giữa hai lượng dự kiến",
    ),
    panels: [
      panel(
        [q, price],
        {
          lines: [
            {
              points: [
                [0, 20],
                [40, 0],
              ],
              tone: 0,
            },
            {
              points: [
                [0, 2],
                [40, 12],
              ],
              tone: 1,
            },
            {
              points: [
                [0, 6],
                [40, 6],
              ],
              tone: 2,
              dashed: true,
            },
          ],
          points: [
            { at: [16, 6], tone: 1 },
            { at: [28, 6], tone: 0 },
          ],
        },
        {
          xDomain: [0, 40],
          yDomain: [0, 20],
          legend: [demand, supply, p("Ceiling", "Giá trần")],
          xTicks: [0, 8, 16, 24, 28, 40].map(
            (n) => [n, value(String(n))] as const,
          ),
        },
      ),
    ],
    caption: p(
      "At P = 6, the ceiling intersects supply at 16 and demand at 28. The gap is 12 hundred meals per week. The graph does not say which buyers receive the 16 hundred units offered.",
      "Tại P = 6, giá trần cắt cung ở 16 và cầu ở 28. Chênh lệch là 12 trăm suất mỗi tuần. Hình không cho biết ai sẽ mua được 16 trăm suất chào bán.",
    ),
  },
  "micro-chapter-elasticity": {
    kind: "plots",
    inline: true,
    target: target("markets-textbook-elasticity-and-slope-v1"),
    title: p(
      "One demand line, different revenue effects",
      "Cùng một đường cầu, doanh thu phản ứng khác nhau",
    ),
    panels: [
      panel(
        [
          p("Quantity (units)", "Lượng (đơn vị)"),
          p("Price per unit", "Giá mỗi đơn vị"),
        ],
        {
          lines: [
            {
              points: [
                [0, 12],
                [12, 0],
              ],
              tone: 0,
            },
          ],
          points: [{ at: [6, 6], tone: 1 }],
        },
        { xDomain: [0, 12], yDomain: [0, 12] },
        p("A. Demand", "A. Đường cầu"),
      ),
      panel(
        [
          p("Quantity (units)", "Lượng (đơn vị)"),
          p("Revenue (money units)", "Doanh thu (đơn vị tiền)"),
        ],
        {
          lines: [
            {
              points: Array.from(
                { length: 25 },
                (_, i) => [i / 2, (i / 2) * (12 - i / 2)] as const,
              ),
              tone: 0,
            },
          ],
          points: [{ at: [6, 36], tone: 1 }],
        },
        { xDomain: [0, 12], yDomain: [0, 40] },
        p("B. Total revenue", "B. Tổng doanh thu"),
      ),
    ],
    caption: p(
      "Axes share quantity. Below six units, reducing quantity by raising price lowers total revenue; above six units, raising price toward the midpoint raises it. At six, point elasticity has magnitude one.",
      "Hai trục ngang cùng đo lượng. Dưới 6 đơn vị, tăng giá làm lượng giảm và doanh thu giảm. Trên 6 đơn vị, tăng giá về phía điểm giữa làm doanh thu tăng. Tại lượng 6, độ co giãn tại điểm có trị tuyệt đối bằng 1.",
    ),
  },
  "micro-chapter-utility": {
    kind: "matrix",
    inline: true,
    target: target("consumer-textbook-marginal-utility-v1"),
    title: p(
      "From total utility to extra utility per money unit",
      "Từ tổng thỏa dụng đến phần tăng trên mỗi đơn vị tiền",
    ),
    corner: p("Quantity", "Số lượng"),
    columns: [
      p("Total utility", "Tổng thỏa dụng"),
      p("Marginal utility", "Thỏa dụng cận biên"),
      p("MU / price", "MU / giá"),
    ],
    rows: [
      ["0", "0", "–", "–"],
      ["1", "12", "12", "6"],
      ["2", "20", "8", "4"],
      ["3", "24", "4", "2"],
    ].map(([label, ...cells]) => ({
      label: value(label!),
      cells: cells.map(value),
    })),
    caption: p(
      "At price 2, the second item adds 20 − 12 = 8 utility points, or four points per money unit. Total utility rises even as each increment gets smaller.",
      "Khi giá bằng 2, đơn vị thứ hai làm thỏa dụng tăng 20 − 12 = 8 điểm, tức 4 điểm trên mỗi đơn vị tiền. Tổng thỏa dụng vẫn tăng dù phần tăng thêm giảm dần.",
    ),
  },
  "micro-chapter-consumer-effects": {
    kind: "flow",
    inline: true,
    target: target("consumer-textbook-consumer-income-price-v1"),
    title: p(
      "Three bundles separate two effects",
      "Ba giỏ giúp tách hai hiệu ứng",
    ),
    steps: [
      node(
        p("A. Original choice", "A. Giỏ ban đầu"),
        p("Old prices and actual income.", "Giá cũ và thu nhập thực tế."),
      ),
      node(
        p("B. Compensated choice", "B. Giỏ giả định"),
        p(
          "New relative prices; old utility. A → B isolates substitution.",
          "Giá tương đối mới; thỏa dụng cũ. A → B tách hiệu ứng thay thế.",
        ),
      ),
      node(
        p("C. Final choice", "C. Giỏ cuối cùng"),
        p(
          "New prices and actual income. B → C isolates the income effect.",
          "Giá mới và thu nhập thực tế. B → C tách hiệu ứng thu nhập.",
        ),
      ),
    ],
    caption: p(
      "Compare A with C for the total response. The intermediate point B is a counterfactual, not a recorded purchase.",
      "So A với C để biết tác động tổng cộng. Điểm B là giả định phục vụ phân tích, không phải một giao dịch đã quan sát.",
    ),
  },
  "micro-chapter-consumer-tangency": {
    kind: "plots",
    inline: true,
    target: target("consumer-textbook-consumer-indifference-v1"),
    title: p(
      "The highest attainable curve touches the budget line",
      "Đường bàng quan cao nhất có thể đạt tiếp xúc đường ngân sách",
    ),
    panels: [
      panel(
        [
          p("Good x (units)", "Hàng x (đơn vị)"),
          p("Good y (units)", "Hàng y (đơn vị)"),
        ],
        {
          lines: [
            {
              points: [
                [0, 8],
                [8, 0],
              ],
              tone: 0,
            },
            ...[9, 16, 21].map((u) => ({
              points: Array.from({ length: 41 }, (_, i) => {
                const x = u / 8 + ((8 - u / 8) * i) / 40;
                return [x, u / x] as const;
              }),
              tone: 1,
              dashed: u !== 16,
            })),
          ],
          points: [{ at: [4, 4], tone: 2 }],
        },
        {
          xDomain: [0, 8],
          yDomain: [0, 8.02],
          equalUnits: true,
          legend: [
            p("Budget", "Ngân sách"),
            p("Indifference curves", "Đường bàng quan"),
            p("Best affordable bundle", "Giỏ mua được tốt nhất"),
          ],
        },
      ),
    ],
    caption: p(
      "The curves are xy = 9, 16 and 21. Only the curve at 16 just touches the affordable boundary; the one at 21 is unattainable. The marked bundle (4, 4) equalizes the two trade-offs in this model.",
      "Ba đường ứng với xy = 9, 16 và 21. Đường ở mức 16 vừa chạm đường ngân sách; mức 21 không đạt được. Tại giỏ (4; 4), hai mức đánh đổi bằng nhau trong mô hình này.",
    ),
  },
} satisfies Readonly<Record<string, ReadingFigure>>;
