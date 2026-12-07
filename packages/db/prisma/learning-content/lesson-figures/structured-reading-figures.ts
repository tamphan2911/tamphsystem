import { node, p, panel, value, type ReadingFigure } from "./model";

export const structuredReadingFigures = {
  "macro-demand-shift-crossing": {
    kind: "plots",
    target: { id: "macroeconomics-1-overview-aggregate-curves" },
    title: p(
      "A demand shift moves the intersection along short-run supply",
      "Tổng cầu dịch chuyển làm giao điểm di chuyển dọc tổng cung ngắn hạn",
    ),
    caption: p(
      "The two demand schedules have the same slope. Read the two crossings with the unchanged supply line: real output rises from 100 to 120 and the price level from 100 to 110.",
      "Hai đường cầu có cùng độ dốc. Đọc giao điểm với đường cung không đổi: sản lượng thực tăng từ 100 lên 120 và mức giá từ 100 lên 110.",
    ),
    panels: [
      panel(
        [
          p("Real output Y", "Sản lượng thực Y"),
          p("Price level P", "Mức giá P"),
        ],
        {
          lines: [
            {
              points: [
                [60, 120],
                [160, 70],
              ],
              tone: 0,
            },
            {
              points: [
                [60, 140],
                [160, 90],
              ],
              tone: 1,
              dashed: true,
            },
            {
              points: [
                [60, 80],
                [160, 130],
              ],
              tone: 2,
            },
          ],
          points: [
            { at: [100, 100], tone: 0 },
            { at: [120, 110], tone: 1 },
          ],
        },
        {
          xDomain: [60, 160],
          yDomain: [60, 150],
          legend: [
            p("Original demand", "Cầu ban đầu"),
            p("Higher demand", "Cầu tăng"),
            p("Short-run supply", "Cung ngắn hạn"),
          ],
        },
      ),
    ],
  },
  "micro-monopoly-quantity-price": {
    kind: "plots",
    target: { id: "microeconomics-monopoly-optimal-price" },
    title: p(
      "Use two curves for two decisions",
      "Dùng hai đường cho hai quyết định",
    ),
    caption: p(
      "The marginal revenue curve meets marginal cost at quantity 16. Move vertically to demand at the same quantity to read price 24, not 8.",
      "Đường doanh thu cận biên cắt chi phí cận biên ở lượng 16. Đi thẳng lên đường cầu tại cùng lượng để đọc giá 24, không phải 8.",
    ),
    panels: [
      panel(
        [
          p("Quantity", "Sản lượng"),
          p("Monetary units per unit sold", "Đơn vị tiền mỗi đơn vị bán"),
        ],
        {
          lines: [
            {
              points: [
                [0, 40],
                [24, 16],
              ],
              tone: 0,
            },
            {
              points: [
                [0, 40],
                [20, 0],
              ],
              tone: 1,
              dashed: true,
            },
            {
              points: [
                [0, 8],
                [24, 8],
              ],
              tone: 2,
            },
            {
              points: [
                [16, 8],
                [16, 24],
              ],
              tone: 0,
              dashed: true,
            },
          ],
          points: [
            { at: [16, 8], tone: 1 },
            { at: [16, 24], tone: 0 },
          ],
        },
        {
          xDomain: [0, 24],
          yDomain: [0, 44],
          xTicks: [0, 8, 16, 24].map((n) => [n, value(String(n))] as const),
          yTicks: [0, 8, 16, 24, 32, 40].map(
            (n) => [n, value(String(n))] as const,
          ),
          legend: [
            p("Demand", "Cầu"),
            p("Marginal revenue", "Doanh thu cận biên"),
            p("Marginal cost", "Chi phí cận biên"),
          ],
        },
      ),
    ],
  },
  "macro-bank-origination": {
    kind: "matrix",
    target: { id: "macroeconomics-1-money-banks" },
    title: p(
      "A new loan changes both sides of the balance sheet",
      "Khoản vay mới làm đổi cả hai bên bảng cân đối",
    ),
    caption: p(
      "This shows changes at origination, before the borrower pays anyone. A transfer to another bank would be a separate transaction involving reserves.",
      "Bảng thể hiện thay đổi khi khởi tạo, trước khi người vay chi trả. Chuyển tiền sang ngân hàng khác là giao dịch riêng có liên quan đến dự trữ.",
    ),
    corner: p("Bank account", "Khoản mục của ngân hàng"),
    columns: [p("Category", "Phân loại"), p("Change", "Thay đổi")],
    rows: [
      {
        label: p("Loan", "Khoản vay"),
        cells: [p("Asset", "Tài sản"), value("+80")],
      },
      {
        label: p("Borrower’s deposit", "Tiền gửi người vay"),
        cells: [p("Liability", "Nợ phải trả"), value("+80")],
      },
      {
        label: p("Equity at origination", "Vốn chủ khi khởi tạo"),
        cells: [p("Equity", "Vốn chủ"), value("0")],
        tone: "result",
      },
    ],
  },
  "research-balance-distribution": {
    kind: "plots",
    target: { id: "research-methods-finance-banking-analysis-summarize" },
    title: p(
      "Four balances are below 6 million; one is 86 million",
      "Bốn số dư dưới 6 triệu; một số dư 86 triệu",
    ),
    caption: p(
      "Each point is one account. The median is 4 million VND; the mean of 20 million falls away from the cluster. The point at 86 million is a reason to verify the record, not to delete it.",
      "Mỗi chấm là một tài khoản. Trung vị là 4 triệu đồng; trung bình 20 triệu nằm xa cụm. Điểm 86 triệu là lý do kiểm tra bản ghi, không phải để xóa.",
    ),
    panels: [
      panel(
        [
          p("Account (ordered by balance)", "Tài khoản (xếp theo số dư)"),
          p("Balance (million VND)", "Số dư (triệu đồng)"),
        ],
        {
          points: [2, 3, 4, 5, 86].map((y, i) => ({
            at: [i + 1, y] as const,
            tone: 0,
          })),
          lines: [
            {
              points: [
                [0.5, 20],
                [5.5, 20],
              ],
              tone: 1,
              dashed: true,
            },
            {
              points: [
                [0.5, 4],
                [5.5, 4],
              ],
              tone: 2,
              dashed: true,
            },
          ],
        },
        {
          xDomain: [0.5, 5.5],
          yDomain: [0, 90],
          xTicks: [1, 2, 3, 4, 5].map((x) => [x, value(String(x))] as const),
          yTicks: [0, 20, 40, 60, 80].map(
            (y) => [y, value(String(y))] as const,
          ),
          legend: [
            p("Account balance", "Số dư tài khoản"),
            p("Mean (20)", "Trung bình (20)"),
            p("Median (4)", "Trung vị (4)"),
          ],
        },
        undefined,
        "dot-strip",
      ),
    ],
  },
  "mining-account-month-join": {
    kind: "flow",
    target: { id: "data-mining-workflow-grain-concept" },
    title: p(
      "Aggregate debits before joining to monthly limits",
      "Tổng hợp ghi nợ trước khi nối hạn mức tháng",
    ),
    caption: p(
      "The target is one row per account and month. A direct join repeats the monthly limit once for each debit; aggregation preserves the intended grain.",
      "Đích là một dòng cho mỗi tài khoản-tháng. Nối trực tiếp lặp hạn mức theo từng khoản ghi nợ; tổng hợp giữ đúng mức chi tiết.",
    ),
    steps: [
      node(
        p("Debit records", "Bản ghi ghi nợ"),
        p(
          "Three April rows for one account",
          "Ba dòng tháng Tư của một tài khoản",
        ),
      ),
      node(
        p("Group by both keys", "Nhóm theo cả hai khóa"),
        p(
          "Account + month → one debit total",
          "Tài khoản + tháng → một tổng ghi nợ",
        ),
      ),
      node(
        p("Join monthly table", "Nối bảng tháng"),
        p("One limit and one debit total", "Một hạn mức và một tổng ghi nợ"),
      ),
    ],
  },
} satisfies Record<string, ReadingFigure>;
