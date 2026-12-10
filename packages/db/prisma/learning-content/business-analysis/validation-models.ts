import { baLesson, t } from "./model";

export const validationModels = [
  baLesson({
    key: "model-domain-entities-and-relationships",
    title: t(
      "Choose business entities and distinguish them from events",
      "Chọn thực thể nghiệp vụ và tách khỏi lượt sự kiện",
    ),
    minutes: 28,
    concept: t(
      "A domain model represents the business ideas readers must agree on. An entity is an identifiable thing such as a claim. A relationship states how entities connect, including how many can participate. An event represents something that happened, so a case may have several events while remaining one case. Do not let the format of an old export decide the domain vocabulary.",
      "Mô hình miền nghiệp vụ diễn tả những khái niệm các bên cần hiểu giống nhau. Thực thể là thứ nhận diện được, như một hồ sơ. Quan hệ nói chúng nối thế nào và có thể có bao nhiêu mục tham gia. Sự kiện là việc đã xảy ra: một hồ sơ vẫn là một dù phát sinh nhiều lượt. Không để cách trình bày của tệp cũ quyết định từ ngữ nghiệp vụ.",
    ),
    method: t(
      "Start with the question. Name the entities and their keys, annotate minimum and maximum counts, then check one ordinary and one exceptional case. Distinguish a label from an identifier. Mark uncertain relationships rather than enforcing them without authority.",
      "Bắt đầu từ câu cần làm rõ. Ghi tên thực thể và mã, nêu số liên kết ít nhất và nhiều nhất, rồi kiểm một ca thường và một ngoại lệ. Tách nhãn khỏi mã. Đánh dấu quan hệ còn chưa rõ thay vì tự đặt thành điều kiện bắt buộc.",
    ),
    worked: t(
      "One claimant can submit zero or many claims. Each claim in this pilot has exactly one claimant and zero or many notice events. Each notice event belongs to exactly one claim and carries its own event ID in addition to the claim ID. The two links answer different questions: how many claims got at least one notice, and how many sends happened. Do not assume every claimant is eligible or every draft has an event.",
      "Một người có thể không nộp hoặc nộp nhiều hồ sơ. Trong đợt thử, mỗi hồ sơ thuộc đúng một người và có thể chưa có hoặc có nhiều lượt thông báo. Mỗi lượt thuộc một hồ sơ và có mã lượt riêng ngoài mã hồ sơ. Hai quan hệ giúp trả lời hai câu khác: bao nhiêu hồ sơ nhận ít nhất một thông báo và đã gửi bao nhiêu lượt. Không coi ai cũng đủ điều kiện hay nháp nào cũng có lượt gửi.",
    ),
    variation: t(
      "A future group reimbursement may allow multiple claimants per claim. That would change the relationship and responsibility rules, not only the layout of the form. Check whether all members must receive notices.",
      "Hoàn tiền theo nhóm sau này có thể cho nhiều người cùng một hồ sơ. Như vậy đổi quan hệ và trách nhiệm, không chỉ đổi bố cục mẫu. Hỏi có phải gửi báo cho mọi người trong nhóm không.",
    ),
    practice: [
      t(
        "One travel request can have many proof documents. A document can also be used by two joint requests under a proposed rule. What relationship and identity question should you record?",
        "Một đề nghị công tác có nhiều chứng từ. Quy tắc đề xuất cho dùng cùng chứng từ với hai đề nghị liên quan. Ghi quan hệ và câu hỏi về mã nào?",
      ),
      t(
        "Record the possible many-to-many relationship and the rule for linking a document to a request. Check whether the same document ID survives linkage or whether a copied upload is a new document record, and who can determine this.",
        "Ghi quan hệ nhiều–nhiều có thể có và quy tắc gắn chứng từ với đề nghị. Kiểm mã chứng từ có giữ khi gắn sang hồ sơ khác hay bản tải lại là bản ghi mới, và ai có quyền chốt.",
      ),
    ],
    check: [
      t(
        "Why give notice events their own ID when they already carry the claim ID?",
        "Vì sao lượt thông báo cần mã riêng dù đã có mã hồ sơ?",
      ),
      t(
        "Several events may belong to one claim and still need to be distinguished.",
        "Nhiều lượt có thể chung một hồ sơ nhưng vẫn phải phân biệt được.",
      ),
      t(
        "To make each retry count as an independent claimant.",
        "Để mỗi lượt gửi lại được đếm là một người nộp mới.",
      ),
      t(
        "Because the claim ID should disappear after the first message.",
        "Vì mã hồ sơ nên biến mất sau thông báo đầu.",
      ),
    ],
  }),
  baLesson({
    key: "write-a-testable-user-need-and-functional-response",
    title: t(
      "Turn a user need into a functional behavior and acceptance check",
      "Từ nhu cầu người dùng đến hành vi hệ thống và tiêu chí chấp nhận",
    ),
    minutes: 28,
    concept: t(
      "A user requirement states what a role needs to accomplish and why. A functional requirement states what the solution must do under specified conditions. An acceptance criterion says how to check that behavior. Quality constraints such as timing or accessibility may accompany it. A favored control or screen is usually a design choice unless deliberately constrained.",
      "Yêu cầu người dùng nói một vai trò cần làm việc gì và vì sao. Yêu cầu chức năng nêu giải pháp phải làm gì trong điều kiện xác định. Tiêu chí chấp nhận nói kiểm hành vi đó thế nào. Có thể kèm ràng buộc chất lượng như thời gian hoặc khả năng tiếp cận. Nút hay màn hình được thích thường là lựa chọn thiết kế, trừ khi có ràng buộc rõ.",
    ),
    method: t(
      "Write actor, goal and purpose first. Define a trigger and observable response using agreed domain terms. Write at least one ordinary case and one exception with concrete input and expected outcome. Link them to the same version; do not assert an implementation unnecessarily.",
      "Ghi vai trò, mục tiêu và lý do trước. Nêu mốc kích hoạt và phản hồi quan sát được bằng thuật ngữ đã chốt. Viết ít nhất một ca thường và một ngoại lệ, có đầu vào và kết quả cụ thể. Nối cùng phiên bản; không bắt cách triển khai khi chưa cần.",
    ),
    worked: t(
      "User need: a claimant must know whether staff accepted the original submission. Functional rule: after a receiving role acknowledges an eligible claim, show that claim's original reference and receipt time to its claimant. Example: C-014 acknowledged at 09:30 shows C-014 and 09:30. Before acknowledgment, the same claim shows ‘awaiting receipt’ and does not present a receipt time. This does not require a specific icon or layout.",
      "Nhu cầu: người nộp cần biết nhân viên đã nhận hồ sơ gốc chưa. Quy tắc chức năng: sau khi bên nhận xác nhận hồ sơ đủ điều kiện, cho người nộp thấy mã gốc và giờ nhận. Ví dụ C-014 được nhận 09:30 thì hiện C-014 và 09:30. Trước xác nhận, hiện ‘đang chờ nhận’ và không hiện giờ nhận. Chưa yêu cầu dùng biểu tượng hay bố cục nào.",
    ),
    variation: t(
      "If the role includes an authorised representative, define which cases and evidence that representative can see. Do not expand access by treating ‘the claimant’ and ‘any account’ as synonyms.",
      "Nếu có người đại diện được phép, định nghĩa những hồ sơ và bằng chứng người đó xem được. Không mở rộng quyền bằng cách coi ‘người nộp’ và ‘tài khoản bất kỳ’ là một.",
    ),
    practice: [
      t(
        "A requester needs to know whether a returned application requires a new document. Write one behavior and one negative check.",
        "Người nộp cần biết hồ sơ bị trả có phải nộp giấy mới không. Viết một hành vi và một ca không thỏa điều kiện.",
      ),
      t(
        "After the reviewer records a missing-document reason, show the claimant the required document and next action. For a returned case with an accessibility clarification but no document requirement, show the clarification and do not request a duplicate upload.",
        "Sau khi người xét ghi lý do thiếu giấy, cho người nộp thấy giấy cần bổ sung và việc tiếp theo. Nếu trả để làm rõ khả năng tiếp cận nhưng không cần giấy mới, chỉ hiện yêu cầu làm rõ, không buộc tải lặp.",
      ),
    ],
    check: [
      t(
        "Which describes a functional result without prescribing the design?",
        "Nội dung nào nêu kết quả chức năng mà chưa áp thiết kế?",
      ),
      t(
        "For an acknowledged case, show the original claim ID and receipt time.",
        "Với hồ sơ đã nhận, hiển thị mã gốc và giờ nhận.",
      ),
      t("Put a blue badge in the third tab.", "Đặt dấu xanh ở thẻ thứ ba."),
      t(
        "Make the system modern and friendly.",
        "Làm hệ thống hiện đại và dễ chịu.",
      ),
    ],
  }),
];
