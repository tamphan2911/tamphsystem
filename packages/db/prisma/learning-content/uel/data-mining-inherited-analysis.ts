import { p, type MiningMiniLab } from "./data-mining-inherited-types";

export const miningAnalysis = {
  "visualization-distribution": {
    method: p(
      "For unequal-width histogram bins, make area represent proportion. Divide each proportion by the bin width to get density. Set half-open boundaries: include the left endpoint, exclude the right.",
      "Với khoảng có độ rộng khác nhau, diện tích cột phải thể hiện tỷ lệ. Chia tỷ lệ cho độ rộng khoảng để được mật độ. Quy ước lấy đầu trái, không lấy đầu phải của mỗi khoảng.",
    ),
    inputs: p(
      "Ten transfers fall in [0,5), [5,15), [15,35) million VND with counts 2, 4, 4.",
      "Mười lượt chuyển tiền nằm trong các khoảng [0;5), [5;15), [15;35) triệu đồng, lần lượt có 2, 4 và 4 lượt.",
    ),
    walkthrough: p(
      "The proportions are 0.2, 0.4 and 0.4; divide by widths 5, 10 and 20 to get 0.04, 0.04 and 0.02 per million. Area totals 1. A common-width bar chart with counts would not be the same histogram. Exactly 15 belongs in the third interval.",
      "Tỷ lệ là 0,2; 0,4 và 0,4. Chia cho độ rộng 5, 10 và 20 được mật độ 0,04; 0,04 và 0,02 trên mỗi triệu. Tổng diện tích bằng 1. Biểu đồ cột cùng độ rộng chỉ đếm lượt không phải biểu đồ tần suất này. Đúng 15 triệu vào khoảng thứ ba.",
    ),
    task: p(
      "Use widths 4, 6, 10 and counts 4, 3, 3. Draw a three-bin table with widths, proportions and density; identify the tallest bin.",
      "Dùng ba khoảng rộng 4, 6, 10 với số lượt 4, 3, 3. Lập bảng gồm độ rộng, tỷ lệ và mật độ; chỉ ra cột cao nhất.",
    ),
    solution: p(
      "Densities are 0.10, 0.05 and 0.03 per unit. The first bin is tallest; the last two have equal area, not equal height.",
      "Mật độ là 0,10; 0,05 và 0,03 trên mỗi đơn vị. Cột đầu cao nhất. Hai cột sau có diện tích bằng nhau, không phải chiều cao bằng nhau.",
    ),
  },
  "visualization-time-plots": {
    method: p(
      "Plot dates on a true time axis. Keep missing days in the date series and show a gap for missing rates. Use a zero marker only when a valid denominator and a confirmed zero count are recorded.",
      "Đặt ngày trên trục thời gian thật. Giữ ngày thiếu trong dãy nhưng để đường tỷ lệ đứt ở đó. Chỉ vẽ điểm 0 khi có mẫu số hợp lệ và đã xác nhận không có sự kiện.",
    ),
    inputs: p(
      "June 1, 2, 3, 4 have (attempts, failures) of (100,6), (400,8), unavailable, and (200,0).",
      "Ngày 1, 2, 3, 4/6 có các cặp (lượt thử; lỗi) là (100;6), (400;8), chưa có số liệu và (200;0).",
    ),
    walkthrough: p(
      "Rates are 6%, 2%, blank and 0%. Draw the first two connected points, a gap on June 3, and a zero on June 4. Use another panel for counts. The aggregate observed rate is 14/700=2%, not the mean of the daily rates, 2.67%.",
      "Tỷ lệ là 6%, 2%, trống và 0%. Nối hai điểm đầu, ngắt ở ngày 3/6 và đánh dấu 0 ngày 4/6. Dùng biểu đồ riêng cho số lượt. Tỷ lệ gộp quan sát là 14/700=2%, không phải trung bình tỷ lệ ngày là 2,67%.",
    ),
    task: p(
      "June 3 is recovered with 300 attempts and 12 failures. Update the chart and report both the overall rate and the day with the largest count.",
      "Khôi phục ngày 3/6 với 300 lượt thử và 12 lỗi. Sửa biểu đồ, báo tỷ lệ gộp và ngày có nhiều lỗi nhất.",
    ),
    solution: p(
      "June 3 is 4%; aggregate is 26/1,000=2.6%. June 3 has most errors, but June 1 has the highest rate.",
      "Ngày 3/6 là 4%; gộp lại 26/1.000=2,6%. Ngày 3/6 có nhiều lỗi nhất nhưng ngày 1/6 có tỷ lệ cao nhất.",
    ),
  },
  "visualization-encoding": {
    method: p(
      "Length encodings need a meaningful zero baseline. For close rates, a dot plot can use a narrowed range if axis bounds are explicit and all comparisons use the same scale. Label sample sizes when assessing whether a difference is reliable.",
      "Biểu đồ dùng chiều dài cần gốc 0 có ý nghĩa. Với tỷ lệ sát nhau, có thể dùng biểu đồ chấm với trục thu hẹp nếu ghi rõ hai đầu trục và dùng chung thang đo. Ghi cỡ mẫu để người đọc cân nhắc độ chắc của chênh lệch.",
    ),
    inputs: p(
      "A completed 985/1,000 jobs; B completed 990/1,000. The published bars start at 98%.",
      "A hoàn tất 985/1.000 việc; B hoàn tất 990/1.000 việc. Biểu đồ cột đang bắt đầu ở 98%.",
    ),
    walkthrough: p(
      "The bar lengths shown are 0.5 and 1 percentage point: the second looks twice as long although completion differs by only 0.5 point. Show 0–100% bars if comparing levels, or label the rates on a common dot plot. Also report 15 versus 10 failures if failure counts are the decision variable.",
      "Chiều cao hiện ra là 0,5 và 1 điểm phần trăm: cột sau dài gấp đôi dù tỷ lệ chỉ chênh 0,5 điểm. Nếu so mức, vẽ cột từ 0 đến 100%; nếu xem chênh lệch nhỏ, ghi số trên biểu đồ chấm chung thang. Nếu quyết định dựa vào lỗi, báo thêm 15 và 10 việc chưa hoàn tất.",
    ),
    task: p(
      "Choose a display for 97/100 and 975/1,000. Give the percentage-point difference and one warning for the caption.",
      "Chọn biểu đồ cho 97/100 và 975/1.000. Tính chênh lệch theo điểm phần trăm và ghi một lưu ý trong chú thích.",
    ),
    solution: p(
      "97% versus 97.5% differs by 0.5 point. A labeled dot plot is suitable. Different denominators mean that raw failure counts alone do not rank reliability.",
      "97% và 97,5% chênh 0,5 điểm. Có thể dùng biểu đồ chấm ghi rõ số. Hai mẫu số khác nhau nên không thể chỉ dựa vào số lỗi để xếp mức tin cậy.",
    ),
  },
  "features-filters": {
    method: p(
      "A filter removes or ranks variables without repeatedly fitting the final model. Start with availability and a data dictionary, then check constants and duplicate information. Fit any statistical filter on training, even if it seems unrelated to the outcome.",
      "Cách lọc biến loại hoặc xếp thứ tự biến mà không phải huấn luyện lặp lại mô hình cuối. Bắt đầu từ thời điểm có dữ liệu và mô tả biến, sau đó kiểm tra cột hằng và thông tin trùng. Chỉ tính tiêu chí lọc trên tập huấn luyện.",
    ),
    inputs: p(
      "Four training sales amounts are 100, 200, 300, 400 thousand VND. Another column stores 0.1, 0.2, 0.3, 0.4 million VND. The channel column is always web, and refund time is first populated after the decision.",
      "Bốn doanh số huấn luyện là 100, 200, 300, 400 nghìn đồng. Cột khác lưu 0,1; 0,2; 0,3; 0,4 triệu đồng. Kênh luôn là web, còn ngày hoàn tiền chỉ có sau lúc ra quyết định.",
    ),
    walkthrough: p(
      "CORREL gives 1 for the two amount columns; the dictionary confirms they are exactly the same measure in different units. Keep one. Channel cannot distinguish any training rows even if it may vary after rollout. Refund time is ineligible regardless of correlation.",
      "CORREL cho 1 ở hai cột tiền. Từ điển dữ liệu xác nhận cùng đại lượng, chỉ khác đơn vị, nên giữ một. Cột kênh không phân biệt được dòng nào trong tập huấn luyện dù có thể thay đổi sau này. Ngày hoàn tiền không được dùng, bất kể tương quan.",
    ),
    task: p(
      "Classify three candidate fields as retain, investigate or reject: order amount at checkout; invoice amount after discounts; final collection status. The invoice timing is undocumented.",
      "Xếp ba trường vào nhóm giữ, kiểm tra thêm hoặc loại: tiền đơn khi đặt, tiền hóa đơn sau giảm giá và trạng thái thu nợ cuối cùng. Chưa biết hóa đơn có lúc nào.",
    ),
    solution: p(
      "Retain checkout amount, investigate invoice timing and whether discounts duplicate the existing measure, and reject final status as a prediction input. Record reasons so a later analyst can reproduce the decision.",
      "Giữ tiền đơn lúc đặt. Kiểm tra thời điểm có hóa đơn và xem tiền sau giảm có trùng thông tin cũ không. Loại trạng thái cuối khỏi đầu vào. Ghi lý do để người khác làm lại được.",
    ),
  },
  "features-wrappers": {
    method: p(
      "A wrapper compares subsets by fitting and checking models on identical splits. Embedded selection occurs during fitting, for example an L1 penalty that shrinks some coefficients to zero. Select both the subset and the strength on development data, not the final test.",
      "Cách chọn bao (wrapper) huấn luyện và so các bộ biến trên cùng cách chia mẫu. Cách chọn tích hợp diễn ra lúc huấn luyện, chẳng hạn phạt L1 đưa một số hệ số về 0. Chọn cả bộ biến và mức phạt trên dữ liệu phát triển, không dùng tập kiểm tra cuối.",
    ),
    inputs: p(
      "Two fixed validation periods give MAE 8.0 and 10.0 days with a paid sensor, versus 8.1 and 10.1 days without it. The team requires a checkable MAE improvement of at least 0.4 day in both periods before paying.",
      "Hai kỳ kiểm định cho MAE 8,0 và 10,0 ngày khi có cảm biến trả phí; 8,1 và 10,1 ngày khi không có. Nhóm chỉ mua nếu MAE giảm ít nhất 0,4 ngày ở cả hai kỳ.",
    ),
    walkthrough: p(
      "Use paired differences: in both periods the improvement is 0.1 days. The sensor version has the better measured loss but does not meet the practical threshold. Document the exclusion before looking at a final test. An L1 zero can help simplify a model, but does not say a field has no causal effect.",
      "Tính chênh lệch trong từng kỳ: cả hai đều giảm 0,1 ngày. Bản có cảm biến sai ít hơn nhưng không đạt ngưỡng thực tế. Ghi quyết định loại trước khi xem kiểm tra cuối. Hệ số L1 bằng 0 giúp đơn giản mô hình, không kết luận biến không có tác động nhân quả.",
    ),
    task: p(
      "A replacement sensor gives MAE 7.5 and 9.9; the same baseline stays at 8.1 and 10.1. Produce the two paired improvements and decide under the original rule.",
      "Cảm biến thay thế cho MAE 7,5 và 9,9; đối chứng vẫn là 8,1 và 10,1. Tính hai mức giảm và quyết định theo tiêu chí cũ.",
    ),
    solution: p(
      "Improvements of 0.6 and 0.2 days do not pass the rule in both periods. Report the heterogeneity instead of averaging away the weaker period.",
      "Giảm 0,6 và 0,2 ngày, nên không đạt ở cả hai kỳ. Báo khác biệt giữa hai kỳ, không lấy trung bình để che kỳ yếu hơn.",
    ),
  },
  "features-holdout": {
    method: p(
      "In an ablation, change only the feature set and predict the same evaluation rows with the same outcome definition. Record both measurement gain and eligibility at scoring time. Compare workload or acquisition cost when the decision depends on it.",
      "Khi đánh giá bỏ biến, chỉ đổi bộ biến rồi dự báo trên cùng hồ sơ, cùng cách xác định nhãn. Ghi mức cải thiện và xem biến có kịp lúc chấm không. So khối lượng công việc hay chi phí mua dữ liệu nếu quyết định phụ thuộc các yếu tố đó.",
    ),
    inputs: p(
      "On 200 later orders, an available-only model correctly classifies 164. A model using a vendor score is right on 170 of the very same orders. The vendor sends the score 48 hours after checkout; the decision is immediate.",
      "Trên 200 đơn kỳ sau, mô hình chỉ dùng dữ liệu sẵn có dự báo đúng 164 đơn. Mô hình thêm điểm của nhà cung cấp đúng 170 trên chính các đơn đó. Điểm đến sau lúc đặt 48 giờ, nhưng quyết định phải có ngay.",
    ),
    walkthrough: p(
      "The measured improvement is 6/200=3 percentage points, not 6%. It is unusable for the stated decision. Leave the vendor model in a retrospective diagnostic report and compare available candidates on the same rows.",
      "Mức tăng đo được là 6/200=3 điểm phần trăm, không phải 6%. Không dùng được cho quyết định đã nêu. Giữ mô hình này trong báo cáo phân tích sau sự kiện và chỉ so các phương án có dữ liệu đúng lúc trên cùng các đơn.",
    ),
    task: p(
      "A faster feed covers 180 of the 200 orders by checkout. Make a two-line evaluation plan showing what to compare on the 180 and what to report on the full 200.",
      "Nguồn nhanh hơn có điểm đúng lúc cho 180 trong 200 đơn. Viết hai dòng kế hoạch: so gì trên 180 đơn và báo gì trên đủ 200 đơn.",
    ),
    solution: p(
      "Compare both models on the same 180 with timely scores. On all 200 report coverage of 90% and evaluate a combined rule that falls back to the baseline for the 20 missing scores.",
      "So cả hai mô hình trên đúng 180 đơn có điểm đúng lúc. Trên đủ 200 đơn, báo độ bao phủ 90% và đánh giá quy tắc dùng mô hình đối chứng cho 20 đơn thiếu điểm.",
    ),
  },
} satisfies Record<string, MiningMiniLab>;
