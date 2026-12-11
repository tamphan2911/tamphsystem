import type { BankQuestion } from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { mlFence } from "./machine-learning-remaster";
import {
  exactly,
  shared as s,
  type EvidenceCase,
  type EvidenceTopics,
} from "./ml-bank-evidence-types";
import { p } from "./module-kit";

const cases = {
  linear: [
    (n) => ({
      context: p(
        `A simulated weekly settlement series starts at ${100 + n} million VND. An analyst fits ARIMA(1,1,1) by passing the original levels.`,
        `Chuỗi thanh toán tuần giả lập bắt đầu ở mức ${100 + n} triệu đồng. Nhóm phân tích đưa các mức gốc vào ARIMA(1,1,1).`,
      ),
      ask: p(
        "What does q=1 add to this model?",
        "Thành phần q=1 bổ sung điều gì?",
      ),
      answers: [
        p(
          "One lag of the estimated innovation in the model for changes.",
          "Một độ trễ của sai số dự báo ước lượng trong mô hình cho mức thay đổi.",
        ),
        p(
          "An extra lag of the raw settlement level.",
          "Thêm một độ trễ của mức thanh toán gốc.",
        ),
        p(
          "One more difference of the input series.",
          "Thêm một lần lấy sai phân chuỗi đầu vào.",
        ),
      ],
    }),
    (n) => ({
      context: p(
        `Use annual rates in percent for the CAPM: the risk-free rate is 2, expected market return is ${6 + n}, and beta is 1.5. The result is the expected total return, not excess return.`,
        `Dùng tỷ suất theo %/năm trong CAPM: tỷ suất phi rủi ro bằng 2, tỷ suất thị trường kỳ vọng bằng ${6 + n}, beta bằng 1,5. Cần tính tỷ suất kỳ vọng của tài sản, chưa trừ phần phi rủi ro.`,
      ),
      code: `rf, expected_market, beta = 2, ${6 + n}, 1.5
print(rf + beta * (expected_market - rf))`,
      ask: exactly(),
      answers: [
        s((8 + 1.5 * n).toFixed(1)),
        s((6 + 1.5 * n).toFixed(1)),
        s((11 + 1.5 * n).toFixed(1)),
      ],
    }),
    (n) => ({
      context: p(
        `The series records one total per week, in millions of VND. To forecast the final week, history must end before its actual total of ${20 + n}. The code will fit a model to levels with d=1.`,
        `Chuỗi ghi tổng thanh toán mỗi tuần theo triệu đồng. Khi dự báo tuần cuối, chưa được dùng số thực tế ${20 + n} của tuần đó. Đoạn mã sẽ ước lượng mô hình trên chuỗi mức với d=1.`,
      ),
      code: `levels = [${12 + n}, ${15 + n}, ${14 + n}, ${20 + n}]
index = len(levels) - 1
history = ...  # input to ARIMA(history, order=(1, 1, 0))`,
      ask: p(
        "Which expression uses the right history and scale?",
        "Biểu thức nào dùng đúng dữ liệu quá khứ và đúng thang đo?",
      ),
      answers: [
        s("levels[:index]"),
        s("levels[:index + 1]"),
        s("[levels[i] - levels[i-1] for i in range(1, index)]"),
      ],
    }),
    (n) => ({
      context: p(
        `A team has monthly realized returns, all in percent. Month ${n + 4} is a stress scenario, not a training month. To estimate historical beta before that month, the team needs the same-period market and asset excess returns.`,
        `Nhóm có tỷ suất thực tế theo tháng, đều tính bằng phần trăm. Tháng ${n + 4} chỉ dùng để xây dựng kịch bản, không đưa vào huấn luyện. Để ước lượng beta trước tháng đó, cần tính phần sinh lợi vượt mức của thị trường và tài sản trong từng tháng.`,
      ),
      code: `rows = [(${n + 1}, 1, 2, 0.5), (${n + 2}, -1, -2, 0.6),
        (${n + 3}, 3, 4, 0.5), (${n + 4}, 5, 6, 0.7)]
# (month, market return, asset return, risk-free rate)
cutoff = ${n + 4}`,
      ask: p(
        "Which expression creates (predictor, outcome) pairs?",
        "Biểu thức nào tạo đúng các cặp (biến giải thích, biến kết quả)?",
      ),
      answers: [
        s("[(m-r, a-r) for t, m, a, r in rows if t < cutoff]"),
        s("[(m, a-r) for t, m, a, r in rows if t < cutoff]"),
        s("[(m-r, a-r) for t, m, a, r in rows if t <= cutoff]"),
      ],
    }),
    (n) => ({
      context: p(
        `On dates ${n + 61} to ${n + 66}, ARIMA(1,1,0) has MAE 0.37 million VND. A second run, ARIMA(1,1,1), reports 0.35 million on dates ${n + 64} to ${n + 69} because its fit failed earlier. Neither used future data at an individual origin.`,
        `Trên các kỳ ${n + 61} đến ${n + 66}, ARIMA(1,1,0) có MAE 0,37 triệu đồng. ARIMA(1,1,1) cho MAE 0,35 triệu trên các kỳ ${n + 64} đến ${n + 69} do không ước lượng được ở các kỳ trước. Tại mỗi mốc dự báo, cả hai cách đều không dùng dữ liệu tương lai.`,
      ),
      ask: p(
        "What should the analyst do before attributing lower error to the MA term?",
        "Cần làm gì trước khi kết luận phần MA giúp giảm sai số?",
      ),
      answers: [
        p(
          "Compare on identical forecast dates and separately report the earlier fitting failures.",
          "So sánh trên đúng cùng các kỳ dự báo và báo riêng các kỳ không ước lượng được.",
        ),
        p(
          "Compare the two MAEs as they are; six rows on each side guarantee comparability.",
          "So ngay hai MAE; mỗi cách có sáu dòng nên chắc chắn so được.",
        ),
        p(
          "Average the reported MAEs and treat that value as evidence for the MA term.",
          "Lấy trung bình hai MAE rồi dùng kết quả đó làm bằng chứng cho phần MA.",
        ),
      ],
    }),
    (n) => ({
      context: p(
        `Before month ${n + 8}, a historical regression gives beta 1.2 and intercept 0.1 percentage points on monthly excess returns. A report plugs in the market excess return observed at the end of month ${n + 8} and labels the result a live forecast and proof of CAPM.`,
        `Trước tháng ${n + 8}, hồi quy phần sinh lợi vượt mức theo tháng cho beta 1,2 và hệ số chặn 0,1 điểm phần trăm. Báo cáo thay vào phần sinh lợi vượt mức của thị trường chỉ biết vào cuối tháng ${n + 8}, rồi gọi đó là dự báo ngay đầu tháng và bằng chứng khẳng định CAPM.`,
      ),
      ask: p(
        "Which correction is warranted?",
        "Cần sửa cách diễn giải thế nào?",
      ),
      answers: [
        p(
          "Call it a conditional fitted value assessed after the fact; it neither supplies a live predictor nor establishes the expected-return model.",
          "Gọi đây là giá trị ước lượng theo biến động thị trường đã biết sau kỳ; kết quả không phải dự báo từ đầu kỳ và không khẳng định được mô hình lợi suất kỳ vọng.",
        ),
        p(
          "Keep the live label because an earlier estimate of beta makes the later market input available earlier.",
          "Vẫn gọi là dự báo đầu kỳ vì ước lượng beta từ trước giúp biết trước đầu vào thị trường.",
        ),
        p(
          "Treat the historical intercept as the risk-free rate and the fitted value as the CAPM expected total return.",
          "Coi hệ số chặn lịch sử là tỷ suất phi rủi ro và giá trị hồi quy là tỷ suất kỳ vọng theo CAPM.",
        ),
      ],
    }),
  ],
} satisfies EvidenceTopics;

const difficulty = { EASY: 0, MEDIUM: 2, HARD: 4 } as const;

export function mlRegressionBank(stock: BankQuestion[]) {
  const positions = { EASY: 0, MEDIUM: 0, HARD: 0 };
  return stock.flatMap((question) => {
    if (
      question.poolKey !== "machine-learning-linear" ||
      question.kind !== "SINGLE_CHOICE"
    )
      return [];
    const index = positions[question.difficulty]++;
    // Keep the six existing evidence variants and one full set of debugging variants.
    if (index >= 30 || index % 10 < 6) return [];
    const variant =
      Math.floor(index / 10) * 2 + Math.floor(((index % 10) - 6) / 2);
    const entry: EvidenceCase =
      cases.linear[difficulty[question.difficulty] + (index % 2)]!(variant);
    const correct = (variant + (index % 2)) % 3;
    const options = [...entry.answers.slice(1)];
    options.splice(correct, 0, entry.answers[0]);
    const prompt = (lang: 0 | 1) =>
      [
        entry.context[lang],
        entry.code && mlFence(entry.code),
        entry.ask[lang],
      ]
        .filter(Boolean)
        .join("\n\n");
    return [
      {
        stock: question,
        data: {
          prompt: prompt(0),
          promptVi: prompt(1),
          definition: { options: options.map((x) => x[0]), correct: [correct] },
          definitionVi: {
            options: options.map((x) => x[1]),
            correct: [correct],
          },
        },
      },
    ];
  });
}
