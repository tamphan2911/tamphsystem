import { t } from "./model";

export const governanceFeedback: Readonly<
  Record<string, ReturnType<typeof t>>
> = {
  "theory-governance-accountability-and-control-design": t(
    "A reconciliation compares specified records for a specified scope and cutoff. A match says those amounts agree. It does not rule out a conflict of interest or authorize a future transfer; those require separate checks.",
    "Đối chiếu là so các sổ đã chọn trong một phạm vi và tại một mốc chốt. Khớp nghĩa là các số tiền đó bằng nhau. Kết quả này không loại trừ xung đột lợi ích hay cho phép chuyển tiền lần sau; mỗi việc cần kiểm tra riêng.",
  ),
  "separate-platform-incentives-from-campaign-approval": t(
    "Disclosure identifies the conflict but leaves the same person in control of the decision. An independent reviewer can assess the evidence without that incentive and record why the campaign was approved or held.",
    "Công khai làm rõ xung đột lợi ích nhưng người đó vẫn có quyền quyết định. Người xét duyệt độc lập không chịu động cơ đó, có thể kiểm tra chứng từ và ghi rõ vì sao duyệt hoặc tạm giữ hồ sơ.",
  ),
  "design-separate-access-for-review-and-cash-release": t(
    "The earlier approval applies to the destination that was reviewed. Once it changes, hold payment and get independent approval of the new instruction. Keeping review separate from execution prevents one person from making and authorizing the change.",
    "Lần duyệt trước áp dụng cho tài khoản nhận tiền đã được kiểm tra. Khi đổi tài khoản, tạm dừng chuyển và để người độc lập duyệt chỉ dẫn mới. Tách quyền duyệt khỏi quyền chuyển giúp một người không vừa sửa vừa tự phê duyệt.",
  ),
  "verify-discrepancies-before-classifying-a-campaign": t(
    "The change creates a question about where the money would go. Pausing and independently checking that destination resolves the relevant uncertainty. The change alone does not prove fraud or extend an earlier identity check to a new account.",
    "Thay đổi này đặt ra câu hỏi tiền sẽ đi đâu. Tạm giữ và xác minh độc lập tài khoản nhận để xử lý đúng điểm chưa rõ. Chỉ riêng việc đổi tài khoản không chứng minh gian lận, cũng không làm kết quả xác minh cũ có hiệu lực cho tài khoản mới.",
  ),
  "check-which-payout-evidence-is-valid-at-approval": t(
    "Verification must be recent enough and apply to the exact destination. The ten-day-old record meets only the timing condition; it identifies A, not B. A campaign's reputation cannot substitute for a check of B.",
    "Chứng từ xác minh phải còn hiệu lực và đúng tài khoản nhận. Chứng từ lập 10 ngày trước chỉ thỏa điều kiện thời gian; nó xác minh A, không phải B. Uy tín của chiến dịch không thay được việc xác minh B.",
  ),
  "bind-a-payout-approval-to-the-reviewed-revision": t(
    "The amount is a material part of the instruction in this exercise. Lowering it changes the instruction that will be executed. Available cash is a separate check and cannot make the old approval valid for the new revision.",
    "Trong bài, số tiền là một nội dung quan trọng của lệnh chuyển. Giảm số tiền làm thay đổi lệnh sẽ thực hiện. Đủ tiền là điều kiện riêng, không làm quyết định duyệt cũ áp dụng được cho bản mới.",
  ),
  "calculate-authority-across-all-payments-on-one-obligation": t(
    "The queued payment already uses part of the authorized amount. When it clears, it moves from commitment to paid under the same obligation. Counting it as released authority would allow the same limit to be used twice.",
    "Khoản đang chờ đã dùng một phần hạn mức được duyệt. Khi chuyển xong, nó đổi từ đã cam kết sang đã trả nhưng vẫn thuộc cùng nghĩa vụ. Coi đó là hạn mức được giải phóng sẽ cho phép dùng cùng phần hạn mức hai lần.",
  ),
  "reconcile-provider-cash-to-campaign-entitlements": t(
    "An overstatement for one campaign can offset a shortage for another in the total. Match the payment references and amounts at campaign level before deciding who should receive how much.",
    "Ghi thừa cho một chiến dịch có thể bù đúng phần ghi thiếu của chiến dịch khác trong tổng tiền. Trước khi quyết định chuyển cho ai bao nhiêu, đối chiếu mã giao dịch và số tiền ở từng chiến dịch.",
  ),
  "classify-a-returned-transfer-without-double-deducting-it": t(
    "A confirmed return restores cash and resolves the status of the first transfer. Sending a replacement is a new instruction. It still needs review and approval; a pending return or the old approval alone cannot authorize it.",
    "Xác nhận hoàn tiền giúp khôi phục số dư và làm rõ trạng thái lần chuyển đầu. Chuyển lại là lệnh mới, vẫn cần kiểm tra và phê duyệt. Thông báo đang chờ hoàn hoặc quyết định duyệt lần trước không đủ để chuyển lại.",
  ),
  "triage-a-backer-dispute-with-a-reproducible-record": t(
    "Approval records the decision to refund, not that money moved. A completed provider transaction matched to the disputed order is evidence that the refund was executed for that order.",
    "Phê duyệt ghi nhận quyết định hoàn tiền, chưa cho biết tiền đã chuyển. Giao dịch đã hoàn tất tại đơn vị xử lý và khớp với đơn đang tranh chấp mới chứng minh đơn đó đã được hoàn tiền.",
  ),
  "keep-original-and-appeal-outcomes-in-a-dispute-register": t(
    "Keep the original decision for the audit trail and record the appeal as a later event on the same dispute. Reports can use the latest effective decision without erasing what the team knew and decided earlier.",
    "Giữ quyết định ban đầu để truy lại hồ sơ và ghi kết quả xem xét lại như một sự kiện sau đó của cùng tranh chấp. Báo cáo có thể dùng quyết định đang có hiệu lực mà không xóa thông tin và quyết định tại thời điểm trước.",
  ),
  "size-a-partial-release-with-a-dispute-reserve": t(
    "Posting the refund already reduces cash. The unpaid reserve covers obligations still to be paid, so remove this settled item from it. Keeping both deductions would understate the cash available for other releases.",
    "Ghi nhận hoàn tiền đã làm số dư tiền giảm. Khoản giữ lại chỉ dành cho nghĩa vụ chưa trả, nên bỏ mục đã hoàn tất khỏi khoản giữ. Trừ cả ở tiền và ở khoản giữ sẽ làm số tiền còn có thể chuyển bị tính thấp.",
  ),
  "link-overlapping-claims-before-reserving-campaign-cash": t(
    "There is double counting only if both rows represent the same still-unpaid obligation. Link them using the underlying evidence and remove only the amount that truly overlaps; leave any distinct amount reserved.",
    "Chỉ tính trùng khi hai dòng cùng nói về một nghĩa vụ chưa trả. Ghép bằng chứng từ của chính nghĩa vụ đó rồi trừ đúng số tiền bị tính hai lần; phần thuộc nghĩa vụ riêng vẫn phải giữ lại.",
  ),
  "prioritize-control-exceptions-without-ignoring-exposure": t(
    "Queue priority decides which case someone reviews first. Destination verification decides whether a payment is safe to release under the policy. Moving a case forward in the queue does not fulfill that check.",
    "Thứ tự ưu tiên cho biết kiểm tra hồ sơ nào trước. Xác minh tài khoản nhận là điều kiện để được chuyển tiền theo quy trình. Đưa hồ sơ lên đầu hàng chờ không có nghĩa điều kiện đó đã đạt.",
  ),
  "budget-independent-review-time-before-a-payout-cutoff": t(
    "Two things must be true for a second review: the first reviewer has finished this case and the independent reviewer is available. Other cases can still be in the first queue; they do not have to finish first.",
    "Muốn bắt đầu lượt duyệt thứ hai, lượt đầu của chính hồ sơ đó phải xong và người duyệt độc lập phải rảnh. Các hồ sơ khác vẫn có thể đang chờ lượt đầu, không cần làm xong cả hàng mới chuyển tiếp.",
  ),
  "separate-promises-platform-policies-and-applicable-rules": t(
    "To analyze the historical case, identify what was offered, who took part and which jurisdiction and date the exercise specifies. Then compare those facts with the official text in force at that time. Reviews and backer counts do not show which rules applied.",
    "Để xét tình huống trong quá khứ, xác định đề nghị gồm gì, các bên là ai, bài đang xét nơi nào và ngày nào. Sau đó đối chiếu với văn bản chính thức có hiệu lực lúc đó. Điểm đánh giá hay số người góp không cho biết quy định nào áp dụng.",
  ),
  "reconcile-a-hypothetical-withholding-with-net-cash": t(
    "The fictional withholding is 3% × 100 = 3 million. Actual cash paid is 100 − 8 − 3 = 89 million. The withholding explains part of the difference between gross cash and the payout; this ledger does not establish a final tax liability.",
    "Số khấu trừ giả định là 3% × 100 = 3 triệu. Tiền thực chuyển là 100 − 8 − 3 = 89 triệu. Khoản khấu trừ giải thích một phần chênh lệch giữa tổng thu và tiền chuyển đi; bảng này không xác định số thuế cuối cùng phải nộp.",
  ),
  "apply-a-dated-platform-transition-rule-to-payout-requests": t(
    "The fictional transition rule selects a version by the current material revision's timestamp. A revision on a different side of the cutoff can change the requirements even though the campaign and bank account did not change.",
    "Quy tắc chuyển tiếp giả định chọn phiên bản theo thời điểm lập bản sửa đổi quan trọng đang xét. Nếu bản sửa nằm ở phía bên kia mốc chốt, yêu cầu có thể đổi dù chiến dịch và tài khoản ngân hàng vẫn như cũ.",
  ),
  "correct-a-misleading-investor-dashboard": t(
    "Use actual net cash collected through the cutoff and include the original principal of every loan in the closed cohort. Dropping loans that fell short would report the outcome of a selected group, not the realized result for the cohort.",
    "Dùng tiền thực thu sau chi phí đến mốc chốt và giữ vốn gốc ban đầu của mọi khoản vay trong nhóm đã đóng. Bỏ những khoản trả thiếu sẽ chỉ còn kết quả của một nhóm được chọn, không phải tỷ suất thực tế của cả nhóm ban đầu.",
  ),
  "test-that-a-disclosure-changes-an-informed-choice": t(
    "The question asks about everyone assigned the notice, so the denominator is 120. Only 54 demonstrated understanding, giving 45%. The 60% figure is conditional on finishing; 75% measures test completion, not understanding.",
    "Bài hỏi về toàn bộ 120 người được hiển thị thông báo, nên mẫu số là 120. Có 54 người chứng tỏ đã hiểu, tương ứng 45%. Số 60% chỉ tính người làm xong; số 75% đo tỷ lệ làm xong, không đo mức hiểu.",
  ),
  "design-a-control-dashboard-that-distinguishes-stock-age-and-throughput": t(
    "Queue size is a count. Age is elapsed time from each open case's defined start to the report cutoff. Two queues of the same size can have very different ages, which cannot be reconstructed from the count alone.",
    "Độ dài hàng chờ là số hồ sơ. Thời gian chờ là khoảng từ mốc bắt đầu của từng hồ sơ chưa xử lý đến lúc chốt báo cáo. Hai hàng có cùng số hồ sơ có thể chờ lâu rất khác nhau; không suy ra được từ số đếm.",
  ),
  "interpret-control-audit-samples-with-their-selection-weights": t(
    "Oversampling high-risk cases changes their weight in the sample relative to the full population. If failure rates differ by risk group, the unweighted sample share will not represent the population; apply the known population weights to each group estimate.",
    "Lấy nhiều hồ sơ rủi ro cao làm nhóm này chiếm tỷ trọng trong mẫu lớn hơn tỷ trọng trong toàn bộ hồ sơ. Nếu các nhóm có tỷ lệ sai khác nhau, tỷ lệ thô của mẫu không đại diện cho tổng thể; hãy dùng tỷ trọng thực tế của từng nhóm để tính lại.",
  ),
  "distinguish-fixing-open-files-from-preventing-repeated-control-failures": t(
    "Closing old exceptions fixes the affected files. A new case entering the queue without the required confirmation shows that the same process gap still exists for later cases. The original audit trail should remain even after a repair.",
    "Đóng các ngoại lệ cũ là sửa những hồ sơ đã bị ảnh hưởng. Một hồ sơ mới vẫn vào hàng chờ khi chưa có xác nhận bắt buộc cho thấy quy trình còn lặp lại lỗi. Hồ sơ kiểm tra ban đầu vẫn cần giữ dù lỗi đã được sửa.",
  ),
  "reproduce-then-correct-a-close-with-late-records": t(
    "R001 occurred before the hour-15 cutoff but was not known when the first report was run. Include it once in the corrected report. P002 is outside the period because it happened later, and the copied R001 is not a second movement of cash.",
    "R001 xảy ra trước giờ chốt 15 nhưng hệ thống chưa ghi nhận khi chạy báo cáo đầu tiên. Thêm đúng một lần vào bản đã sửa. P002 xảy ra sau mốc nên không thuộc kỳ này; dòng R001 lặp lại cũng không phải lần chuyển tiền thứ hai.",
  ),
  "plan-servicing-continuity-after-a-platform-exit": t(
    "Agreement at portfolio level does not prove that individual borrowers received credit. Keep both receipts as unresolved and match their references to accounts before closing the handoff. Retain the old history so the incoming servicer can verify the match.",
    "Tổng tiền cả danh mục khớp chưa chứng minh từng người vay đã được ghi nhận trả nợ. Giữ hai khoản ở trạng thái chưa phân bổ và đối chiếu mã giao dịch với từng khoản vay trước khi kết thúc bàn giao. Giữ lịch sử cũ để bên tiếp nhận kiểm tra được kết quả khớp.",
  ),
  "run-a-payout-hold-and-release-review": t(
    "Reconciliation and sufficient cash satisfy two checks, not all checks. The destination has not been verified, so document that reason and hold this payout for independent verification. Neither release nor a finding of fraud follows from the facts given.",
    "Sổ khớp và đủ tiền mới đáp ứng hai điều kiện, chưa phải tất cả. Tài khoản nhận chưa được xác minh, nên ghi rõ lý do và tạm giữ khoản này để kiểm tra độc lập. Dữ kiện chưa đủ để chuyển tiền hay kết luận có gian lận.",
  ),
  "review-payout-requests-against-cash-and-remaining-authority": t(
    "Clay passes the cash and authority limits. It still fails a separate check: the current instruction is not the revision that was approved. Review the current revision before release; spare cash does not resolve that mismatch.",
    "Clay đủ tiền và nằm trong hạn mức còn lại. Nhưng lệnh hiện tại không phải bản đã được duyệt, nên vẫn không qua một điều kiện riêng. Phải duyệt bản hiện tại trước khi chuyển; dư tiền không giải quyết được sự khác nhau giữa hai bản.",
  ),
};
