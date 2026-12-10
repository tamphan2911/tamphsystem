import { item, pairs } from "../econometrics/exam-design";
import { fulfillmentSection } from "./fulfillment";
import { bisReview } from "./review";

const cases = [
  item(
    "A shipping label is printed, but the goods issue is still unposted.|Nhãn vận chuyển đã in nhưng nghiệp vụ xuất chưa được ghi.",
    "The label does not establish an inventory decrease.|Nhãn không chứng minh tồn kho đã giảm.",
    "Check the confirmed issue event and its delivery reference before counting it as shipped.|Kiểm tra sự kiện xuất đã xác nhận và mã chuyến trước khi tính là đã gửi.",
    "Printing a label is sufficient to prove the stock left.|In nhãn là đủ chứng minh hàng đã xuất.",
    "Deduct the labeled quantity again when the issue posts.|Trừ lượng trên nhãn lần nữa khi ghi xuất.",
  ),
  item(
    "The order is for 24 units; 10 have been issued and billed under delivery-based billing.|Đơn đặt 24; đã xuất và tính tiền 10 theo quy tắc lập hóa đơn theo giao hàng.",
    "Fourteen remain to be shipped, with no unbilled issues yet.|Còn chờ xuất 14 và chưa có hàng đã xuất mà chưa tính tiền.",
    "Use new confirmed deliveries as the basis for later billing.|Dùng các chuyến xuất mới đã xác nhận làm căn cứ tính tiền sau.",
    "The remaining 14 must be billed immediately because they were ordered.|Phải tính tiền ngay 14 món còn lại vì đã được đặt.",
    "Bill the whole original order again without reviewing prior deliveries.|Tính lại toàn đơn mà không xem lần giao trước.",
  ),
  item(
    "A transport delay separates the warehouse issue on Monday from the customer receiving the shipment Thursday.|Chậm vận chuyển khiến kho xuất thứ Hai nhưng khách tới thứ Năm mới nhận.",
    "Issue and customer receipt describe different points in the process.|Xuất kho và khách nhận là hai mốc khác nhau.",
    "Use confirmed customer receipt to evaluate a customer-delivery promise.|Dùng xác nhận khách nhận để đánh giá lời hẹn giao cho khách.",
    "The Monday issue date automatically proves the customer received on Monday.|Ngày xuất thứ Hai tự chứng minh khách nhận thứ Hai.",
    "Delete the Thursday receipt date to simplify the delivery measure.|Xóa ngày nhận thứ Năm để đơn giản hóa chỉ tiêu.",
  ),
  item(
    "One sales line is split across two issue records. The first was billed, but the second has no linked invoice.|Một dòng bán chia hai lần xuất. Lần thứ nhất đã tính tiền, lần sau chưa có hóa đơn tham chiếu.",
    "Shipping completion need not mean billing completion.|Giao xong không đồng nghĩa với tính tiền xong.",
    "Trace the second eligible delivery separately and avoid rebilling the first.|Theo riêng chuyến thứ hai đủ điều kiện và tránh tính lại chuyến đầu.",
    "If one linked invoice exists, all shipments must have been billed.|Chỉ cần có một hóa đơn tham chiếu thì chắc chắn mọi chuyến đã tính tiền.",
    "Ignore delivery references and rebill the complete order quantity.|Bỏ mã chuyến và tính tiền lại toàn bộ lượng đặt.",
  ),
  item(
    "A posted invoice creates a receivable. The customer has not yet transferred any money.|Hóa đơn đã ghi làm phát sinh phải thu. Khách chưa chuyển tiền.",
    "Billing and cash collection are separate events.|Ghi hóa đơn và thu tiền là hai sự kiện riêng.",
    "Monitor the open receivable using the invoice's due date.|Theo dõi khoản phải thu còn mở theo hạn trên hóa đơn.",
    "A posted invoice proves the bank account balance rose.|Hóa đơn đã ghi chứng minh số dư ngân hàng tăng.",
    "Record an incoming payment solely because an invoice was posted.|Ghi nhận đã thu tiền chỉ vì hóa đơn đã ghi.",
  ),
  item(
    "The bank receipt is real, but the customer gave an invoice number that does not match the open item.|Tiền đã về thực tế nhưng khách ghi số hóa đơn không khớp khoản còn mở.",
    "The cash can be recognized without clearing this specific invoice yet.|Có thể ghi nhận tiền về nhưng chưa tất toán hóa đơn cụ thể này.",
    "Verify the remittance details before applying the amount to an invoice.|Xác minh nội dung chuyển tiền trước khi phân bổ vào hóa đơn.",
    "Equal amounts always authorize clearing any open invoice.|Cùng số tiền luôn cho phép tất toán bất kỳ hóa đơn mở nào.",
    "Take the oldest invoice off the collection list regardless of payment identity.|Bỏ hóa đơn cũ nhất khỏi danh sách thu nợ dù chưa xác định khoản trả.",
  ),
  item(
    "A buyer returns goods before the credit is approved and the goods are held for inspection.|Khách trả hàng trước khi khoản giảm được duyệt và hàng được giữ để kiểm tra.",
    "The return arrival alone confirms neither usable stock nor a receivable reduction.|Hàng trả tới kho chưa xác nhận tồn khả dụng hay giảm phải thu.",
    "Verify the warehouse disposition and the credit posting as separate decisions.|Xác minh riêng quyết định xử lý hàng ở kho và việc ghi giảm công nợ.",
    "All returned goods immediately become available and automatically clear the invoice.|Mọi hàng trả lập tức dùng được và tự động tất toán hóa đơn.",
    "Sell the quarantined units again without a disposition decision.|Bán lại hàng cách ly mà chưa có quyết định xử lý.",
  ),
  item(
    "An approved credit for a return was linked to the customer's wrong invoice.|Chứng từ giảm đã duyệt do trả hàng bị gắn vào sai hóa đơn của khách.",
    "The credit can be valid while the allocation is wrong.|Khoản giảm có thể hợp lệ nhưng phân bổ sai.",
    "Use the return and original billing references to correct the allocation under policy.|Dùng mã trả hàng và hóa đơn gốc để sửa phân bổ theo quy định.",
    "An approved credit validates whichever invoice happened to receive it.|Khoản giảm đã duyệt xác nhận hóa đơn nào nhận cũng đúng.",
    "Change the original sales order quantity to hide the allocation issue.|Sửa lượng trên đơn bán gốc để che lỗi phân bổ.",
  ),
  item(
    "A goods issue and a later invoice are linked to the same quantities under an accrual process.|Một lần xuất và hóa đơn sau nối cùng các đơn vị hàng theo quy trình dồn tích.",
    "The issue can affect inventory and cost while the invoice affects revenue and receivables.|Xuất có thể làm đổi tồn và giá vốn; hóa đơn làm đổi doanh thu và phải thu.",
    "Reconcile the separate inventory and billing entries against their references.|Đối chiếu riêng bút toán kho và hóa đơn theo mã tham chiếu.",
    "A single document must be used to record inventory, revenue and cash at once.|Phải dùng một chứng từ để ghi tồn, doanh thu và tiền cùng lúc.",
    "Record cost of goods sold again when collecting payment.|Ghi giá vốn lần nữa lúc thu tiền.",
  ),
  item(
    "A collection report for June uses June invoices but subtracts payments applied in July.|Báo cáo thu nợ tháng 6 lấy các hóa đơn tháng 6 nhưng trừ khoản phân bổ trong tháng 7.",
    "The report understates the open amount at June's cutoff.|Báo cáo làm thấp số còn phải thu tại mốc chốt tháng 6.",
    "Rebuild the report using the same cutoff for invoices, credits and applied payments.|Lập lại báo cáo dùng cùng ngày chốt cho hóa đơn, khoản giảm và tiền đã phân bổ.",
    "Future collection belongs in the June open balance whenever the invoice is from June.|Tiền thu tương lai luôn thuộc số dư mở tháng 6 nếu hóa đơn lập trong tháng 6.",
    "Use the current bank balance as the historical receivables balance.|Lấy số dư ngân hàng hiện tại làm công nợ phải thu quá khứ.",
  ),
];
const match = pairs([
  [
    "Warehouse planning record for an outbound shipment|Chứng từ kho dùng để lập chuyến giao đi",
    "Outbound delivery|Chứng từ giao hàng",
  ],
  [
    "Confirmed movement that decreases warehouse stock|Nghiệp vụ xác nhận làm giảm tồn kho",
    "Goods issue|Ghi xuất kho",
  ],
  [
    "Document that charges for a previously eligible shipment|Chứng từ tính tiền cho chuyến đã đủ điều kiện",
    "Customer invoice|Hóa đơn khách hàng",
  ],
  [
    "Balance owed on a posted invoice after applying valid amounts|Khoản còn nợ trên hóa đơn đã ghi sau khi phân bổ các số hợp lệ",
    "Open receivable|Khoản phải thu còn mở",
  ],
  [
    "Money received but not tied to a specific open invoice|Tiền đã nhận nhưng chưa gắn với hóa đơn mở cụ thể",
    "Unapplied receipt|Khoản thu chưa phân bổ",
  ],
  [
    "Approved accounting document reduces an existing customer invoice amount.|Chứng từ kế toán đã duyệt làm giảm số tiền trên hóa đơn khách hiện có.",
    "Linked credit|Chứng từ giảm phải thu có tham chiếu",
  ],
]);
const diagnose = pairs([
  [
    "The inventory report drops quantity at delivery creation, although dispatch never occurred.|Báo cáo kho giảm lượng khi tạo chứng từ giao dù chưa thực sự xuất.",
    "Check for the posted goods issue before recognizing a stock movement.|Kiểm tra đã ghi xuất hay chưa trước khi ghi nhận biến động tồn.",
  ],
  [
    "The order has shipped completely, but one independently issued delivery was never billed.|Đơn đã xuất hết nhưng một chuyến xuất riêng chưa lập hóa đơn.",
    "Reconcile billable quantity by delivery and line against posted invoices.|Đối chiếu lượng đủ điều kiện theo chuyến và dòng với hóa đơn đã ghi.",
  ],
  [
    "A deposit has no verified invoice reference.|Khoản tiền về chưa có số hóa đơn đã xác minh.",
    "Keep the cash unapplied until the customer allocation can be verified.|Giữ tiền chưa phân bổ đến khi xác minh được phải gắn vào khoản nào.",
  ],
  [
    "Returned merchandise is in the inspection area but the sales dashboard counts it as usable.|Hàng trả nằm ở khu kiểm tra nhưng báo cáo bán hàng tính là tồn dùng được.",
    "Verify disposition before adding it to available stock.|Xác minh hướng xử lý trước khi cộng vào tồn khả dụng.",
  ],
  [
    "The return credit posted but reduced an unrelated invoice.|Chứng từ giảm của hàng trả đã ghi nhưng trừ nhầm hóa đơn khác.",
    "Trace the original billing reference and correct the credit allocation.|Theo mã hóa đơn gốc và sửa phân bổ khoản giảm.",
  ],
  [
    "Accounts receivable and the bank register contain events from different cutoffs.|Sổ phải thu và sổ ngân hàng dùng sự kiện tới các mốc chốt khác nhau.",
    "Align reporting dates before comparing clearing to cash movements.|Đưa báo cáo về cùng ngày chốt trước khi so tất toán với biến động tiền.",
  ],
]);

export const fulfillmentReview = () =>
  bisReview(fulfillmentSection.moduleId, cases, match, diagnose);
