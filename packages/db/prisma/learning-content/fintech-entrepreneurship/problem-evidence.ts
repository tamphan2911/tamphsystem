import { fintechLesson, source, sources, t } from "./model";

export const problemEvidence = [
  fintechLesson({
    key: "separate-symptoms-causes-and-the-customer-job",
    title: t(
      "Write the customer problem without prescribing a feature",
      "Viết vấn đề của khách mà chưa vội chọn tính năng",
    ),
    concept: t(
      "A job is the progress someone needs to make in a particular situation. A symptom is what they observe; a cause is a proposed explanation that needs evidence. A feature request often names a solution rather than the job. Two operators may ask for the same button because they face different causes, so the same feature need not solve both problems.",
      "Công việc cần làm là kết quả người dùng muốn đạt trong một hoàn cảnh cụ thể. Dấu hiệu là điều họ nhìn thấy; nguyên nhân là cách giải thích cần kiểm chứng. Yêu cầu tính năng thường nêu luôn cách giải, không nói họ cần đạt điều gì. Hai người có thể cùng xin một nút vì gặp hai nguyên nhân khác nhau, nên cùng tính năng chưa chắc giải quyết cả hai.",
    ),
    method: t(
      "Write when the problem arises, who owns the immediate task, what they are trying to accomplish, and what remains unresolved with the current workaround. List at least two possible causes, then name an observation that tells them apart. Define the success measure at the level of the work, not whether a new screen exists.",
      "Ghi vấn đề xuất hiện lúc nào, ai thực hiện, họ muốn đạt gì và cách đang dùng còn để vướng ở đâu. Nêu ít nhất hai nguyên nhân có thể có, rồi chọn bằng chứng giúp phân biệt. Đo kết quả công việc thay vì đo có thêm màn hình chưa.",
    ),
    worked: t(
      "Two owners ask for 'a warning before closing'. At one shop the export is missing entirely; at the other the file exists but the shift worker cannot see which cash entries were checked. The first case needs timely source delivery or a clear next-day fallback. The second needs a hand-off state. A warning may draw attention in both cases, but does not supply missing data. A useful measure is the proportion of cases that can be closed with a verified next action before the shift ends.",
      "Hai chủ quầy cùng xin ‘cảnh báo trước lúc chốt sổ’. Một nơi chưa có tệp bảng kê; nơi kia có tệp nhưng nhân viên ca sau không biết khoản nào đã kiểm. Nơi đầu cần nguồn đúng giờ hoặc cách xử lý rõ vào hôm sau. Nơi sau cần trạng thái bàn giao. Cảnh báo có thể giúp chú ý ở cả hai nơi nhưng không tạo ra dữ liệu đang thiếu. Có thể đo tỷ lệ hồ sơ xác định được bước xử lý tiếp theo trước khi hết ca.",
    ),
    variation: t(
      "A customer may already reconcile correctly, but only with two people at close. In that case the unmet need may be independent work rather than error reduction. Observe the workload as an input and use error rate as a guardrail instead of restating the job as 'add automation'.",
      "Khách có thể đã đối soát đúng nhưng chỉ khi có hai người vào lúc chốt. Nhu cầu chưa đáp ứng có thể là một người tự làm được, không phải giảm lỗi. Quan sát khối lượng công việc làm dữ liệu đầu vào và giữ tỷ lệ lỗi như giới hạn, đừng viết vấn đề thành ‘thêm tự động hóa’.",
    ),
    practice: [
      t(
        "Two bookkeepers request a one-click matching feature. One receives a usable export after the shift ends; the other receives it early but cannot tell which of two similar amounts matches an order. Write the customer job. Identify the likely constraint in each case and one observation to confirm it. Say why the feature request alone cannot determine the next step.",
        "Hai nhân viên ghi sổ cùng xin tính năng ghép bằng một nút. Một người nhận tệp dùng được sau khi hết ca. Người kia có tệp từ sớm nhưng không biết khoản nào trong hai khoản gần bằng nhau khớp đơn. Viết công việc họ cần làm. Nêu nút thắt có thể có ở từng nơi và điều cần quan sát để kiểm. Giải thích vì sao chỉ dựa vào tính năng được xin chưa chọn được bước tiếp.",
      ),
      t(
        "The job is to identify payments that match orders or record a verified next action before hand-off. Check export arrival against the shift cutoff for the first case. For the second, compare references and timestamps on a fake reconstruction of the ambiguous rows. A one-click action does not make a late file arrive and may hide ambiguity, so choose the next test for the observed constraint.",
        "Công việc là xác định khoản nào khớp đơn hoặc ghi bước xử lý tiếp theo có căn cứ trước khi bàn giao. Nơi đầu kiểm giờ nhận tệp so với giờ hết ca. Nơi sau dùng dòng giả để dựng lại hai khoản giống nhau, rồi so mã và thời điểm. Bấm một nút không làm tệp về sớm và có thể che mất giao dịch khó phân biệt, nên chọn phép thử theo nút thắt đã thấy.",
      ),
    ],
    reading: source(
      sources.interview,
      "Running Lean, chapter 8: the Job-to-be-Done",
      t(
        "Rewrite one proposed feature into a job, context and observable outcome.",
        "Viết lại một tính năng đề xuất thành công việc, hoàn cảnh và kết quả có thể quan sát.",
      ),
    ),
    check: [
      t(
        "A participant asks for an extra alert because a source file never arrives during the shift. What should be investigated first?",
        "Người tham gia xin cảnh báo thêm vì tệp nguồn không bao giờ về trong ca. Nên kiểm gì trước?",
      ),
      t(
        "When the source is available and how the worker handles a missing file.",
        "Khi nào có tệp nguồn và nhân viên xử lý thế nào khi thiếu tệp.",
      ),
      t(
        "Which notification color should be chosen.",
        "Nên dùng màu nào cho cảnh báo.",
      ),
      t(
        "Whether the participant will give a higher app rating.",
        "Người đó có thể cho ứng dụng điểm cao hơn không.",
      ),
    ],
    explanation: t(
      "The request describes a possible feature, not the cause or the desired outcome. Check availability and the fallback workflow first.",
      "Yêu cầu chỉ nêu một tính năng có thể dùng, chưa nói nguyên nhân hay kết quả cần đạt. Kiểm nguồn và cách xử lý khi thiếu trước.",
    ),
    minutes: 20,
  }),
  fintechLesson({
    key: "compare-stated-preference-with-a-realistic-switch",
    title: t(
      "Test a switch without mistaking interest for adoption",
      "Thử đổi cách làm mà không nhầm quan tâm với sử dụng thật",
    ),
    concept: t(
      "Switching costs are the effort, delay, risk or money required to move away from an existing way of working. A replacement must be useful and fit the moment when the customer can act. A low-risk trial can test one step without committing to a full migration. A request for training, a deposit or a repeated use reflects a different level of action; none automatically proves a recurring purchase.",
      "Chi phí chuyển đổi là công sức, thời gian, rủi ro hoặc tiền khi bỏ cách cũ. Cách thay thế phải có ích và phù hợp lúc khách có thể quyết định. Một đợt thử ít rủi ro kiểm được một bước mà chưa cần chuyển cả hệ thống. Xin hướng dẫn, đặt cọc hay dùng lại là các mức hành động khác nhau; không bước nào tự chứng minh khách sẽ trả phí định kỳ.",
    ),
    method: t(
      "Map what has to happen before a buyer can switch: file access, time to train, backup and ability to return to old records. Offer a small specific commitment under clear conditions and record whether it happens by a deadline. Ask neutrally about refusal and retain exits in the original roster. Verify any money or permission separately and disclose what work is still done by staff.",
      "Vẽ các bước trước khi khách có thể đổi: quyền dùng tệp, thời gian học, sao lưu và khả năng quay lại sổ cũ. Đề nghị một cam kết nhỏ, có điều kiện rõ; ghi việc có diễn ra đúng hạn không. Hỏi trung lập vì sao khách từ chối và giữ họ trong danh sách ban đầu. Xác minh riêng tiền và quyền, đồng thời nói rõ phần việc vẫn do nhân viên làm.",
    ),
    worked: t(
      "Eight owners praise the demonstration. Five agree to book a second appointment, three attend, and two use a staff-prepared report during a simulated close. Keep 5/8 bookings, 3/8 attendance and 2/8 simulated use separate. One owner says they cannot switch before payroll week ends even though the report was useful. A follow-up can offer a reversible pilot after that date. None of these events is a verified subscription.",
      "Tám chủ quầy khen buổi trình diễn. Năm người đặt lịch lần hai, ba đến, hai dùng báo cáo nhân viên chuẩn bị trong lần chốt giả lập. Tách 5/8 đặt lịch, 3/8 đến và 2/8 dùng thử. Một chủ nói chưa thể đổi trước khi hết tuần trả lương dù báo cáo có ích. Có thể hẹn thử sau thời điểm đó, với cách quay lại quy trình cũ. Chưa có sự kiện nào là thuê bao đã xác minh.",
    ),
    variation: t(
      "A payment linked to a fully refundable reservation proves that the payment occurred under those terms, not that the buyer will keep paying. Separate the refund condition from any recurring subscription offer and measure at the actual decision point.",
      "Tiền đã trả để giữ chỗ và có thể hoàn toàn bộ chỉ xác nhận đã trả với điều kiện đó, không nói khách sẽ tiếp tục trả. Ghi điều kiện hoàn riêng với đề nghị thuê bao định kỳ và đo khi tới lúc khách phải quyết định.",
    ),
    practice: [
      t(
        "Ten eligible shops are offered a reversible end-of-shift trial. Seven book, five attend, and four replace their handwritten list during a test with synthetic records. One owner pays a refundable 50,000 VND reservation. Report all four events against the original roster. The stated rule requires at least half of invited shops to replace the list; decide whether it passes and propose a follow-up for shops that booked but did not attend.",
        "Mười quầy đủ điều kiện được mời thử lúc hết ca và có thể quay lại cách cũ. Bảy đặt lịch, năm tham gia, bốn thay danh sách viết tay trong lần thử dữ liệu giả. Một chủ trả 50.000 đồng giữ chỗ có thể hoàn. Báo bốn sự kiện theo danh sách ban đầu. Quy tắc đòi ít nhất một nửa số được mời thay danh sách. Nêu kết quả và đề xuất cách hỏi nhóm đã đặt lịch nhưng vắng.",
      ),
      t(
        "Record 7/10 booked, 5/10 attended, 4/10 switched within the synthetic trial, and 1/10 paid a refundable reservation. Four is below the five required, so the threshold is not met. Ask whether scheduling, permission or another issue prevented attendance. Keep that response separate from the test result. Do not recalculate the primary result as four of five.",
        "Ghi 7/10 đặt lịch, 5/10 tham gia, 4/10 đổi trong buổi giả lập và 1/10 trả tiền giữ chỗ có thể hoàn. Bốn ít hơn mức cần là năm nên chưa đạt. Hỏi xem vướng lịch, quyền dùng dữ liệu hay việc khác. Ghi câu trả lời riêng, không tính lại chỉ số chính thành bốn trong năm.",
      ),
    ],
    reading: source(
      sources.switchDesign,
      "Running Lean, chapter 9: the Concierge MVP and design to cause a switch",
      t(
        "Distinguish a safer commitment to try from the steps needed for a full switch.",
        "Phân biệt cam kết dùng thử có thể quay lại với các bước cần để đổi hẳn cách làm.",
      ),
    ),
    check: [
      t(
        "A trial lets a team work on fake files with live staff assistance. The team requests another session. Which claim is reasonable?",
        "Đợt thử cho nhóm thao tác trên tệp giả có nhân viên hỗ trợ trực tiếp. Nhóm xin thêm một buổi. Kết luận nào có căn cứ?",
      ),
      t(
        "The group requested a repeat under a supported format; independent use and purchase remain unverified.",
        "Nhóm xin dùng lại trong hình thức có hỗ trợ; chưa xác minh tự dùng hay mua.",
      ),
      t(
        "Approval to import real data is already established.",
        "Đã có quyền nhập hồ sơ thật.",
      ),
      t(
        "The team will certainly buy an annual subscription.",
        "Nhóm chắc chắn mua thuê bao năm.",
      ),
    ],
    explanation: t(
      "The action is a repeat request in a specific setting. Record the setting and avoid extending the claim to rights, use or payments not tested.",
      "Hành động là xin làm lại trong điều kiện cụ thể. Ghi rõ điều kiện và không suy thêm về quyền, việc dùng hay khoản tiền chưa thử.",
    ),
    minutes: 23,
  }),
];
