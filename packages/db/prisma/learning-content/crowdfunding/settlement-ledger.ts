import { crowdLesson, t } from "./model";

export const settlementEvents = [
  { day: 0, type: "pledge", amount: 40 },
  { day: 2, type: "failure", amount: 2 },
  { day: 2, type: "settlement", amount: 38 },
  { day: 2, type: "fee", amount: 1.9 },
  { day: 4, type: "refund", amount: 3 },
  { day: 5, type: "payout", amount: 30 },
  { day: 6, type: "refund", amount: 1 },
] as const;

export const readingSettlementLedger = crowdLesson({
  key: "reconcile-settled-money-with-refunds-and-payouts",
  title: t(
    "Reconcile the campaign's platform balance",
    "Đối chiếu số dư của chiến dịch trên nền tảng",
  ),
  concept: t(
    "A pledge count measures commitments. A platform ledger records cash collected, deductions and transfers. Treat these as distinct measures. At a chosen cutoff, reconcile the platform balance with settled payments minus fees, refunds and payouts already recorded. A payout transfers funds to the workshop; it is not a second receipt from a backer.",
    "Tổng cam kết cho biết người góp hứa trả bao nhiêu. Sổ của nền tảng ghi tiền đã thu, khoản khấu trừ và chuyển tiền. Đây là hai số khác nhau. Tại một mốc chốt, đối chiếu số dư trên nền tảng bằng tiền thực thu trừ phí, hoàn tiền và khoản đã chuyển. Chuyển tiền cho xưởng không phải thu thêm lần nữa từ người góp.",
  ),
  method: t(
    "A separate workshop batch has 40 million VND pledged on day 0. On day 2 payments of 2 million fail, 38 million settles and the platform deducts a 1.9 million fee. It refunds 3 million on day 4, pays 30 million to the workshop on day 5, and refunds a further 1 million from the platform balance on day 6. Start at zero. Include transactions through the end of day 5. Fees are not reversed in this scenario.",
    "Một lô khác của xưởng có 40 triệu đồng cam kết vào ngày 0. Ngày 2 có 2 triệu không thu được, thực thu 38 triệu và nền tảng trừ 1,9 triệu phí. Ngày 4 hoàn 3 triệu, ngày 5 chuyển 30 triệu cho xưởng, ngày 6 hoàn thêm 1 triệu từ số dư trên nền tảng. Số dư đầu bằng 0. Chỉ tính đến hết ngày 5. Trong bài, hoàn tiền không làm hoàn phí.",
  ),
  worked: t(
    "| Item through day 5 | Cash change on platform, million VND |\n| --- | ---: |\n| Pledge and failed payment | 0 |\n| Settled collections | +38 |\n| Fee and first refund | −1.9 − 3 |\n| Payout to workshop | −30 |\n| Platform balance | 3.1 |\n\nThe workshop has received 30 million. The 3.1 million is still listed on the platform, not the workshop's bank account. Do not subtract the failed 2 million from the 38 million again, or include tomorrow's refund in the day-5 balance.",
    "| Khoản tính đến hết ngày 5 | Thay đổi tiền trên nền tảng, triệu đồng |\n| --- | ---: |\n| Cam kết và khoản thu thất bại | 0 |\n| Tiền thực thu | +38 |\n| Phí và khoản hoàn lần đầu | −1,9 − 3 |\n| Tiền đã chuyển cho xưởng | −30 |\n| Số dư trên nền tảng | 3,1 |\n\nXưởng đã nhận 30 triệu. Khoản 3,1 triệu vẫn nằm trên nền tảng, chưa về tài khoản xưởng. Không trừ thêm 2 triệu đã thu thất bại khỏi 38 triệu, và không đưa khoản hoàn ngày mai vào số dư ngày 5.",
  ),
  variationTitle: t(
    "Do not treat held cash as available to spend",
    "Không coi tiền còn giữ trên nền tảng là tiền có thể chi",
  ),
  variation: t(
    "If the workshop promised a supplier 32 million on day 5 and has no other cash, it is short 2 million, even though the ledger still shows 3.1 million. Check the payout schedule, timing of the refund and any hold or reserve terms before telling the supplier what can be paid.",
    "Nếu ngày 5 xưởng phải trả nhà cung cấp 32 triệu và không có tiền khác, xưởng thiếu 2 triệu dù nền tảng vẫn báo còn 3,1 triệu. Trước khi hẹn trả, kiểm tra lịch chuyển tiền, thời điểm hoàn và khoản nào nền tảng còn giữ lại.",
  ),
  practice: [
    t(
      "Advance the cutoff through day 6. Give the two separate balances: on the platform and already paid to the workshop. Assume the workshop has not spent the payout.",
      "Dời mốc chốt đến hết ngày 6. Ghi riêng hai số: tiền còn trên nền tảng và tiền đã chuyển cho xưởng. Giả sử xưởng chưa chi khoản nhận được.",
    ),
    t(
      "The platform now has 2.1 million after the extra refund. The workshop still has the same 30 million payout because the refund came from the platform balance.",
      "Sau khoản hoàn thêm, nền tảng còn 2,1 triệu. Xưởng vẫn giữ 30 triệu đã nhận vì khoản hoàn lấy từ số trên nền tảng.",
    ),
  ],
  check: [
    t(
      "Why is the failed-payment amount not a second subtraction from 38 million?",
      "Vì sao không trừ thêm khoản thu thất bại khỏi 38 triệu?",
    ),
    t(
      "The 38 million is already the amount that settled.",
      "38 triệu đã là số tiền thực thu.",
    ),
    t(
      "The 2 million is automatically paid to the workshop.",
      "2 triệu tự động được trả cho xưởng.",
    ),
    t(
      "A payout turns failed payments into future revenue.",
      "Chuyển tiền cho xưởng biến khoản thu thất bại thành doanh thu tương lai.",
    ),
  ],
  minutes: 29,
});
