import { t, topic, type Section } from "./types";

export const validation: readonly Section[] = [
  {
    key: "generalization",
    question: t(
      "Find out whether the method works on records it has not seen",
      "Kiểm tra phương pháp trên những bản ghi mô hình chưa từng thấy",
    ),
    opening: t(
      "Training error reports how closely a fitted model follows the data it learned from. Generalization is its ability to maintain useful performance on new records. It is not measured by making the training score as good as possible. The evaluation must reflect what will be new in use: future dates, new customers or sites, or both. The evidence is weaker if related records or transformations estimated from the full dataset cross that boundary.",
      "Sai số huấn luyện cho biết mô hình khớp thế nào với dữ liệu đã học. Khả năng khái quát hóa là khả năng duy trì chất lượng hữu ích trên dữ liệu mới, không phải đạt điểm thật cao trên tập huấn luyện. Phép đánh giá cần phản ánh điều gì sẽ mới khi vận hành: ngày sau, khách hàng hoặc địa điểm mới, hay cả hai. Bằng chứng yếu đi nếu bản ghi liên quan hoặc phép biến đổi học từ toàn bộ dữ liệu vượt qua ranh giới này.",
    ),
    sequence: t(
      "Choose a split that matches future use, then compare training and validation errors. Learning curves ask whether more training examples help. Regularization asks whether constraining flexibility helps. These are two different interventions: a curve from one should not be interpreted as a test of the other.",
      "Chọn cách chia dữ liệu phù hợp với cách sử dụng tương lai, rồi so sai số huấn luyện và xác thực. Đường học hỏi liệu thêm quan sát huấn luyện có giúp ích không. Điều chuẩn hỏi liệu giới hạn độ linh hoạt của mô hình có giúp ích không. Hai tác động khác nhau, không nên dùng đường của cách thứ nhất làm bằng chứng cho cách thứ hai.",
    ),
    workshop: t(
      "Compare a simple baseline and a Weka tree on the same later cohort. Fit the complete pipeline on earlier data, decide which candidate to carry forward on validation, and leave a fresh test unopened until that decision is final.",
      "So quy tắc mốc đơn giản với cây Weka trên cùng nhóm dữ liệu kỳ sau. Học toàn bộ quy trình bằng dữ liệu trước đó, dùng tập xác thực để chọn phương án và giữ nguyên tập kiểm định mới cho đến khi chốt lựa chọn.",
    ),
    review: t(
      "Diagnose train–validation gaps, explain why the split matches use, and distinguish a learning curve from a complexity comparison. Say which data each step is allowed to see.",
      "Chẩn đoán chênh lệch sai số, giải thích vì sao cách chia phù hợp với lúc dùng, phân biệt đường học với phép so độ phức tạp và nêu dữ liệu mỗi bước được phép xem.",
    ),
    topics: [
      topic(
        "errors",
        t(
          "Use two errors and a baseline to diagnose fit",
          "Chẩn đoán độ khớp bằng hai sai số và một quy tắc mốc",
        ),
        t(
          "If training and validation loss are both high relative to a meaningful baseline, the model may be too constrained, the features may be weak, or the task may be noisy. If training loss is low but validation loss is high, the model may have adapted to details that do not transfer. This gap is a diagnostic rather than proof of overfitting: compare cohorts and check label quality and split design before changing the model. Always put losses on the same scale, not raw counts from different sample sizes.",
          "Nếu sai số trên cả hai tập đều cao so với quy tắc mốc có ý nghĩa, mô hình có thể bị giới hạn quá mạnh, biến đầu vào yếu hoặc bài toán có nhiều nhiễu. Nếu học rất khớp nhưng xác thực sai nhiều, mô hình có thể đã bám những chi tiết không lặp lại. Chênh lệch chỉ là dấu hiệu: hãy so các nhóm dữ liệu, kiểm tra chất lượng nhãn và cách chia trước khi sửa mô hình. Luôn đưa sai số về cùng thang đo, không so thẳng số lỗi khi số hồ sơ khác nhau.",
        ),
        t(
          "Compare candidates on the same validation rows and use a later test only after choosing the model and settings.",
          "So các phương án trên cùng bản ghi xác thực và chỉ mở tập kiểm định sau khi đã chọn mô hình và thiết lập.",
        ),
        t(
          "When case mix changes between periods, report performance by comparable groups to distinguish a population change from a fitting problem.",
          "Nếu cơ cấu hồ sơ thay đổi giữa các kỳ, báo chất lượng theo các nhóm so được để phân biệt thay đổi đối tượng với vấn đề độ khớp.",
        ),
      ),
      topic(
        "split",
        t(
          "Make the split imitate the intended deployment",
          "Chia dữ liệu sao cho giống điều kiện triển khai",
        ),
        t(
          "Random rows can be a reasonable split when rows are independent and future use resembles that sample. Repeated observations from one client require group-aware splitting if the intended test is for new clients. Prediction of later periods needs chronological validation with eligible inputs and mature outcomes. Sample after those rules are defined. Transformations, feature selection and tuning belong inside the training or validation workflow; the final test is for an estimate after choices are fixed.",
          "Chia ngẫu nhiên theo dòng có thể phù hợp nếu các dòng độc lập và lúc dùng tương tự mẫu. Nếu một khách có nhiều bản ghi và mục tiêu là dự báo cho khách mới, cần chia theo khách. Dự báo kỳ sau cần xác thực theo thời gian, dùng đúng đầu vào đã có và kết quả đã quan sát đủ thời hạn. Chỉ lấy mẫu sau khi chốt các quy tắc đó. Phép biến đổi, chọn biến và tinh chỉnh thuộc quy trình huấn luyện hoặc xác thực; tập kiểm định cuối chỉ dùng để ước lượng sau khi chốt lựa chọn.",
        ),
        t(
          "Record split boundaries, shared entities and the outcome window. With rolling validation, train only on periods available before each validation block.",
          "Ghi mốc chia, đối tượng xuất hiện lặp và thời hạn quan sát kết quả. Khi xác thực cuốn chiếu, chỉ huấn luyện trên dữ liệu có trước từng kỳ xác thực.",
        ),
        t(
          "Finding a record in an earlier source file is not enough if its outcome was only known after the training cutoff.",
          "Bản ghi có mặt trong tệp cũ vẫn chưa đủ nếu kết quả của nó chỉ được biết sau mốc huấn luyện.",
        ),
      ),
      topic(
        "curve",
        t(
          "Read a learning curve at comparable training sizes",
          "Đọc đường học theo kích thước tập huấn luyện",
        ),
        t(
          "A learning curve holds the method broadly fixed and varies the amount of training data. Plot training and validation loss against training size using the same loss units. With very few examples, a flexible model may fit training records easily. As training size grows, validation loss can fall even while training loss rises. The pattern suggests whether collecting more comparable data is promising; a flat line may instead motivate a feature or model change. Averaging across suitable splits can separate a stable pattern from one lucky sample.",
          "Đường học giữ phương pháp tương đối cố định rồi thay đổi lượng dữ liệu huấn luyện. Vẽ sai số huấn luyện và xác thực theo kích thước mẫu, cùng đơn vị sai số. Với ít ví dụ, mô hình linh hoạt có thể học khớp tập huấn luyện rất dễ. Khi thêm dữ liệu, sai số xác thực có thể giảm dù sai số huấn luyện tăng. Hình dạng đường gợi ý có nên thu thêm dữ liệu tương tự không; đường gần như phẳng có thể gợi ý cần đổi biến hoặc đổi mô hình. Lấy trung bình qua các lượt chia phù hợp giúp phân biệt xu hướng ổn định với một lần chia may mắn.",
        ),
        t(
          "Check what differs besides sample size. For a dated learning curve, extending the window can also change the mixture of seasons or customer types.",
          "Kiểm tra ngoài cỡ mẫu còn yếu tố nào thay đổi. Với dữ liệu theo thời gian, kéo dài cửa sổ có thể làm đổi tỷ lệ các mùa hoặc nhóm khách.",
        ),
        t(
          "The observed trend does not guarantee future improvement. Compare against a simple baseline at the same dates and units.",
          "Xu hướng đã thấy không bảo đảm sẽ tiếp tục cải thiện. So với quy tắc mốc đơn giản trên cùng kỳ và cùng đơn vị.",
        ),
      ),
      topic(
        "regularize",
        t(
          "Control complexity and verify the trade-off",
          "Giới hạn độ phức tạp rồi kiểm chứng sự đánh đổi",
        ),
        t(
          "Regularization reduces the effective flexibility of a model. A larger minimum leaf size prevents a decision tree from writing a rule for very few records. Coefficient penalties discourage certain fitted weights. Such constraints can reduce sensitivity to noise, but a constraint that is too strong may erase a useful pattern. Compare model settings on identical validation cases, and check important subgroups as well as aggregate error. One additional percentage point in total error can conceal a much larger change for a small group.",
          "Điều chuẩn làm giảm độ linh hoạt thực tế của mô hình. Yêu cầu mỗi lá của cây có nhiều bản ghi hơn sẽ ngăn cây tạo quy tắc riêng cho vài hồ sơ. Mức phạt hệ số hạn chế một số trọng số khi học. Những ràng buộc này làm mô hình bớt nhạy với nhiễu, nhưng ràng buộc quá mạnh có thể xóa mẫu hữu ích. So các mức thiết lập trên cùng hồ sơ xác thực và kiểm tra nhóm quan trọng bên cạnh sai số chung. Một điểm phần trăm chênh lệch tổng có thể che thay đổi lớn hơn nhiều ở nhóm nhỏ.",
        ),
        t(
          "Hold the preprocessing and validation population fixed while you change complexity. State what would prevent the best average setting from being acceptable.",
          "Giữ nguyên bước chuẩn bị và nhóm xác thực khi đổi độ phức tạp. Nêu điều kiện có thể khiến mức tốt nhất về trung bình vẫn không chấp nhận được.",
        ),
        t(
          "Select with validation, not by moving to the setting that happens to look best on the final test.",
          "Chọn bằng tập xác thực, không chuyển sang mức tình cờ có kết quả tốt nhất trên tập kiểm định cuối.",
        ),
      ),
    ],
  },
  {
    key: "evaluation",
    question: t(
      "Evaluate the model and the decision it feeds",
      "Đánh giá mô hình và quyết định sử dụng đầu ra mô hình",
    ),
    opening: t(
      "An evaluation describes the task, comparisons and costs before declaring a winner. A model may output a score, a label or a number. A threshold converts some scores into actions; a classification table describes their outcomes. A regression loss describes the size of numeric errors and a residual plot reveals how those errors vary. Begin with the type of output, then pick evidence that reflects the intended use.",
      "Một đánh giá cần mô tả bài toán, cách so và chi phí trước khi kết luận phương án nào tốt hơn. Mô hình có thể cho điểm, nhãn hoặc giá trị số. Ngưỡng chuyển một số điểm thành hành động; ma trận nhầm lẫn ghi nhận kết quả của các quyết định đó. Hàm mất mát hồi quy cho biết độ lớn sai số số học, còn đồ thị phần dư cho thấy sai số thay đổi ở đâu. Bắt đầu từ dạng đầu ra rồi chọn bằng chứng phù hợp với cách dùng.",
    ),
    sequence: t(
      "Start by separating the score from the policy and from the eventual outcome. Next learn the confusion matrix and how a threshold changes workload. Then read numeric residuals and finish by comparing candidates on the same cases. Throughout, distinguish validation for selection from testing for a final estimate.",
      "Trước hết tách điểm dự báo khỏi quy tắc hành động và khỏi kết quả xảy ra sau đó. Tiếp theo học ma trận nhầm lẫn và cách ngưỡng làm đổi số hồ sơ cần xử lý. Sau đó đọc phần dư của dự báo số và kết thúc bằng phép so trên cùng hồ sơ. Xuyên suốt phần này, phân biệt xác thực để chọn với kiểm định để ước lượng chất lượng cuối.",
    ),
    workshop: t(
      "Use a spreadsheet to compare thresholds at a fixed review capacity. Show missed cases and extra reviews explicitly, then apply the chosen rule to a later batch without tuning on it. A lower average loss does not justify ignoring a capacity failure.",
      "Dùng bảng tính để so các ngưỡng với giới hạn rà soát cố định. Ghi rõ ca bỏ sót và lượt rà soát thừa, rồi áp dụng ngưỡng đã chọn cho lô sau mà không chỉnh lại. Sai số trung bình thấp hơn không phải lý do bỏ qua việc vượt khả năng xử lý.",
    ),
    review: t(
      "Reconstruct counts from the two denominators, interpret error costs and residuals, and explain which cases make a model comparison fair.",
      "Dựng lại số đếm từ các mẫu số, giải thích chi phí lỗi và phần dư, rồi nêu những hồ sơ nào cần được dùng chung để so mô hình công bằng.",
    ),
    topics: [
      topic(
        "matrix",
        t(
          "Start with counts and label the positive class",
          "Bắt đầu từ số đếm và ghi rõ lớp dương",
        ),
        t(
          "The confusion matrix cross-tabulates the actual class and the predicted decision. Define the positive class first: it could be a detected fault or a case that should be reviewed, not necessarily a good outcome. Precision divides true positives by all alerts and reflects the burden of false alerts. Recall divides true positives by all actual positives and reflects missed cases. Accuracy mixes both correct cells and can look high when positives are rare. If a denominator is zero, the corresponding rate is undefined, not zero.",
          "Ma trận nhầm lẫn lập bảng chéo giữa lớp thực tế và quyết định dự báo. Định nghĩa lớp dương trước: đó có thể là lỗi cần phát hiện hoặc hồ sơ cần xem, không nhất thiết là kết quả tốt. Precision lấy số ca phát hiện đúng chia tổng cảnh báo, phản ánh gánh nặng báo nhầm. Recall lấy số ca phát hiện đúng chia tổng số ca dương thật, phản ánh mức bỏ sót. Accuracy gộp hai ô dự báo đúng và có thể cao khi lớp dương hiếm. Nếu mẫu số bằng 0, tỷ lệ tương ứng không xác định, không phải 0.",
        ),
        t(
          "Reconcile all four cells to eligible cases, and attach denominators to any displayed rate.",
          "Đối chiếu tổng bốn ô với số hồ sơ đủ điều kiện và ghi mẫu số cạnh mỗi tỷ lệ.",
        ),
        t(
          "Read axis labels rather than memorizing the position of cells; software can transpose the matrix.",
          "Đọc nhãn trục thay vì học thuộc vị trí ô, vì phần mềm có thể đảo hàng và cột.",
        ),
      ),
      topic(
        "threshold",
        t(
          "Turn scores into an explicit capacity-aware policy",
          "Chuyển điểm thành quy tắc có tính đến khả năng xử lý",
        ),
        t(
          "A score lets you rank records; a threshold decides which scores trigger action. Lowering the threshold normally adds alerts for fixed scores and may catch more actual positives, at the expense of reviewing more cases. Compare candidates using the same outcomes and a clear rule for equality and ties. A cost formula counts false positives and false negatives in declared units. It does not replace a hard capacity constraint: a policy with lower calculated cost can be impossible to execute.",
          "Điểm giúp xếp thứ tự hồ sơ; ngưỡng quy định điểm nào dẫn đến hành động. Với cùng bộ điểm, hạ ngưỡng thường làm tăng cảnh báo và có thể phát hiện thêm ca thật, nhưng cần xem thêm hồ sơ. So các ngưỡng trên cùng kết quả thực tế và quy định rõ trường hợp bằng ngưỡng hoặc bằng điểm. Công thức chi phí đếm báo nhầm và bỏ sót theo đơn vị đã công bố. Nó không thay cho giới hạn nhân lực bắt buộc: quy tắc có chi phí tính ra thấp hơn vẫn có thể không thực hiện được.",
        ),
        t(
          "Show reviews, missed cases and cost side by side, choose on validation and verify workload on the next batch.",
          "Đặt số lượt rà soát, ca bỏ sót và chi phí cạnh nhau; chọn bằng tập xác thực rồi kiểm tra tải ở lô kế tiếp.",
        ),
        t(
          "A fixed threshold can exceed the team limit when score distributions shift. A top-k policy instead fixes the queue length but needs a tie rule.",
          "Ngưỡng cố định có thể vượt khả năng xử lý khi phân bố điểm thay đổi. Chính sách lấy k hồ sơ đầu cố định độ dài danh sách, nhưng cần quy tắc xử lý đồng điểm.",
        ),
      ),
      topic(
        "regression",
        t(
          "Read residuals before relying on one average error",
          "Đọc phần dư trước khi tin vào một sai số trung bình",
        ),
        t(
          "Define a residual as observed minus predicted, and report the chosen sign convention. Positive residuals then mean underprediction. Mean residual measures signed bias, so large errors can cancel. MAE measures average error magnitude in the outcome's unit. RMSE also returns to that unit after squaring and averaging, giving more influence to large misses. Plot residuals against fitted values, time or relevant groups to check whether an apparently good average conceals systematic bias or growing spread.",
          "Định nghĩa phần dư là giá trị quan sát trừ giá trị dự báo, và ghi rõ quy ước dấu. Khi đó phần dư dương nghĩa là dự báo thấp. Trung bình phần dư đo độ lệch có dấu nên các lỗi lớn trái dấu có thể triệt tiêu. MAE đo độ lớn sai số trung bình theo đơn vị của kết quả. RMSE cũng trở về đơn vị đó sau khi bình phương, lấy trung bình rồi căn bậc hai, nhưng nhạy hơn với lỗi lớn. Vẽ phần dư theo giá trị dự báo, thời gian hoặc nhóm để xem một mức trung bình tốt có che độ lệch hệ thống hay độ phân tán tăng không.",
        ),
        t(
          "Use a horizontal reference at zero, show the units, and compare residual patterns on the same eligible rows.",
          "Dùng đường tham chiếu ngang tại 0, ghi đơn vị và so mẫu hình phần dư trên cùng các dòng đủ điều kiện.",
        ),
        t(
          "A small example demonstrates how to read the plot, not whether a pattern will recur. Report the sample size and check more relevant rows.",
          "Ví dụ nhỏ minh họa cách đọc hình, không chứng minh mẫu hình sẽ lặp lại. Ghi cỡ mẫu và kiểm tra thêm các bản ghi phù hợp.",
        ),
      ),
      topic(
        "comparison",
        t(
          "Pair errors on the same cases before averaging",
          "Đối chiếu sai số trên cùng hồ sơ trước khi lấy trung bình",
        ),
        t(
          "A fair comparison holds the cohort, eligibility, label window and metric fixed. When two models predict the same records, subtract their individual losses to see which cases drive the average difference. A single large gain can improve MAE even if many records are unchanged. Coverage matters too: excluding cases the new method cannot score changes the question. Count such cases explicitly and evaluate the fallback when it is part of the actual operating policy.",
          "Phép so công bằng giữ nguyên nhóm hồ sơ, điều kiện chọn, thời hạn quan sát nhãn và thước đo. Khi hai mô hình dự báo cùng bản ghi, lấy chênh lệch sai số ở từng dòng để biết hồ sơ nào tạo ra khác biệt trung bình. Một cải thiện lớn có thể kéo MAE xuống dù nhiều dòng không đổi. Độ bao phủ cũng quan trọng: bỏ các hồ sơ phương án mới không tạo được điểm là đổi câu hỏi. Hãy đếm riêng các hồ sơ đó và đánh giá phương án dự phòng nếu thực tế sẽ dùng.",
        ),
        t(
          "Report the size and direction of the gain, the number of paired records and any important subgroup loss.",
          "Báo hướng và độ lớn cải thiện, số hồ sơ so theo cặp và phần giảm chất lượng ở nhóm quan trọng.",
        ),
        t(
          "A result from one month estimates performance in that observed month, not a guaranteed gain on later cases.",
          "Kết quả một tháng mô tả chất lượng trong tháng đã quan sát, không bảo đảm mức cải thiện ở các kỳ sau.",
        ),
      ),
    ],
  },
];
