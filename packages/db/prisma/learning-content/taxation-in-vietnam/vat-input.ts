import { panels, topic } from "./lesson";
import { p } from "./sources";
import { paragraphs, vatRule as r } from "./vat-rules";

export const vatInput = topic(
  "input-credit",
  p(
    "Input VAT deduction: use, evidence and timing",
    "Khấu trừ thuế GTGT đầu vào: mục đích sử dụng, chứng từ và kỳ kê khai",
  ),
  paragraphs(
    p(
      "Input VAT is the tax paid or charged on purchases. Deductible input VAT is the part that can offset output VAT under the credit method. These are not interchangeable: a purchase can be real, recorded in the ledger and supported by a VAT invoice but still fail the use or payment test. Ask three questions, in order: What does the business use the purchase for? Which original document supports the tax? Does the payment meet the evidence rule in the relevant period?",
      "Thuế GTGT đầu vào là số thuế phát sinh khi mua hàng hóa, dịch vụ. Thuế đầu vào được khấu trừ là phần đủ điều kiện để trừ vào thuế đầu ra theo phương pháp khấu trừ. Hai số này có thể khác nhau: giao dịch có thật, đã ghi sổ và có hóa đơn GTGT nhưng vẫn không đủ điều kiện về mục đích sử dụng hoặc thanh toán. Kiểm tra lần lượt: khoản mua phục vụ hoạt động nào, chứng từ gốc nào thể hiện số thuế, và hồ sơ thanh toán có đáp ứng quy định ở kỳ đang xét hay không?",
    ),
    p(
      "For use, trace inputs first. Keep purchases for taxable activity (including qualifying 0% exports) separate from purchases solely for non-taxable activity. For genuine shared inputs, separate the deductible portion if the records allow it. Only when separate accounting is not possible, multiply common input VAT that otherwise qualifies by the ratio of taxable sales revenue to total sales revenue for the tax period. Do not apply the ratio to inputs already traced to one activity. The implementing decree defines which other revenues go into the numerator or denominator; our example has only two revenue streams.",
      "Về mục đích sử dụng, trước hết xác định đầu vào dùng cho hoạt động nào. Tách khoản mua dùng riêng cho hoạt động chịu thuế (kể cả xuất khẩu đủ điều kiện 0%) khỏi khoản dùng riêng cho hoạt động không chịu thuế. Với đầu vào dùng chung, ưu tiên hạch toán riêng phần được khấu trừ nếu hồ sơ cho phép. Chỉ khi không hạch toán riêng được mới lấy thuế đầu vào dùng chung đã đáp ứng các điều kiện khác nhân với tỷ lệ doanh thu chịu thuế trên tổng doanh thu bán ra trong kỳ. Không áp tỷ lệ này cho khoản đã xác định dùng riêng. Nghị định quy định các khoản doanh thu khác được đưa vào tử số hoặc mẫu số; ví dụ bên dưới chỉ có hai nguồn doanh thu.",
    ),
    r.input,
    r.allocation,
  ),
  paragraphs(
    panels(
      [
        p("Check", "Bước kiểm tra"),
        p("Evidence to look for", "Chứng từ và cách đối chiếu"),
      ],
      [
        [
          p("1. Tax document", "1. Chứng từ về thuế"),
          p(
            "For domestic purchases, find the valid VAT invoice and verify the seller, buyer, amount and any adjustment against the invoice record. For imports or VAT paid on behalf of a foreign party, use the applicable tax payment evidence. An order or a bank receipt alone does not establish input VAT.",
            "Với mua trong nước, đối chiếu hóa đơn GTGT hợp lệ, thông tin bên bán, bên mua, tiền thuế và hóa đơn điều chỉnh nếu có. Với hàng nhập khẩu hoặc thuế nộp thay phía nước ngoài, dùng chứng từ nộp thuế tương ứng. Đơn đặt hàng hoặc biên lai ngân hàng không thay thế được chứng từ về thuế.",
          ),
        ],
        [
          p("2. Payment threshold", "2. Ngưỡng thanh toán"),
          p(
            "Ordinary purchases of at least VND 5 million including VAT need qualifying non-cash payment evidence. Compare the gross total with the threshold, not the base or the VAT itself. A buyer depositing cash into the seller's bank account is not qualifying evidence.",
            "Khoản mua thông thường từ 5 triệu đồng trở lên, tính cả GTGT, phải có chứng từ thanh toán không dùng tiền mặt hợp lệ. So ngưỡng với tổng thanh toán, không so với giá chưa thuế hay tiền thuế. Bên mua nộp tiền mặt vào tài khoản bên bán không đáp ứng điều kiện này.",
          ),
        ],
        [
          p("3. Same supplier, same day", "3. Cùng người bán, cùng ngày"),
          p(
            "Group purchases below the threshold by supplier tax identity and purchase date. When the group reaches VND 5 million including VAT, the non-cash condition applies. One isolated purchase below the threshold can qualify without non-cash evidence if the other conditions are met.",
            "Với khoản mua dưới ngưỡng, gom theo mã số thuế của bên bán và ngày mua. Nếu tổng nhóm đạt 5 triệu đồng tính cả GTGT, phải đáp ứng điều kiện thanh toán không dùng tiền mặt. Khoản mua riêng lẻ dưới ngưỡng vẫn có thể khấu trừ dù trả tiền mặt nếu đủ các điều kiện còn lại.",
          ),
        ],
      ],
    ),
    r.evidence,
    p(
      "For documented deferred or installment purchases, a missing bank record does not always mean “wait to claim.” Before the contractual due date, eligible input VAT may be claimed with the written contract and VAT invoice. If the required evidence is still missing at the due date, reduce the amount for the unsupported portion in the period the payment obligation falls due. If qualifying evidence is obtained later, claim the supported portion in the period with that evidence. A separate provision covers purchases made by authorized employees: check the internal authorization, the employee's non-cash payment and the employer's non-cash reimbursement.",
      "Với mua trả chậm hoặc trả góp có hồ sơ, chưa có chứng từ chuyển khoản không có nghĩa là luôn phải chờ mới được khấu trừ. Khi chưa đến hạn thanh toán, có thể khấu trừ nếu có hợp đồng bằng văn bản, hóa đơn GTGT và đủ các điều kiện khác. Đến hạn theo hợp đồng hoặc phụ lục mà vẫn thiếu chứng từ thanh toán không dùng tiền mặt, kê khai giảm số thuế tương ứng với phần chưa đủ chứng từ trong kỳ đến hạn. Nếu sau đó có chứng từ thanh toán hợp lệ thì kê khai khấu trừ phần tương ứng trong kỳ có chứng từ. Trường hợp người lao động được ủy quyền mua hộ có quy định riêng: kiểm tra quy chế hoặc hồ sơ ủy quyền, việc người lao động thanh toán không dùng tiền mặt và việc đơn vị hoàn trả cũng bằng hình thức không dùng tiền mặt.",
    ),
    r.deferred,
    r.employee,
    p(
      "Net VAT equals output VAT less eligible input VAT, before any carry-in from earlier periods. Where eligible input exceeds output, an unused credit normally carries forward. That is not the same as a refund; a business must separately meet a refund ground and its conditions.",
      "Số thuế xác định trong kỳ bằng thuế đầu ra trừ thuế đầu vào được khấu trừ, chưa tính số chuyển sang từ kỳ trước. Nếu đầu vào được khấu trừ lớn hơn đầu ra, phần chưa khấu trừ hết thường được chuyển sang kỳ tiếp theo. Chuyển kỳ không phải nhận tiền hoàn; muốn hoàn thuế phải thuộc trường hợp được hoàn và đáp ứng các điều kiện riêng.",
    ),
    r.refund,
  ),
  paragraphs(
    p(
      "### Cần Thơ training provider: separate direct costs before allocating common costs",
      "### Cơ sở đào tạo ở Cần Thơ: tách chi phí dùng riêng trước khi phân bổ",
    ),
    p(
      "A credit-method entity earns 120 million VND in qualifying vocational tuition (non-taxable) and 80 million VND before VAT from taxable commercial premises rental in December 2026. It has no other revenue. The inputs below all have valid VAT invoices and valid bank payments. It cannot separately account for the share of central office costs borne by the two activities. Amounts of VAT are in million VND.",
      "Tháng 12/2026, một đơn vị áp dụng phương pháp khấu trừ có 120 triệu đồng học phí dạy nghề đủ điều kiện không chịu thuế và 80 triệu đồng doanh thu chưa GTGT từ cho thuê mặt bằng thương mại chịu thuế. Không có nguồn doanh thu khác. Các khoản mua dưới đây đều có hóa đơn hợp lệ và chứng từ chuyển khoản. Đơn vị không hạch toán riêng được phần chi phí văn phòng chung của từng hoạt động. Đơn vị tiền thuế: triệu đồng.",
    ),
    panels(
      [
        p("Use of purchase", "Mục đích sử dụng"),
        p("Input VAT", "Thuế đầu vào"),
        p("Deductible", "Được khấu trừ"),
      ],
      [
        [
          p(
            "Repairs solely for rented premises",
            "Sửa chữa riêng khu cho thuê",
          ),
          p("2.00", "2,00"),
          p("2.00", "2,00"),
        ],
        [
          p(
            "Equipment solely for classrooms",
            "Thiết bị dùng riêng cho lớp học",
          ),
          p("1.20", "1,20"),
          p("0.00", "0,00"),
        ],
        [
          p("Shared office costs", "Chi phí văn phòng dùng chung"),
          p("3.00", "3,00"),
          p("3 × 80 ÷ 200 = 1.20", "3 × 80 ÷ 200 = 1,20"),
        ],
        [p("Total", "Cộng"), p("6.20", "6,20"), p("3.20", "3,20")],
      ],
    ),
    p(
      "The 40% ratio applies only to the shared pool. Applying it to all 6.20 million would lose part of the credit from the rental repairs and allocate a credit to classroom equipment that has no taxable use.",
      "Tỷ lệ 40% chỉ áp dụng cho phần dùng chung. Nếu nhân cả 6,20 triệu với 40%, đơn vị vừa bỏ mất một phần thuế được khấu trừ của chi phí sửa khu cho thuê, vừa tính khấu trừ cho thiết bị không phục vụ hoạt động chịu thuế.",
    ),
    r.teaching,
    r.input,
    r.allocation,
  ),
  paragraphs(
    p(
      "**A. Separate, then allocate.** Keep the three input VAT amounts above. In a new scenario taxable rental rises to 100 million and vocational tuition falls to 100 million. What amount is deductible, and which column changes if an invoice for shared costs cannot be substantiated?",
      "**A. Tách rồi mới phân bổ.** Giữ ba khoản thuế đầu vào trong bảng. Giả sử doanh thu cho thuê chịu thuế tăng lên 100 triệu, học phí dạy nghề giảm còn 100 triệu. Số thuế được khấu trừ là bao nhiêu? Nếu một hóa đơn của chi phí dùng chung không có căn cứ hợp lệ, phải thay đổi phần nào trước khi phân bổ?",
    ),
    p(
      "**B. Follow the due date.** A monthly filer buys equipment used only for taxable sales, with a valid invoice dated 7 November 2026. Gross price is 22 million VND including 2 million VAT. The written agreement requires full payment on 5 December. The buyer misses the deadline but pays in full by a qualifying transfer on 10 January 2027. Assume the deduction rule is unchanged over the three periods. If the business claims at the first permitted point, trace what it records in November, December and January.",
      "**B. Theo dõi hạn thanh toán.** Doanh nghiệp khai thuế theo tháng mua thiết bị chỉ dùng cho hoạt động chịu thuế, có hóa đơn hợp lệ ngày 07/11/2026. Tổng giá 22 triệu, gồm 2 triệu GTGT. Hợp đồng bằng văn bản quy định trả toàn bộ ngày 05/12. Đến hạn chưa trả; ngày 10/01/2027 doanh nghiệp chuyển khoản hợp lệ đủ tiền. Giả sử quy định khấu trừ không đổi trong ba kỳ này. Nếu khấu trừ ngay khi đủ điều kiện, doanh nghiệp ghi nhận thế nào trong tháng 11, tháng 12 và tháng 1?",
    ),
  ),
  paragraphs(
    p(
      "**A.** 100 ÷ (100 + 100) = 50%. Deduct 2.00 million directly for rental, nothing directly for classrooms, and 3.00 × 50% = 1.50 million for shared costs: total 3.50 million. Remove VAT on the unsupported invoice from the otherwise eligible shared input pool before applying 50%; it does not change the revenue ratio.",
      "**A.** 100 ÷ (100 + 100) = 50%. Khấu trừ 2 triệu dùng riêng cho khu cho thuê, không khấu trừ khoản dùng riêng cho lớp học, và khấu trừ 3 × 50% = 1,50 triệu chi phí dùng chung. Tổng 3,50 triệu. Loại phần thuế trên hóa đơn thiếu căn cứ khỏi nhóm thuế đầu vào dùng chung đủ điều kiện trước khi nhân 50%; tỷ lệ doanh thu không đổi.",
    ),
    r.input,
    r.allocation,
    p(
      "**B.** November: claim 2 million because payment is not yet due and the invoice and written contract support the purchase. December: reduce input VAT by 2 million because the contractual due date falls in December without qualifying evidence. January: claim 2 million in the period with the qualifying bank transfer. Across the three periods report a net 2 million once, not a permanent denial or a double credit.",
      "**B.** Tháng 11 khấu trừ 2 triệu vì chưa đến hạn, đã có hóa đơn và hợp đồng bằng văn bản. Tháng 12 điều chỉnh giảm 2 triệu vì đến hạn theo hợp đồng mà chưa có chứng từ thanh toán hợp lệ. Tháng 1 khấu trừ lại 2 triệu trong kỳ có chứng từ chuyển khoản. Cộng cả ba kỳ, thuế được khấu trừ là 2 triệu; không mất quyền vĩnh viễn và cũng không trừ hai lần.",
    ),
    r.deferred,
  ),
);
