import { crowdLesson, t } from "./model";

export const readingGovernanceEscalation = crowdLesson({
  key: "prioritize-control-exceptions-without-ignoring-exposure",
  title: t(
    "Old, urgent and large are different reasons to escalate",
    "Lâu, khẩn và nhiều tiền là ba lý do chuyển xử lý khác nhau",
  ),
  concept: t(
    "Queue age and financial exposure measure different risks. Define escalation rules before ranking cases, keep safety and already-due obligations visible, and identify the action needed. Moving a case to the top of an investigation queue does not relax any payout control.",
    "Tuổi hồ sơ và số tiền liên quan phản ánh các rủi ro khác nhau. Đặt tiêu chí chuyển xử lý trước khi xếp hạng, không bỏ qua khoản sắp đến hạn hay nguy cơ chi nhầm, và ghi bước cần làm. Ưu tiên điều tra không có nghĩa nới điều kiện chuyển tiền.",
  ),
  method: t(
    "At day 20, Foundry can assign an investigator to two cases. Fictional rules escalate any unresolved destination change when release is planned that day. Among other held payouts, flag any cash discrepancy above 10 million VND or waiting at least seven elapsed days. The first rule has precedence; for the remaining slot, choose the older flagged case.",
    "Ngày 20, Foundry chỉ bố trí được người điều tra hai hồ sơ. Quy tắc giả định chuyển xử lý ngay khi chưa xác minh đổi tài khoản mà dự kiến chi trong ngày. Trong các khoản giữ khác, đánh dấu nếu lệch tiền trên 10 triệu đồng hoặc đã đợi ít nhất bảy ngày. Điều kiện tài khoản được ưu tiên trước; suất còn lại dành cho hồ sơ được đánh dấu chờ lâu hơn.",
  ),
  worked: t(
    "| Case | Evidence | Waiting | Decision |\n| --- | --- | ---: | --- |\n| G1 | Destination changed; proposed release today | 1 day | First investigation; stop execution |\n| G2 | Cash gap of 13 million | 3 days | Flag by exposure; investigate next after older flagged cases |\n| G3 | Missing independent approval | 8 days | Second investigation, by age |\n| G4 | Verified dispute on a separate order; no release today | 2 days | Maintain routine hold; record next evidence |\n\nG3 outranks G2 for the second slot because the policy uses age between flagged nonurgent cases. Notify a manager of any deferred exposure. These priorities specify who investigates, not what can be released.",
    "| Hồ sơ | Chứng từ hoặc vướng mắc | Đã đợi | Quyết định |\n| --- | --- | ---: | --- |\n| G1 | Đổi tài khoản, dự kiến chi hôm nay | 1 ngày | Điều tra trước, dừng lệnh chuyển |\n| G2 | Lệch tiền 13 triệu | 3 ngày | Đánh dấu do số tiền; điều tra sau các hồ sơ được đánh dấu chờ lâu hơn |\n| G3 | Chưa duyệt độc lập | 8 ngày | Điều tra thứ hai, theo thời gian chờ |\n| G4 | Tranh chấp ở một đơn riêng, hôm nay không chi | 2 ngày | Tiếp tục giữ theo quy trình, ghi chứng từ cần bổ sung |\n\nG3 đứng trước G2 cho suất thứ hai vì quy chế dùng tuổi hồ sơ để xếp các ca đã đánh dấu không khẩn. Báo quản lý phần rủi ro còn phải hoãn. Thứ tự này chỉ quyết định ai điều tra, không quyết định khoản được chuyển.",
  ),
  variationTitle: t(
    "Exact thresholds have consequences",
    "Đạt đúng ngưỡng có thể cho quyết định khác nhau",
  ),
  variation: t(
    "A 10-million difference is not above 10 under the rule, but a case exactly seven days old meets the age criterion. State the comparator and cutoff in writing to avoid two teams applying different policies. If the context demands an exception, record who approved it and why.",
    "Chênh đúng 10 triệu không phải trên 10 theo quy chế, nhưng hồ sơ vừa đủ bảy ngày đạt điều kiện thời gian. Ghi rõ dấu so sánh và mốc chốt để hai nhóm không áp khác nhau. Nếu phải xử lý ngoại lệ, lưu ai phê duyệt và lý do.",
  ),
  practice: [
    t(
      "G1 is independently verified before the review opens and no longer urgent. G2 has waited ten days while G3 has waited eight. No other facts change. Which two held cases get the investigator, and why?",
      "G1 được xác minh độc lập trước lúc bắt đầu rà soát nên không còn khẩn. G2 đã đợi mười ngày, G3 đợi tám ngày. Không có thay đổi khác. Hai hồ sơ nào được điều tra và vì sao?",
    ),
    t(
      "G2 and G3 are both flagged and are ordered by their new ages, so G2 goes first. No claim is made about G1 being authorized: other release checks still apply.",
      "G2 và G3 đều được đánh dấu, xếp theo thời gian chờ mới nên G2 trước. Chưa kết luận G1 được duyệt chuyển: vẫn phải qua các bước kiểm tra khác.",
    ),
  ],
  check: [
    t(
      "Does being first in the investigation queue permit skipping destination verification?",
      "Đứng đầu hàng điều tra có cho bỏ bước xác minh tài khoản không?",
    ),
    t(
      "No; prioritization changes the order of checking, not the evidence standard.",
      "Không; ưu tiên đổi thứ tự kiểm tra, không đổi yêu cầu chứng từ.",
    ),
    t(
      "Yes, as long as the amount is below the ledger balance.",
      "Có nếu số tiền thấp hơn số dư sổ.",
    ),
    t(
      "Yes, if no other case was urgent.",
      "Có nếu không có hồ sơ khác khẩn hơn.",
    ),
  ],
  minutes: 34,
});
