import { p, panel, type ReadingFigure } from "../lesson-figures/model";
import { couponPrice } from "./vietnam-data";

const target = (session: string) => ({ id: "securities-analysis-" + session });
const year = p("Year", "Năm");
const percent = (en: string, vi: string) => p(en + " (%)", vi + " (%)");
const points = (
  values: readonly number[],
  x: (index: number) => number = (i) => i,
) => values.map((v, i) => [x(i), v] as const);
const cagr = (x: number) => x / 100;
const tick = (en: string, vi = en) => p(en, vi);
const dcf = (wacc: number, g: number) => {
  const flows = [7, 7.7, 8.47];
  return (
    flows.reduce((value, flow, i) => value + flow / (1 + wacc) ** (i + 1), 0) +
    (flows[2]! * (1 + g)) / (wacc - g) / (1 + wacc) ** 3
  );
};
const display = (x: number) => p(x.toFixed(2), x.toFixed(2).replace(".", ","));
const durationAtPar =
  0.05 *
    Array.from({ length: 5 }, (_, i) => (i + 1) / 1.05 ** (i + 1)).reduce(
      (sum, n) => sum + n,
      0,
    ) +
  5 / 1.05 ** 5;

export const securitiesValuationFigures = {
  "securities-match-claim-model": {
    kind: "matrix",
    inline: true,
    target: target("valuation-foundations-textbook-model-choice-v1"),
    title: p(
      "Match the model to the claim being valued",
      "Chọn mô hình theo quyền đang định giá",
    ),
    caption: p(
      "The methods are alternatives, not sequential steps. FCFF gives operating value; common equity requires a bridge. A multiple uses a peer comparison instead of discounting cash flows directly.",
      "Các mô hình là những lựa chọn, không phải các bước nối tiếp. FCFF cho giá trị hoạt động; muốn ra vốn cổ phần phổ thông phải đối chiếu các khoản liên quan. Phương pháp hệ số dựa vào so sánh thay vì chiết khấu trực tiếp dòng tiền.",
    ),
    corner: p("Model", "Mô hình"),
    columns: [
      p("Input", "Đầu vào"),
      p("Discount rate or benchmark", "Tỷ suất hoặc chuẩn so sánh"),
      p("Output", "Đầu ra"),
    ],
    rows: [
      {
        label: p("DDM", "DDM"),
        cells: [
          p("Dividends", "Cổ tức"),
          p("Cost of equity", "Chi phí vốn chủ"),
          p("Equity", "Vốn cổ phần"),
        ],
      },
      {
        label: p("FCFE", "FCFE"),
        cells: [
          p("Cash after financing flows", "Tiền sau dòng tài trợ"),
          p("Cost of equity", "Chi phí vốn chủ"),
          p("Equity", "Vốn cổ phần"),
        ],
      },
      {
        label: p("FCFF", "FCFF"),
        cells: [
          p(
            "Operating cash after reinvestment",
            "Tiền hoạt động sau tái đầu tư",
          ),
          p("WACC", "WACC"),
          p("Operating value", "Giá trị hoạt động"),
        ],
      },
      {
        label: p("P/E", "P/E"),
        cells: [
          p("Comparable earnings per share", "EPS trên cùng cơ sở"),
          p("Peer multiple", "Hệ số của nhóm so sánh"),
          p("Value per share", "Giá trị mỗi cổ phiếu"),
        ],
      },
    ],
  },
  "securities-two-stage-dividends": {
    kind: "plots",
    inline: true,
    target: target("dividends-textbook-multistage-v1"),
    title: p(
      "A two-stage dividend model puts terminal value at year 3",
      "Chiết khấu cổ tức hai giai đoạn: đặt giá trị cuối tại năm 3",
    ),
    caption: p(
      "Illustration: at 10% required return and 4% stable growth, the first stable dividend is 3.50 × 1.04 = 3.64. Its whole stream contributes 3.64/(0.10−0.04) = 60.67 at year 3. Discount that amount three years; do not also add year 4 separately.",
      "Minh họa: tỷ suất yêu cầu 10%, tăng trưởng ổn định 4%. Cổ tức đầu giai đoạn ổn định là 3,50 × 1,04 = 3,64. Giá trị cả dòng tại cuối năm 3 là 3,64/(0,10−0,04) = 60,67. Chiết khấu về trước ba năm; không cộng riêng cổ tức năm 4 lần nữa.",
    ),
    panels: [
      panel(
        [
          year,
          p("Dividend (thousand VND/share)", "Cổ tức (nghìn đồng/cổ phiếu)"),
        ],
        {
          rects: [
            [0.73, 1.27, 0, 2.5, 0],
            [1.73, 2.27, 0, 3, 0],
            [2.73, 3.27, 0, 3.5, 0],
            [3.73, 4.27, 0, 3.64, 1],
          ],
        },
        {
          xTicks: [1, 2, 3, 4].map((i) => [i, tick(String(i))] as const),
          legend: [
            p("Explicit dividends", "Cổ tức dự báo chi tiết"),
            p("First stable dividend", "Cổ tức đầu giai đoạn ổn định"),
          ],
        },
        undefined,
        "bar-chart",
      ),
    ],
  },
  "securities-equity-bridge-chart": {
    kind: "plots",
    inline: true,
    target: target("cash-flows-textbook-equity-value-bridge-v1"),
    title: p(
      "From operating value to common equity",
      "Từ giá trị hoạt động đến vốn cổ phần phổ thông",
    ),
    caption: p(
      "Illustrative VND billions: 500 + 20 − 130 − 15 = 375. The 20 is excess cash only, and 15 represents a separate noncontrolling interest assumed included in operating value. Reconcile the claim perimeter before adjusting.",
      "Số minh họa, tỷ đồng: 500 + 20 − 130 − 15 = 375. Khoản 20 chỉ gồm tiền dư; 15 là lợi ích không kiểm soát, giả định đã nằm trong giá trị hoạt động. Kiểm tra phạm vi quyền lợi trước khi điều chỉnh.",
    ),
    panels: [
      panel(
        [p("Value bridge", "Các khoản đối chiếu"), p("VND billion", "Tỷ đồng")],
        {
          rects: [
            [-0.32, 0.32, 0, 500, 0],
            [0.68, 1.32, 500, 520, 0],
            [1.68, 2.32, 390, 520, 1],
            [2.68, 3.32, 375, 390, 1],
            [3.68, 4.32, 0, 375, 2],
          ],
        },
        {
          xTicks: [
            [0, p("Operating", "Hoạt động")],
            [1, p("Excess cash", "Tiền dư")],
            [2, p("Debt", "Nợ")],
            [3, p("Minorities", "CĐ không KS")],
            [4, p("Equity", "Vốn cổ phần")],
          ],
        },
        undefined,
        "waterfall",
      ),
    ],
  },
  "securities-fcff-sensitivity-grid": {
    kind: "matrix",
    inline: true,
    target: target("comparative-valuation-fpt-valuation-workshop"),
    title: p(
      "FCFF: change one assumption at a time",
      "FCFF: thử thay đổi từng giả định",
    ),
    caption: p(
      "Operating value in VND trillions from the lesson's illustrative forecast, not a price per share. Compare down a column for WACC or across a row for growth. All cells keep the explicit forecasts fixed; that is a mechanical sensitivity, not a full reinvestment scenario.",
      "Giá trị hoạt động tính bằng nghìn tỷ đồng theo dự báo minh họa, không phải giá một cổ phiếu. So dọc cột để thấy tác động của WACC, so ngang hàng để thấy tác động của tăng trưởng. Dự báo chi tiết giữ nguyên ở mọi ô; đây là độ nhạy cơ học, không phải kịch bản có tính lại tái đầu tư.",
    ),
    corner: p("WACC", "WACC"),
    columns: [tick("g = 3%"), tick("g = 4%"), tick("g = 5%")],
    rows: [10, 11, 12].map((w) => ({
      label: tick(w + "%"),
      cells: [3, 4, 5].map((g) => display(dcf(cagr(w), cagr(g)))),
    })),
    highlightColumn: 1,
  },
  "securities-multiple-range": {
    kind: "plots",
    inline: true,
    target: target("comparative-valuation-textbook-equity-multiples-v1"),
    title: p(
      "A P/E range is conditional on the earnings basis",
      "Khoảng P/E phụ thuộc vào cơ sở lợi nhuận",
    ),
    caption: p(
      "Illustration with 5,000 VND forward EPS. A 16× P/E yields 80,000 VND per share, whereas 20× yields 100,000. Use the same accounting adjustments and forecast period across peers; the plot is not observed Vietnam peer data.",
      "Minh họa EPS dự phóng 5.000 đồng. P/E 16 lần cho 80.000 đồng/cổ phiếu, còn 20 lần cho 100.000. Dùng cùng kỳ dự báo và cách điều chỉnh kế toán cho nhóm so sánh. Đây không phải dữ liệu quan sát của các mã Việt Nam.",
    ),
    panels: [
      panel(
        [
          p("Illustrative forward P/E (times)", "P/E dự phóng minh họa (lần)"),
          p("Value (thousand VND/share)", "Giá trị (nghìn đồng/cổ phiếu)"),
        ],
        {
          lines: [
            {
              points: points([70, 80, 90, 100, 110], (i) => 14 + i * 2),
              tone: 0,
            },
          ],
        },
        {
          xTicks: [14, 16, 18, 20, 22].map(
            (n) => [n, tick(String(n))] as const,
          ),
        },
      ),
    ],
  },
  "securities-bond-pv-bars": {
    kind: "plots",
    inline: true,
    target: target("bond-pricing-textbook-price-yield-v1"),
    title: p(
      "Coupon cash flows are not their present values",
      "Dòng tiền trái phiếu và giá trị hiện tại khác nhau",
    ),
    caption: p(
      "Illustrative 3-year bond: 5 coupon per 100 face. At 6% yield, the price is about 97.33. Most value lies in the principal-heavy last payment; each dated cash flow is discounted from its own year.",
      "Trái phiếu minh họa 3 năm trả lãi 5 trên mệnh giá 100. Ở lợi suất 6%, giá khoảng 97,33. Phần lớn giá trị nằm ở khoản cuối có gốc; từng khoản được chiết khấu từ đúng năm của nó.",
    ),
    panels: [
      panel(
        [year, p("Amount per 100 face", "Số tiền trên mệnh giá 100")],
        {
          rects: [5, 5, 105].flatMap((v, i) => [
            [i + 0.67, i + 0.96, 0, v, 0] as const,
            [i + 1.04, i + 1.33, 0, v / 1.06 ** (i + 1), 1] as const,
          ]),
        },
        {
          xTicks: [1, 2, 3].map((i) => [i, tick(String(i))] as const),
          legend: [
            p("Contract cash flow", "Dòng tiền theo hợp đồng"),
            p("Present value", "Giá trị hiện tại"),
          ],
        },
        undefined,
        "bar-chart",
      ),
    ],
  },
  "securities-bond-duration-tangent": {
    kind: "plots",
    inline: true,
    target: target("bond-risk-textbook-convexity-v1"),
    title: p(
      "Exact bond price versus the duration approximation",
      "Giá trái phiếu chính xác so với xấp xỉ duration",
    ),
    caption: p(
      "For a 5-year bond with a 5% annual coupon, the lines touch at the starting 5% yield. Duration approximates the local slope. With a larger yield move the gap becomes visible; this positive convexity picture assumes fixed cash flows and no embedded options.",
      "Với trái phiếu 5 năm trả lãi 5%/năm, hai đường tiếp xúc ở lợi suất gốc 5%. Duration xấp xỉ độ dốc tại đó. Khi lợi suất dịch xa hơn, hai kết quả tách rõ. Độ lồi dương ở đây giả định dòng tiền cố định, không có quyền chọn kèm theo.",
    ),
    panels: [
      panel(
        [
          percent("Yield", "Lợi suất"),
          p("Price per 100 face", "Giá trên mệnh giá 100"),
        ],
        {
          lines: [0, 1].map((tone) => ({
            tone,
            dashed: tone === 1,
            points: Array.from({ length: 25 }, (_, i) => {
              const x = 2 + i / 4;
              return [
                x,
                tone === 0
                  ? couponPrice(cagr(x), 5, 5)
                  : 100 * (1 - (durationAtPar / 1.05) * (cagr(x) - 0.05)),
              ] as const;
            }),
          })),
        },
        {
          legend: [
            p("Exact price", "Giá chính xác"),
            p("Duration line", "Đường duration"),
          ],
        },
      ),
    ],
  },
} satisfies Record<string, ReadingFigure>;

export const securitiesValuationFigureBySession = new Map(
  Object.entries(securitiesValuationFigures).map(([key, figure]) => [
    figure.target.id,
    key,
  ]),
);
