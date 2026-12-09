import { mlFence } from "./machine-learning-remaster";

const code = `import numpy as np
from sklearn.dummy import DummyClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import brier_score_loss
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

rng = np.random.default_rng(42)
day = np.repeat(np.arange(1, 61), 10)
features = rng.normal(size=(len(day), 2))
log_odds = -1 + features[:, 0] + 0.8 * features[:, 1]
log_odds = log_odds + (day >= 51) * 0.7
y = rng.binomial(1, 1 / (1 + np.exp(-log_odds)))
label_day = day + rng.integers(2, 10, size=len(day))
train = (day < 41) & (label_day < 41)
validation = (day >= 41) & (day <= 50)
test = day >= 51
models = {
    "prior": DummyClassifier(strategy="prior"),
    "logistic": make_pipeline(StandardScaler(), LogisticRegression()),
    "forest": RandomForestClassifier(max_depth=4, n_estimators=100, random_state=42),
}
validation_loss = {}
for name, model in models.items():
    model.fit(features[train], y[train])
    p = model.predict_proba(features[validation])[:, 1]
    validation_loss[name] = brier_score_loss(y[validation], p)
chosen = min(validation_loss, key=validation_loss.get)
p_valid = models[chosen].predict_proba(features[validation])[:, 1]

# Review any case whose probability reaches the chosen threshold.
# Choose the rule with lowest validation cost; ties favor the larger threshold.
def cost(y_true, p, threshold):
    flag = p >= threshold
    fn = np.count_nonzero((y_true == 1) & ~flag)
    fp = np.count_nonzero((y_true == 0) & flag)
    return int(5*fn + fp), int(fn), int(fp)

thresholds = [0.15, 0.25, 0.35, 0.50]
t = min(thresholds, key=lambda t: (cost(y[validation], p_valid, t)[0], -t))
p_final = models[chosen].predict_proba(features[test])[:, 1]
overall, fn, fp = cost(y[test], p_final, t)
assert train.sum() + validation.sum() + test.sum() <= len(day)
assert np.all(label_day[train] < 41)
assert 0 <= brier_score_loss(y[test], p_final) <= 1
print("rows:", train.sum(), validation.sum(), test.sum())
print("chosen:", chosen, "threshold:", t)
print("test Brier:", round(brier_score_loss(y[test], p_final), 4))
print("test cost / false negatives / false positives:", overall, fn, fp)`;

const en = `## Audit a model before it leaves the notebook

A synthetic credit team wants to find accounts for a second review. Missing a case that later falls behind costs five review units; sending a case that does not fall behind costs one unit. These are teaching assumptions, not real lending rules. Run the cell locally with NumPy and scikit-learn. All records are simulated, and the two features are already available at scoring time.

| Split | Prediction days | Use |
| --- | --- | --- |
| Training | Before day 41, outcome known before day 41 | Estimate model parameters |
| Validation | 41 to 50 | Choose a model by Brier score, then choose a threshold by review cost |
| Final test | 51 to 60 | Estimate performance once the choices are locked |

This is an offline design: the validation labels are assumed to have matured **before** final evaluation. Do not call this an online backtest with a model that could already be chosen and deployed on day 51. In that setting, leave a gap for validation labels to arrive.

## Run and review

${mlFence(code)}

## Deliverable

1. Record the model, threshold, final Brier score, false negatives, and false positives. Check that cost equals five times false negatives plus false positives.
2. Explain why a row scored before day 41 may be absent from training and why the forest is not automatically the best model.
3. Run a new synthetic experiment with the shift removed. Repeat the same validation protocol. Do not use the test result from the original run to pick a different threshold.
4. In a short memo, state the evidence you would need before transferring the workflow to another month or branch.

The final cohort has 100 rows. The validation cohort also has 100. Model scores may change with library versions, so check the split and cost identities as well as the printed metrics.`;

const vi = `## Rà soát mô hình trước khi đưa vào sử dụng

Một nhóm phân tích muốn chọn hồ sơ tín dụng để kiểm tra lần hai. Bỏ sót hồ sơ sau đó trả chậm tốn 5 đơn vị chi phí; rà nhầm hồ sơ không trả chậm tốn 1 đơn vị. Đây là quy ước của bài tập, không phải quy trình cho vay thật. Chạy ô mã trên máy với NumPy và scikit-learn. Toàn bộ hồ sơ đều là dữ liệu giả lập; hai biến đầu vào đã có tại thời điểm chấm điểm.

| Tập dữ liệu | Ngày chấm điểm | Dùng để làm gì |
| --- | --- | --- |
| Huấn luyện | Trước ngày 41 và đã biết kết quả trước ngày 41 | Ước lượng tham số |
| Kiểm định | Ngày 41 đến 50 | Chọn mô hình theo điểm Brier, rồi chọn ngưỡng theo chi phí |
| Kiểm tra cuối | Ngày 51 đến 60 | Đánh giá sau khi đã chốt lựa chọn |

Đây là đánh giá hồi cứu: giả sử đã biết kết quả của tập kiểm định **trước** khi đánh giá lần cuối. Không thể coi đây là mô phỏng triển khai mô hình vào đúng ngày 51. Nếu muốn triển khai vào ngày đó, phải chừa thời gian để có nhãn kiểm định.

## Chạy mã và kiểm tra

${mlFence(code)}

## Bài cần làm

1. Ghi lại mô hình, ngưỡng, điểm Brier cuối kỳ, số hồ sơ bỏ sót và số hồ sơ rà nhầm. Kiểm tra tổng chi phí bằng năm lần số hồ sơ bỏ sót cộng số hồ sơ rà nhầm.
2. Giải thích tại sao một hồ sơ chấm điểm trước ngày 41 vẫn có thể không được đưa vào tập huấn luyện, và vì sao không thể mặc định rừng ngẫu nhiên là tốt nhất.
3. Tạo thí nghiệm mô phỏng mới, bỏ phần thay đổi ở giai đoạn cuối, rồi lặp lại cùng quy trình kiểm định. Không dùng kết quả kiểm tra cuối của lần trước để chọn lại ngưỡng.
4. Viết ghi chú ngắn: bạn cần bằng chứng gì trước khi áp dụng cách làm này sang tháng khác hoặc chi nhánh khác?

Tập kiểm định và tập kiểm tra cuối mỗi tập có 100 hồ sơ. Điểm số có thể đổi theo phiên bản thư viện; ngoài kết quả in ra, hãy đối chiếu cách chia dữ liệu và công thức chi phí.`;

export const mlSynthesis = {
  type: "LESSON_WORKSHOP" as const,
  title: "Synthesis: review a model before deployment",
  titleVi: "Tổng hợp: rà soát mô hình trước khi triển khai",
  content: en,
  contentVi: vi,
  estimatedMinutes: 35,
};

export const mlSynthesisCode = code;
