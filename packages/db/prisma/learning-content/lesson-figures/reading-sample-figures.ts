import { p, panel, value, type ReadingFigure } from "./model";

const ticks = (values: readonly number[]) =>
  values.map((n) => [n, value(String(n))] as const);

export const readingSampleFigures = {
  "micro-ppf-tradeoff": {
    kind: "plots",
    target: { id: "microeconomics-foundations-ppf" },
    before: p("## Read the trade-off", "## Đọc sự đánh đổi"),
    title: p(
      "The same land and labor can produce different mixes",
      "Cùng đất và lao động có thể tạo ra các phối hợp khác nhau",
    ),
    caption: p(
      "Read rice across and vegetables up. The frontier passes through (0, 30), (10, 25), (20, 15), and (30, 0). The hollow point at (10, 10) is below the frontier; the diamond at (20, 25) is above it. The quantities are illustrative, not farm data.",
      "Đọc số bao gạo theo chiều ngang và số giỏ rau theo chiều dọc. Đường giới hạn đi qua (0; 30), (10; 25), (20; 15) và (30; 0). Chấm rỗng tại (10; 10) nằm dưới đường; hình thoi tại (20; 25) nằm phía trên. Sản lượng chỉ để minh họa, không phải dữ liệu thực tế.",
    ),
    panels: [
      panel(
        [
          p("Rice (bags per season)", "Gạo (bao mỗi vụ)"),
          p("Vegetables (baskets per season)", "Rau (giỏ mỗi vụ)"),
        ],
        {
          lines: [
            {
              points: [
                [0, 30],
                [10, 25],
                [20, 15],
                [30, 0],
              ],
              tone: 0,
            },
            {
              points: [
                [10, 25],
                [20, 25],
                [20, 15],
              ],
              tone: 2,
              dashed: true,
            },
          ],
          points: [
            { at: [0, 30], tone: 0 },
            { at: [10, 25], tone: 0 },
            { at: [20, 15], tone: 0 },
            { at: [30, 0], tone: 0 },
            { at: [20, 25], tone: 1 },
            { at: [10, 10], tone: 2 },
          ],
        },
        {
          xDomain: [0, 34],
          yDomain: [0, 34],
          xTicks: ticks([0, 10, 20, 30]),
          yTicks: ticks([0, 10, 15, 25, 30]),
          legend: [
            p("Frontier", "Đường giới hạn"),
            p("Outside", "Bên ngoài"),
            p("Inside", "Bên trong"),
          ],
          equalUnits: true,
        },
        undefined,
        "coordinate-diagram",
      ),
    ],
  },
  "macro-multiplier-crossings": {
    kind: "plots",
    target: { id: "macroeconomics-1-expenditure-multiplier" },
    before: p(
      "## What changes if households save more?",
      "## Nếu hộ gia đình tiết kiệm nhiều hơn thì sao?",
    ),
    title: p(
      "A 20-unit upward shift moves equilibrium output by 80",
      "Chi tiêu dịch lên 20 đơn vị, sản lượng cân bằng tăng 80",
    ),
    caption: p(
      "The graph zooms in on the two crossings. The planned-spending lines are parallel because the spending share stays at 0.75. The old line crosses E = Y at 400, and the new line crosses at 480. The vertical shift is 20; the horizontal change in equilibrium output is 80.",
      "Đồ thị phóng to vùng hai giao điểm. Hai đường chi tiêu dự kiến song song vì tỷ phần chi tiêu giữ ở mức 0,75. Đường cũ cắt E = Y tại 400, đường mới cắt tại 480. Độ dịch dọc là 20; thay đổi sản lượng cân bằng theo chiều ngang là 80.",
    ),
    panels: [
      panel(
        [
          p(
            "Real output Y (million ₫ per period)",
            "Sản lượng thực Y (triệu ₫ mỗi kỳ)",
          ),
          p(
            "Planned expenditure E (million ₫ per period)",
            "Chi tiêu dự kiến E (triệu ₫ mỗi kỳ)",
          ),
        ],
        {
          lines: [
            {
              points: [
                [320, 340],
                [520, 490],
              ],
              tone: 0,
            },
            {
              points: [
                [320, 360],
                [520, 510],
              ],
              tone: 1,
              dashed: true,
            },
            {
              points: [
                [320, 320],
                [520, 520],
              ],
              tone: 2,
            },
          ],
          points: [
            { at: [400, 400], tone: 0 },
            { at: [480, 480], tone: 1 },
          ],
        },
        {
          xDomain: [320, 520],
          yDomain: [320, 520],
          xTicks: ticks([320, 400, 480, 520]),
          yTicks: ticks([320, 400, 480, 520]),
          equalUnits: true,
          legend: [
            p("Before: E = 100 + 0.75Y", "Trước: E = 100 + 0,75Y"),
            p("After: E = 120 + 0.75Y", "Sau: E = 120 + 0,75Y"),
            p(
              "Equal spending and output: E = Y",
              "Chi tiêu bằng sản lượng: E = Y",
            ),
          ],
        },
      ),
    ],
  },
} satisfies Readonly<Record<string, ReadingFigure>>;
