import { panels, topic } from "./lesson";
import { p } from "./sources";
import { paragraphs, vatRule as r } from "./vat-rules";

export const vatSales = topic(
  "classification-and-rates",
  p(
    "VAT rates and sales e-invoices",
    "Thuế suất GTGT và hóa đơn điện tử đầu ra",
  ),
  paragraphs(
    p(
      "VAT is a tax on consumption collected through the supply chain. Under the credit method, the seller calculates output VAT on its sales and subtracts qualifying VAT on purchases. Suppose a carpenter buys inputs for 10 million VND plus 0.8 million VAT and sells finished desks for 16 million plus 1.28 million VAT. If these are the only transactions and the input qualifies, the carpenter remits 0.48 million, not 1.28 million. The supplier and carpenter do not both remit tax on the same 10 million of value.",
      "Thuế GTGT là thuế đánh vào tiêu dùng, được thu qua từng khâu trong quá trình sản xuất, lưu thông. Theo phương pháp khấu trừ, bên bán tính thuế GTGT đầu ra rồi trừ phần thuế GTGT đầu vào đủ điều kiện. Giả sử xưởng mộc mua vật tư với giá 10 triệu đồng, thuế 0,8 triệu; sau đó bán bàn với giá chưa thuế 16 triệu, thuế 1,28 triệu. Nếu chỉ có hai giao dịch này và thuế đầu vào đủ điều kiện, xưởng nộp 0,48 triệu chứ không phải 1,28 triệu. Như vậy, phần giá trị 10 triệu đã tính ở khâu trước không bị tính lại nguyên vẹn ở khâu sau.",
    ),
    p(
      "For an ordinary sale, start with the price before VAT. Output VAT equals that price × the applicable rate. If a single-rate price already includes VAT, divide by 1 + the rate to recover the pre-VAT amount; the rest is VAT. For example, a gross price of 10.8 million at 8% is 10 million before VAT and 0.8 million VAT, not 8% of 10.8 million. For mixed-rate sales, classify and record the lines separately; if the applicable rates cannot be determined separately, the law calls for the highest rate among the goods and services involved.",
      "Với giao dịch bán thông thường, bắt đầu từ giá chưa thuế. Thuế GTGT đầu ra bằng giá chưa thuế nhân thuế suất áp dụng. Nếu giá đã gồm thuế và chỉ có một thuế suất, chia giá thanh toán cho 1 + thuế suất để tính giá chưa thuế; phần chênh lệch là tiền thuế. Ví dụ, giá đã gồm thuế 10,8 triệu ở mức 8% gồm 10 triệu tiền hàng và 0,8 triệu tiền thuế; không lấy 10,8 triệu nhân 8%. Nếu bán hàng hóa, dịch vụ có nhiều mức thuế suất, phải xác định và kê khai riêng. Không xác định được theo từng mức thì áp mức cao nhất trong số các hàng hóa, dịch vụ có liên quan.",
    ),
    r.base,
    r.credit,
    r.mixed,
  ),
  paragraphs(
    p(
      "### 1. Classify the supply before checking the reduction",
      "### 1. Xác định giao dịch thuộc diện nào trước khi xét giảm thuế",
    ),
    panels(
      [
        p("Classification", "Phân loại"),
        p("What changes in practice", "Hệ quả khi lập hóa đơn và tính thuế"),
      ],
      [
        [
          p("Non-taxable", "Không chịu thuế"),
          p(
            "Qualifying vocational tuition is not a sale at 0%. There is no output VAT; inputs used solely for this activity generally cannot be credited.",
            "Học phí dạy nghề đáp ứng quy định không phải doanh thu thuế suất 0%. Không tính thuế đầu ra; đầu vào dùng riêng cho hoạt động này thường không được khấu trừ.",
          ),
        ],
        [
          p("0% taxable", "Chịu thuế suất 0%"),
          p(
            "A qualifying furniture export has zero output VAT, but the seller must meet the export conditions. Input credit is still possible if the evidence supports it.",
            "Bàn xuất khẩu đủ điều kiện có thuế đầu ra bằng 0. Doanh nghiệp vẫn phải đáp ứng điều kiện về xuất khẩu và có thể khấu trừ đầu vào nếu đủ chứng từ.",
          ),
        ],
        [
          p("5% taxable", "Chịu thuế suất 5%"),
          p(
            "Clean piped water for domestic use is an example; packaged drinking water is not in that category. The reduction does not change 5% to 8%.",
            "Ví dụ: nước sạch sinh hoạt cấp qua đường ống. Nước uống đóng chai không thuộc nhóm nước sạch này. Chính sách giảm thuế không chuyển mức 5% thành 8%.",
          ),
        ],
        [
          p("Standard 10%", "Thuế suất thông thường 10%"),
          p(
            "Only here do we test temporary relief. Check the actual good or service, the exclusion annexes, the transaction date and the seller's tax method.",
            "Chỉ đến bước này mới xét giảm thuế. Đối chiếu hàng hóa hoặc dịch vụ thực tế, danh mục loại trừ, thời điểm giao dịch và phương pháp tính thuế của bên bán.",
          ),
        ],
      ],
    ),
    r.scope,
    p(
      "Resolution 204 reduces eligible 10% supplies from 1 July 2025 through 31 December 2026. Check Annex I (e.g. wired telecom and listed metal products) and Annex II (items subject to excise, subject to the gasoline exception). Read the product description and specification, not the supplier's industry alone. As of 14 December 2026, recheck for any later instrument before applying 8% to transactions after that window. Under the credit method an eligible line is taxed at 8%. Under the turnover-based direct method the eligible line instead receives a 20% reduction of the applicable percentage: a goods distributor at the usual 1% on 10 million owes 80,000 VND at 0.8%, not 800,000 VND at 8%.",
      "Nghị quyết 204 giảm thuế cho các mặt hàng, dịch vụ đang chịu 10% và đủ điều kiện, từ 01/07/2025 đến hết 31/12/2026. Tra Phụ lục I (ví dụ: viễn thông có dây, sản phẩm kim loại được liệt kê) và Phụ lục II (đối tượng chịu thuế tiêu thụ đặc biệt, có ngoại lệ đối với xăng). Đọc tên và quy cách hàng thực tế, không suy từ ngành nghề của bên bán. Theo văn bản đã đối chiếu đến 14/12/2026, phải kiểm tra văn bản mới trước khi dùng 8% cho giao dịch sau thời hạn trên. Theo phương pháp khấu trừ, dòng đủ điều kiện áp 8%. Theo phương pháp trực tiếp theo tỷ lệ trên doanh thu, giảm 20% mức tỷ lệ: đơn vị phân phối hàng hóa có tỷ lệ thông thường 1% tính trên 10 triệu thì nộp 80.000 đồng theo tỷ lệ 0,8%, không tính 800.000 đồng theo mức 8%.",
    ),
    r.reliefDates,
    r.reliefScope,
    r.annexes,
    r.reliefMethod,
    p(
      "### 2. Match the invoice date to the event, not the bank statement",
      "### 2. Xác định thời điểm lập hóa đơn từ giao dịch, không chỉ từ sao kê",
    ),
    p(
      "For ordinary domestic goods, issue the e-invoice when ownership or the right to use passes. For ordinary services, issue it at completion, or for amounts collected in advance or during performance, when collected. A genuine Civil Code security deposit is excluded from that advance-collection rule; distinguish it from an installment of the service price by reading the contract and looking at how the amount is used. Some supplies have special timing rules outside these cases. On a credit-method VAT invoice show the pre-tax price, applicable rates, tax and amounts due; retain the invoice, contract or order, delivery or acceptance, and classification evidence together.",
      "Với hàng hóa bán trong nước thông thường, lập hóa đơn điện tử khi chuyển giao quyền sở hữu hoặc quyền sử dụng, không đợi khách trả tiền. Với dịch vụ thông thường, lập khi hoàn thành; phần tiền dịch vụ đã thu trước hoặc trong lúc cung cấp thì lập khi thu khoản đó. Tiền đặt cọc đúng nghĩa theo Bộ luật Dân sự để bảo đảm thực hiện hợp đồng không thuộc quy tắc thu trước này. Muốn phân biệt với một đợt thanh toán tiền dịch vụ, đọc hợp đồng và kiểm tra cách xử lý khoản tiền. Một số giao dịch có quy tắc lập hóa đơn riêng, không xét trong bài này. Hóa đơn GTGT theo phương pháp khấu trừ thể hiện giá chưa thuế, thuế suất, tiền thuế và tổng thanh toán; lưu cùng hợp đồng hoặc đơn đặt hàng, biên bản giao nhận hoặc nghiệm thu và căn cứ phân loại.",
    ),
    r.taxTime,
    r.invoiceTime,
    r.invoiceFields,
    p(
      "### 3. Repair an issued invoice before reconciling output and input",
      "### 3. Xử lý hóa đơn đã lập sai trước khi đối chiếu đầu ra và đầu vào",
    ),
    p(
      "For a standard B2B e-invoice already coded by or individually transmitted to the tax authority, an address typo alone, with correct tax ID and other required information, calls for notice to the buyer and Form 04/SS-HĐĐT to the authority, not a new invoice. A wrong VAT rate or amount is substantive. In the ordinary B2B case here, record the error in a written agreement with the buyer, choose an adjustment or a replacement, identify the original invoice on the correcting document, then sign and send it through the applicable route. The examples do not cover cash-register invoices, bulk-transmission exceptions or adjustments after a return is filed. If the wrong rate under the relief rules was already declared, start at Decree 174, Article 1(5).",
      "Với hóa đơn điện tử thông thường giữa hai doanh nghiệp, đã được cấp mã hoặc đã gửi dữ liệu từng hóa đơn đến cơ quan thuế, nếu chỉ sai địa chỉ mà đúng mã số thuế và các thông tin bắt buộc khác, bên bán thông báo cho bên mua và gửi Mẫu 04/SS-HĐĐT cho cơ quan thuế, không lập lại hóa đơn. Sai thuế suất hoặc tiền thuế phải xử lý khác: trong tình huống này hai bên lập văn bản thỏa thuận nêu rõ sai sót; bên bán lập hóa đơn điều chỉnh hoặc thay thế, ghi thông tin hóa đơn gốc, ký số rồi gửi theo luồng áp dụng. Bài này không xét hóa đơn từ máy tính tiền, ngoại lệ gửi dữ liệu tổng hợp hay việc điều chỉnh sau khi đã nộp tờ khai. Nếu đã kê khai hóa đơn ghi sai thuế suất theo chính sách giảm thuế, bắt đầu tra khoản 5 Điều 1 Nghị định 174.",
    ),
    r.notice,
    r.correction,
    r.reliefInvoice,
  ),
  paragraphs(
    p(
      "### Supplier in the Bình Dương area of Ho Chi Minh City: one shipment, two VAT rates",
      "### Nhà cung cấp tại khu vực Bình Dương, TP.HCM: một lần giao, hai thuế suất",
    ),
    p(
      "On 9 December 2026 a credit-method supplier transfers ownership of finished plain wooden desks and hot-rolled steel bars to a factory. The factory pays on 28 December. The desks are standard-rated and confirmed outside the exclusion annexes; the bars match Annex I code 241006. All prices are in million VND. The invoice is due on 9 December regardless of when payment arrives, and each line keeps its own rate.",
      "Ngày 09/12/2026, nhà cung cấp áp dụng phương pháp khấu trừ chuyển quyền sở hữu lô bàn gỗ thành phẩm và thép thanh cán nóng cho một nhà máy. Nhà máy trả tiền ngày 28/12. Bàn gỗ thuộc mức thông thường và đã đối chiếu không nằm trong danh mục loại trừ; thép thanh khớp mã 241006 Phụ lục I. Đơn vị trong bảng: triệu đồng. Lập hóa đơn ngày 09/12 dù tiền về sau; ghi thuế suất theo từng dòng.",
    ),
    panels(
      [
        p("Line", "Dòng hàng"),
        p("Before VAT", "Giá chưa thuế"),
        p("Rate", "Thuế suất"),
        p("VAT", "Tiền thuế"),
        p("Total", "Tổng"),
      ],
      [
        [
          p("Wooden desks", "Bàn gỗ"),
          p("60", "60"),
          p("8%", "8%"),
          p("4.80", "4,80"),
          p("64.80", "64,80"),
        ],
        [
          p("Hot-rolled steel bars", "Thép thanh cán nóng"),
          p("30", "30"),
          p("10%", "10%"),
          p("3.00", "3,00"),
          p("33.00", "33,00"),
        ],
        [
          p("Invoice total", "Cộng hóa đơn"),
          p("90", "90"),
          p("By line", "Theo dòng"),
          p("7.80", "7,80"),
          p("97.80", "97,80"),
        ],
      ],
    ),
    p(
      "If the issued invoice incorrectly showed 8% on the steel, it showed 7.20 million VAT instead of 7.80 million. Before either party files, agree in writing and issue an adjustment increasing the VAT by 0.60 million or a replacement showing 7.80 million in total. Do not add the whole replacement total to the original. The buyer records the corrected amount only to the extent it independently meets the input conditions.",
      "Nếu hóa đơn đã lập ghi nhầm thép ở mức 8%, tổng thuế trên hóa đơn chỉ là 7,20 triệu thay vì 7,80 triệu. Trước khi hai bên kê khai, lập thỏa thuận bằng văn bản, sau đó lập hóa đơn điều chỉnh tăng 0,60 triệu tiền thuế hoặc hóa đơn thay thế ghi đúng tổng thuế 7,80 triệu. Không cộng tổng trên hóa đơn thay thế vào hóa đơn gốc. Bên mua chỉ khấu trừ số đã sửa nếu đáp ứng các điều kiện về đầu vào.",
    ),
    r.steel,
    r.reliefInvoice,
    r.correction,
  ),
  paragraphs(
    p(
      "**A. Coded invoice.** The same supplier delivers desks for 40 million VND and hot-rolled bars for 20 million, before VAT, on 29 December 2026. The customer pays on 5 January 2027. The coded invoice was dated 29 December and incorrectly used 8% for both lines. Before filing, find the correct VAT by line, correct total and adjustment amount. What would change if the only error were the buyer's street address?",
      "**A. Hóa đơn có mã.** Cũng nhà cung cấp đó giao bàn gỗ 40 triệu và thép thanh cán nóng 20 triệu, giá chưa thuế, ngày 29/12/2026. Khách trả tiền ngày 05/01/2027. Hóa đơn có mã lập ngày 29/12 ghi nhầm cả hai dòng ở mức 8%. Trước khi kê khai, tính thuế đúng từng dòng, tổng thanh toán đúng và số thuế cần điều chỉnh. Nếu chỉ sai địa chỉ bên mua thì xử lý thế nào?",
    ),
    p(
      "**B. Service advance.** A Đà Nẵng cleaning company provides an office deep-clean, confirmed eligible for 8%, for 20 million before VAT. It collects the first 8 million of the pre-tax fee on 8 December 2026 and completes the work on 12 December. There are no other advances. On what dates, and on what bases, should it invoice? What if the first 8 million instead were a genuine security deposit refunded separately, with none of the service fee paid before completion?",
      "**B. Thu tiền dịch vụ trước.** Doanh nghiệp vệ sinh tại Đà Nẵng nhận tổng vệ sinh văn phòng, dịch vụ đã xác định đủ điều kiện áp 8%; giá chưa thuế 20 triệu. Ngày 08/12/2026, công ty thu phần tiền dịch vụ tương ứng 8 triệu chưa thuế. Công việc hoàn thành ngày 12/12, không có khoản thu trước nào khác. Lập hóa đơn ngày nào, trên giá chưa thuế bao nhiêu? Nếu 8 triệu thực chất là khoản đặt cọc bảo đảm hợp đồng, hoàn trả riêng và khách chưa thanh toán tiền dịch vụ trước khi hoàn thành, kết quả thay đổi ra sao?",
    ),
  ),
  paragraphs(
    p(
      "**A.** Desks: 40 × 8% = 3.20 million; steel: 20 × 10% = 2.00 million. Correct VAT is 5.20 million, payable by the customer in a gross invoice total of 65.20 million. Old VAT was 4.80 million, so an adjustment increases VAT by 0.40 million. Alternatively issue a replacement, with the written agreement and original invoice reference as above. Collection in January does not shift a December transfer and invoice to January. If only the address were wrong, notify the buyer and send Form 04/SS-HĐĐT instead; there is no tax difference or new invoice.",
      "**A.** Bàn: 40 × 8% = 3,20 triệu; thép: 20 × 10% = 2 triệu. Tổng thuế đúng là 5,20 triệu, tổng khách thanh toán là 65,20 triệu. Thuế ghi ban đầu là 4,80 triệu, nên nếu lập hóa đơn điều chỉnh thì tăng 0,40 triệu. Cũng có thể lập hóa đơn thay thế; lập văn bản thỏa thuận và dẫn chiếu hóa đơn gốc như trên. Tiền về tháng 1 không chuyển giao dịch đã giao và lập hóa đơn tháng 12 sang tháng 1. Nếu chỉ sai địa chỉ, thông báo bên mua và gửi Mẫu 04/SS-HĐĐT; không đổi thuế và không lập hóa đơn mới.",
    ),
    r.reliefDates,
    r.invoiceTime,
    r.notice,
    r.correction,
    p(
      "**B.** Invoice the advance on 8 December: base 8 million, VAT 0.64 million. Invoice the balance at completion on 12 December: base 12 million, VAT 0.96 million. Total VAT is 1.60 million without double counting the advance. A genuine security deposit refunded on its own is not payment of the fee: invoice the full 20 million at completion, VAT 1.60 million, on the revised facts.",
      "**B.** Ngày 08/12 lập hóa đơn phần đã thu: giá chưa thuế 8 triệu, thuế 0,64 triệu. Ngày 12/12 lập hóa đơn phần còn lại khi hoàn thành: giá chưa thuế 12 triệu, thuế 0,96 triệu. Tổng thuế 1,60 triệu; không tính lần nữa phần đã lập hóa đơn. Nếu là tiền đặt cọc bảo đảm và hoàn trả riêng, khoản đó không phải tiền dịch vụ: với dữ kiện thay đổi, ngày hoàn thành lập hóa đơn đủ 20 triệu chưa thuế, tiền thuế 1,60 triệu.",
    ),
    r.invoiceTime,
  ),
);
