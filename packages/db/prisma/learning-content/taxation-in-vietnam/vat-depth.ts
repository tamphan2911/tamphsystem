import { vat } from "./consumption";
import { panels, type Unit } from "./lesson";
import { p } from "./sources";
import { vatInput } from "./vat-input";
import { paragraphs, vatRule as r } from "./vat-rules";
import { vatSales } from "./vat-sales";

export const vatDepth: Unit = {
  ...vat,
  outcome: p(
    "Explain how VAT moves through the supply chain; distinguish non-taxable, 0%, 5%, 8% and 10%; determine when and how to issue or correct a sales e-invoice; and reconcile the input credit with purchase and payment evidence.",
    "Giải thích cách thuế GTGT được thu qua các khâu; phân biệt không chịu thuế với các mức 0%, 5%, 8% và 10%; xác định thời điểm lập và cách sửa hóa đơn điện tử đầu ra; đối chiếu thuế đầu vào được khấu trừ với chứng từ mua hàng và thanh toán.",
  ),
  framing: p(
    "A VAT review starts with what happened, not with a percentage. Identify the supply, its relevant date and the seller's method before choosing the rate. Then build a separate evidence trail for the buyer's deduction: even when a seller has issued the right invoice, the buyer may have no credit or may have to claim it in a different period. The textbook explains the mechanism; the linked official provisions govern the dated cases.",
    "Khi kiểm tra thuế GTGT, hãy bắt đầu từ giao dịch chứ không phải từ thuế suất. Xác định hàng hóa hoặc dịch vụ, thời điểm và phương pháp tính của bên bán trước khi chọn mức thuế. Sau đó xem bộ chứng từ riêng của bên mua: dù hóa đơn bên bán lập đúng, bên mua vẫn có thể không được khấu trừ hoặc phải theo dõi số được khấu trừ qua nhiều kỳ. Giáo trình giải thích nguyên lý; các tình huống có ngày cụ thể áp dụng văn bản chính thức được dẫn trong bài.",
  ),
  map: paragraphs(
    p(
      "Start with the rate decision table and a mixed-rate invoice. Next work through purchase evidence and the effect of the due date. In the workshop you reconcile both sides of the business. For each decision, record the transaction fact and its legal basis; an answer with only an amount does not show why the rate or credit is correct.",
      "Bắt đầu bằng bảng phân loại thuế suất và một hóa đơn có nhiều mức thuế. Sau đó kiểm tra chứng từ đầu vào và xem vì sao hạn thanh toán có thể làm thay đổi số khấu trừ trong từng kỳ. Bài thực hành cuối đối chiếu cả đầu ra và đầu vào của cùng một doanh nghiệp. Với mỗi quyết định, ghi rõ dữ kiện và căn cứ pháp lý; chỉ ghi số tiền chưa cho thấy vì sao áp đúng thuế suất hay được khấu trừ.",
    ),
    panels(
      [
        p("Question", "Cần tra gì?"),
        p("Legal pinpoint", "Vị trí trong văn bản"),
      ],
      [
        [p("Tax scope and rates", "Đối tượng và thuế suất"), r.scope],
        [
          p("December 2026 relief window", "Thời hạn giảm thuế tháng 12/2026"),
          r.reliefDates,
        ],
        [
          p(
            "Product and service exclusions",
            "Danh mục hàng hóa, dịch vụ không được giảm",
          ),
          r.annexes,
        ],
        [
          p("When to issue an e-invoice", "Thời điểm lập hóa đơn điện tử"),
          r.invoiceTime,
        ],
        [
          p(
            "What to do about an incorrect rate",
            "Cách xử lý hóa đơn sai thuế suất",
          ),
          r.correction,
        ],
        [
          p(
            "Eligible input and payment proof",
            "Đầu vào đủ điều kiện và chứng từ thanh toán",
          ),
          r.evidence,
        ],
      ],
    ),
  ),
  sources: [
    "vatConsolidated",
    "vatRelief",
    "vatReliefDecree",
    "invoice",
    "invoiceCircular",
    "vatDecrees",
  ],
  topics: [vatSales, vatInput],
  workshop: {
    prompt: paragraphs(
      p(
        "### Close the December VAT ledger at a Đồng Nai fit-out supplier",
        "### Chốt sổ thuế tháng 12 tại doanh nghiệp cung cấp nội thất ở Đồng Nai",
      ),
      p(
        "The company uses the credit method and files monthly. All sales transfer ownership on the day shown and are invoiced that day; check the rates anyway. The company confirmed that finished wooden storage cabinets are standard-rated and outside both relief exclusion annexes. All purchases support taxable sales and have valid VAT invoices; only payment eligibility is in question. No carry-in, other sales, other purchases or payment exceptions apply. Amounts are in million VND; dates are in December 2026.",
        "Doanh nghiệp áp dụng phương pháp khấu trừ và khai theo tháng. Quyền sở hữu hàng bán được chuyển giao vào ngày ghi trong bảng; hóa đơn cũng lập ngày đó nhưng vẫn phải kiểm tra thuế suất. Doanh nghiệp đã xác định tủ gỗ thành phẩm thuộc mức thông thường và không nằm trong hai phụ lục loại trừ giảm thuế. Mọi khoản mua đều phục vụ hoạt động chịu thuế và có hóa đơn GTGT hợp lệ; chỉ cần xét thêm điều kiện thanh toán. Không có số thuế chuyển kỳ trước, giao dịch khác hoặc ngoại lệ thanh toán. Đơn vị: triệu đồng, các ngày đều trong tháng 12/2026.",
      ),
      panels(
        [
          p("Reference", "Mã"),
          p("Record", "Nội dung"),
          p("Amounts", "Số tiền"),
          p("Evidence", "Chứng từ"),
        ],
        [
          [
            p("S-01", "S-01"),
            p("10 Dec: cabinets", "10/12: tủ gỗ"),
            p("90 before VAT", "90 chưa thuế"),
            p("Issued at 8%", "Hóa đơn ghi 8%"),
          ],
          [
            p("S-02", "S-02"),
            p(
              "10 Dec: hot-rolled steel bars, group 241006",
              "10/12: thép thanh cán nóng, nhóm 241006",
            ),
            p("40 before VAT", "40 chưa thuế"),
            p(
              "Coded e-invoice issued at 8% in error",
              "Hóa đơn điện tử có mã ghi nhầm 8%",
            ),
          ],
          [
            p("P-01", "P-01"),
            p(
              "8 Dec: electricity for the warehouse",
              "08/12: điện dùng cho kho",
            ),
            p("10.80 gross; VAT 0.80", "10,80 gồm thuế; GTGT 0,80"),
            p("Bank transfer", "Chuyển khoản"),
          ],
          [
            p("P-02, P-03", "P-02, P-03"),
            p(
              "9 Dec: two lots of packing supplies from one supplier",
              "09/12: hai lần mua vật tư đóng gói từ cùng bên bán",
            ),
            p(
              "3.24 gross each; VAT 0.24 each",
              "Mỗi lần 3,24 gồm thuế; GTGT 0,24",
            ),
            p("Both in cash", "Cả hai trả tiền mặt"),
          ],
          [
            p("P-04", "P-04"),
            p(
              "11 Dec: eligible local freight, different supplier",
              "11/12: cước vận chuyển nội địa đủ điều kiện giảm, mua từ bên bán khác",
            ),
            p("4.32 gross; VAT 0.32", "4,32 gồm thuế; GTGT 0,32"),
            p(
              "Cash; only purchase from this supplier that day",
              "Trả tiền mặt; không mua thêm từ bên bán này trong ngày",
            ),
          ],
        ],
      ),
      p(
        "The accountant spots the S-02 error on 14 December before either party files. This is an ordinary B2B coded invoice, not a cash-register invoice or a special transaction.",
        "Kế toán phát hiện sai sót S-02 ngày 14/12, khi hai bên chưa kê khai. Đây là hóa đơn có mã thông thường giữa hai doanh nghiệp, không phải hóa đơn từ máy tính tiền hay giao dịch thuộc trường hợp đặc thù.",
      ),
    ),
    task: p(
      "1. Write the correct VAT for each sale, the total output VAT and the change needed to S-02. What written record and invoice action are needed?\n\n2. Mark the deductible VAT for each purchase row and explain the different treatment of P-02/P-03 versus P-04. Compute the net VAT payable.\n\n3. In a separate version of the facts, P-02 and P-03 were both paid by qualifying bank transfers instead. What changes? Would the answer be the same if the buyer had deposited cash into the seller's bank account?",
      "1. Tính thuế GTGT đúng cho từng giao dịch bán, tổng thuế đầu ra và khoản chênh lệch của S-02. Hai bên cần lưu văn bản gì và bên bán phải xử lý hóa đơn ra sao?\n\n2. Ghi thuế được khấu trừ cho từng dòng mua vào. Giải thích vì sao P-02/P-03 và P-04 được xử lý khác nhau. Tính thuế phải nộp.\n\n3. Giả sử ngay từ đầu cả P-02 và P-03 đều được thanh toán bằng chuyển khoản hợp lệ. Kết quả thay đổi thế nào? Nếu bên mua đem tiền mặt nộp vào tài khoản của bên bán thì kết quả có giống vậy không?",
    ),
    answer: paragraphs(
      p(
        "**1. Output.** S-01: 90 × 8% = 7.20. S-02: 40 × 10% = 4.00, not 3.20. Total output is 11.20, not 10.40. Agree the error in writing with the buyer, reference S-02, and issue an adjustment increasing VAT by 0.80 or a replacement showing VAT of 4.00. For the chosen coded invoice route, send it for a tax-authority code and then to the buyer.",
        "**1. Đầu ra.** S-01: 90 × 8% = 7,20. S-02: 40 × 10% = 4,00, không phải 3,20. Tổng thuế đầu ra là 11,20, không phải 10,40. Hai bên lập văn bản thỏa thuận ghi sai sót; bên bán dẫn chiếu S-02 rồi lập hóa đơn điều chỉnh tăng 0,80 tiền thuế hoặc lập hóa đơn thay thế ghi thuế 4,00. Theo luồng hóa đơn có mã, gửi cơ quan thuế cấp mã rồi gửi bên mua.",
      ),
      r.steel,
      r.correction,
      p(
        "**2. Input and net VAT.** Deduct 0.80 for P-01 and 0.32 for P-04. The latter is a single 4.32 million purchase from that supplier that day, below the threshold. For P-02/P-03, group the two lots: 3.24 + 3.24 = 6.48 million gross, so the cash payments disqualify the combined 0.48 input VAT. Input VAT recorded is 1.60, but only 1.12 is deductible. Net VAT payable is 11.20 − 1.12 = 10.08.",
        "**2. Đầu vào và số phải nộp.** Khấu trừ 0,80 của P-01 và 0,32 của P-04. P-04 là khoản mua duy nhất 4,32 triệu từ bên bán đó trong ngày, dưới ngưỡng. Với P-02/P-03, cộng hai lần mua: 3,24 + 3,24 = 6,48 triệu đã gồm thuế. Vì trả tiền mặt, không khấu trừ 0,48 tiền thuế của hai hóa đơn. Thuế đầu vào ghi sổ là 1,60 nhưng chỉ được khấu trừ 1,12. Thuế phải nộp là 11,20 − 1,12 = 10,08.",
      ),
      p(
        "**3. Alternative payment.** With both qualifying transfers, input credit becomes 1.60 and net payable falls to 9.60; output VAT stays 11.20. A cash deposit into the seller's account does not satisfy the rule and would leave the result at 10.08. The credit changes because of the payment evidence, not because the supplier changes the invoice.",
        "**3. Cách thanh toán khác.** Nếu cả hai chuyển khoản hợp lệ, khấu trừ được 1,60, số phải nộp còn 9,60; đầu ra vẫn là 11,20. Nộp tiền mặt vào tài khoản bên bán không đáp ứng quy định; số phải nộp vẫn là 10,08. Kết quả thay đổi vì chứng từ thanh toán, không phải vì hóa đơn bên bán thay đổi.",
      ),
      r.evidence,
    ),
  },
};
