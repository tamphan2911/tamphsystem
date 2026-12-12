import { t } from "./model";

export const professionFeedback: Readonly<
  Record<string, ReturnType<typeof t>>
> = {
  "six-concepts-before-a-solution": t(
    "The need is to confirm receipt without another trip. The sentence says what claimants need to know, not how the service must tell them. A mobile app and a kiosk are designs that can be compared against that need.",
    "Người nộp cần biết hồ sơ đã tới bộ phận tài chính mà không phải quay lại. Câu này nêu điều họ cần biết, chưa quy định dịch vụ phải thông báo bằng cách nào. Ứng dụng và ki-ốt là hai phương án có thể đem ra so.",
  ),
  "separate-the-analyst-role-from-the-decision": t(
    "The analyst explains why the rollout may be worthwhile, and the clerks can confirm what happens today. Neither role automatically carries spending authority. Check the delegation for this type and amount of spending.",
    "Người phân tích giải thích vì sao nên cân nhắc triển khai, còn nhân viên có thể xác nhận cách làm hiện tại. Hai vai trò đó không tự có quyền duyệt chi. Hãy xem ai được giao quyền đối với loại chi và mức chi này.",
  ),
  "distinguish-need-requirement-and-design": t(
    "Retrieving a timestamp and claim ID is something the service must let the claimant do. A colored banner and a paper slip specify how an acknowledgment would be delivered, so they are design choices.",
    "Tra cứu thời điểm tiếp nhận và mã hồ sơ là việc dịch vụ phải cho phép người nộp làm được. Dải thông báo có màu và phiếu giấy quy định cách gửi xác nhận, nên đó là lựa chọn thiết kế.",
  ),
  "classify-purpose-behavior-quality-and-transition": t(
    "The one-time reconciliation ensures unpaid claims are not lost when switching registers. Ongoing retention and status lookup still matter after the switch. They are not limited to the changeover.",
    "Đối chiếu một lần giúp không bỏ sót hồ sơ chưa trả tiền khi chuyển sang sổ mới. Sau khi chuyển xong, hồ sơ vẫn cần được lưu và người nộp vẫn cần tra cứu trạng thái. Hai yêu cầu đó không chỉ áp dụng lúc chuyển đổi.",
  ),
  "map-influence-and-impact-separately": t(
    "Authority determines who can sign off. Impact determines whose experience the change affects. People who may gain or lose access should be consulted about that experience even when they do not approve the budget.",
    "Thẩm quyền cho biết ai được quyết định. Mức ảnh hưởng cho biết trải nghiệm của ai sẽ thay đổi. Cần hỏi những người có thể dễ dùng hơn hoặc gặp thêm trở ngại, dù họ không có quyền duyệt ngân sách.",
  ),
  "treat-stakeholder-claims-as-evidence-not-votes": t(
    "One team might count messages sent while the other counts distinct claims received. Match the exact event and claim IDs over the same period first. Averaging totals that count different things does not resolve the discrepancy.",
    "Một nhóm có thể đếm thông báo đã gửi, còn nhóm kia đếm từng hồ sơ đã nhận. Trước hết, đối chiếu loại sự kiện và mã hồ sơ trong cùng kỳ. Lấy trung bình hai số đếm khác nhau không giải thích được vì sao chúng lệch.",
  ),
  "make-one-role-accountable-without-excluding-experts": t(
    "Mandatory sign-offs are not interchangeable. Give each decision a separate row, with the criterion it covers and the role with final authority for it. That preserves both checks and makes a missing approval visible.",
    "Hai bước duyệt bắt buộc không thay thế cho nhau. Ghi mỗi quyết định trên một dòng riêng, nêu điều kiện cần xét và ai có quyền quyết định cuối ở bước đó. Nhờ vậy giữ được cả hai bước và phát hiện ngay nếu thiếu một lần duyệt.",
  ),
  "write-a-problem-statement-without-asserting-a-cause": t(
    "Seven return visits are something the team observed. The cause still needs evidence. Blaming the interface or promising that a portal will fix every case would treat an untested explanation or design as a fact.",
    "Nhóm quan sát được bảy người quay lại, nhưng chưa biết nguyên nhân. Quy lỗi cho giao diện hoặc khẳng định cổng trực tuyến sẽ xử lý hết là coi một giả thuyết chưa kiểm tra như sự thật.",
  ),
  "separate-observed-facts-assumptions-and-open-questions": t(
    "The predicted reduction is an assumption because it is part of the proposal and has not been tested. The packet count is an observation about the sample. Whether every evening visit was recorded is an open question.",
    "Dự đoán số hồ sơ thiếu biên nhận sẽ giảm một nửa là giả định vì chưa thử. Số hồ sơ thiếu giấy tờ là quan sát trên mẫu đã xem. Việc sổ có ghi đủ lượt đến buổi tối hay không vẫn là câu hỏi cần xác minh.",
  ),
  "define-the-baseline-denominator-before-setting-a-target": t(
    "The unit is a claim. Count each affected claim once and divide eight by all 40 eligible claims. Twelve divided by 40 measures calls per claim, which is useful for workload but not for the share of claims affected.",
    "Đơn vị tính là hồ sơ. Đếm mỗi hồ sơ bị ảnh hưởng một lần rồi chia 8 cho 40 hồ sơ đủ điều kiện. Lấy 12 chia 40 cho biết số cuộc gọi bình quân trên mỗi hồ sơ, hữu ích để tính khối lượng công việc nhưng không phải tỷ lệ hồ sơ bị ảnh hưởng.",
  ),
  "audit-receipt-evidence-in-a-worksheet": t(
    "Only 18 claims reached the full observation window, and three of those had a repeat inquiry. The other inquiry belongs to a claim still being followed, so keep it out of both counts for this fixed-window rate. It can still count in a separate call-workload report.",
    "Chỉ 18 hồ sơ đã được theo dõi đủ thời gian, trong đó có ba hồ sơ bị hỏi lại. Lượt hỏi còn lại thuộc hồ sơ chưa theo dõi đủ kỳ nên không đưa vào tử số hay mẫu số của tỷ lệ này. Vẫn có thể tính lượt đó khi báo khối lượng cuộc gọi.",
  ),
  "brief-a-decision-with-evidence-and-an-alternative": t(
    "The pilot passed the target but failed a separate requirement. The improvement does not cancel the access problem. Record who was affected, change the design or compare an alternative, and retest before recommending expansion.",
    "Thử nghiệm đạt mục tiêu chính nhưng vi phạm một điều kiện riêng. Kết quả tốt hơn không xóa được trở ngại tiếp cận. Ghi ai bị ảnh hưởng, sửa thiết kế hoặc so với phương án khác, rồi thử lại trước khi đề nghị mở rộng.",
  ),
  "set-a-guardrail-owned-by-someone-who-can-act": t(
    "A mandatory safeguard has its own decision rule. Follow the agreed action and involve the person authorized to act. Averaging the results can make the failure disappear from a score without removing the harm.",
    "Điều kiện bảo vệ bắt buộc có quy tắc xử lý riêng. Thực hiện bước đã thống nhất và báo cho người có quyền xử lý. Lấy trung bình có thể che việc không đạt trên bảng điểm, nhưng không khắc phục được ảnh hưởng thật.",
  ),
  "set-an-evidence-threshold-proportionate-to-a-decision": t(
    "A paper trial is easy to undo and need not remove an existing route. Closing a staffed channel is harder to reverse and can leave people unable to use the service. Verify how they will be served and who can authorize closure before acting.",
    "Thử trên giấy dễ dừng và không nhất thiết bỏ kênh đang dùng. Đóng quầy có nhân viên khó đảo ngược hơn và có thể khiến một số người không còn cách dùng dịch vụ. Trước khi đóng, cần xác minh họ sẽ được phục vụ ra sao và ai có thẩm quyền quyết định.",
  ),
  "map-business-objectives-to-outcomes-and-measures": t(
    "A slide deck and a notice are things the team produced. Fewer comparable claimants needing help with the next step is a change in what people experience. Measure it on comparable claims and observation windows.",
    "Bộ slide và thông báo là sản phẩm nhóm đã làm ra. Việc ít người phải hỏi lại để biết bước tiếp theo mới là thay đổi trong trải nghiệm. Hãy đo trên các hồ sơ tương đương, theo dõi trong cùng khoảng thời gian.",
  ),
  "record-a-business-assumption-and-its-disconfirming-test": t(
    "A useful assumption states how it could be shown wrong. Assign someone to run the test by a given date and say which decision changes if the evidence contradicts the assumption. Until then, keep it separate from verified facts.",
    "Giả định có ích phải nói rõ kiểm tra thế nào để biết nó sai. Giao người kiểm tra trước một ngày cụ thể và nêu quyết định nào phải đổi nếu kết quả trái với giả định. Khi chưa có kết quả, đừng ghi giả định như một sự thật đã xác minh.",
  ),
  "agree-on-success-when-stakeholder-objectives-conflict": t(
    "A single preference score can hide who loses access or whether an option violates a requirement. Show the benefits, costs and conditions for each group separately so the decision owner can see what can be traded off and what cannot.",
    "Một điểm ưu tiên chung có thể che mất ai bị mất kênh tiếp cận hoặc phương án nào vi phạm điều kiện. Trình bày riêng lợi ích, chi phí và điều kiện của từng nhóm để người có quyền quyết thấy điều gì có thể đánh đổi và điều gì không.",
  ),
};
