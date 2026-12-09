import {
  hasRotationCapacity,
  slotKey,
  type BankQuestion,
  type Rule,
} from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import {
  rFinanceCourseId,
  rFinanceSection,
  rFinanceSections,
} from "./r-finance-remaster";
import type { Text } from "./types";

type Bug = readonly [code: string, explanation: Text];

const bugs: Record<keyof typeof rFinanceSections, readonly Bug[]> = {
  "r-basics": [
    [
      "x[1] * (1 + x[2]) - x[3]",
      [
        "Uses the interest rate as a fraction without dividing by 100.",
        "Dùng ngay lãi suất như một tỷ lệ, chưa chia cho 100.",
      ],
    ],
    [
      "(x[1] - x[3]) * (1 + x[2] / 100)",
      [
        "Deducts the fee before calculating interest.",
        "Trừ phí trước khi tính lãi.",
      ],
    ],
    [
      "x[1] * (1 + x[2] / 100) + x[3]",
      [
        "Adds the fee to the balance instead of deducting it.",
        "Cộng phí vào số dư thay vì trừ đi.",
      ],
    ],
    [
      "x[1] * x[2] / 100 - x[3]",
      [
        "Returns the interest after fees, not the closing balance.",
        "Chỉ trả về tiền lãi sau phí, không cộng vốn ban đầu.",
      ],
    ],
  ],
  "r-structures": [
    [
      "sum(x)",
      [
        "Adds the returns instead of compounding them.",
        "Cộng các lợi suất thay vì tính lãi, lỗ lũy kế.",
      ],
    ],
    [
      "100 * prod(1 + x / 100)",
      [
        "Reports the ending value on a base of 100, not its gain or loss.",
        "Trả về giá trị cuối kỳ trên mốc 100 chứ chưa tính phần lãi hoặc lỗ.",
      ],
    ],
    [
      "prod(1 + x / 100) - 1",
      [
        "Returns a fraction rather than a percentage.",
        "Trả kết quả dưới dạng tỷ lệ, chưa đổi sang phần trăm.",
      ],
    ],
    [
      "100 * (prod(1 + x[1:2] / 100) - 1)",
      ["Leaves out the third period.", "Bỏ sót kỳ thứ ba."],
    ],
  ],
  "r-charts": [
    [
      "c(sum(x < -1, na.rm = TRUE), sum(!is.na(x)))",
      [
        "Excludes the boundary value of −1%.",
        "Bỏ sót ngày có lợi suất đúng −1%.",
      ],
    ],
    [
      "c(sum(x <= -1), sum(!is.na(x)))",
      [
        "One missing return can make the first count NA.",
        "Chỉ một ô thiếu cũng có thể khiến số đếm thứ nhất thành NA.",
      ],
    ],
    [
      "c(sum(x <= -1, na.rm = TRUE), length(x))",
      [
        "Includes missing returns in the number of observed days.",
        "Tính cả ngày không có dữ liệu vào tổng số ngày đã quan sát.",
      ],
    ],
    [
      "c(sum(!is.na(x)), sum(x <= -1, na.rm = TRUE))",
      [
        "Reverses the two counts.",
        "Trả về hai số theo thứ tự ngược với đề bài.",
      ],
    ],
  ],
  "r-series": [
    [
      "diff(rev(x))",
      [
        "Walks backward through the dates instead of taking later minus earlier.",
        "Đi từ ngày sau về ngày trước nên thứ tự và dấu không đúng.",
      ],
    ],
    [
      "diff(x[!is.na(x)])",
      [
        "Drops missing days and compares some nonadjacent dates.",
        "Bỏ ngày thiếu dữ liệu nên có thể so hai ngày không liền nhau.",
      ],
    ],
    [
      "abs(diff(x))",
      [
        "Drops the sign of decreases.",
        "Làm mất dấu âm ở những ngày số dư giảm.",
      ],
    ],
    [
      "x[-1] - x[1]",
      [
        "Compares every day with the first instead of the immediately preceding day.",
        "So mọi ngày với ngày đầu, không phải ngày liền trước.",
      ],
    ],
  ],
  "r-risk": [
    [
      "c(sum(-x >= 2, na.rm = TRUE), sum(!is.na(x)))",
      [
        "Counts a loss exactly at the limit as a breach.",
        "Tính cả phiên lỗ đúng ngưỡng.",
      ],
    ],
    [
      "c(sum(x > 2, na.rm = TRUE), sum(!is.na(x)))",
      [
        "Counts large gains instead of large losses.",
        "Đếm phiên lãi trên 2% thay vì phiên lỗ trên 2%.",
      ],
    ],
    [
      "c(sum(-x > 2, na.rm = TRUE), length(x))",
      [
        "Treats missing returns as observed in the second count.",
        "Tính cả phiên thiếu lợi suất vào tổng số phiên có dữ liệu.",
      ],
    ],
    [
      "c(sum(abs(x) > 2, na.rm = TRUE), sum(!is.na(x)))",
      [
        "Counts moves in both directions instead of losses only.",
        "Đếm cả biến động tăng lẫn giảm, không chỉ những phiên lỗ.",
      ],
    ],
  ],
  "r-pricing": [
    [
      "x[1] + x[2] * x[3]",
      [
        "Uses the full market return rather than the market excess return.",
        "Dùng toàn bộ lợi suất thị trường, chưa trừ lãi suất phi rủi ro.",
      ],
    ],
    [
      "x[2] * (x[3] - x[4])",
      [
        "Omits the intercept even when it is nonzero.",
        "Bỏ hệ số chặn alpha ngay cả khi alpha khác 0.",
      ],
    ],
    [
      "x[1] + x[2] * (x[4] - x[3])",
      [
        "Subtracts the market return from the risk-free rate.",
        "Đảo thứ tự phép trừ giữa lợi suất thị trường và lãi suất phi rủi ro.",
      ],
    ],
    [
      "(x[1] + x[2]) * (x[3] - x[4])",
      [
        "Scales the intercept by market excess return instead of adding it afterward.",
        "Nhân cả alpha với chênh lệch lợi suất thay vì chỉ nhân beta.",
      ],
    ],
  ],
  "r-volatility": [
    [
      "x[1] + x[2] * x[4] + x[3] * x[5]",
      [
        "Uses the signed error itself instead of its square.",
        "Dùng sai số có dấu thay vì bình phương sai số.",
      ],
    ],
    [
      "x[1] + x[2] * x[4]^2",
      [
        "Omits the carryover from the previous variance.",
        "Bỏ phần ảnh hưởng của phương sai kỳ trước.",
      ],
    ],
    [
      "x[2] * x[4]^2 + x[3] * x[5]",
      ["Omits the constant.", "Bỏ hằng số trong công thức."],
    ],
    [
      "sqrt(x[1] + x[2] * x[4]^2 + x[3] * x[5])",
      [
        "Returns a standard deviation instead of a variance.",
        "Trả về độ lệch chuẩn thay vì phương sai.",
      ],
    ],
  ],
  "r-portfolios": [
    [
      "x[1]^2 * x[2] + (1 - x[1])^2 * x[3]",
      [
        "Leaves out the covariance terms.",
        "Bỏ cả hai số hạng hiệp phương sai.",
      ],
    ],
    [
      "x[1]^2 * x[2] + (1 - x[1])^2 * x[3] + x[1] * (1 - x[1]) * x[4]",
      [
        "Includes only one of the two equal covariance terms.",
        "Chỉ tính một trong hai số hạng hiệp phương sai bằng nhau.",
      ],
    ],
    [
      "x[1] * x[2] + (1 - x[1]) * x[3] + 2 * x[1] * (1 - x[1]) * x[4]",
      [
        "Fails to square the weights in the two asset variance terms.",
        "Chưa bình phương tỷ trọng trong hai số hạng phương sai riêng.",
      ],
    ],
    [
      "x[1]^2 * x[2] + (1 - x[1])^2 * x[3] + 2 * x[1] * (1 - x[1]) * abs(x[4])",
      [
        "Changes a negative covariance into a positive one.",
        "Biến hiệp phương sai âm thành số dương.",
      ],
    ],
  ],
  "r-derivatives": [
    [
      "c(x[1] - x[2], x[1] - x[2] - x[3])",
      [
        "Lets the payoff go below zero when the option is not exercised.",
        "Cho phép khoản nhận âm ngay cả khi người mua không thực hiện quyền.",
      ],
    ],
    [
      "p <- max(x[1] - x[2], 0)\n  c(p, p)",
      [
        "Omits the premium from profit.",
        "Quên trừ phí quyền chọn khi tính lãi hoặc lỗ.",
      ],
    ],
    [
      "p <- max(x[1] - x[2], 0)\n  c(p, max(p - x[3], 0))",
      [
        "Prevents profit from being negative, even though the premium has been paid.",
        "Ép lãi hoặc lỗ không âm, dù người mua đã trả phí.",
      ],
    ],
    [
      "p <- max(x[2] - x[1], 0)\n  c(p, p - x[3])",
      [
        "Uses the payoff of a put instead of a call.",
        "Tính khoản nhận của quyền chọn bán thay vì quyền chọn mua.",
      ],
    ],
  ],
  "r-indicators": [
    [
      "m <- mean(x)\n  c(m, as.integer(x[4] > m))",
      [
        "Includes today's price in the average of earlier prices.",
        "Đưa giá hôm nay vào mức trung bình của các phiên trước.",
      ],
    ],
    [
      "m <- mean(x[1:3])\n  c(m, as.integer(x[4] >= m))",
      [
        "Signals even when today's close merely equals the average.",
        "Phát tín hiệu cả khi giá hôm nay chỉ bằng mức trung bình.",
      ],
    ],
    [
      "m <- mean(x[1:3])\n  c(m, as.integer(x[4] < m))",
      [
        "Signals below the threshold instead of above it.",
        "Phát tín hiệu khi giá thấp hơn ngưỡng thay vì cao hơn.",
      ],
    ],
    [
      "m <- mean(x[1:2])\n  c(m, as.integer(x[4] > m))",
      [
        "Uses only two prior closes instead of three.",
        "Chỉ lấy hai giá đóng cửa trước đó thay vì ba.",
      ],
    ],
  ],
  "r-ml": [
    [
      "e <- x[3:4] - x[1:2]\n  c(mean(e), mean(abs(e)))",
      [
        "Reverses the sign of the difference between actual and forecast.",
        "Đảo dấu sai số vì lấy dự báo trừ số thực tế.",
      ],
    ],
    [
      "e <- x[1:2] - x[3:4]\n  c(mean(e), abs(mean(e)))",
      [
        "Takes the absolute value after averaging, so errors can cancel.",
        "Lấy trị tuyệt đối sau khi tính trung bình nên sai số trái dấu vẫn triệt tiêu nhau.",
      ],
    ],
    [
      "e <- x[1:2] - x[3:4]\n  c(mean(abs(e)), mean(e))",
      [
        "Returns the measures in reverse order.",
        "Trả về hai chỉ tiêu theo thứ tự ngược với đề bài.",
      ],
    ],
    [
      "e <- x[1:2] - x[3:4]\n  c(mean(e), mean(e^2))",
      [
        "Returns mean squared error instead of mean absolute error.",
        "Tính trung bình bình phương sai số thay vì trung bình trị tuyệt đối.",
      ],
    ],
  ],
};

const code = (body: string) =>
  "```r\nsolve <- function(x) {\n  " + body + "\n}\n```";

const reviewCases: Record<keyof typeof bugs, number[][]> = {
  "r-basics": [
    [200, 0, 5],
    [175, 4, 0],
    [800, 0.75, 12],
    [65, 8, 9],
  ],
  "r-structures": [
    [0, 0, 8],
    [12, 0, -12],
    [3, 3, 3],
    [-8, -4, -2],
  ],
  "r-charts": [
    [-1, -1, 0, 2],
    [NaN, -3, 0, NaN],
    [0, 1, 3, 4],
    [-7, -2, -1, -0.9],
  ],
  "r-series": [
    [12, 12, 12, 12],
    [10, 14, NaN, 3],
    [NaN, 8, 7, 10],
    [14, 11, 14, 11],
  ],
  "r-risk": [
    [-2, -2, 0, 8],
    [NaN, NaN, -3, 3],
    [0, 3, 4, 5],
    [-3, -4, -5, -6],
  ],
  "r-pricing": [
    [0.4, 0, 6, 1],
    [-0.1, 1, 5, 2],
    [0, 1, 1, 4],
    [0.2, 2, 1, 3],
  ],
  "r-volatility": [
    [0.4, 0, 0.6, 3, 2],
    [0.3, 0.1, 0, -4, 5],
    [0.4, 0.2, 0.4, 2, 3],
    [0.4, 0.2, 0.4, -2, 3],
  ],
  "r-portfolios": [
    [0, 4, 16, 2],
    [0.25, 4, 9, 0],
    [0.6, 1, 4, -1],
    [0.4, 9, 9, 9],
  ],
  "r-derivatives": [
    [104, 100, 6],
    [108, 100, 8],
    [110, 100, 0],
    [85, 90, 4],
  ],
  "r-indicators": [
    [12, 10, 11, 10],
    [12, 10, 11, 11],
    [8, 9, 19, 11],
    [16, 12, 8, 13],
  ],
  "r-ml": [
    [11, 12, 8, 8],
    [4, 8, 7, 10],
    [12, 9, 12, 6],
    [10, 21, 8, 27],
  ],
};

export function rFinanceReview(sessionId: string, previous: Rule[]) {
  const blueprint = previous.map((rule) => ({
    ...rule,
    kind: "SINGLE_CHOICE" as const,
  }));
  const questions: BankQuestion[] = [];
  const generated = new Set<string>();
  for (const rule of blueprint) {
    if (rule.difficulty === "EASY") continue;
    const slot = slotKey(rule);
    if (generated.has(slot)) continue;
    generated.add(slot);
    const key = rule.poolKey?.startsWith(`${rFinanceCourseId}-`)
      ? rule.poolKey.slice(rFinanceCourseId.length + 1)
      : "";
    const plan = rFinanceSection(key);
    if (!plan) throw new Error(`Unknown R review scope: ${slot}`);
    const scope = key as keyof typeof bugs;
    const errors = bugs[scope];
    const hard = rule.difficulty === "HARD";
    // Keep the published assessment variants stable when coding tests change.
    const rows =
      scope === "r-structures"
        ? [plan.cases[0]!, [5, 4, 0], plan.cases[2]!]
        : plan.cases;
    const all = errors.flatMap(([incorrect, reason], bug) =>
      errors.flatMap(([, otherReason], other) =>
        (hard ? other === bug : other <= bug)
          ? []
          : [...rows, ...reviewCases[scope]].map((row, scenario) => {
              const third =
                (other + 1) % errors.length === bug
                  ? (other + 2) % errors.length
                  : (other + 1) % errors.length;
              const order = (bug + other + scenario) % 3;
              const options = (lang: 0 | 1) => {
                if (!hard) return ["A", "B", "C"];
                const choices = [otherReason[lang], errors[third]![1][lang]];
                choices.splice(order, 0, reason[lang]);
                return choices;
              };
              const stem = (lang: 0 | 1) => {
                const input = plan.columns[lang]
                  .map(
                    (label, i) =>
                      `${label}: ${Number.isNaN(row[i]) ? "NA" : String(row[i]).replace(".", lang ? "," : ".")}`,
                  )
                  .join(" · ");
                const bodies = [errors[other]![0], errors[third]![0]];
                bodies.splice(order, 0, incorrect);
                return [
                  plan.task[lang],
                  `${lang ? "Một dòng dữ liệu mẫu" : "Example data row"}: ${input}.`,
                  hard
                    ? lang
                      ? "Giả sử sẽ có thêm các dòng dữ liệu khác cùng cấu trúc. Vì sao hàm dưới đây không đáp ứng đúng yêu cầu?"
                      : "Assume further rows have the same format. Why doesn't this function meet the specification?"
                    : lang
                      ? `Khi kiểm tra các hàm dưới đây, một bạn ghi chú: “${reason[lang]}” Nhận xét đó nói về hàm nào?`
                      : `A reviewer left this comment about one function: “${reason[lang]}” Which function does the comment describe?`,
                  hard
                    ? code(incorrect)
                    : bodies
                        .map((body, i) => `${"ABC"[i]})\n\n${code(body)}`)
                        .join("\n\n"),
                ].join("\n\n");
              };
              return {
                prompt: stem(0),
                promptVi: stem(1),
                definition: { options: options(0), correct: [order] },
                definitionVi: { options: options(1), correct: [order] },
              };
            }),
      ),
    );
    const seen = new Set<string>();
    const unique = all.filter(({ prompt }) => {
      if (seen.has(prompt)) return false;
      seen.add(prompt);
      return true;
    });
    questions.push(
      ...unique.map((question, i) => ({
        ...question,
        id: `${sessionId}-code-v1-${key}-${rule.difficulty.toLowerCase()}-${i}`,
        poolKey: rule.poolKey,
        kind: "SINGLE_CHOICE" as const,
        difficulty: rule.difficulty,
      })),
    );
  }
  if (
    !hasRotationCapacity(
      blueprint.filter(({ difficulty }) => difficulty !== "EASY"),
      questions,
    )
  )
    throw new Error(`Insufficient R code questions: ${sessionId}`);
  return { blueprint, questions };
}
