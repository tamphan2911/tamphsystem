import { t, type Pair } from "./types";

// Restate givens for exercises that previously referred to a worked example without specifying its inputs.
export const practiceSetup: Readonly<Record<string, Pair>> = {
  "workflow-evidence": t(
    "In the worked example the team committed to review category A only if its cancellation rate exceeds the rate for the other categories by at least five percentage points. Apply that same comparison to June; do not set a new threshold from June.",
    "Trong ví dụ, nhóm đã chốt chỉ rà soát nhóm A nếu tỷ lệ hủy cao hơn các nhóm còn lại ít nhất năm điểm phần trăm. Áp dụng đúng phép so đó cho tháng 6; không dùng tháng 6 để đặt ngưỡng mới.",
  ),
  "workflow-grain": t(
    "Start from the linked order-line export. Each line contains a price in thousands of VND and repeats the final order-level return flag. First build a table with one row per order, summing its line prices while keeping one verified return flag. Use that table, not the raw line table, for the channel comparison.",
    "Bắt đầu với tệp dòng hàng bên dưới. Mỗi dòng có giá tính theo nghìn đồng và lặp lại cờ trả hàng của cả đơn. Trước hết lập bảng một dòng mỗi đơn: cộng giá các dòng hàng nhưng chỉ giữ một cờ trả hàng đã đối chiếu. Dùng bảng cấp đơn, không dùng bảng dòng hàng, để so giữa các kênh.",
  ),
  "preparation-missing-outliers": t(
    "The fixed median from the January training data is 7 minutes. Carry it into the new sheet as a reference value, not as an observed March response. The earlier workbook shows one way to check the formula; the six new rows are listed below.",
    "Trung vị cố định từ tập huấn luyện tháng 1 là 7 phút. Đưa số đó sang trang tính mới làm mốc, không xem là thời gian phản hồi đã đo trong tháng 3. Ví dụ trước chỉ cách kiểm tra công thức; sáu dòng mới được cho bên dưới.",
  ),
  "preparation-scale": t(
    "The reference waits have mean 20 minutes, standard deviation 5 minutes, minimum 10 and maximum 30. Use the fixed constants for both standardization and min–max scaling. In the second part treat the constant training column as a separate scenario.",
    "Thời gian chờ tham chiếu có trung bình 20 phút, độ lệch chuẩn 5 phút, nhỏ nhất 10 và lớn nhất 30. Giữ các tham số này khi tính điểm z và đổi thang min–max. Ở phần hai, xét cột huấn luyện hằng như một tình huống riêng.",
  ),
  "preparation-ordered-transform": t(
    "The observed order counts from Monday to Thursday are 40, 50, 0 and 30. Wednesday was closed, so zero is a verified observation. Use adjacent calendar days for differences and rates, and require all three days in the trailing window for its average.",
    "Số đơn đã quan sát từ thứ Hai đến thứ Năm là 40, 50, 0 và 30. Thứ Tư cửa hàng đóng nên 0 là số đo đã xác minh. Dùng hai ngày liền nhau để tính chênh lệch và tăng trưởng; chỉ tính trung bình trượt khi đủ số liệu của cả ba ngày.",
  ),
  "visualization-scatter": t(
    "Start with six dispatch batches. For Priority the distance–time pairs are (2, 38), (4, 34), and (6, 30); for Standard they are (8, 68), (10, 64), and (12, 60). Distances are in kilometres and times in minutes. Keep both series on a common set of axes so you can compare at the same distance.",
    "Bắt đầu với sáu đợt xuất kho. Các cặp quãng đường–thời gian của nhóm Ưu tiên là (2; 38), (4; 34) và (6; 30); nhóm Tiêu chuẩn là (8; 68), (10; 64) và (12; 60). Đơn vị là kilômet và phút. Vẽ hai nhóm trên cùng hệ trục để đối chiếu ở cùng cự ly.",
  ),
  "visualization-time-plots": t(
    "Before recovery the service had 100 attempts and 6 failures on June 1, 400 and 8 on June 2, no report on June 3, and 200 and 0 on June 4. Keep the rate panel separate from the failure-count panel when the recovered day is inserted.",
    "Trước khi khôi phục, dịch vụ có 100 lượt và 6 lỗi ngày 1/6, 400 lượt và 8 lỗi ngày 2/6, thiếu báo cáo ngày 3/6, rồi 200 lượt và 0 lỗi ngày 4/6. Khi chèn ngày vừa khôi phục, vẫn tách biểu đồ tỷ lệ khỏi biểu đồ số lỗi.",
  ),
  "features-wrappers": t(
    "The original procurement rule required at least 0.4 day less MAE in each of two validation periods. For each period subtract the sensor model's MAE from the baseline's MAE. Evaluate the two results separately; their average is not the acceptance rule.",
    "Quy tắc mua ban đầu yêu cầu MAE giảm ít nhất 0,4 ngày trong từng kỳ xác thực. Ở mỗi kỳ, lấy MAE của quy tắc mốc trừ MAE của mô hình có cảm biến. Xét riêng hai kết quả; trung bình của chúng không phải tiêu chí chấp nhận.",
  ),
  "features-holdout": t(
    "The scoring task happens at checkout, and later outcomes are available for all 200 orders. The faster feed is usable for 180 only. A candidate policy may therefore need two paths: score with the feed when it arrives on time, otherwise use the available-only baseline.",
    "Chấm điểm ngay khi thanh toán, còn kết quả sau đó có đủ cho 200 đơn. Nguồn cung mới đến kịp ở 180 đơn. Vì vậy quy tắc có thể cần hai nhánh: dùng nguồn mới nếu đến đúng lúc, nếu không thì dùng mô hình chỉ có các biến luôn sẵn.",
  ),
  "similarity-distance": t(
    "The reference is (0, 0). The two original candidates are A = (3, 3) and B = (5, 0) on already comparable scales. Compute Euclidean and Manhattan distances on those coordinates first. Then apply doubling to both coordinates of every profile to check whether uniform rescaling changes the ordering.",
    "Điểm tham chiếu là (0, 0); hai ứng viên ban đầu là A = (3, 3) và B = (5, 0) trên hai thang đã so được. Trước tiên tính khoảng cách Euclid và Manhattan trên tọa độ này. Sau đó nhân đôi cả hai tọa độ của mọi điểm để xem đổi thang đồng đều có làm đổi thứ tự không.",
  ),
  "similarity-hierarchy": t(
    "Start from sites on a single road at 0, 2, 5 and 7 km. Single linkage uses the smallest cross-pair distance and complete linkage uses the largest. After you replace the two farther sites, compare where the final join sits relative to the proposed cut.",
    "Ban đầu có bốn điểm trên cùng tuyến đường tại km 0, 2, 5 và 7. Liên kết đơn dùng khoảng cách nhỏ nhất giữa hai điểm thuộc hai cụm; liên kết hoàn toàn dùng khoảng cách lớn nhất. Sau khi thay hai điểm xa, so độ cao lần gộp cuối với độ cao cắt đề xuất.",
  ),
  "generalization-errors": t(
    "There are 200 training and 100 validation orders. The deep tree makes 4 and 24 errors on them; the shallow tree makes 16 and 13. Convert each count to a rate before comparing gaps. The baseline makes 20 errors on the same validation orders.",
    "Có 200 đơn huấn luyện và 100 đơn xác thực. Cây sâu sai 4 và 24 đơn; cây nông sai 16 và 13. Đổi số đếm thành tỷ lệ trên từng tập rồi mới so chênh lệch. Quy tắc mốc sai 20 đơn trên cùng tập xác thực.",
  ),
  "generalization-curve": t(
    "The original learning curve has sizes 50, 100 and 200, with training MAE 2, 3 and 4 minutes and validation MAE 12, 9 and 7 minutes. Add the new observation on the same axes; do not space the four training sizes equally on a linear axis.",
    "Đường học ban đầu dùng cỡ mẫu 50, 100 và 200, với MAE huấn luyện lần lượt 2, 3 và 4 phút, MAE xác thực 12, 9 và 7 phút. Thêm điểm mới trên cùng hệ trục; không đặt bốn cỡ mẫu cách đều nhau trên trục tuyến tính.",
  ),
  "generalization-regularize": t(
    "On 100 validation orders the minimum-leaf-size 10 setting makes 15 mistakes, two among a ten-order subgroup. Compare the new setting on both denominators and interpret the subgroup rule as a requirement, not a tiebreaker.",
    "Trên 100 đơn xác thực, thiết lập tối thiểu 10 dòng ở mỗi lá sai 15 đơn, trong đó có hai đơn thuộc nhóm mười đơn. So thiết lập mới trên cả hai mẫu số và xem giới hạn lỗi của nhóm là điều kiện bắt buộc, không phải tiêu chí phụ khi hòa.",
  ),
  "generalization-split": t(
    "The worked Weka run compares J48 and ZeroR on the same eight February orders. J48 has TP=1, FP=2, FN=1 and TN=4; ZeroR has TP=0, FP=0, FN=2 and TN=6. Reuse your own saved output or use these counts to complete the cost analysis independently of Weka.",
    "Ví dụ Weka so J48 và ZeroR trên cùng tám đơn tháng 2. J48 có TP=1, FP=2, FN=1 và TN=4; ZeroR có TP=0, FP=0, FN=2 và TN=6. Dùng kết quả đã lưu của bạn hoặc dùng các số đếm này để phân tích chi phí mà không cần mở Weka.",
  ),
  "evaluation-matrix": t(
    "There are 40 eligible loans, ten of which actually pay late. The original policy flagged eight and caught six late loans. Keep the same observed labels for the second policy, and put actual and alerted totals on different margins of the matrix.",
    "Có 40 khoản vay đủ điều kiện, trong đó mười khoản thực tế trả chậm. Quy tắc đầu báo tám khoản và phát hiện đúng sáu khoản chậm. Giữ nguyên nhãn thực tế khi tính cho quy tắc mới; ghi tổng thực tế và tổng cảnh báo ở hai mép khác nhau của ma trận.",
  ),
  "evaluation-regression": t(
    "The first three deliveries have observed times 20, 30 and 40 minutes and predicted times 25, 30 and 35. A residual is observed minus predicted. Keep residual signs for the plot and take magnitudes or squares only when calculating the losses.",
    "Ba đơn đầu có thời gian quan sát 20, 30 và 40 phút; thời gian dự báo là 25, 30 và 35 phút. Phần dư bằng quan sát trừ dự báo. Giữ dấu khi vẽ phần dư; chỉ lấy trị tuyệt đối hoặc bình phương khi tính sai số tổng hợp.",
  ),
  "evaluation-comparison": t(
    "For the six orders, A originally had absolute errors 3, 4, 5, 4, 6 and 2 minutes; B had 4, 3, 5, 8, 6 and 4. If A cannot score order 6, the five-order result measures shared performance. The six-order result with a fallback measures the proposed operating policy.",
    "Trên sáu đơn ban đầu, sai số tuyệt đối của A là 3, 4, 5, 4, 6 và 2 phút; của B là 4, 3, 5, 8, 6 và 4. Nếu A không dự báo được đơn 6, phép so năm đơn đo chất lượng trên tập chung. Kết quả sáu đơn khi dùng dự phòng đo chất lượng của quy tắc vận hành đề xuất.",
  ),
  "web-event": t(
    "The eligible sessions are S1, S2, S3 and S4. The original raw events are (C1,S1), (C1,S1), (C2,S1), and (C3,S2); the repeat of C1 is a delivery retry. Add new events without removing genuine separate clicks or adding ineligible sessions to the denominator.",
    "Các phiên đủ điều kiện là S1, S2, S3 và S4. Sự kiện ban đầu gồm (C1,S1), (C1,S1), (C2,S1) và (C3,S2); C1 lặp do gửi lại. Thêm sự kiện mới nhưng không xóa lượt nhấp riêng thật hoặc đưa phiên ngoài phạm vi vào mẫu số.",
  ),
  "web-provenance": t(
    "Versions 1 and 2 were reconciled with source documentation: 12 and 18 dollars matched 1,200 and 1,800 cents for the same items. The version-3 values have no documented units. State which evidence would establish a conversion, not merely which conversion gives familiar numbers.",
    "Phiên bản 1 và 2 đã được đối chiếu qua tài liệu nguồn: 12 và 18 đô la tương ứng 1.200 và 1.800 xu cho cùng hai sản phẩm. Phiên bản 3 chưa ghi đơn vị. Hãy nêu bằng chứng nào xác nhận cách quy đổi, không chỉ chọn hệ số tạo ra con số quen thuộc.",
  ),
  "text-text-evaluation": t(
    "The new pipeline initially routes 90 of 100 Vietnamese tickets and 5 of 10 multilingual tickets correctly. The baseline gets 86/100 and 7/10. Treat the review change as a hypothetical correction, not evidence that the same effect will occur in a future batch.",
    "Phương án mới ban đầu phân đúng 90/100 phiếu tiếng Việt và 5/10 phiếu đa ngôn ngữ. Quy tắc mốc phân đúng 86/100 và 7/10. Coi thay đổi từ rà soát là tình huống giả định, không phải bằng chứng rằng lô sau cũng sẽ cải thiện như vậy.",
  ),
};
