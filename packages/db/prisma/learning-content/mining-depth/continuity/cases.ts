import { t, type Pair } from "../revision/types";

export type SectionCase = {
  key: string;
  title: Pair;
  setup: Pair;
  method: Pair;
  interpretation: Pair;
  task: Pair;
  solution: Pair;
  source?: Pair;
};

export const sectionCases: readonly SectionCase[] = [
  {
    key: "workflow",
    title: t(
      "Use scarce review slots without claiming a treatment effect",
      "Dùng số lượt rà soát có hạn mà không suy diễn tác động can thiệp",
    ),
    setup: t(
      "A simulated service team will review 20 of 200 eligible orders at checkout. Over the next 14 days, 30 orders are returned. A ranking based on order value finds 8 returns; a ranking using value and delivery distance finds 11. Both queues use exactly 20 slots and all outcomes are mature.",
      "Một nhóm dịch vụ trong tình huống mô phỏng rà soát 20 trong 200 đơn đủ điều kiện lúc thanh toán. Trong 14 ngày tiếp theo có 30 đơn bị trả. Xếp hạng theo giá trị đơn tìm được 8 ca; thêm khoảng cách giao hàng tìm được 11 ca. Cả hai dùng đúng 20 lượt rà soát và mọi đơn đã hết thời hạn theo dõi.",
    ),
    method: t(
      "Use one row per checkout order. Ensure the distance was available at checkout, then compare each policy against the same outcome and capacity. The old rule's precision is 8/20 = 40% and the proposed rule's is 11/20 = 55%. Recall moves from 8/30 to 11/30. The improvement is three cases found, not three returns prevented.",
      "Dùng một dòng cho mỗi đơn tại lúc thanh toán. Xác nhận đã biết khoảng cách ở thời điểm đó; sau đó so hai quy tắc trên cùng kết quả và cùng giới hạn. Precision của quy tắc cũ là 8/20 = 40%, còn quy tắc mới là 11/20 = 55%. Recall tăng từ 8/30 lên 11/30. Mức cải thiện là phát hiện thêm ba ca, không phải ngăn được ba đơn bị trả.",
    ),
    interpretation: t(
      "Write down the next period and the benchmark before reading its labels. If the service team wants to measure prevention rather than selection yield, it needs a comparison of what happens under different outreach policies.",
      "Ghi trước kỳ kế tiếp và quy tắc mốc trước khi xem nhãn. Nếu nhóm muốn đo khả năng ngăn trả hàng chứ không chỉ đo số ca tìm được, phải so kết quả dưới các chính sách tiếp cận khác nhau.",
    ),
    task: t(
      "In a sealed later batch, both queues still use 20 slots but find 9 and 10 of 35 returns. Report both precision values, the added cases found, and whether this meets a rule requiring at least two additional detections per batch.",
      "Ở lô sau chưa từng mở, hai danh sách vẫn dùng 20 lượt nhưng lần lượt phát hiện 9 và 10 trong 35 ca trả. Báo hai giá trị precision, số ca phát hiện thêm và kết luận có đạt tiêu chí thêm ít nhất hai ca mỗi lô không.",
    ),
    solution: t(
      "Precision is 45% and 50%. The new queue finds one additional case, so it fails the stated threshold. Do not lower the threshold after seeing the batch or describe the result as evidence of prevention.",
      "Precision lần lượt là 45% và 50%. Danh sách mới chỉ tìm thêm một ca nên chưa đạt ngưỡng. Không hạ tiêu chí sau khi xem lô này, cũng không coi kết quả là bằng chứng đã ngăn được trả hàng.",
    ),
  },
  {
    key: "preparation",
    title: t(
      "Separate a verified long wait from an unobserved wait",
      "Tách thời gian chờ dài đã xác minh khỏi thời gian chưa đo",
    ),
    setup: t(
      "A simulated service log contains six requests with response times of 0, 4, 6, 8, 42 minutes and one blank. The 42-minute wait appears in the source log; the blank has no closing timestamp. For comparison against future weeks, the reference median was already set to 6 minutes.",
      "Nhật ký dịch vụ mô phỏng có sáu yêu cầu với thời gian phản hồi 0, 4, 6, 8, 42 phút và một ô trống. Giá trị 42 phút có trong nhật ký gốc; ô trống không có thời điểm kết thúc. Trung vị tham chiếu đã được chốt ở 6 phút để áp dụng cho các tuần sau.",
    ),
    method: t(
      "Define three fields before transforming: original value, missing flag and analytical value. Here five values are observed and sum to 60, so the observed mean is 12 minutes. Filling the blank gives 66/6 = 11 minutes. It changes the statistic's composition even though it leaves the measured values untouched.",
      "Tạo ba trường trước khi biến đổi: giá trị gốc, cờ thiếu và giá trị phân tích. Có năm số đo thật với tổng 60 nên trung bình quan sát là 12 phút. Điền ô trống cho kết quả 66/6 = 11 phút. Dù không đổi số đo gốc, phép điền đã đổi thành phần của thống kê.",
    ),
    interpretation: t(
      "The 42-minute case is a verified extreme rather than a data-entry error. Dropping it would mask a possible service failure. Missingness by team or channel needs its own check before you compare teams.",
      "Ca 42 phút là giá trị cực đoan đã xác minh, không phải lỗi nhập. Bỏ ca này có thể che một sự cố phục vụ. Trước khi so các nhóm, hãy kiểm tra tỷ lệ thiếu của từng nhóm hoặc kênh.",
    ),
    task: t(
      "A second six-row batch contains 0, 3, 9 and 18 minutes plus two blanks. Apply the frozen median. Report both means, the coverage, and what to inspect before claiming service improved.",
      "Lô sáu dòng thứ hai có 0, 3, 9 và 18 phút cùng hai ô trống. Áp dụng trung vị đã chốt. Báo hai trung bình, độ bao phủ và điều cần xem trước khi kết luận dịch vụ tốt hơn.",
    ),
    solution: t(
      "Four of six values are observed; their mean is 30/4 = 7.5. The filled mean is 42/6 = 7. Both must be labelled. Coverage fell from 5/6 to 4/6, so inspect which cases were unobserved before comparing service quality.",
      "Có bốn trong sáu giá trị quan sát, trung bình 30/4 = 7,5. Trung bình sau điền là 42/6 = 7. Ghi nhãn rõ hai số. Độ bao phủ giảm từ 5/6 xuống 4/6, nên phải xem ca nào bị thiếu trước khi so chất lượng.",
    ),
  },
  {
    key: "visualization",
    title: t(
      "Show workload and risk separately",
      "Tách khối lượng xử lý khỏi tỷ lệ rủi ro",
    ),
    setup: t(
      "In a simulated delivery report, Web completed 200 orders with 12 returns, App completed 60 with 9 returns, and a partner handled 20 with 4 returns. Operations has two questions: where are there most returns to process, and where is the return rate highest?",
      "Trong báo cáo giao hàng mô phỏng, Web giao 200 đơn và có 12 đơn bị trả; App giao 60 đơn với 9 ca; đối tác giao 20 đơn với 4 ca. Bộ phận vận hành có hai câu hỏi: kênh nào có nhiều ca phải xử lý nhất và kênh nào có tỷ lệ trả cao nhất?",
    ),
    method: t(
      "Keep the same channel order in two aligned charts. Use counts starting at zero for workload. In a separate panel, plot 6%, 15% and 20%, and show the denominators. The overall rate is 25/280, not the simple mean of the three rates. A chart title should distinguish number of returned orders from the observed rate per delivered order.",
      "Giữ cùng thứ tự kênh trong hai biểu đồ. Dùng số đếm với mốc 0 cho tải xử lý. Ở khung khác, vẽ 6%, 15% và 20%, kèm mẫu số. Tỷ lệ chung là 25/280, không phải trung bình giản đơn ba tỷ lệ. Tiêu đề phải phân biệt số đơn bị trả với tỷ lệ đã quan sát trên mỗi đơn đã giao.",
    ),
    interpretation: t(
      "Web has the largest workload; the partner has the highest observed rate but the smallest denominator. Before recommending a channel change, compare comparable products or shipping windows. Neither chart establishes a causal channel effect.",
      "Web có tải lớn nhất; đối tác có tỷ lệ quan sát cao nhất nhưng mẫu số nhỏ nhất. Trước khi đề xuất đổi kênh, hãy so nhóm sản phẩm hoặc kỳ giao tương đương. Cả hai hình đều không chứng minh tác động nhân quả của kênh.",
    ),
    task: t(
      "Add one returned order to the partner without changing its delivered count. Update the affected panel values and report how much that one label changes the partner rate in percentage points.",
      "Thêm một ca trả cho đối tác nhưng giữ tổng đơn đã giao. Cập nhật giá trị bị ảnh hưởng và báo một nhãn đó làm tỷ lệ đối tác đổi bao nhiêu điểm phần trăm.",
    ),
    solution: t(
      "Partner workload changes from 4 to 5, while its rate moves from 4/20 = 20% to 5/20 = 25%, a five-point increase. Web still has the largest count. The effect of one changed label is large because the denominator is 20.",
      "Tải của đối tác tăng từ 4 lên 5, còn tỷ lệ tăng từ 4/20 = 20% lên 5/20 = 25%, tức năm điểm phần trăm. Web vẫn có số ca lớn nhất. Một nhãn làm tỷ lệ đổi mạnh vì mẫu số chỉ là 20.",
    ),
  },
  {
    key: "features",
    title: t(
      "Compare the complete scoring policy, including its fallback",
      "So quy tắc chấm điểm đầy đủ, kể cả phương án dự phòng",
    ),
    setup: t(
      "On 100 simulated validation orders, a new distance feed is timely for 80. On these 80, the baseline predicts 64 correctly and the model with distance predicts 68 correctly. On the 20 uncovered orders, the baseline predicts 13 correctly. The cutoff is checkout, not the time the evaluation file is assembled.",
      "Trên 100 đơn xác thực mô phỏng, nguồn khoảng cách đến kịp ở 80 đơn. Trong 80 đơn đó, mô hình mốc đúng 64 và mô hình có khoảng cách đúng 68. Trên 20 đơn chưa có biến, mô hình mốc đúng 13. Mốc chấm điểm là lúc thanh toán, không phải lúc lập tệp kiểm định.",
    ),
    method: t(
      "First pair predictions for the same covered orders: 4 more correct out of 80, a five-point conditional gain. Then judge the actual policy. Use the new score only when the field is timely and the baseline otherwise. Its overall accuracy is (68+13)/100 = 81%, against (64+13)/100 = 77% for the baseline.",
      "Trước hết so dự báo đúng trên cùng 80 đơn có biến: đúng thêm 4, tức tăng năm điểm trong nhóm có biến. Sau đó đánh giá quy tắc dự định dùng. Dùng điểm mới nếu biến đến kịp, nếu không dùng mô hình mốc. Accuracy chung là (68+13)/100 = 81%, so với (64+13)/100 = 77% của mô hình mốc.",
    ),
    interpretation: t(
      "The 81% is conditional on measured coverage and on keeping the baseline available. Separate predictive gain from feed cost, delay and skew in which buyers are covered. A useful variable is not necessarily useful for every record.",
      "Mức 81% phụ thuộc vào độ bao phủ đo được và việc duy trì mô hình mốc. Tách cải thiện dự báo khỏi chi phí nguồn, độ trễ và chênh lệch về nhóm người mua được bao phủ. Biến tốt không nhất thiết hữu ích với mọi đơn.",
    ),
    task: t(
      "If the feed cannot run and the team still uses the baseline, report the expected measured result on these rows, and name one comparison needed before paying for the feed.",
      "Nếu không dùng được nguồn và vẫn chạy mô hình mốc, báo kết quả đo trên các dòng này, rồi nêu một phép so cần làm trước khi trả phí.",
    ),
    solution: t(
      "The fallback-only result is 77/100. Compare error costs and coverage at the intended workload on a new, comparable cohort; do not buy the feed on the strength of its accuracy on the covered subset alone.",
      "Chỉ chạy dự phòng cho 77/100. So chi phí lỗi và độ bao phủ tại tải dự kiến trên nhóm mới tương đương; đừng mua nguồn chỉ vì tỷ lệ đúng trên nhóm có biến.",
    ),
  },
  {
    key: "similarity",
    title: t(
      "A change in distance can change the operational neighbor",
      "Đổi khoảng cách có thể đổi láng giềng dùng trong vận hành",
    ),
    setup: t(
      "A simulated dispatch planner compares a new district at the origin with two historical profiles on already scaled features. District A differs by (3,3) in demand and travel time; B differs by (5,0). The planner is choosing a reference case, not fitting a cluster.",
      "Điều phối viên trong ví dụ mô phỏng so khu mới ở gốc tọa độ với hai hồ sơ quá khứ trên các biến đã đổi thang. A lệch (3;3) về nhu cầu và thời gian di chuyển; B lệch (5;0). Người làm đang chọn hồ sơ tham chiếu chứ chưa phân cụm.",
    ),
    method: t(
      "Euclidean distance gives A about 4.24 and B 5, so A leads. Manhattan distance gives A 6 and B 5, so B leads. Both calculations are valid; they reflect different ways of combining differences. If errors in travel time are especially costly, specify a weight before checking its effects on historical decisions.",
      "Khoảng cách Euclid cho A khoảng 4,24 và B là 5, nên A gần hơn. Manhattan cho A là 6 và B là 5, nên B gần hơn. Hai phép tính đều đúng nhưng gộp độ lệch theo hai cách. Nếu sai khác về thời gian đi lại đặc biệt tốn kém, hãy nêu trọng số trước khi kiểm tra trên các quyết định quá khứ.",
    ),
    interpretation: t(
      "A nearest record is not automatically a good reference: inspect its absolute distance and whether similar areas were actually observed. Conversely a cluster describes a collection of records; it does not supply a verified workload label by itself.",
      "Hồ sơ gần nhất chưa chắc là đối chiếu tốt: cần xem độ xa tuyệt đối và dữ liệu có khu vực tương tự thật không. Còn cụm mô tả một tập bản ghi, không tự cung cấp nhãn tải đã xác minh.",
    ),
    task: t(
      "With squared Euclidean distance, double the weight on the travel-time contribution only. Compare the two candidates and describe why their order changes or stays the same.",
      "Với bình phương khoảng cách Euclid, tăng gấp đôi trọng số phần thời gian di chuyển. So hai ứng viên và giải thích vì sao thứ tự đổi hoặc không đổi.",
    ),
    solution: t(
      "A becomes 3²+2×3² = 27; B remains 5²+2×0² = 25. B now leads. Weighting changes the comparison, not the underlying observations.",
      "A thành 3²+2×3² = 27; B vẫn là 5²+2×0² = 25. B gần hơn. Đổi trọng số làm đổi phép so, không làm đổi số liệu.",
    ),
  },
  {
    key: "generalization",
    title: t(
      "Choose a split that answers tomorrow's question",
      "Chia dữ liệu để trả lời đúng câu hỏi của ngày mai",
    ),
    setup: t(
      "A simulated retailer forecasts returns at checkout. January training labels are mature after the follow-up closes, February is used to choose settings, and March remains unopened. Related accounts may appear in several months. A deep tree has training and February errors of 3% and 23%; a simpler tree has 9% and 16%.",
      "Nhà bán lẻ mô phỏng dự báo trả hàng khi thanh toán. Nhãn tháng 1 đầy đủ sau thời hạn theo dõi, tháng 2 dùng để chọn thiết lập, tháng 3 chưa mở. Tài khoản liên quan có thể xuất hiện nhiều tháng. Cây sâu có lỗi huấn luyện và tháng 2 là 3% và 23%; cây đơn giản là 9% và 16%.",
    ),
    method: t(
      "Use February to select the lower validation error if that is the criterion; the gap of 20 versus 7 points is diagnostic, not proof of the cause. To claim performance on new customers as well as future orders, keep customer groups out of both sides of the relevant split. If the intended population includes existing customers, explicitly report their later performance separately.",
      "Nếu tiêu chí là lỗi xác thực, dùng tháng 2 để chọn phương án có lỗi thấp hơn; chênh lệch học–xác thực 20 so với 7 điểm chỉ gợi ý chẩn đoán, không chứng minh nguyên nhân. Nếu muốn kết luận cho cả khách mới lẫn đơn tương lai, không để cùng nhóm khách xuất hiện ở hai phía của phép chia tương ứng. Nếu phục vụ cả khách cũ, báo riêng chất lượng dự báo về sau cho họ.",
    ),
    interpretation: t(
      "March is an independent audit only if feature rules, hyperparameters and the scoring metric are fixed first. An April audit is needed if March influences a new change.",
      "Tháng 3 chỉ là kiểm tra độc lập nếu đã chốt cách tạo biến, thiết lập mô hình và thước đo trước. Nếu dùng tháng 3 để sửa quy tắc, cần một tập sau chưa dùng để kiểm tra lại.",
    ),
    task: t(
      "March gives the simpler tree 18% error and the deep tree 15%. Write what to report for the selected policy and what to do before replacing it.",
      "Tháng 3 cho cây đơn giản lỗi 18% và cây sâu 15%. Viết kết quả cần báo cho phương án đã chọn và điều phải làm trước khi thay.",
    ),
    solution: t(
      "Report 18% as the March result for the frozen simpler policy. The deep tree is a candidate for a new comparison, but choosing it using March makes March unsuitable as the final independent estimate for the new policy.",
      "Báo 18% là kết quả tháng 3 của cây đơn giản đã chốt. Cây sâu có thể là ứng viên mới, nhưng nếu chọn nó dựa trên tháng 3 thì không thể dùng tháng 3 làm ước lượng độc lập cuối cho quy tắc mới.",
    ),
  },
  {
    key: "evaluation",
    title: t(
      "Evaluate a useful alert separately from a feasible shift",
      "Đánh giá cảnh báo hữu ích riêng với khả năng bố trí ca",
    ),
    setup: t(
      "In the observed Capital Bikeshare daily dataset, define a busy day as at least 6,000 rentals. Over 365 days from January 2 through December 31, 2012, flag a day if the previous day's observed count met the same cutoff. The policy comparison assumes that the prior day's count is already available when the alert is sent.",
      "Trong dữ liệu quan sát theo ngày của Capital Bikeshare, quy ước ngày đông là từ 6.000 lượt thuê. Trên 365 ngày từ 2/1 đến 31/12/2012, cảnh báo nếu ngày trước đạt cùng ngưỡng. Giả định số đếm ngày trước đã có trước khi phát cảnh báo.",
    ),
    method: t(
      "The matrix gives 141 true alerts, 38 false alerts, 38 missed days and 148 correctly unflagged days. Precision is 141/179; recall is also 141/179 here because the number flagged equals the number actually busy, not because the metrics mean the same thing. With one unit per false alert and three per missed day, cost is 152 versus 537 if never flagging.",
      "Ma trận có 141 cảnh báo đúng, 38 cảnh báo nhầm, 38 ngày đông bị bỏ sót và 148 ngày đúng khi không báo. Precision là 141/179; recall cũng là 141/179 vì số ngày được báo bằng số ngày đông thực tế, không phải vì hai thước đo giống nhau. Nếu báo nhầm tốn một đơn vị và bỏ sót tốn ba, chi phí là 152 so với 537 khi không bao giờ báo.",
    ),
    interpretation: t(
      "The alert helps under these illustrative costs. It does not prove staffing improves service and does not ensure feasible workload in every week. Deployment needs chronological counts per shift, a fallback if the previous count is late, and error reporting alongside average cost.",
      "Cảnh báo có ích với giả định chi phí minh họa. Nó không chứng minh tăng nhân sự cải thiện dịch vụ, cũng không bảo đảm mỗi tuần đều đủ sức xử lý. Khi triển khai cần đếm cảnh báo theo ca, có phương án dự phòng nếu số hôm trước đến chậm và báo từng loại lỗi cạnh chi phí trung bình.",
    ),
    task: t(
      "A second candidate on the same days has TP=151, FP=59, FN=28, TN=127. Compare the two alert counts and costs, then choose a candidate if the annual allowance is at most 185 alerts. State what the yearly comparison cannot establish.",
      "Phương án thứ hai trên cùng các ngày có TP=151, FP=59, FN=28, TN=127. So số cảnh báo và chi phí, rồi chọn nếu giới hạn năm là tối đa 185 cảnh báo. Nêu điều phép so theo năm không thể xác nhận.",
    ),
    solution: t(
      "Candidate two issues 210 alerts and costs 59+3×28 = 143. The original issues 179 and costs 152. The original is feasible and the other is not, despite its lower cost. Neither yearly total tells you whether the team fits each week's capacity.",
      "Phương án hai phát 210 cảnh báo và tốn 59+3×28 = 143. Phương án đầu phát 179 và tốn 152. Phương án đầu khả thi, phương án hai không đạt giới hạn dù chi phí thấp hơn. Tổng theo năm không cho biết có vượt giới hạn ở từng tuần hay không.",
    ),
    source: t(
      "[Daily records (CSV)](/course-materials/practice/data-mining/bike-sharing-daily-2011-12.csv) · [UCI Bike Sharing, Hadi Fanaee-T, CC BY 4.0](https://doi.org/10.24432/C5W894).",
      "[Dữ liệu theo ngày (CSV)](/course-materials/practice/data-mining/bike-sharing-daily-2011-12.csv) · [UCI Bike Sharing, Hadi Fanaee-T, CC BY 4.0](https://doi.org/10.24432/C5W894).",
    ),
  },
  {
    key: "web",
    title: t(
      "Audit an indicator extract before describing Vietnam's trend",
      "Kiểm tra bản trích chỉ tiêu trước khi mô tả xu hướng Việt Nam",
    ),
    setup: t(
      "The archived World Bank extract reports Vietnam's urban share for 2020–2024. A classroom first-page mock-up contains only the newest two records; the two-row page is not a two-year publication. Keep the archived snapshot separate from a fresh API response, as revisions may change reported values.",
      "Bản trích đã lưu của World Bank cho tỷ trọng dân số thành thị Việt Nam giai đoạn 2020–2024. Tình huống mô phỏng trang đầu chỉ chứa hai dòng mới nhất; trang hai dòng không phải công bố chỉ có hai năm. Tách bản lưu khỏi phản hồi API mới vì số công bố có thể được cập nhật.",
    ),
    method: t(
      "Write down five expected keys: VNM, SP.URB.TOTL.IN.ZS and each year. Record pagination metadata, preserve raw pages and count distinct keys after combining them. Validate values as percentages in 0–100 and check that all five are numeric; five keys with a null value are not five observed values.",
      "Ghi trước năm khóa dự kiến: VNM, SP.URB.TOTL.IN.ZS và từng năm. Lưu thông tin phân trang cùng các trang gốc và đếm khóa phân biệt sau khi ghép. Kiểm tra giá trị phần trăm trong khoảng 0–100 và đủ năm giá trị dạng số; năm khóa có một ô null không có nghĩa đã quan sát đủ năm.",
    ),
    interpretation: t(
      "The complete snapshot rises from about 35.57% to 38.49%, an increase of about 2.92 percentage points. It does not show why urbanization changed and does not count urban residents. Count needs a compatible population denominator, matched by country and year.",
      "Bản lưu đầy đủ tăng từ khoảng 35,57% lên 38,49%, tương đương khoảng 2,92 điểm phần trăm. Nó không giải thích vì sao đô thị hóa thay đổi và không đếm số cư dân thành thị. Muốn ra số người cần dân số tương thích, ghép đúng quốc gia và năm.",
    ),
    task: t(
      "Suppose five returned rows include 2024, 2023, 2022 twice and 2020. Identify the missing key and the check needed before interpreting the 2022 value. State whether to connect a line from 2020 to 2022 as if 2021 was observed.",
      "Giả sử năm dòng trả về gồm 2024, 2023, hai dòng 2022 và 2020. Xác định khóa thiếu và điều phải kiểm tra trước khi đọc giá trị 2022. Nêu có nên nối từ 2020 đến 2022 như thể đã quan sát 2021 hay không.",
    ),
    solution: t(
      "The missing key is year 2021 and distinct-key coverage is 4/5. Reconcile the two 2022 records against their source versions and fields; do not average conflicts silently. Keep the time gap visible when drawing observations.",
      "Thiếu khóa năm 2021 và độ bao phủ khóa phân biệt là 4/5. Đối chiếu hai dòng 2022 với phiên bản và trường nguồn; không âm thầm lấy trung bình nếu chúng mâu thuẫn. Khi vẽ số quan sát, để khoảng trống trên trục thời gian.",
    ),
    source: t(
      "[Archived Vietnam urban share (CSV)](/course-materials/practice/data-mining/vietnam-urban-share-wdi-2020-24.csv) · [World Bank API pagination reference](https://datahelpdesk.worldbank.org/knowledgebase/articles/898581-api-basic-call-structures).",
      "[Tỷ trọng thành thị Việt Nam đã lưu (CSV)](/course-materials/practice/data-mining/vietnam-urban-share-wdi-2020-24.csv) · [Hướng dẫn phân trang của World Bank (tiếng Anh)](https://datahelpdesk.worldbank.org/knowledgebase/articles/898581-api-basic-call-structures).",
    ),
  },
  {
    key: "text",
    title: t(
      "Check whether a routing gain conceals a language failure",
      "Kiểm tra cải thiện phân luồng có che lỗi ở một nhóm ngôn ngữ không",
    ),
    setup: t(
      "A simulated support team routes the first message of each ticket. The baseline uses single tokens; the candidate adds phrase features. On identical test tickets, the two models route 86 and 91 of 100 Vietnamese messages correctly, and 15 and 11 of 20 mixed-language messages correctly. The same approved annotation rules apply to both.",
      "Nhóm hỗ trợ mô phỏng phân luồng theo tin nhắn đầu của mỗi phiếu. Mô hình mốc dùng đơn vị riêng lẻ; phương án mới thêm đặc trưng cụm. Trên cùng tập kiểm định, hai mô hình lần lượt phân đúng 86 và 91 trên 100 tin tiếng Việt, 15 và 11 trên 20 tin pha ngôn ngữ. Cả hai dùng cùng quy tắc gán nhãn đã duyệt.",
    ),
    method: t(
      "Read numerators and denominators together. Overall accuracy goes from 101/120 to 102/120. For mixed-language tickets it falls from 75% to 55%, a 20-point drop. Read samples such as “app báo charged twice nhưng chưa nhận xác nhận” to diagnose segmentation and label ambiguity without feeding later agent notes to the model.",
      "Đọc tử số cùng mẫu số. Accuracy chung tăng từ 101/120 lên 102/120. Với phiếu pha ngôn ngữ, kết quả giảm từ 75% xuống 55%, tức giảm 20 điểm. Đọc các mẫu như «app báo charged twice nhưng chưa nhận xác nhận» để tìm lỗi tách từ và nhãn khó phân định, không đưa ghi chú của nhân viên ở kỳ sau vào biến đầu vào.",
    ),
    interpretation: t(
      "The candidate cannot satisfy a 60% minimum for each group on this sample. A plausible next step is to send uncertain tickets for manual review under a declared limit, log corrections and check the revised policy on fresh tickets. Twenty records are enough to observe this failure, not to estimate a stable long-run rate.",
      "Trên mẫu này, phương án mới không đạt mức tối thiểu 60% ở từng nhóm. Có thể chuyển phiếu chưa rõ cho người rà soát theo một giới hạn đã nêu, ghi nhận ca sửa và kiểm định quy tắc mới trên phiếu chưa dùng. Hai mươi phiếu đủ để quan sát lỗi ở mẫu này chứ không đủ khẳng định tỷ lệ dài hạn ổn định.",
    ),
    task: t(
      "A fixed review budget allows at most two mixed-language tickets. In this hypothetical check, exactly one would be corrected and the other would stay wrong. Recompute the subgroup and overall accuracies, and say what must be verified before applying the rule.",
      "Giới hạn cho phép xem tối đa hai phiếu pha ngôn ngữ. Giả sử sau rà soát, đúng một phiếu được sửa và phiếu kia vẫn sai. Tính lại accuracy của nhóm và toàn bộ, rồi nêu điều cần kiểm chứng trước khi áp quy tắc.",
    ),
    solution: t(
      "The subgroup reaches 12/20 = 60%, and overall accuracy reaches 103/120. This is hypothetical, not measured improvement. Verify the criteria for sending cases to review, turnaround time, actual workload and performance on a new untouched set.",
      "Nhóm đạt 12/20 = 60%, toàn bộ đạt 103/120. Đây là tình huống giả định, không phải cải thiện đo được. Cần kiểm tra tiêu chí chuyển rà soát, thời gian xử lý, tải thực tế và chất lượng trên tập mới chưa dùng.",
    ),
    source: t(
      "[Vietnamese word segmentation: a comparison of approaches](https://aclanthology.org/L08-1355/) (optional background).",
      "[So sánh các cách tách từ tiếng Việt](https://aclanthology.org/L08-1355/) (đọc thêm tiếng Anh).",
    ),
  },
];
