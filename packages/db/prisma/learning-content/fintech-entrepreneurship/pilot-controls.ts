import { fintechLesson, fintechPractice, source, sources, t } from "./model";

export const pilotControls = fintechLesson({
  key: "pause-new-lending-without-dropping-existing-customers",
  title: t(
    "Workshop: Decide when to pause a credit pilot",
    "Thực hành: Quyết định khi nào phải dừng cấp mới trong đợt thử tín dụng",
  ),
  concept: t(
    "Risk appetite describes how much risk an organization is willing to accept in pursuing an objective. A pilot limit turns that statement into a measurable boundary. A warning calls for investigation; a stop rule prevents additional commitments until specified evidence and approval are in place. Pausing new activity does not remove obligations to existing customers. Data completeness can be a stop condition even when observed outcomes look acceptable.",
    "Khẩu vị rủi ro nói tổ chức sẵn sàng chấp nhận rủi ro tới đâu để đạt mục tiêu. Giới hạn đợt thử chuyển ý đó thành ranh giới đo được. Cảnh báo yêu cầu kiểm tra; quy tắc dừng chặn cam kết mới cho đến khi đủ bằng chứng và có người duyệt. Dừng cấp mới không xóa trách nhiệm với khách hiện có. Thiếu dữ liệu có thể buộc dừng ngay cả khi kết quả đã biết có vẻ đạt.",
  ),
  method: t(
    "Write each rule with a measure, population, cutoff, comparator, owner, action and restart evidence. First check that the measure is fit for the decision. For day-30 repayment, use only the original group that has reached day 30. For a portfolio exposure cap across the pilot, use all current exposure, even from newer loans. Treat late, on time, not yet mature and unresolved as different states. Apply gates separately; do not average them into one score.",
    "Mỗi quy tắc cần ghi chỉ số, nhóm được tính, thời điểm chốt, cách so ngưỡng, người chịu trách nhiệm, việc phải làm và bằng chứng để mở lại. Trước hết kiểm chỉ số có phù hợp với quyết định không. Khi đo trả nợ ở ngày thứ 30, chỉ dùng nhóm gốc đã đủ 30 ngày. Khi kiểm trần dư nợ toàn đợt thử, tính mọi dư nợ hiện có, kể cả khoản mới hơn. Tách trả chậm, đúng hạn, chưa đủ tuổi và chưa rõ. Xét riêng từng điều kiện, không gộp thành điểm trung bình.",
  ),
  worked: t(
    "A day-30 cohort has ten loans. Seven statuses are resolved and one of those is late. Its observed late rate is about 14.3%, while coverage is only 70%. If the pilot requires coverage of at least 85%, pause new commitments immediately even though the observed late rate is below 20%. Record how missing receipts will be reconciled and who must sign off. Do not contact all three unresolved customers as though they had been verified late.",
    "Nhóm đủ 30 ngày có mười khoản vay. Đã rõ trạng thái bảy khoản, trong đó một trả chậm. Tỷ lệ chậm trong số đã rõ khoảng 14,3%, nhưng chỉ có dữ liệu cho 70%. Nếu đợt thử yêu cầu ít nhất 85% có dữ liệu, dừng cam kết mới dù tỷ lệ chậm quan sát dưới 20%. Ghi cách đối chiếu khoản thu còn thiếu và ai phải xác nhận. Không liên hệ ba khách chưa rõ như thể đã xác minh họ trả chậm.",
  ),
  variation: t(
    "A newer loan group has not reached the first measurement date but already contributes to a shared-platform exposure limit. Excluding it from the late-rate denominator is correct; excluding the same loans from the live concentration measure would understate exposure. Always write which denominator serves each decision.",
    "Nhóm vay mới chưa đến ngày đo đầu tiên, nhưng dư nợ đã tính vào giới hạn phụ thuộc chung một nền tảng. Loại nhóm này khỏi mẫu số tỷ lệ chậm là đúng; loại cả khỏi chỉ số tập trung hiện tại sẽ làm thấp dư nợ. Luôn ghi mẫu số nào dùng cho quyết định nào.",
  ),
  practice: [
    t(
      `Open [the synthetic pilot roster](${fintechPractice}/credit-pilot-gates.csv) in a spreadsheet. There is one row per loan. Use only the first cohort at day 30 for payment outcomes; ` +
        "`unresolved`" +
        ` means neither on time nor late has been verified. Calculate coverage, the late rate among verified outcomes, and lower and upper late-rate bounds for the full first cohort. Then calculate the platform group's share of all outstanding exposure across both cohorts. Apply four fictional decisions: pause if coverage is below 85%; pause if the observed late rate is above 20%; pause if the platform share exceeds 40%; otherwise continue only if no active pause remains. Write a short decision note naming one immediate action for existing borrowers, the evidence needed to clear each breached rule, and an approver independent from day-to-day origination.`,
      `Mở [danh sách khoản vay giả lập](${fintechPractice}/credit-pilot-gates.csv) trong bảng tính. Mỗi dòng là một khoản vay. Chỉ dùng nhóm đầu ở ngày thứ 30 để xem trả nợ; ` +
        "`unresolved`" +
        ` nghĩa là chưa xác minh đúng hạn hay trả chậm. Tính tỷ lệ có dữ liệu, tỷ lệ chậm trong số đã rõ, rồi tính cận dưới và cận trên của tỷ lệ chậm cho cả nhóm đầu. Sau đó tính tỷ trọng dư nợ nhóm phụ thuộc nền tảng trong tổng dư nợ của cả hai nhóm giải ngân. Áp dụng quy tắc giả định: dừng nếu tỷ lệ có dữ liệu dưới 85%; dừng nếu tỷ lệ chậm quan sát trên 20%; dừng nếu tỷ trọng nền tảng vượt 40%; chỉ tiếp tục khi không còn lý do dừng nào. Viết ghi chú ngắn: một việc cần làm ngay cho khách hiện có, bằng chứng để gỡ từng lý do dừng và người phê duyệt độc lập với nhóm cấp khoản vay hằng ngày.`,
    ),
    t(
      "The first cohort has six verified outcomes in eight loans: 75% coverage. One of the six verified outcomes is late (about 16.7%); the full-cohort bounds are 1/8 = 12.5% and 3/8 = 37.5%. Across both groups, platform exposure is 72 million of 155 million VND (about 46.5%). Pause new commitments: the coverage and concentration gates both fail, even though the observed late trigger does not fire. Keep routine servicing and reconcile the two unresolved payments without labeling them delinquent. To reach 85% coverage, at least one unresolved status must be verified (7/8 = 87.5%), then recompute the late rate and bounds. Reconcile all recorded balances and show verified platform exposure is at or below the cap, or formally redesign the pilot limits before any restart. Both results and the authorized risk reviewer's sign-off belong in the decision record.",
      "Nhóm đầu có sáu khoản đã rõ trong tám khoản: độ phủ 75%. Một trong sáu khoản đã rõ trả chậm (khoảng 16,7%); cận cho cả nhóm là 1/8 = 12,5% và 3/8 = 37,5%. Tính chung hai nhóm, dư nợ phụ thuộc nền tảng là 72 triệu trên 155 triệu đồng (khoảng 46,5%). Dừng cam kết mới vì không đạt độ phủ và vượt giới hạn tập trung, dù tỷ lệ chậm quan sát chưa chạm điều kiện dừng. Tiếp tục phục vụ khách và đối chiếu hai khoản chưa rõ, không gắn nhãn trả chậm. Muốn đạt 85%, xác minh ít nhất thêm một trạng thái (7/8 = 87,5%), rồi tính lại tỷ lệ chậm và các cận. Đối chiếu toàn bộ số dư và chứng minh dư nợ nền tảng đã về đúng hoặc dưới trần; nếu cần thiết kế lại giới hạn, phải qua quy trình riêng trước khi mở lại. Lưu cả hai kết quả và xác nhận của người có thẩm quyền quản trị rủi ro.",
    ),
  ],
  reading: source(
    sources.credit,
    "Basel CRI10, paragraphs 10.76–10.82: limits, escalation and early action",
    t(
      "Find where a breach reaches an independent decision-maker and where the existing exposures still receive remedial attention. The exercise limits are fictional.",
      "Tìm chỗ vi phạm được chuyển người có thẩm quyền độc lập và chỗ vẫn phải xử lý các khoản hiện có. Giới hạn trong bài là giả định.",
    ),
  ),
  check: [
    t(
      "Verification clears the data coverage breach, but platform exposure is still above the concentration limit. What can resume?",
      "Đã gỡ vi phạm về tỷ lệ có dữ liệu, nhưng dư nợ nền tảng vẫn vượt giới hạn tập trung. Việc gì có thể tiếp tục?",
    ),
    t(
      "Continue servicing existing loans, but leave new commitments paused.",
      "Tiếp tục phục vụ khoản hiện có, nhưng vẫn dừng cam kết mới.",
    ),
    t(
      "Resume new lending because correcting any one condition clears the whole pause.",
      "Cấp mới trở lại vì sửa một điều kiện là gỡ toàn bộ lý do dừng.",
    ),
    t(
      "Stop accepting repayments from existing customers until the limit changes.",
      "Ngừng nhận tiền trả nợ của khách hiện có đến khi giới hạn đổi.",
    ),
  ],
  explanation: t(
    "Each active stop condition must be cleared and authorized before restart. Existing servicing does not depend on being allowed to make new commitments.",
    "Phải gỡ từng lý do dừng còn hiệu lực và có người duyệt trước khi mở lại. Việc phục vụ khách hiện có không phụ thuộc quyền cấp cam kết mới.",
  ),
  minutes: 31,
  workshop: true,
});
