import { p } from "./module-kit";
import type { MlInheritedCase } from "./ml-inherited-learning";

export const mlInheritedLinear = {
  line: {
    title: p(
      "Read a regression prediction and its residual",
      "Đọc giá trị dự báo và phần dư của hồi quy",
    ),
    concept: p(
      "A linear regression predicts a numerical outcome by adding an intercept and a contribution from each predictor. A slope has units: if volume is measured in thousands of orders and expense in million VND, a slope of 3 means 3 million VND more in the fitted expense per additional thousand orders, holding the other included predictors fixed. This is an interpretation of the fitted model, not evidence that a change in order count alone causes that expense change.",
      "Hồi quy tuyến tính dự báo một đại lượng bằng cách cộng hệ số chặn với phần đóng góp của từng biến. Hệ số có đơn vị. Nếu lượng đơn tính theo nghìn đơn và chi phí tính theo triệu đồng, hệ số 3 nghĩa là chi phí dự báo tăng 3 triệu đồng cho mỗi nghìn đơn tăng thêm, khi giữ nguyên các biến còn lại trong mô hình. Đây là cách đọc mô hình, không phải bằng chứng rằng chỉ tăng số đơn sẽ làm chi phí tăng đúng mức đó.",
    ),
    method: p(
      "Convert the raw inputs to the units used during fitting, compute the prediction, and subtract it from the observed outcome to find the residual. A positive residual means the model predicted too low; a negative one means it predicted too high. Inspect residuals within groups, since a small overall mean can hide opposite errors.",
      "Đổi dữ liệu đầu vào về đúng đơn vị lúc huấn luyện rồi tính giá trị dự báo. Lấy giá trị thực tế trừ giá trị dự báo để có phần dư. Phần dư dương nghĩa là dự báo thấp hơn thực tế; phần dư âm nghĩa là dự báo cao hơn thực tế. Hãy xem riêng từng nhóm: bình quân chung có thể gần 0 vì sai số trái dấu triệt tiêu nhau.",
    ),
    limit: p(
      "An intercept is the fitted value when all inputs equal zero, which may be outside the observations. The support check below flags volume outside the training range; it does not prove that every combination inside the range is well represented.",
      "Hệ số chặn cho giá trị dự báo khi tất cả biến đầu vào bằng 0, dù trường hợp đó có thể chưa từng quan sát. Kiểm tra dưới đây chỉ gắn cờ khi lượng đơn nằm ngoài khoảng từng thấy; ở trong khoảng không có nghĩa là mọi tổ hợp đầu vào đều có đủ dữ liệu.",
    ),
    scenario: p(
      "A delivery team fits `expense = 6 + 3 × volume + 4 × priority`. Expense is in million VND, `volume` is in thousands of orders (training range 2–6 inclusive), and `priority` is 1 for priority service and 0 otherwise. Evaluate rows `(orders, priority, observed expense)`: `(2000, 0, 13)`, `(5000, 1, 22)`, `(7000, 1, 33)`.",
      "Nhóm giao hàng ước lượng `chi phí = 6 + 3 × lượng đơn + 4 × ưu tiên`. Chi phí tính bằng triệu đồng, `lượng đơn` tính theo nghìn đơn (mẫu huấn luyện từ 2 đến 6, tính cả hai đầu); `ưu tiên` bằng 1 nếu dùng dịch vụ ưu tiên, bằng 0 nếu không. Xét các dòng `(số đơn, ưu tiên, chi phí thực tế)`: `(2000, 0, 13)`, `(5000, 1, 22)`, `(7000, 1, 33)`.",
    ),
    walkthrough: p(
      "For 2,000 orders without priority, the fit is 6 + 3 × 2 = 12 and the residual is 13 − 12 = +1 million. At 5,000 orders with priority, the fit is 6 + 3 × 5 + 4 = 25 and the residual is 22 − 25 = −3 million. The function returns `None` for 7,000 orders to flag that the prediction would extrapolate beyond the observed range.",
      "Với 2.000 đơn không ưu tiên, dự báo là 6 + 3 × 2 = 12 triệu, phần dư là 13 − 12 = +1 triệu. Với 5.000 đơn ưu tiên, dự báo là 6 + 3 × 5 + 4 = 25 triệu, phần dư là 22 − 25 = −3 triệu. Hàm trả `None` cho 7.000 đơn để báo rằng muốn dự báo phải ngoại suy ra ngoài khoảng đã quan sát.",
    ),
    code: `def report(rows):
    output = []
    for orders, priority, actual in rows:
        volume = orders / 1000
        if not 2 <= volume <= 6:
            output.append(None)
            continue
        prediction = 6 + 3 * volume + 4 * priority
        output.append((prediction, actual - prediction))
    return output`,
    sample: "report([(2000, 0, 13), (5000, 1, 22), (7000, 1, 33)])",
    sampleOutput: "[(12.0, 1.0), (25.0, -3.0), None]",
    task: p(
      "Download [the new delivery weeks](/course-materials/practice/machine-learning/delivery-expenses.csv). Use `csv.DictReader` in local Python or a notebook. Pass integer `orders`, `priority` and `actual_million_vnd` into `report` in file order. Identify the out-of-range week. Compare the first two rows (same volume): explain why the difference in fitted cost and the difference in actual cost need not agree.",
      "Tải [dữ liệu các tuần giao hàng mới](/course-materials/practice/machine-learning/delivery-expenses.csv). Dùng `csv.DictReader` trong Python trên máy hoặc notebook. Đổi ba cột `orders`, `priority` và `actual_million_vnd` thành số nguyên rồi đưa vào `report` theo thứ tự trong tệp. Chỉ ra tuần nằm ngoài khoảng huấn luyện. So sánh hai dòng đầu có cùng lượng đơn: vì sao chênh lệch chi phí dự báo không nhất thiết bằng chênh lệch thực tế?",
    ),
    alternate:
      "report([(3000, 0, 14), (3000, 1, 20), (6000, 1, 28), (1500, 0, 10)])",
    expected: "[(15.0, -1.0), (19.0, 1.0), (28.0, 0.0), None]",
    practiceCode: `import csv

with open("delivery-expenses.csv", newline="", encoding="utf-8") as f:
    rows = [
        (int(row["orders"]), int(row["priority"]), int(row["actual_million_vnd"]))
        for row in csv.DictReader(f)
    ]
results = report(rows)
assert results[2] == (28.0, 0.0)
assert results[3] is None
print(results)`,
    answer: p(
      "Week D is below the lower bound. Week C is exactly on the upper bound and is included. The model adds 4 million VND for priority at the same volume; the observed difference between A and B is 6 million. The difference between those contrasts is 2 million, which is the difference in their residuals, not an estimate of a causal effect.",
      "Tuần D nằm dưới cận dưới. Tuần C đúng bằng cận trên nên vẫn được tính. Cùng lượng đơn, mô hình dự báo dịch vụ ưu tiên tốn thêm 4 triệu đồng; chênh lệch quan sát giữa A và B là 6 triệu. Hai con số này lệch nhau 2 triệu, đúng bằng chênh lệch phần dư, chứ không phải ước lượng tác động nhân quả.",
    ),
    checks: [
      p(
        "What does the residual for the 5,000-order week tell you?",
        "Phần dư của tuần có 5.000 đơn cho biết điều gì?",
      ),
      p(
        "The model overpredicted expense by 3 million VND.",
        "Mô hình dự báo chi phí cao hơn thực tế 3 triệu đồng.",
      ),
      p(
        "The model underpredicted expense by 3 million VND.",
        "Mô hình dự báo chi phí thấp hơn thực tế 3 triệu đồng.",
      ),
    ],
    reading: {
      title: "ISLP Chapter 3 lab: Multiple Linear Regression",
      url: "https://islp.readthedocs.io/en/stable/labs/Ch3-linreg-lab.html#multiple-linear-regression",
      use: p(
        "Find the intercept and two slopes in the printed results. When reading either slope, name the predictor held fixed.",
        "Tìm hệ số chặn và hai hệ số của biến giải thích trong bảng kết quả. Khi đọc hệ số của một biến, hãy chỉ ra biến còn lại cần giữ nguyên.",
      ),
    },
  },
  "arima-context": {
    title: p(
      "Compare one-step forecasts in time order",
      "So sánh dự báo một bước theo thứ tự thời gian",
    ),
    concept: p(
      "ARIMA(p,d,q) separates dependence on past values of the differenced series (p), the number of differences (d), and dependence on past innovations or forecast errors (q). With p=q=0 and d=1, a model without drift forecasts the last observed level. With constant drift, it adds an estimate of the mean change per period. These are transparent baselines, not a reason to assume a complex model will win.",
      "Trong ARIMA(p,d,q), p cho biết số độ trễ của phần tự hồi quy trên chuỗi sau khi lấy sai phân, d là số lần lấy sai phân, còn q là số độ trễ của phần dùng sai số dự báo trước. Với p=q=0 và d=1, mô hình không có xu hướng trôi dự báo bằng mức cuối cùng đã thấy. Nếu có xu hướng trôi cố định, ta cộng thêm mức thay đổi trung bình mỗi kỳ. Đây là hai cách đối chiếu dễ kiểm tra, không phải lý do để mặc định mô hình phức tạp sẽ thắng.",
    ),
    method: p(
      "Start with an initial history. At each date, build the forecast from records already observed, score it on the very next date, then reveal that date's actual and advance. Fit the mean change again as the history grows. Compare MAE on exactly the same dates. Index-based code assumes equally spaced observations with no missing dates; inspect the timestamps before you use it.",
      "Bắt đầu với một đoạn dữ liệu đã biết. Tại mỗi mốc, lập dự báo chỉ từ các kỳ đã quan sát, chấm sai số ở kỳ kế tiếp, rồi mới đưa số thực tế của kỳ đó vào lịch sử. Ước lượng lại mức thay đổi trung bình khi có thêm dữ liệu. So MAE trên đúng cùng các kỳ. Đoạn mã dùng vị trí trong danh sách nên giả định các kỳ cách đều và không bị khuyết; hãy kiểm tra ngày tháng trước khi dùng.",
    ),
    limit: p(
      "An expanding history illustrates how forecasts can be updated once an actual becomes available. It does not emulate a fixed three-step forecast issued today, and a three-date validation comparison is not enough to establish how either method will perform next year.",
      "Lịch sử mở rộng minh họa cách cập nhật dự báo sau khi có số thực tế mới. Cách này không giống dự báo trước cả ba kỳ từ hôm nay. So sánh trên ba kỳ cũng chưa đủ để kết luận hai phương pháp sẽ hoạt động ra sao vào năm tới.",
    ),
    scenario: p(
      "Weekly settlement totals for weeks 1–6 are `[10, 12, 14, 15, 13, 16]` million VND. Start after week 3. Compare the last-observation forecast with last observation plus drift, where drift is the average change in the history available at the forecast date.",
      "Tổng thanh toán các tuần 1–6 lần lượt là `[10, 12, 14, 15, 13, 16]` triệu đồng. Bắt đầu dự báo sau tuần 3. So sánh cách dùng mức của tuần gần nhất với cách lấy mức đó cộng mức thay đổi trung bình, tính từ các tuần đã biết ở mốc dự báo.",
    ),
    walkthrough: p(
      "For week 4, the last value is 14 and historical drift is (14 − 10)/2 = 2. The forecasts are 14 and 16, each one million away from the actual 15. For week 5, 15 is finally available: the forecasts are 15 and 16.667. For week 6 they are 13 and 13.75. The resulting MAEs are 2.000 and 2.306 million respectively; the last-observation baseline is better on these three weeks.",
      "Dự báo tuần 4 dùng mức cuối là 14 và mức tăng bình quân (14 − 10)/2 = 2. Hai dự báo là 14 và 16, mỗi dự báo lệch thực tế 15 đúng 1 triệu. Sang tuần 5 mới được đưa số 15 vào lịch sử: dự báo lần lượt là 15 và 16,667. Ở tuần 6, hai giá trị là 13 và 13,75. MAE lần lượt là 2,000 và 2,306 triệu; cách dùng mức gần nhất có sai số thấp hơn trên ba tuần này.",
    ),
    code: `def compare_forecasts(levels, initial):
    forecasts = []
    errors = [0.0, 0.0]
    for t in range(initial, len(levels)):
        last = levels[t - 1]
        drift = (last - levels[0]) / (t - 1)
        with_drift = last + drift
        actual = levels[t]
        forecasts.append((t + 1, last, round(with_drift, 3)))
        errors[0] += abs(actual - last)
        errors[1] += abs(actual - with_drift)
    return forecasts, tuple(round(value / len(forecasts), 3) for value in errors)`,
    sample: "compare_forecasts([10, 12, 14, 15, 13, 16], 3)",
    sampleOutput:
      "([(4, 14, 16.0), (5, 15, 16.667), (6, 13, 13.75)], (2.0, 2.306))",
    task: p(
      "Use Python with `[15, 13, 11, 9, 6, 4]` million VND, starting after week 3. Print the date and two forecasts at every origin, then the two MAEs. Add an assertion that changing week 6 to 0 cannot alter the forecasts already issued for weeks 4–6. Which model now has lower MAE?",
      "Chạy Python với chuỗi `[15, 13, 11, 9, 6, 4]` triệu đồng, bắt đầu sau tuần 3. In số tuần và hai dự báo ở mỗi mốc, sau đó in hai MAE. Dùng `assert` kiểm tra rằng sửa số thực tế tuần 6 thành 0 không được làm đổi dự báo đã phát cho các tuần 4–6. Lần này phương pháp nào có MAE thấp hơn?",
    ),
    alternate: "compare_forecasts([15, 13, 11, 9, 6, 4], 3)",
    expected: "([(4, 11, 9.0), (5, 9, 7.0), (6, 6, 3.75)], (2.333, 0.417))",
    answer: p(
      "The downward drift gives the smaller MAE here. For the leakage check, compare the first returned element from both calls: the rows match, although the second element (the MAEs) changes. Week 6's actual can change the error against that forecast but was not known when that forecast was made.",
      "Lần này cộng mức giảm bình quân cho MAE nhỏ hơn. Để kiểm tra rò rỉ, so phần tử đầu tiên mà hai lần gọi trả về: các dòng dự báo giống nhau, dù phần tử thứ hai (hai MAE) sẽ đổi. Số thực tế tuần 6 làm thay đổi sai số của dự báo tuần 6, nhưng tại lúc dự báo chưa có số đó.",
    ),
    checks: [
      p(
        "When can week 5's actual first enter the forecast history?",
        "Khi nào mới được dùng số thực tế tuần 5 để dự báo?",
      ),
      p("When forecasting week 6", "Khi dự báo tuần 6"),
      p("When forecasting week 5", "Khi dự báo tuần 5"),
    ],
    reading: {
      title: "Forecasting: Principles and Practice (Python), §9.1",
      url: "https://otexts.com/fpppy/09-arima.html#random-walk-model",
      use: p(
        "Read the random walk and drift comparison. Match each model to a column in the worked example.",
        "Đọc phần so sánh bước đi ngẫu nhiên có và không có xu hướng trôi rồi ghép mỗi mô hình với một cột dự báo trong ví dụ.",
      ),
    },
  },
  "capm-example": {
    title: p(
      "Estimate market exposure without looking ahead",
      "Ước lượng độ nhạy với thị trường mà không dùng dữ liệu tương lai",
    ),
    concept: p(
      "CAPM links expected excess return to systematic market risk under its assumptions. To estimate historical exposure, regress the asset's realized excess return on the market's realized excess return. Subtract the same-period risk-free rate from each return first. The slope beta describes the fitted sensitivity per percentage point of market excess return. Estimating a historical slope does not validate CAPM's expected-return prediction.",
      "Theo các giả định của CAPM, tỷ suất sinh lợi vượt mức phi rủi ro kỳ vọng gắn với phần rủi ro do thị trường. Để ước lượng độ nhạy trong quá khứ, hồi quy phần sinh lợi vượt mức phi rủi ro của tài sản theo phần vượt mức của thị trường. Với mỗi kỳ, trừ cùng một tỷ suất phi rủi ro khỏi hai tỷ suất thực tế. Beta cho biết giá trị ước lượng biến động bao nhiêu điểm phần trăm khi phần vượt mức của thị trường tăng một điểm. Ước lượng được beta lịch sử chưa phải kiểm chứng dự báo sinh lợi kỳ vọng của CAPM.",
    ),
    method: p(
      "Join the series on the same return interval and use a common unit. Beta equals the sum of centered cross-products divided by the sum of squared centered market returns. The intercept is mean asset excess return minus beta times mean market excess return. To calculate a conditional scenario, plug in a stated market excess return. For a live forecast you would need an estimate of that input made before the market move.",
      "Ghép các chuỗi theo cùng khoảng thời gian và dùng thống nhất đơn vị. Muốn tính beta, lấy tổng tích của hai độ lệch so với trung bình chia cho tổng bình phương độ lệch của phần sinh lợi thị trường. Hệ số chặn bằng trung bình phần sinh lợi tài sản trừ beta nhân với trung bình phần sinh lợi thị trường. Khi tính kịch bản, thay vào một giá trị giả định của thị trường. Muốn dự báo thật, cần có ước lượng đầu vào đó trước khi thị trường biến động.",
    ),
    limit: p(
      "If the market series has no variation, beta cannot be estimated by this regression. Even when beta is defined, it may differ across periods and does not measure all risks. Three simulated observations are enough to demonstrate the calculation but not to support an investment decision.",
      "Nếu chuỗi thị trường không biến động, hồi quy này không ước lượng được beta. Ngay cả khi tính được, beta có thể đổi giữa các giai đoạn và không đo mọi loại rủi ro. Ba quan sát giả lập đủ minh họa phép tính, không đủ làm căn cứ ra quyết định đầu tư.",
    ),
    scenario: p(
      "Three prior months have `(market, asset, risk-free)` returns `(-1, -2, 1)`, `(1, 2, 1)`, and `(3, 6, 1)`, all quoted in percent per month. Fit the intercept and beta. Then compare two hypothetical future market excess returns, −1 and +2 percentage points. Report the asset's fitted excess return, not total return.",
      "Ba tháng trước có tỷ suất `(thị trường, tài sản, phi rủi ro)` lần lượt là `(-1, -2, 1)`, `(1, 2, 1)` và `(3, 6, 1)`, đều tính theo phần trăm mỗi tháng. Ước lượng hệ số chặn và beta. Sau đó xét hai kịch bản phần sinh lợi vượt mức của thị trường: −1 và +2 điểm phần trăm. Báo phần sinh lợi vượt mức ước lượng của tài sản, không phải tổng tỷ suất sinh lợi.",
    ),
    walkthrough: p(
      "The excess pairs `(market, asset)` are `(-2, -3)`, `(0, 1)`, and `(2, 5)`. Their means are 0 and 1. The sum of centered cross-products is (−2) × (−4) + 2 × 4 = 16, and the denominator is 4 + 4 = 8. Beta is 2 and the intercept is 1. Under the stated scenarios the asset's excess returns are `1 + 2 × (−1) = −1` and `1 + 2 × 2 = 5` percentage points.",
      "Các cặp phần sinh lợi vượt mức `(thị trường, tài sản)` là `(-2, -3)`, `(0, 1)` và `(2, 5)`, trung bình lần lượt bằng 0 và 1. Tổng tích sau khi trừ trung bình là (−2) × (−4) + 2 × 4 = 16; mẫu số là 4 + 4 = 8. Vậy beta bằng 2 và hệ số chặn bằng 1. Với hai kịch bản đã cho, phần vượt mức của tài sản lần lượt là `1 + 2 × (−1) = −1` và `1 + 2 × 2 = 5` điểm phần trăm.",
    ),
    code: `from statistics import mean

def estimate_exposure(rows, scenarios):
    x = [market - risk_free for market, _, risk_free in rows]
    y = [asset - risk_free for _, asset, risk_free in rows]
    xbar, ybar = mean(x), mean(y)
    spread = sum((xi - xbar) ** 2 for xi in x)
    if spread == 0:
        return None
    beta = sum((xi - xbar) * (yi - ybar) for xi, yi in zip(x, y)) / spread
    intercept = ybar - beta * xbar
    return round(intercept, 3), round(beta, 3), [round(intercept + beta * s, 3) for s in scenarios]`,
    sample: "estimate_exposure([(-1, -2, 1), (1, 2, 1), (3, 6, 1)], [-1, 2])",
    sampleOutput: "(1.0, 2.0, [-1.0, 5.0])",
    task: p(
      "Run the code on four dated training rows in the supplied order: `[(3, 1, 1), (5, 2, 1), (-1, -1, 1), (2, 1, 2)]`. Use market excess-return scenarios `[-2, 3]`. Then assert that `[(1, 2, 1), (2, 3, 2)]` returns `None`. Explain what is wrong with replacing the scenarios with next month's realized return and labeling the result a real-time forecast.",
      "Chạy mã cho bốn tháng huấn luyện theo thứ tự: `[(3, 1, 1), (5, 2, 1), (-1, -1, 1), (2, 1, 2)]`. Dùng hai giả định phần sinh lợi vượt mức của thị trường là `[-2, 3]`. Sau đó dùng `assert` kiểm tra rằng `[(1, 2, 1), (2, 3, 2)]` trả về `None`. Giải thích vì sao không được thay giả định bằng tỷ suất thị trường thực tế của tháng sau rồi gọi kết quả là dự báo tại thời điểm hiện tại.",
    ),
    alternate:
      "(estimate_exposure([(3, 1, 1), (5, 2, 1), (-1, -1, 1), (2, 1, 2)], [-2, 3]), estimate_exposure([(1, 2, 1), (2, 3, 2)], [-2, 3]))",
    expected: "((-1.0, 0.5, [-2.0, 0.5]), None)",
    answer: p(
      "The new slope is 0.5; at a market excess return of −2 the fitted asset excess return is −2, and at +3 it is +0.5. The shorter series has two zero market excess returns, so there is no denominator for the slope. Feeding realized next-month returns may describe what happened conditional on that move, but the input was not known at the forecast cutoff.",
      "Beta mới bằng 0,5. Nếu phần vượt mức của thị trường là −2 thì phần vượt mức của tài sản ước lượng bằng −2; nếu thị trường đạt +3 thì tài sản là +0,5. Chuỗi ngắn hơn có hai phần vượt mức của thị trường đều bằng 0, nên mẫu số khi tính beta bằng 0. Dùng tỷ suất đã xảy ra của tháng sau có thể giải thích biến động theo điều kiện đã biết, nhưng không thể dùng dữ liệu đó ở mốc dự báo trước.",
    ),
    checks: [
      p(
        "What is beta measuring in the three-month example?",
        "Trong ví dụ ba tháng, beta đo điều gì?",
      ),
      p(
        "A fitted change in asset excess return for a one-point market excess return change",
        "Mức thay đổi ước lượng của phần sinh lợi vượt mức của tài sản khi thị trường thay đổi một điểm phần trăm",
      ),
      p(
        "The amount the asset will certainly earn next month",
        "Mức sinh lợi chắc chắn của tài sản tháng sau",
      ),
    ],
  },
} satisfies Record<string, MlInheritedCase>;
