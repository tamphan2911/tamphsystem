import { p } from "../textbook-path/model";
import { chapterRows, workshop } from "./model";
import { payablesSection } from "./payables";

export const payableFixture = {
  accepted: 14,
  price: 250,
  posted: { reference: "INV-741", quantity: 9, applied: 1000 },
  claims: [
    { reference: "INV-742", quantity: 6, price: 250 },
    { reference: "INV-743", quantity: 5, price: 270 },
    { reference: "INV-741", quantity: 9, price: 250 },
  ],
  corrected: { reference: "INV-742-R", quantity: 5, price: 250 },
  transfer: { reference: "PAY-82", amount: 700 },
} as const;

const f = payableFixture;
const claimsTable = f.claims
  .map(
    ({ reference, quantity, price }) =>
      `| ${reference} | ${quantity} | ${price} |`,
  )
  .join("\n");
const matchWorkshop = workshop({
  key: "hold-match-and-clear-supplier-items",
  title: p(
    "Hold, match, and settle invoices without double counting",
    "Tạm giữ, đối chiếu và tất toán hóa đơn mà không đếm trùng",
  ),
  setup: p(
    `You are the payables reviewer at fictional An Hoa Supply. PO-702 line 10 orders 20 gauges at ${f.price} thousand VND per piece from S-31, and at this cutoff its net accepted quantity is ${f.accepted} pieces. This is a fresh snapshot without the reversal from the earlier workshop. The supplier's INV-741 for ${f.posted.quantity} pieces at the order price is already matched and posted. PAY-81 of ${f.posted.applied} thousand VND was confirmed and applied to INV-741. All new claims below name the same supplier and line. No tolerances, taxes, fees or credit notes apply. Policy holds an entire invoice with a discrepancy; held claims do not add to this exercise's posted payable. Use paper or a spreadsheet. Evaluate the three incoming claims separately against the same baseline, then follow the changed scenario.\n\n| Supplier invoice reference | Pieces claimed | Unit price, thousand VND |\n| --- | --- | --- |\n${claimsTable}`,
    `Bạn phụ trách đối chiếu công nợ của doanh nghiệp giả định An Hòa. Dòng 10 của PO-702 đặt 20 đồng hồ đo từ S-31, đơn giá ${f.price} nghìn đồng/chiếc. Tại mốc chốt này, đã chấp nhận ròng ${f.accepted} chiếc. Đây là tình huống mới, không có phiếu đảo của bài trước. Hóa đơn INV-741 cho ${f.posted.quantity} chiếc theo đúng giá đặt đã đối chiếu và ghi sổ. Ngân hàng xác nhận PAY-81 trị giá ${f.posted.applied} nghìn đồng, đã phân bổ cho INV-741. Các yêu cầu trả dưới đây đều ghi cùng nhà cung cấp và dòng đơn. Không có dung sai, thuế, phí hoặc chứng từ giảm nợ. Quy trình tạm giữ toàn bộ hóa đơn có chênh lệch; khoản bị giữ không cộng vào công nợ đã ghi trong bài này. Làm trên giấy hoặc bảng tính. Kiểm từng hóa đơn mới độc lập theo cùng số liệu ban đầu, sau đó làm tình huống thay đổi.\n\n| Số hóa đơn nhà cung cấp | Số chiếc yêu cầu trả | Đơn giá, nghìn đồng |\n| --- | --- | --- |\n${claimsTable}`,
  ),
  attempt: [
    p(
      "1. Find the quantity still available at the baseline for matching. Make one row per incoming claim: status, reason and which role should verify or correct it. Keep the original references.\n2. Calculate the original posted open payable. Then assume S-31 withdraws INV-742 and sends an authorized correction INV-742-R for 5 pieces at 250 thousand VND each. The correction passes and is posted once; the other claims remain held. Recalculate the payable and remaining matchable quantity.\n3. A new payment PAY-82 of 700 thousand VND is scheduled against INV-741. Compute the open total if the bank rejects it, and again if a subsequent authorized transfer succeeds and is applied exactly once. Submit the decision table and the per-invoice open balances for both payment outcomes.",
      "1. Tính số còn đủ căn cứ đối chiếu ở mốc ban đầu. Lập mỗi hóa đơn mới một dòng gồm trạng thái, lý do và bộ phận cần xác minh hoặc sửa. Giữ nguyên số chứng từ gốc.\n2. Tính công nợ ban đầu đã ghi nhưng còn mở. Giả sử S-31 rút INV-742, gửi hóa đơn sửa INV-742-R đúng thẩm quyền cho 5 chiếc, giá 250 nghìn đồng/chiếc. Hóa đơn sửa khớp và ghi sổ một lần; các yêu cầu khác vẫn bị giữ. Tính lại công nợ và số lượng còn có thể đối chiếu.\n3. Lên lịch khoản PAY-82 trị giá 700 nghìn đồng để trả INV-741. Tính tổng còn nợ nếu ngân hàng từ chối, rồi tính lại nếu lệnh sau được duyệt, chuyển thành công và phân bổ đúng một lần. Nộp bảng quyết định và số còn nợ từng hóa đơn ứng với hai kết quả thanh toán.",
    ),
    p(
      "There are **5 pieces** available to match: 14 accepted minus 9 previously matched. Hold INV-742: 6 exceeds 5; receiving checks acceptance, and the supplier corrects or substantiates the claim. Hold INV-743: quantity is supportable by itself but price is 270 instead of 250; purchasing checks the terms. Hold the repeated INV-741: payables verifies the already posted supplier reference. Do not change the PO simply to obtain a match.\n\nInitial INV-741 open: 9 × 250 − 1,000 = **1,250 thousand VND**. Posting the corrected invoice adds 5 × 250 = **1,250**, so total open becomes **2,500** and zero pieces remain available for matching. The six pieces not yet accepted are still due on the purchase order; that is not an open payable.\n\nIf PAY-82 fails, both invoices remain open at 1,250 each, total **2,500**. If a subsequent authorized transfer of 700 succeeds and is applied once, INV-741 falls to 550, INV-742-R remains 1,250, and total open becomes **1,800**. A scheduled or rejected transfer does not reduce the balance.",
      "Chỉ còn **5 chiếc** đủ căn cứ đối chiếu: 14 chiếc chấp nhận trừ 9 chiếc đã đối chiếu. Giữ INV-742 vì 6 vượt 5; bộ phận nhận xác minh nghiệm thu, còn nhà cung cấp sửa hoặc bổ sung chứng cứ. Giữ INV-743: riêng số lượng không vượt, nhưng đơn giá 270 thay vì 250; bộ phận mua xác minh điều khoản. Giữ bản gửi lại INV-741: kế toán công nợ kiểm tra số hóa đơn đã ghi. Không sửa đơn mua chỉ để hóa đơn khớp.\n\nINV-741 ban đầu còn phải trả 9 × 250 − 1.000 = **1.250 nghìn đồng**. Ghi hóa đơn sửa bổ sung 5 × 250 = **1.250**, nên tổng phải trả còn mở là **2.500** và không còn chiếc nào đủ căn cứ đối chiếu thêm. Sáu chiếc chưa chấp nhận vẫn còn chờ giao trên đơn mua, không phải công nợ đã ghi.\n\nNếu PAY-82 thất bại, hai hóa đơn vẫn còn 1.250 mỗi hóa đơn, tổng **2.500**. Nếu lệnh chuyển 700 tiếp theo được duyệt, thành công và phân bổ một lần, INV-741 còn 550, INV-742-R vẫn 1.250, tổng còn **1.800**. Lệnh lên lịch hoặc bị từ chối không làm giảm số còn nợ.",
    ),
  ],
});

export function payablesRows() {
  return chapterRows(
    payablesSection,
    p(
      "Procurement: from invoice to payment",
      "Mua hàng: từ hóa đơn đến thanh toán",
    ),
    [
      p(
        "Compare authorized price, net acceptance and prior invoice matches by line.",
        "So đơn giá được duyệt, lượng nghiệm thu ròng và lượng đã đối chiếu theo dòng.",
      ),
      p(
        "Assign quantity, price and duplicate exceptions to the responsible role.",
        "Chuyển ngoại lệ số lượng, đơn giá và hóa đơn trùng đến đúng vai trò xử lý.",
      ),
      p(
        "Reconcile an open payable after a corrected invoice, rejected transfer or confirmed payment.",
        "Đối chiếu số phải trả còn mở khi sửa hóa đơn, lệnh chuyển bị từ chối hoặc thanh toán được xác nhận.",
      ),
    ],
    [matchWorkshop],
  );
}
