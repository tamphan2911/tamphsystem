import { crowdLesson, t } from "./model";

export const readingPlatformRetries = crowdLesson({
  key: "distinguish-duplicate-payment-events-from-retries",
  title: t(
    "A retry and a duplicate record are not the same event",
    "Thử thanh toán lại khác với bản ghi thanh toán bị lặp",
  ),
  concept: t(
    "A customer can retry the same order, and an export can repeat the same event. A retry has a different attempt reference; a copied row does not. Decide whether a metric describes orders, attempts, or payments before choosing the key and deduplicating.",
    "Khách có thể thử lại trên cùng đơn, còn tệp xuất có thể lặp cùng một sự kiện. Lượt thử lại có mã lượt mới; dòng sao chép thì không. Trước khi chọn khóa và bỏ trùng, xác định chỉ tiêu đang đo đơn hàng, lượt thử hay khoản thu.",
  ),
  method: t(
    "Foundry inspects one export after noon, with all listed events at or before that cutoff. Each order should settle at most once in this exercise. An attempt reference uniquely identifies the event across exports; conflicting rows with the same reference need investigation. Values are in thousand VND. A dash means a failed attempt did not settle and has no receipt.",
    "Foundry kiểm tra tệp tại mốc giữa trưa; mọi sự kiện bên dưới đều không muộn hơn mốc đó. Mỗi đơn chỉ được thực thu tối đa một lần trong bài. Mã lượt thử xác định sự kiện duy nhất giữa các tệp; nếu cùng mã mà dòng khác nhau thì cần điều tra. Đơn vị tiền là nghìn đồng. Dấu gạch là lượt lỗi không thu được tiền.",
  ),
  worked: t(
    "| Order | Attempt ref | Result | Receipt (thousand VND) |\n| --- | --- | --- | ---: |\n| O31 | A51 | Failed | — |\n| O31 | A52 | Settled | 460 |\n| O31 | A52 | Settled | 460 |\n| O32 | A53 | Settled | 820 |\n| O33 | A54 | Failed | — |\n\nDeduplicate identical A52 rows before summing. There are four distinct attempts, two settled attempts, and two settled orders out of three attempted orders. Attempt success is 2 / 4 = 50%; order success is 2 / 3, about 66.7%. Collected money is 460 + 820 = 1,280, not 1,740. A51 is a separate failed attempt and still counts as operational workload.",
    "| Đơn | Mã lượt thử | Kết quả | Thực thu (nghìn đồng) |\n| --- | --- | --- | ---: |\n| O31 | A51 | Lỗi | — |\n| O31 | A52 | Đã thu | 460 |\n| O31 | A52 | Đã thu | 460 |\n| O32 | A53 | Đã thu | 820 |\n| O33 | A54 | Lỗi | — |\n\nBỏ dòng A52 lặp nguyên trước khi cộng. Có bốn lượt thử khác nhau, hai lượt thu thành công và hai đơn thực thu trong ba đơn đã thử. Tỷ lệ thành công theo lượt là 2 / 4 = 50%; theo đơn là 2 / 3, khoảng 66,7%. Tiền thực thu 460 + 820 = 1.280 nghìn, không phải 1.740. A51 là lượt lỗi riêng và vẫn tính vào khối lượng xử lý.",
  ),
  variationTitle: t(
    "Do not suppress two distinct successful payments",
    "Không tự xóa khi có hai khoản thu khác mã",
  ),
  variation: t(
    "If another settled attempt A55 with a distinct provider transaction also appears for O31, keep both references and flag the possible extra charge. It remains one order, but inspecting actual cash and any refund requires both payment records. Do not quietly delete a cash movement to force the order count and settlement count to agree.",
    "Nếu O31 có thêm lượt A55 đã thu với mã giao dịch khác, giữ cả hai mã và đánh dấu khả năng thu thừa. Vẫn chỉ có một đơn, nhưng muốn đối chiếu tiền thật và khoản hoàn phải xem cả hai giao dịch. Không lặng lẽ xóa một dòng tiền để ép số đơn khớp số khoản thu.",
  ),
  practice: [
    t(
      "At the next cutoff, O33 makes a new distinct attempt and settles 500. No other changes. Recompute both success rates and cash, labeling the cutoff.",
      "Tại mốc sau, O33 thử một lượt mới khác mã và thu được 500. Không có thay đổi khác. Tính lại hai tỷ lệ và tiền, ghi rõ mốc chốt.",
    ),
    t(
      "Five distinct attempts, three settled; three orders, all settled. Rates at the later cutoff are 60% per attempt and 100% per order; collected cash is 1,780 thousand. Leave the earlier snapshot intact.",
      "Có năm lượt khác nhau, ba lượt thành công; ba đơn đều đã thu. Tại mốc sau, tỷ lệ theo lượt 60%, theo đơn 100%; tiền thực thu 1.780 nghìn. Giữ nguyên số của mốc cũ.",
    ),
  ],
  check: [
    t(
      "Which event should be removed from the raw count of distinct attempts?",
      "Sự kiện nào cần bỏ khỏi số đếm lượt thử khác nhau?",
    ),
    t(
      "An identical copy with the same attempt reference.",
      "Dòng sao chép giống hệt, cùng mã lượt thử.",
    ),
    t(
      "A failed first attempt with its own reference.",
      "Lượt đầu bị lỗi nhưng có mã riêng.",
    ),
    t("A later retry with a new reference.", "Lượt thử lại về sau có mã mới."),
  ],
  minutes: 36,
});
