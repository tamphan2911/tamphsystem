import {
  node,
  p,
  panel,
  value,
  type ReadingFigure,
} from "../lesson-figures/model";
import { microOpeningPlans } from "./section-openings";
import { microOpeningId } from "./section-opening-model";

const comparisons = Object.fromEntries(
  Object.entries(microOpeningPlans).map(
    ([key, plan]): [string, ReadingFigure] => {
      const target = { id: microOpeningId(key) };
      if (key === "monopoly" || key === "review")
        return [
          `micro-opening-${key}`,
          {
            kind: "flow",
            inline: true,
            target,
            title:
              key === "monopoly"
                ? p(
                    "From quantity to price and welfare",
                    "Từ sản lượng đến giá và phúc lợi",
                  )
                : p(
                    "Three layers of a policy comparison",
                    "Ba lớp phân tích khi so chính sách",
                  ),
            steps: plan.comparison.map(([title, question]) =>
              node(title, question),
            ),
            caption:
              key === "monopoly"
                ? p(
                    "Quantity and price come from different curves; the efficiency benchmark is a separate comparison.",
                    "Sản lượng và giá được tìm từ hai đường khác nhau; mốc hiệu quả cần phép so riêng.",
                  )
                : p(
                    "Use the same baseline in every step. A prediction on its own does not say who should bear the cost.",
                    "Dùng cùng một mốc ở cả ba bước. Dự đoán kết quả chưa cho biết ai nên chịu chi phí.",
                  ),
          },
        ];
      return [
        `micro-opening-${key}`,
        {
          kind: "matrix",
          inline: true,
          target,
          title: p("Distinctions to keep in view", "Những điểm cần phân biệt"),
          corner: p("Concept or decision", "Khái niệm hoặc quyết định"),
          columns: [
            p("How to use or recognize it", "Cách dùng hoặc nhận biết"),
          ],
          rows: plan.comparison.map(([label, detail]) => ({
            label,
            cells: [detail],
          })),
          caption: p(
            "Read each row as a separate comparison before applying it to the example.",
            "Đọc mỗi dòng như một phép so sánh riêng trước khi áp dụng vào ví dụ.",
          ),
        },
      ];
    },
  ),
);

export const microOpeningFigures = {
  ...comparisons,
  "micro-opening-example-markets": {
    kind: "plots",
    inline: true,
    target: { id: microOpeningId("markets") },
    title: p(
      "Read the shortage at the legal ceiling",
      "Đọc mức thiếu hụt tại giá trần",
    ),
    panels: [
      panel(
        [
          p("Quantity (units per afternoon)", "Lượng (đơn vị mỗi buổi chiều)"),
          p("Price (thousand VND per unit)", "Giá (nghìn đồng mỗi đơn vị)"),
        ],
        {
          lines: [
            {
              points: [
                [30, 30],
                [80, 10],
              ],
              tone: 0,
            },
            {
              points: [
                [30, 10],
                [80, 30],
              ],
              tone: 1,
            },
            {
              points: [
                [30, 16],
                [80, 16],
              ],
              tone: 2,
              dashed: true,
            },
          ],
          points: [
            { at: [55, 20], tone: 0 },
            { at: [45, 16], tone: 1 },
            { at: [65, 16], tone: 0 },
          ],
        },
        {
          xDomain: [30, 80],
          yDomain: [8, 32],
          xTicks: [30, 45, 55, 65, 80].map((q) => [q, value(String(q))]),
          yTicks: [8, 16, 20, 24, 32].map((p) => [p, value(String(p))]),
          legend: [
            p("Demand", "Cầu"),
            p("Supply", "Cung"),
            p("Price ceiling", "Giá trần"),
          ],
        },
      ),
    ],
    caption: p(
      "At the ceiling, the distance from 45 to 65 is the shortage; 55 is the quantity at the unrestricted equilibrium, not under the ceiling.",
      "Tại giá trần, khoảng từ 45 đến 65 là lượng thiếu hụt. Mức 55 là sản lượng cân bằng khi chưa áp giá trần.",
    ),
  },
  "micro-opening-example-consumer": {
    kind: "plots",
    inline: true,
    target: { id: microOpeningId("consumer") },
    title: p(
      "Lowering one price pivots the budget line",
      "Giảm giá một hàng làm đường ngân sách xoay",
    ),
    panels: [
      panel(
        [p("Meals", "Suất ăn"), p("Trips", "Lượt đi")],
        {
          lines: [
            {
              points: [
                [0, 8],
                [4, 0],
              ],
              tone: 0,
              dashed: true,
            },
            {
              points: [
                [0, 8],
                [6, 0],
              ],
              tone: 1,
            },
          ],
          points: [
            { at: [0, 8], tone: 0 },
            { at: [4, 0], tone: 0 },
            { at: [6, 0], tone: 1 },
          ],
        },
        {
          xDomain: [0, 7],
          yDomain: [0, 9],
          xTicks: [0, 2, 4, 6].map((q) => [q, value(String(q))]),
          yTicks: [0, 2, 4, 6, 8].map((q) => [q, value(String(q))]),
          legend: [
            p("Meal price: 30,000 VND", "Giá suất ăn: 30.000 đồng"),
            p("Meal price: 20,000 VND", "Giá suất ăn: 20.000 đồng"),
          ],
        },
      ),
    ],
    caption: p(
      "The trip intercept is unchanged because neither the budget nor the trip price changed. The new line shows spending possibilities, not the chosen bundle.",
      "Giao điểm trên trục lượt đi giữ nguyên vì ngân sách và giá mỗi lượt không đổi. Đường mới biểu diễn các khả năng chi tiêu, không phải giỏ được chọn.",
    ),
  },
} satisfies Record<string, ReadingFigure>;
