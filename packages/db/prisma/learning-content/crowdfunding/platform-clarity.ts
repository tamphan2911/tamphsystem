import { t } from "./model";
import type { PracticeRevision } from "./practice-revision";

export const platformClarity: readonly PracticeRevision[] = [
  {
    key: "interpret-a-binary-prediction-quote-with-a-spread",
    before: t(
      "A contract pays 200 points. Compare quotes A: 110/150 and B: 125/135. Compute both normalized spreads and say which reports a narrower price range.",
      "Hợp đồng trả 200 điểm. So giá mua/bán A: 110/150 và B: 125/135. Tính độ rộng chuẩn hóa của mỗi khoảng và xác định khoảng nào hẹp hơn.",
    ),
    after: t(
      "A contract pays 200 points if the event occurs and zero otherwise. Quote A has a bid of 110 and an ask of 150; quote B has a bid of 125 and an ask of 135. For each quote, subtract the bid from the ask and divide by the 200-point payout. Which normalized spread is narrower? Does that alone say which forecast is more accurate?",
      "Hợp đồng trả 200 điểm nếu sự kiện xảy ra, nếu không thì trả 0. Báo giá A có mức đặt mua 110 và mức chào bán 150; báo giá B lần lượt là 125 và 135. Với mỗi báo giá, lấy giá chào bán trừ giá đặt mua, rồi chia cho mức chi trả 200 điểm. Chênh lệch nào nhỏ hơn sau khi quy đổi? Chỉ nhìn vào đó có biết dự báo nào chính xác hơn không?",
    ),
  },
  {
    key: "identify-who-funds-a-reimbursed-voucher",
    before: t(
      "At the regular price of 500, a buyer pays 420 after a voucher. The platform reimburses 50 on Friday. Before paying the vendor on Monday, it deducts a 35 fee. What is the vendor's total, its Monday cash and its loss relative to an undiscounted sale with the same fee?",
      "Giá thường 500, khách dùng mã nên chỉ trả 420. Nền tảng bù 50 hôm thứ Sáu. Trước khi chuyển cho xưởng hôm thứ Hai, nền tảng trừ phí 35. Tổng tiền xưởng nhận là bao nhiêu, thứ Hai có bao nhiêu và xưởng chịu giảm bao nhiêu so với bán không giảm giá với cùng mức phí?",
    ),
    after: t(
      "All amounts are in thousands of VND. A class normally costs 500, but with a voucher the buyer pays 420. On Monday the platform sends the buyer's payment to the workshop after deducting its fee of 35. On Friday of the same week it sends a separate reimbursement of 50. How much does the workshop receive on Monday and in total? How much less is the total than it would receive on a full-price sale with the same fee?",
      "Đơn vị: nghìn đồng. Giá thường của buổi học là 500; khách dùng mã nên trả 420. Thứ Hai, nền tảng trừ phí 35 rồi chuyển phần còn lại của khoản khách trả cho xưởng. Đến thứ Sáu cùng tuần, nền tảng mới chuyển riêng tiền bù 50. Xưởng nhận bao nhiêu vào thứ Hai và bao nhiêu trong cả tuần? Tổng tiền nhận thấp hơn bao nhiêu so với bán đúng giá thường và chịu cùng mức phí?",
    ),
  },
  {
    key: "release-a-held-slot-after-confirmed-expiry",
    before: t(
      "At noon, eight of 12 seats are paid, three are actively held and one is open. Two of the holds have passed their deadlines, but only one has been confirmed expired and closed. The waitlist begins with Lan, Minh and Nga, in that order. Whom can you invite?",
      "Lúc 12 giờ, trong 12 suất đã có tám suất được trả tiền, ba suất đang giữ và một suất trống. Hai lượt giữ đã qua hạn, nhưng chỉ một lượt được xác nhận hết hạn và đã đóng. Danh sách chờ theo thứ tự là Lan, Minh và Nga. Có thể mời ai?",
    ),
    after: t(
      "Before processing today's expiry notices, a 12-seat class has eight paid seats, three unpaid reservations and one unassigned seat. By noon, one reservation is still within its deadline, a second is past its deadline but not yet cleared, and a third is confirmed expired and closed. The waitlist starts with Lan, Minh and Nga, in that order. Who can receive an offer at noon?",
      "Trước khi xử lý thông báo hết hạn hôm nay, lớp 12 chỗ có tám chỗ đã trả tiền, ba chỗ giữ trước chưa thanh toán và một chỗ chưa cấp. Đến 12 giờ, trong ba chỗ giữ có một chỗ còn hạn, một chỗ quá hạn nhưng chưa được xác nhận đóng và một chỗ đã xác nhận hết hạn, đã đóng. Đầu danh sách chờ lần lượt là Lan, Minh và Nga. Đến 12 giờ có thể mời những ai nhận chỗ?",
    ),
  },
  {
    key: "audit-an-order-from-match-to-settlement-and-payout",
    before: t(
      "Update to the end of day 5. Keep K03 scheduled for day 6 and do not assume a payout for K02. What are the two shares now?",
      "Cập nhật tới hết ngày 5. K03 vẫn dự kiến chuyển ngày 6, không tự giả định K02 đã chuyển. Hai tỷ lệ bây giờ là bao nhiêu?",
    ),
    after: t(
      "Update the three matched orders to the end of day 5. The second payment attempt for K02 settles on day 5, without a payout. K01 was already paid out on day 4 and K03 is still scheduled for day 6. Calculate (1) settled orders divided by matched orders and (2) paid-out orders divided by settled orders. Did any payout reverse?",
      "Cập nhật ba đơn đã ghép đến hết ngày 5. K02 thu được tiền ở lượt thử thứ hai vào ngày 5 nhưng chưa chuyển cho xưởng. K01 đã chuyển tiền vào ngày 4; K03 vẫn dự kiến chuyển vào ngày 6. Tính (1) tỷ lệ đơn thực thu trên số đơn đã ghép và (2) tỷ lệ đơn đã chuyển cho xưởng trên số đơn thực thu. Có khoản nào đã chuyển rồi bị thu hồi không?",
    ),
  },
  {
    key: "bridge-gross-receipts-to-cash-at-clearing",
    before: t(
      "A batch lists 3,600 in receipts, 420 in refunds, 95 in fees, 180 in new reserve and 40 in released reserve. The bank entry is 2,945. Find the difference and state the check before adjusting a ledger entry.",
      "Một đợt có 3.600 tiền thu, 420 tiền hoàn, 95 tiền phí, 180 bị giữ lại và 40 được trả về. Ngân hàng báo Có 2.945. Tính chênh lệch và nêu điều cần kiểm tra trước khi sửa sổ.",
    ),
    after: t(
      "In one settlement batch, the processor lists 3,600 thousand VND in customer receipts, 420 in refunds and 95 in fees. It holds a new reserve of 180 and releases 40 from an earlier reserve. The bank shows a deposit of 2,945 thousand VND. Calculate the expected deposit and the difference from the bank record. What should you verify even if there is no difference?",
      "Trong một đợt đối soát, đơn vị xử lý ghi thực thu 3.600 nghìn đồng, hoàn cho khách 420 nghìn và trừ phí 95 nghìn. Đợt này họ giữ lại thêm 180 nghìn, đồng thời trả 40 nghìn đã giữ từ đợt trước. Sao kê ghi tiền về 2.945 nghìn đồng. Tính tiền dự kiến về và chênh lệch so với sao kê. Dù số tiền khớp, vẫn cần xác minh điều gì?",
    ),
  },
  {
    key: "diagnose-the-marketplace-bottleneck-with-a-cohort-worksheet",
    before: t(
      "If Foundry wants projects to reach more backers, compare baseline with more_backers. Report the change in project reach and backer match. Name a check before expanding the pilot.",
      "Nếu Foundry muốn nhiều dự án gặp được người góp, hãy so phương án gốc với more_backers. Nêu mức đổi của tỷ lệ dự án ghép được và tỷ lệ lượt tìm ghép được. Trước khi mở rộng cần kiểm tra gì?",
    ),
    after: t(
      "In the CSV, compare the baseline and more_backers rows. For each row, calculate the share of eligible projects that found a match and the share of eligible searches that found a match. Report the two changes in percentage points. If Foundry wants more projects to find at least one backer, explain what improves and what worsens; name one check before expanding the pilot.",
      "Trong tệp CSV, so dòng baseline (phương án gốc) với dòng more_backers (thêm người góp). Với mỗi dòng, tính tỷ lệ dự án đủ điều kiện ghép được và tỷ lệ lượt tìm đủ điều kiện ghép được. Nêu mức thay đổi của từng tỷ lệ theo điểm phần trăm. Nếu Foundry muốn nhiều dự án có ít nhất một người góp, chỉ ra mặt nào tốt hơn và mặt nào kém đi, rồi nêu một điều cần kiểm tra trước khi mở rộng.",
    ),
    answer: {
      before: t(
        "Project reach rises from 9/15 = 60% to 12/15 = 80%, while backer match falls from 80/200 = 40% to 96/300 = 32%. Check geographic and product compatibility and whether the added users were comparable to the baseline group.",
        "Tỷ lệ dự án ghép được tăng từ 9/15 = 60% lên 12/15 = 80%; tỷ lệ lượt tìm ghép được giảm từ 80/200 = 40% còn 96/300 = 32%. Kiểm tra độ phù hợp vùng giao và sản phẩm, cùng khả năng so sánh giữa nhóm mới và nhóm ban đầu.",
      ),
      after: t(
        "Project reach rises from 9/15 = 60% to 12/15 = 80%, up 20 percentage points. Search match falls from 80/200 = 40% to 96/300 = 32%, down 8 percentage points. More searches found matches (96 versus 80), but the number of eligible searches grew even faster. Before expanding, check whether the new searches target products available in their delivery areas.",
        "Tỷ lệ dự án ghép được tăng từ 9/15 = 60% lên 12/15 = 80%, tăng 20 điểm phần trăm. Tỷ lệ lượt tìm ghép được giảm từ 80/200 = 40% xuống 96/300 = 32%, giảm 8 điểm phần trăm. Số lượt tìm ghép được vẫn tăng (từ 80 lên 96), nhưng tổng số lượt tìm đủ điều kiện tăng nhanh hơn. Trước khi mở rộng, kiểm tra người mới có tìm sản phẩm giao được đến khu vực của họ không.",
      ),
    },
  },
];
