import { p, panel, type ReadingFigure } from "../lesson-figures/model";

const target = (id: string) => ({ id: "machine-learning-" + id });
const folds = ["1", "2", "3"] as const;

export const mlEvaluationFigures = {
  "ml-validation-cutoff": {
    kind: "plots",
    inline: true,
    target: target("learning-protocol-worked"),
    title: p(
      "Two dates determine what the model can learn",
      "Hai mốc thời gian quyết định dữ liệu huấn luyện",
    ),
    caption: p(
      "Each segment spans scoring to known outcome. At the end of day 20, A and B are eligible, C is awaiting its label, and D and E belong to the later cohort. A known label never allows use of a feature recorded after its scoring date.",
      "Mỗi đoạn nối ngày chấm đến ngày biết kết quả. Cuối ngày 20, A và B đủ điều kiện, C còn chờ nhãn, còn D và E thuộc đợt sau. Biết nhãn không cho phép dùng biến ghi sau ngày chấm.",
    ),
    panels: [
      panel(
        [p("Day", "Ngày"), p("Loan", "Khoản vay")],
        {
          lines: [
            ...[
              [8, 14],
              [12, 20],
              [18, 23],
              [21, 27],
              [24, 30],
            ].map(([start, end], i) => ({
              tone: i < 2 ? 0 : i === 2 ? 1 : 2,
              points: [
                [start!, 5 - i],
                [end!, 5 - i],
              ] as const,
            })),
            {
              tone: 3,
              dashed: true,
              points: [
                [20, 0.5],
                [20, 5.5],
              ],
            },
          ],
          points: [
            [8, 14],
            [12, 20],
            [18, 23],
            [21, 27],
            [24, 30],
          ].flatMap(([start, end], i) =>
            [start!, end!].map((x) => ({
              at: [x, 5 - i] as const,
              tone: i < 2 ? 0 : i === 2 ? 1 : 2,
            })),
          ),
        },
        {
          xDomain: [5, 31],
          yDomain: [0.5, 5.5],
          yTicks: ["A", "B", "C", "D", "E"].map(
            (key, i) => [5 - i, p(key, key)] as const,
          ),
          xTicks: [8, 12, 16, 20, 24, 28].map(
            (day) => [day, p(String(day), String(day))] as const,
          ),
          legend: [
            p("Eligible", "Đủ điều kiện"),
            p("Pending", "Chờ nhãn"),
            p("Later cohort", "Đợt sau"),
            p("Freeze date", "Ngày chốt"),
          ],
        },
        undefined,
        "timeline",
      ),
    ],
  },
  "ml-threshold-confusion": {
    kind: "matrix",
    inline: true,
    target: target("logistic-threshold-calibration-worked"),
    title: p(
      "One threshold change, three results to check",
      "Đổi một ngưỡng, kiểm tra ba kết quả",
    ),
    caption: p(
      "For the four validation rows in this lesson. Lowering the threshold catches one more actual miss but overloads a review team that can handle only two cases. These counts cannot establish probability calibration.",
      "Tính trên bốn hồ sơ kiểm định trong bài. Hạ ngưỡng phát hiện thêm một hồ sơ thực sự trễ, nhưng vượt mức hai hồ sơ nhóm có thể rà soát. Các số đếm này không đủ để đánh giá hiệu chỉnh xác suất.",
    ),
    corner: p("Rule", "Quy tắc"),
    columns: [
      p("Reviews", "Rà soát"),
      p("Precision", "Precision"),
      p("Recall", "Recall"),
    ],
    rows: [
      {
        label: p("p ≥ 0.70", "p ≥ 0,70"),
        cells: [p("2", "2"), p("1/2", "1/2"), p("1/2", "1/2")],
      },
      {
        label: p("p ≥ 0.55", "p ≥ 0,55"),
        cells: [p("3", "3"), p("2/3", "2/3"), p("2/2", "2/2")],
      },
    ],
  },
  "ml-time-folds": {
    kind: "matrix",
    inline: true,
    target: target("learning-protocol-practice"),
    title: p(
      "A held-out test is not another tuning fold",
      "Tập kiểm tra cuối không phải lượt chọn mô hình",
    ),
    caption: p(
      "An expanding-window example with ordered blocks. Fit transformations on each train window only. Reserve block 5 for one final evaluation after choosing the model; it never participates in tuning.",
      "Ví dụ cửa sổ mở rộng trên các khối theo thời gian. Chỉ học biến đổi dữ liệu trên cửa sổ huấn luyện của từng lượt. Giữ khối 5 để đánh giá cuối sau khi chốt mô hình, không dùng để chọn mô hình.",
    ),
    corner: p("Run", "Lượt"),
    columns: [
      p("Fit blocks", "Khối huấn luyện"),
      p("Validation", "Kiểm định"),
      p("Final test", "Kiểm tra cuối"),
    ],
    rows: [
      ...folds.map((fold, i) => ({
        label: p("Fold " + fold, "Lượt " + fold),
        cells: [
          p(["1", "1–2", "1–3"][i]!, ["1", "1–2", "1–3"][i]!),
          p(String(i + 2), String(i + 2)),
          p("—", "—"),
        ],
      })),
      {
        label: p("Frozen model", "Mô hình đã chốt"),
        cells: [p("1–4", "1–4"), p("—", "—"), p("5", "5")],
        tone: "result",
      },
    ],
  },
} satisfies Record<string, ReadingFigure>;

export const mlEvaluationFigureBySession = new Map(
  Object.entries(mlEvaluationFigures).map(([key, figure]) => [
    figure.target.id,
    key,
  ]),
);
