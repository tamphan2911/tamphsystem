import { t } from "./model";

export const changeFeedback: Readonly<Record<string, ReturnType<typeof t>>> = {
  "name-the-scope-and-treatment-of-edge-cases": t(
    "No decision has been made, so the carry-over cases are neither included nor excluded by default. Record who will decide and when; then check any design or test that depends on that answer.",
    "Chưa có quyết định thì không mặc nhiên đưa các hồ sơ chuyển tiếp vào hay loại ra. Ghi ai sẽ quyết định và khi nào, rồi xem thiết kế hoặc phép thử nào phụ thuộc vào câu trả lời đó.",
  ),
  "create-a-baseline-with-stable-requirement-ids": t(
    "The ID stays the same so people can trace the requirement over time. The version and effective decision identify which wording applied for a particular release. A later draft does not erase the earlier approval.",
    "Mã yêu cầu được giữ nguyên để lần theo lịch sử. Phiên bản và quyết định có hiệu lực cho biết đợt triển khai đó áp dụng nội dung nào. Bản nháp mới không xóa quyết định duyệt trước.",
  ),
  "trace-requirements-in-both-directions": t(
    "Start at the changed requirement and follow its link to the acceptance scenario. That is a forward trace. Starting at a failed check and looking up why it exists would be the reverse trace.",
    "Bắt đầu từ yêu cầu thay đổi rồi lần theo liên kết tới tình huống kiểm tra chấp nhận. Đó là truy vết xuôi. Nếu bắt đầu từ phép kiểm tra không đạt rồi tìm yêu cầu đứng sau nó thì đi theo chiều ngược lại.",
  ),
  "separate-latest-preference-from-mandatory-priority": t(
    "Visibility is not a priority rule. If a mandatory control cannot function without an earlier step, schedule that step first and record the dependency. A popular screen does not remove the prerequisite.",
    "Dễ nhìn thấy không có nghĩa nên làm trước. Nếu một bước kiểm soát bắt buộc cần có việc khác làm nền, hãy xếp việc đó trước và ghi lý do. Màn hình được nhiều người thích không thay được điều kiện tiên quyết.",
  ),
  "tell-defects-from-new-requirements-and-requests": t(
    "A defect is a mismatch between observed behavior and the requirement that was in effect, supported by its test. A suggestion proposes behavior not already required. A complaint alone does not tell you which it is.",
    "Lỗi là hành vi quan sát được không khớp yêu cầu đang có hiệu lực, có phép thử để đối chiếu. Đề xuất mới lại muốn có hành vi chưa được yêu cầu. Chỉ có lời phàn nàn thì chưa phân loại được.",
  ),
  "analyse-change-impact-across-data-people-and-timing": t(
    "Trace who, which data and which dates the change affects. Check any mandatory control before asking the owner to decide. A favorable estimate or agreement in a workshop is evidence, not approval.",
    "Lần theo thay đổi ảnh hưởng tới ai, dữ liệu nào và mốc thời gian nào. Kiểm tra các bước bắt buộc trước khi trình người có quyền quyết. Ước tính tốt hay đồng thuận trong buổi họp là bằng chứng, không phải quyết định duyệt.",
  ),
  "record-approval-decision-version-and-effective-date": t(
    "A conditional approval records what is permitted now and what must happen first. An unmet condition keeps the release from taking effect unless the record explicitly authorizes some narrower preparatory action.",
    "Duyệt có điều kiện ghi rõ được làm gì ngay và việc gì phải xong trước. Khi chưa đáp ứng điều kiện thì chưa được đưa bản thay đổi vào hiệu lực, trừ phần chuẩn bị hẹp hơn nếu quyết định ghi rõ được phép.",
  ),
  "compare-two-proposals-to-the-effective-baseline": t(
    "Separate labels do not make the requests independent. If the same case meets both sets of conditions and the two rules demand incompatible outcomes, the conflict needs an explicit priority or revised scope.",
    "Tên khác nhau không có nghĩa hai đề nghị độc lập. Nếu cùng một hồ sơ thỏa điều kiện của cả hai nhưng bị yêu cầu xử lý theo hai cách không thể đồng thời thực hiện, cần quyết định quy tắc ưu tiên hoặc sửa phạm vi.",
  ),
  "refresh-the-change-analysis-after-a-baseline-update": t(
    "A new accepted version can change which work or risk a proposal adds. Reassess against the baseline now in force and retain a link to the prior analysis so reviewers can see what changed.",
    "Phiên bản mới được duyệt có thể làm đổi khối lượng việc hay rủi ro mà đề xuất tạo thêm. Hãy phân tích lại theo bản đang có hiệu lực và giữ liên kết tới bản phân tích cũ để biết điểm nào đã thay đổi.",
  ),
  "distinguish-a-deployment-rollback-from-business-reversal": t(
    "Restoring software changes what rules new work follows. It does not undo transactions already executed. Reconcile those payments separately and obtain specific authority before reversing any of them.",
    "Khôi phục phần mềm chỉ đổi quy tắc xử lý việc tiếp theo, không hoàn tác giao dịch đã thực hiện. Đối chiếu riêng các khoản đã trả và xin quyết định riêng trước khi đảo bất kỳ khoản nào.",
  ),
  "bound-a-temporary-exception-with-an-expiry": t(
    "The original exception stops at its written expiry. Continued demand for it is not an extension. The authorized owner must record a new decision with its own scope and expiry if it is needed again.",
    "Ngoại lệ cũ hết hiệu lực tại mốc đã ghi. Việc vẫn có nhu cầu không tự gia hạn ngoại lệ. Nếu cần dùng tiếp, người có thẩm quyền phải ghi quyết định mới, nêu phạm vi và hạn mới.",
  ),
  "join-independent-approvals-without-pooling-authority": t(
    "Each reviewer checks a different condition. One completed decision cannot stand in for the other. Keep the version pending until both independent approvals and any release conditions are satisfied.",
    "Mỗi người duyệt kiểm tra một điều kiện khác nhau. Có một quyết định không thay cho quyết định còn lại. Giữ bản đó ở trạng thái chờ đến khi đủ hai phê duyệt độc lập và các điều kiện triển khai.",
  ),
  "check-a-release-before-closing-its-change-record": t(
    "Approval grants authority within the recorded scope. To close the work, still verify that the approved version actually ran for the intended cases and that no out-of-scope cases were changed.",
    "Phê duyệt cho phép thay đổi trong phạm vi đã ghi. Muốn đóng hồ sơ vẫn phải xác minh đúng phiên bản đã chạy cho đúng nhóm hồ sơ và không đổi những trường hợp ngoài phạm vi.",
  ),
  "reconcile-parallel-edits-and-avoid-stale-approval": t(
    "The accepted baseline moved while the other request was pending. Compare the pending change to the current baseline, identify overlapping clauses or tests, and preserve each original proposal for review.",
    "Bản đã duyệt thay đổi trong lúc đề nghị kia còn chờ. So đề nghị đó với bản hiện tại, chỉ ra điều khoản hay phép thử bị chồng lấn, và giữ cả hai đề nghị gốc để xem xét lại.",
  ),
  "trace-and-triage-a-proposal-in-the-register": t(
    "The analyst and the register show the evidence and implications. Setting the effective version is still the service owner's decision. Record the version and effective date rather than assuming the newest proposal is already in force.",
    "Người phân tích và sổ đề nghị cho thấy bằng chứng và hệ quả. Chọn bản có hiệu lực vẫn là quyết định của người phụ trách dịch vụ. Ghi rõ phiên bản và ngày hiệu lực, không coi đề nghị mới nhất đã được áp dụng.",
  ),
  "audit-exception-expiry-and-old-case-integrity": t(
    "X06 arrives exactly at 16:00, so it tests whether equality follows the old or new rule. Cases before or after that time can both pass while an incorrect comparison mishandles the exact boundary.",
    "X06 đến đúng 16:00 nên kiểm tra tại chính thời điểm hết hạn phải dùng quy tắc nào. Hồ sơ đến trước và sau đều có thể xử lý đúng trong khi công thức so sánh vẫn xử lý sai trường hợp đúng mốc.",
  ),
  "phase-rollout-using-cohort-specific-readiness": t(
    "Passing on one shift supports a decision for that shift only. Staffing, authority and exception coverage can differ at other hours. Test those shifts before extending the rollout to them.",
    "Một ca đạt yêu cầu chỉ làm căn cứ quyết định cho ca đó. Nhân sự, thẩm quyền và khả năng xử lý ngoại lệ có thể khác vào giờ khác. Cần thử các ca còn lại trước khi mở rộng.",
  ),
  "distinguish-available-from-adopted-in-the-release-review": t(
    "A route listed as live may still be inaccessible or unfamiliar to the user. Check that people can actually use it and know how before interpreting low adoption as a preference for the old route.",
    "Kênh được ghi là đã mở vẫn có thể khó truy cập hoặc người dùng chưa biết cách dùng. Kiểm tra họ thực sự vào được và biết thao tác trước khi quy việc ít sử dụng cho sở thích dùng kênh cũ.",
  ),
};
