import { p } from "./module-kit";
import type { Text } from "./types";

type Extension = {
  task: Text;
  answer: Text;
  starter: string;
  code: string;
};

export const mlLabExtensions: Record<string, Extension> = {
  "probability-benchmark": {
    task: p(
      "Rerun scoring with a stronger prevalence shift. Reuse the same draws for the original and shifted outcomes, keep the training labels unchanged, and do not refit a model on the later cohort. Report classification accuracy and Brier score for both models on the new labels.",
      "Chạy lại khi tỷ lệ sự kiện ở kỳ sau thay đổi mạnh hơn. Dùng cùng bộ số ngẫu nhiên cho hai lần tạo nhãn, giữ nguyên nhãn huấn luyện và không huấn luyện lại trên kỳ sau. Báo tỷ lệ phân loại đúng và điểm Brier của cả hai mô hình theo bộ nhãn mới.",
    ),
    answer: p(
      "The two label sets use the same uniforms. Adding to the later log-odds cannot remove any positive cases on that cohort. The models' scores stay fixed, but accuracy and Brier use the changed outcomes and can move differently.",
      "Hai bộ nhãn dùng cùng các giá trị ngẫu nhiên. Cộng thêm vào log tỷ số chênh của kỳ sau không thể làm mất ca dương nào. Điểm dự báo giữ nguyên, nhưng tỷ lệ phân loại đúng và Brier dùng nhãn đã đổi nên không nhất thiết thay đổi giống nhau.",
    ),
    starter: "shift = 1.4\n# TODO",
    code: `rng = np.random.default_rng(101)
uniforms = rng.random(len(X) - cutoff)
base = -1.7 + 0.95 * X[cutoff:, 0] - 0.6 * X[cutoff:, 1]
reference = uniforms < 1 / (1 + np.exp(-(base + 0.7)))
shifted = uniforms < 1 / (1 + np.exp(-(base + 1.4)))
assert shifted.sum() >= reference.sum()
print("paired positive rates:", reference.mean(), shifted.mean())
for name, estimator in [("prior", DummyClassifier(strategy="prior")),
                        ("logistic", LogisticRegression(max_iter=500))]:
    estimator.fit(X[:cutoff], y[:cutoff])
    fixed = estimator.predict_proba(X[cutoff:])[:, 1]
    for label, outcome in [("reference", reference), ("shifted", shifted)]:
        brier = brier_score_loss(outcome, fixed)
        assert 0 <= brier <= 1
        print(name, label, accuracy_score(outcome, fixed >= 0.5), round(brier, 4))`,
  },
  "regression-holdout": {
    task: p(
      "Find the two-feature model's MAE on the held-out dates by averaging absolute residuals directly. Remove the second feature, refit on the original training rows, and compare both MAEs in the same units.",
      "Tính MAE của mô hình hai biến trên các ngày giữ lại bằng cách lấy trung bình trị tuyệt đối của sai số. Bỏ biến thứ hai, ước lượng lại trên các dòng huấn luyện cũ rồi so hai MAE cùng đơn vị.",
    ),
    answer: p(
      "The direct mean and the library MAE agree. Removing a feature changes the fitted model, so refit on training and keep the dates and target fixed. A lower error on these synthetic dates does not guarantee the same ranking elsewhere.",
      "Trung bình tự tính trùng với MAE của thư viện. Bỏ một biến làm đổi mô hình nên phải ước lượng lại trên tập huấn luyện, giữ nguyên ngày và biến đích. Sai số thấp hơn ở các ngày giả lập chưa bảo đảm thứ hạng này ở nơi khác.",
    ),
    starter: "split = 150\n# TODO",
    code: `split = 150
actual = y[split:]
for columns in (1, 2):
    fitted = LinearRegression().fit(X[:split, :columns], y[:split])
    preds = fitted.predict(X[split:, :columns])
    manual = np.mean(np.abs(actual - preds))
    assert np.isclose(manual, mean_absolute_error(actual, preds))
    print(columns, round(manual, 4))`,
  },
  "chronological-arima": {
    task: p(
      "Keep the last six forecast dates. Refit both forecasts at each origin and record their absolute errors as a pair. Change only the very last actual. Check that the original forecast for that date is unchanged, though its error changes.",
      "Giữ sáu ngày dự báo cuối. Ở mỗi mốc, chạy lại hai cách và lưu cặp sai số tuyệt đối. Chỉ sửa giá trị thực tế cuối cùng. Kiểm tra dự báo cho ngày đó không đổi nhưng sai số thay đổi.",
    ),
    answer: p(
      "The last model reads only the slice before the final value. Changing that value can affect the two final errors, but cannot change either last prediction. Compare the models on the same six dates.",
      "Hai cách cuối đều chỉ đọc dãy trước giá trị cuối. Sửa giá trị đó có thể làm đổi hai sai số cuối, nhưng không làm đổi dự báo nào. So hai cách trên cùng sáu ngày.",
    ),
    starter: "first_test = 66\nlast_index = len(values) - 1\n# TODO",
    code: `def forecast_pair(series, index):
    history = series[:index]
    return float(ARIMA(history, order=(1, 0, 0)).fit().forecast()[0]), history[-1]


pairs = [forecast_pair(values, index) for index in range(66, 72)]
errors = np.abs(values[66:, None] - np.array(pairs))
assert np.allclose(errors.mean(axis=0), [np.mean(error_ar), np.mean(error_naive)])
changed = values.copy()
changed[-1] += 10
assert np.allclose(forecast_pair(changed, 71), pairs[-1])
assert not np.allclose(np.abs(changed[-1] - pairs[-1]), errors[-1])
print("paired MAE:", errors.mean(axis=0).round(4))
print("last predictions:", np.round(pairs[-1], 4))`,
  },
  "logistic-threshold": {
    task: p(
      "Try a validation capacity of 15 instead of 20. Freeze the revised threshold before looking at later labels. Report how many are flagged on each block and check that the Brier score uses the unchanged probabilities.",
      "Đổi giới hạn trên tập xác thực từ 20 còn 15 lượt. Chốt ngưỡng mới trước khi xem nhãn ở kỳ sau. Báo số hồ sơ gắn cờ ở mỗi tập và kiểm tra điểm Brier vẫn tính từ cùng bộ xác suất.",
    ),
    answer: p(
      "Raising the cutoff cannot add flagged cases. The later workload does not have to equal 15 because the threshold is frozen. Changing the cutoff does not change any probability or the Brier score.",
      "Tăng ngưỡng không thể làm tăng số cờ. Khối lượng ở kỳ sau không nhất thiết bằng 15 vì ngưỡng đã chốt. Đổi ngưỡng không làm đổi xác suất hay điểm Brier.",
    ),
    starter: "revised_limit = 15\n# TODO",
    code: `revised_limit = 15
new_threshold = np.sort(validation)[-revised_limit]
new_alerts = probability >= new_threshold
assert (validation >= new_threshold).sum() == revised_limit
assert np.all(~new_alerts | decision)
print("new threshold:", round(new_threshold, 4))
print("validation and later alerts:", revised_limit, new_alerts.sum())
print("fixed Brier:", round(brier_score_loss(y[540:], probability), 4))`,
  },
  "neighbor-benchmark": {
    task: p(
      "Compare unscaled and standardized KNN again, but keep uniform voting and k=3 in both. Inspect the first query's three training indices and report which change is due to scaling alone.",
      "So KNN chưa chuẩn hóa với KNN đã chuẩn hóa, nhưng cố định k=3 và bỏ phiếu đều cho cả hai. Xem ba chỉ số huấn luyện của truy vấn đầu; nay khác biệt nào chỉ do chuẩn hóa?",
    ),
    answer: p(
      "The first comparison changed both distance scales and voting weights. Holding the votes fixed isolates the scale change. A standardized distance is not measured in the original currency or days.",
      "Phép so ban đầu đổi cả thang khoảng cách lẫn trọng số phiếu. Giữ cách bỏ phiếu cố định để chỉ xét tác động của thang đo. Khoảng cách chuẩn hóa không còn tính bằng đơn vị tiền hay số ngày gốc.",
    ),
    starter: "k = 3\n# TODO",
    code: `scaled_uniform = KNeighborsClassifier(n_neighbors=3).fit(scaler.transform(train), y[:240])
raw_neighbors = raw.kneighbors(test[:1], return_distance=False)[0]
scaled_neighbors = scaled_uniform.kneighbors(scaler.transform(test[:1]), return_distance=False)[0]
assert not np.array_equal(raw_neighbors, scaled_neighbors)
print("uniform neighbors:", raw_neighbors, scaled_neighbors)
print("uniform accuracy:", accuracy_score(y[240:], raw.predict(test)),
      accuracy_score(y[240:], scaled_uniform.predict(scaler.transform(test))))`,
  },
  "text-smoothing": {
    task: p(
      "For each smoothing value, compare an unseen word with a word present in the training vocabulary. Check that adding an unseen word changes nothing, then see what happens after adding receipt. Do not fit the vocabulary again.",
      "Với mỗi mức làm trơn, so việc thêm một từ chưa gặp và một từ đã có trong từ vựng huấn luyện. Kiểm tra từ chưa gặp không đổi dự báo, rồi thử thêm receipt. Không học lại bộ từ vựng.",
    ),
    answer: p(
      "An unseen token has no column in the fixed vectorizer. A known token changes a feature count and can move the posterior. Smoothing modifies the probabilities of known terms; it does not extend the vocabulary at prediction time.",
      "Từ chưa gặp không có cột trong bộ từ vựng đã chốt. Từ đã biết làm đổi số đếm và có thể đổi xác suất hậu nghiệm. Làm trơn đổi xác suất của từ đã có, không thêm từ lúc dự báo.",
    ),
    starter:
      'phrases = ["urgent transfer", "urgent transfer unfamiliar", "urgent transfer receipt"]\n# TODO',
    code: `phrases = ["urgent transfer", "urgent transfer unfamiliar", "urgent transfer receipt"]
for alpha in (0.1, 3):
    fixed = make_pipeline(CountVectorizer(), MultinomialNB(alpha=alpha))
    fixed.fit(docs[:240], y[:240])
    probabilities = fixed.predict_proba(phrases)
    assert np.allclose(probabilities[0], probabilities[1])
    assert not np.allclose(probabilities[0], probabilities[2])
    print(alpha, probabilities.round(4))`,
  },
  "kernel-comparison": {
    task: p(
      "Move the decision threshold for the selected RBF model from 0 to 0.4. Compare positives and accuracy, then recompute AUC from the original scores. Use this as a sensitivity check, not as a reason to retune on the final test.",
      "Đổi ngưỡng quyết định của RBF đã chọn từ 0 thành 0,4. So số dự báo dương và tỷ lệ phân đúng, sau đó tính AUC từ điểm gốc. Đây là kiểm tra độ nhạy, không dùng để chọn lại trên tập cuối.",
    ),
    answer: p(
      "The score ordering is unchanged, so the score-based ROC AUC is unchanged. A stricter decision threshold can reduce flagged cases and change accuracy. It is not a calibrated probability cutoff.",
      "Thứ tự điểm giữ nguyên nên ROC AUC tính từ điểm cũng giữ nguyên. Ngưỡng quyết định cao hơn có thể làm giảm số cờ và đổi tỷ lệ phân đúng. Đây không phải ngưỡng xác suất đã hiệu chỉnh.",
    ),
    starter: "thresholds = (0.0, 0.4)\n# TODO",
    code: `assert fit.best_estimator_.named_steps["svc"].kernel == "rbf"
fixed_scores = fit.decision_function(test)
auc = roc_auc_score(test_y, fixed_scores)
counts = []
for threshold in (0.0, 0.4):
    labels = fixed_scores >= threshold
    counts.append(labels.sum())
    print(threshold, counts[-1], accuracy_score(test_y, labels), round(auc, 4))
assert counts[1] <= counts[0] and 0 <= auc <= 1`,
  },
  "tree-paths": {
    task: p(
      "Use the fitted tree's first real split. Find the closest held-out row on either side of that threshold and verify that the model sends the two rows to opposite child nodes. Report the two resulting leaf IDs.",
      "Dùng điểm chia đầu tiên của cây đã huấn luyện. Chọn dòng gần nhất ở mỗi phía của ngưỡng trong tập giữ lại và kiểm tra hai dòng đi vào hai nhánh khác nhau. Báo mã lá cuối của từng dòng.",
    ),
    answer: p(
      "The first split sends values at or below its threshold left and larger values right. The final leaf can be deeper than the immediate child. Passing through different children does not guarantee different class predictions.",
      "Điểm chia đầu đưa giá trị không vượt ngưỡng về trái, giá trị lớn hơn về phải. Lá cuối có thể nằm sâu hơn nút con đầu. Đi vào hai nhánh khác nhau chưa chắc cho hai nhãn khác nhau.",
    ),
    starter: "structure = tree.tree_\n# TODO",
    code: `structure = tree.tree_
feature = structure.feature[0]
assert feature >= 0
threshold = structure.threshold[0]
left_rows = [i for i, row in enumerate(test) if row[feature] <= threshold]
right_rows = [i for i, row in enumerate(test) if row[feature] > threshold]
closest = [min(rows, key=lambda i: abs(test[i, feature] - threshold))
           for rows in (left_rows, right_rows)]
paths = tree.decision_path(test[closest]).toarray()
assert paths[0, structure.children_left[0]] and paths[1, structure.children_right[0]]
print("threshold:", round(threshold, 4), "leaves:", tree.apply(test[closest]).tolist())`,
  },
  "forest-audit": {
    task: p(
      "Score the fixed forest again after permuting feature 0, its duplicate, and both together. For the joint run use exactly the same row permutation for both copies. Report the three changes without calling them causal effects.",
      "Chấm lại rừng đã cố định sau khi lần lượt xáo biến 0, cột sao chép và cả hai cùng lúc. Khi xáo chung, dùng đúng một thứ tự hoán vị cho hai cột. Báo ba mức thay đổi, không diễn giải là tác động nhân quả.",
    ),
    answer: p(
      "A joint permutation removes the shared signal without breaking the two columns' equality. In an individual permutation the model can still use the unpermuted copy. Record the observed changes for this holdout; neither type of permutation is an intervention.",
      "Xáo chung làm mất tín hiệu chung nhưng hai cột vẫn bằng nhau. Khi xáo riêng, mô hình còn dùng được cột chưa xáo. Báo mức thay đổi trên tập giữ lại này; cả hai cách đều không phải can thiệp thực tế.",
    ),
    starter: "features_to_permute = ((0,), (4,), (0, 4))\n# TODO",
    code: `order = np.random.default_rng(82).permutation(len(test))
original = balanced_accuracy_score(yv, forest.predict(test))
for columns in ((0,), (4,), (0, 4)):
    shuffled = test.copy()
    for j in columns:
        shuffled[:, j] = test[order, j]
    if len(columns) == 2:
        assert np.array_equal(shuffled[:, 0], shuffled[:, 4])
    score = balanced_accuracy_score(yv, forest.predict(shuffled))
    assert 0 <= score <= 1
    print(columns, round(original - score, 4))`,
  },
  synthesis: {
    task: p(
      "Repeat the offline experiment with the final-cohort shift set to zero. Keep the original validation selection procedure and use the same random uniforms for both experiments. Report the two final cohorts' positive rates and explain why neither final result should set the threshold.",
      "Chạy lại phép đánh giá hồi cứu khi bỏ thay đổi ở tập cuối. Giữ quy trình chọn trên tập xác thực và dùng cùng bộ số ngẫu nhiên cho hai lần. Báo tỷ lệ ca dương ở hai tập cuối và giải thích vì sao không dùng kết quả nào ở tập cuối để chọn ngưỡng.",
    ),
    answer: p(
      "Only the final outcome mechanism changes in the paired simulation. Candidate selection and threshold use unchanged validation rows, so they stay fixed. Final Brier and total error cost can still change because the final outcomes changed.",
      "Trong phép mô phỏng ghép cặp, chỉ cách sinh nhãn ở tập cuối thay đổi. Việc chọn mô hình và ngưỡng dùng cùng tập xác thực nên giữ nguyên. Điểm Brier và chi phí cuối vẫn có thể đổi vì nhãn cuối đã đổi.",
    ),
    starter: "shift_values = (0.7, 0.0)\n# TODO",
    code: `from sklearn.base import clone

paired = np.random.default_rng(123).random(len(day))
base = -1 + features[:, 0] + 0.8 * features[:, 1]
choices = []
for shift in (0.7, 0.0):
    outcomes = (paired < 1 / (1 + np.exp(-(base + (day >= 51) * shift)))).astype(int)
    candidates = {name: clone(estimator).fit(features[train], outcomes[train])
                  for name, estimator in models.items()}
    valid = {name: model.predict_proba(features[validation])[:, 1]
             for name, model in candidates.items()}
    selected = min(valid, key=lambda name: brier_score_loss(outcomes[validation], valid[name]))
    chosen_threshold = min(thresholds, key=lambda v: (cost(outcomes[validation], valid[selected], v)[0], -v))
    final = candidates[selected].predict_proba(features[test])[:, 1]
    expense, missed, unnecessary = cost(outcomes[test], final, chosen_threshold)
    assert expense == 5 * missed + unnecessary and test.sum() == 100
    choices.append((selected, chosen_threshold))
    print(shift, selected, chosen_threshold, outcomes[test].mean(),
          round(brier_score_loss(outcomes[test], final), 4), expense, missed, unnecessary)
assert choices[0] == choices[1]`,
  },
};
