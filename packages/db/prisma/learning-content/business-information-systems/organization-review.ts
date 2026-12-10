import { item, pairs } from "../econometrics/exam-design";
import { organizationSection } from "./organization";
import { bisReview } from "./review";

const scenarios = [
  item(
    "A service office says its mission is equitable access and proposes a measure of document scans per hour.|Một đơn vị dịch vụ đặt sứ mệnh tiếp cận công bằng và đề xuất số hồ sơ quét mỗi giờ làm chỉ tiêu.",
    "Scanning speed measures a local activity, not equitable access.|Tốc độ quét đo công việc tại một khâu, không đo mức tiếp cận công bằng.",
    "Check coverage and wait times across served areas against a stated standard.|Đối chiếu tỷ lệ tiếp cận và thời gian chờ ở các địa bàn với chuẩn đã nêu.",
    "More scans per hour prove equal access across areas.|Quét thêm hồ sơ mỗi giờ chứng minh mọi địa bàn tiếp cận như nhau.",
    "Remove the area identifier before testing coverage.|Bỏ mã địa bàn trước khi kiểm tra mức tiếp cận.",
  ),
  item(
    "Purchasing reuses a departmental reference for two unrelated deliveries.|Bộ phận mua hàng dùng lại một số tham chiếu nội bộ cho hai lần giao không liên quan.",
    "That reference alone cannot identify which approved purchase each delivery belongs to.|Chỉ số tham chiếu này chưa xác định được mỗi lần giao thuộc giao dịch mua nào đã được duyệt.",
    "Require the originating purchase reference and the relevant line number at the handoff.|Yêu cầu mã giao dịch mua gốc và số dòng tương ứng khi bàn giao.",
    "Any matching number is enough proof of the originating order.|Hai số trùng nhau là đủ chứng minh cùng giao dịch mua gốc.",
    "Combine the unrelated deliveries into one record.|Gộp hai lần giao không liên quan thành một bản ghi.",
  ),
  item(
    "A department counts three completion messages for a single request after a retry.|Sau khi gửi lại, một phòng đếm được ba thông báo hoàn tất của cùng một yêu cầu.",
    "Message count and completed-request count have different units.|Số thông báo và số yêu cầu hoàn tất khác đơn vị đếm.",
    "Confirm final state for the request ID and count that ID once.|Xác minh trạng thái cuối theo mã yêu cầu và chỉ đếm mã đó một lần.",
    "Each repeated notification represents another completed request.|Mỗi thông báo lặp lại tương ứng một yêu cầu hoàn tất nữa.",
    "Remove the request ID from the report to count completion messages more easily.|Bỏ mã yêu cầu khỏi báo cáo để dễ đếm thông báo hơn.",
  ),
  item(
    "An installation was finished on time, but no one checked whether rejected requests were resolved faster.|Hệ thống được cài đúng hạn, nhưng không ai kiểm tra hồ sơ bị trả lại có được xử lý nhanh hơn không.",
    "An implementation milestone was achieved; the service outcome is still unverified.|Đã đạt mốc triển khai, còn kết quả phục vụ chưa được xác minh.",
    "Compare like-for-like resolution times for rejected requests before and after installation.|So thời gian giải quyết hồ sơ bị trả lại trước và sau khi cài, trên các nhóm có thể so sánh.",
    "Installation on time proves every rejection is resolved faster.|Cài đúng hạn chứng minh mọi hồ sơ bị trả lại đều được xử lý nhanh hơn.",
    "Use the software installation date as the rejection resolution date.|Dùng ngày cài phần mềm làm ngày giải quyết hồ sơ bị trả lại.",
  ),
  item(
    "Accounting starts a process map at invoice receipt, but the study asks about supplier lead time from order confirmation.|Kế toán bắt đầu sơ đồ từ lúc nhận hóa đơn, nhưng câu hỏi cần đo thời gian cung ứng từ khi xác nhận đơn.",
    "The mapped boundary does not match the requested measure.|Ranh giới trong sơ đồ không khớp với chỉ tiêu cần đo.",
    "Set the trigger to order confirmation and define the delivery event that ends the comparison.|Chọn xác nhận đơn làm mốc bắt đầu và quy định sự kiện giao hàng làm mốc kết thúc.",
    "Starting at invoice receipt gives the same supplier lead time by definition.|Tính từ lúc nhận hóa đơn vẫn cho đúng thời gian cung ứng theo định nghĩa.",
    "Compare only the types of invoices, without linking to order or delivery dates.|Chỉ so các loại hóa đơn mà không nối với ngày đặt hoặc giao hàng.",
  ),
  item(
    "Mechanical repairs finish more quickly, but repaired units queue longer for release inspection.|Khâu sửa máy hoàn tất nhanh hơn, nhưng máy sửa xong phải chờ lâu hơn để được kiểm tra trước khi bàn giao.",
    "The local improvement can be offset at the handoff.|Kết quả cải thiện tại một khâu có thể bị triệt tiêu ở chỗ bàn giao.",
    "Measure both repair time and queue time before claiming an end-to-end improvement.|Đo cả thời gian sửa xe và thời gian chờ trước khi kết luận cả quy trình nhanh hơn.",
    "Only repair time matters because work is physically complete when mechanics stop.|Chỉ thời gian sửa mới quan trọng vì công việc đã xong khi thợ dừng thao tác.",
    "Stop collecting inspection dates so the dashboard reflects repair efficiency only.|Ngừng ghi ngày kiểm tra để bảng theo dõi chỉ phản ánh tốc độ sửa.",
  ),
  item(
    "The dashboard reports quick turnaround among closed warranty tickets. The number of old open tickets rises.|Bảng theo dõi cho thấy hồ sơ bảo hành đã đóng được xử lý nhanh, trong khi hồ sơ mở đã lâu lại tăng.",
    "The closed-ticket statistic can hide worsening backlog.|Chỉ tiêu của hồ sơ đã đóng có thể che tình trạng tồn đọng xấu đi.",
    "Report the age distribution or overdue share of open tickets alongside turnaround.|Báo thêm độ tuổi hoặc tỷ lệ quá hạn của hồ sơ mở bên cạnh thời gian xử lý.",
    "Fast closures prove that all open cases are recent.|Đóng hồ sơ nhanh chứng minh mọi hồ sơ đang mở đều mới phát sinh.",
    "Replace the older ticket dates with the latest report date.|Thay ngày của hồ sơ cũ bằng ngày báo cáo mới nhất.",
  ),
  item(
    "A student names the warehouse manager as the sole owner of a process spanning sales, dispatch and collection.|Sinh viên cho rằng chỉ quản lý kho phụ trách quy trình gồm bán hàng, giao hàng và thu tiền.",
    "Local line responsibility is not the same as ownership of the full process.|Trách nhiệm quản lý một bộ phận khác với trách nhiệm đối với toàn quy trình.",
    "Name who follows end-to-end performance and retain local approval responsibilities.|Nêu ai theo dõi kết quả toàn quy trình, đồng thời giữ trách nhiệm phê duyệt ở từng bộ phận.",
    "An end-to-end owner must directly perform every departmental approval.|Người phụ trách toàn quy trình phải tự thực hiện mọi phê duyệt của các phòng.",
    "Remove local control roles whenever work crosses a department boundary.|Bỏ các vai trò kiểm soát tại chỗ hễ công việc qua phòng ban khác.",
  ),
  item(
    "A management chart says incidents fell, but the sending team stopped transmitting rejected items.|Biểu đồ quản lý báo số vụ giảm, nhưng bộ phận gửi đã ngừng chuyển các mục bị từ chối.",
    "The recent data may have incomplete coverage rather than fewer incidents.|Có thể dữ liệu mới thiếu phạm vi thay vì số vụ thực tế giảm.",
    "Reconcile source counts by status with the received reporting population.|Đối chiếu số bản ghi nguồn theo trạng thái với nhóm bản ghi báo cáo đã nhận.",
    "A falling chart always proves fewer underlying incidents.|Biểu đồ đi xuống luôn chứng minh số vụ thực tế đã giảm.",
    "Treat all untransmitted items as successful cases.|Coi mọi mục chưa được chuyển là trường hợp thành công.",
  ),
  item(
    "A report compares March orders created with April orders collected to claim matching fulfillment rates.|Báo cáo so đơn được tạo tháng 3 với đơn đã thu tiền tháng 4 rồi kết luận hai tỷ lệ thực hiện đơn bằng nhau.",
    "The two groups use different events and cohorts.|Hai nhóm được xác định theo sự kiện và tập đơn khác nhau.",
    "Follow the same accepted-order cohort to a stated cutoff and state the outcome measured.|Theo dõi cùng nhóm đơn đã được chấp nhận đến một mốc chốt, rồi nêu rõ đang đo kết quả gì.",
    "Events from different months and stages are directly comparable as the same rate.|Sự kiện thuộc các tháng và các khâu khác nhau có thể so trực tiếp như cùng một tỷ lệ.",
    "Divide either count by the number of staff to make the cohorts comparable.|Chia mỗi số đếm cho số nhân viên để hai nhóm đơn có thể so sánh.",
  ),
];

const match = pairs([
  [
    "The service exists to provide reliable treatment for all neighborhoods.|Dịch vụ tồn tại để mọi khu vực được tiếp cận điều trị đáng tin cậy.",
    "Mission|Sứ mệnh",
  ],
  [
    "Resolve 90% of eligible cases by their due dates this quarter.|Trong quý này, giải quyết đúng hạn 90% hồ sơ đủ điều kiện.",
    "Operational objective|Mục tiêu vận hành",
  ],
  [
    "Ratio of on-time completions to all eligible cases due.|Tỷ lệ hồ sơ hoàn tất đúng hạn trên mọi hồ sơ đủ điều kiện đã đến hạn.",
    "Performance measure|Chỉ tiêu kết quả",
  ],
  [
    "A confirmed request arrives and starts work.|Yêu cầu được xác nhận và làm phát sinh công việc.",
    "Process trigger|Sự kiện khởi đầu quy trình",
  ],
  [
    "The inspection team returns its accepted record to dispatch.|Bộ phận kiểm tra chuyển bản ghi đã chấp nhận cho giao nhận.",
    "Handoff|Bàn giao",
  ],
  [
    "The weekly dashboard combines all teams' order status counts.|Bảng theo dõi hằng tuần tổng hợp số đơn theo trạng thái của các bộ phận.",
    "Management information|Thông tin quản lý",
  ],
]);
const diagnose = pairs([
  [
    "One order appears three times after a join to delivery records.|Một đơn xuất hiện ba lần sau khi ghép với các bản ghi giao hàng.",
    "Recalculate order volume from distinct order IDs.|Tính lại số đơn theo mã đơn không trùng.",
  ],
  [
    "A receiving team cannot tell which source request produced a transfer.|Bộ phận nhận không biết giao dịch chuyển phát sinh từ yêu cầu nào.",
    "Require the upstream reference in the handoff record.|Bổ sung mã tham chiếu ở bước trước vào bản ghi bàn giao.",
  ],
  [
    "A closure average ignores open cases approaching their due dates.|Trung bình của hồ sơ đã đóng bỏ qua hồ sơ mở sắp đến hạn.",
    "Add an open-work age or overdue measure that retains those cases.|Thêm chỉ tiêu độ tuổi hoặc quá hạn của hồ sơ mở để theo dõi các trường hợp đó.",
  ],
  [
    "A local queue shrinks but the promised customer date is still missed.|Hàng chờ trong một bộ phận giảm nhưng vẫn giao trễ hẹn với khách.",
    "Trace total lead time through the downstream handoffs.|Lần theo tổng thời gian từ đầu đến cuối qua các bước bàn giao sau đó.",
  ],
  [
    "A chart rises abruptly when the eligibility definition changes.|Biểu đồ tăng đột ngột khi định nghĩa hồ sơ đủ điều kiện đổi.",
    "Restate the definition or calculate a comparison on consistent eligibility.|Nêu lại định nghĩa hoặc tính phép so sánh theo cùng tiêu chí đủ điều kiện.",
  ],
  [
    "The report is updated from yesterday's file although the decision needs today's records.|Báo cáo lấy tệp hôm qua dù quyết định cần dữ liệu hôm nay.",
    "Verify refresh timing and the latest covered date.|Kiểm tra thời điểm làm mới và ngày cuối được phản ánh.",
  ],
]);

export const organizationReview = () =>
  bisReview(organizationSection.moduleId, scenarios, match, diagnose);
