import type { Pair } from "../large-scale-data-analytics/review-builder";
import type { BusinessExam } from "./exam-scenarios";
import type { businessDraft } from "./index";
import { t } from "./model";

type Section = (typeof businessDraft)[number]["key"];

const pair = (
  what: string,
  whatVi: string,
  action: string,
  actionVi: string,
): Pair => [t(what, whatVi), t(action, actionVi)];

const observations: Record<Section, readonly Pair[]> = {
  profession: [
    pair(
      "A volunteer cannot tell whether a file arrived.",
      "Tình nguyện viên không biết tệp đã đến chưa.",
      "Record the information need without choosing a channel.",
      "Ghi nhu cầu tra cứu mà chưa chọn kênh.",
    ),
    pair(
      "The coordinator asks for one particular badge design.",
      "Điều phối viên yêu cầu đúng một mẫu nhãn.",
      "Treat the badge as a proposed design, not the reason for change.",
      "Coi nhãn là phương án thiết kế, không phải lý do thay đổi.",
    ),
    pair(
      "A policy officer alone can vary the deadline.",
      "Chỉ người phụ trách quy định có quyền đổi hạn.",
      "Route the date decision to the authorized role.",
      "Chuyển quyết định về hạn cho người có thẩm quyền.",
    ),
    pair(
      "A partner sees its workload increase, but cannot approve.",
      "Đối tác phải làm nhiều việc hơn nhưng không có quyền duyệt.",
      "Consult a materially affected stakeholder even without approval power.",
      "Tham vấn bên chịu tác động dù họ không có quyền duyệt.",
    ),
    pair(
      "Two sources disagree about the same intake event.",
      "Hai nguồn nói khác nhau về cùng một lượt tiếp nhận.",
      "Keep both accounts and reconcile their timestamps and record IDs.",
      "Giữ cả hai lời ghi nhận, rồi đối chiếu mốc giờ và mã bản ghi.",
    ),
  ],
  enterprise: [
    pair(
      "A request can go to the normal route or the exception route, never both.",
      "Hồ sơ vào luồng thường hoặc luồng ngoại lệ, không vào cả hai.",
      "Model one decision that selects a single outgoing branch.",
      "Vẽ một điểm quyết định chỉ chọn một nhánh đi.",
    ),
    pair(
      "Both independent checks must finish before approval.",
      "Phải xong cả hai lượt kiểm độc lập mới được duyệt.",
      "Join the two checks before moving to approval.",
      "Gộp hai nhánh kiểm trước bước duyệt.",
    ),
    pair(
      "An overdue open case vanishes from the weekly measure.",
      "Hồ sơ mở đã quá hạn biến mất khỏi báo cáo tuần.",
      "Restore the overdue record to the outcome cohort.",
      "Đưa lại hồ sơ quá hạn vào nhóm dùng để đo kết quả.",
    ),
    pair(
      "Work time is short but transfers sit untouched overnight.",
      "Thời gian làm ngắn nhưng hồ sơ chuyển đi nằm chờ qua đêm.",
      "Measure wait between roles separately from processing effort.",
      "Đo thời gian chờ giữa hai vai trò riêng với thời gian xử lý.",
    ),
    pair(
      "A route is quicker because a mandatory sign-off was omitted.",
      "Một luồng nhanh hơn vì bỏ bước ký duyệt bắt buộc.",
      "Reject the route until the mandatory control is retained or lawfully replaced.",
      "Không chọn luồng đó cho đến khi giữ được bước kiểm hoặc có phương án thay hợp lệ.",
    ),
  ],
  feasibility: [
    pair(
      "A cheaper option cannot be staffed during installation.",
      "Phương án rẻ hơn nhưng không đủ người khi triển khai.",
      "Investigate delivery feasibility separately from costs.",
      "Kiểm tra khả năng triển khai riêng với chi phí.",
    ),
    pair(
      "The invoice was paid last year and cannot be recovered.",
      "Hóa đơn đã trả năm ngoái và không thể thu hồi.",
      "Exclude the past payment from the incremental comparison.",
      "Không tính khoản đã chi khi so chi phí chênh lệch.",
    ),
    pair(
      "A forecast is fitted with data released after its decision date.",
      "Dự báo dùng số liệu chỉ có sau ngày phải quyết.",
      "Re-run the backtest with only information available at each decision date.",
      "Kiểm lại dự báo, mỗi mốc chỉ dùng số liệu đã có tại thời điểm đó.",
    ),
    pair(
      "Expected effort fits, but the surge would exceed capacity.",
      "Khối lượng kỳ vọng vừa sức, nhưng đợt tăng mạnh thì không.",
      "Estimate the probability and consequence of exceeding capacity.",
      "Tính xác suất quá công suất và xem hậu quả nếu xảy ra.",
    ),
    pair(
      "The proposed replacement is compared with stopping all service.",
      "Phương án thay mới được đem so với việc ngừng hẳn dịch vụ.",
      "Use a realistic do-minimum baseline.",
      "Lấy phương án duy trì tối thiểu có thể thực hiện làm mốc.",
    ),
  ],
  planning: [
    pair(
      "One milestone cannot start until an earlier output is accepted.",
      "Một mốc chỉ bắt đầu khi đầu ra trước đó được chấp nhận.",
      "Represent an explicit dependency in the work plan.",
      "Ghi rõ quan hệ phụ thuộc trong kế hoạch.",
    ),
    pair(
      "A reviewer is named, but the right to approve is unallocated.",
      "Đã có người góp ý, nhưng chưa phân ai có quyền duyệt.",
      "Find the accountable decision-maker and reserve an approval slot.",
      "Xác định người chịu trách nhiệm quyết định và đặt lịch duyệt.",
    ),
    pair(
      "The total staff-hours fit, but both tasks require the same specialist.",
      "Tổng giờ công đủ nhưng cả hai việc đều cần cùng một chuyên gia.",
      "Check the specialist's calendar and sequence the conflicting work.",
      "Xem lịch chuyên gia và xếp lại hai việc bị trùng.",
    ),
    pair(
      "An assumption that feeds the estimate is still unverified.",
      "Một giả định làm căn cứ ước tính chưa được kiểm.",
      "Assign a check owner and set a date before committing the estimate.",
      "Giao người kiểm và đặt hạn trước khi cam kết mức ước tính.",
    ),
    pair(
      "A template can be drafted before the evidence arrives.",
      "Có thể soạn mẫu trước khi nhận bằng chứng.",
      "Start the independent task without claiming the evidence is ready.",
      "Làm sớm phần độc lập, không coi bằng chứng đã sẵn sàng.",
    ),
  ],
  "change-control": [
    pair(
      "A newer specification has not been approved.",
      "Có bản yêu cầu mới hơn nhưng chưa duyệt.",
      "Keep the effective baseline in force.",
      "Tiếp tục dùng bản chuẩn đang có hiệu lực.",
    ),
    pair(
      "A versioned rule changes a field used by a notice test.",
      "Quy tắc có phiên bản đổi trường dùng trong ca kiểm thông báo.",
      "Follow the link to update or re-run the affected test.",
      "Đi theo liên kết để sửa hoặc chạy lại đúng ca kiểm bị tác động.",
    ),
    pair(
      "A fix restores behavior already required by the effective baseline.",
      "Bản sửa đưa dịch vụ về đúng hành vi mà bản hiệu lực đã yêu cầu.",
      "Classify the difference as a defect against the existing requirement.",
      "Phân loại sai lệch là lỗi so với yêu cầu hiện hành.",
    ),
    pair(
      "A proposed date applies only to incoming cases.",
      "Mốc đề xuất chỉ áp cho hồ sơ mới đến.",
      "Verify cases on both sides of the effective-date boundary.",
      "Kiểm hồ sơ ở cả hai phía mốc hiệu lực.",
    ),
    pair(
      "A new channel is attractive but outside the agreed scope.",
      "Kênh mới có ích nhưng ngoài phạm vi đã chốt.",
      "Record and assess the proposal before committing resources.",
      "Ghi nhận, đánh giá đề xuất trước khi cam kết nguồn lực.",
    ),
  ],
  elicitation: [
    pair(
      "A clerk demonstrates a workaround absent from the manual.",
      "Nhân viên làm một bước xử lý tắt không có trong hướng dẫn.",
      "Record observed behavior without inferring that policy authorizes it.",
      "Ghi cách làm thực tế, chưa kết luận quy định cho phép.",
    ),
    pair(
      "A record lists receipt time but has no completion date.",
      "Có giờ nhận nhưng không có ngày hoàn tất.",
      "Treat elapsed time as unavailable rather than zero.",
      "Coi thời gian xử lý là chưa xác định, không ghi bằng 0.",
    ),
    pair(
      "Staff describe opposite experiences on different shifts.",
      "Nhân viên ở hai ca làm kể trải nghiệm trái ngược.",
      "Check whether the cases and operating conditions differ across shifts.",
      "Kiểm xem loại hồ sơ và điều kiện làm việc giữa hai ca có khác không.",
    ),
    pair(
      "The group conversation suggests a possible new barrier.",
      "Buổi thảo luận gợi ra một trở ngại có thể mới xuất hiện.",
      "Use the finding as a hypothesis and seek independent evidence.",
      "Dùng phát hiện làm giả thuyết rồi tìm bằng chứng độc lập.",
    ),
    pair(
      "The analyst needs views from users who never submitted.",
      "Cần ý kiến của người chưa từng nộp hồ sơ.",
      "Recruit beyond the completed-case register.",
      "Tìm người tham gia ngoài danh sách hồ sơ đã hoàn tất.",
    ),
  ],
  prototyping: [
    pair(
      "A participant completes the task after a hint.",
      "Người thử làm xong sau khi được gợi ý.",
      "Record assisted success separately.",
      "Ghi kết quả có trợ giúp ở nhóm riêng.",
    ),
    pair(
      "Users misunderstand the same notice label in a paper mock-up.",
      "Nhiều người hiểu sai cùng một nhãn thông báo trên mẫu giấy.",
      "Revise the wording and re-test interpretation.",
      "Sửa câu chữ rồi kiểm lại cách người dùng hiểu.",
    ),
    pair(
      "The error message is visible but not announced by the screen reader.",
      "Lỗi hiện trên màn hình nhưng trình đọc màn hình không đọc.",
      "Test programmatic error announcement in a working prototype.",
      "Kiểm cách thông báo lỗi cho trình đọc màn hình trên mẫu chạy được.",
    ),
    pair(
      "A legacy sample shows two attempts under one case ID.",
      "Mẫu hệ thống cũ có hai lượt xử lý chung một mã hồ sơ.",
      "Keep both attempts, but count only one logical case.",
      "Giữ đủ hai lượt nhưng chỉ đếm một hồ sơ.",
    ),
    pair(
      "The new route is faster only after users are told the next action.",
      "Luồng mới chỉ nhanh hơn sau khi người dùng được chỉ bước tiếp theo.",
      "Retest unaided recovery before claiming a usability improvement.",
      "Thử lại khả năng tự xử lý lỗi trước khi kết luận dễ dùng hơn.",
    ),
  ],
  validation: [
    pair(
      "A new rule applies from and including day 3.",
      "Quy tắc mới áp dụng từ ngày thứ 3, kể cả chính ngày này.",
      "Test immediately before, exactly at, and immediately after day 3.",
      "Kiểm ngay trước, đúng và ngay sau ngày thứ 3.",
    ),
    pair(
      "The view shows first success, but retries must remain auditable.",
      "Màn hình hiện lượt thành công đầu tiên, nhưng vẫn phải tra được mọi lượt thử lại.",
      "Check the display result and the separate history of attempts.",
      "Kiểm kết quả hiển thị và lịch sử từng lượt riêng biệt.",
    ),
    pair(
      "A test passed against the superseded version.",
      "Ca kiểm đạt theo bản đã hết hiệu lực.",
      "Keep its record as historical evidence and obtain a result for the effective version.",
      "Giữ kết quả để tra lịch sử và kiểm riêng theo bản đang hiệu lực.",
    ),
    pair(
      "The specification is precise but solves the wrong user problem.",
      "Yêu cầu viết rõ nhưng giải quyết nhầm vấn đề của người dùng.",
      "Return to validation with the affected users and decision owner.",
      "Xác nhận lại nhu cầu cùng người dùng bị ảnh hưởng và người có quyền quyết.",
    ),
    pair(
      "Two reports use the same ID for different event types.",
      "Hai báo cáo dùng chung một mã cho hai loại sự kiện khác nhau.",
      "Clarify entity keys and which cross-reference is valid.",
      "Làm rõ khóa của từng thực thể và phép đối chiếu nào có căn cứ.",
    ),
  ],
};

const diagnoses: Record<Section, readonly Pair[]> = {
  profession: [
    pair(
      "The sponsor claims a preferred product proves a need.",
      "Nhà tài trợ nói sản phẩm mình muốn đã chứng minh có nhu cầu.",
      "Interview affected staff about their decision before evaluating the product.",
      "Hỏi người trực tiếp làm việc về quyết định họ cần đưa ra trước khi đánh giá sản phẩm.",
    ),
    pair(
      "The group with sign-off rights is marked as just informed.",
      "Nhóm có quyền ký duyệt chỉ được xếp vào diện nhận thông tin.",
      "Correct the authority map and obtain approval from the actual owner.",
      "Sửa sơ đồ thẩm quyền và xin duyệt đúng người có quyền.",
    ),
    pair(
      "Three calls from one user are counted as three affected users.",
      "Ba cuộc gọi của một người được tính là ba người bị ảnh hưởng.",
      "Separate call volume from user incidence with a stable user key.",
      "Tách số cuộc gọi với số người có gọi lại bằng mã người dùng ổn định.",
    ),
    pair(
      "The survey channel excluded staff who work offline.",
      "Khảo sát bỏ sót nhân viên làm việc ngoại tuyến.",
      "Reach that group directly and report the original coverage gap.",
      "Tiếp cận trực tiếp nhóm đó và nêu phần mẫu khảo sát ban đầu bỏ sót.",
    ),
    pair(
      "A large backlog is presented as proof of poor staff effort.",
      "Tồn đọng lớn bị xem là bằng chứng nhân viên làm việc thiếu cố gắng.",
      "Investigate arrival rates, available hours and rework before assigning causes.",
      "Kiểm lượng hồ sơ đến, số giờ làm được và lượng hồ sơ phải làm lại trước khi quy nguyên nhân.",
    ),
  ],
  enterprise: [
    pair(
      "The starting register shows 50 cases but the last closing register shows 44.",
      "Sổ tồn đầu có 50 hồ sơ nhưng sổ cuối kỳ trước chỉ có 44.",
      "Trace transfers and corrections during the boundary interval.",
      "Đối chiếu hồ sơ chuyển đến, chuyển đi và điều chỉnh tại thời điểm chuyển kỳ.",
    ),
    pair(
      "A parallel fork releases an incomplete case downstream.",
      "Nhánh xử lý song song chuyển xuống một hồ sơ chưa xong.",
      "Inspect the join and require all mandatory branches before release.",
      "Kiểm điểm gộp và chỉ chuyển tiếp sau khi xong mọi nhánh bắt buộc.",
    ),
    pair(
      "The pilot appears quicker only because new arrivals are simpler.",
      "Thí điểm có vẻ nhanh hơn chỉ vì hồ sơ mới dễ xử lý hơn.",
      "Compare the same case categories or standardize to a declared case mix.",
      "So các nhóm hồ sơ tương đương hoặc quy về cùng cơ cấu hồ sơ đã nêu.",
    ),
    pair(
      "A case appears in two queues after a handoff.",
      "Sau khi chuyển, cùng một hồ sơ có mặt trong hai hàng chờ.",
      "Reconcile transfer-out and transfer-in events by case ID.",
      "Ghép sự kiện chuyển đi và nhận vào theo mã hồ sơ.",
    ),
    pair(
      "The error dashboard shows no cases with failed verification.",
      "Bảng lỗi không hiện hồ sơ nào trượt xác minh.",
      "Check whether failed verifications were tracked, not just whether the dashboard is blank.",
      "Kiểm xem lượt xác minh thất bại có được ghi không, thay vì chỉ nhìn bảng trống.",
    ),
  ],
  feasibility: [
    pair(
      "Annual benefits pass appraisal but peak cumulative cash is negative.",
      "Lợi ích năm đạt yêu cầu nhưng dòng tiền lũy kế có thời điểm âm.",
      "Check interim funding and cash timing before choosing full rollout.",
      "Kiểm nguồn tiền tạm thời và thời điểm thu chi trước khi quyết triển khai toàn bộ.",
    ),
    pair(
      "Costs have separate average estimates for two tasks using the same people.",
      "Hai việc cần cùng nhân sự nhưng chỉ có ước tính chi phí bình quân riêng.",
      "Model common demand states instead of treating workloads as independent.",
      "Xét các tình huống nhu cầu chung, không mặc định hai khối lượng độc lập.",
    ),
    pair(
      "Average demand in December is far above the rest of the year.",
      "Tháng 12 có nhu cầu bình quân cao hơn hẳn các tháng khác.",
      "Benchmark predictions against the same seasonal period.",
      "So dự báo với mốc chuẩn của cùng kỳ mùa vụ.",
    ),
    pair(
      "The baseline misses a service obligation that already applies.",
      "Phương án hiện trạng bỏ sót nghĩa vụ dịch vụ đang có hiệu lực.",
      "Include the cost of meeting the obligation in the do-minimum baseline.",
      "Tính chi phí đáp ứng nghĩa vụ vào phương án duy trì tối thiểu.",
    ),
    pair(
      "The winning option changes after a small volume adjustment.",
      "Chỉ đổi nhẹ lượng hồ sơ đã làm phương án tốt nhất thay đổi.",
      "State the switching threshold and test demand before committing.",
      "Nêu ngưỡng đảo quyết định và kiểm nhu cầu trước khi cam kết.",
    ),
  ],
  planning: [
    pair(
      "The plan shows approval in the same slot as its evidence-gathering workshop.",
      "Lịch đặt bước duyệt cùng lúc với buổi thu thập bằng chứng cho chính bước đó.",
      "Move approval after usable evidence is ready.",
      "Xếp việc duyệt sau khi có bằng chứng dùng được.",
    ),
    pair(
      "The board may not meet on the only planned decision day.",
      "Hội đồng có thể không họp vào ngày duyệt duy nhất trong lịch.",
      "Book a fallback decision slot and flag the deadline impact.",
      "Đặt lịch duyệt dự phòng và báo ảnh hưởng tới hạn cuối.",
    ),
    pair(
      "Forecast ranges are combined into one unaudited estimate.",
      "Các khoảng dự báo bị gộp thành một con số chưa kiểm.",
      "Document assumptions and show the credible effort range.",
      "Ghi rõ giả định và trình bày khoảng giờ công có căn cứ.",
    ),
    pair(
      "One reviewer is assigned more available hours than their calendar allows.",
      "Kế hoạch giao cho một người góp ý nhiều giờ hơn số giờ họ có trong lịch.",
      "Reassign work or adjust the schedule under the actual capacity constraint.",
      "Chia lại việc hoặc dời lịch theo số giờ thực sự có.",
    ),
    pair(
      "An exterior review is scheduled although approval falls within the team.",
      "Lịch đưa ra ngoài để xem, dù quyền duyệt nằm trong nhóm.",
      "Identify what external feedback adds without transferring sign-off.",
      "Nêu giá trị của góp ý bên ngoài mà không chuyển quyền ký duyệt.",
    ),
  ],
  "change-control": [
    pair(
      "A hotfix was released without an entry in the configuration history.",
      "Bản vá đã phát hành nhưng không có mục ghi trong lịch sử cấu hình.",
      "Reconcile released behavior with the baseline and register the emergency decision.",
      "Đối chiếu hành vi đã triển khai với bản chuẩn và ghi lại quyết định khẩn.",
    ),
    pair(
      "Two approved changes update the same deadline in opposite directions.",
      "Hai thay đổi đã duyệt sửa cùng một hạn theo hai hướng ngược nhau.",
      "Escalate the conflict and obtain one effective version before rollout.",
      "Báo xung đột và chốt một phiên bản có hiệu lực trước khi triển khai.",
    ),
    pair(
      "A notice test has no link back to the rule being changed.",
      "Ca thử thông báo không có liên kết về quy tắc đang sửa.",
      "Restore the requirement-to-test link and check for other missing impact paths.",
      "Nối lại yêu cầu với ca kiểm và tìm các đường tác động khác có thể còn thiếu.",
    ),
    pair(
      "Open cases span the planned version cutover.",
      "Có hồ sơ còn mở khi chuyển phiên bản.",
      "Define which version governs active cases and rehearse the transition.",
      "Chốt bản nào áp cho hồ sơ đang xử lý rồi diễn tập chuyển đổi.",
    ),
    pair(
      "A rejected proposal remains marked effective.",
      "Đề xuất đã bị bác vẫn được đánh dấu có hiệu lực.",
      "Correct its state and check what operational documents reference it.",
      "Sửa trạng thái và rà tài liệu vận hành nào đang dẫn bản đó.",
    ),
  ],
  elicitation: [
    pair(
      "Participants disagree after the analyst names a preferred answer.",
      "Người tham gia bất đồng sau khi người phân tích nêu sẵn đáp án mình muốn.",
      "Repeat with neutral prompts and record contrary accounts separately.",
      "Hỏi lại bằng câu trung lập và ghi riêng các ý kiến trái chiều.",
    ),
    pair(
      "A spreadsheet export loses precise receipt timestamps.",
      "Tệp bảng tính làm mất phần giờ nhận chính xác.",
      "Validate timing against the original approved source before calculating waits.",
      "Đối chiếu giờ với nguồn gốc được phép dùng trước khi tính thời gian chờ.",
    ),
    pair(
      "A small group is surveyed during only one slow shift.",
      "Chỉ hỏi một nhóm nhỏ trong một ca ít việc.",
      "Widen purposive recruitment across busier shifts and report coverage.",
      "Chủ động lấy thêm người ở các ca bận hơn rồi báo phạm vi đã hỏi.",
    ),
    pair(
      "A workshop worksheet contains unnecessary claimant identifiers.",
      "Phiếu dùng trong buổi làm việc có mã người nộp không cần thiết.",
      "Replace them with study IDs and keep the link only where permitted.",
      "Thay bằng mã nghiên cứu; chỉ giữ bảng liên kết ở nơi được phép.",
    ),
    pair(
      "A statement attributed to staff is entered as signed policy.",
      "Lời một nhân viên được ghi thành quy định đã ký.",
      "Separate the two sources and seek confirmation from the policy owner.",
      "Tách hai nguồn và xác nhận với người phụ trách quy định.",
    ),
  ],
  prototyping: [
    pair(
      "Notes do not say whether testers got help before success.",
      "Ghi chép không nói người thử có được giúp trước khi làm xong hay không.",
      "Separate assisted outcomes at collection before judging independent success.",
      "Ghi riêng lượt có trợ giúp ngay khi thử, rồi mới đánh giá khả năng tự làm.",
    ),
    pair(
      "The loader in a paper prototype appears for exactly one second.",
      "Trên mẫu giấy, trạng thái đang tải được giả lập một giây.",
      "Measure actual loading time separately on an executable version.",
      "Đo thời gian tải thật riêng trên bản chạy được.",
    ),
    pair(
      "An observed legacy result changes at exactly 500,000 VND.",
      "Kết quả quan sát của hệ thống cũ đổi đúng ở 500.000 đồng.",
      "Reproduce both sides of the boundary and compare with the current policy text.",
      "Thử hai phía của ngưỡng rồi so với quy định đang có hiệu lực.",
    ),
    pair(
      "A task can be completed only after keyboard focus disappears.",
      "Chỉ có thể hoàn tất thao tác sau khi mất dấu vị trí bàn phím.",
      "Reproduce the focus loss and verify that the corrected task is navigable without a mouse.",
      "Tái hiện lỗi mất dấu, sửa rồi kiểm lại thao tác không dùng chuột.",
    ),
    pair(
      "Successes combine two repeats from each of three testers.",
      "Số lượt làm xong gộp hai lượt thử lặp của mỗi người trong ba người.",
      "Report attempts and distinct people separately to avoid overstating coverage.",
      "Báo riêng số lượt và số người khác nhau để không làm mẫu có vẻ rộng hơn.",
    ),
  ],
  validation: [
    pair(
      "A rejected case still has a committed payout entry.",
      "Hồ sơ đã bị từ chối vẫn có lệnh chi được ghi nhận.",
      "Add a forbidden-transition check covering state and side effects.",
      "Thêm ca kiểm chuyển trạng thái bị cấm, kiểm cả trạng thái lẫn lệnh chi phát sinh.",
    ),
    pair(
      "All test rows use a value well above the threshold.",
      "Mọi dòng thử đều dùng giá trị cao hơn ngưỡng nhiều.",
      "Extend acceptance evidence to cover the exact boundary and neighboring values.",
      "Bổ sung ca thử đúng ngưỡng và sát hai phía.",
    ),
    pair(
      "A rule and test both omit requests submitted through the counter.",
      "Cả yêu cầu và ca kiểm đều bỏ hồ sơ nộp tại quầy.",
      "Validate scope with impacted users and add a counter-channel case if in scope.",
      "Xác nhận phạm vi với người bị ảnh hưởng; nếu có quầy, thêm ca thử cho kênh đó.",
    ),
    pair(
      "An accepted test report names no release or data version.",
      "Báo cáo thử được chấp nhận nhưng không ghi phiên bản phát hành hay dữ liệu.",
      "Tie the evidence to exact versions before relying on it.",
      "Gắn bằng chứng với đúng các phiên bản trước khi sử dụng.",
    ),
    pair(
      "A report collapses several events into one row and loses the first result.",
      "Báo cáo gộp nhiều lượt vào một dòng rồi mất kết quả đầu tiên.",
      "Retain event-level history and test the aggregation rule separately.",
      "Giữ lịch sử từng sự kiện và kiểm riêng quy tắc tổng hợp.",
    ),
  ],
};

export function businessMatchCards(
  section: Section,
  kind: BusinessExam,
  hard = false,
) {
  const subject =
    kind === "MIDTERM"
      ? t("Depot handover", "Bàn giao tại kho")
      : t("Night shelter access", "Tiếp nhận tại nơi lưu trú ban đêm");
  const anchor = hard
    ? kind === "MIDTERM"
      ? pair(
          "The depot signed off a test run tied to an obsolete equipment list.",
          "Kho ký xác nhận ca thử theo danh sách thiết bị đã lỗi thời.",
          "Repeat the decision check using the list actually approved for handover.",
          "Kiểm lại quyết định theo đúng danh sách đã chốt để bàn giao.",
        )
      : pair(
          "The shelter compares unconfirmed bed requests with confirmed arrivals.",
          "Nơi lưu trú so số lượt xin giường chưa xác nhận với số người đã đến.",
          "Align the observation units before drawing an outcome comparison.",
          "Đưa hai bên về cùng đơn vị quan sát rồi mới so kết quả.",
        )
    : kind === "MIDTERM"
      ? pair(
          "The outgoing depot supervisor can explain handover but cannot approve the budget.",
          "Người bàn giao ở kho giải thích được quy trình nhưng không có quyền duyệt ngân sách.",
          "Use the supervisor as a process source, not as spending authority.",
          "Dùng lời người bàn giao để hiểu quy trình, không thay quyết định của người duyệt chi.",
        )
      : pair(
          "People turned away from the shelter do not appear in the arrivals log.",
          "Người bị từ chối vào nơi lưu trú không có mặt trong sổ khách đã vào.",
          "Seek another source for refused entry before estimating access.",
          "Tìm thêm nguồn ghi lượt từ chối trước khi ước tính khả năng tiếp cận.",
        );
  return {
    subject,
    cards: [anchor, ...(hard ? diagnoses[section] : observations[section])],
  };
}
