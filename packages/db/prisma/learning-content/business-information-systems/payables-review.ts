import { item, pairs } from "../econometrics/exam-design";
import { payablesSection } from "./payables";
import { bisReview } from "./review";

const cases = [
  item(
    "Eleven units were ordered; four were accepted; a new claim bills for six, with no tolerance.|Đặt 11, nghiệm thu 4, hóa đơn mới ghi 6 đơn vị, không có dung sai.",
    "The order authorizes purchase but does not support billing for six accepted units.|Đơn cho phép mua nhưng không chứng minh đã nhận đủ 6 đơn vị để tính tiền.",
    "Hold the claim and verify the accepted quantity with receiving.|Giữ hóa đơn và xác minh lượng chấp nhận với bộ phận nhận.",
    "The order quantity always overrides documented acceptance.|Lượng đặt luôn thay thế lượng đã nghiệm thu có chứng từ.",
    "Approve the invoice by treating every ordered unit as delivered.|Duyệt hóa đơn bằng cách coi mọi đơn vị đã đặt là đã giao.",
  ),
  item(
    "Twelve were accepted and eight already matched; a separate invoice claims five more units.|Đã chấp nhận 12 và đối chiếu 8; hóa đơn khác ghi thêm 5 đơn vị.",
    "Only four accepted units remain unmatched.|Chỉ còn 4 đơn vị đã nhận đạt chưa đối chiếu.",
    "Compare cumulative matched quantity with net acceptance before releasing the new invoice.|So lượng đã đối chiếu lũy kế với lượng chấp nhận ròng trước khi cho hóa đơn mới đi tiếp.",
    "Five can be approved because it is less than the original receipt of twelve.|Có thể duyệt 5 vì nhỏ hơn số nhận gốc 12.",
    "Reset previous matches to zero for every new invoice.|Đặt lại lượng đã đối chiếu về 0 mỗi khi có hóa đơn mới.",
  ),
  item(
    "The quantities agree, but the invoice price differs from the authorized order price and no tolerance applies.|Số lượng khớp, nhưng giá hóa đơn lệch giá đơn đã duyệt và không có dung sai.",
    "The invoice still has a price exception.|Hóa đơn vẫn có ngoại lệ đơn giá.",
    "Ask purchasing to verify the agreement or request an authorized correction.|Đề nghị bộ phận mua xác minh điều khoản hoặc yêu cầu sửa có thẩm quyền.",
    "Quantity agreement proves all material invoice terms match.|Khớp số lượng chứng minh mọi điều khoản quan trọng đều khớp.",
    "Overwrite the authorized price with the invoice price without review.|Ghi đè giá đã duyệt bằng giá hóa đơn mà không kiểm tra.",
  ),
  item(
    "Two unrelated suppliers submit invoices for the same total in the same month.|Hai nhà cung cấp không liên quan gửi hóa đơn cùng số tiền trong cùng tháng.",
    "Equal totals alone do not establish a duplicate.|Tổng tiền giống nhau chưa xác định hóa đơn trùng.",
    "Compare verified supplier identities and supplier invoice references before flagging a duplicate.|So mã nhà cung cấp đã xác minh và số hóa đơn trước khi kết luận trùng.",
    "Every equal monthly total is a duplicate invoice.|Mọi hóa đơn cùng tổng tiền trong tháng đều là hóa đơn trùng.",
    "Reject one supplier's invoice solely because another has the same total.|Bác hóa đơn của một bên chỉ vì trùng tổng tiền với bên kia.",
  ),
  item(
    "The supplier sends the same invoice reference again after it has posted and before it is paid.|Nhà cung cấp gửi lại cùng số hóa đơn đã ghi sổ nhưng chưa trả tiền.",
    "Lack of payment does not justify recording the invoice a second time.|Chưa trả tiền không phải lý do ghi hóa đơn lần hai.",
    "Trace the original supplier item and preserve the explanation of the duplicate submission.|Theo dõi đúng khoản gốc và lưu lý do xác định bản gửi lại bị trùng.",
    "An invoice is a duplicate only after the first copy has been paid.|Chỉ khi bản đầu đã thanh toán thì bản gửi lại mới bị coi là trùng.",
    "Post the second copy to the same supplier balance to acknowledge receipt.|Ghi sổ bản thứ hai vào công nợ để xác nhận đã nhận bản gửi lại.",
  ),
  item(
    "An approved payment was rejected by the bank because the beneficiary details were invalid.|Lệnh chi đã được duyệt bị ngân hàng từ chối vì thông tin người nhận không hợp lệ.",
    "Payment approval did not settle the supplier's balance.|Duyệt chi chưa tất toán số phải trả.",
    "Verify the rejection and follow the approved process before resubmitting or confirming settlement.|Xác minh việc từ chối và làm theo quy trình được duyệt trước khi gửi lại hoặc xác nhận tất toán.",
    "The invoice is fully settled when the batch is approved.|Hóa đơn đã tất toán khi lô được duyệt.",
    "Clear the payable despite knowing the bank rejected the transfer.|Tất toán công nợ dù biết ngân hàng đã từ chối.",
  ),
  item(
    "A receipt accrual has already credited the clearing account for the accepted inventory.|Bút toán nhận hàng đã ghi Có tài khoản trung gian cho lượng tồn kho được chấp nhận.",
    "The matching invoice normally offsets the receipt clearing and records the supplier payable in this flow.|Trong luồng này, hóa đơn khớp thường giảm khoản trung gian và ghi khoản phải trả nhà cung cấp.",
    "Trace the receipt and invoice postings separately to confirm inventory is not counted again.|Theo riêng bút toán nhận hàng và hóa đơn để bảo đảm không ghi lại giá trị tồn kho.",
    "A matched invoice always needs another debit to the same inventory cost already posted at receipt.|Hóa đơn khớp luôn phải ghi Nợ lại đúng giá trị hàng tồn đã ghi lúc nhận.",
    "Ignore the receipt accounts because only invoices affect the financial ledger.|Bỏ qua tài khoản khi nhận vì chỉ hóa đơn ảnh hưởng sổ cái.",
  ),
  item(
    "A supplier bill includes a milestone, but the approved service record covers only completed hours and does not certify that milestone.|Hóa đơn có một mốc công việc, nhưng biên bản chỉ duyệt số giờ đã làm và không xác nhận mốc đó.",
    "The hourly approval does not establish acceptance of the separate milestone.|Duyệt số giờ không chứng minh đã nghiệm thu mốc riêng.",
    "Ask the authorized service owner for milestone evidence before releasing that claim.|Yêu cầu người phụ trách có thẩm quyền xác nhận mốc trước khi duyệt khoản đó.",
    "Any service acceptance proves every invoice line has been performed.|Có một biên bản nghiệm thu là chứng minh mọi dòng hóa đơn đã hoàn thành.",
    "Convert hours directly to milestone count without a defined contractual basis.|Quy số giờ thành số mốc mà hợp đồng không có cơ sở quy đổi.",
  ),
  item(
    "A supplier reports a confirmed transfer, but accounts payable allocated it to an unrelated invoice.|Nhà cung cấp báo đã nhận tiền, nhưng công nợ phân bổ khoản đó cho hóa đơn khác.",
    "The cash transfer can succeed while the wrong open item is cleared.|Chuyển tiền có thể thành công dù tất toán sai hóa đơn.",
    "Verify remittance and correct the allocation, retaining references to the original payment.|Xác minh nội dung chuyển, sửa phân bổ và giữ mã khoản thanh toán gốc.",
    "Successful bank transfer proves every invoice allocation is right.|Chuyển tiền thành công chứng minh mọi phân bổ hóa đơn đều đúng.",
    "Change the amount on the original invoice to disguise the allocation discrepancy.|Sửa số tiền hóa đơn gốc để che chênh lệch phân bổ.",
  ),
  item(
    "A configured rounding tolerance applies only to minor price variances. A submitted invoice meets it but duplicates a posted reference.|Dung sai làm tròn chỉ áp dụng cho chênh lệch giá nhỏ. Hóa đơn nằm trong mức đó nhưng trùng số đã ghi.",
    "Passing price tolerance does not override duplicate checks.|Đạt dung sai giá không bỏ được kiểm tra trùng.",
    "Hold the reference while the prior posting is verified.|Tạm giữ hóa đơn trong lúc kiểm tra bản đã ghi trước.",
    "Tolerance permits any exception if one field passes.|Dung sai cho phép mọi ngoại lệ nếu một trường đạt.",
    "Disable all controls for a supplier whose price rounds within tolerance.|Tắt mọi kiểm soát với nhà cung cấp có chênh lệch làm tròn trong mức cho phép.",
  ),
];
const match = pairs([
  [
    "Terms and item quantities authorized for ordering|Điều khoản và số lượng đã duyệt để đặt hàng",
    "Purchase order evidence|Căn cứ từ đơn mua",
  ],
  [
    "Accepted quantity supported by a posted warehouse record|Lượng được chấp nhận có phiếu kho đã ghi",
    "Goods receipt evidence|Căn cứ từ phiếu nhận hàng",
  ],
  [
    "A supplier asks to be paid for stated items|Nhà cung cấp yêu cầu trả tiền cho hàng đã nêu",
    "Supplier invoice claim|Khoản yêu cầu trên hóa đơn",
  ],
  [
    "An invoice is blocked because the authorized and billed prices differ.|Hóa đơn bị giữ vì giá được duyệt khác giá tính tiền.",
    "Price exception|Ngoại lệ đơn giá",
  ],
  [
    "An invoice still has an amount owed after a partial payment.|Hóa đơn vẫn còn nợ sau khi trả một phần.",
    "Open payable|Khoản phải trả còn mở",
  ],
  [
    "A bank transfer is applied to the correct open invoice.|Tiền chuyển qua ngân hàng được phân bổ cho đúng hóa đơn còn mở.",
    "Payment allocation|Phân bổ thanh toán",
  ],
]);
const diagnose = pairs([
  [
    "Ten accepted units appear on the receipt, but an earlier invoice already used seven.|Phiếu nhận có 10 đơn vị đạt, nhưng hóa đơn trước đã đối chiếu 7.",
    "Check remaining matchable units using cumulative invoice matches.|Tính lượng còn đối chiếu được, có xét hóa đơn lũy kế.",
  ],
  [
    "A price discrepancy appears although cumulative quantity is valid.|Đơn giá lệch dù lượng lũy kế hợp lệ.",
    "Verify authorized order terms with purchasing before posting the invoice.|Xác minh điều khoản đã duyệt với bộ phận mua trước khi ghi hóa đơn.",
  ],
  [
    "The same supplier reference recurs in the booking queue.|Số hóa đơn của cùng nhà cung cấp lặp trong hàng chờ ghi sổ.",
    "Check supplier invoice identity against previous postings.|Đối chiếu số hóa đơn nhà cung cấp với lần ghi sổ trước.",
  ],
  [
    "The payment batch was approved but one transfer failed.|Lô chi đã duyệt nhưng một lệnh chuyển thất bại.",
    "Check bank status and leave or restore the unpaid open item as appropriate.|Kiểm tra trạng thái ngân hàng và giữ hoặc khôi phục khoản chưa trả theo quy định.",
  ],
  [
    "A service has no inventory receipt and no completion certificate.|Dịch vụ không có phiếu nhập kho và không có xác nhận hoàn thành.",
    "Obtain approved service acceptance as the nonstock evidence.|Lấy nghiệm thu dịch vụ có thẩm quyền làm căn cứ cho dòng không nhập kho.",
  ],
  [
    "A valid payment reached the supplier but the wrong item was cleared.|Tiền đã đến nhà cung cấp nhưng tất toán sai hóa đơn.",
    "Correct the invoice allocation using the confirmed remittance reference.|Sửa phân bổ hóa đơn theo nội dung chuyển tiền đã xác minh.",
  ],
]);

export const payablesReview = () =>
  bisReview(payablesSection.moduleId, cases, match, diagnose);
