import { t } from "./model";

export const fundingFeedback: Readonly<Record<string, ReturnType<typeof t>>> = {
  "read-the-claim-behind-a-crowd-contribution": t(
    "The lender can claim payment under the loan contract. Someone who paid for a reward can instead claim the promised item or service. Both can pay online or face a campaign threshold, so neither fact tells you which claim they have.",
    "Bên cho vay có quyền yêu cầu trả tiền theo hợp đồng vay. Người góp để nhận phần thưởng có quyền yêu cầu giao sản phẩm hoặc dịch vụ đã hứa. Cả hai đều có thể trả qua mạng hoặc phải chờ chiến dịch đạt ngưỡng; những chi tiết đó không phân biệt được hai quyền lợi.",
  ),
  "choose-a-funding-model-by-what-the-project-can-promise": t(
    "A fixed repayment must be made on a fixed date. Compare verified spendable cash with the amount due on each date; a profitable project can still run short before it receives its own payments.",
    "Có lịch trả cố định thì đến từng hạn phải có đủ tiền. So số tiền xác nhận dùng được với số phải trả ở từng ngày. Dự án có lãi vẫn có thể thiếu tiền nếu khoản thu về sau hạn trả.",
  ),
  "separate-earmarked-support-from-usable-cash": t(
    "The question is about one invoice and one date. Count only money that is already available by then and that the terms allow the organizer to spend on tooling. Reach, total pledges and restricted balances cannot substitute for that amount.",
    "Câu hỏi xét một hóa đơn tại một ngày cụ thể. Chỉ tính tiền đã sẵn sàng trước hạn và được phép dùng để làm khuôn. Số người tiếp cận, tổng cam kết và số dư dành cho việc khác không thay được khoản tiền đó.",
  ),
  "separate-donor-restrictions-from-platform-disbursement": t(
    "The transfer changes where the 6 million is held, not what it may be used for. Only 7 million may go to the venue, so the 10 million bill still has a 3 million gap.",
    "Khoản chuyển chỉ đổi nơi giữ 6 triệu, không đổi mục đích được phép chi. Chỉ có 7 triệu dùng được để trả tiền thuê địa điểm, nên hóa đơn 10 triệu vẫn thiếu 3 triệu.",
  ),
  "turn-a-waitlist-into-a-paid-order-scenario": t(
    "The rule counts cleared, valid payments by the cutoff. A signup shows interest and a reservation can hold a place, but neither proves that payment cleared. Count the 90 from the payment records, not from the waitlist.",
    "Quy tắc chỉ đếm khoản thanh toán hợp lệ đã hoàn tất trước hạn. Đăng ký cho thấy có quan tâm, giữ chỗ cho biết đã đặt chỗ; cả hai chưa chứng minh đã trả tiền. Kiểm tra mốc 90 bằng hồ sơ thanh toán, không dùng danh sách chờ.",
  ),
  "judge-a-prelaunch-signal-without-counting-a-sale": t(
    "There were 12 paid orders from 80 invitees, so the requested rate is 12/80 = 15%. Using 24 as the denominator would give payment among reservation holders; using 24 in the numerator would measure reservations.",
    "Có 12 đơn đã trả trong số 80 người được mời, nên tỷ lệ cần tìm là 12/80 = 15%. Dùng 24 ở mẫu số là tính tỷ lệ trả trong nhóm giữ chỗ; dùng 24 ở tử số là tính tỷ lệ giữ chỗ.",
  ),
  "test-the-funding-trigger-before-collection": t(
    "This offer tests active pledges at the stated cutoff. Expired or later pledges do not enter that count. The amount collected is a separate result measured when valid charges settle.",
    "Đề nghị này xét các cam kết còn hiệu lực đúng lúc chốt. Không tính cam kết đã hết hạn hay đến muộn. Số thực thu là kết quả khác, chỉ xác định sau khi các khoản thanh toán hợp lệ hoàn tất.",
  ),
  "check-if-the-funding-trigger-depends-on-a-single-unsettled-backer": t(
    "The headline 92 million adds 18 million from the sponsor and 6 million from three other pending payments to the verified 68 million. None of the pending 24 million can count as cleared cash at this snapshot.",
    "Số 92 triệu trên bảng gồm 68 triệu đã xác nhận, 18 triệu của nhà tài trợ đang chờ và 6 triệu từ ba khoản khác cũng đang chờ. Chưa khoản nào trong 24 triệu đang chờ được tính là tiền đã thu tại mốc này.",
  ),
  "separate-a-campaigns-funding-goal-from-fulfillment-cash": t(
    "Reaching the advertised goal can satisfy the platform's release rule without covering delivery. Failed collections and fees lower the cash available, but making and shipping the promised items still costs money.",
    "Đạt mục tiêu công bố có thể đủ điều kiện nhận tiền mà vẫn chưa đủ chi giao hàng. Khoản thu không thành công và phí làm giảm tiền dùng được, trong khi chi phí sản xuất và giao phần thưởng vẫn còn.",
  ),
  "allocate-refund-fees-to-the-correct-cash-base": t(
    "Quote B subtracts refunds before applying 5.5%, so the base is 45 − 5 = 40 million VND. The fixed 0.10 million is a separate charge, not part of the percentage base.",
    "Phương án B trừ hoàn tiền trước khi nhân 5,5%, nên căn cứ tính là 45 − 5 = 40 triệu đồng. Phí cố định 0,10 triệu là khoản riêng, không đưa vào căn cứ tính phần trăm.",
  ),
  "reconcile-settled-money-with-refunds-and-payouts": t(
    "The 38 million already excludes payments that never settled. Subtracting failed payments again would reduce the same amount twice. Refunds of receipts that did settle are a different outflow.",
    "Số 38 triệu đã không bao gồm các khoản thanh toán thất bại. Trừ thất bại thêm lần nữa sẽ làm giảm hai lần cùng một khoản. Hoàn lại tiền đã thu là một dòng chi khác.",
  ),
  "calculate-a-capped-match-on-eligible-cleared-funds": t(
    "The matching contribution can increase total funding, but it arrives on day 10. Day 8 has 28 million against a 32 million bill. The 4 million gap needs earlier usable cash or a confirmed bridge.",
    "Khoản góp đối ứng làm tăng tổng nguồn vốn nhưng đến ngày 10. Ngày 8 có 28 triệu trong khi hóa đơn là 32 triệu. Phần thiếu 4 triệu cần khoản tiền về sớm hơn hoặc nguồn bù tạm thời đã xác nhận.",
  ),
  "check-campaign-cash-before-the-platform-payout": t(
    "The smallest running balance is negative 12 million. A bridge must cover that low point when the payment falls due. Positive cash after the platform payout cannot pay an earlier bill unless another source covers the interval.",
    "Số dư thấp nhất là âm 12 triệu. Nguồn tiền tạm thời phải bù đủ 12 triệu đúng lúc đến hạn trả. Số dư dương sau khi nền tảng chuyển tiền không giúp trả hóa đơn đến hạn trước đó.",
  ),
  "compare-milestone-release-against-the-supplier-calendar": t(
    "On day 2 the balance is 8 − 24 = −16 million. The later low is −13 million, so the maximum deficit is 16, not their sum. The worked answer assumes the bridge stays available through both dates.",
    "Ngày 2, số dư là 8 − 24 = −16 triệu. Lần thiếu sau là −13 triệu, nên thiếu nhiều nhất là 16 triệu, không cộng hai lần thiếu. Lời giải giả sử nguồn bù vẫn dùng được qua cả hai thời điểm.",
  ),
  "work-backward-from-fixed-cost-to-a-viable-reward-goal": t(
    "At least 66 paid units are needed to cover costs, but the workshop can deliver only 64. No order count satisfies both conditions. Change a relevant cost, price, commitment or production limit before proposing the offer.",
    "Phải bán ít nhất 66 bộ mới bù chi phí, trong khi xưởng chỉ giao được 64 bộ. Không có số đơn nào thỏa cả hai điều kiện. Cần đổi chi phí, giá, cam kết hoặc giới hạn sản xuất trước khi chào mời.",
  ),
  "compare-minimum-order-cost-with-flexible-procurement": t(
    "Plan A charges for 100 kits even when only 80 are sold, so that order costs 100 × 270 thousand VND. Comparing 270 against a flexible unit quote while ignoring the 20 extra kits understates A's cost at this demand level.",
    "Phương án A tính tiền 100 bộ dù mới bán 80, nên đơn này tốn 100 × 270 nghìn đồng. Nếu chỉ so đơn giá 270 với báo giá linh hoạt mà bỏ qua 20 bộ dư, chi phí của A ở mức cầu này sẽ bị tính thiếu.",
  ),
  "separate-supplier-credit-from-a-refund-available-for-campaign-bills": t(
    "A credit tied to an invoice reduces that payment on its due date. It does not create a cash receipt at the credit date or pay an unrelated bill. Record a receipt only if the supplier actually refunds cash.",
    "Khoản giảm trừ gắn với hóa đơn làm giảm số phải trả khi đến hạn. Nó không làm tiền về ngay ngày được giảm trừ và không trả được hóa đơn khác. Chỉ ghi dòng tiền vào nếu nhà cung cấp thực sự hoàn tiền.",
  ),
  "price-and-cap-reward-tiers-by-physical-output": t(
    "Count kits, not just orders: a single kit uses one production slot and a pair uses two. With any pair orders, 100 orders can exceed 100 kits even though the order limit has not been exceeded.",
    "Đếm số bộ, không chỉ số đơn: đơn một bộ dùng một suất sản xuất, đơn cặp dùng hai suất. Chỉ cần có đơn cặp thì 100 đơn có thể cần hơn 100 bộ dù chưa vượt giới hạn số đơn.",
  ),
  "budget-a-paid-add-on-using-its-own-cost-and-capacity": t(
    "Each add-on needs engraving time. Subtract the time already promised to existing orders before accepting more, even if the add-ons would earn a positive margin or spare kits are available.",
    "Mỗi món mua thêm cần thời gian khắc. Trừ thời gian đã dành cho các đơn hiện có trước khi nhận thêm, kể cả khi món mua thêm có lãi hoặc xưởng vẫn còn bộ dụng cụ.",
  ),
  "size-a-stretch-reward-that-also-applies-to-early-backers": t(
    "The terms say which orders receive the extra item. If the milestone also entitles earlier backers to one, their orders use inventory and shipping capacity even though they bring in no new payment for the item.",
    "Điều khoản quyết định đơn nào được nhận thêm món quà. Nếu mốc mới cũng áp dụng cho người góp trước đó, các đơn cũ vẫn cần hàng và năng lực giao, dù không thu thêm tiền cho quà tặng.",
  ),
  "plan-production-slots-for-accepted-not-attempted-kits": t(
    "Attempted kits include those that fail inspection or will not be ready. Start with kits expected to pass by the deadline and reserve any replacements specified in the plan before promising the remainder.",
    "Số bộ đưa vào sản xuất gồm cả bộ không qua kiểm tra hoặc không kịp hạn. Tính số bộ dự kiến đạt chuẩn đúng hạn, rồi dành phần dự phòng thay thế theo kế hoạch trước khi cam kết số còn lại.",
  ),
  "check-how-delivery-mix-changes-the-budget": t(
    "The fixed charge and number of orders are unchanged. More orders in the higher-cost delivery group raise the weighted shipping cost per order. Recalculate shipping by destination rather than attributing the difference to sales volume.",
    "Phí cố định và số đơn không đổi. Tỷ trọng đơn ở nhóm giao đắt hơn tăng sẽ làm chi phí giao bình quân tăng. Tính lại chi phí theo nơi giao, đừng quy chênh lệch cho số đơn bán ra.",
  ),
  "budget-a-packaging-step-cost-when-demand-crosses-a-carton-boundary": t(
    "Three cartons hold 3 × 12 = 36 kits exactly. A partly filled fourth carton is needed only once the quantity goes above 36; reaching capacity is not the same as exceeding it.",
    "Ba thùng chứa đúng 3 × 12 = 36 bộ. Chỉ khi số bộ vượt 36 mới cần thùng thứ tư, dù thùng đó chưa đầy. Đạt đúng sức chứa chưa phải vượt sức chứa.",
  ),
  "stress-paid-demand-and-delivery-cost-in-the-same-scenario": t(
    "The same disruption can make fewer orders turn into sales and make each delivery more expensive. Test both changes together before judging the cash floor, rather than combining favorable values from different scenarios.",
    "Cùng một gián đoạn có thể khiến ít đơn được thanh toán hơn và làm mỗi lượt giao đắt hơn. Xét cả hai thay đổi trong cùng tình huống trước khi so với mức tiền tối thiểu, không ghép số thuận lợi từ hai tình huống khác nhau.",
  ),
  "reserve-cash-for-replacements-not-repeat-orders": t(
    "The workshop owes six additional kits and shipments, but customers do not place six new paid orders. Add the production and delivery costs without adding revenue or increasing the count of paying customers.",
    "Xưởng phải làm và gửi thêm sáu bộ, nhưng khách không đặt thêm sáu đơn có trả tiền. Cộng chi phí sản xuất và giao hàng, không cộng doanh thu hay số khách đã thanh toán.",
  ),
  "trace-cancellation-effects-before-and-after-committing-a-supplier-order": t(
    "The supplier order for 90 kits can no longer be canceled. Five customer cancellations can reduce receipts and some variable delivery costs, but do not reduce the number of kits the workshop has committed to buy.",
    "Không còn hủy được đơn 90 bộ đã đặt với nhà cung cấp. Năm lượt hủy của khách có thể làm giảm tiền thu và một số khoản giao hàng, nhưng không làm giảm số bộ xưởng đã cam kết mua.",
  ),
  "put-a-price-on-the-campaigns-cancellation-option": t(
    "The flexible option costs 0.75 × 34 + 0.25 × 2 = 26 million in expectation, equal to the fixed option. If the project actually continues, however, the flexible payment is 34 rather than 26 million.",
    "Chi phí kỳ vọng của phương án linh hoạt là 0,75 × 34 + 0,25 × 2 = 26 triệu, bằng phương án cố định. Nhưng nếu dự án thực sự tiếp tục, phương án linh hoạt phải chi 34 triệu thay vì 26 triệu.",
  ),
  "separate-sunk-costs-from-future-cash-when-reviewing-a-delivery-plan": t(
    "The payment already left the account and cannot be recovered in either path. Keep its effect in the opening balance; do not subtract it a second time. Compare only future cash and obligations that differ between the two choices.",
    "Tiền đã ra khỏi tài khoản và không thu lại được ở cả hai phương án. Số dư đầu kỳ đã phản ánh khoản đó; không trừ thêm lần nữa. Hãy so các khoản tiền và nghĩa vụ về sau có thay đổi theo lựa chọn.",
  ),
  "reconcile-a-proposed-reward-substitution-by-backer-consent": t(
    "In this exercise, the backer must agree to the specific substitute. Sending a notice, seeing it read or having the substitute in stock does not show acceptance. Keep the row pending until there is documented consent.",
    "Trong bài, người góp phải đồng ý với đúng món thay thế được đề nghị. Đã gửi thông báo, người nhận đã đọc hoặc xưởng đã có hàng đều chưa chứng minh đồng ý. Giữ trạng thái chờ đến khi có bằng chứng chấp nhận.",
  ),
  "rebuild-a-reward-mix-under-two-launch-constraints": t(
    "The proposed mix leaves 961 thousand VND after fixed cost, but requires 104 kits when only 100 can be made by the deadline. A positive budget and a feasible production plan are separate conditions.",
    "Phương án còn 961 nghìn đồng sau chi phí cố định nhưng cần 104 bộ, trong khi chỉ làm kịp 100 bộ. Còn dư tiền và đủ năng lực sản xuất là hai điều kiện riêng.",
  ),
  "compare-positive-budgets-with-day-by-day-financing": t(
    "Compare cash immediately after the day-2 deposit, before any later platform payout. The flexible order leaves 1,000 thousand VND at that point; a positive closing balance cannot finance the other plan's earlier shortfall.",
    "So số tiền còn ngay sau khi trả cọc ngày 2, trước khi nền tảng chuyển tiền. Đơn linh hoạt còn 1.000 nghìn đồng ở mốc đó; số dư cuối kỳ dương không bù được phần thiếu trước đó của phương án kia.",
  ),
  "select-a-launch-plan-under-a-joint-demand-and-delivery-stress": t(
    "Summit leaves only 292 thousand VND under disruption, below the 1,000 minimum. Its normal plan also needs five more kits than it can deliver. A larger headline surplus does not repair either failure.",
    "Khi có gián đoạn, Summit chỉ còn 292 nghìn đồng, dưới mức tối thiểu 1 triệu. Ngay cả khi không có gián đoạn, phương án này vẫn cần giao nhiều hơn khả năng của xưởng 5 bộ. Số dư cao hơn trong điều kiện bình thường không khắc phục được hai điểm đó.",
  ),
  "build-a-campaign-budget-and-recommend-a-launch": t(
    "The funding flag says whether production proceeds. A zero entered because the offer never launches is not the same as zero remaining after collecting revenue and paying all launch costs. Keep both columns to distinguish those outcomes.",
    "Cờ đạt ngưỡng cho biết có bắt đầu sản xuất hay không. Số 0 vì chiến dịch không triển khai khác với số tiền còn bằng 0 sau khi đã thu và trả đủ chi phí. Giữ cả hai cột để phân biệt hai kết quả.",
  ),
};
