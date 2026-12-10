import { originationLesson as lesson } from "./origination-foundation";
import { t } from "./model";

const controls = [
  "§§10.73–10.79",
  t(
    "Read how independent review and timely exception reporting support controls; the pilot thresholds here are original classroom assumptions.",
    "Đọc cách rà soát độc lập và báo ngoại lệ kịp thời hỗ trợ kiểm soát; các ngưỡng trong bài chỉ là giả định.",
  ),
] as const;
const remedial = [
  "§§10.80–10.83",
  t(
    "Identify why an institution needs a defined process for troubled exposures.",
    "Xác định vì sao cần quy trình riêng để xử lý các khoản tín dụng gặp khó khăn.",
  ),
] as const;
export const monitoringDecisions = [
  lesson(
    "design-a-watch-floor-and-a-separate-stop-rule",
    t(
      "Watch thresholds, stop thresholds, and boundary values",
      "Ngưỡng theo dõi, ngưỡng dừng và giá trị đúng tại ngưỡng",
    ),
    [
      t(
        "A watch rule triggers additional review; a stop rule halts a defined new action. An evidence gate is a minimum condition for using the metric at all. A measure can pass its numerical rule while failing the evidence gate. The comparison operator is part of the rule.",
        "Ngưỡng theo dõi yêu cầu rà thêm; ngưỡng dừng chặn một hoạt động mới đã xác định. Điều kiện chứng từ quy định khi nào được dùng chỉ tiêu. Chỉ tiêu có thể đạt về con số nhưng không đủ căn cứ để sử dụng. Dấu so sánh là một phần của quy tắc.",
      ),
      t(
        "Write the source, unit, cutoff, direction and whether equality triggers each action. Evaluate gates separately and record every reason, not merely the first. Keep the decision owner and allowed servicing activities explicit.",
        "Ghi nguồn, đơn vị, kỳ chốt, chiều so và trường hợp đúng bằng ngưỡng có kích hoạt hay không. Kiểm riêng từng điều kiện và lưu mọi lý do, không chỉ lý do đầu tiên. Nêu người quyết và việc phục vụ khách vẫn được phép.",
      ),
      t(
        "Do not round before testing. A rounded value can hide a strict breach. If inputs are missing, use the defined unknown route rather than declaring a numerical pass.",
        "Không làm tròn trước khi kiểm. Số làm tròn có thể che vi phạm ngưỡng nghiêm ngặt. Khi thiếu đầu vào, chuyển theo quy trình chưa rõ thay vì ghi đã đạt.",
      ),
    ],
    [
      t(
        "A pilot watches lateness at 20% or more and stops new commitments only above 30%, with at least 80% verified coverage. At 30% lateness and 85% coverage, watch applies but the lateness stop does not.",
        "Đợt thử theo dõi tăng cường khi chậm từ 20%, chỉ dừng cam kết mới khi trên 30%, và yêu cầu độ bao phủ ít nhất 80%. Chậm 30% và độ bao phủ 85% thì cần theo dõi, chưa dừng do tỷ lệ chậm.",
      ),
      t(
        "At 31% lateness and full evidence, both rules trigger. At 30% with 75% coverage, evidence still blocks proceeding.",
        "Chậm 31% và đủ chứng từ thì kích hoạt cả hai. Chậm 30% nhưng bao phủ 75% thì vẫn bị chặn vì thiếu căn cứ.",
      ),
    ],
    [
      t(
        "The stop threshold is strictly above 25%. The latest count is 13 late out of 51 known, with coverage 51 out of 55 and a minimum of 90%. Does the pilot pass both tests?",
        "Ngưỡng dừng là trên 25%. Có 13 chậm trên 51 trường hợp đã rõ, độ bao phủ 51 trên 55 và yêu cầu ít nhất 90%. Có đạt cả hai phép kiểm không?",
      ),
      t(
        "Coverage passes: 51/55 is about 92.7%. Lateness is 13/51, above 25%; check 13 × 4 = 52 > 51. The stop applies.",
        "Bao phủ đạt: 51/55 khoảng 92,7%. Tỷ lệ chậm 13/51 vượt 25%; kiểm bằng 13 × 4 = 52 > 51. Phải dừng.",
      ),
    ],
    [
      t(
        "What happens at exactly 25% under a rule that stops only above 25%?",
        "Với quy tắc chỉ dừng khi trên 25%, đúng 25% thì sao?",
      ),
      t(
        "This rule does not trigger; check other gates.",
        "Quy tắc này chưa kích hoạt; vẫn kiểm các điều kiện khác.",
      ),
      t(
        "This rule always triggers at equality.",
        "Quy tắc này luôn kích hoạt khi bằng ngưỡng.",
      ),
      t(
        "The result cannot be compared with a strict threshold.",
        "Không thể so giá trị đó với ngưỡng nghiêm ngặt.",
      ),
    ],
    t(
      "The strict comparison excludes equality; it says nothing about independent gates.",
      "Dấu lớn hơn không tính trường hợp bằng; các điều kiện khác vẫn độc lập.",
    ),
    controls,
  ),
  lesson(
    "choose-workout-actions-from-updated-affordability",
    t(
      "Repayment plans and affordability in a workout",
      "Kế hoạch trả nợ và khả năng chi trả khi xử lý khoản khó khăn",
    ),
    [
      t(
        "A workout is an organized effort to manage a troubled exposure. A revised repayment plan can adjust timing but does not create operating cash. Affordability compares dated feasible payments with updated resources after necessary expenses.",
        "Xử lý khoản vay khó khăn là quy trình quản lý khoản có vấn đề. Lịch trả sửa đổi có thể đổi thời điểm nhưng không tạo ra tiền từ hoạt động. Khả năng chi trả phải so khoản trả theo ngày với nguồn tiền cập nhật sau chi phí cần thiết.",
      ),
      t(
        "Compare unchanged terms, a justified proposal, and a downside case. Document evidence supporting the source and date. Keep old terms until an authorized plan becomes effective. Verify how the next repayment is measured under the approved schedule.",
        "So lịch giữ nguyên, phương án sửa có căn cứ và kịch bản bất lợi. Lưu chứng từ cho nguồn tiền và ngày về. Giữ lịch cũ đến khi phương án được cấp thẩm quyền duyệt và có hiệu lực. Xác minh cách đo kỳ trả tiếp theo theo lịch được duyệt.",
      ),
      t(
        "A lower near-term installment can leave a larger shortfall later. A promise to recover sales is not recovered sales, and an approval should not be inferred from a preliminary discussion.",
        "Trả ít hơn kỳ tới có thể làm thiếu nhiều hơn ở kỳ sau. Hứa doanh số phục hồi không phải đã phục hồi; một buổi bàn sơ bộ không phải quyết định duyệt.",
      ),
    ],
    [
      t(
        "Cash after necessary costs is 3 and 4 million VND in two periods. The old schedule is 4 and 4 million. A plan of 3 and 5 million fixes period one but leaves period two short by 1 million if there is no carryover.",
        "Tiền sau chi phí cần thiết là 3 và 4 triệu đồng trong hai kỳ. Lịch cũ trả 4 và 4 triệu. Lịch 3 và 5 triệu giải quyết kỳ đầu nhưng kỳ sau thiếu 1 triệu nếu không có tiền chuyển kỳ.",
      ),
      t(
        "An additional verified 1 million arriving before the second due date would close this modeled gap; document its source and still require approval.",
        "Nếu có thêm 1 triệu đã xác minh về trước hạn kỳ hai thì bù được phần thiếu trong mô hình; vẫn phải lưu nguồn tiền và xin duyệt.",
      ),
    ],
    [
      t(
        "A customer can pay at most 2, 4 and 4 million in three months, with no carryover. The proposed plan is 2, 3 and 5 million. Identify the failing period and say why the plan is not yet effective.",
        "Khách trả tối đa 2, 4 và 4 triệu trong ba tháng, không chuyển tiền dư sang kỳ sau. Phương án là 2, 3 và 5 triệu. Nêu kỳ không đạt và vì sao lịch chưa có hiệu lực.",
      ),
      t(
        "Month three is short by 1 million. The proposal needs current verified evidence and an authorized effective decision, not just a reduced first payment.",
        "Tháng ba thiếu 1 triệu. Phương án cần chứng từ hiện hành và quyết định đúng thẩm quyền có hiệu lực, không chỉ giảm tiền kỳ đầu.",
      ),
    ],
    [
      t(
        "Does offering a reduced next installment by itself resolve the exposure?",
        "Chỉ đề nghị giảm số phải trả kỳ tới có giải quyết được khoản vay không?",
      ),
      t(
        "No; reassess the entire dated plan and verify approval.",
        "Không; đánh giá toàn bộ lịch có ngày và xác minh phê duyệt.",
      ),
      t(
        "Yes, as long as the next installment is smaller.",
        "Có, miễn kỳ tới trả ít hơn.",
      ),
      t(
        "Yes, even if the proposed plan remains unapproved.",
        "Có, kể cả lịch đề xuất chưa được duyệt.",
      ),
    ],
    t(
      "Timing can move the cash gap rather than remove it, and a proposal is not an approved plan.",
      "Đổi lịch có thể chỉ dời chỗ thiếu tiền, và đề xuất chưa phải lịch đã duyệt.",
    ),
    remedial,
  ),
  lesson(
    "separate-problem-loan-recovery-from-write-off",
    t(
      "Recoveries, balances, and write-offs",
      "Thu hồi, số dư và xóa sổ kế toán",
    ),
    [
      t(
        "A recovery is money actually collected from a troubled exposure or its recovery sources. A write-off reduces the carrying amount under an institution's accounting policy. It is not a cash payment. Treatment of contractual claims is a separate matter.",
        "Thu hồi là tiền thực thu được từ khoản vay có vấn đề hoặc nguồn thu hồi liên quan. Xóa sổ làm giảm giá trị ghi sổ theo chính sách kế toán của tổ chức, không phải khách đã trả tiền. Việc xử lý quyền đòi theo hợp đồng là vấn đề riêng.",
      ),
      t(
        "Reconcile beginning balance, payments, other movements and closing balance. Show recoveries and write-offs on distinct rows. If evaluating portfolio performance, retain closed and written-off exposures in the historical cohort and report them as separate statuses.",
        "Đối chiếu số dư đầu kỳ, trả nợ, các biến động khác và số dư cuối kỳ. Ghi thu hồi và xóa sổ ở hai dòng khác nhau. Khi đánh giá kết quả danh mục, giữ các khoản đã đóng hoặc xóa sổ trong nhóm lịch sử và báo từng trạng thái riêng.",
      ),
      t(
        "A lower overdue balance after a write-off does not establish that original customers paid more. Classification and reporting details depend on the stated policy; this lesson only separates ledger effects and cash.",
        "Dư quá hạn thấp hơn sau xóa sổ không chứng minh khách trước đây trả nhiều hơn. Chi tiết phân loại, báo cáo tùy chính sách được nêu; bài này chỉ tách tác động ghi sổ khỏi dòng tiền.",
      ),
    ],
    [
      t(
        "A book shows 12 million VND in troubled balances. The institution recovers 2 million and writes off 5 million. With no other change, balance falls to 5 million but only 2 million arrived as cash.",
        "Sổ ghi 12 triệu đồng ở các khoản khó khăn. Tổ chức thu hồi 2 triệu và xóa sổ 5 triệu. Không có thay đổi khác, số dư còn 5 triệu nhưng chỉ có 2 triệu tiền thực thu.",
      ),
      t(
        "If a previously written-off asset later pays 1 million, report that cash recovery distinctly from curing an active overdue account.",
        "Nếu sau đó thu 1 triệu từ khoản từng xóa sổ, báo riêng tiền thu hồi này, không gộp vào khoản đang quá hạn trở lại bình thường.",
      ),
    ],
    [
      t(
        "The opening troubled balance is 20 million VND. There are no new cases, cash recovery is 3 million and write-offs are 9 million. Report cash recovered and closing carrying balance.",
        "Số dư khó khăn đầu kỳ là 20 triệu đồng. Không phát sinh mới, thu tiền 3 triệu và xóa sổ 9 triệu. Báo số tiền thu và giá trị còn ghi sổ cuối kỳ.",
      ),
      t(
        "Cash recovery is 3 million. Closing carrying balance is 20 − 3 − 9 = 8 million. The full 12 million decline is not payment.",
        "Tiền thu hồi 3 triệu. Giá trị ghi sổ cuối kỳ 20 − 3 − 9 = 8 triệu. Không phải cả 12 triệu giảm đều là tiền trả.",
      ),
    ],
    [
      t(
        "Which movement should not be recorded as cash recovery?",
        "Biến động nào không ghi là tiền thu hồi?",
      ),
      t(
        "An accounting write-off without any receipt.",
        "Xóa sổ kế toán không kèm khoản thu.",
      ),
      t(
        "A verified remittance by a borrower.",
        "Khoản chuyển tiền đã xác minh từ người vay.",
      ),
      t(
        "Cash proceeds from a verified recovery sale.",
        "Tiền thu từ việc bán để thu hồi đã xác minh.",
      ),
    ],
    t(
      "A ledger reduction can occur with no cash received.",
      "Số dư trên sổ có thể giảm mà không nhận được tiền.",
    ),
    remedial,
  ),
  lesson(
    "define-restart-evidence-independently-of-metric-repair",
    t(
      "Evidence needed to restart a paused pilot",
      "Bằng chứng cần có để mở lại đợt thử đã tạm dừng",
    ),
    [
      t(
        "A pause disables a specified activity while issues are investigated. Review eligibility means the evidence package can be considered for restart. Restart authorization is a separate recorded decision with a scope and effective time.",
        "Tạm dừng là khóa một hoạt động đã nêu để kiểm tra vấn đề. Đủ điều kiện xem xét nghĩa là hồ sơ bằng chứng đã có thể được đưa ra rà. Cho mở lại là quyết định riêng, có ghi phạm vi và thời điểm hiệu lực.",
      ),
      t(
        "List every reason for the pause and the evidence required for resolution. Recompute the original measures without silently changing their definitions, then retest current and proposed exposure. An independent reviewer checks remaining restrictions and determines whether to authorize a limited restart.",
        "Liệt kê mọi lý do dừng và chứng từ cần để xử lý từng lý do. Tính lại chỉ tiêu gốc không âm thầm đổi định nghĩa, rồi kiểm số dư và việc định làm ở hiện tại. Người rà độc lập xem hạn chế còn lại và quyết định có cho mở lại trong phạm vi giới hạn không.",
      ),
      t(
        "Do not silently expand the pilot when readiness improves. Existing borrowers still need servicing and notices while new commitments are paused. Preserve unsuccessful remediation attempts and superseded values.",
        "Không âm thầm mở rộng khi các chỉ tiêu tốt lên. Khách đang vay vẫn cần được phục vụ và nhận thông báo khi cam kết mới dừng. Giữ cả các lần khắc phục chưa thành công và các số cũ đã được thay.",
      ),
    ],
    [
      t(
        "A file correction restores coverage to its floor, but the newest portfolio still exceeds the dependency cap. The coverage finding is resolved, while the cap still blocks restart. Continue servicing, with no new approvals.",
        "Sửa tệp giúp độ bao phủ trở lại đúng mức sàn, nhưng danh mục mới nhất vẫn vượt trần phụ thuộc. Đã xử lý thiếu độ bao phủ, còn trần vẫn chặn mở lại. Tiếp tục phục vụ khách hiện có, chưa duyệt khoản mới.",
      ),
      t(
        "If a later check clears both at the same cutoff, send for independent approval; do not start new commitments when the checks alone pass.",
        "Nếu lần kiểm sau đạt cả hai tại cùng mốc, chuyển người độc lập duyệt; chưa nhận cam kết mới chỉ vì phép kiểm đã đạt.",
      ),
    ],
    [
      t(
        "All three controls now pass, but signed approval only covers one merchant channel starting next Monday. What may the team do this Friday and next Monday?",
        "Cả ba kiểm soát đã đạt, nhưng quyết định ký chỉ cho thử một kênh từ thứ Hai tới. Nhóm được làm gì thứ Sáu này và thứ Hai?",
      ),
      t(
        "On Friday continue servicing and maintain the pause on new commitments. Starting Monday, act only within the authorized channel if the approval and conditions still hold.",
        "Thứ Sáu vẫn phục vụ khách cũ và dừng cam kết mới. Từ thứ Hai chỉ thực hiện trong kênh đã được duyệt nếu quyết định và điều kiện vẫn còn hiệu lực.",
      ),
    ],
    [
      t(
        "When do passing metrics amount to restart authorization?",
        "Khi nào các chỉ tiêu đạt đồng nghĩa với quyền mở lại?",
      ),
      t(
        "Only when the documented authority approves within the required scope and time.",
        "Chỉ khi người có thẩm quyền đã duyệt đúng phạm vi và thời điểm.",
      ),
      t(
        "Immediately after correcting any one data field.",
        "Ngay sau khi sửa một trường dữ liệu bất kỳ.",
      ),
      t(
        "As soon as a single indicator turns green.",
        "Ngay khi một chỉ số chuyển xanh.",
      ),
    ],
    t(
      "Readiness evidence informs the decision; it cannot substitute for authorization.",
      "Bằng chứng đủ điều kiện hỗ trợ quyết định chứ không thay thẩm quyền.",
    ),
    controls,
  ),
];
