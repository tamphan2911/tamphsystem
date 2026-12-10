import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Choice,
  type Pair,
} from "../large-scale-data-analytics/review-builder";
import { baCourseId, t } from "./model";
import { professionEvidenceReview } from "./evidence-review";

const poolId = baCourseId + "-profession";
const distinction = [
  one(
    t(
      "A hospital buyer wants a tablet at every receiving dock. Staff actually need to confirm delivery before ending a shift. Which statement is a need?",
      "Bộ phận mua sắm muốn mỗi bến nhận hàng có một máy tính bảng. Nhân viên cần xác nhận giao hàng trước khi hết ca. Câu nào nêu nhu cầu?",
    ),
    t(
      "Staff need to tell whether a delivery was recorded before they leave.",
      "Nhân viên cần biết hàng đã được ghi nhận trước khi hết ca.",
    ),
    t("Buy a tablet for each dock.", "Mua máy tính bảng cho từng bến."),
    t("Use screens at the dock entrance.", "Đặt màn hình ở cửa bến."),
    t("Order all tablets this month.", "Đặt mua toàn bộ máy trong tháng."),
  ),
  one(
    t(
      "A library must cut return-counter waits. Which item describes a design?",
      "Thư viện cần rút ngắn thời gian chờ trả sách. Mục nào mô tả thiết kế?",
    ),
    t(
      "Install a self-return kiosk beside the entrance.",
      "Đặt máy trả sách tự động gần cửa vào.",
    ),
    t("Reduce waiting at peak hours.", "Giảm chờ vào giờ cao điểm."),
    t(
      "Let patrons get confirmation after returns.",
      "Cho người đọc biết sách đã được trả.",
    ),
    t("Measure current waiting time.", "Đo thời gian chờ hiện tại."),
  ),
  one(
    t(
      "Which statement is a transition requirement for a print-room booking service?",
      "Câu nào là yêu cầu chuyển đổi cho dịch vụ đặt phòng in?",
    ),
    t(
      "Move unresolved reservations to the new register before cutover.",
      "Chuyển lượt đặt chưa xử lý sang sổ mới trước khi chuyển hệ thống.",
    ),
    t(
      "Confirm a booking whenever a slot is reserved.",
      "Xác nhận mỗi lần giữ một khung giờ.",
    ),
    t(
      "Make cancellations visible within five minutes.",
      "Hiện lượt hủy trong vòng năm phút.",
    ),
    t(
      "Let the floor supervisor see bookings daily.",
      "Cho quản lý tầng xem lượt đặt mỗi ngày.",
    ),
  ),
  one(
    t(
      "A help desk wants students to identify the owner of an open request. Which requirement leaves implementation open?",
      "Bộ phận hỗ trợ muốn sinh viên biết ai phụ trách yêu cầu còn mở. Câu nào không áp đặt cách làm?",
    ),
    t(
      "Students can obtain the current responsible role for each of their open requests.",
      "Sinh viên có thể tra vai trò đang phụ trách từng yêu cầu chưa giải quyết của mình.",
    ),
    t("Add a red tile to the home page.", "Thêm một ô đỏ ở trang đầu."),
    t(
      "Send a PDF to every student every Monday.",
      "Gửi PDF cho mọi sinh viên vào thứ Hai.",
    ),
    t(
      "Put two extra monitors in the office.",
      "Đặt thêm hai màn hình trong văn phòng.",
    ),
  ),
  one(
    t(
      "A team wants to lower the rate of duplicate orders. Which information describes the context?",
      "Một nhóm muốn giảm tỷ lệ đơn bị ghi trùng. Thông tin nào mô tả bối cảnh?",
    ),
    t(
      "The warehouse shares a terminal across two shifts without reliable connectivity.",
      "Kho dùng chung một máy giữa hai ca và kết nối không ổn định.",
    ),
    t("Use a second sign-in screen.", "Dùng màn hình đăng nhập thứ hai."),
    t("Buy new phones.", "Mua điện thoại mới."),
    t(
      "The sponsor approves a software budget.",
      "Người bảo trợ duyệt ngân sách phần mềm.",
    ),
  ),
  one(
    t(
      "Which requirement gives a testable quality measure for a status page?",
      "Yêu cầu nào cho chỉ số chất lượng có thể kiểm tra đối với trang trạng thái?",
    ),
    t(
      "At the agreed test load, at least 95 of 100 status requests return in two seconds or less.",
      "Ở mức tải thử đã thống nhất, ít nhất 95 trong 100 lượt tra trả kết quả trong tối đa hai giây.",
    ),
    t("The system shall look modern.", "Hệ thống phải trông hiện đại."),
    t("Status must be very fast.", "Tra cứu phải rất nhanh."),
    t(
      "Use the framework that the manager prefers.",
      "Dùng bộ công cụ quản lý thích.",
    ),
  ),
  one(
    t(
      "A volunteer should be able to find their own shift without calling an organizer. What kind of statement is this?",
      "Tình nguyện viên cần tự tra được ca của mình mà không gọi ban tổ chức. Đây là loại phát biểu nào?",
    ),
    t("A stakeholder requirement.", "Yêu cầu của một bên liên quan."),
    t("A choice of database.", "Lựa chọn cơ sở dữ liệu."),
    t("A temporary migration task.", "Công việc chuyển dữ liệu một lần."),
    t("An actual outcome measurement.", "Số đo kết quả thực tế."),
  ),
  one(
    t(
      "A service says it will 'improve communication.' Which version makes the business outcome clearer?",
      "Đơn vị nói muốn “cải thiện trao đổi thông tin”. Cách viết nào làm mục tiêu rõ hơn?",
    ),
    t(
      "Reduce the share of eligible cases with repeat status inquiries within two working days.",
      "Giảm tỷ lệ hồ sơ thuộc phạm vi có lượt hỏi lại trong hai ngày làm việc.",
    ),
    t("Use large green icons.", "Dùng biểu tượng xanh cỡ lớn."),
    t("Create a new chat room.", "Tạo phòng trò chuyện mới."),
    t("Send a message every morning.", "Gửi tin nhắn mỗi sáng."),
  ),
  one(
    t(
      "A safety procedure requires two independent checks before release. Is that automatically a design choice?",
      "Quy trình an toàn yêu cầu hai lần kiểm độc lập trước khi cho phép xuất hàng. Có mặc định đó là lựa chọn thiết kế không?",
    ),
    t(
      "No. Verify the governing source; it can be a binding constraint even if several designs satisfy it.",
      "Không. Hãy xác minh căn cứ; điều đó có thể bắt buộc dù có nhiều cách đáp ứng.",
    ),
    t(
      "Yes; every constraint is only a design preference.",
      "Có; ràng buộc nào cũng chỉ là sở thích thiết kế.",
    ),
    t("Yes, so remove the second check.", "Có, nên bỏ lần kiểm thứ hai."),
    t(
      "No, so it proves a specific vendor must be chosen.",
      "Không, nên chắc chắn phải chọn một nhà cung cấp cụ thể.",
    ),
  ),
  one(
    t(
      "Which item is an outcome for a workshop worker, rather than a feature count?",
      "Mục nào là kết quả đối với thợ xưởng, không phải số tính năng?",
    ),
    t(
      "Workers can confirm approved tool requests without making a second trip.",
      "Thợ xác nhận yêu cầu dụng cụ đã được duyệt mà không phải đi thêm một chuyến.",
    ),
    t(
      "Five widgets appear on the page.",
      "Trang hiện năm thành phần giao diện.",
    ),
    t("Two tabs were added.", "Đã thêm hai thẻ."),
    t("Four tables were created.", "Đã tạo bốn bảng."),
  ),
] satisfies Choice[];

const evidence = [
  one(
    t(
      "The survey was offered only on daytime shifts. Which section of the brief should record this?",
      "Khảo sát chỉ làm vào ca ngày. Cần ghi điều này ở phần nào của đề xuất?",
    ),
    t("Evidence scope and limits.", "Phạm vi và giới hạn của bằng chứng."),
    t("Proof the night shift agrees.", "Bằng chứng ca tối đồng ý."),
    t("Approved requirements.", "Yêu cầu đã duyệt."),
    t("Signed spending approval.", "Phê duyệt chi đã ký."),
  ),
  one(
    t(
      "A helpful administrator endorses a redesign but cannot change policy. Who should authorize the redesign?",
      "Một quản trị viên ủng hộ sửa quy trình nhưng không có quyền đổi quy định. Ai cần phê duyệt?",
    ),
    t(
      "The role named as decision owner under the policy.",
      "Vai trò được giao quyền quyết theo quy định.",
    ),
    t("The person who sent the most comments.", "Người góp nhiều ý kiến nhất."),
    t(
      "The person with the highest number of completed forms.",
      "Người hoàn thành nhiều biểu mẫu nhất.",
    ),
    t(
      "The analyst because they recorded the endorsement.",
      "Chuyên viên vì đã ghi nhận sự ủng hộ.",
    ),
  ),
  one(
    t(
      "The test log says 24 of 30 packets showed a printed reference number. Which is an observation?",
      "Nhật ký thử ghi 24 trong 30 hồ sơ có mã được in ra. Câu nào là quan sát?",
    ),
    t(
      "Twenty-four of the thirty tested packets showed a printed reference.",
      "24 trong 30 hồ sơ đã thử có mã in ra.",
    ),
    t(
      "Every production letter will contain a reference.",
      "Mọi thư khi triển khai đều có mã.",
    ),
    t("All users prefer printing.", "Mọi người đều thích dùng bản in."),
    t(
      "A new printer will fix every missing number.",
      "Máy in mới sẽ khắc phục mọi trường hợp thiếu mã.",
    ),
  ),
  one(
    t(
      "A request can generate three calls in the same day. What does a count of distinct requests with a call measure?",
      "Một yêu cầu có thể phát sinh ba cuộc gọi trong ngày. Đếm mã yêu cầu khác nhau có cuộc gọi cho biết gì?",
    ),
    t(
      "How many requests generated at least one call.",
      "Có bao nhiêu yêu cầu làm phát sinh ít nhất một cuộc gọi.",
    ),
    t("Total call workload.", "Tổng số cuộc gọi phải xử lý."),
    t("How long each call took.", "Thời lượng mỗi cuộc gọi."),
    t(
      "How many users could never make a call.",
      "Số người không thể gọi được.",
    ),
  ),
  one(
    t(
      "A paper service becomes online-only. Which stakeholder should be included even with no formal authority?",
      "Dịch vụ từ nộp giấy chuyển sang chỉ nhận trực tuyến. Cần hỏi nhóm nào dù họ không có quyền duyệt?",
    ),
    t(
      "People who depend on the paper channel.",
      "Những người đang phụ thuộc kênh giấy.",
    ),
    t("Only software purchasers.", "Chỉ người mua phần mềm."),
    t(
      "Only staff who already use both channels.",
      "Chỉ người đã dùng được cả hai kênh.",
    ),
    t(
      "Only the person who requested the switch.",
      "Chỉ người đề nghị chuyển đổi.",
    ),
  ),
  one(
    t(
      "A draft says the new process will reduce all disputes. No sample has been observed. How should the claim be recorded?",
      "Bản nháp nói quy trình mới sẽ giảm mọi tranh chấp. Chưa quan sát mẫu nào. Nên ghi nhận định này thế nào?",
    ),
    t(
      "As an assumption that needs a defined test.",
      "Là giả định cần một phép thử rõ ràng.",
    ),
    t("As a verified observation.", "Là quan sát đã xác minh."),
    t("As a binding mandate.", "Là nghĩa vụ bắt buộc."),
    t("As a measured baseline.", "Là mức ban đầu đã đo."),
  ),
  one(
    t(
      "Two teams use the same cohort. One counts approvals; the other counts completed transfers. What do the two totals represent?",
      "Hai nhóm xét cùng tập hồ sơ. Một bên đếm phê duyệt, một bên đếm tiền đã chuyển xong. Hai tổng nói lên điều gì?",
    ),
    t(
      "Two different events in the process.",
      "Hai sự kiện khác nhau trong quy trình.",
    ),
    t("Two interchangeable totals.", "Hai số có thể dùng thay nhau."),
    t("Proof of poor data entry.", "Bằng chứng nhập dữ liệu kém."),
    t(
      "Evidence that approvals always equal transfers.",
      "Bằng chứng duyệt bao nhiêu thì luôn chuyển bấy nhiêu.",
    ),
  ),
  one(
    t(
      "One role approves spending and another owns the workflow. How should the decisions be recorded?",
      "Một vai trò duyệt chi, vai trò khác phụ trách quy trình. Nên ghi hai quyết định thế nào?",
    ),
    t(
      "As separate decisions with named authorities.",
      "Tách thành hai quyết định với thẩm quyền rõ.",
    ),
    t(
      "As one undifferentiated approval.",
      "Gộp thành một phê duyệt không phân biệt.",
    ),
    t(
      "Only under the name of the analyst.",
      "Chỉ ghi tên chuyên viên phân tích.",
    ),
    t("As user preferences.", "Ghi thành sở thích người dùng."),
  ),
  one(
    t(
      "Nine of 45 fully observed cases had a repeat visit. One of five partially observed cases also did. What is the incidence at the stated window?",
      "9 trong 45 hồ sơ đủ thời gian có lượt quay lại. Một trong 5 hồ sơ chưa đủ thời gian cũng có. Tỷ lệ trong cửa sổ đã nêu là bao nhiêu?",
    ),
    t("9/45 = 20%.", "9/45 = 20%."),
    t("10/45 ≈ 22%.", "10/45 ≈ 22%."),
    t("9/50 = 18%.", "9/50 = 18%."),
    t(
      "1/5 = 20%, using only pending cases.",
      "1/5 = 20%, chỉ dùng nhóm còn chờ.",
    ),
  ),
  one(
    t(
      "Feedback improved, but the number of transactions sent without required verification rose. Which measure serves as the guardrail?",
      "Phản hồi tốt hơn nhưng số giao dịch được chuyển đi dù chưa kiểm tra bắt buộc lại tăng. Chỉ số nào là giới hạn bảo vệ?",
    ),
    t(
      "The rate or number sent without required verification, as defined in the decision.",
      "Tỷ lệ hoặc số giao dịch chuyển đi chưa kiểm tra, theo cách đo đã thống nhất.",
    ),
    t("The count of praise comments only.", "Chỉ số lời khen."),
    t("The number of prototype screens.", "Số màn hình nguyên mẫu."),
    t("The size of the budget proposal.", "Quy mô dự toán."),
  ),
] satisfies Choice[];

const scenarios = [
  {
    name: t("tool reservation", "đặt dụng cụ"),
    input: t(
      "An old desk has 60 fully observed reservations with 18 repeats. A trial has 75 with 15 repeats. Incomplete handoffs rise.",
      "Quầy cũ có 60 lượt đặt theo dõi đủ, 18 lượt bị hỏi lại. Thử nghiệm có 75 lượt, 15 lượt bị hỏi lại. Tỷ lệ bàn giao thiếu tăng.",
    ),
    first: t(
      "Repeat incidence falls from 30% to 20%.",
      "Tỷ lệ bị hỏi lại giảm từ 30% xuống 20%.",
    ),
    second: t(
      "Recheck the incompleteness guardrail before expanding.",
      "Kiểm tra lại giới hạn về bàn giao thiếu trước khi mở rộng.",
    ),
  },
  {
    name: t("library pickup", "nhận sách thư viện"),
    input: t(
      "An app eliminates six phone calls in a trial, but patrons without phones cannot confirm pickup. Phone-only service violates an agreed access constraint.",
      "Ứng dụng giảm sáu cuộc gọi trong lần thử, nhưng người không có điện thoại không xác nhận được việc nhận sách. Chỉ dùng điện thoại vi phạm điều kiện tiếp cận đã thống nhất.",
    ),
    first: t(
      "The constraint is not satisfied.",
      "Điều kiện tiếp cận chưa đạt.",
    ),
    second: t(
      "Test a second confirmation path for the excluded group.",
      "Thử thêm cách xác nhận cho nhóm bị bỏ sót.",
    ),
  },
  {
    name: t("supplier invoice", "hóa đơn bên bán"),
    input: t(
      "A reviewer says 12 invoices were accepted, while suppliers say only nine were paid. Both reports use the same cutoff but different events.",
      "Bên xét duyệt nói đã nhận 12 hóa đơn, nhà cung cấp nói mới nhận tiền 9 khoản. Hai báo cáo cùng mốc chốt nhưng đếm hai sự kiện.",
    ),
    first: t(
      "Acceptance and payment are different states.",
      "Nhận hóa đơn và trả tiền là hai trạng thái khác nhau.",
    ),
    second: t(
      "Match invoice IDs and timestamps before diagnosing the gap.",
      "Khớp mã và các mốc trước khi kết luận vướng ở đâu.",
    ),
  },
  {
    name: t("laboratory permits", "giấy phép dùng phòng thí nghiệm"),
    input: t(
      "The analyst and users want an automated permit step. The safety owner must authorize rule changes; the sponsor approves purchases only.",
      "Chuyên viên và người dùng muốn tự động hóa cấp phép. Người phụ trách an toàn duyệt đổi quy tắc; người bảo trợ chỉ duyệt mua sắm.",
    ),
    first: t(
      "The analyst can recommend the change without approving it.",
      "Chuyên viên có thể đề xuất mà không tự duyệt.",
    ),
    second: t(
      "The safety owner must decide on the changed rule.",
      "Người phụ trách an toàn quyết việc đổi quy tắc.",
    ),
  },
  {
    name: t("shipping desk", "quầy gửi hàng"),
    input: t(
      "Ten of 40 records are missing a receipt. It is unknown whether the cause is unclear instructions or an unavailable document. The sponsor proposes new wording.",
      "10 trong 40 hồ sơ thiếu chứng từ. Chưa rõ do hướng dẫn khó hiểu hay không lấy được chứng từ. Người bảo trợ đề xuất đổi câu chữ.",
    ),
    first: t(
      "The missing-record count is an observation for the sample.",
      "Số hồ sơ thiếu là quan sát trong phạm vi mẫu.",
    ),
    second: t(
      "Test the cause and whether the revised wording helps.",
      "Kiểm tra nguyên nhân và câu chữ mới có giúp không.",
    ),
  },
  {
    name: t("housing queue", "hàng chờ đăng ký chỗ ở"),
    input: t(
      "Nine residents called, including three who called twice. Counts are based on distinct resident IDs, and all 30 residents were observed for the full window.",
      "Chín người gọi, trong đó ba người gọi hai lần. Danh sách có mã riêng cho từng người; cả 30 đều được theo dõi đủ kỳ.",
    ),
    first: t("Incidence is 9/30.", "Tỷ lệ người đã gọi là 9/30."),
    second: t(
      "The known workload is twelve calls.",
      "Khối lượng quan sát được là 12 cuộc gọi.",
    ),
  },
  {
    name: t("equipment tracking", "theo dõi thiết bị"),
    input: t(
      "Teams must move open checkout records before launch and thereafter allow users to see whether each item is still on loan.",
      "Các nhóm phải chuyển hồ sơ mượn còn mở trước khi triển khai. Sau đó người dùng cần xem thiết bị nào đang được mượn.",
    ),
    first: t(
      "Moving open records is a transition requirement.",
      "Chuyển hồ sơ còn mở là yêu cầu chuyển đổi.",
    ),
    second: t(
      "Showing current loan status is ongoing behavior.",
      "Hiện trạng thái mượn là chức năng thường xuyên.",
    ),
  },
  {
    name: t("maintenance inspection", "kiểm tra bảo trì"),
    input: t(
      "Between two samples, the baseline includes nights but the pilot only covers days. Failure rates in the two samples differ.",
      "Mẫu trước thử gồm cả ca tối, mẫu thử chỉ có ca ngày. Tỷ lệ lỗi của hai mẫu khác nhau.",
    ),
    first: t(
      "The sampled populations are not comparable as given.",
      "Hai nhóm mẫu hiện chưa so trực tiếp được.",
    ),
    second: t(
      "Compare the common day shifts or measure the missing shifts.",
      "So phần ca ngày chung hoặc thu thêm số liệu ca còn thiếu.",
    ),
  },
  {
    name: t("student advising", "tư vấn sinh viên"),
    input: t(
      "The school can give a printed queue number or an email confirmation. A phone-only service would exclude students with unreliable mobile access.",
      "Trường có thể phát số giấy hoặc xác nhận qua email. Chỉ dùng điện thoại sẽ loại người không truy cập di động ổn định.",
    ),
    first: t(
      "Keep the ability to identify a place in the queue as the requirement.",
      "Giữ yêu cầu biết vị trí trong hàng chờ.",
    ),
    second: t(
      "Compare both accessible designs before choosing.",
      "So cả hai phương án tiếp cận được trước khi chọn.",
    ),
  },
  {
    name: t("case closure", "đóng hồ sơ"),
    input: t(
      "Staff recorded 20 closures. Only 12 eligible files reached the agreed observation deadline, and six of those were closed on time.",
      "Nhân viên ghi 20 lượt đóng. Chỉ 12 hồ sơ thuộc phạm vi đã đến hết kỳ theo dõi, trong đó 6 đóng đúng hạn.",
    ),
    first: t(
      "On-time closure is 6/12 for the stated window.",
      "Tỷ lệ đúng hạn là 6/12 trong kỳ đã nêu.",
    ),
    second: t(
      "Report 20 closures separately from fixed-window performance.",
      "Ghi riêng 20 lượt đóng với chỉ số kết quả ở cửa sổ cố định.",
    ),
  },
] as const;

const application = scenarios.map(({ name, input, first, second }) =>
  both(
    t(
      `For ${name[0]}: ${input[0]} Select two defensible statements.`,
      `Tình huống ${name[1]}: ${input[1]} Chọn hai nhận định có căn cứ.`,
    ),
    first,
    second,
    t(
      "The observation alone proves the preferred technology caused the result.",
      "Chỉ quan sát trên đã chứng minh công nghệ được ưa thích là nguyên nhân.",
    ),
    t(
      "The team may remove all cases that disagree without reporting the change.",
      "Nhóm có thể loại mọi hồ sơ cho kết quả trái ý mà không cần báo.",
    ),
  ),
);

const decision = scenarios.map(({ name, first, second }) =>
  both(
    t(
      `At a different site considering ${name[0]}, a stakeholder forwards the following proposed decision notes without the source records: “${first[0]}” and “${second[0]}” What two checks should the analyst make before applying the notes at that site?`,
      `Một cơ sở khác đang xem xét ${name[1]}. Họ nhận hai ghi chú mà không có hồ sơ nguồn: “${first[1]}” và “${second[1]}” Trước khi áp dụng ở đó, cần kiểm tra hai điều nào?`,
    ),
    t(
      "Verify that the new site's operating constraints actually permit the second action.",
      "Xác minh điều kiện vận hành ở cơ sở mới có cho phép hành động thứ hai không.",
    ),
    t(
      "Check the underlying evidence, definitions and population for the first statement.",
      "Đối chiếu bằng chứng, định nghĩa và nhóm dữ liệu dùng cho nhận định thứ nhất.",
    ),
    t(
      "Treat a forwarded message as authorization.",
      "Coi tin nhắn chuyển tiếp là căn cứ phê duyệt.",
    ),
    t(
      "Duplicate the proposed design without seeking new evidence.",
      "Sao chép phương án mà không cần lấy bằng chứng mới.",
    ),
  ),
);

const counterexamples = [
  [
    t(
      "A pilot combined counters, but the baseline excluded the busiest counter.",
      "Kỳ thử gộp các quầy, nhưng số ban đầu bỏ quầy đông nhất.",
    ),
    t(
      "Rebuild the baseline on the same counters.",
      "Lập lại số ban đầu cho cùng các quầy.",
    ),
    t(
      "Compare workload per counter as well as the campus total.",
      "So khối lượng từng quầy và tổng toàn cơ sở.",
    ),
    t(
      "Apply the old count to the expanded population without adjustment.",
      "Áp số cũ lên phạm vi mở rộng, không điều chỉnh.",
    ),
    t(
      "Assume the busiest counter had no repeat requests.",
      "Giả định quầy đông nhất không có lượt hỏi lại.",
    ),
  ],
  [
    t(
      "An approved provider can send notices, but the only tested path needs a smartphone.",
      "Nhà cung cấp đã được duyệt có thể gửi thông báo, nhưng cách duy nhất đã thử cần điện thoại thông minh.",
    ),
    t(
      "Retain the verified access rule when comparing designs.",
      "Giữ quy định tiếp cận đã xác minh khi so phương án.",
    ),
    t(
      "Test a different channel with people who cannot use the first.",
      "Thử kênh khác với người không dùng được kênh đầu.",
    ),
    t(
      "Use approval of the supplier to waive accessibility.",
      "Dùng việc đã duyệt nhà cung cấp để bỏ điều kiện tiếp cận.",
    ),
    t(
      "Exclude people without a phone from the outcome measure.",
      "Loại người không có điện thoại khỏi số đo.",
    ),
  ],
  [
    t(
      "In a sample of 40 claims, 30 show a payment order. Only 24 show receipt by the claimant. Six orders have no reliable receipt time.",
      "Trong mẫu 40 hồ sơ, 30 hồ sơ có lệnh chi. Chỉ 24 có xác nhận người nộp nhận tiền. Sáu lệnh còn lại không có giờ nhận đáng tin.",
    ),
    t(
      "Report 24 verified receipts without assuming the other orders failed.",
      "Báo 24 khoản đã xác nhận nhận tiền, không mặc định các lệnh còn lại thất bại.",
    ),
    t(
      "Reconcile the six unmatched orders with independent confirmation.",
      "Đối chiếu sáu lệnh chưa khớp với nguồn xác nhận độc lập.",
    ),
    t(
      "Report all thirty orders as completed receipts.",
      "Báo cả 30 lệnh là đã nhận tiền.",
    ),
    t("Report sixteen rejected payments.", "Báo 16 khoản chi bị từ chối."),
  ],
  [
    t(
      "A sponsor approves a trial budget but an independent owner has not approved changing the required checks.",
      "Người bảo trợ duyệt kinh phí thử, nhưng đầu mối độc lập chưa cho phép đổi các bước kiểm bắt buộc.",
    ),
    t(
      "Keep the required checks unchanged until the right owner decides.",
      "Giữ nguyên bước kiểm đến khi người có quyền quyết.",
    ),
    t(
      "Record the funding and rule decisions separately.",
      "Ghi riêng quyết định cấp kinh phí và đổi quy trình.",
    ),
    t(
      "Use the budget approval as a waiver of the controls.",
      "Dùng duyệt chi như giấy miễn bước kiểm.",
    ),
    t(
      "Record workflow approval under the sponsor even though it did not occur.",
      "Ghi đã duyệt quy trình dưới tên người bảo trợ dù chưa có.",
    ),
  ],
  [
    t(
      "The only evidence of an input problem is a complaint submitted during an outage.",
      "Bằng chứng duy nhất về vấn đề nhập liệu là một khiếu nại gửi lúc hệ thống bị gián đoạn.",
    ),
    t(
      "Record the complaint and the outage as part of its context.",
      "Ghi khiếu nại và đợt gián đoạn như bối cảnh đi kèm.",
    ),
    t(
      "Check whether the issue recurs during ordinary operation before changing the form.",
      "Xem lỗi có lặp lại lúc vận hành bình thường không trước khi sửa biểu mẫu.",
    ),
    t(
      "Declare that the form alone caused every failure.",
      "Kết luận chỉ biểu mẫu gây mọi lỗi.",
    ),
    t(
      "Remove the complaint because it is not a representative sample.",
      "Bỏ khiếu nại vì không phải mẫu đại diện.",
    ),
  ],
  [
    t(
      "Five distinct requesters generated eleven calls. A previous month had nine requesters and ten calls, on equal eligible populations.",
      "Năm người khác nhau gọi 11 lượt. Tháng trước có chín người gọi 10 lượt; số người thuộc phạm vi hai tháng bằng nhau.",
    ),
    t(
      "Incidence is lower in the later month.",
      "Tỷ lệ người gọi thấp hơn vào tháng sau.",
    ),
    t(
      "The workload measured in calls is higher.",
      "Khối lượng tính theo lượt gọi lại cao hơn.",
    ),
    t(
      "Fewer people called, so total call workload necessarily fell.",
      "Ít người gọi hơn thì khối lượng chắc chắn giảm.",
    ),
    t("Treat eleven calls as eleven people.", "Coi 11 lượt gọi là 11 người."),
  ],
  [
    t(
      "After moving open claims, the two registers show equal balances but different claim IDs.",
      "Sau khi chuyển hồ sơ còn mở, hai sổ có tổng dư bằng nhau nhưng mã hồ sơ khác.",
    ),
    t(
      "Reconcile by claim ID before accepting migration.",
      "Đối chiếu từng mã trước khi nghiệm thu chuyển dữ liệu.",
    ),
    t(
      "Keep the one-time acceptance separate from ongoing status checks.",
      "Tách nghiệm thu chuyển một lần khỏi kiểm tra trạng thái về sau.",
    ),
    t(
      "Accept the transfer because the portfolio totals match.",
      "Nghiệm thu vì tổng danh mục bằng nhau.",
    ),
    t(
      "Drop identifiers from the acceptance results.",
      "Bỏ mã hồ sơ khỏi kết quả nghiệm thu.",
    ),
  ],
  [
    t(
      "The pilot claims show a two-day result, but several are only one day old at the reporting cutoff.",
      "Báo cáo thử ghi kết quả hai ngày, nhưng đến giờ chốt có nhiều hồ sơ mới một ngày.",
    ),
    t(
      "Show the pending cases separately.",
      "Ghi riêng nhóm chưa đủ thời gian.",
    ),
    t(
      "Compare fixed-window results only for fully observed eligible cases.",
      "Chỉ so kết quả cùng cửa sổ trên hồ sơ đã đủ thời gian theo dõi.",
    ),
    t(
      "Classify every pending case as a success.",
      "Ghi mọi hồ sơ chưa đủ ngày là thành công.",
    ),
    t(
      "Add only pending cases with favorable outcomes.",
      "Chỉ thêm hồ sơ chưa đủ ngày nếu cho kết quả tốt.",
    ),
  ],
  [
    t(
      "Two designs reach the same target. One saves analyst time but transfers work to clerks who were not consulted.",
      "Hai phương án đều đạt mục tiêu. Một cách giảm việc cho chuyên viên nhưng chuyển việc sang nhân viên quầy chưa được hỏi.",
    ),
    t(
      "Measure transferred effort as well as the original saving.",
      "Đo công việc chuyển sang quầy cùng phần tiết kiệm ban đầu.",
    ),
    t(
      "Consult the affected clerks before recommending adoption.",
      "Hỏi nhân viên quầy chịu ảnh hưởng trước khi đề xuất áp dụng.",
    ),
    t(
      "Write that no one bears extra cost.",
      "Ghi không ai phải gánh thêm chi phí.",
    ),
    t(
      "Label the higher total effort as a confirmed gain.",
      "Ghi tổng công cao hơn là lợi ích đã xác nhận.",
    ),
  ],
  [
    t(
      "A team wants to roll out an intake change despite an increase in incomplete cases being forwarded.",
      "Nhóm muốn mở rộng cách nhận hồ sơ dù số trường hợp thiếu vẫn bị chuyển tăng.",
    ),
    t(
      "Check whether the rate rose on comparable cases, not just the raw count.",
      "Kiểm tra tỷ lệ trên nhóm so được, không chỉ số đếm.",
    ),
    t(
      "If the agreed guardrail is breached, diagnose and retest before rollout.",
      "Nếu vượt giới hạn đã thống nhất, tìm nguyên nhân rồi thử lại trước khi mở rộng.",
    ),
    t(
      "Remove the guardrail after seeing the result.",
      "Bỏ giới hạn sau khi thấy kết quả.",
    ),
    t(
      "Suppress the incomplete counts in the brief.",
      "Không đưa số hồ sơ thiếu vào đề xuất.",
    ),
  ],
] as const;

const match: Pair[] = [
  [
    t(
      "More refund questions after a deadline change",
      "Thắc mắc hoàn tiền tăng sau khi đổi hạn",
    ),
    t(
      "An observed event; the cause remains unverified.",
      "Quan sát đã ghi nhận, chưa biết nguyên nhân.",
    ),
  ],
  [
    t(
      "A clerk needs the current approval stage",
      "Nhân viên cần biết bước duyệt hiện tại",
    ),
    t("A stakeholder requirement.", "Yêu cầu của bên liên quan."),
  ],
  [
    t(
      "Show the current stage after receiving a valid ID",
      "Hiện bước duyệt khi nhận mã hợp lệ",
    ),
    t("Functional behavior.", "Hành vi chức năng."),
  ],
  [
    t(
      "At least 95 of 100 queries finish within two seconds",
      "Ít nhất 95 trong 100 lượt tra xong trong hai giây",
    ),
    t("Measurable performance quality.", "Yêu cầu hiệu năng có thể đo."),
  ],
  [
    t(
      "Copy unresolved records once at launch",
      "Chuyển hồ sơ chưa xong một lần lúc mở",
    ),
    t("Transition requirement.", "Yêu cầu chuyển đổi."),
  ],
  [
    t(
      "A department can authorize an extra expenditure",
      "Đơn vị được quyền duyệt một khoản chi thêm",
    ),
    t(
      "A decision authority, not a source of firsthand user evidence.",
      "Thẩm quyền quyết, không phải bằng chứng trực tiếp thay cho người dùng.",
    ),
  ],
];
const diagnose: Pair[] = [
  [
    t(
      "Night users were omitted from a daytime trial",
      "Thử ca ngày bỏ sót người dùng ca tối",
    ),
    t(
      "Check applicability with night users before generalizing.",
      "Kiểm tra với người dùng ca tối trước khi áp kết luận rộng hơn.",
    ),
  ],
  [
    t(
      "A requirement names a vendor but no verified rule forces that choice",
      "Yêu cầu chỉ định nhà cung cấp mà không có quy định đã xác minh",
    ),
    t(
      "Rewrite it as an outcome and compare possible implementations.",
      "Viết lại thành điều cần đạt rồi so các phương án.",
    ),
  ],
  [
    t(
      "A case-level improvement report uses call counts as the numerator",
      "Báo cáo tỷ lệ hồ sơ dùng số cuộc gọi làm tử số",
    ),
    t(
      "Count distinct in-scope IDs with an event; retain calls as workload.",
      "Đếm mã thuộc phạm vi có sự kiện; ghi riêng số cuộc gọi để đo khối lượng.",
    ),
  ],
  [
    t(
      "The support manager confirms workflow but cannot authorize procurement",
      "Quản lý hỗ trợ xác nhận nghiệp vụ nhưng không có quyền mua sắm",
    ),
    t(
      "Send the documented proposal to the named spending authority.",
      "Trình đề xuất có căn cứ cho người có thẩm quyền duyệt chi.",
    ),
  ],
  [
    t(
      "The baseline counts all channels but the pilot records only email",
      "Số trước thử gồm mọi kênh nhưng kỳ thử chỉ ghi email",
    ),
    t(
      "Align eligibility to the common channel or collect the missing channel.",
      "So trên cùng kênh hoặc thu dữ liệu kênh còn thiếu.",
    ),
  ],
  [
    t(
      "An option improves its main outcome but breaches the agreed error guardrail",
      "Phương án cải thiện kết quả chính nhưng vượt giới hạn sai sót",
    ),
    t(
      "Revise and retest before authorizing expansion.",
      "Sửa phương án rồi thử lại trước khi cho mở rộng.",
    ),
  ],
];

export function professionReview() {
  const pool = analyticsPool(poolId, {
    easy: [
      { key: "distinction", cases: distinction },
      { key: "evidence", cases: evidence },
    ],
    medium: [
      { key: "apply", cases: application },
      { key: "decision", cases: decision },
    ],
    hard: [
      { key: "scope-and-safeguards", cases: professionEvidenceReview },
      {
        key: "recommend",
        cases: scenarios.map(({ name, input, first, second }) =>
          both(
            t(
              `The team wants an immediate change for ${name[0]}. ${input[0]} Which interpretation and next step belong together in the brief?`,
              `Nhóm muốn thay đổi ngay việc ${name[1]}. ${input[1]} Nên ghi nhận định và bước tiếp theo nào cùng nhau trong đề xuất?`,
            ),
            first,
            second,
            t(
              "Waive all guardrails for the pilot.",
              "Bỏ mọi giới hạn bảo vệ ở lần thử.",
            ),
            t(
              "Describe the outcome as certain without checking scope.",
              "Coi kết quả chắc chắn mà không kiểm tra phạm vi.",
            ),
          ),
        ),
      },
      {
        key: "challenge",
        cases: counterexamples.map(([prompt, first, second, wrongA, wrongB]) =>
          both(
            t(
              prompt[0] + " Select two defensible actions.",
              prompt[1] + " Chọn hai việc có căn cứ.",
            ),
            first,
            second,
            wrongA,
            wrongB,
          ),
        ),
      },
    ],
    match,
    diagnose,
  });
  return composeAssessment(poolId + "-review", [pool], "SECTION_REVIEW");
}
