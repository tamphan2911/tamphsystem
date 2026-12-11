import { p } from "./module-kit";
import type { Text } from "./types";

type StudioCode = {
  function: string;
  columns: Text;
  transfer: Text;
  alternate: string;
  assertion: string;
};

export const mlStudioNotebookCode = {
  learning: {
    function: `def measure(a, b, c):
    forecasts = (a / 100, b / 100, c / 100)
    errors = [(p - y) ** 2 for p, y in zip(forecasts, (1, 0, 1))]
    return *errors, sum(errors) / len(errors)`,
    columns: p(
      "Three squared errors, then the Brier score.",
      "Ba sai số bình phương, sau đó là điểm Brier.",
    ),
    transfer: p(
      "Run the independent case. Increase only the last forecast from 55% to 60%. Assert that the first two errors stay the same and the mean error falls.",
      "Chạy tình huống tự luyện. Chỉ tăng dự báo cuối từ 55% lên 60%. Dùng assert kiểm tra hai sai số đầu không đổi và sai số trung bình giảm.",
    ),
    alternate: "(85, 5, 60)",
    assertion: "assert result[:2] == changed[:2] and changed[-1] < result[-1]",
  },
  linear: {
    function: `def measure(coefficient, target, rate_times_100):
    gradient = 2 * (coefficient - target)
    updated = coefficient - (rate_times_100 / 100) * gradient
    return gradient, (coefficient - target) ** 2, (updated - target) ** 2, updated`,
    columns: p(
      "Gradient, loss before, loss after, and updated coefficient.",
      "Gradient, mất mát trước và sau bước cập nhật, rồi hệ số mới.",
    ),
    transfer: p(
      "Run the independent case at rate 0.15. Change only the rate to 1.2 (enter 120). Assert that its loss after the update is greater than the loss before the update.",
      "Chạy tình huống tự luyện với tốc độ 0,15. Chỉ đổi tốc độ thành 1,2 (nhập 120). Dùng assert kiểm tra mất mát sau cập nhật lớn hơn trước cập nhật.",
    ),
    alternate: "(16, 12, 120)",
    assertion: "assert result[2] < result[1] and changed[2] > changed[1]",
  },
  logistic: {
    function: `from math import exp


def measure(intercept_times_100, slope_times_100, x):
    score = (intercept_times_100 + slope_times_100 * x) / 100
    odds = exp(score)
    return score, odds, 100 * odds / (1 + odds)`,
    columns: p(
      "Logistic score, odds, and probability in percent.",
      "Điểm logistic, tỷ số chênh và xác suất tính theo phần trăm.",
    ),
    transfer: p(
      "Run the independent case at x=4. Keep its intercept and negative slope fixed and try x=6. Assert that the probability decreases; do not confuse the score with the probability.",
      "Chạy tình huống tự luyện với x=4. Giữ nguyên hệ số chặn và hệ số góc âm rồi thử x=6. Dùng assert kiểm tra xác suất giảm; không nhầm điểm quyết định với xác suất.",
    ),
    alternate: "(80, -40, 6)",
    assertion: "assert changed[0] < result[0] and changed[2] < result[2]",
  },
  neighbors: {
    function: `def measure(first_positive, second_positive, negative_distance):
    positive = 1 / first_positive + 1 / second_positive
    negative = 1 / negative_distance
    return positive, negative, 100 * positive / (positive + negative)`,
    columns: p(
      "Positive weight, negative weight, and positive share in percent. Distances are all nonzero.",
      "Tổng trọng số nhãn 1, tổng trọng số nhãn 0, rồi tỷ lệ phiếu nhãn 1 theo phần trăm. Các khoảng cách đều khác 0.",
    ),
    transfer: p(
      "Run the independent distances 3, 7 and 2. Move only the negative neighbor from distance 2 to 3. Assert which side of 50% each positive vote share falls on.",
      "Chạy bộ khoảng cách tự luyện 3, 7 và 2. Chỉ dời láng giềng nhãn 0 từ khoảng cách 2 lên 3. Dùng assert kiểm tra tỷ lệ phiếu nhãn 1 nằm phía nào của 50% trong từng trường hợp.",
    ),
    alternate: "(3, 7, 3)",
    assertion: "assert result[-1] < 50 < changed[-1]",
  },
  bayes: {
    function: `def measure(prior, present_when_positive, present_when_negative):
    positive = (prior / 100) * (present_when_positive / 100)
    negative = (1 - prior / 100) * (present_when_negative / 100)
    return positive, negative, 100 * positive / (positive + negative)`,
    columns: p(
      "Joint probability for the positive class, joint probability for the negative class, then positive posterior in percent.",
      "Xác suất kết hợp của lớp 1, xác suất kết hợp của lớp 0, rồi xác suất hậu nghiệm lớp 1 theo phần trăm.",
    ),
    transfer: p(
      "Run the independent prior of 6%. Double only that prior to 12% and keep both likelihoods fixed. Assert that the posterior rises although the likelihood ratio stays at five.",
      "Chạy với tỷ lệ lớp 1 ban đầu là 6%. Chỉ tăng tỷ lệ này gấp đôi lên 12%, giữ nguyên hai xác suất có dấu hiệu theo lớp. Dùng assert kiểm tra xác suất hậu nghiệm tăng dù tỷ số khả năng vẫn bằng năm.",
    ),
    alternate: "(12, 60, 12)",
    assertion: "assert changed[-1] > result[-1] and 60 / 12 == 5",
  },
  svm: {
    function: `from math import sqrt


def measure(x1, x2, intercept):
    score = x1 + 2 * x2 + intercept
    return score, score / sqrt(5)`,
    columns: p(
      "Raw decision score, then signed distance to the boundary.",
      "Điểm quyết định thô, rồi khoảng cách có dấu đến đường phân cách.",
    ),
    transfer: p(
      "Run the independent case. Change only its intercept from −2 to 1. Assert that both the score and distance reach zero at the boundary.",
      "Chạy tình huống tự luyện. Chỉ đổi hệ số chặn từ −2 thành 1. Dùng assert kiểm tra cả điểm lẫn khoảng cách đều bằng 0 khi điểm dữ liệu nằm trên đường phân cách.",
    ),
    alternate: "(-3, 1, 1)",
    assertion: "assert result[0] < 0 and result[1] < 0 and changed == (0, 0)",
  },
  trees: {
    function: `def gini(positive, count):
    share = positive / count
    return 2 * share * (1 - share)


def measure(left_positive, right_positive, left_count):
    right_count = 100 - left_count
    parent = gini(left_positive + right_positive, 100)
    left, right = gini(left_positive, left_count), gini(right_positive, right_count)
    gain = parent - (left_count * left + right_count * right) / 100
    return parent, left, right, gain`,
    columns: p(
      "Parent Gini, left Gini, right Gini, then count-weighted improvement.",
      "Gini nút cha, Gini nhánh trái, Gini nhánh phải, rồi mức giảm tính theo số dòng.",
    ),
    transfer: p(
      "Run the independent case with 36 records on the left. Move six negative records from right to left, so the left now has 42 while positive counts are unchanged. Check that parent Gini stays fixed and the improvement declines.",
      "Chạy tình huống tự luyện với 36 hồ sơ ở nhánh trái. Chuyển sáu hồ sơ nhãn 0 từ phải sang trái để nhánh trái có 42 hồ sơ, giữ nguyên số nhãn 1. Kiểm tra Gini cha không đổi còn mức giảm nhỏ đi.",
    ),
    alternate: "(18, 12, 42)",
    assertion: "assert result[0] == changed[0] and changed[-1] < result[-1]",
  },
  ensembles: {
    function: `def measure(variance, count, percent_correlation):
    correlation = percent_correlation / 100
    shared = variance * correlation
    shrinking = variance * (1 - correlation) / count
    return shared, shrinking, shared + shrinking`,
    columns: p(
      "Shared variance, component that falls with ensemble size, then total.",
      "Phần phương sai chung, phần giảm khi tăng số mô hình, rồi tổng hai phần.",
    ),
    transfer: p(
      "Run the independent case. Increase only the number of learners from 40 to 80. Assert that the shrinking term halves while the shared part is unchanged.",
      "Chạy tình huống tự luyện. Chỉ tăng số mô hình từ 40 lên 80. Dùng assert kiểm tra phần giảm theo số mô hình còn một nửa, còn phần chung giữ nguyên.",
    ),
    alternate: "(25, 80, 18)",
    assertion: "assert changed[0] == result[0] and 2 * changed[1] == result[1]",
  },
} satisfies Record<string, StudioCode>;
