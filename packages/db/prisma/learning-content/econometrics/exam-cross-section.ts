import { p } from "../textbook-path/model";
import { item, pairs, type ExamSection } from "./exam-design";

export const crossSectionExams = {
  "econometrics-review": {
    cases: [
      [
        p(
          "A transit survey measures the same cardholders in May and June.",
          "Khảo sát giao thông theo dõi cùng nhóm chủ thẻ vào tháng 5 và tháng 6.",
        ),
        p(
          "The two observations for a cardholder are paired.",
          "Hai quan sát của mỗi chủ thẻ tạo thành một cặp.",
        ),
        p(
          "Compare each cardholder's June count with their own May count.",
          "So số lượt đi tháng 6 của mỗi người với số lượt của chính họ trong tháng 5.",
        ),
        p(
          "The two months make the observations independent.",
          "Hai tháng khác nhau nên các quan sát độc lập.",
        ),
        p(
          "Erase cardholder IDs before calculating individual changes.",
          "Xóa mã chủ thẻ trước khi tính mức thay đổi của từng người.",
        ),
      ],
      [
        p(
          "Each month a port survey randomly samples a new set of firms; it does not track a firm's identity across months.",
          "Mỗi tháng, khảo sát tại cảng chọn ngẫu nhiên một nhóm doanh nghiệp mới và không theo dõi mã doanh nghiệp qua các tháng.",
        ),
        p(
          "These are repeated cross sections, not a linked panel.",
          "Đây là các mẫu cắt ngang lặp lại, không phải dữ liệu bảng đã ghép.",
        ),
        p(
          "Compare sample estimates by month rather than reporting within-firm changes.",
          "So ước lượng giữa các tháng, không báo mức thay đổi của từng doanh nghiệp.",
        ),
        p(
          "The date column makes the firms a balanced panel.",
          "Có cột thời gian nên đây là dữ liệu bảng cân bằng.",
        ),
        p(
          "Pair firms by their row number in each month.",
          "Ghép doanh nghiệp theo số thứ tự dòng của từng tháng.",
        ),
      ],
      [
        p(
          "A subsidy was offered by lottery but several selected shops never claimed their payment.",
          "Một chương trình trợ cấp bốc thăm quyền nhận tiền, nhưng một số cửa hàng trúng không đến nhận.",
        ),
        p(
          "Comparing assignment groups targets the effect of being offered the subsidy.",
          "So theo nhóm bốc thăm cho biết tác động của việc được đề nghị trợ cấp.",
        ),
        p(
          "Keep shops in their original groups and report take-up separately.",
          "Giữ cửa hàng trong nhóm ban đầu và báo riêng tỷ lệ thực nhận.",
        ),
        p(
          "Lottery assignment randomizes actual receipt even after noncompliance.",
          "Bốc thăm làm cho việc thực nhận ngẫu nhiên dù có người không nhận.",
        ),
        p(
          "Move the non-claimants to the control group before estimating the assignment effect.",
          "Chuyển cửa hàng không nhận tiền sang nhóm đối chứng trước khi ước lượng tác động của đề nghị trợ cấp.",
        ),
      ],
      [
        p(
          "A wage register covers employees on payroll but excludes the self-employed.",
          "Sổ lương ghi người làm công có tên trong bảng lương, không có người tự kinh doanh.",
        ),
        p(
          "The register cannot directly describe earnings for all workers.",
          "Không thể dùng riêng sổ này để mô tả thu nhập của toàn bộ người lao động.",
        ),
        p(
          "State the covered population or obtain data on the omitted group.",
          "Nêu rõ nhóm được ghi nhận hoặc bổ sung dữ liệu của nhóm còn thiếu.",
        ),
        p(
          "A large number of payroll entries removes the coverage gap.",
          "Có thật nhiều dòng trên bảng lương sẽ khắc phục việc thiếu nhóm.",
        ),
        p(
          "Treat each omitted self-employed person as earning zero.",
          "Coi thu nhập của mọi người tự kinh doanh bị bỏ sót là 0.",
        ),
      ],
      [
        p(
          "An income distribution has a long upper tail. A few executives' bonuses double while all other pay stays fixed.",
          "Phân phối thu nhập có đuôi dài bên phải. Thưởng của một số quản lý tăng gấp đôi, còn các mức thu nhập khác không đổi.",
        ),
        p(
          "Mean income can rise without a change in the median.",
          "Thu nhập bình quân có thể tăng trong khi trung vị không đổi.",
        ),
        p(
          "Report a median and an upper quantile alongside the mean.",
          "Báo cáo thêm trung vị và một phân vị cao bên cạnh số bình quân.",
        ),
        p(
          "The median must increase in the same proportion as the mean.",
          "Trung vị phải tăng cùng tỷ lệ với số bình quân.",
        ),
        p(
          "Use the mean alone as proof that most workers received a raise.",
          "Chỉ dùng số bình quân để khẳng định phần lớn người lao động được tăng thu nhập.",
        ),
      ],
      [
        p(
          "Two warehouse indicators have positive covariance. One is converted from kilograms to grams.",
          "Hai chỉ tiêu kho có hiệp phương sai dương. Một chỉ tiêu được đổi đơn vị từ kilôgam sang gam.",
        ),
        p(
          "Positive rescaling changes covariance units but not correlation.",
          "Đổi thang đo theo hệ số dương làm đổi đơn vị hiệp phương sai nhưng không đổi tương quan.",
        ),
        p(
          "Report units before comparing covariance magnitudes across datasets.",
          "Ghi đơn vị trước khi so độ lớn hiệp phương sai giữa các bộ dữ liệu.",
        ),
        p(
          "The unit conversion makes the linear association stronger.",
          "Đổi đơn vị làm quan hệ tuyến tính mạnh lên.",
        ),
        p(
          "Compare the new covariance numerically without converting units.",
          "So trực tiếp trị số hiệp phương sai mới mà không quy đổi đơn vị.",
        ),
      ],
      [
        p(
          "A second independent random survey uses more households from the same population under the same design.",
          "Khảo sát ngẫu nhiên độc lập thứ hai chọn nhiều hộ hơn từ cùng tổng thể, theo cùng thiết kế.",
        ),
        p(
          "The sampling spread of the sample mean should be lower, other conditions equal.",
          "Nếu các điều kiện khác giữ nguyên, trung bình mẫu ít dao động giữa các lần lấy mẫu hơn.",
        ),
        p(
          "Distinguish the estimated standard error of the mean from household-level dispersion.",
          "Phân biệt sai số chuẩn ước tính của trung bình với độ phân tán giữa các hộ.",
        ),
        p(
          "Household incomes themselves become less dispersed.",
          "Bản thân thu nhập giữa các hộ sẽ ít phân tán hơn.",
        ),
        p(
          "Use the sample standard deviation as the standard error of the mean without any sample-size adjustment.",
          "Lấy độ lệch chuẩn mẫu làm sai số chuẩn của trung bình mà không xét cỡ mẫu.",
        ),
      ],
      [
        p(
          "The sign-up file has two rows for one account in one week because sign-ups and verification are separate events.",
          "Tệp đăng ký có hai dòng cho một tài khoản trong một tuần vì đăng ký và xác minh là hai sự kiện riêng.",
        ),
        p(
          "Event rows are not necessarily distinct account-weeks.",
          "Hai dòng sự kiện chưa chắc là hai cặp tài khoản và tuần khác nhau.",
        ),
        p(
          "Define the account-week measure before aggregating events to that level.",
          "Định nghĩa chỉ tiêu theo tài khoản và tuần trước khi tổng hợp sự kiện ở mức đó.",
        ),
        p(
          "Every additional row adds one distinct account-week.",
          "Mỗi dòng tăng thêm tương ứng với một cặp tài khoản và tuần mới.",
        ),
        p(
          "Divide all event counts by the number of columns to obtain a weekly rate.",
          "Chia tổng số sự kiện cho số cột để tính tỷ lệ tuần.",
        ),
      ],
      [
        p(
          "A voluntary exit survey rarely reaches buyers who abandoned a purchase before checkout.",
          "Khảo sát tự nguyện sau giao dịch ít tiếp cận người bỏ mua trước bước thanh toán.",
        ),
        p(
          "The observed responses can misrepresent people who never completed a purchase.",
          "Phản hồi thu được có thể không đại diện cho người chưa mua xong.",
        ),
        p(
          "Compare contact and response coverage by completion status.",
          "Kiểm tra khả năng tiếp cận và tỷ lệ trả lời theo trạng thái hoàn tất giao dịch.",
        ),
        p(
          "Voluntary responses automatically form a random sample of all visitors.",
          "Phản hồi tự nguyện tự động tạo thành mẫu ngẫu nhiên của mọi khách truy cập.",
        ),
        p(
          "Add more responses from purchasers and assume abandonment is now covered.",
          "Thu thêm câu trả lời từ người đã mua rồi coi như đã có dữ liệu về người bỏ mua.",
        ),
      ],
      [
        p(
          "A commuter file has a recorded zero for a verified week with no trips and a blank for a week with no record.",
          "Tệp đi lại ghi 0 cho tuần đã xác minh không có chuyến, còn để trống cho tuần không có bản ghi.",
        ),
        p(
          "The zero is observed; the blank does not establish zero trips.",
          "Số 0 là quan sát thực; ô trống không chứng minh không có chuyến nào.",
        ),
        p(
          "Keep an explicit missing indicator when auditing average trip counts.",
          "Đánh dấu riêng dữ liệu thiếu khi kiểm tra số chuyến bình quân.",
        ),
        p(
          "Both weeks express the same measured outcome.",
          "Hai tuần có cùng kết quả đo được.",
        ),
        p(
          "Replace blanks with zeros before checking which reporting weeks are missing.",
          "Điền 0 vào ô trống trước khi kiểm tra tuần nào thiếu báo cáo.",
        ),
      ],
    ],
    match: [
      [
        p(
          "Different exporters measured once, in the same quarter",
          "Nhiều doanh nghiệp xuất khẩu được đo một lần trong cùng quý",
        ),
        p("Cross section", "Mẫu cắt ngang"),
      ],
      [
        p(
          "National cargo volume measured every quarter",
          "Khối lượng hàng toàn quốc được đo qua từng quý",
        ),
        p("One aggregate time series", "Một chuỗi thời gian tổng hợp"),
      ],
      [
        p(
          "The same terminal codes recur in several quarters",
          "Cùng mã bến xuất hiện qua nhiều quý",
        ),
        p("Panel with terminal as the unit", "Dữ liệu bảng lấy bến làm đơn vị"),
      ],
      [
        p(
          "A new anonymous sample of exporters every quarter",
          "Mỗi quý lấy mẫu ẩn danh mới gồm các doanh nghiệp xuất khẩu",
        ),
        p(
          "Repeated cross sections without tracked identities",
          "Mẫu cắt ngang lặp lại, không theo dõi cùng đối tượng",
        ),
      ],
      [
        p(
          "Reopenings concentrated among firms that chose to seek help",
          "Doanh nghiệp mở cửa lại chủ yếu là những đơn vị tự xin hỗ trợ",
        ),
        p(
          "Self-selection limits causal interpretation",
          "Việc tự chọn tham gia hạn chế diễn giải nhân quả",
        ),
      ],
      [
        p(
          "A cargo report gives hundreds of shipment lines for ten firms",
          "Báo cáo hàng hóa có hàng trăm dòng vận chuyển của mười doanh nghiệp",
        ),
        p(
          "The unit of a row differs from the unit of a firm-level claim",
          "Đơn vị của một dòng khác đơn vị của kết luận cấp doanh nghiệp",
        ),
      ],
    ],
    diagnose: [
      [
        p(
          "Negative quantities appear only after a decimal-comma import.",
          "Số lượng âm chỉ xuất hiện sau khi nhập tệp dùng dấu phẩy thập phân.",
        ),
        p(
          "Check raw field parsing against the original quantity units.",
          "Đối chiếu cách đọc trường dữ liệu với đơn vị và giá trị gốc.",
        ),
      ],
      [
        p(
          "Synthetic IDs repeat only after appending two administrative systems.",
          "Mã giả lập chỉ trùng sau khi ghép nối tiếp hồ sơ từ hai hệ thống.",
        ),
        p(
          "Verify whether IDs are unique across systems or only within each source.",
          "Kiểm tra mã có duy nhất giữa các hệ thống hay chỉ trong từng nguồn.",
        ),
      ],
      [
        p(
          "Nominal sales span years with large price changes.",
          "Doanh thu danh nghĩa trải qua nhiều năm có biến động giá lớn.",
        ),
        p(
          "Separate volume or real revenue from price changes using a stated basis.",
          "Tách khối lượng hoặc doanh thu thực khỏi thay đổi giá theo một cơ sở rõ ràng.",
        ),
      ],
      [
        p(
          "Response falls only among stores that closed temporarily.",
          "Tỷ lệ trả lời chỉ giảm ở nhóm cửa hàng tạm đóng.",
        ),
        p(
          "Document whether missingness is related to operating status.",
          "Xác minh tình trạng thiếu dữ liệu có liên quan tới việc cửa hàng còn hoạt động hay không.",
        ),
      ],
      [
        p(
          "Before and after files cover the same drivers but sort in opposite orders.",
          "Hai tệp trước và sau có cùng tài xế nhưng sắp theo thứ tự ngược nhau.",
        ),
        p(
          "Join by a verified driver identifier before forming differences.",
          "Ghép theo mã tài xế đã kiểm tra rồi mới lấy chênh lệch.",
        ),
      ],
      [
        p(
          "An adoption model includes a field recorded only after the adoption decision.",
          "Mô hình dự báo sử dụng dịch vụ có trường chỉ được ghi sau khi đã quyết định sử dụng.",
        ),
        p(
          "Remove the field from a prediction made before that decision.",
          "Bỏ trường đó khỏi mô hình phải dự báo trước thời điểm ra quyết định.",
        ),
      ],
    ],
  },
  "econometrics-ols": {
    cases: [
      item(
        "A fitted line predicts 12 minutes at x = 3; the actual time was 10 minutes.|Tại x = 3, đường hồi quy dự báo 12 phút, còn thời gian thực tế là 10 phút.",
        "The residual is −2 minutes: the fit overpredicts.|Phần dư là −2 phút: mô hình dự báo cao hơn thực tế.",
        "Verify the residual as observed minus fitted, in minutes.|Kiểm tra phần dư bằng thời gian thực tế trừ giá trị dự báo, tính bằng phút.",
        "The residual is +2 minutes because the fit overpredicts.|Phần dư là +2 phút vì mô hình dự báo cao hơn thực tế.",
        "Compare the fitted value with the intercept instead of the observation.|So giá trị dự báo với hệ số chặn thay vì với giá trị quan sát.",
      ),
      item(
        "An analyst converts a fitted pay model from thousands of VND to VND and leaves the predictor fixed.|Nhà phân tích đổi đơn vị lương từ nghìn đồng sang đồng, không đổi biến giải thích.",
        "The outcome coefficients and residuals scale by 1,000, but R² is unchanged.|Các hệ số và phần dư nhân 1.000, còn R² không đổi.",
        "Compare R² and compare fitted values after putting them in the same unit.|Đối chiếu R², rồi quy giá trị dự báo về cùng đơn vị để so.",
        "R² becomes 1,000 times larger.|R² tăng gấp 1.000 lần.",
        "Convert the predictor as well, even though it already uses the required unit.|Quy đổi cả biến giải thích dù biến đó đã dùng đúng đơn vị.",
      ),
      item(
        "A temperature model was fitted only between 18 and 26°C. A manager requests a prediction at 40°C.|Mô hình nhiệt độ chỉ dùng dữ liệu từ 18 đến 26°C. Quản lý yêu cầu dự báo tại 40°C.",
        "The new request is extrapolation.|Yêu cầu mới là ngoại suy.",
        "Check whether additional data support predictions around 40°C.|Kiểm tra có dữ liệu bổ sung nào hỗ trợ dự báo quanh 40°C không.",
        "A fitted line establishes the relationship at every temperature.|Đường hồi quy xác định quan hệ tại mọi mức nhiệt độ.",
        "Use the high in-sample R² as the only check for the prediction at 40°C.|Chỉ dựa vào R² cao trong mẫu để đánh giá dự báo tại 40°C.",
      ),
      item(
        "Every branch has exactly the same number of checkout counters.|Mọi chi nhánh đều có cùng số quầy thanh toán.",
        "A separate slope on counter count cannot be estimated with an intercept.|Không thể tách hệ số của số quầy khỏi hệ số chặn để ước lượng riêng.",
        "Check the spread of the predictor and obtain observations with different counter counts if needed.|Kiểm tra mức biến thiên của số quầy và bổ sung các chi nhánh có số quầy khác nếu cần.",
        "The fitted slope must be exactly one because buildings have equal capacity.|Hệ số góc phải bằng một vì các tòa nhà có cùng công suất.",
        "Duplicate all existing rows to create predictor variation.|Nhân đôi các dòng hiện có để tạo thêm biến thiên cho biến giải thích.",
      ),
      item(
        "A store-size regression has an intercept representing zero square meters; the smallest store has 45 square meters.|Hệ số chặn trong hồi quy diện tích tương ứng 0 m²; cửa hàng nhỏ nhất rộng 45 m².",
        "The intercept is the fitted outcome at a size outside the observed range.|Hệ số chặn là kết quả dự báo tại mức diện tích nằm ngoài phạm vi quan sát.",
        "If a baseline matters, center size at a meaningful observed value and refit.|Nếu cần mức tham chiếu, hãy lấy diện tích trừ một giá trị có ý nghĩa trong phạm vi quan sát rồi ước lượng lại.",
        "The intercept measures average sales of operating stores.|Hệ số chặn đo doanh thu trung bình của các cửa hàng đang hoạt động.",
        "Treat the zero-area fit as observed evidence.|Coi dự báo tại diện tích 0 m² như một giá trị đã quan sát.",
      ),
      item(
        "The scatterplot for walking time rises but bends downward; residuals are negative at both ends of a straight-line fit.|Đồ thị thời gian đi bộ đi lên nhưng cong xuống; phần dư của đường thẳng âm ở hai đầu.",
        "A single slope may miss systematic curvature.|Một hệ số góc có thể bỏ sót độ cong có hệ thống.",
        "Plot residuals against the predictor and compare a justified curved form on the same rows.|Vẽ phần dư theo biến giải thích và so với mô hình dạng cong có căn cứ trên cùng các dòng.",
        "Residuals averaging zero prove the line has the correct shape.|Phần dư bình quân bằng 0 chứng minh đường thẳng đúng dạng.",
        "Drop all negative residuals so the line fits better.|Bỏ hết phần dư âm để đường thẳng khớp hơn.",
      ),
      item(
        "Two same-period single-predictor models use the same outcome unit and the same complete rows. The second has a smaller residual sum of squares.|Hai hồi quy đơn cùng kỳ dùng cùng đơn vị kết quả và cùng các dòng đầy đủ. Mô hình thứ hai có tổng bình phương phần dư thấp hơn.",
        "The second fits these observations better by the squared-error criterion.|Mô hình thứ hai khớp các quan sát này tốt hơn theo tiêu chí bình phương sai số.",
        "Use a held-out sample before concluding its predictions will be better on new observations.|Dùng mẫu giữ lại trước khi kết luận dự báo sẽ tốt hơn với quan sát mới.",
        "The second predictor's effect on the outcome is proven causal.|Đã chứng minh biến giải thích thứ hai tác động nhân quả đến kết quả.",
        "Compare the two estimated slopes without considering that the predictors may use different units.|So hai hệ số góc mà không xét đơn vị của hai biến giải thích có thể khác nhau.",
      ),
      item(
        "Ad spending and sales were measured in 54 stores. Larger stores tend to advertise more and also attract more walk-ins.|Chi quảng cáo và doanh thu được đo ở 54 cửa hàng. Cửa hàng lớn thường quảng cáo nhiều hơn và có nhiều khách ghé hơn.",
        "The simple ad slope can reflect store size as well as advertising.|Hệ số quảng cáo trong hồi quy đơn có thể phản ánh cả quy mô cửa hàng.",
        "Describe it as an association unless a design or assumptions address the competing explanation.|Chỉ gọi đó là mối liên hệ nếu chưa có thiết kế hoặc giả định xử lý cách giải thích do quy mô.",
        "OLS necessarily isolates the causal effect of advertising.|OLS luôn tách được tác động nhân quả riêng của quảng cáo.",
        "Use a larger coefficient as proof that store size does not matter.|Lấy hệ số lớn hơn làm bằng chứng quy mô cửa hàng không quan trọng.",
      ),
      item(
        "One very distant x value has a small residual in the fitted sample.|Một quan sát có x rất xa phần còn lại nhưng phần dư trong mẫu nhỏ.",
        "A small residual does not rule out influence on the fitted slope.|Phần dư nhỏ không loại trừ khả năng quan sát đó làm đổi hệ số góc.",
        "Verify the observation and compare slope estimates with and without it as a sensitivity check.|Xác minh quan sát, rồi so hệ số góc khi có và khi không có điểm đó để kiểm tra độ nhạy.",
        "Only observations with large residuals can affect the slope.|Chỉ quan sát có phần dư lớn mới ảnh hưởng hệ số góc.",
        "Delete every observation with a small residual.|Xóa mọi quan sát có phần dư nhỏ.",
      ),
      item(
        "Two lines have equal sums of absolute residuals. Line A has a lower sum of squared residuals than line B.|Hai đường có tổng trị tuyệt đối phần dư bằng nhau. Đường A có tổng bình phương phần dư thấp hơn đường B.",
        "OLS prefers A to B under squared error.|Theo tiêu chí bình phương sai số, OLS xếp A tốt hơn B.",
        "Compare squared residuals on the same observed rows, not the signed residual total.|So tổng bình phương phần dư trên cùng các dòng, không so tổng phần dư có dấu.",
        "OLS treats the two lines as tied because their absolute-error totals match.|OLS xem hai đường như nhau vì tổng trị tuyệt đối phần dư bằng nhau.",
        "Evaluate each line on a different subset selected for its lower residuals.|Đánh giá mỗi đường trên một nhóm quan sát khác được chọn vì có phần dư nhỏ hơn.",
      ),
    ],
    match: pairs([
      [
        "Outcome coordinate on the fitted line at observed x|Tung độ trên đường hồi quy tại x quan sát",
        "Fitted value|Giá trị dự báo trong mẫu",
      ],
      [
        "Observed outcome minus that coordinate|Kết quả quan sát trừ tung độ trên đường",
        "Residual|Phần dư",
      ],
      [
        "Unobserved difference from the population conditional mean in a correctly specified mean model|Chênh lệch không quan sát được so với trung bình có điều kiện của tổng thể khi mô hình trung bình đúng",
        "Population disturbance|Sai số của mô hình tổng thể",
      ],
      [
        "Estimated change in fitted outcome per unit of x|Thay đổi ước tính của giá trị dự báo khi x tăng một đơn vị",
        "Slope|Hệ số góc",
      ],
      [
        "Vertical coordinate at x = 0|Tung độ tại x = 0",
        "Intercept|Hệ số chặn",
      ],
      [
        "Fraction of centered sample outcome variation explained by an intercept model|Phần biến thiên của kết quả quanh trung bình mẫu được mô hình có hệ số chặn giải thích",
        "R²|R²",
      ],
    ]),
    diagnose: pairs([
      [
        "Residuals curve systematically at both ends.|Phần dư có dạng cong ở cả hai đầu.",
        "Check whether a straight conditional mean is too restrictive.|Xem giả định trung bình có điều kiện là đường thẳng có quá hạn chế không.",
      ],
      [
        "Residual spread fans out across the fitted values.|Phần dư loe rộng dần theo giá trị dự báo.",
        "Investigate unequal conditional error variance.|Kiểm tra phương sai sai số có thay đổi theo điều kiện không.",
      ],
      [
        "Requested x is far beyond every observed x.|Giá trị x muốn dự báo nằm xa toàn bộ x đã quan sát.",
        "Flag extrapolation before quoting a prediction.|Cảnh báo ngoại suy trước khi công bố dự báo.",
      ],
      [
        "Most x values cluster together except for one remote observation.|Hầu hết giá trị x tập trung gần nhau, trừ một điểm rất xa.",
        "Verify the remote observation and check its influence on the fitted slope.|Xác minh điểm xa và kiểm tra ảnh hưởng lên hệ số góc.",
      ],
      [
        "A revised outcome column is expressed in cents instead of dollars.|Cột kết quả được đổi từ đô la sang xu.",
        "Convert estimated coefficients to comparable outcome units.|Quy đổi hệ số ước lượng về cùng đơn vị kết quả.",
      ],
      [
        "The predictor is identical for every sampled organization.|Biến giải thích nhận cùng một giá trị ở mọi tổ chức trong mẫu.",
        "Verify there is variation before fitting a separate slope.|Kiểm tra có biến thiên trước khi ước lượng hệ số riêng.",
      ],
    ]),
  },
} satisfies Record<string, ExamSection>;
