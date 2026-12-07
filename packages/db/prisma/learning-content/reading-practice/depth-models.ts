import { deepen, p, type ReadingExpansion } from "../reading-depth";

export const editedErrorCostReading =
  "data-mining-evaluation-uel-mining-evaluation-trace";

export const modelDepth = {
  [editedErrorCostReading]: deepen(
    p(
      "A classifier can make two mistakes: flag a case that was not a real problem, or miss a case that was. Accuracy treats these mistakes alike. Decision cost assigns each mistake a consequence so a team can compare rules on the same set of cases. The cost units below are illustrative workload equivalents, not currency.",
      "Bộ phân lớp có hai lỗi: cảnh báo ca không có vấn đề thật hoặc bỏ sót ca có vấn đề. Độ chính xác chung coi hai lỗi như nhau. Chi phí quyết định gán hệ quả cho từng lỗi để so quy tắc trên cùng tập hồ sơ. Đơn vị dưới đây là công sức quy đổi để minh họa, không phải tiền.",
    ),
    p(
      "Let `a` count false alerts, `b` count missed cases and `c` be the cost per miss. A false alert costs one unit here. Multiply the missed count by its unit cost, then add the cost of false alerts. Do not multiply both counts by `c`: the cost of a false alert is fixed separately.",
      "Gọi `a` là số cảnh báo sai, `b` là số ca bỏ sót và `c` là chi phí mỗi ca bỏ sót. Một cảnh báo sai tốn một đơn vị. Nhân số ca bỏ sót với chi phí mỗi ca rồi cộng chi phí cảnh báo sai. Không nhân cả hai số đếm với `c` vì chi phí cảnh báo sai được quy định riêng.",
    ),
    p(
      "For the example above, the false alerts cost 30 × 1 = 30 units. The missed cases cost 5 × 6 = 30 units. Adding the two components gives **60 units**. The console prints the cost, not the number of mistakes (which is 35).",
      "Trong ví dụ, cảnh báo sai tốn 30 × 1 = 30 đơn vị. Ca bỏ sót tốn 5 × 6 = 30 đơn vị. Cộng hai phần cho **60 đơn vị**. Kết quả in là chi phí, không phải số lỗi (35).",
    ),
    p(
      "Changing only the final value to 4 makes the missed cases cost 5 × 4 = 20 units. False-alert cost stays at 30, so the total becomes **50 units**. The 10-unit decrease comes entirely from the cost assumption, not from better predictions or fewer errors.",
      "Chỉ đổi giá trị cuối thành 4 thì ca bỏ sót tốn 5 × 4 = 20 đơn vị. Chi phí cảnh báo sai vẫn là 30 nên tổng còn **50 đơn vị**. Mức giảm 10 đơn vị hoàn toàn do giả định chi phí, không phải dự báo tốt hơn hay ít lỗi hơn.",
    ),
    p(
      "On the same validation cases, threshold A gives 18 false alerts and 6 misses; B gives 30 false alerts and 3 misses. If misses cost 5 units and false alerts cost 1, compare the costs. Then suppose misses cost 3 units instead.",
      "Trên cùng các ca xác thực, ngưỡng A cho 18 cảnh báo sai và 6 bỏ sót; B cho 30 cảnh báo sai và 3 bỏ sót. Nếu ca bỏ sót tốn 5 đơn vị, cảnh báo sai tốn 1, hãy so chi phí. Sau đó giả sử mỗi ca bỏ sót chỉ tốn 3 đơn vị.",
    ),
    p(
      "At 5 units per miss, A costs 18 + 6×5 = **48** and B costs 30 + 3×5 = **45**, so B costs less. At 3, A costs **36** and B costs **39**; A now costs less. Compare total alerts against review capacity as a separate check before selecting a threshold.",
      "Với 5 đơn vị mỗi ca bỏ sót, A tốn 18 + 6×5 = **48**, B tốn 30 + 3×5 = **45**, nên B rẻ hơn. Với 3, A tốn **36**, B tốn **39**; A trở thành phương án rẻ hơn. Còn phải đối chiếu tổng cảnh báo với năng lực rà soát trước khi chọn ngưỡng.",
    ),
  ),
  "data-mining-evaluation-matrix-concept": deepen(
    p(
      "The positive label is whichever outcome you have chosen to detect; it does not mean desirable. If late payment is positive, a missed late payment contributes to a false negative and an incorrectly flagged on-time payment contributes to a false positive.",
      "Nhãn dương là kết quả đã chọn để phát hiện, không có nghĩa là tốt. Nếu trả trễ là dương, khoản trả trễ bị bỏ sót là âm tính giả còn khoản trả đúng hạn bị cảnh báo nhầm là dương tính giả.",
    ),
    p(
      "Draw the predicted groups across columns and the actual groups along rows. For precision, read down the predicted-positive column. For recall, read across the actual-positive row. Accuracy divides the two diagonal counts by the whole dataset.",
      "Đặt nhóm dự báo theo cột và nhóm thực tế theo hàng. Với độ chính xác dương, đọc dọc cột dự báo dương. Với độ bao phủ dương, đọc ngang hàng thực dương. Độ chính xác chung lấy tổng hai ô chéo chia toàn bộ tập dữ liệu.",
    ),
    p(
      "| Actual | Flagged | Not flagged |\n| --- | ---: | ---: |\n| Late | 12 | 8 |\n| On time | 18 | 62 |\n\nThere are 30 flags, 20 real late cases and 100 total. Precision is 12/30 = **40%**, recall is 12/20 = **60%**, and accuracy is (12+62)/100 = **74%**. The review team sees 30 flags, only 12 of which are true.",
      "| Thực tế | Có cảnh báo | Không cảnh báo |\n| --- | ---: | ---: |\n| Trả trễ | 12 | 8 |\n| Đúng hạn | 18 | 62 |\n\nCó 30 cảnh báo, 20 ca thực trả trễ và 100 ca tổng cộng. Độ chính xác dương là 12/30 = **40%**; độ bao phủ dương là 12/20 = **60%**; độ chính xác chung là (12+62)/100 = **74%**. Đội rà soát nhận 30 cảnh báo, chỉ 12 đúng.",
    ),
    p(
      "If a lower threshold catches two previously missed cases but flags five more on-time cases, recall rises to 14/20 = 70%. Precision falls to 14/37 ≈ 37.84%. A lower threshold can help coverage and increase work at the same time.",
      "Nếu hạ ngưỡng bắt thêm hai ca từng bỏ sót nhưng cảnh báo nhầm thêm năm ca đúng hạn, độ bao phủ tăng lên 14/20 = 70%. Độ chính xác dương giảm xuống 14/37 ≈ 37,84%. Hạ ngưỡng có thể tăng bao phủ đồng thời tăng tải.",
    ),
    p(
      "A threshold gives 16 correct flags, 4 wrong flags and 4 missed positives. What share of flagged cases is actually positive, and what share of actual positives was caught?",
      "Một ngưỡng cho 16 cảnh báo đúng, 4 cảnh báo sai và bỏ sót 4 ca dương. Bao nhiêu phần cảnh báo là thực dương, và bao nhiêu phần ca thực dương được phát hiện?",
    ),
    p(
      "Precision is **16/(16+4) = 80%** and recall is **16/(16+4) = 80%**. The denominators are equal by coincidence; the first is predicted positives, the second actual positives.",
      "Độ chính xác dương là **16/(16+4) = 80%**, độ bao phủ là **16/(16+4) = 80%**. Mẫu số bằng nhau do trùng hợp; thứ nhất là dự báo dương, thứ hai là thực dương.",
    ),
  ),
  "data-mining-visualization-distribution-concept": deepen(
    p(
      "A bin is a continuous interval such as 10 to under 30 million VND, not a product category. Each transfer enters exactly one bin. Define how boundary values are assigned before counting; otherwise a transfer exactly at 10 million might be counted twice or not at all.",
      "Khoảng tần suất là đoạn liên tục như từ 10 đến dưới 30 triệu đồng, không phải nhóm sản phẩm. Mỗi giao dịch chỉ vào một khoảng. Định nghĩa cách xếp điểm biên trước khi đếm; nếu không giao dịch đúng 10 triệu có thể bị đếm hai lần hoặc bỏ sót.",
    ),
    p(
      "For comparison, use the same bin edges and horizontal units. To make bar area equal a bin's share, calculate height = count ÷ total observations ÷ bin width. Relative density allows a fairer comparison of shape when sample sizes differ.",
      "Để so sánh, dùng cùng biên khoảng và đơn vị ngang. Để diện tích cột bằng tỷ trọng của khoảng, tính chiều cao = số quan sát ÷ tổng quan sát ÷ độ rộng khoảng. Mật độ tương đối giúp so hình dạng khi cỡ mẫu khác nhau.",
    ),
    p(
      "The 0–10 million and 10–30 million bins each hold 40 of 80 transfers. The first bar's relative density is 40/(80×10) = 0.05 per million VND; the second is 40/(80×20) = 0.025 per million. Their areas are each **0.50**, even though the narrower bar is twice as tall.",
      "Khoảng 0–10 triệu và 10–30 triệu mỗi khoảng có 40 trong 80 giao dịch. Mật độ tương đối cột đầu là 40/(80×10) = 0,05 mỗi triệu đồng; cột sau là 40/(80×20) = 0,025 mỗi triệu. Diện tích mỗi cột đều **0,50**, dù cột hẹp cao gấp hai.",
    ),
    p(
      "If both widths were equal, bar-height ratios would be enough to compare same-sample shares. With unequal widths, equal heights imply more mass in the wider bin, not equal mass.",
      "Nếu hai khoảng rộng bằng nhau, tỷ số chiều cao đủ để so tỷ trọng cùng mẫu. Nếu độ rộng khác, cùng chiều cao nghĩa là khoảng rộng chứa nhiều tỷ trọng hơn, không phải bằng nhau.",
    ),
    p(
      "A histogram has density 0.04 per minute over 0–5 minutes and 0.04 per minute over 5–15 minutes. Which interval contains a larger share?",
      "Biểu đồ có mật độ 0,04 mỗi phút ở khoảng 0–5 phút và 0,04 ở khoảng 5–15 phút. Khoảng nào có tỷ trọng lớn hơn?",
    ),
    p(
      "The first area is 5×0.04 = **20%** and the second is 10×0.04 = **40%**. Equal heights do not imply equal shares because the widths differ.",
      "Diện tích đầu là 5×0,04 = **20%**, sau là 10×0,04 = **40%**. Chiều cao bằng nhau không đồng nghĩa tỷ trọng bằng vì hai khoảng rộng khác nhau.",
    ),
  ),
  "financial-software-r-r-portfolios-covariance-concept": deepen(
    p(
      "Covariance measures whether the two returns tend to lie above or below their own means together. It has squared return units, unlike correlation, which is standardized. Diversification depends on co-movement as well as each asset's individual risk.",
      "Hiệp phương sai đo hai lợi suất thường cùng cao hoặc thấp hơn trung bình riêng của chúng hay không. Đơn vị là bình phương đơn vị lợi suất, khác tương quan đã chuẩn hóa. Đa dạng hóa phụ thuộc cả đồng biến động và rủi ro riêng.",
    ),
    p(
      "Align both assets by the same dates and frequency. For two assets, add the two squared-weight variance terms and the cross term 2 × weight A × weight B × covariance. The factor of two comes from the two matching off-diagonal entries of the covariance matrix.",
      "Căn hai tài sản theo cùng ngày và tần suất. Với hai tài sản, cộng hai hạng phương sai nhân bình phương trọng số và hạng chéo 2 × trọng số A × trọng số B × hiệp phương sai. Hệ số hai do hai ô ngoài đường chéo bằng nhau trong ma trận.",
    ),
    p(
      "For weights 0.5 and 0.5, each variance-4 asset contributes 0.5²×4 = 1. If covariance is zero, total variance is **2** and volatility is √2 ≈ 1.414 in original return units. If covariance is 4, the cross term is 2×0.5×0.5×4 = 2, giving **4** and volatility 2. The assets' individual standard deviations did not change.",
      "Với trọng số 0,5 và 0,5, mỗi tài sản phương sai 4 góp 0,5²×4 = 1. Nếu hiệp phương sai bằng 0, tổng phương sai là **2** và độ biến động √2 ≈ 1,414 theo đơn vị lợi suất gốc. Nếu hiệp phương sai bằng 4, hạng chéo là 2×0,5×0,5×4 = 2, cho phương sai **4** và độ biến động 2. Độ lệch chuẩn riêng không đổi.",
    ),
    p(
      "Negative covariance can reduce risk further, but a covariance estimate may become less representative during a crisis. Inspect aligned return plots and compare a stress scenario with higher co-movement before making a policy decision.",
      "Hiệp phương sai âm có thể giảm rủi ro thêm, nhưng ước lượng có thể kém đại diện trong khủng hoảng. Xem biểu đồ lợi suất đã căn ngày và so kịch bản căng thẳng có đồng biến động cao hơn trước khi quyết định.",
    ),
    p(
      "Keep the equal weights and variances of 4. What are portfolio variance and volatility if covariance is −2?",
      "Giữ trọng số bằng nhau và phương sai 4. Phương sai và độ biến động danh mục là bao nhiêu nếu hiệp phương sai −2?",
    ),
    p(
      "The total is 1 + 1 + 2×0.5×0.5×(−2) = **1** squared return unit. Its square root is **1** in the original unit. Averaging the individual volatilities would give 2 and ignore co-movement.",
      "Tổng là 1 + 1 + 2×0,5×0,5×(−2) = **1** đơn vị lợi suất bình phương. Căn của nó là **1** theo đơn vị gốc. Lấy trung bình độ biến động riêng sẽ cho 2 và bỏ đồng biến động.",
    ),
  ),
  "financial-software-r-r-ml-simple-fit-concept": deepen(
    p(
      "The intercept is the line's predicted outcome at input zero; the slope is the change in prediction per unit of input. A residual compares a known observation with its fitted prediction. It describes the error for that record, not the uncertainty of all future predictions.",
      "Hệ số chặn là dự báo của đường khi đầu vào bằng 0; hệ số góc là mức đổi dự báo khi đầu vào tăng một đơn vị. Phần dư so một quan sát đã biết với dự báo khớp. Nó mô tả sai số bản ghi đó, không phải độ bất định của mọi dự báo tương lai.",
    ),
    p(
      "Use earlier rows to estimate intercept and slope in `lm`, then freeze the coefficients before scoring later rows. Calculate the observed-minus-predicted residual with its sign and a separate squared or absolute error for comparisons. Compare with a simple baseline on the same later rows.",
      "Dùng dòng sớm để ước lượng hệ số chặn và góc trong `lm`, rồi giữ cố định trước khi chấm dòng về sau. Tính phần dư quan sát trừ dự báo có dấu và sai số bình phương hoặc tuyệt đối riêng để so. Đối chiếu mô hình mốc trên chính các dòng về sau đó.",
    ),
    p(
      "For `predicted = 20 + 2x`, at x = 5 the prediction is 30. An observed expense of 34 gives residual +4 and squared error 16. At x = 8, prediction is 36; an observed 34 would instead give −2 and squared error 4. The sign describes direction, whereas squaring describes penalty.",
      "Với `dự báo = 20 + 2x`, tại x = 5 dự báo 30. Chi phí quan sát 34 cho phần dư +4 và sai số bình phương 16. Tại x = 8 dự báo 36; nếu quan sát 34 thì phần dư −2 và sai số bình phương 4. Dấu cho biết hướng, bình phương cho biết mức phạt.",
    ),
    p(
      "The two examples have mean residual (4−2)/2 = 1, but mean absolute error (4+2)/2 = 3. Positive and negative residuals can cancel, so a small average signed error is not evidence of accurate individual forecasts.",
      "Hai ví dụ có phần dư trung bình (4−2)/2 = 1 nhưng sai số tuyệt đối trung bình (4+2)/2 = 3. Phần dư dương âm có thể triệt tiêu nên sai số có dấu trung bình nhỏ không chứng minh từng dự báo chính xác.",
    ),
    p(
      "Use the same line at x = 10 when actual cost is 37. Give the prediction, signed residual and squared error.",
      "Dùng cùng đường tại x = 10 khi chi phí thực là 37. Tính dự báo, phần dư có dấu và sai số bình phương.",
    ),
    p(
      "Prediction = **40**; residual = 37 − 40 = **−3**; squared error = **9**. The line overpredicts by three units.",
      "Dự báo = **40**; phần dư = 37 − 40 = **−3**; sai số bình phương = **9**. Đường dự báo cao hơn thực tế ba đơn vị.",
    ),
  ),
  "financial-software-r-r-volatility-variance-update-concept": deepen(
    p(
      "Generalized autoregressive conditional heteroskedasticity (GARCH) models changing variance. In GARCH(1,1), one term carries a recent squared surprise and one term carries the prior variance forecast. The square makes large surprises matter regardless of their sign.",
      "Mô hình phương sai có điều kiện thay đổi tự hồi quy tổng quát (GARCH) mô tả phương sai thay đổi. Trong GARCH(1,1), một hạng mang bình phương bất ngờ gần nhất, một hạng mang phương sai dự báo trước. Bình phương khiến bất ngờ lớn có tác động bất kể dấu.",
    ),
    p(
      "Read the update as constant + shock weight × squared innovation + persistence weight × prior variance. Confirm the squared innovation is a residual squared, not a raw return or its absolute value. Predict standard deviation only by taking the square root after computing variance.",
      "Đọc công thức là hằng số + trọng số cú sốc × bình phương đổi mới + trọng số bền × phương sai trước. Xác nhận đổi mới bình phương là phần dư bình phương, không phải lợi suất thô hay trị tuyệt đối. Chỉ lấy căn sau khi tính phương sai để ra độ lệch chuẩn.",
    ),
    p(
      "In the example, the constant contributes 0.2, the recent surprise 0.1×9 = 0.9, and persistence 0.8×4 = 3.2. Adding these gives **4.3 squared units**. The standard deviation forecast is √4.3 ≈ **2.07 units**. These are different scales.",
      "Trong ví dụ, hằng số góp 0,2, bất ngờ gần nhất 0,1×9 = 0,9, và tính bền 0,8×4 = 3,2. Cộng lại là **4,3 đơn vị bình phương**. Độ lệch chuẩn dự báo √4,3 ≈ **2,07 đơn vị**. Hai mức này khác thang đo.",
    ),
    p(
      "If the squared innovation falls from 9 to 1 while prior variance remains 4, only the shock term changes. Variance drops by 0.1×(9−1) = 0.8 to **3.5**. A low current shock does not erase persistent variability immediately.",
      "Nếu đổi mới bình phương giảm từ 9 xuống 1 trong khi phương sai trước vẫn 4, chỉ hạng cú sốc đổi. Phương sai giảm 0,1×(9−1) = 0,8 còn **3,5**. Cú sốc nhỏ hiện tại không xóa ngay biến động được duy trì.",
    ),
    p(
      "Keep the original squared innovation 9, but set prior variance to 2 instead of 4. Compute the new variance and identify the changed contribution.",
      "Giữ đổi mới bình phương ban đầu 9, nhưng đặt phương sai trước là 2 thay cho 4. Tính phương sai mới và chỉ phần đóng góp thay đổi.",
    ),
    p(
      "New variance is 0.2 + 0.9 + 0.8×2 = **2.7 squared units**. The persistence contribution falls from 3.2 to 1.6; neither the constant nor the shock term changes.",
      "Phương sai mới là 0,2 + 0,9 + 0,8×2 = **2,7 đơn vị bình phương**. Đóng góp tính bền giảm từ 3,2 xuống 1,6; hằng số và hạng cú sốc giữ nguyên.",
    ),
  ),
  "financial-software-r-r-risk-var-concept": deepen(
    p(
      "A Value at Risk estimate is incomplete without three labels: whose portfolio, how long a horizon, and at what probability level. A positive loss convention means large positive values are bad. A daily 95% estimate is not a 95% statement about next month's loss.",
      "Ước lượng Giá trị chịu rủi ro chưa đầy đủ nếu thiếu ba nhãn: danh mục nào, kỳ dài bao lâu và mức xác suất nào. Quy ước lỗ dương nghĩa là số dương lớn bất lợi. Ước lượng 95% theo ngày không phải phát biểu 95% về lỗ tháng tới.",
    ),
    p(
      "First convert returns or profit and loss into the same daily loss unit. Sort losses from small to large and use a documented empirical quantile rule. To backtest, compare each future observation with the forecast that existed before that day; do not reestimate using the day you are scoring.",
      "Trước hết đổi lợi suất hoặc lãi lỗ về cùng đơn vị lỗ ngày. Sắp lỗ từ nhỏ đến lớn và dùng quy tắc phân vị thực nghiệm có ghi chép. Khi kiểm định lại, so mỗi quan sát tương lai với dự báo có trước ngày đó; không ước lượng lại bằng ngày đang chấm.",
    ),
    p(
      "For a small hand calculation, use the nearest rank convention on 20 ordered losses. For 95%, take position ceiling(0.95×20) = 19. If the 19th and 20th losses are 4 and 9 million VND, VaR is **4 million VND** and the observed loss beyond it is 9 million. R's default interpolated quantile can give a different result in this small sample; state the rule.",
      "Để tính tay, dùng quy tắc hạng gần nhất trên 20 mức lỗ đã sắp. Với 95%, lấy vị trí làm tròn lên(0,95×20) = 19. Nếu mức lỗ thứ 19, 20 là 4 và 9 triệu đồng, VaR là **4 triệu đồng** và mức vượt quan sát là 9 triệu. Phân vị nội suy mặc định của R có thể khác trong mẫu nhỏ này; cần nêu quy tắc.",
    ),
    p(
      "Two forecasts can have equal VaR but very different severe losses beyond it. Inspect exceedance amounts and whether exceedances cluster in time; a frequency alone does not measure the severity of a bad period.",
      "Hai dự báo có thể cùng VaR nhưng mức lỗ vượt khác xa. Xem độ lớn các ca vượt và chúng có dồn theo thời gian không; chỉ tần suất không đo độ nặng của một kỳ xấu.",
    ),
    p(
      "For 250 held-out days, a daily 99% VaR model has four exceedances in one week. Under exact independent coverage, how many exceedances would you expect overall, and what else should you investigate?",
      "Trong 250 ngày giữ lại, mô hình VaR ngày 99% có bốn ca vượt trong một tuần. Với độ bao phủ đúng và các ngày độc lập, kỳ vọng bao nhiêu ca vượt, và cần kiểm tra gì thêm?",
    ),
    p(
      "The expected count is **250×0.01 = 2.5**, not a guarantee. Check whether the four clustered dates coincide with an abrupt volatility change and how large the losses were. Total count and clustering test different aspects of the forecast.",
      "Số kỳ vọng là **250×0,01 = 2,5**, không phải bảo đảm. Kiểm xem bốn ngày tập trung có trùng thay đổi biến động đột ngột không và lỗ lớn bao nhiêu. Tổng số và sự tập trung kiểm các khía cạnh khác nhau của dự báo.",
    ),
  ),
  "machine-learning-linear-gradient-concept": deepen(
    p(
      "The gradient is the local slope of the loss with respect to a parameter, not the prediction error itself. A negative derivative means a sufficiently small step to the right lowers loss; a positive one suggests a step to the left.",
      "Gradient là độ dốc cục bộ của mất mát theo tham số, không phải chính sai số dự báo. Đạo hàm âm nghĩa là bước đủ nhỏ sang phải giảm mất mát; đạo hàm dương gợi ý bước sang trái.",
    ),
    p(
      "Compute the prediction and loss at the current value. Take the derivative of the loss, multiply by the positive learning rate, and subtract that signed quantity from the parameter. Recompute the loss after the update to see whether the step helped.",
      "Tính dự báo và mất mát tại giá trị hiện tại. Lấy đạo hàm mất mát, nhân tốc độ học dương rồi trừ đại lượng có dấu đó khỏi tham số. Tính lại mất mát sau cập nhật để xem bước có giúp không.",
    ),
    p(
      "Here the old loss is (2−5)² = 9, and the slope is 2×(2−5) = −6. With rate 0.1 the update is 2 − 0.1×(−6) = 2.6. New loss is (2.6−5)² = **5.76**, below 9. The loss decreased even though the prediction is still not exact.",
      "Ở đây mất mát cũ là (2−5)² = 9 và độ dốc 2×(2−5) = −6. Với tốc độ 0,1, cập nhật là 2 − 0,1×(−6) = 2,6. Mất mát mới (2,6−5)² = **5,76**, thấp hơn 9. Mất mát đã giảm dù dự báo chưa đúng hẳn.",
    ),
    p(
      "If the learning rate is 1.5 instead, the same correct derivative moves b to 11 and the loss becomes 36. This is overshooting: the local direction was useful but the step size moved past a better region.",
      "Nếu tốc độ học là 1,5, cùng đạo hàm đúng đưa b đến 11 và mất mát thành 36. Đây là bước vượt quá: hướng cục bộ có ích nhưng độ dài bước đi qua vùng tốt hơn.",
    ),
    p(
      "Start at b = 6 with target 5. With rate 0.25, calculate one update and the new loss.",
      "Bắt đầu b = 6 với mục tiêu 5. Với tốc độ 0,25, tính một cập nhật và mất mát mới.",
    ),
    p(
      "Gradient = 2×(6−5) = 2. New b = 6−0.25×2 = **5.5**. Loss is (5.5−5)² = **0.25**, down from 1. The positive gradient required moving left.",
      "Gradient = 2×(6−5) = 2. b mới = 6−0,25×2 = **5,5**. Mất mát (5,5−5)² = **0,25**, giảm từ 1. Gradient dương yêu cầu dịch sang trái.",
    ),
  ),
} satisfies Record<string, ReadingExpansion>;
