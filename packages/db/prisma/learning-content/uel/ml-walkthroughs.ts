import { independentPractice } from "../reading-structure";
import { machineLearningModules } from "./machine-learning";
import { p } from "./module-kit";
import type { Text } from "./types";

type Walkthrough = {
  task: Text;
  answer: Text;
  outputs: readonly [number, number, number];
};

export const mlWalkthroughs = {
  learning: {
    task: p(
      "Keep the actual outcomes at `[1, 0, 1]`. Compare the reference forecasts (70%, 15%, 60%) with the variation (70%, 45%, 60%). Use Python to print each squared error and the mean. Before opening the third scenario, predict whether its gain on the first and second rows can offset the worse third forecast.",
      "Giữ nguyên nhãn thật `[1, 0, 1]`. So dự báo ban đầu (70%, 15%, 60%) với tình huống đổi một số (70%, 45%, 60%). Dùng Python in sai số bình phương từng dòng và trung bình. Trước khi mở tình huống thứ ba, dự đoán xem hai dòng đầu tốt lên có bù được dòng cuối kém đi không.",
    ),
    answer: p(
      "Only the negative row changes in the first comparison: its squared error rises from 0.0225 to 0.2025. The Brier score increases by 0.0600, from 0.0908 to 0.1508. In the third scenario the errors are 0.0225, 0.0025, and 0.2025; their mean is 0.0758. A lower average here does not establish reliable calibration with just three records.",
      "Hai tình huống đầu chỉ khác ở hồ sơ nhãn 0: sai số bình phương tăng từ 0,0225 lên 0,2025. Brier tăng 0,0600, từ 0,0908 lên 0,1508. Ở tình huống ba, ba sai số là 0,0225; 0,0025 và 0,2025, trung bình 0,0758. Chỉ ba hồ sơ chưa đủ để kết luận xác suất đã sát thực tế.",
    ),
    outputs: [0.09083333333333336, 0.15083333333333335, 0.07583333333333332],
  },
  linear: {
    task: p(
      "The model predicts the coefficient itself for this one row. Run one gradient step from 2 toward target 5, first at learning rate 0.10, then at 0.60. Use the actual rates in Python; the controls store them multiplied by 100. Print both new coefficients and their squared losses. Which run passes the target, and does that alone mean loss increased?",
      "Mô hình dùng chính hệ số làm dự báo cho dòng này. Bắt đầu tại 2 với nhãn thật 5; chạy một bước gradient ở tốc độ học 0,10 rồi 0,60. Trong Python dùng số thực; giao diện lưu tốc độ đã nhân 100. In hai hệ số mới và sai số bình phương tương ứng. Lần nào vượt qua nhãn thật? Chỉ việc vượt qua có làm sai số tăng không?",
    ),
    answer: p(
      "The gradient is −6. The coefficients become 2.6 and 5.6, with losses 5.76 and 0.36, both below the starting loss 9. The second step overshoots but still lands closer. The independent case starts at 16 with target 12 and rate 0.15: the new coefficient is 14.8 and the loss is 7.84, below 16. Inspect loss rather than assuming any overshoot worsens it.",
      "Gradient là −6. Hai hệ số mới là 2,6 và 5,6, với sai số 5,76 và 0,36, đều dưới mức ban đầu 9. Lần hai đi quá mục tiêu nhưng vẫn gần hơn. Trường hợp tự luyện bắt đầu ở 16 với nhãn 12 và tốc độ 0,15: hệ số mới 14,8, sai số 7,84, thấp hơn 16. Hãy so sai số, không mặc định vượt mục tiêu là kém hơn.",
    ),
    outputs: [2.6, 5.6, 14.8],
  },
  logistic: {
    task: p(
      "Read the first two cases as intercept −1.50 and slope 0.65, with feature values 2 and 3. Print the logistic score, odds and percentage probability in Python. Check whether the two probabilities sit on opposite sides of 50%. For the independent case, ask what a negative slope does before evaluating it.",
      "Đọc hai tình huống đầu với hệ số chặn −1,50, hệ số góc 0,65 và đầu vào 2 rồi 3. Dùng Python in điểm logistic, odds và xác suất theo phần trăm. Xem hai xác suất có nằm hai phía của 50% không. Sang tình huống tự luyện, dự đoán tác động của hệ số góc âm trước khi chạy.",
    ),
    answer: p(
      "The scores are −0.20 and +0.45. Their odds are about 0.8187 and 1.5683; probabilities are 45.02% and 61.06%, a change of about 16.05 percentage points. In the third case 0.80−0.40×4 gives −0.80 and 31.00%. The negative slope would lower probability as the feature increases if the intercept stays fixed.",
      "Hai điểm là −0,20 và +0,45. Odds xấp xỉ 0,8187 và 1,5683; xác suất là 45,02% và 61,06%, chênh khoảng 16,05 điểm phần trăm. Trường hợp ba: 0,80−0,40×4 = −0,80, cho 31,00%. Khi giữ hệ số chặn, biến tăng với hệ số góc âm sẽ làm xác suất giảm.",
    ),
    outputs: [45.016600268752214, 61.0639233949222, 31.002551887238752],
  },
  neighbors: {
    task: p(
      "Hold the positive neighbors at distances 2 and 4. Move the negative neighbor from distance 1 to 6. Implement inverse-distance voting in Python and show both total weights before normalizing. Check which label wins. In the independent case inspect distances 3, 7 and 2 without rounding shares before selection.",
      "Giữ hai láng giềng nhãn 1 ở khoảng cách 2 và 4. Dời láng giềng nhãn 0 từ 1 tới 6. Viết cách bỏ phiếu theo nghịch đảo khoảng cách trong Python; in hai tổng trọng số trước khi chuẩn hóa. Xem nhãn nào thắng. Với tình huống tự luyện, dùng khoảng cách 3, 7 và 2, không làm tròn tỷ lệ trước khi chọn nhãn.",
    ),
    answer: p(
      "Positive weight stays 0.75 while negative weight falls from 1 to 1/6. The positive share rises from 42.86% to 81.82%, reversing the vote. In the third case positive weight 1/3+1/7 is a little below negative weight 1/2, giving 48.78%. All distances are positive; exact duplicates require a separate rule and the share is not a probability estimate.",
      "Tổng trọng số nhãn 1 giữ 0,75, còn trọng số nhãn 0 giảm từ 1 xuống 1/6. Tỷ lệ phiếu nhãn 1 tăng từ 42,86% lên 81,82%, đảo kết quả. Trường hợp ba, 1/3+1/7 nhỏ hơn một chút so với 1/2, nên được 48,78%. Mọi khoảng cách đều dương; điểm trùng hẳn cần quy tắc riêng và tỷ lệ phiếu không phải xác suất đã hiệu chỉnh.",
    ),
    outputs: [42.857142857142854, 81.81818181818183, 48.78048780487804],
  },
  bayes: {
    task: p(
      "Both of the first two cases have likelihoods 80% given class 1 and 20% given class 0. Change only the class-1 prior from 10% to 25%. Write a Python calculation with named variables for each joint probability and their sum. In the third case compare a likelihood ratio of five with the actual posterior; are they the same kind of number?",
      "Hai tình huống đầu có xác suất quan sát dấu hiệu là 80% trong lớp 1 và 20% trong lớp 0. Chỉ đổi tỷ lệ ban đầu của lớp 1 từ 10% lên 25%. Viết Python, đặt tên cho xác suất kết hợp của mỗi lớp và cho tổng hai xác suất. Sang tình huống ba, so tỷ số khả năng bằng năm với xác suất sau khi biết dấu hiệu; chúng có cùng ý nghĩa không?",
    ),
    answer: p(
      "With the 10% prior the weights are 0.08 and 0.18, giving 30.77%. With the 25% prior they are 0.20 and 0.15, giving 57.14%. The last case uses 6%, 60%, and 12%: weights 0.036 and 0.1128 yield 24.19%. The likelihood ratio 0.60/0.12=5 is not the probability; the small prior still matters.",
      "Với tỷ lệ ban đầu 10%, hai trọng số là 0,08 và 0,18, được 30,77%. Ở 25%, các trọng số là 0,20 và 0,15, được 57,14%. Trường hợp ba dùng 6%, 60% và 12%: hai trọng số 0,036 và 0,1128 cho 24,19%. Tỷ số 0,60/0,12=5 không phải xác suất; tỷ lệ ban đầu nhỏ vẫn ảnh hưởng kết quả.",
    ),
    outputs: [30.76923076923077, 57.142857142857146, 24.193548387096776],
  },
  svm: {
    task: p(
      "Compare `(x1, x2, intercept)` of `(2, 1, -4)` and `(2, 3, -4)`. Python should print the raw decision score and signed distance as separate columns. Identify which value the interactive output shows. For the last scenario, check the sign before considering the magnitude.",
      "So hai bộ `(x1, x2, hệ số chặn)` là `(2, 1, -4)` và `(2, 3, -4)`. Dùng Python in riêng hai cột điểm quyết định và khoảng cách có dấu. Xác định phần tương tác đang hiện cột nào. Ở trường hợp cuối, xét dấu trước rồi mới xét độ lớn.",
    ),
    answer: p(
      "The first score is zero. The second is 4, so its distance is 4/√5≈1.7889; only x2 changed, by two units, and it has weight 2. The last score is −3 and distance is −3/√5≈−1.3416. Dividing by the positive norm changes magnitude, never sides. Neither score nor distance is a probability.",
      "Điểm đầu bằng 0. Điểm thứ hai bằng 4 nên khoảng cách là 4/√5≈1,7889; chỉ x2 tăng hai đơn vị và biến này có hệ số 2. Điểm cuối bằng −3 và khoảng cách là −3/√5≈−1,3416. Chia cho độ dài vectơ dương làm đổi độ lớn, không làm đổi phía. Không giá trị nào là xác suất.",
    ),
    outputs: [0, 1.7888543819998317, -1.3416407864998738],
  },
  trees: {
    task: p(
      "In both first cases, 40 positive rows go left and 10 right, out of 100 parent rows. Increase the left count from 50 to 65 and infer the right count. In Python print parent Gini, both child Ginis, and the count-weighted decrease. Compare with the third case, where the parent itself has a different positive-class share.",
      "Trong hai tình huống đầu, 40 dòng nhãn 1 đi trái và 10 đi phải, trên 100 dòng ở nút cha. Đổi số dòng nút trái từ 50 thành 65 rồi suy ra số dòng nút phải. Dùng Python in Gini của cha, của hai con, và mức giảm có trọng số theo số dòng. So với trường hợp ba, khi tỷ lệ nhãn 1 ở nút cha cũng đổi.",
    ),
    answer: p(
      "At 50/50 the child rates are 0.80 and 0.20. Parent Gini is 0.5; the weighted child value is 0.32, so gain is 0.18. At 65/35 the rates become 40/65 and 10/35; gain falls to about 0.0495. In the third case the parent rate is 0.30 and the gain is 0.0450. A gain from a different parent is not a controlled comparison of split quality.",
      "Khi chia 50/50, tỷ lệ nhãn 1 của hai nút là 0,80 và 0,20. Gini cha bằng 0,5; Gini con tính theo số dòng là 0,32, nên giảm 0,18. Chia 65/35 cho 40/65 và 10/35, mức giảm còn khoảng 0,0495. Trường hợp ba có tỷ lệ ở cha bằng 0,30 và mức giảm 0,0450. Nếu nút cha đã khác, không còn là phép so cùng điều kiện.",
    ),
    outputs: [0.18, 0.04945054945054944, 0.045],
  },
  ensembles: {
    task: p(
      "Hold individual learner variance 16 and learner count 25 fixed; change pairwise correlation from 30% to 5%. In Python split the mean's variance into a shared component `variance*correlation` and a component that shrinks with the count. How much further could adding learners help at 30% correlation?",
      "Giữ phương sai của mỗi mô hình là 16 và số mô hình là 25; đổi tương quan từng cặp từ 30% xuống 5%. Dùng Python tách phương sai của trung bình thành phần chung `variance*correlation` và phần giảm theo số mô hình. Nếu tương quan giữ 30%, thêm cây còn có thể giảm được tối đa bao nhiêu?",
    ),
    answer: p(
      "At 30% the shared part is 4.8 and the remainder is 11.2/25=0.448, giving 5.248. At 5% the total is 0.8+15.2/25=1.408. At 30%, adding learners cannot remove the shared 4.8; only 0.448 remains to shrink under these assumptions. For variance 25, count 40 and correlation 18%, the same calculation gives 4.5+20.5/40=5.0125.",
      "Ở 30%, phần chung là 4,8 và phần còn lại là 11,2/25=0,448, tổng 5,248. Ở 5%, tổng là 0,8+15,2/25=1,408. Nếu giữ tương quan 30%, thêm cây không làm mất phần chung 4,8; theo các giả định này chỉ còn 0,448 có thể giảm. Khi phương sai là 25, có 40 mô hình và tương quan 18%, tính được 4,5+20,5/40=5,0125.",
    ),
    outputs: [5.248, 1.408, 5.0125],
  },
} satisfies Record<string, Walkthrough>;

export function mlWalkthroughUpdates() {
  return machineLearningModules.map(({ key, studio }) => {
    const plan = mlWalkthroughs[key as keyof typeof mlWalkthroughs];
    const body = (lang: 0 | 1) =>
      [
        lang ? "## Dự đoán rồi kiểm tra" : "## Predict, then verify",
        plan.task[lang],
        `::study-lab ${studio.id}`,
        independentPractice(
          [
            p(
              "Compare all three outcomes. Explain the difference using the changed input, not only an increase or decrease.",
              "So cả ba kết quả. Giải thích dựa vào đầu vào đã đổi, không chỉ ghi tăng hay giảm.",
            ),
            plan.answer,
          ],
          lang,
        ),
      ].join("\n\n");
    return {
      id: `machine-learning-${key}-${studio.id}-lab`,
      content: body(0),
      contentVi: body(1),
      estimatedMinutes: 14,
    };
  });
}
