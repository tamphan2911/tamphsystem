import { p, type MiningMiniLab } from "./data-mining-inherited-types";

export const miningEvaluation = {
  "similarity-distance": {
    method: p(
      "Euclidean emphasizes large gaps on any one axis by squaring them; Manhattan adds absolute gaps. Choose scales to make comparisons meaningful before calculating either distance.",
      "Euclid bình phương chênh lệch nên một trục có độ lệch lớn ảnh hưởng mạnh. Manhattan cộng các độ lệch tuyệt đối. Chọn thang đo có ý nghĩa trước khi tính cả hai khoảng cách.",
    ),
    inputs: p(
      "Compare a reference (0,0) to profiles A=(3,3) and B=(5,0), on two comparable scales.",
      "So điểm gốc (0;0) với hồ sơ A=(3;3), B=(5;0), trên hai thang tương đương.",
    ),
    walkthrough: p(
      "Euclidean: A=√18≈4.24, B=5; A is nearer. Manhattan: A=6, B=5; B is nearer. A spreads the change across two features while B concentrates it in one. State the distance rule before choosing neighbors.",
      "Euclid: A=√18≈4,24, B=5, nên A gần hơn. Manhattan: A=6, B=5, nên B gần hơn. A lệch trên cả hai biến, B dồn chênh lệch vào một biến. Ghi rõ cách đo trước khi chọn láng giềng.",
    ),
    task: p(
      "A third profile C=(2,2) arrives. Compare all three under both distances. Then assess what happens if both coordinates are doubled.",
      "Thêm hồ sơ C=(2;2). So cả ba theo hai cách đo. Sau đó xét nếu nhân đôi cả hai trục.",
    ),
    solution: p(
      "C has distances √8 and 4, smallest in both. A common positive multiplier doubles every distance when it is 2 and leaves the ordering unchanged.",
      "C có khoảng cách √8 và 4, nhỏ nhất theo cả hai cách. Nhân đồng thời hai trục với 2 làm mọi khoảng cách tăng gấp đôi và không đổi thứ tự.",
    ),
  },
  "similarity-neighborhood": {
    method: p(
      "Sort the reference cases by distance, separate the vote from the distance, and specify how to handle ties. Choose k on validation against the actual costs of misses and false alerts, not by inspecting one example.",
      "Xếp hồ sơ tham chiếu theo khoảng cách, đếm phiếu riêng và quy định cách xử lý hòa. Chọn k trên tập kiểm định theo chi phí bỏ sót và cảnh báo nhầm, không chọn từ một ví dụ.",
    ),
    inputs: p(
      "Five sorted neighbors have distances 1, 2, 3, 4, 5 and labels 1, 0, 0, 0, 1. Use an unweighted vote.",
      "Năm láng giềng đã xếp có khoảng cách 1, 2, 3, 4, 5 và nhãn 1, 0, 0, 0, 1. Mỗi phiếu có trọng số bằng nhau.",
    ),
    walkthrough: p(
      "With k=1, one positive vote beats zero negative votes. For k=3 negatives win 2 to 1; for k=5 negatives win 3 to 2. More neighbors stabilize some noisy decisions but can drown a genuinely local minority. The majority fraction is not automatically a calibrated probability.",
      "Với k=1, có một phiếu dương và không phiếu âm. Với k=3, nhãn âm thắng 2–1; với k=5, nhãn âm thắng 3–2. Thêm láng giềng có thể giảm dao động nhưng làm chìm nhóm thiểu số thật sự có tính cục bộ. Tỷ lệ phiếu không tự trở thành xác suất đã hiệu chỉnh.",
    ),
    task: p(
      "For a second batch, sorted labels are 0, 1, 1, 0, 1. Write the two vote counts for k=1, 3 and 5. Explain which settings disagree.",
      "Đợt mới có nhãn đã xếp 0, 1, 1, 0, 1. Ghi hai số phiếu với k=1, 3 và 5. Giải thích cách chọn nào cho kết quả khác nhau.",
    ),
    solution: p(
      "Positive:negative votes are 0:1, 2:1 and 3:2. Only k=1 predicts 0. Use later labeled data rather than a preference for one outcome to decide k.",
      "Phiếu dương:âm là 0:1, 2:1 và 3:2. Chỉ k=1 cho nhãn 0. Dùng dữ liệu kiểm định có nhãn để chọn k, không dựa vào việc thích kết quả nào.",
    ),
  },
  "similarity-hierarchy": {
    method: p(
      "Single linkage measures the smallest distance across two clusters; complete linkage uses the largest. A dendrogram records merge heights. A cut produces different clusters when the linkage changes, even on the same original points.",
      "Liên kết đơn dùng khoảng cách nhỏ nhất giữa hai cụm; liên kết đầy đủ dùng khoảng cách lớn nhất. Cây phân cụm ghi mức khoảng cách khi gộp. Cắt cây ở cùng độ cao có thể cho cụm khác nhau khi đổi cách liên kết.",
    ),
    inputs: p(
      "Four sites lie at 0, 2, 5 and 7 km on a road. Use absolute distance and cut at height 4 km.",
      "Bốn điểm nằm ở mốc 0, 2, 5 và 7 km trên một đường. Dùng chênh lệch tuyệt đối và cắt cây ở mức 4 km.",
    ),
    walkthrough: p(
      "Both rules first make pairs {0,2} and {5,7} at height 2, regardless of which tied pair goes first. Between the pairs, the smallest gap is 5−2=3; the largest is 7−0=7. At height 4, single linkage has one cluster and complete linkage still has two.",
      "Cả hai cách trước hết tạo cặp {0;2} và {5;7} ở mức 2, không phụ thuộc cặp hòa nào làm trước. Giữa hai cặp, khoảng gần nhất là 5−2=3; xa nhất là 7−0=7. Cắt ở mức 4 thì liên kết đơn có một cụm, liên kết đầy đủ còn hai.",
    ),
    task: p(
      "Replace 5 and 7 with 6 and 8. Draw the two pairs and report their merge height under each rule. Compare a cut at 5 km.",
      "Thay 5 và 7 bằng 6 và 8. Vẽ hai cặp và ghi mức gộp của từng cách. So kết quả khi cắt ở 5 km.",
    ),
    solution: p(
      "The final heights are 6−2=4 and 8−0=8. At 5 km there is one single-linkage group and two complete-linkage groups.",
      "Mức gộp cuối là 6−2=4 và 8−0=8. Ở 5 km, liên kết đơn có một cụm và liên kết đầy đủ có hai.",
    ),
  },
  "generalization-errors": {
    method: p(
      "Training error measures fit on data used to estimate the model. Validation error measures performance on separate development rows. Compare both against a usable baseline, using the same metric and sample. Large gaps suggest instability but do not by themselves identify the cause.",
      "Sai số huấn luyện đo độ khớp với dữ liệu đã dùng để học. Sai số kiểm định đo trên phần dữ liệu phát triển giữ riêng. So cả hai với cách đối chứng dùng được, trên cùng mẫu và cùng chỉ số. Chênh lệch lớn gợi ý thiếu ổn định, chưa tự chỉ ra nguyên nhân.",
    ),
    inputs: p(
      "Two trees have (training errors out of 200, validation errors out of 100): deep (4,24) and shallow (16,13). A baseline makes 20 validation errors.",
      "Hai cây có (số lỗi huấn luyện trên 200; số lỗi kiểm định trên 100): sâu (4;24), nông (16;13). Cách đối chứng sai 20 trên tập kiểm định.",
    ),
    walkthrough: p(
      "Deep: 2% vs 24%, gap 22 points. Shallow: 8% vs 13%, gap 5 points and seven fewer validation mistakes than baseline. Select the shallow candidate for this metric on this split. Keep a later test unopened until choices are fixed.",
      "Cây sâu: 2% so với 24%, chênh 22 điểm. Cây nông: 8% so với 13%, chênh 5 điểm và ít hơn đối chứng bảy lỗi kiểm định. Với chỉ số và lần chia này, chọn cây nông. Không mở tập kiểm tra sau cùng khi chưa chốt.",
    ),
    task: p(
      "Another model has 36 training errors and 19 validation errors on the same splits. Compare its gap and validation score to both trees. Does the smallest gap imply the best option?",
      "Mô hình khác sai 36 ở tập huấn luyện và 19 ở tập kiểm định trên cùng lần chia. So chênh lệch và sai số kiểm định với hai cây. Chênh nhỏ nhất có nghĩa tốt nhất không?",
    ),
    solution: p(
      "18% versus 19%, gap one point, but worse validation than the shallow tree. A small gap can occur when a model performs poorly on both sets.",
      "18% so với 19%, chênh một điểm, nhưng kiểm định kém cây nông. Hai tập đều sai nhiều vẫn có thể có chênh lệch nhỏ.",
    ),
  },
  "generalization-curve": {
    method: p(
      "A learning curve changes the training size while holding model family, outcome and metric fixed. Compare training and validation loss at each size, preferably using repeated development splits. A curve over tree depths instead is a complexity curve.",
      "Đường học thay đổi cỡ tập huấn luyện, còn họ mô hình, nhãn và chỉ số giữ nguyên. So sai số huấn luyện và kiểm định ở từng cỡ mẫu, tốt nhất qua nhiều lần chia. Nếu trục ngang là độ sâu cây thì đó là đường độ phức tạp.",
    ),
    inputs: p(
      "At 50, 100 and 200 training orders, average (training MAE, validation MAE) in minutes is (2,12), (3,9), and (4,7).",
      "Khi dùng 50, 100 và 200 đơn huấn luyện, cặp (MAE huấn luyện; MAE kiểm định) tính bằng phút là (2;12), (3;9) và (4;7).",
    ),
    walkthrough: p(
      "Use an XY chart with training count on x. Draw two loss series on the same minute scale. The gaps narrow from 10 to 6 to 3. Validation improves by 5 minutes while training loss rises. More data looks promising in this range, but the three means do not prove improvement indefinitely.",
      "Vẽ biểu đồ XY với số đơn huấn luyện trên trục ngang, hai dãy sai số dùng cùng đơn vị phút. Chênh lệch thu hẹp từ 10 xuống 6 rồi 3 phút. Kiểm định giảm 5 phút dù huấn luyện tăng. Thêm dữ liệu có ích trong khoảng này, chưa chứng minh sẽ tiếp tục cải thiện.",
    ),
    task: p(
      "At size 400, both MAEs are 6 and 6.8. Add this point and compare the validation gains from 50 to 100 and from 200 to 400. What should the team measure before buying more data?",
      "Tại cỡ 400, hai MAE là 6 và 6,8. Thêm điểm rồi so mức giảm kiểm định từ 50 đến 100 và từ 200 đến 400. Cần đo gì trước khi mua thêm dữ liệu?",
    ),
    solution: p(
      "The two gains are 3.0 and 0.2 minutes. Repeat on comparable splits and record spread and data acquisition cost before interpreting a 0.2-minute difference.",
      "Hai mức giảm là 3,0 và 0,2 phút. Lặp trên các lần chia tương đương, ghi độ dao động và chi phí dữ liệu trước khi diễn giải 0,2 phút.",
    ),
  },
  "generalization-regularize": {
    method: p(
      "A stronger complexity constraint can trade flexible fit for more stable predictions. Set candidate values on development splits and measure important groups separately, since small groups may lose useful splits first.",
      "Ràng buộc độ phức tạp mạnh hơn có thể giảm độ linh hoạt để dự báo ổn định hơn. Chọn các mức trên dữ liệu phát triển và đo riêng nhóm quan trọng vì nhóm ít hồ sơ có thể mất nhánh có ích trước.",
    ),
    inputs: p(
      "For minimum leaf sizes 1, 10 and 25, validation errors are 22, 15 and 16 out of 100. A subgroup of 10 contributes 5, 2 and 5 of those mistakes respectively.",
      "Với số mẫu tối thiểu mỗi lá là 1, 10 và 25, lỗi kiểm định lần lượt 22, 15 và 16 trên 100. Một nhóm nhỏ có 10 hồ sơ đóng góp lần lượt 5, 2 và 5 lỗi.",
    ),
    walkthrough: p(
      "The middle setting has 15% error and 2/10 subgroup errors. The strongest constraint is only one point worse in aggregate but has 5/10 failures in the subgroup. A simple table with raw counts shows what the aggregate hides. Choose size 10 provisionally and verify on a later cohort.",
      "Mức giữa có 15% lỗi và 2/10 lỗi ở nhóm nhỏ. Mức mạnh nhất chỉ kém một điểm toàn mẫu nhưng sai 5/10 trong nhóm nhỏ. Bảng có số đếm hiện rõ điều tỷ lệ chung che đi. Tạm chọn mức 10 rồi kiểm tra lại trên đợt sau.",
    ),
    task: p(
      "A new setting yields 14 overall errors with six in that subgroup. Compare it to size 10 if the subgroup rule allows at most three errors.",
      "Cấu hình mới có 14 lỗi chung, trong đó sáu lỗi ở nhóm nhỏ. So với mức 10 nếu quy định nhóm nhỏ chỉ được sai tối đa ba hồ sơ.",
    ),
    solution: p(
      "Reject the new setting under the stated rule; size 10 fits 2/10 while the new setting gives 6/10. Report both rows rather than presenting 14% alone.",
      "Theo quy định phải loại cấu hình mới. Mức 10 sai 2/10, mức mới sai 6/10. Báo cả hai dòng thay vì chỉ ghi 14%.",
    ),
  },
  "evaluation-matrix": {
    method: p(
      "Fix which outcome is positive. Put actual class in rows and prediction in columns, with labels on both. Precision divides by alerts; recall divides by actual positives. Use an undefined marker rather than zero when a denominator is zero.",
      "Chốt nhãn nào là dương. Đặt nhãn thật ở hàng và nhãn dự báo ở cột, ghi tên cả hai. Precision chia số cảnh báo; recall chia số ca thực sự dương. Khi mẫu số bằng 0, ghi không xác định thay vì 0.",
    ),
    inputs: p(
      "Of 40 loans, 10 actually miss a payment. A rule flags 8 loans, of which 6 missed.",
      "Trong 40 khoản vay có 10 khoản thật sự trả trễ. Quy tắc báo 8 khoản, trong đó 6 khoản trễ.",
    ),
    walkthrough: p(
      "TP=6 and FP=2 from the alert group. FN=10−6=4. There are 30 actual negatives, so TN=30−2=28. The four cells sum to 40. Precision=6/8=75%, recall=6/10=60%, accuracy=(6+28)/40=85%.",
      "Đúng dương 6, cảnh báo nhầm 2 từ nhóm báo. Bỏ sót 10−6=4. Có 30 ca thực tế âm, nên đúng âm 30−2=28. Bốn ô cộng 40. Precision=6/8=75%, recall=6/10=60%, tỷ lệ đúng=(6+28)/40=85%.",
    ),
    task: p(
      "A later rule on the same loans flags 12 and detects eight of the ten misses. Rebuild the matrix and compare precision, recall and workload.",
      "Quy tắc khác trên cùng tập báo 12 và phát hiện 8 trong 10 ca trễ. Lập lại ma trận và so precision, recall cùng số lượt xem.",
    ),
    solution: p(
      "TP=8, FP=4, FN=2, TN=26. Precision is 8/12≈66.7%, recall 80%, workload 12. Accuracy stays 34/40 despite important operational differences.",
      "Đúng dương 8, cảnh báo nhầm 4, bỏ sót 2, đúng âm 26. Precision 8/12≈66,7%, recall 80%, cần xem 12. Tỷ lệ đúng vẫn 34/40 dù cách vận hành khác rõ.",
    ),
  },
  "evaluation-regression": {
    method: p(
      "Use observed minus predicted consistently. Signed mean checks average bias, MAE checks scale of typical absolute errors, and RMSE puts more weight on large misses. Plot residuals against predictions and by date to reveal structure a single number hides.",
      "Luôn lấy quan sát trừ dự báo. Trung bình có dấu kiểm tra lệch chung, MAE cho mức sai tuyệt đối, RMSE nhấn mạnh sai lớn. Vẽ phần dư theo giá trị dự báo và theo ngày để thấy quy luật mà một số tổng hợp có thể che đi.",
    ),
    inputs: p(
      "Observed delivery times are 20, 30, 40 minutes. Predictions are 25, 30, 35.",
      "Thời gian giao thực tế là 20, 30 và 40 phút. Dự báo lần lượt 25, 30 và 35.",
    ),
    walkthrough: p(
      "Residuals are −5, 0, +5 minutes. Mean is zero, MAE=10/3≈3.33 minutes, and RMSE=√(50/3)≈4.08 minutes. The high prediction group already has positive residuals in this toy case. Inspect more rows before treating that pattern as systematic.",
      "Phần dư −5, 0, +5 phút. Trung bình 0, MAE=10/3≈3,33 phút, RMSE=√(50/3)≈4,08 phút. Ví dụ nhỏ này có phần dư dương ở mức dự báo cao. Cần thêm dòng trước khi coi đó là lệch có hệ thống.",
    ),
    task: p(
      "Add a fourth observation of 55 minutes with a prediction of 40. Update MAE and RMSE; mark the new point in a residual-versus-prediction chart.",
      "Thêm quan sát 55 phút có dự báo 40 phút. Tính lại MAE và RMSE, đánh dấu điểm mới trên biểu đồ phần dư theo dự báo.",
    ),
    solution: p(
      "The point is (40,15). MAE=(5+0+5+15)/4=6.25. RMSE=√(275/4)≈8.29 minutes. The large miss increases RMSE more than MAE.",
      "Điểm mới (40;15). MAE=(5+0+5+15)/4=6,25. RMSE=√(275/4)≈8,29 phút. Lỗi lớn kéo RMSE tăng nhiều hơn MAE.",
    ),
  },
  "evaluation-comparison": {
    method: p(
      "Write one evaluation contract: common cases, as-of cutoff, target, metric, and baseline. Compare per-row losses on the matched cases. Show eligible and covered counts when a model cannot score everyone.",
      "Viết chung một quy ước đánh giá: cùng hồ sơ, mốc dữ liệu, nhãn, chỉ số và đối chứng. So sai số từng dòng trên các hồ sơ khớp. Báo cả số đủ điều kiện lẫn số có dự báo nếu mô hình không chấm được hết.",
    ),
    inputs: p(
      "On the same six orders, model A has minute absolute errors 3, 4, 5, 4, 6, 2 and baseline B has 4, 3, 5, 8, 6, 4.",
      "Trên cùng sáu đơn, sai số tuyệt đối tính bằng phút của A là 3, 4, 5, 4, 6, 2; của đối chứng B là 4, 3, 5, 8, 6, 4.",
    ),
    walkthrough: p(
      "A totals 24 minutes, B totals 30, so MAEs are 4 and 5 minutes. A wins three rows, loses one and ties twice. Report the one-minute mean gain together with six evaluation rows; do not infer an exact gain on another month.",
      "A có tổng 24 phút, B có 30 nên MAE là 4 và 5 phút. A tốt hơn ở ba dòng, kém một và hòa hai. Báo mức giảm trung bình một phút kèm cỡ mẫu sáu đơn; không suy ra tháng sau cũng giảm đúng một phút.",
    ),
    task: p(
      "Suppose A could not score the sixth order. Compare on five shared rows, then compute the full-cohort MAE of A with B as fallback on that row.",
      "Giả sử A không chấm được đơn thứ sáu. So trên năm đơn chung, rồi tính MAE của quy tắc dùng A và lấy B thay cho dòng đó.",
    ),
    solution: p(
      "On the first five, A=22/5=4.4 and B=26/5=5.2. Coverage is 5/6. Fallback adds B's sixth error of 4 to A's 22, giving 26/6≈4.33 on all six.",
      "Trên năm đơn đầu, A=22/5=4,4 và B=26/5=5,2. Độ bao phủ 5/6. Dùng lỗi thứ sáu của B là 4 cộng vào 22 của A được 26/6≈4,33 trên cả sáu.",
    ),
  },
} satisfies Record<string, MiningMiniLab>;
