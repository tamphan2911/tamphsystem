import { panels, topic } from "./lesson";
import { p, taxSources } from "./sources";
import { vatClinicLaw as law, vatFigure } from "./vat-lab";
import { paragraphs as ps, vatRule as r } from "./vat-rules";

export const vatRefundTopics = [
  topic(
    "vat-export-refund-ledger",
    p(
      "Export VAT refunds: Offset, threshold and cap",
      "Hoàn thuế GTGT hàng xuất khẩu: bù trừ, ngưỡng và mức trần",
    ),
    ps(
      p(
        "**Test three distinct things.** Zero rating applies to a supply; deduction applies to an eligible input; refund applies to a statutory route and amount. Check the export type and keep the contract, invoice, customs declaration for ordinary goods and qualifying noncash payment records. Tie each to the same order, shipment and accounting period. Customs clearance alone does not prove the full VAT file. For customs-confirmed exports missing other deduction documents, check Article 28(9) rather than assuming a 10% domestic charge; it specifies the consequences and a distinct treatment for certain processing. For relevant processed mineral exports, use the applicable Annex II to Decree 181 as amended by Decree 421, including the effective-date rules; this is not Decree 174's domestic relief annex.",
        "**Kiểm tra ba việc riêng.** Thuế suất 0% áp cho giao dịch bán ra; khấu trừ áp cho thuế đầu vào đủ điều kiện; hoàn thuế phải đúng diện và đúng số tiền. Xác định hình thức xuất khẩu và đối chiếu hợp đồng, hóa đơn, tờ khai hải quan đối với hàng xuất thông thường và chứng từ thanh toán không dùng tiền mặt. Các chứng từ phải khớp đơn hàng, lô giao và kỳ kê khai. Thông quan chưa thay thế toàn bộ hồ sơ GTGT. Hàng đã được hải quan xác nhận nhưng thiếu chứng từ khấu trừ khác thì xem khoản 9 Điều 28, không mặc định tính 10% như hàng nội địa; khoản này có cách xử lý riêng cho một số trường hợp gia công. Khi xuất sản phẩm khoáng sản đã chế biến thuộc diện liên quan, tra Phụ lục II của Nghị định 181 đã được Nghị định 421 thay thế, kể cả mốc hiệu lực; đây không phải phụ lục giảm thuế nội địa của Nghị định 174.",
      ),
      p(
        "Article 29 excludes goods imported and subsequently exported, directly or through an agent, from the export refund route. It does not exclude imported production materials merely because they came from abroad. Check zero rating and ordinary deduction separately; a refund exclusion alone neither determines the sales rate nor turns a valid input into cash.",
        "Điều 29 loại hàng nhập khẩu rồi xuất khẩu sang nước khác, dù xuất trực tiếp hay ủy thác, khỏi diện hoàn thuế xuất khẩu. Không vì nguyên liệu dùng sản xuất hoặc gia công hàng xuất có nguồn gốc nhập khẩu mà loại khỏi diện hoàn. Vẫn phải xét thuế suất và điều kiện khấu trừ riêng; việc không thuộc diện hoàn không tự quyết định thuế suất đầu ra hay biến thuế đầu vào hợp lệ thành tiền được hoàn.",
      ),
      law.exports,
      p(
        `[67/2026/VBHN-NĐ-BTC, Arts. 28(9), 29](${taxSources.vatDecrees.url}); [Decree 421/2026, Arts. 1–3 and replacement Annex II](${taxSources.vatAppendix.url})`,
        `[67/2026/VBHN-NĐ-BTC, khoản 9 Điều 28, Điều 29](${taxSources.vatDecrees.url}); [Nghị định 421/2026, Điều 1–3 và Phụ lục II thay thế](${taxSources.vatAppendix.url})`,
      ),
    ),
    ps(
      p(
        "**Use the full claim period.** Trace eligible export and domestic inputs separately first. Where that is not possible, multiply eligible common input by export turnover divided by total taxable turnover for the refund period, then add the directly traced export input. The refund period starts with the first period of the continuous unrefunded balance and ends in the claim period. Offset that export credit against actual net domestic VAT payable, not gross domestic output tax. If the balance is below 300 million VND, there is no export refund at that point. If it is at least 300 million, cap the claim at 10% of qualifying export turnover for the refund period. Carry forward an eligible balance above the cap; do not both claim and carry it.",
        "**Tính trên toàn kỳ hoàn thuế.** Trước hết, hạch toán riêng phần đầu vào đủ điều kiện dùng cho xuất khẩu và nội địa. Nếu không tách được phần dùng chung, lấy doanh thu xuất khẩu chia tổng doanh thu chịu thuế trong kỳ hoàn, nhân với thuế đầu vào dùng chung đủ điều kiện, rồi cộng phần xác định dùng riêng cho xuất khẩu. Kỳ hoàn tính từ kỳ đầu tiên còn số thuế chưa khấu trừ hết liên tục và chưa được hoàn đến kỳ đề nghị hoàn. Lấy thuế đầu vào của xuất khẩu bù trừ với GTGT nội địa thực tế còn phải nộp, không bù với toàn bộ thuế đầu ra nội địa. Còn dưới 300 triệu đồng thì chưa được hoàn theo diện này. Còn từ 300 triệu trở lên thì giới hạn số đề nghị hoàn ở 10% doanh thu xuất khẩu đủ điều kiện trong kỳ hoàn. Kết chuyển phần đủ điều kiện vượt trần; không vừa đề nghị hoàn vừa kết chuyển cùng một khoản.",
      ),
      vatFigure("export"),
      law.refunds,
      law.refundFile,
    ),
    p(
      "A manufacturer has eligible export input of 350 million VND and net domestic VAT due of 60 million. Although the export input itself exceeds 300 million, only 290 million remains after offset, so it cannot claim an export refund for this period. If instead 310 million remains and eligible export turnover is 2,400 million, the threshold is met but the claim is capped at 240 million. The other 70 million is carried, not lost. In both examples assume no other bars to a refund.",
      "Doanh nghiệp sản xuất có 350 triệu đồng thuế đầu vào của xuất khẩu đủ điều kiện và 60 triệu GTGT nội địa còn phải nộp. Dù 350 triệu vượt ngưỡng, sau bù trừ chỉ còn 290 triệu nên chưa đề nghị hoàn trong kỳ. Nếu số dư sau bù trừ là 310 triệu và doanh thu xuất khẩu đủ điều kiện 2.400 triệu, doanh nghiệp đạt ngưỡng nhưng chỉ đề nghị hoàn tối đa 240 triệu. Phần còn lại 70 triệu được kết chuyển, không bị mất. Cả hai ví dụ giả định không vướng điều kiện hoàn khác.",
    ),
    p(
      "For a Bình Dương furniture maker's refund period, all figures are in million VND. Qualifying exports are 3,000; domestic sales are 1,500 of qualifying 8% furniture and 500 of excluded 10% steel. Eligible VAT directly traced to exports is 330, directly traced to domestic sales 50, and eligible common VAT 200. There is no opening credit and no other turnover. Find the export share, net domestic VAT, refund and carryforward. Separately, would VAT on finished goods imported and exported unchanged qualify under Article 29?",
      "Kỳ hoàn thuế của doanh nghiệp đồ gỗ Bình Dương có số liệu (triệu đồng): xuất khẩu đủ điều kiện 3.000; bán nội địa đồ gỗ đủ điều kiện 8% giá 1.500 và thép không được giảm, thuế suất 10%, giá 500. Thuế đầu vào đủ điều kiện dùng riêng cho xuất khẩu là 330, riêng cho nội địa là 50 và dùng chung là 200. Không có số dư đầu kỳ hay doanh thu khác. Tính tỷ lệ cho xuất khẩu, GTGT nội địa còn phải nộp, số đề nghị hoàn và số kết chuyển. Ngoài bài tính, hàng thành phẩm nhập rồi xuất nguyên trạng có thuộc diện hoàn theo Điều 29 không?",
    ),
    p(
      "1. Export share is 3,000/5,000 = 60%; export input is 330 + 120 = 450. The domestic share of common input is 80. 2. Domestic output is 120 + 50 = 170; subtract 50 + 80 input to obtain net domestic VAT of 40. 3. After offset, 410 remains, meeting the 300 threshold. The cap is 300, so claim at most 300 and carry 110. 4. Finished goods simply imported and exported are excluded from this refund route; imported materials used in genuine export production are not excluded on that basis.",
      "1. Tỷ lệ xuất khẩu: 3.000/5.000 = 60%; thuế đầu vào xuất khẩu là 330 + 120 = 450. Nội địa nhận 80 thuế dùng chung. 2. Thuế đầu ra nội địa 120 + 50 = 170; trừ đầu vào 50 + 80, còn phải nộp 40. 3. Bù trừ xong còn 410, đạt ngưỡng 300. Trần là 300 nên đề nghị hoàn tối đa 300 và kết chuyển 110. 4. Hàng thành phẩm chỉ nhập rồi xuất không thuộc diện hoàn này; nguyên liệu nhập để thực sự sản xuất hàng xuất không bị loại chỉ vì được nhập khẩu.",
    ),
  ),
  topic(
    "vat-investment-and-five-percent-refunds",
    p(
      "Investment and 5% production refunds",
      "Hoàn thuế cho dự án đầu tư và hoạt động sản xuất, dịch vụ 5%",
    ),
    ps(
      p(
        "**A persistent balance has more than one possible cause.** A new or expansion project can accumulate input VAT before it has any operating sales; a producer that sells at 5% can have less output VAT than the VAT on its materials and running costs. The law treats these as separate refund routes. A company's negative return is not itself a route. Use the deduction method, keep the books and evidence, verify the bank account under its tax identifier and identify which balance belongs to each route. The same tax must not be claimed twice.",
        "**Có nhiều nguyên nhân khiến số thuế chưa khấu trừ hết tích lũy qua các kỳ.** Dự án mới hoặc mở rộng có thể phát sinh thuế đầu vào trước khi bán được hàng; cơ sở sản xuất bán hàng chịu 5% có thể có thuế đầu ra thấp hơn thuế đầu vào của nguyên liệu và chi phí vận hành. Đây là hai diện hoàn khác nhau. Tờ khai còn số thuế được khấu trừ không tự tạo quyền hoàn. Kiểm tra phương pháp khấu trừ, sổ sách và chứng từ, tài khoản ngân hàng theo mã số thuế và phần số dư thuộc từng diện. Không dùng cùng một khoản thuế để đề nghị hoàn hai lần.",
      ),
      p(
        "**Investment, Article 30.** For the ordinary new or expansion project here, the project must form fixed assets. Separate eligible inputs from the investment stage, offset VAT payable from current operations, then test the 300 million threshold on the remainder. Check blockers including insufficient registered capital at filing and applicable business licensing. If the project or stage is already complete and there is an unclaimed eligible investment balance, file within one year of completion. For this rule, use the first qualifying project revenue, excluding trial runs, finance income and sales of project materials.",
        "**Dự án đầu tư, Điều 30.** Với dự án mới hoặc mở rộng thông thường trong bài, dự án phải hình thành tài sản cố định. Hạch toán riêng đầu vào đủ điều kiện của giai đoạn đầu tư, bù trừ với GTGT phải nộp của hoạt động đang thực hiện, rồi so số còn lại với ngưỡng 300 triệu. Kiểm tra các trường hợp bị loại, chẳng hạn chưa góp đủ vốn điều lệ đăng ký tại thời điểm nộp hồ sơ hoặc chưa đủ điều kiện kinh doanh. Nếu dự án, hạng mục hoặc giai đoạn đã hoàn thành mà còn đầu vào đủ điều kiện chưa đề nghị hoàn, nộp hồ sơ trong một năm từ ngày hoàn thành. Mốc này căn cứ vào ngày phát sinh doanh thu của dự án, không lấy doanh thu chạy thử, thu nhập tài chính hay tiền thanh lý nguyên vật liệu dự án.",
      ),
      p(
        "**5% production and services, Article 31.** For an entity producing or providing only qualifying 5% output, test whether at least 300 million remains after 12 consecutive months or four consecutive quarters. Trading goods at 5% alone is not this route. If multiple rates are involved, directly trace 5% production or service inputs first. Allocate the eligible common input that cannot be traced by the qualifying 5% activity's share of total taxable turnover for the refund period; trading-only 5% sales do not enter the numerator. Offset applicable VAT payable and test the 300 million remainder. Neither route uses the export turnover cap.",
        "**Sản xuất, cung cấp dịch vụ chịu 5%, Điều 31.** Nếu cơ sở chỉ sản xuất hàng hoặc cung cấp dịch vụ thuộc mức 5%, kiểm tra còn ít nhất 300 triệu thuế đầu vào chưa khấu trừ hết sau 12 tháng hoặc bốn quý liên tục hay không. Chỉ mua về bán lại hàng 5% không thuộc diện này. Khi có nhiều mức thuế, trước hết tách riêng đầu vào dùng cho sản xuất hoặc dịch vụ chịu 5%. Phần dùng chung không tách được thì phân bổ theo tỷ trọng doanh thu của hoạt động đủ điều kiện 5% trong tổng doanh thu chịu thuế của kỳ hoàn; doanh thu chỉ mua đi bán lại hàng 5% không vào tử số. Bù trừ phần thuế còn phải nộp theo quy định rồi mới so với ngưỡng 300 triệu. Hai diện này không áp trần tính theo doanh thu xuất khẩu.",
      ),
      law.refunds,
    ),
    ps(
      vatFigure("routes"),
      p(
        "**Prepare a route-specific reconciliation.** Match the total requested to the return and opening balance. For investment, tie each invoice to the project and keep records of contributed capital and the date of first qualifying revenue. For 5% production or services, keep proof of the activity, rate, turnover allocation and the continuous balance. Keep the claim distinct from credits carried forward. The authority classifies a filed dossier under the tax administration rules; meeting a calculation threshold does not replace documentary review.",
        "**Lập bảng đối chiếu theo từng diện hoàn.** Đối chiếu số đề nghị hoàn với tờ khai và số dư đầu kỳ. Với dự án, đối chiếu từng hóa đơn với dự án và lưu chứng từ góp vốn, chứng từ xác định ngày có doanh thu đầu tiên đủ điều kiện. Với sản xuất, cung cấp dịch vụ chịu 5%, giữ hồ sơ chứng minh hoạt động, thuế suất, cách phân bổ doanh thu và số dư liên tục. Theo dõi riêng phần đề nghị hoàn và phần kết chuyển. Cơ quan thuế phân loại hồ sơ theo quy định quản lý thuế; đạt ngưỡng tính toán không thay cho việc kiểm tra chứng từ.",
      ),
      law.refundFile,
    ),
    p(
      "A Đồng Nai plant records 520 million VND of eligible new-project VAT and 190 million VAT payable from its current operations. It has sufficient capital, keeps separate project records and meets other conditions. The balance after offset is 330 million; it can qualify under Article 30 even though it has no export turnover. If that same stage completed when it first earned qualifying sales on 1 October 2026, do not start the filing clock from a trial-run receipt in August.",
      "Nhà máy ở Đồng Nai có 520 triệu đồng GTGT đủ điều kiện của dự án mới và 190 triệu GTGT phải nộp từ hoạt động hiện có. Nhà máy đã góp đủ vốn, hạch toán riêng dự án và đáp ứng các điều kiện khác. Sau bù trừ còn 330 triệu; có thể thuộc Điều 30 dù không có doanh thu xuất khẩu. Nếu giai đoạn đó hoàn thành khi phát sinh doanh thu đủ điều kiện ngày 01/10/2026, không tính thời hạn nộp hồ sơ từ khoản thu chạy thử trong tháng 8.",
    ),
    p(
      "Consider three independent cases (million VND). A licensed fertilizer manufacturer making only eligible 5% sales has a continuous uncredited balance of 320 after four consecutive quarters. A fertilizer wholesaler that makes no product has the same uncredited balance. A new project forming fixed assets has 420 eligible input VAT; other operations have net tax payable of 130. Decide which claim can proceed, then check how the project answer changes if net payable is 110, or if the company has not contributed its registered capital in full at filing. Assume other conditions are met.",
      "Xét ba trường hợp độc lập (triệu đồng). Cơ sở chỉ sản xuất phân bón thuộc mức 5% có số thuế chưa khấu trừ hết 320 sau bốn quý liên tục. Nhà bán buôn phân bón không sản xuất có cùng số dư. Dự án mới hình thành tài sản cố định có 420 thuế đầu vào đủ điều kiện; hoạt động đang thực hiện còn phải nộp 130. Xác định trường hợp nào có thể đề nghị hoàn. Kết luận về dự án thay đổi thế nào nếu số phải nộp chỉ còn 110, hoặc nếu doanh nghiệp chưa góp đủ vốn điều lệ đã đăng ký khi nộp hồ sơ? Giả định đã đáp ứng các điều kiện khác.",
    ),
    p(
      "The producer meets the four-quarter and 300 million tests; 320 can qualify under Article 31. The wholesaler has no qualifying production or service activity for that route. With 130 of tax payable the project has 420 − 130 = 290, below the threshold. With 110 it has 310 and can qualify if other conditions hold. Insufficient registered capital at filing blocks the project refund even at 310; carry the valid outstanding credit forward under Article 30(3) rather than count it as a refund.",
      "Cơ sở sản xuất đạt điều kiện bốn quý liên tục và ngưỡng 300; số 320 có thể thuộc diện Điều 31. Nhà bán buôn không có hoạt động sản xuất hoặc cung cấp dịch vụ đáp ứng diện này. Khi số phải nộp là 130, dự án còn 420 − 130 = 290, chưa đạt ngưỡng. Nếu còn phải nộp 110, dự án còn 310 và có thể hoàn nếu đủ điều kiện khác. Chưa góp đủ vốn điều lệ khi nộp hồ sơ thì dù còn 310 cũng không được hoàn; kết chuyển phần còn được khấu trừ theo khoản 3 Điều 30.",
    ),
  ),
  topic(
    "vat-return-reconciliation",
    p(
      "Capstone: Reconcile a mixed VAT return",
      "Bài tổng hợp: đối chiếu tờ khai GTGT có nhiều loại doanh thu",
    ),
    ps(
      p(
        "**A VAT close starts with two registers.** In the sales register, tie each output line to the supply date, tax base, rate evidence and any invoice amendment. In the purchase register, match each proposed input deduction to its evidence and use. Input eligibility is a control before allocation. Then allocate valid shared VAT between taxable and non-taxable use. If an export claim is being tested, further split the taxable portion into domestic and export buckets. Use the turnover basis for the relevant period in each step; in this one-period exercise there are no previous credits or prior-period balances.",
        "**Bắt đầu khóa sổ GTGT từ hai bảng kê.** Trên bảng bán ra, đối chiếu từng dòng với ngày giao dịch, giá tính thuế, căn cứ áp thuế suất và chứng từ sửa sai nếu có. Trên bảng mua vào, đối chiếu từng khoản đề nghị khấu trừ với chứng từ và mục đích sử dụng. Kiểm tra điều kiện đầu vào trước khi phân bổ. Sau đó chia phần hợp lệ dùng chung giữa hoạt động chịu thuế và không chịu thuế. Nếu xét hoàn xuất khẩu, tiếp tục chia phần chịu thuế thành phần nội địa và xuất khẩu. Dùng doanh thu đúng kỳ cho từng bước; bài này chỉ có một kỳ, không có số được khấu trừ từ kỳ trước.",
      ),
      r.allocation,
      law.refunds,
    ),
    ps(
      vatFigure("close"),
      p(
        "Your final control is a balance check: eligible input equals the amount used to offset output plus any remaining credit, assuming no other adjustments. An above-zero credit is then classified as claimable only if it meets a statutory route. If the case is below the threshold, leave the balance as a credit: do not change the rate, invent more inputs or book a refund receivable to make the schedule balance.",
        "Bước kiểm tra cuối là đối chiếu số dư: nếu không có điều chỉnh khác, tổng đầu vào được khấu trừ bằng số dùng bù thuế đầu ra cộng số còn lại. Chỉ chuyển phần còn lại sang đề nghị hoàn nếu đáp ứng đúng diện hoàn theo luật. Ca dưới ngưỡng thì giữ số còn lại để khấu trừ tiếp: không đổi thuế suất, thêm đầu vào không có căn cứ hay ghi khoản phải thu hoàn thuế để làm cho bảng cân.",
      ),
    ),
    p(
      "A separate example: with 35 million VND of output, eligible traced domestic input of 25 and eligible export input of 50, offset domestic net VAT of 10 against export credit; 40 remains. The overall check gives the same answer: 75 of credit less 35 of output. The 40 is below the export threshold. If the export documents were invalid, first revisit the 50 input instead of relying on the balance check alone.",
      "Ví dụ riêng: có 35 triệu đồng thuế đầu ra, 25 triệu đầu vào nội địa đủ điều kiện và 50 triệu đầu vào xuất khẩu đủ điều kiện. Dùng 10 triệu GTGT nội địa còn phải nộp để bù trừ với phần xuất khẩu, còn 40 triệu. Kiểm tra theo tổng cũng ra cùng kết quả: 75 đầu vào trừ 35 đầu ra. Số 40 chưa đạt ngưỡng hoàn. Nếu hồ sơ xuất khẩu không hợp lệ, phải xem lại khoản đầu vào 50 trước, không chỉ dựa vào việc bảng đã cân.",
    ),
    ps(
      p(
        "Close December 2026 for a fictional enterprise in Hải Phòng. All figures are million VND before VAT unless stated. Sales are separately tracked and other than the steel invoice are correct. The error is discovered before the December return is filed. Buyers and suppliers are businesses and the issuer uses the deduction method. There were no opening credits. Prepare the rate and output register, the invoice action, the input allocation, and a decision on VAT due, refund and carryforward.",
        "Khóa sổ tháng 12/2026 cho doanh nghiệp giả định ở Hải Phòng. Đơn vị: triệu đồng, giá chưa GTGT trừ khi ghi khác. Doanh thu hạch toán riêng; các hóa đơn đều đúng trừ hóa đơn thép. Phát hiện lỗi trước khi nộp tờ khai tháng 12. Các bên mua và bán đều là doanh nghiệp, bên lập hóa đơn dùng phương pháp khấu trừ. Không có số dư đầu kỳ. Hãy lập bảng thuế suất và thuế đầu ra, nêu cách xử lý hóa đơn, phân bổ đầu vào và kết luận số phải nộp, số đề nghị hoàn, số kết chuyển.",
      ),
      panels(
        [
          p("Sales evidence", "Dữ liệu bán ra"),
          p("Revenue", "Doanh thu"),
          p("Purchase evidence", "Dữ liệu mua vào"),
          p("Input VAT", "GTGT đầu vào"),
        ],
        [
          [
            p("Qualifying fertilizer", "Phân bón đủ điều kiện"),
            p("200", "200"),
            p(
              "Valid domestic-only VAT",
              "Hợp lệ, dùng riêng cho bán nội địa chịu thuế",
            ),
            p("20", "20"),
          ],
          [
            p("Eligible desks", "Bàn gỗ đủ điều kiện giảm"),
            p("250", "250"),
            p("Valid export-only VAT", "Hợp lệ, dùng riêng cho xuất khẩu"),
            p("120", "120"),
          ],
          [
            p(
              "Listed steel invoiced at 8%",
              "Thép thuộc danh mục loại trừ đã ghi 8%",
            ),
            p("150", "150"),
            p(
              "Valid shared VAT, no separate tracking",
              "Hợp lệ, dùng chung và không tách riêng được",
            ),
            p("36", "36"),
          ],
          [
            p("Qualifying exports", "Xuất khẩu đủ điều kiện"),
            p("900", "900"),
            p("Teaching-only materials", "Vật tư chỉ dùng cho dạy học"),
            p("4", "4"),
          ],
          [
            p("Qualifying teaching", "Dạy học không chịu thuế"),
            p("300", "300"),
            p(
              "Two cash items: same supplier/date, 6.6 gross",
              "Hai hóa đơn tiền mặt: cùng bên bán/cùng ngày, tổng thanh toán 6,6",
            ),
            p("0.6", "0,6"),
          ],
        ],
      ),
    ),
    ps(
      p(
        "**1. Output and invoice.** Fertilizer 200 × 5% = 10; desks 250 × 8% = 20; listed steel 150 × 10% = 15; exports at 0% = 0. Teaching is non-taxable. Correct output is 45. The steel showed 12 VAT; record the B2B written agreement and if adjusting, increase VAT by 3, referencing the original. Include the corrected total in the first December filing; there is no earlier December return to supplement.",
        "**1. Thuế đầu ra và hóa đơn.** Phân bón 200 × 5% = 10; bàn gỗ 250 × 8% = 20; thép thuộc danh mục 150 × 10% = 15; xuất khẩu 0% nên thuế bằng 0. Dạy học không chịu thuế. Tổng đúng là 45. Hóa đơn thép đã ghi 12; hai bên lập văn bản thỏa thuận và nếu chọn điều chỉnh thì tăng thuế 3, dẫn chiếu hóa đơn gốc. Dùng số đúng trên tờ khai tháng 12 lần đầu, không có tờ khai tháng 12 đã nộp để bổ sung.",
      ),
      p(
        "**2. Credit.** Disallow the 4 from teaching and the 0.6 from same-day cash purchases. Taxable share = 1,500/1,800, so 30 of shared input is deductible and 6 is not. For exports, use 900/1,500 on the 30 eligible share: 18 goes to export and 12 to the taxable domestic bucket. Total export input is 138; total domestic input is 32; total deductible input is 170.",
        "**2. Khấu trừ.** Loại 4 dùng riêng cho dạy học và 0,6 từ mua tiền mặt cùng ngày. Tỷ lệ chịu thuế bằng 1.500/1.800 nên được khấu trừ 30 trong số 36 dùng chung, còn 6 không được khấu trừ. Phân bổ phần 30 đủ điều kiện theo tỷ lệ xuất khẩu 900/1.500: xuất khẩu nhận 18, nội địa chịu thuế nhận 12. Thuế đầu vào xuất khẩu là 138, nội địa là 32, tổng được khấu trừ 170.",
      ),
      p(
        "**3. Close.** Domestic net due before offset is 45 − 32 = 13; offset it against 138, leaving 125. The cross-check is 170 − 45 = 125. No tax remains payable, and no export refund can be claimed: 125 is below 300, so carry it forward. There is no need to test the 10% cap when the threshold fails.",
        "**3. Chốt số.** GTGT nội địa còn phải nộp trước bù trừ là 45 − 32 = 13; lấy 138 bù số này, còn 125. Kiểm tra theo tổng: 170 − 45 = 125. Sau bù trừ không còn thuế phải nộp, nhưng 125 dưới ngưỡng 300 nên chưa đề nghị hoàn theo diện xuất khẩu; kết chuyển 125. Không cần xét trần 10% khi chưa đạt ngưỡng.",
      ),
    ),
  ),
];
