import { t } from "./model";
import type { PracticeRevision } from "./practice-revision";

export const lendingClarity: readonly PracticeRevision[] = [
  {
    key: "allocate-a-partial-installment-without-closing-it",
    before: t(
      "A loan opens with principal of 28. The installment contains 0.3 fee, 0.7 interest and 4 principal. Cash of 2.5 clears today. Calculate the outstanding principal and the remaining amount due.",
      "Dư nợ đầu kỳ là 28. Kỳ này gồm 0,3 tiền phí, 0,7 tiền lãi và 4 tiền gốc. Hôm nay thực thu 2,5. Tính dư nợ gốc và khoản đến hạn còn thiếu.",
    ),
    after: t(
      "The loan starts the day with 28 million VND of principal outstanding. Today's installment is 5 million: 0.3 in fees, 0.7 in interest and 4 in principal. The borrower pays only 2.5 million. Apply it to fees first, then interest, then principal. Report the new outstanding principal and, separately, the unpaid part of today's installment.",
      "Đầu ngày, khoản vay còn 28 triệu đồng tiền gốc. Kỳ hôm nay phải trả 5 triệu, gồm 0,3 triệu phí, 0,7 triệu lãi và 4 triệu gốc. Bên vay chỉ trả 2,5 triệu. Phân bổ theo thứ tự: phí, lãi rồi mới đến gốc. Tính riêng dư nợ gốc còn lại và phần chưa trả của kỳ hôm nay.",
    ),
  },
  {
    key: "reconcile-an-early-payoff-quote-to-actual-receipts",
    before: t(
      "At another due date, unpaid principal is 30, interest due now is 0.3, and future interest under the original schedule totals 0.9. The agreement adds 0.2 for a payoff today. What clears today, and what is the nominal difference versus staying on schedule?",
      "Ở một ngày đến hạn khác, còn 30 gốc, 0,3 lãi đến hạn và 0,9 lãi sẽ trả trong các kỳ sau nếu giữ lịch. Tất toán hôm nay thêm phí 0,2. Hôm nay thu bao nhiêu và chênh lệch danh nghĩa với giữ lịch là bao nhiêu?",
    ),
    after: t(
      "All amounts are in millions of VND. The loan has 30 of principal outstanding and 0.3 of interest due today. Keeping the schedule adds 0.9 of future interest. A full payoff today instead adds a 0.2 fee and no future interest. Calculate what the lender receives if the payoff is made in full today. Compare it with the total the lender would receive on schedule, without discounting the payments.",
      "Đơn vị: triệu đồng. Khoản vay còn 30 tiền gốc và 0,3 tiền lãi đến hạn hôm nay. Nếu giữ lịch, các kỳ sau phát sinh thêm 0,9 tiền lãi. Nếu tất toán hôm nay, phải trả thêm phí 0,2 nhưng không còn lãi các kỳ sau. Tính số bên cho vay nhận nếu bên vay trả đủ để tất toán hôm nay. So với tổng số sẽ thu nếu giữ lịch, chưa quy đổi theo giá trị thời gian của tiền.",
    ),
  },
  {
    key: "distinguish-interest-waiver-from-capitalized-deferral",
    before: t(
      "Repeat with principal 80 and monthly interest 1.5%. No payment in month 1. Compute the final payment with a waiver, a separate accrued amount, and capitalization. Suppose cash available at the final date is 82.4: which fit exactly or better?",
      "Tính lại với gốc 80 và lãi suất 1,5% mỗi tháng. Tháng 1 không trả. Tính tiền tất toán khi miễn lãi tháng 1, ghi lãi riêng để trả sau và nhập lãi vào gốc. Nếu đến hạn có 82,4 thì phương án nào đủ trả?",
    ),
    after: t(
      "Borrow 80 million VND at 1.5% per month. Nothing is paid in month 1; the loan is fully due at the end of month 2. Compare three treatments of month-1 interest: waive it, keep it due separately without charging interest on it, or add it to the balance on which month-2 interest is charged. If only 82.4 million VND is available at the due date, calculate which options leave a surplus, fit exactly, or fall short. Do not round until the end.",
      "Vay 80 triệu đồng với lãi suất 1,5% mỗi tháng. Tháng 1 chưa trả khoản nào; cuối tháng 2 phải tất toán. So ba cách xử lý lãi tháng 1: miễn khoản lãi đó, giữ riêng để trả cuối kỳ nhưng không tính lãi trên khoản lãi ấy, hoặc nhập vào dư nợ dùng để tính lãi tháng 2. Nếu đến hạn chỉ có 82,4 triệu đồng, phương án nào còn dư, vừa đủ hoặc thiếu tiền? Chỉ làm tròn sau khi tính xong.",
    ),
  },
  {
    key: "measure-default-with-comparable-loan-age-and-weights",
    before: t(
      "B reaches six months with 4 total defaults, representing 120 million in original principal. Compare both groups' two six-month shares and explain why they disagree on ordering.",
      "B đủ sáu tháng với tổng 4 khoản vỡ nợ, gốc ban đầu 120 triệu. So hai tỷ lệ sáu tháng của mỗi nhóm và giải thích vì sao hai chỉ tiêu xếp thứ tự khác nhau.",
    ),
    after: t(
      "Now follow group B for the same six months as group A. By that point B has four defaults, and those four loans originally totaled 120 million VND. Use the original group sizes and principal totals. For each group, report the share of loans that defaulted and the share of original principal belonging to those loans. Why do the two measures rank the groups differently?",
      "Bây giờ theo dõi nhóm B đủ sáu tháng như nhóm A. Đến mốc đó B có bốn khoản vỡ nợ; tổng vốn gốc ban đầu của bốn khoản là 120 triệu đồng. Dùng số khoản vay và tổng vốn gốc ban đầu của từng nhóm trong bảng. Tính hai tỷ lệ cho mỗi nhóm: tỷ lệ khoản vay bị vỡ nợ và tỷ trọng vốn gốc ban đầu nằm trong các khoản vỡ nợ. Vì sao hai chỉ tiêu xếp thứ tự hai nhóm khác nhau?",
    ),
  },
  {
    key: "separate-realized-proceeds-from-remaining-investment-value",
    before: t(
      "Another project raised 100. It has paid out 36 net and remaining value is estimated at 80. Then it distributes another 20 from assets already included in the estimate, reducing the estimate by 20, with no fees or revaluation. What happens to both measures?",
      "Dự án khác huy động 100, đã trả ròng 36, phần còn giữ ước tính 80. Sau đó trả thêm 20 từ tài sản đã tính vào ước tính nên giá trị còn lại giảm đúng 20, không có phí hay thay đổi định giá. Hai chỉ tiêu đổi thế nào?",
    ),
    after: t(
      "Investors put 100 million VND into another project and have received 36 million net. The remaining assets are valued at 80 million. The project then distributes another 20 million from those assets, which reduces their remaining value by exactly 20 million. Assume no other fees or value changes. Before and after that distribution, calculate (1) cash received divided by original investment and (2) cash received plus remaining value, divided by original investment.",
      "Nhà đầu tư bỏ 100 triệu đồng vào một dự án khác và đã nhận ròng 36 triệu. Tài sản còn giữ được định giá 80 triệu. Dự án trả thêm 20 triệu từ chính tài sản đó, nên giá trị còn giữ giảm đúng 20 triệu. Giả sử không có phí hay biến động giá trị khác. Trước và sau lần trả thêm, tính (1) tiền đã nhận chia vốn ban đầu và (2) tổng tiền đã nhận cộng giá trị còn giữ, rồi chia vốn ban đầu.",
    ),
  },
  {
    key: "compare-funding-offers-under-liquidity-and-ownership-constraints",
    before: t(
      "Fill in the equity-only and combined offers under the original cash forecast. Show each offer's minimum cash, founder stake and any failed condition. Explain why the equity-only row's higher closing cash cannot override the ownership limit. As a separate test, determine the greatest amount of month-2 cash the combined offer could move to month 3 and still meet the buffer.",
      "Hoàn thành dòng chỉ phát hành cổ phần và dòng kết hợp theo dự báo ban đầu. Ghi mức tiền thấp nhất, tỷ lệ sở hữu của người sáng lập và điều kiện nào không đạt. Giải thích vì sao tiền cuối kỳ cao hơn ở dòng chỉ phát hành không thay thế được yêu cầu về sở hữu. Sau đó tính riêng phương án kết hợp có thể dời tối đa bao nhiêu tiền từ tháng 2 sang tháng 3 mà vẫn giữ được mức dự phòng.",
    ),
    after: t(
      "Use the original CSV and the original cash forecast. Complete the equity-only and combined offers. For each, show the lowest cash balance across day 0 and months 1–3 and the founder's ownership after the issue. Check the two requirements separately: at least 2 million VND of cash at every checkpoint, and at least 85% ownership for the founder. Then, for the combined offer only, find how much month-2 operating cash can arrive late in month 3 while still passing. Keep all debt dates fixed.",
      "Dùng tệp CSV và dự báo dòng tiền ban đầu. Hoàn thành hai dòng: chỉ phát hành cổ phần, và vừa vay vừa phát hành. Với mỗi dòng, ghi số dư thấp nhất qua bốn mốc (ngày 0 và cuối tháng 1–3), cùng tỷ lệ sở hữu của người sáng lập sau phát hành. Kiểm tra riêng hai điều kiện: mỗi mốc còn ít nhất 2 triệu đồng và người sáng lập giữ ít nhất 85%. Sau đó chỉ xét phương án kết hợp: bao nhiêu tiền hoạt động dự kiến thu tháng 2 có thể về muộn sang tháng 3 mà vẫn đạt yêu cầu? Giữ nguyên các ngày trả nợ.",
    ),
    answer: {
      before: t(
        "Equity only closes at 8, 20, 40 and 78, with a founder stake of 80%, below 85%. The combined offer closes at 8, 12, 20 and 25, with 1,000/1,120 ≈ 89.29% for the founder. Its minimum is 8 and it alone meets both constraints. A delay of up to 18 leaves month 2 at 2; bigger delays fail that checkpoint. This compares feasibility under the stated conditions, not the value of the equity transferred or the lender's return.",
        "Chỉ phát hành thì số dư là 8, 20, 40 và 78; người sáng lập còn 80%, thấp hơn 85%. Phương án kết hợp có số dư 8, 12, 20 và 25; người sáng lập giữ 1.000/1.120 ≈ 89,29%. Tiền thấp nhất là 8 và chỉ phương án này đạt cả hai điều kiện. Dời tối đa 18 thì tháng 2 còn đúng 2; dời hơn thì mốc này không đạt. Đây là so sánh tính khả thi theo điều kiện của bài, không phải định giá phần cổ phần đã bán hay tính lợi nhuận bên cho vay.",
      ),
      after: t(
        "In millions of VND, the equity-only balances are 8, 20, 40 and 78. Its minimum is 8, so it passes the cash rule, but 1,000/1,250 = 80% fails the ownership rule. The combined balances are 8, 12, 20 and 25; its minimum of 8 and ownership of 1,000/1,120 ≈ 89.29% both pass. If x million arrives in month 3 instead of month 2, only the month-2 closing balance falls, to 20 − x. Requiring 20 − x ≥ 2 gives a maximum delay of 18 million; month 3 still closes at 25 if the delayed cash arrives then.",
        "Đơn vị: triệu đồng. Chỉ phát hành thì số dư lần lượt là 8, 20, 40 và 78. Mức thấp nhất là 8, đủ điều kiện tiền, nhưng tỷ lệ 1.000/1.250 = 80% không đạt yêu cầu sở hữu. Phương án kết hợp có số dư 8, 12, 20 và 25; số thấp nhất là 8 và tỷ lệ sở hữu 1.000/1.120 ≈ 89,29%, đều đạt. Nếu x triệu về tháng 3 thay vì tháng 2, số dư cuối tháng 2 còn 20 − x. Điều kiện 20 − x ≥ 2 cho phép dời tối đa 18 triệu. Cuối tháng 3 vẫn còn 25 nếu khoản thu về đúng trong tháng đó.",
      ),
    },
  },
];
