export type Bilingual = readonly [string, string];
type Segment = readonly [label: Bilingual, intercept: number, slope: number];
type Point = readonly [number, number];
type Snapshot = {
  curves: readonly Segment[];
  paths?: readonly (readonly [label: Bilingual, points: readonly Point[]])[];
  vertical?: readonly [Bilingual, number];
  point?: Point;
  values: readonly (readonly [Bilingual, number])[];
};
export type EconomicsModel = {
  title: Bilingual;
  axes: readonly [Bilingual, Bilingual];
  range: readonly [number, number];
  control: Bilingual;
  slider: readonly [min: number, max: number, initial: number, step?: number];
  shadeFeasible?: boolean;
  referencePoints?: readonly { label: string; at: Point }[];
  sample: (value: number) => Snapshot;
};

const quantity = ["Quantity", "Số lượng"] as const;
const price = ["Price", "Giá"] as const;
const output = ["Real output (Y)", "Sản lượng thực (Y)"] as const;
const level = ["Price level (P)", "Mức giá (P)"] as const;
const interest = ["Interest rate (%)", "Lãi suất (%)"] as const;
const labor = ["Workers", "Số lao động"] as const;
const wage = ["Real wage", "Tiền lương thực"] as const;
const demand = ["Demand", "Cầu"] as const;
const supply = ["Supply", "Cung"] as const;
const spending = ["Planned expenditure", "Chi tiêu dự kiến"] as const;
const inflation = ["Inflation (%)", "Lạm phát (%)"] as const;

export const teachingBondPrice = (yieldPct: number) => {
  const r = yieldPct / 100;
  return 5 / (1 + r) + 5 / (1 + r) ** 2 + 105 / (1 + r) ** 3;
};

function lines(
  settings: Omit<EconomicsModel, "sample">,
  curves: (v: number) => readonly [Segment, Segment, ...Segment[]],
  labels: readonly [Bilingual, Bilingual] = settings.axes,
): EconomicsModel {
  return {
    ...settings,
    sample(v) {
      const series = curves(v);
      const [, a, b] = series[0];
      const [, c, d] = series[1];
      const x = (a - c) / (d - b);
      const y = c + d * x;
      return {
        curves: series,
        point: [x, y],
        values: [
          [labels[0], x],
          [labels[1], y],
        ],
      };
    },
  };
}

export const economicsModels = {
  frontier: {
    title: ["Production possibilities", "Khả năng sản xuất"],
    axes: [
      ["Bicycles", "Xe đạp"],
      ["Helmets", "Mũ bảo hiểm"],
    ],
    range: [60, 120],
    control: ["Bicycles produced", "Số xe đạp sản xuất"],
    slider: [0, 60, 20, 5],
    sample: (q) => ({
      curves: [[["Production frontier", "Đường giới hạn"], 120, -2]],
      point: [q, 120 - 2 * q],
      values: [[["Helmets remaining", "Số mũ còn sản xuất được"], 120 - 2 * q]],
    }),
  },
  market: lines(
    {
      title: ["Market equilibrium", "Cân bằng thị trường"],
      axes: [quantity, price],
      range: [120, 120],
      control: ["Demand intercept", "Tung độ gốc đường cầu"],
      slider: [60, 110, 80, 5],
    },
    (a) => [
      [demand, a, -0.5],
      [supply, 20, 0.5],
    ],
  ),
  budget: {
    title: ["Consumer budget line", "Đường ngân sách tiêu dùng"],
    axes: [
      ["Meals", "Bữa ăn"],
      ["Trips", "Chuyến đi"],
    ],
    range: [20, 40],
    control: ["Weekly budget", "Ngân sách tuần"],
    slider: [30, 80, 60, 10],
    sample: (budget) => ({
      curves: [[["Budget line", "Đường ngân sách"], budget / 2, -2]],
      values: [
        [["Maximum meals", "Số bữa ăn tối đa"], budget / 4],
        [["Maximum trips", "Số chuyến tối đa"], budget / 2],
      ],
    }),
  },
  "foundation-budget-income": {
    title: [
      "A larger budget shifts the line in parallel",
      "Tăng ngân sách làm đường dịch song song",
    ],
    axes: [
      ["Meals per week", "Suất ăn mỗi tuần"],
      ["Trips per week", "Lượt đi mỗi tuần"],
    ],
    range: [8, 24],
    control: ["Weekly budget (thousand VND)", "Ngân sách tuần (nghìn đồng)"],
    slider: [60, 240, 120, 30],
    shadeFeasible: true,
    referencePoints: [
      { label: "A", at: [2, 4] },
      { label: "B", at: [2, 6] },
      { label: "C", at: [3, 4] },
    ],
    sample: (budget) => ({
      curves: [[["Budget line", "Đường ngân sách"], budget / 10, -3]],
      values: [
        [["Maximum meals", "Số suất ăn tối đa"], budget / 30],
        [["Maximum trips", "Số lượt đi tối đa"], budget / 10],
        [
          [
            "Trips given up per extra meal",
            "Số lượt đi phải bớt để thêm một suất ăn",
          ],
          3,
        ],
      ],
    }),
  },
  "foundation-budget-price": {
    title: [
      "Changing the meal price pivots the line",
      "Đổi giá suất ăn làm đường ngân sách xoay",
    ],
    axes: [
      ["Meals per week", "Suất ăn mỗi tuần"],
      ["Trips per week", "Lượt đi mỗi tuần"],
    ],
    range: [8, 16],
    control: ["Price per meal (thousand VND)", "Giá mỗi suất ăn (nghìn đồng)"],
    slider: [15, 60, 30, 5],
    shadeFeasible: true,
    sample: (meal) => ({
      curves: [[["Budget line", "Đường ngân sách"], 12, -meal / 10]],
      values: [
        [["Maximum meals", "Số suất ăn tối đa"], 120 / meal],
        [["Maximum trips", "Số lượt đi tối đa"], 12],
        [
          [
            "Trips given up per extra meal",
            "Số lượt đi phải bớt để thêm một suất ăn",
          ],
          meal / 10,
        ],
      ],
    }),
  },
  "foundation-frontier-technology": {
    title: [
      "A productivity gain in one activity",
      "Năng suất tăng ở một hoạt động",
    ],
    axes: [
      ["Education sessions per week", "Buổi học mỗi tuần"],
      ["Health visits per week", "Lượt khám mỗi tuần"],
    ],
    range: [24, 24],
    control: [
      "Maximum education sessions with all staff assigned",
      "Số buổi học tối đa nếu dùng toàn bộ nhân lực",
    ],
    slider: [10, 24, 10, 2],
    sample: (education) => ({
      curves: [
        [
          ["Production frontier", "Đường giới hạn sản xuất"],
          20,
          -20 / education,
        ],
      ],
      point: [6, 20 - 120 / education],
      values: [
        [
          [
            "Maximum visits with no education sessions",
            "Số lượt khám tối đa nếu không tổ chức buổi học",
          ],
          20,
        ],
        [
          [
            "Maximum visits with six education sessions",
            "Số lượt khám tối đa khi tổ chức 6 buổi học",
          ],
          20 - 120 / education,
        ],
        [
          [
            "Visits given up per extra session",
            "Số lượt khám phải bớt để thêm một buổi học",
          ],
          20 / education,
        ],
      ],
    }),
  },
  "chapter-demand-shift": lines(
    {
      title: [
        "Shift demand while supply stays fixed",
        "Dịch đường cầu và giữ nguyên đường cung",
      ],
      axes: [
        ["Quantity (hundred meals per week)", "Lượng (trăm suất mỗi tuần)"],
        ["Price (thousand VND per meal)", "Giá (nghìn đồng mỗi suất)"],
      ],
      range: [48, 28],
      control: [
        "Demand parameter A in Qd = A − 2P",
        "Tham số cầu A trong Qd = A − 2P",
      ],
      slider: [32, 56, 40, 4],
    },
    (a) => [
      [demand, a / 2, -0.5],
      [supply, 2, 0.25],
    ],
    [
      ["Equilibrium quantity (hundreds)", "Lượng cân bằng (trăm suất)"],
      ["Equilibrium price (thousand VND)", "Giá cân bằng (nghìn đồng)"],
    ],
  ),
  "factor-market": lines(
    {
      title: ["Labor market", "Thị trường lao động"],
      axes: [labor, wage],
      range: [120, 120],
      control: ["Labor demand intercept", "Tung độ gốc cầu lao động"],
      slider: [60, 110, 80, 5],
    },
    (a) => [
      [["Labor demand", "Cầu lao động"], a, -0.5],
      [["Labor supply", "Cung lao động"], 20, 0.5],
    ],
  ),
  "chapter-price-taker": {
    title: [
      "Output and profit at the market price",
      "Sản lượng và lợi nhuận theo giá thị trường",
    ],
    axes: [
      ["Firm output (units)", "Sản lượng doanh nghiệp (đơn vị)"],
      ["Price or cost per unit", "Giá hoặc chi phí mỗi đơn vị"],
    ],
    range: [12, 15],
    control: ["Market price per unit", "Giá thị trường mỗi đơn vị"],
    slider: [1, 12, 5, 0.5],
    sample: (p) => {
      const q = Math.max(0, p - 2);
      const contribution = q * (p - 2) - q ** 2 / 2;
      return {
        curves: [
          [["Market price (P = MR)", "Giá thị trường (P = MR)"], p, 0],
          [["Marginal cost (MC)", "Chi phí cận biên (MC)"], 2, 1],
        ],
        point: [q, p],
        values: [
          [["Chosen output", "Sản lượng được chọn"], q],
          [
            ["Profit at chosen output", "Lợi nhuận tại sản lượng đã chọn"],
            contribution - 8,
          ],
          [["Profit if shut down", "Lợi nhuận nếu ngừng sản xuất"], -8],
        ],
      };
    },
  },
  monopoly: {
    title: ["Demand and marginal revenue", "Cầu và doanh thu cận biên"],
    axes: [quantity, price],
    range: [100, 100],
    control: ["Marginal cost", "Chi phí cận biên"],
    slider: [10, 70, 20, 5],
    sample: (mc) => {
      const q = (90 - mc) / 2;
      const p = 90 - q;
      return {
        curves: [
          [demand, 90, -1],
          [["Marginal revenue", "Doanh thu cận biên"], 90, -2],
          [["Marginal cost", "Chi phí cận biên"], mc, 0],
        ],
        point: [q, p],
        values: [
          [["Monopoly quantity", "Lượng độc quyền"], q],
          [["Monopoly price", "Giá độc quyền"], p],
          [["Competitive quantity", "Lượng cạnh tranh"], 90 - mc],
        ],
      };
    },
  },
  "firm-cost": lines(
    {
      title: ["Price-taking firm", "Doanh nghiệp chấp nhận giá"],
      axes: [quantity, price],
      range: [100, 80],
      control: ["Market price", "Giá thị trường"],
      slider: [20, 60, 40, 5],
    },
    (p) => [
      [["Price = marginal revenue", "Giá = doanh thu cận biên"], p, 0],
      [["Marginal cost", "Chi phí cận biên"], 10, 0.75],
    ],
    [["Best positive output", "Sản lượng dương tối ưu"], price],
  ),
  "ad-as": lines(
    {
      title: ["Aggregate demand shock", "Cú sốc tổng cầu"],
      axes: [output, level],
      range: [240, 200],
      control: ["Aggregate demand intercept", "Tung độ gốc tổng cầu"],
      slider: [115, 195, 155, 5],
    },
    (a) => [
      [["AD", "AD"], a, -0.4],
      [["SRAS", "SRAS"], 35, 0.4],
    ],
  ),
  "supply-shock": lines(
    {
      title: ["Short-run supply shock", "Cú sốc tổng cung ngắn hạn"],
      axes: [output, level],
      range: [240, 200],
      control: ["Unit cost pressure", "Áp lực chi phí đơn vị"],
      slider: [20, 75, 35, 5],
    },
    (a) => [
      [["AD", "AD"], 155, -0.4],
      [["SRAS", "SRAS"], a, 0.4],
    ],
  ),
  deflator: {
    title: ["Output valued at two prices", "Sản lượng định theo hai mức giá"],
    axes: [quantity, ["Value", "Giá trị"]],
    range: [100, 300],
    control: ["Current price per unit", "Giá hiện hành mỗi đơn vị"],
    slider: [1, 3, 2, 0.25],
    sample: (p) => ({
      curves: [
        [["Nominal value", "Giá trị danh nghĩa"], 0, p],
        [["Real value at base price 2", "Giá trị thực theo giá gốc 2"], 0, 2],
      ],
      point: [60, 60 * p],
      values: [
        [["Nominal output", "Sản lượng danh nghĩa"], 60 * p],
        [["Real output", "Sản lượng thực"], 120],
        [["Deflator", "Chỉ số giảm phát"], 50 * p],
      ],
    }),
  },
  "keynesian-cross": lines(
    {
      title: ["Keynesian cross", "Giao điểm Keynes"],
      axes: [output, spending],
      range: [800, 800],
      control: ["Autonomous spending", "Chi tiêu tự định"],
      slider: [60, 140, 100, 10],
    },
    (a) => [
      [spending, a, 0.75],
      [["45° line: E = Y", "Đường 45°: E = Y"], 0, 1],
    ],
  ),
  "fiscal-cross": lines(
    {
      title: [
        "Government purchases and equilibrium",
        "Chi tiêu chính phủ và cân bằng",
      ],
      axes: [output, spending],
      range: [800, 800],
      control: ["Government purchases (G)", "Chi mua của chính phủ (G)"],
      slider: [30, 100, 50, 10],
    },
    (g) => [
      [spending, 50 + g, 0.65],
      [["45° line: E = Y", "Đường 45°: E = Y"], 0, 1],
    ],
  ),
  "money-market": {
    title: ["Money market", "Thị trường tiền tệ"],
    axes: [["Real balances", "Số dư tiền thực"], interest],
    range: [200, 12],
    control: ["Real money supply", "Cung tiền thực"],
    slider: [60, 160, 100, 10],
    sample: (m) => ({
      curves: [[["Money demand", "Cầu tiền"], 10, -0.05]],
      vertical: [["Real money supply", "Cung tiền thực"], m],
      point: [m, 10 - 0.05 * m],
      values: [
        [["Real supply = demand", "Cung tiền thực = cầu tiền thực"], m],
        [interest, 10 - 0.05 * m],
      ],
    }),
  },
  "goods-market-is": {
    title: [
      "The IS curve: spending shifts goods-market equilibrium",
      "Đường IS: chi tiêu dịch chuyển cân bằng hàng hóa",
    ],
    axes: [output, interest],
    range: [400, 20],
    control: ["Change in autonomous expenditure", "Thay đổi chi tiêu tự định"],
    slider: [-20, 20, 0, 5],
    sample: (change) => ({
      curves: [
        [["Original IS", "IS ban đầu"], 16, -0.05],
        [["IS after the change", "IS sau thay đổi"], 16 + change / 5, -0.05],
      ],
      point: [240 + 4 * change, 4],
      values: [
        [["Interest rate held fixed (%)", "Lãi suất giữ cố định (%)"], 4],
        [
          ["New goods-market output", "Sản lượng cân bằng hàng hóa mới"],
          240 + 4 * change,
        ],
        [["Change in output", "Thay đổi sản lượng"], 4 * change],
      ],
    }),
  },
  "is-lm": lines(
    {
      title: ["IS–LM: fiscal expansion", "IS–LM: tài khóa mở rộng"],
      axes: [output, interest],
      range: [800, 20],
      control: ["Goods-market spending intercept", "Tung độ gốc chi tiêu"],
      slider: [10, 16, 12],
    },
    (a) => [
      [["IS", "IS"], a, -0.015],
      [["LM", "LM"], -2, 0.02],
    ],
  ),
  phillips: {
    title: [
      "Expectations-augmented Phillips curve",
      "Đường Phillips có kỳ vọng",
    ],
    axes: [["Unemployment (%)", "Thất nghiệp (%)"], inflation],
    range: [12, 14],
    control: ["Expected inflation (%)", "Lạm phát kỳ vọng (%)"],
    slider: [2, 9, 4],
    sample: (p) => ({
      curves: [
        [["Short-run Phillips curve", "Đường Phillips ngắn hạn"], p + 3, -0.6],
      ],
      vertical: [["Long-run Phillips curve", "Đường Phillips dài hạn"], 5],
      point: [5, p],
      values: [
        [["Natural unemployment (%)", "Thất nghiệp tự nhiên (%)"], 5],
        [inflation, p],
      ],
    }),
  },
  forex: lines(
    {
      title: ["Market for foreign currency", "Thị trường ngoại tệ"],
      axes: [
        ["Foreign currency traded", "Lượng ngoại tệ giao dịch"],
        [
          "VND per foreign unit (index)",
          "VND trên một đơn vị ngoại tệ (chỉ số)",
        ],
      ],
      range: [120, 120],
      control: ["Demand for foreign currency", "Nhu cầu ngoại tệ"],
      slider: [65, 110, 85, 5],
    },
    (a) => [
      [["Foreign currency demand", "Cầu ngoại tệ"], a, -0.5],
      [["Foreign currency supply", "Cung ngoại tệ"], 25, 0.5],
    ],
  ),
  "securities-bond-yield": {
    title: ["Price of a three-year bond as yield changes", "Giá trái phiếu ba năm khi lợi suất thay đổi"],
    axes: [
      ["Yield to maturity (%)", "Lợi suất đáo hạn (%)"],
      ["Price per 100 face value", "Giá trên mỗi 100 mệnh giá"],
    ],
    range: [16, 120],
    control: ["Required annual yield (%)", "Lợi suất năm yêu cầu (%)"],
    slider: [0, 16, 5, 0.5],
    sample(yieldPct) {
      const price = teachingBondPrice(yieldPct);
      return {
        curves: [],
        paths: [[
          ["Fixed annual coupon of 5", "Coupon cố định 5 mỗi năm"],
          Array.from({ length: 33 }, (_, i) => [i / 2, teachingBondPrice(i / 2)]),
        ]],
        point: [yieldPct, price],
        values: [
          [["Bond price", "Giá trái phiếu"], price],
          [["Annual coupon", "Coupon hằng năm"], 5],
          [["Face value", "Mệnh giá"], 100],
        ],
      };
    },
  },
  "fintech-break-even": {
    title: ["Contribution versus monthly fixed cost", "Số dư đảm phí và chi phí cố định hằng tháng"],
    axes: [["Paying accounts per month", "Số tài khoản trả phí mỗi tháng"], ["Million VND per month", "Triệu đồng mỗi tháng"]],
    range: [120, 24],
    control: ["Paying accounts", "Số tài khoản trả phí"],
    slider: [0, 120, 40, 5],
    sample(accounts) {
      const contribution = accounts * 0.2;
      return {
        curves: [],
        paths: [
          [["Contribution (0.2 million per account)", "Đóng góp (0,2 triệu mỗi tài khoản)"], [[0, 0], [120, 24]]],
          [["Fixed cost (12 million)", "Chi phí cố định (12 triệu)"], [[0, 12], [120, 12]]],
        ],
        point: [accounts, contribution],
        values: [
          [["Monthly contribution (million VND)", "Số dư đảm phí tháng (triệu đồng)"], contribution],
          [["Monthly operating result (million VND)", "Kết quả hoạt động tháng (triệu đồng)"], contribution - 12],
          [["Break-even accounts", "Số tài khoản hòa vốn"], 60],
        ],
      };
    },
  },
  "macro-two-expenditure": lines(
    {
      title: ["Autonomous spending and equilibrium output", "Chi tiêu tự định và sản lượng cân bằng"],
      axes: [output, spending],
      range: [200, 200],
      control: ["Autonomous spending (A)", "Chi tiêu tự định (A)"],
      slider: [20, 80, 40, 5],
    },
    (a) => [
      [spending, a, 0.5],
      [["45-degree line: AE = Y", "Đường 45 độ: AE = Y"], 0, 1],
    ],
    [["Equilibrium output", "Sản lượng cân bằng"], ["Equilibrium expenditure", "Chi tiêu cân bằng"]],
  ),
  "macro-two-wage-price": lines(
    {
      title: [
        "Wage setting and price setting",
        "Mô hình xác lập lương và định giá",
      ],
      axes: [
        [
          "Employed (labor force = 100)",
          "Có việc làm (lực lượng lao động = 100)",
        ],
        ["Real wage", "Tiền lương thực"],
      ],
      range: [105, 11],
      control: [
        "Markup on unit labor cost (%)",
        "Tỷ lệ cộng thêm vào chi phí lao động đơn vị (%)",
      ],
      slider: [0, 50, 25, 5],
    },
    (markup) => [
      [["Wage setting (WS)", "Xác lập lương (WS)"], 3, 0.06],
      [["Price setting (PS)", "Định giá (PS)"], 9 / (1 + markup / 100), 0],
    ],
  ),
  "macro-two-consumption": {
    title: [
      "Consumption with a borrowing limit",
      "Tiêu dùng khi khoản vay bị giới hạn",
    ],
    axes: [
      ["Consumption now", "Tiêu dùng kỳ này"],
      ["Consumption next period", "Tiêu dùng kỳ sau"],
    ],
    range: [125, 125],
    control: ["Maximum borrowing", "Mức vay tối đa"],
    slider: [0, 40, 15, 5],
    sample: (limit) => {
      const maximum = 30 + limit;
      const now = Math.min(60, maximum);
      return {
        curves: [[["Two-period budget", "Ngân sách hai kỳ"], 120, -1]],
        vertical: [
          ["Maximum consumption now", "Tiêu dùng kỳ này tối đa"],
          maximum,
        ],
        point: [now, 120 - now],
        values: [
          [["Chosen consumption now", "Tiêu dùng kỳ này"], now],
          [["Chosen consumption next period", "Tiêu dùng kỳ sau"], 120 - now],
          [["Amount borrowed", "Khoản thực vay"], now - 30],
        ],
      };
    },
  },
} satisfies Record<string, EconomicsModel>;

export type EconomicsModelKey = keyof typeof economicsModels;

export function economicsModelKey(value: string): value is EconomicsModelKey {
  return Object.hasOwn(economicsModels, value);
}
