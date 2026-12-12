import { node, p, panel, type ReadingFigure } from "../lesson-figures/model";
import { chapterTable } from "./production-cost-figures";

export const competitionMonopolyFigures = {
  "micro-chapter-shutdown-table": chapterTable(
    "competition-textbook-competition-output-and-shutdown-v1",
    p("Three different comparisons", "Ba phép so sánh khác nhau"),
    p("Question", "Câu hỏi"),
    [p("Compare", "Đem so"), p("What it tells us", "Ý nghĩa")],
    [
      {
        label: p("How much to make?", "Làm bao nhiêu?"),
        cells: [
          p("MR vs. MC", "MR với MC"),
          p(
            "Candidate output and boundaries",
            "Sản lượng ứng viên và các mức biên",
          ),
        ],
      },
      {
        label: p("Open this period?", "Kỳ này có nên mở cửa?"),
        cells: [
          p("Revenue vs. avoidable cost", "Doanh thu với chi phí tránh được"),
          p(
            "Whether operating beats closing",
            "Sản xuất có tốt hơn nghỉ không",
          ),
        ],
      },
      {
        label: p("Making a profit?", "Có lãi không?"),
        cells: [
          p("Revenue vs. total cost", "Doanh thu với tổng chi phí"),
          p(
            "Positive, negative, or zero profit",
            "Lợi nhuận dương, âm hay bằng 0",
          ),
        ],
      },
    ],
    p(
      "In the graph, q = 0 is optimal when price is at or below 2. At price 6, output is 4 and profit is zero; the firm has already been producing at prices below 6.",
      "Trên đồ thị, q = 0 là tốt nhất khi giá bằng hoặc thấp hơn 2. Tại giá 6, sản lượng bằng 4 và lợi nhuận bằng 0; doanh nghiệp đã sản xuất tại một số mức giá thấp hơn 6.",
    ),
  ),
  "micro-chapter-entry-process": {
    kind: "flow",
    inline: true,
    target: { id: "microeconomics-competition-textbook-entry-and-exit-v1" },
    title: p(
      "Adjustment after a sustained demand increase",
      "Điều chỉnh khi cầu tăng và duy trì",
    ),
    steps: [
      node(
        p("Existing industry", "Ngành chưa thêm doanh nghiệp"),
        p(
          "Price and output rise at the given short-run supply.",
          "Giá và lượng tăng theo đường cung ngắn hạn đang có.",
        ),
      ),
      node(
        p("Profit attracts entrants", "Lợi nhuận thu hút doanh nghiệp mới"),
        p(
          "New sellers expand industry supply at each price.",
          "Người bán mới tăng lượng chào bán của ngành tại mỗi giá.",
        ),
      ),
      node(
        p("New long-run position", "Cân bằng dài hạn mới"),
        p(
          "With unchanged costs, the old price returns; a larger number of firms supplies the higher market quantity.",
          "Nếu chi phí không đổi, giá trở về mức cũ, còn có nhiều doanh nghiệp hơn để đáp ứng lượng cầu lớn hơn.",
        ),
      ),
    ],
    caption: p(
      "The last step is conditional on the constant-cost and free-entry assumptions.",
      "Bước cuối chỉ đúng dưới giả định chi phí không đổi khi mở rộng và gia nhập tự do.",
    ),
  },
  "micro-chapter-monopoly-welfare": {
    kind: "plots",
    inline: true,
    target: {
      id: "microeconomics-monopoly-textbook-barriers-and-monopoly-welfare-v1",
    },
    title: p(
      "Uniform monopoly pricing versus the marginal-cost benchmark",
      "Độc quyền một giá so với mốc giá bằng chi phí cận biên",
    ),
    panels: [
      panel(
        [
          p("Output (units)", "Sản lượng (đơn vị)"),
          p(
            "Price, revenue or cost per unit",
            "Giá, doanh thu hoặc chi phí mỗi đơn vị",
          ),
        ],
        {
          lines: [
            {
              points: [
                [0, 24],
                [24, 0],
              ],
              tone: 0,
            },
            {
              points: [
                [0, 24],
                [12, 0],
              ],
              tone: 1,
              dashed: true,
            },
            {
              points: [
                [0, 4],
                [24, 4],
              ],
              tone: 2,
            },
            {
              points: [
                [10, 0],
                [10, 14],
              ],
              tone: 2,
              dashed: true,
            },
          ],
          points: [
            { at: [10, 14], tone: 0 },
            { at: [10, 4], tone: 1 },
            { at: [20, 4], tone: 2 },
          ],
        },
        {
          xDomain: [0, 24],
          yDomain: [0, 24],
          legend: [
            p("Demand: 24 − Q", "Cầu: 24 − Q"),
            p("MR: 24 − 2Q", "MR: 24 − 2Q"),
            p("MC: 4", "MC: 4"),
          ],
        },
      ),
    ],
    caption: p(
      "The monopoly quantity is 10 and its price is 14. The benchmark quantity is 20 at a price of 4. The lost gains are between demand and MC over the interval from 10 to 20.",
      "Độc quyền bán 10 đơn vị với giá 14. Mốc so sánh bán 20 đơn vị ở giá 4. Phần lợi ích mất đi nằm giữa cầu và MC trong khoảng sản lượng từ 10 đến 20.",
    ),
  },
  "micro-chapter-monopoly-sequence": {
    kind: "flow",
    inline: true,
    target: {
      id: "microeconomics-monopoly-textbook-price-and-marginal-revenue-v1",
    },
    title: p(
      "Three steps: output, price, then profit",
      "Ba bước: sản lượng, giá, rồi lợi nhuận",
    ),
    steps: [
      node(
        p("Choose output", "Chọn sản lượng"),
        p(
          "Compare marginal revenue with marginal cost.",
          "So doanh thu cận biên với chi phí cận biên.",
        ),
      ),
      node(
        p("Read the feasible price", "Đọc mức giá bán được"),
        p(
          "At that output, move up to demand, not to MR.",
          "Từ mức sản lượng đã chọn, dóng lên đường cầu, không đọc trên MR.",
        ),
      ),
      node(
        p("Compute economic profit", "Tính lợi nhuận kinh tế"),
        p(
          "Subtract total economic cost from total revenue.",
          "Lấy tổng doanh thu trừ tổng chi phí kinh tế.",
        ),
      ),
    ],
    caption: p(
      "The three steps use different curves. A price above MC does not imply positive profit.",
      "Ba bước dùng các đường khác nhau. Giá trên MC không có nghĩa là có lãi.",
    ),
  },
} satisfies Record<string, ReadingFigure>;
