import { p } from "./module-kit";
import {
  statisticalLearningPdf,
  type ModelCase,
} from "./machine-learning-remaster-types";

export const mlModels = {
  bayes: {
    title: p(
      "Score an application with smoothed Naive Bayes",
      "Chấm hồ sơ bằng Naive Bayes có làm trơn",
    ),
    task: p(
      "Input: [training rows [late, missing, label], queries [late, missing]], all with binary values. Both classes occur in training. Keep the empirical class prior. For each class and flag use P(flag = 1 | class) = (ones + 1) / (class count + 2). Multiply the prior by the likelihood of each observed flag, including zeros. Return the class with the larger score, choosing 0 on a tie.",
      "Dữ liệu gồm [các dòng huấn luyện [trễ hạn, thiếu giấy tờ, nhãn], các hồ sơ cần dự báo [trễ hạn, thiếu giấy tờ]], đều dùng 0 hoặc 1. Tập huấn luyện có cả hai lớp. Lấy tỷ lệ từng lớp làm xác suất tiên nghiệm. Với từng lớp và từng dấu hiệu, tính P(dấu hiệu = 1 | lớp) = (số dòng bằng 1 + 1) / (số dòng trong lớp + 2). Nhân xác suất tiên nghiệm với xác suất của từng dấu hiệu đã thấy, kể cả giá trị 0. Chọn lớp có điểm cao hơn; nếu bằng điểm thì chọn 0.",
    ),
    explanation: p(
      "The first example has two records per class. For class 0, the probability of a late flag is 1/4 and the probability of a missing-document flag is 2/4. For class 1 these are 3/4 and 2/4. At [late = 1, missing = 0], the class-1 score is three times the class-0 score.",
      "Ví dụ đầu có hai hồ sơ mỗi lớp. Ở lớp 0, xác suất trễ hạn là 1/4 và xác suất thiếu giấy tờ là 2/4. Ở lớp 1, hai xác suất này lần lượt là 3/4 và 2/4. Với hồ sơ [trễ hạn = 1, thiếu giấy tờ = 0], điểm của lớp 1 cao gấp ba điểm của lớp 0.",
    ),
    limitation: p(
      "A repeated or highly correlated flag can overstate the evidence. Good classification does not imply well-calibrated probabilities; compare reliability on a separate cohort.",
      "Hai dấu hiệu trùng thông tin hoặc có tương quan cao có thể làm mô hình đánh giá quá mạnh bằng chứng. Phân loại đúng không có nghĩa xác suất dự báo đáng tin cậy; hãy kiểm tra trên một nhóm hồ sơ khác.",
    ),
    reading: [
      p(
        "scikit-learn: Bernoulli Naive Bayes",
        "scikit-learn: Naive Bayes cho biến nhị phân",
      ),
      "https://scikit-learn.org/1.6/modules/naive_bayes.html#bernoulli-naive-bayes",
    ],
    solution: `rows, queries = data
def score(label, query):
    group = [row for row in rows if row[2] == label]
    weight = len(group)/len(rows)
    for column, flag in enumerate(query):
        ones = sum(row[column] for row in group)
        match = ones if flag else len(group)-ones
        weight *= (match+1)/(len(group)+2)
    return weight
return [int(score(1, q) > score(0, q)) for q in queries]`,
    examples: [
      [
        [
          [
            [0, 0, 0],
            [0, 1, 0],
            [1, 0, 1],
            [1, 1, 1],
          ],
          [
            [1, 0],
            [0, 1],
          ],
        ],
        [1, 0],
      ],
      [
        [
          [
            [0, 0, 0],
            [0, 0, 1],
          ],
          [
            [0, 0],
            [1, 1],
          ],
        ],
        [0, 0],
      ],
      [
        [
          [
            [1, 0, 1],
            [1, 0, 1],
            [1, 0, 1],
            [1, 0, 0],
          ],
          [[1, 0]],
        ],
        [1],
      ],
      [
        [
          [
            [0, 0, 0],
            [1, 1, 1],
            [1, 1, 1],
          ],
          [
            [0, 0],
            [1, 1],
          ],
        ],
        [0, 1],
      ],
      [
        [
          [
            [0, 0, 1],
            [0, 0, 1],
            [0, 0, 0],
          ],
          [[1, 1]],
        ],
        [1],
      ],
    ],
    mistakes: [
      [
        "weight = 0.5",
        p(
          "Discards the empirical class prior when class sizes differ.",
          "Bỏ tỷ lệ lớp quan sát được khi hai lớp có số hồ sơ khác nhau.",
        ),
      ],
      [
        "weight *= (ones+1)/(len(group)+2)",
        p(
          "Uses the probability of a present flag even if that flag is absent.",
          "Dùng xác suất có dấu hiệu cả khi hồ sơ không có dấu hiệu đó.",
        ),
      ],
      [
        "weight *= match/len(group)",
        p(
          "Assigns zero likelihood to an unseen outcome instead of smoothing it.",
          "Gán xác suất bằng 0 cho trường hợp chưa quan sát, không làm trơn.",
        ),
      ],
      [
        "return [int(score(1, q) >= score(0, q)) for q in queries]",
        p("Gives score ties to class 1.", "Chọn lớp 1 khi hai điểm bằng nhau."),
      ],
    ],
  },
  svm: {
    title: p(
      "Find margin violations in a fitted linear SVM",
      "Tìm điểm vi phạm biên của máy vectơ hỗ trợ tuyến tính",
    ),
    task: p(
      "Input: [weight vector, intercept, rows [features, true label]]. True labels are −1 or +1. For each row compute the signed functional margin y(w·x + b). Return [number of wrong classifications, number of margins below 1]. Treat a decision score of zero as class +1. A margin equal to 1 is not a violation.",
      "Dữ liệu gồm [vectơ trọng số, hệ số chặn, các dòng [đặc trưng, nhãn thật]]. Nhãn thật là −1 hoặc +1. Tính biên hàm có dấu y(w·x + b) cho từng dòng. Trả về [số dòng phân loại sai, số dòng có biên nhỏ hơn 1]. Nếu điểm quyết định bằng 0, dự báo lớp +1. Biên đúng bằng 1 không phải vi phạm.",
    ),
    explanation: p(
      "In the first case, the four decision scores are 2, −1, 0, and −1. The third row is a negative case predicted as +1. The fourth is a positive case predicted as −1. Only these last two rows have signed margins below 1.",
      "Ở ví dụ đầu, bốn điểm quyết định lần lượt là 2, −1, 0 và −1. Dòng thứ ba có nhãn −1 nhưng được dự báo +1. Dòng thứ tư có nhãn +1 nhưng được dự báo −1. Chỉ hai dòng cuối có biên có dấu nhỏ hơn 1.",
    ),
    limitation: p(
      "A correct prediction can still violate the margin. The raw decision score is not a probability, and the functional margin is not geometric distance until normalized by the norm of the weights.",
      "Dự báo đúng vẫn có thể vi phạm biên. Điểm quyết định không phải xác suất. Muốn diễn giải thành khoảng cách hình học, cần chia biên hàm cho độ dài vectơ trọng số.",
    ),
    reading: [
      p(
        "ISLP §9.2.1: Overview of the support vector classifier",
        "ISLP mục 9.2.1: Tổng quan về bộ phân loại vectơ hỗ trợ",
      ),
      statisticalLearningPdf + "#page=380",
    ],
    solution: `weights, intercept, rows = data
wrong = violations = 0
for features, y in rows:
    score = sum(w*x for w, x in zip(weights, features)) + intercept
    predicted = 1 if score >= 0 else -1
    wrong += predicted != y
    violations += y*score < 1
return [wrong, violations]`,
    examples: [
      [
        [
          [1, -1],
          0,
          [
            [[3, 1], 1],
            [[1, 2], -1],
            [[2, 2], -1],
            [[1, 2], 1],
          ],
        ],
        [2, 2],
      ],
      [
        [
          [0.5],
          0,
          [
            [[1], 1],
            [[-1], -1],
            [[2], 1],
          ],
        ],
        [0, 2],
      ],
      [
        [
          [0],
          1,
          [
            [[0], 1],
            [[1], -1],
          ],
        ],
        [1, 1],
      ],
      [
        [
          [0],
          0,
          [
            [[1], 1],
            [[-1], -1],
          ],
        ],
        [1, 2],
      ],
      [
        [[3], -4, []],
        [0, 0],
      ],
    ],
    mistakes: [
      [
        "predicted = 1 if score > 0 else -1",
        p(
          "Assigns zero to class −1 instead of +1.",
          "Gán điểm 0 vào lớp −1 thay vì +1.",
        ),
      ],
      [
        "violations += y*score <= 1",
        p(
          "Counts observations exactly on the margin as violations.",
          "Tính cả điểm nằm đúng trên biên là vi phạm.",
        ),
      ],
      [
        "violations += abs(score) < 1",
        p(
          "Ignores whether the score has the correct sign for the true class.",
          "Không kiểm tra dấu của điểm so với nhãn thật.",
        ),
      ],
      [
        "violations += predicted != y",
        p(
          "Misses correctly classified points inside the margin.",
          "Bỏ sót các điểm phân loại đúng nhưng nằm trong biên.",
        ),
      ],
    ],
  },
  trees: {
    title: p(
      "Choose a split by weighted Gini impurity",
      "Chọn điểm chia bằng chỉ số Gini có trọng số",
    ),
    task: p(
      "Input: [rows [balance band, class label], candidate thresholds]. Each label is 0 or 1. For each threshold split into x ≤ t and x > t. Skip a split with an empty child. Use Gini = 2p(1−p) for each child, where p is the share of label 1. Minimize the weighted average of the child impurities, using child row counts as weights. Return the smallest threshold among ties (within 10⁻¹²), or null if no split is valid.",
      "Dữ liệu gồm [các dòng [nhóm dư nợ, nhãn], các ngưỡng thử]. Nhãn là 0 hoặc 1. Tại mỗi ngưỡng t, chia thành x ≤ t và x > t; bỏ qua nếu một nhánh không có dòng nào. Tính Gini = 2p(1−p) với p là tỷ lệ nhãn 1 trong nhánh. Chọn ngưỡng làm nhỏ nhất Gini trung bình, với trọng số là số dòng mỗi nhánh. Nếu chênh lệch không quá 10⁻¹², chọn ngưỡng nhỏ hơn. Không có điểm chia hợp lệ thì trả về null.",
    ),
    explanation: p(
      "For the first training sample, the threshold 2 separates both label-0 rows from both label-1 rows. Both children are pure and the weighted impurity is zero. Other thresholds keep mixed labels in at least one child.",
      "Trong mẫu đầu, ngưỡng 2 tách hai dòng nhãn 0 khỏi hai dòng nhãn 1. Mỗi nhánh chỉ còn một loại nhãn nên Gini trung bình bằng 0. Các ngưỡng khác vẫn để lẫn nhãn trong ít nhất một nhánh.",
    ),
    limitation: p(
      "A pure leaf in a tiny sample is not evidence that it will stay pure in production. Choose depth or pruning by validation rather than by the training impurity alone.",
      "Một lá chứa toàn cùng nhãn trong mẫu nhỏ không bảo đảm khi gặp dữ liệu mới. Dùng tập kiểm định để chọn độ sâu hoặc mức cắt tỉa, không chỉ dựa vào Gini trên tập huấn luyện.",
    ),
    reading: [
      p("ISLP §8.1.2: Classification trees", "ISLP mục 8.1.2: Cây phân loại"),
      statisticalLearningPdf + "#page=344",
    ],
    solution: `rows, candidates = data
def impurity(labels):
    p = sum(labels)/len(labels)
    return 2*p*(1-p)
best, loss = None, float("inf")
for t in sorted(candidates):
    left = [y for x, y in rows if x <= t]
    right = [y for x, y in rows if x > t]
    if not left or not right:
        continue
    value = (len(left)*impurity(left)+len(right)*impurity(right))/len(rows)
    if value < loss - 1e-12:
        best, loss = t, value
return best`,
    examples: [
      [
        [
          [
            [1, 0],
            [2, 0],
            [3, 1],
            [4, 1],
          ],
          [1, 2, 3],
        ],
        2,
      ],
      [
        [
          [
            [1, 0],
            [2, 1],
            [3, 0],
          ],
          [2, 1],
        ],
        1,
      ],
      [
        [
          [
            [2, 1],
            [2, 0],
          ],
          [1, 2, 3],
        ],
        null,
      ],
      [
        [
          [
            [1, 0],
            [2, 1],
            [3, 0],
            [4, 0],
            [5, 0],
          ],
          [1, 2],
        ],
        2,
      ],
      [
        [
          [
            [0, 1],
            [1, 1],
            [2, 1],
          ],
          [5, 0, 1],
        ],
        0,
      ],
    ],
    mistakes: [
      [
        "left = [y for x, y in rows if x < t]; right = [y for x, y in rows if x >= t]",
        p(
          "Sends points equal to the threshold to the wrong branch.",
          "Đưa các điểm đúng bằng ngưỡng sang nhánh sai.",
        ),
      ],
      [
        "value = (impurity(left)+impurity(right))/2",
        p(
          "Gives both branches the same weight regardless of size.",
          "Cho hai nhánh cùng trọng số dù số dòng khác nhau.",
        ),
      ],
      [
        "if value <= loss + 1e-12: best, loss = t, value",
        p(
          "Keeps the larger threshold on impurity ties.",
          "Giữ ngưỡng lớn hơn khi Gini bằng nhau.",
        ),
      ],
      [
        "return best if best is not None else min(candidates)",
        p(
          "Invents a threshold when every candidate leaves an empty child.",
          "Vẫn trả ngưỡng khi mọi phương án đều tạo nhánh rỗng.",
        ),
      ],
    ],
  },
  ensembles: {
    title: p(
      "Combine out-of-bag votes without evaluating training rows",
      "Gộp phiếu ngoài mẫu bootstrap để đánh giá rừng",
    ),
    task: p(
      "Input: [case count, trees [in-bag case indexes, predicted labels for all cases]]. Indexes start at 0; repeated indexes are allowed. For each case, use only trees for which that index was absent from the in-bag list. Predict the majority class, choosing 0 on a tie. Return null for a case with no eligible votes.",
      "Dữ liệu gồm [số hồ sơ, danh sách cây [chỉ số hồ sơ dùng để huấn luyện cây, nhãn cây dự báo cho mọi hồ sơ]]. Chỉ số bắt đầu từ 0 và có thể lặp. Với từng hồ sơ, chỉ lấy phiếu từ cây không dùng hồ sơ đó để huấn luyện. Chọn nhãn có nhiều phiếu hơn, chọn 0 nếu hòa. Nếu không có phiếu hợp lệ thì trả về null cho hồ sơ đó.",
    ),
    explanation: p(
      "The first tree trained on cases 0 and 1; only its prediction for case 2 is eligible. The second trained on 0 and 2, so its prediction for case 1 is eligible. The third trained on 1 and 2 and votes on case 0. The combined result is [0, 1, 0].",
      "Cây thứ nhất học từ hồ sơ 0 và 1 nên chỉ được bỏ phiếu cho hồ sơ 2. Cây thứ hai học từ hồ sơ 0 và 2 nên bỏ phiếu cho hồ sơ 1. Cây thứ ba học từ hồ sơ 1 và 2 nên bỏ phiếu cho hồ sơ 0. Kết quả gộp là [0, 1, 0].",
    ),
    limitation: p(
      "Out-of-bag evaluation reuses the training population, not a future cohort. It does not detect drift on its own. Report the number of cases with no eligible vote, particularly for small forests.",
      "Đánh giá ngoài mẫu bootstrap vẫn dùng các hồ sơ cùng quần thể huấn luyện, không phải một nhóm phát sinh sau này. Cách này không tự phát hiện biến động theo thời gian. Hãy báo số hồ sơ không có phiếu hợp lệ, nhất là với rừng ít cây.",
    ),
    reading: [
      p(
        "ISLP §8.2.1: Bagging and out-of-bag error",
        "ISLP mục 8.2.1: Bagging và sai số ngoài mẫu bootstrap",
      ),
      statisticalLearningPdf + "#page=350",
    ],
    solution: `count, trees = data
votes = [[] for _ in range(count)]
for in_bag, predictions in trees:
    seen = set(in_bag)
    for index, prediction in enumerate(predictions):
        if index not in seen:
            votes[index].append(prediction)
return [int(2*sum(v) > len(v)) if v else None for v in votes]`,
    examples: [
      [
        [
          3,
          [
            [
              [0, 1, 1],
              [1, 1, 0],
            ],
            [
              [0, 2],
              [1, 1, 1],
            ],
            [
              [1, 2],
              [0, 0, 0],
            ],
          ],
        ],
        [0, 1, 0],
      ],
      [
        [
          2,
          [
            [[0], [0, 1]],
            [
              [0, 0],
              [0, 0],
            ],
          ],
        ],
        [null, 0],
      ],
      [
        [
          1,
          [
            [[], [0]],
            [[], [1]],
            [[], [1]],
          ],
        ],
        [1],
      ],
      [
        [2, []],
        [null, null],
      ],
      [[0, []], []],
    ],
    mistakes: [
      [
        "if index in seen: votes[index].append(prediction)",
        p(
          "Uses trees that saw the row during training.",
          "Dùng phiếu của cây đã thấy hồ sơ khi huấn luyện.",
        ),
      ],
      [
        "return [int(2*sum(v) >= len(v)) if v else None for v in votes]",
        p("Picks label 1 on a tied vote.", "Chọn nhãn 1 khi hòa phiếu."),
      ],
      [
        "return [int(2*sum(v) > len(v)) for v in votes]",
        p(
          "Reports label 0 for missing predictions.",
          "Ghi nhãn 0 cho hồ sơ không có phiếu.",
        ),
      ],
      [
        "return [v[0] if v else None for v in votes]",
        p(
          "Uses the first eligible tree rather than the majority.",
          "Dùng phiếu của cây hợp lệ đầu tiên, không lấy đa số.",
        ),
      ],
    ],
  },
} satisfies Record<string, ModelCase>;
