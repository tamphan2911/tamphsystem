import { baLesson, chapter, reading, t } from "./model";

export const professionFoundations = [
  baLesson({
    key: "six-concepts-before-a-solution",
    title: t(
      "Connect the need, stakeholders, and value before choosing a solution",
      "Xác định nhu cầu, các bên và giá trị trước khi chọn giải pháp",
    ),
    minutes: 26,
    concept: t(
      "Business analysis makes a proposed change understandable and testable. Start from a **need**: a problem to resolve or an opportunity to pursue. The **context** is the situation and constraints in which it exists. **Stakeholders** affect or experience the change. A **solution** is one way to respond. **Value** is the benefit or avoided cost that matters to somebody. The **change** is the move from the present way of working to a different one. The six concepts are related: a change can help one stakeholder and add work for another.",
      "Phân tích nghiệp vụ giúp các bên hiểu rõ một thay đổi dự kiến và kiểm tra xem thay đổi đó có ích không. **Nhu cầu** là vấn đề cần giải quyết hoặc cơ hội muốn tận dụng. **Bối cảnh** là tình hình và các ràng buộc xung quanh nhu cầu. **Các bên liên quan** có thể tác động đến thay đổi hoặc chịu ảnh hưởng từ nó. **Giải pháp** là một cách đáp ứng nhu cầu. **Giá trị** là lợi ích hoặc chi phí tránh được đối với một bên cụ thể. **Thay đổi** là quá trình chuyển từ cách làm hiện tại sang cách làm mới. Một thay đổi có thể giúp nhóm này nhưng lại tăng việc cho nhóm khác.",
    ),
    method: t(
      "List the six concepts before naming a preferred tool. Describe one result that matters to each materially affected group. A benefit statement should name who receives it, how to observe it, and what would count as a loss. The framework helps organize inquiry; it does not prove which solution works.",
      "Ghi ra sáu yếu tố trước khi đề xuất công cụ. Với mỗi nhóm chịu ảnh hưởng đáng kể, nêu một kết quả có ý nghĩa với họ. Khi nói một việc có lợi, cần chỉ ra ai hưởng lợi, quan sát bằng cách nào và dấu hiệu nào cho thấy họ bị thiệt. Khung này giúp đặt câu hỏi có hệ thống, không chứng minh sẵn phương án nào hiệu quả.",
    ),
    reading: reading(
      "IIBA, The Business Analysis Standard, §2.2",
      "https://www.iiba.org/knowledgehub/the-business-analysis-standard/2-understanding-business-analysis/2-2-a-model-for-effective-analysis-baccm/",
      t(
        "Read the six concept descriptions. Find two different kinds of solution and say why neither should be selected before checking the need.",
        "Đọc phần giải thích sáu khái niệm. Tìm hai loại giải pháp khác nhau và nêu vì sao chưa nên chọn loại nào khi chưa xác minh nhu cầu.",
      ),
    ),
    worked: t(
      "At the fictional River Campus, staff seek reimbursement after buying approved supplies. Claimants often ask whether Finance received their forms. The need is reliable receipt confirmation. Buying a chatbot is one proposed design, not the need. Finance must verify approval and receipts, and some claimants have no phone access at work. Those are context and stakeholders. A numbered acknowledgment email is one option; issuing a paper acknowledgment at intake is another. The change would add an acknowledgment step. For claimants, value is fewer trips to ask about receipt; for Finance, value is fewer status calls without accepting incomplete claims.",
      "Ở cơ sở River giả định, nhân viên xin hoàn tiền sau khi mua vật tư đã được duyệt. Nhiều người phải hỏi lại phòng Tài chính xem hồ sơ đã đến chưa. Nhu cầu là có bằng chứng đáng tin rằng hồ sơ đã được tiếp nhận, không phải “mua chatbot”. Phòng Tài chính phải kiểm tra phê duyệt và chứng từ; một số nhân viên không dùng được điện thoại trong giờ làm. Đó là các bên và bối cảnh cần tính đến. Có thể gửi email xác nhận kèm mã hoặc cấp giấy xác nhận tại quầy. Thay đổi là thêm bước xác nhận. Người nộp bớt phải đi hỏi; phòng Tài chính bớt nhận cuộc gọi mà vẫn kiểm soát hồ sơ thiếu.",
    ),
    variation: t(
      "If almost all calls come after a receipt is acknowledged, the first hypothesis is no longer sufficient. The actual gap may be a lack of updates during review. Keep the receipt and review milestones separate; an acknowledgment does not certify that a claim was approved.",
      "Nếu gần như mọi cuộc gọi diễn ra sau khi đã có xác nhận tiếp nhận, giả thuyết ban đầu không còn đủ. Vấn đề có thể là thiếu thông tin trong lúc hồ sơ đang được xét. Hãy tách mốc tiếp nhận và mốc xét duyệt: có xác nhận nhận hồ sơ không đồng nghĩa đã duyệt hoàn tiền.",
    ),
    practice: [
      t(
        "Another site asks for automatic bank transfers. Two clerks report that most unresolved claims are waiting for external receipts. Identify the need still to verify, a stakeholder, and one nonsoftware response to consider.",
        "Cơ sở khác muốn chuyển khoản tự động. Hai nhân viên nói phần lớn hồ sơ còn vướng do chờ hóa đơn từ bên bán. Nêu nhu cầu cần xác minh, một bên liên quan và một phương án không cần phần mềm.",
      ),
      t(
        "Check whether claimants need a way to obtain or supply missing receipts sooner. Vendors and claimants have relevant evidence. One alternative is a checklist and a point of contact for requesting replacement receipts. Transfers would not resolve missing evidence by themselves.",
        "Kiểm tra xem người nộp có cần cách lấy hoặc bổ sung hóa đơn sớm hơn không. Bên bán và người nộp có thông tin để đối chiếu. Một phương án là danh mục chứng từ và đầu mối xin lại hóa đơn; chuyển khoản tự động không tự bổ sung được chứng từ thiếu.",
      ),
    ],
    check: [
      t(
        "Which sentence states a need without assuming a solution?",
        "Câu nào nêu nhu cầu mà chưa áp đặt cách giải quyết?",
      ),
      t(
        "Claimants need to know whether Finance received their claim without making a second trip.",
        "Người nộp cần biết phòng Tài chính đã nhận hồ sơ hay chưa mà không phải đi thêm một chuyến.",
      ),
      t(
        "Every claimant must install a mobile application.",
        "Mọi người nộp đều phải cài ứng dụng điện thoại.",
      ),
      t("Buy three self-service kiosks.", "Mua ba máy tự phục vụ."),
    ],
  }),
  baLesson({
    key: "separate-the-analyst-role-from-the-decision",
    title: t(
      "Identify what the analyst owns and who can authorize change",
      "Phân rõ phần việc của người phân tích và quyền phê duyệt",
    ),
    minutes: 23,
    concept: t(
      "A role describes a responsibility, not a job title. An analyst gathers and tests evidence, describes needs, and makes options comparable. A process owner maintains how work is done. A sponsor may authorize funding or scope. A subject expert checks whether the analysis matches the work. One person can hold several roles; that does not make every decision theirs. Decisions need named authority and a record.",
      "Vai trò cho biết một người chịu trách nhiệm gì, không chỉ chức danh của họ. Người phân tích tìm và kiểm tra bằng chứng, làm rõ nhu cầu và đặt các phương án lên cùng cơ sở so sánh. Người phụ trách quy trình duy trì cách công việc vận hành. Người bảo trợ có thể phê duyệt ngân sách hoặc phạm vi. Người am hiểu nghiệp vụ kiểm tra nội dung có đúng thực tế không. Một người có thể kiêm nhiều vai trò, nhưng không vì vậy mà có quyền quyết mọi việc. Hãy ghi rõ ai có quyền quyết và họ đã quyết gì.",
    ),
    method: t(
      "For each decision, record the proposed change, decision owner, required evidence and parties to consult. Distinguish preparing the recommendation from accepting residual risk or spending money. When authority is disputed, document it and seek clarification rather than treating silence as approval.",
      "Với mỗi quyết định, ghi thay đổi được đề xuất, người có thẩm quyền, bằng chứng cần có và những ai cần hỏi ý kiến. Tách việc chuẩn bị đề xuất khỏi việc chấp nhận rủi ro còn lại hoặc duyệt chi. Khi chưa rõ quyền quyết, ghi lại điểm vướng và xin xác nhận; im lặng không phải đồng ý.",
    ),
    reading: chapter(
      1,
      "The range of analysis activities; Variants of the business analyst role",
      t(
        "Compare the scope of analysis work in different roles. Identify where a recommendation must be handed to a decision owner.",
        "So phạm vi phân tích ở các vai trò khác nhau. Xác định lúc nào cần chuyển đề xuất cho người có quyền quyết.",
      ),
      [
        27,
        "Plan Business Analysis Approach",
        t(
          "Identify what the analyst plans to produce and where other roles must be involved.",
          "Xác định người phân tích cần chuẩn bị gì và ở đâu cần các vai trò khác tham gia.",
        ),
      ],
    ),
    worked: t(
      "A reimbursement analyst recommends testing a receipt notice. Intake staff confirm the proposed notice matches what they can issue. Finance's process owner approves the timing and wording for a zero-cost pilot. The sponsor, not the analyst or the intake clerk, decides on a subsequent paid service. The analyst records each decision and the evidence it relied on.",
      "Chuyên viên phân tích đề xuất thử thông báo tiếp nhận. Nhân viên quầy xác nhận họ có thể phát loại thông báo đó. Người phụ trách quy trình của phòng Tài chính duyệt thời điểm và nội dung để thử nghiệm không tốn thêm chi phí. Nếu sau đó cần mua dịch vụ, người bảo trợ mới có quyền duyệt; chuyên viên phân tích và nhân viên quầy không tự quyết. Chuyên viên ghi lại từng quyết định và căn cứ.",
    ),
    variation: t(
      "At a smaller site the same Finance manager is also the sponsor. Record whether the manager authorized wording, spending, or both. A message approving the pilot wording should not be interpreted as a commitment to buy a system.",
      "Ở cơ sở nhỏ hơn, trưởng phòng Tài chính cũng là người bảo trợ. Vẫn cần ghi rõ họ duyệt nội dung, duyệt chi hay duyệt cả hai. Tin nhắn đồng ý câu chữ để thử nghiệm không phải cam kết mua hệ thống.",
    ),
    practice: [
      t(
        "A clerk confirms that a proposed receipt field is accurate. The analyst wants to make it compulsory across campuses, but a separate process owner controls policy. Identify the evidence and the approval still needed.",
        "Nhân viên quầy xác nhận một trường trên giấy tiếp nhận phản ánh đúng nghiệp vụ. Chuyên viên muốn bắt buộc trường này ở mọi cơ sở, nhưng người phụ trách quy trình khác mới có quyền đổi quy định. Xác định bằng chứng đã có và phê duyệt còn thiếu.",
      ),
      t(
        "The clerk supplies evidence about field meaning and workflow. Consult affected sites and ask the process owner to approve the obligation and exceptions; the expert confirmation is not that approval.",
        "Nhân viên quầy cung cấp bằng chứng về ý nghĩa của trường và cách làm hiện tại. Cần hỏi các cơ sở chịu ảnh hưởng rồi trình người phụ trách quy trình duyệt việc bắt buộc và các ngoại lệ. Xác nhận nghiệp vụ chưa thay được phê duyệt đó.",
      ),
    ],
    check: [
      t(
        "Who may authorize funding when a rollout proposal is supported by both the analyst and Finance clerks?",
        "Khi chuyên viên phân tích và nhân viên Tài chính đều ủng hộ triển khai, ai có quyền duyệt kinh phí?",
      ),
      t(
        "The person with delegated spending authority.",
        "Người được giao thẩm quyền phê duyệt chi.",
      ),
      t(
        "The analyst because they wrote the recommendation.",
        "Chuyên viên phân tích vì đã viết đề xuất.",
      ),
      t(
        "Any clerk who verified the existing workflow.",
        "Bất kỳ nhân viên nào đã xác nhận cách làm hiện tại.",
      ),
    ],
  }),
  baLesson({
    key: "distinguish-need-requirement-and-design",
    title: t(
      "Write a requirement that leaves room for more than one design",
      "Viết yêu cầu mà không khóa cứng một cách triển khai",
    ),
    minutes: 26,
    concept: t(
      "A need exists even before anyone writes it down. A requirement describes a condition or capability needed in response. A design describes how a proposed solution will provide it. Requirements can contain real constraints, but a preferred vendor, channel or interface is not automatically one. Prescribing a design too early can exclude lower-cost or more accessible alternatives.",
      "Nhu cầu có thể tồn tại trước khi được ghi thành văn bản. Yêu cầu mô tả điều kiện cần đạt hoặc khả năng cần có để đáp ứng nhu cầu. Thiết kế mô tả cách một phương án sẽ thực hiện điều đó. Yêu cầu có thể chứa ràng buộc thật, nhưng kênh liên lạc, nhà cung cấp hoặc giao diện được ưa thích chưa chắc là bắt buộc. Chốt thiết kế quá sớm có thể loại mất phương án rẻ hơn hoặc dễ tiếp cận hơn.",
    ),
    method: t(
      "First ask what someone must be able to do or know, under what condition. Name any verified obligation and its source. Propose at least two possible implementations. If both could satisfy the statement, the requirement probably describes an outcome rather than prematurely prescribing a tool.",
      "Trước tiên hỏi người dùng cần làm được gì hoặc cần biết gì, trong điều kiện nào. Nếu có điều bắt buộc đã xác minh, ghi rõ căn cứ. Sau đó đề xuất ít nhất hai cách thực hiện. Nếu cả hai cách đều có thể đáp ứng câu đã viết, có khả năng câu đó nêu kết quả cần đạt thay vì chỉ định công cụ quá sớm.",
    ),
    reading: reading(
      "IIBA, Needs and Solutions, Requirements and Designs, §2.1",
      "https://www.iiba.org/professional-development/knowledge-centre/articles/needs-and-solutions/",
      t(
        "Find the distinction between a real need and how analysts represent it.",
        "Tìm đoạn phân biệt nhu cầu có thật với cách người phân tích diễn đạt nhu cầu đó.",
      ),
    ),
    worked: t(
      "Need: claimants cannot reliably tell whether a hand-delivered packet was logged. Requirement: when intake logs a complete packet, the claimant can obtain its claim ID and date of receipt. Designs: a printed slip or an email containing that ID and date. A source rule that prohibits sending detailed receipts by email would constrain the email design; it does not make a printed receipt the only possible answer.",
      "Nhu cầu: người nộp trực tiếp không thể biết chắc hồ sơ đã được ghi nhận. Yêu cầu: khi quầy ghi nhận hồ sơ đầy đủ, người nộp lấy được mã hồ sơ và ngày tiếp nhận. Hai cách làm: in phiếu hoặc gửi email ghi mã và ngày. Nếu nội bộ cấm gửi chi tiết chứng từ qua email, đó là ràng buộc của phương án email; chưa thể suy ra chỉ có phiếu giấy mới dùng được.",
    ),
    variation: t(
      "If a confirmed retention rule requires that the acknowledgment stay retrievable for 12 months, include the period and name the policy owner. A paper slip alone might not satisfy retrieval after loss; an email archive or searchable intake log might.",
      "Nếu quy định đã xác nhận yêu cầu tra lại xác nhận trong 12 tháng, hãy ghi thời hạn và đầu mối ban hành. Một phiếu giấy có thể không đáp ứng nếu người nộp làm mất; kho email hoặc sổ tiếp nhận tra cứu được có thể là lựa chọn khác.",
    ),
    practice: [
      t(
        "Rewrite 'add a red banner' as a requirement for staff who often overlook that a claim is missing a receipt. Suggest two distinct designs and one way to verify the condition.",
        "Viết lại “thêm dải cảnh báo màu đỏ” thành yêu cầu giúp nhân viên không bỏ sót hồ sơ thiếu chứng từ. Đề xuất hai cách làm và một cách kiểm tra.",
      ),
      t(
        "Before sending a claim to review, intake staff must be told whether a required receipt is missing and which one. A checklist or an inline text message can implement it. Submit a claim missing one named receipt and check that staff can identify it before forwarding.",
        "Trước khi chuyển hồ sơ sang xét duyệt, nhân viên quầy phải biết có thiếu chứng từ bắt buộc không và thiếu gì. Có thể dùng danh mục kiểm tra hoặc thông báo ngay trong biểu mẫu. Thử một hồ sơ thiếu một chứng từ đã xác định và xem nhân viên có nhận ra trước khi chuyển không.",
      ),
    ],
    check: [
      t(
        "Which statement is a capability rather than a design choice?",
        "Câu nào mô tả khả năng cần có thay vì lựa chọn thiết kế?",
      ),
      t(
        "The claimant can retrieve the timestamp and claim ID after intake.",
        "Sau khi tiếp nhận, người nộp có thể tra thời điểm và mã hồ sơ.",
      ),
      t(
        "Use a green banner on the dashboard.",
        "Dùng dải màu xanh trên bảng điều khiển.",
      ),
      t(
        "Build the acknowledgment as a paper slip.",
        "Dùng phiếu giấy để xác nhận.",
      ),
    ],
  }),
  baLesson({
    key: "classify-purpose-behavior-quality-and-transition",
    title: t(
      "Distinguish business, stakeholder, solution and transition requirements",
      "Phân loại yêu cầu về mục tiêu, người dùng, giải pháp và chuyển đổi",
    ),
    minutes: 28,
    concept: t(
      "A business requirement expresses an organizational outcome. A stakeholder requirement describes what a group needs. Solution requirements specify behavior (functional) or a measurable quality or constraint (nonfunctional). A transition requirement is needed to move from old to new and normally ends once the move is complete. Classification guides ownership and verification; the same project needs all relevant layers.",
      "Yêu cầu cấp tổ chức nêu kết quả mà đơn vị muốn đạt. Yêu cầu của bên liên quan mô tả điều một nhóm cần. Yêu cầu đối với giải pháp gồm hành vi phải thực hiện (chức năng) và chất lượng đo được hoặc ràng buộc (phi chức năng). Yêu cầu chuyển đổi phục vụ việc chuyển từ cách cũ sang cách mới và thường hết khi chuyển xong. Phân loại giúp biết ai chịu trách nhiệm và kiểm tra bằng cách nào; một dự án có thể cần đủ các lớp này.",
    ),
    method: t(
      "Ask what is being described and for how long. Tie an observed service measure to the business outcome and name the population. For a one-off migration, keep its acceptance evidence separate from the requirements for daily operation.",
      "Hỏi câu đang mô tả điều gì và có hiệu lực bao lâu. Khi gắn một chỉ số dịch vụ với mục tiêu của đơn vị, ghi rõ nhóm hồ sơ được đo. Nếu cần chuyển dữ liệu một lần, tách bằng chứng nghiệm thu chuyển dữ liệu khỏi yêu cầu vận hành hằng ngày.",
    ),
    reading: chapter(
      10,
      "Types of requirement",
      t(
        "Compare the types in the book. For each, identify who can confirm whether the need has been addressed.",
        "So các loại yêu cầu trong sách. Với mỗi loại, nêu ai có thể xác nhận yêu cầu đã được đáp ứng.",
      ),
      [
        46,
        "Specify and Model Requirements and Designs",
        t(
          "Trace how elicited evidence becomes specified requirements and designs. Which output would you verify before choosing a tool?",
          "Theo dõi cách chuyển bằng chứng thu thập được thành yêu cầu và thiết kế. Cần kiểm tra đầu ra nào trước khi chọn công cụ?",
        ),
      ],
    ),
    worked: t(
      "| Statement | What it describes |\n| --- | --- |\n| Reduce repeat visits about claim receipt | Organizational outcome |\n| A claimant needs to know the receipt date | Stakeholder need |\n| Issue a claim ID after logging a complete packet | Functional behavior |\n| Return the receipt status within two seconds for at least 95 of 100 requests during an agreed load test | Verifiable performance quality |\n| Transfer unresolved paper claims to the new register once before the launch | Transition |",
      "| Phát biểu | Nội dung mô tả |\n| --- | --- |\n| Giảm số lượt quay lại hỏi hồ sơ đã đến chưa | Mục tiêu của đơn vị |\n| Người nộp cần biết ngày tiếp nhận | Nhu cầu của một nhóm |\n| Cấp mã khi ghi nhận hồ sơ đầy đủ | Hành vi chức năng |\n| Trả trạng thái trong hai giây cho ít nhất 95 trong 100 lượt tra cứu ở phép thử tải đã thống nhất | Yêu cầu hiệu năng có thể kiểm tra |\n| Chuyển các hồ sơ giấy chưa giải quyết sang sổ mới một lần trước khi ra mắt | Yêu cầu chuyển đổi |",
    ),
    variation: t(
      "If Finance must reconcile the register weekly after launch, that is an ongoing control, not migration. Separate it from the one-off transfer even if the same team performs both.",
      "Nếu sau triển khai phòng Tài chính phải đối chiếu sổ mỗi tuần, đó là kiểm soát định kỳ chứ không phải chuyển đổi. Ghi riêng với lần nhập dữ liệu ban đầu dù cùng một nhóm thực hiện.",
    ),
    practice: [
      t(
        "Classify two statements: copy approved but unpaid claims before cutover; allow claimants to retrieve their current status during operating hours. What evidence would test each?",
        "Phân loại hai câu: chuyển hồ sơ đã duyệt nhưng chưa trả tiền trước khi đổi hệ thống; cho phép tra trạng thái hiện tại trong giờ làm việc. Dùng bằng chứng gì để kiểm từng câu?",
      ),
      t(
        "The copy is transitional; reconcile old and new IDs and unpaid balances at cutover. Status retrieval is ongoing behavior; submit a known claim ID and confirm it returns the current status during the service window.",
        "Chuyển hồ sơ là yêu cầu chuyển đổi; đối chiếu mã và số dư chưa trả giữa hai hệ thống lúc bàn giao. Tra trạng thái là chức năng thường xuyên; nhập một mã có sẵn và kiểm tra trạng thái hiện tại trả về đúng trong giờ phục vụ.",
      ),
    ],
    check: [
      t(
        "Which requirement expires after successful cutover?",
        "Yêu cầu nào kết thúc sau khi chuyển sang cách làm mới thành công?",
      ),
      t(
        "Reconcile all unpaid claim IDs between the old register and the new one before launch.",
        "Đối chiếu toàn bộ mã hồ sơ chưa trả giữa sổ cũ và sổ mới trước khi mở hệ thống.",
      ),
      t(
        "Show each claimant their latest status on request.",
        "Cho người nộp xem trạng thái mới nhất khi tra cứu.",
      ),
      t(
        "Keep receipt records retrievable for the stated retention period.",
        "Giữ xác nhận tiếp nhận tra cứu được trong thời hạn lưu trữ.",
      ),
    ],
  }),
];
