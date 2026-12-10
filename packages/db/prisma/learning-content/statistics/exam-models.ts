import { examUnit } from "./exam-material";

export const modelExamMaterial = {
  "inference-for-numerical-data": examUnit(
    [
      [
        "From 12 independent, approximately normal fill weights, an analyst estimates the standard deviation from the sample.|Từ 12 khối lượng rót độc lập, gần chuẩn, nhà phân tích ước tính độ lệch chuẩn bằng dữ liệu mẫu.",
        "Use a Student t reference with 11 degrees of freedom for inference about the mean.|Dùng phân phối t Student với 11 bậc tự do để suy luận về trung bình.",
      ],
      [
        "For a sample of 25 independent observations, the sample standard deviation is 10 minutes.|Mẫu có 25 quan sát độc lập và độ lệch chuẩn mẫu bằng 10 phút.",
        "The estimated standard error of the sample mean is two minutes.|Sai số chuẩn ước tính của trung bình mẫu bằng hai phút.",
      ],
      [
        "The same ten participants perform two tasks on different days, giving two scores for each person.|Cùng mười người làm hai bài vào hai ngày khác nhau, mỗi người có hai điểm.",
        "Analyze ten within-person differences, not 20 independent scores.|Phân tích mười chênh lệch theo người, không coi là 20 điểm độc lập.",
      ],
      [
        "An independent sample of 20 buses and a separate sample of 30 trains give two average trip times.|Mẫu độc lập gồm 20 chuyến xe buýt và một mẫu riêng gồm 30 chuyến tàu cho hai thời gian trung bình.",
        "Combine separate estimated variances of the sample means to estimate the variance of their difference.|Cộng hai phương sai ước tính của trung bình mẫu để ước tính phương sai của hiệu.",
      ],
      [
        "Two independent groups have different anticipated variability, and software offers Welch and variance-pooled t tests.|Hai nhóm độc lập có độ biến động dự kiến khác nhau; phần mềm có kiểm định t Welch và t gộp phương sai.",
        "Welch's method avoids assuming equal group variances.|Phương pháp Welch không cần giả định phương sai hai nhóm bằng nhau.",
      ],
      [
        "Two independent groups aim to detect an effect of three units. The anticipated spread is increased while design, significance and sample sizes stay fixed.|Hai nhóm độc lập cần phát hiện chênh lệch ba đơn vị. Độ phân tán dự kiến tăng trong khi thiết kế, mức ý nghĩa và cỡ mẫu giữ nguyên.",
        "Under the usual planning model, larger spread reduces power for that effect.|Theo mô hình lập kế hoạch thông thường, độ phân tán lớn hơn làm giảm lực kiểm định với mức chênh lệch đó.",
      ],
      [
        "One-way ANOVA compares four group means using 36 observations in total.|ANOVA một yếu tố so bốn trung bình nhóm với tổng cộng 36 quan sát.",
        "The between-group and residual degrees of freedom are 3 and 32.|Bậc tự do giữa nhóm và phần dư là 3 và 32.",
      ],
      [
        "An ANOVA table gives a group mean square of 18 and residual mean square of six.|Bảng ANOVA cho trung bình bình phương giữa nhóm là 18 và trung bình bình phương phần dư là sáu.",
        "The F statistic is three.|Thống kê F bằng ba.",
      ],
      [
        "An ANOVA comparing three work schedules has a small upper-tail p-value, with assumptions appropriate to the design.|ANOVA so ba lịch làm việc cho giá trị p đuôi phải nhỏ, các giả định phù hợp với thiết kế.",
        "There is evidence that not all three population means are equal.|Có bằng chứng không phải cả ba trung bình tổng thể đều bằng nhau.",
      ],
      [
        "A researcher plans all pairwise comparisons among five group means at family level 0.05.|Nhà nghiên cứu dự định so mọi cặp trong năm trung bình nhóm với mức chung 0,05.",
        "There are ten pairs, so the Bonferroni threshold per test is 0.005.|Có mười cặp nên ngưỡng Bonferroni mỗi phép là 0,005.",
      ],
    ],
    [
      [
        "Spread of a mean estimated from independent observations with unknown population SD.|Độ phân tán ước tính của trung bình từ các quan sát độc lập khi chưa biết độ lệch chuẩn tổng thể.",
        "Sample SD divided by the square root of n|Độ lệch chuẩn mẫu chia căn bậc hai của n",
      ],
      [
        "Matched numerical measurements reduced to one signed difference per unit.|Hai số đo định lượng ghép đôi được rút thành một hiệu có dấu cho mỗi đơn vị.",
        "Paired t method|Phương pháp t ghép cặp",
      ],
      [
        "Independent-group means compared without assuming equal variances.|So các trung bình nhóm độc lập mà không giả định phương sai bằng nhau.",
        "Welch t method|Phương pháp t Welch",
      ],
      [
        "Chance of rejecting a false null at a fixed alternative effect.|Xác suất bác bỏ H₀ sai tại một mức hiệu ứng xác định.",
        "Power at that effect|Lực kiểm định tại mức hiệu ứng đó",
      ],
      [
        "The denominator of the classic one-way F statistic.|Mẫu số của thống kê F một yếu tố cổ điển.",
        "Residual mean square|Trung bình bình phương phần dư",
      ],
      [
        "A family-level cutoff divided by the number of planned comparisons.|Lấy ngưỡng chung chia cho số phép so sánh đã định.",
        "Bonferroni correction|Điều chỉnh Bonferroni",
      ],
    ],
    [
      [
        "Ten before scores and ten after scores come from the same people but are analyzed as unrelated.|Mười điểm trước và mười điểm sau thuộc cùng người nhưng được phân tích như không liên quan.",
        "Form one signed difference per person and check its distribution.|Tính một hiệu có dấu cho mỗi người và kiểm tra phân phối các hiệu.",
      ],
      [
        "A study reports 80% power even though it does not identify a target mean difference.|Nghiên cứu báo lực 80% dù chưa xác định chênh lệch trung bình cần phát hiện.",
        "Prespecify a meaningful difference, assumed spreads and the decision rule.|Xác định trước mức chênh lệch có ích, độ phân tán giả định và quy tắc quyết định.",
      ],
      [
        "One teacher runs all sessions in one treatment arm, but the analysis treats scores as if unrelated within classrooms.|Một giáo viên dạy tất cả các buổi của một nhóm thử nghiệm, nhưng phân tích coi điểm trong mỗi lớp là độc lập.",
        "Check the assignment and clustering before trusting the student-level standard errors.|Kiểm tra cách phân công và cấu trúc cụm trước khi dùng sai số chuẩn ở cấp học viên.",
      ],
      [
        "An ANOVA table uses the total degrees of freedom as the F denominator reference.|Bảng ANOVA dùng bậc tự do toàn bộ làm bậc tự do ở mẫu số F.",
        "Use n minus the number of fitted group means for the denominator.|Dùng n trừ số trung bình nhóm được ước lượng làm bậc tự do mẫu số.",
      ],
      [
        "Three residual spreads are very different and the group sample sizes are unequal.|Độ phân tán phần dư khác rõ giữa ba nhóm và cỡ mẫu không bằng nhau.",
        "Reconsider the common-variance ANOVA and assess a suitable unequal-variance method.|Xem lại ANOVA phương sai chung và cân nhắc phương pháp phù hợp khi phương sai khác nhau.",
      ],
      [
        "An analyst makes every pairwise test at 0.05 after a global ANOVA rejection.|Nhà phân tích kiểm định mọi cặp ở mức 0,05 sau khi ANOVA chung bác bỏ H₀.",
        "Use a comparison method that controls the family error for the claims being made.|Dùng phương pháp so sánh kiểm soát mức sai lầm chung cho các kết luận đưa ra.",
      ],
    ],
  ),
  "simple-linear-regression": examUnit(
    [
      [
        "For a measured load, an energy model predicts 21 kWh and the observed use is 18 kWh.|Tại một mức tải đã đo, mô hình dự đoán 21 kWh còn điện năng quan sát là 18 kWh.",
        "The residual is −3 kWh, so the prediction was too high.|Phần dư là −3 kWh, nghĩa là dự đoán cao hơn thực tế.",
      ],
      [
        "Both numerical variables vary. Their roles are reversed from outcome to predictor and back.|Cả hai biến định lượng đều thay đổi. Người phân tích hoán đổi vai trò biến kết quả và biến giải thích.",
        "Their Pearson correlation is unchanged, though the fitted least-squares line generally changes.|Tương quan Pearson giữ nguyên, dù đường bình phương tối thiểu thường thay đổi.",
      ],
      [
        "A least-squares line with intercept has fitted residuals on both sides of the line.|Đường bình phương tối thiểu có hệ số chặn cho các phần dư ở cả hai phía của đường.",
        "The chosen line minimizes the sum of squared vertical residuals among straight lines.|Đường được chọn làm nhỏ nhất tổng bình phương phần dư dọc trong các đường thẳng.",
      ],
      [
        "A wait-time regression has an estimated slope of 0.8 minutes per order, for queue lengths from five to twenty orders.|Hồi quy thời gian chờ có độ dốc ước lượng 0,8 phút trên mỗi đơn, với hàng đợi từ năm đến hai mươi đơn.",
        "In the observed range, one extra order corresponds to 0.8 more fitted minutes on average.|Trong miền quan sát, thêm một đơn đi kèm thời gian trung bình dự đoán tăng 0,8 phút.",
      ],
      [
        "A fit with intercept reduces SSE from 200 under the mean-only prediction to 50.|Mô hình có hệ số chặn làm SSE giảm từ 200 khi chỉ dự đoán bằng trung bình xuống còn 50.",
        "R² is 0.75 as an in-sample measure against the mean-only reference.|R² bằng 0,75, đo mức phù hợp trong mẫu so với cách chỉ dùng trung bình.",
      ],
      [
        "A binary predictor codes region C as 0 and region D as 1. Their fitted means are 22 and 30.|Biến giải thích nhị phân mã vùng C bằng 0 và vùng D bằng 1; trung bình ước tính lần lượt là 22 và 30.",
        "The intercept is 22 and the binary coefficient is +8.|Hệ số chặn là 22 và hệ số của biến nhị phân là +8.",
      ],
      [
        "The slope is 1.8 with standard error 0.6 in an ordinary simple regression with intercept using 26 observations.|Hồi quy tuyến tính đơn có hệ số chặn dùng 26 quan sát, cho độ dốc 1,8 với sai số chuẩn 0,6.",
        "The usual statistic for a zero-slope test is t = 3 with 24 degrees of freedom.|Thống kê thông thường để kiểm định độ dốc bằng 0 là t = 3 với 24 bậc tự do.",
      ],
      [
        "One observed input is much farther from the predictor mean than the others but is close to the fitted line.|Một đầu vào quan sát nằm xa trung bình biến giải thích hơn hẳn các điểm khác nhưng gần đường ước lượng.",
        "High leverage describes the input position, not necessarily a large residual.|Đòn bẩy cao mô tả vị trí đầu vào, không nhất thiết đi cùng phần dư lớn.",
      ],
      [
        "A model has been fit over seven to ten shifts per site. The planner wants a prediction for 23 shifts.|Mô hình được ước lượng với bảy đến mười ca mỗi cơ sở. Người lập kế hoạch muốn dự đoán ở 23 ca.",
        "The requested prediction is outside the observed range and needs new supporting evidence.|Dự đoán nằm ngoài miền quan sát và cần thêm bằng chứng phù hợp.",
      ],
      [
        "At the same supported input value, a manager wants uncertainty for the average cost and for one additional purchase.|Cùng một giá trị đầu vào được dữ liệu hỗ trợ, quản lý muốn biết độ bất định của chi phí trung bình và của một giao dịch mới.",
        "Under the usual model, a prediction interval for one new cost is wider than the interval for its mean.|Theo mô hình thông thường, khoảng dự đoán cho chi phí mới rộng hơn khoảng cho trung bình tại cùng đầu vào.",
      ],
    ],
    [
      [
        "Observed outcome minus the fitted outcome at that input.|Kết quả quan sát trừ kết quả ước tính tại cùng đầu vào.",
        "Residual|Phần dư",
      ],
      [
        "The change in fitted mean outcome per predictor unit.|Mức thay đổi của trung bình ước tính trên mỗi đơn vị biến giải thích.",
        "Slope|Độ dốc",
      ],
      [
        "The input is far from the average predictor value.|Đầu vào nằm xa trung bình của biến giải thích.",
        "Leverage|Đòn bẩy",
      ],
      [
        "Refitting without a point noticeably changes the slope.|Ước lượng lại khi bỏ một điểm làm độ dốc thay đổi rõ.",
        "Influence|Mức ảnh hưởng",
      ],
      [
        "The fitted equation is used beyond the observed range of inputs.|Dùng phương trình ước lượng ngoài miền đầu vào đã quan sát.",
        "Extrapolation|Ngoại suy",
      ],
      [
        "An interval that includes error variation in a single later outcome.|Khoảng tính cả dao động sai số của một kết quả về sau.",
        "Prediction interval|Khoảng dự đoán",
      ],
    ],
    [
      [
        "A student uses prediction minus actual, then interprets it as the residual sign.|Sinh viên lấy dự đoán trừ thực tế rồi diễn giải đó là dấu của phần dư.",
        "Use the actual outcome minus the fitted value in the response unit.|Lấy kết quả thực tế trừ giá trị ước tính và dùng đơn vị biến kết quả.",
      ],
      [
        "The residual plot has a smooth arc, even though the fitted line has a large R².|Đồ thị phần dư cong thành cung dù đường ước lượng có R² lớn.",
        "Inspect and validate a mean function that can represent curvature.|Kiểm tra và xác thực dạng quan hệ trung bình biểu diễn được độ cong.",
      ],
      [
        "A coefficient per hour is relabeled per minute without a numerical conversion.|Hệ số tính trên mỗi giờ được đổi nhãn thành mỗi phút mà không đổi số.",
        "Rescale the coefficient to match the new predictor unit before interpreting it.|Đổi thang hệ số cho đúng đơn vị mới của biến giải thích rồi mới diễn giải.",
      ],
      [
        "A monthly regression treats the observations as independent without checking temporal structure.|Hồi quy theo tháng coi các quan sát độc lập mà không xét cấu trúc thời gian.",
        "Check the design and residual dependence before using ordinary t inference.|Kiểm tra thiết kế và sự phụ thuộc của phần dư trước khi dùng suy luận t thông thường.",
      ],
      [
        "A high-leverage observation is removed merely because it is far away in x.|Quan sát có đòn bẩy cao bị bỏ chỉ vì x nằm xa.",
        "Verify scope and measurement and show a sensitivity comparison before excluding it.|Kiểm tra phạm vi, phép đo và so độ nhạy trước khi loại điểm.",
      ],
      [
        "An interval for a mean response is used to promise performance for the next individual short-run process.|Khoảng cho đáp ứng trung bình được dùng để cam kết kết quả của lần chạy ngắn kế tiếp.",
        "Use a validated prediction interval at a supported input if a single new response is the target.|Dùng khoảng dự đoán đã kiểm chứng ở đầu vào được dữ liệu hỗ trợ nếu cần dự đoán một kết quả mới.",
      ],
    ],
  ),
} as const;
