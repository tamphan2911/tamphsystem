import { crowdLesson, t } from "./model";

export const readingPayoutQueue = crowdLesson({
  key: "reconcile-payout-queue-inflows-and-capacity",
  title: t(
    "Faster checkout can make the payout queue longer",
    "Thanh toán nhanh hơn có thể làm hàng chờ chuyển tiền dài hơn",
  ),
  concept: t(
    "A queue grows when arrivals outpace work removed. Distinguish daily inflow and completed work from the stock still waiting at day-end. Improving one stage can raise the load on the next; it does not guarantee faster completion across the whole platform.",
    "Hàng chờ dài ra khi hồ sơ mới vào nhanh hơn số xử lý xong. Phân biệt số vào, số ra trong ngày với số còn chờ cuối ngày. Cải thiện một khâu có thể tăng tải cho khâu sau, không bảo đảm toàn bộ quy trình nhanh hơn.",
  ),
  method: t(
    "Foundry opens Monday with 18 eligible payouts awaiting routine processing. New eligible items arrive before the daily processing window. No disputes, expirations or reopened cases are in this queue. A team can complete up to 12 each day, but not more than the work available. Count only completed payouts as exits.",
    "Sáng thứ Hai Foundry có 18 khoản đủ điều kiện đang chờ chuyển theo quy trình thường. Hồ sơ mới đủ điều kiện vào trước giờ xử lý mỗi ngày. Hàng chờ này không có tranh chấp, hết hạn hay hồ sơ mở lại. Nhóm xử lý tối đa 12 khoản một ngày nhưng không thể xử lý hơn số đang có. Chỉ tính khoản đã chuyển xong là ra khỏi hàng.",
  ),
  worked: t(
    "| Day | Waiting at open | New eligible | Completed | Waiting at close |\n| --- | ---: | ---: | ---: | ---: |\n| Mon | 18 | 10 | 12 | 16 |\n| Tue | 16 | 16 | 12 | 20 |\n| Wed | 20 | 20 | 12 | 28 |\n\nWaiting at close equals opening plus arrivals minus completions. Over three days, 46 enter and 36 exit, so the initial 18 grow by 10 to 28. Completed work stays at capacity even as the queue grows. Neither its size nor its growth tells you the age of the oldest item; that needs timestamps.",
    "| Ngày | Đầu ngày | Mới đủ điều kiện | Đã chuyển xong | Cuối ngày |\n| --- | ---: | ---: | ---: | ---: |\n| Thứ Hai | 18 | 10 | 12 | 16 |\n| Thứ Ba | 16 | 16 | 12 | 20 |\n| Thứ Tư | 20 | 20 | 12 | 28 |\n\nSố cuối ngày bằng đầu ngày cộng hồ sơ mới trừ khoản đã chuyển xong. Ba ngày có 46 khoản vào và 36 khoản ra, nên từ 18 tăng thêm 10 thành 28. Nhóm vẫn xử lý hết công suất dù hàng chờ dài thêm. Số đang chờ và mức tăng không cho biết hồ sơ lâu nhất đã đợi bao lâu; muốn biết phải xem thời điểm từng hồ sơ.",
  ),
  variationTitle: t(
    "Check whether temporary staffing clears the backlog",
    "Tăng người tạm thời có giải quyết hết tồn không?",
  ),
  variation: t(
    "Keeping the arrivals fixed but raising capacity to 16 gives closes of 12, 12 and 16. Wednesday still ends with 16 waiting. To check service, report both the stock and a dated count of items past the promised processing window. Do not imply age improves because the stock shrank.",
    "Giữ số vào như cũ nhưng nâng năng lực lên 16 thì số cuối ngày lần lượt là 12, 12 và 16. Thứ Tư vẫn còn 16 khoản. Muốn đo chất lượng phục vụ, báo cả số đang chờ và số đã quá thời gian xử lý đã hẹn tại mốc chốt. Hàng chờ ngắn hơn chưa chứng minh thời gian đợi đã giảm.",
  ),
  practice: [
    t(
      "On Thursday the original queue opens at 28. Nine enter and 20 can be processed. On Friday nobody enters and capacity is also 20. Report actual completions and the closing stock on both days.",
      "Thứ Năm hàng chờ gốc có 28 khoản. Thêm chín khoản, nhóm xử lý được tối đa 20. Thứ Sáu không có khoản mới và năng lực vẫn 20. Báo số thực chuyển và số còn cuối từng ngày.",
    ),
    t(
      "Thursday completes 20 and closes at 17. Friday can complete only 17 because no new work arrives, so the queue closes at zero. The unused three slots do not represent three additional payouts.",
      "Thứ Năm chuyển xong 20, còn 17. Thứ Sáu chỉ chuyển được 17 do không có khoản mới, nên cuối ngày hết hàng chờ. Ba suất năng lực chưa dùng không phải ba khoản đã chuyển.",
    ),
  ],
  check: [
    t(
      "Which measurement distinguishes a small queue of old items from a small queue of fresh items?",
      "Chỉ tiêu nào phân biệt hàng chờ ngắn toàn hồ sơ cũ với hàng chờ ngắn toàn hồ sơ mới?",
    ),
    t(
      "Waiting time from the recorded eligibility timestamp.",
      "Thời gian đợi tính từ lúc ghi nhận đủ điều kiện.",
    ),
    t("Only the closing count.", "Chỉ số còn cuối ngày."),
    t("Only the advertised fee.", "Chỉ phí công bố."),
  ],
  minutes: 34,
});
