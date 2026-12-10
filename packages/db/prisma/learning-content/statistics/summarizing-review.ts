import { bisReview } from "../business-information-systems/review";
import { item, pairs } from "../econometrics/exam-design";
import { summarizingData } from "./summarizing-data";

const scenarios = [
  item(
    "An analyst plots distance and travel time for each trip. Walking and bus trips form separate clouds.|Nhà phân tích vẽ quãng đường và thời gian cho từng chuyến. Chuyến đi bộ và chuyến xe buýt tạo hai đám điểm.",
    "The pooled trend may reflect travel mode as well as a within-mode relation.|Xu hướng gộp có thể phản ánh phương tiện lẫn mối liên hệ trong từng nhóm.",
    "Inspect both modes on common axes and describe where their distance ranges overlap.|Xem riêng hai phương tiện trên cùng thang trục và nêu vùng quãng đường chồng lấn.",
    "A pooled trend identifies one trip-duration rule for both modes.|Xu hướng gộp xác định một quy tắc thời lượng chung cho hai phương tiện.",
    "Remove the mode labels before deciding whether the clouds behave similarly.|Bỏ nhãn phương tiện trước khi xét hai đám điểm có giống nhau không.",
  ),
  item(
    "A histogram of repair costs has a long tail toward high costs. A few jobs are very expensive.|Biểu đồ tần số chi phí sửa có đuôi dài về phía chi phí cao. Vài việc sửa tốn rất nhiều.",
    "The distribution is right-skewed; the highest costs can pull the mean up.|Phân phối lệch phải; chi phí rất cao có thể kéo trung bình lên.",
    "Report the median and spread of the middle values alongside information on costly repairs.|Báo trung vị và độ trải của nửa giữa, kèm thông tin về các việc sửa tốn kém.",
    "A tail toward larger values is called left skew because most values are on the left.|Đuôi hướng về giá trị lớn gọi là lệch trái vì phần lớn giá trị nằm bên trái.",
    "Delete the most expensive jobs solely to make the histogram symmetric.|Xóa các việc sửa đắt nhất chỉ để biểu đồ cân xứng.",
  ),
  item(
    "Two histograms compare departments. One uses five-minute bins and the other uses fifteen-minute bins.|Hai biểu đồ tần số so các phòng. Một biểu đồ dùng khoảng năm phút, biểu đồ kia dùng khoảng mười lăm phút.",
    "Differences in appearance may be due to binning, not to the underlying data alone.|Khác biệt hình dạng có thể do cách chia khoảng, không chỉ do dữ liệu.",
    "Redraw both with the same bin boundaries and horizontal scale.|Vẽ lại cả hai với cùng ranh giới khoảng và thang ngang.",
    "Both histograms must show the same shape because they use minutes.|Cả hai biểu đồ phải có cùng hình dạng vì đều tính bằng phút.",
    "Compare the tallest bars as counts for exactly the same range without checking the bin limits.|So cột cao nhất như số đếm của cùng khoảng mà không kiểm ranh giới.",
  ),
  item(
    "All recorded response times are converted from minutes to seconds by multiplying by 60.|Mọi thời gian phản hồi được đổi từ phút sang giây bằng cách nhân 60.",
    "The mean and standard deviation both become 60 times their original numerical values.|Trung bình và độ lệch chuẩn đều có số đo gấp 60 lần ban đầu.",
    "Re-express any threshold in seconds before making a comparison.|Đổi ngưỡng sang giây trước khi so sánh.",
    "Variance becomes only 60 times as large because it is measured in seconds.|Phương sai chỉ tăng gấp 60 vì đo bằng giây.",
    "Compare second-based results directly with thresholds still stated as minute values.|So trực tiếp kết quả bằng giây với ngưỡng vẫn để số phút.",
  ),
  item(
    "A sensor added a constant 2 degrees to every reading but otherwise recorded changes correctly.|Cảm biến cộng 2 độ vào mọi số đo nhưng vẫn ghi đúng mức thay đổi.",
    "The center is shifted, while standard deviation is unaffected by the constant shift.|Vị trí trung tâm dịch chuyển, còn độ lệch chuẩn không đổi khi cộng cùng hằng số.",
    "Subtract the known offset from the readings or report the affected summaries accordingly.|Trừ độ lệch đã biết khỏi số đo hoặc điều chỉnh đúng chỉ tiêu bị ảnh hưởng.",
    "All readings are more dispersed because each is two degrees higher.|Dữ liệu phân tán hơn vì mọi số đo đều cao hơn hai độ.",
    "Subtract two from the standard deviation as well as from the mean.|Trừ hai khỏi cả độ lệch chuẩn lẫn trung bình.",
  ),
  item(
    "In a small wage survey, one verified high salary is added to an otherwise tightly grouped set.|Khảo sát lương nhỏ bổ sung một mức lương cao đã xác minh vào nhóm còn lại khá sít nhau.",
    "The mean can move more than the median under that addition.|Trung bình có thể đổi nhiều hơn trung vị khi thêm giá trị đó.",
    "Report why the verified value matters and compare a resistant summary with the mean.|Nêu vì sao giá trị đã xác minh quan trọng và so chỉ tiêu ít nhạy với trung bình.",
    "The median must increase by the same amount as the mean.|Trung vị bắt buộc tăng đúng bằng mức tăng của trung bình.",
    "Retain the value only if it leaves the report's preferred mean unchanged.|Chỉ giữ giá trị nếu không đổi trung bình mà báo cáo mong muốn.",
  ),
  item(
    "A box plot marks a high measurement beyond the upper whisker. The source record has not been checked.|Biểu đồ hộp đánh dấu một số đo cao ngoài râu trên. Chưa kiểm bản ghi nguồn.",
    "The marker flags a value outside the chosen fence, not necessarily an error.|Dấu này chỉ điểm ngoài rào theo quy ước, chưa chắc là lỗi.",
    "Verify the source and report the convention before deciding how to handle the point.|Kiểm nguồn và nêu quy ước trước khi quyết định xử lý điểm.",
    "Every point beyond a whisker is a data entry error.|Mọi điểm ngoài râu đều là lỗi nhập liệu.",
    "Omit the point from both the source record and all reported summaries without investigation.|Bỏ điểm khỏi hồ sơ nguồn và tất cả chỉ tiêu mà không kiểm.",
  ),
  item(
    "A fulfillment report states that 35 of 50 verified parcels were fragile. It wants the verification rate for fragile parcels.|Báo cáo cho biết 35 trong 50 kiện đã xác minh là hàng dễ vỡ. Cần tính tỷ lệ xác minh của kiện dễ vỡ.",
    "The given fraction conditions on verification, not on fragility.|Tỷ số đã cho xét trong nhóm đã xác minh, không phải nhóm dễ vỡ.",
    "Obtain the total number of eligible fragile parcels and use it as denominator.|Lấy tổng số kiện dễ vỡ đủ điều kiện làm mẫu số.",
    "Thirty-five divided by fifty is necessarily the verification rate of fragile parcels.|Ba mươi lăm chia năm mươi chắc chắn là tỷ lệ xác minh kiện dễ vỡ.",
    "Use all verified parcels as denominator no matter which group the question names.|Dùng tất cả kiện đã xác minh làm mẫu số bất kể câu hỏi xét nhóm nào.",
  ),
  item(
    "A report shows 16 successful repairs at Site A and 24 at Site B, but the sites accepted different workloads.|Báo cáo có 16 sửa chữa thành công ở điểm A và 24 ở B, nhưng hai điểm nhận khối lượng khác nhau.",
    "Success counts alone do not rank the sites' success rates.|Chỉ số ca thành công chưa xếp được tỷ lệ thành công của hai điểm.",
    "Report eligible totals and comparable outcomes for each site's success-rate denominator.|Báo tổng số đủ điều kiện và kết quả có thể so cho mẫu số của từng điểm.",
    "Site B necessarily has a higher success rate because it has more successes.|Điểm B chắc chắn có tỷ lệ cao hơn vì số ca thành công nhiều hơn.",
    "Divide both counts by the workload of Site A regardless of where the work occurred.|Chia cả hai số đếm cho khối lượng của điểm A bất kể việc làm ở đâu.",
  ),
  item(
    "A long-running trial randomly assigns reminder formats separately among morning and evening appointments.|Thử nghiệm phân ngẫu nhiên kiểu lời nhắc riêng trong lịch hẹn buổi sáng và buổi tối.",
    "A label-shuffling reference must respect morning and evening assignment blocks.|Mốc mô phỏng xáo nhãn cần giữ các khối phân công sáng và tối.",
    "Shuffle within each block while keeping the number assigned to each format there fixed.|Xáo trong từng khối, giữ nguyên số được phân cho mỗi kiểu ở khối đó.",
    "Any permutation across the whole trial reproduces its assignment design.|Bất kỳ cách xáo trên cả thử nghiệm cũng tái hiện đúng thiết kế phân công.",
    "Move outcomes between blocks to make their distributions similar before shuffling labels.|Chuyển kết quả giữa các khối cho giống phân phối rồi mới xáo nhãn.",
  ),
  item(
    "Two teams have the same median delivery time. One has an IQR of 3 days and the other 8 days.|Hai nhóm có cùng trung vị thời gian giao. Một nhóm có IQR 3 ngày, nhóm kia 8 ngày.",
    "The middle half of times is more spread out in the group with IQR 8.|Nửa giữa thời gian trải rộng hơn ở nhóm có IQR bằng 8.",
    "Compare their distributions on common axes and examine tails separately from IQR.|So phân phối trên cùng trục và xem phần đuôi riêng với IQR.",
    "Equal medians imply equal variability because the middle point is the same.|Trung vị bằng nhau nghĩa là độ phân tán bằng nhau vì điểm giữa giống nhau.",
    "Use the medians alone to rank the frequency of very late deliveries.|Dùng riêng trung vị để xếp tần suất giao rất trễ.",
  ),
  item(
    "One department handles mostly short tasks and another handles mostly complex tasks. Each has similar times within a given task type.|Một phòng chủ yếu xử lý việc ngắn, phòng kia chủ yếu xử lý việc phức tạp. Thời gian trong từng loại việc ở hai phòng khá giống nhau.",
    "A pooled performance gap can reflect different proportions of task types.|Chênh lệch gộp có thể do tỷ trọng loại việc khác nhau.",
    "Compare outcomes within type or present a summary with a common set of task weights.|So kết quả trong từng loại hoặc tóm tắt theo cùng bộ trọng số loại việc.",
    "A pooled mean difference proves staff are slower across every kind of work.|Chênh lệch trung bình gộp chứng minh nhân viên chậm hơn với mọi loại việc.",
    "Discard task type before comparing the departments because adjustment is unnecessary.|Bỏ loại việc trước khi so hai phòng vì không cần điều chỉnh.",
  ),
] as const;
const meanings = pairs([
  [
    "The box spans from the first quartile to the third.|Hộp trải từ tứ phân vị thứ nhất đến thứ ba.",
    "Middle-half range|Khoảng chứa nửa giữa",
  ],
  [
    "One marker per pair of numerical measurements.|Mỗi điểm là một cặp số đo định lượng.",
    "Scatterplot|Biểu đồ phân tán",
  ],
  [
    "Separate equal-width intervals on a continuous axis.|Các khoảng bằng nhau trên một trục định lượng liên tục.",
    "Histogram bins|Các khoảng của biểu đồ tần số",
  ],
  [
    "The mean drawn toward a few large bills.|Trung bình bị kéo về phía vài khoản lớn.",
    "Sensitivity to extreme values|Độ nhạy với giá trị cực đoan",
  ],
  [
    "Among cards renewed online, count the share renewed before expiry.|Trong các thẻ gia hạn trực tuyến, tính phần gia hạn trước hạn.",
    "Conditional proportion|Tỷ lệ có điều kiện",
  ],
  [
    "A set of differences from simulated reassignment under no treatment effect.|Các chênh lệch từ phân công mô phỏng khi giả định không có tác động.",
    "Randomization reference distribution|Phân phối tham chiếu ngẫu nhiên hóa",
  ],
]);
const diagnoses = pairs([
  [
    "The units are VND on one graph and thousand VND on the other.|Một đồ thị dùng đồng, đồ thị kia dùng nghìn đồng.",
    "Convert both to the same unit before comparing magnitudes.|Đổi cả hai về cùng đơn vị trước khi so độ lớn.",
  ],
  [
    "A rate is based on cases with a measured result but the caption says all requests.|Tỷ lệ tính từ các hồ sơ đã đo kết quả nhưng chú thích nói mọi yêu cầu.",
    "Clarify which outcomes are observed and state the eligible and measured counts.|Nêu kết quả nào đã quan sát, số đủ điều kiện và số đo được.",
  ],
  [
    "A scatterplot merges two age groups with little overlap in ranges.|Biểu đồ phân tán gộp hai nhóm tuổi có ít vùng giá trị chồng lấn.",
    "Inspect the within-group patterns and label the ranges.|Xem xu hướng trong từng nhóm và ghi rõ khoảng giá trị.",
  ],
  [
    "A graph flags a point above the box-plot fence and it vanishes from the final file.|Đồ thị đánh dấu điểm phía trên rào biểu đồ hộp và điểm biến mất khỏi tệp cuối.",
    "Check the source record and justify exclusion independently of the flag.|Kiểm bản ghi nguồn và chỉ loại khi có lý do ngoài dấu cảnh báo.",
  ],
  [
    "Students compare bars from histograms using unrelated class boundaries.|Sinh viên so các cột từ hai biểu đồ tần số có ranh giới khác nhau.",
    "Use shared bin boundaries and clearly label counts or relative frequencies.|Dùng chung ranh giới khoảng, ghi rõ số đếm hay tần suất.",
  ],
  [
    "An analyst shuffles labels between randomized blocks with different assignment ratios.|Nhà phân tích xáo nhãn giữa các khối có tỷ lệ phân công khác nhau.",
    "Recreate assignment inside each block using its own counts.|Tái hiện phân công trong mỗi khối với số đếm riêng của khối.",
  ],
]);

export const summarizingDataReview = () =>
  bisReview(summarizingData.section.moduleId, scenarios, meanings, diagnoses);
