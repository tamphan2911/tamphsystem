import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import type { Studio } from "./model";

type Point = readonly [number, number];
type Input = Studio["examples"][number][1];
type Rect = readonly [
  x0: number,
  x1: number,
  y0: number,
  y1: number,
  tone?: number,
];
type Line = { points: readonly Point[]; tone: number; dashed?: boolean };
type Tick = readonly [number, Bilingual];
export type PlotFrame = {
  lines?: readonly Line[];
  points?: readonly { at: Point; tone: number }[];
  rects?: readonly Rect[];
};
export type StudioVisual = {
  kind:
    | "time-series"
    | "bar-chart"
    | "stacked-bar"
    | "categorical-dot"
    | "ecdf"
    | "scatter"
    | "response-curve"
    | "waterfall"
    | "interval"
    | "dot-strip"
    | "bin-density"
    | "timeline"
    | "coordinate-diagram";
  title: Bilingual;
  purpose: Bilingual;
  axes: readonly [Bilingual, Bilingual];
  frames: readonly PlotFrame[];
  xTicks?: readonly Tick[];
  yTicks?: readonly Tick[];
  yDomain?: readonly [number, number];
  xDomain?: readonly [number, number];
  focus?: { domain: readonly [number, number]; label: Bilingual };
  legend?: readonly Bilingual[];
  equalUnits?: boolean;
};

const p = (en: string, vi: string): Bilingual => [en, vi];
export type VisualPlan = (studio: Studio) => StudioVisual;

const frameFor = (studio: Studio, build: (inputs: Input) => PlotFrame) =>
  studio.examples.map(([, inputs]) => build(inputs));

function trajectory(
  title: Bilingual,
  purpose: Bilingual,
  yAxis: Bilingual,
  steps: readonly Bilingual[],
  values: (inputs: Input) => readonly number[],
  alternative?: (inputs: Input) => readonly number[],
  legend?: readonly Bilingual[],
): VisualPlan {
  const xTicks = steps.map((step, index) => [index, step] as const);
  return (studio) => ({
    kind: "time-series",
    title,
    purpose,
    axes: [p("Time", "Thời gian"), yAxis],
    legend,
    xTicks,
    frames: frameFor(studio, (inputs) => {
      const points = values(inputs).map((value, x) => [x, value] as const);
      const compare = alternative?.(inputs).map(
        (value, x) => [x, value] as const,
      );
      return {
        lines: [
          { points, tone: 0 },
          ...(compare ? [{ points: compare, tone: 1, dashed: true }] : []),
        ],
        points: [
          ...points.map((at) => ({ at, tone: 0 })),
          ...(compare ?? []).map((at) => ({ at, tone: 1 })),
        ],
      };
    }),
  });
}

function waterfall(
  steps: readonly Bilingual[],
  changes: (inputs: Input) => readonly number[],
  title: Bilingual,
  purpose: Bilingual,
): VisualPlan {
  return (studio) => ({
    kind: "waterfall",
    title,
    purpose,
    axes: [p("Calculation step", "Bước tính"), studio.result],
    xTicks: [...steps, p("Result", "Kết quả")].map(
      (label, index) => [index, label] as const,
    ),
    legend: [
      p("Addition", "Cộng vào"),
      p("Subtraction", "Trừ ra"),
      p("Result", "Kết quả"),
    ],
    frames: frameFor(studio, (inputs) => {
      let total = 0;
      const lines: Line[] = [];
      const rects: Rect[] = changes(inputs).map((change, index) => {
        const before = total;
        total += change;
        lines.push({
          points: [
            [index + 0.32, total],
            [index + 0.68, total],
          ],
          tone: 2,
          dashed: true,
        });
        return [index - 0.32, index + 0.32, before, total, change < 0 ? 1 : 0];
      });
      rects.push([rects.length - 0.32, rects.length + 0.32, 0, total, 2]);
      return { rects, lines };
    }),
  });
}

function response(
  input: 0 | 1 | 2,
  domain: readonly [number, number],
  title: Bilingual,
  purpose: Bilingual,
): VisualPlan {
  return (studio) => ({
    kind: "response-curve",
    title,
    purpose,
    axes: [studio.variables[input], studio.result],
    xDomain: domain,
    frames: frameFor(studio, (inputs) => {
      const evaluate = (x: number) => {
        const next: [number, number, number] = [...inputs];
        next[input] = x;
        return studio.calculate(...next);
      };
      const points = Array.from({ length: 81 }, (_, i) => {
        const x = domain[0] + ((domain[1] - domain[0]) * i) / 80;
        return [x, evaluate(x)] as const;
      });
      return {
        lines: [{ points, tone: 0 }],
        points: [{ at: [inputs[input], evaluate(inputs[input])], tone: 0 }],
      };
    }),
  });
}

function interval(
  title: Bilingual,
  axis: Bilingual,
  purpose: Bilingual,
  bounds: (inputs: Input) => readonly [number, number, number?],
  xDomain?: readonly [number, number],
): VisualPlan {
  return (studio) => ({
    kind: "interval",
    title,
    purpose,
    axes: [axis, p("Range", "Khoảng")],
    xDomain,
    yDomain: [-1, 1],
    yTicks: [[0, p("Range", "Khoảng")]],
    frames: frameFor(studio, (inputs) => {
      const [lo, hi, estimate] = bounds(inputs);
      return {
        lines: [
          {
            points: [
              [lo, 0],
              [hi, 0],
            ],
            tone: 0,
          },
        ],
        points: [
          { at: [lo, 0], tone: 0 },
          { at: [hi, 0], tone: 0 },
          ...(estimate === undefined
            ? []
            : [{ at: [estimate, 0] as Point, tone: 1 }]),
        ],
      };
    }),
  });
}

const start = p("Opening", "Đầu kỳ");
const periods = [start, p("Period 1", "Kỳ 1"), p("Period 2", "Kỳ 2")];
const balances = p("Cash balance (thousand VND)", "Số dư tiền (nghìn đồng)");

// Reviewed legacy cases. New content can opt in with Studio.visual, never by matching its title.
export const reviewedStudioVisuals: ReadonlyMap<string, VisualPlan> = new Map([
  [
    "ledger-signed-balances",
    waterfall(
      [start, p("+ Receipt", "+ Thu"), p("− Payment", "− Chi")],
      ([a, b, c]) => [a, b, -c],
      p(
        "How cash moves from opening to closing",
        "Từ số dư đầu kỳ đến cuối kỳ",
      ),
      p(
        "Follow the running balance after each entry. Crossing zero changes the sign of the balance.",
        "Theo dõi số dư sau từng bút toán. Khi vượt qua mức không, số dư đổi dấu.",
      ),
    ),
  ],
  [
    "ledger-minimum-cash",
    trajectory(
      p("Cash on hand at each step", "Tiền mặt ở từng thời điểm"),
      p(
        "The two orderings can finish at the same balance. Use the lowest point to see why timing still matters.",
        "Hai thứ tự có thể cho cùng số dư cuối kỳ. Nhìn điểm thấp nhất để giải thích vì sao thời điểm vẫn quan trọng.",
      ),
      balances,
      [start, p("Monday", "Thứ Hai"), p("Tuesday", "Thứ Ba")],
      ([a, b, c]) => [a, a + b, a + b + c],
    ),
  ],
  [
    "ledger-interest-function",
    response(
      2,
      [0, 12],
      p("Interest as the term changes", "Tiền lãi theo kỳ hạn"),
      p(
        "Within a case, keep the rate and principal fixed. This simple-interest model adds the same amount each month.",
        "Trong mỗi tình huống, giữ lãi suất và vốn gốc cố định. Mô hình lãi đơn cộng cùng một khoản mỗi tháng.",
      ),
    ),
  ],
  [
    "macro-stocks",
    waterfall(
      [start, p("+ Borrowing", "+ Vay mới"), p("− Repayment", "− Trả gốc")],
      ([a, b, c]) => [a, b, -c],
      p("From opening debt to closing debt", "Từ dư nợ đầu kỳ đến cuối kỳ"),
      p(
        "Borrowing and principal repayment are flows. Their net change, not their gross total, moves the debt stock.",
        "Vay mới và trả gốc là các luồng. Dư nợ đổi theo chênh lệch ròng, không phải tổng hai luồng.",
      ),
    ),
  ],
  [
    "macro-primary",
    waterfall(
      [
        p("Revenue", "Thu"),
        p("− Other spending", "− Chi ngoài lãi"),
        p("− Interest", "− Chi lãi"),
      ],
      ([a, b, c]) => [a, -b, -c],
      p(
        "How interest changes the fiscal balance",
        "Chi lãi làm đổi cán cân ngân sách thế nào",
      ),
      p(
        "Read the balance after noninterest spending, then see whether interest pushes it below zero.",
        "Đọc số dư sau chi ngoài lãi, rồi xem chi lãi có đẩy cán cân xuống dưới không hay không.",
      ),
    ),
  ],
  [
    "macro-disinflation",
    trajectory(
      p("Price level after each period", "Mức giá sau mỗi kỳ"),
      p(
        "Read the direction and slope of each segment: lower positive inflation slows the rise, while negative inflation lowers the index.",
        "Đọc chiều và độ dốc từng đoạn: lạm phát dương thấp hơn làm giá tăng chậm, còn lạm phát âm làm chỉ số giảm.",
      ),
      p("Price index", "Chỉ số giá"),
      periods,
      ([a, b, c]) => [a, a * (1 + b / 100), a * (1 + b / 100) * (1 + c / 100)],
    ),
  ],
  [
    "micro-externality",
    waterfall(
      [
        p("Buyer benefit", "Lợi ích người mua"),
        p("− Private cost", "− Chi phí tư nhân"),
        p("− External cost", "− Ngoại phí"),
      ],
      ([a, b, c]) => [a, -b, -c],
      p(
        "Private surplus versus social surplus",
        "Thặng dư tư nhân và thặng dư xã hội",
      ),
      p(
        "The intermediate level omits third-party damage. Compare its sign to the final social result.",
        "Mức trung gian chưa trừ thiệt hại bên thứ ba. So dấu của mức đó với kết quả xã hội cuối cùng.",
      ),
    ),
  ],
  [
    "research-interval",
    interval(
      p("Estimate and its uncertainty bounds", "Ước lượng và cận bất định"),
      p("Effect on the original scale", "Tác động theo thang gốc"),
      p(
        "The endpoints determine width. The contrasting point is the estimate; it need not be centered. Check whether the range includes zero.",
        "Hai đầu mút quyết định độ rộng. Điểm khác màu là ước lượng và không nhất thiết ở giữa. Xem khoảng có chứa không hay không.",
      ),
      ([a, b, c]) => [a, b, c],
    ),
  ],
  [
    "ds-missing-envelope",
    interval(
      p(
        "Rates compatible with unknown outcomes",
        "Các tỷ lệ có thể có khi thiếu kết quả",
      ),
      p("Success rate (%)", "Tỷ lệ thành công (%)"),
      p(
        "The low endpoint treats every unknown outcome as a failure; the high endpoint treats all of them as successes. This is a bound, not a confidence interval.",
        "Cận thấp coi mọi kết quả chưa biết là thất bại; cận cao coi tất cả là thành công. Đây là khoảng giới hạn, không phải khoảng tin cậy.",
      ),
      ([a, b, c]) => [(100 * a) / (a + b + c), (100 * (a + c)) / (a + b + c)],
      [0, 100],
    ),
  ],
  [
    "ds-quantiles",
    (studio) => ({
      kind: "dot-strip",
      focus: {
        domain: [0, 40],
        label: p("Zoom to 0–40 minutes", "Phóng to khoảng 0–40 phút"),
      },
      title: p(
        "Observed durations and the median",
        "Thời lượng quan sát và trung vị",
      ),
      purpose: p(
        "Each dot is one ticket. The dashed mark is the median; repeated durations are stacked. The extreme ticket changes the spread, not the median in the first two cases.",
        "Mỗi chấm là một yêu cầu. Vạch đứt là trung vị; các giá trị lặp được xếp chồng. Yêu cầu kéo dài làm đổi độ phân tán, không đổi trung vị trong hai tình huống đầu.",
      ),
      axes: [
        p("Duration (minutes)", "Thời lượng (phút)"),
        p("Observed tickets", "Yêu cầu quan sát"),
      ],
      yDomain: [0, 3],
      yTicks: [],
      frames: frameFor(studio, (inputs) => {
        const count = new Map<number, number>();
        const median = studio.calculate(...inputs);
        return {
          lines: [
            {
              points: [
                [median, 0],
                [median, 3],
              ],
              tone: 1,
              dashed: true,
            },
          ],
          points: inputs.map((value) => {
            const level = (count.get(value) ?? 0) + 1;
            count.set(value, level);
            return { at: [value, level], tone: 0 };
          }),
        };
      }),
    }),
  ],
  [
    "research-change-control",
    trajectory(
      p(
        "Observed change versus a comparison-based trajectory",
        "Thay đổi quan sát so với quỹ đạo theo nhóm đối chiếu",
      ),
      p(
        "The dashed path applies the control group's change to the treated baseline. It is not the control group's level. The final vertical gap is the difference in changes.",
        "Đường đứt áp mức đổi của nhóm đối chiếu lên mốc đầu của nhóm can thiệp. Đây không phải mức của nhóm đối chiếu. Khoảng cách dọc cuối kỳ là chênh lệch thay đổi.",
      ),
      p("Outcome", "Kết quả đo"),
      [p("Before", "Trước"), p("After", "Sau")],
      ([a, b]) => [a, b],
      ([a, , c]) => [a, a + c],
      [
        p("Observed treated", "Nhóm can thiệp quan sát"),
        p("If it followed control change", "Nếu đổi như nhóm đối chiếu"),
      ],
    ),
  ],
  [
    "research-proposal-feasibility",
    (studio) => ({
      kind: "timeline",
      title: p(
        "Work that can overlap and work that must wait",
        "Việc có thể làm song song và việc phải chờ",
      ),
      purpose: p(
        "Approval and preparation start together. The pilot starts only after both finish, so shortening the shorter task does not advance the finish.",
        "Xin phê duyệt và chuẩn bị bắt đầu cùng lúc. Thí điểm chỉ bắt đầu khi cả hai hoàn thành, nên rút ngắn việc ngắn hơn không làm ngày kết thúc đến sớm.",
      ),
      axes: [
        p("Days from start", "Số ngày từ khi bắt đầu"),
        p("Activities", "Công việc"),
      ],
      yTicks: [
        [3, p("Approval", "Phê duyệt")],
        [2, p("Preparation", "Chuẩn bị")],
        [1, p("Pilot", "Thí điểm")],
      ],
      yDomain: [0.5, 3.5],
      frames: frameFor(studio, ([a, b, c]) => {
        const first = Math.max(a, b);
        return {
          rects: [
            [0, a, 2.72, 3.28, 1],
            [0, b, 1.72, 2.28, 1],
            [first, first + c, 0.72, 1.28, 0],
          ],
          lines: [
            {
              points: [
                [first, 0.5],
                [first, 3.5],
              ],
              tone: 2,
              dashed: true,
            },
          ],
        };
      }),
    }),
  ],
  [
    "uel-mining-visualization",
    (studio) => ({
      kind: "bin-density",
      title: p(
        "One histogram bin: area, not just height",
        "Một lớp histogram: diện tích, không chỉ chiều cao",
      ),
      purpose: p(
        "Use the same scale in both cases. When the bin doubles in width at the same share of observations, its density halves and its area stays the same. Only one bin is known here.",
        "Dùng cùng thang đo cho hai tình huống. Khi độ rộng lớp gấp đôi mà tỷ phần quan sát giữ nguyên, mật độ giảm một nửa và diện tích không đổi. Ở đây chỉ biết một lớp.",
      ),
      axes: [
        p("Position within the bin (minutes)", "Vị trí trong lớp (phút)"),
        studio.result,
      ],
      xDomain: [0, Math.max(...studio.examples.map(([, input]) => input[2]))],
      yDomain: [
        0,
        Math.max(
          ...studio.examples.map(([, input]) => studio.calculate(...input)),
        ),
      ],
      frames: frameFor(studio, (inputs) => ({
        rects: [[0, inputs[2], 0, studio.calculate(...inputs), 0]],
      })),
    }),
  ],
  [
    "uel-finance-r-r-structures",
    trajectory(
      p(
        "Value of a portfolio that starts at 100",
        "Giá trị danh mục khi bắt đầu từ 100",
      ),
      p(
        "Each period starts at the previous ending value. A gain and a loss of the same percentage do not generally cancel.",
        "Mỗi kỳ bắt đầu từ giá trị cuối kỳ trước. Tăng và giảm cùng tỷ lệ thường không triệt tiêu nhau.",
      ),
      p("Value index (start = 100)", "Chỉ số giá trị (đầu kỳ = 100)"),
      [...periods, p("Period 3", "Kỳ 3")],
      ([a, b, c]) => [
        100,
        100 + a,
        (100 + a) * (1 + b / 100),
        (100 + a) * (1 + b / 100) * (1 + c / 100),
      ],
    ),
  ],
  [
    "uel-finance-r-r-derivatives",
    response(
      0,
      [75, 130],
      p("Call profit at expiry", "Lợi nhuận quyền chọn mua khi đáo hạn"),
      p(
        "The flat section is the premium loss below the strike. Above the strike, profit rises with spot but crosses zero only after recovering the premium.",
        "Đoạn ngang là khoản lỗ phí quyền chọn dưới giá thực hiện. Trên giá thực hiện, lợi nhuận tăng theo giá giao ngay nhưng chỉ dương sau khi bù phí.",
      ),
    ),
  ],
  [
    "uel-finance-r-r-pricing",
    response(
      1,
      [-100, 120],
      p(
        "Market excess return versus fitted asset return",
        "Tỷ suất vượt trội thị trường và tài sản ước tính",
      ),
      p(
        "Within a case, the slope is beta. Compare curves without treating the fitted relationship as outcomes observed in the market.",
        "Trong mỗi tình huống, độ dốc là beta. So sánh các đường nhưng không coi quan hệ ước lượng là kết quả quan sát ngoài thị trường.",
      ),
    ),
  ],
  [
    "uel-finance-python-numpy",
    response(
      2,
      [0, 100],
      p(
        "Portfolio return as allocation changes",
        "Tỷ suất danh mục theo tỷ trọng",
      ),
      p(
        "Keep the two asset returns fixed. At 0% in A the return equals B's; at 100% it equals A's.",
        "Giữ tỷ suất hai tài sản cố định. Tỷ trọng A bằng 0% cho tỷ suất của B; bằng 100% cho tỷ suất của A.",
      ),
    ),
  ],
  [
    "uel-finance-python-series",
    response(
      2,
      [0, 30],
      p(
        "Discount rate versus net present value",
        "Tỷ lệ chiết khấu và giá trị hiện tại thuần",
      ),
      p(
        "Higher discount rates reduce the present value of these positive receipts. Locate where net present value changes sign.",
        "Tỷ lệ chiết khấu cao hơn làm giảm giá trị hiện tại của các khoản thu dương. Tìm nơi giá trị hiện tại thuần đổi dấu.",
      ),
    ),
  ],
  [
    "uel-finance-python-volatility",
    response(
      1,
      [-8, 8],
      p(
        "Volatility forecast versus the previous surprise",
        "Dự báo biến động theo đổi mới kỳ trước",
      ),
      p(
        "For a fixed prior variance, equal positive and negative innovations give the same forecast because the innovation is squared.",
        "Khi giữ phương sai kỳ trước cố định, hai đổi mới trái dấu cùng độ lớn cho cùng dự báo vì đổi mới được bình phương.",
      ),
    ),
  ],
  [
    "uel-machine-learning-logistic",
    response(
      2,
      [-6, 8],
      p(
        "Logistic response for a fixed model",
        "Đường logistic với mô hình cố định",
      ),
      p(
        "Each curve fixes the intercept and slope. Use the highlighted feature value to read its probability, then look for the flattening toward 0% or 100%.",
        "Mỗi đường giữ hệ số chặn và hệ số dốc cố định. Đọc xác suất tại giá trị đã đánh dấu và quan sát đoạn thoải dần về 0% hoặc 100%.",
      ),
    ),
  ],
  [
    "uel-machine-learning-ensembles",
    response(
      2,
      [0, 100],
      p(
        "How dependence limits variance reduction",
        "Sự phụ thuộc giới hạn mức giảm phương sai",
      ),
      p(
        "Keep the number and variance of learners fixed within each case. At perfect positive correlation, averaging does not reduce variance.",
        "Giữ số mô hình và phương sai của từng mô hình cố định trong mỗi tình huống. Khi tương quan dương hoàn hảo, lấy trung bình không giảm phương sai.",
      ),
    ),
  ],
  [
    "uel-machine-learning-svm",
    (studio) => ({
      kind: "coordinate-diagram",
      title: p(
        "The point and its perpendicular projection",
        "Điểm và hình chiếu vuông góc của nó",
      ),
      purpose: p(
        "The line is x₁ + 2x₂ + b = 0. The dashed segment is perpendicular to it. Distance gives the magnitude; the side of the line gives the sign.",
        "Đường thẳng là x₁ + 2x₂ + b = 0. Đoạn nét đứt vuông góc với đường đó. Khoảng cách cho độ lớn; phía của đường cho dấu.",
      ),
      axes: [studio.variables[0], studio.variables[1]],
      xDomain: [-5, 5],
      yDomain: [-5, 5],
      equalUnits: true,
      frames: frameFor(studio, ([a, b, c]) => {
        const factor = (a + 2 * b + c) / 5;
        const projection: Point = [a - factor, b - 2 * factor];
        return {
          lines: [
            {
              points: [
                [-5, (5 - c) / 2],
                [5, (-5 - c) / 2],
              ],
              tone: 1,
            },
            { points: [[a, b], projection], tone: 2, dashed: true },
          ],
          points: [
            { at: projection, tone: 1 },
            { at: [a, b], tone: 0 },
          ],
        };
      }),
    }),
  ],
]);
