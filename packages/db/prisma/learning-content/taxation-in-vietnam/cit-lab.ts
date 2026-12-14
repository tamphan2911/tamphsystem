import { sourceLink as link } from "./exam-sources";
import { panels, topic } from "./lesson";
import { p, taxSources as s } from "./sources";
import { paragraphs as ps } from "./vat-rules";

export const citFigure = (id: string) =>
  p(`::reading-figure cit-lab-${id}`, `::reading-figure cit-lab-${id}`);

export const citLabLaw = {
  base: link(
    s.cit.url,
    "113/VBHN-VPQH, Arts. 3, 4(7), 6–8 and 11(1)",
    "113/VBHN-VPQH, Điều 3, khoản 7 Điều 4, Điều 6–8 và khoản 1 Điều 11",
  ),
  recognition: link(
    s.citDecree.url,
    "Decree 320/2025, Arts. 6 and 8(1)–(2)",
    "Nghị định 320/2025, Điều 6 và khoản 1–2 Điều 8",
  ),
  expenses: link(
    s.cit.url,
    "113/VBHN-VPQH, Art. 9(1)–(2)",
    "113/VBHN-VPQH, khoản 1–2 Điều 9",
  ),
  documents: link(
    s.citDecree.url,
    "Decree 320/2025, Art. 9(1)(a)–(c), including (c.1)–(c.3)",
    "Nghị định 320/2025, điểm a–c khoản 1 Điều 9, gồm mục c.1–c.3",
  ),
  exclusions: link(
    s.citDecree.url,
    "Decree 320/2025, Art. 10(2), (6), (8)–(10)",
    "Nghị định 320/2025, khoản 2, 6, 8–10 Điều 10",
  ),
  deferred: link(
    s.citCircular.url,
    "Circular 20/2026/TT-BTC, Art. 3(13)(c)",
    "Thông tư 20/2026/TT-BTC, điểm c khoản 13 Điều 3",
  ),
  rates: link(
    s.cit.url,
    "113/VBHN-VPQH, Art. 10(1)–(4), Art. 18(3)",
    "113/VBHN-VPQH, khoản 1–4 Điều 10 và khoản 3 Điều 18",
  ),
  revenueBands: link(
    s.citDecree.url,
    "Decree 320/2025, Arts. 11(2)–(4), 12(4) and 23(9)",
    "Nghị định 320/2025, khoản 2–4 Điều 11, khoản 4 Điều 12 và khoản 9 Điều 23",
  ),
  exemption: link(
    s.smallBusiness.url,
    "Decree 141/2026, Art. 2, adding Art. 4(15) to Decree 320",
    "Nghị định 141/2026, Điều 2 bổ sung khoản 15 Điều 4 Nghị định 320",
  ),
  relief: link(
    s.incomeReliefDecree.url,
    "Decree 398/2026, Art. 3(1)–(4); Resolution 43/2026/QH16, Art. 1(2)",
    "Nghị định 398/2026, khoản 1–4 Điều 3; Nghị quyết 43/2026/QH16, khoản 2 Điều 1",
  ),
  future: link(
    "https://web.gdt.gov.vn/wps/wcm/connect/73474582-9846-46d3-9d96-0382ad44a241/Luat%2Bso%2B33%2B.%2BLuat%2Bsua%2Bdoi%2Bbs%2B3%2BLuat%2Bthue.pdf.pdf%2B%281%29.pdf?CACHEID=ROOTWORKSPACE73474582-9846-46d3-9d96-0382ad44a241&MOD=AJPERES",
    "Law 33/2026/QH16, Arts. 1(3) and 4(1)–(2), signed text from the Tax Department",
    "Luật 33/2026/QH16, khoản 3 Điều 1 và khoản 1–2 Điều 4, bản chính từ Cục Thuế",
  ),
  incentives: link(
    s.cit.url,
    "113/VBHN-VPQH, Arts. 12(2)(b), 13(1)(a), 13(7), 14(1)(a), 14(4)–(6) and 18",
    "113/VBHN-VPQH, điểm b khoản 2 Điều 12, điểm a khoản 1 và khoản 7 Điều 13, điểm a khoản 1 và khoản 4–6 Điều 14, Điều 18",
  ),
  tracking: link(
    s.citDecree.url,
    "Decree 320/2025, Arts. 18–20 and 23(1), (6), (9)–(10)",
    "Nghị định 320/2025, Điều 18–20 và khoản 1, 6, 9–10 Điều 23",
  ),
  startup: link(
    "https://congbaocdn.chinhphu.vn/180507251028987904/2026/1/30/20signed-17697432974701201993340.pdf#page=9",
    "Decree 20/2026/NĐ-CP, Art. 7(3)–(4): first-registration SME exemption",
    "Nghị định 20/2026/NĐ-CP, khoản 3–4 Điều 7: miễn thuế cho DNNVV đăng ký lần đầu",
  ),
  losses: link(
    s.citDecree.url,
    "Decree 320/2025, Arts. 6(3)–(4), 7(1)–(4); Law, Arts. 7(3)–(4), 16",
    "Nghị định 320/2025, khoản 3–4 Điều 6, khoản 1–4 Điều 7; Luật, khoản 3–4 Điều 7 và Điều 16",
  ),
  prepayments: link(
    s.filing.url,
    "Decree 252/2026, Art. 24(3): provisional payments",
    "Nghị định 252/2026, khoản 3 Điều 24: tạm nộp",
  ),
};
const l = citLabLaw;

export const citLabTopics = [
  topic(
    "cit-income-reconciliation",
    p(
      "Separate revenue, other income and the taxable base",
      "Phân biệt doanh thu, thu nhập khác và thu nhập tính thuế",
    ),
    ps(
      p(
        "**Corporate income tax (CIT) starts from the tax result, not cash in the bank.** In the ordinary profit-based method, revenue less deductible expenses plus other income gives the result before exempt income and carried losses are removed. The final positive amount is the tax base (thu nhập tính thuế), not the gross revenue used for some eligibility tests. The legal starting concept, thu nhập chịu thuế, is distinct: Article 7 gives the separate step for exempt income and eligible losses carried forward. Treat losses as reductions when recording them as positive amounts in a ledger.",
        "**Thuế TNDN dựa vào kết quả tính thuế, không dựa vào số tiền vào tài khoản.** Với phương pháp tính trên thu nhập, lấy doanh thu trừ chi phí được trừ và cộng thu nhập khác để xác định kết quả trước bước loại thu nhập miễn thuế, chuyển lỗ. Phần dương cuối cùng là thu nhập tính thuế, không phải tổng doanh thu dùng để xét một số điều kiện. Điều 7 phân biệt thu nhập chịu thuế với thu nhập tính thuế qua bước loại thu nhập miễn và chuyển lỗ đủ điều kiện. Nếu bảng theo dõi ghi số lỗ bằng số dương, hãy trừ số đó khi tính.",
      ),
      p(
        "For a VAT deduction-method seller, ordinary CIT sales revenue excludes VAT; for a direct-method seller, it includes VAT under Article 8 of the decree. For ordinary goods, look to transfer of ownership or use. For ordinary services, look to completion or completion of a separable part, subject to special rules. A December delivery may therefore be December revenue if collected in January. An ordinary advance on an unperformed service does not on its own establish CIT revenue, even if it already triggered an e-invoice under the VAT rules. Tie the cutoff to the delivery or acceptance record, rather than assuming all taxes follow the same date.",
        "Doanh nghiệp kê khai GTGT theo phương pháp khấu trừ xác định doanh thu TNDN chưa gồm GTGT; nếu áp dụng phương pháp trực tiếp, doanh thu gồm GTGT theo Điều 8 Nghị định 320. Với hàng bán thông thường, căn cứ lúc chuyển quyền sở hữu hoặc sử dụng. Với dịch vụ, căn cứ lúc hoàn thành toàn bộ hoặc phần công việc bàn giao, trừ trường hợp có quy định riêng. Giao hàng tháng 12 có thể vẫn ghi doanh thu tháng 12 dù tháng 1 mới thu. Khoản thu trước của dịch vụ chưa thực hiện không tự làm phát sinh doanh thu TNDN, mặc dù có thể đã phải lập hóa đơn theo quy định GTGT. Đối chiếu mốc với bằng chứng giao hàng hoặc nghiệm thu thay vì mặc định các sắc thuế có cùng thời điểm.",
      ),
      l.base,
      l.recognition,
    ),
    ps(
      citFigure("bridge"),
      p(
        "**Starting from accounting profit?** Keep each adjustment linked to a line and its period. Ordinary bank interest is other taxable income; don't add it again if already booked. Qualifying domestic profit distributions under Article 4(7) are exempt; remove them once if included. An incoming loan principal is a liability, not exempt income. If the receipts were never income in the accounts, no subtraction is needed. Where tax counts a sale the accounting report has not yet included, reconcile both the sales and any related deductible cost not already counted.",
        "**Nếu bắt đầu từ lợi nhuận kế toán:** ghi rõ khoản nào điều chỉnh và thuộc kỳ nào. Lãi tiền gửi ngân hàng thông thường là thu nhập khác chịu thuế; nếu đã ghi sổ thì không cộng lần nữa. Lợi nhuận được chia trong nước đủ điều kiện theo khoản 7 Điều 4 là thu nhập miễn thuế; nếu đã cộng vào lợi nhuận thì loại một lần. Tiền gốc đi vay là nợ phải trả, không phải thu nhập miễn thuế. Nếu chưa hạch toán một khoản là thu nhập thì không tự trừ khỏi lợi nhuận. Khi phải đưa thêm một giao dịch bán vào kỳ tính thuế, kiểm tra cả doanh thu và chi phí tương ứng chưa được tính.",
      ),
    ),
    p(
      "A manufacturer reports 600 million VND before tax, including ordinary deposit interest of 30 and a qualifying domestic profit distribution of 70. All expenses are allowed and there are no losses. The tax base is 530. Bank interest is already included. A separate 200 million loan deposit posted to liabilities has no effect on the calculation.",
      "Doanh nghiệp sản xuất có lợi nhuận trước thuế 600 triệu đồng, đã gồm 30 triệu lãi tiền gửi thông thường và 70 triệu lợi nhuận được chia trong nước đủ điều kiện miễn. Toàn bộ chi phí được trừ, không có chuyển lỗ. Thu nhập tính thuế là 530 triệu. Lãi tiền gửi đã nằm trong 600. Khoản vay 200 triệu đã ghi vào nợ phải trả không làm thay đổi kết quả.",
    ),
    p(
      "A Hải Phòng wholesaler's draft 2026 profit is 780 million VND. It already includes bank interest of 35 and qualifying domestic distributed profit of 90; a booked administrative fine of 15 reduced it. The draft omits a December goods transfer for 140 (ex VAT, paid in January) and the corresponding allowable cost of 85. It also correctly excludes an advance for an ordinary service not started until January and a bank loan principal. There are no eligible losses. Calculate the base, list every adjustment and compute CIT at the stated 20% with no relief.",
      "Bản dự thảo lợi nhuận năm 2026 của nhà bán buôn tại Hải Phòng là 780 triệu đồng. Số này đã gồm 35 lãi tiền gửi và 90 lợi nhuận được chia trong nước đủ điều kiện miễn; đã trừ 15 tiền phạt hành chính. Dự thảo còn thiếu doanh thu 140 của lô hàng chuyển quyền trong tháng 12 (chưa GTGT, tháng 1 mới thu) và giá vốn được trừ 85. Khoản trả trước cho dịch vụ thông thường chưa thực hiện đến tháng 1 và tiền gốc đi vay đều đã loại đúng. Không có lỗ được chuyển. Tính thu nhập tính thuế, liệt kê các điều chỉnh rồi tính TNDN theo mức 20% đã cho, không ưu đãi.",
    ),
    p(
      "Start at 780. Add net omitted trading income of 140 − 85 = 55 and add back the fine of 15. Remove the exempt distribution of 90. Leave booked interest in place and make no adjustment for the correctly excluded advance or loan principal. The base is 780 + 55 + 15 − 90 = 760 million; CIT = 152 million. The sale stays in December despite later collection.",
      "Bắt đầu từ 780. Cộng phần kết quả bán hàng bị bỏ sót 140 − 85 = 55 và cộng lại 15 tiền phạt. Loại 90 lợi nhuận được chia đủ điều kiện miễn. Giữ nguyên lãi tiền gửi đã ghi nhận; không điều chỉnh khoản trả trước hoặc tiền gốc đã loại đúng. Thu nhập tính thuế là 780 + 55 + 15 − 90 = 760 triệu; TNDN là 152 triệu. Khoản bán hàng thuộc tháng 12 dù thu tiền sau.",
    ),
  ),
  topic(
    "cit-expenses-evidence-and-limits",
    p(
      "Deductible expenses: Evidence, payment and limits",
      "Chi phí được trừ: hồ sơ, thanh toán và giới hạn",
    ),
    ps(
      p(
        "**Three checks before taking a deduction.** Is the cost actually incurred for business, or explicitly allowed by law even without ordinary sales linkage? Do invoices and other records prove the transaction? Does its payment method satisfy the rule? Then check specific exclusions and caps. A valid invoice does not make a private cost, an administrative fine, unsupported compensation or depreciation above the permitted amount deductible. Some statutory sponsorships and actual business-related costs can qualify, but the legal category and its supporting documents matter. A machine purchase is generally capitalized and recovered through allowable depreciation, not booked as an immediate deduction just because it was paid by bank.",
        "**Ba câu hỏi trước khi đưa một khoản vào chi phí được trừ.** Khoản chi có thực tế phát sinh cho kinh doanh, hoặc thuộc diện luật cho phép dù không gắn trực tiếp với doanh thu thông thường không? Hóa đơn và hồ sơ có chứng minh được giao dịch không? Cách thanh toán có đáp ứng quy định không? Sau đó kiểm tra các khoản bị loại và giới hạn riêng. Hóa đơn hợp lệ không biến chi tiêu cá nhân, tiền phạt hành chính, khoản lương thưởng thiếu căn cứ hoặc phần khấu hao vượt mức thành chi phí được trừ. Một số khoản tài trợ và khoản chi thực tế có thể được trừ nếu đúng đối tượng và đủ hồ sơ. Máy móc đủ tiêu chuẩn tài sản cố định thường ghi tăng tài sản rồi trích khấu hao theo quy định, không trừ ngay toàn bộ chỉ vì đã chuyển khoản.",
      ),
      p(
        "**VND 5 million is inclusive, not a tolerance.** For ordinary purchases at least VND 5 million, retain qualifying noncash payment evidence. Aggregate sub-threshold purchases from the same seller on the same day. An authorized employee purchase can qualify if supported by internal authorization, the employee's noncash payment and documented reimbursement by the enterprise. Check the separate law and evidence for input VAT; CIT expense eligibility is not itself an input VAT credit.",
        "**Ngưỡng 5 triệu đồng tính cả trường hợp vừa bằng.** Với khoản mua thông thường từ 5 triệu trở lên, lưu chứng từ thanh toán không dùng tiền mặt. Cộng các lần mua dưới ngưỡng của cùng người bán trong cùng ngày. Nhân viên mua hộ có thể đáp ứng điều kiện nếu có hồ sơ giao hoặc ủy quyền, chứng từ nhân viên thanh toán không dùng tiền mặt và chứng từ doanh nghiệp thanh toán lại. Xét điều kiện và chứng từ GTGT đầu vào riêng; chi phí được trừ khi tính TNDN không đồng nghĩa được khấu trừ GTGT.",
      ),
      l.expenses,
      l.documents,
      l.exclusions,
    ),
    ps(
      citFigure("expenses"),
      p(
        "**Distinguish an unpaid liability from a cash payment.** If goods or services have been delivered and sufficiently documented but not yet paid when the expense is recognized, the purchase may initially be deducted. If the business later pays in cash without qualifying evidence, reverse the unsupported portion for CIT in the period of the cash payment. Do not copy the VAT maturity rule into the CIT schedule. Also test financing separately: interest corresponding to unpaid required charter capital, capitalized interest and non-credit-institution borrowing above the applicable Civil Code limit have distinct rules. Don't deny the same interest twice or deduct it both as a current expense and in an asset's cost.",
        "**Phân biệt khoản còn nợ với khoản đã trả bằng tiền mặt.** Hàng hóa, dịch vụ đã bàn giao và đủ hồ sơ nhưng chưa thanh toán tại thời điểm ghi nhận thì có thể đưa vào chi phí được trừ ban đầu. Nếu sau đó trả bằng tiền mặt và không có chứng từ đáp ứng điều kiện, điều chỉnh giảm chi phí được trừ của phần đó ở kỳ phát sinh thanh toán tiền mặt. Không lấy mốc đến hạn của GTGT áp sang TNDN. Kiểm tra riêng chi phí đi vay: lãi tương ứng vốn điều lệ còn thiếu theo tiến độ, lãi đã vốn hóa và lãi vay ngoài tổ chức tín dụng vượt giới hạn của Bộ luật Dân sự có quy định khác nhau. Không loại trùng một khoản lãi, cũng không vừa trừ ngay vừa đưa lãi vào nguyên giá tài sản.",
      ),
      l.deferred,
    ),
    p(
      "Two same-day cash supplies from one vendor cost 2.8 and 2.4 million VND, with no recoverable VAT. Their combined 5.2 million triggers the noncash requirement, so add back 5.2 if already expensed. A separate eligible repair bill of 18 already accepted but unpaid at year-end can initially be deducted; a later 6 million cash portion without qualifying evidence increases tax income in that later period, assuming no exception.",
      "Hai khoản vật tư trả tiền mặt cùng ngày, cùng người bán có giá 2,8 và 2,4 triệu đồng, không có GTGT được khấu trừ. Tổng 5,2 triệu đạt ngưỡng, nên cộng lại 5,2 nếu đã ghi chi phí. Khoản sửa máy 18 triệu khác đã nghiệm thu, đủ hồ sơ nhưng cuối năm chưa trả có thể được trừ ban đầu. Nếu sau đó trả 6 triệu bằng tiền mặt mà thiếu chứng từ hợp lệ, kỳ thanh toán phải điều chỉnh tăng thu nhập tính thuế tương ứng, giả định không có ngoại lệ.",
    ),
    ps(
      p(
        "A Bắc Ninh manufacturer reports 440 million VND 2026 profit before tax. Each cost below is already booked, no recoverable VAT is included and the taxpayer has no loss or exemption. Assume all evidence is in order except as noted. Compute the 2026 tax base and CIT at 20% before payments; track separately any adjustment in 2027.",
        "Nhà máy ở Bắc Ninh có lợi nhuận trước thuế năm 2026 là 440 triệu đồng. Tất cả khoản dưới đây đã ghi chi phí, không chứa GTGT được khấu trừ; không có chuyển lỗ hay miễn thuế. Hồ sơ đủ trừ những điểm nêu rõ. Tính thu nhập tính thuế và TNDN 2026 ở mức 20% trước tạm nộp; theo dõi riêng khoản phải điều chỉnh năm 2027.",
      ),
      panels(
        [
          p("Booked expense", "Chi phí đã ghi sổ"),
          p("Million VND", "Triệu đồng"),
          p("Evidence", "Dữ kiện"),
        ],
        [
          [
            p("Administrative fine", "Phạt vi phạm hành chính"),
            p("12", "12"),
            p("Paid by transfer", "Đã chuyển khoản"),
          ],
          [
            p(
              "Same seller and day, two cash purchases",
              "Hai lần mua tiền mặt cùng ngày, cùng người bán",
            ),
            p("3.2 + 2.8", "3,2 + 2,8"),
            p("No exception applies", "Không có ngoại lệ"),
          ],
          [
            p("Machine depreciation", "Khấu hao máy"),
            p("105", "105"),
            p("Only 80 permitted this year", "Năm nay chỉ được trừ 80"),
          ],
          [
            p("Employee purchase of components", "Nhân viên mua hộ linh kiện"),
            p("14", "14"),
            p(
              "Authorized, valid invoice, card payment and bank reimbursement",
              "Được ủy quyền, có hóa đơn, trả bằng thẻ và được hoàn lại qua ngân hàng",
            ),
          ],
          [
            p(
              "Accepted repair, unpaid at year end",
              "Sửa chữa đã nghiệm thu, cuối năm chưa trả",
            ),
            p("40", "40"),
            p(
              "Valid file; 10 cash and 30 transfer in 2027",
              "Đủ hồ sơ; năm 2027 trả 10 tiền mặt và chuyển khoản 30",
            ),
          ],
        ],
      ),
    ),
    p(
      "Add back 12 fine, 6 cash purchases and 25 excess depreciation. Leave the authorized purchase and valid unpaid repair in 2026 expenses. The tax base is 440 + 12 + 6 + 25 = 483; CIT = 96.6 million. The 10 paid in cash in 2027 is a 2027 upward adjustment to tax income; don't add it to 2026 or reverse the supported transfer of 30.",
      "Cộng lại 12 tiền phạt, 6 tiền mua tiền mặt cùng ngày và 25 khấu hao vượt mức. Giữ khoản mua hộ đủ hồ sơ và khoản sửa chữa đủ chứng từ chưa thanh toán trong chi phí 2026. Thu nhập tính thuế là 440 + 12 + 6 + 25 = 483; TNDN là 96,6 triệu. Khoản 10 trả tiền mặt năm 2027 làm tăng thu nhập tính thuế của năm 2027; không điều chỉnh vào 2026 và không loại 30 đã chuyển khoản hợp lệ.",
    ),
  ),
  topic(
    "cit-rates-and-revenue-tests",
    p(
      "20%, 15% or 17%? Choose the rate and then test relief",
      "20%, 15% hay 17%? Chọn thuế suất rồi xét miễn, giảm",
    ),
    ps(
      p(
        "**The ordinary rate is 20%.** For established eligible enterprises, Article 10 and Decree 320 Article 11 generally use relevant total revenue from the immediately preceding CIT period: up to and including VND 3 billion for 15%; above 3 billion through and including 50 billion for 17%. Use the qualifying revenue definition, which includes sales, financial revenue and other income from the required return annex, not just house-brand sales. Determine short-period or first-year revenue under Article 11(4). Check the subsidiary and related-enterprise condition and any excluded income, such as capital transfer. The qualifying rate applies to its eligible base, not marginal bands or all income on the return.",
        "**Thuế suất phổ thông là 20%.** Với doanh nghiệp đang hoạt động và đủ điều kiện, Điều 10 của Luật và Điều 11 Nghị định 320 thường căn cứ tổng doanh thu kỳ tính thuế TNDN trước liền kề: đến hết 3 tỷ đồng áp dụng 15%; trên 3 đến hết 50 tỷ đồng áp dụng 17%. Doanh thu xét điều kiện gồm doanh thu bán hàng, cung cấp dịch vụ, doanh thu tài chính và thu nhập khác theo phụ lục quyết toán, không chỉ doanh thu sản phẩm chính. Với kỳ ngắn hoặc doanh nghiệp mới, áp dụng cách xác định tại khoản 4 Điều 11. Kiểm tra điều kiện đối với công ty con, doanh nghiệp liên kết và thu nhập bị loại, chẳng hạn chuyển nhượng vốn. Áp thuế suất cho phần thu nhập đủ điều kiện, không chia thành bậc lũy tiến hay áp cho mọi dòng trên tờ khai.",
      ),
      p(
        "**Exemption and reduction are two other tests.** Decree 141 provides a separate exemption at up to VND 1 billion of defined revenue for qualifying domestic entities. It generally uses the preceding tax period, with its own annualization, new-entity and group conditions. The temporary 30% reduction under Decree 398 instead checks actual revenue in the relevant 2026 or 2027 year, including relevant dependent-unit revenue and the split-entity exclusion. Apply it to remaining CIT after other eligible incentives, before deducting tax prepaid. It is not a 30-point rate reduction or a reduction in taxable income.",
        "**Miễn và giảm là hai phép xét khác.** Nghị định 141 quy định miễn thuế riêng nếu doanh nghiệp, tổ chức trong nước đủ điều kiện và doanh thu theo quy định không quá 1 tỷ đồng. Thường xét kỳ trước, có cách quy đổi kỳ ngắn, quy định cho đơn vị mới và điều kiện về quan hệ liên kết. Giảm 30% theo Nghị định 398 lại căn cứ doanh thu thực tế của năm 2026 hoặc 2027 tương ứng, tính cả doanh thu đơn vị phụ thuộc theo quy định và kiểm tra ngoại lệ chia, tách. Tính giảm trên số TNDN còn phải nộp sau ưu đãi khác, trước khi trừ số đã tạm nộp. Không trừ 30 điểm phần trăm khỏi thuế suất hoặc giảm 30% thu nhập tính thuế.",
      ),
      l.rates,
      l.revenueBands,
      l.exemption,
      l.relief,
    ),
    ps(
      citFigure("rates"),
      p(
        "**2027 change is about the method.** Law 33/2026 amends Article 11 so qualifying enterprises at up to VND 10 billion under the prescribed revenue test can choose the profit-based or turnover-percentage calculation from tax year 2027; check implementation and how long the choice applies. It is not a general increase of the 15% threshold to 10 billion, and it is not the 2026–2027 temporary 30% reduction. The cases here use the profit-based method in 2026.",
        "**Thay đổi từ 2027 là về phương pháp tính.** Luật 33/2026 sửa Điều 11: từ kỳ 2027, doanh nghiệp đủ điều kiện với doanh thu theo quy định không quá 10 tỷ đồng được chọn tính trên thu nhập hoặc theo tỷ lệ trên doanh thu; kiểm tra văn bản hướng dẫn và thời gian áp dụng ổn định phương pháp đã chọn. Đây không phải tăng ngưỡng thuế suất 15% lên 10 tỷ, cũng không phải chính sách giảm 30% trong hai năm 2026–2027. Các bài ở đây tính theo thu nhập kỳ 2026.",
      ),
      l.future,
    ),
    p(
      "A mature independent firm has prior revenue of exactly 3 billion VND and 2026 revenue of exactly 10 billion, both on the relevant tests. On 500 million VND of ordinary taxable income, CIT is 75 before relief and 52.5 after a 22.5 reduction. Another firm with prior revenue of exactly 50 billion is still at 17% for eligible income, even if it cannot claim the temporary reduction.",
      "Doanh nghiệp độc lập đã hoạt động ổn định có doanh thu dùng để xét thuế suất kỳ trước đúng 3 tỷ đồng, doanh thu dùng để xét giảm năm 2026 đúng 10 tỷ. Với 500 triệu đồng thu nhập tính thuế thông thường, TNDN trước giảm là 75, giảm 22,5, còn 52,5. Doanh nghiệp khác có doanh thu kỳ trước đúng 50 tỷ vẫn áp 17% cho phần thu nhập đủ điều kiện, dù có thể không được giảm theo chính sách tạm thời.",
    ),
    p(
      "In 2026 a qualifying mature independent company in Huế has relevant prior revenue of VND 6 billion, actual 2026 revenue of 9.8 billion including its dependent outlet, ordinary taxable income of 600 million and separately computed net capital-transfer income of 100 million. The latter is excluded from 17% and uses the ordinary 20% rate. Assume no other incentive, no split-entity exclusion and 70 million prepaid. Compute the tax after relief and the settlement balance. What changes if actual revenue is 10.2 billion but the two tax bases do not change?",
      "Năm 2026, doanh nghiệp độc lập đã hoạt động ổn định tại Huế có doanh thu kỳ trước dùng để xét thuế suất là 6 tỷ đồng, doanh thu thực tế năm 2026 là 9,8 tỷ đã gồm đơn vị phụ thuộc. Thu nhập tính thuế thông thường là 600 triệu, thu nhập ròng từ chuyển nhượng vốn tính riêng là 100 triệu. Khoản chuyển nhượng vốn không được áp 17%, dùng mức phổ thông 20%. Không có ưu đãi khác, không thuộc ngoại lệ chia tách; đã tạm nộp 70 triệu. Tính thuế sau giảm và số còn nộp. Kết quả thay đổi thế nào nếu doanh thu thực tế 10,2 tỷ nhưng hai khoản thu nhập tính thuế giữ nguyên?",
    ),
    p(
      "Ordinary CIT = 600 × 17% = 102; transfer CIT = 100 × 20% = 20. Both enter the temporary reduction base under Art. 3(2) of Decree 398: 122 × 30% = 36.6. Net CIT is 85.4; less 70 prepaid gives 15.4 million still due. At 10.2 billion there is no reduction. The rates stay unchanged, net CIT is 122 and the settlement balance is 52 million.",
      "TNDN thông thường = 600 × 17% = 102; TNDN chuyển nhượng = 100 × 20% = 20. Cả hai khoản thuế đều được xét giảm theo khoản 2 Điều 3 Nghị định 398: 122 × 30% = 36,6. Thuế sau giảm là 85,4; trừ 70 đã tạm nộp, còn 15,4 triệu. Nếu doanh thu 10,2 tỷ thì không được giảm. Thuế suất không đổi, TNDN sau xét giảm vẫn là 122 và còn nộp 52 triệu.",
    ),
  ),
];
