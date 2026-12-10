import { baTextbookSection as section, concept } from "./textbook-chapter";
import { t } from "./model";

export const businessTextbookFoundations = [
  section(
    "profession",
    t(
      "The analyst's role, business needs and stakeholder value",
      "Vai trò phân tích, nhu cầu và giá trị cho các bên",
    ),
    t(
      "Start with the role and service in BCS Chapters 1 and 4. Then connect stakeholder responsibilities in Chapter 6 to the requirements in Chapter 10. Apply those distinctions in the reimbursement case.",
      "Bắt đầu với vai trò và dịch vụ phân tích ở chương 1 và 4. Sau đó nối trách nhiệm của các bên ở chương 6 với các loại yêu cầu ở chương 10. Vận dụng các phân biệt này vào tình huống hoàn chi.",
    ),
    [
      concept(
        "need-value-and-solution",
        t(
          "Separate the business need, intended value, and proposed solution",
          "Phân biệt nhu cầu, giá trị kỳ vọng và giải pháp đề xuất",
        ),
        [
          1,
          "The range of analysis activities",
          t(
            "Compare understanding a problem with proposing a change.",
            "So sánh việc tìm hiểu vấn đề với việc đề xuất thay đổi.",
          ),
        ],
        [
          8,
          "Business Analysis Core Concept Model",
          t(
            "Trace the relationships between need, value, stakeholder, and context.",
            "Xem mối liên hệ giữa nhu cầu, giá trị, bên liên quan và bối cảnh.",
          ),
        ],
        t(
          "A business need is a problem worth addressing or an opportunity worth pursuing. A solution is a way of responding to it. Value is the benefit stakeholders expect or receive under a specific set of conditions. The person requesting a feature may name a solution before the underlying need is known.",
          "Nhu cầu nghiệp vụ là vấn đề đáng giải quyết hoặc cơ hội đáng khai thác. Giải pháp là một cách đáp ứng nhu cầu đó. Giá trị là lợi ích mà các bên kỳ vọng hoặc nhận được trong những điều kiện cụ thể. Người đề nghị một tính năng có thể đưa ra sẵn giải pháp khi nhu cầu thực sự chưa rõ.",
        ),
        t(
          "Identify who experiences the problem, what observable outcome should change, and what constraints apply. A requirement states a condition a satisfactory solution should meet. Where several designs can satisfy it, compare them against the same outcome rather than defining the preferred design as the need.",
          "Xác định ai gặp vấn đề, kết quả quan sát được nào cần thay đổi và có những ràng buộc gì. Yêu cầu nêu điều kiện mà một giải pháp phù hợp phải đáp ứng. Nếu nhiều phương án đáp ứng được, hãy so chúng theo cùng kết quả mong muốn thay vì gọi phương án ưa thích là nhu cầu.",
        ),
        t(
          "Not all stakeholder value moves together. An option can shorten the applicant's wait but add work for reviewers. Separate intended benefits from measured results and avoid assuming the loudest stakeholder speaks for everyone affected.",
          "Giá trị đối với các bên không phải lúc nào cũng tăng cùng nhau. Một phương án có thể giảm thời gian chờ cho người nộp nhưng làm tăng việc cho người duyệt. Cần tách lợi ích kỳ vọng khỏi kết quả đã đo và không mặc nhiên coi người lên tiếng nhiều nhất là đại diện cho mọi bên chịu ảnh hưởng.",
        ),
      ),
      concept(
        "roles-and-decision-rights",
        t(
          "Stakeholder roles and decision rights",
          "Vai trò của các bên và quyền ra quyết định",
        ),
        [
          6,
          "Stakeholder perspectives and responsibility charts",
          t(
            "Distinguish responsibility for work from accountability for the decision.",
            "Phân biệt trách nhiệm thực hiện với trách nhiệm ra quyết định.",
          ),
        ],
        [
          29,
          "Plan Business Analysis Governance",
          t(
            "Look for who decides, when, and on what evidence.",
            "Xác định ai quyết định, khi nào và dựa trên căn cứ gì.",
          ),
        ],
        t(
          "A stakeholder is someone affected by or able to influence the change. Influence, impact and formal authority are different. A process expert may be the best person to confirm a workflow without having authority to approve a new budget or accept a risk.",
          "Bên liên quan là người hoặc nhóm chịu ảnh hưởng hoặc có thể tác động đến thay đổi. Mức ảnh hưởng, mức chịu tác động và thẩm quyền chính thức là ba việc khác nhau. Người am hiểu quy trình có thể xác nhận quy trình tốt nhất mà không có quyền duyệt ngân sách mới hay chấp nhận rủi ro.",
        ),
        t(
          "For each decision name who prepares evidence, who must be consulted, who can approve, and who must be informed. A responsibility chart is useful only at the level of a particular action or decision. For a disputed eligibility rule, identify the policy owner separately from the person who implements the rule.",
          "Với mỗi quyết định, nêu ai chuẩn bị bằng chứng, ai cần được hỏi, ai có quyền duyệt và ai cần được thông báo. Ma trận trách nhiệm chỉ hữu ích khi gắn với hành động hoặc quyết định cụ thể. Nếu tiêu chí đủ điều kiện còn tranh cãi, cần phân biệt người có quyền quyết định chính sách với người triển khai tiêu chí.",
        ),
        t(
          "A chart records intended responsibilities, not proof that the assigned person can exercise them. Verify delegations and escalation rules. Where affected groups lack authority, consultation is still necessary to understand impact.",
          "Ma trận ghi trách nhiệm dự kiến, không chứng minh người được giao thực sự có thẩm quyền. Cần xác nhận việc ủy quyền và cơ chế chuyển cấp. Dù nhóm chịu ảnh hưởng không có quyền duyệt, vẫn cần hỏi họ để hiểu tác động.",
        ),
      ),
    ],
    [
      [
        t(
          "A manager asks for an app. What must be established before treating the app as a requirement?",
          "Quản lý yêu cầu làm một ứng dụng. Cần làm rõ điều gì trước khi coi ứng dụng là yêu cầu?",
        ),
        t(
          "Identify the need, the affected group, and a measurable outcome. Compare the app with other plausible ways of meeting that outcome.",
          "Xác định nhu cầu, nhóm chịu tác động và kết quả có thể đo. So sánh ứng dụng với các cách khả thi khác để đạt kết quả đó.",
        ),
      ],
      [
        t(
          "Is the person most affected by a rule necessarily the person who can approve it?",
          "Người chịu ảnh hưởng nhiều nhất của quy tắc có nhất thiết là người được duyệt quy tắc không?",
        ),
        t(
          "No. Impact determines whose perspective is needed; approval authority follows the governance arrangement.",
          "Không. Mức chịu ảnh hưởng giúp xác định cần nghe ý kiến ai; thẩm quyền duyệt do cơ chế quản trị quy định.",
        ),
      ],
      [
        t(
          "What changes when a benefit is stated as an outcome rather than a delivered feature?",
          "Nêu lợi ích theo kết quả thay vì theo tính năng bàn giao có gì khác?",
        ),
        t(
          "It becomes possible to compare designs and later measure whether the need was met. A delivered feature alone is an output.",
          "Có thể so sánh các phương án và đo xem nhu cầu đã được đáp ứng chưa. Tính năng đã bàn giao chỉ là đầu ra.",
        ),
      ],
      [
        t(
          "Why keep a decision owner even when specialists agree?",
          "Vì sao vẫn cần người chịu trách nhiệm quyết định khi các chuyên gia đã đồng ý?",
        ),
        t(
          "Agreement is evidence or advice. The authorized person still owns the decision, exceptions, and trade-offs.",
          "Đồng thuận là căn cứ hoặc ý kiến tư vấn. Người có thẩm quyền vẫn chịu trách nhiệm về quyết định, ngoại lệ và sự đánh đổi.",
        ),
      ],
    ],
  ),
  section(
    "enterprise",
    t(
      "Current processes, target state and gap analysis",
      "Quy trình hiện tại, trạng thái đích và phân tích khoảng cách",
    ),
    t(
      "BCS Chapter 7 defines process boundaries, flow and measures; Chapter 8 compares the current and target states. Read the definitions before using diagrams to diagnose a particular queue or handoff.",
      "Chương 7 của BCS dạy ranh giới, luồng và cách đo quy trình; chương 8 đối chiếu hiện trạng với trạng thái đích. Học các khái niệm trước khi dùng sơ đồ để tìm điểm nghẽn hoặc vấn đề bàn giao.",
    ),
    [
      concept(
        "capability-process-and-event",
        t(
          "Capabilities, processes, and process boundaries",
          "Năng lực, quy trình và ranh giới quy trình",
        ),
        [
          7,
          "The enterprise level, extended SIPOC, and the process hierarchy",
          t(
            "Compare the purpose of an enterprise view with the purpose of a task-level model.",
            "So sánh mục đích của sơ đồ cấp doanh nghiệp với sơ đồ đến từng tác vụ.",
          ),
        ],
        [
          42,
          "Analyze Current State",
          t(
            "Identify evidence about what happens now and why a change is needed.",
            "Tìm căn cứ về tình trạng hiện tại và lý do cần thay đổi.",
          ),
        ],
        t(
          "A capability is something an organization can do; a process is how people, rules and tools carry work from a trigger to an outcome. A process boundary states the initiating event, the unit of work and the outcome that ends the measurement.",
          "Năng lực là điều tổ chức có thể làm; quy trình mô tả con người, quy tắc và công cụ đưa công việc từ sự kiện khởi đầu đến kết quả như thế nào. Ranh giới quy trình xác định sự kiện bắt đầu, đơn vị công việc và kết quả kết thúc kỳ đo.",
        ),
        t(
          "At high level identify suppliers, inputs, outputs and recipients. At task level add actors, decisions, transfers, waits and exceptions. Use a single case identifier when reconciling handoffs. Distinguish elapsed time from staff effort: waiting adds lead time even when no one is working on the item.",
          "Ở mức tổng quan, xác định bên cung cấp, đầu vào, đầu ra và bên nhận. Ở mức tác vụ, bổ sung người thực hiện, điểm quyết định, bàn giao, chờ đợi và ngoại lệ. Dùng một mã hồ sơ khi đối chiếu qua các khâu. Phân biệt thời gian từ đầu đến cuối với công sức xử lý: thời gian chờ kéo dài tiến độ dù chưa có ai làm hồ sơ đó.",
        ),
        t(
          "A map is selective. A procedure document can describe intended work rather than what occurs; check it against observation and records. Changing the start or stop event can make two timing measures incomparable even if both are labelled processing time.",
          "Sơ đồ chỉ giữ những chi tiết cần thiết. Văn bản quy trình có thể mô tả cách làm quy định chứ không phải việc thực tế; cần đối chiếu với quan sát và hồ sơ. Nếu đổi mốc bắt đầu hoặc kết thúc, hai số đo có thể không so được dù cùng mang tên thời gian xử lý.",
        ),
      ),
      concept(
        "target-state-and-gap",
        t(
          "Define the target state before selecting a solution",
          "Mô tả trạng thái đích trước khi chọn giải pháp",
        ),
        [
          8,
          "Gap analysis and POPIT",
          t(
            "Compare organizational and process changes with changes to information or technology.",
            "So sánh thay đổi về tổ chức, quy trình với thay đổi về thông tin, công nghệ.",
          ),
        ],
        [
          43,
          "Define Future State",
          t(
            "Look for objectives, scope and measures of success, not a product name.",
            "Tìm mục tiêu, phạm vi và cách đo thành công, không tìm tên sản phẩm.",
          ),
        ],
        t(
          "The current state is the observed starting condition. The target state describes the business outcome after a successful change. A gap is the difference between them in a capability, behavior or result, not merely a list of missing features.",
          "Hiện trạng là điều kiện ban đầu đã quan sát. Trạng thái đích mô tả kết quả nghiệp vụ sau khi thay đổi thành công. Khoảng cách là chênh lệch về năng lực, hành vi hoặc kết quả, không chỉ là danh sách tính năng còn thiếu.",
        ),
        t(
          "Use consistent boundaries and measurement definitions on both sides. Then examine whether closing the gap depends on people, organization, processes, information or technology. Several parts may need to change together, such as better routing rules and training for the new role.",
          "Dùng cùng ranh giới và định nghĩa chỉ tiêu cho hai trạng thái. Sau đó xét muốn thu hẹp khoảng cách cần thay đổi con người, tổ chức, quy trình, thông tin hay công nghệ. Có thể phải đổi nhiều mặt cùng lúc, chẳng hạn quy tắc chuyển hồ sơ và đào tạo cho vai trò mới.",
        ),
        t(
          "The gap does not identify the best change on its own. A target may be infeasible under capacity constraints or may improve speed at the cost of accuracy. Keep such safeguards in the target definition and compare alternatives before committing.",
          "Khoảng cách chưa cho biết nên thay đổi theo cách nào. Mục tiêu có thể không khả thi trong giới hạn công suất, hoặc tăng tốc độ nhưng làm giảm độ chính xác. Hãy đưa các điều kiện cần bảo vệ vào mô tả đích và so sánh các phương án trước khi quyết định.",
        ),
      ),
    ],
    [
      [
        t(
          "What changes when the stop event moves from payment confirmation to approval?",
          "Điều gì thay đổi nếu mốc kết thúc chuyển từ xác nhận thanh toán sang phê duyệt?",
        ),
        t(
          "The metric no longer includes the time between approval and confirmed payment. Recalculate the baseline before judging improvement.",
          "Chỉ tiêu không còn tính thời gian từ duyệt đến xác nhận thanh toán. Cần tính lại mốc ban đầu trước khi đánh giá cải thiện.",
        ),
      ],
      [
        t(
          "The same service is delivered by two different workflows. Is that automatically a different capability?",
          "Hai luồng xử lý khác nhau cung cấp cùng một dịch vụ. Có nhất thiết là hai năng lực khác nhau không?",
        ),
        t(
          "No. Workflows are ways of exercising the capability; distinguish the outcome from the way work is arranged.",
          "Không. Các luồng là cách thực hiện năng lực. Cần tách điều tổ chức làm được khỏi cách sắp xếp công việc.",
        ),
      ],
      [
        t(
          "Why can a gap analysis recommend training rather than a new system?",
          "Vì sao phân tích khoảng cách có thể đề xuất đào tạo thay vì đổi hệ thống?",
        ),
        t(
          "If the required functionality exists but staff cannot apply it consistently, changing skills or working rules may address the gap directly.",
          "Nếu chức năng đã có nhưng nhân viên chưa dùng nhất quán, thay đổi kỹ năng hoặc cách làm có thể xử lý đúng khoảng cách.",
        ),
      ],
      [
        t(
          "The target is faster completion. Which missing condition could make that target misleading?",
          "Mục tiêu là hoàn tất nhanh hơn. Thiếu điều kiện nào có thể làm mục tiêu này gây hiểu nhầm?",
        ),
        t(
          "A defined quality safeguard, such as no increase in incorrect decisions on the same eligible cohort. Faster does not mean better by itself.",
          "Thiếu điều kiện bảo vệ chất lượng, chẳng hạn tỷ lệ quyết định sai không tăng trong cùng nhóm đủ điều kiện. Nhanh hơn chưa chắc tốt hơn.",
        ),
      ],
    ],
  ),
  section(
    "feasibility",
    t(
      "Feasibility, option appraisal and assumptions",
      "Tính khả thi, đánh giá phương án và giả định",
    ),
    t(
      "Follow BCS Chapter 9 from feasibility screening to the business case and investment appraisal. Distinguish a constraint from a ranking criterion before doing the numerical comparison.",
      "Theo chương 9 của BCS từ sàng lọc tính khả thi đến lập luận đầu tư và đánh giá tài chính. Phân biệt điều kiện bắt buộc với tiêu chí xếp hạng trước khi so sánh bằng số.",
    ),
    [
      concept(
        "feasibility-and-option-screening",
        t(
          "Feasibility screens and the do-minimum option",
          "Sàng lọc tính khả thi và phương án thay đổi tối thiểu",
        ),
        [
          9,
          "Assessing feasibility and the structure of a business case",
          t(
            "Look for what must be resolved before an option should proceed.",
            "Xem điều gì phải làm rõ trước khi một phương án được xem xét tiếp.",
          ),
        ],
        [
          51,
          "Analyze Potential Value and Recommend Solution",
          t(
            "Separate an option's potential benefit from the evidence supporting the recommendation.",
            "Phân biệt lợi ích tiềm năng với căn cứ bảo vệ đề xuất.",
          ),
        ],
        t(
          "A feasibility condition asks whether an option can function within a real constraint. Business feasibility concerns operations and adoption; technical feasibility concerns whether the needed behavior is deliverable; financial feasibility includes affordability and timing. An option can be attractive on one dimension and infeasible on another.",
          "Điều kiện khả thi hỏi liệu phương án có vận hành được trong một giới hạn thực tế hay không. Khả thi nghiệp vụ xét cách vận hành và tiếp nhận; khả thi kỹ thuật xét có xây dựng được hành vi cần thiết không; khả thi tài chính gồm khả năng chi trả và thời điểm cần vốn. Phương án có thể hấp dẫn ở mặt này nhưng không khả thi ở mặt khác.",
        ),
        t(
          "First separate non-negotiable conditions from criteria that allow trade-offs. Compare feasible options against a realistic do-minimum baseline, including ongoing commitments and necessary repairs. Then describe the incremental benefits, costs, dependencies and risks of each option.",
          "Trước tiên, tách điều kiện bắt buộc khỏi tiêu chí có thể đánh đổi. So các phương án khả thi với phương án thay đổi tối thiểu có tính đến cam kết hiện tại và công việc bắt buộc. Sau đó nêu lợi ích, chi phí, phụ thuộc và rủi ro tăng thêm của từng phương án.",
        ),
        t(
          "A recommendation can be conditional if a critical uncertainty is testable. Say what evidence would clear it, who will verify it, and what to do if it fails. Do not score a failed mandatory safeguard as if it were a small preference penalty.",
          "Đề xuất có thể kèm điều kiện nếu điểm chưa chắc chắn quan trọng kiểm tra được. Nêu bằng chứng cần có, người xác nhận và cách xử lý nếu không đạt. Không biến việc vi phạm điều kiện bắt buộc thành một khoản trừ điểm nhỏ.",
        ),
      ),
      concept(
        "relevant-cash-flows-and-risk",
        t(
          "Incremental cash flow, net present value, and uncertainty",
          "Dòng tiền tăng thêm, giá trị hiện tại ròng và bất định",
        ),
        [
          9,
          "Investment appraisal",
          t(
            "Distinguish the value of changes from the timing and affordability of the cash commitments.",
            "Phân biệt giá trị của thay đổi với thời điểm và khả năng đáp ứng cam kết chi tiền.",
          ),
        ],
        [
          44,
          "Assess Risks",
          t(
            "Trace assumptions, responses and remaining risk separately.",
            "Theo dõi riêng giả định, biện pháp xử lý và rủi ro còn lại.",
          ),
        ],
        t(
          "Incremental cash flow is the difference between an option's dated receipts and payments and the same amounts under the baseline. Net present value converts these differences to one valuation date: future cash at time t is divided by (1 + r) raised to t, where r is the discount rate per matching period.",
          "Dòng tiền tăng thêm là chênh lệch giữa khoản thu, chi theo thời điểm của phương án và khoản tương ứng của phương án cơ sở. Giá trị hiện tại ròng quy các chênh lệch về cùng ngày định giá: dòng tiền kỳ t chia cho (1 + r) lũy thừa t, với r là tỷ lệ chiết khấu của đúng kỳ đo.",
        ),
        t(
          "Avoid counting saved staff time both as cash savings and as extra capacity. Make the conversion to cash explicit where it exists. In a sensitivity check, vary a material input, such as adoption or cost, and find which assumptions change the conclusion.",
          "Không tính hai lần cùng số giờ tiết kiệm, vừa là tiền tiết kiệm vừa là năng lực tăng thêm. Nếu thời gian thực sự quy được thành dòng tiền, cần nêu rõ căn cứ. Khi kiểm tra độ nhạy, thay đổi đầu vào quan trọng như mức sử dụng hay chi phí để xem giả định nào làm kết luận đổi.",
        ),
        t(
          "A positive present value does not make an option fundable by a particular deadline. Also keep service quality and other consequences that lack a defensible money value visible. Do not add precise-looking numbers where the evidence only supports a range.",
          "Giá trị hiện tại dương không chứng minh có đủ tiền vào một thời hạn nhất định. Cần trình bày riêng chất lượng dịch vụ và các hệ quả chưa thể quy tiền đáng tin cậy. Không đưa con số có vẻ chính xác khi bằng chứng chỉ hỗ trợ một khoảng.",
        ),
      ),
    ],
    [
      [
        t(
          "Can an option with the highest appraisal score still be rejected as infeasible?",
          "Phương án có điểm đánh giá cao nhất vẫn có thể bị loại vì không khả thi không?",
        ),
        t(
          "Yes. A failed non-negotiable condition is not offset by attractive results on ranking criteria.",
          "Có. Kết quả tốt ở tiêu chí xếp hạng không bù được việc vi phạm điều kiện bắt buộc.",
        ),
      ],
      [
        t(
          "Why use a do-minimum rather than a zero-cost baseline?",
          "Vì sao nên dùng phương án thay đổi tối thiểu thay cho mốc chi phí bằng không?",
        ),
        t(
          "Continuing the current operation can still involve maintenance and obligations. Incremental appraisal compares against what would otherwise occur.",
          "Duy trì vận hành hiện tại vẫn có thể phải bảo trì và thực hiện nghĩa vụ. Đánh giá phần tăng thêm phải so với điều thực sự sẽ xảy ra nếu không chọn phương án mới.",
        ),
      ],
      [
        t(
          "When should workload reductions count as cash savings?",
          "Khi nào giảm khối lượng công việc được tính là tiền tiết kiệm?",
        ),
        t(
          "When a documented change reduces an actual payment or cost commitment. Otherwise treat the freed time as capacity and explain how it could be used.",
          "Khi có thay đổi được xác nhận làm giảm khoản chi hoặc cam kết chi thực tế. Nếu không, coi phần thời gian giải phóng là năng lực và giải thích có thể dùng vào đâu.",
        ),
      ],
      [
        t(
          "Why could a positive NPV and a funding shortfall both be true?",
          "Vì sao giá trị hiện tại ròng dương nhưng vẫn có thể thiếu vốn?",
        ),
        t(
          "Later net benefits can exceed costs at the valuation date without providing the cash needed to pay an earlier bill.",
          "Lợi ích ròng sau này quy về ngày định giá có thể lớn hơn chi phí nhưng chưa tạo tiền để thanh toán khoản đến hạn trước.",
        ),
      ],
    ],
  ),
] as const;
