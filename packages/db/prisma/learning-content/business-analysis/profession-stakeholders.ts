import { baLesson, chapter, t } from "./model";

export const stakeholderLessons = [
  baLesson({
    key: "map-influence-and-impact-separately",
    title: t(
      "Find stakeholders with high impact and no formal authority",
      "Tìm nhóm chịu ảnh hưởng lớn dù không có quyền quyết",
    ),
    minutes: 24,
    concept: t(
      "Influence is the ability to shape a decision. Impact is how much the decision changes someone's work or access. A person can have high impact and little influence. A stakeholder map helps decide whom to consult; it is not a popularity vote or a substitute for checking who bears the cost of a change.",
      "Ảnh hưởng đến quyết định là khả năng tác động đến lựa chọn. Chịu tác động là công việc hoặc khả năng tiếp cận của một người thay đổi nhiều đến đâu. Có người chịu tác động lớn mà ít tiếng nói. Bản đồ các bên giúp chọn người cần hỏi; đó không phải cuộc lấy phiếu hay cách thay thế việc kiểm tra ai phải gánh chi phí.",
    ),
    method: t(
      "For each role, record one observed effect, who holds authority over it, and how to hear from the people affected. Consult a group directly when feasible. A representative can help, but confirm which subgroup the representative does not see.",
      "Với mỗi vai trò, ghi một ảnh hưởng có bằng chứng, ai có quyền quyết về việc đó và cách nghe ý kiến người chịu ảnh hưởng. Khi có thể, hỏi trực tiếp một số người trong nhóm. Qua đại diện có thể nhanh hơn, nhưng cần biết đại diện chưa tiếp xúc nhóm nhỏ nào.",
    ),
    reading: chapter(
      6,
      "Stakeholder categories; Understanding stakeholder perspectives",
      t(
        "Find one category whose decision power differs from its experience of the change.",
        "Tìm một nhóm có quyền quyết khác với mức độ họ chịu ảnh hưởng.",
      ),
      [
        28,
        "Plan Stakeholder Engagement",
        t(
          "Compare the impact of a change on a stakeholder with their influence over the change.",
          "Phân biệt mức độ thay đổi tác động đến một nhóm với khả năng nhóm đó tác động đến quyết định.",
        ),
      ],
    ),
    worked: t(
      "Finance managers decide whether River Campus retires paper intake. Four evening technicians in a synthetic sample can only file at the counter because they share a workstation with no private session. The managers have formal influence. The technicians have high impact and little authority; interview them at an accessible time before treating a manager's support as evidence that online access works.",
      "Lãnh đạo Tài chính quyết định cơ sở River có bỏ nhận hồ sơ giấy không. Trong mẫu giả định, bốn kỹ thuật viên ca tối chỉ nộp được tại quầy vì dùng chung máy và không có phiên làm việc riêng. Lãnh đạo có quyền quyết. Kỹ thuật viên chịu ảnh hưởng lớn nhưng ít quyền; cần hỏi họ vào giờ thuận tiện trước khi coi sự đồng ý của lãnh đạo là bằng chứng nộp trực tuyến thuận lợi.",
    ),
    variation: t(
      "A new requirement lets technicians continue paper intake, but their supervisor prefers online records. Keep both in the map. A workable compromise might preserve access while letting intake record a minimal entry digitally.",
      "Một yêu cầu mới cho kỹ thuật viên tiếp tục nộp giấy, nhưng quản lý của họ thích hồ sơ trực tuyến. Vẫn giữ cả hai bên trong bản đồ. Cách dung hòa có thể giữ kênh giấy và để quầy nhập một số trường tối thiểu lên hệ thống.",
    ),
    practice: [
      t(
        "The project office can stop a rollout; substitute staff use the service but no one represents them at meetings. Propose one action for each group and explain why the actions differ.",
        "Văn phòng dự án có thể dừng triển khai; nhân viên thay ca dùng dịch vụ nhưng không có đại diện trong buổi họp. Đề xuất một việc cho mỗi nhóm và giải thích vì sao khác nhau.",
      ),
      t(
        "Confirm the office's release criteria before requesting a decision. Observe or interview substitute staff to test actual access and identify barriers. Authority and firsthand evidence answer different questions.",
        "Xác nhận tiêu chí cho phép triển khai của văn phòng trước khi xin duyệt. Quan sát hoặc phỏng vấn nhân viên thay ca để kiểm tra khả năng tiếp cận và trở ngại thực tế. Thẩm quyền và bằng chứng trực tiếp trả lời hai câu hỏi khác nhau.",
      ),
    ],
    check: [
      t(
        "Who should be consulted about accessibility even when another group has sign-off authority?",
        "Ai vẫn cần được hỏi về khả năng tiếp cận dù nhóm khác có quyền ký duyệt?",
      ),
      t(
        "People whose ability to use the service will change.",
        "Những người sẽ thay đổi khả năng sử dụng dịch vụ.",
      ),
      t("Only people who control funding.", "Chỉ người nắm ngân sách."),
      t(
        "Only the team that implements the software.",
        "Chỉ nhóm triển khai phần mềm.",
      ),
    ],
  }),
  baLesson({
    key: "treat-stakeholder-claims-as-evidence-not-votes",
    title: t(
      "Reconcile two credible but apparently conflicting accounts",
      "Đối chiếu hai lời mô tả có căn cứ nhưng tưởng như mâu thuẫn",
    ),
    minutes: 26,
    concept: t(
      "A stakeholder statement is evidence about a perspective or observation. It is not automatically evidence about every unit, period or workflow. Two accurate accounts can disagree when they count different events. Check the definitions, timestamps and population before choosing a side.",
      "Lời kể của một bên cho biết họ quan sát gì hoặc nhìn vấn đề thế nào, không tự đại diện cho mọi hồ sơ, thời điểm hay quy trình. Hai lời kể đều đúng vẫn có thể khác nhau nếu đang đếm hai sự kiện khác nhau. Trước khi kết luận bên nào đúng, kiểm tra định nghĩa, thời điểm và phạm vi hồ sơ.",
    ),
    method: t(
      "Write each claim in observable terms. Name its numerator, denominator, time window and event definition, or note when a claim is qualitative. Pick one common sample to check which event actually occurred. Retain contradictions that cannot be resolved rather than editing them out of the notes.",
      "Viết lại từng lời kể thành nội dung có thể quan sát. Nếu là số liệu, ghi tử số, mẫu số, khoảng thời gian và sự kiện đang đếm; nếu là nhận xét định tính thì ghi rõ. Chọn một tập hồ sơ chung để xác minh sự kiện. Nếu vẫn chưa giải được mâu thuẫn, giữ lại trong biên bản thay vì xóa đi.",
    ),
    worked: t(
      "| Source | What it counts for the same 20 claimants |\n| --- | --- |\n| Intake supervisor | 18 packets were entered in the register on the day of arrival |\n| Claimant group | 12 people received a receipt notice that day |\n\nBoth can be true. Check whether they count the same claim IDs and whether a notice can lag entry. If all 12 were registered that day, six contemporaneously registered packets had no same-day notice. The solution must target the skipped or delayed handoff, not assume that Finance lost six packets.",
      "| Nguồn | Sự kiện ghi nhận trong cùng nhóm 20 người nộp |\n| --- | --- |\n| Quản lý quầy | 18 hồ sơ được vào sổ ngay trong ngày đến |\n| Nhóm người nộp | 12 người nhận được thông báo tiếp nhận trong ngày |\n\nHai số đều có thể đúng. Kiểm tra hai bên đang nói về cùng mã hồ sơ không và thông báo có thể đến sau lúc vào sổ không. Nếu cả 12 thông báo thuộc hồ sơ vào sổ trong ngày đó, 6 hồ sơ đã vào sổ mà chưa được báo cùng ngày. Cần tìm bước bàn giao bị bỏ hoặc chậm, không mặc định phòng Tài chính làm mất sáu hồ sơ.",
    ),
    variation: t(
      "If two notices were for packets logged yesterday, only ten same-day arrivals have a matched notice in the observed list. Aggregate counts cannot establish the unmatched total unless the populations are aligned.",
      "Nếu hai thông báo là cho hồ sơ vào sổ hôm qua, chỉ có mười hồ sơ đến hôm nay khớp với thông báo trong danh sách đã xem. Không thể lấy tổng bên này trừ tổng bên kia khi chưa khớp đúng nhóm.",
    ),
    practice: [
      t(
        "A manager says 14 of 15 approvals were signed before Friday. Staff say only 11 of 15 payments reached their accounts by Friday. What additional evidence would tell you where the gap occurred?",
        "Quản lý nói 14 trong 15 hồ sơ đã ký duyệt trước thứ Sáu. Nhân viên nói chỉ 11 trong 15 khoản tiền vào tài khoản trước thứ Sáu. Cần thêm bằng chứng gì để biết vướng ở đâu?",
      ),
      t(
        "Match claim IDs across the approval, payment-order and receipt-confirmation times. Keep approval distinct from actual credit to the account; if an event time is missing, do not label that claim as rejected.",
        "Khớp mã hồ sơ giữa thời điểm duyệt, thời điểm gửi lệnh chi và thời điểm xác nhận nhận tiền. Duyệt khác với tiền đã vào tài khoản. Nếu thiếu một mốc, không tự ghi hồ sơ đó là bị từ chối.",
      ),
    ],
    check: [
      t(
        "Two teams report different same-day counts. What should the analyst establish first?",
        "Hai nhóm báo số đếm trong ngày khác nhau. Người phân tích cần làm rõ gì trước?",
      ),
      t(
        "Whether the counts refer to the same event and case IDs.",
        "Hai số có đếm cùng sự kiện trên cùng mã hồ sơ không.",
      ),
      t("Which team has the greater authority.", "Nhóm nào có quyền cao hơn."),
      t(
        "Which total to average into the report.",
        "Nên lấy trung bình hai số như thế nào.",
      ),
    ],
  }),
  baLesson({
    key: "make-one-role-accountable-without-excluding-experts",
    title: t(
      "Assign responsibility and decision authority without excluding experts",
      "Giao người thực hiện và người chịu trách nhiệm mà vẫn hỏi đúng chuyên gia",
    ),
    minutes: 23,
    concept: t(
      "A responsibility matrix distinguishes the people doing the work, the role accountable for the decision, and those consulted or informed. A matrix is useful only at the level of a named deliverable or decision. Multiple people can contribute; ambiguous final accountability can leave an unresolved trade-off unowned.",
      "Ma trận phân vai tách người thực hiện, người chịu trách nhiệm cuối cùng và những người cần hỏi ý kiến hoặc thông báo. Ma trận chỉ hữu ích khi gắn với đầu việc hoặc quyết định cụ thể. Nhiều người có thể cùng làm; nếu không rõ ai chịu trách nhiệm cuối, một đánh đổi quan trọng có thể không ai quyết.",
    ),
    method: t(
      "Put one deliverable on each row. For a single approval, identify the role with final authority and define what evidence it must receive. If two approvals are genuinely required, give each its own row and criterion. Confirm the assignments with the named roles.",
      "Ghi mỗi đầu việc trên một dòng. Với một lần phê duyệt, chỉ ra vai trò có quyền quyết cuối và họ cần xem bằng chứng gì. Nếu thực sự cần hai lần duyệt, tách thành hai dòng với tiêu chí riêng. Xác nhận bảng phân vai với những người được ghi tên.",
    ),
    reading: chapter(
      6,
      "Stakeholder responsibilities: RACI and RASCI charts",
      t(
        "Compare the roles that carry out the work and are accountable for the outcome.",
        "Phân biệt vai trò trực tiếp làm việc và vai trò chịu trách nhiệm cuối cùng về kết quả.",
      ),
      [
        29,
        "Plan Business Analysis Governance",
        t(
          "Locate the distinction between naming decision makers and identifying what they need to decide.",
          "Tìm phần tách việc chỉ định người quyết khỏi việc xác định họ cần thông tin gì để quyết.",
        ),
      ],
    ),
    worked: t(
      "River Campus needs a checklist and an exception decision. The analyst drafts the checklist, intake staff test it, and the Finance process owner approves the checklist wording. Payment control separately approves which claims may proceed when a receipt is missing. If both decisions are put in a single row marked 'Finance/Control,' nobody can tell who decides whether an exception is valid.",
      "Cơ sở River cần một danh mục kiểm tra và một quy tắc ngoại lệ. Chuyên viên phác danh mục, nhân viên quầy thử dùng, người phụ trách quy trình Tài chính duyệt câu chữ. Bộ phận kiểm soát chi duyệt riêng trường hợp thiếu chứng từ nào vẫn được xử lý. Nếu gộp thành một dòng “Tài chính/Kiểm soát”, không ai biết ai quyết ngoại lệ có hợp lệ không.",
    ),
    variation: t(
      "A legal adviser may have to approve the wording of a public disclosure. Make that a separate approval with a clear prerequisite. Do not label the adviser as only consulted if their sign-off is mandatory.",
      "Nếu cố vấn pháp lý phải duyệt nội dung công bố, ghi đó là một bước duyệt riêng và nêu rõ khi nào cần. Nếu phải có chữ ký của họ thì không xếp họ vào nhóm chỉ hỏi ý kiến.",
    ),
    practice: [
      t(
        "A pilot has one decision about spending and one about workflow. The sponsor controls spending; Finance controls workflow; the craft-supplies team tests the proposed flow. Draft two responsibility rows.",
        "Thử nghiệm có một quyết định về chi phí và một quyết định về quy trình. Người bảo trợ duyệt chi; Tài chính duyệt quy trình; nhóm mua vật tư thử cách làm. Viết hai dòng phân vai.",
      ),
      t(
        "Spending decision: sponsor accountable; analyst prepares estimate; Finance consulted. Workflow approval: Finance accountable; analyst drafts; craft-supplies team tests and supplies observations. Record any additional roles only if needed.",
        "Duyệt chi: người bảo trợ quyết; chuyên viên lập dự toán; hỏi Tài chính. Duyệt quy trình: Tài chính quyết; chuyên viên soạn; nhóm mua vật tư thử và ghi quan sát. Chỉ bổ sung vai trò nếu có phần việc cụ thể.",
      ),
    ],
    check: [
      t(
        "Two roles have mandatory but different approvals. How should the responsibility matrix represent them?",
        "Hai vai trò đều phải duyệt nhưng duyệt hai nội dung khác nhau. Ma trận nên thể hiện thế nào?",
      ),
      t(
        "Give each decision its own criterion and final authority.",
        "Tách hai quyết định, mỗi quyết định có tiêu chí và người có quyền duyệt.",
      ),
      t(
        "Label both roles as only informed.",
        "Ghi cả hai là người chỉ nhận thông báo.",
      ),
      t(
        "Put both under a single unnamed approval.",
        "Gộp cả hai vào một bước duyệt không ghi thẩm quyền.",
      ),
    ],
  }),
];
