import { baLesson, chapter, t } from "./model";

export const elicitationGroups = [
  baLesson({
    key: "use-brainstorming-to-generate-not-approve-options",
    title: t(
      "Brainstorm options before judging them",
      "Động não để tìm phương án trước khi đánh giá",
    ),
    minutes: 24,
    concept: t(
      "Brainstorming deliberately separates generating possibilities from evaluating them. Silent writing first gives people time to think without copying the loudest participant. A long list is evidence of ideas raised, not evidence of feasibility, an approval or a representative preference rate.",
      "Động não chủ động tách lúc nghĩ ra cách làm khỏi lúc chọn. Cho viết riêng trước giúp mỗi người tự suy nghĩ, không nói theo người lên tiếng nhiều nhất. Danh sách dài chỉ cho biết đã có những ý tưởng nào, chưa chứng minh khả thi, đã duyệt hay được đa số người dùng ủng hộ.",
    ),
    method: t(
      "Frame a need and keep solution wording out of the prompt. Give everyone quiet time, then take one suggestion per turn without ranking. Group equivalent mechanisms and keep distinct assumptions visible. After generation, compare the ideas against agreed controls and identify one test per plausible option.",
      "Nêu nhu cầu, không đưa sẵn cách làm vào câu hỏi. Cho vài phút viết riêng, rồi lần lượt lấy mỗi người một ý mà chưa xếp hạng. Gộp cách làm giống nhau nhưng giữ các giả định khác nhau. Sau khi đủ ý, so với điều kiện đã thống nhất và chọn một phép thử cho mỗi cách có triển vọng.",
    ),
    worked: t(
      "Prompt: ‘How can someone tell if a submitted claim reached Review without calling?’ Ideas include a numbered paper receipt, a portal status and an email after acceptance. ‘Automatic email when sent’ is distinct from ‘email when accepted’: one uses the sender's event, the other uses evidence of receipt. Keep both separately until a walkthrough checks timing and accessibility.",
      "Câu hỏi: ‘Làm sao người nộp biết nhóm xét đã nhận mà không phải gọi?’. Có ý cấp phiếu có số, hiện trạng thái trên cổng hoặc gửi email sau khi nhận. ‘Gửi email lúc chuyển đi’ khác ‘gửi khi bên kia nhận’: một cách dựa vào mốc gửi, cách kia cần bằng chứng đã nhận. Giữ riêng đến khi thử thao tác để kiểm mốc giờ và khả năng tiếp cận.",
    ),
    variation: t(
      "If a binding rule forbids sending claim details by email, keep the idea in the record as excluded with a reason. Consider a notice with no case details; verify that it still serves the need.",
      "Nếu quy định cấm gửi chi tiết hồ sơ qua email, giữ ý đó trong sổ với lý do loại. Có thể xem thông báo không kèm chi tiết; thử xem còn đáp ứng nhu cầu không.",
    ),
    practice: [
      t(
        "A manager announces they want a new dashboard before a brainstorming session. Rewrite the starting prompt and describe the first two steps.",
        "Quản lý báo muốn bảng theo dõi mới trước buổi động não. Viết lại câu mở đầu và mô tả hai bước đầu.",
      ),
      t(
        "Ask how claimants could tell whether their case has been accepted. Have participants write independently, then collect one idea per person without evaluation. Review controls and evidence only after collecting distinct ideas.",
        "Hỏi người nộp có thể biết đã nhận hồ sơ bằng cách nào. Cho viết riêng rồi lấy một ý mỗi người mà chưa chấm. Chỉ kiểm điều kiện và bằng chứng sau khi có các cách làm khác nhau.",
      ),
    ],
    check: [
      t(
        "What does a brainstorm result prove on its own?",
        "Riêng kết quả động não chứng minh được gì?",
      ),
      t(
        "Which ideas were proposed under that prompt.",
        "Những ý nào đã được nêu với đề bài đó.",
      ),
      t(
        "That the most repeated idea is technically feasible.",
        "Ý được nhắc nhiều nhất chắc chắn làm được về kỹ thuật.",
      ),
      t(
        "That participants approved the final design.",
        "Người dự đã duyệt thiết kế cuối.",
      ),
    ],
  }),
  baLesson({
    key: "facilitate-a-workshop-with-an-explicit-decision",
    title: t(
      "Facilitate a workshop that resolves a defined question",
      "Điều phối buổi làm việc để chốt đúng câu hỏi",
    ),
    minutes: 29,
    concept: t(
      "A facilitated workshop brings roles together to produce a shared artifact or decision, such as a reconciled process map. It is useful for seeing disagreement in real time. It does not turn a group consensus into authority when the governance rules require a separate approval.",
      "Buổi làm việc có điều phối tập hợp các vai trò để lập chung một đầu ra hoặc chốt một việc, chẳng hạn sơ đồ đã đối chiếu. Cách này giúp thấy bất đồng ngay lúc họp. Đồng thuận trong nhóm không thay thế phê duyệt riêng nếu quy trình yêu cầu.",
    ),
    method: t(
      "Circulate the question and sample evidence beforehand. Name a facilitator, recorder and accountable decider. Review the normal and exception paths against the same example IDs. At closing, read back decisions, split views, evidence needed, and the owner and due date of each unresolved item.",
      "Gửi trước câu cần giải và mẫu bằng chứng. Ghi ai điều phối, ai ghi chép, ai có quyền chốt. Dùng cùng mã ví dụ để đối chiếu luồng thường và ngoại lệ. Cuối buổi đọc lại điều đã chốt, ý còn khác, bằng chứng còn thiếu, người phụ trách và hạn từng mục.",
    ),
    reading: chapter(
      5,
      "Workshops",
      t(
        "Compare the outputs of each stage in the worked example.",
        "Đối chiếu đầu ra từng bước với ví dụ bên dưới.",
      ),
      [
        33,
        "Conduct Elicitation",
        t(
          "Distinguish evidence that was recorded from decisions that were authorised.",
          "Phân biệt bằng chứng đã ghi với quyết định được đúng người phê duyệt.",
        ),
      ],
    ),
    worked: t(
      "Intake says a claim enters Review when assigned; Review says it enters when acknowledged. Present a single redacted case with both times. The group agrees that the two events are distinct; they disagree on which starts the SLA. Record the shared map immediately but mark the SLA definition open. The policy owner checks the operating agreement and returns a dated decision after the meeting.",
      "Tiếp nhận nói hồ sơ vào nhóm xét lúc phân công; nhóm xét nói lúc xác nhận nhận. Đưa một hồ sơ đã bỏ nhận dạng có cả hai giờ. Cả nhóm đồng ý đây là hai mốc khác nhau, nhưng chưa thống nhất dùng giờ nào tính hạn dịch vụ. Ghi sơ đồ chung ngay, để định nghĩa hạn còn mở. Người phụ trách chính sách kiểm thỏa thuận và gửi quyết định có ngày sau cuộc họp.",
    ),
    variation: t(
      "If one necessary role cannot attend, the workshop can draft options. Do not mark their agreement inferred by absence. Give them the shared artifacts and ask a specific review question.",
      "Nếu một vai trò cần thiết vắng mặt, buổi họp vẫn soạn được phương án. Không suy họ đồng ý vì không có mặt. Gửi đầu ra chung và hỏi đúng chỗ cần xác nhận.",
    ),
    practice: [
      t(
        "Two roles agree on the normal route but disagree on who receives failed notifications. What belongs in the workshop outcome?",
        "Hai vai trò đồng ý luồng thường nhưng chưa thống nhất ai nhận báo lỗi gửi thông báo. Ghi gì ở đầu ra?",
      ),
      t(
        "Record the normal route as agreed. Preserve both accounts of the failure route, identify records and a decision owner, set the follow-up date and do not mark the exception accepted.",
        "Ghi luồng thường đã thống nhất. Giữ hai cách hiểu nhánh lỗi, nêu bản ghi cần xem và người chốt, đặt hạn kiểm lại. Chưa ghi ngoại lệ đã chấp nhận.",
      ),
    ],
    check: [
      t(
        "The workshop agrees on a policy exception, but the policy owner was absent. What is its status?",
        "Buổi họp thống nhất ngoại lệ nhưng người có quyền đổi chính sách vắng. Trạng thái là gì?",
      ),
      t(
        "A proposal pending the authorised decision.",
        "Đề xuất chờ người có quyền quyết.",
      ),
      t("An automatically effective policy.", "Quy định tự động có hiệu lực."),
      t("A completed system test.", "Ca kiểm hệ thống đã xong."),
    ],
  }),
  baLesson({
    key: "use-focus-groups-for-interpretations-not-prevalence",
    title: t(
      "Use a focus group to learn how people interpret an experience",
      "Dùng thảo luận nhóm để hiểu người dùng diễn giải trải nghiệm ra sao",
    ),
    minutes: 24,
    concept: t(
      "A focus group is a moderated discussion that explores how a selected group understands an experience or idea. Interaction can reveal language, doubts and competing interpretations. A recruited discussion group is usually not a representative survey. Do not turn counts of raised hands into population percentages.",
      "Thảo luận nhóm có người dẫn để tìm hiểu một nhóm được mời hiểu một trải nghiệm hoặc ý tưởng ra sao. Trao đổi giúp thấy từ ngữ, băn khoăn và cách hiểu khác nhau. Nhóm được mời thường không đại diện cả đối tượng sử dụng. Không đổi số người giơ tay thành tỷ lệ của toàn bộ người dùng.",
    ),
    method: t(
      "Recruit for relevant differences, set neutral prompts and write notes by theme and context rather than participant identity. Ask about an example, give people space to dissent, and report what the recruitment missed. Use a suitable separate sample if adoption depends on estimating prevalence.",
      "Mời người có khác biệt liên quan, dùng câu hỏi trung lập và ghi theo chủ đề, bối cảnh thay vì lưu danh tính. Hỏi về ví dụ cụ thể, tạo chỗ cho ý kiến trái chiều, báo nhóm còn thiếu ai. Nếu quyết định phụ thuộc vào việc biết tỷ lệ, dùng mẫu riêng phù hợp.",
    ),
    worked: t(
      "Four of six invited students think ‘Processed’ means money has arrived; two think it means Review accepted the case. Report both interpretations and the sample. Draft plain alternatives such as ‘Decision recorded’ and ‘Payment confirmed’ and test which actions participants take with each. Do not report that 67% of all students misunderstand it.",
      "Bốn trong sáu sinh viên được mời hiểu ‘Đã xử lý’ là tiền đã về; hai bạn hiểu nhóm xét đã nhận. Báo cả hai cách hiểu và mẫu. Thử câu rõ hơn như ‘Đã ghi quyết định’, ‘Đã xác nhận chi tiền’ rồi xem mỗi câu khiến người dùng làm gì. Không nói 67% toàn bộ sinh viên hiểu sai.",
    ),
    variation: t(
      "If a manager and their trainees attend together, use separate sessions or collect individual answers first. Apparent unanimity may reflect who spoke first.",
      "Nếu quản lý cùng nhóm tập sự dự chung, tách buổi hoặc lấy câu trả lời riêng trước. Nhìn như ai cũng đồng ý đôi khi chỉ vì có người nói đầu tiên.",
    ),
    practice: [
      t(
        "Five of seven self-selected callers dislike a label. State a defensible finding and an appropriate further check.",
        "Năm trong bảy người tự đăng ký nói không thích nhãn. Nêu điều có thể kết luận và kiểm gì tiếp.",
      ),
      t(
        "Most people in this group disliked the label; the study does not estimate the wider rate. Check why they disliked it and test comprehension with other channels and access needs.",
        "Đa số trong nhóm này không thích nhãn; chưa ước được tỷ lệ rộng hơn. Hỏi vì sao và thử khả năng hiểu ở kênh khác, với nhu cầu tiếp cận khác.",
      ),
    ],
    check: [
      t(
        "Which conclusion follows from a six-person focus group?",
        "Kết luận nào có căn cứ từ nhóm thảo luận sáu người?",
      ),
      t(
        "The group revealed specific interpretations to test.",
        "Nhóm cho thấy vài cách hiểu cụ thể cần kiểm tiếp.",
      ),
      t(
        "The exact population proportion is known.",
        "Đã biết tỷ lệ chính xác của toàn bộ người dùng.",
      ),
      t("The final requirement is authorised.", "Yêu cầu cuối đã được duyệt."),
    ],
  }),
];
