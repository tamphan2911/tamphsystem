import { crowdLesson, t } from "./model";

export const readingPlatformQueue = crowdLesson({
  key: "compare-a-public-queue-rule-with-matched-opportunity",
  title: t(
    "A fair-looking queue can leave compatible slots unused",
    "Xếp hàng có vẻ công bằng vẫn có thể bỏ trống suất phù hợp",
  ),
  concept: t(
    "Match design balances predictable treatment, use of capacity, and access for people with few options. A single aggregate match rate cannot tell whether a rule favors flexible participants or leaves some eligible people behind. Explain the rule before the queue opens and compare alternatives on the same requests.",
    "Cách ghép phải cân nhắc ba việc: người tham gia đoán trước được cách xử lý, suất còn trống được dùng hiệu quả, và người ít lựa chọn vẫn có cơ hội. Tỷ lệ ghép chung không nói được quy tắc ưu tiên người linh hoạt hay bỏ sót ai đủ điều kiện. Hãy công bố quy tắc trước khi mở hàng chờ rồi so các phương án trên cùng yêu cầu.",
  ),
  method: t(
    "A partner has three pickup appointments: one morning, one midday and one evening. D1 can take midday or evening; D2 can take only midday; D3 can take only morning. All three requests are eligible and arrive in the order D1, D2, D3. The ordinary queue assigns each the first available acceptable slot, earliest in the day first. Each request can use at most one appointment.",
    "Đối tác có ba suất nhận hàng: sáng, trưa và tối. D1 nhận trưa hoặc tối; D2 chỉ nhận trưa; D3 chỉ nhận sáng. Cả ba đủ điều kiện, đến theo thứ tự D1, D2, D3. Hàng chờ thông thường cấp cho từng người suất sớm nhất trong ngày còn trống mà họ nhận được. Mỗi người tối đa một suất.",
  ),
  worked: t(
    "| Rule | Morning | Midday | Evening | Matched |\n| --- | --- | --- | --- | ---: |\n| Arrival order, earliest acceptable | D3 | D1 | Empty | 2 of 3 |\n| Reserve constrained slots first, then assign flexible requests | D3 | D2 | D1 | 3 of 3 |\n\nThe change does more than raise utilization. It preserves a match for D1 but moves it from noon to evening, which D1 accepted, not necessarily preferred. Specify how a participant can request only a preferred slot, how ties are broken, when assignments become final, and how released slots return to the queue.",
    "| Quy tắc | Sáng | Trưa | Tối | Đã ghép |\n| --- | --- | --- | --- | ---: |\n| Theo thứ tự đến, chọn suất phù hợp sớm nhất | D3 | D1 | Trống | 2 trên 3 |\n| Giữ chỗ cho người chỉ nhận được một suất, sau đó ghép người linh hoạt | D3 | D2 | D1 | 3 trên 3 |\n\nThay đổi không chỉ giúp dùng thêm suất. D1 vẫn được ghép nhưng phải chuyển từ trưa sang tối: D1 chấp nhận giờ tối, không có nghĩa thích giờ đó hơn. Cần nói rõ người tham gia có được chỉ chọn giờ ưa thích không, xử lý người ngang ưu tiên thế nào, khi nào chốt và đưa suất được trả lại về hàng chờ ra sao.",
  ),
  variationTitle: t(
    "Audit strategic declarations and preferences",
    "Kiểm tra cách khai lựa chọn và mức ưu tiên thật",
  ),
  variation: t(
    "If D1 says midday only when evening would actually work, reserving scarce slots for declared constraints can change incentives. Do not demand sensitive proof by default. Compare a published priority, practical verification where needed, and a fallback queue; record both match counts and acceptances after actual offers.",
    "Nếu D1 khai chỉ nhận trưa dù vẫn có thể nhận tối, quy tắc giữ chỗ theo hạn chế khai báo có thể làm người tham gia đổi cách khai. Không mặc định bắt họ nộp giấy tờ nhạy cảm. So cách công bố ưu tiên, xác minh khi cần và hàng chờ dự phòng; ghi cả số lượt ghép lẫn số người thật sự nhận suất.",
  ),
  practice: [
    t(
      "A new slot opens in the evening and D4 arrives after D3, able to take evening only. Keep the original assignments under arrival order. Can every participant be matched without changing D1's assignment? Identify the unused slot or unmatched request.",
      "Mở thêm một suất tối và D4 đến sau D3, chỉ nhận được tối. Giữ nguyên cách cấp suất theo thứ tự đến. Có ghép được cả bốn mà không đổi suất của D1 không? Chỉ ra suất trống hoặc yêu cầu chưa ghép.",
    ),
    t(
      "No. D1 still holds midday, so D2 has no acceptable slot. D3 holds morning and D4 can take one evening slot, leaving the other evening slot empty. To match everyone, D1 would have to agree to an evening slot so D2 can take midday.",
      "Không. D1 giữ suất trưa nên D2 không còn suất phù hợp. D3 giữ sáng, D4 lấy một suất tối và suất tối còn lại bỏ trống. Muốn ghép cả bốn, D1 phải đồng ý nhận suất tối để D2 lấy suất trưa.",
    ),
  ],
  check: [
    t(
      "What extra result should accompany the utilization improvement?",
      "Ngoài mức dùng suất tăng, nên báo thêm kết quả nào?",
    ),
    t(
      "Which people got which slots and whether those slots were acceptable or preferred.",
      "Ai được ghép suất nào và đó là suất chấp nhận được hay suất ưa thích.",
    ),
    t(
      "Only the number of sessions printed in the schedule.",
      "Chỉ số suất được in trên lịch.",
    ),
    t(
      "An assumption that all matched people are equally satisfied.",
      "Giả định mọi người được ghép đều hài lòng như nhau.",
    ),
  ],
  minutes: 37,
});
