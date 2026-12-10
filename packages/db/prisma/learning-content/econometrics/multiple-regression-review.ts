import type { Pair } from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import {
  interpretationPool,
  sectionReview,
  type InterpretationCase,
} from "./review-tools";

const cases: readonly InterpretationCase[] = [
  [
    p(
      "A regression predicts delivery cost from kilometers and tonnes; the distance slope is 0.8 thousand đồng per kilometer.",
      "Hồi quy dự đoán chi phí giao hàng theo quãng đường và tấn hàng; hệ số quãng đường là 0,8 nghìn đồng/km.",
    ),
    p(
      "At the same tonnage, one additional kilometer is associated with 0.8 thousand đồng more in fitted cost.",
      "Khi khối lượng hàng như nhau, thêm 1 km đi kèm chi phí dự đoán tăng 0,8 nghìn đồng.",
    ),
    p(
      "Report the fixed predictor and the cost and distance units.",
      "Báo rõ biến giữ nguyên và đơn vị của chi phí lẫn quãng đường.",
    ),
    p(
      "Cost rises by 0.8% per kilometer regardless of what happens to tonnage.",
      "Chi phí tăng 0,8% mỗi km bất kể khối lượng hàng thay đổi thế nào.",
    ),
    p(
      "Combine the two slopes into a single cost estimate without specifying either predictor change.",
      "Gộp hai hệ số thành một mức chi phí mà không nêu các biến thay đổi bao nhiêu.",
    ),
  ],
  [
    p(
      "A regression's predictors range from 50 to 120 beds and from 200 to 400 visits; an analyst interprets the intercept literally.",
      "Hai biến giải thích trong mẫu nằm trong khoảng 50–120 giường và 200–400 lượt khám; chuyên viên muốn diễn giải trực tiếp hệ số chặn.",
    ),
    p(
      "The intercept is the fitted value when both inputs are zero, outside the observed combinations.",
      "Hệ số chặn là giá trị dự đoán khi cả hai đầu vào bằng 0, ngoài các tổ hợp đã quan sát.",
    ),
    p(
      "Prefer comparisons within observed combinations of beds and visits.",
      "Ưu tiên so sánh trong các tổ hợp số giường và lượt khám đã quan sát.",
    ),
    p(
      "The intercept measures the typical outcome in the observed facilities.",
      "Hệ số chặn đo kết quả điển hình của các cơ sở trong mẫu.",
    ),
    p(
      "Treat the origin as observed because it is on the fitted surface.",
      "Coi điểm gốc là đã quan sát vì nó nằm trên mặt hồi quy.",
    ),
  ],
  [
    p(
      "The baseline uses 80 stores. Adding opening date as a control leaves 60 complete stores.",
      "Mô hình ban đầu dùng 80 cửa hàng. Thêm ngày khai trương làm biến kiểm soát thì chỉ còn 60 cửa hàng đủ dữ liệu.",
    ),
    p(
      "The published slope difference mixes the effect of changing rows with that of adding a control.",
      "Chênh lệch hệ số đã báo trộn ảnh hưởng của việc đổi tập quan sát với việc thêm biến kiểm soát.",
    ),
    p(
      "Refit the baseline on the same 60 stores before comparing slopes.",
      "Ước lượng lại mô hình ban đầu trên đúng 60 cửa hàng trước khi so hệ số.",
    ),
    p(
      "All of the difference comes from controlling for date.",
      "Toàn bộ chênh lệch đến từ việc kiểm soát ngày khai trương.",
    ),
    p(
      "Compare the coefficients after recording only that both regressions use store data.",
      "Chỉ ghi rằng cả hai mô hình dùng dữ liệu cửa hàng, rồi so hệ số.",
    ),
  ],
  [
    p(
      "A report adds a control after dropping customers with missing sector codes, without recording their IDs.",
      "Báo cáo thêm biến kiểm soát sau khi loại khách hàng thiếu mã ngành, nhưng không lưu mã các khách bị loại.",
    ),
    p(
      "It is not possible to verify that the two models use identical rows from the reported sample sizes alone.",
      "Chỉ từ cỡ mẫu đã báo thì không kiểm chứng được hai mô hình dùng đúng các dòng giống nhau.",
    ),
    p(
      "Record eligibility and excluded IDs so the estimation sample can be reproduced.",
      "Lưu điều kiện đưa vào mẫu và mã đã loại để tái lập mẫu ước lượng.",
    ),
    p(
      "Any two samples of the same size are interchangeable for estimating a coefficient.",
      "Hai mẫu cùng cỡ có thể thay cho nhau khi ước lượng hệ số.",
    ),
    p(
      "Drop an arbitrary matching number of rows from the baseline.",
      "Loại ngẫu nhiên cùng số dòng ở mô hình ban đầu.",
    ),
  ],
  [
    p(
      "An analyst removes department averages from hours but uses raw pay in the second regression.",
      "Chuyên viên đã trừ số giờ trung bình theo phòng, nhưng hồi quy bước hai vẫn dùng lương gốc.",
    ),
    p(
      "This is not the residual-on-residual fit. With the same rows and exact linear adjustment, the slope can still agree because the adjusted hours are orthogonal to the controls.",
      "Đây không phải hồi quy hai dãy phần dư. Nếu dùng cùng các dòng và điều chỉnh tuyến tính đúng cách, hệ số góc vẫn có thể trùng vì phần dư của số giờ trực giao với các biến kiểm soát.",
    ),
    p(
      "Use the same rows and control design to residualize pay as well, then verify the full-model slope.",
      "Dùng cùng tập quan sát và cùng thiết kế biến kiểm soát để tính phần dư của lương, rồi đối chiếu hệ số của mô hình đầy đủ.",
    ),
    p(
      "Partialling out means subtracting only the overall mean of the outcome.",
      "Tách phần biến thiên theo biến kiểm soát nghĩa là chỉ trừ trung bình chung của Y.",
    ),
    p(
      "Choose different control groups for the two auxiliary regressions.",
      "Dùng hai bộ biến kiểm soát khác nhau cho hai hồi quy phụ.",
    ),
  ],
  [
    p(
      "Residualizing both sides reproduces the full-model slope; an analyst wants to copy the secondary fit's standard error.",
      "Hồi quy hai dãy phần dư cho cùng hệ số với mô hình đầy đủ; chuyên viên muốn lấy sai số chuẩn của hồi quy phụ.",
    ),
    p(
      "Equality of slopes does not justify copying a conventional standard error from the auxiliary fit.",
      "Hệ số bằng nhau không phải căn cứ để lấy nguyên sai số chuẩn cổ điển từ hồi quy phụ.",
    ),
    p(
      "Use the full model and its degrees of freedom for conventional inference.",
      "Dùng mô hình đầy đủ và số bậc tự do của nó khi suy diễn theo cách cổ điển.",
    ),
    p(
      "Every coefficient and standard error in both output tables is interchangeable.",
      "Mọi hệ số và sai số chuẩn trong hai bảng kết quả đều có thể dùng thay nhau.",
    ),
    p(
      "Replace the full model's residual degrees of freedom with the auxiliary fit's.",
      "Thay số bậc tự do của phần dư mô hình đầy đủ bằng số của hồi quy phụ.",
    ),
  ],
  [
    p(
      "Premium packaging raises profit at fixed price and is more common for high-price products.",
      "Bao bì cao cấp làm lợi nhuận tăng khi giữ giá cố định và phổ biến hơn ở sản phẩm giá cao.",
    ),
    p(
      "In the stated two-predictor linear model, omitting packaging shifts the simple price slope upward.",
      "Trong mô hình tuyến tính hai biến giải thích đã nêu, bỏ bao bì làm hệ số giá của hồi quy đơn cao hơn.",
    ),
    p(
      "Check both relationships: packaging with profit and packaging with price.",
      "Kiểm tra cả hai mối liên hệ: bao bì với lợi nhuận và bao bì với giá.",
    ),
    p(
      "A positive packaging coefficient guarantees that omitting it shifts the price slope downward.",
      "Hệ số bao bì dương bảo đảm bỏ biến này làm hệ số giá giảm.",
    ),
    p(
      "Infer the sign from the average price alone.",
      "Suy dấu chệch chỉ từ giá trung bình.",
    ),
  ],
  [
    p(
      "Weekend exposure raises sales at fixed advertising spend, but weekend exposure is negatively related to that spend.",
      "Xuất hiện vào cuối tuần làm doanh số tăng khi giữ mức chi quảng cáo; yếu tố cuối tuần liên hệ âm với mức chi đó.",
    ),
    p(
      "If the two-predictor linear assumptions hold, omitting exposure shifts the simple advertising slope downward.",
      "Nếu các giả định của mô hình tuyến tính hai biến đúng, bỏ qua yếu tố cuối tuần làm hệ số chi quảng cáo trong hồi quy đơn thấp hơn.",
    ),
    p(
      "Check that both signs refer to comparisons in the same target population.",
      "Kiểm tra hai dấu đều nói đến các phép so sánh trong cùng tổng thể.",
    ),
    p(
      "The omitted variable always shifts the slope in the direction of its own coefficient.",
      "Biến bị bỏ sót luôn làm hệ số dịch theo cùng chiều với hệ số của chính biến đó.",
    ),
    p(
      "Use the implied sign to claim the remaining model is automatically causal.",
      "Dùng dấu chệch để khẳng định mô hình còn lại đương nhiên có ý nghĩa nhân quả.",
    ),
  ],
  [
    p(
      "A measured factor affects units sold but is uncorrelated with the sole predictor in the target population.",
      "Một yếu tố đã đo có ảnh hưởng đến số sản phẩm bán ra nhưng không tương quan với biến giải thích duy nhất trong tổng thể.",
    ),
    p(
      "It contributes no omitted-variable slope bias in the stated two-predictor linear model.",
      "Trong mô hình tuyến tính hai biến đã nêu, yếu tố đó không góp phần gây chệch hệ số góc khi bị bỏ sót.",
    ),
    p(
      "Distinguish that conclusion from whether including the factor might improve fit.",
      "Tách kết luận đó khỏi câu hỏi liệu thêm yếu tố này có cải thiện độ khớp hay không.",
    ),
    p(
      "Any relevant outcome predictor necessarily biases the slope if omitted.",
      "Mọi biến ảnh hưởng đến Y đều làm chệch hệ số khi bị bỏ sót.",
    ),
    p(
      "Infer zero correlation from observing both variables in the same file.",
      "Suy ra không tương quan chỉ vì hai biến nằm trong cùng một tệp.",
    ),
  ],
  [
    p(
      "A policy coefficient changes after adding spending recorded after the policy began.",
      "Hệ số chính sách đổi khi thêm mức chi tiêu được ghi sau khi chính sách bắt đầu.",
    ),
    p(
      "The coefficient change is a sensitivity result, not proof the new control is appropriate.",
      "Hệ số đổi cho thấy kết quả nhạy với mô hình; chưa chứng minh biến kiểm soát mới là phù hợp.",
    ),
    p(
      "Ask whether the policy could have affected spending before controlling for it.",
      "Xem chính sách có thể đã ảnh hưởng đến chi tiêu không trước khi đưa biến đó vào.",
    ),
    p(
      "The model with more controls must be closer to the causal effect.",
      "Mô hình có nhiều biến kiểm soát hơn chắc chắn gần tác động nhân quả hơn.",
    ),
    p(
      "Keep the control solely because it makes the p-value smaller.",
      "Giữ biến chỉ vì nó làm giá trị p nhỏ đi.",
    ),
  ],
  [
    p(
      "Two price columns report exactly the same prices in đồng and thousands of đồng.",
      "Hai cột giá ghi đúng cùng mức giá, một cột theo đồng và một cột theo nghìn đồng.",
    ),
    p(
      "The model cannot estimate separate coefficients for the columns.",
      "Mô hình không thể ước lượng hai hệ số riêng cho hai cột.",
    ),
    p(
      "Use one encoding and document its units.",
      "Chọn một cách ghi và nêu rõ đơn vị.",
    ),
    p(
      "The coefficients estimate two independent price effects.",
      "Hai hệ số đo hai tác động giá độc lập.",
    ),
    p(
      "Convert both columns to the same unit and keep them both.",
      "Đổi cả hai cột về cùng đơn vị rồi giữ cả hai.",
    ),
  ],
  [
    p(
      "Staff size and floor area are very closely related but are not exact linear copies.",
      "Số nhân viên và diện tích mặt bằng liên hệ rất chặt nhưng không phải bản sao tuyến tính chính xác.",
    ),
    p(
      "Separate slopes can be estimable while having low precision.",
      "Vẫn có thể ước lượng riêng các hệ số, nhưng độ chính xác có thể thấp.",
    ),
    p(
      "Inspect the independent variation and report uncertainty in each slope.",
      "Xem phần biến thiên độc lập và báo độ bất định của từng hệ số.",
    ),
    p(
      "Anything short of perfect collinearity has no effect on slope precision.",
      "Nếu chưa đa cộng tuyến hoàn hảo thì độ chính xác hệ số không bị ảnh hưởng.",
    ),
    p(
      "Remove a control without considering its role in the research question.",
      "Bỏ biến kiểm soát mà không xem vai trò của nó đối với câu hỏi nghiên cứu.",
    ),
  ],
  [
    p(
      "A fitting program shows a missing coefficient for the second of two redundant predictors.",
      "Phần mềm hiện một hệ số bị thiếu cho biến thứ hai trong hai biến thừa thông tin.",
    ),
    p(
      "The software may be indicating a parameter it cannot estimate separately.",
      "Phần mềm có thể đang báo một tham số không thể ước lượng riêng.",
    ),
    p(
      "Inspect the model matrix for exact dependencies before interpreting the result.",
      "Kiểm tra ma trận biến giải thích có phụ thuộc tuyến tính hoàn toàn không trước khi diễn giải.",
    ),
    p(
      "The omitted coefficient proves the second predictor has zero effect.",
      "Hệ số bị bỏ chứng minh biến thứ hai không có tác động.",
    ),
    p(
      "Replace the missing coefficient with a reported estimate of zero.",
      "Điền hệ số bị thiếu bằng giá trị ước lượng 0 trong báo cáo.",
    ),
  ],
  [
    p(
      "With staffing controls included, only a few workplaces differ in hours at similar staffing levels.",
      "Khi đã xét số nhân viên, chỉ một số ít nơi làm việc có số giờ khác nhau ở mức nhân sự tương đương.",
    ),
    p(
      "The sample has limited independent information for the hours coefficient.",
      "Mẫu có ít thông tin độc lập để ước lượng hệ số số giờ.",
    ),
    p(
      "Report the uncertainty and seek observations that broaden those useful comparisons.",
      "Báo độ bất định và tìm thêm quan sát giúp mở rộng các phép so sánh đó.",
    ),
    p(
      "Including an additional control always improves precision.",
      "Thêm biến kiểm soát luôn làm ước lượng chính xác hơn.",
    ),
    p(
      "Ignore the scarcity of comparable observations because the total sample is large.",
      "Bỏ qua việc thiếu quan sát có thể so sánh vì tổng số dòng lớn.",
    ),
  ],
  [
    p(
      "A nested OLS model adds a control using the same outcome, rows and intercept as the baseline.",
      "Mô hình OLS mở rộng thêm một biến kiểm soát và giữ nguyên Y, tập quan sát và hệ số chặn như mô hình gốc.",
    ),
    p("Ordinary R-squared cannot decrease.", "R bình phương không thể giảm."),
    p(
      "Read any in-sample gain separately from evidence of prediction on unused observations.",
      "Đọc mức tăng độ khớp trong mẫu riêng với bằng chứng dự đoán trên quan sát chưa dùng.",
    ),
    p(
      "An increase in ordinary R-squared proves the added control improves future predictions.",
      "R bình phương tăng chứng minh biến mới cải thiện dự đoán trong tương lai.",
    ),
    p(
      "Select the forecasting model solely by highest in-sample R-squared.",
      "Chỉ chọn mô hình dự báo theo R bình phương trong mẫu lớn nhất.",
    ),
  ],
  [
    p(
      "Adding a control on the same sample leaves residual squares almost unchanged, but uses one more coefficient.",
      "Trên cùng mẫu, thêm biến kiểm soát làm tổng bình phương phần dư gần như không đổi nhưng cần thêm một hệ số.",
    ),
    p("Adjusted R-squared can fall.", "R bình phương hiệu chỉnh có thể giảm."),
    p(
      "Compare the reduction in residual squares with the lost degree of freedom.",
      "So mức giảm của tổng bình phương phần dư với việc mất một bậc tự do.",
    ),
    p(
      "Adjusted fit cannot decrease in nested OLS because ordinary fit cannot.",
      "R bình phương hiệu chỉnh không thể giảm trong OLS lồng nhau vì R bình phương không giảm.",
    ),
    p(
      "Ignore the extra coefficient when calculating adjusted fit.",
      "Không tính hệ số mới khi tính độ khớp hiệu chỉnh.",
    ),
  ],
  [
    p(
      "A report compares R-squared for raw sales and for the logarithm of sales.",
      "Báo cáo so R bình phương khi dùng doanh số gốc với khi dùng logarit doanh số.",
    ),
    p(
      "The values describe fits to different outcomes and are not a direct ranking for the original sales target.",
      "Hai chỉ số mô tả độ khớp với hai biến kết quả khác nhau, không xếp hạng trực tiếp mô hình theo mục tiêu dự đoán doanh số gốc.",
    ),
    p(
      "If the goal is prediction in original sales units, compare predicted sales on the same held-out rows.",
      "Nếu mục tiêu là dự đoán theo đơn vị doanh số gốc, hãy so các mức dự đoán trên đúng cùng tập dữ liệu để riêng.",
    ),
    p(
      "R-squared can always rank models regardless of outcome transformation.",
      "R bình phương luôn xếp hạng được các mô hình bất kể biến đổi biến kết quả.",
    ),
    p(
      "Compare outcomes without stating how model predictions return to the original units.",
      "So kết quả mà không nêu cách đưa dự đoán về đơn vị gốc.",
    ),
  ],
  [
    p(
      "The baseline and larger model report the same number of rows, but each excludes a different region.",
      "Mô hình gốc và mô hình nhiều biến báo cùng số dòng, nhưng mỗi mô hình loại một vùng khác nhau.",
    ),
    p(
      "Ordinary fit is not a controlled nested-model comparison on those reports.",
      "Độ khớp thông thường trong hai báo cáo không phải phép so sánh mô hình lồng nhau trên cùng dữ liệu.",
    ),
    p(
      "Recompute both fits on identical eligible records.",
      "Ước lượng lại cả hai mô hình trên đúng cùng các bản ghi đủ điều kiện.",
    ),
    p(
      "The same row count is enough to ensure an identical estimation sample.",
      "Cùng số dòng là đủ để bảo đảm mẫu ước lượng giống nhau.",
    ),
    p(
      "Respond only by increasing the displayed precision of R-squared.",
      "Chỉ tăng số chữ số hiển thị của R bình phương.",
    ),
  ],
  [
    p(
      "Full-model and partial-out slopes are compared after auxiliary regressions were run with different missing-value exclusions.",
      "So hệ số của mô hình đầy đủ với hồi quy phần dư sau khi hai hồi quy phụ đã loại giá trị thiếu theo cách khác nhau.",
    ),
    p(
      "The equality cannot be checked without aligning the estimation rows.",
      "Không thể đối chiếu tính bằng nhau khi các dòng dùng để ước lượng chưa khớp.",
    ),
    p(
      "Use the intersection of complete rows and the same controls in every step.",
      "Dùng phần giao các dòng đầy đủ và cùng biến kiểm soát ở mọi bước.",
    ),
    p(
      "Differences in estimation rows do not matter for the residual-on-residual comparison.",
      "Đổi tập quan sát không ảnh hưởng đến so sánh hồi quy hai dãy phần dư.",
    ),
    p(
      "Match the residual vectors by position without checking record IDs.",
      "Ghép hai dãy phần dư theo thứ tự mà không kiểm mã bản ghi.",
    ),
  ],
  [
    p(
      "A new case has a combination of capacity and usage far outside all observed combinations.",
      "Một hồ sơ mới có tổ hợp công suất và mức sử dụng nằm rất xa mọi tổ hợp đã quan sát.",
    ),
    p(
      "A numerical prediction need not be well supported at that combination.",
      "Mô hình có thể trả số dự đoán nhưng dữ liệu chưa chắc đủ căn cứ cho tổ hợp đó.",
    ),
    p(
      "Check joint predictor support and qualify the prediction before using it.",
      "Kiểm tra phạm vi tổ hợp biến giải thích đã quan sát và nêu giới hạn trước khi dùng dự đoán.",
    ),
    p(
      "The fitted formula guarantees reliability on every joint combination of predictors.",
      "Công thức đã khớp bảo đảm đáng tin với mọi tổ hợp biến giải thích.",
    ),
    p(
      "Use training fit as a substitute for observations near the new case.",
      "Dùng độ khớp huấn luyện thay cho dữ liệu gần hồ sơ mới.",
    ),
  ],
];

const match: readonly Pair[] = [
  [
    p("Partial slope", "Hệ số góc riêng phần"),
    p(
      "Fitted outcome difference per unit of one predictor at fixed values of the others",
      "Chênh lệch của Y dự đoán khi một biến tăng một đơn vị và các biến khác giữ nguyên",
    ),
  ],
  [
    p("Residualized predictor", "Phần dư của biến giải thích"),
    p(
      "Variation in the input remaining after a linear adjustment for the controls",
      "Phần biến thiên của đầu vào còn lại sau khi đã điều chỉnh tuyến tính theo các biến kiểm soát",
    ),
  ],
  [
    p("Perfect collinearity", "Đa cộng tuyến hoàn hảo"),
    p(
      "Exact linear dependence that prevents estimation of separate coefficients",
      "Phụ thuộc tuyến tính chính xác khiến không thể ước lượng riêng các hệ số",
    ),
  ],
  [
    p("Omitted-variable bias", "Chệch do bỏ sót biến"),
    p(
      "A shift arising when an omitted outcome determinant also varies systematically with the input",
      "Độ chệch xuất hiện khi yếu tố bị bỏ sót vừa ảnh hưởng Y vừa biến thiên có hệ thống theo đầu vào",
    ),
  ],
  [
    p("Residual degrees of freedom", "Bậc tự do của phần dư"),
    p(
      "For full-rank OLS with an intercept, the row count minus fitted coefficient count",
      "Trong OLS có hệ số chặn và hạng đầy đủ, số dòng trừ số hệ số phải ước lượng",
    ),
  ],
  [
    p("Adjusted R-squared", "R bình phương hiệu chỉnh"),
    p(
      "In-sample fit measure that accounts for the number of regressors",
      "Thước đo độ khớp trong mẫu có tính đến số biến giải thích",
    ),
  ],
];
const diagnose: readonly Pair[] = [
  [
    p(
      "The models use incompatible missing-data exclusions.",
      "Mỗi mô hình loại giá trị thiếu theo cách khác nhau.",
    ),
    p(
      "Refit every model on the same complete rows.",
      "Ước lượng lại mọi mô hình trên đúng cùng các dòng đủ dữ liệu.",
    ),
  ],
  [
    p(
      "Two columns are exact conversions of the same measure.",
      "Hai cột là hai cách quy đổi chính xác của cùng một đại lượng.",
    ),
    p(
      "Retain one encoding and state its unit.",
      "Giữ một cách đo và nêu rõ đơn vị.",
    ),
  ],
  [
    p(
      "Independent variation in one input is scarce but nonzero.",
      "Biến thiên độc lập của một đầu vào rất ít nhưng không bằng 0.",
    ),
    p(
      "Inspect uncertainty and seek more informative input combinations.",
      "Xem độ bất định và tìm thêm các tổ hợp đầu vào có nhiều thông tin hơn.",
    ),
  ],
  [
    p(
      "An added control could occur as a consequence of the intervention.",
      "Biến kiểm soát mới có thể là hệ quả của can thiệp.",
    ),
    p(
      "Review timing and the target effect before conditioning on the control.",
      "Xem lại thời điểm và tác động cần ước lượng trước khi đưa biến vào mô hình.",
    ),
  ],
  [
    p(
      "Fit improves in sample and the only objective is future prediction.",
      "Độ khớp trong mẫu tăng nhưng mục tiêu duy nhất là dự đoán sau này.",
    ),
    p(
      "Compare models on an appropriate period or sample set aside for validation.",
      "So các mô hình trên giai đoạn hoặc tập dữ liệu phù hợp được để riêng để đánh giá.",
    ),
  ],
  [
    p(
      "An analyst reported an auxiliary regression's error as if no controls had been estimated.",
      "Chuyên viên báo sai số của hồi quy phụ như thể chưa ước lượng các biến kiểm soát.",
    ),
    p(
      "Use inference from the full model rather than treating auxiliary degrees of freedom as identical.",
      "Dùng suy diễn từ mô hình đầy đủ thay vì coi bậc tự do của hồi quy phụ là giống hệt.",
    ),
  ],
];

export function multipleRegressionPool() {
  return interpretationPool("econometrics-multiple", cases, match, diagnose);
}

export function multipleRegressionReview() {
  return sectionReview(multipleRegressionPool());
}
