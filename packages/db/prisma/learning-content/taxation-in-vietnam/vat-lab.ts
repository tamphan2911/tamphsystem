import { panels, topic } from "./lesson";
import { p, taxSources } from "./sources";
import { paragraphs as ps, vatRule as r } from "./vat-rules";

export const vatFigure = (id: string) =>
  p(`::reading-figure vat-lab-${id}`, `::reading-figure vat-lab-${id}`);
const cite = (url: string, en: string, vi: string) =>
  p(`[${en}](${url})`, `[${vi}](${url})`);
export const vatClinicLaw = {
  exports: cite(
    taxSources.vatDecrees.url,
    "67/2026/VBHN-NĐ-BTC, Arts. 17–19: 0%, evidence and 5%",
    "67/2026/VBHN-NĐ-BTC, Điều 17–19: thuế suất 0%, chứng từ và thuế suất 5%",
  ),
  fuel: cite(
    "https://vanban.chinhphu.vn/?docid=219739&pageid=27160",
    "Resolution 43/2026/NQ-CP, Art. 2",
    "Nghị quyết 43/2026/NQ-CP, Điều 2",
  ),
  adjustments: cite(
    taxSources.invoiceCircular.url,
    "Circular 91/2026/TT-BTC, Art. 10(5)(c.1), (6)(c)–(d)",
    "Thông tư 91/2026/TT-BTC, mục c.1 khoản 5 và điểm c–d khoản 6 Điều 10",
  ),
  returns: p(
    `[Law 108/2025/QH15, Art. 12(5)](${taxSources.administration.url}); [Decree 252/2026, Art. 12: supplementary declarations](${taxSources.filing.url})`,
    `[Luật 108/2025/QH15, khoản 5 Điều 12](${taxSources.administration.url}); [Nghị định 252/2026, Điều 12: khai bổ sung](${taxSources.filing.url})`,
  ),
  refunds: cite(
    taxSources.vatDecrees.url,
    "67/2026/VBHN-NĐ-BTC, Arts. 29–31 and 37: eligibility and amounts",
    "67/2026/VBHN-NĐ-BTC, Điều 29–31 và Điều 37: điều kiện và số được hoàn",
  ),
  refundFile: cite(
    "https://vanban.chinhphu.vn/?docid=218974&pageid=27160",
    "Circular 89/2026/TT-BTC, Arts. 46–49: refund procedure",
    "Thông tư 89/2026/TT-BTC, Điều 46–49: thủ tục hoàn thuế",
  ),
};

export const vatLabTopics = [
  topic(
    "vat-rate-classification-clinic",
    p(
      "When to charge 0%, 5%, 8% or 10%",
      "Khi nào áp dụng thuế suất 0%, 5%, 8% hoặc 10%?",
    ),
    ps(
      p(
        "**Start with the supply, not the customer's name.** VAT is charged on a taxable supply. Article 5 puts certain supplies, such as qualifying teaching, outside the tax; purchases used solely for them do not generally give a deduction. A qualifying 0% export is different: its output tax is zero, but eligible related inputs remain deductible and may qualify for an export refund. There is also a separate, exceptional no-declaration treatment. For example, covered sales of specified fuels in December 2026 can have no VAT declaration, calculation or payment while eligible input VAT remains deductible. That does not make them zero-rated exports or Article 5 supplies.",
        "**Bắt đầu từ hàng hóa hoặc dịch vụ thực tế, không phải tên khách hàng.** Điều 5 quy định những đối tượng không chịu thuế, chẳng hạn hoạt động dạy học đáp ứng điều kiện. Thuế đầu vào dùng riêng cho hoạt động này thường không được khấu trừ. Hàng xuất khẩu đủ điều kiện áp dụng 0% thì khác: thuế đầu ra bằng 0 nhưng thuế đầu vào đủ điều kiện vẫn được khấu trừ và có thể được hoàn theo diện xuất khẩu. Ngoài ra, còn có trường hợp riêng không phải kê khai, tính, nộp thuế. Chẳng hạn, khi bán các mặt hàng xăng dầu thuộc diện áp dụng trong tháng 12/2026, đầu vào đủ điều kiện vẫn được khấu trừ; không vì thế mà ghi thuế suất 0% hay xếp vào Điều 5.",
      ),
      p(
        "**The three statutory rates.** Apply 0% only after confirming the export category and its documents. For an ordinary service to an overseas client, check both who directly receives it and where it is consumed; a foreign contract or foreign-currency payment alone does not establish 0%. For a supply to a non-tariff zone, check the use there and the legal test of directly serving export production. Check the exclusions in Article 9(1)(d), including imported tobacco, alcohol and beer subsequently exported. The 5% rate is for specified supplies such as qualifying fertilizer; establish the legal product classification rather than inferring it from the buyer's industry. The residual statutory rate is 10%.",
        "**Ba mức thuế suất theo luật.** Chỉ áp dụng 0% sau khi xác định đúng loại giao dịch xuất khẩu và kiểm tra đủ chứng từ. Với dịch vụ thông thường cung cấp cho khách ở nước ngoài, phải xem ai trực tiếp nhận dịch vụ và dịch vụ được tiêu dùng ở đâu; hợp đồng ký ở nước ngoài hay thanh toán bằng ngoại tệ chưa đủ. Khi cung cấp vào khu phi thuế quan, kiểm tra việc sử dụng tại khu và điều kiện phục vụ trực tiếp sản xuất xuất khẩu. Đối chiếu các trường hợp loại trừ tại điểm d khoản 1 Điều 9, như thuốc lá, rượu, bia nhập khẩu sau đó xuất khẩu. Mức 5% chỉ áp dụng cho nhóm luật quy định, chẳng hạn phân bón đủ điều kiện. Hãy đối chiếu hồ sơ phân loại hàng thay vì suy từ ngành nghề của người mua. Hàng hóa, dịch vụ chịu thuế còn lại theo luật áp dụng 10%.",
      ),
      r.scope,
      vatClinicLaw.exports,
      vatClinicLaw.fuel,
    ),
    ps(
      p(
        "**8% is a dated reduction of 10%, not a fourth permanent bracket.** For a deduction-method business, start with a line ordinarily at 10%, check that the tax point falls from 1 July 2025 through 31 December 2026 and exclude the groups in Decree 174 and its annexes. Finished wooden office furniture may qualify; steel of listed code 241006 and beer do not. Do not reduce 5% or 0%. For businesses that calculate VAT as a percentage of turnover, the relief instead cuts the applicable turnover percentage by 20%. This is not a direction to charge 8%. Beyond the stated window, check for a new enactment before continuing the reduction.",
        "**8% là mức giảm có thời hạn từ 10%, không phải bậc thuế cố định.** Với doanh nghiệp tính thuế theo phương pháp khấu trừ, bắt đầu từ dòng hàng vốn chịu 10%, xác định thời điểm tính thuế có nằm trong giai đoạn 01/07/2025–31/12/2026 không, rồi tra nhóm bị loại tại Nghị định 174 và phụ lục. Đồ nội thất văn phòng bằng gỗ thành phẩm có thể được giảm; thép thuộc mã 241006 và bia không được giảm. Không giảm thêm mức 5% hay 0%. Nếu tính thuế theo tỷ lệ phần trăm trên doanh thu, chính sách giảm 20% mức tỷ lệ dùng để tính thuế; không phải áp 8%. Sau thời hạn trên, phải kiểm tra văn bản mới trước khi tiếp tục giảm.",
      ),
      vatFigure("rates"),
      p(
        "Keep each line's tax base, rate and evidence in the sales register. When different rates cannot be separately determined, Article 9(4) requires the highest applicable rate of the goods or services involved. This is not permission to replace a known 5% line with 8%, or to label non-taxable tuition as a 0% line.",
        "Trên bảng kê bán ra, lưu riêng giá tính thuế, thuế suất và căn cứ của từng dòng. Nếu không xác định riêng được phần doanh thu theo từng mức, khoản 4 Điều 9 yêu cầu dùng mức cao nhất trong các hàng hóa, dịch vụ liên quan. Đây không phải lý do để đổi dòng đã xác định chịu 5% sang 8%, hoặc ghi học phí không chịu thuế thành 0%.",
      ),
      r.reliefDates,
      r.reliefScope,
      r.annexes,
      r.steel,
      r.reliefMethod,
      r.mixed,
    ),
    p(
      "A Đà Nẵng supplier using the deduction method sells eligible furniture for 120 million VND, listed steel for 80 million and qualifying fertilizer for 60 million on 10 December 2026. Separately priced before VAT, these give 9.6, 8 and 3 million in VAT respectively, or 20.6 million in total. It also exports furniture for 200 million with all 0% conditions met. The export adds no output VAT, but stays in the taxable-sales ledger.",
      "Ngày 10/12/2026, doanh nghiệp ở Đà Nẵng tính thuế theo phương pháp khấu trừ bán đồ gỗ đủ điều kiện giảm thuế, giá chưa thuế 120 triệu đồng; thép thuộc danh mục loại trừ 80 triệu và phân bón đủ điều kiện 60 triệu. Ba dòng tính riêng, số thuế lần lượt là 9,6; 8 và 3 triệu, tổng 20,6 triệu. Doanh nghiệp còn xuất khẩu đồ gỗ trị giá 200 triệu, đủ điều kiện 0%. Lô xuất không làm tăng thuế đầu ra nhưng vẫn vào nhóm doanh thu chịu thuế.",
    ),
    p(
      "On 11 December 2026, classify five separately tracked sales in million VND: eligible desks 150, listed steel 70, qualifying fertilizer 100, qualifying export of desks with full evidence 400 and qualifying teaching 90. Find output VAT and identify the line that produces no output VAT but remains in taxable turnover. Would an overseas payer make consultancy actually consumed in Vietnam qualify for 0%?",
      "Ngày 11/12/2026, phân loại năm dòng doanh thu hạch toán riêng (triệu đồng): bàn làm việc đủ điều kiện giảm 150; thép thuộc danh mục loại trừ 70; phân bón đủ điều kiện 100; xuất khẩu bàn đủ hồ sơ 400; dạy học thuộc Điều 5 là 90. Tính GTGT đầu ra và chỉ ra dòng không phát sinh thuế nhưng vẫn là doanh thu chịu thuế. Khách ở nước ngoài trả tiền cho dịch vụ tư vấn thực tế tiêu dùng tại Việt Nam thì chi tiết đó có đủ để áp dụng 0% không?",
    ),
    p(
      "150 × 8% = 12; 70 × 10% = 7; 100 × 5% = 5; 400 × 0% = 0. Teaching is non-taxable, not 0%. Output VAT is 24 million. Only the 400 million export in this list has zero output tax and counts in taxable turnover. Place of consumption defeats the stated justification for 0% on the consultancy; check the domestic classification rather than automatically applying 0%.",
      "150 × 8% = 12; 70 × 10% = 7; 100 × 5% = 5; 400 × 0% = 0. Hoạt động dạy học không chịu thuế, không phải mức 0%. Tổng GTGT đầu ra là 24 triệu. Trong các dòng không phát sinh thuế đầu ra, chỉ 400 triệu doanh thu xuất khẩu thuộc nhóm chịu thuế. Dịch vụ tư vấn tiêu dùng tại Việt Nam nên không thể dùng lý do khách ở nước ngoài để áp dụng 0%; phải xét theo quy định cho giao dịch trong nước.",
    ),
  ),
  topic(
    "vat-e-invoice-timeline",
    p(
      "E-invoices: When to issue, correct or adjust",
      "Hóa đơn điện tử: thời điểm lập, sửa sai và điều chỉnh",
    ),
    ps(
      p(
        "**Invoice timing follows the transaction.** For ordinary domestic sales, use the transfer of ownership or the right to use the goods, not the payment date. For ordinary services, use completion if no earlier fee was collected; if collecting the service fee before or during delivery, issue at collection. A genuine qualifying security deposit is different from a fee advance. Exported goods have a separate invoicing deadline, no later than the next working day after clearance. Check any sector-specific timing before applying these defaults.",
        "**Thời điểm lập hóa đơn phụ thuộc vào giao dịch.** Bán hàng trong nước thông thường: căn cứ vào lúc chuyển quyền sở hữu hoặc quyền sử dụng, không đợi thu tiền. Cung cấp dịch vụ thông thường: lập khi hoàn thành nếu chưa thu phí trước; nếu đã thu phí trước hoặc trong khi cung cấp thì lập khi thu tiền. Khoản đặt cọc bảo đảm thực hiện hợp đồng nếu đủ điều kiện không phải khoản thu trước tiền dịch vụ. Với hàng xuất khẩu, có mốc riêng: lập chậm nhất ngày làm việc tiếp theo sau thông quan. Trước khi dùng các mốc này, kiểm tra xem ngành có quy định riêng không.",
      ),
      p(
        "Reconcile the electronic record to contract, delivery or acceptance, and the sales register. Check buyer and seller tax identifiers, invoice number and date, item description, taxable basis and tax by rate. Keep the original electronic record, references to any linked documents and the related declarations. A PDF view can help students read it; it does not show the full correction history on its own.",
        "Đối chiếu dữ liệu hóa đơn điện tử với hợp đồng, chứng từ giao hàng hoặc nghiệm thu và bảng kê bán ra. Kiểm tra mã số thuế bên bán, bên mua; số, ngày hóa đơn; nội dung hàng hóa; giá tính thuế và tiền thuế theo từng mức. Lưu hóa đơn gốc, số tham chiếu chứng từ liên quan và các tờ khai tương ứng. Bản PDF tiện đọc nhưng một mình nó không thể hiện đầy đủ lịch sử sửa sai.",
      ),
      r.invoiceTime,
      r.invoiceFields,
      r.reliefInvoice,
    ),
    ps(
      vatFigure("invoice"),
      p(
        "**Was the invoice already wrong at issue?** If only the buyer's name or address is wrong and the tax ID and other details are correct, notify the buyer and the tax authority using Form 04/SS-HĐĐT; do not issue a replacement just for that. For an ordinary B2B invoice with a wrong rate, amount or tax identifier, document the error in a written agreement and follow the adjustment or replacement procedure, retaining the original reference. Separately check the return: if the seller already filed the affected period and underdeclared output tax, supplement that period rather than moving the shortfall into the month of discovery.",
        "**Sai ngay khi lập hóa đơn?** Nếu chỉ sai tên hoặc địa chỉ người mua, mã số thuế và các nội dung khác đúng, thông báo cho người mua và gửi Mẫu 04/SS-HĐĐT cho cơ quan thuế; không phải lập lại hóa đơn chỉ vì lỗi này. Với hóa đơn B2B thông thường sai thuế suất, số tiền hoặc mã số thuế, hai bên lập văn bản thỏa thuận ghi rõ sai sót, sau đó lập hóa đơn điều chỉnh hoặc thay thế có tham chiếu hóa đơn gốc. Kiểm tra tờ khai riêng: nếu bên bán đã nộp tờ khai của kỳ đó và kê thiếu thuế đầu ra, khai bổ sung kỳ bị sai thay vì đưa số thuế thiếu vào tháng phát hiện.",
      ),
      p(
        "**Or did the transaction change later?** If the original was right and the buyer later returns part of the goods, the seller normally issues an adjustment for the return (this lesson assumes there is no agreement for the buyer to invoice the return). Reduce the values for the returned items and keep the delivery, return and invoice records together. For an adjustment under Article 10(5), the seller reports it in the period of issue; the buyer uses the period of receipt. Do not rewrite a correct return merely because a later commercial event changes the balance.",
        "**Hay giao dịch thay đổi sau khi lập?** Nếu hóa đơn ban đầu đúng nhưng khách trả lại một phần hàng, thông thường bên bán lập hóa đơn điều chỉnh (bài này giả định không có thỏa thuận để bên mua lập hóa đơn trả hàng). Ghi giảm giá trị phần hàng trả lại, lưu cùng hồ sơ giao hàng, nhận lại hàng và hóa đơn gốc. Với điều chỉnh theo khoản 5 Điều 10, bên bán kê khai vào kỳ lập hóa đơn điều chỉnh, bên mua kê khai vào kỳ nhận. Không sửa tờ khai ban đầu vốn đúng chỉ vì sau đó giao dịch thay đổi.",
      ),
      r.notice,
      r.correction,
      vatClinicLaw.adjustments,
      vatClinicLaw.returns,
    ),
    p(
      "Steel of listed code 241006 was delivered on 30 November 2026 for 120 million VND. The seller invoiced 9.6 million VAT at 8% and filed November that way. Once it finds the error in December, a B2B adjustment increases the VAT by 2.4 million to 12 million; the already-filed November return must be supplemented. Separately, an export cleared Friday 4 December must be invoiced no later than Monday 7 December, assuming that Monday is the next working day.",
      "Ngày 30/11/2026, bên bán giao thép mã 241006 giá 120 triệu đồng, lập hóa đơn 9,6 triệu tiền thuế theo mức 8% và đã kê khai tháng 11 như vậy. Phát hiện lỗi trong tháng 12, nếu chọn hóa đơn điều chỉnh thì tăng thuế 2,4 triệu để đúng thành 12 triệu; bên bán phải khai bổ sung tháng 11. Tình huống khác: lô hàng xuất khẩu thông quan thứ Sáu 04/12 phải lập hóa đơn chậm nhất thứ Hai 07/12, giả định đây là ngày làm việc tiếp theo.",
    ),
    p(
      "Hải Phòng Cabinet Co. delivers 50 million VND of qualifying 8% cabinets on 3 December 2026, correctly invoiced. On 15 December the buyer returns cabinets originally priced at 10 million; seller and buyer exchange the adjustment the same day. Separately, another already-issued invoice has only a wrong buyer address. A third customer pays the first 30 million of an ordinary maintenance fee on 9 December, before any work; it is not a security deposit. State the document action and reporting logic for each.",
      "Công ty tủ Hải Phòng giao tủ đủ điều kiện 8%, giá 50 triệu đồng, ngày 03/12/2026 và đã lập hóa đơn đúng. Ngày 15/12, khách trả số tủ có giá ban đầu 10 triệu; bên bán lập và gửi hóa đơn điều chỉnh, bên mua nhận cùng ngày. Một hóa đơn khác chỉ sai địa chỉ người mua. Khách thứ ba trả trước 30 triệu tiền bảo trì thông thường ngày 09/12, chưa thực hiện dịch vụ; đây không phải đặt cọc bảo đảm. Nêu cách lập hoặc xử lý hóa đơn và xác định kỳ kê khai cho từng việc.",
    ),
    p(
      "1. The seller issues a return adjustment with base −10 and VAT −0.8 million VND. Both report it in December in this case, for different reasons: date of issue for seller and date of receipt for buyer. Net cabinet output VAT is 4 − 0.8 = 3.2 million. 2. Notify the other buyer and send Form 04/SS-HĐĐT; no new invoice or tax change for the address alone. 3. Issue an invoice for the 30 million fee at collection on 9 December, not at later completion. The facts do not specify its rate, so do not assume one.",
      "1. Bên bán lập hóa đơn điều chỉnh giảm giá tính thuế 10 triệu và giảm thuế 0,8 triệu. Hai bên cùng kê khai tháng 12 trong bài này, nhưng bên bán theo ngày lập, bên mua theo ngày nhận. Thuế đầu ra còn lại của lô tủ: 4 − 0,8 = 3,2 triệu. 2. Thông báo cho người mua kia và gửi Mẫu 04/SS-HĐĐT; lỗi địa chỉ không làm đổi thuế và không phải lập lại hóa đơn. 3. Lập hóa đơn cho khoản phí 30 triệu khi thu ngày 09/12, không chờ hoàn thành dịch vụ. Đề không cho thuế suất của dịch vụ, không tự giả định.",
    ),
  ),
  topic(
    "vat-input-deduction-ledger",
    p(
      "Input VAT: Test evidence, trace usage and check payment",
      "GTGT đầu vào: kiểm tra chứng từ, mục đích sử dụng và thanh toán",
    ),
    ps(
      p(
        "**Deduction is not a cash receipt.** A business using the deduction method offsets eligible input tax against output VAT. The tax cannot be deducted merely because it appears on the supplier's invoice. First trace use: taxable-only inputs (including qualifying 0% exports) can enter the credit, non-taxable-only inputs generally cannot, and common input must be separated. Where separate accounting is not possible, use the statutory turnover allocation; in the exercises without special no-declaration turnover this is taxable turnover divided by total turnover. Apply that share to common input only, not to already traced purchase lines.",
        "**Khấu trừ không phải là nhận tiền hoàn.** Doanh nghiệp theo phương pháp khấu trừ dùng thuế đầu vào đủ điều kiện để trừ vào thuế đầu ra. Có hóa đơn của nhà cung cấp chưa đủ. Trước hết, xác định mục đích sử dụng: đầu vào dùng riêng cho hoạt động chịu thuế (gồm xuất khẩu đủ điều kiện 0%) có thể được khấu trừ; đầu vào dùng riêng cho hoạt động không chịu thuế thường không được khấu trừ; phần dùng chung phải tách riêng. Nếu không hạch toán riêng được, phân bổ theo doanh thu theo quy định. Trong các bài không có doanh thu thuộc diện không phải kê khai, tỷ lệ ở đây là doanh thu chịu thuế chia tổng doanh thu. Chỉ nhân tỷ lệ này với thuế đầu vào dùng chung, không nhân lại với dòng đã xác định dùng riêng.",
      ),
      p(
        "Match the VAT invoice or import VAT payment evidence to the goods receipt or service acceptance and to the payer. Check the buyer identity and how much VAT the supporting records actually prove. For the ordinary cases here, purchases of at least 5 million VND including VAT require noncash payment evidence. Same-day purchases below 5 million each from the same supplier are tested in aggregate. Paying cash into the supplier's bank account is not the qualifying noncash evidence. For an authorized employee purchase, check internal authorization, the employee's noncash payment and the business's noncash reimbursement.",
        "Đối chiếu hóa đơn GTGT hoặc chứng từ nộp GTGT khâu nhập khẩu với phiếu nhận hàng hoặc biên bản nghiệm thu, rồi đối chiếu hồ sơ thanh toán. Kiểm tra đúng người mua và số thuế có chứng từ hợp lệ. Với giao dịch thông thường trong bài, mua từ 5 triệu đồng trở lên đã gồm GTGT phải có chứng từ thanh toán không dùng tiền mặt. Các lần mua dưới 5 triệu trong cùng ngày của cùng nhà cung cấp phải cộng lại để kiểm tra. Mang tiền mặt nộp vào tài khoản của bên bán không phải chứng từ thanh toán không dùng tiền mặt đủ điều kiện. Nếu nhân viên mua theo ủy quyền, kiểm tra quy định nội bộ, chứng từ nhân viên thanh toán không dùng tiền mặt và chứng từ doanh nghiệp hoàn lại cũng không dùng tiền mặt.",
      ),
      r.input,
      r.allocation,
      r.evidence,
      r.employee,
    ),
    ps(
      vatFigure("input"),
      p(
        "**Revisit credits when contractual payment falls due.** For an eligible deferred purchase with required documents, deduction can precede payment before the due date. If the buyer then lacks qualifying payment evidence at maturity, reverse the tax corresponding to the unsupported portion in the period the obligation falls due. Track that portion separately; it can be claimed again when qualifying evidence is obtained. Distinguish this from an invoice that was invalid from the start. A reconciliation should show the original credit, subsequent reversal and later claim as separate entries.",
        "**Đến hạn thanh toán phải kiểm tra lại.** Với khoản mua trả chậm đủ hồ sơ, có thể khấu trừ trước khi đến hạn. Nếu đến hạn mà chưa có chứng từ thanh toán hợp lệ, điều chỉnh giảm phần thuế tương ứng với giá trị chưa có chứng từ trong kỳ phát sinh nghĩa vụ thanh toán. Theo dõi riêng phần đó để khấu trừ lại khi có chứng từ đủ điều kiện. Đây không phải trường hợp hóa đơn đã sai ngay từ đầu. Bảng đối chiếu cần thể hiện riêng số đã khấu trừ, số điều chỉnh giảm và số khấu trừ lại.",
      ),
      r.deferred,
    ),
    p(
      "Two independent invoices from one supplier on one day are 2.7 and 2.64 million VND gross, with VAT of 0.20 and 0.24 million respectively. Paid entirely in cash, their 5.34 million gross total triggers the noncash rule; neither input amount is deductible. A separate taxable purchase of 22 million gross, including 2 million VAT, has 11 million paid by transfer at maturity and 11 million overdue. Assuming 2 million was validly claimed before maturity, reduce by 1 million in the due period. Recover that 1 million only after qualifying payment is documented.",
      "Cùng một ngày, cùng nhà cung cấp có hai hóa đơn thanh toán 2,7 và 2,64 triệu đồng (đã gồm thuế), GTGT tương ứng 0,20 và 0,24 triệu. Cả hai trả tiền mặt, tổng 5,34 triệu nên phải có chứng từ thanh toán không dùng tiền mặt; không được khấu trừ hai khoản thuế này. Một khoản mua riêng cho hoạt động chịu thuế có tổng thanh toán 22 triệu, gồm 2 triệu GTGT. Đến hạn, đã chuyển khoản 11 triệu, còn 11 triệu quá hạn. Nếu trước đó đã khấu trừ hợp lệ 2 triệu, kỳ đến hạn phải điều chỉnh giảm 1 triệu. Chỉ khấu trừ lại 1 triệu khi có chứng từ thanh toán đủ điều kiện.",
    ),
    ps(
      p(
        "An education-and-equipment company in Cần Thơ has taxable turnover of 600 million VND (including qualifying exports) and non-taxable teaching of 400 million. It cannot trace the common input separately. Use the figures below to calculate the closing deductible input for this exercise and explain how a subsequent noncash transfer for the overdue amount changes the result. Treat the valid deferred credit as already booked and the cash invoices as never claimed.",
        "Doanh nghiệp thiết bị và đào tạo tại Cần Thơ có doanh thu chịu thuế 600 triệu đồng (gồm xuất khẩu đủ điều kiện) và doanh thu dạy học không chịu thuế 400 triệu. Không thể hạch toán riêng phần dùng chung. Dùng bảng dưới đây để tính số GTGT đầu vào còn được khấu trừ trong bài và giải thích cách xử lý khi chuyển khoản phần quá hạn vào kỳ sau. Giả định khoản trả chậm đã được khấu trừ hợp lệ trước khi đến hạn; hai hóa đơn tiền mặt chưa từng được khấu trừ.",
      ),
      panels(
        [
          p("Input group", "Nhóm đầu vào"),
          p("VAT, million VND", "GTGT, triệu đồng"),
          p("Evidence", "Chứng từ / mục đích"),
        ],
        [
          [
            p(
              "Taxable-only equipment",
              "Thiết bị dùng riêng cho hoạt động chịu thuế",
            ),
            p("32", "32"),
            p("Valid and paid by transfer", "Hợp lệ, đã chuyển khoản"),
          ],
          [
            p("Teaching-only supplies", "Vật tư chỉ dùng dạy học"),
            p("9", "9"),
            p("Valid invoice", "Hóa đơn hợp lệ"),
          ],
          [
            p("Shared facilities", "Chi phí cơ sở dùng chung"),
            p("20", "20"),
            p("Valid and paid by transfer", "Hợp lệ, đã chuyển khoản"),
          ],
          [
            p(
              "Cash purchases and deferred equipment, as above",
              "Hóa đơn tiền mặt và thiết bị trả chậm như ví dụ",
            ),
            p("0.44 and 2", "0,44 và 2"),
            p(
              "Same-day cash; half the deferred gross amount still unpaid at maturity",
              "Tiền mặt cùng ngày; đến hạn vẫn thiếu chứng từ cho một nửa khoản trả chậm",
            ),
          ],
        ],
      ),
    ),
    p(
      "Taxable share = 600/1,000 = 60%, so the shared credit is 12 million. The teaching-only 9 and the same-day cash VAT of 0.44 are not deductible. Retain 1 of the original 2 million deferred VAT and reverse the other 1 at maturity. Closing deductible input from these items is 32 + 12 + 1 = 45 million. The later transfer supports a new 1 million credit for the previously reversed amount, not a second claim of the original 2 million.",
      "Tỷ lệ doanh thu chịu thuế là 600/1.000 = 60%, nên phần dùng chung được khấu trừ 12 triệu. Không khấu trừ 9 triệu dùng riêng cho dạy học và 0,44 triệu của hai hóa đơn tiền mặt. Trong 2 triệu thuế mua trả chậm đã khấu trừ, giữ 1 triệu và điều chỉnh giảm 1 triệu khi đến hạn. Số thuế đầu vào còn được khấu trừ theo bảng: 32 + 12 + 1 = 45 triệu. Chứng từ chuyển khoản kỳ sau cho phép khấu trừ lại 1 triệu đã điều chỉnh, không ghi thêm cả 2 triệu lần nữa.",
    ),
  ),
];
