import { p } from "./module-kit";
import type { MlInheritedCase } from "./ml-inherited-learning";

export const mlInheritedLogistic = {
  "log-odds": {
    title: p(
      "Convert a logistic score to odds and probability",
      "Đổi điểm logistic sang odds và xác suất",
    ),
    concept: p(
      "A logistic model adds inputs on the log-odds scale. Odds are p/(1−p), the ratio between the probability of the event and the probability of no event. A one-unit predictor increase adds its coefficient to the log-odds and multiplies odds by the exponentiated coefficient, with the other predictors held fixed. It does not add a fixed number of percentage points to probability.",
      "Mô hình logistic cộng phần đóng góp của các biến trên thang log-odds. Odds là p/(1−p), tức xác suất có sự kiện chia cho xác suất không có. Khi một biến tăng một đơn vị và các biến khác giữ nguyên, log-odds tăng thêm đúng hệ số của biến đó, còn odds được nhân với hàm mũ của hệ số. Xác suất không tăng một số điểm phần trăm cố định.",
    ),
    method: p(
      "Compute the score z first, then odds exp(z), then probability odds/(1+odds). Score zero means odds 1 and probability 0.5, not probability zero. When the model's coefficient uses years or thousands of VND, convert the input before evaluating it. Round only the values you display.",
      "Tính điểm z trước, rồi tính odds = exp(z), sau đó tính xác suất odds/(1+odds). Điểm 0 ứng với odds bằng 1, tức xác suất 0,5, không phải xác suất bằng 0. Nếu hệ số của mô hình được tính theo năm hoặc nghìn đồng, hãy đổi đầu vào về đúng đơn vị trước. Chỉ làm tròn số khi hiển thị.",
    ),
    limit: p(
      "A model can give valid numbers between zero and one while overstating the real event rate. The formulas explain how to read a fitted score; calibration still needs a comparison with observed outcomes on suitable data.",
      "Mô hình có thể trả số nằm đúng trong khoảng từ 0 đến 1 mà vẫn dự báo xác suất cao hơn tỷ lệ thực tế. Các công thức chỉ giúp đọc điểm của mô hình. Muốn biết xác suất có sát thực tế không, phải so với kết quả quan sát trên tập dữ liệu phù hợp.",
    ),
    scenario: p(
      "In a simulated invoice review, the model assigns score `z = -1 + 0.5*x`, where `x` is a count of missing documents at intake. Evaluate x = 0, 1, and 2. For each row report `(log-odds, odds, probability)`.",
      "Trong tình huống rà hồ sơ giả lập, mô hình cho điểm `z = -1 + 0.5*x`, với `x` là số giấy tờ còn thiếu lúc tiếp nhận. Tính cho x = 0, 1 và 2. Mỗi dòng báo lần lượt `(log-odds, odds, xác suất)`.",
    ),
    walkthrough: p(
      "At x=0, z=−1 so odds are about 0.3679 and p is about 0.2689. At x=1, p is about 0.3775; at x=2, z=0 and p=0.5. The probability increases by about 10.86 and then 12.25 percentage points. Odds multiply by exp(0.5), about 1.6487, at both steps.",
      "Khi x=0, z=−1, odds xấp xỉ 0,3679 và xác suất xấp xỉ 0,2689. Khi x=1, xác suất khoảng 0,3775; khi x=2, z=0 và xác suất bằng 0,5. Xác suất tăng khoảng 10,86 rồi 12,25 điểm phần trăm. Ở cả hai bước, odds đều được nhân với exp(0,5), xấp xỉ 1,6487.",
    ),
    code: `from math import exp

def logistic_rows(counts, intercept, slope):
    output = []
    for x in counts:
        z = intercept + slope * x
        odds = exp(z)
        probability = odds / (1 + odds)
        output.append(tuple(round(value, 4) for value in (z, odds, probability)))
    return output`,
    sample: "logistic_rows([0, 1, 2], -1, 0.5)",
    sampleOutput:
      "[(-1.0, 0.3679, 0.2689), (-0.5, 0.6065, 0.3775), (0.0, 1.0, 0.5)]",
    task: p(
      "Use Python to compare counts 0, 2, and 4 under `z = -2 + 0.5*x`. Use the displayed probabilities to estimate the two consecutive changes in percentage points. Then confirm from the unrounded odds formula that each two-unit increase multiplies odds by the same amount. Do not divide rounded odds when checking exact equality.",
      "Dùng Python để so các mức 0, 2 và 4 với `z = -2 + 0.5*x`. Dựa vào xác suất hiển thị để tính gần đúng hai mức tăng liên tiếp theo điểm phần trăm. Sau đó dùng công thức odds chưa làm tròn để kiểm tra rằng mỗi lần tăng hai giấy tờ, odds được nhân cùng một hệ số. Không dùng các odds đã làm tròn để kiểm tra bằng nhau chính xác.",
    ),
    alternate: "logistic_rows([0, 2, 4], -2, 0.5)",
    expected:
      "[(-2.0, 0.1353, 0.1192), (-1.0, 0.3679, 0.2689), (0.0, 1.0, 0.5)]",
    answer: p(
      "The probability changes by about 14.97 then 23.11 percentage points. Each two-unit step adds 1 to z, so both odds ratios are exp(1), about 2.7183. The model can show a consistent odds multiplier without showing a constant change in probability.",
      "Xác suất tăng khoảng 14,97 rồi 23,11 điểm phần trăm. Mỗi bước tăng hai giấy tờ làm z tăng 1, nên tỷ số giữa hai odds liên tiếp đều bằng exp(1), xấp xỉ 2,7183. Hệ số nhân của odds có thể không đổi ngay cả khi mức tăng xác suất thay đổi.",
    ),
    checks: [
      p(
        "What does score zero mean in this model?",
        "Điểm bằng 0 có nghĩa gì trong mô hình này?",
      ),
      p(
        "Odds equal 1 and probability equals 0.5.",
        "Odds bằng 1 và xác suất bằng 0,5.",
      ),
      p(
        "Odds and probability both equal zero.",
        "Cả odds lẫn xác suất đều bằng 0.",
      ),
    ],
  },
  "fit-logistic": {
    title: p(
      "Diagnose separation using logistic loss",
      "Dùng mất mát logistic để nhận biết dữ liệu phân tách",
    ),
    concept: p(
      "Logistic regression estimates coefficients by assigning high probability to observed labels. Minimizing average log loss is equivalent to maximizing likelihood for independent observations. If a linear score strictly separates the classes, multiplying the separating coefficients by a larger positive constant can keep the same classifications while pushing probabilities closer to zero or one. The unpenalized likelihood then need not have a finite optimum.",
      "Hồi quy logistic ước lượng hệ số sao cho nhãn thực tế nhận xác suất cao. Với các quan sát độc lập, giảm mất mát log trung bình tương đương tăng hàm hợp lý. Nếu một đường phân loại tách hẳn hai lớp, nhân các hệ số đang phân tách với một hằng số dương lớn hơn sẽ không đổi nhãn dự báo, nhưng làm xác suất tiến gần 0 hoặc 1. Khi đó, bài toán không có phạt có thể không có nghiệm hữu hạn tối ưu.",
    ),
    method: p(
      "For a score z and label y, the logistic loss can be computed as `max(z, 0) - y*z + log1p(exp(-abs(z)))`. This avoids raising e to a very large positive number. Compare candidate scores on an identical set of rows. A penalty on large slopes changes the optimization objective; choose its strength on validation, not by minimizing training loss alone.",
      "Với điểm z và nhãn y, có thể tính mất mát logistic bằng `max(z, 0) - y*z + log1p(exp(-abs(z)))`. Công thức này tránh tính hàm mũ của một số dương rất lớn. Hãy so các bộ hệ số trên cùng một tập dữ liệu. Khi phạt hệ số quá lớn, ta đã đổi hàm mục tiêu; chọn mức phạt bằng tập xác thực, không chỉ nhìn vào mất mát huấn luyện.",
    ),
    limit: p(
      "A steep score is not automatically proof of separation. Check overlap and whether input fields accidentally encode the outcome. The example compares fixed coefficients rather than implementing a fitter or choosing a production model.",
      "Hệ số lớn chưa đủ để kết luận hai lớp tách hẳn. Hãy kiểm tra xem hai lớp có chồng lấn không và có biến nào vô tình chứa thông tin kết quả không. Ví dụ chỉ so các bộ hệ số đã cho, không tự ước lượng mô hình hay chọn mô hình để triển khai.",
    ),
    scenario: p(
      "In an audit simulation, rows `(score input, observed label)` are `(-1, 0)`, `(0, 0)`, `(1, 1)`. First try a flat score z=0. Then try `z = -1 + 2*x`, and double both coefficients to get `z = -2 + 4*x`. Compare mean log loss on these three records.",
      "Trong bài mô phỏng rà soát, các dòng `(đầu vào, nhãn thực tế)` là `(-1, 0)`, `(0, 0)`, `(1, 1)`. Thử điểm cố định z=0, sau đó thử `z = -1 + 2*x`, rồi nhân đôi cả hai hệ số thành `z = -2 + 4*x`. So mất mát log trung bình trên ba hồ sơ.",
    ),
    walkthrough: p(
      "The flat model gives all labels probability 0.5, for loss about 0.6931. The second model scores the rows −3, −1, and +1, getting every sign right and reducing the loss. Doubling gives −6, −2, and +2, retaining the class predictions while reducing the loss further. The training improvement comes from greater confidence on already-correct labels.",
      "Mô hình cho điểm cố định gán xác suất 0,5 cho mọi nhãn, nên mất mát khoảng 0,6931. Mô hình thứ hai cho điểm −3, −1 và +1: cả ba dấu đều đúng và mất mát giảm. Khi nhân đôi thành −6, −2 và +2, nhãn dự báo giữ nguyên nhưng mất mát tiếp tục giảm. Số điểm tốt hơn vì mô hình tự tin hơn vào những nhãn nó đã dự báo đúng.",
    ),
    code: `from math import exp, log1p

def candidate_losses(rows, candidates):
    output = []
    for intercept, slope in candidates:
        loss = 0.0
        for x, y in rows:
            z = intercept + slope * x
            loss += max(z, 0) - y * z + log1p(exp(-abs(z)))
        output.append(round(loss / len(rows), 4))
    return output`,
    sample:
      "candidate_losses([(-1, 0), (0, 0), (1, 1)], [(0, 0), (-1, 2), (-2, 4)])",
    sampleOutput: "[0.6931, 0.225, 0.0854]",
    task: p(
      "Now use `[(-1, 0), (0, 1), (1, 0), (2, 1)]`. Compare `(intercept, slope)` candidates `(0, 0)`, `(-1, 2)`, and `(0, 1000)`. Write a Python assertion that the last candidate has larger loss than the flat model. Which label is classified incorrectly with the largest confidence by the steep candidate?",
      "Dùng dữ liệu mới `[(-1, 0), (0, 1), (1, 0), (2, 1)]`. So các cặp `(hệ số chặn, hệ số góc)` là `(0, 0)`, `(-1, 2)` và `(0, 1000)`. Viết `assert` để kiểm tra mất mát của phương án cuối cao hơn phương án cho điểm cố định. Với đường dốc nhất, dòng nào bị phân loại sai dù mô hình rất tự tin?",
    ),
    alternate:
      "candidate_losses([(-1, 0), (0, 1), (1, 0), (2, 1)], [(0, 0), (-1, 2), (0, 1000)])",
    expected: "[0.6931, 0.6809, 250.1733]",
    answer: p(
      "At x=+1 the steep model's positive score is 1000, but y=0. The loss from this one confident mistake is about 1000; dividing it over four records contributes about 250 to the mean. Making every score steeper does not help when the classes overlap along this predictor.",
      "Tại x=+1, đường dốc nhất cho điểm dương tới 1000 trong khi nhãn thật là 0. Một lỗi rất tự tin như vậy gây mất mát khoảng 1000; chia cho bốn hồ sơ đã đóng góp khoảng 250 vào bình quân. Khi hai lớp xen nhau theo biến này, tăng độ dốc không tự làm mô hình tốt hơn.",
    ),
    checks: [
      p(
        "Why can a model's loss decrease with no change in predicted classes?",
        "Vì sao mất mát có thể giảm dù nhãn dự báo không đổi?",
      ),
      p(
        "It assigns higher probability to already-correct classes.",
        "Mô hình gán xác suất cao hơn cho những nhãn đã dự báo đúng.",
      ),
      p(
        "Log loss counts only the incorrect classes.",
        "Mất mát log chỉ đếm các nhãn dự báo sai.",
      ),
    ],
    reading: {
      title: "ISLP Chapter 4 lab: Logistic Regression",
      url: "https://islp.readthedocs.io/en/stable/labs/Ch4-classification-lab.html#logistic-regression",
      use: p(
        "Compare the lab's probability output with its thresholded class labels. The lab estimates a model; here you compared fixed candidates.",
        "Đối chiếu xác suất với nhãn sau khi áp ngưỡng trong bài lab. Bài lab ước lượng mô hình; ví dụ trên chỉ so các bộ hệ số có sẵn.",
      ),
    },
  },
  "risk-review": {
    title: p(
      "Compare review rules under a fixed capacity",
      "So sánh quy tắc rà soát khi số lượt xử lý có hạn",
    ),
    concept: p(
      "A default model estimates the probability of a defined event, such as missing a payment within a set horizon. An audit model might instead predict whether a later review confirms a discrepancy. Neither probability is the action itself: action depends on capacity and the costs of false alerts and missed events. Train and score against the label you actually intend to predict.",
      "Mô hình rủi ro tín dụng có thể dự báo khả năng không trả đúng hạn trong một khoảng thời gian đã nêu. Mô hình hỗ trợ rà soát có thể dự báo liệu lần kiểm tra sau có xác nhận sai lệch hay không. Xác suất chưa phải quyết định xử lý: quyết định còn phụ thuộc số hồ sơ có thể kiểm tra và chi phí của báo động nhầm hay bỏ sót. Mô hình phải được huấn luyện và chấm điểm theo đúng kết quả cần dự báo.",
    ),
    method: p(
      "On validation data with mature outcomes, test stated thresholds, including how ties are handled. Count flagged records, true positives, false positives, false negatives and true negatives. Discard rules above capacity before comparing costs. Freeze the rule before evaluating a later batch. If it exceeds capacity there, report the failure rather than silently selecting a new threshold on the test outcomes.",
      "Trên tập xác thực đã đủ thời gian biết kết quả, thử các ngưỡng và nêu rõ xử lý trường hợp bằng ngưỡng. Đếm hồ sơ gắn cờ, số phát hiện đúng, báo động nhầm, bỏ sót và bỏ qua đúng. Loại quy tắc vượt khả năng xử lý trước khi so chi phí. Chốt quy tắc rồi mới kiểm tra trên đợt sau. Nếu lại quá tải, hãy báo đúng kết quả thay vì xem nhãn tập kiểm tra rồi âm thầm đổi ngưỡng.",
    ),
    limit: p(
      "The example uses made-up outcomes and costs. It is not a policy for actual customers or taxpayers. If only reviewed cases carry labels, measured missed events and review costs for the whole intake cannot be obtained by treating unreviewed cases as negatives.",
      "Nhãn và chi phí trong ví dụ đều là giả lập, không phải quy tắc cho khách hàng hay người nộp thuế thật. Nếu chỉ biết kết quả của hồ sơ đã rà, không thể đo số sự kiện bỏ sót hay chi phí của toàn bộ hồ sơ bằng cách coi những hồ sơ chưa rà là không có sai lệch.",
    ),
    scenario: p(
      "A synthetic validation cohort gives five `(probability, confirmed discrepancy)` entries: `(0.80,1)`, `(0.65,0)`, `(0.60,1)`, `(0.30,0)`, `(0.20,1)`. At most three can be reviewed. A false alert costs 1 teaching unit and a missed event costs 4. Compare thresholds 0.60 and 0.75; equality counts as flagged.",
      "Tập xác thực giả lập có năm cặp `(xác suất, sai lệch đã xác nhận)`: `(0.80,1)`, `(0.65,0)`, `(0.60,1)`, `(0.30,0)`, `(0.20,1)`. Chỉ rà được tối đa ba hồ sơ. Mỗi báo động nhầm tốn 1 đơn vị quy ước, mỗi sự kiện bỏ sót tốn 4. So ngưỡng 0,60 và 0,75; bằng ngưỡng vẫn gắn cờ.",
    ),
    walkthrough: p(
      "At 0.60 the flagged count is three, with two true and one false alert. One event goes undetected; cost is 1 + 4 = 5. At 0.75 the flagged count is one, with no false alert but two missed events, for cost 8. Both fit capacity in validation; freeze 0.60 if minimum measured cost is the selection rule.",
      "Ở ngưỡng 0,60, ba hồ sơ được gắn cờ: hai phát hiện đúng, một báo động nhầm. Còn một sự kiện bị bỏ sót; chi phí là 1 + 4 = 5. Ở ngưỡng 0,75, chỉ một hồ sơ được gắn cờ và không có báo động nhầm, nhưng bỏ sót hai sự kiện, chi phí bằng 8. Hai phương án đều vừa sức xử lý trên tập xác thực. Nếu chọn theo chi phí thấp nhất, chốt ngưỡng 0,60.",
    ),
    code: `def evaluate(rows, threshold, capacity, missed_cost=4):
    tp = fp = fn = tn = 0
    for probability, outcome in rows:
        if probability >= threshold:
            if outcome == 1:
                tp += 1
            else:
                fp += 1
        elif outcome == 1:
            fn += 1
        else:
            tn += 1
    flagged = tp + fp
    cost = fp + missed_cost * fn
    return (tp, fp, fn, tn), flagged, cost, flagged <= capacity`,
    sample:
      "[evaluate([(0.8, 1), (0.65, 0), (0.6, 1), (0.3, 0), (0.2, 1)], t, 3) for t in [0.6, 0.75]]",
    sampleOutput: "[((2, 1, 1, 1), 3, 5, True), ((1, 0, 2, 2), 1, 8, True)]",
    task: p(
      "Download [the later review cohort](/course-materials/practice/machine-learning/review-capacity.csv) into local Python or your notebook. Read `probability` as float and `confirmed` as int. Evaluate the frozen 0.60 threshold with capacity three, then compare 0.75 only as a diagnostic. Assert whether the capacity flag is true for the frozen rule. Separately rerun the original validation rows with `missed_cost=0.5`. Does the original cost preference survive this change in assumptions?",
      "Tải [hồ sơ rà soát đợt sau](/course-materials/practice/machine-learning/review-capacity.csv) vào Python trên máy hoặc notebook. Đọc `probability` thành số thực và `confirmed` thành số nguyên. Kiểm tra ngưỡng đã chốt 0,60 với giới hạn ba hồ sơ. Tính thêm cho ngưỡng 0,75 để hiểu sự khác biệt, không dùng để chọn lại trên tập này. Dùng `assert` để kiểm tra quy tắc đã chốt có vừa sức xử lý không. Sau đó quay lại tập xác thực ban đầu, chạy với `missed_cost=0.5`. Khi giả định chi phí thay đổi, ngưỡng nào có chi phí thấp hơn?",
    ),
    alternate:
      "[evaluate([(0.82, 0), (0.76, 1), (0.66, 0), (0.60, 1), (0.32, 0), (0.18, 1)], t, 3) for t in [0.6, 0.75]]",
    expected: "[((2, 2, 1, 1), 4, 6, False), ((1, 1, 2, 2), 2, 9, True)]",
    practiceCode: `import csv

with open("review-capacity.csv", newline="", encoding="utf-8") as f:
    later = [
        (float(row["probability"]), int(row["confirmed"]))
        for row in csv.DictReader(f)
    ]
frozen = evaluate(later, 0.60, 3)
diagnostic = evaluate(later, 0.75, 3)
assert not frozen[3]
print([frozen, diagnostic])

validation = [(0.80, 1), (0.65, 0), (0.60, 1), (0.30, 0), (0.20, 1)]
lower_miss_costs = [evaluate(validation, t, 3, missed_cost=0.5)[2] for t in (0.60, 0.75)]
assert lower_miss_costs == [1.5, 1.0]`,
    answer: p(
      "The frozen rule flags four cases, exceeding capacity by one despite the lower measured cost. Do not present 0.75 as a successfully validated replacement: it was compared on this later batch. Back on the original validation set, when misses cost 0.5, the two costs are 1.5 and 1.0. Under this different assumption, 0.75 is cheaper; that sensitivity does not validate a replacement on later data.",
      "Quy tắc đã chốt gắn cờ bốn hồ sơ, vượt khả năng xử lý một hồ sơ dù chi phí đo được thấp hơn. Không được báo 0,75 là ngưỡng thay thế đã qua kiểm tra vì ta vừa xem kết quả đợt sau để so. Trở lại tập xác thực ban đầu: khi mỗi lượt bỏ sót chỉ tốn 0,5, chi phí lần lượt là 1,5 và 1,0. Với giả định này, ngưỡng 0,75 rẻ hơn. Kết quả đó chỉ cho thấy lựa chọn phụ thuộc chi phí, chưa chứng minh ngưỡng thay thế dùng được cho dữ liệu về sau.",
    ),
    checks: [
      p(
        "Why does 0.60 win the worked validation comparison?",
        "Vì sao ngưỡng 0,60 thắng trong ví dụ xác thực?",
      ),
      p(
        "It stays within capacity and has lower stated cost.",
        "Không vượt giới hạn xử lý và có chi phí thấp hơn theo cách tính đã nêu.",
      ),
      p(
        "It produces fewer false alarms than 0.75.",
        "Nó báo động nhầm ít hơn ngưỡng 0,75.",
      ),
    ],
  },
} satisfies Record<string, MlInheritedCase>;
