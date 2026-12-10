import { item, pairs } from "../econometrics/exam-design";
import { procurementSection } from "./procurement";
import { bisReview } from "./review";

const cases = [
  item(
    "A department's request is approved, but purchasing has not sent an order to the supplier.|Phòng ban đã được duyệt yêu cầu mua nhưng bộ phận mua chưa gửi đơn cho nhà cung cấp.",
    "The organization approved internal demand; supplier ordering is not yet evidenced.|Đã duyệt nhu cầu nội bộ nhưng chưa có chứng cứ đã đặt với nhà cung cấp.",
    "Check for an authorized purchase order and evidence that it was sent.|Kiểm tra có đơn mua được duyệt và chứng cứ đã gửi hay không.",
    "The supplier must already have received an order because the internal request was approved.|Nhà cung cấp chắc chắn đã nhận đơn vì yêu cầu nội bộ được duyệt.",
    "Ask the receiver to post the goods arrival before issuing the order.|Yêu cầu kho ghi hàng đến trước khi phát hành đơn.",
  ),
  item(
    "A vendor shipment arrives at the dock, but the condition check rejects part of the delivery.|Lô giao đến cửa kho nhưng kiểm tra tình trạng loại một phần hàng.",
    "The presented quantity is larger than the accepted quantity.|Số đã giao đến lớn hơn số chấp nhận.",
    "Record accepted and rejected quantities separately against the order line.|Ghi riêng số chấp nhận và số từ chối theo dòng đơn.",
    "Every item that arrives counts automatically as accepted stock.|Mọi hàng đến tự động được tính là hàng chấp nhận.",
    "Mark rejected goods ready for use without recording the inspection result.|Đánh dấu hàng bị từ chối sẵn sàng sử dụng mà không ghi kết quả kiểm tra.",
  ),
  item(
    "A contractor bills for completed work, but the supervisor has not certified the milestone.|Nhà thầu xuất hóa đơn cho công việc đã làm nhưng người phụ trách chưa xác nhận hoàn thành mốc.",
    "The invoice alone is not evidence of service acceptance.|Chỉ hóa đơn chưa chứng minh dịch vụ đã được nghiệm thu.",
    "Obtain the authorized service acceptance before releasing the invoice through this control.|Lấy xác nhận nghiệm thu có thẩm quyền trước khi cho hóa đơn qua bước kiểm soát.",
    "A service invoice creates warehouse stock and proves the work is accepted.|Hóa đơn dịch vụ tạo tồn kho và chứng minh đã nghiệm thu.",
    "Record the billed hours as physical stock in the warehouse.|Nhập giờ trên hóa đơn vào tồn kho vật chất.",
  ),
  item(
    "One purchase order lists the same component twice, with different delivery deadlines. The receipt names only the component.|Một đơn mua có hai dòng cùng linh kiện nhưng khác hạn giao. Phiếu nhận chỉ ghi mã linh kiện.",
    "The receipt does not yet establish which order line was fulfilled.|Phiếu nhận chưa xác định dòng đơn nào đã được thực hiện.",
    "Match the receipt to the intended document and line before updating open quantity.|Xác định đúng chứng từ và dòng rồi mới cập nhật số còn chờ.",
    "A material identifier uniquely identifies each line on any purchase order.|Mã vật tư nhận diện duy nhất từng dòng trên mọi đơn mua.",
    "Close both lines whenever the component appears on one receipt.|Đóng cả hai dòng khi thấy linh kiện trên một phiếu nhận.",
  ),
  item(
    "A supplier confirms four cartons and the warehouse counts 48 items under an approved conversion of 12 per carton.|Nhà cung cấp xác nhận bốn thùng và kho đếm 48 chiếc, theo quy đổi đã duyệt 12 chiếc một thùng.",
    "These quantities agree after unit conversion.|Hai số lượng khớp sau khi đổi đơn vị.",
    "Record the conversion and compare both values on one unit basis.|Ghi hệ số quy đổi rồi so hai giá trị theo cùng đơn vị.",
    "The warehouse reports a surplus of 44 cartons.|Kho báo thừa 44 thùng.",
    "Subtract 4 from 48 without identifying the units.|Lấy 48 trừ 4 mà không xét đơn vị.",
  ),
  item(
    "A buyer wants to increase the quantity of an order after the first authorized version was sent.|Nhân viên mua muốn tăng lượng đặt sau khi phiên bản đầu đã được duyệt và gửi.",
    "The additional commitment needs the applicable change control.|Cam kết mua thêm cần qua kiểm soát thay đổi theo quy định.",
    "Keep the original version and record who approved the amendment and what the supplier received.|Giữ phiên bản trước và ghi ai duyệt sửa, nhà cung cấp nhận phiên bản nào.",
    "Once any version is approved, later changes never need authorization.|Chỉ cần một phiên bản được duyệt thì mọi sửa đổi sau không cần thẩm quyền.",
    "Overwrite the old version and remove its release history.|Ghi đè phiên bản cũ và xóa lịch sử phát hành.",
  ),
  item(
    "A warehouse completes a return for goods previously accepted; the supplier still owes replacements.|Kho đã trả hàng từng được chấp nhận; nhà cung cấp vẫn phải giao bù.",
    "The reversal reduces net accepted quantity and reopens the replacement requirement.|Phiếu đảo giảm lượng chấp nhận ròng, làm tăng số còn chờ giao bù.",
    "Link the reversal to the receipt and recompute the line's open quantity.|Tham chiếu phiếu nhận từ phiếu đảo rồi tính lại lượng mở của dòng.",
    "Returning the goods leaves net accepted quantity unchanged in all reports.|Trả hàng không làm lượng chấp nhận ròng đổi trong bất kỳ báo cáo nào.",
    "Delete the original receipt so that no arrival is visible.|Xóa phiếu nhận gốc để không còn thấy sự kiện hàng đến.",
  ),
  item(
    "A line for 30 units has only 18 accepted. There is no cancellation or tolerance.|Dòng đơn 30 đơn vị mới chấp nhận 18. Không hủy và không có dung sai.",
    "Twelve units remain open even if the supplier has invoiced the accepted part.|Còn chờ 12 đơn vị dù nhà cung cấp đã xuất hóa đơn cho phần chấp nhận.",
    "Track open delivery independently from invoice processing status.|Theo dõi số còn chờ giao riêng với trạng thái xử lý hóa đơn.",
    "Any partial invoice automatically closes the full delivery commitment.|Hễ có hóa đơn một phần thì toàn bộ cam kết giao tự đóng.",
    "Set open delivery to zero because an invoice exists.|Ghi số còn chờ bằng 0 chỉ vì đã có hóa đơn.",
  ),
  item(
    "One site requests a component but a separate warehouse is explicitly named as receiving location.|Một cơ sở yêu cầu linh kiện, nhưng đơn chỉ định một kho khác làm nơi nhận.",
    "Requesting and receiving units need not be the same.|Đơn vị yêu cầu và nơi nhận không nhất thiết giống nhau.",
    "Check the agreed location on the purchase line before routing the shipment.|Kiểm tra địa điểm đã thỏa thuận ở dòng đơn trước khi chuyển hàng.",
    "The requesting location always overrides the approved receiving site.|Địa điểm của bên yêu cầu luôn thay thế nơi nhận đã duyệt.",
    "Route the shipment by the requester's name without checking the destination.|Chuyển hàng theo tên người yêu cầu mà không kiểm tra đích đến.",
  ),
  item(
    "The same receipt reference appears twice after a scanner retry.|Cùng mã phiếu nhận xuất hiện hai lần sau khi máy quét gửi lại.",
    "The duplicate may overstate the amount accepted.|Bản ghi trùng có thể làm lượng chấp nhận bị đếm thừa.",
    "Verify the original receipt and reconcile the accepted quantity by unique event before sign-off.|Xác minh phiếu gốc và đối chiếu lượng chấp nhận theo sự kiện duy nhất trước khi xác nhận.",
    "A retry proves the supplier delivered the same goods again.|Việc gửi lại chứng minh nhà cung cấp giao lại lô hàng đó.",
    "Add both copies to the accepted total without checking source evidence.|Cộng cả hai bản sao vào tổng chấp nhận mà không xem chứng cứ gốc.",
  ),
];
const match = pairs([
  [
    "A department records an internal need for parts.|Phòng ban ghi nhu cầu nội bộ về phụ tùng.",
    "Purchase requisition|Yêu cầu mua",
  ],
  [
    "The authorized buyer sends terms and quantities to the supplier.|Người mua có thẩm quyền gửi điều khoản và số lượng cho nhà cung cấp.",
    "Purchase order|Đơn mua hàng",
  ],
  [
    "The warehouse records delivered parts by order line.|Kho ghi số phụ tùng thực đến theo từng dòng đơn.",
    "Goods receipt|Phiếu nhận hàng",
  ],
  [
    "The service responsible person certifies agreed labor hours.|Người phụ trách xác nhận số giờ dịch vụ đã thỏa thuận.",
    "Service acceptance|Nghiệm thu dịch vụ",
  ],
  [
    "A posted entry backs out accepted pieces that were returned.|Chứng từ đã ghi đảo số chiếc từng nhận nhưng sau đó trả lại.",
    "Receipt reversal|Phiếu đảo nhận hàng",
  ],
  [
    "The approved quantity not yet fulfilled remains due from the supplier.|Lượng đã duyệt nhưng chưa thực hiện vẫn còn phải giao.",
    "Open delivery quantity|Số lượng còn chờ giao",
  ],
]);
const diagnose = pairs([
  [
    "An expected order exists only as an internal draft.|Giao dịch dự kiến chỉ có bản nháp nội bộ.",
    "Verify purchasing authorization and the actual order sent.|Xác minh phê duyệt và đơn mua thực sự đã gửi.",
  ],
  [
    "Two rows of the order contain the same product code.|Hai dòng đơn có cùng mã sản phẩm.",
    "Use the document ID plus line ID to allocate a receipt.|Dùng mã chứng từ cùng mã dòng để phân bổ phiếu nhận.",
  ],
  [
    "A physical receipt quantity was entered in cartons but analyzed as individual items.|Phiếu nhận nhập theo thùng nhưng phân tích lại coi như số chiếc.",
    "Validate the approved conversion to a common unit.|Kiểm tra hệ số đã duyệt để quy về cùng đơn vị.",
  ],
  [
    "A quantity failed inspection but is shown as available stock.|Hàng không đạt kiểm tra nhưng đang hiển thị là tồn sẵn dùng.",
    "Verify acceptance status and quarantine or reject the affected units.|Xác minh trạng thái nghiệm thu và cách ly hoặc từ chối phần không đạt.",
  ],
  [
    "A nonstock calibration service creates a positive inventory balance.|Dịch vụ hiệu chuẩn không nhập kho nhưng làm số dư hàng tồn tăng.",
    "Check the line type and confirm service acceptance without increasing physical stock.|Kiểm tra loại dòng và xác nhận nghiệm thu dịch vụ không làm tăng tồn vật chất.",
  ],
  [
    "Pending delivery appears closed even after a confirmed return awaiting replacement.|Dòng chờ giao vẫn báo đóng dù hàng đã trả và đang chờ giao bù.",
    "Recalculate open quantity after the linked reversal is posted.|Tính lại lượng còn chờ sau khi ghi phiếu đảo có tham chiếu.",
  ],
]);

export const procurementReview = () =>
  bisReview(procurementSection.moduleId, cases, match, diagnose);
