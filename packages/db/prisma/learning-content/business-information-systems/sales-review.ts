import { item, pairs } from "../econometrics/exam-design";
import { bisReview } from "./review";
import { salesSection } from "./sales";

const cases = [
  item(
    "A prospect requests a price and lead time but has not committed to any quantity.|Khách tiềm năng hỏi giá và thời gian giao nhưng chưa cam kết mua số lượng nào.",
    "This is an inquiry, not an accepted sales order.|Đây là hỏi hàng, chưa phải đơn bán được xác nhận.",
    "Record the request and prepare a quote if the terms can be offered.|Ghi yêu cầu rồi lập báo giá nếu có thể đưa ra điều khoản.",
    "Every request for a price is a sale.|Mọi yêu cầu báo giá đều là một giao dịch đã bán.",
    "Create a shipment immediately against the inquiry.|Lập chuyến giao ngay theo yêu cầu hỏi hàng.",
  ),
  item(
    "A buyer sends a purchase order citing a quotation that expired last week.|Khách gửi đơn mua theo báo giá đã hết hạn tuần trước.",
    "The cited quotation is not enough to establish current agreed terms.|Chỉ dẫn báo giá đó chưa đủ để xác nhận điều khoản hiện tại.",
    "Confirm updated terms with the customer before accepting the sales order.|Xác nhận lại điều khoản với khách trước khi chấp nhận đơn bán.",
    "An expired quotation is automatically renewed by a buyer reference.|Khách ghi tham chiếu thì báo giá hết hạn tự gia hạn.",
    "Delete the old quotation and accept without checking either version.|Xóa báo giá cũ rồi xác nhận đơn mà không kiểm tra phiên bản nào.",
  ),
  item(
    "The seller receives the same buyer purchase number again, with no approved change or new line.|Bên bán nhận lại cùng số đơn mua của khách, không có sửa đổi hoặc dòng mới đã duyệt.",
    "A repeated message may represent an existing commercial order.|Thông báo lặp có thể chỉ là đơn giao dịch đã có.",
    "Verify whether a sales order already links to that buyer reference before opening another.|Kiểm tra mã đơn mua đã nối với đơn bán nào trước khi lập đơn khác.",
    "A repeated message always means demand has doubled.|Thông báo lặp luôn có nghĩa nhu cầu tăng gấp đôi.",
    "Add a second sales order without checking the customer reference.|Lập đơn bán thứ hai mà không kiểm tra mã đơn của khách.",
  ),
  item(
    "A charity's headquarters orders supplies, but a regional center receives them. The agreement names a central treasury as payer.|Trụ sở hội từ thiện đặt hàng, trung tâm vùng nhận hàng; thỏa thuận chỉ định bộ phận ngân quỹ trung tâm trả tiền.",
    "The receiving location and payer are different roles.|Nơi nhận và bên trả tiền là hai vai trò khác nhau.",
    "Route delivery and payment records to the appropriate parties using the approved terms.|Chuyển hồ sơ giao hàng và thanh toán cho đúng bên theo điều khoản đã duyệt.",
    "The regional center necessarily owes payment because goods arrive there.|Trung tâm vùng chắc chắn chịu nợ vì hàng giao tới đó.",
    "Replace the payer with the delivery address by default.|Mặc định thay bên trả bằng địa chỉ giao hàng.",
  ),
  item(
    "A customer updates the ship-to address after one of two deliveries is already released.|Khách đổi địa chỉ nhận sau khi một trong hai chuyến đã phát hành.",
    "The effective change must be checked against each delivery's status.|Phải kiểm tra hiệu lực thay đổi theo trạng thái từng chuyến.",
    "Confirm how the released delivery is handled and record the new address for eligible future shipments.|Xác nhận cách xử lý chuyến đã phát hành rồi ghi địa chỉ mới cho chuyến sau đủ điều kiện.",
    "A new master address silently rewrites every shipment in all states.|Địa chỉ chủ mới tự đổi mọi chuyến giao ở mọi trạng thái.",
    "Erase the address used on already released records.|Xóa địa chỉ đã dùng trên chứng từ phát hành trước.",
  ),
  item(
    "A warehouse has 18 on hand. Five are committed and another four are quarantined, with no overlap.|Kho có 18 đơn vị thực tế, 5 đã cam kết và 4 khác bị cách ly, không giao nhau.",
    "Only nine are currently uncommitted and usable under these assumptions.|Theo giả định này, chỉ còn 9 đơn vị chưa cam kết và có thể dùng.",
    "Use the availability snapshot rather than total physical stock when promising a date.|Dùng lượng khả dụng tại mốc chốt, không lấy toàn bộ tồn thực tế khi hẹn giao.",
    "All 18 can be promised because they are physically present.|Có thể hứa cả 18 vì đều đang hiện diện trong kho.",
    "Reserve quarantined stock as if inspection had already passed.|Giữ hàng đang cách ly như thể đã qua kiểm tra.",
  ),
  item(
    "The missing stock is scheduled to arrive Friday, two days after the requested delivery.|Phần hàng thiếu dự kiến tới thứ Sáu, sau ngày khách yêu cầu giao hai ngày.",
    "The later receipt does not support the original requested date.|Lô hàng về sau không hỗ trợ được ngày yêu cầu ban đầu.",
    "Offer a confirmed later date or split the order with the customer's agreement.|Đề xuất ngày muộn đã xác minh hoặc chia chuyến nếu khách đồng ý.",
    "Future receipts always count as available on any earlier requested day.|Hàng sắp về luôn tính là khả dụng vào bất kỳ ngày yêu cầu sớm hơn.",
    "Backdate the inbound stock so the original promise passes.|Lùi ngày ghi hàng về để lời hứa ban đầu qua kiểm tra.",
  ),
  item(
    "A customer's credit limit would be exceeded by a new order, even though inventory is available.|Đơn mới làm khách vượt hạn mức tín dụng dù kho đủ hàng.",
    "Availability does not lift the independent credit hold.|Đủ hàng không mở được chặn tín dụng độc lập.",
    "Ask the authorized credit role to resolve the block before goods release.|Yêu cầu vai trò tín dụng có thẩm quyền xử lý chặn trước khi cho xuất.",
    "Stock availability is sufficient permission to dispatch.|Khả dụng là đủ thẩm quyền để xuất hàng.",
    "Change the stock status instead of resolving customer credit.|Sửa trạng thái kho thay vì xử lý tín dụng khách hàng.",
  ),
  item(
    "Credit approval is recorded for the full order; a physical inspection now blocks part of the available stock.|Đã duyệt tín dụng toàn đơn nhưng kiểm tra hàng vừa chặn một phần tồn khả dụng.",
    "Credit approval cannot replace a valid availability check.|Duyệt tín dụng không thay được kiểm tra khả dụng còn hiệu lực.",
    "Recheck the quantity and revise the promise with the customer if needed.|Kiểm tra lại số lượng và thống nhất lịch mới với khách nếu cần.",
    "The credit approval means the quarantined units are available to ship.|Duyệt tín dụng làm số bị cách ly trở thành hàng xuất được.",
    "Keep the original promise without checking the blocked stock.|Giữ nguyên lịch hẹn mà không kiểm tra phần bị chặn.",
  ),
  item(
    "The seller saves a trade order, but no goods issue or billing has occurred.|Bên bán lưu đơn giao dịch, chưa ghi xuất hàng hoặc lập hóa đơn.",
    "The records show order entry, not fulfilled or billed sales.|Hồ sơ cho thấy đã lập đơn, chưa cho thấy đã giao hay tính tiền.",
    "Report the order separately from the downstream fulfillment and billing measures.|Báo đơn hàng riêng với chỉ tiêu giao hàng và lập hóa đơn.",
    "Saving the order proves the customer received and paid for the goods.|Lưu đơn chứng minh khách đã nhận và trả tiền.",
    "Use the saved sales order as bank settlement evidence.|Dùng đơn bán đã lưu làm bằng chứng ngân hàng đã tất toán.",
  ),
];
const match = pairs([
  [
    "Customer asks for available options and lead time.|Khách hỏi lựa chọn và thời gian giao.",
    "Inquiry|Hỏi hàng",
  ],
  [
    "Seller offers price and terms that are valid through a stated date.|Bên bán đề nghị giá và điều khoản có hiệu lực đến ngày xác định.",
    "Quotation|Báo giá",
  ],
  [
    "Buyer sends an approved instruction to purchase from this supplier.|Bên mua gửi chỉ thị đã duyệt để mua từ nhà cung cấp.",
    "Buyer purchase order|Đơn mua của khách",
  ],
  [
    "Seller records the operative order and the agreed schedule lines.|Bên bán ghi đơn tác nghiệp và các lịch giao đã thống nhất.",
    "Seller sales order|Đơn bán của nhà cung cấp",
  ],
  [
    "A specified site must receive the cartons.|Một địa điểm chỉ định phải nhận các thùng hàng.",
    "Ship-to|Bên nhận hàng",
  ],
  [
    "Remaining stock can be assigned only at or after a later receipt date.|Phần tồn còn lại chỉ phân bổ được từ ngày hàng về sau.",
    "Date-specific availability|Khả dụng theo ngày",
  ],
]);
const diagnose = pairs([
  [
    "The customer claims an old quoted price on a new order.|Khách yêu cầu giá báo cũ trên đơn mới.",
    "Check quote validity and document the agreed terms before acceptance.|Kiểm tra thời hạn báo giá và ghi điều khoản thống nhất trước khi nhận đơn.",
  ],
  [
    "The agreed warehouse date is earlier than incoming replenishment.|Ngày kho hẹn sớm hơn ngày nhập bổ sung.",
    "Review the schedule and obtain agreement on a feasible split or later date.|Xem lại lịch, thống nhất giao từng phần hoặc dời sang ngày khả thi.",
  ],
  [
    "The same requested order is transmitted repeatedly.|Cùng yêu cầu đặt hàng được gửi nhiều lần.",
    "Reconcile the buyer reference to the seller's existing order before creating a duplicate.|Đối chiếu mã của khách với đơn bán đang có trước khi tạo trùng.",
  ],
  [
    "The payer's exposure exceeds its agreed limit.|Mức sử dụng tín dụng của bên trả vượt hạn mức.",
    "Hold release until the authorized credit decision is recorded.|Giữ lệnh xuất đến khi ghi quyết định tín dụng đúng thẩm quyền.",
  ],
  [
    "One branch receives the shipment but the invoice went to that branch instead of the designated office.|Chi nhánh nhận hàng nhưng hóa đơn cũng gửi cho chi nhánh thay vì văn phòng chỉ định.",
    "Check the distinct ship-to and bill-to roles in the agreement.|Kiểm tra riêng vai trò nhận hàng và nhận hóa đơn theo thỏa thuận.",
  ],
  [
    "An allocation view counts goods held for quality inspection as usable.|Màn hình phân bổ tính cả hàng tạm giữ kiểm tra là có thể sử dụng.",
    "Exclude quarantined units from the usable quantity under the stated policy.|Loại hàng cách ly khỏi lượng dùng được theo quy định của tình huống.",
  ],
]);

export const salesReview = () =>
  bisReview(salesSection.moduleId, cases, match, diagnose);
