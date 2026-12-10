import { baLesson, chapter, t } from "./model";

export const planningPeople = [
  baLesson({
    key: "allocate-analysis-work-and-approval",
    title: t(
      "Assign the work without giving away decision authority",
      "Phân công việc nhưng không chuyển nhầm quyền phê duyệt",
    ),
    minutes: 25,
    concept: t(
      "A responsibility matrix distinguishes the person doing the work from the one accountable for its acceptance. In RACI, Responsible performs the work, Accountable owns the result or decision, Consulted responds before the decision, and Informed receives the outcome. These labels apply to a specific deliverable, not permanently to a job title.",
      "Ma trận trách nhiệm phân biệt người trực tiếp làm với người chịu trách nhiệm cuối về kết quả. Trong RACI, Responsible là người thực hiện; Accountable chịu trách nhiệm chốt; Consulted được hỏi ý kiến trước; Informed được thông báo sau. Các vai trò này gắn với một đầu ra cụ thể, không gắn cố định với chức danh.",
    ),
    method: t(
      "Use one row per output or decision. Name a performer, a single accountable role, and which contributors must be heard. If two roles must make independent decisions, split the row into two decisions. Write the approved alternate if availability is a risk.",
      "Mỗi đầu ra hoặc quyết định một dòng. Ghi người làm, một vai trò chốt và những người cần được hỏi. Nếu phải có hai quyết định độc lập, tách thành hai dòng. Nếu có nguy cơ vắng người, ghi người thay đã được ủy quyền.",
    ),
    reading: chapter(
      6,
      "Stakeholder responsibilities: RACI and RASCI charts",
      t(
        "Compare the rows below to a responsibility chart.",
        "Đối chiếu các dòng bên dưới với cách lập ma trận trách nhiệm.",
      ),
      [
        29,
        "Plan Business Analysis Governance",
        t(
          "Identify who controls acceptances and changes to each analysis output.",
          "Xác định ai có quyền chấp nhận và sửa từng đầu ra phân tích.",
        ),
      ],
    ),
    worked: t(
      "| Output or decision | Responsible | Accountable | Consulted | Informed |\n| --- | --- | --- | --- | --- |\n| Validate the shift workflow | Analyst | Intake lead | Day and evening staff | Finance |\n| Approve an exception to refund policy | Policy analyst drafts request | Finance policy owner | Intake lead and audit | Delivery team |\n\nThe intake lead can accept the factual map of the current process but cannot approve a refund exception. Combining both in a 'review requirements' row would obscure the last decision.",
      "| Đầu ra hoặc quyết định | Thực hiện | Chốt | Tham vấn | Nhận thông báo |\n| --- | --- | --- | --- | --- |\n| Xác nhận cách làm theo ca | Người phân tích | Trưởng tiếp nhận | Nhân viên ca ngày và tối | Tài chính |\n| Duyệt ngoại lệ hoàn tiền | Người soạn đề nghị | Người phụ trách chính sách tài chính | Trưởng tiếp nhận và kiểm tra nội bộ | Nhóm triển khai |\n\nTrưởng tiếp nhận có thể xác nhận sơ đồ hiện trạng nhưng không được duyệt ngoại lệ hoàn tiền. Gộp cả hai vào dòng ‘xem yêu cầu’ sẽ che khuất quyết định thứ hai.",
    ),
    variation: t(
      "A consultant can run every interview and maintain the requirements file. That does not give the consultant the policy owner's approval authority.",
      "Tư vấn có thể phụ trách toàn bộ phỏng vấn và cập nhật tệp yêu cầu. Việc đó không trao quyền duyệt của người phụ trách chính sách cho tư vấn.",
    ),
    practice: [
      t(
        "Support staff can confirm the error-message wording. Security approves changes to what the message may disclose. Give two decision rows.",
        "Nhóm hỗ trợ xác nhận được câu chữ báo lỗi. Nhóm bảo mật duyệt phần thông tin được phép hiện. Viết hai dòng quyết định.",
      ),
      t(
        "Accepting the wording belongs to the support owner after consulting users. Changing the disclosure rule belongs to the security owner after checking policy and testing messages. One approval cannot substitute for the other.",
        "Người phụ trách hỗ trợ chốt câu chữ sau khi hỏi người dùng. Người phụ trách bảo mật chốt quy tắc công bố sau khi đối chiếu quy định và kiểm thông báo. Không lấy một lần duyệt thay cho lần kia.",
      ),
    ],
    check: [
      t(
        "An analyst drafts a new approval rule. Who may approve it?",
        "Người phân tích soạn quy tắc duyệt mới. Ai được chốt?",
      ),
      t(
        "The role with documented authority for that rule.",
        "Vai trò có thẩm quyền đã được ghi cho quy tắc đó.",
      ),
      t("Whoever created the document.", "Ai tạo văn bản thì người đó chốt."),
      t(
        "Every person notified after the meeting.",
        "Tất cả người nhận thông báo sau cuộc họp.",
      ),
    ],
  }),
  baLesson({
    key: "plan-access-to-evidence-from-all-operating-shifts",
    title: t(
      "Plan stakeholder access around evidence gaps",
      "Xếp lịch tiếp cận người có bằng chứng còn thiếu",
    ),
    minutes: 23,
    concept: t(
      "Stakeholder access is a planning dependency. A knowledgeable spokesperson may represent a policy but not know every operating condition. Availability, authority and evidentiary value are separate. Direct observation is especially useful when staff have different workarounds across shifts or channels.",
      "Tiếp cận người liên quan là một điều kiện để kế hoạch chạy được. Người đại diện hiểu chính sách chưa chắc biết cách mọi ca thực hiện. Có mặt, có quyền quyết và có bằng chứng là ba việc khác nhau. Quan sát trực tiếp hữu ích khi các ca hoặc kênh có cách xử lý khác nhau.",
    ),
    method: t(
      "List the claim to investigate, the role with firsthand knowledge, the access window, and the record or observation you plan to collect. Give each unavailable role a fallback that preserves the question. Log gaps explicitly; do not turn an unverified account into a settled requirement.",
      "Ghi câu cần làm rõ, người biết trực tiếp, khung giờ tiếp cận và bản ghi hoặc quan sát cần thu. Với vai trò chưa gặp được, chuẩn bị cách thay thế vẫn trả lời đúng câu hỏi. Ghi rõ phần thiếu; đừng biến lời kể chưa kiểm thành yêu cầu đã chốt.",
    ),
    reading: chapter(
      6,
      "Stakeholder management strategies",
      t(
        "Choose the contact method that fits each evidence need.",
        "Chọn cách tiếp cận phù hợp với từng bằng chứng cần tìm.",
      ),
      [
        28,
        "Plan Stakeholder Engagement",
        t(
          "Distinguish involvement needs from meeting attendance.",
          "Phân biệt việc cần tham gia với việc chỉ có mặt trong cuộc họp.",
        ),
      ],
    ),
    worked: t(
      "Day staff say notices go out immediately. Evening staff work from a separate queue. Ask Operations for one observation slot in each shift plus three redacted notice timestamps matched to each shift's decisions. The policy owner reviews wording only after both accounts are available. If an observation is canceled, compare the affected shift's existing logs and label the walkthrough pending. Do not assume the available shift describes both.",
      "Ca ngày nói thông báo gửi ngay. Ca tối dùng hàng chờ khác. Nhờ vận hành bố trí một buổi quan sát mỗi ca và ba mốc gửi đã bỏ thông tin cá nhân, ghép với quyết định của từng ca. Người phụ trách chính sách chỉ xem câu chữ sau khi có bằng chứng hai phía. Nếu hủy một buổi, đối chiếu sổ của ca đó và ghi xác minh thao tác còn chờ. Không lấy ca dễ gặp đại diện cho cả hai.",
    ),
    variation: t(
      "When an interpreter is needed, include the extra coordination time and check whether the contact can speak independently rather than through the manager whose process is being assessed.",
      "Nếu cần phiên dịch, dành thêm công điều phối và xem người được hỏi có thể nói độc lập không, thay vì phải qua quản lý của chính quy trình đang đánh giá.",
    ),
    practice: [
      t(
        "Counter staff are available Tuesday; email operators are available Thursday after the planned review. Propose how to handle the review.",
        "Nhân viên quầy rảnh thứ Ba; nhóm email chỉ rảnh thứ Năm sau buổi dự kiến chốt. Đề xuất xử lý.",
      ),
      t(
        "Use the earlier meeting to review the counter evidence and mark email routing unresolved. Move sign-off that depends on both channels until after Thursday or get an agreed equivalent evidence source before the earlier meeting.",
        "Dùng cuộc họp sớm để xem bằng chứng ở quầy và ghi luồng email chưa xác minh. Dời việc chốt cần cả hai kênh đến sau thứ Năm hoặc thống nhất nguồn bằng chứng tương đương trước cuộc họp.",
      ),
    ],
    check: [
      t(
        "A manager attends in place of every evening operator. What should the plan record?",
        "Quản lý dự thay mọi nhân viên ca tối. Kế hoạch nên ghi gì?",
      ),
      t(
        "The manager's account plus a still-open need for firsthand evening evidence.",
        "Lời kể quản lý và phần bằng chứng trực tiếp ở ca tối còn thiếu.",
      ),
      t(
        "All evening operating conditions are proven.",
        "Đã chứng minh cách vận hành đầy đủ ở ca tối.",
      ),
      t(
        "Delete evening cases from scope without approval.",
        "Tự bỏ hồ sơ ca tối khỏi phạm vi.",
      ),
    ],
  }),
  baLesson({
    key: "choose-analysis-artifacts-and-review-depth",
    title: t(
      "Match analysis depth to the decision and risk",
      "Chọn mức phân tích phù hợp với quyết định và rủi ro",
    ),
    minutes: 23,
    concept: t(
      "An analysis approach names the techniques, evidence and checkpoints appropriate to a decision. More documentation is not always better; enough means the relevant reviewers can understand, validate and audit the decision. High-consequence or hard-to-reverse changes justify stronger evidence than reversible wording experiments.",
      "Cách tiếp cận phân tích xác định kỹ thuật, bằng chứng và mốc kiểm phù hợp với quyết định. Tài liệu nhiều hơn chưa chắc tốt hơn; đủ là người cần xem hiểu được, xác nhận được và truy lại được quyết định. Thay đổi hậu quả lớn hoặc khó quay lại cần bằng chứng chặt hơn một lần thử câu chữ có thể sửa.",
    ),
    method: t(
      "Specify the decision and minimum evidence that might change it. Set the format, reviewer and approval checkpoint. Pick the lightest artifact that still meets the need: clear acceptance examples for wording, a decision table and audited samples for approvals, or an interface contract for a binding external handoff.",
      "Nêu quyết định và bằng chứng tối thiểu có thể làm đổi quyết định. Chốt định dạng, người xem và mốc phê duyệt. Dùng tài liệu gọn nhất nhưng vẫn đủ: ví dụ chấp nhận cho câu chữ, bảng quyết định và mẫu truy được cho lượt duyệt, hoặc đặc tả kết nối cho cam kết với bên ngoài.",
    ),
    reading: chapter(
      4,
      "The Business Analysis Service Framework",
      t(
        "Trace where the work changes from investigation to decision preparation.",
        "Xem lúc nào việc chuyển từ tìm hiểu sang chuẩn bị quyết định.",
      ),
      [
        27,
        "Plan Business Analysis Approach",
        t(
          "Identify one artifact suited to each decision below.",
          "Chọn một đầu ra phù hợp với từng quyết định bên dưới.",
        ),
      ],
    ),
    worked: t(
      "For a revised deadline notice, use two before/after examples and a reviewer who checks whether each is understood. For allowing an automatic payout under specified conditions, record which rule applies, the independent checks and the evidence required for both normal and exceptional scenarios; obtain documented approval. Copying the notice checklist for the payout would miss risk, while demanding the payout packet for a wording test would slow feedback.",
      "Với câu thông báo hạn mới, dùng hai ví dụ trước/sau và nhờ người xem kiểm có hiểu đúng không. Với việc cho chi tự động theo điều kiện, ghi quy tắc áp dụng, các bước kiểm độc lập và bằng chứng cần cho cả ca thường lẫn ngoại lệ; xin duyệt có ghi nhận. Dùng danh sách kiểm câu chữ cho lệnh chi sẽ bỏ sót rủi ro. Bắt đủ hồ sơ như lệnh chi để thử câu chữ lại làm chậm phản hồi.",
    ),
    variation: t(
      "If wording affects whether a user can give valid consent, it may no longer be a low-risk text change. Choose review depth based on the consequence, not on how easily a label is edited.",
      "Nếu câu chữ ảnh hưởng đến việc người dùng có đồng ý hợp lệ hay không, không còn là sửa chữ ít rủi ro. Chọn mức xem theo hậu quả chứ không theo việc sửa nhãn có dễ không.",
    ),
    practice: [
      t(
        "One proposal renames a filter. Another changes what a staff member is authorised to approve. Match each to an evidence format and reviewer.",
        "Một đề xuất đổi tên bộ lọc. Đề xuất kia đổi nội dung nhân viên được quyền duyệt. Chọn bằng chứng và người xem cho từng việc.",
      ),
      t(
        "Test the filter label with short usage examples and the interface owner. For the approval change, use a decision table, representative permission scenarios and evidence of approval from the accountable policy owner.",
        "Thử nhãn bộ lọc với vài tình huống dùng và người phụ trách giao diện. Đổi quyền duyệt thì cần bảng quyết định, ca kiểm quyền đại diện và phê duyệt của người phụ trách chính sách.",
      ),
    ],
    check: [
      t(
        "Which is the better basis for deciding how much review a requirement needs?",
        "Nên dựa vào đâu để quyết yêu cầu cần xem kỹ đến đâu?",
      ),
      t(
        "The consequences of being wrong and how reversible the decision is.",
        "Hậu quả nếu sai và khả năng đổi lại quyết định.",
      ),
      t(
        "The number of pages another project happened to use.",
        "Số trang mà một dự án khác từng dùng.",
      ),
      t(
        "How short the name of the proposed feature is.",
        "Tên chức năng dự kiến dài hay ngắn.",
      ),
    ],
  }),
];
