import { t } from "./model";

export const validationFeedback: Readonly<
  Record<string, ReturnType<typeof t>>
> = {
  "distinguish-verification-validation-and-acceptance-testing": t(
    "The timing test verifies that the system followed the specification. It does not show the message helps claimants understand their status. Validate that need with the people who depend on the message.",
    "Phép thử thời gian xác nhận hệ thống làm đúng đặc tả. Nó chưa cho thấy thông báo giúp người nộp hiểu tình trạng hồ sơ. Cần kiểm tra mục đích đó với chính những người dùng thông báo.",
  ),
  "model-domain-entities-and-relationships": t(
    "The claim ID links all notices for the case. A separate event ID distinguishes individual notices, such as the first notice and a resend. Otherwise one claim ID cannot tell which event a test is checking.",
    "Mã hồ sơ nối tất cả thông báo của cùng hồ sơ. Mã sự kiện riêng phân biệt từng lần, chẳng hạn thông báo đầu tiên và lần gửi lại. Chỉ một mã hồ sơ thì không biết phép thử đang xét thông báo nào.",
  ),
  "write-a-testable-user-need-and-functional-response": t(
    "Showing the original claim ID and receipt time is an observable result. It says what information must be available, without requiring a particular screen or delivery channel.",
    "Hiện mã hồ sơ gốc và giờ tiếp nhận là kết quả quan sát được. Yêu cầu nêu thông tin phải có, nhưng không bắt buộc dùng màn hình hay kênh thông báo cụ thể.",
  ),
  "write-business-requirement-attributes-that-can-be-audited": t(
    "The ID names the requirement, but it can have several versions. A decision by the authorized role that names the accepted version establishes exactly which wording was approved.",
    "Mã cho biết yêu cầu nào, nhưng một yêu cầu có thể có nhiều phiên bản. Chỉ quyết định của người có thẩm quyền ghi đúng phiên bản mới xác định được nội dung nào đã được duyệt.",
  ),
  "cross-check-data-and-functional-models": t(
    "A new notice can overwrite the last-notification field. Once that happens the field cannot reconstruct the first event. Use event history or a separate reliable first-event record instead.",
    "Thông báo mới có thể ghi đè trường thông báo gần nhất. Không thể dùng trường này để khôi phục lần đầu. Muốn kiểm tra, cần lịch sử sự kiện hoặc bản ghi riêng đáng tin cậy về lần đầu.",
  ),
  "define-a-data-dictionary-with-missing-state-and-authority": t(
    "An unknown amount is not zero and cannot establish which side of a threshold the claim belongs on. Keep the missing state and reconcile it before applying the amount rule.",
    "Chưa biết số tiền không có nghĩa số tiền bằng 0, cũng chưa thể nói hồ sơ ở phía nào của ngưỡng. Giữ trạng thái chưa rõ và đối chiếu trước khi áp dụng quy tắc số tiền.",
  ),
  "test-a-decision-table-for-overlap-and-gaps": t(
    "A gap is an input combination the service can legitimately receive but the table does not tell staff how to handle. Two different outcomes for one combination would instead be an overlap.",
    "Bảng bị thiếu khi dịch vụ có thể nhận một tổ hợp đầu vào hợp lệ nhưng bảng không nói phải xử lý thế nào. Nếu cùng một tổ hợp lại có hai kết quả khác nhau thì đó là chồng lấn.",
  ),
  "validate-an-end-to-end-service-target-with-a-fixed-denominator": t(
    "Use all eligible claims whose deadline has arrived, including open overdue claims. A claim still within its window is not yet a fair deadline comparison. Excluding eligible overdue cases would overstate performance.",
    "Tính tất cả hồ sơ đủ điều kiện đã tới hạn, kể cả hồ sơ còn mở và đã quá hạn. Hồ sơ còn trong thời gian theo dõi chưa đưa vào so theo hạn. Bỏ hồ sơ quá hạn sẽ làm kết quả đẹp hơn thực tế.",
  ),
  "gather-a-package-that-can-be-reviewed-by-role": t(
    "An actionable package says which decision is needed, who can make it, and which versions support it. A set of attachments alone does not tell the reviewer what to decide.",
    "Hồ sơ dùng để duyệt phải nêu cần quyết định gì, ai được quyết và phiên bản nào làm căn cứ. Chỉ đính kèm tài liệu không cho người duyệt biết cần quyết việc gì.",
  ),
  "turn-a-business-rule-into-boundary-and-negative-tests": t(
    "A case exactly at the cutoff changes classification depending on whether equality is allowed. Cases just above and below still help test the rule, but neither can replace the exact-boundary case.",
    "Hồ sơ đúng bằng ngưỡng sẽ được xử lý khác nhau tùy có tính trường hợp bằng hay không. Hồ sơ ngay trên và ngay dưới ngưỡng vẫn hữu ích nhưng không thay được phép thử tại đúng mốc.",
  ),
  "validate-expected-benefits-with-appropriate-stakeholders": t(
    "The task time supports a finding about Intake. It cannot establish that claimants know whether their case arrived. Test the claimant outcome as a separate requirement.",
    "Thời gian thao tác làm căn cứ nhận xét về bộ phận tiếp nhận. Nó không chứng minh người nộp biết hồ sơ đã tới nơi. Hãy kiểm tra kết quả dành cho người nộp bằng một yêu cầu riêng.",
  ),
  "translate-service-authority-into-a-permission-matrix": t(
    "The reviewer role is necessary but not sufficient. The rule also requires the approver to be someone other than the claimant. Block this request and keep the claim in its original state.",
    "Vai trò xét duyệt là điều kiện cần nhưng chưa đủ. Quy tắc còn yêu cầu người duyệt không phải chủ hồ sơ. Chặn lần duyệt này và giữ nguyên trạng thái hồ sơ.",
  ),
  "check-denied-actions-and-side-effects": t(
    "A refusal is not enough if the system still changes the claim, sends a success notice or starts payment. Verify the refusal and check that none of the effects of approval occurred.",
    "Thông báo từ chối chưa đủ nếu hệ thống vẫn đổi hồ sơ, báo đã duyệt hoặc bắt đầu trả tiền. Kiểm tra vừa có từ chối, vừa không phát sinh bất kỳ kết quả nào của việc duyệt.",
  ),
  "measure-trace-coverage-for-the-current-version": t(
    "Both required tests for R2 ran, so it was fully exercised. A required result still failed, so it cannot be counted as passing. Coverage and passing status are distinct measures.",
    "Cả hai phép thử bắt buộc của R2 đã chạy nên yêu cầu này được kiểm đủ. Vẫn có kết quả bắt buộc không đạt nên không được tính R2 là đạt. Kiểm đủ và kiểm đạt là hai chỉ tiêu khác nhau.",
  ),
  "validate-a-transition-requirement-before-cutover": t(
    "Without a reliable receipt time, the system cannot determine which rule applies. Keep the original record, hold the case for reconciliation, and act when the agreed evidence resolves the timing.",
    "Không có giờ tiếp nhận đáng tin cậy thì chưa xác định được quy tắc nào áp dụng. Giữ hồ sơ gốc, tạm dừng để đối chiếu và chỉ xử lý tiếp khi có bằng chứng làm rõ thời điểm.",
  ),
  "record-exactly-what-the-owner-has-accepted": t(
    "The approval is limited to ten shadow cases and the stated safeguards. It does not authorize live communications or extra cases. Anything beyond that scope needs a separate decision.",
    "Quyết định chỉ cho phép chạy thử song song mười hồ sơ trong các giới hạn đã nêu. Nó không cho phép gửi thông báo thật hay mở rộng thêm hồ sơ. Ra ngoài phạm vi phải có quyết định riêng.",
  ),
  "build-a-regression-set-from-what-the-change-can-affect": t(
    "A date can feed another rule, including whether payment is allowed. Use that dependency to decide what to retest. An apparently small field change can have a serious downstream effect.",
    "Trường ngày có thể là đầu vào của quy tắc khác, kể cả điều kiện cho phép trả tiền. Dựa vào mối liên hệ đó để chọn phép thử lại. Sửa một trường tưởng nhỏ vẫn có thể ảnh hưởng lớn ở bước sau.",
  ),
  "reconcile-migrated-records-beyond-the-row-total": t(
    "A duplicated claim and a missing claim can cancel out in both row count and total amount. Compare unique IDs and unmatched records in each direction; identical totals do not prove all claims survived.",
    "Một hồ sơ lặp và một hồ sơ thiếu có thể triệt tiêu chênh lệch cả về số dòng lẫn tổng tiền. So mã riêng biệt và tìm bản ghi không khớp theo cả hai chiều. Tổng bằng nhau không chứng minh đủ từng hồ sơ.",
  ),
  "separate-unexecuted-tests-from-confirmed-failures": t(
    "A blocked test has no observed result, so do not label it a confirmed failure. If it is mandatory, the missing result still prevents approval until the test supplies the required evidence.",
    "Phép thử bị vướng chưa có kết quả quan sát được, nên không ghi là đã xác nhận lỗi. Nếu là phép thử bắt buộc thì vẫn chưa được duyệt cho đến khi có bằng chứng cần thiết.",
  ),
  "reconcile-observed-results-with-the-accepted-version": t(
    "V09 and V10 exercise another version of the rule. They help check whether older behavior still works where intended, but they do not belong in the denominator for version 2.",
    "V09 và V10 chạy theo phiên bản quy tắc khác. Chúng giúp kiểm tra hành vi cũ còn đúng ở nơi vẫn áp dụng, nhưng không thuộc mẫu số khi tính tỷ lệ đạt của bản 2.",
  ),
  "verify-that-a-retry-does-not-create-a-second-business-outcome": t(
    "A retry is another attempt to process the same request. Count attempts and lasting business results separately. Two attempts should not silently create two approvals or payments.",
    "Thử lại là thêm một lần xử lý cùng đề nghị. Đếm riêng số lượt thử và số kết quả thực sự được ghi nhận. Hai lượt thử không được tự sinh ra hai phê duyệt hoặc hai khoản thanh toán.",
  ),
  "rehearse-a-capstone-decision-with-an-unrelated-sample": t(
    "Timeliness and disclosure are separate requirements. Better timing cannot show that sensitive information was properly protected. Resolve the disclosure issue and verify its safeguard separately.",
    "Đúng hạn và bảo vệ thông tin là hai yêu cầu riêng. Thời gian tốt hơn không chứng minh thông tin nhạy cảm được bảo vệ đúng cách. Xử lý vướng mắc đó rồi kiểm tra riêng bước bảo vệ.",
  ),
};
