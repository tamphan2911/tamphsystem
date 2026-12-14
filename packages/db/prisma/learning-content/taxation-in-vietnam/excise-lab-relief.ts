import { exciseLabLaw as law } from "./excise-lab-sources";
import { panels, topic } from "./lesson";
import { p } from "./sources";
import { paragraphs as ps } from "./vat-rules";

const fig = (key: string) =>
  p(`::reading-figure sct-lab-${key}`, `::reading-figure sct-lab-${key}`);
export const exciseReliefTopics = [
  topic(
    "sct-production-inputs",
    p(
      "Production deductions: actual sales, input evidence and technical limits",
      "Khấu trừ cho sản xuất: hàng thực bán, chứng từ đầu vào và định mức",
    ),
    ps(
      p(
        "Article 9(2) allows a producer of taxable goods to deduct qualifying SCT on taxed materials used for that output. Identify the input supplier and acquisition route. For imports, reconcile the declaration with proof that SCT was paid. For inputs bought directly from the Vietnamese producer, Decree 360 Article 8(6) requires supporting documents, including a contract identifying the producer, registration documentation, non-cash payment evidence under the applicable rules and a VAT invoice. An invoice from a trader does not establish a direct purchase from the producer. When the qualifying domestic input is priced before VAT but includes percentage SCT, back out the tax from the invoice under the decree; do not apply the finished product's rate to the input.",
        "Khoản 2 Điều 9 cho phép cơ sở sản xuất hàng chịu thuế khấu trừ TTĐB đầu vào đủ điều kiện của nguyên liệu đã dùng cho hàng đó. Xác định nguồn và cách mua nguyên liệu. Với hàng nhập, đối chiếu tờ khai với chứng từ đã nộp TTĐB. Với nguyên liệu mua trực tiếp từ cơ sở sản xuất Việt Nam, khoản 6 Điều 8 Nghị định 360 yêu cầu hồ sơ như hợp đồng xác định bên sản xuất, giấy đăng ký, chứng từ thanh toán không dùng tiền mặt theo quy định và hóa đơn GTGT. Hóa đơn của đơn vị thương mại không chứng minh đã mua trực tiếp từ cơ sở sản xuất. Nếu giá mua đủ điều kiện chưa có GTGT nhưng đã gồm TTĐB tính theo tỷ lệ, tách thuế theo nghị định; không dùng mức thuế suất của thành phẩm để tính cho nguyên liệu.",
      ),
      fig("deduction-boundaries"),
      law.repayment,
      law.credit,
    ),
    p(
      "Reconcile raw inventory, material issues, measured use per unit, finished inventory, actual domestic sales and actual exports. Match paid input SCT only to taxable finished goods sold, and apply the relevant technical consumption limit before multiplying by the input SCT per unit. The same-goods resale cap is a separate rule: do not substitute it for the manufacturer's input schedule. No sales-related deduction arises this period for inputs in unsold goods. Separately monitor any CIT treatment when a deduction is unavailable, without recognizing the same amount twice.",
      "Đối chiếu tồn nguyên liệu, phiếu xuất dùng, mức dùng thực tế trên đơn vị, tồn thành phẩm, hàng đã bán trong nước và hàng thực xuất. Chỉ gắn thuế đã trả với phần dùng cho thành phẩm chịu thuế đã bán; xét giới hạn định mức kinh tế kỹ thuật trước khi nhân với TTĐB đầu vào trên đơn vị. Giới hạn khi bán lại chính hàng nhập là quy định khác, không dùng thay bảng phân bổ của nhà sản xuất. Nguyên liệu nằm trong hàng chưa bán chưa cho số khấu trừ theo hàng bán kỳ này. Nếu không được khấu trừ, theo dõi riêng cách xử lý TNDN và không hạch toán trùng.",
    ),
    p(
      "A qualifying direct domestic input invoice totals 135 million VND before VAT, including 35% SCT and no other tax component. Embedded SCT = 135 ÷ 1.35 × 35% = 35 million. If only 40% of that uniform lot is traceable to sold taxable products and all documentary and norm tests are met, the related deductible amount is 14 million, not 35.",
      "Hóa đơn mua nguyên liệu trực tiếp đủ điều kiện ghi giá trước GTGT 135 triệu đồng, đã gồm TTĐB 35% và không có thành phần thuế khác. TTĐB trong giá = 135 ÷ 1,35 × 35% = 35 triệu. Nếu chỉ 40% lô đồng nhất được xác định dùng cho thành phẩm chịu thuế đã bán và đáp ứng chứng từ, định mức, số khấu trừ tương ứng là 14 triệu, không phải 35.",
    ),
    p(
      "In December a producer imports a uniform 500 L taxable ingredient and has proof of SCT payment of 50 million VND. It uses 330 L to make 300 identical units; it sells 200 locally and holds 100 for future taxable sale. Verified actual use is uniform; the recognized technical limit for the deduction is 1 L per sold unit. Finished goods are qualifying liquor below 20% ABV. Gross sale receipts for the 200 are 135 million before VAT including SCT. Compute gross SCT, matched input tax before and after the limit, net SCT and quantity reconciliation.",
      "Tháng 12, cơ sở nhập một lô nguyên liệu chịu thuế đồng nhất 500 lít, có chứng từ nộp 50 triệu đồng TTĐB. Dùng 330 lít làm 300 sản phẩm đồng nhất; bán 200 trong nước và còn tồn 100 để bán chịu thuế sau. Lượng dùng thực tế như nhau trên mỗi sản phẩm; giới hạn định mức được công nhận cho khấu trừ là 1 lít/sản phẩm đã bán. Thành phẩm là rượu dưới 20 độ thuộc diện thuế. Giá của 200 sản phẩm đã bán là 135 triệu chưa GTGT, đã gồm TTĐB. Tính thuế trước khấu trừ, thuế đầu vào tương ứng trước và sau giới hạn, số phải nộp và đối chiếu lượng.",
    ),
    ps(
      p(
        "**Sales.** Base = 135 ÷ 1.35 = 100; gross SCT = 35 million. **Inputs.** Actual use is 1.1 L/unit. Sold output used 220 L, associated with 22 million; the limit covers 200 L, so deductible SCT = 20 million and net payable = 15 million.",
        "**Khâu bán.** Giá tính = 135 ÷ 1,35 = 100; TTĐB trước khấu trừ = 35 triệu. **Đầu vào.** Lượng dùng thực tế 1,1 lít/sản phẩm. Hàng đã bán dùng 220 lít, tương ứng 22 triệu; giới hạn chỉ cho 200 lít, nên khấu trừ 20 triệu và còn phải nộp 15 triệu.",
      ),
      p(
        "**Reconcile.** Actual sold use 220 L + 110 L in finished stock + 170 L raw stock = 500 L. The extra 20 L in sold goods fails the stated technical limit; stock does not support this period's deduction. The two exclusions are for different reasons.",
        "**Đối chiếu.** Lượng thực dùng cho hàng bán 220 lít + 110 lít trong thành phẩm tồn + 170 lít nguyên liệu tồn = 500 lít. Phần 20 lít vượt định mức của hàng bán không được khấu trừ; phần còn tồn chưa có căn cứ khấu trừ kỳ này. Đây là hai lý do khác nhau.",
      ),
    ),
  ),
  topic(
    "sct-refunds-clinic",
    p(
      "Refunds and relief: actual export, distinct claims and records",
      "Hoàn và giảm TTĐB: hàng thực xuất, căn cứ xử lý và hồ sơ",
    ),
    ps(
      p(
        "Article 9(1)(a) and Decree 360 Article 8(1) concern SCT already paid on imported materials used for goods actually exported abroad. Match the eligible input quantity and tax paid to actual exported output. An export order, delivery to an agent, or storage in a finished-goods warehouse is not actual export. The substantive refund is for the paid input tax; eligible exported output itself is separately non-taxable under Article 3. Do not assume a local purchase gives the same imported-material refund or that returning a finished import entitles it to an SCT refund just because customs duty has a re-export route.",
        "Điểm a khoản 1 Điều 9 và khoản 1 Điều 8 Nghị định 360 điều chỉnh TTĐB đã nộp của nguyên liệu nhập khẩu dùng cho sản phẩm thực tế xuất ra nước ngoài. Đối chiếu lượng nguyên liệu đủ điều kiện và thuế đã nộp với thành phẩm thực xuất. Đơn đặt hàng, giao cho đại lý hay đưa vào kho thành phẩm chưa phải thực xuất. Khoản hoàn là thuế đã nộp ở đầu vào; thành phẩm xuất khẩu đủ điều kiện không chịu TTĐB theo Điều 3 là một quy định riêng. Không tự áp diện hoàn nguyên liệu nhập cho nguyên liệu mua trong nước; cũng không mặc định hoàn TTĐB cho chính hàng nhập trả lại chỉ vì thuế nhập khẩu có cơ chế hoàn khi tái xuất.",
      ),
      fig("refund-allocation"),
      law.scope,
      law.repayment,
      law.repaymentDecree,
    ),
    ps(
      p(
        "For the production-export refund keep the import declaration and paid SCT proof; connect material use, production records and export declarations with actual export evidence. The decree routes filing through the import-duty refund procedures and related law; a submission is not an approval. Separately, Article 9 has specific dissolution/bankruptcy and treaty provisions, with a succession rule for qualifying cooperative conversion. Permitted biofuel producers have a distinct offset and carry-forward or refund route, not a general credit for all taxpayers. Article 10 tax reduction for qualifying disaster or unexpected accident is limited by actual uncompensated property damage and 30% of the tax payable for that year. It is not an input-tax refund.",
        "Với hồ sơ hoàn do sản xuất xuất khẩu, lưu tờ khai nhập khẩu, chứng từ nộp TTĐB; nối chứng từ sử dụng nguyên liệu, hồ sơ sản xuất và tờ khai xuất với chứng cứ thực xuất. Nghị định dẫn chiếu thủ tục hoàn thuế nhập khẩu và pháp luật liên quan; nộp hồ sơ chưa đồng nghĩa được duyệt. Điều 9 còn có quy định riêng về giải thể, phá sản và điều ước quốc tế, cùng quy tắc kế thừa khi tổ hợp tác chuyển đổi đủ điều kiện. Cơ sở được phép pha chế xăng sinh học có cơ chế bù trừ và chuyển khấu trừ hoặc hoàn riêng, không áp cho mọi người nộp. Giảm theo Điều 10 do thiên tai hoặc tai nạn bất ngờ đủ điều kiện bị giới hạn bởi tổn thất tài sản sau bồi thường và 30% số thuế phải nộp của năm thiệt hại. Đây không phải hoàn thuế đầu vào.",
      ),
      law.customsFiling,
      law.documentation,
    ),
    p(
      "SCT of 50 million VND was paid uniformly on 1,000 input units. Actual exports used 400; local taxable sales used 300; 300 remain in raw or finished inventory. All relevant refund and deduction rules are met for the actual uses. Potential export refund = 20 million, separate domestic input deduction = 15 million, and 15 million is tracked with stock instead of claimed.",
      "Đã nộp 50 triệu đồng TTĐB phân bổ đều cho 1.000 đơn vị nguyên liệu. Hàng thực xuất dùng 400, hàng chịu thuế đã bán nội địa dùng 300, còn 300 trong tồn nguyên liệu hoặc thành phẩm. Hai phần đã sử dụng đáp ứng điều kiện hoàn, khấu trừ tương ứng. Có thể đề nghị hoàn 20 triệu, khấu trừ ở khâu bán trong nước 15 triệu; theo dõi 15 triệu cùng hàng tồn, chưa yêu cầu xử lý.",
    ),
    p(
      "An importer paid 72 million VND SCT on 900 identical input units. Of these, 300 go into goods actually exported abroad, 225 into taxable domestic goods already sold, 150 into finished goods still at a warehouse for a future export, and 225 remain raw stock. Tax, quantity and other evidence is complete for the completed routes and all technical limits are met. Allocate the whole 72 million and explain whether a future export invoice without actual dispatch changes the result.",
      "Doanh nghiệp nhập khẩu đã nộp 72 triệu đồng TTĐB cho 900 đơn vị nguyên liệu đồng nhất. Trong đó, 300 dùng cho hàng thực tế xuất ra nước ngoài, 225 dùng cho hàng chịu thuế đã bán nội địa, 150 nằm trong thành phẩm còn kho để xuất sau, 225 còn tồn nguyên liệu. Hai phần đã hoàn tất có đủ hồ sơ thuế, lượng và chứng từ khác; đáp ứng định mức. Phân bổ đủ 72 triệu và giải thích hóa đơn xuất khẩu cho lô chưa thực xuất có làm đổi kết quả không.",
    ),
    p(
      "Paid SCT per unit = 72/900 million. Refund for actual exports: 24 million. Deduction for domestic sales: 18 million. Finished stock: 12 million; raw stock: 18 million. Total 24 + 18 + 12 + 18 = 72. The export invoice alone does not convert the 150 units in finished stock into actual exports; never claim the 300 export units again as a domestic deduction.",
      "TTĐB đã nộp mỗi đơn vị = 72/900 triệu. Hoàn cho hàng thực xuất: 24 triệu. Khấu trừ cho hàng đã bán trong nước: 18 triệu. Thành phẩm tồn: 12 triệu; nguyên liệu tồn: 18 triệu. Tổng 24 + 18 + 12 + 18 = 72. Chỉ có hóa đơn không biến 150 đơn vị nằm trong thành phẩm tồn thành hàng thực xuất; không đưa lại 300 đơn vị xuất khẩu vào khấu trừ nội địa.",
    ),
  ),
  topic(
    "sct-reconciliation-capstone",
    p(
      "Capstone: reconcile a beer resale and a liquor manufacturer's export claim",
      "Bài tổng hợp: đối chiếu bia nhập bán lại và hồ sơ hoàn của cơ sở sản xuất rượu",
    ),
    ps(
      p(
        "A company may both import finished goods for resale and manufacture goods using imported materials. Build separate ledgers before combining period totals. A border assessment uses the declaration dates and customs figures; a current domestic sale uses the sale date and the prescribed receipts; a refund is an evidence-based claim on qualifying past payment. An excess matched import credit on low-price resale must not offset a different product as if it were an unlimited VAT credit. Even when a sale deduction is allowed, output VAT on that sale uses its own price base.",
        "Doanh nghiệp có thể vừa nhập thành phẩm để bán lại, vừa sản xuất từ nguyên liệu nhập. Lập bảng riêng trước khi cộng số thuế kỳ này. Thuế khâu nhập dựa vào ngày và số liệu tờ khai; thuế bán trong nước dựa vào ngày bán và khoản thu theo quy định; hoàn thuế dựa vào khoản đã nộp đủ điều kiện và có chứng từ. Không lấy phần khấu trừ vượt trần do bán lại giá thấp để bù cho sản phẩm khác như thể là GTGT đầu vào không giới hạn. Kể cả khi được khấu trừ TTĐB, GTGT đầu ra của lần bán vẫn theo giá tính riêng.",
      ),
      law.bases,
      law.credit,
      law.repayment,
      law.vat,
    ),
    panels(
      [
        p("Ledger", "Bảng tính"),
        p("Retain separate amounts", "Các khoản phải tách riêng"),
      ],
      [
        [
          p("Customs", "Hải quan"),
          p(
            "Import duty, import SCT, import VAT and payment evidence",
            "Thuế nhập khẩu, TTĐB và GTGT khâu nhập, chứng từ nộp",
          ),
        ],
        [
          p("Domestic SCT", "TTĐB khâu bán"),
          p(
            "Gross SCT, eligible deduction by route and net liability",
            "Thuế trước khấu trừ, số đủ điều kiện theo từng diện và số còn phải nộp",
          ),
        ],
        [
          p("Claims and VAT", "Hồ sơ hoàn và GTGT"),
          p(
            "Actual export input-SCT claim; separate VAT assessment and credit",
            "Đề nghị hoàn TTĐB nguyên liệu thực xuất; tính và khấu trừ GTGT riêng",
          ),
        ],
      ],
    ),
    p(
      "If 30 million VND of paid import SCT belongs to units sold, and those units generate only 25 million gross domestic SCT, the company deducts 25 million and owes zero for that line. This does not create a 5 million export refund. A separate qualifying imported-input export claim would need its own proof and quantities.",
      "Nếu 30 triệu TTĐB khâu nhập gắn với số hàng đã bán nhưng TTĐB trước khấu trừ của chính số hàng đó chỉ 25 triệu, doanh nghiệp khấu trừ 25 triệu và dòng này không còn thuế phải nộp. Không từ đó phát sinh 5 triệu hoàn do xuất khẩu. Một hồ sơ hoàn nguyên liệu nhập khẩu đủ điều kiện khác cần chứng từ và số lượng riêng.",
    ),
    ps(
      p(
        "**A. Beer resale, December 2026.** Import 200 uniform cases at a customs value of 240 million VND. Import duty actually due is 12 million, with no additional duty or environmental tax. Beer is 65%; import and sale VAT 10% as stipulated. Sell 120 cases for 231 million VND before VAT including SCT; keep 80 in stock. Proof of border payment and sales is complete.",
        "**A. Bia nhập bán lại, tháng 12/2026.** Nhập 200 két đồng nhất, trị giá 240 triệu đồng. Thuế nhập khẩu phải nộp 12 triệu, không có thuế bổ sung hay thuế BVMT. Bia chịu 65%; GTGT khâu nhập và khâu bán đều 10% theo dữ kiện. Bán 120 két với giá chưa GTGT 231 triệu đã gồm TTĐB; 80 két còn tồn. Đủ chứng từ nộp thuế và bán hàng.",
      ),
      p(
        "**B. Liquor production, December 2026.** On a separate uniform imported-material lot of 1,000 L, paid SCT is 100 million VND. 400 L goes into product actually exported abroad with full evidence, 300 L into taxable 15% ABV liquor sold locally, 180 L into unsold finished goods, and 120 L stays raw. Applicable deduction norms and all claim conditions are met. Gross local receipts are 297 million including 10% VAT and SCT; no other tax in the price. Calculate A's import SCT and VAT and net resale liability; B's gross and net SCT, separate export refund and stock; and the month's combined domestic SCT and output VAT on these domestic sales only. Do not subtract refund claims from the domestic return.",
        "**B. Sản xuất rượu, tháng 12/2026.** Một lô nguyên liệu nhập khác đồng nhất 1.000 lít đã nộp 100 triệu đồng TTĐB. 400 lít dùng cho hàng đã thực xuất ra nước ngoài đủ hồ sơ, 300 lít dùng cho rượu 15 độ đã bán chịu thuế trong nước, 180 lít nằm trong thành phẩm chưa bán và 120 lít còn nguyên liệu. Đủ điều kiện hồ sơ và định mức. Tổng thu bán nội địa 297 triệu đã có GTGT 10% và TTĐB, không có thuế khác trong giá. Tính TTĐB và GTGT khâu nhập của A, TTĐB còn nộp khi bán; với B tính TTĐB trước và sau khấu trừ, số hoàn riêng và số gắn với tồn kho. Tính tổng TTĐB khâu bán và GTGT đầu ra của các giao dịch bán nội địa trên. Không trừ khoản đề nghị hoàn vào tờ khai nội địa.",
      ),
    ),
    ps(
      p(
        "**A.** Import SCT = (240 + 12) × 65% = 163.8; VAT base = 415.8, import VAT = 41.58 million. Sale SCT base = 231 ÷ 1.65 = 140; gross sale SCT = 91. Matched paid SCT = 163.8 × 120/200 = 98.28. Deduct only 91; net resale SCT is zero. The excess 7.28 on sold goods is not refundable on these facts; 65.52 remains associated with the unsold cases. Output VAT = 23.1.",
        "**A.** TTĐB nhập = (240 + 12) × 65% = 163,8; giá tính GTGT = 415,8, GTGT nhập = 41,58 triệu. Giá tính TTĐB bán = 231 ÷ 1,65 = 140; thuế trước khấu trừ 91. TTĐB khâu nhập của phần đã bán = 163,8 × 120/200 = 98,28. Chỉ khấu trừ 91, không nộp thêm. Theo dữ kiện, 7,28 vượt trần của phần đã bán không được hoàn; 65,52 còn gắn với bia tồn. GTGT đầu ra = 23,1.",
      ),
      p(
        "**B.** Price before VAT = 297 ÷ 1.10 = 270. SCT base = 270 ÷ 1.35 = 200 at the 35% rate; gross SCT 70. Deduct 30 on qualifying inputs for domestic sales, net 40. Claim export input SCT of 40 separately. Track 18 attached to finished stock and 12 to raw stock. Output VAT is 27. **Domestic totals:** SCT payable 0 + 40 = 40 million; output VAT 23.1 + 27 = 50.1 million. Neither total is a combined border-and-domestic cash-flow figure.",
        "**B.** Giá trước GTGT = 297 ÷ 1,10 = 270. Giá tính TTĐB = 270 ÷ 1,35 = 200 ở mức 35%; TTĐB trước khấu trừ 70. Khấu trừ 30 cho nguyên liệu dùng vào hàng đã bán nội địa, còn nộp 40. Lập hồ sơ hoàn riêng 40 cho phần thực xuất. Theo dõi 18 của thành phẩm tồn và 12 của nguyên liệu tồn. GTGT đầu ra 27. **Tổng khâu bán:** TTĐB phải nộp 0 + 40 = 40 triệu; GTGT đầu ra 23,1 + 27 = 50,1 triệu. Không khoản nào là dòng tiền gộp giữa khâu nhập và khâu bán.",
      ),
    ),
  ),
] as const;
