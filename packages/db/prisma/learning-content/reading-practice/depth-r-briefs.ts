import { deepen as d, p, type ReadingExpansion } from "../reading-depth";

export const rBriefDepth = {
  "r-basics": d(
    p(
      "Think of your first R analysis as an audit trail: a colleague should be able to start from the same table, apply your script, and reproduce each reported amount. The workflow matters as much as learning individual commands.",
      "Hãy xem phân tích R đầu tiên là dấu vết kiểm toán: người khác có thể lấy cùng bảng đầu vào, chạy mã và tái lập từng số liệu đã báo cáo. Quy trình quan trọng không kém từng lệnh.",
    ),
    p(
      "Inspect imported columns, standardize units, and calculate one row manually before processing the rest. Use a simple plot or summary to spot unusual values, then verify flagged rows with the source.",
      "Kiểm tra các cột đã nhập, chuẩn hóa đơn vị và tính tay một dòng trước khi xử lý cả bảng. Dùng đồ thị hoặc thống kê đơn giản để phát hiện giá trị lạ, rồi đối chiếu dòng bị gắn cờ với nguồn.",
    ),
    p(
      "A mock ledger has savings accounts 0001 and 0002. Opening balances are 200 and 400 thousand VND. Both earn 4% and pay a fee of 5 thousand. Account 0001 earns 8 and finishes at 203; account 0002 earns 16 and finishes at 411. Their combined net increase is 14 thousand, which equals total interest 24 minus total fees 10.",
      "Sổ tiết kiệm mô phỏng có hai tài khoản 0001 và 0002, số dư đầu 200 và 400 nghìn đồng. Cả hai hưởng lãi 4% và chịu phí 5 nghìn. Tài khoản 0001 lãi 8, còn 203; tài khoản 0002 lãi 16, còn 411. Tổng tăng ròng 14 nghìn, khớp tổng lãi 24 trừ tổng phí 10.",
    ),
    p(
      "If one fee is missing, keep the gross balance but flag that row's net balance as unknown. Report totals for reconciled accounts separately from incomplete accounts.",
      "Nếu thiếu phí của một tài khoản, vẫn giữ số dư trước phí nhưng đánh dấu số dư ròng của dòng đó chưa xác định. Báo cáo tổng tài khoản đã đối soát riêng với các dòng thiếu.",
    ),
    p(
      "One new row has account 0042, opening balance 150 thousand VND, and rate 4%, but no fee. State exactly what can be computed and what needs checking.",
      "Dòng mới có tài khoản 0042, số dư đầu 150 nghìn đồng, lãi suất 4%, nhưng thiếu phí. Nêu rõ đại lượng tính được và điều cần kiểm tra.",
    ),
    p(
      "Keep 0042 as a string. Interest is 150 × 0.04 = 6 thousand and balance before fees is 156 thousand. The net balance requires a verified fee, including confirmation if the intended fee is zero.",
      "Giữ 0042 dạng chuỗi. Lãi là 150 × 0,04 = 6 nghìn, số dư trước phí 156 nghìn. Số dư ròng cần mức phí đã xác minh, kể cả xác nhận nếu phí thực tế bằng 0.",
    ),
  ),
  "r-structures": d(
    p(
      "Financial datasets contain both values and identities. The module links the way data are stored to the arithmetic that can be done safely; agreeing on the key is necessary before computing paired returns.",
      "Dữ liệu tài chính có cả giá trị và thông tin định danh. Mô-đun nối cách lưu dữ liệu với các phép tính an toàn; cần thống nhất khóa trước khi tính lợi suất của các quan sát đã ghép.",
    ),
    p(
      "Keep raw prices in a table keyed by date and asset. Verify uniqueness, align the calendar, and compute returns within assets. Use a numeric matrix only after the rows and columns represent comparable periods and instruments.",
      "Giữ giá gốc trong bảng khóa theo ngày và tài sản. Kiểm tra tính duy nhất, ghép theo lịch rồi tính lợi suất riêng từng tài sản. Chỉ dùng ma trận số khi các dòng và cột đại diện cho kỳ và tài sản có thể so sánh.",
    ),
    p(
      "A starts at 100 then rises to 104; B starts at 80 then falls to 78 on the same dates. Their returns are 104 / 100 − 1 = +4% and 78 / 80 − 1 = −2.5%. A portfolio split equally at the start returns 0.5 × 4% + 0.5 × (−2.5%) = 0.75%. Averaging the two cash-price changes (+4 and −2) would mix scales.",
      "Cùng hai ngày, A từ 100 lên 104, B từ 80 xuống 78. Lợi suất là 104 / 100 − 1 = +4% và 78 / 80 − 1 = −2,5%. Danh mục chia đều đầu kỳ có lợi suất 0,5 × 4% + 0,5 × (−2,5%) = 0,75%. Trung bình thay đổi giá tuyệt đối (+4 và −2) sẽ trộn hai thang.",
    ),
    p(
      "If B's price of 78 is published for a later date, the two computed returns no longer have the same horizon. Align dates or label the gap; don't pair the observations merely because they occupy the second row.",
      "Nếu giá 78 của B thuộc ngày muộn hơn, hai lợi suất không còn cùng kỳ hạn. Ghép đúng ngày hoặc ghi khoảng trống; không ghép chỉ vì cả hai nằm dòng thứ hai.",
    ),
    p(
      "Use weights 25% in A and 75% in B for the original dated returns. Compute total return and note the timing assumption on the weights.",
      "Dùng trọng số 25% vào A và 75% vào B với lợi suất gốc cùng ngày. Tính lợi suất danh mục và nêu giả định thời điểm của tỷ trọng.",
    ),
    p(
      "The portfolio returns 0.25 × 4% + 0.75 × (−2.5%) = −0.875% for the period. These weights must be measured at the start of that return period, not inferred from ending prices.",
      "Danh mục đạt 0,25 × 4% + 0,75 × (−2,5%) = −0,875% trong kỳ. Hai tỷ trọng phải đo vào đầu kỳ tính lợi suất, không suy ngược từ giá cuối.",
    ),
  ),
  "r-charts": d(
    p(
      "Choose a chart by the question it must answer. A time plot shows when an event occurred; a distribution shows how frequent it was; a scatter plot checks whether a second quantity tends to move with it.",
      "Chọn đồ thị theo câu hỏi cần trả lời. Đồ thị thời gian cho biết sự kiện xảy ra lúc nào; đồ thị phân phối cho biết tần suất; đồ thị phân tán cho thấy đại lượng thứ hai có xu hướng đi cùng hay không.",
    ),
    p(
      "Audit dates and units first. Decide whether you need raw, rebased, or return values. Write what the figure should let a reader compare before choosing its marks and scales.",
      "Kiểm tra ngày và đơn vị trước. Chọn giá gốc, chỉ số quy gốc hay lợi suất. Viết rõ điều người đọc cần so sánh trước khi chọn dấu biểu diễn và thang đo.",
    ),
    p(
      "A fund starts at 100, rises to 120, then closes at 108. A benchmark starts at 200, rises to 208, then closes at 216. Divide by each starting price and multiply by 100, so the benchmark's interim point is 208 / 200 × 100 = 104.\n\n| Date | Fund index | Benchmark index |\n| --- | ---: | ---: |\n| Start | 100 | 100 |\n| Interim | 120 | 104 |\n| End | 108 | 108 |\n\nThe endpoints tie, but over the last leg the fund fell 108 / 120 − 1 = −10%, while the benchmark rose 108 / 104 − 1 ≈ 3.85%.",
      "Quỹ bắt đầu ở 100, tăng lên 120 rồi kết thúc 108. Chuẩn bắt đầu 200, tăng lên 208 rồi kết thúc 216. Chia cho giá ban đầu của từng chuỗi rồi nhân 100, nên điểm giữa kỳ của chuẩn là 208 / 200 × 100 = 104.\n\n| Thời điểm | Chỉ số quỹ | Chỉ số chuẩn |\n| --- | ---: | ---: |\n| Đầu kỳ | 100 | 100 |\n| Giữa kỳ | 120 | 104 |\n| Cuối kỳ | 108 | 108 |\n\nĐiểm cuối bằng nhau, nhưng ở chặng cuối quỹ giảm 108 / 120 − 1 = −10%, còn chuẩn tăng 108 / 104 − 1 ≈ 3,85%.",
    ),
    p(
      "An endpoint bar chart hides the interim drawdown. Use a line chart for the path question and keep the period visible in the caption rather than implying that equal final gains mean comparable risk.",
      "Biểu đồ cột điểm cuối che mất mức sụt giảm giữa kỳ. Dùng đường cho câu hỏi về diễn biến và ghi rõ thời gian trong chú thích, không ngụ ý mức tăng cuối giống nhau thì rủi ro tương đương.",
    ),
    p(
      "With these same paths, which chart best locates the decline and which would compare the frequency of losses if many more daily returns were available?",
      "Với hai đường trên, đồ thị nào tốt nhất để xác định thời điểm giảm, và đồ thị nào so tần suất lỗ nếu có thêm nhiều lợi suất ngày?",
    ),
    p(
      "A dated line chart locates the fund's decline between the peak and end. A histogram on common breaks, or a labeled loss-rate comparison, compares frequencies. Three price points cannot support a reliable distribution estimate.",
      "Đồ thị đường có ngày xác định đoạn giảm từ đỉnh đến cuối. Histogram dùng cùng ranh giới hoặc biểu đồ tỷ lệ lỗ có nhãn giúp so tần suất. Ba mức giá không đủ để ước lượng phân phối đáng tin.",
    ),
  ),
  "r-series": d(
    p(
      "A forecasting workflow must specify the information cutoff, the forecast horizon, and the scale on which errors are scored. A prediction of a change cannot be compared directly with a realized level.",
      "Quy trình dự báo phải nêu mốc thông tin, kỳ hạn và thang đo sai số. Không thể so trực tiếp dự báo mức thay đổi với mức thực hiện.",
    ),
    p(
      "Build a regular modeling calendar, decide whether to model levels or changes, and keep a simple benchmark. Transform forecasts back to matching units before comparing them with later outcomes.",
      "Tạo lịch mô hình đều đặn, quyết định mô hình hóa mức hay thay đổi và giữ một dự báo chuẩn đơn giản. Đổi dự báo về cùng đơn vị trước khi so kết quả đến sau.",
    ),
    p(
      "The last known index level is 200. A difference model forecasts a rise of 3, so its level forecast is 203. A no-change forecast is 200. If the next observed level is 198, absolute errors are |198 − 203| = 5 and |198 − 200| = 2. On this date the simpler benchmark wins.",
      "Mức chỉ số cuối đã biết là 200. Mô hình sai phân dự báo tăng 3, nên dự báo mức là 203. Dự báo không đổi là 200. Nếu quan sát sau là 198, sai số tuyệt đối là |198 − 203| = 5 và |198 − 200| = 2. Ngày này dự báo chuẩn đơn giản tốt hơn.",
    ),
    p(
      "A model predicting the wrong direction on one date is not automatically useless. Repeat the comparison over later dates and report coverage, baseline, and the scale of the errors.",
      "Mô hình dự báo sai chiều một ngày chưa chắc vô ích. Lặp lại so sánh trên các ngày sau và báo cáo độ bao phủ, dự báo chuẩn và thang sai số.",
    ),
    p(
      "Last level is 125. A change model forecasts −2 and the realized level is 122. Compare it with no change using absolute error.",
      "Mức cuối 125. Mô hình thay đổi dự báo −2 và mức thực là 122. So với dự báo không đổi bằng sai số tuyệt đối.",
    ),
    p(
      "The change model predicts 123 and misses by 1. No change predicts 125 and misses by 3. A forecast report should label both predictions as levels and identify the common evaluation date.",
      "Mô hình thay đổi dự báo 123 và sai 1. Dự báo không đổi cho 125, sai 3. Báo cáo phải ghi cả hai là dự báo mức và nêu cùng ngày đánh giá.",
    ),
  ),
  "r-risk": d(
    p(
      "A risk report should distinguish observed loss, a forecast threshold, and a stress scenario. These are different forms of evidence: what happened, what the model anticipated, and what could follow from a stated shock.",
      "Báo cáo rủi ro cần tách khoản lỗ quan sát, ngưỡng dự báo và kịch bản căng thẳng. Đây là ba dạng thông tin: điều đã xảy ra, điều mô hình dự kiến và hậu quả có thể có từ cú sốc đã nêu.",
    ),
    p(
      "Define the loss sign, currency, and horizon. Compare realized losses with forecasts made before each period. Log breaches and verify data quality, then examine stress scenarios separately.",
      "Định nghĩa dấu của lỗ, tiền tệ và kỳ hạn. So lỗ thực với dự báo lập trước từng kỳ. Ghi lần vượt ngưỡng, xác minh dữ liệu rồi phân tích riêng kịch bản căng thẳng.",
    ),
    p(
      "A model set a one-day loss threshold of 10 million VND before each of three sessions. Losses are 5, 13, and −2 million, where a negative loss is a gain. Only session 2 exceeds the threshold, by 3 million. A separate 25-million stress loss is hypothetical and must not be counted as a fourth observed loss.",
      "Mô hình đặt ngưỡng lỗ một ngày 10 triệu đồng trước mỗi phiên trong ba phiên. Lỗ là 5, 13 và −2 triệu, trong đó lỗ âm là lãi. Chỉ phiên 2 vượt ngưỡng, vượt 3 triệu. Khoản lỗ kịch bản 25 triệu là giả định và không được tính là quan sát thứ tư.",
    ),
    p(
      "Do not compare a one-day realized loss to a weekly threshold without a justified horizon conversion. Use matching horizons, or report the numbers separately.",
      "Không so khoản lỗ một ngày với ngưỡng tuần nếu thiếu phép chuyển kỳ hạn có căn cứ. So cùng kỳ hạn hoặc báo cáo riêng các số.",
    ),
    p(
      "Daily thresholds are 8 and 12 million VND. Realized losses on those dates are 8 and 15 million. Count breaches under a strictly greater-than rule.",
      "Ngưỡng theo ngày là 8 và 12 triệu đồng. Lỗ thực tế tương ứng 8 và 15 triệu. Đếm số lần vượt theo điều kiện lớn hơn nghiêm ngặt.",
    ),
    p(
      "There is one breach: 15 exceeds 12 by 3 million. The first loss equals the threshold, so it does not count under the stated convention. Two observations cannot validate calibration.",
      "Có một lần vượt: 15 cao hơn 12 đúng 3 triệu. Ngày đầu bằng ngưỡng nên không tính theo quy ước. Hai quan sát không đủ xác thực hiệu chỉnh mô hình.",
    ),
  ),
  "r-pricing": d(
    p(
      "A factor-model report connects raw returns, assumptions, estimated exposures, and subsequent errors. It should let someone reconstruct the fitted return before evaluating whether the specification was useful.",
      "Báo cáo mô hình nhân tố nối lợi suất gốc, giả định, độ nhạy ước lượng và sai số sau đó. Người đọc phải dựng lại được lợi suất theo mô hình trước khi đánh giá đặc tả hữu ích hay không.",
    ),
    p(
      "Align dates and subtract the period's cash return from both asset and benchmark. Use a coefficient estimated on an earlier window and retain both the fit and observed target on the same scale.",
      "Ghép ngày và trừ lợi suất phi rủi ro cùng kỳ cho cả tài sản lẫn chuẩn. Dùng hệ số ước lượng ở cửa sổ trước, giữ giá trị phù hợp và mục tiêu quan sát trên cùng thang.",
    ),
    p(
      "In one month, fund, market, and cash return 1.5%, 2.0%, and 0.5%. Excess returns are 1.0% for the fund and 1.5% for the market. With earlier alpha 0.1 points and beta 0.8, fitted fund excess is 0.1 + 0.8 × 1.5 = 1.3%, and the residual is −0.3 points.",
      "Trong một tháng, quỹ, thị trường và chuẩn phi rủi ro lần lượt đạt 1,5%, 2,0% và 0,5%. Lợi suất vượt trội là 1,0% của quỹ và 1,5% của thị trường. Với alpha trước đó 0,1 điểm và beta 0,8, lợi suất vượt trội phù hợp của quỹ là 0,1 + 0,8 × 1,5 = 1,3%, phần dư −0,3 điểm.",
    ),
    p(
      "If a report instead compares the fund's raw 1.5% with fitted excess of 1.3%, it appears to outperform rather than underperform. Comparing like with like is essential.",
      "Nếu báo cáo lấy lợi suất tổng 1,5% so với lợi suất vượt trội phù hợp 1,3%, quỹ có vẻ vượt dự báo thay vì thấp hơn. Cần so sánh trên cùng thang.",
    ),
    p(
      "Convert the 1.3% fitted excess into fitted total return and compute the residual on the total-return scale.",
      "Đổi lợi suất vượt trội phù hợp 1,3% thành lợi suất tổng phù hợp và tính phần dư theo thang lợi suất tổng.",
    ),
    p(
      "Add 0.5% cash to get 1.8% fitted total. Actual total 1.5% minus 1.8% is −0.3 percentage points, the same residual as on the excess scale when the benchmark is applied consistently.",
      "Cộng chuẩn phi rủi ro 0,5% được lợi suất tổng phù hợp 1,8%. Thực tế 1,5% trừ 1,8% bằng −0,3 điểm phần trăm, đúng phần dư theo thang vượt trội nếu áp chuẩn nhất quán.",
    ),
  ),
  "r-volatility": d(
    p(
      "A variance forecast responds to both the latest shock and inherited risk. Build intuition by breaking the output into contributions before fitting a larger model or deciding that one period belongs to a different regime.",
      "Dự báo phương sai phản ứng với cú sốc mới và rủi ro kế thừa. Tách kết quả thành từng đóng góp để hiểu cơ chế trước khi ước lượng mô hình lớn hơn hoặc phân loại kỳ vào chế độ khác.",
    ),
    p(
      "Keep return units consistent, verify positive forecast variance, and evaluate against a later measure on the same horizon. Estimate coefficients separately; the example weights are assumptions, not fitted evidence.",
      "Giữ đơn vị lợi suất nhất quán, kiểm tra phương sai dự báo dương và đánh giá với đại lượng đến sau cùng kỳ hạn. Ước lượng hệ số là bước riêng; trọng số ví dụ là giả định, không phải bằng chứng đã ước lượng.",
    ),
    p(
      "Consider a model with constant 0.5, shock weight 0.2, and carryover weight 0.7. Yesterday's shock is −2, so its square is 4. With prior variance 3, the new forecast is 0.5 + 0.2 × 4 + 0.7 × 3 = 3.4. Only 0.8 of the total comes from the latest shock.",
      "Xét mô hình có hằng số 0,5, trọng số cú sốc 0,2 và trọng số duy trì 0,7. Cú sốc hôm qua −2 nên bình phương là 4. Với phương sai cũ 3, dự báo mới là 0,5 + 0,2 × 4 + 0,7 × 3 = 3,4. Chỉ 0,8 trong tổng đến từ cú sốc mới nhất.",
    ),
    p(
      "A positive shock of +2 gives the same forecast. If paired diagnostics suggest negative shocks matter more, a symmetric update alone cannot represent that difference.",
      "Cú sốc dương +2 cho cùng dự báo. Nếu kiểm tra cho thấy cú sốc âm có ảnh hưởng mạnh hơn, riêng công thức đối xứng không thể biểu diễn khác biệt.",
    ),
    p(
      "Keep the same weights, let the shock be −1 and the prior variance be 8. Which contribution dominates and what is the new forecast?",
      "Giữ các trọng số trên, cho cú sốc −1 và phương sai cũ 8. Thành phần nào lớn nhất và dự báo mới bằng bao nhiêu?",
    ),
    p(
      "Shock contribution is 0.2 × 1 = 0.2. Carryover is 0.7 × 8 = 5.6, the largest term. Total variance is 0.5 + 0.2 + 5.6 = 6.3 despite the small latest shock.",
      "Cú sốc đóng góp 0,2 × 1 = 0,2. Phần duy trì là 0,7 × 8 = 5,6, lớn nhất. Tổng phương sai bằng 0,5 + 0,2 + 5,6 = 6,3 dù cú sốc mới nhỏ.",
    ),
  ),
  "r-portfolios": d(
    p(
      "Portfolio analysis compares mixes, not just individual assets. Changing weights alters both the expected reward and the contribution from joint moves; a ranking also depends on the criterion you choose.",
      "Phân tích danh mục so sánh các cách kết hợp, không chỉ tài sản riêng. Đổi trọng số ảnh hưởng cả lợi suất kỳ vọng lẫn đóng góp do biến động chung; thứ hạng còn phụ thuộc tiêu chí đã chọn.",
    ),
    p(
      "State the admissible weights and horizon. Calculate weighted returns, then risk using covariance. Keep expected-return inputs separate from the scenario payoffs used in regret analysis.",
      "Nêu trọng số được phép và kỳ hạn. Tính lợi suất có trọng số rồi tính rủi ro có hiệp phương sai. Tách đầu vào lợi suất kỳ vọng khỏi lợi ích từng kịch bản dùng để phân tích tiếc nuối.",
    ),
    p(
      "Asset A has expected return 5%, variance 9; B has expected return 9%, variance 25, both in consistent percent-based units. With equal weights and zero covariance, the mix earns expected 7% and variance (9 + 25) / 4 = 8.5, so risk is about 2.92%. On these assumptions it offers higher mean and lower risk than A alone at 5% and 3%.",
      "A có lợi suất kỳ vọng 5%, phương sai 9; B có lợi suất kỳ vọng 9%, phương sai 25, cùng thang phần trăm. Chia đều và giả định hiệp phương sai 0, danh mục có kỳ vọng 7%, phương sai (9 + 25) / 4 = 8,5 và biến động khoảng 2,92%. Theo giả định này, danh mục có lợi suất cao và rủi ro thấp hơn việc chỉ giữ A (5% và 3%).",
    ),
    p(
      "If covariance rises to 6, the mix's variance rises to 11.5 and volatility to about 3.39%. The higher expected return remains, but the lower-risk conclusion disappears.",
      "Nếu hiệp phương sai tăng lên 6, phương sai hỗn hợp tăng lên 11,5 và độ biến động khoảng 3,39%. Lợi suất kỳ vọng vẫn cao hơn nhưng không còn kết luận rủi ro thấp hơn.",
    ),
    p(
      "Under the original zero covariance, calculate the mean and variance for 80% in A and 20% in B. Compare with A alone.",
      "Theo giả định gốc hiệp phương sai 0, tính kỳ vọng và phương sai với 80% vào A và 20% vào B. So với chỉ giữ A.",
    ),
    p(
      "Mean is 0.8 × 5% + 0.2 × 9% = 5.8%. Variance is 0.8² × 9 + 0.2² × 25 = 6.76, giving volatility 2.6%. Under the supplied inputs, it has higher mean and lower risk than A alone.",
      "Lợi suất kỳ vọng là 0,8 × 5% + 0,2 × 9% = 5,8%. Phương sai là 0,8² × 9 + 0,2² × 25 = 6,76, cho độ biến động 2,6%. Theo đầu vào đã cho, kỳ vọng cao và rủi ro thấp hơn chỉ giữ A.",
    ),
  ),
  "r-derivatives": d(
    p(
      "This module asks you to keep three views separate: contractual payoff, position profit after costs, and the price agreed before expiry. A calculation of one quantity is not a substitute for either of the others.",
      "Mô-đun yêu cầu tách ba đại lượng: giá trị hợp đồng khi thực hiện, lãi lỗ vị thế sau chi phí và giá giao dịch trước đáo hạn. Tính được một đại lượng không thay thế hai đại lượng còn lại.",
    ),
    p(
      "Write the contract type, long or short direction, strike or futures reference, multiplier, and date. Compute per-unit amounts before aggregating to the position to avoid mixing contract and unit quantities.",
      "Ghi loại hợp đồng, chiều mua hay bán, giá thực hiện hoặc giá tham chiếu hợp đồng tương lai, hệ số nhân và ngày. Tính theo mỗi đơn vị trước khi tổng hợp cả vị thế để không trộn đơn vị với số hợp đồng.",
    ),
    p(
      "A long put with strike 100 costs 3 thousand VND per unit, covering 50 units. If expiry spot is 94, exercise pays 6 thousand per unit. Premium reduced profit to 3 thousand per unit, or 150 thousand total. The contract's earlier price of 3 thousand was the premium, not its final payoff of 6 thousand.",
      "Quyền chọn bán giá thực hiện 100 có phí 3 nghìn đồng mỗi đơn vị và bao phủ 50 đơn vị. Nếu giá đáo hạn là 94, thực hiện nhận 6 nghìn mỗi đơn vị. Trừ phí còn lãi 3 nghìn mỗi đơn vị, tổng 150 nghìn. Giá giao dịch trước đó 3 nghìn là phí, không phải khoản nhận cuối 6 nghìn.",
    ),
    p(
      "At a spot of 102 the same put expires unused. Its payoff is zero but position profit is −150 thousand VND because the premium has already been paid.",
      "Tại giá 102, quyền chọn bán đó không thực hiện. Khoản nhận bằng 0 nhưng vị thế lỗ 150 nghìn đồng vì đã trả phí.",
    ),
    p(
      "At which terminal spot does this long put break even, ignoring financing? What is its total payoff at that spot?",
      "Giá đáo hạn nào làm vị thế mua quyền chọn bán trên hòa vốn nếu bỏ qua tài trợ? Tổng khoản nhận tại mức đó là bao nhiêu?",
    ),
    p(
      "Set payoff per unit equal to premium: 100 − spot = 3, so spot is 97. Payoff is 3 × 50 = 150 thousand VND, exactly enough to offset the total premium.",
      "Cho khoản nhận mỗi đơn vị bằng phí: 100 − giá = 3, nên giá là 97. Tổng khoản nhận 3 × 50 = 150 nghìn đồng, đúng bằng tổng phí.",
    ),
  ),
  "r-indicators": d(
    p(
      "Use indicators as explicit, testable descriptions of past prices. In this module the same signal should be reproducible from a dated table before it is drawn on a chart or used in a backtest.",
      "Dùng chỉ báo như mô tả minh bạch, kiểm tra được của giá quá khứ. Trong mô-đun này, cùng tín hiệu phải tái lập được từ bảng có ngày trước khi vẽ lên đồ thị hoặc dùng kiểm định chiến lược.",
    ),
    p(
      "Specify the lookback and minimum history, build the indicator on chronological data, and connect it to a rule that only trades after the reading is available. Compare results with a stated benchmark and costs.",
      "Nêu độ dài nhìn lại và lịch sử tối thiểu, dựng chỉ báo từ dữ liệu theo thời gian rồi gắn quy tắc chỉ giao dịch sau khi có tín hiệu. So kết quả với chuẩn và chi phí đã nêu.",
    ),
    p(
      "A rule compares today's close with the average of the previous two closes. Earlier prices of 48 and 52 give a reference of 50. Today's close of 53 is 3 above it, so the rule flags a potential long entry for the next session. If the execution price is 54 and subsequent exit is 52, the gross trade return is 52 / 54 − 1 ≈ −3.70%.",
      "Quy tắc so giá đóng cửa hôm nay với trung bình hai phiên trước. Các mức 48 và 52 cho chuẩn 50. Giá hôm nay 53 cao hơn 3 nên đánh dấu tín hiệu mua ở phiên kế. Nếu giá khớp 54 và thoát 52, lợi suất gộp là 52 / 54 − 1 ≈ −3,70%.",
    ),
    p(
      "A marked arrow on a chart can show the signal at 53 even though the trade executes at 54. Label the two separately so the chart cannot imply a better price than was available.",
      "Mũi tên trên đồ thị có thể đánh dấu tín hiệu tại 53 dù lệnh khớp ở 54. Ghi hai điểm riêng để đồ thị không ngụ ý giá tốt hơn mức có thể giao dịch.",
    ),
    p(
      "If the next trade earns 1.0% gross with total proportional costs of 0.3 percentage points under a simple additive convention, what net return should the report show?",
      "Nếu giao dịch sau đạt 1,0% trước phí với tổng chi phí tính là 0,3 điểm phần trăm theo quy ước cộng trừ đơn giản, báo cáo lợi suất ròng bao nhiêu?",
    ),
    p(
      "Report 1.0% − 0.3% = 0.7% under that convention. State how costs are measured; exact cash-flow treatment can differ if fees are charged on different notional amounts.",
      "Báo cáo 1,0% − 0,3% = 0,7% theo quy ước đó. Nêu cách đo phí; dòng tiền chính xác có thể khác nếu tính phí trên các giá trị giao dịch khác nhau.",
    ),
  ),
  "r-ml": d(
    p(
      "A prediction project needs an auditable target, a simple benchmark, and a chronological evaluation. You should be able to explain in words what an error means before comparing model metrics.",
      "Dự án dự báo cần mục tiêu kiểm tra được, chuẩn đơn giản và đánh giá theo thời gian. Cần diễn giải được ý nghĩa của sai số trước khi so các thước đo.",
    ),
    p(
      "For each held-out date, keep the fitted forecast, baseline forecast, observed target, and both errors. Compute the same loss for every method without allowing later rows to enter training or preprocessing.",
      "Với mỗi ngày giữ lại, lưu dự báo mô hình, dự báo chuẩn, mục tiêu quan sát và hai sai số. Tính cùng hàm mất mát cho mọi phương pháp và không để dòng đến sau lọt vào huấn luyện hay tiền xử lý.",
    ),
    p(
      "Suppose a cash-flow target in millions of VND is 40 and 46 on two later dates. Forecasts of 42 and 44 miss by −2 and +2 (actual minus forecast). Last-value baseline forecasts of 38 and 40 miss by +2 and +6. Model RMSE is √((4 + 4) / 2) = 2 while baseline RMSE is √((4 + 36) / 2) ≈ 4.47.",
      "Giả sử dòng tiền mục tiêu tính bằng triệu đồng là 40 và 46 ở hai ngày sau. Dự báo 42 và 44 có sai số −2 và +2 (thực trừ dự báo). Chuẩn giá trị kỳ trước 38 và 40 có sai số +2 và +6. RMSE mô hình là √((4 + 4) / 2) = 2; RMSE chuẩn là √((4 + 36) / 2) ≈ 4,47.",
    ),
    p(
      "The model's signed errors cancel, but the operational misses still matter. Two held-out dates demonstrate the calculation only; use a sufficiently long evaluation to judge whether the advantage survives.",
      "Sai số có dấu của mô hình triệt tiêu, nhưng chênh lệch thực tế vẫn quan trọng. Hai ngày giữ lại chỉ minh họa, cần kỳ đánh giá đủ dài để xem ưu thế có duy trì không.",
    ),
    p(
      "Compute the MAE of both forecasts in the example. Does the model still lead? What extra evidence would make the comparison more persuasive?",
      "Tính MAE của cả hai dự báo trong ví dụ. Mô hình còn tốt hơn không? Bằng chứng bổ sung nào làm so sánh thuyết phục hơn?",
    ),
    p(
      "MAE is (2 + 2) / 2 = 2 for the model and (2 + 6) / 2 = 4 for the baseline, so the model leads on these dates. Check more untouched dates and compare performance by market or operating conditions, without retuning on them.",
      "MAE là (2 + 2) / 2 = 2 của mô hình và (2 + 6) / 2 = 4 của chuẩn, nên mô hình tốt hơn trên hai ngày này. Kiểm tra thêm ngày chưa dùng và so theo điều kiện thị trường hay vận hành mà không tinh chỉnh theo các ngày đó.",
    ),
  ),
} satisfies Record<string, ReadingExpansion>;
