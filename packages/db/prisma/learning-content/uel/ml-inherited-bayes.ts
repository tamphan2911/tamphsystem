import { p } from "./module-kit";
import type { MlInheritedCase } from "./ml-inherited-learning";

export const mlInheritedBayes = {
  independence: {
    title: p(
      "Check independence within each class",
      "Kiểm tra hai dấu hiệu có độc lập trong từng lớp không",
    ),
    concept: p(
      "Naive Bayes combines a class prior with feature likelihoods. The 'naive' assumption is that the features are independent given the class, not that they are independent in the whole dataset. For two flags A and B, compare their joint frequency within each class with the product of the two marginal frequencies within that same class.",
      "Naive Bayes kết hợp tỷ lệ ban đầu của từng lớp với xác suất quan sát các dấu hiệu trong lớp đó. Giả định đơn giản hóa là các dấu hiệu độc lập khi đã biết lớp, không phải độc lập trên toàn bộ dữ liệu. Với hai cờ A và B, trong từng lớp hãy so tỷ lệ cùng xuất hiện với tích hai tỷ lệ xuất hiện riêng.",
    ),
    method: p(
      "For each class, count both flags together and each flag separately. Use the class size as the denominator for all three rates. To illustrate the effect on a case where both flags are present, compute class weights twice: prior times the observed joint rate, and prior times the product of the separate rates. Normalize the two weights in each comparison.",
      "Trong mỗi lớp, đếm số hồ sơ có cả hai cờ và số có từng cờ riêng. Cả ba tỷ lệ đều chia cho số hồ sơ của lớp đó. Để thấy ảnh hưởng đối với hồ sơ có hai cờ, tính trọng số của mỗi lớp theo hai cách: tỷ lệ lớp nhân tỷ lệ hai cờ cùng xuất hiện, và tỷ lệ lớp nhân tích hai tỷ lệ riêng. Với mỗi cách, chia cho tổng trọng số của hai lớp.",
    ),
    limit: p(
      "A tiny example can show the consequence of the independence assumption but not establish reliable probabilities. An observed joint rate can also be noisy or zero. For an operational comparison, validate calibration and compare ways to remove, merge, or model dependent signals.",
      "Một ví dụ nhỏ cho thấy giả định độc lập làm kết quả thay đổi thế nào, chứ chưa cho xác suất đáng tin. Tỷ lệ hai cờ cùng xuất hiện cũng có thể dao động mạnh hoặc bằng 0 do mẫu nhỏ. Khi đánh giá để sử dụng thật, hãy kiểm tra xác suất dự báo và so các cách bỏ bớt, gộp hoặc mô hình hóa các dấu hiệu phụ thuộc nhau.",
    ),
    scenario: p(
      "A synthetic invoice audit counts `(class size, flag A, flag B, both flags)`. Clean cases (class 0): `(8,4,4,2)`. Confirmed discrepancies (class 1): `(8,6,6,6)`. Compare the estimated class-1 probability for a new case with both flags using the observed joint rate versus conditional independence.",
      "Trong bảng rà hóa đơn giả lập, mỗi dòng ghi `(số hồ sơ của lớp, có cờ A, có cờ B, có cả hai)`. Lớp 0 không có sai lệch: `(8,4,4,2)`. Lớp 1 đã xác nhận sai lệch: `(8,6,6,6)`. Với hồ sơ mới có cả hai cờ, so xác suất thuộc lớp 1 theo tỷ lệ cùng xuất hiện và theo giả định độc lập có điều kiện.",
    ),
    walkthrough: p(
      "In class 0 the direct and factored joint rates are both 2/8 = 0.25. In class 1 they differ: 6/8 = 0.75 directly, versus (6/8)² = 0.5625 by multiplication. The class priors are equal, so the direct estimate is 0.75/(0.25+0.75) = 0.75. The independence-based estimate is 0.5625/(0.25+0.5625) ≈ 0.6923.",
      "Trong lớp 0, cả hai cách đều cho tỷ lệ 2/8 = 0,25. Trong lớp 1, tỷ lệ quan sát là 6/8 = 0,75, còn nhân hai tỷ lệ riêng chỉ được (6/8)² = 0,5625. Hai lớp có tỷ lệ ban đầu bằng nhau, nên cách tính trực tiếp cho 0,75/(0,25+0,75) = 0,75. Dùng giả định độc lập thì được 0,5625/(0,25+0,5625) ≈ 0,6923.",
    ),
    code: `def compare_joint(counts):
    joint = []
    product = []
    for n, a, b, both in counts:
        # Using n as the prior weight cancels the same total in normalization.
        joint.append(both)
        product.append(n * (a / n) * (b / n))
    return tuple(round(w[1] / sum(w), 4) if sum(w) else None for w in (joint, product))`,
    sample: "compare_joint([(8,4,4,2), (8,6,6,6)])",
    sampleOutput: "(0.75, 0.6923)",
    task: p(
      "Run `compare_joint` with class counts `(10,5,5,0)` and `(10,5,5,5)`. Explain why the multiplied result loses all ability to distinguish the classes, even though the two flags together appeared in only one class. Check that an example with neither class ever seeing both flags returns `None` for the direct estimate.",
      "Chạy `compare_joint` với hai dòng đếm `(10,5,5,0)` và `(10,5,5,5)`. Giải thích vì sao lấy tích hai tỷ lệ riêng làm mất khả năng phân biệt hai lớp, dù chỉ một lớp từng có cả hai cờ. Kiểm tra thêm trường hợp cả hai lớp đều chưa từng có hai cờ cùng xuất hiện: kết quả trực tiếp phải là `None`.",
    ),
    alternate:
      "[compare_joint([(10,5,5,0), (10,5,5,5)]), compare_joint([(10,5,5,0), (10,5,5,0)])]",
    expected: "[(1.0, 0.5), (None, 0.5)]",
    answer: p(
      "Both classes have marginal rates one-half, so multiplying gives the same rate 0.25 in each class. Directly, the joint counts are zero and five in the first test and zero in both classes in the second. The 1.0 is a descriptive estimate from a small training sample, not proof of certainty for the next case.",
      "Hai lớp đều có tỷ lệ từng cờ là một nửa, nên phép nhân cho cùng 0,25. Nếu đếm trực tiếp, lần thử đầu có số hồ sơ mang hai cờ là 0 và 5; lần thử sau cả hai đều bằng 0. Giá trị 1,0 chỉ mô tả mẫu huấn luyện nhỏ, không có nghĩa hồ sơ kế tiếp chắc chắn thuộc lớp 1.",
    ),
    checks: [
      p(
        "Where should you compare the direct and factored rates?",
        "Nên so tỷ lệ trực tiếp với tích hai tỷ lệ ở đâu?",
      ),
      p(
        "Within each class, using that class as the denominator.",
        "Trong từng lớp, với mẫu số là số hồ sơ của lớp đó.",
      ),
      p(
        "Only in the combined dataset, ignoring labels.",
        "Chỉ trên toàn bộ dữ liệu, bỏ qua nhãn.",
      ),
    ],
  },
  variants: {
    title: p(
      "Decide whether word presence or repetition matters",
      "Chọn dùng sự xuất hiện hay số lần lặp của từ",
    ),
    concept: p(
      "Bernoulli Naive Bayes uses a binary feature for each token: did it occur or not? Both presence and absence change the class score. Multinomial Naive Bayes uses token counts; seeing the same word three times contributes three times to the log score, and a zero count contributes no token term. Gaussian Naive Bayes is a different model for continuous measurements, not a substitute for count likelihoods.",
      "Bernoulli Naive Bayes chỉ hỏi từ có xuất hiện hay không. Có từ hay không có từ đều ảnh hưởng đến điểm của lớp. Multinomial Naive Bayes dùng số lần xuất hiện: một từ lặp ba lần đóng góp ba lần vào điểm log; từ không xuất hiện không đóng góp số hạng. Gaussian Naive Bayes là mô hình khác dành cho biến đo liên tục, không thay thế trực tiếp cho mô hình đếm từ.",
    ),
    method: p(
      "Use a common vocabulary throughout. For Bernoulli with add-one smoothing, add one to the number of matching documents and two to the class document count; a word has two possible states. For the multinomial model, add one to its class token count and the vocabulary size to the class total token count. Combine likelihoods with a class prior and normalize. The example sets equal priors and uses only two tokens, so direct products suffice.",
      "Dùng cùng một bộ từ vựng. Với Bernoulli làm trơn cộng một, cộng một vào số văn bản có trạng thái cần tính và cộng hai vào tổng số văn bản trong lớp, vì từ có hai trạng thái. Với multinomial, cộng một vào số lần từ xuất hiện trong lớp và cộng kích thước bộ từ vựng vào tổng số từ của lớp. Nhân thêm xác suất ban đầu của lớp rồi chuẩn hóa. Ví dụ có hai từ và tỷ lệ lớp bằng nhau, nên có thể nhân trực tiếp.",
    ),
    limit: p(
      "With many tokens, add log likelihoods instead of multiplying tiny probabilities. Choose the representation on validation, but build the vocabulary only from training rows. Repeated words may reflect genuinely useful evidence or just a repeated template; the model cannot tell the difference without evaluation.",
      "Khi có nhiều từ, cộng log xác suất thay vì nhân nhiều số rất nhỏ. Dùng tập xác thực để chọn cách biểu diễn, nhưng chỉ xây bộ từ vựng từ dữ liệu huấn luyện. Một từ lặp lại có thể mang thêm thông tin hoặc chỉ do mẫu văn bản bị lặp; phải đánh giá trên dữ liệu mới để phân biệt.",
    ),
    scenario: p(
      "Use two token columns, `invoice` followed by `urgent`. Class 0 documents are `[[1,0],[1,2]]`; class 1 documents are `[[0,4],[1,6]]`. Compare the class-1 probability for queries `[1,0]` and `[1,3]` under both encodings, using equal class priors and add-one smoothing.",
      "Hai cột đếm từ lần lượt là `invoice` và `urgent`. Văn bản lớp 0 có số lần xuất hiện `[[1,0],[1,2]]`; lớp 1 là `[[0,4],[1,6]]`. So xác suất thuộc lớp 1 của hai văn bản mới `[1,0]` và `[1,3]` theo cả hai cách, với tỷ lệ ban đầu hai lớp bằng nhau và làm trơn cộng một.",
    ),
    walkthrough: p(
      "For `[1,0]`, the Bernoulli likelihood for class 0 is (3/4)×(2/4) and for class 1 is (2/4)×(1/4), yielding 0.25 after normalization. In the multinomial model, the `invoice` probabilities are 3/6 and 2/13. Class 1 therefore receives about 0.2353. For `[1,3]`, Bernoulli uses one presence term for each word and predicts 0.5; multinomial applies the `urgent` probability three times and predicts roughly 0.5986.",
      "Với `[1,0]`, xác suất của hai dấu hiệu theo Bernoulli là (3/4)×(2/4) ở lớp 0 và (2/4)×(1/4) ở lớp 1. Chuẩn hóa cho xác suất lớp 1 bằng 0,25. Theo multinomial, xác suất của `invoice` ở hai lớp là 3/6 và 2/13, nên xác suất lớp 1 khoảng 0,2353. Với `[1,3]`, Bernoulli chỉ tính có mặt một lần cho mỗi từ và cho 0,5; multinomial nhân xác suất `urgent` ba lần và cho khoảng 0,5986.",
    ),
    code: `from math import prod

def variant_scores(classes, query):
    binary, token = [], []
    for documents in classes:
        binary.append(prod(
            (sum((row[i] > 0) == (count > 0) for row in documents) + 1) / (len(documents) + 2)
            for i, count in enumerate(query)
        ))
        total_tokens = sum(map(sum, documents))
        token.append(prod(
            ((sum(row[i] for row in documents) + 1) / (total_tokens + len(query))) ** count
            for i, count in enumerate(query)
        ))
    return tuple(round(w[1] / sum(w), 4) for w in (binary, token))`,
    sample:
      "[variant_scores([[[1,0],[1,2]], [[0,4],[1,6]]], q) for q in ([1,0], [1,3])]",
    sampleOutput: "[(0.25, 0.2353), (0.5, 0.5986)]",
    task: p(
      "Use new class documents `[[[0,0],[3,0]], [[0,1],[1,1]]]`. Compare queries `[0,2]` and `[0,0]`. Add an assertion that the empty query returns 0.5 only for the count model. Which evidence is the presence model picking up?",
      "Dùng tập văn bản mới `[[[0,0],[3,0]], [[0,1],[1,1]]]`. So hai văn bản cần phân loại `[0,2]` và `[0,0]`. Dùng `assert` để kiểm tra văn bản không chứa từ nào chỉ cho 0,5 ở mô hình đếm từ. Mô hình dùng sự xuất hiện đã lấy bằng chứng từ đâu?",
    ),
    alternate:
      "[variant_scores([[[0,0],[3,0]], [[0,1],[1,1]]], q) for q in ([0,2], [0,0])]",
    expected: "[(0.75, 0.9), (0.25, 0.5)]",
    answer: p(
      "With no tokens, the multinomial score contains no token contributions, so the result reduces to the equal prior. Bernoulli still scores absent `urgent`. After smoothing, that word is absent in 3/4 of class-0 and 1/4 of class-1 documents in this calculation. `invoice` absence has equal likelihood in both, so the class-1 estimate is 0.25.",
      "Nếu không có từ nào, multinomial không có số hạng đóng góp từ các từ, nên kết quả trở về tỷ lệ ban đầu 0,5. Bernoulli vẫn tính việc không có `urgent`. Sau làm trơn, xác suất vắng từ này là 3/4 ở lớp 0 và 1/4 ở lớp 1. Việc không có `invoice` có cùng xác suất ở cả hai, nên ước lượng lớp 1 bằng 0,25.",
    ),
    checks: [
      p(
        "Which model explicitly uses a missing token as evidence?",
        "Mô hình nào dùng trực tiếp việc từ không xuất hiện làm bằng chứng?",
      ),
      p("Bernoulli Naive Bayes", "Bernoulli Naive Bayes"),
      p("Multinomial Naive Bayes", "Multinomial Naive Bayes"),
    ],
    reading: {
      title: "scikit-learn: Bernoulli Naive Bayes",
      url: "https://scikit-learn.org/stable/modules/naive_bayes.html#bernoulli-naive-bayes",
      use: p(
        "Locate the factor for an absent token, then contrast it with the multinomial count model in the same guide.",
        "Tìm hệ số dùng khi từ vắng mặt, rồi so với mô hình multinomial đếm từ trong cùng tài liệu.",
      ),
    },
  },
  comparison: {
    title: p(
      "Compare probability quality with a fixed baseline",
      "So chất lượng dự báo xác suất với mô hình chuẩn cố định",
    ),
    concept: p(
      "Thresholded accuracy asks whether assigned classes agree with labels. Brier score asks how close predicted probabilities are to binary outcomes: it is the mean of `(p-y)^2`, where smaller is better. Two models can have identical accuracy and different Brier scores, or win on opposite metrics. Neither score by itself explains whether the model is well calibrated by group.",
      "Độ chính xác sau khi áp ngưỡng cho biết nhãn dự báo có trùng nhãn thật không. Điểm Brier đo xác suất dự báo gần kết quả nhị phân đến đâu: lấy trung bình `(p-y)^2`, càng nhỏ càng tốt. Hai mô hình có thể cùng độ chính xác nhưng khác Brier, hoặc mỗi mô hình tốt hơn ở một chỉ số. Riêng từng chỉ số chưa cho biết xác suất có sát tỷ lệ thực tế trong từng nhóm không.",
    ),
    method: p(
      "Freeze the event-rate baseline using training data only. Score the baseline and candidate predictions on exactly the same later rows. Keep the decision threshold fixed at 0.5 for this comparison. Report the results separately, and do not replace the training prior with the later event rate after seeing outcomes.",
      "Chốt mô hình chuẩn bằng tỷ lệ sự kiện trong tập huấn luyện. Chấm mô hình chuẩn và mô hình đang xét trên đúng cùng hồ sơ phát sinh sau. Khi so độ chính xác ở đây, giữ ngưỡng 0,5. Báo riêng các thước đo, không nhìn nhãn về sau rồi lấy tỷ lệ của đợt sau thay cho tỷ lệ huấn luyện.",
    ),
    limit: p(
      "These four-row examples are diagnostic, not proof of deployment quality. If the target is probability quality, check held-out Brier score over several cohorts and inspect reliability by probability band. If the target is action, also check the cost and workload of the chosen policy.",
      "Bốn hồ sơ chỉ đủ minh họa, chưa chứng minh chất lượng khi đưa vào dùng. Nếu mục tiêu là dự báo xác suất, hãy kiểm tra Brier trên nhiều nhóm dữ liệu chưa dùng và so xác suất với tỷ lệ thực tế theo từng khoảng. Nếu mục tiêu là hành động, phải kiểm cả chi phí và khối lượng xử lý của quy tắc đã chọn.",
    ),
    scenario: p(
      "Assume the training event rate is 0.25. In the first held-out example the confirmed labels are `[0,0,0,1]`. A candidate model predicts `[0.05,0.10,0.30,0.40]`. Compare it to the fixed rule that predicts 0.25 everywhere. Use the order `(accuracy, Brier score)`.",
      "Giả sử tỷ lệ sự kiện trong tập huấn luyện là 0,25. Tập kiểm tra đầu có nhãn `[0,0,0,1]`. Mô hình đang xét dự báo `[0.05,0.10,0.30,0.40]`. So với mô hình chuẩn gán 0,25 cho mọi hồ sơ. Báo theo thứ tự `(độ chính xác, điểm Brier)`.",
    ),
    walkthrough: p(
      "Both predict class 0 for all four rows, giving accuracy 3/4. For the candidate the squared errors are 0.0025, 0.01, 0.09 and 0.36, averaging 0.1156 after rounding. The baseline gives (3×0.25²+0.75²)/4 = 0.1875. The candidate improves probability error here without changing any decision at the stated threshold.",
      "Cả hai gán nhãn 0 cho bốn hồ sơ, nên độ chính xác bằng 3/4. Mô hình đang xét có các sai số bình phương 0,0025; 0,01; 0,09 và 0,36, bình quân làm tròn là 0,1156. Mô hình chuẩn cho (3×0,25²+0,75²)/4 = 0,1875. Ở đây xác suất ít sai hơn dù quyết định ở ngưỡng đã chọn không đổi.",
    ),
    code: `def compare_probability(labels, probabilities, training_rate):
    def score(values):
        paired = list(zip(labels, values, strict=True))
        accuracy = sum((p >= 0.5) == y for y, p in paired) / len(labels)
        brier = sum((p - y) ** 2 for y, p in paired) / len(labels)
        return round(accuracy, 4), round(brier, 4)

    return score(probabilities), score([training_rate] * len(labels))`,
    sample: "compare_probability([0,0,0,1], [0.05,0.10,0.30,0.40], 0.25)",
    sampleOutput: "((0.75, 0.1156), (0.75, 0.1875))",
    task: p(
      "Download [the next batch of probability forecasts](/course-materials/practice/machine-learning/probability-baseline.csv) into local Python or a notebook. Read `observed` as an integer and `predicted` as a float. Keep the training rate fixed at 0.25. Write an assertion that the candidate wins on accuracy but loses on Brier. Print the `case_id` with the largest squared error.",
      "Tải [xác suất dự báo của đợt kế tiếp](/course-materials/practice/machine-learning/probability-baseline.csv) vào Python trên máy hoặc notebook. Đọc `observed` thành số nguyên và `predicted` thành số thực. Giữ tỷ lệ huấn luyện là 0,25. Dùng `assert` kiểm tra mô hình đang xét chính xác hơn về nhãn nhưng có điểm Brier tệ hơn. In `case_id` của hồ sơ có sai số bình phương lớn nhất.",
    ),
    alternate: "compare_probability([0,0,1,1], [0.49,0.49,0.51,0.01], 0.25)",
    expected: "((0.75, 0.4251), (0.5, 0.3125))\nD",
    practiceCode: `import csv

with open("probability-baseline.csv", newline="", encoding="utf-8") as f:
    rows = list(csv.DictReader(f))
labels = [int(row["observed"]) for row in rows]
probabilities = [float(row["predicted"]) for row in rows]
candidate, baseline = compare_probability(labels, probabilities, 0.25)
assert candidate[0] > baseline[0] and candidate[1] > baseline[1]
worst = max(range(len(rows)), key=lambda i: (probabilities[i] - labels[i]) ** 2)
print((candidate, baseline))
print(rows[worst]["case_id"])`,
    answer: p(
      "The candidate gets three classes right rather than two. The final forecast of 0.01 for a real event has squared error 0.99² = 0.9801, enough to worsen Brier despite better accuracy. Report the conflict instead of calling the candidate universally better.",
      "Mô hình đang xét dự báo đúng ba nhãn thay vì hai. Nhưng hồ sơ cuối thật sự có sự kiện mà mô hình chỉ báo 0,01; sai số bình phương là 0,99² = 0,9801. Lỗi này đủ làm Brier xấu hơn dù độ chính xác của nhãn tăng. Hãy báo rõ hai chỉ số cho kết luận khác nhau, không nói mô hình này tốt hơn về mọi mặt.",
    ),
    checks: [
      p(
        "Which score improves in the worked case?",
        "Trong ví dụ có lời giải, chỉ số nào tốt hơn?",
      ),
      p(
        "Brier score improves; accuracy does not change.",
        "Điểm Brier tốt hơn, độ chính xác không đổi.",
      ),
      p(
        "Accuracy improves; Brier score gets worse.",
        "Độ chính xác tăng, còn Brier kém đi.",
      ),
    ],
  },
} satisfies Record<string, MlInheritedCase>;
