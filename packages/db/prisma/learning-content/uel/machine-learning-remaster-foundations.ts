import { p } from "./module-kit";
import {
  statisticalLearningPdf,
  type ModelCase,
} from "./machine-learning-remaster-types";

export const mlFoundations = {
  learning: {
    title: p(
      "Split a loan cohort by prediction date",
      "Chia hồ sơ vay theo ngày dự báo",
    ),
    task: p(
      "Input: [cutoff day, rows [application ID, day scored, day outcome became known]]. Days are integers. Return [training IDs, held-out IDs] in the original order within each list. A row scored before the cutoff enters training only if its outcome was known strictly before the cutoff. A row scored on or after the cutoff enters the held-out set; its outcome date does not set the split.",
      "Dữ liệu gồm [ngày chốt, danh sách dòng [mã hồ sơ, ngày chấm điểm, ngày biết kết quả]]. Ngày được mã hóa bằng số nguyên. Trả về [mã hồ sơ huấn luyện, mã hồ sơ kiểm tra], giữ thứ tự ban đầu trong mỗi danh sách. Hồ sơ chấm trước ngày chốt chỉ được dùng để huấn luyện nếu đã biết kết quả trước ngày chốt. Hồ sơ chấm từ ngày chốt trở đi thuộc tập kiểm tra; ngày biết kết quả không quyết định cách chia.",
    ),
    explanation: p(
      "At cutoff 10, A was scored on day 7 and resolved on day 9, so it enters training. B was scored earlier but its outcome arrived on day 10, so it cannot be used to train the model at the cutoff. C was scored on day 10 and is held out. This simulates the data available at the time the model is trained.",
      "Chốt dữ liệu vào ngày 10. Hồ sơ A được chấm ngày 7, có kết quả ngày 9 nên dùng để huấn luyện. Hồ sơ B tuy được chấm sớm hơn nhưng đến ngày 10 mới biết kết quả, nên chưa dùng để huấn luyện tại mốc chốt. Hồ sơ C được chấm đúng ngày 10 nên đưa vào tập kiểm tra. Cách chia này tái hiện lượng dữ liệu thực sự có vào lúc huấn luyện.",
    ),
    limitation: p(
      "Choosing which rows are held out and deciding when they can be evaluated are different operations. A held-out label still has to mature before you score the model.",
      "Việc chọn hồ sơ kiểm tra khác với việc chọn thời điểm đánh giá. Chỉ tính điểm khi đã biết kết quả thực tế của hồ sơ kiểm tra.",
    ),
    reading: [
      p(
        "ISLP §5.1.1: The validation-set approach",
        "ISLP mục 5.1.1: Phương pháp dùng tập kiểm định",
      ),
      statisticalLearningPdf + "#page=210",
    ],
    solution: `cutoff, rows = data
train, held_out = [], []
for loan, scored, known in rows:
    if scored >= cutoff:
        held_out.append(loan)
    elif known < cutoff:
        train.append(loan)
return [train, held_out]`,
    examples: [
      [
        [
          10,
          [
            ["A", 7, 9],
            ["B", 8, 10],
            ["C", 10, 15],
          ],
        ],
        [["A"], ["C"]],
      ],
      [
        [
          5,
          [
            ["Z", 6, 7],
            ["X", 1, 3],
            ["Y", 3, 6],
            ["W", 5, 7],
          ],
        ],
        [["X"], ["Z", "W"]],
      ],
      [
        [20, []],
        [[], []],
      ],
      [
        [
          10,
          [
            ["A", 1, 12],
            ["B", 3, 13],
          ],
        ],
        [[], []],
      ],
      [
        [
          9,
          [
            ["D", 2, 3],
            ["C", 3, 4],
          ],
        ],
        [["D", "C"], []],
      ],
    ],
    mistakes: [
      [
        "return [[x[0] for x in rows if x[1] < cutoff], [x[0] for x in rows if x[1] >= cutoff]]",
        p(
          "Uses a training outcome that was not yet known.",
          "Đưa vào tập huấn luyện kết quả chưa có vào ngày chốt.",
        ),
      ],
      [
        "return [[x[0] for x in rows if x[1] < cutoff and x[2] <= cutoff], [x[0] for x in rows if x[1] >= cutoff]]",
        p(
          "Treats an outcome on the cutoff day as available before it.",
          "Coi kết quả có đúng ngày chốt như đã biết từ trước.",
        ),
      ],
      [
        "return [[x[0] for x in rows if x[2] < cutoff], [x[0] for x in rows if x[2] >= cutoff]]",
        p(
          "Splits by outcome day instead of checking prediction day for the held-out set.",
          "Chia hồ sơ theo ngày biết kết quả thay vì ngày chấm điểm.",
        ),
      ],
      [
        "return [sorted(x[0] for x in rows if x[1] < cutoff and x[2] < cutoff), sorted(x[0] for x in rows if x[1] >= cutoff)]",
        p(
          "Sorts IDs even though the row order must be preserved.",
          "Tự sắp xếp mã hồ sơ, làm đổi thứ tự dòng.",
        ),
      ],
    ],
  },
  linear: {
    title: p(
      "Fit a recovery baseline and forecast a new case",
      "Ước lượng đường hồi quy và dự báo khoản thu hồi",
    ),
    task: p(
      "Input: [training rows [balance, recovery], new balances], all amounts in million VND. Fit ordinary least squares with an intercept. Return predicted recoveries in input order, rounded to four decimal places. With a constant training balance, predict the mean recovery for every new case.",
      "Dữ liệu gồm [các dòng huấn luyện [dư nợ, số tiền thu hồi], các mức dư nợ cần dự báo], mọi khoản tiền tính bằng triệu đồng. Ước lượng hồi quy bình phương tối thiểu có hệ số chặn. Trả về dự báo theo đúng thứ tự và làm tròn bốn chữ số thập phân. Nếu dư nợ trong tập huấn luyện không thay đổi, dùng số tiền thu hồi bình quân để dự báo.",
    ),
    explanation: p(
      "The training points (1, 4), (2, 6), and (3, 8) lie on a line. The slope is 2 million recovered per additional million owed; the intercept is 2 million. A balance of 4 gives a forecast of 10. Estimate both coefficients from the training rows only.",
      "Ba điểm (1, 4), (2, 6) và (3, 8) nằm trên một đường thẳng. Dư nợ tăng 1 triệu đồng thì mức thu hồi dự báo tăng 2 triệu đồng; hệ số chặn là 2 triệu đồng. Với dư nợ 4 triệu đồng, dự báo là 10 triệu đồng. Chỉ dùng tập huấn luyện để ước lượng hai hệ số.",
    ),
    limitation: p(
      "The line is a prediction rule, not an estimate of the effect of increasing a borrower's balance. An unbounded line can also return implausible recovery values outside the training range.",
      "Đường hồi quy dùng để dự báo, không cho biết việc tăng dư nợ sẽ làm số tiền thu hồi thay đổi bao nhiêu. Khi ngoại suy xa vùng dữ liệu đã thấy, kết quả có thể không thực tế.",
    ),
    reading: [
      p(
        "ISLP §3.1.1: Estimating the coefficients",
        "ISLP mục 3.1.1: Ước lượng các hệ số",
      ),
      statisticalLearningPdf + "#page=80",
    ],
    solution: `rows, test = data
x_mean = sum(x for x, _ in rows) / len(rows)
y_mean = sum(y for _, y in rows) / len(rows)
spread = sum((x - x_mean)**2 for x, _ in rows)
slope = sum((x - x_mean)*(y - y_mean) for x, y in rows)/spread if spread else 0
return [round(y_mean + slope*(x - x_mean), 4) for x in test]`,
    examples: [
      [
        [
          [
            [1, 4],
            [2, 6],
            [3, 8],
          ],
          [4, 0],
        ],
        [10, 2],
      ],
      [
        [
          [
            [2, 5],
            [4, 3],
          ],
          [0, 2, 4],
        ],
        [7, 5, 3],
      ],
      [
        [
          [
            [1, 5],
            [1, 7],
          ],
          [0, 4],
        ],
        [6, 6],
      ],
      [
        [
          [
            [0, 4],
            [1, 6],
            [2, 5],
          ],
          [0, 1, 2],
        ],
        [4.5, 5, 5.5],
      ],
      [
        [
          [
            [0, 1],
            [3, 2],
          ],
          [1, 4],
        ],
        [1.3333, 2.3333],
      ],
    ],
    mistakes: [
      [
        "return [round(slope*x, 4) for x in test]",
        p("Omits the intercept.", "Bỏ hệ số chặn."),
      ],
      [
        "return [round(y_mean, 4) for x in test]",
        p(
          "Uses the mean even when balance varies and the fitted slope is nonzero.",
          "Luôn dùng trung bình dù dư nợ thay đổi và hệ số góc khác 0.",
        ),
      ],
      [
        "return [round(y_mean + slope*x, 4) for x in test]",
        p(
          "Uses the training mean as the intercept instead of centering the predictor.",
          "Dùng trung bình mẫu làm hệ số chặn mà không trừ trung bình dư nợ.",
        ),
      ],
      [
        "return [round(y_mean - slope*(x-x_mean), 4) for x in test]",
        p(
          "Reverses the fitted direction of the relationship.",
          "Đảo dấu quan hệ ước lượng.",
        ),
      ],
    ],
  },
  logistic: {
    title: p(
      "Turn probabilities into review decisions",
      "Chuyển xác suất dự báo thành quyết định rà soát",
    ),
    task: p(
      "Input: [intercept, coefficient, review threshold, predictor values]. Use p = 1 / (1 + exp(−(intercept + coefficient × x))). Return a list [probability, flag] for each x. Flag 1 when the unrounded probability is at least the threshold, else 0. Round the reported probability to four decimal places.",
      "Dữ liệu gồm [hệ số chặn, hệ số của biến x, ngưỡng rà soát, danh sách giá trị x]. Tính p = 1 / (1 + exp(−(hệ số chặn + hệ số của x × x))). Với mỗi x, trả về [xác suất, cờ rà soát]. Gán cờ 1 nếu xác suất chưa làm tròn đạt ngưỡng, ngược lại gán 0. Chỉ làm tròn xác suất khi ghi kết quả, đến bốn chữ số thập phân.",
    ),
    explanation: p(
      "For intercept 0, coefficient 1, and x = 0, the log-odds are zero. The probability is 0.5, exactly the threshold, so the flag is 1. The same model gives about 0.2689 at x = −1 and 0.7311 at x = 1.",
      "Với hệ số chặn 0, hệ số của x bằng 1 và x = 0, log tỷ số chênh bằng 0. Xác suất bằng 0,5, vừa đủ ngưỡng, nên gán cờ 1. Cùng mô hình đó cho xác suất khoảng 0,2689 khi x = −1 và 0,7311 khi x = 1.",
    ),
    limitation: p(
      "The flag ranks cases for review in this simulation. It is not a finding of misconduct. Pick an operating threshold on separate validation data, not by looking at final test labels.",
      "Cờ chỉ cho biết hồ sơ nào được đưa vào diện rà soát trong mô phỏng, không phải kết luận có sai phạm. Dùng tập kiểm định riêng để chọn ngưỡng, không nhìn nhãn của tập kiểm tra cuối.",
    ),
    reading: [
      p("ISLP §4.3.1: The logistic model", "ISLP mục 4.3.1: Mô hình logistic"),
      statisticalLearningPdf + "#page=148",
    ],
    solution: `from math import exp
intercept, beta, threshold, values = data
result = []
for x in values:
    z = intercept + beta*x
    p = 1/(1+exp(-z)) if z >= 0 else exp(z)/(1+exp(z))
    result.append([round(p, 4), int(p >= threshold)])
return result`,
    examples: [
      [
        [0, 1, 0.5, [-1, 0, 1]],
        [
          [0.2689, 0],
          [0.5, 1],
          [0.7311, 1],
        ],
      ],
      [
        [1, -1, 0.6, [0, 1, 2]],
        [
          [0.7311, 1],
          [0.5, 0],
          [0.2689, 0],
        ],
      ],
      [
        [0, 1, 0.5, [-1000, 1000]],
        [
          [0, 0],
          [1, 1],
        ],
      ],
      [[-0.0001, 0, 0.5, [4]], [[0.5, 0]]],
      [[2, 2, 1, []], []],
    ],
    mistakes: [
      [
        "result.append([round(p, 4), int(p > threshold)])",
        p(
          "Excludes observations exactly at the threshold.",
          "Loại trường hợp vừa đúng ngưỡng.",
        ),
      ],
      [
        "result.append([round(p, 4), int(round(p, 4) >= threshold)])",
        p(
          "Rounds before deciding which cases to flag.",
          "Làm tròn trước khi quyết định gán cờ.",
        ),
      ],
      [
        "result.append([round(p, 4), int(z >= threshold)])",
        p(
          "Compares log-odds with a probability threshold.",
          "So log tỷ số chênh với ngưỡng xác suất.",
        ),
      ],
      [
        "result.append([round(1-p, 4), int(1-p >= threshold)])",
        p(
          "Uses the probability of the opposite class.",
          "Dùng xác suất của lớp còn lại.",
        ),
      ],
    ],
  },
  neighbors: {
    title: p(
      "Classify by distance after putting features on comparable scales",
      "Phân loại theo khoảng cách sau khi đưa các biến về thang đo phù hợp",
    ),
    task: p(
      "Input: [k, feature scales [balance_scale, delay_scale], labeled rows [balance, days late, label], queries [balance, days late]]. Normalize feature differences by the supplied positive scales before computing squared Euclidean distance. Use the k closest training rows. Break distance ties by row order and vote ties in favor of 0. Return one label per query.",
      "Dữ liệu gồm [k, hai hệ số thang đo [dư nợ, độ trễ], các dòng có nhãn [dư nợ, số ngày trễ, nhãn], các hồ sơ cần dự báo [dư nợ, số ngày trễ]]. Chia chênh lệch của từng biến cho hệ số dương tương ứng rồi tính tổng bình phương. Lấy k dòng gần nhất. Nếu bằng khoảng cách, ưu tiên dòng đứng trước; nếu hòa phiếu, trả về 0. Trả một nhãn cho mỗi hồ sơ.",
    ),
    explanation: p(
      "At query [1000, 1], using scales [100, 1], row [1200, 1] is at squared distance 4. Row [1000, 4] is at distance 9. With k = 1, take the label of the former. Without scaling the raw balance difference would dominate.",
      "Với hồ sơ [1000, 1] và hai hệ số [100, 1], dòng [1200, 1] có bình phương khoảng cách là 4; dòng [1000, 4] có giá trị 9. Khi k = 1, chọn nhãn của dòng đầu. Nếu không đổi thang đo, chênh lệch dư nợ sẽ lấn át chênh lệch số ngày trễ.",
    ),
    limitation: p(
      "In a real workflow estimate scaling parameters on training data only. Do not tune k on the final test set.",
      "Khi áp dụng vào dữ liệu thật, chỉ ước lượng hệ số thang đo từ tập huấn luyện. Không chọn k dựa trên tập kiểm tra cuối.",
    ),
    reading: [
      p(
        "ISLP §4.7.6: K-nearest neighbors",
        "ISLP mục 4.7.6: K láng giềng gần nhất",
      ),
      statisticalLearningPdf + "#page=192",
    ],
    solution: `k, scales, rows, queries = data
out = []
for u, v in queries:
    def distance(row):
        a, b, _ = row
        return ((a-u)/scales[0])**2 + ((b-v)/scales[1])**2
    chosen = sorted(rows, key=distance)[:k]
    out.append(int(2*sum(label for _, _, label in chosen) > k))
return out`,
    examples: [
      [
        [
          1,
          [100, 1],
          [
            [1200, 1, 1],
            [1000, 4, 0],
          ],
          [[1000, 1]],
        ],
        [1],
      ],
      [
        [
          2,
          [1, 1],
          [
            [0, 0, 1],
            [2, 0, 0],
            [3, 0, 1],
          ],
          [[1, 0]],
        ],
        [0],
      ],
      [
        [
          1,
          [1, 1],
          [
            [0, 0, 1],
            [2, 0, 0],
          ],
          [
            [1, 0],
            [2, 0],
          ],
        ],
        [1, 0],
      ],
      [
        [
          3,
          [1, 1],
          [
            [0, 0, 0],
            [1, 0, 1],
            [2, 0, 1],
          ],
          [[0, 0]],
        ],
        [1],
      ],
      [[1, [1, 1], [[0, 0, 0]], []], []],
    ],
    mistakes: [
      [
        "chosen = sorted(rows, key=lambda row: (row[0]-u)**2 + (row[1]-v)**2)[:k]",
        p(
          "Ignores the scales, so the unit of a feature can dominate the distance.",
          "Bỏ qua thang đo nên đơn vị của một biến có thể chi phối khoảng cách.",
        ),
      ],
      [
        "chosen = sorted(rows, key=distance, reverse=True)[:k]",
        p("Chooses the farthest rows.", "Chọn các hồ sơ xa nhất."),
      ],
      [
        "chosen = sorted(rows, key=lambda row: (distance(row), row[2]))[:k]",
        p(
          "Breaks distance ties by label rather than by row order.",
          "Khi bằng khoảng cách, ưu tiên nhãn thay vì thứ tự dòng.",
        ),
      ],
      [
        "out.append(int(2*sum(label for _, _, label in chosen) >= k))",
        p(
          "Gives tied votes to class 1 instead of 0.",
          "Khi hòa phiếu, chọn lớp 1 thay vì lớp 0.",
        ),
      ],
    ],
  },
} satisfies Record<string, ModelCase>;
