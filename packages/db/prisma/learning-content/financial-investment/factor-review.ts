import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { investmentFactorsId as id } from "./textbook";

const series = <T>(make: (i: number) => T) =>
  Array.from({ length: 10 }, (_, i) => make(i + 1));
const fmt = (n: number, digits = 2): Text =>
  p(n.toFixed(digits), n.toFixed(digits).replace(".", ","));
const pct = (n: number): Text => {
  const [en, vi] = fmt(n);
  return p(`${en}%`, `${vi}%`);
};
const label = (k: Text, v: Text) => p(`${k[0]}: ${v[0]}`, `${k[1]}: ${v[1]}`);
const card = (
  en: string,
  vi: string,
  answerEn: string,
  answerVi: string,
): Pair => [p(en, vi), p(answerEn, answerVi)];

const foundations = [
  one(
    p(
      "What does beta estimate in a single-index regression?",
      "Beta trong hồi quy một chỉ số ước lượng điều gì?",
    ),
    p(
      "Sensitivity to a change in the chosen market excess return",
      "Độ nhạy với thay đổi của tỷ suất thị trường vượt tiền",
    ),
    p(
      "The percentage of capital invested in the index",
      "Tỷ lệ vốn đang đầu tư vào chỉ số",
    ),
    p(
      "The sample standard deviation of active returns",
      "Độ lệch chuẩn mẫu của chênh lệch so chuẩn",
    ),
    p("The constant monthly net fee", "Mức phí ròng cố định theo tháng"),
  ),
  one(
    p(
      "Which risk may remain after adding holdings driven by the same factor?",
      "Nếu thêm các khoản cùng chịu một nhân tố, rủi ro nào vẫn có thể còn?",
    ),
    p("Common-factor exposure", "Rủi ro do tiếp xúc với nhân tố chung"),
    p("Only a single fixed fee", "Chỉ còn một khoản phí cố định"),
    p("Nothing if the count exceeds ten", "Không còn gì nếu nắm hơn mười mã"),
    p(
      "Only cash-rate certainty",
      "Chỉ còn tính chắc chắn của tỷ suất phần tiền",
    ),
  ),
  one(
    p(
      "When is variance equal to explained variance plus residual variance in the single-factor model?",
      "Khi nào phương sai tổng bằng phần giải thích được cộng phương sai phần dư trong mô hình một nhân tố?",
    ),
    p(
      "When the residual is uncorrelated with the factor and conventions are consistent",
      "Khi phần dư không tương quan với nhân tố và cách tính nhất quán",
    ),
    p(
      "Whenever beta is positive, even with correlated residuals",
      "Chỉ cần beta dương, kể cả khi phần dư tương quan với nhân tố",
    ),
    p(
      "If the cash rate equals the portfolio return",
      "Nếu tỷ suất phần tiền bằng tỷ suất danh mục",
    ),
    p(
      "Only if the portfolio has no factor loading",
      "Chỉ khi danh mục không có hệ số tiếp xúc",
    ),
  ),
  one(
    p(
      "What is on the horizontal axis of the CAPM security market line?",
      "Trục ngang của đường thị trường chứng khoán theo CAPM là gì?",
    ),
    p("Market beta", "Beta thị trường"),
    p("Tracking error", "Độ lệch chuẩn của chênh lệch so chuẩn"),
    p("Realized portfolio return", "Tỷ suất thực tế của danh mục"),
    p("Asset price in VND", "Giá tài sản bằng đồng Việt Nam"),
  ),
  one(
    p(
      "Does an estimated factor loading establish a positive expected premium?",
      "Hệ số nhạy cảm ước lượng có chứng minh phần bù kỳ vọng dương không?",
    ),
    p(
      "No. A sensitivity is not an expected factor premium",
      "Không. Độ nhạy khác phần bù của nhân tố",
    ),
    p(
      "Yes, if any input is quoted in VND",
      "Có, nếu một dữ kiện được tính bằng đồng Việt Nam",
    ),
    p(
      "Yes, a loading is always a fee-adjusted premium",
      "Có, hệ số luôn là phần bù sau phí",
    ),
    p(
      "Yes, but only when the factor is omitted",
      "Có, nhưng chỉ khi bỏ nhân tố khỏi mô hình",
    ),
  ),
  one(
    p(
      "How is historical tracking error defined in this unit?",
      "Bài này định nghĩa tracking error lịch sử thế nào?",
    ),
    p(
      "Sample standard deviation of matched active returns",
      "Độ lệch chuẩn mẫu của chênh lệch so chuẩn từng kỳ",
    ),
    p(
      "Difference between the standard deviations of the two total-return series",
      "Hiệu hai độ lệch chuẩn của hai chuỗi tỷ suất toàn phần",
    ),
    p(
      "The arithmetic mean of portfolio total returns",
      "Trung bình số học của chuỗi tỷ suất danh mục",
    ),
    p(
      "Market variance divided by the beta coefficient",
      "Phương sai thị trường chia beta",
    ),
  ),
  one(
    p(
      "Which is required before comparing periodic returns?",
      "Trước khi so tỷ suất từng kỳ, cần làm gì?",
    ),
    p(
      "Align dates, currency, income and fee basis",
      "Thống nhất ngày, đồng tiền, cách tính thu nhập và phí",
    ),
    p(
      "Sort the two series independently",
      "Sắp xếp hai chuỗi riêng theo độ lớn",
    ),
    p(
      "Use price return for the benchmark even if actual reinvests income",
      "Dùng chỉ số giá cho chuẩn dù danh mục tái đầu tư thu nhập",
    ),
    p(
      "Select the weakest benchmark after observing all results",
      "Xem xong kết quả rồi chọn chuẩn kém nhất",
    ),
  ),
  one(
    p(
      "When is the information ratio undefined in this unit?",
      "Khi nào tỷ số thông tin không xác định trong bài này?",
    ),
    p("When tracking error is zero", "Khi tracking error bằng 0"),
    p(
      "Whenever the mean active return is negative and tracking error is positive",
      "Khi chênh lệch bình quân âm và tracking error dương",
    ),
    p(
      "Whenever both monthly returns are in the same currency",
      "Khi tỷ suất tháng của cả hai cùng một đồng tiền",
    ),
    p("Only when the market beta is zero", "Chỉ khi beta thị trường bằng 0"),
  ),
  one(
    p(
      "What can a positive fitted intercept alone establish about manager skill?",
      "Chỉ từ hệ số chặn dương thì kết luận được gì về năng lực quản lý?",
    ),
    p(
      "It cannot establish skill without further evidence",
      "Chưa thể kết luận năng lực nếu thiếu bằng chứng bổ sung",
    ),
    p(
      "The manager will always beat policy",
      "Người quản lý sẽ luôn vượt chuẩn",
    ),
    p("The policy benchmark must be replaced", "Phải thay chuẩn chính sách"),
    p(
      "The residual variance is exactly zero",
      "Phương sai phần dư đúng bằng 0",
    ),
  ),
  one(
    p(
      "A scenario combines a market loss and a currency gain. What does its result measure?",
      "Một kịch bản cho thị trường giảm và tỷ giá tăng. Kết quả đo gì?",
    ),
    p(
      "A conditional impact if both specified shocks occur",
      "Tác động nếu cả hai cú sốc đã nêu xảy ra",
    ),
    p("The joint probability of the shocks", "Xác suất hai cú sốc cùng xảy ra"),
    p("A guaranteed maximum loss", "Mức lỗ lớn nhất được bảo đảm"),
    p(
      "A change in legal investment limits",
      "Một thay đổi quy định về giới hạn đầu tư",
    ),
  ),
];

const beta = series((n) =>
  one(
    p(
      `Market excess return variance is 0.0020 and covariance with the fund is ${fmt(0.001 + n * 0.0001, 4)[0]}. What is the fund beta?`,
      `Phương sai tỷ suất thị trường vượt tiền là 0,0020, hiệp phương sai với quỹ là ${fmt(0.001 + n * 0.0001, 4)[1]}. Beta của quỹ bằng bao nhiêu?`,
    ),
    fmt((10 + n) / 20),
    fmt((10 + n) / 10),
    fmt((10 + n) / 40),
    fmt(0),
  ),
);
const capm = series((n) => {
  const b = (8 + n) / 10,
    value = 3 + 5 * b;
  return both(
    p(
      `Annual cash return is 3%, market premium is 5%, and beta is ${fmt(b)[0]}. Which two statements follow under the CAPM assumptions?`,
      `Tỷ suất năm của phần tiền là 3%, phần bù thị trường 5%, beta ${fmt(b)[1]}. Hai nhận định nào đúng theo giả định CAPM?`,
    ),
    label(
      p("Model expected return", "Tỷ suất kỳ vọng theo mô hình"),
      pct(value),
    ),
    p(
      "The figure is not a guaranteed realized return",
      "Con số không phải tỷ suất thực tế được bảo đảm",
    ),
    label(
      p("Model expected return", "Tỷ suất kỳ vọng theo mô hình"),
      pct(8 * b + 3),
    ),
    p(
      "The model uses total volatility in place of beta",
      "Mô hình dùng độ biến động tổng thay beta",
    ),
  );
});
const intercept = series((n) => {
  const b = (10 + n) / 20,
    alpha = 2 - 2 * b;
  return both(
    p(
      `In a fitted monthly model, mean market excess return is 2%, mean fund excess return is 2%, and estimated beta is ${fmt(b)[0]}. Select two correct interpretations.`,
      `Trong hồi quy theo tháng, tỷ suất vượt tiền trung bình của thị trường và quỹ đều bằng 2%; beta ước lượng ${fmt(b)[1]}. Chọn hai nhận định đúng.`,
    ),
    label(
      p("Fitted monthly intercept", "Hệ số chặn ước lượng theo tháng"),
      pct(alpha),
    ),
    p(
      "This intercept depends on the fitted specification and sample",
      "Hệ số chặn phụ thuộc đặc tả và mẫu ước lượng",
    ),
    label(
      p("Fitted monthly intercept", "Hệ số chặn ước lượng theo tháng"),
      pct(2 + 2 * b),
    ),
    p(
      "Matching mean excess returns establishes equal tracking error",
      "Hai tỷ suất vượt tiền bình quân bằng nhau chứng minh tracking error bằng nhau",
    ),
  );
});
const shock = series((n) => {
  const beta = n / 20,
    usd = (n % 2 === 0 ? 1 : -1) * 0.15,
    move = -8 * beta + 6 * usd,
    limit = -1.5;
  const verdict =
    move >= limit
      ? p(
          "The specified stress limit is met",
          "Đạt giới hạn cho kịch bản đã nêu",
        )
      : p(
          "The specified stress limit is breached",
          "Vượt giới hạn cho kịch bản đã nêu",
        );
  const opposite =
    move < limit
      ? p(
          "The specified stress limit is met",
          "Đạt giới hạn cho kịch bản đã nêu",
        )
      : p(
          "The specified stress limit is breached",
          "Vượt giới hạn cho kịch bản đã nêu",
        );
  return both(
    p(
      `Actual minus policy loadings are ${fmt(beta)[0]} to market and ${fmt(usd)[0]} to USD/VND. Shocks are −8% and +6%, respectively. Ignore residuals and intercepts. Policy permits an active loss of at most 1.50 percentage points. Choose two results.`,
      `Chênh lệch hệ số thực tế trừ chuẩn là ${fmt(beta)[1]} với thị trường và ${fmt(usd)[1]} với USD/VND. Hai cú sốc lần lượt là −8% và +6%. Bỏ qua hệ số chặn và phần dư. Được phép thấp hơn chuẩn tối đa 1,50 điểm phần trăm. Chọn hai kết quả.`,
    ),
    label(
      p(
        "Active shock effect (percentage points)",
        "Tác động so chuẩn (điểm phần trăm)",
      ),
      fmt(move),
    ),
    verdict,
    opposite,
    label(
      p(
        "Active shock effect (percentage points)",
        "Tác động so chuẩn (điểm phần trăm)",
      ),
      fmt(-move),
    ),
  );
});
const tracking = series((n) => {
  const mid = (n + 1) / 10,
    values = [mid - 0.6, mid, mid + 0.6];
  return both(
    p(
      `Three monthly active returns, in percentage points, are ${values.map((x) => fmt(x)[0]).join(", ")}. Use sample standard deviation. Which two results are correct?`,
      `Chênh lệch so chuẩn trong ba tháng, tính theo điểm phần trăm, lần lượt là ${values.map((x) => fmt(x)[1]).join("; ")}. Dùng độ lệch chuẩn mẫu. Hai kết quả nào đúng?`,
    ),
    label(p("Monthly tracking error", "Tracking error tháng"), pct(0.6)),
    label(
      p("Monthly information ratio", "Tỷ số thông tin tháng"),
      fmt(mid / 0.6),
    ),
    label(
      p("Monthly tracking error", "Tracking error tháng"),
      pct(Math.sqrt(0.24)),
    ),
    label(
      p("Monthly information ratio", "Tỷ số thông tin tháng"),
      fmt(-mid / 0.6),
    ),
  );
});
const match = [
  card(
    "Slope fitted on market excess return",
    "Độ dốc khi hồi quy theo tỷ suất thị trường vượt tiền",
    "Market beta",
    "Beta thị trường",
  ),
  card(
    "Observed mean excess return minus the mean fitted factor contribution",
    "Trung bình vượt tiền quan sát trừ trung bình phần do nhân tố giải thích",
    "Fitted intercept",
    "Hệ số chặn ước lượng",
  ),
  card(
    "Actual total return minus policy total return in the same period",
    "Tỷ suất thực tế trừ tỷ suất chuẩn trong cùng kỳ",
    "Active return",
    "Chênh lệch so chuẩn",
  ),
  card(
    "Sample standard deviation of paired return differences",
    "Độ lệch chuẩn mẫu của các chênh lệch tỷ suất cùng kỳ",
    "Historical tracking error",
    "Tracking error lịch sử",
  ),
  card(
    "Mean active return divided by its dispersion, both monthly",
    "Chênh lệch bình quân chia độ lệch chuẩn, cùng tính theo tháng",
    "Monthly information ratio",
    "Tỷ số thông tin tháng",
  ),
  card(
    "Difference between portfolio and policy sensitivities to a named factor",
    "Hệ số danh mục trừ hệ số chuẩn đối với một nhân tố xác định",
    "Active loading",
    "Chênh lệch hệ số nhân tố",
  ),
];
const diagnose = [
  card(
    "A positive alpha from a small training sample is sold as repeatable skill",
    "Hệ số alpha dương từ mẫu ngắn được quảng bá là năng lực lặp lại được",
    "Check out-of-sample evidence and costs before appraisal",
    "Kiểm tra mẫu độc lập và chi phí trước khi đánh giá",
  ),
  card(
    "A portfolio total return is compared with an index excluding income",
    "Tỷ suất toàn phần của danh mục được so với chỉ số không tính thu nhập",
    "Use the same reinvestment convention",
    "Thống nhất cách tính tái đầu tư",
  ),
  card(
    "Two nonzero factor exposures are evaluated as if their factors were independent",
    "Có hai hệ số khác 0 nhưng tính rủi ro như thể hai nhân tố độc lập",
    "Include factor covariance in risk estimates",
    "Tính cả hiệp phương sai giữa các nhân tố",
  ),
  card(
    "Matching beta is used to claim there cannot be monthly active risk",
    "Cùng beta được dùng để khẳng định không thể có chênh lệch so chuẩn theo tháng",
    "Compare residuals and compute the dispersion of active returns",
    "So phần dư và tính độ lệch chuẩn của chênh lệch so chuẩn",
  ),
  card(
    "A factor stress is described as a 95% loss bound without a probability model",
    "Kết quả thử cú sốc được gọi là giới hạn lỗ 95% dù không có mô hình xác suất",
    "State the result conditionally without claiming a confidence level",
    "Nêu kết quả có điều kiện, không gán mức tin cậy",
  ),
  card(
    "A market covariance ratio is estimated against an index with constant excess returns",
    "Tính beta theo tỷ suất vượt tiền của một chỉ số không đổi",
    "Choose a meaningful factor with nonzero sample variance",
    "Chọn nhân tố phù hợp có phương sai mẫu khác 0",
  ),
];

export function investmentFactorReview() {
  return composeAssessment(
    `${id}-review`,
    [
      analyticsPool(id, {
        easy: [
          { key: "principles", cases: foundations },
          { key: "market-beta", cases: beta },
        ],
        medium: [
          { key: "capm", cases: capm },
          { key: "intercept", cases: intercept },
        ],
        hard: [
          { key: "active-stress", cases: shock },
          { key: "tracking", cases: tracking },
        ],
        match,
        diagnose,
      }),
    ],
    "SECTION_REVIEW",
  );
}
