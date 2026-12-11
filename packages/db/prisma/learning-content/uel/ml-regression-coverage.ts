import { p } from "./module-kit";
import { mlAppliedBody, mlAppliedNotebooks } from "./ml-applied-notebooks";
import { mlInheritedUpdates } from "./ml-inherited";
import { buildUelCourse } from "./index";
import { machineLearningModules } from "./machine-learning";
import { mlSynthesis } from "./machine-learning-synthesis";

const priorLab = mlAppliedNotebooks.find(
  ({ key }) => key === "chronological-arima-application",
)!;
const synthesisPlan = mlAppliedNotebooks.find(
  ({ key }) => key === "synthesis-application",
)!;

const inputs = `def simulated_settlements(seed):
    rng = np.random.default_rng(seed)
    shocks = rng.normal(0, 1.2, 120)
    moves = np.zeros(len(shocks))
    for index in range(1, len(moves)):
        moves[index] = 0.65 * moves[index - 1] + shocks[index] + 0.45 * shocks[index - 1]
    return 100 + np.cumsum(moves)

series = simulated_settlements(52)
orders = ((1, 1, 0), (1, 1, 1))
first_test = len(series) - 6`;

export const mlArimaOrdersNotebook: typeof priorLab = {
  ...priorLab,
  key: "arima-orders-application",
  title: p(
    "Compare ARIMA orders on the same dates",
    "So sánh các bậc ARIMA trên cùng kỳ dự báo",
  ),
  intro: p(
    "In the worked example, weekly settlement is simulated to fluctuate around 100 million VND. ARIMA(1,0,0) uses the previous level but no differencing or lagged forecast error. In the practice series, the level accumulates weekly changes. Model those changes with an AR term, then test what an added MA term contributes.",
    "Trong ví dụ mẫu, tổng thanh toán hằng tuần dao động quanh 100 triệu đồng. ARIMA(1,0,0) dùng mức của tuần trước, không lấy sai phân và không dùng sai số dự báo trễ. Ở chuỗi thực hành, mức thanh toán tích lũy các thay đổi qua từng tuần. Hãy dùng thành phần AR để mô hình hóa mức thay đổi, rồi kiểm tra xem thêm thành phần MA có ích không.",
  ),
  task: p(
    "Use the 120 simulated weeks in `series`. At each of the last six forecast dates, pass only the earlier levels to three forecast rules: last observed level, ARIMA(1,1,0), and ARIMA(1,1,1). Do not difference the data yourself when you pass d=1. Build one row per date with the actual level, the three predictions, and their absolute errors. Print a table and MAE for each column in million VND. Add 10 million VND to the final actual and assert that none of the final forecasts changes. Repeat with seed 212 and say whether adding q=1 improves MAE in both runs.",
    "Dùng 120 tuần mô phỏng trong `series`. Với mỗi kỳ trong sáu kỳ cuối, chỉ đưa các mức đã biết từ trước vào ba cách dự báo: dùng mức gần nhất, ARIMA(1,1,0) và ARIMA(1,1,1). Khi đã đặt d=1 thì không tự lấy sai phân trước khi đưa chuỗi vào mô hình. Lập bảng, mỗi dòng gồm kỳ dự báo, số thực tế, ba dự báo và sai số tuyệt đối tương ứng. In bảng và MAE của từng cách tính theo triệu đồng. Cộng 10 triệu đồng vào số thực tế cuối cùng, dùng `assert` kiểm tra rằng cả ba dự báo cuối đều không đổi. Chạy lại với seed 212; thêm q=1 có giúp giảm MAE trong cả hai lần chạy không?",
  ),
  starter: inputs + "\n# TODO",
  answer: p(
    "When d=1 the model estimates the dynamics of weekly changes and produces a forecast on the original scale. Adding q=1 lets the fit use one lag of the estimated innovation, not a moving average of the observed levels. On these six dates, typical MAEs (last value, ARIMA(1,1,0), ARIMA(1,1,1)) are about (1.095, 0.371, 0.562) with seed 52 and (2.601, 1.252, 1.244) with seed 212. Adding q=1 helps only in the second run, and then only slightly. Treat the six-date comparisons as illustrations, not a reliable rule for choosing model order.",
    "Khi d=1, mô hình học diễn biến của mức thay đổi hằng tuần và trả dự báo theo thang đo ban đầu. Thêm q=1 cho phép dùng sai số dự báo ước lượng của một kỳ trước, chứ không lấy trung bình trượt của các mức thanh toán. MAE trên sáu kỳ, theo thứ tự (mức gần nhất; ARIMA(1,1,0); ARIMA(1,1,1)), xấp xỉ (1,095; 0,371; 0,562) với seed 52 và (2,601; 1,252; 1,244) với seed 212. Thêm q=1 chỉ giúp ở lần thứ hai và mức cải thiện rất nhỏ. Sáu kỳ đủ để minh họa cách so sánh, chưa đủ để chọn bậc mô hình cho dữ liệu thật.",
  ),
  solution:
    inputs +
    `

def forecasts(history):
    model_predictions = [
        ARIMA(history, order=order).fit().forecast(steps=1)[0]
        for order in orders
    ]
    return np.array([history[-1], *model_predictions])


def audit(series):
    origins = range(first_test, len(series))
    predicted = np.array([forecasts(series[:index]) for index in origins])
    observed = series[first_test:]
    errors = np.abs(observed[:, None] - predicted)
    assert predicted.shape == errors.shape == (6, 3)
    assert np.allclose(predicted[:, 0], series[first_test - 1:-1])
    print("week | actual | last | ARIMA(1,1,0) | ARIMA(1,1,1) | absolute errors")
    for i, (actual, row, error) in enumerate(zip(observed, predicted, errors), first_test + 1):
        print(i, *np.round([actual, *row, *error], 4), sep=" | ")
    mae = errors.mean(axis=0)
    print("MAE:", mae.round(4))
    return predicted[-1], errors[-1], mae


last_predictions, last_errors, first_mae = audit(series)
changed = series.copy()
changed[-1] += 10
assert np.allclose(forecasts(changed[:-1]), last_predictions)
assert np.all(np.abs(changed[-1] - last_predictions) != last_errors)
_, _, second_mae = audit(simulated_settlements(212))
assert first_mae[1] < first_mae[2] and second_mae[2] < second_mae[1]`,
};

const arimaTheory = p(
  "## What the order means\n\nWith d=0, ARIMA(p,0,q) is an ARMA model on the original series. With d=1, it models changes between consecutive periods. The AR part uses p past values of the modeled series; the MA part uses q past estimated shocks, not averages of past levels. For example, ARIMA(1,1,1) models this week's change using last week's change and one lagged shock. Its one-step level forecast adds the predicted change to the latest known level. Extra terms are worthwhile only if they improve forecasts on dates the model did not see.\n\n[Forecasting: Principles and Practice, ARIMA models](https://otexts.com/fpppy/09-arima.html). Read the sections on AR, MA and non-seasonal ARIMA, then identify what changes when you move from (1,1,0) to (1,1,1).",
  "## Đọc bậc của mô hình\n\nKhi d=0, ARIMA(p,0,q) là mô hình ARMA trên chuỗi gốc. Khi d=1, mô hình làm việc với mức thay đổi giữa hai kỳ liên tiếp. Phần AR dùng p giá trị quá khứ của chuỗi đang xét; phần MA dùng q sai số dự báo đã ước lượng, không lấy trung bình các mức quá khứ. Chẳng hạn, ARIMA(1,1,1) dùng mức thay đổi và sai số của tuần trước để dự báo mức thay đổi tuần này. Muốn dự báo mức của tuần tới, cộng mức thay đổi dự báo vào mức gần nhất đã biết. Chỉ có lý do giữ thêm thành phần nếu nó cải thiện dự báo trên những kỳ mô hình chưa thấy.\n\n[Forecasting: Principles and Practice, phần ARIMA (tiếng Anh)](https://otexts.com/fpppy/09-arima.html). Đọc các mục AR, MA và ARIMA không theo mùa, rồi chỉ ra thành phần được thêm khi chuyển từ (1,1,0) sang (1,1,1).",
);

const capmTheory = p(
  "## Expected return is not a realized return\n\nIn the CAPM, expected total return equals the risk-free rate plus beta times the expected market risk premium: `E(R_asset) = R_f + beta × [E(R_market) − R_f]`. The premium rewards exposure to systematic risk, which diversification does not eliminate. For example, if the risk-free rate is 2% per year, the expected market return is 7% per year, and beta is 1.2, the CAPM implies an expected return of 8% per year. These rates share the same horizon. A historical regression can estimate beta and an intercept, but that intercept is not the risk-free rate. A surprising one-month realized return does not by itself disprove the expected-return model.\n\n[OpenStax Principles of Finance, §15.3: CAPM](https://openstax.org/books/principles-finance-2e/pages/15-3-the-capital-asset-pricing-model-capm). Read the formula and beta interpretation before running the worked example; keep expected rates separate from the realized rates used to fit beta.",
  "## Phân biệt lợi suất kỳ vọng và lợi suất thực tế\n\nTheo CAPM, tỷ suất sinh lợi kỳ vọng của tài sản bằng tỷ suất phi rủi ro cộng beta nhân với phần bù rủi ro thị trường kỳ vọng: `E(R_asset) = R_f + beta × [E(R_market) − R_f]`. Phần bù này bù đắp cho rủi ro hệ thống, tức phần rủi ro không thể loại bỏ bằng đa dạng hóa. Ví dụ, tỷ suất phi rủi ro là 2%/năm, tỷ suất thị trường kỳ vọng là 7%/năm và beta bằng 1,2 thì CAPM cho tỷ suất kỳ vọng 8%/năm. Các tỷ suất phải cùng kỳ hạn. Hồi quy trên dữ liệu quá khứ có thể ước lượng beta và hệ số chặn, nhưng hệ số chặn đó không phải tỷ suất phi rủi ro. Một tháng có lợi suất thực tế khác kỳ vọng cũng chưa đủ để bác bỏ mô hình.\n\n[OpenStax Principles of Finance, mục 15.3 về CAPM (tiếng Anh)](https://openstax.org/books/principles-finance-2e/pages/15-3-the-capital-asset-pricing-model-capm). Đọc công thức và ý nghĩa của beta trước khi chạy ví dụ. Đừng nhầm tỷ suất kỳ vọng trong công thức với tỷ suất thực tế dùng để ước lượng beta.",
);

const peerReview = p(
  "## Optional group review\n\nOne student runs the baseline, a second independently checks the data split and label cutoff, and a third recomputes the final cost from the confusion counts. Present the model and threshold, one rejected alternative, and one limitation in three minutes. Switch roles for the no-shift run. If working alone, complete the three checks in separate passes and note what you verified. This activity does not change course completion or your grade.",
  "## Rà soát theo nhóm (không bắt buộc)\n\nMột bạn chạy ví dụ gốc, một bạn kiểm tra độc lập cách chia tập và mốc có nhãn, bạn thứ ba tính lại chi phí cuối từ số hồ sơ phân loại sai. Trong ba phút, trình bày mô hình và ngưỡng đã chọn, một phương án đã bác bỏ và một hạn chế. Đổi vai khi chạy lại trên dữ liệu không có dịch chuyển. Nếu học một mình, làm ba lượt riêng rồi ghi lại những gì đã kiểm tra. Hoạt động này không ảnh hưởng đến tiến độ hoàn thành hay điểm.",
);

const bodyPair = (
  plan: typeof priorLab,
  source: { content: string; contentVi: string },
) =>
  p(
    mlAppliedBody(plan, "application", source.content, 0),
    mlAppliedBody(plan, "application", source.contentVi, 1),
  );

export function mlSyllabusLessons() {
  const arima = priorLab.lessons[0]!.id;
  const synthesis = synthesisPlan.lessons[0]!.id;
  const linear = buildUelCourse(
    "machine-learning",
    machineLearningModules,
  ).modules.find(({ id }) => id === "machine-learning-linear")!;
  const lab = linear.sessions.find(
    ({ key }) => arima === `${linear.id}-${key}`,
  )!;
  return [
    ...[
      { key: "arima-context", addition: arimaTheory },
      { key: "capm-example", addition: capmTheory },
    ].map(({ key, addition }) => {
      const lesson = mlInheritedUpdates("linear").find(({ id }) =>
        id.endsWith(`-${key}-concept`),
      )!;
      const stock = p(lesson.content, lesson.contentVi);
      return {
        id: lesson.id,
        type: "LESSON_TEXT" as const,
        stock,
        published: p(
          stock[0] + "\n\n" + addition[0],
          stock[1] + "\n\n" + addition[1],
        ),
      };
    }),
    {
      id: arima,
      type: "LESSON_WORKSHOP" as const,
      stock: bodyPair(priorLab, lab),
      published: bodyPair(mlArimaOrdersNotebook, lab),
    },
    {
      id: synthesis,
      type: "LESSON_WORKSHOP" as const,
      stock: bodyPair(synthesisPlan, mlSynthesis),
      published: bodyPair(synthesisPlan, {
        content: mlSynthesis.content + "\n\n" + peerReview[0],
        contentVi: mlSynthesis.contentVi + "\n\n" + peerReview[1],
      }),
    },
  ];
}
