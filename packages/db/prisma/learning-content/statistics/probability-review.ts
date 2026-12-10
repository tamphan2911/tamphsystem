import { bisReview } from "../business-information-systems/review";
import { item, pairs } from "../econometrics/exam-design";

const scenarios = [
  item(
    "A class can mark a submission as late, incomplete, both, or neither. A report counts late or incomplete submissions.|Lớp có thể đánh dấu bài nộp là trễ, thiếu, vừa trễ vừa thiếu, hoặc không thuộc hai loại. Báo cáo đếm các bài nộp trễ hoặc thiếu.",
    "A submission with both marks belongs in the count once.|Bài có cả hai dấu được tính một lần.",
    "Add the separate counts, then subtract the count with both marks.|Cộng số bài trễ và số bài thiếu, rồi trừ số bài có cả hai dấu.",
    "Add the counts directly because each mark has its own column.|Cộng thẳng hai số đếm vì mỗi dấu nằm ở một cột riêng.",
    "Discard any submission with both marks.|Loại mọi bài có cả hai dấu.",
  ),
  item(
    "An archived application has exactly one status: approved, rejected, or withdrawn. Both approval and withdrawal occur.|Một hồ sơ lưu trữ chỉ có một trạng thái: duyệt, từ chối hoặc rút. Có hồ sơ được duyệt và có hồ sơ được rút.",
    "Approval and withdrawal are disjoint and not independent.|Duyệt và rút là hai biến cố xung khắc và không độc lập.",
    "Compare their zero overlap with the positive product of their individual probabilities.|So xác suất giao bằng 0 với tích dương của hai xác suất riêng.",
    "The statuses are independent because one application cannot have both.|Hai trạng thái độc lập vì một hồ sơ không thể mang cả hai trạng thái.",
    "Use the approval proportion among withdrawn applications as the overall approval proportion.|Dùng tỷ lệ được duyệt trong nhóm đã rút làm tỷ lệ duyệt chung.",
  ),
  item(
    "The return desk records counts by supplier and by reason. A manager asks what share of returns from supplier M were damaged.|Quầy trả hàng ghi số lượt theo nhà cung cấp và lý do. Quản lý hỏi trong các lượt trả hàng của nhà cung cấp M, bao nhiêu phần là do hàng hư.",
    "The denominator is all returns from supplier M.|Mẫu số là tất cả lượt trả hàng của nhà cung cấp M.",
    "Read the damaged cell within the supplier M row and divide by its row total.|Lấy ô hàng hư trong hàng M chia cho tổng của hàng M.",
    "The denominator is all damaged returns across suppliers.|Mẫu số là toàn bộ lượt trả hàng hư của mọi nhà cung cấp.",
    "Divide by all units originally sold, including those never returned.|Chia cho mọi món đã bán, kể cả món chưa từng bị trả.",
  ),
  item(
    "A plant uses two production lines. Outputs from the lines have the same chance of failing a check, equal to the plant-wide chance.|Nhà máy dùng hai dây chuyền. Sản phẩm từ hai dây chuyền có cùng xác suất không qua kiểm tra, bằng xác suất chung của nhà máy.",
    "Line and failure are independent in this model.|Dây chuyền và kết quả không qua kiểm tra độc lập trong mô hình này.",
    "For failure on line 1, multiply the line 1 share by the failure probability.|Để tính xác suất vừa thuộc dây chuyền 1 vừa không qua kiểm tra, nhân tỷ trọng của dây chuyền 1 với xác suất không qua kiểm tra.",
    "A failed unit cannot have come from line 1.|Sản phẩm không qua kiểm tra không thể đến từ dây chuyền 1.",
    "Use the sum of the line 1 share and the failure rate as their joint probability.|Dùng tổng tỷ trọng của dây chuyền 1 và tỷ lệ lỗi làm xác suất đồng thời.",
  ),
  item(
    "On a parcel route, both standard and express deliveries can be delayed. Each starts in exactly one service class.|Trên một tuyến giao hàng, cả gói thường lẫn gói nhanh đều có thể bị trễ. Mỗi kiện chỉ thuộc một loại dịch vụ.",
    "All delays include disjoint paths from both service classes.|Tổng xác suất trễ gồm hai đường đi rời nhau, một từ mỗi loại dịch vụ.",
    "Find the joint probability of each class and a delay; add the two path probabilities.|Tính xác suất đồng thời của từng loại dịch vụ và giao trễ, rồi cộng hai xác suất.",
    "The standard delay rate and the express delay rate can be added without weighting.|Có thể cộng hai tỷ lệ giao trễ của gói thường và gói nhanh mà không cần trọng số.",
    "For an overall delay rate, ignore the class that has fewer deliveries.|Khi tính tỷ lệ giao trễ chung, bỏ loại dịch vụ có ít kiện hơn.",
  ),
  item(
    "A wildlife sorter detects a rare bird call reliably. It also produces false alerts on some common background sounds.|Bộ lọc âm thanh nhận ra tiếng một loài chim hiếm khá tốt. Hệ thống cũng phát cảnh báo nhầm với một số âm nền phổ biến.",
    "A strong detection rate does not guarantee most alerts contain the rare call.|Tỷ lệ phát hiện cao không bảo đảm phần lớn cảnh báo có tiếng chim hiếm.",
    "Estimate the base rate and both groups’ alert rates before reversing the condition.|Ước tính tần suất có tiếng chim hiếm và tỷ lệ cảnh báo trong cả hai nhóm trước khi đảo chiều điều kiện.",
    "The detection rate and the share of true calls among alerts must be equal.|Tỷ lệ phát hiện và tỷ lệ tiếng chim thật trong số cảnh báo phải bằng nhau.",
    "Estimate the share of true calls using only recordings already known to contain that call.|Ước tính tỷ lệ cảnh báo đúng chỉ từ các đoạn ghi đã biết có tiếng chim đó.",
  ),
  item(
    "A box holds exactly three coupons and seven blank slips. Slips are sampled without replacement.|Hộp có đúng ba phiếu ưu đãi và bảy phiếu trắng. Phiếu đã rút không được trả lại.",
    "After a coupon is drawn, the next chance of drawing one is 2/9.|Sau khi rút một phiếu ưu đãi, xác suất lần sau rút được phiếu ưu đãi là 2/9.",
    "For two coupons in succession, multiply 3/10 by 2/9.|Để tính xác suất rút hai phiếu ưu đãi liên tiếp, nhân 3/10 với 2/9.",
    "The next coupon probability is 3/9 regardless of which first slip was drawn.|Xác suất rút phiếu ưu đãi lần sau là 3/9 bất kể phiếu đầu là gì.",
    "Square 3/10 because the slips were selected randomly.|Bình phương 3/10 vì các phiếu được rút ngẫu nhiên.",
  ),
  item(
    "One of four labels is missing a serial number. Two distinct labels are drawn at random.|Trong bốn nhãn có một nhãn thiếu số sê-ri. Hai nhãn khác nhau được rút ngẫu nhiên.",
    "The missing label can be found first or second; it cannot be found twice.|Nhãn thiếu số có thể được tìm thấy ở lần đầu hoặc lần sau, không thể gặp hai lần.",
    "Add the disjoint sequences, or count unordered pairs containing the missing label.|Cộng các thứ tự rời nhau hoặc đếm các cặp không xét thứ tự có chứa nhãn thiếu số.",
    "The chance of finding the missing label first equals the chance of ever finding it in two draws.|Xác suất tìm thấy nhãn thiếu số ngay lần đầu bằng xác suất tìm thấy ít nhất một lần trong hai lần rút.",
    "Multiply the probabilities of missing it in the first draw and finding it in the second, and ignore other paths.|Nhân xác suất không gặp ở lần đầu với xác suất gặp ở lần hai rồi bỏ các đường đi khác.",
  ),
  item(
    "A service agreement reimburses either zero or 500 units for each accepted claim, with known and unequal probabilities.|Thỏa thuận dịch vụ hoàn lại 0 hoặc 500 đơn vị cho mỗi yêu cầu được chấp nhận, với hai xác suất đã biết và khác nhau.",
    "Expected reimbursement can be a value nobody receives on a single claim.|Mức hoàn trả kỳ vọng có thể không phải mức mà bất kỳ hồ sơ riêng lẻ nào nhận.",
    "Weight each reimbursement by its own probability.|Nhân từng mức hoàn trả với xác suất tương ứng rồi cộng lại.",
    "The expected reimbursement is 250 units because there are two possible values.|Mức hoàn trả kỳ vọng là 250 vì có hai giá trị có thể xảy ra.",
    "Use the larger reimbursement as the expected value regardless of its probability.|Dùng mức hoàn trả cao hơn làm kỳ vọng, bất kể xác suất của mức đó.",
  ),
  item(
    "A warehouse cost model specifies positive covariance between two costs measured over the same period.|Mô hình chi phí kho giả định hiệp phương sai dương giữa hai khoản chi phí tính trong cùng kỳ.",
    "Positive covariance increases the variance of their sum beyond the sum of their variances.|Hiệp phương sai dương làm phương sai của tổng lớn hơn tổng hai phương sai.",
    "Estimate the costs’ covariance from paired observations over aligned periods.|Ước tính hiệp phương sai từ các cặp chi phí ghi nhận trong cùng kỳ.",
    "Variances always add because the costs are measured in the same currency.|Phương sai luôn cộng được vì cả hai chi phí dùng cùng đơn vị tiền tệ.",
    "Discard the highest-cost periods to make the two costs independent.|Bỏ các kỳ có chi phí cao nhất để hai khoản trở thành độc lập.",
  ),
  item(
    "An analyst models paint thickness with a continuous density. The curve is tall near a target thickness.|Nhà phân tích dùng mật độ liên tục cho độ dày lớp sơn. Đường cong cao ở gần độ dày mục tiêu.",
    "A tall density near the target does not give a positive probability at that exact point.|Mật độ cao gần giá trị mục tiêu không tạo xác suất dương tại đúng một điểm.",
    "For a probability of meeting a tolerance, find the area over the entire acceptable interval.|Để tìm xác suất đạt dung sai, tính diện tích trên toàn khoảng chấp nhận.",
    "Read the density height at the target as the probability of hitting it exactly.|Đọc chiều cao mật độ tại mục tiêu làm xác suất đạt đúng giá trị đó.",
    "Add half of each endpoint’s density as a probability correction.|Cộng một nửa mật độ ở mỗi đầu mút để hiệu chỉnh xác suất.",
  ),
  item(
    "A lathe records diameter rounded to the nearest millimeter. Its input diameter model is continuous.|Máy tiện ghi đường kính làm tròn đến milimét gần nhất. Mô hình đường kính trước khi làm tròn là liên tục.",
    "The count of records labeled 10 mm represents a range of original diameters.|Số lần ghi 10 mm đại diện cho một khoảng đường kính ban đầu.",
    "Find the probability over 9.5 to 10.5 mm under the continuous model.|Tính xác suất trên khoảng từ 9,5 đến 10,5 mm theo mô hình liên tục.",
    "There should be no records labeled 10 mm because a point probability is zero.|Không thể có bản ghi nào ghi 10 mm vì xác suất tại một điểm bằng 0.",
    "Estimate the 10 mm record probability by taking the density at 10 mm alone.|Ước tính xác suất ghi 10 mm chỉ bằng mật độ tại điểm 10 mm.",
  ),
] as const;

const match = pairs([
  [
    "Occurs when either condition holds, including both.|Xảy ra khi có ít nhất một điều kiện, kể cả khi có cả hai.",
    "Union of events|Hợp của hai biến cố",
  ],
  [
    "Restricts the reference group to cases known to have a characteristic.|Chỉ xét các trường hợp đã biết có một đặc điểm.",
    "Conditional probability|Xác suất có điều kiện",
  ],
  [
    "Finds the starting group share among cases with a known result.|Tìm tỷ trọng của nhóm ban đầu trong số trường hợp có cùng kết quả quan sát.",
    "Reverse conditioning with Bayes' rule|Đảo chiều điều kiện bằng công thức Bayes",
  ],
  [
    "Removes a drawn item from the eligible set for the next draw.|Đưa phần tử vừa rút ra khỏi tập đủ điều kiện cho lần kế tiếp.",
    "Sampling without replacement|Lấy mẫu không hoàn lại",
  ],
  [
    "Averages possible numerical outcomes with probability weights.|Lấy trung bình các giá trị có thể nhận, dùng xác suất làm trọng số.",
    "Expected value|Kỳ vọng",
  ],
  [
    "Represents probability of a continuous interval as area.|Biểu diễn xác suất trên một khoảng liên tục bằng diện tích.",
    "Probability density|Mật độ xác suất",
  ],
]);
const diagnose = pairs([
  [
    "A dashboard counts the overlapping late and incomplete mark twice.|Bảng theo dõi đếm hai lần một bài vừa trễ vừa thiếu.",
    "Subtract the shared part once when forming the union.|Trừ phần giao một lần khi tính hợp.",
  ],
  [
    "A tree gives the probability of the original groups again as the outgoing probabilities after a known result.|Sơ đồ cây dùng lại xác suất nhóm ban đầu cho các nhánh tách sau một kết quả đã biết.",
    "Use probabilities conditional on the preceding path at each split.|Ở mỗi lần rẽ, dùng xác suất có điều kiện theo đường đã đi qua.",
  ],
  [
    "A clerk calls two positive-probability disjoint statuses independent.|Nhân viên gọi hai trạng thái xung khắc có xác suất dương là độc lập.",
    "Check that the product of positive marginal probabilities cannot be zero.|Kiểm tra rằng tích hai xác suất biên dương không thể bằng 0.",
  ],
  [
    "After a marked item is removed, a calculation keeps the original count and denominator for the next marked draw.|Sau khi lấy đi một món có dấu, phép tính lần sau giữ nguyên cả số món có dấu lẫn tổng số món.",
    "Decrease both the eligible marked count and the remaining pool by one.|Giảm một ở cả số món có dấu và tổng số món còn lại.",
  ],
  [
    "A company reports variance itself in minutes after modeling waiting times.|Công ty báo phương sai bằng đơn vị phút sau khi lập mô hình thời gian chờ.",
    "Take the square root of variance to report spread in minutes.|Lấy căn bậc hai của phương sai để báo độ phân tán bằng phút.",
  ],
  [
    "An analyst treats the peak curve height as the probability of one precise length.|Nhà phân tích coi chiều cao ở đỉnh đường cong là xác suất của một độ dài chính xác.",
    "Integrate over a length interval; an exact point has zero area.|Tính diện tích trên khoảng độ dài; một điểm có diện tích bằng 0.",
  ],
]);

export const probabilityReview = () =>
  bisReview("statistics-probability", scenarios, match, diagnose);
