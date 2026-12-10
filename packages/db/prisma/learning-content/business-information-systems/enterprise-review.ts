import { item, pairs } from "../econometrics/exam-design";
import { enterpriseSection } from "./enterprise";
import { bisReview } from "./review";

const scenarios = [
  item(
    "The sales portal and warehouse screen look identical, but cancelling a sale leaves stock reserved.|Màn hình bán hàng và kho trông giống nhau, nhưng hủy đơn không giải phóng phần hàng đã giữ.",
    "The screen design does not establish integrated state changes.|Giao diện giống nhau không chứng minh trạng thái được cập nhật xuyên suốt.",
    "Trace the cancelled order reference and verify that its reservation is released once.|Theo mã đơn đã hủy và xác minh phần giữ hàng của đơn đó chỉ được giải phóng một lần.",
    "A common screen proves the cancellation reached inventory.|Chung một giao diện chứng minh hủy đơn đã cập nhật kho.",
    "Copy the screen layout again instead of checking reservation records.|Sao lại giao diện thay vì kiểm tra hồ sơ giữ hàng.",
  ),
  item(
    "A small consultancy has few bills and no stock to coordinate; its existing accounting system reconciles all invoices.|Công ty tư vấn nhỏ có ít hóa đơn, không quản lý tồn kho và phần mềm hiện tại đối chiếu đầy đủ hóa đơn.",
    "A full ERP replacement is not justified by those facts alone.|Chỉ các dữ kiện đó chưa đủ cơ sở để thay bằng ERP đầy đủ.",
    "Assess unmet cross-team needs, costs, and migration risk before changing systems.|Đánh giá nhu cầu liên phòng còn thiếu, chi phí và rủi ro chuyển hệ thống trước khi thay.",
    "Every legally registered organization requires a full ERP immediately.|Mọi tổ chức đăng ký hợp pháp đều phải triển khai ERP đầy đủ ngay.",
    "Purchase modules before defining the operational gap.|Mua phân hệ trước khi xác định vấn đề nghiệp vụ.",
  ),
  item(
    "Two branches with different reporting responsibilities move into the same building.|Hai chi nhánh có trách nhiệm báo cáo khác nhau chuyển vào cùng một tòa nhà.",
    "Sharing an address does not make the organizational records interchangeable.|Chung địa chỉ không làm hai hồ sơ tổ chức thay thế được nhau.",
    "Keep organizational IDs distinct unless an authorized structure change also merges their responsibilities.|Giữ mã tổ chức riêng trừ khi có thay đổi cơ cấu được duyệt gộp cả trách nhiệm.",
    "A street address is the only key needed to identify reporting units.|Chỉ cần địa chỉ đường phố làm khóa nhận diện đơn vị báo cáo.",
    "Merge reporting records just because both branches share a building.|Gộp hồ sơ báo cáo chỉ vì hai chi nhánh chung tòa nhà.",
  ),
  item(
    "A manufacturer updates the name of inventory part M-18; the physical part and specification remain unchanged.|Nhà sản xuất đổi tên vật tư M-18, còn vật tư và quy cách không đổi.",
    "A description change does not require a new material identity.|Đổi tên mô tả không đòi hỏi tạo mã vật tư khác.",
    "Keep the key, document the approved name change, and preserve the attributes needed for historical records.|Giữ mã, ghi lại thay đổi tên đã duyệt và bảo toàn thuộc tính cần cho hồ sơ lịch sử.",
    "A revised name proves the old and new listings are different physical parts.|Tên mới chứng minh hai tên chỉ hai vật tư khác nhau.",
    "Delete the old part record even though posted receipts still reference it.|Xóa hồ sơ vật tư cũ dù phiếu nhận đã ghi vẫn tham chiếu mã đó.",
  ),
  item(
    "The same material appears twice on a purchase order under different promised dates.|Cùng một vật tư xuất hiện ở hai dòng đơn mua với hai ngày giao hẹn khác nhau.",
    "A material ID alone does not identify the individual order line.|Chỉ mã vật tư chưa nhận diện được dòng đơn hàng cụ thể.",
    "Use both the purchase document and line reference when matching the receipt.|Dùng cả mã đơn mua và số dòng khi đối chiếu phiếu nhận.",
    "A supplier and material code always identify one unique order line.|Cặp nhà cung cấp và mã vật tư luôn xác định duy nhất một dòng đơn.",
    "Combine the lines before checking which date and quantity applied to each one.|Gộp dòng trước khi xác minh ngày và số lượng của từng dòng.",
  ),
  item(
    "An approved payment account changes on June 16. A May payment must be audited.|Tài khoản nhận tiền đã được duyệt thay đổi vào 16/06. Cần kiểm tra khoản thanh toán tháng 5.",
    "The current master value does not show which account was used in May.|Thuộc tính hiện tại trong hồ sơ chủ không cho biết tháng 5 đã dùng tài khoản nào.",
    "Use the posted payment evidence and the master record version effective at payment time.|Dùng chứng từ thanh toán đã ghi và phiên bản hồ sơ chủ có hiệu lực lúc trả tiền.",
    "The latest master value is always the historical value on every transaction.|Giá trị chủ mới nhất luôn là giá trị lịch sử trên mọi giao dịch.",
    "Overwrite the payment evidence with the current account data.|Ghi đè chứng cứ thanh toán bằng thông tin tài khoản hiện tại.",
  ),
  item(
    "A receiving supervisor is absent. A colleague asks to borrow the supervisor account to post a delivery.|Quản lý nhận hàng vắng mặt. Đồng nghiệp đề nghị mượn tài khoản quản lý để ghi nhận chuyến giao.",
    "Borrowing that account breaks the link between permission and an accountable person.|Mượn tài khoản làm mất mối liên hệ giữa quyền thao tác và người chịu trách nhiệm.",
    "Use a documented delegation to an authorized substitute using their own account.|Dùng ủy quyền có ghi nhận cho người thay thế có thẩm quyền, bằng tài khoản của chính họ.",
    "Sharing a login preserves accountability because the screen shows the right role.|Dùng chung tài khoản vẫn giữ được trách nhiệm cá nhân vì màn hình hiện đúng vai trò.",
    "Switch accounts without recording who acted.|Đổi tài khoản mà không ghi ai đã thực hiện thao tác.",
  ),
  item(
    "After migration, 32 open invoices total less than the 32 source invoices in the same currency.|Sau chuyển dữ liệu, 32 hóa đơn còn phải trả có tổng tiền thấp hơn 32 hóa đơn nguồn cùng đồng tiền.",
    "Matching the record count is not enough to reconcile the migrated balances.|Số bản ghi khớp chưa đủ để đối chiếu số dư sau chuyển đổi.",
    "Reconcile invoice IDs, amounts and status before accepting the migration.|Đối chiếu mã, số tiền và trạng thái trước khi nghiệm thu chuyển đổi.",
    "Equal counts guarantee the amounts and document links match.|Cùng số dòng bảo đảm số tiền và liên kết chứng từ đều khớp.",
    "Sign off using the count alone without examining the difference.|Nghiệm thu chỉ theo số dòng, không xem chênh lệch tiền.",
  ),
  item(
    "An outbound inventory update is acknowledged, but the receiving system shows a different material unit.|Bản cập nhật xuất kho được báo đã nhận nhưng hệ thống phía sau cho thấy đơn vị vật tư khác.",
    "An acknowledgement does not prove equivalent business quantities.|Phản hồi đã nhận không chứng minh số lượng nghiệp vụ tương đương.",
    "Compare source and target material keys, units and approved conversion before using the posted stock balance.|So mã vật tư, đơn vị và cách quy đổi đã duyệt giữa hai hệ thống trước khi dùng số dư kho.",
    "The acknowledgement guarantees correct unit conversion.|Phản hồi xác nhận bảo đảm quy đổi đơn vị đúng.",
    "Validate the message count instead of the inventory quantities.|Kiểm tra số thông báo thay vì số lượng hàng tồn.",
  ),
  item(
    "A test order passes on the first submission; a retry records two downstream requests with the same upstream reference.|Đơn thử nghiệm qua lần gửi đầu nhưng khi gửi lại, phía sau ghi hai yêu cầu cùng tham chiếu nguồn.",
    "The normal flow passed, but the duplicate handling failed.|Luồng bình thường đạt, còn xử lý giao dịch trùng chưa đạt.",
    "Repeat the retry test and require one valid downstream record per source event.|Thử gửi lại và yêu cầu đúng một hồ sơ hợp lệ ở bước sau cho mỗi sự kiện gốc.",
    "A first-time success makes retry behavior irrelevant to acceptance.|Lần đầu thành công thì không cần xem gửi lại khi nghiệm thu.",
    "Accept the duplicate requests without investigating the downstream state.|Chấp nhận hai yêu cầu trùng mà không kiểm tra trạng thái ở bước sau.",
  ),
];
const match = pairs([
  [
    "A defined unit in which financial balances are recorded|Đơn vị đã xác định để ghi nhận số dư tài chính",
    "Organizational data|Dữ liệu tổ chức",
  ],
  [
    "A governed reusable supplier profile|Hồ sơ nhà cung cấp được quản lý để dùng lại",
    "Master data|Dữ liệu chủ",
  ],
  [
    "The approved receipt of goods for one delivery|Lần nhận hàng đã được duyệt cho một chuyến giao",
    "Transaction data|Dữ liệu giao dịch",
  ],
  [
    "The action of letting an assigned user approve a request|Cho phép người được phân công phê duyệt một yêu cầu",
    "Permission|Quyền thao tác",
  ],
  [
    "A supplier identifier validated against two source systems|Mã nhà cung cấp được đối chiếu giữa hai hệ thống nguồn",
    "Cross-reference|Bảng đối chiếu mã",
  ],
  [
    "Retaining the terms in effect when an invoice was posted|Giữ điều khoản có hiệu lực lúc hóa đơn được ghi sổ",
    "Historical snapshot|Bản chụp lịch sử",
  ],
]);
const diagnose = pairs([
  [
    "An invoice queue does not list a receipt saved by receiving.|Hàng chờ hóa đơn không có phiếu đã lưu của bộ phận nhận.",
    "Verify posting state and downstream visibility for that same receipt.|Kiểm tra trạng thái ghi nhận và khả năng hiển thị ở bước sau của đúng phiếu đó.",
  ],
  [
    "Two different parts are labeled SM-01 in separate legacy systems.|Hai vật tư khác nhau cùng mang mã SM-01 ở hai hệ thống cũ.",
    "Include source identity when building the mapping to ERP keys.|Giữ mã nguồn khi lập bảng đối chiếu với mã ERP.",
  ],
  [
    "Posted invoice display has silently adopted a new tax address.|Hóa đơn đã ghi sổ âm thầm hiển thị địa chỉ thuế mới.",
    "Recover the recorded address applicable to that document date.|Khôi phục địa chỉ áp dụng vào ngày của chứng từ đó.",
  ],
  [
    "A warehouse user can both record accepted quantity and approve payment.|Một tài khoản kho vừa ghi được số lượng chấp nhận vừa duyệt được chi tiền.",
    "Separate duties and check that the warehouse role cannot authorize payment.|Tách trách nhiệm và kiểm tra vai trò kho không thể duyệt chi tiền.",
  ],
  [
    "The migration matches totals but twice lists one document and omits another of equal value.|Chuyển dữ liệu khớp tổng tiền nhưng lặp một chứng từ và bỏ một chứng từ khác cùng giá trị.",
    "Reconcile by document key as well as by aggregate value.|Đối chiếu cả theo mã chứng từ lẫn tổng giá trị.",
  ],
  [
    "A purchase order has several lines for the same material.|Đơn mua có nhiều dòng cùng một vật tư.",
    "Pass the specific order-line reference before the receipt is matched.|Chuyển đúng mã dòng đơn mua trước khi đối chiếu phiếu nhận.",
  ],
]);

export const enterpriseReview = () =>
  bisReview(enterpriseSection.moduleId, scenarios, match, diagnose);
