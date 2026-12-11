import type { LocalText } from "./types";

type Point = readonly [x: number, y: number];
type Curve = {
  name: LocalText;
  points: readonly Point[];
  color?: number;
  dash?: boolean;
};
type Figure = {
  title: LocalText;
  alt: LocalText;
  x: LocalText;
  y: LocalText;
  limits: Point;
  xt: readonly number[];
  yt: readonly number[];
  curves: readonly Curve[];
  marks?: readonly { point: Point; name: string; above?: boolean }[];
  areas?: readonly {
    name: LocalText;
    points: readonly Point[];
    color: number;
  }[];
};

const curve = (
  name: LocalText,
  points: readonly Point[],
  color = 0,
  dash = false,
): Curve => ({ name, points, color, dash });
const points = (
  start: number,
  end: number,
  f: (x: number) => number,
): Point[] =>
  Array.from({ length: 61 }, (_, i) => {
    const x = start + ((end - start) * i) / 60;
    return [x, f(x)];
  });
const mark = (x: number, y: number, name: string, above = true) => ({
  point: [x, y] as Point,
  name,
  above,
});
const quantity: LocalText = ["Quantity", "Sản lượng"];
const price: LocalText = ["Price", "Giá"];
const labor: LocalText = ["Labor units (L)", "Đơn vị lao động (L)"];
const capital: LocalText = ["Capital units (K)", "Đơn vị vốn (K)"];
const demand = curve(
  ["Demand", "Cầu"],
  [
    [0, 20],
    [40, 0],
  ],
);
const supply = curve(
  ["Supply", "Cung"],
  [
    [0, 2],
    [40, 12],
  ],
  1,
);
const market = {
  x: quantity,
  y: price,
  limits: [40, 20] as const,
  xt: [0, 8, 16, 24, 32, 40],
  yt: [2, 6, 8, 12, 16, 20],
};

export const figures: Record<string, Figure> = {
  ppf: {
    title: [
      "Production possibilities frontier",
      "Đường giới hạn khả năng sản xuất",
    ],
    alt: [
      "The frontier connects (0,30), (10,25), (20,15), and (30,0). The points (10,10) and (20,25) are below and above it, respectively.",
      "PPF nối (0,30), (10,25), (20,15) và (30,0). Điểm (10,10) ở dưới, còn (20,25) ở trên đường.",
    ],
    x: ["Rice (bags)", "Gạo (bao)"],
    y: ["Vegetables (baskets)", "Rau (giỏ)"],
    limits: [32, 32],
    xt: [0, 10, 20, 30],
    yt: [0, 10, 15, 20, 25, 30],
    curves: [
      curve(
        ["Feasible frontier", "Biên khả thi"],
        [
          [0, 30],
          [10, 25],
          [20, 15],
          [30, 0],
        ],
      ),
    ],
    marks: [
      mark(10, 25, "A"),
      mark(20, 15, "B"),
      mark(10, 10, "C"),
      mark(20, 25, "D"),
    ],
  },
  equilibrium: {
    ...market,
    title: [
      "Market equilibrium and a supply shift",
      "Cân bằng thị trường và dịch chuyển cung",
    ],
    alt: [
      "Demand intersects original supply at Q 24 and P 8. The higher-cost supply curve crosses demand at a higher price and lower quantity.",
      "Cầu cắt cung ban đầu tại Q = 24 và P = 8. Đường cung chi phí cao cắt cầu tại giá cao hơn, lượng thấp hơn.",
    ],
    curves: [
      demand,
      supply,
      curve(
        ["Higher input costs", "Chi phí đầu vào tăng"],
        [
          [0, 4],
          [40, 14],
        ],
        2,
        true,
      ),
    ],
    marks: [mark(24, 8, "E₀", false), mark(64 / 3, 28 / 3, "E₁")],
  },
  surplus: {
    ...market,
    title: [
      "Where consumer and producer surplus sit",
      "Vị trí thặng dư tiêu dùng và sản xuất",
    ],
    alt: [
      "The consumer surplus triangle lies above the price of 8 and under demand. Producer surplus lies below that price and above supply. Both triangles extend to Q = 24.",
      "Tam giác thặng dư tiêu dùng nằm trên giá 8 và dưới cầu. Thặng dư sản xuất nằm dưới giá 8 và trên cung. Cả hai kéo tới Q = 24.",
    ],
    curves: [
      demand,
      supply,
      curve(
        ["Market price 8", "Giá thị trường 8"],
        [
          [0, 8],
          [24, 8],
        ],
        2,
        true,
      ),
    ],
    areas: [
      {
        name: ["Consumer surplus = 144", "Thặng dư tiêu dùng = 144"],
        points: [
          [0, 8],
          [0, 20],
          [24, 8],
        ],
        color: 0,
      },
      {
        name: ["Producer surplus = 72", "Thặng dư sản xuất = 72"],
        points: [
          [0, 2],
          [0, 8],
          [24, 8],
        ],
        color: 1,
      },
    ],
    marks: [mark(24, 8, "E")],
  },
  ceiling: {
    ...market,
    xt: [0, 8, 16, 24, 28, 40],
    title: ["A binding price ceiling of 6", "Giá trần 6 có hiệu lực"],
    alt: [
      "At price 6, supply is 16 and demand is 28. The gap between those intersections is a shortage of 12.",
      "Ở giá 6, lượng cung là 16 và lượng cầu 28. Khoảng giữa hai giao điểm là thiếu hụt 12.",
    ],
    curves: [
      demand,
      supply,
      curve(
        ["Ceiling", "Giá trần"],
        [
          [0, 6],
          [40, 6],
        ],
        2,
        true,
      ),
    ],
    marks: [mark(16, 6, "Qₛ", false), mark(28, 6, "Qᴅ", false)],
  },
  tax: {
    ...market,
    xt: [0, 10, 20, 24, 30, 40],
    yt: [2, 5, 7, 8, 10, 15, 20],
    title: ["A tax wedge of 3 per unit", "Chênh lệch do thuế 3 mỗi đơn vị"],
    alt: [
      "Quantity falls from 24 to 20. At Q = 20 the buyer pays 10, the seller receives 7, and the gap of 3 is the unit tax.",
      "Lượng từ 24 giảm còn 20. Tại Q = 20, người mua trả 10, người bán nhận 7; chênh lệch 3 là thuế đơn vị.",
    ],
    curves: [
      demand,
      supply,
      curve(
        ["Supply plus tax", "Cung cộng thuế"],
        [
          [0, 5],
          [40, 15],
        ],
        2,
        true,
      ),
      curve(
        ["Tax wedge", "Chênh lệch thuế"],
        [
          [20, 7],
          [20, 10],
        ],
        3,
      ),
    ],
    areas: [
      {
        name: ["Revenue = 60", "Thu thuế = 60"],
        points: [
          [0, 7],
          [20, 7],
          [20, 10],
          [0, 10],
        ],
        color: 2,
      },
    ],
    marks: [mark(20, 10, "Pᵦ"), mark(20, 7, "Pₛ", false)],
  },
  budget: {
    title: [
      "A price change pivots the budget line",
      "Giá thay đổi làm xoay đường ngân sách",
    ],
    alt: [
      "The original line joins (0,12) and (6,0). After a fall in the price of X it joins (0,12) and (12,0). The Y intercept stays unchanged.",
      "Đường ban đầu nối (0,12) và (6,0). Khi giá X giảm đường nối (0,12) và (12,0). Giao điểm Y không đổi.",
    ],
    x: ["Good X", "Hàng X"],
    y: ["Good Y", "Hàng Y"],
    limits: [12, 14],
    xt: [0, 3, 6, 9, 12],
    yt: [0, 3, 6, 9, 12],
    curves: [
      curve(
        ["Original budget", "Ngân sách ban đầu"],
        [
          [0, 12],
          [6, 0],
        ],
      ),
      curve(
        ["X price falls", "Giá X giảm"],
        [
          [0, 12],
          [12, 0],
        ],
        1,
        true,
      ),
    ],
  },
  consumer: {
    title: ["An interior consumer optimum", "Lựa chọn tối ưu nội biên"],
    alt: [
      "The budget line from (0,12) to (6,0) is tangent to utility curve XY = 18 at X = 3 and Y = 6.",
      "Đường ngân sách từ (0,12) đến (6,0) tiếp xúc đường XY = 18 tại X = 3 và Y = 6.",
    ],
    x: ["Good X", "Hàng X"],
    y: ["Good Y", "Hàng Y"],
    limits: [9, 14],
    xt: [0, 2, 3, 6, 9],
    yt: [0, 3, 6, 9, 12],
    curves: [
      curve(
        ["Budget line", "Đường ngân sách"],
        [
          [0, 12],
          [6, 0],
        ],
        1,
      ),
      curve(
        ["Utility = 12", "Thỏa dụng = 12"],
        points(1, 9, (x) => 12 / x),
        2,
        true,
      ),
      curve(
        ["Utility = 18", "Thỏa dụng = 18"],
        points(1.3, 9, (x) => 18 / x),
      ),
    ],
    marks: [mark(3, 6, "(3, 6)")],
  },
  production: {
    title: [
      "Total product with capital fixed",
      "Tổng sản phẩm khi vốn cố định",
    ],
    alt: [
      "Total product at labor 0, 1, 2, 3, 4 and 5 is 0, 12, 28, 39, 48 and 52. The curve flattens after the second worker.",
      "Tổng sản phẩm khi L = 0, 1, 2, 3, 4, 5 là 0, 12, 28, 39, 48, 52. Đường thoải dần sau lao động thứ hai.",
    ],
    x: labor,
    y: quantity,
    limits: [5.5, 60],
    xt: [0, 1, 2, 3, 4, 5],
    yt: [0, 12, 28, 39, 48, 52],
    curves: [
      curve(
        ["Output (Q)", "Sản lượng (Q)"],
        [
          [0, 0],
          [1, 12],
          [2, 28],
          [3, 39],
          [4, 48],
          [5, 52],
        ],
      ),
    ],
    marks: [mark(2, 28, "Q = 28"), mark(4, 48, "Q = 48")],
  },
  isoquant: {
    title: [
      "Least-cost combination for output 6",
      "Phối hợp chi phí thấp nhất cho sản lượng 6",
    ],
    alt: [
      "The isocost line from (0,6) to (24,0) is tangent to the isoquant LK = 36 at labor 12 and capital 3.",
      "Đường đồng phí từ (0,6) đến (24,0) tiếp xúc đường LK = 36 tại lao động 12 và vốn 3.",
    ],
    x: labor,
    y: capital,
    limits: [26, 10],
    xt: [0, 6, 12, 18, 24],
    yt: [0, 2, 3, 6, 9],
    curves: [
      curve(
        ["Isocost C = 48", "Đồng phí C = 48"],
        [
          [0, 6],
          [24, 0],
        ],
        1,
      ),
      curve(
        ["Isoquant Q = 6", "Đồng lượng Q = 6"],
        points(3.6, 26, (x) => 36 / x),
      ),
    ],
    marks: [mark(12, 3, "(12, 3)")],
  },
  "cost-curves": {
    title: ["Average and marginal costs", "Chi phí bình quân và chi phí biên"],
    alt: [
      "At Q = 4, MC crosses ATC at its minimum of 12. AVC is 8 there and stays below ATC.",
      "Tại Q = 4, MC cắt ATC ở mức tối thiểu 12. AVC bằng 8 ở đó và nằm dưới ATC.",
    ],
    x: quantity,
    y: ["Cost per unit", "Chi phí trên đơn vị"],
    limits: [9, 24],
    xt: [0, 2, 4, 6, 8],
    yt: [0, 4, 8, 12, 16, 20, 24],
    curves: [
      curve(
        ["ATC", "ATC"],
        points(1, 9, (x) => 16 / x + 4 + x),
      ),
      curve(
        ["AVC", "AVC"],
        [
          [0, 4],
          [9, 13],
        ],
        1,
      ),
      curve(
        ["MC", "MC"],
        [
          [0, 4],
          [9, 22],
        ],
        2,
      ),
    ],
    marks: [mark(4, 12, "ATC = MC")],
  },
  "plant-choice": {
    title: [
      "Two plants and the least-cost envelope",
      "Hai nhà xưởng và đường bao chi phí",
    ],
    alt: [
      "Plant A starts with lower fixed cost but its total cost curve is steeper. At Q = 10 both cost 80. Choose A below that quantity and B above.",
      "A có chi phí cố định thấp nhưng đường tổng chi phí dốc hơn. Tại Q = 10 cả hai tốn 80. Chọn A dưới mức lượng đó và B ở trên.",
    ],
    x: quantity,
    y: ["Total cost", "Tổng chi phí"],
    limits: [20, 140],
    xt: [0, 5, 10, 15, 20],
    yt: [0, 20, 60, 80, 100, 140],
    curves: [
      curve(
        ["Plant A", "Xưởng A"],
        [
          [0, 20],
          [20, 140],
        ],
        0,
        true,
      ),
      curve(
        ["Plant B", "Xưởng B"],
        [
          [0, 60],
          [20, 100],
        ],
        1,
        true,
      ),
      curve(
        ["Least cost", "Chi phí thấp nhất"],
        [
          [0, 20],
          [10, 80],
          [20, 100],
        ],
        2,
      ),
    ],
    marks: [mark(10, 80, "(10, 80)")],
  },
  "competitive-firm": {
    title: [
      "A competitive firm's break-even and loss",
      "Hòa vốn và thua lỗ của doanh nghiệp cạnh tranh",
    ],
    alt: [
      "At P = 12, the marginal cost curve meets the price and average total cost at Q = 4. At P = 10, Q = 3 covers average variable cost but not average total cost.",
      "Tại P = 12, MC cắt giá và ATC tại Q = 4. Tại P = 10, Q = 3 bù AVC nhưng không đủ bù ATC.",
    ],
    x: quantity,
    y: ["Price or cost", "Giá hoặc chi phí"],
    limits: [8, 23],
    xt: [0, 2, 3, 4, 6, 8],
    yt: [4, 8, 10, 12, 16, 20],
    curves: [
      curve(
        ["ATC", "ATC"],
        points(1, 8, (x) => 16 / x + 4 + x),
      ),
      curve(
        ["AVC", "AVC"],
        [
          [0, 4],
          [8, 12],
        ],
        1,
      ),
      curve(
        ["MC", "MC"],
        [
          [0, 4],
          [8, 20],
        ],
        2,
      ),
      curve(
        ["P = 12", "P = 12"],
        [
          [0, 12],
          [8, 12],
        ],
        3,
        true,
      ),
      curve(
        ["P = 10", "P = 10"],
        [
          [0, 10],
          [8, 10],
        ],
        3,
        true,
      ),
    ],
    marks: [mark(4, 12, "(4, 12)"), mark(3, 10, "(3, 10)", false)],
  },
  monopoly: {
    title: [
      "Monopoly output, price, and deadweight loss",
      "Lượng, giá và tổn thất vô ích do độc quyền",
    ],
    alt: [
      "MR meets MC at Q = 16, and demand sets monopoly price 24. The efficient output is 32. The region between demand and MC from 16 to 32 is lost surplus.",
      "MR cắt MC tại Q = 16, cầu cho giá độc quyền 24. Mức hiệu quả là 32. Miền giữa cầu và MC từ 16 tới 32 là thặng dư mất đi.",
    ],
    x: quantity,
    y: ["Price or marginal value", "Giá hoặc giá trị biên"],
    limits: [40, 42],
    xt: [0, 8, 16, 24, 32, 40],
    yt: [0, 8, 16, 24, 32, 40],
    curves: [
      curve(
        ["Demand", "Cầu"],
        [
          [0, 40],
          [40, 0],
        ],
      ),
      curve(
        ["MR", "MR"],
        [
          [0, 40],
          [20, 0],
        ],
        1,
        true,
      ),
      curve(
        ["MC", "MC"],
        [
          [0, 8],
          [40, 8],
        ],
        2,
      ),
      curve(
        ["Monopoly price", "Giá độc quyền"],
        [
          [0, 24],
          [16, 24],
          [16, 8],
        ],
        3,
        true,
      ),
    ],
    areas: [
      {
        name: ["Deadweight loss = 128", "Tổn thất vô ích = 128"],
        points: [
          [16, 8],
          [16, 24],
          [32, 8],
        ],
        color: 0,
      },
    ],
    marks: [mark(16, 24, "Pₘ"), mark(32, 8, "Q꜀", false)],
  },
  "mono-competition": {
    title: [
      "Zero profit with a positive markup",
      "Lợi nhuận bằng không dù giá cao hơn MC",
    ],
    alt: [
      "Demand touches ATC at (4,12); MR and MC cross below that at (4,10). Break-even does not imply price equals marginal cost.",
      "Đường cầu tiếp xúc ATC tại (4,12); MR và MC cắt bên dưới tại (4,10). Hòa vốn không có nghĩa giá bằng MC.",
    ],
    x: quantity,
    y: ["Price or cost", "Giá hoặc chi phí"],
    limits: [10, 22],
    xt: [0, 2, 4, 6, 8, 10],
    yt: [0, 6, 10, 12, 14, 18, 22],
    curves: [
      curve(
        ["Demand", "Cầu"],
        [
          [0, 14],
          [10, 9],
        ],
      ),
      curve(
        ["ATC", "ATC"],
        points(1.1, 10, (x) => 16 / x + 6 + 0.5 * x),
        1,
      ),
      curve(
        ["MR", "MR"],
        [
          [0, 14],
          [10, 4],
        ],
        2,
        true,
      ),
      curve(
        ["MC", "MC"],
        [
          [0, 6],
          [10, 16],
        ],
        3,
      ),
    ],
    marks: [mark(4, 12, "P = ATC"), mark(4, 10, "MR = MC", false)],
  },
  cournot: {
    title: [
      "Symmetric Cournot best responses",
      "Phản ứng tốt nhất trong Cournot đối xứng",
    ],
    alt: [
      "Best response curves intersect at q1 = q2 = 16. The equal cartel allocation (12,12) lies away from their intersection.",
      "Các đường phản ứng cắt nhau tại q1 = q2 = 16. Phối hợp cartel chia đều (12,12) không nằm ở giao điểm.",
    ],
    x: ["Firm 1 quantity (q₁)", "Sản lượng hãng 1 (q₁)"],
    y: ["Firm 2 quantity (q₂)", "Sản lượng hãng 2 (q₂)"],
    limits: [34, 34],
    xt: [0, 8, 12, 16, 24, 32],
    yt: [0, 8, 12, 16, 24, 32],
    curves: [
      curve(
        ["Firm 1 best response", "Phản ứng hãng 1"],
        [
          [7, 34],
          [24, 0],
        ],
      ),
      curve(
        ["Firm 2 best response", "Phản ứng hãng 2"],
        [
          [0, 24],
          [34, 7],
        ],
        1,
      ),
    ],
    marks: [mark(16, 16, "Nash (16, 16)"), mark(12, 12, "(12, 12)", false)],
  },
  "wage-floor": {
    title: [
      "A binding wage floor of 20",
      "Mức lương tối thiểu 20 cao hơn lương cân bằng",
    ],
    alt: [
      "The original equilibrium is 10 labor units at wage 16. At wage 20, demand is 8 and supply is 14, leaving excess supply of 6 labor units.",
      "Cân bằng ban đầu ở 10 đơn vị lao động với tiền công 16. Tại mức 20, lượng cầu là 8 và lượng cung là 14, nên dư cung 6 đơn vị lao động.",
    ],
    x: labor,
    y: ["Wage per labor unit (W)", "Tiền công mỗi đơn vị lao động (W)"],
    limits: [18, 36],
    xt: [0, 4, 8, 10, 14, 18],
    yt: [6, 12, 16, 20, 28, 36],
    curves: [
      curve(
        ["Labor demand", "Cầu lao động"],
        [
          [0, 36],
          [18, 0],
        ],
      ),
      curve(
        ["Labor supply", "Cung lao động"],
        [
          [0, 6],
          [18, 24],
        ],
        1,
      ),
      curve(
        ["Wage floor", "Lương tối thiểu"],
        [
          [0, 20],
          [18, 20],
        ],
        2,
        true,
      ),
    ],
    marks: [
      mark(8, 20, "Lᴅ = 8"),
      mark(14, 20, "Lₛ = 14"),
      mark(10, 16, "E₀", false),
    ],
  },
  labor: {
    title: [
      "Competitive labor market and higher demand",
      "Thị trường lao động cạnh tranh khi cầu tăng",
    ],
    alt: [
      "Initial equilibrium employment is 10 and wage 16. An upward demand shift increases them to 12 and 18.",
      "Cân bằng đầu có việc làm 10, lương 16. Cầu dịch lên làm chúng tăng lên 12 và 18.",
    ],
    x: labor,
    y: ["Wage (W)", "Lương (W)"],
    limits: [22, 44],
    xt: [0, 5, 10, 12, 15, 20],
    yt: [0, 6, 12, 16, 18, 24, 36, 42],
    curves: [
      curve(
        ["Demand", "Cầu"],
        [
          [0, 36],
          [18, 0],
        ],
      ),
      curve(
        ["Supply", "Cung"],
        [
          [0, 6],
          [22, 28],
        ],
        1,
      ),
      curve(
        ["Higher demand", "Cầu tăng"],
        [
          [0, 42],
          [21, 0],
        ],
        2,
        true,
      ),
    ],
    marks: [mark(10, 16, "E₀", false), mark(12, 18, "E₁")],
  },
  capital: {
    title: [
      "Capital rental supply in two horizons",
      "Cung dịch vụ vốn theo hai thời hạn",
    ],
    alt: [
      "An illustrative increase in rental demand raises the rental rate more with steep short-run supply than with flat long-run supply. The long-run quantity rises more.",
      "Trong minh họa, cầu thuê vốn tăng làm giá thuê tăng mạnh hơn khi cung ngắn hạn dốc so với cung dài hạn thoải. Lượng dài hạn tăng nhiều hơn.",
    ],
    x: ["Capital services", "Dịch vụ vốn"],
    y: ["Rental rate", "Giá thuê"],
    limits: [30, 32],
    xt: [0, 5, 10, 15, 20, 25, 30],
    yt: [0, 5, 10, 15, 20, 25, 30],
    curves: [
      curve(
        ["Original demand", "Cầu ban đầu"],
        [
          [0, 20],
          [20, 0],
        ],
      ),
      curve(
        ["Higher demand", "Cầu tăng"],
        [
          [0, 28],
          [28, 0],
        ],
        0,
        true,
      ),
      curve(
        ["Short-run supply", "Cung ngắn hạn"],
        [
          [6, 0],
          [18, 30],
        ],
        1,
      ),
      curve(
        ["Long-run supply", "Cung dài hạn"],
        [
          [0, 6],
          [30, 18],
        ],
        2,
        true,
      ),
    ],
    marks: [
      mark(10, 10, "E₀"),
      mark(86 / 7, 110 / 7, "Eₛ"),
      mark(110 / 7, 86 / 7, "Eₗ", false),
    ],
  },
  land: {
    title: [
      "Demand changes with fixed land supply",
      "Cầu thay đổi khi cung đất cố định",
    ],
    alt: [
      "The fixed supply line is vertical at 20. Rent rises from 30 to 40 when demand shifts upward.",
      "Cung thẳng đứng tại 20. Giá thuê tăng từ 30 lên 40 khi cầu dịch lên.",
    ],
    x: ["Land area", "Diện tích đất"],
    y: ["Land rent", "Giá thuê đất"],
    limits: [40, 65],
    xt: [0, 10, 20, 30, 40],
    yt: [0, 10, 20, 30, 40, 50, 60],
    curves: [
      curve(
        ["Original demand", "Cầu ban đầu"],
        [
          [0, 50],
          [40, 10],
        ],
      ),
      curve(
        ["Higher demand", "Cầu tăng"],
        [
          [0, 60],
          [40, 20],
        ],
        2,
        true,
      ),
      curve(
        ["Fixed supply", "Cung cố định"],
        [
          [20, 0],
          [20, 60],
        ],
        1,
      ),
    ],
    marks: [mark(20, 30, "E₀", false), mark(20, 40, "E₁")],
  },
};

const xml = (value: string | number) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
const css = `
  svg { font-family: system-ui, sans-serif; }
  .paper{fill:#f8fafc} .title,.label,.mark{fill:#18283e} .axis{stroke:#49566a} .grid{stroke:#d7e0eb}
  .note{fill:#40506a} .point{stroke:#fff;fill:#273e5f}
  .c0{color:#2455b5}.c1{color:#007363}.c2{color:#9c3b19}.c3{color:#73509d}
  .curve{stroke:currentColor;stroke-width:3;fill:none;stroke-linejoin:round;stroke-linecap:round}
  .area{fill:currentColor;fill-opacity:.15} .mark{paint-order:stroke;stroke:#f8fafc;stroke-width:5;stroke-linejoin:round}
  @media(prefers-color-scheme:dark){
    .paper{fill:#181f2d}.title,.label,.mark{fill:#eef2f9}.axis{stroke:#9ca9bd}.grid{stroke:#364257}
    .note{fill:#c4cee0}.point{stroke:#181f2d;fill:#eef2f9}.mark{stroke:#181f2d}
    .c0{color:#9bbcff}.c1{color:#68d8b7}.c2{color:#ffad80}.c3{color:#e0b5ff}
  }
`;

export function getFigureText(id: string, language: 0 | 1) {
  if (id === "payoff")
    return language
      ? "Ma trận lợi ích của hai quán khi giữ hoặc giảm giá. Các cặp theo hàng: (8,8), (3,11), (11,3), (5,5)."
      : "Payoff matrix for two shops choosing Hold or Cut: row outcomes (8,8), (3,11), (11,3), and (5,5).";
  return Object.hasOwn(figures, id) ? figures[id]?.alt[language] : undefined;
}

export function renderFigure(id: string, language: 0 | 1) {
  if (id === "payoff") {
    const words = language
      ? [
          "Giữ giá",
          "Giảm giá",
          "Quán A",
          "Quán B",
          "Ma trận lợi ích",
          "Số thứ nhất: A; số thứ hai: B",
        ]
      : [
          "Hold",
          "Cut",
          "Shop A",
          "Shop B",
          "Payoff matrix",
          "First payoff: A; second payoff: B",
        ];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 410" width="720" height="410" role="img"><title>${xml(words[4]!)}</title><desc>${xml(getFigureText(id, language)!)}</desc><style>${css}</style><rect class="paper" width="720" height="410" rx="8"/><text class="title" x="30" y="42" font-size="25" font-weight="650">${xml(words[4]!)}</text><text class="label" x="430" y="87" text-anchor="middle" font-size="23">${xml(words[3]!)}</text><text class="label" x="32" y="203" font-size="22">${xml(words[2]!)}</text>${[0, 1].map((i) => `<text class="note" text-anchor="middle" font-size="21" x="${315 + i * 230}" y="128">${xml(words[i]!)}</text><text class="note" text-anchor="end" font-size="21" x="187" y="${200 + i * 93}">${xml(words[i]!)}</text>`).join("")}${[
      "8, 8",
      "3, 11",
      "11, 3",
      "5, 5",
    ]
      .map((v, i) => {
        const x = 200 + (i % 2) * 230,
          y = 145 + Math.floor(i / 2) * 93;
        return `<rect class="grid ${i === 3 ? "area c1" : "paper"}" x="${x}" y="${y}" width="230" height="93"/><text class="label" text-anchor="middle" font-size="24" x="${x + 115}" y="${y + 55}">(${v})</text>`;
      })
      .join(
        "",
      )}<text class="note" x="30" y="385" font-size="20">${xml(words[5]!)}</text></svg>`;
  }
  if (!Object.hasOwn(figures, id)) return undefined;
  const f = figures[id]!;
  const x = (n: number) => 86 + (566 * n) / f.limits[0];
  const y = (n: number) => 354 - (248 * n) / f.limits[1];
  const poly = (rows: readonly Point[]) =>
    rows.map(([a, b]) => `${x(a).toFixed(2)},${y(b).toFixed(2)}`).join(" ");
  const legends = [
    ...f.curves.map(({ name, color = 0, dash }) => ({
      name,
      color,
      dash,
      area: false,
    })),
    ...(f.areas ?? []).map(({ name, color }) => ({
      name,
      color,
      dash: false,
      area: true,
    })),
  ];
  const height = 456 + Math.ceil(legends.length / 2) * 32;
  const titleSize = Math.min(
    23,
    Math.floor(635 / (f.title[language].length * 0.58)),
  );
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 ${height}" width="720" height="${height}" role="img"><title>${xml(f.title[language])}</title><desc>${xml(f.alt[language])}</desc><style>${css}</style>
  <rect class="paper" width="720" height="${height}" rx="8"/>
  <text class="title" x="26" y="38" font-size="${titleSize}" font-weight="650">${xml(f.title[language])}</text>
  <text class="label" x="86" y="80" font-size="20">${xml(f.y[language])}</text>
  ${f.xt.map((t) => `<path class="grid" d="M${x(t)} 106V354"/><text class="note" x="${x(t)}" y="384" text-anchor="middle" font-size="18">${t}</text>`).join("")}
  ${f.yt.map((t) => `<path class="grid" d="M86 ${y(t)}H652"/><text class="note" x="75" y="${y(t) + 6}" text-anchor="end" font-size="18">${t}</text>`).join("")}
  <path class="axis" d="M86 106V354H652" fill="none" stroke-width="2"/>
  ${(f.areas ?? []).map((a) => `<polygon class="area c${a.color}" points="${poly(a.points)}"/>`).join("")}
  ${f.curves.map((s) => `<polyline class="curve c${s.color ?? 0}" points="${poly(s.points)}"${s.dash ? ' stroke-dasharray="8 6"' : ""}/>`).join("")}
  ${(f.marks ?? []).map(({ point: [a, b], name, above }) => `<circle class="point" cx="${x(a)}" cy="${y(b)}" r="5" stroke-width="2"/><text class="mark" x="${x(a) + 9}" y="${y(b) + (above ? -12 : 24)}" font-size="17">${xml(name)}</text>`).join("")}
  <text class="label" x="654" y="420" text-anchor="end" font-size="20">${xml(f.x[language])}</text>
  ${legends
    .map((item, i) => {
      const left = 36 + (i % 2) * 350,
        top = 450 + Math.floor(i / 2) * 32;
      return `<path class="curve c${item.color}" d="M${left} ${top - 6}h25"${item.dash ? ' stroke-dasharray="6 5"' : ""}${item.area ? ' opacity=".45"' : ""}/><text class="note" x="${left + 36}" y="${top}" font-size="18">${xml(item.name[language])}</text>`;
    })
    .join("")}</svg>`;
}
