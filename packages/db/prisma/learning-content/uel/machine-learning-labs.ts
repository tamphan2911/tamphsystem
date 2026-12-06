import { p } from "./module-kit";
import type { LocalLab, Text } from "./types";

function lab(
  key: string,
  title: Text,
  task: Text,
  expected: Text,
  code: string,
  packages = "NumPy and scikit-learn",
): LocalLab & { key: string } {
  return {
    key,
    title,
    task,
    expected,
    code,
    language: "python",
    setup: p(
      `Run locally as one Python notebook cell with ${packages}. The inputs are entirely synthetic; no credentials, external data, or real decisions are involved.`,
      `Chạy một ô notebook Python trên máy với ${packages}. Đầu vào hoàn toàn mô phỏng; không cần thông tin đăng nhập, dữ liệu ngoài hay quyết định thật.`,
    ),
  };
}

export const machineLearningLabs = {
  learning: [
    lab(
      "probability-benchmark",
      p(
        "Compare a class-prior baseline and a fitted classifier",
        "So chuẩn tiên nghiệm lớp và mô hình khớp",
      ),
      p(
        "On a later synthetic cohort, compare binary label accuracy and Brier score. Repeat after shifting the class base rate and explain why ranking and probability errors are different.",
        "Trên lứa mô phỏng sau, so tỷ lệ phân đúng và Brier. Lặp khi tỷ lệ nền đổi, giải thích vì sao xếp hạng và lỗi xác suất khác.",
      ),
      p(
        "The models use the same held-out observations. Brier scores are finite and between zero and one. Accuracy alone need not rank the two models the same way as Brier score.",
        "Hai mô hình dùng cùng quan sát giữ lại. Điểm Brier hữu hạn trong khoảng 0–1. Accuracy không nhất thiết xếp hai mô hình giống Brier.",
      ),
      `import numpy as np
from sklearn.dummy import DummyClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, brier_score_loss

rng = np.random.default_rng(14)
X = rng.normal(0, 1, (720, 2))
z = -1.7 + 0.95*X[:, 0] - 0.6*X[:, 1]
z[540:] += 0.7
y = rng.binomial(1, 1 / (1 + np.exp(-z)))
cutoff = 540
print("positive rates, train and test:", y[:cutoff].mean(), y[cutoff:].mean())
for name, estimator in [("prior", DummyClassifier(strategy="prior")),
                        ("logistic", LogisticRegression(max_iter=500))]:
    estimator.fit(X[:cutoff], y[:cutoff])
    probability = estimator.predict_proba(X[cutoff:])[:, 1]
    assert 0 <= brier_score_loss(y[cutoff:], probability) <= 1
    print(name, "accuracy:", accuracy_score(y[cutoff:], probability >= 0.5),
          "Brier:", brier_score_loss(y[cutoff:], probability))`,
    ),
  ],
  linear: [
    lab(
      "regression-holdout",
      p(
        "Compare gradient updates and regression benchmarks",
        "So cập nhật gradient và chuẩn hồi quy",
      ),
      p(
        "Trace the loss for two learning rates, then compare a mean baseline, one-feature regression and a two-feature regression on a held-out cash simulation.",
        "Theo dõi lỗi với hai tốc độ học rồi so chuẩn trung bình, hồi quy một và hai biến trên dòng tiền mô phỏng giữ lại.",
      ),
      p(
        "The small learning rate reduces squared loss whereas the excessively large rate diverges in the one-record update. All regression models are compared in million VND on the same dates.",
        "Tốc độ nhỏ giảm lỗi bình phương còn tốc độ quá lớn phân kỳ trong cập nhật một dòng. Các mô hình hồi quy so bằng triệu đồng trên cùng ngày.",
      ),
      `import numpy as np
from sklearn.dummy import DummyRegressor
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error

target = 5.0
for rate in (0.1, 1.2):
    beta = 2.0
    losses = [(beta - target)**2]
    for _ in range(5):
        beta -= rate * 2 * (beta - target)
        losses.append((beta - target)**2)
    print("rate and loss path:", rate, np.round(losses, 4))

rng = np.random.default_rng(20)
X = rng.normal(0, 1, (200, 2))
y = 30 + 3*X[:, 0] + 2*X[:, 1] + rng.normal(0, 0.8, len(X))
for name, columns, estimator in [("mean", 2, DummyRegressor()),
                                  ("simple", 1, LinearRegression()),
                                  ("multiple", 2, LinearRegression())]:
    estimator.fit(X[:150,:columns], y[:150])
    predicted = estimator.predict(X[150:,:columns])
    print(name, "MAE (million VND):", round(mean_absolute_error(y[150:], predicted), 4))`,
    ),
    lab(
      "chronological-arima",
      p(
        "Evaluate ARIMA against a last-value forecast",
        "Đánh giá ARIMA so với dự báo giá trị cuối",
      ),
      p(
        "Compare a one-model forecast to a last-value baseline at fixed origins. Both use only observations at or before the forecast origin; explain why randomly shuffled scores would answer a different question.",
        "So mô hình với chuẩn giá trị cuối ở mốc cố định. Cả hai chỉ dùng dữ liệu đến mốc dự báo; giải thích vì sao điểm chia ngẫu nhiên trả lời câu hỏi khác.",
      ),
      p(
        "The errors are paired across six future origins. The ARIMA(1,0,0) fit learns persistence from earlier data; whether it beats the baseline depends on the test rows.",
        "Sai số ghép theo sáu mốc tương lai. ARIMA(1,0,0) học độ dai dẳng từ dữ liệu trước; nó có thắng chuẩn hay không phụ thuộc mẫu kiểm tra.",
      ),
      `import numpy as np
from statsmodels.tsa.arima.model import ARIMA

rng = np.random.default_rng(52)
values = np.empty(72)
values[0] = 100
for i in range(1, len(values)):
    values[i] = 100 + 0.55 * (values[i-1] - 100) + rng.normal(0, 1.4)

error_ar, error_naive = [], []
for test_index in range(66,72):
    past = values[:test_index]
    predicted = float(ARIMA(past, order=(1,0,0)).fit().forecast(steps=1)[0])
    error_ar.append(abs(values[test_index] - predicted))
    error_naive.append(abs(values[test_index] - past[-1]))
assert len(error_ar) == len(error_naive) == 6
print("ARIMA MAE:", np.mean(error_ar))
print("Last-value MAE:", np.mean(error_naive))`,
      "NumPy and statsmodels",
    ),
  ],
  logistic: [
    lab(
      "logistic-threshold",
      p(
        "Choose a review threshold on validation data",
        "Chọn ngưỡng rà trên dữ liệu kiểm định",
      ),
      p(
        "Fit a logistic probability model on earlier artificial events, choose a threshold that fits a review budget on a separate validation block, and report both decision errors and probability accuracy on a later block.",
        "Khớp logistic trên sự kiện giả lập kỳ trước, chọn ngưỡng phù hợp ngân sách rà ở khối kiểm định riêng, rồi báo lỗi quyết định và độ tin cậy xác suất trên khối sau.",
      ),
      p(
        "Only validation scores set the threshold. The resulting test review count can differ from the validation budget, so it is reported rather than silently capped. The Brier score does not depend on the chosen classification threshold.",
        "Chỉ điểm kiểm định dùng chọn ngưỡng. Số rà kỳ kiểm tra có thể khác ngân sách kiểm định nên được báo thay vì âm thầm cắt. Điểm Brier không phụ thuộc ngưỡng phân loại.",
      ),
      `import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import brier_score_loss, confusion_matrix
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

rng = np.random.default_rng(90)
X = rng.normal(0, 1, (680, 3))
z = -1.8 + X @ np.array([0.9, -0.7, 0.4])
y = rng.binomial(1, 1/(1+np.exp(-z)))
model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=500))
model.fit(X[:400], y[:400])
validation = model.predict_proba(X[400:540])[:, 1]
limit = 20
threshold = np.sort(validation)[-limit]
assert (validation >= threshold).sum() == limit
probability = model.predict_proba(X[540:])[:, 1]
decision = probability >= threshold
cm = confusion_matrix(y[540:], decision, labels=[0,1])
assert cm.sum() == len(decision)
print("threshold:", round(threshold, 4), "test alerts:", decision.sum())
print("observed rows, predicted columns:", cm.tolist())
print("Brier:", round(brier_score_loss(y[540:], probability),4))`,
    ),
  ],
  neighbors: [
    lab(
      "neighbor-benchmark",
      p(
        "Inspect real neighbor indices and compare scaling",
        "Xem chỉ mục láng giềng và so chuẩn hóa",
      ),
      p(
        "Use synthetic balance and review-frequency features at very different scales. Compare KNN with and without scaling, then print the distances and labels of one query's neighbors.",
        "Dùng số dư và tần suất rà mô phỏng ở thang rất khác. So KNN có và không đổi thang, rồi in khoảng cách, nhãn láng giềng của một truy vấn.",
      ),
      p(
        "Neighbor order can change even though the records are identical. The scaled pipeline reports three distances in standardized coordinates. Larger validation accuracy alone does not guarantee lower inference cost.",
        "Thứ tự láng giềng có thể đổi dù bản ghi giống nhau. Pipeline chuẩn hóa báo ba khoảng cách theo tọa độ chuẩn. Accuracy cao chưa bảo đảm chi phí dự báo thấp.",
      ),
      `import numpy as np
from sklearn.metrics import accuracy_score
from sklearn.neighbors import KNeighborsClassifier
from sklearn.preprocessing import StandardScaler

rng = np.random.default_rng(918)
latent = rng.normal(0,1,(320,2))
X = np.column_stack([130_000 + 30_000 * latent[:,0], 10 + 3 * latent[:,1]])
y = (latent[:,0] + 1.4 * latent[:,1] + rng.normal(0,0.3,len(X)) > 0).astype(int)
train, test = X[:240], X[240:]
raw = KNeighborsClassifier(n_neighbors=3).fit(train, y[:240])
scaler = StandardScaler().fit(train)
scaled = KNeighborsClassifier(n_neighbors=3, weights="distance").fit(scaler.transform(train), y[:240])
print("raw uniform accuracy:", accuracy_score(y[240:], raw.predict(test)))
print("scaled weighted accuracy:", accuracy_score(y[240:], scaled.predict(scaler.transform(test))))
distance, row = scaled.kneighbors(scaler.transform(test[:1]))
assert len(row[0]) == 3
print("training indices:", row[0], "scaled distances:", distance[0], "labels:", y[:240][row[0]])`,
    ),
  ],
  bayes: [
    lab(
      "text-smoothing",
      p(
        "Compare Naive Bayes smoothing and a logistic baseline",
        "So làm trơn Naive Bayes và chuẩn logistic",
      ),
      p(
        "Train three classifiers on the same synthetic support messages. Compare class and probability metrics, and inspect the effect of adding a rare word in a held-out message.",
        "Huấn luyện ba mô hình trên cùng tin nhắn hỗ trợ mô phỏng. So nhãn và xác suất, xem thêm từ hiếm vào tin giữ lại đổi gì.",
      ),
      p(
        "Both Naive Bayes pipelines produce two finite probabilities that sum to one. Unknown words do not automatically make a likelihood zero because the training vocabulary is frozen. Smoothing differences can appear even when accuracy is similar.",
        "Hai pipeline Naive Bayes cho hai xác suất hữu hạn cộng một. Từ chưa biết không tự làm hợp lý bằng 0 vì từ vựng học cố định. Làm trơn có thể khác dù accuracy tương tự.",
      ),
      `import numpy as np
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, log_loss
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import make_pipeline

rng = np.random.default_rng(18)
lexicon = np.array(["status","urgent","receipt","transfer","payment","account"])
probs = ([.22,.05,.24,.17,.20,.12],[.13,.22,.12,.19,.24,.10])
y = rng.binomial(1,.24,320)
docs = [" ".join(rng.choice(lexicon, size=7, p=probs[label])) for label in y]
for name, model in [("NB alpha=0.1",MultinomialNB(alpha=0.1)),
                    ("NB alpha=3",MultinomialNB(alpha=3)),
                    ("Logistic",LogisticRegression(max_iter=500))]:
    pipe = make_pipeline(CountVectorizer(),model)
    pipe.fit(docs[:240],y[:240])
    probability = pipe.predict_proba(docs[240:])
    assert np.allclose(probability.sum(axis=1),1)
    print(name, "accuracy:", accuracy_score(y[240:],pipe.predict(docs[240:])),
          "log loss:", log_loss(y[240:], probability))
    rare = pipe.predict_proba(["urgent transfer", "urgent transfer unfamiliar"])
    assert np.allclose(rare[0], rare[1])
    print("held-out phrase:", rare[0].round(4))`,
    ),
  ],
  svm: [
    lab(
      "kernel-comparison",
      p(
        "Tune linear and kernel SVMs with a locked test split",
        "Tinh chỉnh SVM tuyến tính và hàm nhân với mẫu khóa",
      ),
      p(
        "Fit both SVM variants on the same synthetic concentric classes. Use each pipeline's validation scores to choose parameters, and contrast their held-out ranking and labels.",
        "Khớp hai SVM trên cùng lớp đồng tâm giả lập. Dùng điểm kiểm định pipeline để chọn tham số rồi so xếp hạng và nhãn giữ lại.",
      ),
      p(
        "The RBF boundary can represent an inner and an outer class. The linear model cannot form this shape. ROC AUC uses decision scores, not calibrated probabilities.",
        "Biên RBF biểu diễn được lớp trong và ngoài. Mô hình tuyến tính không có hình đó. ROC AUC dùng điểm quyết định, không phải xác suất đã hiệu chỉnh.",
      ),
      `from sklearn.datasets import make_circles
from sklearn.metrics import accuracy_score, roc_auc_score
from sklearn.model_selection import GridSearchCV, train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC

X, y = make_circles(n_samples=420, noise=0.12, factor=0.42, random_state=21)
train, test, train_y, test_y = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=21)
for kernel, grid in [("linear",{"svc__C":[0.1,1,10]}),
                     ("rbf",{"svc__C":[0.1,1,10],"svc__gamma":[0.1,1,3]})]:
    pipeline = make_pipeline(StandardScaler(), SVC(kernel=kernel))
    fit = GridSearchCV(pipeline, grid, cv=4, scoring="roc_auc").fit(train,train_y)
    scores = fit.decision_function(test)
    print(kernel, "chosen:", fit.best_params_, "validation AUC:", fit.best_score_,
          "test AUC:", roc_auc_score(test_y,scores),
          "test accuracy:", accuracy_score(test_y,fit.predict(test)))`,
    ),
  ],
  trees: [
    lab(
      "tree-paths",
      p(
        "Trace a shallow tree and test pruning",
        "Lần theo cây nông và kiểm cắt tỉa",
      ),
      p(
        "Choose pruning and leaf limits using validation fits, compare a deep tree on a held-out set, and inspect a human-readable path and the count of leaves.",
        "Chọn hệ số tỉa và giới hạn lá qua kiểm định, so cây sâu trên tập giữ lại rồi xem đường đi dễ đọc và số lá.",
      ),
      p(
        "The selected tree is evaluated only after choosing hyperparameters. Choose a case near one displayed threshold and compare the rule to the predicted class; no real decisions are implied.",
        "Cây đã chọn chỉ được đánh giá sau khi chốt tham số. Chọn ca gần một ngưỡng hiển thị và đối chiếu luật với lớp dự báo; không ngụ ý quyết định thật.",
      ),
      `from sklearn.datasets import make_classification
from sklearn.metrics import balanced_accuracy_score
from sklearn.model_selection import GridSearchCV, train_test_split
from sklearn.tree import DecisionTreeClassifier, export_text

X,y = make_classification(n_samples=440,n_features=4,n_informative=3,
                          n_redundant=0,weights=[.7,.3],flip_y=.06,random_state=53)
train,test,yt,yv = train_test_split(X,y,test_size=.25,random_state=53,stratify=y)
grid = {"max_depth":[2,4,7],"min_samples_leaf":[5,12],"ccp_alpha":[0.0,.005,.02]}
search = GridSearchCV(DecisionTreeClassifier(random_state=53),grid,cv=4,
                      scoring="balanced_accuracy").fit(train,yt)
deep = DecisionTreeClassifier(random_state=53).fit(train,yt)
for name, model in [("selected",search.best_estimator_),("deep",deep)]:
    print(name, "leaves:", model.get_n_leaves(),
          "holdout balanced accuracy:", balanced_accuracy_score(yv,model.predict(test)))
tree = search.best_estimator_
print("chosen:", search.best_params_)
print("first test prediction and leaf id:", tree.predict(test[:1])[0], tree.apply(test[:1])[0])
print(export_text(tree, feature_names=["amount", "age", "activity", "noise"], max_depth=3))`,
    ),
  ],
  ensembles: [
    lab(
      "forest-audit",
      p(
        "Compare forest performance and feature importance",
        "So hiệu quả rừng và tầm quan trọng đặc trưng",
      ),
      p(
        "Compare a simple classifier, one decision tree, and a tuned forest on the same synthetic records. Inspect both an internal out-of-bag estimate and a locked holdout score, then compare held-out permutation importances.",
        "So chuẩn đơn giản, cây và rừng đã chọn trên cùng dòng mô phỏng. Xem OOB nội bộ và điểm giữ lại khóa, rồi so tầm quan trọng hoán vị ngoài mẫu.",
      ),
      p(
        "The forest's OOB result is distinct from the test result. The duplicated variable may show lower isolated permutation importance than expected because the original variable is still available. None of these scores establishes causation.",
        "OOB của rừng tách khỏi điểm kiểm tra. Biến sao có thể có tầm quan trọng hoán vị riêng thấp hơn dự kiến vì biến gốc vẫn có. Không điểm nào chứng minh nhân quả.",
      ),
      `import numpy as np
from sklearn.datasets import make_classification
from sklearn.dummy import DummyClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.inspection import permutation_importance
from sklearn.metrics import balanced_accuracy_score, brier_score_loss
from sklearn.model_selection import GridSearchCV, train_test_split
from sklearn.tree import DecisionTreeClassifier

X,y = make_classification(n_samples=540,n_features=4,n_informative=2,
                          n_redundant=0,flip_y=.06,weights=[.72,.28],random_state=73)
X = np.column_stack([X, X[:,0]])
train,test,yt,yv = train_test_split(X,y,test_size=.25,stratify=y,random_state=73)
search = GridSearchCV(RandomForestClassifier(n_estimators=100,oob_score=True,random_state=73),
                      {"max_features":[2,4],"min_samples_leaf":[3,10]},cv=4,
                      scoring="balanced_accuracy").fit(train,yt)
forest = search.best_estimator_
for name, model in [("prior",DummyClassifier(strategy="prior").fit(train,yt)),
                    ("tree",DecisionTreeClassifier(max_depth=4,random_state=73).fit(train,yt)),
                    ("forest",forest)]:
    print(name, "balanced accuracy:",balanced_accuracy_score(yv,model.predict(test)),
          "Brier:",brier_score_loss(yv,model.predict_proba(test)[:,1]))
assert np.isfinite(forest.oob_score_)
print("forest parameters:",search.best_params_, "OOB accuracy:",forest.oob_score_)
importance = permutation_importance(forest,test,yv,scoring="balanced_accuracy",n_repeats=8,random_state=73)
print("permutation change, mean and sd:", list(zip(importance.importances_mean.round(4),importance.importances_std.round(4))))`,
    ),
  ],
} as const;
