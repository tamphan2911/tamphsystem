import { deepen as d, p, type ReadingExpansion } from "../reading-depth";

export const rModelsDepth = {
  "r-risk-filters": d(
    p(
      "A filter makes an explicit rule for investigating unusual observations. A flag identifies a record to check; it is not proof that the record should be removed. This distinction matters when those same records determine the estimated risk tail.",
      "Bộ lọc đặt quy tắc minh bạch để xem xét quan sát bất thường. Cờ chỉ báo dòng cần kiểm tra, không phải bằng chứng để loại bỏ. Phân biệt này rất quan trọng khi chính các quan sát đó quyết định ước lượng rủi ro ở phần đuôi.",
    ),
    p(
      "Calculate comparable returns first, choose and record a flag threshold, then inspect source quotes and corporate actions. Preserve the raw series and report the effect of any correction on the derived series.",
      "Tính các lợi suất có thể so sánh trước, chọn và ghi ngưỡng gắn cờ, rồi kiểm tra báo giá nguồn và sự kiện doanh nghiệp. Giữ chuỗi gốc và báo cáo ảnh hưởng của mỗi lần sửa lên chuỗi dẫn xuất.",
    ),
    p(
      "A close falls from 100 to 50, so the raw return is −50%. The company executed a 2-for-1 split and paid no distribution. One old share becomes two shares worth 2 × 50 = 100, so the comparable return is 0%. Document the split or use a consistently adjusted series, rather than deleting the flagged row.",
      "Giá đóng cửa giảm từ 100 xuống 50, nên lợi suất thô là −50%. Công ty chia tách 1 cổ phiếu thành 2 và không trả khoản phân phối. Một cổ phiếu cũ trở thành hai cổ phiếu trị giá 2 × 50 = 100, nên lợi suất so sánh là 0%. Ghi nhận chia tách hoặc dùng chuỗi điều chỉnh nhất quán thay vì xóa dòng.",
    ),
    p(
      "If a similar fall is independently confirmed and has no adjustment event, keep it. Excluding verified losses merely because they cross the filter can understate risk.",
      "Nếu mức giảm tương tự được xác nhận độc lập và không có sự kiện cần điều chỉnh, hãy giữ lại. Loại khoản lỗ thật chỉ vì vượt ngưỡng có thể đánh giá thấp rủi ro.",
    ),
    p(
      "A quote falls from 80 to 68 with a rule to flag absolute returns above 12%. The exchange confirms the quote with no split or distribution. Calculate the return and say how to treat it.",
      "Giá giảm từ 80 xuống 68; quy tắc gắn cờ khi độ lớn lợi suất vượt 12%. Sở giao dịch xác nhận giá và không có chia tách hay phân phối. Tính lợi suất và nêu cách xử lý.",
    ),
    p(
      "68 / 80 − 1 = −15%, which crosses the flag threshold. Record that the price was verified and retain it in the risk sample. A data-quality check should not quietly become an outlier deletion rule.",
      "68 / 80 − 1 = −15%, có độ lớn vượt ngưỡng. Ghi lại việc đã xác minh và giữ quan sát trong mẫu rủi ro. Kiểm tra chất lượng không nên ngầm biến thành quy tắc xóa ngoại lệ.",
    ),
  ),
  "r-risk-realized": d(
    p(
      "Realized variance summarizes intraperiod movement observed afterward. Conditional variance is an estimate made using the information available beforehand. Compare them over the same horizon so the latter is a genuine forecast of the former.",
      "Phương sai thực hiện tóm tắt biến động trong kỳ sau khi đã quan sát. Phương sai có điều kiện là ước lượng từ thông tin có sẵn trước kỳ. So sánh chúng trên cùng kỳ hạn để ước lượng sau thực sự là dự báo cho đại lượng trước.",
    ),
    p(
      "Choose an intraday sampling grid and a return convention. Sum squared returns on that grid in decimal units, then take the square root only if you want realized volatility. Record missing intervals and whether overnight returns are excluded.",
      "Chọn lưới lấy mẫu trong ngày và quy ước lợi suất. Cộng bình phương các lợi suất dạng thập phân, rồi chỉ lấy căn nếu cần độ biến động thực hiện. Ghi rõ khoảng thiếu và có loại lợi suất qua đêm không.",
    ),
    p(
      "Three intraday returns are +0.5%, −1.0%, and +0.5%. Their squared decimal returns are 0.000025, 0.000100, and 0.000025. Sum to 0.000150 and take the square root to get about 1.225% realized volatility. The raw changes almost cancel, but the squared moves do not.",
      "Ba lợi suất trong ngày là +0,5%, −1,0% và +0,5%. Bình phương lợi suất dạng thập phân lần lượt là 0,000025; 0,000100; và 0,000025. Tổng bằng 0,000150; lấy căn được độ biến động thực hiện khoảng 1,225%. Các thay đổi gốc gần như triệt tiêu, nhưng bình phương thì không.",
    ),
    p(
      "If you value the asset every two intervals rather than every interval, adjacent moves can offset before squaring. An alternative sampling frequency changes the measure and should be reported, not silently substituted.",
      "Nếu định giá sau hai khoảng thay vì mỗi khoảng, các biến động liền nhau có thể triệt tiêu trước khi bình phương. Tần suất lấy mẫu khác sẽ làm đổi đại lượng đo và cần được báo cáo.",
    ),
    p(
      "For two intraday returns of +1% and −1%, find realized variance in decimal units and realized volatility. Is the variance zero because the returns cancel?",
      "Với hai lợi suất trong ngày +1% và −1%, tính phương sai thực hiện theo đơn vị thập phân và độ biến động thực hiện. Phương sai có bằng 0 vì hai lợi suất triệt tiêu không?",
    ),
    p(
      "No. The variance is 0.01² + (−0.01)² = 0.0002. Volatility is the square root, about 1.414%. Summing returns first would discard the movements the measure is designed to record.",
      "Không. Phương sai là 0,01² + (−0,01)² = 0,0002. Căn bậc hai cho độ biến động khoảng 1,414%. Cộng lợi suất trước sẽ làm mất các biến động mà đại lượng này cần ghi nhận.",
    ),
  ),
  "r-risk-controls": d(
    p(
      "Stress testing asks how much a portfolio might lose under specified shocks, not how likely those shocks are. A risk limit requires a unit, a comparison rule, and a documented response if breached.",
      "Kiểm tra sức chịu đựng hỏi danh mục có thể lỗ bao nhiêu dưới các cú sốc xác định, không hỏi xác suất xảy ra. Hạn mức rủi ro cần có đơn vị, quy tắc so sánh và cách xử lý rõ ràng khi bị vượt.",
    ),
    p(
      "Multiply each position's signed exposure by its scenario move for a linear approximation. Sum the gains and losses before comparing the net loss with the limit. Use full repricing if the exposure changes materially with the shock.",
      "Nhân mức phơi nhiễm có dấu của từng vị thế với cú sốc để xấp xỉ tuyến tính. Cộng lãi lỗ rồi so khoản lỗ ròng với hạn mức. Định giá lại đầy đủ nếu mức phơi nhiễm đổi đáng kể khi có cú sốc.",
    ),
    p(
      "A portfolio is long 200 million VND of A and 100 million of B. A stress assumes A falls 8% while B gains 3%. The impacts are −16 and +3 million, so the portfolio loses 13 million. A 12-million loss limit is breached by 1 million even with B cushioning the loss.",
      "Danh mục nắm giữ 200 triệu đồng tài sản A và 100 triệu đồng tài sản B. Kịch bản giả định A giảm 8% và B tăng 3%. Tác động là −16 và +3 triệu, nên danh mục lỗ 13 triệu. Hạn mức lỗ 12 triệu bị vượt 1 triệu dù B đã giảm bớt khoản lỗ.",
    ),
    p(
      "Reverse B's shock to a 3% loss. The combined loss becomes 16 + 3 = 19 million. The positions did not change; the assumed co-movement did.",
      "Đổi cú sốc của B thành giảm 3%. Lỗ tổng tăng thành 16 + 3 = 19 triệu đồng. Vị thế không đổi; chỉ giả định về đồng biến động thay đổi.",
    ),
    p(
      "A long 150-million exposure falls 6%; another long 50-million exposure gains 4%. The loss limit is 8 million. Compute the stress loss and decide whether the limit is breached.",
      "Vị thế mua 150 triệu giảm 6%; vị thế mua khác 50 triệu tăng 4%. Hạn mức lỗ là 8 triệu. Tính lỗ trong kịch bản và xác định có vượt hạn mức không.",
    ),
    p(
      "Loss on the first is 9 million and gain on the second is 2 million. Net loss is 7 million, below the limit by 1 million. This is a scenario result, not the probability of a breach.",
      "Vị thế đầu lỗ 9 triệu và vị thế thứ hai lãi 2 triệu. Lỗ ròng là 7 triệu, thấp hơn hạn mức 1 triệu. Đây là kết quả kịch bản, không phải xác suất vượt hạn mức.",
    ),
  ),
  "r-pricing-excess": d(
    p(
      "An excess return measures return above a cash benchmark over the same period. Beta describes fitted sensitivity to the market's excess return. It is neither the fraction invested in the market nor a forecast of total asset return on its own.",
      "Lợi suất vượt trội đo phần lợi suất trên chuẩn phi rủi ro trong cùng kỳ. Beta mô tả độ nhạy ước lượng với lợi suất vượt trội của thị trường. Nó không phải tỷ trọng đầu tư vào thị trường hay tự nó là dự báo lợi suất tổng.",
    ),
    p(
      "Align asset, market, and risk-free observations and subtract the risk-free return from both asset and market. Fit asset excess on market excess. Express the coefficient as the change in asset excess return for a one-percentage-point change in market excess.",
      "Ghép quan sát tài sản, thị trường và phi rủi ro theo cùng kỳ, rồi trừ lợi suất phi rủi ro cho cả tài sản và thị trường. Hồi quy lợi suất vượt trội tài sản theo thị trường. Diễn giải hệ số theo mức thay đổi của tài sản khi thị trường thay đổi một điểm phần trăm.",
    ),
    p(
      "Cash earns 0.5% in each of two illustrative periods. Market returns of −0.5% and 2.5% become −1% and 2%; asset returns of −1.0% and 3.5% become −1.5% and 3%. Through these two points the slope is (3 − (−1.5)) / (2 − (−1)) = 1.5. In practice, two points do not give a reliable estimate.",
      "Chuẩn phi rủi ro đạt 0,5% ở mỗi kỳ minh họa. Lợi suất thị trường −0,5% và 2,5% thành −1% và 2%; lợi suất tài sản −1,0% và 3,5% thành −1,5% và 3%. Đường qua hai điểm có hệ số góc (3 − (−1,5)) / (2 − (−1)) = 1,5. Trong thực tế hai điểm không cho ước lượng đáng tin cậy.",
    ),
    p(
      "When reporting a fitted total return, add cash back to the predicted excess return. Replacing a period's cash return with an annual rate distorts the regressors and target.",
      "Khi báo cáo lợi suất tổng theo mô hình, cộng lại lợi suất phi rủi ro vào lợi suất vượt trội dự báo. Dùng lãi suất năm thay lợi suất phi rủi ro theo kỳ làm sai biến giải thích và biến mục tiêu.",
    ),
    p(
      "The market earns 1.2% and cash earns 0.2%. With beta 0.8 and intercept zero, what are the fitted asset excess and total returns?",
      "Thị trường đạt 1,2% và chuẩn phi rủi ro đạt 0,2%. Với beta 0,8 và hệ số chặn bằng 0, lợi suất vượt trội và tổng của tài sản theo mô hình là bao nhiêu?",
    ),
    p(
      "Market excess is 1.2% − 0.2% = 1.0%. Fitted asset excess is 0.8 × 1.0% = 0.8%, and total return is 0.8% + 0.2% = 1.0%. The actual asset return can differ by the residual.",
      "Lợi suất vượt trội của thị trường là 1,2% − 0,2% = 1,0%. Lợi suất vượt trội phù hợp của tài sản là 0,8 × 1,0% = 0,8%; lợi suất tổng là 0,8% + 0,2% = 1,0%. Lợi suất thực có thể khác một khoản bằng phần dư.",
    ),
  ),
  "r-pricing-factors": d(
    p(
      "A factor is a measured source of common variation, such as a market or sector return. A partial coefficient answers a one-input comparison conditional on the other included factors, not necessarily a causal question.",
      "Nhân tố là nguồn biến thiên chung được đo, chẳng hạn lợi suất thị trường hoặc ngành. Hệ số riêng phần so sánh khi đổi một đầu vào và giữ nguyên các nhân tố còn lại, không nhất thiết biểu thị nhân quả.",
    ),
    p(
      "Use aligned inputs and compatible units. Multiply each factor realization by its estimated loading, sum the contributions, then add the intercept. Compare fitted and observed returns separately.",
      "Dùng các đầu vào đã ghép theo kỳ và cùng hệ đơn vị phù hợp. Nhân giá trị từng nhân tố với hệ số tải, cộng các đóng góp rồi cộng hệ số chặn. Đối chiếu riêng kết quả mô hình với lợi suất quan sát.",
    ),
    p(
      "Use a monthly intercept of 0.1 percentage points, a market loading of 1.2, and a rate-factor loading of −0.4. With factor returns 2% and 1%, the contributions are 2.4 and −0.4 percentage points. The fitted excess is 0.1 + 2.4 − 0.4 = 2.1%.",
      "Dùng hệ số chặn tháng 0,1 điểm phần trăm, hệ số tải thị trường 1,2 và hệ số tải nhân tố lãi suất −0,4. Với lợi suất nhân tố 2% và 1%, hai đóng góp là 2,4 và −0,4 điểm phần trăm. Lợi suất vượt trội phù hợp là 0,1 + 2,4 − 0,4 = 2,1%.",
    ),
    p(
      "If the rate factor moves from 1% to 2% alone, the fitted return falls by 0.4 percentage points to 1.7%. In historical data the factors may also move together, so this isolated effect is not the whole realized change.",
      "Nếu chỉ nhân tố lãi suất tăng từ 1% lên 2%, lợi suất theo mô hình giảm 0,4 điểm phần trăm xuống 1,7%. Trong lịch sử các nhân tố có thể đồng biến động, nên tác động tách riêng không phải toàn bộ mức thay đổi thực tế.",
    ),
    p(
      "Keep the same loadings, but let market and rate factors be −1% and −2%. Compute the fitted excess return and the residual if observed excess is 0%.",
      "Giữ nguyên hệ số tải, nhưng nhân tố thị trường và lãi suất lần lượt là −1% và −2%. Tính lợi suất vượt trội phù hợp và phần dư nếu quan sát thực bằng 0%.",
    ),
    p(
      "The fit is 0.1 − 1.2 + 0.8 = −0.3%. Residual = observed minus fitted = 0 − (−0.3) = +0.3 percentage points. The negative rate-factor return contributes positively because its loading is negative.",
      "Giá trị phù hợp là 0,1 − 1,2 + 0,8 = −0,3%. Phần dư bằng thực tế trừ giá trị phù hợp: 0 − (−0,3) = +0,3 điểm phần trăm. Lợi suất nhân tố lãi suất âm đóng góp dương vì hệ số tải âm.",
    ),
  ),
  "r-pricing-alpha": d(
    p(
      "Alpha is a model-conditional average level after accounting for the included factors. It is different from one day's residual or a guaranteed return. A model can estimate positive alpha imprecisely.",
      "Alpha là mức trung bình theo mô hình sau khi xét các nhân tố đã đưa vào. Nó khác phần dư của một ngày và không bảo đảm lợi suất. Mô hình có thể ước lượng alpha dương nhưng độ chính xác thấp.",
    ),
    p(
      "Read the intercept and its frequency, then compute a fitted value and residual for a specified period. To interpret the intercept estimate, inspect its standard error or confidence interval and note the dependence assumptions used in inference.",
      "Đọc hệ số chặn và tần suất, rồi tính giá trị phù hợp và phần dư cho một kỳ cụ thể. Để diễn giải ước lượng hệ số chặn, xem sai số chuẩn hoặc khoảng tin cậy và ghi rõ giả định phụ thuộc khi suy luận.",
    ),
    p(
      "An estimated monthly alpha is 0.20 percentage points and beta is 0.6. If monthly market excess is 2.0%, fitted asset excess is 0.20 + 0.6 × 2.0 = 1.40%. Actual asset excess of 0.90% gives a −0.50-point residual. One negative residual does not make the fitted intercept negative.",
      "Alpha tháng ước lượng là 0,20 điểm phần trăm và beta là 0,6. Nếu lợi suất vượt trội thị trường tháng là 2,0%, giá trị phù hợp của tài sản là 0,20 + 0,6 × 2,0 = 1,40%. Thực tế 0,90% cho phần dư −0,50 điểm. Một phần dư âm không làm hệ số chặn đã ước lượng thành âm.",
    ),
    p(
      "With an intercept standard error of 0.25 points, the estimate divided by its standard error is only 0.8. Avoid treating the positive point estimate as strong positive evidence without a defensible interval and diagnostic checks.",
      "Nếu sai số chuẩn hệ số chặn là 0,25 điểm, tỷ số ước lượng trên sai số chuẩn chỉ bằng 0,8. Không coi ước lượng điểm dương là bằng chứng mạnh nếu chưa có khoảng tin cậy đáng tin và kiểm tra chẩn đoán.",
    ),
    p(
      "With alpha −0.1 points, beta 0.8, and market excess −2%, compute fitted excess and residual for an actual excess return of −1.2%.",
      "Với alpha −0,1 điểm, beta 0,8 và lợi suất vượt trội thị trường −2%, tính giá trị phù hợp và phần dư khi lợi suất vượt trội thực tế là −1,2%.",
    ),
    p(
      "The fit is −0.1 + 0.8 × (−2) = −1.7%. The residual is −1.2 − (−1.7) = +0.5 percentage points. Outperforming the fit in one period does not change the estimated alpha.",
      "Giá trị phù hợp là −0,1 + 0,8 × (−2) = −1,7%. Phần dư là −1,2 − (−1,7) = +0,5 điểm phần trăm. Vượt dự báo trong một kỳ không làm đổi alpha đã ước lượng.",
    ),
  ),
  "r-pricing-windows": d(
    p(
      "A rolling window is a fixed-length historical slice that moves forward. It can reveal changes in fitted exposures, but adjacent estimates from overlapping slices share much of their evidence.",
      "Cửa sổ cuốn chiếu là đoạn lịch sử có độ dài cố định và dịch dần về trước. Nó có thể cho thấy độ nhạy ước lượng thay đổi, nhưng các cửa sổ kề nhau dùng chung nhiều quan sát.",
    ),
    p(
      "Record window length, estimation date, and first potential forecast date. Freeze the model definition across windows. On each step drop the oldest input and append only a new input that would already be known.",
      "Ghi độ dài cửa sổ, ngày ước lượng và ngày dự báo đầu tiên có thể dùng. Giữ nguyên đặc tả mô hình. Mỗi bước bỏ quan sát cũ nhất và chỉ thêm dữ liệu mới đã có tại thời điểm ước lượng.",
    ),
    p(
      "A three-month check uses January, February, and March to forecast April. At the end of April, the next fit uses February, March, and April to forecast May: two of the three observations are shared. If an exposure falls from 1.2 to 0.8, inspect both the dropped January and newly included April observations before calling this a structural break.",
      "Kiểm tra ba tháng dùng tháng 1, 2 và 3 để dự báo tháng 4. Đến cuối tháng 4, mô hình sau dùng tháng 2, 3 và 4 để dự báo tháng 5: hai trong ba quan sát trùng nhau. Nếu độ nhạy giảm từ 1,2 xuống 0,8, kiểm tra cả tháng 1 bị bỏ và tháng 4 được thêm trước khi gọi đó là điểm gãy.",
    ),
    p(
      "Shortening the window may respond faster to new data but can produce noisier estimates. Compare several defensible lengths on the same held-out dates and report the length used.",
      "Rút ngắn cửa sổ có thể phản ứng nhanh hơn với dữ liệu mới nhưng ước lượng nhiễu hơn. So sánh vài độ dài hợp lý trên cùng các ngày giữ lại và báo cáo độ dài đã dùng.",
    ),
    p(
      "Your 12-month model must forecast August 2025 before that month begins. Assuming July inputs are available on time, which months belong in the last training window?",
      "Mô hình 12 tháng phải dự báo tháng 8/2025 trước khi tháng này bắt đầu. Giả sử dữ liệu tháng 7 có đúng hạn, cửa sổ huấn luyện cuối gồm những tháng nào?",
    ),
    p(
      "Use August 2024 through July 2025 inclusive. August 2025 belongs to evaluation, not fitting. If a July variable arrives in August, lag it or use an earlier cutoff.",
      "Dùng từ tháng 8/2024 đến hết tháng 7/2025. Tháng 8/2025 thuộc phần đánh giá, không dùng để ước lượng. Nếu biến tháng 7 chỉ công bố trong tháng 8, hãy lấy biến trễ hoặc đặt mốc dữ liệu sớm hơn.",
    ),
  ),
  "r-volatility-regimes": d(
    p(
      "A threshold regime is a rule for selecting a model based on an observed condition. The rule should be computable before the forecast. It is not the same as labeling a day high-risk after seeing its loss.",
      "Chế độ theo ngưỡng là quy tắc chọn mô hình dựa trên điều kiện quan sát. Cần tính được điều kiện trước thời điểm dự báo. Nó khác việc gắn nhãn ngày rủi ro cao sau khi đã thấy khoản lỗ.",
    ),
    p(
      "Choose the threshold variable, its lag, and an equality convention. Apply the corresponding regime equation, then inspect sample sizes on both sides. A rare regime can have a large estimated effect but little support.",
      "Chọn biến làm ngưỡng, độ trễ và quy ước tại điểm bằng ngưỡng. Áp phương trình đúng chế độ rồi kiểm tra cỡ mẫu hai bên. Chế độ hiếm có thể cho tác động ước lượng lớn nhưng dựa trên ít dữ liệu.",
    ),
    p(
      "Use a high-volatility regime when yesterday's absolute return is at least 2%. Its illustrative next-day variance forecast is 9 squared percentage points versus 1 otherwise. After a −2.4% day, 2.4 ≥ 2 selects the high regime and a 3% volatility forecast. A +1.8% day selects the low regime and 1% volatility.",
      "Dùng chế độ biến động cao khi độ lớn lợi suất hôm qua ít nhất 2%. Dự báo phương sai ngày tới trong ví dụ là 9 điểm phần trăm bình phương, so với 1 ở chế độ còn lại. Sau ngày −2,4%, 2,4 ≥ 2 chọn chế độ cao, độ biến động dự báo 3%. Ngày +1,8% chọn chế độ thấp, độ biến động 1%.",
    ),
    p(
      "At exactly 2%, the equality convention matters: replacing ‘at least’ with ‘strictly above’ changes the selected forecast. Define it once and test the boundary explicitly.",
      "Tại đúng 2%, quy ước bằng ngưỡng có tác dụng: đổi “ít nhất” thành “lớn hơn” sẽ chọn dự báo khác. Định nghĩa một lần và kiểm tra riêng điểm biên.",
    ),
    p(
      "For yesterday's return of −2.0%, what regime and variance apply under the original rule? Can today's closing return select today's pre-open forecast?",
      "Với lợi suất hôm qua −2,0%, quy tắc gốc chọn chế độ nào và phương sai bao nhiêu? Có thể dùng lợi suất lúc đóng cửa hôm nay để chọn dự báo trước mở cửa hôm nay không?",
    ),
    p(
      "Absolute return is exactly 2%, so the original rule chooses high variance of 9 squared percentage points. Today's close is not known pre-open; using it would leak future information.",
      "Độ lớn đúng 2%, nên quy tắc gốc chọn phương sai cao 9 điểm phần trăm bình phương. Giá đóng cửa hôm nay chưa biết trước mở cửa; dùng nó sẽ làm rò rỉ thông tin tương lai.",
    ),
  ),
  "r-volatility-portfolio-var": d(
    p(
      "Portfolio Value at Risk (VaR) is a loss quantile for the total position over a stated horizon. Because the same scenario affects all assets, quantiles computed separately cannot generally be added to obtain portfolio VaR.",
      "Giá trị chịu rủi ro (VaR) của danh mục là phân vị lỗ của toàn bộ vị thế trong kỳ hạn xác định. Vì cùng một kịch bản tác động lên mọi tài sản, thường không thể cộng các VaR tính riêng để ra VaR danh mục.",
    ),
    p(
      "Make losses positive and gains negative, then sum positions within each synchronized scenario. Sort aggregate losses and state the quantile convention. For a toy historical example, use the nearest rank, the first rank at or above p × n.",
      "Quy ước lỗ dương, lãi âm rồi cộng các vị thế trong từng kịch bản đồng bộ. Sắp xếp lỗ danh mục và nêu quy ước phân vị. Với ví dụ lịch sử nhỏ, dùng hạng gần nhất: hạng nguyên đầu tiên không nhỏ hơn p × n.",
    ),
    p(
      "In four equally weighted scenarios, A losses are 1, 4, 6, 9 million VND while B losses are 7, 2, 0, −2. Paired totals are 8, 6, 6, and 7. Sorted totals are 6, 6, 7, 8; 75% VaR is the third value, 7. Standalone third-ranked losses are 6 and 2, so their sum 8 differs from the portfolio result.",
      "Trong bốn kịch bản đồng xác suất, lỗ A lần lượt là 1, 4, 6, 9 triệu đồng; lỗ B là 7, 2, 0, −2. Ghép đúng kịch bản cho tổng 8, 6, 6 và 7. Sắp xếp được 6, 6, 7, 8; VaR 75% là giá trị hạng ba, bằng 7. Hai giá trị hạng ba riêng lẻ là 6 và 2, tổng 8 khác kết quả danh mục.",
    ),
    p(
      "If the largest losses instead occur together, the high portfolio losses can grow. Four scenarios and a 75% quantile are for illustrating aggregation, not for operational limit calibration.",
      "Nếu các khoản lỗ lớn nhất cùng xảy ra, mức lỗ đuôi của danh mục có thể tăng. Bốn kịch bản và phân vị 75% chỉ dùng minh họa cách tổng hợp, không đủ để hiệu chỉnh hạn mức thực tế.",
    ),
    p(
      "Keep A losses as above but pair B in ascending order: −2, 0, 2, 7. Compute the same nearest-rank VaR and explain the difference.",
      "Giữ mức lỗ A như trên nhưng ghép B theo thứ tự tăng dần: −2, 0, 2, 7. Tính VaR theo cùng quy ước và giải thích chênh lệch.",
    ),
    p(
      "Totals are −1, 4, 8, and 16, already sorted. The third value is 8 million VND. Higher losses now align with larger losses in A even though each asset's individual loss distribution is unchanged.",
      "Tổng là −1, 4, 8 và 16, đã theo thứ tự tăng. Giá trị thứ ba là 8 triệu đồng. Các khoản lỗ cao nay đi cùng khoản lỗ lớn hơn của A dù phân phối lỗ riêng của từng tài sản không đổi.",
    ),
  ),
  "r-volatility-gmm": d(
    p(
      "A moment condition connects a population feature to an unknown parameter. The generalized method of moments (GMM) uses its sample counterpart. If there are more restrictions than parameters, the estimator may need to balance discrepancies instead of setting every sample moment to zero.",
      "Điều kiện mô men liên hệ một đặc điểm tổng thể với tham số chưa biết. Phương pháp mô men tổng quát (GMM) dùng phiên bản trong mẫu. Nếu có nhiều ràng buộc hơn số tham số, ước lượng có thể phải cân bằng sai lệch thay vì làm mọi mô men mẫu bằng 0.",
    ),
    p(
      "Define the sample discrepancies and a weighting rule. A simple teaching case uses two independent estimates of a common level θ and minimizes the weighted sum of squared differences from θ. In applications, justify the moment conditions, scale, and weights.",
      "Xác định các sai lệch mẫu và quy tắc trọng số. Ví dụ đơn giản dùng hai ước lượng độc lập của cùng mức θ và tối thiểu tổng bình phương sai lệch có trọng số. Trong ứng dụng cần giải thích điều kiện mô men, thang đo và trọng số.",
    ),
    p(
      "If two moment restrictions suggest levels 4 and 10, equal weights give θ = (4 + 10) / 2 = 7. Discrepancies are −3 and +3, so the objective is 18. At θ = 4, the objective is 0² + 6² = 36. Satisfying one restriction exactly need not give the best joint fit.",
      "Nếu hai điều kiện mô men gợi ý mức 4 và 10, trọng số bằng nhau cho θ = (4 + 10) / 2 = 7. Sai lệch là −3 và +3, nên hàm mục tiêu bằng 18. Tại θ = 4, mục tiêu là 0² + 6² = 36. Đáp ứng chính xác một điều kiện chưa chắc phù hợp nhất khi xét cả hai.",
    ),
    p(
      "With weights 2 and 1, the optimum shifts toward 4: (2 × 4 + 10) / 3 = 6. A stronger weight changes the trade-off; it does not prove the associated restriction valid.",
      "Với trọng số 2 và 1, tối ưu dịch về phía 4: (2 × 4 + 10) / 3 = 6. Trọng số cao hơn làm đổi cách đánh đổi; không chứng minh điều kiện tương ứng đúng.",
    ),
    p(
      "Two moments suggest θ = 5 and θ = 9. Give them weights 3 and 1. Calculate the compromise and both discrepancies (suggested level minus fitted level).",
      "Hai mô men gợi ý θ = 5 và θ = 9. Gán trọng số 3 và 1. Tính mức dung hòa và hai sai lệch (mức gợi ý trừ mức phù hợp).",
    ),
    p(
      "The optimum is (3 × 5 + 9) / 4 = 6. Discrepancies are −1 and +3, with weighted sum 3 × (−1) + 3 = 0. This balances the restrictions without making either discrepancy zero.",
      "Mức tối ưu là (3 × 5 + 9) / 4 = 6. Sai lệch là −1 và +3, với tổng có trọng số 3 × (−1) + 3 = 0. Mức này cân bằng hai điều kiện mà không làm sai lệch nào bằng 0.",
    ),
  ),
  "r-portfolios-frontier": d(
    p(
      "An efficient portfolio is not dominated: no feasible alternative offers at least as much expected return with at most as much risk, improving at least one of them. The answer depends on the available assets, estimates, and limits.",
      "Danh mục hiệu quả không bị lấn át: không có phương án khả thi nào cho lợi suất kỳ vọng ít nhất bằng nó và rủi ro không cao hơn, đồng thời tốt hơn về ít nhất một tiêu chí. Kết quả phụ thuộc tập tài sản, ước lượng và ràng buộc.",
    ),
    p(
      "For each feasible set of weights, compute expected return by weighted average and variance including covariance. Compare portfolios on the same horizon and risk measure; discard dominated points before drawing the frontier.",
      "Với mỗi bộ trọng số khả thi, tính lợi suất kỳ vọng theo trung bình có trọng số và phương sai có hiệp phương sai. So sánh cùng kỳ hạn và đại lượng rủi ro; bỏ điểm bị lấn át trước khi vẽ biên hiệu quả.",
    ),
    p(
      "A and B have expected returns 4% and 8%, variances 16 and 36 squared percentage points, and covariance 0. A half-and-half mix has mean 6% and variance 0.25 × 16 + 0.25 × 36 = 13, giving volatility about 3.61%. It dominates holding A alone, which offers 4% at 4% volatility.",
      "A và B có lợi suất kỳ vọng 4% và 8%, phương sai 16 và 36 điểm phần trăm bình phương, và hiệp phương sai 0. Danh mục chia đều có lợi suất 6%, phương sai 0,25 × 16 + 0,25 × 36 = 13, tức độ biến động khoảng 3,61%. Nó lấn át việc chỉ giữ A với lợi suất 4% và độ biến động 4%.",
    ),
    p(
      "With covariance 12, the mix gains a cross term of 2 × 0.5 × 0.5 × 12 = 6. Variance becomes 19, so the mix no longer dominates A on risk despite still having higher expected return.",
      "Nếu hiệp phương sai bằng 12, danh mục có thêm hạng tử chéo 2 × 0,5 × 0,5 × 12 = 6. Phương sai thành 19, nên danh mục không còn lấn át A về rủi ro, dù lợi suất kỳ vọng vẫn cao hơn.",
    ),
    p(
      "Using the original zero-covariance case, compute the risk and expected return of a portfolio with 75% in A. Does it dominate A alone?",
      "Dùng trường hợp gốc hiệp phương sai bằng 0, tính rủi ro và lợi suất kỳ vọng khi giữ 75% ở A. Danh mục có lấn át việc chỉ giữ A không?",
    ),
    p(
      "Expected return is 0.75 × 4% + 0.25 × 8% = 5%. Variance is 0.75² × 16 + 0.25² × 36 = 11.25, so volatility is about 3.35%. It dominates A alone on both criteria, but that alone does not prove it is on the continuous frontier.",
      "Lợi suất kỳ vọng là 0,75 × 4% + 0,25 × 8% = 5%. Phương sai là 0,75² × 16 + 0,25² × 36 = 11,25, nên độ biến động khoảng 3,35%. Danh mục lấn át A ở cả hai tiêu chí, nhưng như vậy chưa đủ chứng minh nó nằm trên đường biên liên tục.",
    ),
  ),
  "r-portfolios-tangency": d(
    p(
      "The tangency choice maximizes expected reward per unit of volatility among the risky portfolios under comparison. Its reward is excess over the risk-free benchmark, not raw expected return.",
      "Danh mục tiếp tuyến tối đa hóa lợi suất kỳ vọng trên một đơn vị biến động trong tập danh mục rủi ro đang so sánh. Đại lượng ở tử số là lợi suất vượt chuẩn phi rủi ro, không phải lợi suất kỳ vọng gốc.",
    ),
    p(
      "Put returns, cash benchmark, and volatility on a consistent horizon. Subtract cash from each expected return, then divide by volatility. Maximizing over a finite candidate set is only a comparison among those candidates.",
      "Dùng cùng kỳ hạn cho lợi suất, chuẩn phi rủi ro và độ biến động. Trừ chuẩn khỏi lợi suất kỳ vọng từng danh mục, rồi chia cho độ biến động. Tối đa trên tập ứng viên hữu hạn chỉ là so sánh các ứng viên đó.",
    ),
    p(
      "A offers 7% expected return and 5% volatility, B 10% and 10%. With cash at 2%, A's Sharpe ratio is (7 − 2) / 5 = 1.0, while B's is (10 − 2) / 10 = 0.8. A has the higher ratio despite lower raw return.",
      "A có lợi suất kỳ vọng 7% và độ biến động 5%; B lần lượt 10% và 10%. Với chuẩn phi rủi ro 2%, hệ số Sharpe của A là (7 − 2) / 5 = 1,0, còn B là (10 − 2) / 10 = 0,8. A có hệ số cao hơn dù lợi suất gốc thấp hơn.",
    ),
    p(
      "If cash increases to 5% while the estimates stay fixed, A's ratio becomes 0.4 and B's 0.5. The ranking reverses because subtracting the same benchmark matters more relative to A's lower volatility.",
      "Nếu chuẩn phi rủi ro tăng lên 5% và giữ nguyên ước lượng, hệ số của A thành 0,4 và của B thành 0,5. Thứ hạng đảo vì trừ cùng mức chuẩn ảnh hưởng tương đối lớn hơn khi chia cho độ biến động thấp của A.",
    ),
    p(
      "A new portfolio C has expected return 8% and volatility 6%. With cash again at 2%, compare C to A and B. Does the calculation prove C is the global optimum?",
      "Danh mục mới C có lợi suất kỳ vọng 8% và độ biến động 6%. Khi chuẩn phi rủi ro trở lại 2%, so C với A và B. Có chứng minh được C tối ưu toàn cục không?",
    ),
    p(
      "C has (8 − 2) / 6 = 1.0. It ties A and exceeds B's 0.8. A combination not yet evaluated might perform better, and all ratios depend on estimated inputs.",
      "C có hệ số (8 − 2) / 6 = 1,0. C bằng A và cao hơn B (0,8). Tổ hợp chưa đánh giá có thể tốt hơn; mọi hệ số còn phụ thuộc các đầu vào ước lượng.",
    ),
  ),
  "r-portfolios-regret": d(
    p(
      "Regret measures how far a decision falls short of the best feasible decision after a scenario is revealed. It is not the same as losing money: an action can earn a profit yet have high regret if another action earned far more.",
      "Tiếc nuối đo khoảng cách giữa phương án đã chọn và phương án khả thi tốt nhất khi đã biết kịch bản. Nó không đồng nghĩa với lỗ: một phương án vẫn sinh lời nhưng tiếc nuối cao nếu phương án khác lời nhiều hơn.",
    ),
    p(
      "For a payoff table, find the highest payoff in each scenario. Subtract each action's payoff from that scenario's best. Compare the maximum regret across scenarios for each action; for a cost table reverse the subtraction around the lowest cost.",
      "Với bảng lợi ích, tìm mức lợi ích cao nhất từng kịch bản. Lấy mức tốt nhất trừ lợi ích mỗi phương án. So tiếc nuối tối đa giữa các kịch bản của từng phương án; với bảng chi phí, lấy chi phí phương án trừ chi phí thấp nhất.",
    ),
    p(
      "In growth and slowdown, respectively, action A earns 12 and −4 million VND; B earns 7 and 1. Scenario maxima are 12 and 1. A's regrets are 0 and 5; B's are 5 and 0. Both have maximum regret 5. This tie does not imply equal expected payoff.",
      "Ở kịch bản tăng trưởng và chậm lại, A lần lượt thu 12 và −4 triệu đồng; B thu 7 và 1. Mức tốt nhất từng kịch bản là 12 và 1. Tiếc nuối của A là 0 và 5; của B là 5 và 0. Cả hai có tiếc nuối tối đa 5. Kết quả hòa không có nghĩa lợi ích kỳ vọng bằng nhau.",
    ),
    p(
      "Adding feasible actions can change the scenario benchmark itself. Recompute all regret values after changing the available choices, even if the old payoffs stay fixed.",
      "Thêm phương án khả thi có thể làm đổi chính mức chuẩn từng kịch bản. Tính lại toàn bộ tiếc nuối khi tập phương án thay đổi, dù lợi ích cũ giữ nguyên.",
    ),
    p(
      "Add action C paying 9 in growth and 0 in slowdown. Compute C's maximum regret and identify the minimax-regret choice.",
      "Thêm phương án C thu 9 khi tăng trưởng và 0 khi chậm lại. Tính tiếc nuối tối đa của C và chọn phương án có tiếc nuối tối đa nhỏ nhất.",
    ),
    p(
      "Scenario maxima stay 12 and 1. C's regrets are 12 − 9 = 3 and 1 − 0 = 1. Its maximum is 3, below 5 for both A and B, so C wins under this criterion.",
      "Mức tốt nhất vẫn là 12 và 1. Tiếc nuối của C là 12 − 9 = 3 và 1 − 0 = 1. Mức tối đa là 3, thấp hơn 5 của cả A và B, nên C được chọn theo tiêu chí này.",
    ),
  ),
} satisfies Record<string, ReadingExpansion>;
