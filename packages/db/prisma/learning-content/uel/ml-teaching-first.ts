import { p, type TeachingUnit } from "./ml-teaching-types";

export const mlTeachingFirst = {
  learning: {
    concept: "protocol",
    title: p(
      "Build a timeline before splitting training and test data",
      "Lập trục thời gian trước khi chia tập huấn luyện và tập kiểm tra",
    ),
    problem: p(
      "A lender scores each newly issued loan for the chance of missing its first payment. Our classroom shortcut is that a separate column tells us the day on which the first-payment outcome became known. At the close of day 20 the lender must freeze a model for the next cohort. The unit of analysis is one issued loan. Two dates matter: the scoring day determines which inputs can be used, and the outcome date determines whether a row can teach the model anything at the freeze date. These rules solve different problems.",
      "Bên cho vay muốn dự báo khoản vay mới có trễ hạn trả kỳ đầu không. Trong ví dụ này, một cột cho biết ngày kết quả trả nợ được xác nhận. Cuối ngày 20, nhóm phải chốt mô hình để dùng cho đợt hồ sơ tiếp theo. Mỗi dòng là một khoản vay. Có hai mốc cần phân biệt: ngày chấm điểm quyết định dùng được thông tin nào, còn ngày biết kết quả quyết định hồ sơ có đủ nhãn để đưa vào huấn luyện lúc chốt mô hình không.",
    ),
    table: {
      headers: [
        p("Loan", "Khoản vay"),
        p("Scored on day", "Ngày chấm điểm"),
        p("Outcome known on day", "Ngày biết kết quả"),
        p("Missed first payment", "Trễ kỳ đầu"),
      ],
      rows: [
        ["A", "8", "14", "0"],
        ["B", "12", "20", "1"],
        ["C", "18", "23", "1"],
        ["D", "21", "27", "0"],
        ["E", "24", "30", "1"],
      ],
    },
    steps: [
      p(
        "Reconstruct the inputs as they looked on the scoring day. The amount disbursed can be used if it was already known. A collection call made later cannot be used even for an old loan whose outcome is now known. Otherwise the historical experiment gives the model a clue it would not have on a new loan.",
        "Khôi phục thông tin đầu vào đúng như lúc chấm điểm. Có thể dùng số tiền đã giải ngân nếu lúc đó đã biết. Không dùng cuộc gọi nhắc nợ diễn ra sau ngày chấm, kể cả với khoản vay cũ mà nay đã biết kết quả. Nếu dùng, mô hình sẽ thấy một dấu hiệu mà khi gặp hồ sơ mới nó chưa thể biết.",
      ),
      p(
        "Build the day-20 training set from A and B. B qualifies because the freeze is at the end of day 20. C was scored earlier but its result arrives after the freeze. Put it on a pending list, not in the negative class. D and E belong to the future cohort even if today's warehouse already contains their results.",
        "Tập huấn luyện cuối ngày 20 gồm A và B. B hợp lệ vì nhóm chốt vào cuối ngày, sau khi biết kết quả. C được chấm trước mốc nhưng đến ngày 23 mới có nhãn. Để C vào danh sách chờ, không gán nhãn không trễ. D và E thuộc đợt tương lai, kể cả nếu kho dữ liệu hôm nay đã chứa kết quả của cả hai.",
      ),
      p(
        "Use an earlier internal window or a rolling validation plan to select a model and review threshold. At the final freeze, record the date, feature definitions, and threshold. Score D and E using that fixed rule and wait until day 30 to evaluate both. If you evaluate D alone on day 27, report that E is pending rather than counting it as a correct negative.",
        "Dùng một giai đoạn kiểm định nằm trước tập kiểm tra, hoặc kiểm định cuốn chiếu, để chọn mô hình và ngưỡng chuyển hồ sơ đi rà soát. Khi chốt, ghi lại ngày chốt, cách tạo từng biến và ngưỡng đã chọn. Dùng quy tắc đó cho D và E, rồi đợi tới ngày 30 mới đánh giá cả hai. Nếu báo cáo ngày 27 chỉ có D, ghi E chưa đủ thời gian theo dõi thay vì tự tính là một ca không trễ.",
      ),
    ],
    boundary: p(
      "Calendar separation alone is not enough. If the same borrower has several loans, a random split may put near-duplicate records on both sides. Keep the evaluation aligned with the decision: testing generalization to new borrowers also requires borrower-level separation. Always compare on the same eligible rows and report how many results are pending.",
      "Chia theo lịch vẫn chưa đủ nếu một khách có nhiều khoản vay. Chia ngẫu nhiên có thể rải hồ sơ rất giống nhau vào cả hai tập. Nếu muốn biết mô hình dùng được với khách mới hay không, còn phải tách theo mã khách. Khi so hai mô hình, dùng cùng danh sách hồ sơ đủ điều kiện và báo số hồ sơ chưa có kết quả.",
    ),
    exercise: p(
      "At the end of day 22, F has scoring day 19 and outcome day 22, G has scoring day 22 and outcome day 26, and H has scoring day 23 and outcome day 31. Which row can join training, and where should the other two go?",
      "Đến cuối ngày 22, F được chấm ngày 19 và có kết quả ngày 22, G được chấm ngày 22 và đến ngày 26 mới có kết quả, H được chấm ngày 23 và có kết quả ngày 31. Hồ sơ nào vào tập huấn luyện, hai hồ sơ kia để ở đâu?",
    ),
    answer: p(
      "F is eligible. G is pending at the freeze, whereas H belongs to the future cohort. A recorded zero means a confirmed on-time payment, not a missing label.",
      "F đủ điều kiện. G đã chấm nhưng đang chờ nhãn tại thời điểm chốt. H thuộc đợt tương lai. Nhãn 0 là đã xác nhận trả đúng hạn, không phải là chưa có kết quả.",
    ),
    choices: [
      p(
        "F trains; G is pending; H is future.",
        "F dùng huấn luyện; G chờ nhãn; H thuộc đợt tương lai.",
      ),
      p(
        "F and G train; H is future.",
        "F và G dùng huấn luyện; H thuộc đợt tương lai.",
      ),
      p(
        "F trains; G counts as on-time; H is future.",
        "F dùng huấn luyện; G tính là trả đúng hạn; H thuộc đợt tương lai.",
      ),
    ],
    worksheet: {
      title: p(
        "As-of dates and delayed outcomes",
        "Mốc dữ liệu và kết quả đến muộn",
      ),
      setup: p(
        "Freeze a renewal model after day 45. Rows: J (issued 28, result known 44), K (32, 46), L (44, 45), M (46, 61). Each pair is (scored day, outcome known day). At scoring time the application amount is recorded. Changes from collection staff are recorded later.",
        "Chốt mô hình gia hạn sau khi kết thúc ngày 45. Hồ sơ: J (chấm ngày 28, có kết quả ngày 44), K (32, 46), L (44, 45), M (46, 61). Mỗi cặp ghi (ngày chấm, ngày biết kết quả). Số tiền đề nghị đã có lúc chấm; cập nhật từ bộ phận thu hồi đến sau đó.",
      ),
      tasks: [
        p(
          "Put each ID in training, pending or future. Write a Python condition that admits training rows at the freeze.",
          "Xếp từng mã vào tập huấn luyện, danh sách chờ nhãn hoặc đợt tương lai. Viết điều kiện Python chọn hồ sơ đủ điều kiện huấn luyện.",
        ),
        p(
          "List which column is safe to use as a feature and note when you can evaluate the full future cohort shown here.",
          "Chỉ ra cột dùng được làm biến đầu vào. Ghi thời điểm có thể đánh giá toàn bộ đợt tương lai trong bảng.",
        ),
      ],
      checks: [
        p(
          "J and L train; K is pending; M is future. Both dates must be <=45 for training. M is evaluable at the end of day 61.",
          "J và L dùng huấn luyện; K chờ nhãn; M thuộc đợt tương lai. Cả hai ngày phải <=45 để vào tập huấn luyện. Cuối ngày 61 mới đánh giá được M.",
        ),
        p(
          "Use the amount recorded at scoring, not the later collection update. Do not use the outcome date itself as a predictor.",
          "Dùng số tiền ghi nhận lúc chấm, không dùng cập nhật thu hồi đến sau. Không dùng ngày biết kết quả làm biến dự báo.",
        ),
      ],
    },
    source: [
      "scikit-learn: common pitfalls, § Data leakage",
      "https://scikit-learn.org/1.4/common_pitfalls.html#data-leakage",
      p(
        "Check why every fitted transformation must learn from training data only.",
        "Đọc cách giữ dữ liệu kiểm tra ra khỏi bước ước lượng tham số biến đổi.",
      ),
    ],
  },
  linear: {
    concept: "gradient",
    title: p(
      "Fit a recovery line and diagnose a large error",
      "Ước lượng đường dự báo số tiền thu hồi và tìm nguyên nhân dự báo sai",
    ),
    problem: p(
      "A collections team wants a baseline for recovery next month from the outstanding balance recorded today. Both quantities are measured in million VND. A linear model is a rule ŷ = a + bx. It estimates the average recovery under the pattern seen in training. It is not the amount every borrower will repay, and the slope is not the causal effect of increasing someone's balance. We start with three completed loans for a calculation you can repeat by hand.",
      "Đội thu hồi nợ cần một dự báo đơn giản về số tiền thu trong tháng tới, dựa vào dư nợ ghi nhận hôm nay. Cả hai đại lượng tính bằng triệu đồng. Mô hình tuyến tính dùng quy tắc ŷ = a + bx để ước lượng số tiền thu hồi trung bình theo mẫu huấn luyện. Không phải khách nào cũng trả đúng mức đó, và hệ số góc chưa cho thấy tăng dư nợ sẽ làm thay đổi số tiền thu được. Bắt đầu từ ba khoản vay đã theo dõi đủ để có thể tính lại bằng tay.",
    ),
    table: {
      headers: [
        p("Balance x (million VND)", "Dư nợ x (triệu đồng)"),
        p("Recovered y (million VND)", "Thu hồi y (triệu đồng)"),
        p("Residual y minus prediction", "Sai số y trừ dự báo"),
      ],
      rows: [
        ["1", "3", "1/3"],
        ["2", "4", "-2/3"],
        ["3", "7", "1/3"],
      ],
    },
    steps: [
      p(
        "Compute the centers: mean x is 2 and mean y is 14/3. The cross-product sum Σ(x−2)(y−14/3) is 4. The sum of squared x deviations is 2. Divide to get b = 2, then use a = 14/3 − 2×2 = 2/3. The intercept ensures the line passes through the means.",
        "Tính trung bình: x̄ = 2 và ȳ = 14/3. Tổng tích độ lệch Σ(x−2)(y−14/3) bằng 4; tổng bình phương độ lệch của x bằng 2. Chia hai số này được b = 2. Sau đó tính a = 14/3 − 2×2 = 2/3. Hệ số chặn bảo đảm đường dự báo đi qua điểm trung bình.",
      ),
      p(
        "Predict 8/3, 14/3 and 20/3. Use actual minus prediction to obtain the residuals in the last column. Squaring the errors gives 1/9, 4/9 and 1/9, so training MSE is 2/9 square million VND. Its square root, about 0.47 million VND, is easier to interpret in the original units. These are training errors, not future test errors.",
        "Ba giá trị dự báo lần lượt là 8/3, 14/3, 20/3. Lấy số thu hồi thực tế trừ dự báo được cột sai số. Bình phương từng sai số được 1/9, 4/9, 1/9; trung bình là 2/9 (triệu đồng)². Lấy căn bậc hai được khoảng 0,47 triệu đồng, dễ hiểu hơn vì cùng đơn vị ban đầu. Đây là sai số trên tập huấn luyện, chưa phải sai số trên hồ sơ tương lai.",
      ),
      p(
        "A numerical optimizer can reach the same least-squares fit by updating parameters in the opposite direction of the gradient. An overly large step can jump past the minimum and increase loss. The closed-form calculation is useful as an independent check here. On a new group, compare the fitted line with a mean-only baseline, using the same rows and error units.",
        "Có thể tìm nghiệm bình phương tối thiểu bằng cách cập nhật tham số ngược chiều gradient. Bước quá lớn có thể nhảy qua điểm cực tiểu và làm sai số tăng. Với ví dụ nhỏ này, dùng công thức trực tiếp để kiểm tra kết quả của thuật toán tối ưu. Khi sang đợt hồ sơ mới, so đường tuyến tính với cách luôn dự báo bằng trung bình, trên cùng tập hồ sơ và cùng đơn vị sai số.",
      ),
    ],
    boundary: p(
      "If all training balances are identical, the denominator Σ(x−x̄)² is zero: the data cannot tell us how recovery changes with balance. Use the training mean as a fallback. A line learned from balances of 1–3 million may also extrapolate badly at 30 million. A small training error is no reason to trust such an extrapolation.",
      "Nếu mọi dư nợ trong tập huấn luyện đều bằng nhau, mẫu số Σ(x−x̄)² bằng 0. Dữ liệu không cho biết thu hồi thay đổi thế nào theo dư nợ. Khi đó, dùng trung bình tập huấn luyện làm phương án dự phòng. Đường ước lượng từ các khoản dư nợ 1–3 triệu cũng có thể dự báo sai ở mức 30 triệu. Sai số huấn luyện thấp không đủ để tin vào phép ngoại suy đó.",
    ),
    exercise: p(
      "A future loan has balance 4 million and recovers 6 million. Using the fitted line, what is the signed error actual minus predicted?",
      "Một khoản vay mới có dư nợ 4 triệu và thu hồi thực tế 6 triệu. Dùng đường đã ước lượng, tính sai số có dấu bằng thực tế trừ dự báo.",
    ),
    answer: p(
      "Prediction = 2/3 + 2×4 = 26/3. Actual minus predicted = 6 − 26/3 = −8/3 ≈ −2.67 million VND. This negative residual means overprediction.",
      "Dự báo = 2/3 + 2×4 = 26/3. Thực tế trừ dự báo = 6 − 26/3 = −8/3, xấp xỉ −2,67 triệu đồng. Sai số âm ở đây nghĩa là mô hình dự báo quá cao.",
    ),
    choices: [
      p(
        "−2.67 million VND; the model overpredicts.",
        "−2,67 triệu đồng; mô hình dự báo quá cao.",
      ),
      p(
        "+2.67 million VND; the model underpredicts.",
        "+2,67 triệu đồng; mô hình dự báo quá thấp.",
      ),
      p(
        "0; a future balance of 4 matches the line.",
        "0; dư nợ 4 khớp với đường dự báo.",
      ),
    ],
    worksheet: {
      title: p(
        "Compare a line and a mean-only baseline",
        "So sánh đường tuyến tính với dự báo trung bình",
      ),
      setup: p(
        "Train on balance/recovery pairs (1,2), (2,4), (3,6). The two future pairs are (4,7) and (5,8), using million VND for both columns. Do not fit to the future rows.",
        "Tập huấn luyện gồm các cặp dư nợ/thu hồi (1,2), (2,4), (3,6). Hai cặp tương lai là (4,7), (5,8); cả hai cột tính bằng triệu đồng. Không dùng hai dòng tương lai để ước lượng.",
      ),
      tasks: [
        p(
          "Fit the line and a constant mean on the training pairs. Write Python that predicts both future rows with each rule.",
          "Ước lượng đường tuyến tính và tính trung bình từ ba dòng huấn luyện. Viết Python dự báo hai dòng tương lai bằng cả hai cách.",
        ),
        p(
          "Compute test MAE and state where you would not extrapolate from these data.",
          "Tính MAE trên tập kiểm tra. Nêu một trường hợp không nên ngoại suy từ dữ liệu này.",
        ),
      ],
      checks: [
        p(
          "Line predicts 8 and 10 (MAE 1.5); the mean predicts 4 twice (MAE 3.5). The line won on these two rows, not on every future cohort.",
          "Đường tuyến tính dự báo 8 và 10 (MAE 1,5); dự báo trung bình cho 4 ở cả hai dòng (MAE 3,5). Đường tuyến tính tốt hơn trên hai dòng này, chưa thể kết luận cho mọi đợt sau.",
        ),
      ],
    },
  },
  logistic: {
    concept: "threshold-calibration",
    title: p(
      "Separate a risk probability from the decision to review",
      "Phân biệt xác suất rủi ro với quyết định rà soát",
    ),
    problem: p(
      "A lender can manually review only two cases per day. The model gives a probability of missing the first payment. A probability is a risk estimate; a threshold is an operating rule. Choosing a threshold involves staffing and the costs of both errors. A model can rank borrowers reasonably well while overstating probabilities, so ranking and calibration should be checked separately. Treat these four rows as validation data, not as a final test.",
      "Bên cho vay chỉ đủ người rà soát hai hồ sơ mỗi ngày. Mô hình ước lượng xác suất trễ kỳ trả đầu tiên. Xác suất là ước tính rủi ro, còn ngưỡng là quy tắc phân công việc. Chọn ngưỡng phải xét sức xử lý và chi phí của cả hai loại sai sót. Mô hình có thể xếp hạng tương đối đúng nhưng báo xác suất cao quá mức. Vì vậy phải kiểm tra riêng thứ tự rủi ro và độ sát giữa xác suất với tỷ lệ trễ thực tế. Bốn dòng dưới đây là dữ liệu kiểm định, không phải tập kiểm tra cuối.",
    ),
    table: {
      headers: [
        p("Loan", "Hồ sơ"),
        p("Estimated probability", "Xác suất ước lượng"),
        p("Observed miss", "Trễ hạn thực tế"),
      ],
      rows: [
        ["A", "0.90", "1"],
        ["B", "0.70", "0"],
        ["C", "0.55", "1"],
        ["D", "0.20", "0"],
      ],
    },
    steps: [
      p(
        "Apply the rule review when p ≥ threshold. At 0.70, review A and B, including the equality at B. Count one true positive, one false positive and one missed positive (C). Precision = 1/2 and recall = 1/2. The denominator of recall is the two actual misses, not the two alerts; those denominators happen to be equal here.",
        "Áp quy tắc rà soát khi p ≥ ngưỡng. Ở ngưỡng 0,70, chuyển A và B đi rà soát, kể cả B bằng đúng ngưỡng. Có một hồ sơ trễ được phát hiện, một cảnh báo nhầm và một hồ sơ trễ bị bỏ sót là C. Precision = 1/2 và recall = 1/2. Mẫu số của recall là hai hồ sơ thật sự trễ, không phải hai hồ sơ bị cảnh báo; ở đây hai mẫu số trùng nhau.",
      ),
      p(
        "At 0.55, add C. Two of the three alerts are correct, and both actual misses are captured. Precision = 2/3 and recall = 1. But three alerts exceed the limit of two. Better measured recall is not by itself enough to adopt that rule. Compare thresholds on validation using both quality measures and the operating constraint.",
        "Hạ ngưỡng xuống 0,55 thì thêm C. Hai trong ba cảnh báo là đúng và cả hai ca trễ đều được phát hiện. Precision = 2/3, recall = 1. Nhưng ba cảnh báo vượt sức xử lý là hai. Recall cao hơn chưa đủ lý do để chọn ngưỡng này. Trên tập kiểm định, so đồng thời chất lượng dự báo và số hồ sơ phải xem.",
      ),
      p(
        "Calibration addresses a different question. In a larger held-out group of cases assigned about 0.70, an observed rate near 70% supports that probability scale. Here, four rows are too few to judge it. Freeze the threshold before the final test. Report capacity breaches on later days rather than quietly changing the threshold after seeing the results.",
        "Hiệu chỉnh xác suất trả lời câu hỏi khác. Nếu trên một mẫu độc lập đủ lớn, nhóm được dự báo quanh 0,70 có khoảng 70% thật sự trễ, đó là dấu hiệu thang xác suất hợp lý. Bốn dòng này không đủ để kết luận. Chốt ngưỡng trước khi mở tập kiểm tra cuối. Nếu hôm sau số hồ sơ vượt sức xử lý, hãy báo lại thay vì âm thầm đổi ngưỡng sau khi biết kết quả.",
      ),
    ],
    boundary: p(
      "A fixed threshold does not guarantee a fixed review count when the mix of borrowers changes. A daily top-two rule directly enforces the staffing limit, but it can review low-risk cases on quiet days. State whether an absolute risk floor is also required and evaluate that policy separately.",
      "Một ngưỡng cố định không bảo đảm lúc nào cũng đúng hai hồ sơ, vì thành phần người vay thay đổi theo ngày. Lấy hai hồ sơ có điểm cao nhất mỗi ngày sẽ không vượt sức xử lý, nhưng hôm ít rủi ro vẫn có thể phải xem hồ sơ điểm thấp. Nêu rõ có cần mức rủi ro tối thiểu không và kiểm định quy tắc đó riêng.",
    ),
    exercise: p(
      "Keep the same validation rows. If the review limit rises to three, which of the two thresholds catches more actual misses without exceeding the limit?",
      "Giữ nguyên bốn hồ sơ kiểm định. Nếu đội xem được tối đa ba hồ sơ, ngưỡng nào trong hai ngưỡng phát hiện nhiều ca trễ hơn mà không vượt sức xử lý?",
    ),
    answer: p(
      "Use 0.55 in this comparison: it flags A, B and C, catching A and C. The 0.70 rule catches only A. Verify workload on a later sample.",
      "Trong hai phương án, chọn 0,55: rà soát A, B và C, phát hiện đúng A và C. Ngưỡng 0,70 chỉ phát hiện A. Kiểm tra lại khối lượng hồ sơ ở đợt sau.",
    ),
    choices: [
      p(
        "0.55: three alerts and two actual misses caught.",
        "0,55: ba cảnh báo, phát hiện hai ca trễ.",
      ),
      p(
        "0.70: two alerts and two actual misses caught.",
        "0,70: hai cảnh báo, phát hiện hai ca trễ.",
      ),
      p(
        "Neither: both thresholds select all four rows.",
        "Không ngưỡng nào: cả hai đều chọn bốn hồ sơ.",
      ),
    ],
    worksheet: {
      title: p(
        "Write a threshold and workload check",
        "Viết phép kiểm tra ngưỡng và số hồ sơ cần xem",
      ),
      setup: p(
        "Validation predictions (probability, observed miss): (0.82,1), (0.60,0), (0.60,1), (0.30,0), (0.10,1). Include equality in the flag. Compare 0.60 with 0.70 for capacity two.",
        "Tập kiểm định có các cặp (xác suất, trễ thực tế): (0,82;1), (0,60;0), (0,60;1), (0,30;0), (0,10;1). Hồ sơ bằng ngưỡng cũng được chọn. So 0,60 với 0,70 khi chỉ xem được hai hồ sơ.",
      ),
      tasks: [
        p(
          "Write Python to count alerts, true positives and false negatives for each threshold. Report a result when there are zero alerts.",
          "Viết Python đếm cảnh báo, cảnh báo đúng và ca bị bỏ sót ở mỗi ngưỡng. Xử lý trường hợp không có cảnh báo.",
        ),
        p(
          "Explain why a probability estimate and a daily workload policy are not the same artifact.",
          "Giải thích vì sao ước tính xác suất và quy tắc phân công rà soát theo ngày không phải là một.",
        ),
      ],
      checks: [
        p(
          "At 0.60: 3/2/1. At 0.70: 1/1/2 (alerts / true positives / false negatives). Only 0.70 fits two. Precision is undefined when no rows are flagged.",
          "Ở 0,60: 3/2/1. Ở 0,70: 1/1/2 (cảnh báo / đúng / bỏ sót). Chỉ 0,70 không vượt giới hạn hai. Precision không xác định khi không có cảnh báo.",
        ),
      ],
    },
    source: [
      "scikit-learn: probability calibration",
      "https://scikit-learn.org/stable/modules/calibration.html",
      p(
        "Compare a reliability diagram with a confusion matrix; they check different questions.",
        "So biểu đồ độ tin cậy xác suất với ma trận nhầm lẫn: hai cách kiểm tra trả lời hai câu hỏi khác nhau.",
      ),
    ],
  },
  neighbors: {
    concept: "metric",
    title: p(
      "Trace nearest neighbors before and after changing scale",
      "Tìm láng giềng gần nhất trước và sau khi đổi thang đo",
    ),
    problem: p(
      "A lender wants to compare a new loan to earlier loans with known outcomes. Take balance in million VND and days overdue on a previous obligation as two inputs. The new case is (1,000 million VND, 2 days). In raw Euclidean distance, a difference of 100 million counts as 100 on the first axis, while a difference of one day contributes only 1. That comparison assumes numerical units have comparable meaning. They do not in this case.",
      "Bên cho vay muốn đối chiếu hồ sơ mới với hồ sơ cũ đã biết kết quả. Hai biến là dư nợ (triệu đồng) và số ngày trễ của khoản phải trả trước đây. Hồ sơ mới có dư nợ 1.000 triệu và trễ 2 ngày. Nếu dùng khoảng cách Euclid trực tiếp, chênh 100 triệu được tính là 100 trên trục thứ nhất, còn chênh một ngày chỉ là 1 trên trục thứ hai. Cách tính đó mặc nhiên cho rằng một đơn vị trên hai trục có ý nghĩa ngang nhau. Ví dụ này không thỏa điều kiện đó.",
    ),
    table: {
      headers: [
        p("Loan", "Hồ sơ"),
        p("Balance (million VND)", "Dư nợ (triệu đồng)"),
        p("Days overdue", "Số ngày trễ"),
        p("Class", "Nhãn"),
      ],
      rows: [
        ["A", "1100", "2", "1"],
        ["B", "1010", "6", "0"],
        ["C", "900", "3", "1"],
      ],
    },
    steps: [
      p(
        "Compare squared distances; taking a square root would not change their order. For A, B and C, raw squared distances are 10,000; 116; and 10,001. The nearest row is B, so a single-neighbor rule predicts class 0.",
        "So khoảng cách bình phương; lấy thêm căn bậc hai không đổi thứ tự. A, B và C có khoảng cách bình phương lần lượt 10.000; 116; 10.001. B ở gần nhất, nên nếu chỉ lấy một láng giềng thì dự báo nhãn 0.",
      ),
      p(
        "Now suppose a 100-million balance difference and a 1-day difference are used as reference increments. Divide the balance difference by 100; keep the days difference in days. The resulting squared distances are 1; 16.01; and 2. A is now nearest and the one-neighbor prediction flips to 1. The loans themselves have not changed. The method now gives more relative weight to time overdue.",
        "Giả sử chọn 100 triệu và một ngày làm hai mốc chia. Chia chênh lệch dư nợ cho 100, còn chênh số ngày giữ nguyên. Khoảng cách bình phương lần lượt là 1; 16,01; 2. A giờ ở gần nhất và dự báo đổi sang nhãn 1. Các hồ sơ không đổi; cách đo mới coi chênh lệch ngày trễ quan trọng hơn tương đối.",
      ),
      p(
        "When a scaler learns means and spreads, fit it on the training loans only and transform both training and new loans with those same values. Then select k on validation. With k=3 on these rows, an unweighted vote gives class 1 (two votes versus one). Different weights can give different answers; decide how to handle a duplicate with distance zero before using inverse distances.",
        "Nếu bộ đổi thang phải ước lượng trung bình và độ phân tán, chỉ ước lượng trên tập huấn luyện, rồi dùng đúng các giá trị đó để biến đổi cả hồ sơ cũ lẫn hồ sơ mới. Chọn k trên tập kiểm định. Với k=3 trong bảng và mỗi phiếu có trọng số như nhau, nhãn 1 thắng hai phiếu so với một. Đổi trọng số có thể đổi dự báo. Nếu lấy nghịch đảo khoảng cách, phải quy định xử lý hồ sơ trùng có khoảng cách bằng 0.",
      ),
    ],
    boundary: p(
      "Choosing reference scales is a modeling decision, not a clerical step. A categorical district code should not enter as a continuous number just because it consists of digits. Report the feature units, scale definitions, distance, k and tie rule so someone else can reproduce the prediction.",
      "Chọn mốc đổi thang là một phần của mô hình, không phải việc trình bày. Mã quận không nên được coi là số đo liên tục chỉ vì nó viết bằng chữ số. Ghi lại đơn vị, cách đổi thang, công thức khoảng cách, k và quy tắc xử lý hòa để người khác tính lại được.",
    ),
    exercise: p(
      "Use the same inputs and scales, but assign C class 0. What do the scaled 1-neighbor prediction and unweighted 3-neighbor prediction become?",
      "Giữ số liệu và mốc chia như cũ, nhưng đổi nhãn C thành 0. Sau khi đổi thang, dự báo của 1 láng giềng và dự báo theo đa số của 3 láng giềng lần lượt là gì?",
    ),
    answer: p(
      "1-neighbor still predicts 1 because A is nearest. The 3-neighbor vote now predicts 0 because B and C vote 0. The distances did not move when C's label changed.",
      "Với 1 láng giềng vẫn dự báo 1 vì A gần nhất. Với 3 láng giềng dự báo 0 vì B và C cùng bỏ phiếu 0. Đổi nhãn C không làm đổi khoảng cách.",
    ),
    choices: [
      p("1-neighbor: 1; 3-neighbor: 0.", "1 láng giềng: 1; 3 láng giềng: 0."),
      p("1-neighbor: 0; 3-neighbor: 1.", "1 láng giềng: 0; 3 láng giềng: 1."),
      p("Both are 1 after scaling.", "Sau đổi thang, cả hai dự báo 1."),
    ],
    worksheet: {
      title: p(
        "Audit a nearest-neighbor decision",
        "Đối chiếu một quyết định theo láng giềng gần nhất",
      ),
      setup: p(
        "New loan (1,000 million VND, 2 days). Training rows (balance, days, class): A (1,200, 2, 1), B (1,030, 6, 0), C (1,000, 5, 0). Compare raw distances and scales (100 million, 1 day).",
        "Hồ sơ mới (1.000 triệu đồng, 2 ngày). Tập huấn luyện theo thứ tự (dư nợ, số ngày trễ, nhãn): A (1.200; 2; 1), B (1.030; 6; 0), C (1.000; 5; 0). So khoảng cách gốc với khoảng cách dùng mốc 100 triệu và 1 ngày.",
      ),
      tasks: [
        p(
          "Write Python to rank the row IDs by squared distance in both systems. Use IDs to break any tie.",
          "Viết Python xếp thứ tự mã hồ sơ theo khoảng cách bình phương ở hai cách đo. Nếu bằng điểm, xếp theo mã.",
        ),
        p(
          "Compare predictions at k=1 and k=3 after scaling. State why the tests must not choose the scale.",
          "So dự báo sau đổi thang với k=1 và k=3. Nêu vì sao không được dùng tập kiểm tra để chọn mốc chia.",
        ),
      ],
      checks: [
        p(
          "Raw distances: C (9), B (916), A (40,000). Scaled: A (4), C (9), B (16.09). Scaled k=1 gives 1; k=3 gives 0.",
          "Khoảng cách gốc: C (9), B (916), A (40.000). Sau đổi thang: A (4), C (9), B (16,09). Với k=1 dự báo 1; k=3 dự báo 0.",
        ),
      ],
    },
  },
} satisfies Record<string, TeachingUnit>;
