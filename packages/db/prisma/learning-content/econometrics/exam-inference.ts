import { item, pairs, type ExamSection } from "./exam-design";

export const inferenceExam = {
  "econometrics-inference": {
    cases: [
      item(
        "Using the same variance estimator, a 95% two-sided interval for a slope is [0.2, 1.0].|Khoảng tin cậy hai phía 95% của hệ số, tính theo cùng cách ước tính phương sai, là [0,2; 1,0].",
        "A two-sided test rejects a zero slope at 5%.|Kiểm định hai phía bác bỏ hệ số bằng 0 ở mức 5%.",
        "Use the unrounded interval or exact test before reporting a borderline case.|Dùng khoảng chưa làm tròn hoặc kết quả kiểm định chính xác nếu gần ngưỡng.",
        "The zero slope lies inside this interval.|Hệ số bằng 0 nằm trong khoảng này.",
        "Treat the positive lower endpoint as a one-sided p-value.|Lấy cận dưới dương làm p-value một phía.",
      ),
      item(
        "An estimated coefficient is 0.8 with a 95% interval from −0.4 to 2.0.|Hệ số ước lượng bằng 0,8, khoảng tin cậy 95% từ −0,4 đến 2,0.",
        "The data do not rule out zero or substantively positive values at this level.|Ở mức tin cậy này, chưa loại trừ được 0 lẫn các giá trị dương có ý nghĩa thực tế.",
        "Report the estimate and interval rather than saying the effect is proven absent.|Báo hệ số và khoảng tin cậy thay vì nói đã chứng minh không có tác động.",
        "The interval proves the true coefficient is exactly zero.|Khoảng này chứng minh hệ số thật đúng bằng 0.",
        "Replace the point estimate with zero simply because the interval crosses zero.|Thay hệ số ước lượng bằng 0 chỉ vì khoảng chứa 0.",
      ),
      item(
        "A report decides whether two program coefficients are equal using separate intervals for each coefficient.|Báo cáo xét hai hệ số chương trình có bằng nhau không bằng hai khoảng tin cậy riêng.",
        "Equality is a restriction on the difference of the coefficients.|Điều kiện bằng nhau là ràng buộc đặt lên hiệu hai hệ số.",
        "Estimate the contrast uncertainty using the covariance between the two estimates.|Tính độ bất định của hiệu, có xét hiệp phương sai của hai hệ số ước lượng.",
        "Any overlap proves the coefficients are equal.|Chỉ cần hai khoảng chồng lên nhau là chứng minh hai hệ số bằng nhau.",
        "Ignore the covariance when testing their difference.|Bỏ qua hiệp phương sai khi kiểm định chênh lệch.",
      ),
      item(
        "Two sector indicators are each insignificant in separate t tests. A report asks whether the sector block matters jointly.|Hai biến giả ngành đều không có ý nghĩa trong các kiểm định t riêng. Báo cáo muốn biết cả nhóm biến ngành có ý nghĩa không.",
        "The individual decisions do not settle the joint null.|Hai quyết định riêng chưa trả lời giả thuyết chung.",
        "Test the two restrictions together using an appropriate F or Wald test.|Kiểm định đồng thời hai ràng buộc bằng F hoặc Wald phù hợp.",
        "If both t tests fail to reject, every joint test must fail to reject.|Nếu cả hai kiểm định t không bác bỏ thì kiểm định chung cũng chắc chắn không bác bỏ.",
        "Average the two p-values to obtain the joint p-value.|Lấy trung bình hai p-value làm p-value chung.",
      ),
      item(
        "An unrestricted model drops rows with missing survey scores, but the restricted model was fit on all invoices.|Mô hình không ràng buộc loại các dòng thiếu điểm khảo sát, còn mô hình ràng buộc dùng toàn bộ hóa đơn.",
        "Their residual sums of squares cannot be used directly in the nested F calculation.|Không thể dùng trực tiếp hai tổng bình phương phần dư để tính F cho mô hình lồng nhau.",
        "Fit both nested models to the same complete invoice rows.|Ước lượng cả hai mô hình lồng nhau trên cùng các dòng hóa đơn đầy đủ.",
        "Different samples make the nested F statistic more informative.|Hai mẫu khác nhau làm thống kê F lồng nhau giàu thông tin hơn.",
        "Subtract sample sizes from residual sums of squares before comparing them.|Trừ cỡ mẫu khỏi tổng bình phương phần dư trước khi so.",
      ),
      item(
        "With independent observations, residual spread rises for high-risk loans. The target is a joint coefficient restriction.|Các quan sát độc lập nhưng phần dư phân tán hơn với khoản vay rủi ro cao. Mục tiêu là kiểm định ràng buộc chung của các hệ số.",
        "The classical homoskedastic F reference may be inappropriate.|Phân phối tham chiếu F cổ điển với giả định phương sai không đổi có thể không phù hợp.",
        "Use a joint Wald test with a heteroskedasticity-robust covariance estimate and state its approximation.|Dùng kiểm định Wald chung với ma trận hiệp phương sai vững trước phương sai thay đổi và nêu đây là phép xấp xỉ.",
        "Unequal spread changes the joint null into a series of unrelated t tests.|Độ phân tán không đều biến giả thuyết chung thành chuỗi kiểm định t không liên quan.",
        "Replace every residual with its sign before using the classical test.|Thay mọi phần dư bằng dấu của nó rồi dùng kiểm định cổ điển.",
      ),
      item(
        "The slope p-value is 0.004; the estimate implies a savings of less than one second per order.|p-value của hệ số là 0,004; hệ số ước lượng cho thấy tiết kiệm chưa đến một giây trên mỗi đơn.",
        "Statistical evidence against zero does not establish practical importance.|Bằng chứng thống kê chống lại giá trị 0 không đồng nghĩa với tác động thiết thực.",
        "Compare the coefficient and interval with a stated operational threshold.|So hệ số và khoảng tin cậy với một ngưỡng có ý nghĩa trong vận hành.",
        "A lower p-value automatically means a larger savings in seconds.|p-value thấp hơn tự động cho thấy tiết kiệm nhiều giây hơn.",
        "Replace units with significance stars in the decision report.|Thay đơn vị đo bằng dấu sao ý nghĩa thống kê trong báo cáo quyết định.",
      ),
      item(
        "After looking at the result, a researcher changes a planned two-sided hypothesis test to one-sided.|Sau khi xem kết quả, nhà nghiên cứu đổi kiểm định hai phía đã định trước sang một phía.",
        "A direction chosen after seeing the estimate does not carry the original error guarantee.|Hướng chọn sau khi xem hệ số không còn bảo đảm xác suất sai lầm như thiết kế ban đầu.",
        "Report the planned two-sided result and label any directional follow-up exploratory.|Báo kết quả hai phía đã định trước và ghi phân tích thêm theo hướng là thăm dò.",
        "The revised one-sided test is equivalent to preselecting the direction.|Kiểm định một phía đã sửa tương đương với việc chọn hướng từ trước.",
        "Keep switching the alternative until the result falls below the threshold.|Đổi giả thuyết đối nhiều lần đến khi kết quả qua ngưỡng.",
      ),
      item(
        "The same estimate is reported first with a 90%, then with a 99% confidence level, with the method unchanged.|Cùng một hệ số được báo cáo trước với khoảng tin cậy 90%, sau đó 99%, không đổi phương pháp.",
        "The 99% interval is wider because its critical value is larger.|Khoảng 99% rộng hơn vì giá trị tới hạn lớn hơn.",
        "Compare intervals only after stating their confidence levels.|Ghi mức tin cậy trước khi so hai khoảng.",
        "The higher confidence level makes the interval narrower.|Mức tin cậy cao hơn làm khoảng hẹp lại.",
        "Interpret interval width as the realized error of the point estimate.|Coi độ rộng của khoảng là sai số thực tế của hệ số ước lượng.",
      ),
      item(
        "A survey estimates a positive coefficient from many observations. Managers selected historically fast sites for the program.|Khảo sát ước lượng hệ số dương từ nhiều quan sát. Quản lý chọn những cơ sở vốn xử lý nhanh để tham gia chương trình.",
        "A large sample can reduce noise without removing selection bias.|Mẫu lớn có thể giảm nhiễu lấy mẫu nhưng không xóa chệch do chọn nhóm.",
        "Examine how sites were selected before interpreting the coefficient causally.|Xem cách chọn cơ sở trước khi diễn giải hệ số theo nghĩa nhân quả.",
        "Large samples guarantee exogeneity.|Mẫu lớn bảo đảm tính ngoại sinh.",
        "Report that a narrow interval proves random assignment.|Báo khoảng tin cậy hẹp như bằng chứng đã phân nhóm ngẫu nhiên.",
      ),
    ],
    match: pairs([
      [
        "Uncertainty of a slope across hypothetical repeated samples|Mức dao động của hệ số qua các mẫu giả định lặp lại",
        "Standard error|Sai số chuẩn",
      ],
      [
        "Two sided rejection of zero using the same test and interval method|Bác bỏ giá trị 0 bằng kiểm định hai phía và khoảng dùng cùng phương pháp",
        "The corresponding confidence interval excludes zero|Khoảng tin cậy tương ứng không chứa 0",
      ],
      [
        "Test that two treatment coefficients are equal|Kiểm tra hai hệ số của hai biện pháp có bằng nhau không",
        "A restriction on their difference|Ràng buộc trên hiệu hai hệ số",
      ],
      [
        "Test all industry indicators jointly|Kiểm định chung toàn bộ biến giả ngành",
        "A block of restrictions tested together|Nhóm ràng buộc được kiểm định đồng thời",
      ],
      [
        "Probability of a result at least as extreme under the null model and reference distribution|Xác suất của kết quả ít nhất cũng cực đoan như quan sát, theo mô hình giả thuyết không và phân phối tham chiếu",
        "p-value|p-value",
      ],
      [
        "Whether estimated gains clear a minimum useful savings|Mức tiết kiệm ước lượng có vượt ngưỡng hữu ích tối thiểu không",
        "Practical magnitude rather than only significance|Độ lớn thực tế, không chỉ ý nghĩa thống kê",
      ],
    ]),
    diagnose: pairs([
      [
        "Nested models use different records.|Hai mô hình lồng nhau dùng các tập dòng khác nhau.",
        "Fit them on the same complete rows before comparing residual sums of squares.|Ước lượng trên cùng dòng đầy đủ trước khi so tổng bình phương phần dư.",
      ],
      [
        "The slope interval and p-value appear to disagree at their matching level.|Khoảng tin cậy và p-value có vẻ cho kết luận khác nhau ở cùng mức kiểm định.",
        "Check tails, the variance method, and rounding first.|Kiểm tra số phía kiểm định, cách tính phương sai và việc làm tròn trước.",
      ],
      [
        "A report calls a non-rejection proof of a zero effect.|Báo cáo coi không bác bỏ là chứng minh tác động bằng 0.",
        "Inspect the interval for substantively meaningful values that remain possible under the model.|Xem khoảng còn chứa giá trị có ý nghĩa thực tế nào theo mô hình không.",
      ],
      [
        "Separate standard errors, but no covariance, are reported for a coefficient difference.|Có sai số chuẩn từng hệ số nhưng thiếu hiệp phương sai để xét hiệu.",
        "Use the covariance matrix for the linear contrast.|Dùng ma trận hiệp phương sai để tính độ bất định của tổ hợp tuyến tính.",
      ],
      [
        "The reported direction was chosen only after seeing the estimate.|Hướng kiểm định chỉ được chọn sau khi thấy hệ số.",
        "Retain the preplanned alternative or label the changed analysis exploratory.|Giữ giả thuyết đối đã lập trước hoặc ghi phân tích đổi hướng là thăm dò.",
      ],
      [
        "Unequal error variance is plausible and the restriction involves a block of slopes.|Có khả năng phương sai sai số thay đổi và ràng buộc liên quan đến một nhóm hệ số.",
        "Use a robust joint covariance-based test appropriate for the sampling conditions.|Dùng kiểm định chung dựa trên hiệp phương sai vững phù hợp với điều kiện lấy mẫu.",
      ],
    ]),
  },
} satisfies Record<string, ExamSection>;
