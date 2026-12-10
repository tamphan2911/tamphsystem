import { examUnit } from "./exam-material";

export const probabilityExamMaterial = {
  probability: examUnit(
    [
      [
        "A recorder marks a message urgent with probability 0.15. Every message is recorded as urgent or not urgent.|Bộ ghi đánh dấu thư là khẩn với xác suất 0,15. Mọi thư đều được ghi là khẩn hoặc không khẩn.",
        "The probability of a nonurgent message is 0.85.|Xác suất thư không khẩn là 0,85.",
      ],
      [
        "Forty percent of orders are fragile, 25% are expedited, and 10% are both.|Có 40% đơn dễ vỡ, 25% đơn giao gấp và 10% thuộc cả hai nhóm.",
        "The share with at least one of these flags is 55%.|Tỷ lệ có ít nhất một trong hai dấu là 55%.",
      ],
      [
        "A table has 100 orders. Of 40 overseas orders, 12 are delayed; 20 orders overall are delayed.|Bảng có 100 đơn. Trong 40 đơn đi nước ngoài có 12 đơn trễ; toàn bộ bảng có 20 đơn trễ.",
        "The share overseas among delayed orders is 12/20.|Tỷ lệ đơn đi nước ngoài trong nhóm trễ là 12/20.",
      ],
      [
        "A drawer contains six new batteries and four depleted batteries. One new battery is taken out and not returned.|Ngăn kéo có sáu viên pin mới và bốn viên đã cạn. Lấy ra một viên mới và không trả lại.",
        "The probability the next random draw is new is 5/9.|Xác suất lần rút ngẫu nhiên kế tiếp được pin mới là 5/9.",
      ],
      [
        "One delivery speed is assigned to each order. Standard and express orders both occur.|Mỗi đơn chỉ được gán một tốc độ giao. Có cả đơn thường và đơn nhanh.",
        "An order being standard and an order being express are mutually exclusive, not independent.|Hai biến cố đơn thường và đơn nhanh xung khắc chứ không độc lập.",
      ],
      [
        "A first check has probability 0.30 of a flag. Given that flag, a second check retains it with probability 0.60.|Lần kiểm đầu gắn cờ với xác suất 0,30. Nếu có cờ, lần hai giữ cờ với xác suất 0,60.",
        "The joint probability of both a first flag and its retention is 0.18.|Xác suất vừa có cờ lần đầu vừa giữ cờ là 0,18.",
      ],
      [
        "All units come from L or M. L supplies 60% and has a 5% error rate; M has a 10% error rate.|Mọi thiết bị đến từ L hoặc M. L cung cấp 60% với tỷ lệ lỗi 5%; M có tỷ lệ lỗi 10%.",
        "The overall error rate is 7%.|Tỷ lệ lỗi chung là 7%.",
      ],
      [
        "A program yields a credit of 10 points with probability 0.3 and zero otherwise.|Chương trình cho 10 điểm với xác suất 0,3, còn lại cho 0.",
        "The expected credit is three points, even though no single award is three.|Kỳ vọng là ba điểm dù không có lần nào nhận đúng ba.",
      ],
      [
        "A delay is recorded in seconds instead of minutes by multiplying each modeled value by 60.|Độ trễ được ghi bằng giây thay cho phút bằng cách nhân mỗi giá trị mô hình với 60.",
        "The variance is multiplied by 3,600.|Phương sai nhân với 3.600.",
      ],
      [
        "A model uses a continuous density for the water level. A warning applies from 2 to 3 meters.|Mô hình dùng mật độ liên tục cho mực nước. Cảnh báo áp dụng từ 2 đến 3 mét.",
        "The warning probability is the area under the density over that interval.|Xác suất cảnh báo là diện tích dưới đường mật độ trên khoảng đó.",
      ],
    ],
    [
      [
        "Cases shared by two events.|Những trường hợp thuộc cả hai biến cố.",
        "Intersection|Giao",
      ],
      [
        "All outcomes not in the stated event.|Mọi kết quả không thuộc biến cố đã nêu.",
        "Complement|Biến cố đối",
      ],
      [
        "The chance of one event restricted to cases where another event occurred.|Xác suất của một biến cố khi chỉ xét trường hợp biến cố khác đã xảy ra.",
        "Conditional probability|Xác suất có điều kiện",
      ],
      [
        "Update an initial group probability after observing a signal.|Cập nhật xác suất ban đầu của nhóm sau khi quan sát tín hiệu.",
        "Bayes' rule|Công thức Bayes",
      ],
      [
        "A probability-weighted average of possible numerical values.|Trung bình của các giá trị có thể nhận, lấy xác suất làm trọng số.",
        "Expected value|Kỳ vọng",
      ],
      [
        "The long-run weighted mean of squared deviations from expectation.|Trung bình có trọng số của bình phương độ lệch so với kỳ vọng.",
        "Variance|Phương sai",
      ],
    ],
    [
      [
        "A table counts overlap twice when it totals the records in either group.|Bảng đếm phần giao hai lần khi tính số bản ghi thuộc ít nhất một nhóm.",
        "Subtract the intersection once from the sum of the two counts.|Trừ phần giao một lần khỏi tổng hai số đếm.",
      ],
      [
        "A classifier is evaluated with the rate of alerts among true events when the question asks about the share of alerts that are true.|Bộ phân loại được đánh giá bằng tỷ lệ cảnh báo trong sự kiện thật, dù câu hỏi xét tỷ lệ đúng trong số cảnh báo.",
        "Reverse the condition using all alert cases as the denominator.|Đổi chiều điều kiện và dùng mọi trường hợp cảnh báo làm mẫu số.",
      ],
      [
        "A calculation assumes the number of available tickets does not change after one is selected and set aside.|Phép tính giả định số phiếu có thể chọn giữ nguyên sau khi rút và để riêng một phiếu.",
        "Update the remaining pool before computing the next conditional draw probability.|Cập nhật tập phiếu còn lại trước khi tính xác suất có điều kiện của lần rút kế.",
      ],
      [
        "A density height above one is reported as an impossible probability.|Chiều cao mật độ lớn hơn một được báo là xác suất không thể xảy ra.",
        "Find the probability as an area rather than read the density height.|Tính xác suất bằng diện tích, không đọc trực tiếp chiều cao mật độ.",
      ],
      [
        "A cost estimate uses the most frequent total as the long-run arithmetic average.|Ước tính chi phí dùng mức thường gặp nhất thay cho trung bình dài hạn.",
        "Weight each possible cost by its probability before adding the values.|Nhân từng chi phí có thể xảy ra với xác suất tương ứng rồi cộng.",
      ],
      [
        "A variance-of-sum calculation omits the positive association between two concurrent expenses.|Phép tính phương sai của tổng bỏ qua liên hệ dương giữa hai khoản chi cùng kỳ.",
        "Account for covariance rather than assume the individual variances simply add.|Tính đến hiệp phương sai thay vì mặc định chỉ cần cộng hai phương sai.",
      ],
    ],
  ),
  "probability-distributions": examUnit(
    [
      [
        "A normal model for volume has mean 500 ml and standard deviation 10 ml. A bottle contains 480 ml.|Mô hình chuẩn cho thể tích có trung bình 500 ml và độ lệch chuẩn 10 ml. Một chai chứa 480 ml.",
        "The standardized volume is −2.|Thể tích chuẩn hóa bằng −2.",
      ],
      [
        "For a normal model, the area left of a limit is 0.97. A violation occurs above the limit.|Với mô hình chuẩn, diện tích bên trái ngưỡng bằng 0,97. Vượt ngưỡng là vi phạm.",
        "The modeled violation probability is 0.03.|Xác suất vi phạm theo mô hình bằng 0,03.",
      ],
      [
        "A delivery service wants a cutoff with 90% of normal-model delivery times at or below it.|Dịch vụ giao hàng muốn tìm ngưỡng sao cho 90% thời gian giao theo mô hình chuẩn không vượt quá ngưỡng.",
        "Use the 90th percentile in the original time unit.|Dùng phân vị thứ 90 theo đơn vị thời gian gốc.",
      ],
      [
        "An independent device test records whether one specific response occurs with a fixed probability.|Một phép thử thiết bị độc lập ghi có hay không một phản hồi cụ thể với xác suất cố định.",
        "A Bernoulli variable represents that single binary result.|Biến Bernoulli biểu diễn kết quả nhị phân của một phép thử.",
      ],
      [
        "A reader tests labels independently with the same chance of finding a defect each time and stops at the first defect.|Máy đọc kiểm nhãn độc lập với cùng xác suất gặp lỗi mỗi lần rồi dừng ở lỗi đầu tiên.",
        "The number checked through the first defect is a geometric waiting count.|Số nhãn đã kiểm đến và gồm lỗi đầu tiên có phân phối hình học.",
      ],
      [
        "Twenty switches are tested independently at the same failure rate, and the lab records how many fail.|Thử độc lập hai mươi công tắc cùng tỷ lệ hỏng và đếm số bị hỏng.",
        "Use a binomial count with 20 trials.|Dùng số đếm nhị thức với 20 lần thử.",
      ],
      [
        "A ticket system reviews cases independently with the same chance of a match. The reviewer stops at the third match.|Hệ thống kiểm hồ sơ độc lập với cùng xác suất khớp. Người kiểm dừng khi gặp hồ sơ khớp thứ ba.",
        "The number reviewed is a negative binomial stopping count.|Số hồ sơ đã kiểm đến lúc dừng có phân phối nhị thức âm.",
      ],
      [
        "A sensor has a constant event rate of 12 per hour with independent counts in disjoint intervals. Compare 15-minute windows.|Cảm biến có cường độ sự kiện không đổi 12 mỗi giờ. Số đếm ở các khoảng rời nhau độc lập. Xét các cửa sổ 15 phút.",
        "The modeled Poisson mean per window is three.|Kỳ vọng Poisson mỗi cửa sổ bằng ba.",
      ],
      [
        "Ninety independent trials each have a success probability of 0.01.|Chín mươi lần thử độc lập, mỗi lần có xác suất thành công 0,01.",
        "The expected number of successes is below one, so prefer exact binomial over a normal approximation.|Số thành công kỳ vọng dưới một, nên dùng nhị thức chính xác thay cho xấp xỉ chuẩn.",
      ],
      [
        "A continuity-corrected normal approximation is used to estimate P(X ≥ 12) for an appropriate binomial count.|Dùng xấp xỉ chuẩn có hiệu chỉnh liên tục để tính P(X ≥ 12) cho số đếm nhị thức phù hợp.",
        "Start the right tail at 11.5 to include the whole band representing 12.|Bắt đầu đuôi phải tại 11,5 để tính cả dải đại diện cho số 12.",
      ],
    ],
    [
      [
        "Position in standard deviation units relative to the mean.|Vị trí so với trung bình, tính theo số độ lệch chuẩn.",
        "z-score|Điểm z",
      ],
      [
        "A cutoff with a given area below it in the reference curve.|Ngưỡng có một diện tích cho trước nằm phía dưới đường cong phân phối.",
        "Quantile|Phân vị",
      ],
      [
        "Equal-probability independent trials counted up to the first success.|Đếm các lần thử độc lập, cùng xác suất tới lần thành công đầu tiên.",
        "Geometric model|Mô hình hình học",
      ],
      [
        "Success count in a fixed number of independent trials at the same p.|Số thành công trong số lần thử cố định, độc lập và cùng p.",
        "Binomial model|Mô hình nhị thức",
      ],
      [
        "Trial index of a prespecified fourth success under a common independent trial model.|Chỉ số lần thử đạt thành công thứ tư theo mô hình các lần thử độc lập cùng xác suất.",
        "Negative binomial model|Mô hình nhị thức âm",
      ],
      [
        "Number of events over a fixed exposure with a stable rate and independent disjoint increments.|Số sự kiện trong một khoảng quan sát cố định, cường độ ổn định và các số đếm rời nhau độc lập.",
        "Poisson process count|Số đếm theo quá trình Poisson",
      ],
    ],
    [
      [
        "The upper tail is required but the analyst reports the normal table's left area unchanged.|Cần đuôi phải nhưng nhà phân tích lấy nguyên diện tích trái trong bảng chuẩn.",
        "Use the complement of the cumulative normal probability at the cutoff.|Lấy phần bù của xác suất tích lũy chuẩn tại ngưỡng.",
      ],
      [
        "The team treats skewed measurements as normal solely because they were standardized.|Nhóm coi số đo lệch là chuẩn chỉ vì đã chuẩn hóa.",
        "Check the shape separately: changing center and scale does not change skewness.|Kiểm tra riêng hình dạng; đổi tâm và thang không làm hết lệch.",
      ],
      [
        "A count of successes in exactly 12 trials is analyzed as the trial that ends the wait for one success.|Số thành công trong đúng 12 lần thử được phân tích như lần thử kết thúc chờ lần thành công đầu.",
        "Use a fixed-trial count, not a stopping distribution.|Dùng số đếm với số lần thử cố định, không dùng phân phối đến lúc dừng.",
      ],
      [
        "A probability for the third success on attempt eight includes sequences that already had three successes before attempt eight.|Xác suất thành công thứ ba ở lần tám lại tính cả chuỗi đã có đủ ba lần trước đó.",
        "Require the last attempt to succeed after exactly two earlier successes.|Buộc lần cuối thành công sau đúng hai lần thành công trước đó.",
      ],
      [
        "An hourly event expectation is used unchanged in a two-hour Poisson window.|Số sự kiện kỳ vọng theo giờ được dùng nguyên cho cửa sổ Poisson hai giờ.",
        "Multiply the hourly expectation by the duration in hours under a stable rate.|Nhân số kỳ vọng theo giờ với độ dài tính bằng giờ nếu cường độ ổn định.",
      ],
      [
        "An approximate continuous tail cutoff excludes half the discrete band that should represent a count included in the event.|Ngưỡng đuôi xấp xỉ liên tục bỏ mất nửa dải đại diện cho số đếm thuộc biến cố.",
        "Use a half-unit continuity adjustment that includes the entire boundary band.|Hiệu chỉnh liên tục nửa đơn vị để lấy trọn dải ở biên.",
      ],
    ],
  ),
} as const;
