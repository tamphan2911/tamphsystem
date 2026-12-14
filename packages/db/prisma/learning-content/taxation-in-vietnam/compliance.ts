import { panels, topic, type Unit } from "./lesson";
import { p } from "./sources";

export const administration: Unit = {
  key: "administration",
  title: p(
    "Tax administration and e-invoices",
    "Quản lý thuế và hóa đơn điện tử",
  ),
  outcome: p(
    "Trace a transaction from delivery evidence to e-invoice, reporting and payment. Distinguish a document error, an understated return and an overdue liability.",
    "Lần theo nghiệp vụ từ chứng từ giao hàng đến hóa đơn điện tử, hồ sơ khai và tiền nộp. Phân biệt sai hóa đơn, kê khai thiếu và nghĩa vụ nộp quá hạn.",
  ),
  framing: p(
    "Invoicing, filing and payment are related obligations with different triggers. A bank entry may show cash movement without proving the invoice date or the return period.",
    "Lập hóa đơn, kê khai và nộp tiền là các nghĩa vụ liên quan nhưng có mốc khác nhau. Sao kê cho biết tiền đã chuyển, không tự chứng minh ngày lập hóa đơn hoặc kỳ kê khai.",
  ),
  map: p(
    "Use the e-invoice timing lesson first, then review the handling of omissions and late payment. The workshop turns delivery, invoice and bank evidence into an audit trail.",
    "Học thời điểm lập hóa đơn trước, rồi học xử lý sai sót và chậm nộp. Bài thực hành nối chứng từ giao hàng, hóa đơn và sao kê thành hồ sơ có thể kiểm tra.",
  ),
  sources: [
    "administration",
    "administrationConsolidated",
    "filing",
    "invoice",
    "invoiceCircular",
  ],
  topics: [
    topic(
      "invoice-timing",
      p(
        "What triggers an electronic invoice?",
        "Sự kiện nào làm phát sinh nghĩa vụ lập hóa đơn?",
      ),
      p(
        "An e-invoice records a supply; it is not merely a receipt for money. Under Decree 254, Article 9 starts ordinary goods sales from the transfer of ownership or use and ordinary services from completion, subject to separate rules for advances and specified activities. A genuine security deposit is not the same as an advance that pays the service price. Determine the legal substance and the rule for the transaction before using the bank date.",
        "Hóa đơn điện tử ghi nhận giao dịch bán hàng hoặc cung cấp dịch vụ, không chỉ xác nhận đã nhận tiền. Điều 9 Nghị định 254 xác định bán hàng thông thường theo lúc chuyển giao quyền sở hữu hoặc sử dụng; dịch vụ thông thường theo lúc hoàn thành, có quy định riêng cho tiền thu trước và ngành đặc thù. Tiền đặt cọc thực sự để bảo đảm thực hiện hợp đồng khác tiền ứng trước để thanh toán dịch vụ. Xác định bản chất và quy định của giao dịch trước khi dùng ngày trên sao kê.",
      ),
      p(
        "Match the contract, delivery or acceptance record, invoice identifier and tax authority transmission status where applicable. Distinguish a data-entry error from a real change in quantity or price. If the file is wrong, keep the original and document the correction linked to it under the applicable decree and circular. Do not silently edit an exported spreadsheet or treat a corrected invoice as a second sale. Check separately whether a filed return must be amended.",
        "Đối chiếu hợp đồng, biên bản giao nhận hoặc nghiệm thu, mã định danh hóa đơn và trạng thái gửi cơ quan thuế nếu áp dụng. Phân biệt lỗi nhập liệu với thay đổi thật về số lượng hoặc giá. Nếu sai, giữ bản gốc và lưu hồ sơ xử lý có liên kết theo nghị định, thông tư áp dụng. Không tự sửa bảng tính đã xuất hoặc tính hóa đơn xử lý như một lần bán mới. Kiểm tra riêng có cần khai bổ sung hay không.",
      ),
      p(
        "An ordinary goods contract transfers ownership on delivery on 10 December 2026; payment is due and received on 22 December. The invoice date is 10 December under the ordinary goods rule. The later bank entry settles the receivable, but does not move the invoice event.",
        "Hợp đồng bán hàng thông thường chuyển quyền sở hữu khi giao ngày 10/12/2026; đến hạn và nhận tiền ngày 22/12. Theo quy định thông thường, lập hóa đơn ngày 10/12. Tiền về sau làm tất toán công nợ, không dời thời điểm lập hóa đơn.",
      ),
      p(
        "A routine service with no advance and no special reconciliation rule is completed on 12 December and paid on 20 December. What is the invoice event?",
        "Dịch vụ thông thường, không thu trước và không thuộc diện đối soát đặc thù, hoàn thành ngày 12/12 và được trả tiền ngày 20/12. Mốc lập hóa đơn là gì?",
      ),
      p(
        "Completion on 12 December. Retain acceptance evidence and the later payment separately; do not infer the service completion date from cash collection.",
        "Mốc là hoàn thành ngày 12/12. Lưu chứng từ nghiệm thu và chứng từ trả tiền riêng; không suy ngày hoàn thành từ ngày thu tiền.",
      ),
    ),
    topic(
      "filing-and-payment",
      p(
        "Filing, supplements and late-payment amounts",
        "Kê khai, khai bổ sung và tiền chậm nộp",
      ),
      p(
        "A return states the tax position for a period; payment discharges an amount and must be matched to the correct obligation. Missing an invoice can change both the required return and the balance. Under Article 12 of the tax administration law, eligibility for supplementary filing depends on facts such as whether and when inspection begins and its scope. Administrative penalties and late-payment amounts are distinct; calculating one does not establish the other.",
        "Tờ khai thể hiện nghĩa vụ của một kỳ; nộp tiền để thanh toán một khoản và phải gắn đúng nghĩa vụ. Bỏ sót hóa đơn có thể làm đổi cả hồ sơ khai và số còn nộp. Theo Điều 12 Luật Quản lý thuế, quyền khai bổ sung phụ thuộc vào tình trạng, thời điểm và phạm vi thanh tra, kiểm tra. Tiền phạt hành chính và tiền chậm nộp là hai khoản khác nhau; tính được một khoản không chứng minh khoản kia.",
      ),
      p(
        "Under Article 16, the ordinary daily late-payment charge is 0.03% of overdue principal. Establish the legal due date, countable days, any exception and changes to the outstanding principal. Apply the rate to each interval; use the day count supplied in class rather than assuming every calendar difference is chargeable. Store the return acknowledgement separately from the bank payment and obligation identifiers.",
        "Theo Điều 16, mức tiền chậm nộp thông thường là 0,03% mỗi ngày trên số tiền quá hạn. Xác định hạn nộp theo luật, số ngày phải tính, trường hợp loại trừ và thời điểm thay đổi số dư nợ gốc. Tính theo từng khoảng; bài cho số ngày đã xác định, không lấy mọi chênh lệch ngày trên lịch làm số ngày chậm nộp. Tách thông báo tiếp nhận tờ khai khỏi chứng từ chuyển tiền và mã nghĩa vụ.",
      ),
      p(
        "For an ordinary 2026 liability, the verified overdue principal is 50 million VND for 12 chargeable days, without relief or changes. The charge is 50,000,000 × 0.0003 × 12 = 180,000 VND. That is neither the original tax nor a fine for a late return.",
        "Với nghĩa vụ thông thường năm 2026, nợ gốc quá hạn đã xác nhận là 50 triệu đồng trong 12 ngày phải tính, không có miễn giảm hay thay đổi số dư. Tiền chậm nộp là 50.000.000 × 0,0003 × 12 = 180.000 đồng. Đây không phải tiền thuế gốc hay tiền phạt chậm nộp tờ khai.",
      ),
      p(
        "There are 8 chargeable days at 50 million VND and then 4 at 20 million after a partial payment. Recalculate the charge.",
        "Có 8 ngày tính trên nợ gốc 50 triệu đồng, sau đó 4 ngày tính trên 20 triệu vì đã nộp một phần. Tính lại tiền chậm nộp.",
      ),
      p(
        "50,000,000 × 0.0003 × 8 plus 20,000,000 × 0.0003 × 4 = 144,000 VND. A partial payment changes the base only for the subsequent interval.",
        "50.000.000 × 0,0003 × 8 cộng 20.000.000 × 0,0003 × 4 = 144.000 đồng. Nộp một phần chỉ làm giảm căn cứ của khoảng thời gian sau đó.",
      ),
    ),
  ],
  workshop: {
    prompt: p(
      "For an ordinary credit sale, a company transfers the goods on 10 December 2026, records an invoice on 22 December when paid, and later identifies 40 million VND of tax unpaid for 15 chargeable days. No exception applies. The office also has a draft ledger export with no transmission acknowledgement.",
      "Một giao dịch bán chịu thông thường chuyển giao hàng ngày 10/12/2026, kế toán lập hóa đơn ngày 22/12 lúc thu tiền. Sau đó phát hiện 40 triệu đồng tiền thuế chưa nộp trong 15 ngày phải tính. Không có ngoại lệ. Hồ sơ còn có bản xuất sổ nháp nhưng chưa có xác nhận gửi.",
    ),
    task: p(
      "Identify the proper invoice trigger, state what to review for the invoice and return, calculate the late-payment amount, and list the evidence to close the issue.",
      "Xác định mốc đúng để lập hóa đơn, nêu việc cần kiểm tra với hóa đơn và tờ khai, tính tiền chậm nộp, rồi liệt kê chứng từ để xử lý xong.",
    ),
    answer: p(
      "The trigger is the 10 December transfer. Check the original e-invoice and handling under Decree 254, then the affected return and supplementary filing conditions under Article 12. Late payment is 180,000 VND (40 million × 0.0003 × 15). Keep delivery evidence, linked invoice records, acknowledgements, amended filing if applicable, and the matched payment. The export alone does not prove filing.",
      "Mốc lập hóa đơn là ngày chuyển giao 10/12. Kiểm tra hóa đơn gốc và cách xử lý theo Nghị định 254, sau đó xác định tờ khai bị ảnh hưởng và điều kiện khai bổ sung theo Điều 12. Tiền chậm nộp là 180.000 đồng (40 triệu × 0,0003 × 15). Lưu chứng từ giao hàng, hồ sơ hóa đơn liên kết, xác nhận, hồ sơ bổ sung nếu cần và chứng từ nộp tiền đã đối chiếu. Bản xuất sổ không chứng minh đã khai.",
    ),
  },
};

export const reconciliation: Unit = {
  key: "reconciliation",
  title: p(
    "Integrated reconciliation and review",
    "Đối chiếu nghĩa vụ thuế và tổng ôn",
  ),
  outcome: p(
    "Build a defensible tax reconciliation for a Vietnamese enterprise and explain which numbers can be verified and which depend on missing facts.",
    "Lập bảng đối chiếu nghĩa vụ thuế cho doanh nghiệp Việt Nam và giải thích số nào đã có căn cứ, số nào còn phụ thuộc dữ kiện thiếu.",
  ),
  framing: p(
    "Different taxes answer different questions. A good reconciliation keeps the customs, VAT, corporate and payroll schedules separate while documenting the links between them.",
    "Mỗi sắc thuế trả lời một câu hỏi. Bảng đối chiếu tốt tách hồ sơ hải quan, GTGT, TNDN và tiền lương, nhưng vẫn chỉ rõ khoản nào được chuyển từ bảng này sang bảng khác.",
  ),
  map: p(
    "First build the source-to-return connections and test a changed fact. Then use the combined case as rehearsal for the cumulative exam; submit no real taxpayer or employee data.",
    "Trước hết nối chứng từ với tờ khai và thử đổi một dữ kiện. Sau đó dùng tình huống tổng hợp để ôn thi cuối kỳ; không nộp dữ liệu thật của doanh nghiệp hay người lao động.",
  ),
  sources: [
    "customs",
    "vat",
    "vatDecrees",
    "vatReliefDecree",
    "cit",
    "incomeReliefDecree",
    "pit",
    "administrationConsolidated",
  ],
  topics: [
    topic(
      "separate-ledgers",
      p(
        "Link records without double-counting amounts",
        "Nối sổ và chứng từ mà không tính trùng",
      ),
      p(
        "A customs entry determines border liabilities. The VAT register captures output and eligible input. The corporate schedule reconciles taxable profit and the payroll register reconciles employee tax withheld. An input amount must be traced to the source but only counted once in its target register. Withholding handled by the employer is not the employer's own corporate income tax or an input VAT credit.",
        "Hồ sơ hải quan xác định các khoản nộp ở cửa khẩu. Sổ GTGT theo dõi đầu ra và đầu vào đủ điều kiện. Bảng TNDN đối chiếu thu nhập tính thuế; bảng lương đối chiếu thuế đã khấu trừ của người lao động. Mỗi khoản phải truy được chứng từ, nhưng chỉ đưa một lần vào sổ đích. Thuế TNCN doanh nghiệp khấu trừ hộ không phải thuế TNDN của doanh nghiệp và không phải GTGT đầu vào.",
      ),
      p(
        "Use source identifiers and mark the reporting period beside each line. Reconcile an independent total to the calculation and describe the cause of any gap: missing documentation, incorrect classification, presentation timing, or duplicate entry. A verified export of the register and the underlying invoice are different types of evidence. Flag discrepancies rather than changing numbers to force totals to match.",
        "Gắn mã chứng từ và kỳ kê khai cho từng dòng. Đối chiếu với một tổng độc lập rồi ghi nguyên nhân chênh lệch: thiếu hồ sơ, sai phân loại, lệch kỳ trình bày hoặc ghi trùng. Bản xuất sổ đã kiểm tra và hóa đơn gốc là hai loại bằng chứng khác nhau. Đánh dấu chênh lệch, không sửa số để ép khớp.",
      ),
      p(
        "A December 2026 register shows 30 million VND output VAT and 12 million eligible import VAT. The 12 million appears in both the customs packet and the VAT ledger, but is one tax payment. Net VAT is 18 million, not 6. Keep both document references and one credit line.",
        "Tháng 12/2026 có 30 triệu đồng GTGT đầu ra và 12 triệu GTGT khâu nhập đủ điều kiện. Số 12 triệu xuất hiện trong bộ hồ sơ hải quan và sổ GTGT nhưng chỉ là một khoản nộp. Phải nộp 18 triệu, không phải 6 triệu. Giữ hai tham chiếu chứng từ và một dòng khấu trừ.",
      ),
      p(
        "New evidence supports 4 million VND of eligible domestic VAT. What changes, and what stays in the customs record?",
        "Chứng từ mới xác nhận 4 triệu đồng GTGT trong nước đủ điều kiện. Số nào thay đổi, và hồ sơ hải quan giữ số nào?",
      ),
      p(
        "The eligible VAT credit total becomes 16 million, so payable VAT is 14 million. Customs stays at 12 million of import VAT; the domestic purchase has no customs entry.",
        "Đầu vào được trừ tăng lên 16 triệu, còn phải nộp 14 triệu. Hồ sơ hải quan vẫn ghi 12 triệu GTGT khâu nhập; mua trong nước không có tờ khai hải quan.",
      ),
    ),
    topic(
      "review-and-handoff",
      p(
        "Recompute a change, then document its effect",
        "Tính lại khi đổi dữ kiện và ghi nhận tác động",
      ),
      p(
        "Changing one rule or fact can affect multiple schedules, but the affected cells depend on the causal chain. A change to a tariff may alter duty and the import VAT base; failure to document input VAT changes the return without changing the VAT already paid at import. Keep the original computation, a revised computation and a short explanation of the difference. Concern about one item is not evidence that all taxes should change.",
        "Một quy định hoặc dữ kiện thay đổi có thể ảnh hưởng nhiều bảng, nhưng phải theo đúng đường tác động. Thay thuế suất nhập khẩu có thể đổi cả thuế nhập khẩu và giá tính GTGT khâu nhập. Thiếu chứng từ khấu trừ làm đổi tờ khai GTGT, không làm đổi số GTGT đã nộp tại cửa khẩu. Lưu phép tính cũ, phép tính mới và giải thích ngắn phần chênh lệch. Một mục có vấn đề không chứng minh mọi sắc thuế đều đổi.",
      ),
      p(
        "For a review memo list the transaction and date, original rule, new facts, adjusted entries, evidence still needed, and the responsible follow-up. Write amounts with VND units and use 'not established' where the record does not support a conclusion. Never combine company tax and employee tax into a single net balance. Use the period labels in the case to avoid joining a monthly return to an unrelated annual liability.",
        "Biên bản rà soát nên có giao dịch và ngày, quy định đã dùng, dữ kiện mới, dòng cần điều chỉnh, hồ sơ còn thiếu và người theo dõi. Ghi rõ đơn vị đồng; nếu hồ sơ không đủ thì ghi ‘chưa đủ căn cứ’. Không bù trừ nghĩa vụ doanh nghiệp với thuế người lao động thành một số duy nhất. Ghi rõ kỳ để không gộp tờ khai tháng với nghĩa vụ năm không liên quan.",
      ),
      p(
        "A 2026 company filed using 12 million of eligible input VAT, but a duplicate line overstated the deduction by 3 million. On the stated facts the VAT balance rises by 3 million. The bank total and customs payment are unchanged. Review supplementary filing and late payment separately; the facts do not give due dates or an inspection status.",
        "Doanh nghiệp năm 2026 đã khai khấu trừ 12 triệu đồng GTGT, nhưng có dòng trùng làm số khấu trừ cao hơn 3 triệu. Theo dữ kiện, số GTGT phải nộp tăng 3 triệu. Tổng tiền qua ngân hàng và khoản nộp hải quan không đổi. Kiểm tra khai bổ sung và chậm nộp riêng; tình huống chưa cho ngày đến hạn hay tình trạng kiểm tra.",
      ),
      p(
        "A payroll receipt shows 2 million VND more withheld than was carried into the payroll reconciliation. Does the company's corporate liability fall by 2 million? What record do you verify?",
        "Chứng từ lương cho thấy đã khấu trừ thêm 2 triệu đồng chưa đưa vào bảng đối chiếu. Thuế TNDN của công ty có giảm 2 triệu không? Cần kiểm tra hồ sơ nào?",
      ),
      p(
        "No. Match the employee, income period, withholding certificate or payroll record and payment evidence to the payroll schedule. Verify the withholding position without moving the amount to the corporate income tax worksheet.",
        "Không. Đối chiếu người lao động, kỳ thu nhập, chứng từ khấu trừ hoặc bảng lương và chứng từ nộp tiền. Xác minh số khấu trừ trong bảng lương, không chuyển vào bảng thuế TNDN.",
      ),
    ),
  ],
  workshop: {
    prompt: panels(
      [
        p("Fictional records", "Hồ sơ giả định"),
        p(
          "Amounts in million VND, unless noted",
          "Đơn vị triệu đồng, trừ khi ghi khác",
        ),
      ],
      [
        [
          p("10 December 2026 import", "Nhập hàng ngày 10/12/2026"),
          p(
            "Value 300; assumed duty 5%; VAT 10%, excluded from relief; no other additions",
            "Trị giá 300; thuế nhập khẩu giả định 5%; GTGT 10%, không được giảm; không có khoản cộng khác",
          ),
        ],
        [
          p("December VAT", "GTGT tháng 12"),
          p(
            "Sales 500 eligible at 8%, 100 excluded at 10%; other eligible domestic input VAT 3.5; import VAT eligibility verified",
            "Bán 500 đủ điều kiện 8%, 100 không được giảm áp 10%; đầu vào trong nước được trừ 3,5; đã xác minh đủ điều kiện khấu trừ GTGT khâu nhập",
          ),
        ],
        [
          p("2026 corporate return", "Quyết toán TNDN năm 2026"),
          p(
            "Book profit 1,000; non-deductible fine 20; allowable loss 120; ordinary 20% rate; no incentive or relief; 150 paid",
            "Lợi nhuận kế toán 1.000; phạt không được trừ 20; lỗ được chuyển 120; thuế suất 20%; không ưu đãi hoặc giảm thuế; đã nộp 150",
          ),
        ],
        [
          p("December payroll", "Bảng lương tháng 12"),
          p(
            "One resident's verified taxable base is 31; amount withheld 2.5",
            "Thu nhập tính thuế đã xác minh của một cá nhân cư trú là 31; đã khấu trừ 2,5",
          ),
        ],
      ],
    ),
    task: p(
      "Build four reconciliations for customs, VAT, corporate income tax and payroll. Report the output VAT and credits, corporate tax before and after payments, and the payroll difference. Then repeat VAT if import credit documentation is unavailable, without revising border tax already paid.",
      "Lập bốn bảng đối chiếu: hải quan, GTGT, TNDN và tiền lương. Nêu GTGT đầu ra và đầu vào, TNDN trước và sau đối chiếu tiền đã nộp, cùng chênh lệch thuế lương. Sau đó tính lại GTGT nếu chưa có chứng từ khấu trừ thuế khâu nhập; không đổi số thuế đã nộp ở cửa khẩu.",
    ),
    answer: p(
      "Border: duty 15, VAT 31.5. VAT return: output 50 less credits 35 = 15. Corporate: 1,000 + 20 − 120 = 900 taxable; 180 tax; 30 remaining. Payroll: 2.7 calculated, 2.5 withheld, difference 0.2 for review, not a claim about annual tax. Without the import documentation, VAT payable is 50 − 3.5 = 46.5; the border amounts stay unchanged. Keep the missing-evidence line open.",
      "Cửa khẩu: thuế nhập khẩu 15, GTGT 31,5. Tờ khai GTGT: đầu ra 50 trừ đầu vào 35 còn 15. TNDN: thu nhập tính thuế 1.000 + 20 − 120 = 900; thuế 180; còn nộp 30. Tiền lương: tính ra 2,7; đã khấu trừ 2,5; chênh 0,2 cần kiểm tra, không kết luận về thuế cả năm. Nếu chưa có chứng từ khấu trừ khâu nhập, GTGT phải nộp là 50 − 3,5 = 46,5; không đổi số tại cửa khẩu. Giữ mục chứng từ còn thiếu để theo dõi.",
    ),
  },
};
