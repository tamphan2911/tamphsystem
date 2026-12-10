import { bisReview } from "../business-information-systems/review";
import { item, pairs } from "../econometrics/exam-design";

const cases = [
  item(
    "A distance model predicts a ride will take 36 minutes. The ride actually takes 32 minutes.|Mô hình theo quãng đường dự đoán chuyến đi mất 36 phút. Thực tế chuyến đi mất 32 phút.",
    "The residual is −4 minutes, so the line overpredicts this ride.|Phần dư là −4 phút, nên đường hồi quy dự đoán cao hơn thực tế cho chuyến này.",
    "Subtract the fitted time from the observed time and keep the result in minutes.|Lấy thời gian quan sát trừ thời gian dự đoán và giữ đơn vị phút.",
    "The residual is +4 because the fitted value is larger than the observation.|Phần dư là +4 vì giá trị dự đoán lớn hơn giá trị quan sát.",
    "Report the time residual in kilometers because distance is the predictor.|Báo phần dư thời gian bằng kilômét vì quãng đường là biến giải thích.",
  ),
  item(
    "A device gives its largest error near the middle of the temperature range and smaller errors at both ends. The fitted linear correlation is close to zero.|Thiết bị có sai số lớn nhất ở gần giữa miền nhiệt độ và nhỏ hơn ở hai đầu. Hệ số tương quan tuyến tính gần 0.",
    "A near-zero correlation can hide the curved relationship described by the data.|Tương quan gần 0 có thể che khuất quan hệ cong trong dữ liệu.",
    "Inspect the scatterplot and compare a justified nonlinear mean relationship with the line.|Xem biểu đồ phân tán và so đường thẳng với quan hệ trung bình phi tuyến có căn cứ.",
    "A correlation near zero proves temperature is unrelated to the error.|Tương quan gần 0 chứng minh nhiệt độ không liên quan tới sai số.",
    "Drop the scatterplot and use the correlation alone to rule out prediction from temperature.|Bỏ biểu đồ phân tán và chỉ dùng tương quan để bác bỏ khả năng dự đoán theo nhiệt độ.",
  ),
  item(
    "A reviewer swaps response and predictor to forecast the other variable. Both variables are numerical and vary across cases.|Người thẩm định hoán đổi biến kết quả và biến giải thích để dự đoán biến còn lại. Cả hai biến định lượng đều thay đổi qua các quan sát.",
    "Correlation stays the same, but the least-squares prediction problem changes.|Tương quan giữ nguyên, nhưng bài toán dự đoán bằng bình phương tối thiểu thay đổi.",
    "Refit with the new response on the vertical axis and recheck its residuals.|Ước lượng lại với biến kết quả mới ở trục dọc rồi kiểm tra phần dư mới.",
    "The Pearson correlation reverses sign whenever the variable roles are swapped.|Hệ số Pearson đổi dấu mỗi khi hoán đổi vai trò hai biến.",
    "Take the algebraic inverse of the original line without checking fit for the new response.|Lấy hàm ngược của đường cũ mà không kiểm tra mức độ phù hợp với biến kết quả mới.",
  ),
  item(
    "A line predicts water use from temperature. The residual plot has a funnel: small vertical spread at low temperatures and large spread at high temperatures.|Đường hồi quy dự đoán lượng nước dùng theo nhiệt độ. Đồ thị phần dư có dạng phễu: phần dư phân tán ít ở nhiệt độ thấp và nhiều ở nhiệt độ cao.",
    "The usual constant-error-variance assumption is questionable.|Cần xem lại giả định phương sai sai số không đổi.",
    "Assess how spread depends on temperature before using ordinary t intervals and prediction bands.|Đánh giá độ phân tán thay đổi theo nhiệt độ thế nào trước khi dùng khoảng t và dải dự đoán thông thường.",
    "A funnel guarantees a zero slope and makes the line horizontal.|Dạng phễu bảo đảm độ dốc bằng 0 và đường hồi quy nằm ngang.",
    "Use the reported R² to verify that residual variability is constant.|Dùng R² để xác minh độ phân tán của phần dư không đổi.",
  ),
  item(
    "An ordinary least-squares output says ŷ = 84 − 0.6x for remaining pages, with x measured in minutes and observed only from 15 to 50.|Kết quả bình phương tối thiểu cho số trang còn lại là ŷ = 84 − 0,6x, với x đo bằng phút và chỉ được quan sát từ 15 đến 50.",
    "The predicted average is 0.6 fewer pages for each additional minute in the observed range.|Trong miền quan sát, mỗi phút tăng thêm đi kèm số trang trung bình dự đoán giảm 0,6.",
    "Label the intercept as the fitted value at zero minutes, not as a validated starting count.|Ghi hệ số chặn là giá trị ước tính lúc 0 phút, không gọi đó là số trang ban đầu đã được xác nhận.",
    "The slope says the number of pages decreases by 0.6% per minute.|Độ dốc nói số trang giảm 0,6% mỗi phút.",
    "Use the intercept alone as evidence that every job actually starts with 84 pages.|Chỉ dùng hệ số chặn để kết luận mọi việc đều thực sự bắt đầu với 84 trang.",
  ),
  item(
    "A repair model has R² = 0.93 using machine ages two through nine years. A forecast is requested for a machine aged 25 years.|Mô hình sửa chữa có R² = 0,93 khi dùng máy từ hai đến chín năm tuổi. Có yêu cầu dự báo cho máy 25 năm tuổi.",
    "The requested forecast is extrapolation regardless of the high in-sample R².|Dự báo được yêu cầu vẫn là ngoại suy dù R² trong mẫu cao.",
    "Gather comparable data at older ages before claiming the model predicts there.|Thu thập dữ liệu tương đương ở tuổi cao hơn trước khi nói mô hình dự đoán được tại đó.",
    "The high R² guarantees the fitted line works at age 25.|R² cao bảo đảm đường ước lượng có hiệu lực ở tuổi 25.",
    "Report a 93% chance the point prediction is correct.|Báo xác suất 93% để dự đoán điểm đúng.",
  ),
  item(
    "A one-predictor regression codes remote work as D = 1 and office work as D = 0. Fitted completion times are 31 and 35 minutes respectively.|Hồi quy một biến giải thích mã hóa làm từ xa là D = 1 và tại văn phòng là D = 0. Thời gian hoàn thành ước tính lần lượt là 31 và 35 phút.",
    "The fitted intercept is 35 and the coefficient of D is −4 minutes.|Hệ số chặn là 35 và hệ số của D là −4 phút.",
    "If the coding is reversed, report intercept 31 and coefficient +4 without changing either group's prediction.|Nếu đổi mã, báo hệ số chặn 31 và hệ số +4, còn dự đoán từng nhóm giữ nguyên.",
    "The intercept is the mean of the two fitted group values regardless of the reference group.|Hệ số chặn là trung bình cộng hai giá trị nhóm bất kể nhóm tham chiếu.",
    "Change the prediction for each group merely because the numeric code was switched.|Đổi giá trị dự đoán của từng nhóm chỉ vì hoán đổi mã số.",
  ),
  item(
    "A record has x far from all others, but it lies almost exactly on the prediction line fitted to the other records.|Một bản ghi có x cách xa mọi bản ghi khác, nhưng gần như nằm đúng trên đường dự đoán ước lượng từ các bản ghi còn lại.",
    "It has high leverage, but its influence on the fit may be small.|Điểm có đòn bẩy cao, nhưng mức ảnh hưởng lên đường ước lượng có thể nhỏ.",
    "Compare the slope and predictions with and without the record before calling it influential.|So độ dốc và dự đoán khi có và không có bản ghi trước khi nói điểm đó có ảnh hưởng lớn.",
    "High leverage means the record must have a large vertical residual after refitting.|Đòn bẩy cao nghĩa là điểm phải có phần dư dọc lớn sau khi ước lượng lại.",
    "Remove every point with a distant predictor as a data entry error.|Loại mọi điểm có biến giải thích nằm xa và coi đó là lỗi nhập liệu.",
  ),
  item(
    "A point near the center of the predictor distribution has a large vertical residual. The source record has not yet been checked.|Một điểm gần tâm phân phối của biến giải thích có phần dư theo phương dọc lớn. Chưa kiểm tra bản ghi nguồn.",
    "A large residual alone does not identify high leverage or a bad record.|Chỉ có phần dư lớn chưa cho biết đòn bẩy cao hay bản ghi sai.",
    "Check the original measurement and whether the record fits the intended population.|Kiểm tra phép đo gốc và xem bản ghi có thuộc tổng thể cần phân tích không.",
    "A large residual proves the predictor value is far from its center.|Phần dư lớn chứng minh biến giải thích nằm xa tâm.",
    "Delete the record without checking because residuals should be zero for valid data.|Xóa bản ghi không cần kiểm vì dữ liệu hợp lệ phải có phần dư bằng 0.",
  ),
  item(
    "A simple regression with intercept uses 22 independent observations. The slope estimate is 1.2 and its standard error is 0.4.|Hồi quy tuyến tính đơn có hệ số chặn dùng 22 quan sát độc lập. Độ dốc ước lượng là 1,2 và sai số chuẩn bằng 0,4.",
    "The usual test of a zero slope uses t = 3 with 20 degrees of freedom if the assumptions apply.|Nếu các giả định thỏa, kiểm định thông thường cho độ dốc bằng 0 dùng t = 3 với 20 bậc tự do.",
    "Check the linear mean and residual assumptions before using the two-sided t reference.|Kiểm tra dạng trung bình tuyến tính và các giả định về sai số trước khi dùng phân phối t hai phía.",
    "The t statistic equals 0.4 because that is the uncertainty of the slope.|Thống kê t bằng 0,4 vì đó là độ bất định của độ dốc.",
    "Use n − 1 degrees of freedom because the intercept does not use a degree of freedom.|Dùng n − 1 bậc tự do vì cho rằng hệ số chặn không dùng bậc tự do.",
  ),
  item(
    "A lab wants an interval for one future machine's output at a fixed, in-range voltage. The current report shows only an interval for the mean at that voltage.|Phòng thử nghiệm muốn lập khoảng cho sản lượng của một máy mới ở điện áp cố định trong miền quan sát. Báo cáo hiện chỉ cho khoảng của trung bình tại điện áp đó.",
    "A new observation has additional variation around the mean that the current interval does not cover.|Quan sát mới còn dao động quanh trung bình; khoảng hiện tại không tính phần đó.",
    "Use a prediction interval at the same voltage under a model appropriate to the new observation.|Dùng khoảng dự đoán tại cùng điện áp theo mô hình phù hợp với quan sát mới.",
    "An interval for a mean is necessarily wider than an interval for one new independent output.|Khoảng cho trung bình luôn rộng hơn khoảng cho một sản lượng mới độc lập.",
    "Keep the original limits and relabel them as individual predictions without changing the method.|Giữ nguyên hai đầu mút và đổi nhãn thành dự đoán cá thể mà không đổi phương pháp.",
  ),
  item(
    "A city fits a line between two monthly totals that both trend upward. Its slope is significant using a standard regression that treats months as independent.|Thành phố ước lượng đường thẳng giữa hai tổng theo tháng cùng có xu hướng tăng. Độ dốc có ý nghĩa theo hồi quy thông thường coi các tháng độc lập.",
    "A small p-value is not enough to establish a causal effect, and the time order may affect the reference calculation.|Giá trị p nhỏ chưa đủ để chứng minh nhân quả, và thứ tự thời gian có thể ảnh hưởng cách tính đối chiếu.",
    "Inspect temporal structure in the data and residuals and assess whether common trends or dependence need a different method.|Xem cấu trúc thời gian trong dữ liệu và phần dư, rồi xét xu hướng chung hoặc sự phụ thuộc có đòi hỏi phương pháp khác không.",
    "A significant slope rules out time as a source of association between the totals.|Độ dốc có ý nghĩa loại trừ thời gian là nguồn tạo liên hệ giữa hai tổng.",
    "Randomly reorder the months and assume the original data-generating process has become independent.|Xáo thứ tự tháng rồi giả định quá trình sinh dữ liệu ban đầu đã trở thành độc lập.",
  ),
] as const;

const match = pairs([
  [
    "Observed response minus fitted response.|Kết quả quan sát trừ kết quả ước tính.",
    "Residual|Phần dư",
  ],
  [
    "Select a line by minimizing squared vertical deviations.|Chọn đường thẳng sao cho tổng bình phương độ lệch dọc nhỏ nhất.",
    "Least squares|Bình phương tối thiểu",
  ],
  [
    "Fractional reduction in squared error relative to predicting the sample mean.|Phần giảm sai số bình phương so với dự đoán bằng trung bình mẫu.",
    "R² with an intercept|R² của mô hình có hệ số chặn",
  ],
  [
    "An unusual predictor value far from the center of the observed predictors.|Một giá trị biến giải thích nằm xa tâm các giá trị đã quan sát.",
    "High leverage|Đòn bẩy cao",
  ],
  [
    "A case whose inclusion makes the fitted slope or predictions noticeably different.|Quan sát mà việc đưa vào làm độ dốc hoặc dự đoán đổi rõ.",
    "Influence|Mức ảnh hưởng",
  ],
  [
    "Uncertainty about a new individual response as well as the fitted mean.|Độ bất định của kết quả mới riêng lẻ cùng với độ bất định của trung bình ước tính.",
    "Prediction interval|Khoảng dự đoán",
  ],
]);
const diagnose = pairs([
  [
    "A chart treats a negative residual as evidence the model predicted too low.|Biểu đồ coi phần dư âm là dấu hiệu mô hình dự đoán thấp hơn thực tế.",
    "Use observed minus fitted: the actual value is below the prediction.|Dùng quan sát trừ dự đoán: giá trị thực tế thấp hơn giá trị dự đoán.",
  ],
  [
    "A report gives R² as the percent of exactly correct predictions.|Báo cáo dùng R² làm phần trăm dự đoán đúng chính xác.",
    "Interpret it as reduced in-sample squared error relative to a mean-only prediction.|Diễn giải là phần sai số bình phương giảm trong mẫu so với cách chỉ dùng trung bình.",
  ],
  [
    "A model is asked to predict at an input far above the observed range.|Mô hình được yêu cầu dự đoán tại đầu vào cao hơn hẳn miền quan sát.",
    "Collect data from that input range before relying on the fit there.|Thu dữ liệu trong miền đầu vào đó trước khi dựa vào đường ước lượng tại đó.",
  ],
  [
    "The analyst concludes a distant point is influential without seeing how the fit changes.|Nhà phân tích kết luận điểm xa có ảnh hưởng lớn mà chưa xem đường ước lượng thay đổi ra sao.",
    "Compare fits with and without the point as a sensitivity check.|So kết quả có và không có điểm đó để kiểm tra độ nhạy.",
  ],
  [
    "A coefficient test for simple regression uses n − 1 reference degrees of freedom.|Kiểm định hệ số hồi quy đơn dùng n − 1 bậc tự do đối chiếu.",
    "Use n − 2 because the slope and intercept were estimated.|Dùng n − 2 vì đã ước lượng cả độ dốc lẫn hệ số chặn.",
  ],
  [
    "An interval for the mean is used as a range for the next single observation.|Khoảng cho trung bình được dùng làm phạm vi của một quan sát tiếp theo.",
    "Include individual response variation by using the prediction interval.|Dùng khoảng dự đoán để tính cả dao động của kết quả cá thể.",
  ],
]);

export const regressionReview = () =>
  bisReview("statistics-simple-linear-regression", cases, match, diagnose);
