import { t } from "./model";

export const elicitationFeedback: Readonly<
  Record<string, ReturnType<typeof t>>
> = {
  "select-an-elicitation-method-for-the-evidence-needed": t(
    "To find what is authorized, check the current approved policy and verify its interpretation with the owner. Observation shows what people do, which may differ from what the policy permits.",
    "Muốn biết được phép làm gì, xem bản quy định đang có hiệu lực và hỏi người chịu trách nhiệm nếu cần làm rõ. Quan sát cho biết mọi người đang làm gì, có thể khác với điều quy định cho phép.",
  ),
  "interview-with-neutral-prompts-and-example-probes": t(
    "Asking for the last real example lets the person describe the steps and trouble spots in their own words. A prompt that names the cause or expects agreement can steer them toward the interviewer's explanation.",
    "Hỏi về lần gần nhất giúp người trả lời tự kể các bước và chỗ vướng. Câu hỏi nêu sẵn nguyên nhân hoặc gợi họ đồng ý có thể dẫn họ theo cách giải thích của người phỏng vấn.",
  ),
  "observe-work-with-a-consistent-event-protocol": t(
    "One walkthrough shows that a path can happen; it does not estimate what a day is typically like. Define start and end events and collect actual cases across the relevant times before estimating waits.",
    "Đi qua quy trình một lần chỉ cho thấy tình huống đó có thể xảy ra, chưa đại diện cho cả ngày. Quy định rõ mốc bắt đầu và kết thúc rồi thu hồ sơ thực tế ở các khoảng giờ cần xét trước khi ước tính thời gian chờ.",
  ),
  "reconcile-policy-documents-with-operational-records": t(
    "A template is evidence of which fields were expected when that version applied. It is not evidence that older staff used or populated those fields. Check the applicable date and look at the records created at that time.",
    "Biểu mẫu cho biết phiên bản đó yêu cầu những trường nào. Nó không chứng minh hồ sơ cũ đã dùng hay điền đủ các trường ấy. Kiểm tra ngày hiệu lực và xem các hồ sơ được lập vào thời điểm cần xét.",
  ),
  "elicitate-an-interface-contract-from-real-boundaries": t(
    "Identical labels can carry different meanings: a timestamp might mark sending in one system and receipt in another. Verify definitions, units and timing, then check how the receiving system confirms the record.",
    "Cùng tên trường vẫn có thể khác nghĩa: một hệ thống ghi giờ gửi, hệ kia ghi giờ nhận. Kiểm tra định nghĩa, đơn vị và thời điểm, rồi xem hệ thống nhận xác nhận bản ghi bằng cách nào.",
  ),
  "use-brainstorming-to-generate-not-approve-options": t(
    "The list records what people proposed in that session. It says nothing by itself about feasibility, representativeness or authority. Compare and approve the alternatives in separate steps.",
    "Danh sách ghi những ý tưởng đã được nêu trong buổi đó. Chỉ danh sách chưa cho biết ý tưởng khả thi, đại diện cho mọi người hay đã được duyệt. So sánh và phê duyệt ở các bước riêng.",
  ),
  "facilitate-a-workshop-with-an-explicit-decision": t(
    "Agreement in the room can support a recommendation but cannot grant an exception when the authorized owner is absent. Record the proposal, evidence and open questions, then ask that owner for a decision.",
    "Đồng thuận trong phòng có thể làm căn cứ đề xuất, nhưng không cho phép áp dụng ngoại lệ khi người có quyền quyết vắng mặt. Ghi đề xuất, bằng chứng và câu hỏi còn mở rồi chuyển đúng người xem xét.",
  ),
  "use-focus-groups-for-interpretations-not-prevalence": t(
    "The group can reveal why people read a message differently or where wording confuses them. Six participants do not establish how common each interpretation is in the population. Test prevalence on an appropriate sample.",
    "Thảo luận nhóm có thể chỉ ra vì sao mọi người hiểu thông báo khác nhau hoặc chỗ nào gây nhầm. Sáu người không cho biết từng cách hiểu phổ biến đến đâu trong toàn bộ người dùng. Muốn đo tỷ lệ cần lấy mẫu phù hợp.",
  ),
  "design-a-neutral-question-that-measures-one-thing": t(
    "Someone may find a process fast but unclear. One rating mixes those two judgments and cannot say which needs work. Ask one neutral question for each dimension.",
    "Một người có thể thấy quy trình nhanh nhưng khó hiểu. Một điểm chung trộn hai nhận xét và không cho biết nên sửa phần nào. Hỏi riêng về tốc độ và độ rõ, không gợi sẵn câu trả lời.",
  ),
  "separate-sampling-coverage-from-the-response-rate": t(
    "Weekend users could not be invited because they were missing from the list. That is a coverage problem, not a choice not to respond. Increasing weekday replies alone still leaves weekend users absent.",
    "Không mời được người dùng cuối tuần vì danh sách không có họ. Đó là thiếu độ bao phủ, không phải họ được mời rồi không trả lời. Tăng số phản hồi ngày thường vẫn không bù được nhóm cuối tuần bị thiếu.",
  ),
  "audit-recruitment-and-valid-answers-by-channel": t(
    "This channel and shift has no valid answers to the clarity question, so the rate has a zero denominator. Report it as not measurable, not 0% clear; the latter would falsely imply people answered and none found it clear.",
    "Ở kênh tại quầy buổi tối không có câu trả lời hợp lệ về độ rõ, nên mẫu số bằng 0. Hãy ghi không tính được, không ghi 0% thấy rõ; ghi 0% sẽ khiến người đọc tưởng đã có người trả lời nhưng không ai thấy rõ.",
  ),
  "record-only-the-information-needed-to-answer-the-question": t(
    "A unique shift and exact times can reveal who the record describes even without names. Check what could be inferred from other information, then remove, group or restrict details not needed for the decision.",
    "Ca trực chỉ có một người và giờ chính xác vẫn có thể làm lộ danh tính dù đã bỏ tên. Xem có thể suy ra ai khi ghép với dữ liệu khác rồi bỏ bớt, gộp nhóm hoặc hạn chế xem các chi tiết không cần cho quyết định.",
  ),
  "compare-independent-sources-not-copies-of-one-record": t(
    "Both reports can repeat the same original error. Trace their inputs before treating agreement as support. Find a separately recorded event or another source that did not rely on the same entry.",
    "Hai báo cáo có thể lặp lại cùng một lỗi từ bản ghi gốc. Kiểm tra nguồn đầu vào trước khi coi số khớp là bằng chứng. Tìm một sự kiện được ghi riêng hoặc nguồn không lấy từ mục đó.",
  ),
  "confirm-scope-and-definition-before-resolving-a-conflict": t(
    "Copying a log creates more copies, not more observations. First check that the compared records define the same event and period. Then identify a genuinely separate source to resolve any disagreement.",
    "Sao chép nhật ký chỉ làm tăng số bản sao, không tăng số lần quan sát. Trước hết kiểm tra hai hồ sơ có cùng định nghĩa sự kiện và kỳ theo dõi không. Sau đó tìm nguồn được ghi độc lập để xử lý chênh lệch.",
  ),
  "publish-confirmed-findings-without-inventing-approval": t(
    "Confirmation establishes a finding, such as what staff do today. The baseline changes only when the person with authority makes and records a separate decision about the proposed requirement.",
    "Xác minh giúp kết luận một việc, chẳng hạn nhân viên đang làm gì. Bản yêu cầu đã duyệt chỉ đổi khi người có thẩm quyền quyết định riêng về đề xuất và ghi nhận quyết định đó.",
  ),
  "audit-interview-and-record-claims-in-a-worksheet": t(
    "A receipt earlier than its corresponding send cannot measure travel time as recorded. Check the event IDs, clocks and source versions for both entries. Do not take an absolute value or silently discard the row.",
    "Giờ nhận sớm hơn giờ gửi tương ứng không dùng được để tính thời gian chuyển như đang ghi. Kiểm tra mã sự kiện, đồng hồ và phiên bản nguồn của cả hai dòng. Không lấy trị tuyệt đối hoặc lặng lẽ bỏ dòng.",
  ),
};
