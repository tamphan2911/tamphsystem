import { baTextbookSection as section, concept } from "./textbook-chapter";
import { t } from "./model";

export const businessTextbookDelivery = [
  section(
    "planning",
    t(
      "Planning analysis and choosing a delivery approach",
      "Lập kế hoạch phân tích và chọn cách triển khai",
    ),
    t(
      "Use BCS Chapter 4 to identify the analysis work, then Chapter 13 to match deliverables and decision points to the delivery lifecycle. Plan access and responsibility before estimating effort.",
      "Dùng chương 4 của BCS để xác định công việc phân tích, rồi dùng chương 13 để ghép sản phẩm bàn giao và điểm quyết định với vòng đời triển khai. Lập kế hoạch tiếp cận thông tin và phân trách nhiệm trước khi ước lượng công sức.",
    ),
    [
      concept(
        "analysis-plan-and-evidence",
        t(
          "Plan analysis around evidence and decisions",
          "Lập kế hoạch phân tích theo bằng chứng và quyết định",
        ),
        [
          4,
          "The Business Analysis Service Framework",
          t(
            "Identify which analysis services produce evidence for which decisions.",
            "Xác định công việc phân tích nào tạo căn cứ cho quyết định nào.",
          ),
        ],
        [
          27,
          "Plan Business Analysis Approach",
          t(
            "Compare the needs that start the plan with the work and deliverables it defines.",
            "So sánh nhu cầu làm căn cứ lập kế hoạch với việc phải làm và sản phẩm phải bàn giao.",
          ),
        ],
        t(
          "An analysis plan sets out the work needed to make decisions about a change. A work package groups related effort with an output and a completion condition. It is different from the delivery plan that schedules construction, rollout and operation.",
          "Kế hoạch phân tích nêu việc cần làm để ra quyết định về một thay đổi. Một gói công việc gom các việc liên quan, có đầu ra và điều kiện hoàn tất. Nó khác kế hoạch triển khai xây dựng, đưa vào sử dụng và vận hành.",
        ),
        t(
          "Start at the decision and work backward. Identify who needs evidence, which sources and people are available, prerequisites, and the latest useful review date. Include time for confirmation, not just collection. If staff capacity is constrained, defer a decision or reduce its scope explicitly instead of silently dropping required evidence.",
          "Bắt đầu từ quyết định cần ra rồi lần ngược lại. Xác định ai cần căn cứ, có thể gặp ai và dùng nguồn nào, cần làm gì trước và hạn cuối còn kịp rà soát. Tính cả thời gian xác nhận, không chỉ thu thập. Nếu thiếu nhân lực, hãy lùi quyết định hoặc giảm phạm vi một cách rõ ràng thay vì âm thầm bỏ bằng chứng cần thiết.",
        ),
        t(
          "An estimate is not approval, and a date in a plan does not guarantee a reviewer will be available. Track the risk, name the owner, and update the plan when a dependency moves.",
          "Ước lượng không phải phê duyệt; ngày ghi trong kế hoạch cũng không bảo đảm người duyệt sẽ có mặt. Ghi rủi ro, nêu người phụ trách và cập nhật kế hoạch khi việc phụ thuộc thay đổi.",
        ),
      ),
      concept(
        "lifecycle-and-governance",
        t(
          "Delivery lifecycles and the timing of approval",
          "Vòng đời triển khai và thời điểm phê duyệt",
        ),
        [
          13,
          "Delivery lifecycles and roles",
          t(
            "Compare when decisions are made rather than treating the lifecycles as job titles.",
            "So sánh thời điểm ra quyết định thay vì coi mỗi vòng đời là một chức danh.",
          ),
        ],
        [
          29,
          "Plan Business Analysis Governance",
          t(
            "Identify decision-makers, change rules and information needed before approval.",
            "Tìm người quyết định, quy tắc thay đổi và thông tin cần có trước khi duyệt.",
          ),
        ],
        t(
          "A more predictive approach plans much of the scope and approval sequence early. A more adaptive approach develops detail through increments and feedback. Both require someone to authorize decisions, a way to handle exceptions and a record of what is agreed.",
          "Cách triển khai thiên về lập kế hoạch trước xác định phần lớn phạm vi và trình tự duyệt từ sớm. Cách thích ứng làm rõ dần qua các phần bàn giao và phản hồi. Cả hai đều cần người có thẩm quyền, cách xử lý ngoại lệ và hồ sơ ghi nội dung đã thống nhất.",
        ),
        t(
          "Use early decisions for costly or irreversible commitments and retain room to learn on uncertain, reversible details. A short iteration may refine an interface without changing an already approved privacy constraint. Tailor the review to risk, dependencies and the pace at which feedback arrives.",
          "Ra quyết định sớm đối với cam kết tốn kém hoặc khó đảo ngược, đồng thời giữ dư địa thử và học với chi tiết chưa rõ nhưng dễ sửa. Một vòng lặp ngắn có thể cải thiện giao diện mà không đổi ràng buộc về dữ liệu đã duyệt. Cách rà soát cần phù hợp rủi ro, phụ thuộc và tốc độ nhận phản hồi.",
        ),
        t(
          "An adaptive lifecycle does not remove mandatory approvals. A predictive lifecycle is not a reason to ignore new evidence. In either case identify which decisions can be revised, and how the revision is authorized.",
          "Triển khai thích ứng không bỏ được phê duyệt bắt buộc. Lập kế hoạch trước cũng không phải lý do để bỏ qua bằng chứng mới. Với cả hai cách, hãy xác định quyết định nào có thể sửa và ai có quyền duyệt việc sửa.",
        ),
      ),
    ],
    [
      [
        t(
          "How can you tell whether a proposed work package is ready to schedule?",
          "Làm sao biết một gói công việc đã đủ rõ để đưa vào lịch?",
        ),
        t(
          "It has an output, a completion criterion, a responsible person, and identified inputs or dependencies.",
          "Gói đó có đầu ra, tiêu chí hoàn tất, người phụ trách và các đầu vào hoặc việc phụ thuộc đã được xác định.",
        ),
      ],
      [
        t(
          "Why schedule confirmation time after an interview?",
          "Vì sao cần dành thời gian xác nhận sau phỏng vấn?",
        ),
        t(
          "The interview records an account; confirming it checks the interpretation and resolves discrepancies before a decision relies on it.",
          "Phỏng vấn ghi nhận ý kiến; xác nhận giúp kiểm lại cách hiểu và làm rõ mâu thuẫn trước khi dùng ý kiến đó để ra quyết định.",
        ),
      ],
      [
        t(
          "Which decisions are reasonable to defer to a later iteration?",
          "Những quyết định nào có thể để đến vòng triển khai sau?",
        ),
        t(
          "Defer uncertain and reversible details if doing so does not block a dependency or violate a committed safeguard.",
          "Có thể lùi chi tiết chưa rõ và dễ sửa nếu việc lùi không chặn phần phụ thuộc hoặc vi phạm điều kiện đã cam kết.",
        ),
      ],
      [
        t(
          "Who should approve a scope adjustment that affects a required safeguard?",
          "Ai nên duyệt điều chỉnh phạm vi có ảnh hưởng đến điều kiện bắt buộc?",
        ),
        t(
          "The owner authorized to decide on that safeguard and change. An analyst supplies evidence, not authority by default.",
          "Người có thẩm quyền đối với điều kiện đó và thay đổi phạm vi. Chuyên viên phân tích cung cấp căn cứ, không mặc nhiên có quyền duyệt.",
        ),
      ],
    ],
  ),
  section(
    "change-control",
    t(
      "Baselines, traceability and requirements changes",
      "Mốc yêu cầu đã duyệt, truy vết và quản lý thay đổi",
    ),
    t(
      "Read BCS Chapter 11 on documenting requirements, then Chapter 12 on managing them. Learn the baseline, trace links and impact assessment before the cutover case.",
      "Đọc chương 11 của BCS về lập hồ sơ yêu cầu, rồi sang chương 12 về quản lý yêu cầu. Nắm mốc đã duyệt, liên kết truy vết và đánh giá tác động trước tình huống chuyển đổi.",
    ),
    [
      concept(
        "baseline-version-and-trace",
        t(
          "Versions, approved baselines and trace links",
          "Phiên bản, mốc đã phê duyệt và liên kết truy vết",
        ),
        [
          11,
          "Requirements catalogues",
          t(
            "Look for identifiers and attributes that let readers trace an agreed requirement through delivery.",
            "Tìm mã và thuộc tính giúp theo dõi yêu cầu đã thống nhất trong quá trình triển khai.",
          ),
        ],
        [
          37,
          "Trace Requirements and Designs",
          t(
            "Separate the source of a requirement from the artifacts that implement or test it.",
            "Phân biệt nguồn gốc yêu cầu với tài liệu hoặc kết quả dùng để triển khai và kiểm thử.",
          ),
        ],
        t(
          "A version identifies a particular state of an artifact. A baseline is the set of versions accepted at a decision point; later draft versions do not replace it automatically. Trace links connect each requirement to its source, dependencies, implementation or tests.",
          "Phiên bản xác định một trạng thái cụ thể của tài liệu. Mốc yêu cầu đã duyệt là tập hợp phiên bản được chấp nhận tại một thời điểm ra quyết định; bản nháp sau đó không tự thay thế mốc. Liên kết truy vết nối yêu cầu với nguồn, phần phụ thuộc, cách triển khai hoặc bài kiểm thử.",
        ),
        t(
          "Give requirements stable identifiers and label the revision on evidence that depends on exact wording. Trace backward to check why a requirement exists and forward to identify affected work. In a change proposal, compare the intended revision with the version actually approved.",
          "Gán mã ổn định cho yêu cầu và ghi phiên bản trên bằng chứng phụ thuộc câu chữ cụ thể. Truy ngược để kiểm vì sao có yêu cầu; truy xuôi để tìm việc bị ảnh hưởng. Khi đề xuất sửa, so phiên bản dự kiến với phiên bản thực sự đã duyệt.",
        ),
        t(
          "A trace link can be stale or too broad. An old test may still be useful history but not evidence for a new version. Check that the linked artifact measures the current rule and update or retire links when meaning changes.",
          "Liên kết truy vết có thể cũ hoặc quá rộng. Bài kiểm thử cũ vẫn có giá trị lịch sử nhưng không làm căn cứ cho phiên bản mới. Kiểm tra tài liệu liên kết có đo đúng quy tắc hiện tại không, rồi sửa hoặc ngừng dùng liên kết khi ý nghĩa thay đổi.",
        ),
      ),
      concept(
        "impact-assessment-and-approval",
        t(
          "Impact assessment, decision, and rollout are distinct",
          "Phân biệt đánh giá tác động, phê duyệt và đưa vào sử dụng",
        ),
        [
          12,
          "Managing requirements",
          t(
            "Trace how a proposed change becomes an authorized revision rather than an informal exception.",
            "Theo dõi cách đề xuất trở thành phiên bản được phép áp dụng thay vì ngoại lệ không chính thức.",
          ),
        ],
        [
          40,
          "Assess Requirement and Design Changes",
          t(
            "Identify affected requirements, costs, dependencies and expected value before deciding.",
            "Xác định yêu cầu bị ảnh hưởng, chi phí, phụ thuộc và giá trị dự kiến trước khi quyết định.",
          ),
        ],
        t(
          "Impact assessment determines downstream effects of a proposed change. Approval records the decision by an authorized person. Rollout places the approved revision into actual use. A change can be analyzed but not approved, or approved but not yet active.",
          "Đánh giá tác động xác định hệ quả của thay đổi đề xuất đối với các phần liên quan. Phê duyệt ghi quyết định của người có thẩm quyền. Đưa vào sử dụng là áp dụng phiên bản đã duyệt trong thực tế. Thay đổi có thể đã được phân tích nhưng chưa duyệt, hoặc đã duyệt mà chưa có hiệu lực.",
        ),
        t(
          "Trace affected stakeholders, rules, interfaces, data, tests and staff instructions. Decide whether an exception is temporary and specify its scope, expiry and owner. After approval, verify the effective version and date and check that the teams actually use the revised rule.",
          "Truy vết người chịu ảnh hưởng, quy tắc, giao diện, dữ liệu, kiểm thử và hướng dẫn cho nhân viên. Nếu có ngoại lệ tạm thời, nêu phạm vi, ngày hết hạn và người phụ trách. Sau khi duyệt, xác nhận phiên bản có hiệu lực, ngày áp dụng và việc các nhóm thực sự dùng quy tắc mới.",
        ),
        t(
          "A request marked closed does not prove adoption. If rollout is incomplete, record what still uses the old baseline and what checks or fallback actions are needed. Do not silently rewrite the record of the original decision.",
          "Yêu cầu được đánh dấu đã đóng chưa chứng minh đã áp dụng. Nếu triển khai chưa xong, ghi nơi nào còn dùng mốc cũ và cần kiểm tra hay xử lý dự phòng ra sao. Không âm thầm sửa lại hồ sơ quyết định ban đầu.",
        ),
      ),
    ],
    [
      [
        t(
          "Do current draft requirements automatically supersede the approved baseline?",
          "Bản nháp yêu cầu mới nhất có tự thay mốc đã duyệt không?",
        ),
        t(
          "No. The baseline remains effective until an authorized change takes effect.",
          "Không. Mốc đã duyệt vẫn có hiệu lực cho đến khi thay đổi được cấp thẩm quyền cho phép và bắt đầu áp dụng.",
        ),
      ],
      [
        t(
          "What can a forward trace tell you after changing an eligibility rule?",
          "Sau khi đổi tiêu chí đủ điều kiện, truy vết xuôi giúp biết gì?",
        ),
        t(
          "It locates affected behavior, tests, procedures or teams that need review for that revision.",
          "Nó chỉ ra hành vi hệ thống, bài kiểm thử, quy trình hoặc nhóm cần rà soát theo phiên bản mới.",
        ),
      ],
      [
        t(
          "What makes a temporary exception different from a baseline change?",
          "Ngoại lệ tạm thời khác gì với việc đổi mốc yêu cầu?",
        ),
        t(
          "It permits specified deviations only for a bounded population or period, under named authority. The general requirement does not change unless approved separately.",
          "Nó chỉ cho phép sai khác đã nêu trong một nhóm hoặc thời hạn xác định, theo thẩm quyền cụ thể. Yêu cầu chung không đổi nếu chưa được duyệt riêng.",
        ),
      ],
      [
        t(
          "What evidence distinguishes approval of a new rule from rollout?",
          "Bằng chứng nào phân biệt đã duyệt quy tắc mới với đã triển khai?",
        ),
        t(
          "The signed decision identifies what was approved. Effective version records and observations of actual use show whether it reached operations.",
          "Quyết định đã ký chỉ rõ nội dung được duyệt. Hồ sơ phiên bản có hiệu lực và quan sát sử dụng thực tế mới cho biết quy tắc đã vào vận hành chưa.",
        ),
      ],
    ],
  ),
  section(
    "elicitation",
    t(
      "Elicitation methods and the quality of evidence",
      "Phương pháp khai thác thông tin và chất lượng bằng chứng",
    ),
    t(
      "Use BCS Chapter 5 to compare investigation techniques, then Chapter 10 to convert confirmed results to requirements. Match the method to the question before working through the campus survey.",
      "Dùng chương 5 của BCS để so sánh các kỹ thuật tìm hiểu, rồi dùng chương 10 để chuyển kết quả đã xác nhận thành yêu cầu. Chọn phương pháp theo câu hỏi trước khi phân tích khảo sát trong tình huống.",
    ),
    [
      concept(
        "elicitation-method-and-coverage",
        t(
          "Match elicitation methods to the evidence needed",
          "Chọn phương pháp khai thác theo loại bằng chứng cần có",
        ),
        [
          5,
          "Applicability of investigation techniques",
          t(
            "Compare interviews, observation, documents and surveys by what each can establish.",
            "So sánh phỏng vấn, quan sát, tài liệu và khảo sát theo điều mỗi cách có thể chứng minh.",
          ),
        ],
        [
          32,
          "Prepare for Elicitation",
          t(
            "Check who or what must be available for the planned activity.",
            "Kiểm tra cần tiếp cận người nào hoặc tài liệu nào cho hoạt động đã chọn.",
          ),
        ],
        t(
          "Elicitation is structured gathering of information about a proposed change. Interviews reveal experiences and explanations; observation reveals what happened in the observed setting; administrative records show what the system retained; surveys collect comparable replies from respondents.",
          "Khai thác thông tin là thu thập có cấu trúc về một thay đổi dự kiến. Phỏng vấn cho biết trải nghiệm và cách lý giải; quan sát cho thấy việc diễn ra trong bối cảnh được quan sát; hồ sơ hành chính cho biết hệ thống đã lưu gì; khảo sát thu câu trả lời có thể so sánh giữa những người phản hồi.",
        ),
        t(
          "Specify the decision, target group, and gap in existing evidence before choosing a method. Include people who encounter exceptions, not only easy-to-reach participants. If measuring prevalence, define how eligible people were invited and distinguish invitations from responses.",
          "Trước khi chọn cách làm, nêu quyết định cần ra, nhóm cần tìm hiểu và phần bằng chứng còn thiếu. Tính đến người gặp ngoại lệ, không chỉ người dễ tiếp cận. Nếu muốn đo mức phổ biến, nói rõ cách mời người đủ điều kiện và phân biệt số được mời với số trả lời.",
        ),
        t(
          "What people report and what records show can differ for valid reasons. Observing a small set of cases can reveal a mechanism without estimating its prevalence. More replies do not fix systematically omitted groups.",
          "Điều người tham gia kể và điều hồ sơ cho thấy có thể khác nhau vì lý do chính đáng. Quan sát ít trường hợp có thể phát hiện cơ chế nhưng không đo được mức phổ biến. Nhiều phản hồi hơn không bù được nhóm bị bỏ sót có hệ thống.",
        ),
      ),
      concept(
        "confirming-evidence-and-disagreements",
        t(
          "Confirm findings without hiding disagreement",
          "Xác nhận phát hiện mà không che mất điểm bất đồng",
        ),
        [
          10,
          "Requirements elicitation and requirements analysis",
          t(
            "Separate reporting a stakeholder statement from formulating a requirement.",
            "Phân biệt việc ghi nhận ý kiến của một bên với việc hình thành yêu cầu.",
          ),
        ],
        [
          34,
          "Confirm Elicitation Results",
          t(
            "Compare recorded results with the original sources before using them to make a decision.",
            "Đối chiếu kết quả đã ghi với nguồn gốc trước khi dùng để ra quyết định.",
          ),
        ],
        t(
          "Confirmation checks that elicitation records accurately represent what was observed or meant. Confirmation does not make every statement true and does not itself approve a requirement. A discrepancy can come from timing, definitions, access or genuinely different interests.",
          "Xác nhận kiểm tra hồ sơ thu thập có phản ánh đúng điều đã thấy hoặc điều người tham gia muốn nói không. Việc xác nhận không biến mọi phát biểu thành sự thật và không tự phê duyệt yêu cầu. Chênh lệch có thể do thời điểm, cách định nghĩa, quyền truy cập hoặc lợi ích thực sự khác nhau.",
        ),
        t(
          "Keep the claim, source, time and scope attached. Review a summary with participants and compare with independent records where possible. If two sources disagree, formulate what evidence would distinguish the explanations and record unresolved questions separately.",
          "Giữ phát biểu cùng nguồn, thời điểm và phạm vi. Đối chiếu bản tóm tắt với người tham gia và so với hồ sơ độc lập khi có thể. Nếu hai nguồn bất đồng, nêu bằng chứng nào phân biệt được các cách giải thích và ghi câu hỏi còn mở riêng.",
        ),
        t(
          "A dashboard and the export that feeds it are not independent confirmation. Also distinguish a reported problem from the person's preferred fix. Translate the evidence into a requirement only after checking the need, constraints and decision owner.",
          "Bảng tổng hợp và tệp xuất dùng để lập bảng đó không phải hai nguồn xác nhận độc lập. Cần tách vấn đề được báo cáo khỏi cách sửa mà người báo ưa thích. Chỉ chuyển bằng chứng thành yêu cầu khi đã kiểm nhu cầu, giới hạn và người có quyền quyết định.",
        ),
      ),
    ],
    [
      [
        t(
          "When is observation more useful than a questionnaire?",
          "Khi nào quan sát hữu ích hơn bảng hỏi?",
        ),
        t(
          "When the question is how work actually proceeds, including handoffs and workarounds that participants may not remember to report.",
          "Khi cần biết công việc thực tế diễn ra ra sao, gồm bàn giao và cách xử lý ngoài quy trình mà người tham gia có thể quên kể.",
        ),
      ],
      [
        t(
          "Why can a larger response count leave the coverage problem unchanged?",
          "Vì sao tăng số phản hồi vẫn có thể không cải thiện độ bao phủ?",
        ),
        t(
          "The same excluded group can remain absent. Check who was eligible, reachable and represented, not only the count.",
          "Cùng một nhóm có thể vẫn bị bỏ sót. Cần kiểm ai đủ điều kiện, ai tiếp cận được và nhóm nào có phản hồi, không chỉ đếm số lượng.",
        ),
      ],
      [
        t(
          "A dashboard and its source file agree. Is the claim independently confirmed?",
          "Số trên bảng tổng hợp khớp tệp nguồn. Kết luận đã được xác nhận độc lập chưa?",
        ),
        t(
          "No. Agreement tests a transformation, not both against an outside observation or independent record.",
          "Chưa. Sự khớp nhau kiểm được bước tổng hợp, không đối chiếu với quan sát hoặc hồ sơ độc lập bên ngoài.",
        ),
      ],
      [
        t(
          "How should conflicting descriptions from two shifts be recorded?",
          "Nên ghi thế nào khi hai ca mô tả quy trình khác nhau?",
        ),
        t(
          "Keep both accounts with their conditions, then check whether timing, assignments or exceptions explain the difference. Do not merge them into one unverified rule.",
          "Giữ cả hai mô tả kèm điều kiện, rồi kiểm xem thời gian, phân công hay ngoại lệ giải thích được chênh lệch không. Không gộp thành một quy tắc chưa kiểm chứng.",
        ),
      ],
    ],
  ),
] as const;
