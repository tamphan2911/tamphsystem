import { p } from "../textbook-path/model";
import { workshopContent } from "./chapter-tools";
import { bookPassage, statisticsChapter } from "./model";
import { regressionConcepts } from "./regression-concepts";

const rows = [
  "| B01 | 1 | 14 |",
  "| B02 | 2 | 15 |",
  "| B03 | 3 | 18 |",
  "| B04 | 4 | 23 |",
  "| B05 | 5 | 26 |",
  "| B06 | 6 | 27 |",
  "| B07 | 7 | 30 |",
  "| B08 | 8 | 35 |",
].join("\n");

export const regression = statisticsChapter({
  key: "simple-linear-regression",
  title: p("Simple linear regression", "Hồi quy tuyến tính đơn"),
  bookRange: p(
    "OpenIntro Statistics 4e, Chapter 8, §§8.1–8.4, plus the publisher's supplement on prediction intervals.",
    "OpenIntro Statistics, ấn bản 4, chương 8, mục 8.1–8.4, cùng phần bổ sung của nhà xuất bản về khoảng dự đoán.",
  ),
  map: p(
    "Use scatterplots, variation, intervals and t inference from earlier chapters. Read a fitted value and its residual, then fit and interpret a least-squares line. Check leverage and influence before using a slope interval or making a prediction. This chapter stays with one predictor.",
    "Vận dụng biểu đồ phân tán, độ phân tán, khoảng tin cậy và suy luận t từ các chương trước. Đọc giá trị ước tính và phần dư trước, rồi ước lượng và diễn giải đường bình phương tối thiểu. Kiểm tra đòn bẩy và mức ảnh hưởng trước khi dùng khoảng cho độ dốc hoặc đưa ra dự đoán. Chương này chỉ dùng một biến giải thích.",
  ),
  outcomes: [
    p(
      "Fit a line, interpret coefficients and residuals in the original units, and explain what correlation and R² omit.",
      "Ước lượng đường thẳng, diễn giải hệ số và phần dư theo đơn vị gốc, rồi giải thích điều gì hệ số tương quan và R² không cho biết.",
    ),
    p(
      "Identify extrapolation, distinguish leverage from influence, and assess what the residuals and study design support.",
      "Nhận diện ngoại suy, phân biệt đòn bẩy với ảnh hưởng, và đánh giá dữ liệu phần dư cùng thiết kế nghiên cứu cho phép kết luận đến đâu.",
    ),
    p(
      "Distinguish uncertainty about the slope, the mean at a given predictor, and one future response.",
      "Phân biệt độ bất định của độ dốc, của trung bình tại giá trị biến giải thích cho trước và của một kết quả mới.",
    ),
  ],
  concepts: regressionConcepts,
  practice: [
    [
      p(
        "At a given x, the fitted delivery time is 18 minutes and the actual time is 22 minutes. Which way was the prediction wrong?",
        "Tại một x cho trước, thời gian giao dự đoán là 18 phút và thời gian thực tế là 22 phút. Dự đoán sai theo hướng nào?",
      ),
      p(
        "The residual is 22 − 18 = +4 minutes. The line underestimated this delivery by four minutes. The residual uses outcome units, not predictor units.",
        "Phần dư bằng 22 − 18 = +4 phút. Đường hồi quy dự đoán thấp hơn thực tế bốn phút cho lần giao này. Phần dư dùng đơn vị kết quả, không dùng đơn vị của biến giải thích.",
      ),
    ],
    [
      p(
        "A scatterplot shows a symmetric U-shaped pattern with a correlation near zero. Is the predictor necessarily uninformative?",
        "Biểu đồ phân tán có dạng chữ U đối xứng và hệ số tương quan gần 0. Có thể kết luận biến giải thích không có ích không?",
      ),
      p(
        "No. The positive and negative trends on either side can lead to near-zero linear correlation even though the curve is informative. A straight line may be inappropriate; inspect the scatterplot and compare a model that can represent curvature.",
        "Không. Xu hướng tăng ở một phía và giảm ở phía kia có thể làm tương quan tuyến tính gần 0 dù đường cong có thông tin. Đường thẳng có thể không phù hợp; hãy xem biểu đồ phân tán và so với mô hình biểu diễn được độ cong.",
      ),
    ],
    [
      p(
        "Why is a line of best fit not enough if residuals are systematically positive at both ends of the observed x range?",
        "Vì sao đường thẳng phù hợp nhất vẫn chưa đủ nếu phần dư thường dương ở cả hai đầu miền x quan sát?",
      ),
      p(
        "The fit underestimates both ends, suggesting the linear mean structure is missing a curve. Least squares minimizes squared errors among lines, not among all possible mean functions. Consider the shape and check a justified alternative.",
        "Mô hình dự đoán thấp ở cả hai đầu, gợi ý quan hệ trung bình có độ cong mà đường thẳng chưa mô tả được. Bình phương tối thiểu chỉ làm tổng bình phương sai số nhỏ nhất trong các đường thẳng, không phải trong mọi dạng hàm trung bình. Xem hình dạng và thử phương án khác có căn cứ.",
      ),
    ],
    [
      p(
        "A model fit on inputs from 10 through 30 has R² = 0.91. A manager needs a prediction at x = 70. Does the reported R² justify it?",
        "Mô hình được ước lượng với x từ 10 đến 30 và có R² = 0,91. Quản lý cần dự đoán tại x = 70. R² cao có đủ căn cứ để dự đoán không?",
      ),
      p(
        "No. R² compares in-sample squared errors to the mean-only reference. An input of 70 is far outside the observed range, so the line could fail there. Seek data in the new range or say that the model does not support the request.",
        "Không. R² so sai số bình phương trong mẫu với cách chỉ dùng trung bình. Giá trị 70 nằm xa miền quan sát nên đường thẳng có thể không còn phù hợp. Cần dữ liệu ở miền mới hoặc nói rõ mô hình chưa có căn cứ cho yêu cầu đó.",
      ),
    ],
    [
      p(
        "With a binary predictor, the mean for group 0 is 12 and for group 1 is 17. How does the equation change when group 1 becomes the reference?",
        "Với biến giải thích nhị phân, trung bình nhóm 0 là 12 và nhóm 1 là 17. Phương trình đổi thế nào khi chọn nhóm 1 làm tham chiếu?",
      ),
      p(
        "The original line is ŷ = 12 + 5D. With the other coding the intercept is 17 and the coefficient is −5: ŷ = 17 − 5D_new. Both groups still have the same fitted means as before.",
        "Phương trình ban đầu là ŷ = 12 + 5D. Với cách mã mới, hệ số chặn là 17 và hệ số của biến mã là −5: ŷ = 17 − 5D_mới. Giá trị ước tính của từng nhóm vẫn như cũ.",
      ),
    ],
    [
      p(
        "One observation is far from the center of x but lies almost exactly on the line fitted without it. Is high leverage proof of influence?",
        "Một quan sát nằm xa tâm x nhưng gần như nằm đúng trên đường ước lượng khi chưa có nó. Đòn bẩy cao có chứng minh điểm đó ảnh hưởng lớn không?",
      ),
      p(
        "No. The distant x implies high leverage, but agreement with the old line can mean little change in slope or predictions. Compare both fits and check that the record belongs to the target population.",
        "Không. x ở xa nghĩa là đòn bẩy cao, nhưng nếu y phù hợp với đường cũ thì độ dốc hoặc dự đoán có thể thay đổi rất ít. So hai lần ước lượng và kiểm xem bản ghi có thuộc tổng thể đích không.",
      ),
    ],
    [
      p(
        "A report gives a narrow interval for the mean response at x = 5. Can that interval be used as the range for one future response at x = 5?",
        "Báo cáo cho một khoảng hẹp cho đáp ứng trung bình tại x = 5. Dùng khoảng đó làm phạm vi cho một kết quả mới tại x = 5 được không?",
      ),
      p(
        "No. A mean interval represents uncertainty about a mean. An individual response has additional variation around it. Use the wider prediction interval for one new independent response under the model, and still check that the model applies at x = 5.",
        "Không. Khoảng cho trung bình phản ánh độ bất định của trung bình. Kết quả của một cá thể còn dao động quanh trung bình đó. Với một kết quả mới độc lập theo mô hình, dùng khoảng dự đoán rộng hơn và vẫn kiểm xem mô hình có phù hợp tại x = 5 không.",
      ),
    ],
  ],
  practiceSource: p(
    "Try 8.1–8.2 for residuals, 8.7–8.8 for correlation, and 8.17–8.19 for units and residual signs. Use 8.27–8.28 to compare outliers, leverage and influence, then 8.31 for inference from a fitted model. Finish with 8.37 to explain common misconceptions. Book exercises are in English.",
    "Thử câu 8.1–8.2 về phần dư, 8.7–8.8 về tương quan và 8.17–8.19 về đơn vị cùng dấu phần dư. Dùng câu 8.27–8.28 để phân biệt ngoại lai, đòn bẩy và ảnh hưởng, rồi làm câu 8.31 để suy luận từ mô hình đã ước lượng. Cuối cùng thử câu 8.37 để giải thích các nhận định dễ nhầm. Các bài trong sách bằng tiếng Anh.",
  ),
  links: [
    bookPassage(350, "§8.1 exercises: residuals"),
    bookPassage(352, "§8.1 exercises continued: correlation"),
    bookPassage(364, "§8.2 exercises: units and model interpretation"),
    bookPassage(369, "§8.3 exercises: leverage and influence"),
    bookPassage(374, "§8.4 exercises: slope and inference"),
    bookPassage(377, "Chapter 8 review: interpretation and misconceptions"),
  ],
  workshop: {
    key: "workshop-audit-a-prediction-line",
    title: p(
      "Audit a prediction line before using it",
      "Kiểm tra đường dự đoán trước khi sử dụng",
    ),
    minutes: 35,
    content: workshopContent(
      p(
        "A fictional print shop records eight distinct batches run under the same routine setup. The predictor x is the number of bundles in one batch; y is the batch's processing time in minutes. Treat the runs as independent for this exercise. One additional job from a rush line, R01, has x = 14 and y = 42. Keep it separate initially because the original target is routine jobs; then use it to check sensitivity.\n\n| Batch | Bundles | Minutes |\n| --- | ---: | ---: |\n" +
          rows +
          "\n\nUse t* = 2.4469 at six degrees of freedom for the illustrative 95% intervals. You can fit with a spreadsheet or use the least-squares formula; the evidence needed is on this page.",
        "Một xưởng in giả lập ghi tám lô riêng biệt chạy theo cùng quy trình thông thường. Biến giải thích x là số bó trong một lô; y là số phút xử lý lô. Trong bài này, coi các lần chạy là độc lập. Một lô bổ sung từ dây chuyền xử lý gấp, R01, có x = 14 và y = 42. Trước hết để riêng vì mục tiêu ban đầu là các lô chạy thường, rồi thêm vào để xem kết quả nhạy đến đâu.\n\n| Lô | Số bó | Phút |\n| --- | ---: | ---: |\n" +
          rows +
          "\n\nDùng t* = 2,4469 với sáu bậc tự do cho các khoảng 95% minh họa. Có thể dùng bảng tính hoặc công thức bình phương tối thiểu; trang này có đủ dữ liệu.",
      ),
      p(
        "1. Draw a scatterplot and fit the routine line. Report the slope, intercept, observed x range and R². Interpret the slope and decide whether the intercept has a meaningful use.\n2. Compute and plot the residuals for the eight original batches. State the sign and meaning for B06. Say what the plot can and cannot establish about the assumptions.\n3. At x = 6, give the fitted mean and, under the usual linear model assumptions, a 95% interval for the mean and a 95% prediction interval for one new routine batch. Use s = √(SSE/(n − 2)) and h = 1/n + (6 − x̄)²/Σ(xᵢ − x̄)². Multiply s√h and s√(1 + h) by t*.\n4. Refit with R01 included. Compare the slope and R², and explain why the record is useful for diagnosing sensitivity but does not support a recommendation for routine jobs with 14 bundles.",
        "1. Vẽ biểu đồ phân tán và ước lượng đường thẳng cho các lô chạy thường. Báo độ dốc, hệ số chặn, miền x quan sát và R². Giải thích độ dốc và xác định hệ số chặn có ý nghĩa thực tế không.\n2. Tính và vẽ phần dư cho tám lô ban đầu. Nêu dấu và ý nghĩa của phần dư B06. Nói đồ thị giúp kiểm tra giả định nào và chưa thể khẳng định gì.\n3. Tại x = 6, tính trung bình dự đoán. Nếu chấp nhận các giả định của mô hình tuyến tính thông thường, lập khoảng 95% cho trung bình và khoảng dự đoán 95% cho một lô chạy thường mới. Dùng s = √(SSE/(n − 2)) và h = 1/n + (6 − x̄)²/Σ(xᵢ − x̄)². Nhân s√h và s√(1 + h) với t*.\n4. Ước lượng lại khi có R01. So độ dốc và R², rồi giải thích vì sao bản ghi giúp kiểm tra độ nhạy nhưng chưa đủ để đưa ra khuyến nghị cho lô chạy thường có 14 bó.",
      ),
      p(
        "1. The routine line is ŷ = 10 + 3x with x from 1 to 8. R² ≈ 0.9793. Each additional bundle is associated with three more predicted minutes on average under this setup. The intercept is a model value at zero bundles, outside the data; it is not a measured setup time.\n\n2. In batch order the residuals are (+1, −1, −1, +1, +1, −1, −1, +1) minutes. For B06, ŷ = 28 and the recorded time is 27, so e = −1: the line predicted one minute too high. These residuals have even spread and no increasing or decreasing trend. With eight batches this cannot establish a normal error distribution, and independence must come from the design.\n\n3. At six bundles the fitted time is 28 minutes. SSE = 8, s = √(8/6) ≈ 1.155, x̄ = 4.5, Σ(xᵢ − x̄)² = 42, and h ≈ 0.1786. The mean interval is about [26.81, 29.19] minutes. The new-batch prediction interval is [24.93, 31.07] minutes because it includes the variation of one future batch. Treat both as illustrations under the stated assumptions, not verified forecasts.\n\n4. Including R01 gives slope ≈ 2.3091 and R² ≈ 0.9442. Its x is far from the routine observations and the slope changes appreciably when it is included. A high R² does not prevent this. The rush record is outside the routine setup, not necessarily wrong. Keep the routine fit for the defined target and collect routine jobs at larger sizes before predicting there.",
        "1. Đường cho lô chạy thường là ŷ = 10 + 3x, với x từ 1 đến 8. R² ≈ 0,9793. Khi thêm một bó, thời gian trung bình dự đoán tăng ba phút trong điều kiện đã xét. Hệ số chặn là giá trị mô hình tại 0 bó, ngoài miền dữ liệu; đó không phải thời gian chuẩn bị đã đo.\n\n2. Theo thứ tự lô, phần dư là (+1, −1, −1, +1, +1, −1, −1, +1) phút. Với B06, ŷ = 28 còn thời gian ghi được là 27, nên e = −1: đường dự đoán cao hơn một phút. Các phần dư có độ phân tán đều và không có xu hướng tăng hoặc giảm. Tám lô chưa đủ để xác nhận phân phối sai số chuẩn; còn tính độc lập phải xét từ thiết kế.\n\n3. Tại sáu bó, thời gian dự đoán là 28 phút. SSE = 8, s = √(8/6) ≈ 1,155, x̄ = 4,5, Σ(xᵢ − x̄)² = 42 và h ≈ 0,1786. Khoảng cho trung bình xấp xỉ [26,81; 29,19] phút. Khoảng dự đoán cho lô mới là [24,93; 31,07] phút vì tính thêm dao động của một lô tương lai. Cả hai là minh họa theo giả định đã nêu, không phải dự báo đã được kiểm chứng.\n\n4. Thêm R01 cho độ dốc ≈ 2,3091 và R² ≈ 0,9442. Giá trị x nằm xa các lô chạy thường và độ dốc đổi đáng kể khi đưa điểm vào. R² cao không ngăn được điều đó. Bản ghi chạy gấp nằm ngoài điều kiện chạy thường, không nhất thiết bị sai. Giữ mô hình theo phạm vi đã định và thu thêm dữ liệu lô chạy thường ở cỡ lớn trước khi dự đoán tại đó.",
      ),
    ),
  },
});
