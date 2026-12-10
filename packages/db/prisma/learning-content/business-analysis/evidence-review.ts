import { both } from "../large-scale-data-analytics/review-builder";
import { t } from "./model";

export const elicitationEvidenceReview = [
  both(
    t(
      "A survey asks whether staff were polite and resolved the issue. Choose two changes that make the answers useful.",
      "Khảo sát hỏi nhân viên có lịch sự và giải quyết được vấn đề không. Chọn hai cách sửa để câu trả lời dùng được.",
    ),
    t(
      "Measure courtesy and resolution with separate items.",
      "Hỏi riêng thái độ và kết quả xử lý.",
    ),
    t(
      "Use a clearly defined recent encounter.",
      "Nêu rõ lần liên hệ gần đây nào cần nhớ đến.",
    ),
    t(
      "Add ‘obviously’ before the preferred response.",
      "Thêm chữ ‘hiển nhiên’ trước câu trả lời mong muốn.",
    ),
    t(
      "Keep one score and treat it as both measures.",
      "Dùng một điểm cho cả hai điều cần đo.",
    ),
  ),
  both(
    t(
      "A club knows 50 on-site and 30 remote members. Only 40 on-site users are invited, and 32 reply. Select both warranted claims.",
      "Câu lạc bộ biết có 50 người dùng tại chỗ và 30 người dùng từ xa. Chỉ mời 40 người tại chỗ, nhận 32 lời đáp. Chọn hai nhận định có căn cứ.",
    ),
    t(
      "The reply ratio among invitees is 80%.",
      "Tỷ lệ phản hồi trong nhóm được mời là 80%.",
    ),
    t(
      "The results omit remote members, not just on-site nonrespondents.",
      "Kết quả bỏ sót nhóm từ xa, không chỉ thiếu người tại chỗ không phản hồi.",
    ),
    t(
      "Remote members answered no because no replies were recorded.",
      "Người từ xa đã trả lời không vì không có hồi âm.",
    ),
    t(
      "Eighty percent of all known members responded.",
      "80% toàn bộ số người đã biết đã phản hồi.",
    ),
  ),
  both(
    t(
      "An appointment survey records 27 replies, 18 valid clarity answers, and 6 valid answers reporting confusion. Pick the valid ratio and the limitation.",
      "Khảo sát đặt lịch có 27 phản hồi, 18 câu hợp lệ về dễ hiểu và sáu câu trong số đó báo khó hiểu. Chọn tỷ lệ và giới hạn đúng.",
    ),
    t(
      "Use 6/18 for confusion among valid answers.",
      "Tính 6/18 cho tỷ lệ khó hiểu trong câu trả lời hợp lệ.",
    ),
    t(
      "The nine other replies do not establish how clear people found it.",
      "Chín phản hồi còn lại chưa cho biết người trả lời có hiểu rõ không.",
    ),
    t(
      "Treat blank answers as proof of clarity.",
      "Coi bỏ trống là đã hiểu rõ.",
    ),
    t("Use 18/27 as the confusion rate.", "Lấy 18/27 làm tỷ lệ khó hiểu."),
  ),
  both(
    t(
      "Two transport reports read the same dispatch table; a gate scanner independently records actual arrivals. Pick two correct interpretations.",
      "Hai báo cáo vận tải lấy từ cùng bảng điều xe; máy quét cổng ghi riêng thời điểm xe tới. Chọn hai cách hiểu đúng.",
    ),
    t(
      "The two reports do not independently confirm dispatch.",
      "Hai báo cáo không xác nhận việc điều xe một cách độc lập.",
    ),
    t(
      "Match the scanner to dispatch records and describe the two distinct events.",
      "Ghép sổ máy quét với bảng điều xe và nói rõ hai sự kiện khác nhau.",
    ),
    t(
      "Average the two clocks and publish the average as actual arrival.",
      "Lấy trung bình hai giờ rồi báo là giờ đến thực tế.",
    ),
    t(
      "Count every report as a new vehicle.",
      "Đếm mỗi báo cáo thành một xe mới.",
    ),
  ),
  both(
    t(
      "To analyze translation wait time, a team asks the source owner for names, contact details, matched timing and language requested. Pick two suitable changes to the request before sharing it with learners.",
      "Để phân tích thời gian chờ phiên dịch, nhóm xin tên, thông tin liên hệ, hai mốc giờ ghép được và ngôn ngữ yêu cầu. Chọn hai điều chỉnh phù hợp trước khi chia sẻ cho người học.",
    ),
    t(
      "Use synthetic data or an authorized copy with only needed fields.",
      "Dùng dữ liệu giả lập hoặc bản được phép dùng, chỉ còn các trường cần thiết.",
    ),
    t(
      "Retain the data needed to match timings without distributing identifiers for real people.",
      "Giữ dữ liệu cần để ghép giờ, không phát thông tin nhận diện người thật.",
    ),
    t(
      "Publish the contact list so learners can verify identities.",
      "Công khai danh sách liên hệ để người học xác minh danh tính.",
    ),
    t(
      "Use authentic screenshots without examining what else is visible.",
      "Dùng ảnh chụp thật mà không rà thông tin khác xuất hiện trong ảnh.",
    ),
  ),
];

export const professionEvidenceReview = [
  both(
    t(
      "An equipment loan service distributes new instructions. Choose an outcome measure and what the distribution count establishes.",
      "Dịch vụ mượn thiết bị phát hướng dẫn mới. Chọn chỉ số kết quả và điều mà số bản đã phát thật sự cho biết.",
    ),
    t(
      "Measure missing required items among comparable eligible returns.",
      "Đo phần hồ sơ trả đủ các điều kiện khác nhưng thiếu vật dụng bắt buộc.",
    ),
    t(
      "A distribution count shows delivery of the instructions, not that users followed them.",
      "Số bản phát cho biết đã phát hướng dẫn, không chứng minh người dùng làm theo.",
    ),
    t(
      "Treat the number of copies as proof of fewer errors.",
      "Lấy số bản phát làm bằng chứng lỗi đã giảm.",
    ),
    t(
      "Report a causal effect without checking which people used the guide.",
      "Kết luận tác động mà không kiểm ai thực sự dùng hướng dẫn.",
    ),
  ),
  both(
    t(
      "A plan assumes 24 of 30 users can complete a task without help. The pilot shows 17. Choose two responses.",
      "Kế hoạch giả định 24 trong 30 người tự làm được. Đợt thử cho kết quả 17. Chọn hai cách xử lý.",
    ),
    t(
      "Record the assumption as unsupported in the trial.",
      "Ghi giả định chưa được kết quả thử ủng hộ.",
    ),
    t(
      "Reconsider the dependent decision and test an assisted route if access matters.",
      "Xem lại quyết định dựa trên giả định và thử kênh có hỗ trợ nếu cần giữ khả năng tiếp cận.",
    ),
    t(
      "Alter the assumed number in the original record to hide the difference.",
      "Đổi con số trong ghi chép gốc để không lộ chênh lệch.",
    ),
    t(
      "Confirm the plan because the target was written before the trial.",
      "Xác nhận kế hoạch vì mục tiêu đã viết trước đợt thử.",
    ),
  ),
  both(
    t(
      "A faster evening collection slot shifts workload to staff in another building. Choose two items needed in the decision.",
      "Khung nhận đồ buổi tối nhanh hơn, nhưng đẩy thêm việc cho nhân viên ở tòa nhà khác. Chọn hai mục cần có trong quyết định.",
    ),
    t(
      "Show the user benefit and extra workload by role.",
      "Trình lợi ích cho người dùng và công tăng theo vai trò.",
    ),
    t(
      "Ask the authorized owner to accept the trade-off and preserve required controls.",
      "Xin người có quyền quyết đánh đổi và giữ các điều kiện bắt buộc.",
    ),
    t(
      "Count the first building's benefit as the whole provider's cost saving.",
      "Coi phần có lợi ở tòa nhà đầu là tiết kiệm chi phí toàn dịch vụ.",
    ),
    t(
      "Exclude the receiving team because it did not propose the change.",
      "Không hỏi đội nhận thêm việc vì họ không đề xuất thay đổi.",
    ),
  ),
  both(
    t(
      "A dorm office sees eight of forty eligible users make a second visit and immediately blames the booking site. Select two sound steps.",
      "Nơi quản lý ký túc xá thấy 8 trong 40 người đủ điều kiện quay lại rồi quy ngay cho trang đặt chỗ. Chọn hai bước có căn cứ.",
    ),
    t(
      "Record the observed ratio and the group it describes.",
      "Ghi tỷ lệ quan sát được và nhóm mà nó mô tả.",
    ),
    t(
      "Treat the site as a hypothesis and ask what happened between visits.",
      "Coi trang đặt chỗ là một nguyên nhân có thể, rồi tìm xem việc gì xảy ra giữa hai lượt.",
    ),
    t(
      "Write that the booking site caused all eight visits.",
      "Ghi trang đặt chỗ gây ra cả tám lượt.",
    ),
    t(
      "Promise no more visits after using a new vendor.",
      "Cam kết đổi nhà cung cấp thì không còn ai quay lại.",
    ),
  ),
  both(
    t(
      "In a permit pilot, waiting times improve. Two permit releases have no usable review records, and the trial requires a verified check for every release. Select two defensible actions.",
      "Thử cấp giấy phép giúp giảm thời gian chờ. Hai lần cấp không có bản ghi xét dùng được, trong khi bắt buộc xác minh mỗi lần cấp. Chọn hai việc có căn cứ.",
    ),
    t(
      "Report faster waiting times separately from the unresolved safeguard.",
      "Báo thời gian chờ giảm riêng với điều kiện an toàn chưa xác minh.",
    ),
    t(
      "Use the escalation the pilot owner agreed for missing checks.",
      "Dùng cách báo và xử lý thiếu bước kiểm mà người chủ trì đợt thử đã chốt.",
    ),
    t("Count missing records as passes.", "Tính bản ghi thiếu là đã đạt."),
    t(
      "Use lower waiting time to waive the check.",
      "Lấy thời gian chờ giảm để miễn kiểm.",
    ),
  ),
  both(
    t(
      "A few recent visitors favor self-service. A board is considering both a small trial and closing all staffed desks. Pick the two appropriate conclusions.",
      "Một vài khách gần đây thích tự phục vụ. Hội đồng cân nhắc thử nhỏ và đóng tất cả quầy có nhân viên. Chọn hai kết luận phù hợp.",
    ),
    t(
      "Limited evidence can support testing a reversible prototype.",
      "Bằng chứng còn hẹp có thể đủ để thử một mẫu dễ bỏ.",
    ),
    t(
      "Closure needs stronger evidence about users who rely on the desks.",
      "Đóng quầy cần thêm căn cứ về người đang phụ thuộc vào quầy.",
    ),
    t(
      "The same visitor comments establish closure will not harm anyone.",
      "Cùng vài lời kể đủ chứng minh đóng quầy không ảnh hưởng ai.",
    ),
    t(
      "The analyst may close the desks without a board decision.",
      "Người phân tích có thể tự đóng quầy mà không cần hội đồng.",
    ),
  ),
];
