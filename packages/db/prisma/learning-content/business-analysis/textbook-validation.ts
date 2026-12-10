import { baTextbookSection as section, concept } from "./textbook-chapter";
import { t } from "./model";

export const businessTextbookValidation = [
  section(
    "prototyping",
    t(
      "Prototypes, design alternatives and existing systems",
      "Nguyên mẫu, phương án thiết kế và hệ thống hiện tại",
    ),
    t(
      "Read BCS Chapter 5 on prototypes and scenarios, then Chapter 8 on designing options. Use Chapter 11 to understand what existing models reveal before testing a replacement or pilot.",
      "Đọc chương 5 của BCS về nguyên mẫu và kịch bản, rồi sang chương 8 về thiết kế phương án. Dùng chương 11 để hiểu mô hình hiện tại cho biết gì trước khi thử thay thế hoặc thí điểm.",
    ),
    [
      concept(
        "prototype-fidelity-and-claims",
        t(
          "Prototype fidelity and the claims a test can support",
          "Mức độ chi tiết của nguyên mẫu và phạm vi kết luận",
        ),
        [
          5,
          "Scenarios and prototyping",
          t(
            "Compare what can be learned from a scenario with what must be observed in a prototype.",
            "So sánh điều có thể học từ kịch bản với điều phải quan sát trên nguyên mẫu.",
          ),
        ],
        [
          50,
          "Define Design Options",
          t(
            "Distinguish a design option from the evidence used to compare it with alternatives.",
            "Phân biệt phương án thiết kế với bằng chứng dùng để so sánh phương án.",
          ),
        ],
        t(
          "A prototype is a limited representation of a proposed solution built to learn something before committing. Fidelity describes how closely it represents the properties being tested, such as layout, interaction timing or real data. A prototype can be realistic in one respect and deliberately simplified in another.",
          "Nguyên mẫu là bản thể hiện có giới hạn của một giải pháp dự kiến, dùng để học trước khi cam kết triển khai. Mức độ mô phỏng cho biết nguyên mẫu giống thật đến đâu ở thuộc tính cần xét, như bố cục, thời gian phản hồi hay dữ liệu. Nó có thể giống thật ở một mặt và chủ ý giản lược ở mặt khác.",
        ),
        t(
          "Name the uncertainty, the participants and a task with an observable success criterion. Choose the least costly representation that exposes the relevant behavior. A sketch can reveal confusion about a sequence; a working mock-up may be needed to observe keyboard navigation or recovery from a mistaken entry.",
          "Nêu điều chưa rõ, đối tượng thử và tác vụ với tiêu chí thành công quan sát được. Chọn bản thể hiện ít tốn công nhất mà vẫn bộc lộ hành vi đang xét. Bản phác có thể phát hiện người dùng nhầm thứ tự; bản mô phỏng chạy được có thể cần để quan sát thao tác bàn phím hoặc cách sửa khi nhập sai.",
        ),
        t(
          "Do not infer production speed, reliability or data access from a simulation that did not reproduce them. Record help given and what was mocked. An assisted completion is evidence of how the assisted task went, not necessarily an independent success.",
          "Không suy ra tốc độ thật, độ ổn định hay khả năng truy cập dữ liệu từ bản mô phỏng không tái hiện các điểm đó. Ghi rõ phần được trợ giúp và phần chỉ mô phỏng. Hoàn tất nhờ hỗ trợ cho biết kết quả khi được hỗ trợ, chưa phải hoàn tất độc lập.",
        ),
      ),
      concept(
        "legacy-behavior-and-pilot",
        t(
          "Current-system behavior and controlled pilots",
          "Hành vi hệ thống đang dùng và thí điểm có kiểm soát",
        ),
        [
          11,
          "Using models to maintain a solution",
          t(
            "Identify what models and underlying records reveal about behaviors a replacement must preserve or intentionally change.",
            "Xác định mô hình và hồ sơ gốc cho biết hành vi nào cần giữ hoặc chủ ý thay khi thay hệ thống.",
          ),
        ],
        [
          42,
          "Analyze Current State",
          t(
            "Look for operational dependencies not fully recorded in the formal process.",
            "Tìm các phụ thuộc vận hành chưa được ghi đầy đủ trong quy trình chính thức.",
          ),
        ],
        t(
          "A legacy system includes the current software and the surrounding roles, files and workarounds that make it usable. Documented behavior is not always actual behavior. A shadow pilot compares a proposed process with live or representative work while the existing process remains authoritative.",
          "Hệ thống đang dùng gồm phần mềm hiện tại và các vai trò, tệp, cách xử lý bổ trợ giúp nó vận hành. Hành vi mô tả trong tài liệu không phải lúc nào cũng là hành vi thực tế. Khi thí điểm song song, quy trình mới được so với công việc thật hoặc mẫu đại diện, còn quy trình cũ vẫn quyết định kết quả chính thức.",
        ),
        t(
          "Trace both ordinary and exception paths. Record where staff correct data outside the system, how totals are reconciled, and which rules must survive the change. Before a pilot, define its comparison cohort, criteria for stopping or proceeding, and how discrepancies will be investigated.",
          "Theo dõi cả luồng thông thường và ngoại lệ. Ghi nơi nhân viên sửa dữ liệu ngoài hệ thống, cách đối chiếu tổng và quy tắc nào phải giữ khi thay đổi. Trước thí điểm, nêu nhóm so sánh, điều kiện dừng hoặc tiếp tục, và cách điều tra chênh lệch.",
        ),
        t(
          "A pass on routine cases does not show that old exceptions are handled correctly. A shadow pilot also cannot demonstrate how teams behave once the new system is the only authoritative one. Report untested conditions and plan the handoff separately.",
          "Đạt trên hồ sơ thông thường chưa cho thấy ngoại lệ cũ được xử lý đúng. Thí điểm song song cũng chưa cho biết các nhóm sẽ làm gì khi hệ thống mới là nguồn chính thức duy nhất. Hãy nêu điều chưa thử và lập kế hoạch bàn giao riêng.",
        ),
      ),
    ],
    [
      [
        t(
          "Which claim can a paper prototype support more directly: clarity of step order or production response time?",
          "Nguyên mẫu giấy giúp kết luận trực tiếp hơn về thứ tự thao tác hay thời gian phản hồi của hệ thống thật?",
        ),
        t(
          "Step order, if the participant encounters realistic tasks. Response time depends on the working implementation and load.",
          "Thứ tự thao tác, nếu người tham gia thực hiện tác vụ sát thực tế. Thời gian phản hồi phụ thuộc hệ thống chạy thật và tải sử dụng.",
        ),
      ],
      [
        t(
          "Why record assistance even when every participant finishes?",
          "Vì sao cần ghi phần trợ giúp dù ai cũng hoàn tất?",
        ),
        t(
          "Assistance can hide confusing instructions or controls. Separate assisted from independent completion before interpreting the result.",
          "Trợ giúp có thể che mất chỉ dẫn hoặc nút điều khiển khó hiểu. Tách hoàn tất có trợ giúp với hoàn tất độc lập trước khi diễn giải.",
        ),
      ],
      [
        t(
          "An undocumented spreadsheet repairs duplicate records. What should the replacement analysis capture?",
          "Một bảng tính không có trong tài liệu dùng để xử lý hồ sơ trùng. Khi phân tích thay hệ thống cần ghi gì?",
        ),
        t(
          "Record who uses it, how duplicates are identified and corrected, and whether the new design preserves or deliberately replaces that control.",
          "Ghi ai dùng, cách nhận diện và chỉnh hồ sơ trùng, rồi xác định thiết kế mới giữ hay chủ ý thay biện pháp đó.",
        ),
      ],
      [
        t(
          "Why keep the existing process authoritative during a shadow pilot?",
          "Vì sao quy trình cũ vẫn quyết định kết quả chính thức khi thí điểm song song?",
        ),
        t(
          "It makes discrepancies visible without committing unverified decisions. Agree on criteria before treating the new result as authoritative.",
          "Nhờ vậy có thể thấy chênh lệch mà chưa đưa quyết định chưa kiểm chứng vào vận hành. Cần thống nhất tiêu chí trước khi lấy kết quả mới làm chính thức.",
        ),
      ],
    ],
  ),
  section(
    "validation",
    t(
      "Requirements models, verification and validation",
      "Mô hình yêu cầu, kiểm tra chất lượng và xác nhận phù hợp",
    ),
    t(
      "BCS Chapter 11 teaches functional and data models and how to cross-check them. Chapter 12 validates and manages the requirements; Chapter 13 places the evidence in delivery. Learn the distinctions before selecting release tests.",
      "Chương 11 của BCS dạy mô hình chức năng, mô hình dữ liệu và cách đối chiếu chúng. Chương 12 xác nhận và quản lý yêu cầu; chương 13 đặt bằng chứng vào quá trình triển khai. Nắm các phân biệt này trước khi chọn bài kiểm thử để nghiệm thu.",
    ),
    [
      concept(
        "models-and-testable-rules",
        t(
          "Cross-check functional, data, and decision models",
          "Đối chiếu mô hình chức năng, dữ liệu và quy tắc quyết định",
        ),
        [
          11,
          "Modelling functional requirements, modelling data requirements, and cross-checking models",
          t(
            "Check how different models describe the same requirement or event.",
            "Kiểm tra cách các mô hình khác nhau mô tả cùng một yêu cầu hoặc sự kiện.",
          ),
        ],
        [
          46,
          "Specify and Model Requirements and Designs",
          t(
            "Look for the relationship between information gathered, the model, and the decision it supports.",
            "Xem mối liên hệ giữa thông tin đã thu thập, mô hình và quyết định cần hỗ trợ.",
          ),
        ],
        t(
          "A functional model describes behavior: who triggers it, under what conditions and with what outcome. A data model describes entities, relationships and constraints. A decision model makes the inputs and rules for an outcome explicit. They describe different views of the same proposed change.",
          "Mô hình chức năng mô tả hành vi: ai kích hoạt, trong điều kiện nào và kết quả gì. Mô hình dữ liệu mô tả thực thể, quan hệ và ràng buộc. Mô hình quyết định nêu rõ đầu vào và quy tắc dẫn đến kết quả. Đây là các góc nhìn khác nhau về cùng một thay đổi.",
        ),
        t(
          "Compare names, event timing and states across the views. For each condition in a rule, check that the data is available when needed and that the outcome appears in the workflow. Include boundaries, exceptions and a test for each distinct decision where possible.",
          "Đối chiếu tên gọi, thời điểm sự kiện và trạng thái giữa các góc nhìn. Với mỗi điều kiện trong quy tắc, kiểm dữ liệu có sẵn đúng lúc và kết quả có xuất hiện trong luồng xử lý không. Xét điểm biên, ngoại lệ và bài kiểm thử riêng cho từng kết quả quyết định khi có thể.",
        ),
        t(
          "Internal consistency is not enough: the models could agree with each other but describe a rule the organization does not need. Label unresolved assumptions and keep model versions linked to the associated requirement and tests.",
          "Nhất quán nội bộ chưa đủ: các mô hình có thể khớp nhau nhưng mô tả quy tắc mà tổ chức không cần. Ghi giả định chưa giải quyết và nối phiên bản mô hình với yêu cầu, bài kiểm thử tương ứng.",
        ),
      ),
      concept(
        "verification-validation-and-release",
        t(
          "Verification, validation, and acceptance evidence",
          "Kiểm tra chất lượng, xác nhận phù hợp và bằng chứng nghiệm thu",
        ),
        [
          12,
          "Requirements validation",
          t(
            "Separate reviewing an artifact from confirming that a proposed requirement supports the intended outcome.",
            "Phân biệt rà soát tài liệu với xác nhận yêu cầu dự kiến hỗ trợ kết quả cần đạt.",
          ),
        ],
        [
          47,
          "Verify and Validate Requirements (PDF pages 47–48)",
          t(
            "Compare the outputs of the two tasks before deciding how to test implementation.",
            "So sánh đầu ra của hai nhiệm vụ trước khi quyết định cách kiểm thử triển khai; đọc tiếp trang PDF 48.",
          ),
        ],
        t(
          "Verification checks the quality of a requirement or design: clarity, consistency and suitability for use. Validation checks that it addresses the stakeholder need and expected value. Acceptance testing checks the delivered behavior against agreed criteria. Post-release evaluation asks whether the actual outcome improved.",
          "Kiểm tra chất lượng xét yêu cầu hoặc thiết kế có rõ, nhất quán và dùng được không. Xác nhận phù hợp xét nó có đáp ứng nhu cầu và giá trị mong đợi không. Kiểm thử nghiệm thu đối chiếu hành vi đã triển khai với tiêu chí thống nhất. Đánh giá sau triển khai hỏi kết quả thực tế có cải thiện không.",
        ),
        t(
          "Use review criteria for the artifact, stakeholder agreement and business evidence for the need, and observed test results for the implementation. Keep each result linked to the exact requirement version and tested conditions. The evidence needed for a release decision depends on the risks, including conditions not covered by the tests.",
          "Dùng tiêu chí rà soát cho tài liệu, ý kiến thống nhất và căn cứ nghiệp vụ cho nhu cầu, còn triển khai thì dùng kết quả quan sát được khi kiểm thử. Nối mỗi kết quả với đúng phiên bản yêu cầu và điều kiện thử. Căn cứ để quyết định phát hành phụ thuộc rủi ro, kể cả điều kiện chưa được thử.",
        ),
        t(
          "A clear requirement can solve the wrong problem. A passing test can implement that requirement perfectly without producing business value. Conversely, a plausible need does not excuse an ambiguous requirement. Track these as separate findings instead of collapsing them to a single pass label.",
          "Một yêu cầu rõ ràng vẫn có thể giải sai vấn đề. Bài kiểm thử đạt có thể xác nhận triển khai đúng yêu cầu đó mà chưa tạo giá trị nghiệp vụ. Ngược lại, nhu cầu hợp lý không làm yêu cầu mơ hồ trở nên chấp nhận được. Ghi đây là các phát hiện riêng, không gộp vào một nhãn đạt.",
        ),
      ),
    ],
    [
      [
        t(
          "A rule uses a field that is entered only after approval. What does the cross-check reveal?",
          "Quy tắc cần trường dữ liệu chỉ được nhập sau khi duyệt. Đối chiếu mô hình cho thấy gì?",
        ),
        t(
          "The decision depends on information not available at the time it is made. Change data timing, revise the rule, or route the case for an explicit review.",
          "Quyết định phụ thuộc dữ liệu chưa có vào lúc cần. Phải đổi thời điểm có dữ liệu, sửa quy tắc hoặc chuyển trường hợp đó sang bước rà soát rõ ràng.",
        ),
      ],
      [
        t(
          "A test passes the normal route but covers no exception. What is verified about exception handling?",
          "Bài kiểm thử đạt ở luồng thông thường nhưng không có ngoại lệ. Có thể xác nhận gì về xử lý ngoại lệ?",
        ),
        t(
          "Nothing directly. Add a test with the relevant trigger, state and expected exception response.",
          "Chưa xác nhận trực tiếp được gì. Thêm bài kiểm thử với điều kiện kích hoạt, trạng thái và phản hồi ngoại lệ dự kiến.",
        ),
      ],
      [
        t(
          "A requirement is precise and testable but not useful to its intended stakeholder. Which check can pass and which should fail?",
          "Yêu cầu rõ và kiểm thử được nhưng không có ích với bên cần phục vụ. Kiểm tra nào có thể đạt và kiểm tra nào không nên đạt?",
        ),
        t(
          "Verification can pass on quality; validation should fail if the requirement does not serve the need or deliver the expected value.",
          "Kiểm tra chất lượng có thể đạt; xác nhận phù hợp không đạt nếu yêu cầu không giải quyết nhu cầu hoặc không đem lại giá trị mong đợi.",
        ),
      ],
      [
        t(
          "Does passing an acceptance test prove sustained post-release improvements?",
          "Kiểm thử nghiệm thu đạt có chứng minh kết quả được cải thiện bền vững sau triển khai không?",
        ),
        t(
          "No. Acceptance shows tested behavior under stated conditions. Measure the relevant operational outcome over time against a credible baseline.",
          "Không. Nghiệm thu cho biết hành vi trong điều kiện đã thử. Cần đo kết quả vận hành theo thời gian và so với mốc đáng tin cậy.",
        ),
      ],
    ],
  ),
] as const;
