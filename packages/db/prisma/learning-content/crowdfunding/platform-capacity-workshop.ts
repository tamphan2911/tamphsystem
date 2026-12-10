import { crowdLesson, crowdPractice, t } from "./model";

export const checkoutCapacityFile =
  crowdPractice + "/checkout-and-payout-capacity.csv";

export const readingCheckoutCapacity = crowdLesson({
  key: "compare-checkout-and-payout-changes-at-the-same-demand",
  title: t(
    "Choose a checkout plan under a payout backlog limit",
    "Chọn phương án thanh toán có tính đến giới hạn tồn chuyển tiền",
  ),
  concept: t(
    "A pilot is a candidate policy, not just the largest conversion rate. Use common denominators and separate service guardrails from money. A settlement creates a payout task in this case, while spending to process payouts changes the amount left from the pilot.",
    "Khi chọn phương án thử, không chỉ tìm tỷ lệ chuyển đổi cao nhất. Dùng cùng mẫu số rồi tách điều kiện phục vụ khỏi kết quả tiền. Trong bài này mỗi đơn thực thu tạo một khoản cần chuyển, còn chi phí tăng người xử lý làm giảm số tiền còn lại của phương án.",
  ),
  method: t(
    "Open the [checkout and payout capacity CSV](" +
      checkoutCapacityFile +
      "). Each row is a one-day synthetic scenario with 120 attempts by 120 distinct orders, the same ten items waiting at open, and all new settlements immediately eligible for payout. Fees and costs are thousand VND. Compare a settlement rate of at least 75%, a closing queue of at most ten, and a daily contribution of at least 900 thousand after the costs shown. Additional staffing costs 160 thousand only in fast_staffed. No refunds or held items enter this routine queue.",
    "Mở [CSV thanh toán và năng lực chuyển tiền](" +
      checkoutCapacityFile +
      "). Mỗi dòng là kịch bản giả định một ngày: 120 lượt thử của 120 đơn khác nhau, cùng mười khoản chờ đầu ngày, và khoản thực thu mới đủ điều kiện chuyển ngay. Phí và chi phí tính bằng nghìn đồng. Yêu cầu: thực thu ít nhất 75%, cuối ngày còn chờ không quá mười khoản, và còn ít nhất 900 nghìn sau các khoản chi đã nêu. Riêng fast_staffed trả thêm 160 nghìn để tăng người. Hàng chờ thường này không tính hoàn tiền hoặc hồ sơ tạm giữ.",
  ),
  worked: t(
    "Columns B–H are attempts, settlements, service fee per settlement, attempt cost, settlement cost, opening queue and payout capacity. In I2 compute rate with =C2/B2. In J2 compute checkouts' contribution with =C2*(D2-F2)-B2*E2. In K2 compute ending queue with =MAX(0,G2+C2-H2). Fill through row 5. The base row yields 70%, 1,032 thousand and nine waiting: it fails the rate. Fast yields 80%, 1,128 thousand and 21 waiting, failing the queue. Fast_staffed leaves four waiting, but staffing reduces 1,128 to 968. Economy reaches 75%, leaves 15 waiting, and contributes 1,260. Only fast_staffed passes all three original conditions. Document each separate failure, not just the selected plan.",
    "Cột B–H lần lượt là lượt thử, số thực thu, phí thu mỗi đơn thực thu, chi phí mỗi lượt thử, chi phí mỗi đơn thực thu, tồn đầu ngày và năng lực chuyển. Tại I2 tính tỷ lệ =C2/B2. Tại J2 tính tiền còn từ thanh toán =C2*(D2-F2)-B2*E2. Tại K2 tính tồn cuối =MAX(0,G2+C2-H2). Kéo xuống dòng 5. Base đạt 70%, còn 1.032 nghìn và chờ chín khoản: không đạt tỷ lệ. Fast đạt 80%, còn 1.128 nghìn và chờ 21 khoản: không đạt điều kiện tồn. Fast_staffed còn chờ bốn khoản nhưng tiền sau tăng người từ 1.128 còn 968. Economy đạt 75%, chờ 15 khoản và còn 1.260 nghìn. Chỉ fast_staffed đạt cả ba điều kiện gốc. Ghi từng lý do không đạt, không chỉ ghi phương án được chọn.",
  ),
  variationTitle: t(
    "Hold performance constant when testing staffing cost",
    "Giữ kết quả vận hành cố định khi thử chi phí tăng người",
  ),
  variation: t(
    "If extra staffing on fast_staffed costs 250 instead of 160 thousand, the money left falls to 878, below 900. None of the four rows now passes all three conditions. The queue count does not change in this cost-only scenario. Ask whether a verified cheaper staffing arrangement is available rather than silently relaxing a service threshold.",
    "Nếu tăng người cho fast_staffed tốn 250 thay vì 160 nghìn, phần còn lại giảm còn 878, thấp hơn 900. Không phương án nào trong bốn dòng đạt cả ba điều kiện. Chỉ đổi chi phí nên số chờ không đổi. Hỏi xem có cách bố trí người rẻ hơn đã xác nhận được không, thay vì âm thầm nới điều kiện phục vụ.",
  ),
  practice: [
    t(
      "Start from original costs and increase economy's capacity from 85 to 91, assuming the change costs 120 thousand and leaves the other columns unchanged. Recompute the three results. Which feasible plan would you take to a second pilot if you prioritize contribution, and which leaves fewer waiting?",
      "Giữ chi phí gốc rồi nâng năng lực của economy từ 85 lên 91. Giả sử làm vậy tốn thêm 120 nghìn, các cột khác không đổi. Tính lại ba chỉ tiêu. Nếu ưu tiên số tiền còn lại thì chọn phương án khả thi nào cho lần thử sau, và phương án nào để ít hồ sơ chờ hơn?",
    ),
    t(
      "Revised economy yields 75%, nine waiting, and 1,140 thousand. Both this and fast_staffed now pass. Economy leaves 172 thousand more after costs (1,140 versus 968), while fast_staffed leaves four rather than nine waiting. Both are scenario results, not causal estimates or predictions of demand.",
      "Economy sửa đổi đạt 75%, chờ chín khoản và còn 1.140 nghìn. Cả phương án này và fast_staffed đều đạt. Economy còn hơn 172 nghìn sau chi phí (1.140 so với 968), còn fast_staffed để bốn khoản chờ thay vì chín. Đây là kết quả kịch bản, không phải ước lượng tác động nhân quả hay dự báo nhu cầu.",
    ),
  ],
  check: [
    t(
      "Why does fast not pass even though it improves the settlement rate?",
      "Vì sao fast không đạt dù tỷ lệ thực thu cao hơn?",
    ),
    t(
      "It leaves 21 waiting, beyond the permitted closing queue of ten.",
      "Cuối ngày còn 21 khoản chờ, vượt giới hạn mười.",
    ),
    t("Its settlement rate is below 75%.", "Tỷ lệ thực thu thấp hơn 75%."),
    t(
      "It fails the 900-thousand contribution floor.",
      "Còn ít hơn ngưỡng 900 nghìn.",
    ),
  ],
  minutes: 47,
  workshop: true,
});
