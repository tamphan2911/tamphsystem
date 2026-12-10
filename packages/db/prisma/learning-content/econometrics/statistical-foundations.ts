import { check, theory } from "../textbook-path/basic-data-statistics";
import { p, type Concept, type ReviewItem } from "../textbook-path/model";

const open = "https://www.econometrics-with-r.org/";
export const statisticalFoundations: readonly Concept[] = [
  theory(
    "center-spread-and-paired-variation",
    "introduction",
    p(
      "Center, spread, covariance, and correlation",
      "Mức điển hình, độ phân tán, hiệp phương sai và tương quan",
    ),
    [
      "Hanck et al. §3.7",
      open + "3.7-scatterplots-sample-covariance-and-sample-correlation.html",
    ],
    p(
      "Check which summaries depend on the measurement units and why the plot still matters.",
      "Xem chỉ tiêu nào phụ thuộc vào đơn vị đo và vì sao vẫn cần xem đồ thị.",
    ),
    [
      "Mean versus median",
      "Trung bình và trung vị",
      "The arithmetic mean shares the total equally across observations. The median splits ordered observations into two halves. A large value can pull the mean up while leaving the median nearly unchanged. A similar median does not imply that two samples have equally large totals or equally long tails.",
      "Trung bình cộng là mức nhận được nếu chia đều tổng cho các quan sát. Trung vị chia dãy đã sắp xếp thành hai nửa. Một giá trị rất lớn có thể làm trung bình tăng mà trung vị hầu như không đổi. Hai mẫu có trung vị gần nhau vẫn có thể khác về tổng hoặc về mức độ xuất hiện của các giá trị rất lớn.",
    ],
    [
      "Variance and standard deviation",
      "Phương sai và độ lệch chuẩn",
      "Variance measures spread through squared deviations from the mean. The usual sample variance divides the sum of those squared deviations by n − 1. The standard deviation takes its square root to return to the original units. Changing from kilograms to grams multiplies the standard deviation by 1,000 and the variance by 1,000².",
      "Phương sai đo độ phân tán dựa trên bình phương độ lệch so với trung bình. Phương sai mẫu thông thường lấy tổng các bình phương đó chia n − 1. Lấy căn bậc hai được độ lệch chuẩn theo đơn vị gốc. Đổi từ kg sang gam làm độ lệch chuẩn nhân 1.000, còn phương sai nhân 1.000².",
    ],
    [
      "Paired variation and its limits",
      "Biến thiên theo cặp và giới hạn khi diễn giải",
      "Covariance averages products of deviations for the two measurements on each matched observation. Its sign indicates the direction of linear co-movement, but its magnitude depends on both variables' units. Correlation divides by both standard deviations; it is unitless when defined. A correlation near zero does not rule out a strong curved relationship. Inspect a scatterplot and check that the pairs describe the same units.",
      "Hiệp phương sai tổng hợp tích độ lệch của hai biến trên từng quan sát đã ghép đúng. Dấu của nó cho biết chiều liên hệ tuyến tính, còn độ lớn phụ thuộc vào đơn vị của cả hai biến. Hệ số tương quan chia hiệp phương sai cho tích hai độ lệch chuẩn, nên không có đơn vị khi tính được. Tương quan gần 0 không loại trừ quan hệ cong rất rõ. Hãy xem đồ thị phân tán và kiểm tra hai giá trị trong mỗi cặp có thuộc cùng đơn vị quan sát không.",
    ],
  ),
  theory(
    "reference-distributions-and-sampling",
    "introduction",
    p(
      "Sampling distributions and reference distributions",
      "Phân phối lấy mẫu và phân phối tham chiếu",
    ),
    [
      "Hanck et al. §2.1",
      open + "2.1-random-variables-and-probability-distributions.html",
    ],
    p(
      "Compare the shapes and degrees of freedom of the normal, t, chi-squared and F distributions.",
      "So sánh hình dạng và vai trò của bậc tự do trong các phân phối chuẩn, t, chi bình phương và F.",
    ),
    [
      "Data variation and sampling variation",
      "Sự biến động của dữ liệu và của thống kê mẫu",
      "The distribution of individual outcomes describes differences across observations. The sampling distribution describes how an estimator would vary if the same sampling design were repeated. A standard error measures the spread of the estimator, so it is not the same as the standard deviation of individual outcomes.",
      "Phân phối của từng kết quả mô tả sự khác biệt giữa các quan sát. Phân phối lấy mẫu mô tả giá trị của đại lượng ước lượng sẽ dao động thế nào nếu lặp lại cùng cách lấy mẫu. Sai số chuẩn đo độ phân tán của đại lượng ước lượng, không phải độ lệch chuẩn của các kết quả riêng lẻ.",
    ],
    [
      "Normal and Student t",
      "Phân phối chuẩn và t Student",
      "The standard normal has mean zero and variance one. The Student t distribution is symmetric with heavier tails at low degrees of freedom. It is the exact reference for the classical one-sample mean test when observations are independent normal draws and the population variance is estimated, with n − 1 degrees of freedom.",
      "Phân phối chuẩn tắc có trung bình 0 và phương sai 1. Phân phối t Student đối xứng nhưng có đuôi dày hơn khi số bậc tự do nhỏ. Trong kiểm định trung bình một mẫu theo cách cổ điển, nếu các quan sát độc lập và có phân phối chuẩn, đồng thời phải ước lượng phương sai tổng thể, thống kê kiểm định có phân phối t với n − 1 bậc tự do.",
    ],
    [
      "Chi-squared and F",
      "Phân phối chi bình phương và F",
      "The sum of squares of independent standard normal variables has a chi-squared distribution. Under normal sampling this supports an exact test of a single population variance. An appropriately scaled ratio of independent chi-squared quantities has an F distribution. One classical use is to compare two normal-population variances using independent samples; another is a joint regression test under its own conditions.",
      "Tổng bình phương của các biến chuẩn tắc độc lập có phân phối chi bình phương. Với mẫu lấy từ tổng thể chuẩn, kết quả này dùng được để kiểm định chính xác một phương sai tổng thể. Tỷ số của hai đại lượng chi bình phương độc lập, sau khi chia từng đại lượng cho bậc tự do tương ứng, có phân phối F. Hai ứng dụng cổ điển là so sánh phương sai của hai tổng thể chuẩn bằng các mẫu độc lập và kiểm định đồng thời các hệ số hồi quy khi thỏa điều kiện riêng.",
    ],
  ),
  theory(
    "questions-about-means-and-proportions",
    "introduction",
    p(
      "Choosing tests for means and proportions",
      "Chọn kiểm định cho trung bình và tỷ lệ",
    ),
    ["Hanck et al. §3.5", open + "3.5-cmfdp.html"],
    p(
      "Trace how the comparison and the sampling design determine the uncertainty term.",
      "Theo dõi cách câu hỏi so sánh và thiết kế lấy mẫu quyết định phần đo độ bất định.",
    ),
    [
      "Name the parameter first",
      "Trước hết, xác định tham số",
      "For a quantitative outcome, a mean describes the average amount. For a binary outcome, a proportion describes the average of a zero–one indicator, not the average of some monetary or physical amount. State the eligible population and, for a proportion, exactly what counts as a success. For either quantity the null hypothesis makes a claim about a population parameter, not the observed sample result.",
      "Với kết quả định lượng, trung bình mô tả mức bình quân. Với kết quả có hai trạng thái, tỷ lệ là trung bình của biến chỉ báo nhận 0 hoặc 1, không phải mức tiền hay số lượng bình quân. Hãy nêu tổng thể đủ điều kiện và, khi tính tỷ lệ, quy định rõ trường hợp nào được tính vào tử số. Trong cả hai trường hợp, giả thuyết không nói về tham số tổng thể chứ không phải kết quả đã thấy trong mẫu.",
    ],
    [
      "One sample, independent samples, or pairs",
      "Một mẫu, hai mẫu độc lập hay dữ liệu ghép cặp?",
      "A one-sample test compares a statistic with a stated population benchmark. With two independent samples, a difference of means or proportions has uncertainty from both samples. With two observations on the same unit, first define the paired comparison; for paired quantitative data, analyze the within-unit differences. A two-independent-sample formula ignores the dependence within pairs.",
      "Kiểm định một mẫu dùng thống kê mẫu để đối chiếu với một mốc được nêu cho tổng thể. Với hai mẫu độc lập, chênh lệch trung bình hoặc tỷ lệ chịu độ bất định từ cả hai mẫu. Khi có hai quan sát trên cùng đơn vị, trước hết xác định cách so sánh theo cặp; với dữ liệu định lượng, phân tích chênh lệch của từng cặp. Công thức cho hai mẫu độc lập bỏ qua sự phụ thuộc trong cặp.",
    ],
    [
      "Check when the reference is reasonable",
      "Kiểm tra điều kiện dùng phân phối tham chiếu",
      "For independent quantitative groups with unknown and potentially different variances, Welch's t method does not require equal variances; very small samples with strong skew still need care. For proportions, normal approximations require enough successes and failures in the relevant groups; with rare outcomes or small samples, use a method appropriate to counts. A small p-value is not the probability that the null is true.",
      "Với hai nhóm định lượng độc lập có phương sai chưa biết và có thể khác nhau, kiểm định t của Welch không đòi hỏi phương sai bằng nhau; vẫn cần thận trọng nếu mẫu rất nhỏ và dữ liệu lệch mạnh. Với tỷ lệ, xấp xỉ chuẩn cần đủ số trường hợp đạt và không đạt trong các nhóm liên quan; khi kết quả hiếm hoặc mẫu nhỏ, nên dùng phương pháp phù hợp với dữ liệu đếm. Giá trị p nhỏ không phải xác suất giả thuyết không đúng.",
    ],
  ),
];

export const statisticalChecks: readonly ReviewItem[] = [
  check(
    "If hours are converted to minutes, what happens to their standard deviation and correlation with unchanged weekly output?",
    "Đổi số giờ sang số phút thì độ lệch chuẩn của thời gian và hệ số tương quan với sản lượng tuần (không đổi đơn vị) thay đổi thế nào?",
    "The standard deviation is multiplied by 60. The correlation is unchanged because covariance and the time standard deviation gain the same positive factor.",
    "Độ lệch chuẩn nhân 60. Tương quan không đổi vì cả hiệp phương sai lẫn độ lệch chuẩn của thời gian cùng nhân một hệ số dương.",
  ),
  check(
    "A sample of the same households reports monthly spending before and after a policy change. Which quantities would a paired mean comparison analyze?",
    "Cùng một mẫu hộ gia đình báo mức chi tiêu tháng trước và sau khi chính sách đổi. So sánh trung bình theo cặp sẽ phân tích đại lượng nào?",
    "Compute each household's after-minus-before change, then analyze the mean of those changes. That within-household comparison does not by itself identify a policy effect.",
    "Lấy chi tiêu sau trừ chi tiêu trước của từng hộ, rồi phân tích trung bình các chênh lệch đó. Chỉ so sánh trong từng hộ như vậy chưa đủ để xác định tác động của chính sách.",
  ),
  check(
    "Why is a normal approximation questionable when a small independent sample records only one success?",
    "Vì sao phải dè dặt khi dùng xấp xỉ chuẩn cho tỷ lệ nếu mẫu độc lập nhỏ chỉ có một trường hợp đạt?",
    "The sample contains very little evidence about the rare category. A count-based method suited to the design is safer than assuming the proportion's sampling distribution is symmetric and close to normal.",
    "Mẫu chứa rất ít thông tin về nhóm hiếm. Nên chọn phương pháp xử lý số đếm phù hợp với thiết kế thay vì mặc nhiên coi phân phối lấy mẫu của tỷ lệ là đối xứng và gần chuẩn.",
  ),
  check(
    "What makes a classical exact F comparison of two variances questionable if both samples are strongly skewed?",
    "Vì sao cần dè dặt với kiểm định F cổ điển chính xác để so sánh hai phương sai nếu cả hai mẫu lệch mạnh?",
    "The exact reference relies on both populations being normal, along with independent sampling. Strong skew is evidence to revisit that condition.",
    "Phân phối tham chiếu chính xác đòi hỏi cả hai tổng thể có phân phối chuẩn và các mẫu được lấy độc lập. Dạng lệch mạnh là lý do để xem lại điều kiện đó.",
  ),
];
