import {
  p,
  panel,
  value,
  type FigureText,
  type ReadingFigure,
} from "../lesson-figures/model";

type Matrix = Extract<ReadingFigure, { kind: "matrix" }>;
export const chapterTable = (
  id: string,
  title: FigureText,
  corner: FigureText,
  columns: Matrix["columns"],
  rows: Matrix["rows"],
  caption: FigureText,
): Matrix => ({
  kind: "matrix",
  inline: true,
  target: { id: `microeconomics-${id}` },
  title,
  corner,
  columns,
  rows,
  caption,
});
const numbers = ([label, ...cells]: string[]) => ({
  label: value(label!),
  cells: cells.map(value),
});

export const productionCostFigures = {
  "micro-chapter-product-table": chapterTable(
    "production-textbook-product-measures-v1",
    p(
      "Product per shift with equipment fixed",
      "Sản phẩm mỗi ca khi thiết bị giữ nguyên",
    ),
    p("Workers", "Lao động"),
    [p("Total", "Tổng"), p("Average", "Bình quân"), p("Marginal", "Cận biên")],
    [
      ["0", "0", "–", "–"],
      ["1", "7", "7", "7"],
      ["2", "16", "8", "9"],
      ["3", "24", "8", "8"],
      ["4", "28", "7", "4"],
      ["5", "30", "6", "2"],
    ].map(numbers),
    p(
      "Output is in units per shift; average and marginal columns are output units per worker. The third adds eight and keeps the average unchanged.",
      "Tổng tính bằng số sản phẩm mỗi ca; hai cột sau tính bằng sản phẩm trên mỗi lao động. Người thứ ba làm thêm 8 sản phẩm, đúng bằng mức bình quân cũ.",
    ),
  ),
  "micro-chapter-production-horizons": chapterTable(
    "production-textbook-short-and-long-run-v1",
    p(
      "Changing one input is not the same as doubling scale",
      "Thay một đầu vào khác với tăng gấp đôi quy mô",
    ),
    p("Comparison", "Phép so sánh"),
    [
      p("Workers", "Lao động"),
      p("Machines", "Máy"),
      p("Output per shift", "Sản phẩm mỗi ca"),
    ],
    [
      {
        label: p("Starting inputs", "Đầu vào ban đầu"),
        cells: [value("2"), value("1"), value("20")],
      },
      {
        label: p("Labor only", "Chỉ đổi lao động"),
        cells: [value("4"), value("1"), value("30")],
      },
      {
        label: p("Double both", "Cả hai gấp đôi"),
        cells: [value("4"), value("2"), value("40")],
      },
    ],
    p(
      "Only the last row compared with the first identifies constant returns over the stated change. The middle row varies labor at fixed capital.",
      "Chỉ so dòng cuối với dòng đầu mới cho thấy hiệu suất không đổi trong phép tăng này. Dòng giữa chỉ thay lao động khi vốn cố định.",
    ),
  ),
  "micro-chapter-cost-classification": chapterTable(
    "costs-textbook-avoidable-vs-sunk-v1",
    p(
      "Costs for an opening decision next month",
      "Chi phí khi quyết định có mở cửa tháng tới",
    ),
    p("Item", "Khoản chi phí"),
    [
      p("What kind?", "Phân loại"),
      p("Depends on opening?", "Mở cửa có làm khoản này đổi?"),
    ],
    [
      {
        label: p(
          "Nonrefundable design fee already paid",
          "Phí thiết kế đã trả, không hoàn lại",
        ),
        cells: [
          p("Explicit, sunk", "Hiện, chìm"),
          p("No, already incurred", "Không, đã phát sinh"),
        ],
      },
      {
        label: p(
          "Next month’s fee, cancellable now",
          "Phí tháng tới còn hủy được",
        ),
        cells: [
          p("Explicit, fixed", "Hiện, cố định"),
          p("Yes, if closed and cancelled", "Có, nếu nghỉ và hủy"),
        ],
      },
      {
        label: p("Supplies used per unit", "Vật tư dùng cho mỗi sản phẩm"),
        cells: [
          p("Explicit, variable", "Hiện, biến đổi"),
          p("Yes, more units use more inputs", "Có, làm thêm tốn thêm"),
        ],
      },
      {
        label: p(
          "Rent forgone on owned space",
          "Tiền cho thuê phải bỏ khi tự dùng mặt bằng",
        ),
        cells: [
          p("Implicit", "Ẩn"),
          p("Yes, if a tenant is available", "Có, nếu có khách thuê khả thi"),
        ],
      },
    ],
    p(
      "A fixed cost can be avoidable. An implicit cost can be relevant without an invoice. State the decision date before classifying either.",
      "Khoản cố định vẫn có thể tránh được. Chi phí ẩn vẫn có ý nghĩa dù không có hóa đơn. Hãy xác định thời điểm ra quyết định trước khi phân loại.",
    ),
  ),
  "micro-chapter-cost-curve": {
    kind: "plots",
    inline: true,
    target: { id: "microeconomics-costs-textbook-cost-curves-and-scale-v1" },
    title: p(
      "Marginal cost crosses average total cost at its minimum",
      "Chi phí cận biên cắt chi phí bình quân tại điểm thấp nhất",
    ),
    panels: [
      panel(
        [
          p("Output (units)", "Sản lượng (đơn vị)"),
          p(
            "Cost (money units per unit)",
            "Chi phí (đơn vị tiền mỗi sản phẩm)",
          ),
        ],
        {
          lines: [
            (q: number) => 16 / q + 4 + q,
            (q: number) => 4 + q,
            (q: number) => 4 + 2 * q,
          ].map((f, tone) => ({
            tone,
            dashed: tone === 1,
            points: Array.from({ length: 29 }, (_, i) => {
              const q = 1 + i / 4;
              return [q, f(q)] as const;
            }),
          })),
          points: [{ at: [4, 12], tone: 2 }],
        },
        {
          xDomain: [1, 8],
          yDomain: [0, 22],
          legend: [p("ATC", "ATC"), p("AVC", "AVC"), p("MC", "MC")],
        },
      ),
    ],
    caption: p(
      "At Q = 4, ATC equals MC at 12. The vertical difference between ATC and AVC is fixed cost per unit, 16/Q. The diagram holds plant scale fixed.",
      "Tại Q = 4, ATC bằng MC và cùng bằng 12. Chênh lệch giữa ATC và AVC theo chiều đứng là chi phí cố định mỗi sản phẩm, 16/Q. Hình giữ nguyên quy mô xưởng.",
    ),
  },
} satisfies Record<string, ReadingFigure>;
