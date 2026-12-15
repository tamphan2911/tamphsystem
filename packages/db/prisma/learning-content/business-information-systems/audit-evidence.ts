import { independentPractice } from "../reading-structure";
import { p } from "../textbook-path/model";
import { bisExcerpts, bisExcerptForSection } from "./open-excerpts";
import { bisCourseId, bisOpen, bookChapter } from "./model";
import { accountingFoundationsReadings, accountingTransactionReadings } from "../principles-of-accounting/textbook";

type Pair = ReturnType<typeof p>;
type Case = readonly [worked: Pair, prompt: Pair, solution: Pair];
const c = (we: string, wv: string, qe: string, qv: string, ae: string, av: string): Case => [p(we, wv), p(qe, qv), p(ae, av)];

export const bisEvidence = {
  "organization/goals-and-measures": c(
    "A repair desk wants at least 90% of tickets due in June resolved by their due date. Of 20 due tickets, 16 were on time, 2 closed late, and 2 are overdue and open. The measure is 16/20 = 80%, not 16/18. The 90% target is fixed before looking at the outcome.",
    "Bộ phận sửa chữa đặt mục tiêu xử lý đúng hạn ít nhất 90% số phiếu đến hạn tháng 6. Trong 20 phiếu đến hạn, 16 phiếu đúng hạn, 2 đóng trễ, 2 quá hạn còn mở. Chỉ tiêu là 16/20 = 80%, không phải 16/18. Mức 90% được đặt trước khi xem kết quả.",
    "One overdue open ticket is closed tomorrow. Does June's on-time result rise? Which operational measure does improve?",
    "Ngày mai đóng một phiếu quá hạn. Tỷ lệ đúng hạn của tháng 6 có tăng không? Chỉ tiêu vận hành nào cải thiện?",
    "No: the same 16 of 20 met their deadlines. The open overdue backlog falls from 2 to 1.",
    "Không: vẫn chỉ có 16 trong 20 phiếu được xử lý đúng hạn. Số phiếu quá hạn còn mở giảm từ 2 xuống 1.",
  ),
  "organization/functions-and-processes": c(
    "For order O-20, sales confirms at 09:00; the warehouse accepts the handoff at 11:00; packing finishes at 11:30. From confirmation to packed goods there are 150 minutes, including 120 minutes before warehouse acceptance and 30 minutes of packing time. A report of packing time cannot reveal the long wait.",
    "Với đơn O-20, bán hàng xác nhận lúc 09:00; kho nhận bàn giao lúc 11:00 và đóng gói xong lúc 11:30. Từ xác nhận đến đóng gói xong là 150 phút, gồm 120 phút trước khi kho nhận và 30 phút đóng gói. Báo cáo riêng thời gian đóng gói không cho thấy phần chờ dài.",
    "Packing gets 10 minutes faster, but the wait for acceptance grows by 25 minutes. What happens to the elapsed time, and which owner should investigate?",
    "Đóng gói nhanh hơn 10 phút nhưng chờ nhận bàn giao lâu hơn 25 phút. Tổng thời gian đổi thế nào, và ai nên kiểm tra?",
    "Elapsed time rises by 15 minutes to 165. The process owner should investigate the handoff with sales and the warehouse; packing efficiency alone improved.",
    "Tổng thời gian tăng 15 phút, lên 165 phút. Người phụ trách quy trình cần làm việc với bán hàng và kho về khâu bàn giao; chỉ riêng bước đóng gói đã nhanh hơn.",
  ),
  "organization/transactions-and-management-information": c(
    "Order O-31 has two shipments, O-32 has one, and O-33 has none. The joined shipment list has three shipment records but only two order IDs with shipping activity. Count all three orders from the order register for backlog analysis, then attach shipment totals by order ID.",
    "Đơn O-31 có hai lần giao, O-32 có một và O-33 chưa giao. Danh sách giao có ba dòng nhưng chỉ hai mã đơn có hoạt động giao. Khi phân tích đơn tồn, lấy đủ ba đơn từ sổ đơn rồi ghép tổng lượng giao theo mã đơn.",
    "O-33 later has four shipment lines from one dispatch. How many shipment lines exist in total, and how many orders now have a shipment? Can you infer the number fully delivered?",
    "O-33 phát sinh bốn dòng hàng trong một lần xuất. Tổng có bao nhiêu dòng giao và bao nhiêu đơn đã có lần giao? Có suy ra được số đơn đã giao đủ không?",
    "Seven shipment lines and three distinct orders with shipments. Full delivery requires comparing the confirmed quantities with the promised quantities on each order.",
    "Có bảy dòng giao và ba đơn khác nhau đã có giao hàng. Muốn biết đã giao đủ, phải so lượng giao được xác nhận với lượng hẹn trên từng đơn.",
  ),
  "enterprise/scope-and-integration": c(
    "A retailer connects sales and the warehouse so both read the same order line. An approved quantity change from 8 to 6 updates the pick list under the same line ID and preserves the revision. A common login without that synchronized document is not process integration.",
    "Một nhà bán lẻ kết nối bán hàng và kho để hai bên đọc cùng dòng đơn. Lần sửa được duyệt từ 8 xuống 6 cập nhật phiếu soạn hàng trên cùng mã dòng và giữ lịch sử sửa. Dùng chung tài khoản đăng nhập mà chứng từ không đồng bộ thì chưa tích hợp quy trình.",
    "Sales shows version 2 with quantity 6; the warehouse still has version 1 with quantity 8. State the discrepancy and one check that would distinguish a stale display from a failed update.",
    "Bán hàng thấy phiên bản 2 với số lượng 6, kho vẫn thấy phiên bản 1 với số lượng 8. Nêu chênh lệch và một cách phân biệt màn hình cũ với lỗi truyền cập nhật.",
    "The warehouse view is two units over the approved quantity. Compare the registered downstream pick record and its version with the approved change; a refreshed display alone does not prove the downstream record changed.",
    "Góc nhìn của kho cao hơn lượng đã duyệt hai đơn vị. So bản ghi soạn hàng ở bước sau và phiên bản của nó với lần sửa đã duyệt; chỉ tải lại màn hình không chứng minh bản ghi đã đổi.",
  ),
  "enterprise/entries-organizational-master-transaction": c(
    "Company C-01 and plant P-03 define where work is accounted for. Material M-55 stores a reusable description and stock unit. Receipt GR-12 records that four M-55 units were accepted at P-03 on a specific date. Each new receipt refers to the existing material and plant instead of creating them again.",
    "Công ty C-01 và cơ sở P-03 xác định nơi ghi nhận nghiệp vụ. Hồ sơ vật tư M-55 lưu mô tả và đơn vị tồn kho dùng lại. Phiếu GR-12 ghi nhận bốn đơn vị M-55 được chấp nhận tại P-03 vào một ngày cụ thể. Phiếu mới tham chiếu vật tư và cơ sở đã có, không tạo lại hai hồ sơ đó.",
    "A new plant receives the same M-55 next month. Classify the new plant code, the unchanged material and the new receipt.",
    "Một cơ sở mới nhận cùng vật tư M-55 vào tháng sau. Phân loại mã cơ sở mới, hồ sơ vật tư không đổi và phiếu nhận mới.",
    "The plant code is organizational data, M-55 remains master data, and the new receipt is a new transaction record.",
    "Mã cơ sở thuộc dữ liệu tổ chức, M-55 vẫn là dữ liệu chủ, còn phiếu nhận mới là bản ghi giao dịch mới.",
  ),
  "enterprise/identity-and-data-ownership": c(
    "Source X uses supplier 007 for tax ID A; source Y uses 007 for tax ID B. The pair (source, local ID) identifies the incoming record; the verified legal ID supports the mapping to the ERP supplier. Store 007 as text. Converting it to 7 may collide with a distinct key.",
    "Nguồn X dùng mã nhà cung cấp 007 cho mã thuế A; nguồn Y dùng 007 cho mã thuế B. Cặp (nguồn, mã tại nguồn) xác định bản ghi nhập; mã thuế đã xác minh giúp nối với mã nhà cung cấp ERP. Lưu 007 dạng văn bản. Đổi thành 7 có thể trùng một mã khác.",
    "Supplier A changes its legal name effective July 1. What should June's posted invoice retain, and what should a new July purchase order display?",
    "Nhà cung cấp A đổi tên pháp lý từ ngày 01/07. Hóa đơn tháng 6 đã ghi sổ cần giữ gì, và đơn mua mới tháng 7 nên hiện gì?",
    "Retain June's verified document and stable supplier ID. Use the approved July name on new July documents; do not create a replacement supplier solely because its name changed.",
    "Giữ chứng từ tháng 6 đã xác minh và mã nhà cung cấp ổn định. Dùng tên mới đã duyệt trên chứng từ tháng 7; không tạo nhà cung cấp khác chỉ vì đổi tên.",
  ),
  "enterprise/permissions-roles-and-acceptance": c(
    "A receiving clerk saves 7 units against PO-9 line 20. A supervisor posts the receipt. The payable reviewer can now match that receipt ID, line and quantity. The test passes only if the posted evidence appears and the clerk could not perform the supervisor's action.",
    "Nhân viên nhận hàng lưu 7 đơn vị theo PO-9 dòng 20. Quản lý ghi nhận phiếu. Kế toán công nợ lúc này có thể đối chiếu đúng mã phiếu, dòng và số lượng. Phép thử chỉ đạt nếu chứng từ đã ghi xuất hiện và nhân viên không được làm thao tác của quản lý.",
    "The supervisor sees “posted”, but matching shows 7 units against line 10. Is this an authorization fault or a posting-correctness fault, and is the release acceptable?",
    "Quản lý thấy “đã ghi nhận”, nhưng hàng chờ đối chiếu hiện 7 đơn vị ở dòng 10. Lỗi thuộc phân quyền hay kết quả ghi nhận? Có nghiệm thu được không?",
    "There is evidence of wrong posting, not necessarily of unauthorized access. Hold release, trace the upstream line reference and retest both the successful posting and the denied action.",
    "Có bằng chứng ghi nhầm dòng, chưa đủ căn cứ kết luận sai phân quyền. Tạm dừng triển khai, truy mã dòng ở bước trước rồi kiểm thử cả lần ghi đúng và thao tác phải bị chặn.",
  ),
  "accounting/financial-and-management-accounting": c(
    "A VND 6m maintenance expense is posted in one company's June ledger. The internal report assigns VND 4m to packing and VND 2m to delivery. Reassigning VND 1m from packing to delivery changes both cost-center reports but leaves the entity's expense at VND 6m.",
    "Doanh nghiệp ghi chi phí bảo trì 6 triệu đồng trong sổ tháng 6. Báo cáo nội bộ phân bổ 4 triệu cho đóng gói và 2 triệu cho giao nhận. Chuyển 1 triệu từ đóng gói sang giao nhận làm đổi báo cáo hai trung tâm nhưng tổng chi phí của đơn vị vẫn là 6 triệu.",
    "Calculate the new internal balances. Has total financial expense changed? Name one condition needed before comparing this allocation with July.",
    "Tính số nội bộ mới. Tổng chi phí tài chính có đổi không? Nêu một điều kiện trước khi so cách phân bổ với tháng 7.",
    "Packing and delivery each show VND 3m; the ledger remains VND 6m. Compare periods using the same policy and cost-center scope, or explain the change.",
    "Mỗi trung tâm chịu 3 triệu đồng; sổ tài chính vẫn là 6 triệu. Khi so hai kỳ, dùng cùng chính sách và phạm vi trung tâm, hoặc giải thích vì sao khác.",
  ),
  "accounting/double-entry-and-posting": c(
    "A VND 9m June service is accepted and billed on June 29. Under the stated accrual rule, debit expense and credit payable VND 9m in June. On July 3 pay VND 4m: debit payable and credit bank VND 4m. The payment leaves VND 5m due and adds no July expense.",
    "Dịch vụ trị giá 9 triệu đồng được nghiệm thu và có hóa đơn ngày 29/06. Theo quy tắc dồn tích của bài, tháng 6 ghi Nợ chi phí, Có phải trả 9 triệu. Ngày 03/07 trả 4 triệu: Nợ phải trả, Có tiền gửi 4 triệu. Sau khi trả còn nợ 5 triệu, không phát sinh thêm chi phí tháng 7.",
    "The July clerk debits service expense and credits bank for VND 4m. Both sides balance. Which balances are wrong, and by how much?",
    "Tháng 7, kế toán ghi Nợ chi phí dịch vụ và Có tiền gửi 4 triệu. Bút toán cân. Khoản nào sai và sai bao nhiêu?",
    "July expense and the remaining payable are each overstated by VND 4m. Cash still fell by the correct VND 4m; the debit was posted to the wrong account.",
    "Chi phí tháng 7 và số còn phải trả đều cao hơn đúng 4 triệu đồng. Tiền gửi vẫn giảm đúng 4 triệu; sai ở tài khoản ghi Nợ.",
  ),
  "accounting/ledgers-and-open-items": c(
    "Supplier N has a VND 10m invoice with VND 3m applied; supplier S has a VND 4m unpaid invoice. The detail shows VND 7m and VND 4m. The payables control should be VND 11m for the same company, cutoff, currency and coverage.",
    "Nhà cung cấp N có hóa đơn 10 triệu đồng đã cấn 3 triệu; nhà cung cấp S có hóa đơn 4 triệu chưa trả. Chi tiết còn lần lượt 7 triệu và 4 triệu. Với cùng công ty, ngày chốt, đồng tiền và phạm vi, tài khoản tổng hợp phải trả phải là 11 triệu.",
    "The ledger shows VND 11m, but detail lists N at 4m and S at 7m. Is the reconciliation complete?",
    "Sổ cái ghi 11 triệu, nhưng chi tiết ghi N còn 4 triệu và S còn 7 triệu. Đối chiếu đã hoàn tất chưa?",
    "No. The control total passes but N is understated by VND 3m and S overstated by the same amount. Trace invoice and allocation IDs before making corrections.",
    "Chưa. Tổng khớp nhưng N bị ghi thiếu 3 triệu, S bị ghi thừa 3 triệu. Truy mã hóa đơn và chứng từ phân bổ trước khi điều chỉnh.",
  ),
  "accounting/fixed-asset-register-and-close": c(
    "For an illustrative machine costing VND 120m, assume zero residual value, 60 months of straight-line depreciation and a full first month. Charge VND 2m per month. After three charges, accumulated depreciation is VND 6m and carrying value is VND 114m.",
    "Máy trong ví dụ có nguyên giá 120 triệu đồng. Giả định giá trị thu hồi bằng 0, khấu hao đường thẳng 60 tháng và tính đủ tháng đầu. Mỗi tháng khấu hao 2 triệu. Sau ba tháng, hao mòn lũy kế là 6 triệu và giá trị còn lại là 114 triệu.",
    "The fourth monthly charge was missed. What adjusting entry is needed under the assumptions, and what is the corrected carrying amount?",
    "Đơn vị quên ghi khấu hao tháng thứ tư. Theo giả định của bài, cần bút toán nào và giá trị còn lại sau điều chỉnh là bao nhiêu?",
    "Debit depreciation expense and credit accumulated depreciation VND 2m. Carrying value becomes VND 112m. No bank movement is part of this adjustment.",
    "Ghi Nợ chi phí khấu hao, Có hao mòn lũy kế 2 triệu đồng. Giá trị còn lại là 112 triệu. Bút toán này không làm thay đổi số dư ngân hàng.",
  ),
  "procurement/requisition-and-purchase-order": c(
    "A maintenance team raises RQ-18 for 12 valves. Approval allows purchasing to act. The buyer sends PO-114 line 10, committing to 10 valves at the agreed price from supplier S-8. Keep the requisition and order as separate records: two requested valves have not been ordered.",
    "Bộ phận bảo trì lập RQ-18 đề nghị mua 12 van. Phê duyệt cho phép bộ phận mua xử lý. Nhân viên mua gửi PO-114 dòng 10, đặt 10 van theo giá đã thỏa thuận với nhà cung cấp S-8. Giữ riêng đề nghị và đơn mua: còn hai van chưa đặt.",
    "The buyer wants to increase the order to 12, but policy requires a new approval. What quantity should receiving use before the revision is approved and issued?",
    "Nhân viên mua muốn tăng lên 12 nhưng quy định yêu cầu duyệt lại. Trước khi bản sửa được duyệt và gửi, bộ phận nhận hàng đối chiếu theo số nào?",
    "Use the currently authorized and issued 10. Keep the original record and the proposed change; associate any later receipt with the effective order version.",
    "Dùng số 10 đã duyệt và đã gửi. Giữ hồ sơ gốc và yêu cầu sửa; gắn phiếu nhận sau đó với phiên bản đơn có hiệu lực.",
  ),
  "procurement/procurement-organizational-data": c(
    "PO-21 specifies two cases, each containing 12 bottles. The ordering organization and supplier ID identify the agreement; the PO line preserves the original conversion. Receiving 18 bottles is 1.5 cases, not 18 cases.",
    "PO-21 đặt hai thùng, mỗi thùng 12 chai. Đơn vị mua và mã nhà cung cấp xác định thỏa thuận; dòng đơn lưu tỷ lệ quy đổi ban đầu. Nhận 18 chai nghĩa là 1,5 thùng, không phải 18 thùng.",
    "A later supplier catalog defines a case as 10 bottles. What quantity remains on PO-21 if its agreed terms are unchanged?",
    "Danh mục mới của nhà cung cấp ghi mỗi thùng có 10 chai. Nếu điều khoản PO-21 không đổi thì còn chờ bao nhiêu?",
    "Two cases were 24 bottles under the agreed terms. Six bottles remain, equivalent to half an original case. Changing current master data does not rewrite this conversion.",
    "Theo thỏa thuận, hai thùng là 24 chai. Còn chờ sáu chai, bằng nửa thùng theo cách quy đổi gốc. Đổi dữ liệu chủ hiện tại không làm đổi tỷ lệ này.",
  ),
  "procurement/goods-receipt-and-service-acceptance": c(
    "The loading dock receives 18 scales; inspection accepts 15 and quarantines 3. A separate calibration contract lists six hours, but the supervisor accepts four documented hours. The acceptance records support 15 scales and four service hours. They do not add up to 19 inventory units.",
    "Kho nhận 18 cân; kiểm tra đạt 15 và cách ly 3. Hợp đồng hiệu chuẩn riêng ghi sáu giờ, nhưng quản lý chỉ nghiệm thu bốn giờ có hồ sơ. Chứng từ chấp nhận xác nhận 15 cân và bốn giờ dịch vụ, không cộng thành 19 đơn vị tồn kho.",
    "A quarantined scale passes inspection tomorrow. Name the record that should change, and list one count that does not change.",
    "Ngày mai một cân cách ly đạt kiểm tra. Nêu hồ sơ cần cập nhật và một số lượng không đổi.",
    "Post or authorize the stock status change with the inspection reference; accepted scales rise to 16. The original arrival remains 18 and accepted service remains four hours.",
    "Ghi hoặc duyệt việc đổi trạng thái hàng, kèm mã kiểm tra; số cân đạt tăng lên 16. Lượng đến ban đầu vẫn là 18, số giờ dịch vụ đã nghiệm thu vẫn là bốn.",
  ),
  "procurement/partial-receipts-and-open-quantity": c(
    "A line orders 50 units. Posted accepted receipts are 22 and 18; a linked reversal of five leaves 35 net accepted, so 15 are still due. If 20 units were already matched to an invoice, another 15 are supported for matching. Those are different balances even when the numbers happen to agree.",
    "Một dòng đặt 50 chiếc. Hai phiếu nhận đạt ghi 22 và 18; chứng từ đảo liên kết giảm năm chiếc, nên nhận ròng 35 và còn chờ 15. Nếu đã khớp hóa đơn cho 20 chiếc thì còn 15 chiếc đủ căn cứ đối chiếu. Hai đại lượng khác nhau dù tình cờ bằng số.",
    "Another 10 accepted units are posted; no invoice is added. Recalculate both balances.",
    "Ghi nhận thêm 10 chiếc đạt; không có hóa đơn mới. Tính lại hai đại lượng.",
    "Net accepted is 45. Five units remain due (50 − 45) and 25 are available to match (45 − 20).",
    "Nhận ròng 45 chiếc. Còn chờ năm chiếc (50 − 45) và 25 chiếc đủ căn cứ đối chiếu (45 − 20).",
  ),
  "payables/three-way-match": c(
    "A PO authorizes 30 units at 200 thousand VND. The posted receipt accepts 24 and prior invoices cover 18, leaving six units available. A new claim for seven at the agreed price exceeds that allowance by one. The authorized maximum value for the remaining six is 1,200 thousand VND.",
    "Đơn mua duyệt 30 chiếc, giá 200 nghìn đồng/chiếc. Phiếu nhận đã ghi 24 chiếc đạt; hóa đơn trước đã khớp 18, còn được đối chiếu sáu. Hóa đơn mới ghi bảy chiếc đúng đơn giá vẫn vượt một chiếc. Giá trị được duyệt cho sáu chiếc còn lại là 1.200 nghìn đồng.",
    "The supplier corrects the quantity to six but changes the price to 210. Does this pass a zero-tolerance match?",
    "Nhà cung cấp sửa số lượng thành sáu nhưng đổi giá thành 210. Nếu không cho dung sai, hóa đơn có khớp không?",
    "Quantity now passes; price does not. The invoice exceeds authorized value by 6 × 10 = 60 thousand VND. Hold for authorized price verification or correction.",
    "Số lượng đạt nhưng giá không khớp. Hóa đơn vượt giá trị được duyệt 6 × 10 = 60 nghìn đồng. Tạm giữ chờ xác minh giá theo thẩm quyền hoặc sửa hóa đơn.",
  ),
  "payables/exceptions-and-duplicate-controls": c(
    "Invoice J-9 from verified supplier A is already posted. A second submission has the same supplier, invoice number, amount and currency. Payables holds it and traces the prior posting; it does not issue another payable or delete the submitted record.",
    "Hóa đơn J-9 của nhà cung cấp A đã được xác minh và ghi sổ. Lần gửi thứ hai trùng nhà cung cấp, số hóa đơn, số tiền và đồng tiền. Kế toán công nợ tạm giữ để truy bút toán trước; không ghi thêm khoản phải trả và không xóa hồ sơ gửi lại.",
    "A verified supplier B sends its own J-9 for the same value. Can the matching amount and number alone establish a duplicate?",
    "Nhà cung cấp B đã xác minh gửi hóa đơn J-9 của họ với cùng số tiền. Trùng giá trị và số hóa đơn đã đủ kết luận hóa đơn trùng chưa?",
    "No. Verify supplier identity and each underlying order or acceptance reference. The invoice number need not be unique across suppliers.",
    "Chưa. Kiểm tra danh tính nhà cung cấp và mã đơn hoặc chứng từ nghiệm thu của từng hóa đơn. Số hóa đơn không nhất thiết duy nhất giữa các nhà cung cấp.",
  ),
  "payables/payable-versus-payment": c(
    "A posted payable is VND 8m. Treasury sends a VND 3m instruction, which the bank rejects; open payable stays at VND 8m. A later confirmed transfer for VND 2m is allocated to this invoice, reducing the open item to VND 6m. The first instruction never reduced it.",
    "Khoản phải trả đã ghi là 8 triệu đồng. Bộ phận ngân quỹ gửi lệnh 3 triệu nhưng ngân hàng từ chối; phải trả vẫn là 8 triệu. Lần sau chuyển thành công 2 triệu và cấn vào hóa đơn này, còn nợ 6 triệu. Lệnh đầu chưa từng làm giảm công nợ.",
    "Another VND 1m leaves the bank but is not yet allocated to this invoice. What are the recorded invoice balance and the status of the transfer?",
    "Ngân hàng ghi chi thêm 1 triệu nhưng chưa phân bổ vào hóa đơn này. Hóa đơn còn bao nhiêu và khoản chuyển đang ở trạng thái nào?",
    "The invoice still shows VND 6m. The VND 1m is confirmed bank activity but not yet applied to this open item; reconcile and allocate it using verified references.",
    "Hóa đơn vẫn còn 6 triệu. Khoản 1 triệu là giao dịch ngân hàng đã xác nhận nhưng chưa cấn vào khoản nợ này; cần đối chiếu và phân bổ theo mã đã xác minh.",
  ),
  "sales/inquiry-quotation-and-order": c(
    "Inquiry IN-8 requests 12 items. Quote Q-22 offers 12 at 400 thousand VND. The buyer sends PO-6 for 10. The seller confirms 10 and stores that buyer reference on a new seller order SO-19. The operative order is for 10; no shipment is established yet.",
    "Yêu cầu IN-8 hỏi 12 sản phẩm. Báo giá Q-22 chào 12 sản phẩm giá 400 nghìn đồng. Khách gửi PO-6 đặt 10. Bên bán xác nhận 10, lập SO-19 và lưu mã đơn mua của khách trên đó. Đơn đã xác nhận là 10; chưa có bằng chứng giao hàng.",
    "PO-6 shows 390 instead of the quoted 400 and has not been accepted. What should the seller record before release?",
    "PO-6 ghi giá 390 thay vì giá chào 400 và chưa được chấp nhận. Trước khi cho xử lý, bên bán cần ghi gì?",
    "Record the price discrepancy, hold or route approval, and retain both versions. Confirm the agreed price with the buyer before using it on an operative order.",
    "Ghi chênh lệch giá, tạm giữ hoặc chuyển duyệt và giữ hai hồ sơ. Xác nhận giá đã thống nhất với khách trước khi dùng trên đơn chính thức.",
  ),
  "sales/partner-roles-and-sales-records": c(
    "A chain's head office places an order, branch B receives the goods, and the shared-services office pays. A single line schedules five units this week and seven next week. The receiving address belongs to the ship-to role; the two schedule entries do not create two payer records.",
    "Trụ sở chuỗi cửa hàng đặt đơn, chi nhánh B nhận hàng và bộ phận dịch vụ chung trả tiền. Một dòng có lịch giao năm chiếc tuần này, bảy chiếc tuần sau. Địa chỉ nhận thuộc vai trò nhận hàng; hai mốc giao không tạo hai hồ sơ bên trả tiền.",
    "The customer moves the second delivery to branch C. Which record needs an authorized revision, and what is unchanged without a separate instruction?",
    "Khách chuyển đợt giao thứ hai sang chi nhánh C. Hồ sơ nào cần sửa có phê duyệt và điều gì không đổi nếu không có chỉ dẫn riêng?",
    "Revise the destination on the applicable second delivery or its order schedule record. The payer and the first delivery do not change automatically.",
    "Sửa nơi nhận trên chứng từ giao đợt hai hoặc dòng lịch giao liên quan. Bên trả tiền và lần giao đầu không tự đổi.",
  ),
  "sales/availability-and-credit-decisions": c(
    "Twelve units are on hand but four are already allocated. Eight can be promised today; four more can be promised on Thursday if the next receipt is available then. Credit exposure after release would be VND 42m against a VND 40m limit. The availability schedule remains meaningful, but release is blocked.",
    "Kho có 12 chiếc nhưng đã dành bốn chiếc cho đơn khác. Có thể hẹn tám chiếc hôm nay và bốn chiếc vào thứ Năm nếu hàng nhập dùng được hôm đó. Dư nợ xét duyệt sau khi xuất là 42 triệu đồng, cao hơn hạn mức 40 triệu. Lịch có hàng vẫn có ý nghĩa, nhưng đơn bị chặn xuất.",
    "An applied payment cuts total exposure by VND 3m and there are no other blocks. Does it make all 12 units available today?",
    "Một khoản trả đã cấn làm giảm dư nợ xét duyệt 3 triệu đồng và không còn chặn nào khác. Khoản trả có làm đủ 12 chiếc để giao hôm nay không?",
    "Exposure falls to VND 39m so the credit condition passes. Today's available quantity remains eight; a payment does not produce stock.",
    "Dư nợ xét duyệt còn 39 triệu, nên đạt điều kiện tín dụng. Lượng có thể giao hôm nay vẫn là tám; thanh toán không tạo hàng tồn.",
  ),
  "fulfillment/outbound-delivery-and-issue": c(
    "A delivery document lists nine units. Eight are picked, but only seven are loaded and posted as issued. Stock falls by seven, not nine or eight. The issue posting alone does not confirm timely receipt by the customer.",
    "Chứng từ giao ghi chín chiếc. Kho soạn tám, nhưng chỉ bảy chiếc được xếp lên xe và ghi xuất. Tồn kho giảm bảy, không phải chín hay tám. Phiếu xuất chưa xác nhận khách đã nhận đúng hẹn.",
    "The courier supplies proof that six of the seven issued units arrived. Which quantity remains unsupported as received, and does that alone reverse the goods issue?",
    "Đơn vị vận chuyển xác nhận khách nhận sáu trong bảy chiếc đã xuất. Còn bao nhiêu chiếc chưa có bằng chứng khách nhận? Việc đó có tự đảo phiếu xuất không?",
    "One issued unit is not confirmed received. Trace its delivery status; only a separate approved reversal or replacement posting changes inventory.",
    "Một chiếc đã xuất chưa được xác nhận đã đến. Cần kiểm tra tình trạng giao; chỉ một bút toán đảo hoặc ghi thay thế được duyệt mới làm tồn kho thay đổi.",
  ),
  "fulfillment/billing-open-receivables": c(
    "A delivery-based rule allows invoicing 12 issued units at 300 thousand VND each. An earlier posted invoice covered seven, so five remain eligible for billing. Billing those five creates a separate VND 1.5m receivable. The customer order for 15 is not evidence to invoice the other three.",
    "Quy tắc lập hóa đơn theo lượng giao cho phép tính tiền 12 chiếc đã xuất, giá 300 nghìn đồng/chiếc. Hóa đơn đã ghi trước đó tính bảy chiếc nên còn năm chiếc đủ điều kiện. Lập hóa đơn cho năm chiếc tạo khoản phải thu riêng 1,5 triệu đồng. Đơn đặt 15 không đủ căn cứ tính tiền thêm ba chiếc.",
    "Until a failed billing document posts for those five, what remains unbilled and what new receivable exists from that document?",
    "Hóa đơn cho năm chiếc đang lỗi và chưa ghi sổ. Còn bao nhiêu chiếc chưa lập hóa đơn thành công và chứng từ lỗi tạo khoản phải thu mới bao nhiêu?",
    "Five issued units are still unbilled at the cutoff and the failed posting created no new receivable.",
    "Tại ngày chốt, năm chiếc đã xuất vẫn chưa được lập hóa đơn thành công; lần ghi lỗi không tạo khoản phải thu mới.",
  ),
  "fulfillment/receipts-clearing-and-returns": c(
    "An invoice is VND 3.6m. The customer applies VND 1m, leaving VND 2.6m. A return arrives Monday and is quarantined. On Wednesday a posted VND 0.6m credit is applied to the invoice, reducing it to VND 2m. Physical return and credit are separate evidence.",
    "Hóa đơn là 3,6 triệu đồng. Khách trả và đã cấn 1 triệu, còn 2,6 triệu. Hàng trả đến thứ Hai và bị cách ly. Thứ Tư, chứng từ giảm 0,6 triệu được ghi và cấn vào hóa đơn, còn 2 triệu. Nhận hàng trả và ghi giảm là hai bằng chứng riêng.",
    "At Tuesday close, how much remains due, and can the returned units be promised to another buyer?",
    "Chốt cuối thứ Ba, còn phải thu bao nhiêu? Có thể hẹn bán phần hàng trả cho khách khác không?",
    "VND 2.6m remains open because the credit has not posted. Quarantined stock is not available for a new promise until released.",
    "Còn phải thu 2,6 triệu vì chưa ghi chứng từ giảm. Không hẹn giao hàng đang cách ly cho đơn khác cho đến khi được phép xuất dùng.",
  ),
  "integration/production-sourcing-and-requirements": c(
    "Each kit needs three clips. A plan for 14 kits generates gross demand for 42 clips before considering stock or supply orders. A released production order is approval to make kits, not proof the 14 kits exist; completion and goods receipt document output.",
    "Mỗi bộ cần ba kẹp. Kế hoạch làm 14 bộ tạo nhu cầu gộp 42 kẹp trước khi xét tồn hay đơn cung ứng. Lệnh sản xuất được duyệt cho phép làm, chưa chứng minh đã có 14 bộ; xác nhận hoàn thành và phiếu nhập mới ghi nhận sản lượng.",
    "The plan is revised to 18 kits. By how much does gross clip demand rise? Can you infer actual clip consumption?",
    "Sửa kế hoạch thành 18 bộ. Nhu cầu gộp kẹp tăng bao nhiêu? Có suy ra được số kẹp thực tế đã dùng không?",
    "The new gross need is 54, an increase of 12. Actual consumption must come from production issue or consumption records.",
    "Nhu cầu gộp mới là 54, tăng 12. Số thực dùng phải lấy từ phiếu xuất cho sản xuất hoặc hồ sơ tiêu hao.",
  ),
  "integration/stock-location-and-disposition": c(
    "North holds 15 units, including three quarantined. South holds nine usable units. A completed transfer of four usable units from South to North changes physical balances to 19 and five, and usable balances to 16 and five. Companywide physical stock stays 24; usable stock stays 21.",
    "Kho Bắc có 15 chiếc, trong đó ba chiếc cách ly. Kho Nam có chín chiếc dùng được. Chuyển xong bốn chiếc dùng được từ Nam sang Bắc làm tồn thực tế thành 19 và năm, tồn dùng được thành 16 và năm. Toàn công ty vẫn có 24 chiếc thực tế, 21 chiếc dùng được.",
    "Quality releases two quarantined units at North without a physical movement. What changes at North and companywide?",
    "Bộ phận chất lượng cho dùng hai chiếc đang cách ly ở Bắc, không di chuyển hàng. Ở Bắc và toàn công ty đổi gì?",
    "North physical stock stays 19 and usable stock rises to 18. Company physical stock stays 24 and usable stock rises to 23.",
    "Tồn thực tế kho Bắc vẫn 19, lượng dùng được lên 18. Tồn thực tế toàn công ty vẫn 24, lượng dùng được lên 23.",
  ),
  "integration/net-requirements-and-dates": c(
    "A confirmed requirement for 24 is due Thursday. Eleven usable units are on hand and eight more will be usable Thursday; another ten will not clear inspection until Friday. Thursday shortage is 24 − 11 − 8 = 5. Do not offset it with Friday's inventory.",
    "Nhu cầu đã xác nhận 24 chiếc đến hạn thứ Năm. Có sẵn 11 chiếc dùng được, thêm tám chiếc dùng được thứ Năm; mười chiếc khác đến thứ Sáu mới qua kiểm tra. Thứ Năm thiếu 24 − 11 − 8 = 5. Không lấy hàng thứ Sáu bù vào ngày trước.",
    "The eight-unit receipt has already been posted and is included in an updated on-hand count of 19. What is the shortage?",
    "Phiếu nhận tám chiếc đã ghi và đã nằm trong số tồn cập nhật 19. Còn thiếu bao nhiêu?",
    "Still five. Once the receipt is included in on-hand, do not add the same eight as scheduled supply.",
    "Vẫn thiếu năm. Khi phiếu nhận đã nằm trong tồn, không cộng lại tám chiếc ở cột nguồn dự kiến.",
  ),
  "integration/end-to-end-integration-tests": c(
    "A sandbox begins with 21 units. Receipt GR-25 accepts four units priced at 100 thousand VND each. A normal run should leave 25 units and one 400-thousand-VND receipt posting. Resubmitting the identical business event should leave the same balances and one ledger effect, regardless of how many messages the interface logs.",
    "Hệ thống thử có 21 chiếc ban đầu. Phiếu GR-25 nhận đạt bốn chiếc, giá 100 nghìn đồng/chiếc. Lần chạy thường phải cho tồn 25 chiếc và một bút toán nhận hàng 400 nghìn. Gửi lại cùng nghiệp vụ không được đổi số dư hay thêm bút toán, dù giao diện ghi bao nhiêu lần gửi.",
    "A retry leaves stock at 25 but creates another 400-thousand-VND accounting document. Does the acceptance test pass?",
    "Gửi lại làm tồn vẫn 25 nhưng phát sinh thêm chứng từ kế toán 400 nghìn đồng. Phép thử nghiệm thu có đạt không?",
    "No. The inventory side did not duplicate, but the ledger effect did. Trace both posting references and hold cutover until both views pass a fresh retry test.",
    "Không. Tồn kho không bị ghi trùng nhưng sổ kế toán bị ghi thêm. Truy hai mã hạch toán và tạm dừng chuyển hệ thống đến khi cả hai góc nhìn cùng đạt ở lần thử mới.",
  ),
} satisfies Record<string, Case>;

const headers = p("| Evidence | Value | Interpretation |", "| Bằng chứng | Giá trị | Cách hiểu |");
const tables = {
  "organization/goals-and-measures": p(
    "| On time | 16 | In both numerator and denominator |\n| Closed late | 2 | Denominator only |\n| Overdue, open | 2 | Denominator only |",
    "| Đúng hạn | 16 | Tính cả ở tử số và mẫu số |\n| Đóng trễ | 2 | Chỉ tính ở mẫu số |\n| Quá hạn còn mở | 2 | Chỉ tính ở mẫu số |",
  ),
  "enterprise/entries-organizational-master-transaction": p(
    "| C-01, P-03 | Organization | Company and site |\n| M-55 | Master | Reused item and unit |\n| GR-12 | Transaction | Four units accepted on a date |",
    "| C-01, P-03 | Tổ chức | Công ty và cơ sở |\n| M-55 | Dữ liệu chủ | Mã vật tư và đơn vị dùng lại |\n| GR-12 | Giao dịch | Nhận đạt bốn chiếc tại một thời điểm |",
  ),
  "accounting/double-entry-and-posting": p(
    "| June 29 | VND 9m | Debit expense; credit payable |\n| July 3 | VND 4m | Debit payable; credit cash |\n| After payment | VND 5m | Liability remains; no July expense |",
    "| 29/06 | 9 triệu đồng | Nợ chi phí, Có phải trả |\n| 03/07 | 4 triệu đồng | Nợ phải trả, Có tiền |\n| Sau khi trả | 5 triệu đồng | Còn nợ, không phát sinh chi phí tháng 7 |",
  ),
  "procurement/partial-receipts-and-open-quantity": p(
    "| Accepted after reversal | 22 + 18 − 5 = 35 | Net received |\n| Ordered less net received | 50 − 35 = 15 | Still due |\n| Net received less prior matches | 35 − 20 = 15 | Available to match |",
    "| Chấp nhận sau khi đảo | 22 + 18 − 5 = 35 | Nhận ròng |\n| Đặt trừ nhận ròng | 50 − 35 = 15 | Còn chờ |\n| Nhận ròng trừ phần đã khớp | 35 − 20 = 15 | Còn đủ căn cứ đối chiếu |",
  ),
  "payables/three-way-match": p(
    "| PO | 30 units at 200 thousand VND | Ordering ceiling, not proof of acceptance |\n| Receipt and earlier invoices | 24 − 18 = 6 units | Available to match |\n| New claim | 7 units | Hold: one unit above evidence |",
    "| Đơn mua | 30 chiếc giá 200 nghìn đồng | Giới hạn đặt, chưa chứng minh đã nhận đạt |\n| Phiếu nhận và hóa đơn trước | 24 − 18 = 6 chiếc | Đủ căn cứ đối chiếu |\n| Hóa đơn mới | 7 chiếc | Tạm giữ: vượt một chiếc |",
  ),
  "sales/availability-and-credit-decisions": p(
    "| Current inventory | 12 − 4 = 8 | Units available today |\n| Thursday receipt | 4 | May support a Thursday promise |\n| Credit assessment | VND 42m against VND 40m | Block release; supply dates do not change |",
    "| Tồn hiện tại | 12 − 4 = 8 | Số có thể giao hôm nay |\n| Hàng về thứ Năm | 4 | Có thể hẹn giao thứ Năm |\n| Xét tín dụng | 42 triệu so với 40 triệu đồng | Chặn xuất, không đổi ngày có hàng |",
  ),
  "fulfillment/receipts-clearing-and-returns": p(
    "| Posted invoice and applied cash | VND 3.6m − 1m | VND 2.6m open |\n| Monday return | Quarantined | No sellable stock increase or automatic credit |\n| Wednesday credit | VND 0.6m applied | VND 2m open |",
    "| Hóa đơn và tiền đã cấn | 3,6 − 1 triệu đồng | Còn phải thu 2,6 triệu |\n| Nhận hàng trả thứ Hai | Cách ly | Không tăng tồn bán được hay tự giảm hóa đơn |\n| Ghi giảm thứ Tư | Cấn 0,6 triệu đồng | Còn phải thu 2 triệu |",
  ),
  "integration/stock-location-and-disposition": p(
    "| North | Physical 15 → 19 | Usable 12 → 16 |\n| South | Physical 9 → 5 | Usable 9 → 5 |\n| Company | Physical 24 → 24 | Usable 21 → 21 |",
    "| Bắc | Tồn thực tế 15 → 19 | Dùng được 12 → 16 |\n| Nam | Tồn thực tế 9 → 5 | Dùng được 9 → 5 |\n| Toàn công ty | Tồn thực tế 24 → 24 | Dùng được 21 → 21 |",
  ),
} as const;

type Topic = keyof typeof bisEvidence;
export function bisEvidenceBody(topic: Topic, lang: 0 | 1) {
  const [worked, question, answer] = bisEvidence[topic];
  const table = tables[topic as keyof typeof tables];
  return [
    lang ? "## Lần theo chứng từ và kết quả" : "## Trace the records and result",
    worked[lang],
    table && [headers[lang], "| --- | --- | --- |", table[lang]].join("\n"),
    independentPractice([question, answer], lang),
  ].filter(Boolean).join("\n\n");
}

const reference = {
  organization: [1, "Introduction to Business Processes", bisOpen.processes],
  enterprise: [2, "Introduction to Enterprise Systems", bisOpen.structure],
  accounting: [3, "Introduction to Accounting", accountingFoundationsReadings.purpose],
  procurement: [4, "The Procurement Process", bisOpen.procurement],
  payables: [4, "The Procurement Process", bisOpen.procurement],
  sales: [5, "The Fulfillment Process", bisOpen.orderManagement],
  fulfillment: [5, "The Fulfillment Process", bisOpen.fulfillment],
  integration: [9, "Process Integration", bisOpen.planning],
} as const;

type Unit = keyof typeof reference;
export function bisStudyRoute(unit: Unit, lang: 0 | 1) {
  const [chapter, title, companion] = reference[unit];
  const hasExcerpt = unit in bisExcerptForSection;
  const excerpt = hasExcerpt ? bisExcerptForSection[unit as keyof typeof bisExcerptForSection] : null;
  const base = `/courses/${bisCourseId}/sessions/${bisCourseId}-${unit}-`;
  const list = (Object.keys(bisEvidence) as Topic[])
    .filter((key) => key.startsWith(unit + "/"))
    .map((key, index) => `${index + 1}. [${topicLabels[key][lang]}](${base}textbook-${key.split("/")[1]}-v1)`);
  const main = bookChapter(chapter, title);
  const references = p(
    `[Wiley Chapter ${chapter} guide](${main[1]}) identifies where this unit sits in the main textbook; it is not the chapter text. Read the [open companion lesson](${companion[1]}), then use the original study PDF linked above to revisit the unit's model and example.`,
    `[Mục chương ${chapter} trên Wiley](${main[1]}) xác định phần tương ứng trong giáo trình chính; trang này không chứa nội dung đầy đủ của chương. Đọc [tài liệu bổ sung miễn phí](${companion[1]}), rồi dùng PDF do khóa học biên soạn ở trên để xem lại mô hình và ví dụ.`,
  );
  return [
    lang ? "## Trình tự học và tài liệu cần đọc" : "## Study sequence and assigned reading",
    references[lang],
    unit === "integration" && p(
      `Use the same Wiley companion to locate [Ch. 6: Production](${bookChapter(6, "The Production Process")[1]}), [Ch. 7: Inventory](${bookChapter(7, "Inventory and Warehouse Management")[1]}), and [Ch. 8: Material planning](${bookChapter(8, "The Material Planning Process")[1]}) before the integration checks in Ch. 9.`,
      `Trong bộ tài liệu Wiley, tra thêm [chương 6: Sản xuất](${bookChapter(6, "The Production Process")[1]}), [chương 7: Tồn kho](${bookChapter(7, "Inventory and Warehouse Management")[1]}) và [chương 8: Hoạch định vật tư](${bookChapter(8, "The Material Planning Process")[1]}) trước khi học kiểm tra tích hợp ở chương 9.`,
    )[lang],
    unit === "accounting" && p(
      `[OpenStax §3.5: worked journal entries](${accountingTransactionReadings.journal[1]}) is the open reference for debit and credit.`,
      `[OpenStax mục 3.5: Ví dụ ghi sổ](${accountingTransactionReadings.journal[1]}) cung cấp tài liệu mở về cách xác định bên Nợ, bên Có.`,
    )[lang],
    excerpt && `[${bisExcerpts[excerpt[0]].label[lang]} (${lang ? "tải PDF tiếng Anh" : "download English PDF"})](${bisExcerpts[excerpt[0]].pdf}). ${excerpt[1][lang]}`,
    list.join("\n"),
    p(
      `Work through each new case before checking its answer. Then do the section workshop and the [chapter practice](${base}textbook-chapter-practice-v1) before taking the timed review.`,
      `Tự làm tình huống trong từng bài trước khi mở lời giải. Sau đó làm buổi thực hành và [bài tập cuối chương](${base}textbook-chapter-practice-v1) trước khi làm bài ôn tập tính giờ.`,
    )[lang],
  ].filter(Boolean).join("\n\n");
}

function bisCutoverRehearsal(lang: 0 | 1) {
  return independentPractice([
    p(
      "Before the graded project, rehearse on a different company. One warehouse starts with 12 units. GR-40 receives 5 at 80 thousand VND each and a confirmed delivery issues 4. The only supplier invoice is for the 5 received units; 100 thousand VND was applied to it. The new system shows 18 units and 300 thousand VND outstanding. Calculate the expected balances and decide what to do before approval. The only candidate explanation is that GR-40 was entered twice, but the screen history is incomplete.",
      "Trước bài tổng hợp tính điểm, hãy thử với một công ty khác. Kho có 12 chiếc đầu kỳ. GR-40 nhận 5 chiếc giá 80 nghìn đồng/chiếc và một chuyến đã xác nhận xuất 4 chiếc. Hóa đơn nhà cung cấp duy nhất tính tiền 5 chiếc đã nhận; 100 nghìn đồng đã được cấn vào đó. Hệ thống mới báo tồn 18 chiếc và còn phải trả 300 nghìn đồng. Tính hai số đúng theo chứng từ và nêu việc cần làm trước khi phê duyệt. Có nghi vấn GR-40 được nhập hai lần, nhưng lịch sử màn hình không đầy đủ.",
    ),
    p(
      "Expected stock is 12 + 5 − 4 = 13. The observed excess is five units. Expected payable is 5 × 80 − 100 = 300 thousand VND, which agrees with the candidate. Block approval despite the payable match. Locate the inventory journal and any receipt-clearing entry for each posting tied to GR-40, then rerun the one-event and repeat-submission tests. The quantity difference is established; the cause is not.",
      "Tồn đúng là 12 + 5 − 4 = 13. Hệ thống báo thừa năm chiếc. Phải trả đúng là 5 × 80 − 100 = 300 nghìn đồng, khớp số hệ thống. Chưa phê duyệt dù công nợ khớp. Tìm nhật ký kho và bút toán trung gian nhận hàng của từng lần ghi theo GR-40; sau đó thử lại cả lần ghi nghiệp vụ và lần gửi lại. Chênh lệch số lượng đã xác định, nhưng chưa đủ căn cứ về nguyên nhân.",
    ),
  ], lang, p("Rehearse the cutover before the graded project", "Tập đối chiếu chuyển hệ thống trước bài tổng hợp"));
}
const topicLabels = {
  "organization/goals-and-measures": p("Goals and measures", "Mục tiêu và chỉ tiêu"),
  "organization/functions-and-processes": p("Functions and handoffs", "Phòng ban và bàn giao"),
  "organization/transactions-and-management-information": p("Transactions and reports", "Giao dịch và báo cáo"),
  "enterprise/scope-and-integration": p("Scope of integration", "Phạm vi tích hợp"),
  "enterprise/entries-organizational-master-transaction": p("Three classes of data", "Ba loại dữ liệu"),
  "enterprise/identity-and-data-ownership": p("Stable keys and ownership", "Mã ổn định và bên quản lý dữ liệu"),
  "enterprise/permissions-roles-and-acceptance": p("Roles and acceptance tests", "Vai trò và kiểm thử nghiệm thu"),
  "accounting/financial-and-management-accounting": p("Financial and management views", "Góc nhìn tài chính và quản trị"),
  "accounting/double-entry-and-posting": p("Double entry and dates", "Ghi kép và kỳ kế toán"),
  "accounting/ledgers-and-open-items": p("Ledgers and open items", "Sổ kế toán và công nợ còn mở"),
  "accounting/fixed-asset-register-and-close": p("Assets, depreciation, and close", "Tài sản, khấu hao và khóa sổ"),
  "procurement/requisition-and-purchase-order": p("Request versus order", "Yêu cầu mua và đơn mua"),
  "procurement/procurement-organizational-data": p("Procurement roles and units", "Vai trò mua hàng và đơn vị tính"),
  "procurement/goods-receipt-and-service-acceptance": p("Receipt and acceptance", "Nhận hàng và nghiệm thu"),
  "procurement/partial-receipts-and-open-quantity": p("Partial receipts and open quantity", "Nhận từng phần và số còn chờ"),
  "payables/three-way-match": p("Three-way matching", "Đối chiếu đơn mua, phiếu nhận, hóa đơn"),
  "payables/exceptions-and-duplicate-controls": p("Invoice exceptions", "Ngoại lệ hóa đơn"),
  "payables/payable-versus-payment": p("Payable, payment, and clearing", "Ghi nợ, trả tiền và cấn trừ"),
  "sales/inquiry-quotation-and-order": p("Inquiry, quote, and order", "Hỏi hàng, báo giá và đặt hàng"),
  "sales/partner-roles-and-sales-records": p("Partner roles and order structure", "Vai trò đối tác và cấu trúc đơn"),
  "sales/availability-and-credit-decisions": p("Availability and credit release", "Khả dụng và mở chặn tín dụng"),
  "fulfillment/outbound-delivery-and-issue": p("Delivery and goods issue", "Chứng từ giao và ghi xuất kho"),
  "fulfillment/billing-open-receivables": p("Billing and open receivables", "Hóa đơn và số còn phải thu"),
  "fulfillment/receipts-clearing-and-returns": p("Customer cash and return credits", "Thu tiền và giảm công nợ khi trả hàng"),
  "integration/production-sourcing-and-requirements": p("Production and component demand", "Sản xuất và nhu cầu linh kiện"),
  "integration/stock-location-and-disposition": p("Stock, location, and disposition", "Tồn kho, vị trí và trạng thái"),
  "integration/net-requirements-and-dates": p("Net requirements by date", "Nhu cầu ròng theo ngày"),
  "integration/end-to-end-integration-tests": p("Integration tests", "Kiểm thử tích hợp"),
} satisfies Record<Topic, Pair>;

export function bisAuditAdditions() {
  const evidence = Object.keys(bisEvidence).map((key) => {
    const [unit, topic] = key.split("/");
    return [`${unit}-textbook-${topic}-v1`, [bisEvidenceBody(key as Topic, 0), bisEvidenceBody(key as Topic, 1)] as const] as const;
  });
  const openings = (Object.keys(reference) as Unit[]).map((unit) =>
    [`${unit}-introduction`, [bisStudyRoute(unit, 0), bisStudyRoute(unit, 1)] as const] as const,
  );
  return Object.fromEntries([
    ...evidence,
    ...openings,
    ["integration-textbook-chapter-practice-v1", [bisCutoverRehearsal(0), bisCutoverRehearsal(1)] as const],
  ]);
}
