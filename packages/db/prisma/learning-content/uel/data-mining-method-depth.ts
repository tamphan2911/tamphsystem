import type { MiningConceptExpansion } from "./data-mining-concept-depth";

export const miningMethodDepth: Readonly<
  Record<string, MiningConceptExpansion>
> = {
  "preparation-scale-concept": {
    replaceFoundation: true,
    explanation: [
      "Scaling changes the numerical units in which a feature is compared. Standardization subtracts the training mean and divides by the training standard deviation. Min–max scaling subtracts the training minimum and divides by the training range. Use the same training values when transforming later records. Neither operation makes a skewed variable normally distributed.",
      "Đổi thang đo giúp so các biến đang dùng đơn vị khác nhau. Chuẩn hóa z lấy giá trị trừ trung bình tập huấn luyện rồi chia cho độ lệch chuẩn. Đổi thang min–max lấy giá trị trừ mức nhỏ nhất rồi chia cho khoảng từ nhỏ nhất đến lớn nhất trong tập huấn luyện. Dùng lại đúng các số đã tính khi xử lý dữ liệu kỳ sau. Hai cách này không biến dữ liệu lệch thành phân phối chuẩn.",
    ],
    example: [
      "For a duration of 40 minutes, training mean 30 and standard deviation five give a z-score of two. With training limits of 20 and 45, min–max scaling gives (40 − 20)/(45 − 20) = 0.8. The two numbers tell you different things.",
      "Thời gian 40 phút, trung bình huấn luyện 30 và độ lệch chuẩn 5 cho điểm z bằng 2. Nếu khoảng nhỏ nhất đến lớn nhất là 20 đến 45, min–max cho (40 − 20)/(45 − 20) = 0,8. Hai kết quả nói về hai mốc khác nhau.",
    ],
    task: [
      "Apply both rules to a later observation of 50. Does min–max have to stay below one? What would prevent standardizing a separate column?",
      "Áp dụng hai quy tắc cho quan sát kỳ sau bằng 50. Giá trị min–max có buộc nhỏ hơn 1 không? Khi nào không thể chuẩn hóa z một cột khác?",
    ],
    answer: [
      "The z-score is four and the min–max value is 1.2. It exceeds one because the later value exceeds the training maximum. A constant training column has a standard deviation of zero; flag or remove it rather than dividing by zero.",
      "Điểm z bằng 4 và giá trị min–max bằng 1,2. Số này lớn hơn 1 vì quan sát mới vượt mức lớn nhất khi huấn luyện. Cột huấn luyện có giá trị không đổi thì độ lệch chuẩn bằng 0; cần đánh dấu hoặc bỏ cột chứ không chia cho 0.",
    ],
  },
  "preparation-ordered-transform-concept": {
    replaceFoundation: true,
    explanation: [
      "A first difference measures a change in the original unit. A relative change compares that difference with the previous period's level. A trailing average smooths recent levels using the current period and earlier periods only. Establish a calendar first: the previous row is not necessarily the previous month, and a centered average can use information unavailable at the decision time.",
      "Sai phân bậc nhất đo chênh lệch bằng đơn vị gốc. Tỷ lệ thay đổi lấy chênh lệch chia cho mức kỳ trước. Trung bình trượt theo các kỳ đã qua làm dịu dao động bằng số kỳ hiện tại và trước đó. Hãy kiểm tra lịch trước: dòng trước chưa chắc là tháng trước; trung bình lấy cả hai phía có thể dùng số chưa có lúc ra quyết định.",
    ],
    example: [
      "Orders are 100 in January, 120 in February and 90 in March. The February change is +20 orders or +20%. The March trailing mean over three months is (100 + 120 + 90)/3 ≈ 103.33 orders.",
      "Tháng 1 có 100 đơn, tháng 2 có 120 đơn, tháng 3 có 90 đơn. Thay đổi tháng 2 là +20 đơn, tức +20%. Trung bình trượt ba tháng đến hết tháng 3 là (100 + 120 + 90)/3 ≈ 103,33 đơn.",
    ],
    task: [
      "A new branch has no recorded February row and 40 orders in March. Can you calculate March's month-to-month change? If February is later verified as zero, what can you report?",
      "Chi nhánh mới không có dòng tháng 2 và có 40 đơn vào tháng 3. Tính được mức thay đổi tháng 3 so với tháng trước không? Nếu sau đó xác minh tháng 2 thực sự bằng 0 thì có thể báo gì?",
    ],
    answer: [
      "With February missing, the March change relative to February is unknown. With a verified zero, the level increased by 40 orders; the percentage change from zero is undefined.",
      "Nếu thiếu tháng 2, chưa biết chênh lệch từ tháng 2 sang tháng 3. Nếu xác nhận tháng 2 bằng 0, số đơn tăng 40; tỷ lệ tăng từ 0 không xác định.",
    ],
  },
  "visualization-time-plots-concept": {
    replaceFoundation: true,
    explanation: [
      "A time plot places observations at their actual dates; it is not a list of equally spaced labels. A daily event rate divides events by eligible opportunities that day. A confirmed zero means there were eligible opportunities but no event. A missing record or zero opportunities does not give an observed rate, so keep the date but leave a gap.",
      "Biểu đồ thời gian đặt quan sát vào ngày thực tế, không chia đều khoảng cách theo thứ tự dòng. Tỷ lệ mỗi ngày lấy số sự kiện chia cho số lượt đủ điều kiện ngày đó. Số 0 đã xác minh nghĩa là có lượt đủ điều kiện nhưng không có sự kiện. Thiếu bản ghi hoặc không có lượt đủ điều kiện thì chưa tính được tỷ lệ; giữ ngày nhưng để biểu đồ đứt đoạn.",
    ],
    example: [
      "Monday has two errors in 20 orders; Tuesday has no report; Wednesday has zero in 18. Plot 10%, a gap and 0%. Joining Monday to Wednesday through a Tuesday zero would show a measurement you do not have.",
      "Thứ Hai có hai lỗi trong 20 đơn; thứ Ba không có báo cáo; thứ Tư không có lỗi trong 18 đơn. Vẽ 10%, một khoảng trống và 0%. Nối qua điểm 0 vào thứ Ba là tự đưa vào số đo không có.",
    ],
    task: [
      "Thursday has one error out of 10, and Friday has 20 out of 200. The two rates match. What two counts should you show, and why is the equal rate not equal evidence?",
      "Thứ Năm có một lỗi trong 10 đơn, thứ Sáu có 20 lỗi trong 200 đơn. Hai tỷ lệ bằng nhau. Nên ghi kèm hai số nào, và vì sao độ chắc không giống nhau?",
    ],
    answer: [
      "Show the error count and eligible order count for both days. Both give 10%, but on Thursday one changed outcome would move the rate by ten points, compared with half a point on Friday.",
      "Ghi số lỗi và số đơn đủ điều kiện của cả hai ngày. Cùng là 10%, nhưng đổi kết quả của một đơn làm tỷ lệ thứ Năm đổi 10 điểm phần trăm, còn thứ Sáu chỉ đổi nửa điểm.",
    ],
  },
  "visualization-encoding-concept": {
    replaceFoundation: true,
    explanation: [
      "A chart encodes numbers as visual properties such as position, length or color. Choose the property according to what readers need to compare. A bar uses length from a baseline, usually zero; cropping the bars can exaggerate a small difference. Points use position and can focus on a narrower interval if the axis limits are explicit and comparable across panels.",
      "Biểu đồ biểu diễn số bằng vị trí, chiều dài hoặc màu. Chọn cách biểu diễn theo điều người đọc cần so. Cột dùng chiều dài tính từ mốc, thường là 0; cắt chân cột có thể phóng đại chênh lệch nhỏ. Biểu đồ chấm dùng vị trí nên có thể thu hẹp trục nếu ghi rõ giới hạn và dùng cùng thang giữa các nhóm.",
    ],
    example: [
      "Two stores have 90% and 92% on-time pickup. Bars starting at 89% have visible heights of one and three points, making the latter look three times as high. A dot chart with a clear 85–95% axis shows a gap of two points without that misleading length comparison.",
      "Hai cửa hàng có tỷ lệ nhận đúng hẹn là 90% và 92%. Nếu cột bắt đầu ở 89%, phần nhìn thấy cao một và ba điểm, làm cột sau trông gấp ba. Dùng biểu đồ chấm có trục ghi rõ 85–95% để thể hiện đúng chênh lệch hai điểm.",
    ],
    task: [
      "A manager wants the same chart to compare weekday and weekend rates. One panel uses 85–95%, the other 50–100%. What should you change if the panels are meant to be compared directly?",
      "Quản lý muốn dùng cùng biểu đồ so tỷ lệ ngày thường và cuối tuần. Một ô dùng trục 85–95%, ô kia dùng 50–100%. Nếu cần so trực tiếp hai ô, nên sửa gì?",
    ],
    answer: [
      "Use the same axis range and label it in both panels. Include the counts behind the rates. If direct length comparison is the main task, use bars from zero rather than cropped bars.",
      "Dùng cùng phạm vi trục và ghi rõ ở cả hai ô. Kèm số đếm phía sau tỷ lệ. Nếu mục tiêu chính là so độ dài, hãy dùng cột bắt đầu từ 0 thay vì cắt chân cột.",
    ],
  },
  "features-wrappers-concept": {
    replaceFoundation: true,
    explanation: [
      "A wrapper fits a candidate model for each tested subset and scores that subset on development cases. It can capture combinations that a single-column filter misses, but costs more time and can overfit the development period when many subsets are tried. Embedded selection chooses features during fitting: an L1 penalty can set some coefficients to zero. Both the subset and the penalty are decisions made before the final test.",
      "Phương pháp bao (wrapper) huấn luyện mô hình với từng nhóm biến đem thử rồi chấm trên dữ liệu phát triển. Nó có thể thấy tổ hợp mà xét từng cột bỏ qua, nhưng tốn thời gian hơn và dễ khớp quá mức nếu thử quá nhiều nhóm. Phương pháp tích hợp chọn biến ngay trong lúc huấn luyện: phạt L1 có thể làm một số hệ số bằng 0. Cần chốt cả nhóm biến và mức phạt trước khi mở tập kiểm tra cuối.",
    ],
    example: [
      "A team compares routes only, distance only and both together. Each model is trained and checked on the same development splits. A separate L1 model uses both as candidates and may retain just distance. These are ways of building a predictor, not evidence that one variable causes late delivery.",
      "Nhóm so ba mô hình: chỉ tuyến, chỉ khoảng cách, và cả hai. Mọi mô hình đều dùng cùng cách chia dữ liệu phát triển. Một mô hình L1 riêng nhận cả hai biến ứng viên và có thể chỉ giữ khoảng cách. Đây là cách xây mô hình dự báo, không phải bằng chứng biến nào gây giao trễ.",
    ],
    task: [
      "The L1 result keeps route in one development split but distance in another, with nearly identical scores. What would you check before treating one feature as indispensable?",
      "Trong một lần chia, L1 giữ tuyến; lần khác giữ khoảng cách, nhưng điểm gần như bằng nhau. Cần kiểm tra gì trước khi coi một biến là không thể bỏ?",
    ],
    answer: [
      "Check correlation and how stable the selections are across comparable splits. Remove the related features together and compare predictions on the same cases. One selected variable can substitute for another without being uniquely important.",
      "Kiểm tra hai biến có tương quan không và cách chọn có ổn định qua các lần chia tương đương không. Thử bỏ cả hai rồi so dự báo trên cùng trường hợp. Một biến được giữ có thể chỉ đang thay được cho biến kia.",
    ],
  },
  "features-holdout-concept": {
    replaceFoundation: true,
    explanation: [
      "An ablation asks what predictive performance you lose when removing a feature or group. Keep the target, evaluation cases, information cutoff and loss definition fixed, then compare otherwise comparable fits. A gain can still be impractical if data arrive late or cost more to collect than the mistakes they prevent. Assess costs and workload separately from the prediction metric.",
      "Thử bỏ biến giúp xem chất lượng dự báo giảm bao nhiêu khi không còn một biến hoặc nhóm biến. Giữ cùng nhãn, tập đánh giá, mốc thông tin và cách tính sai số, rồi so hai mô hình tương đương ở các điểm còn lại. Dự báo tốt hơn vẫn có thể không đáng dùng nếu dữ liệu đến muộn hoặc chi phí lấy dữ liệu lớn hơn lỗi tránh được. Hãy xét chi phí và khối lượng công việc riêng.",
    ],
    example: [
      "Adding a packing scan reduces expected error cost from 125 to 93 thousand VND on the same batch. Capturing the scan costs 19 thousand, so the estimated net benefit is 13. The comparison is only valid if the scan is present by scoring time.",
      "Thêm bản quét đóng gói làm chi phí dự báo sai giảm từ 125 xuống 93 nghìn đồng trên cùng đợt. Thu thập bản quét tốn 19 nghìn, nên lợi ích ròng ước tính là 13. Phép so chỉ có ý nghĩa nếu bản quét đã có lúc chấm điểm.",
    ],
    task: [
      "Removing route ID alone barely changes the score; removing service type alone also barely changes it. Why could removing both still matter, and what comparison should you make?",
      "Bỏ riêng mã tuyến gần như không đổi điểm; bỏ riêng loại dịch vụ cũng vậy. Vì sao bỏ cả hai vẫn có thể ảnh hưởng, và nên so thế nào?",
    ],
    answer: [
      "They may carry overlapping information, allowing either to replace the other. Compare the original model with a fit that uses neither feature, on the same rows and metric. This tests the incremental value of the pair.",
      "Hai biến có thể mang thông tin trùng nhau nên biến này thay được cho biến kia. So mô hình gốc với mô hình không dùng cả hai, trên cùng dòng và cùng thước đo. Đó là phép kiểm giá trị tăng thêm của cả nhóm.",
    ],
  },
  "generalization-curve-concept": {
    replaceFoundation: true,
    explanation: [
      "A learning curve changes how many examples the model trains on. Keep the model family, settings and evaluation rule fixed so a change in error can be traced to sample size. A complexity curve instead varies a model setting, such as tree depth. A wide gap with low training error can indicate weak generalization. Similar high errors can indicate a restrictive model, weak inputs, noisy labels, or several of these together.",
      "Đường cong học thay đổi số quan sát dùng để huấn luyện. Giữ nguyên loại mô hình, thiết lập và cách đánh giá để xem cỡ mẫu ảnh hưởng sai số thế nào. Đường theo độ phức tạp lại thay đổi một thiết lập, chẳng hạn độ sâu cây. Sai số huấn luyện thấp mà sai số xác thực cao có thể cho thấy mô hình dự báo kém trên dữ liệu mới. Nếu cả hai đều cao, có thể do mô hình quá đơn giản, biến yếu, nhãn nhiễu hoặc nhiều nguyên nhân cùng lúc.",
    ],
    example: [
      "At 100, 200 and 400 rows, a fixed model's validation error falls from 23 to 18 to 14; training error rises from 4 to 6 to 8. The two curves draw closer as the sample grows, suggesting further data may help, without proving the pattern continues.",
      "Với 100, 200 và 400 dòng, sai số xác thực của cùng mô hình giảm từ 23 xuống 18 rồi 14; sai số huấn luyện tăng từ 4 lên 6 rồi 8. Hai đường gần nhau hơn khi mẫu tăng, gợi ý thêm dữ liệu có thể hữu ích nhưng không bảo đảm xu hướng kéo dài.",
    ],
    task: [
      "At all three sizes, another model has training error about 18 and validation error about 19. Is more of the same data the only sensible experiment? What would changing tree depth test?",
      "Ở cả ba cỡ mẫu, một mô hình khác cho sai số huấn luyện khoảng 18 và xác thực khoảng 19. Chỉ nên thu thêm dữ liệu cùng loại hay còn cách thử khác? Đổi độ sâu cây kiểm tra điều gì?",
    ],
    answer: [
      "The flat, high errors suggest inspecting feature quality, label noise and model flexibility as well. Varying tree depth with the data size held fixed tests complexity rather than sample size.",
      "Hai sai số cao và ít đổi gợi ý cần xem lại chất lượng biến, nhiễu nhãn và độ linh hoạt của mô hình. Đổi độ sâu cây nhưng giữ cỡ mẫu là kiểm tra độ phức tạp, không phải tác động của cỡ mẫu.",
    ],
  },
  "evaluation-comparison-concept": {
    replaceFoundation: true,
    explanation: [
      "A fair model comparison asks both models the same questions. Use the same eligible cases, information cutoff, outcome definition and scoring rule. Choose a simple baseline representing the current decision. If a candidate cannot score some eligible cases, report that coverage separately. A loss calculated only on easier scored cases is not the same as performance on everyone eligible.",
      "So mô hình công bằng nghĩa là giao cùng bài toán cho cả hai. Dùng cùng trường hợp đủ điều kiện, mốc thông tin, cách xác định kết quả và thước đo. Chọn một cách làm đơn giản đang dùng làm mốc. Nếu mô hình mới không chấm được một số hồ sơ, hãy báo riêng độ bao phủ. Sai số chỉ trên những ca dễ chấm không đại diện cho tất cả ca đủ điều kiện.",
    ],
    example: [
      "The baseline scores all 100 delivery orders; a richer model scores 70. Compare losses for both on the same 70 to assess the like-for-like difference. Also report 70/100 coverage and what happens to the 30 unscored orders.",
      "Cách gốc chấm cả 100 đơn giao; mô hình nhiều biến chấm được 70. So sai số của cả hai trên cùng 70 đơn để đối chiếu trực tiếp. Đồng thời báo độ bao phủ 70/100 và cách xử lý 30 đơn chưa được chấm.",
    ],
    task: [
      "A manager reports 5% error for the candidate on its 70 rows and 8% for the baseline on all 100. Can the difference of three points justify replacing the baseline? Name two additional checks.",
      "Quản lý báo mô hình mới sai 5% trên 70 dòng và phương án cũ sai 8% trên 100 dòng. Chênh lệch ba điểm có đủ căn cứ để thay không? Nêu hai phép kiểm cần làm thêm.",
    ],
    answer: [
      "No: compare on the same cases, and evaluate what the fallback does on the 30 missing scores. Check error types and subgroup results before choosing a deployment policy.",
      "Chưa: phải so trên cùng ca và đánh giá cách xử lý dự phòng cho 30 ca thiếu điểm. Trước khi triển khai, cũng cần xem từng loại lỗi và kết quả của các nhóm quan trọng.",
    ],
  },
  "text-text-evaluation-concept": {
    replaceFoundation: true,
    explanation: [
      "Start with a transparent baseline such as word counts plus a simple classifier. Hold the evaluation documents and label definitions fixed when comparing richer features. Messages from the same ticket thread, or duplicates of a template, should not be split between training and test if the target is genuinely new tickets. Report results by relevant language and channel, with the counts behind each result.",
      "Bắt đầu bằng cách làm mốc dễ hiểu, chẳng hạn đếm từ rồi dùng bộ phân lớp đơn giản. Khi so với cách biểu diễn phức tạp hơn, giữ nguyên tài liệu đánh giá và định nghĩa nhãn. Nếu mục tiêu là yêu cầu hoàn toàn mới, không tách tin nhắn cùng luồng hoặc bản sao của cùng một mẫu sang hai phía huấn luyện và kiểm tra. Báo kết quả theo ngôn ngữ và kênh liên quan, kèm số đếm.",
    ],
    example: [
      "A template for refund decisions appears in 50 messages. Randomly assigning each message allows near-identical text in both sets. Hold out whole threads and template groups; then compare the baseline and richer model on the same held-out messages.",
      "Một mẫu trả lời về hoàn tiền xuất hiện trong 50 tin. Chia ngẫu nhiên từng tin khiến hai tập có câu gần như giống hệt. Hãy giữ nguyên cả luồng trao đổi và nhóm dùng cùng mẫu ở một phía, rồi so hai mô hình trên cùng tập được giữ riêng.",
    ],
    task: [
      "Overall performance improves, but the model now misses three of five Vietnamese refund requests, versus one of five before. How should this affect your report? What would you check before changing labels?",
      "Điểm chung tăng, nhưng mô hình mới bỏ sót ba trong năm yêu cầu hoàn tiền tiếng Việt, thay vì một trong năm như trước. Nên ghi nhận thế nào? Cần kiểm tra gì trước khi đổi nhãn?",
    ],
    answer: [
      "Report both subgroup counts and the overall result. Five cases are few, but the increased misses warrant checking similar new requests and whether bilingual annotators applied the same label policy. Do not change labels simply to improve the score.",
      "Báo cả số đếm của nhóm và kết quả chung. Năm ca là ít, nhưng số bỏ sót tăng đáng để kiểm tra trên yêu cầu mới tương tự và xem người gán nhãn hai ngôn ngữ có dùng cùng quy tắc không. Không đổi nhãn chỉ để làm đẹp điểm.",
    ],
  },
};
