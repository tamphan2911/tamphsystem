import { bisReview } from "../business-information-systems/review";
import { item, pairs } from "../econometrics/exam-design";
import { studyDesign } from "./study-design";

const designs = [
  item(
    "A library log has one row per returned item, with a borrower ID and an overdue flag. The report asks which borrowers returned at least one item late.|Nhật ký thư viện có một dòng cho mỗi tài liệu trả, gồm mã người mượn và cờ trả trễ. Báo cáo cần biết người nào trả trễ ít nhất một tài liệu.",
    "The outcome belongs to borrowers; rows can repeat the same borrower.|Kết quả được xác định theo người mượn; nhiều dòng có thể cùng một người.",
    "Group by borrower ID and set a flag when any eligible item was late.|Gộp theo mã người mượn và đánh dấu nếu có ít nhất một tài liệu đủ điều kiện bị trả trễ.",
    "The fraction of overdue items is the fraction of borrowers who returned late.|Tỷ lệ tài liệu trả trễ chính là tỷ lệ người mượn từng trả trễ.",
    "Count every item as a new borrower so frequent borrowing is represented.|Đếm mỗi tài liệu là một người khác để phản ánh người mượn thường xuyên.",
  ),
  item(
    "A college codes study program as 10, 20, or 30 and priority as low, medium, or high. A report treats both fields as measurements.|Trường mã hóa ngành học là 10, 20 hoặc 30 và mức ưu tiên là thấp, vừa hoặc cao. Báo cáo coi cả hai trường là số đo.",
    "Program is nominal; priority is ordered but its intervals are not given.|Ngành học là biến định danh; ưu tiên có thứ tự nhưng chưa biết khoảng cách giữa các mức.",
    "Use counts or proportions by category and retain the ordering for priority.|Dùng số lượng hoặc tỷ lệ theo nhóm, giữ thứ tự đối với mức ưu tiên.",
    "Program code 30 measures three times as much program as code 10.|Mã ngành 30 đo lượng ngành gấp ba mã 10.",
    "Convert the priority labels to 1, 2 and 3 and assume the steps have equal size without checking.|Đổi mức ưu tiên thành 1, 2, 3 rồi mặc nhiên coi hai bước tăng bằng nhau.",
  ),
  item(
    "A transit file stores actual delay as zero if a bus was not late. It leaves delay blank if the route tracker was offline.|Tệp vận tải ghi độ trễ bằng 0 khi xe đúng giờ và để trống nếu thiết bị theo dõi tuyến mất kết nối.",
    "A zero describes an observed on-time bus; a blank does not establish punctuality.|Số 0 ghi một chuyến đúng giờ; ô trống không chứng minh xe đúng giờ.",
    "Retain zero when summarizing reported delays and show the count of eligible buses without data.|Giữ số 0 khi tóm tắt độ trễ đã ghi và báo số chuyến đủ điều kiện mà thiếu dữ liệu.",
    "Only late buses belong in a summary of delay for all observed buses.|Chỉ chuyến trễ mới thuộc tóm tắt độ trễ của toàn bộ chuyến quan sát được.",
    "Replace every tracker outage with zero minutes of delay.|Thay mọi trường hợp mất kết nối bằng độ trễ 0 phút.",
  ),
  item(
    "A school estimates students' commuting time by randomly selecting addresses in its dormitory directory. It includes no off-campus addresses.|Trường ước lượng thời gian đi học bằng cách rút ngẫu nhiên địa chỉ trong danh sách ký túc xá. Danh sách không có địa chỉ ngoài trường.",
    "Random selection within the dorm frame does not cover off-campus students.|Chọn ngẫu nhiên trong khung ký túc xá không bao phủ sinh viên ở ngoài trường.",
    "Extend the frame to include off-campus students or limit the claim to the covered population.|Mở rộng khung đến sinh viên ở ngoài trường hoặc giới hạn kết luận cho nhóm được bao phủ.",
    "The sample is representative of every student because selection was random.|Mẫu đại diện cho mọi sinh viên vì chọn ngẫu nhiên.",
    "Draw more addresses from the same directory to reach off-campus students.|Rút thêm địa chỉ từ cùng danh sách để tiếp cận sinh viên ngoài trường.",
  ),
  item(
    "A survey uses a full payroll roster. The night shift replies less often than the day shift, although both were selected.|Khảo sát dùng danh sách trả lương đầy đủ. Ca đêm trả lời ít hơn ca ngày dù cả hai đều có người được chọn.",
    "The loss after selection is differential nonresponse, not missing night-shift employees from the frame.|Thiếu số liệu sau khi chọn là không phản hồi khác nhau giữa các ca, không phải khung bỏ sót ca đêm.",
    "Report invitation and reply counts by shift and check whether follow-up changes the respondent mix.|Báo số mời và số trả lời theo ca, rồi kiểm việc liên hệ lại có thay đổi thành phần người trả lời không.",
    "Payroll inclusion establishes that each worker's opinion was measured.|Có tên trong bảng lương nghĩa là ý kiến của từng người đều đã đo.",
    "Treat the shift with fewer replies as if it was never eligible.|Coi ca ít phản hồi là không đủ điều kiện từ đầu.",
  ),
  item(
    "To measure attendance, a college picks six students at random in each study year. Study years have very different enrollments.|Muốn đo việc dự học, trường rút ngẫu nhiên sáu sinh viên trong mỗi năm học. Quy mô các năm học rất khác nhau.",
    "This is a stratified design with equal sample counts, not equal selection chances across years.|Đây là lấy mẫu phân tầng với số mẫu bằng nhau; cơ hội được chọn không bằng nhau giữa các năm.",
    "Use the population share of each study year to combine year-specific attendance rates.|Dùng tỷ trọng sinh viên của từng năm để kết hợp tỷ lệ dự học từng năm.",
    "It is a cluster sample because years are groups.|Đây là lấy mẫu cụm vì mỗi năm là một nhóm.",
    "Average the year rates equally to estimate the share among all students without checking year sizes.|Lấy trung bình đều các tỷ lệ để ước lượng tỷ lệ toàn trường mà không xét quy mô từng năm.",
  ),
  item(
    "A service audit selects five of forty offices randomly and reviews every eligible record from those five offices.|Đợt kiểm tra chọn ngẫu nhiên năm trong bốn mươi văn phòng rồi xem mọi hồ sơ đủ điều kiện ở năm văn phòng đó.",
    "This is a one-stage cluster sample of offices.|Đây là lấy mẫu cụm một giai đoạn ở cấp văn phòng.",
    "Retain the office ID to account for similarity among records from the same office.|Giữ mã văn phòng để tính đến việc hồ sơ cùng văn phòng có thể giống nhau.",
    "Every office contributes a random sample of its records.|Mọi văn phòng đều góp một mẫu ngẫu nhiên hồ sơ của mình.",
    "Treat all records as independent solely because the offices were randomly drawn.|Coi mọi hồ sơ độc lập chỉ vì đã rút văn phòng ngẫu nhiên.",
  ),
  item(
    "A travel survey randomly selects routes and then samples departures on each selected route.|Khảo sát đi lại rút ngẫu nhiên tuyến, sau đó rút chuyến đi trong từng tuyến đã chọn.",
    "There are two selection stages: route, then departure.|Có hai giai đoạn chọn: tuyến trước, chuyến sau.",
    "Document the selection rules for both stages, including any unequal chances.|Ghi cách chọn ở cả hai giai đoạn, kể cả trường hợp cơ hội chọn không bằng nhau.",
    "It is a simple random sample of departures because the second stage was random.|Đây là mẫu ngẫu nhiên đơn các chuyến vì giai đoạn sau chọn ngẫu nhiên.",
    "Drop route identifiers because they do not change how the data entered the sample.|Bỏ mã tuyến vì theo giả định mã tuyến không liên quan cách dữ liệu vào mẫu.",
  ),
  item(
    "Households choose whether to install insulation. Homes with insulation use less electricity, but those homes are also newer.|Hộ gia đình tự chọn có lắp cách nhiệt hay không. Nhà có cách nhiệt dùng ít điện hơn nhưng cũng thường là nhà mới hơn.",
    "House age is a plausible confounder; the observed comparison alone is associational.|Tuổi nhà có thể gây nhiễu; phép so sánh quan sát chỉ cho thấy mối liên hệ.",
    "Compare comparable homes or design a study with a credible intervention comparison before estimating an effect.|So các nhà tương đồng hoặc thiết kế phép so sánh can thiệp đáng tin cậy trước khi ước lượng tác động.",
    "The lower use proves the entire difference was caused by insulation.|Mức dùng thấp hơn chứng minh toàn bộ chênh lệch do cách nhiệt.",
    "Ignore house age because recording an explanatory variable is enough for a causal claim.|Bỏ qua tuổi nhà vì cứ đo biến giải thích là đủ để kết luận nhân quả.",
  ),
  item(
    "Volunteers are assigned randomly to two versions of an online form. Completion is measured the same way for both.|Người tình nguyện được phân ngẫu nhiên dùng một trong hai phiên bản biểu mẫu. Cả hai nhóm được đo hoàn tất theo cùng quy tắc.",
    "The design supports a causal comparison under its conditions but does not make volunteers representative.|Thiết kế hỗ trợ so sánh nhân quả trong điều kiện đã xét nhưng không làm nhóm tình nguyện đại diện.",
    "Check departures from assignment and missing outcomes; describe the actual recruited group.|Kiểm trường hợp không theo phân công và kết quả còn thiếu, rồi nêu rõ nhóm đã tuyển.",
    "Random assignment makes the volunteer sample representative of every resident.|Phân công ngẫu nhiên làm mẫu tình nguyện đại diện cho mọi cư dân.",
    "Do not report how volunteers were recruited because assignment handles recruitment too.|Không báo cách tuyển vì phân công đã xử lý cả việc tuyển mẫu.",
  ),
  item(
    "A town randomly samples households, then observes whether each household already composts and its weekly waste.|Thị trấn lấy mẫu hộ ngẫu nhiên rồi quan sát hộ đã ủ rác hữu cơ hay chưa và lượng rác hằng tuần.",
    "The sampling helps generalization if coverage and response are adequate; composting was not assigned.|Lấy mẫu giúp mở rộng kết luận nếu bao phủ và phản hồi phù hợp; việc ủ rác không được phân công.",
    "Report coverage and compare observed waste without describing the difference as the intervention effect.|Nêu phạm vi bao phủ và so lượng rác quan sát được mà không gọi chênh lệch là tác động can thiệp.",
    "Random sampling means composting was randomly assigned.|Lấy mẫu ngẫu nhiên nghĩa là hộ được phân công ủ rác ngẫu nhiên.",
    "Describe the full waste difference as caused by composting without checking household composition.|Gọi toàn bộ chênh lệch là do ủ rác mà không xét cơ cấu hộ.",
  ),
  item(
    "A training trial groups staff by experience, then randomly assigns the two training methods within each experience band.|Thử nghiệm đào tạo chia nhân viên theo mức kinh nghiệm, rồi phân công ngẫu nhiên hai phương pháp trong mỗi mức.",
    "The study blocks on experience and randomizes within blocks.|Nghiên cứu chia khối theo kinh nghiệm rồi phân công ngẫu nhiên trong từng khối.",
    "Compare the methods within experience bands using a common definition of the outcome.|So hai phương pháp trong từng mức kinh nghiệm theo cùng định nghĩa kết quả.",
    "Grouping by experience alone is the source of causal identification.|Chỉ riêng chia theo kinh nghiệm đã là cơ sở xác định nhân quả.",
    "Assign one method only to new staff and the other only to experienced staff to strengthen the block design.|Chỉ giao một cách cho nhân viên mới, cách kia cho người có kinh nghiệm để làm thiết kế chia khối tốt hơn.",
  ),
] as const;

const findings = pairs([
  [
    "One row per electricity meter rather than one row per household.|Mỗi dòng là một công tơ, không phải mỗi hộ.",
    "Unit of observation|Đơn vị quan sát",
  ],
  [
    "The building roster used to draw addresses.|Danh sách tòa nhà dùng để rút địa chỉ.",
    "Sampling frame|Khung chọn mẫu",
  ],
  [
    "A selected shop never replies despite follow-up.|Cửa hàng được chọn không trả lời dù đã liên hệ lại.",
    "Nonresponse after selection|Không phản hồi sau khi chọn",
  ],
  [
    "The ranking low, medium and high.|Thứ tự thấp, vừa và cao.",
    "Ordinal variable|Biến thứ bậc",
  ],
  [
    "Each district contributes a random selection of shops.|Mỗi địa bàn góp một nhóm cửa hàng lấy ngẫu nhiên.",
    "Stratified sampling|Lấy mẫu phân tầng",
  ],
  [
    "All shops are interviewed in some randomly selected districts.|Phỏng vấn mọi cửa hàng trong một số địa bàn chọn ngẫu nhiên.",
    "One-stage cluster sampling|Lấy mẫu cụm một giai đoạn",
  ],
  [
    "Existing opening hours influence both use of a delivery option and weekly sales.|Giờ mở cửa hiện tại ảnh hưởng cả việc dùng dịch vụ giao hàng lẫn doanh số tuần.",
    "Plausible confounding factor|Yếu tố gây nhiễu có thể có",
  ],
]);
const corrections = pairs([
  [
    "A join duplicates some warranty cases before the case-level rate is calculated.|Phép nối lặp một số hồ sơ bảo hành trước khi tính tỷ lệ theo hồ sơ.",
    "Restore one consistent outcome per eligible warranty ID.|Đưa về một kết quả nhất quán cho mỗi mã bảo hành đủ điều kiện.",
  ],
  [
    "Inspection scores are blank for several eligible buildings.|Điểm kiểm tra còn trống ở vài tòa nhà đủ điều kiện.",
    "Report observed scores and coverage separately; do not insert zeros.|Báo riêng điểm đã quan sát và độ bao phủ; không điền 0.",
  ],
  [
    "A phone survey excludes people with no phone from a citywide estimate.|Khảo sát điện thoại bỏ người không có điện thoại nhưng muốn ước lượng toàn thành phố.",
    "Expand contact methods or explicitly narrow the target population.|Mở thêm cách liên hệ hoặc thu hẹp rõ tổng thể mục tiêu.",
  ],
  [
    "Every cashier in one selected store received the same tool, but their outcomes are counted as separate treatment assignments.|Mọi thu ngân trong cùng cửa hàng nhận một công cụ, nhưng kết quả bị đếm như các lần phân công độc lập.",
    "Treat the store as the assignment unit and retain its clustering in the comparison.|Dùng cửa hàng làm đơn vị phân công và giữ cấu trúc cụm trong phép so.",
  ],
  [
    "Free-text ratings are coded with arbitrary IDs and then averaged.|Mức đánh giá được gán mã tùy ý rồi đem tính trung bình.",
    "Summarize the code categories without treating the ID as a magnitude.|Tóm tắt nhóm mã mà không coi mã là độ lớn.",
  ],
  [
    "A historical comparison cannot tell whether changing policy or changing demand produced an outcome difference.|So sánh lịch sử không tách được thay đổi chính sách khỏi thay đổi nhu cầu.",
    "Limit the causal claim or use an appropriate concurrent comparison.|Giới hạn kết luận nhân quả hoặc dùng nhóm so sánh đồng thời phù hợp.",
  ],
  [
    "Many randomly selected users never provide an outcome after assignment.|Nhiều người được chọn ngẫu nhiên không có kết quả sau khi phân công.",
    "Report loss to follow-up by assigned group and assess its effect on interpretation.|Báo hao hụt theo nhóm được phân công và đánh giá ảnh hưởng đến kết luận.",
  ],
]);

export const studyDesignReview = () =>
  bisReview(studyDesign.section.moduleId, designs, findings, corrections);
