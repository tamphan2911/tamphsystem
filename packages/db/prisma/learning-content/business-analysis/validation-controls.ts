import { baLesson, chapter, t } from "./model";

export const validationControls = [
  baLesson({
    key: "translate-service-authority-into-a-permission-matrix",
    title: t(
      "Specify who can see, submit, and approve a claim",
      "Xác định ai được xem, nộp và duyệt hồ sơ",
    ),
    minutes: 28,
    concept: t(
      "A permission matrix expresses who may carry out a business action on which record, and under what condition. A job role alone can be too broad: two reviewers may have identical job titles but different campus assignments. Separation of duties prevents one person from performing incompatible actions on the same case. A missing rule is an open decision, not an implicit permission.",
      "Ma trận phân quyền ghi rõ ai được làm gì với hồ sơ nào, và trong điều kiện nào. Chỉ ghi chức danh thường chưa đủ: hai người cùng làm công việc xét duyệt nhưng phụ trách hai cơ sở khác nhau. Nguyên tắc tách nhiệm vụ không cho một người kiêm hai bước xung đột trên cùng hồ sơ. Chỗ nào chưa có quy tắc thì cần xin quyết định, không tự hiểu là được phép.",
    ),
    method: t(
      "List the actions separately from the roles. For each action specify the record relationship, state and exclusions. Confirm any reporting access independently from permission to change a record. Ask the policy owner to resolve overlaps and document who can delegate, for how long and to whom.",
      "Liệt kê từng thao tác, không gộp theo vai trò. Với mỗi thao tác, ghi quan hệ với hồ sơ, trạng thái áp dụng và trường hợp loại trừ. Kiểm quyền xem báo cáo riêng với quyền sửa hồ sơ. Hỏi người phụ trách quy định để xử lý quyền chồng lấn; ghi ai được ủy quyền, ủy quyền cho ai và trong bao lâu.",
    ),
    reading: chapter(
      11,
      "Modelling functional requirements",
      t(
        "Use the distinction between actors and actions to read the matrix below.",
        "Dùng cách phân biệt vai trò với thao tác để đọc ma trận dưới đây.",
      ),
      [
        46,
        "Specify and Model Requirements and Designs",
        t(
          "Read the task purpose and note when a role constraint belongs in the model.",
          "Đọc mục đích của nhiệm vụ và xem khi nào cần thể hiện giới hạn của vai trò trong mô hình.",
        ),
      ],
    ),
    worked: t(
      "| Role or relationship | Read the file | Submit it | Approve it |\n| --- | --- | --- | --- |\n| Claimant named on the file | Yes | Yes, while Draft | No |\n| Assigned reviewer at the same campus | Yes | No | Yes, while Pending and not their own claim |\n| Unassigned reviewer | No | No | No |\n\nLan is both a claimant and a reviewer. She can submit her Draft claim but cannot approve it once it enters Pending. A colleague assigned to that claim at the same campus can approve it. A reviewer on another campus cannot even read the attachment.",
      "| Vai trò hoặc quan hệ với hồ sơ | Xem hồ sơ | Nộp hồ sơ | Duyệt hồ sơ |\n| --- | --- | --- | --- |\n| Người đứng tên | Có | Có, khi còn ở trạng thái Nháp | Không |\n| Người xét được phân công tại cùng cơ sở | Có | Không | Có, khi Chờ duyệt và không phải hồ sơ của mình |\n| Người xét không được phân công | Không | Không | Không |\n\nLan vừa có hồ sơ riêng vừa làm công việc xét duyệt. Lan nộp được hồ sơ khi còn là bản nháp, nhưng không thể tự duyệt khi hồ sơ chuyển sang Chờ duyệt. Đồng nghiệp được phân công tại cùng cơ sở có thể duyệt. Người xét ở cơ sở khác không được mở chứng từ.",
    ),
    variation: t(
      "A temporary backup may be necessary when the assigned reviewer is absent. A backup policy must specify the time window and case scope. An urgent deadline by itself does not authorize self-approval.",
      "Có thể cần người thay khi người xét chính vắng mặt. Quy tắc thay thế phải ghi rõ thời hạn và hồ sơ được giao. Sắp hết hạn không phải là lý do được tự duyệt hồ sơ của mình.",
    ),
    practice: [
      t(
        "A supervisor can read aggregate counts on both campuses, but is not assigned as a reviewer. Add one permission and two explicit restrictions.",
        "Người giám sát được xem số liệu tổng hợp hai cơ sở nhưng không được phân công xét hồ sơ. Hãy bổ sung một quyền và hai giới hạn rõ ràng.",
      ),
      t(
        "Allow aggregate reporting for both campuses. Do not give attachment access or approval right on individual cases merely because the person can view the totals. Confirm any policy exception separately.",
        "Cho xem báo cáo tổng hợp hai cơ sở. Không vì thế mà cho mở chứng từ hay duyệt từng hồ sơ. Kiểm riêng nếu có ngoại lệ đã được quy định.",
      ),
    ],
    check: [
      t(
        "What should happen when Lan tries to approve her own Pending claim?",
        "Khi Lan chọn duyệt hồ sơ của mình đang Chờ duyệt, hệ thống phải xử lý thế nào?",
      ),
      t(
        "Block the approval even though Lan is a reviewer.",
        "Không cho duyệt, dù Lan có vai trò xét duyệt.",
      ),
      t(
        "Approve it because Pending claims can be approved by any reviewer.",
        "Cho duyệt vì người có vai trò xét duyệt được duyệt mọi hồ sơ ở trạng thái Chờ duyệt.",
      ),
      t(
        "Approve it if Lan opened the record before she submitted the claim.",
        "Cho duyệt nếu Lan mở hồ sơ trước khi nộp.",
      ),
    ],
  }),
  baLesson({
    key: "check-denied-actions-and-side-effects",
    title: t(
      "Test that a denied action leaves no business side effects",
      "Kiểm thao tác bị chặn không làm thay đổi hồ sơ",
    ),
    minutes: 29,
    concept: t(
      "A denied-action test demonstrates both the rejection and what remains unchanged. The message, current record state and downstream effects are separate observations. A warning can be correct while a notice or payment event is mistakenly created. A designated audit record of the refused action is different from recording the action as successful.",
      "Ca kiểm thao tác bị chặn cần chứng minh hai việc: thao tác không được phép, và dữ liệu nghiệp vụ không bị đổi. Thông báo, trạng thái hồ sơ và tác động ở bước sau là ba chỗ cần quan sát riêng. Màn hình có thể báo từ chối đúng nhưng hệ thống vẫn tạo thông báo hoặc lệnh chi nhầm. Ghi nhật ký từ chối không đồng nghĩa với ghi thao tác đã thành công.",
    ),
    method: t(
      "Use a synthetic or dedicated test case. Record the initial state, existing downstream entries, actor and rule version. Perform one permitted and one denied workflow under the same comparable conditions. In the denied case, check the intended refusal message, unchanged state, no success notice and no payment. If logging is required, check only the agreed refusal evidence.",
      "Dùng hồ sơ giả lập hoặc hồ sơ riêng để kiểm thử. Ghi trạng thái ban đầu, dữ liệu đã có ở khâu sau, người thao tác và phiên bản quy tắc. Thử một lượt được phép và một lượt bị chặn trong điều kiện tương đương. Ở lượt bị chặn, kiểm có báo từ chối đúng, trạng thái không đổi, không có thông báo thành công và không phát sinh lệnh chi. Nếu cần nhật ký, đối chiếu đúng nội dung từ chối đã quy định.",
    ),
    worked: t(
      "Synthetic claim C17 starts Pending with zero payment requests and one intake notice. A reviewer attempts to approve their own claim. The result says 'approval not allowed', keeps Pending and has zero payment requests, but the notice list grows from one to two with a new 'approved' notice. Reject the acceptance result: the business control failed even though the message and main status look right.",
      "Hồ sơ giả lập C17 đang Chờ duyệt, chưa có lệnh chi và có một thông báo tiếp nhận. Người xét thử tự duyệt hồ sơ của mình. Kết quả hiện ‘không có quyền duyệt’, vẫn Chờ duyệt và không có lệnh chi. Tuy nhiên, danh sách thông báo tăng từ một lên hai vì có thêm tin ‘đã duyệt’. Ca nghiệm thu không đạt: quy tắc bị vi phạm dù câu báo lỗi và trạng thái chính đều đúng.",
    ),
    variation: t(
      "A refusal audit event may be exactly what the rule requires. Label it as refused, keep it visible only to the intended roles and do not use it to trigger business notifications.",
      "Nhật ký từ chối có thể là yêu cầu bắt buộc. Gắn đúng kết quả ‘bị từ chối’, chỉ cho người có trách nhiệm xem và không dùng bản ghi đó để phát thông báo như thể giao dịch đã thành công.",
    ),
    practice: [
      t(
        "An unauthorized cancellation returns the correct refusal and leaves the case open, but creates a refund request. Write the expected outcome and acceptance verdict.",
        "Thao tác hủy không có quyền hiện từ chối đúng và giữ hồ sơ mở, nhưng tạo lệnh hoàn tiền. Hãy ghi kết quả đáng lẽ phải có và kết luận nghiệm thu.",
      ),
      t(
        "Expect refusal, unchanged open state and no new refund request. The new refund means the test fails. Preserve the evidence and retest the same conditions after correction.",
        "Phải từ chối, giữ hồ sơ mở và không tạo lệnh hoàn tiền. Có thêm lệnh hoàn tiền nên ca kiểm không đạt. Lưu bằng chứng, sửa rồi thử lại đúng điều kiện đó.",
      ),
    ],
    check: [
      t(
        "Which outcome proves a denied approval met the control?",
        "Kết quả nào cho thấy thao tác duyệt bị chặn đúng quy tắc?",
      ),
      t(
        "Refusal, unchanged claim and no success notice or payment.",
        "Có từ chối, hồ sơ không đổi, không có thông báo thành công hay lệnh chi.",
      ),
      t(
        "Refusal, unchanged claim and a success notice sent to the claimant.",
        "Có từ chối, hồ sơ không đổi, nhưng gửi thông báo thành công cho người nộp.",
      ),
      t(
        "Unchanged claim but a payment request was queued.",
        "Hồ sơ không đổi, nhưng lệnh chi đã vào hàng đợi.",
      ),
    ],
  }),
  baLesson({
    key: "measure-trace-coverage-for-the-current-version",
    title: t(
      "Audit test coverage by requirement and effective version",
      "Rà độ bao phủ ca kiểm theo yêu cầu và bản hiệu lực",
    ),
    minutes: 30,
    concept: t(
      "Trace coverage asks which in-scope requirements have evidence, not how many test rows are green. One rule can need several complementary cases; one test may exercise multiple rules. Define the qualifying evidence before counting. Coverage is distinct from passing: a requirement with a valid failed test has been exercised but is not satisfied.",
      "Độ bao phủ cho biết yêu cầu nào trong phạm vi đã được kiểm, không phải bảng có bao nhiêu dòng màu xanh. Một quy tắc có thể cần nhiều ca bổ sung cho nhau; một ca có thể kiểm nhiều quy tắc. Phải chốt thế nào là bằng chứng hợp lệ rồi mới đếm. Có kiểm không có nghĩa là đạt: một yêu cầu có ca hợp lệ nhưng trượt vẫn đã được kiểm.",
    ),
    method: t(
      "List the effective requirements and minimum scenarios per requirement. Link the results to the tested rules and versions. Count a requirement as covered only when all required scenarios have valid results. Count it as passing only when all those results pass. Report the exact gap rather than relying on an overall percentage to excuse a missing control.",
      "Lập danh sách yêu cầu đang có hiệu lực và những nhánh tối thiểu phải thử cho từng yêu cầu. Gắn kết quả với đúng mã và phiên bản quy tắc. Chỉ tính một yêu cầu là đã kiểm đủ khi mọi ca bắt buộc có kết quả hợp lệ. Chỉ tính là đạt khi tất cả các kết quả đó đều đạt. Nêu rõ chỗ còn thiếu; không dùng tỷ lệ chung để bỏ qua một điều kiện bắt buộc.",
    ),
    reading: chapter(
      11,
      "Cross-checking models",
      t(
        "Apply the idea of cross-checking to the relationship between a rule and its evidence.",
        "Áp dụng cách đối chiếu mô hình vào mối nối giữa quy tắc với bằng chứng kiểm.",
      ),
      [
        37,
        "Trace Requirements and Designs",
        t(
          "Read how tracing reveals gaps; identify the gaps in the table below.",
          "Đọc cách truy vết giúp thấy chỗ thiếu; sau đó chỉ ra các chỗ thiếu trong bảng dưới.",
        ),
      ],
    ),
    worked: t(
      "| Rule | Required evidence | Valid result for the effective version |\n| --- | --- | --- |\n| R1 v3: receive claim | Ordinary submission | Pass |\n| R2 v2: block self-approval | Assigned reviewer allowed and own claim denied | Both run; denial failed |\n| R3 v4: threshold | Below, at and above the threshold | Below and above pass; exact result is only for v3 |\n| R4 v1: preserve first notice | A successful notice followed by a retry | Pass |\n\nThree of four rules have complete results (R1, R2, R4). Two of four pass (R1 and R4). R3 is not complete, and R2 is blocking even if enough other rows are green.",
      "| Quy tắc | Bằng chứng bắt buộc | Kết quả hợp lệ cho bản có hiệu lực |\n| --- | --- | --- |\n| R1 v3: nhận hồ sơ | Một lượt nộp thường | Đạt |\n| R2 v2: cấm tự duyệt | Người được phân công duyệt được, chủ hồ sơ bị chặn | Đã thử cả hai; ca phải chặn bị trượt |\n| R3 v4: ngưỡng | Dưới, đúng và trên ngưỡng | Dưới và trên đạt; ca đúng ngưỡng chỉ có kết quả của v3 |\n| R4 v1: giữ thông báo đầu | Một lượt gửi thành công rồi gửi lại | Đạt |\n\nBa trong bốn quy tắc có đủ kết quả (R1, R2, R4). Hai trong bốn quy tắc đạt (R1, R4). R3 còn thiếu kết quả đúng bản. R2 vẫn là điểm phải chặn phát hành dù nhiều dòng khác đã đạt.",
    ),
    variation: t(
      "A test from an older rule may still inform debugging. To rely on it as current acceptance evidence, get an approved equivalence decision or re-run it on the effective version; do not silently copy the result.",
      "Ca thử theo bản cũ vẫn hữu ích để tìm lỗi. Muốn dùng làm bằng chứng nghiệm thu hiện tại, cần quyết định công nhận tương đương hoặc kiểm lại trên bản đang có hiệu lực. Không tự sao chép kết quả sang bản mới.",
    ),
    practice: [
      t(
        "In the example, the exact-threshold test passes on v4 but the self-approval denial still fails. Calculate the new counts and state the release implication.",
        "Trong ví dụ, thử đúng ngưỡng trên v4 đã đạt nhưng ca cấm tự duyệt vẫn trượt. Tính lại số yêu cầu đã kiểm đủ, số đạt và nêu ảnh hưởng tới phát hành.",
      ),
      t(
        "Coverage becomes four of four; passing becomes three of four. Do not release normal approvals while the mandatory self-approval control fails.",
        "Bốn trên bốn yêu cầu đã kiểm đủ, ba trên bốn yêu cầu đạt. Chưa được đưa luồng duyệt vào vận hành bình thường khi quy tắc bắt buộc về tự duyệt vẫn sai.",
      ),
    ],
    check: [
      t(
        "Which classification fits R2 before correction?",
        "Trước khi sửa, xếp R2 vào nhóm nào?",
      ),
      t("Fully exercised, but not passing.", "Đã kiểm đủ nhưng không đạt."),
      t("Passing because both tests ran.", "Đạt vì hai ca đều đã chạy."),
      t(
        "Not exercised because one outcome failed.",
        "Chưa kiểm vì có một ca trượt.",
      ),
    ],
  }),
  baLesson({
    key: "validate-a-transition-requirement-before-cutover",
    title: t(
      "Protect open cases during a version change",
      "Bảo vệ hồ sơ đang xử lý khi chuyển phiên bản",
    ),
    minutes: 32,
    concept: t(
      "A transition requirement describes a temporary capability or rule needed to move safely from the current service to the target service. It stops applying once the transition is complete. The steady-state rules describe future operations. Applying steady-state rules to all historical records without an explicit decision can change entitlements or erase evidence.",
      "Yêu cầu chuyển đổi là điều chỉ cần trong thời gian chuyển từ cách làm cũ sang cách làm mới. Chuyển xong thì điều đó không còn áp dụng. Quy tắc vận hành lâu dài mô tả cách xử lý về sau. Tự áp quy tắc mới cho mọi hồ sơ cũ có thể đổi quyền lợi hoặc làm mất dấu vết đã có.",
    ),
    method: t(
      "Specify the effective moment and its timezone, the event that determines a case's cohort, and how to handle missing evidence. Name a reconciliation owner. In the rehearsal, check a case before, exactly at and after cutover; check already approved cases and the exception route separately. Decide who can suspend processing and what to preserve if the checks fail.",
      "Ghi rõ thời điểm hiệu lực, múi giờ, sự kiện dùng để xếp hồ sơ vào nhóm cũ hay mới và cách xử lý khi thiếu bằng chứng. Giao người đối chiếu. Khi diễn tập, thử hồ sơ ở ngay trước, đúng và sau thời điểm chuyển; kiểm riêng hồ sơ đã duyệt và luồng ngoại lệ. Chốt ai được dừng xử lý và cần giữ lại gì nếu kiểm không đạt.",
    ),
    reading: chapter(
      12,
      "Requirements validation",
      t(
        "Compare the rule for people already in the process with the long-term user need.",
        "So quy tắc cho người đang chờ xử lý với nhu cầu sử dụng về lâu dài.",
      ),
      [
        48,
        "Validate Requirements and Designs",
        t(
          "Notice that transition requirements, too, must support the business outcome.",
          "Chú ý yêu cầu trong giai đoạn chuyển đổi cũng phải phục vụ mục tiêu nghiệp vụ.",
        ),
      ],
    ),
    worked: t(
      "New review v2 starts at 08:00 local time on July 1 and applies to recorded receipts from that instant. Q01 was received at 07:59 and remains on v1 even if still open. Q02 was received at 08:00 and uses v2. Q03 has no reliable receipt timestamp and is held for reconciliation. The owner does not rewrite Q01's historic notice or infer the time for Q03 from its last edit.",
      "Bản xét v2 áp dụng từ 08:00 giờ địa phương ngày 1/7, tính theo giờ tiếp nhận ghi trong sổ. Q01 nhận lúc 07:59 nên xử lý theo v1 dù vẫn chưa xong. Q02 nhận đúng 08:00 nên áp v2. Q03 không có giờ nhận đáng tin cậy nên tạm giữ để đối chiếu. Không sửa lại thông báo cũ của Q01 hoặc lấy giờ sửa cuối cùng làm giờ nhận của Q03.",
    ),
    variation: t(
      "If new cases have already been successfully approved under v2 when service pauses, stopping intake does not imply undoing those approvals. The continuity plan must say what happens to each cohort and record the authority for any reversal.",
      "Nếu một số hồ sơ mới đã được duyệt hợp lệ theo v2 trước khi tạm dừng, ngừng nhận hồ sơ không đồng nghĩa với hủy các quyết định đó. Kế hoạch duy trì dịch vụ phải nêu cách xử lý từng nhóm và ghi ai có quyền đảo quyết định nếu cần.",
    ),
    practice: [
      t(
        "Q04 was submitted online at 07:58 but entered in the receipt register at 08:02. Q05 was received and fully approved at 07:50. The approved rule uses the receipt register. Classify both without editing history.",
        "Q04 gửi trực tuyến lúc 07:58 nhưng sổ ghi nhận lúc 08:02. Q05 đã được nhận và duyệt xong lúc 07:50. Quy tắc đã chốt dùng giờ trong sổ nhận. Hãy xếp hai hồ sơ mà không sửa lịch sử.",
      ),
      t(
        "Apply v2 to Q04 using 08:02 from the register; report the lag if it affects people. Keep Q05's completed decision and records under v1.",
        "Áp v2 cho Q04 theo giờ 08:02 trong sổ; báo độ trễ nếu ảnh hưởng quyền lợi. Giữ quyết định đã hoàn tất và lịch sử Q05 theo v1.",
      ),
    ],
    check: [
      t(
        "What should happen to a case with no reliable receipt time?",
        "Xử lý thế nào nếu hồ sơ không có giờ nhận đáng tin cậy?",
      ),
      t(
        "Hold it for reconciliation under the agreed transition rule.",
        "Tạm giữ để đối chiếu theo quy tắc chuyển đổi đã chốt.",
      ),
      t(
        "Use the last edit time without checking.",
        "Dùng giờ sửa cuối mà không cần kiểm.",
      ),
      t(
        "Apply the latest version even if authority has not approved that fallback.",
        "Áp bản mới nhất dù chưa được duyệt cách xử lý thay thế đó.",
      ),
    ],
  }),
  baLesson({
    key: "record-exactly-what-the-owner-has-accepted",
    title: t(
      "Record what was approved and what must still be fixed",
      "Ghi rõ phần đã duyệt và phần còn phải sửa",
    ),
    minutes: 29,
    concept: t(
      "A sign-off is a decision by the designated authority about a defined scope and version. It is not a synonym for a meeting, positive feedback or a completed test. A conditional approval must state the boundary of permission, what is not authorized, the conditions for expanding scope and who can verify them. It cannot waive a mandatory control unless the authority can formally change that rule.",
      "Biên bản chấp thuận ghi quyết định của người có thẩm quyền đối với phạm vi và phiên bản cụ thể. Đi họp, góp ý tích cực hay chạy xong ca kiểm chưa phải là duyệt. Nếu duyệt có điều kiện, phải ghi được làm đến đâu, phần nào chưa được phép, cần điều kiện gì để mở rộng và ai được xác nhận. Không được tự bỏ điều kiện bắt buộc nếu không có quyền thay đổi quy tắc đó.",
    ),
    method: t(
      "Record the approver and role, decision time, artifact versions, tested configuration, scope, exclusions, and remaining actions with deadlines. Separate permission to pilot from permission to release. Publish a short decision notice linked to the original approval and a recheck date, without including evidence that recipients should not see.",
      "Ghi người ký và vai trò, thời điểm, phiên bản tài liệu, cấu hình đã thử, phạm vi, phần loại trừ và việc còn lại kèm hạn. Tách quyền thử có giới hạn khỏi quyền đưa vào vận hành. Gửi bản tin ngắn dẫn về quyết định gốc và ngày kiểm lại, không đính kèm bằng chứng người nhận không được xem.",
    ),
    reading: chapter(
      12,
      "Requirements validation",
      t(
        "Compare who contributes feedback with who decides the next stage.",
        "Phân biệt người góp ý với người được quyền quyết định bước tiếp theo.",
      ),
      [
        41,
        "Approve Requirements and Designs",
        t(
          "Identify the decision that allows subsequent work to proceed.",
          "Xác định quyết định nào cho phép thực hiện công việc tiếp theo.",
        ),
      ],
    ),
    worked: t(
      "Riverside owner approves build P12 and rule pack v3 for a ten-case shadow pilot. No real payment may be sent. A missing boundary result on the live release checklist is assigned to the test lead for Wednesday. The approval permits only the shadow pilot; a later passing result is evidence for a separate decision, not automatic release. The register records the check and the next approval meeting as different entries.",
      "Người phụ trách cơ sở Riverside duyệt bản P12 và bộ quy tắc v3 để chạy song song trên mười hồ sơ thử. Không được phát lệnh chi thật. Nhóm kiểm còn thiếu kết quả đúng ngưỡng trong danh sách nghiệm thu bản phát hành, hạn nộp vào thứ Tư. Quyết định hiện tại chỉ cho chạy thử song song; kết quả đạt sau đó là căn cứ để xin duyệt riêng, không tự mở vận hành. Sổ theo dõi ghi hạn kiểm và lịch duyệt tiếp thành hai mục khác nhau.",
    ),
    variation: t(
      "If operations and compliance disagree, record both positions and identify the authority for resolution. Reclassifying the unresolved item as 'noted' is not approval.",
      "Nếu vận hành và bộ phận tuân thủ chưa thống nhất, ghi quan điểm của cả hai và xác định ai có quyền phân xử. Đổi nhãn việc chưa chốt thành ‘đã ghi nhận’ không có nghĩa là đã duyệt.",
    ),
    practice: [
      t(
        "A signed note approves the weekday counter only, but the weekend team asks to activate the same change. Write a two-line response and decision request.",
        "Biên bản đã ký chỉ duyệt quầy các ngày trong tuần, nhưng đội cuối tuần xin bật cùng thay đổi. Viết câu trả lời ngắn và nội dung cần xin quyết định.",
      ),
      t(
        "Do not activate weekend use under the weekday approval. Request an explicit weekend decision for the exact version and shift, with staffing evidence, an independent review and the affected acceptance cases.",
        "Chưa bật cho cuối tuần theo quyết định chỉ áp ngày trong tuần. Xin duyệt riêng cho đúng phiên bản và ca trực cuối tuần, kèm bằng chứng về nhân sự, xét duyệt độc lập và các ca nghiệm thu liên quan.",
      ),
    ],
    check: [
      t(
        "What authority does an approval for a ten-case shadow pilot provide?",
        "Quyết định duyệt chạy song song trên mười hồ sơ cho phép làm gì?",
      ),
      t(
        "Run only that pilot within its stated limits.",
        "Chỉ chạy đúng đợt thử trong các giới hạn đã ghi.",
      ),
      t(
        "Release permanently as soon as the pilot starts.",
        "Đưa vào vận hành lâu dài ngay khi bắt đầu chạy thử.",
      ),
      t(
        "Send real payments if a dashboard shows green.",
        "Phát lệnh chi thật nếu bảng theo dõi hiển thị màu xanh.",
      ),
    ],
  }),
];
