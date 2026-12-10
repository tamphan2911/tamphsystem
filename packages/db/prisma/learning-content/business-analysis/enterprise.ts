import { baIntroduction, baLesson, chapter, t } from "./model";
import { enterpriseWorkshop } from "./enterprise-workshop";
import { enterpriseFlow } from "./enterprise-flow";
import { enterpriseDesign, enterpriseRehearsal } from "./enterprise-change";
import { enterpriseEvidence } from "./enterprise-evidence";
import { enterpriseCapacity } from "./enterprise-capacity";
import { enterpriseRework } from "./enterprise-rework";

export const businessEnterprise = {
  key: "enterprise",
  title: t(
    "Current operations and the target state",
    "Vận hành hiện tại và trạng thái cần đạt",
  ),
  lessons: [
    baIntroduction(
      t(
        "Where does a reimbursement get stuck?",
        "Hồ sơ hoàn tiền bị vướng ở đâu?",
      ),
      [
        t(
          "Map capabilities separately from processes and systems.",
          "Tách năng lực nghiệp vụ khỏi quy trình và hệ thống.",
        ),
        t(
          "Set boundaries around a service and its dependencies.",
          "Đặt ranh giới dịch vụ và xác định phần phụ thuộc.",
        ),
        t(
          "Compare the current state and the target before prescribing a tool.",
          "So hiện trạng với điều cần đạt trước khi chọn công cụ.",
        ),
        t(
          "Read queue and handoff evidence; check whether local improvements help the whole process.",
          "Đọc số liệu hàng chờ và bàn giao; kiểm tra cải thiện một bước có ích cho cả quy trình không.",
        ),
        t(
          "Model workflow decisions and test exceptions before recommending adoption.",
          "Vẽ các nhánh quyết định và thử ngoại lệ trước khi đề xuất áp dụng.",
        ),
      ],
      t(
        "River Campus has separate records for intake, review and payment. Finance is asked to upgrade the intake form even though the delays may arise at another boundary.",
        "Ở cơ sở River, quầy, nhóm xét duyệt và nhóm chi tiền dùng sổ riêng. Tài chính được đề nghị sửa mẫu tiếp nhận, dù nguyên nhân chậm có thể nằm ở bước bàn giao khác.",
      ),
      t(
        "Identify the current capability gap, draw a defensible scope, and select measurements that can confirm or refute the proposed target state.",
        "Xác định năng lực còn thiếu, vẽ phạm vi có căn cứ và chọn số đo có thể xác nhận hoặc bác bỏ trạng thái mục tiêu.",
      ),
    ),
    baLesson({
      key: "name-capabilities-before-drawing-the-flow",
      title: t(
        "Separate a business capability from a workflow or tool",
        "Phân biệt năng lực nghiệp vụ với quy trình và công cụ",
      ),
      minutes: 25,
      concept: t(
        "A capability describes what the organization can do. A process describes how work proceeds and in what order. A role identifies who contributes; a system supplies part of the means. Capability maps help connect goals to investments without making a particular sequence or vendor permanent. They do not tell you where cases are waiting; use a process view for that.",
        "Năng lực nghiệp vụ nói đơn vị có thể làm được việc gì. Quy trình mô tả công việc diễn ra thế nào và theo thứ tự nào. Vai trò cho biết ai tham gia; hệ thống là một phần phương tiện. Bản đồ năng lực giúp gắn mục tiêu với đầu tư mà không cố định một quy trình hay nhà cung cấp. Muốn biết hồ sơ đang chờ ở đâu, cần xem quy trình.",
      ),
      method: t(
        "Name capabilities by their business purpose. For each, identify the minimum information, skills and authority required. Compare two workflows against the same capability instead of marking an unused system feature as a gap.",
        "Đặt tên năng lực theo việc cần làm. Với mỗi năng lực, ghi dữ liệu, kỹ năng và thẩm quyền tối thiểu. Khi so hai quy trình, dùng cùng mục đích nghiệp vụ; đừng coi một tính năng ít dùng là bằng chứng thiếu năng lực.",
      ),
      reading: chapter(
        7,
        "The enterprise level; The business process hierarchy",
        t(
          "Compare the enterprise view with an actor-task model. Which one tells you about handoffs?",
          "So góc nhìn toàn đơn vị với mô hình người thực hiện–công việc. Mô hình nào cho thấy bước bàn giao?",
        ),
        [
          42,
          "Analyze Current State",
          t(
            "Find the current capabilities and dependencies an analyst needs to describe before recommending a change.",
            "Tìm năng lực và phụ thuộc hiện có mà người phân tích cần mô tả trước khi đề xuất thay đổi.",
          ),
        ],
      ),
      worked: t(
        "‘Verify reimbursement eligibility’ is a capability. Intake may collect paper and a reviewer may verify it later, or intake may capture required fields in a shared register. Both enable verification if the reviewer can compare the same supporting records with the same rule. ‘Upload a photo’ is one step, not a capability. If neither path can reliably see the approval reference, both have an information gap.",
        "“Kiểm tra hồ sơ có đủ điều kiện hoàn tiền” là một năng lực. Quầy có thể nhận giấy để nhóm sau kiểm tra, hoặc ghi các trường bắt buộc vào sổ chung. Cả hai đều giúp kiểm tra nếu người xét đối chiếu được cùng loại chứng từ theo cùng quy định. “Tải ảnh lên” là một thao tác, không phải năng lực. Nếu cả hai cách đều không xem được mã phê duyệt đáng tin, cả hai cùng thiếu thông tin.",
      ),
      variation: t(
        "A new system can upload photos but nobody is authorized to verify exceptions. The capability is still incomplete. Buy or configure technology only after identifying which part of the work lacks information, people, process or authority.",
        "Hệ thống mới tải được ảnh, nhưng không ai được giao quyền kiểm tra ngoại lệ. Năng lực vẫn chưa đủ. Chỉ chọn hoặc cấu hình công cụ sau khi biết đang thiếu thông tin, người, quy trình hay thẩm quyền.",
      ),
      practice: [
        t(
          "Classify ‘confirm whether a payment was issued’, ‘match the ID in the payment list after signing approval’, and ‘a spreadsheet with protected cells’. Which statement could stay valid after changing the system?",
          "Phân loại “xác nhận đã phát lệnh chi chưa”, “khớp mã trong danh sách chi sau khi ký duyệt” và “bảng tính có ô được bảo vệ”. Nội dung nào có thể giữ nguyên khi thay hệ thống?",
        ),
        t(
          "They are capability, process step, and tool, respectively. The capability can remain even if the step or tool changes.",
          "Lần lượt là năng lực, bước quy trình và công cụ. Năng lực có thể giữ nguyên dù đổi thao tác hoặc công cụ.",
        ),
      ],
      check: [
        t(
          "Which is a capability rather than a proposed tool?",
          "Mục nào là năng lực chứ không phải công cụ đề xuất?",
        ),
        t(
          "Confirm the eligibility of a reimbursement claim.",
          "Xác nhận hồ sơ có đủ điều kiện hoàn tiền hay không.",
        ),
        t(
          "Deploy an image-recognition service.",
          "Triển khai dịch vụ nhận dạng ảnh.",
        ),
        t(
          "Replace every register with a specific product.",
          "Thay các sổ bằng một sản phẩm chỉ định.",
        ),
      ],
    }),
    baLesson({
      key: "draw-a-boundary-that-keeps-dependent-events-visible",
      title: t(
        "Set the project boundary without hiding external dependencies",
        "Đặt ranh giới dự án mà vẫn thấy việc phụ thuộc bên ngoài",
      ),
      minutes: 26,
      concept: t(
        "Scope names what the change can affect and what remains outside. An external dependency may determine the result even if you cannot change it. A context map shows the system or service boundary and the inputs and outputs crossing it. A map with no boundary can overpromise; one with no external flows can conceal the main delay.",
        "Phạm vi cho biết phần nào được thay đổi và phần nào để ngoài. Một việc bên ngoài vẫn có thể quyết định kết quả dù nhóm dự án không sửa được. Sơ đồ bối cảnh vẽ ranh giới dịch vụ và dữ liệu đi qua ranh giới đó. Không ghi ranh giới dễ hứa quá mức; không ghi luồng bên ngoài có thể che chỗ chậm chính.",
      ),
      method: t(
        "Write the start and end events and name each external party with an exchanged item and owner. Label actions the project can change separately from actions it can only observe. Make explicit what happens when a required external input is missing or late.",
        "Ghi sự kiện bắt đầu và kết thúc. Với mỗi bên ngoài, ghi thông tin trao đổi và đầu mối. Phân biệt việc dự án có thể sửa với việc chỉ theo dõi. Nêu rõ xử lý thế nào nếu đầu vào bên ngoài thiếu hoặc chậm.",
      ),
      worked: t(
        "The pilot starts when intake receives a packet and ends when a claimant can verify its receipt. It changes intake logging and notice delivery. Supplier receipt creation and bank payment are outside scope. Supplier evidence is still an input to complete review. If it is missing, the acknowledgment must say 'received, evidence pending'; it must not promise approval or payment.",
        "Thử nghiệm bắt đầu khi quầy nhận hồ sơ, kết thúc khi người nộp có thể xác nhận quầy đã nhận. Thử nghiệm đổi việc vào sổ và gửi thông báo, không đổi cách bên bán lập hóa đơn hoặc ngân hàng chuyển tiền. Chứng từ bên bán vẫn là đầu vào để xét đầy đủ. Nếu đang thiếu, thông báo phải nói “đã nhận, đang chờ chứng từ”, không hứa sẽ được duyệt hay trả.",
      ),
      variation: t(
        "If the decision expands to measuring time until payment reaches the claimant, the bank confirmation becomes an outcome event and a needed data dependency. It does not automatically become part of the solution's authority.",
        "Nếu mở rộng phép đo đến lúc tiền vào tài khoản, xác nhận ngân hàng trở thành mốc kết quả và nguồn dữ liệu cần có. Việc đó không tự trao cho dự án quyền thay đổi hệ thống của ngân hàng.",
      ),
      practice: [
        t(
          "A student travel claim depends on a faculty approval maintained in another system. Your project can change reminder wording but cannot edit approvals. Name a boundary, exchanged item, and exception.",
          "Hồ sơ công tác của sinh viên cần xác nhận khoa lưu ở hệ thống khác. Dự án chỉ đổi được nội dung nhắc, không sửa được phê duyệt. Nêu ranh giới, dữ liệu trao đổi và ngoại lệ.",
        ),
        t(
          "Keep reminders and status in scope. Bring in the approval reference and timestamp from the faculty system. If the source is unavailable, report 'approval not verified' and route the person to the identified owner; do not label the claim rejected.",
          "Giữ thông báo nhắc và trạng thái trong phạm vi. Nhận mã và giờ phê duyệt từ hệ thống của khoa. Khi nguồn không truy cập được, ghi “chưa xác minh phê duyệt” và chuyển đến đầu mối đã xác định; không tự ghi bị từ chối.",
        ),
      ],
      check: [
        t(
          "The payment service is outside a receipt pilot. Which documentation is appropriate?",
          "Dịch vụ chi tiền ngoài phạm vi thử tiếp nhận. Nên ghi thế nào?",
        ),
        t(
          "Record the external interface and make clear the pilot does not change payment execution.",
          "Ghi luồng liên hệ với bên chi tiền và nói rõ thử nghiệm không đổi việc chi.",
        ),
        t(
          "Remove all mention of payment dependencies.",
          "Bỏ mọi chỗ nhắc đến phụ thuộc chi tiền.",
        ),
        t(
          "Treat receipt confirmation as proof of payment.",
          "Coi xác nhận nhận hồ sơ là bằng chứng đã chi.",
        ),
      ],
    }),
    baLesson({
      key: "compare-current-and-target-states-at-the-same-grain",
      title: t(
        "Define a target state and size its gap against the current one",
        "Xác định điều cần đạt và đo chênh lệch với hiện trạng",
      ),
      minutes: 29,
      concept: t(
        "The current state is how work and outcomes are observed now, not merely how procedures say they should work. The target state describes the minimum conditions required after a change. A gap compares the two on the same measure. Gap size helps prioritize investigation but does not imply a responsible tool or a causal diagnosis.",
        "Hiện trạng là công việc và kết quả quan sát được, không chỉ là điều viết trong quy trình. Trạng thái mục tiêu mô tả điều kiện tối thiểu cần đạt sau khi thay đổi. Khoảng cách là chênh lệch khi đo hai trạng thái theo cùng chuẩn. Khoảng cách giúp chọn việc cần tìm hiểu trước, chưa chỉ ra công cụ hay nguyên nhân.",
      ),
      method: t(
        "Use one row per case and the same eligible population and deadline for both states. Write the minimum target as an observable threshold. For each gap, name missing information, capability, work practice or authorization; list competing explanations.",
        "Dùng mỗi hồ sơ một dòng và cùng phạm vi, cùng hạn đo cho cả hai trạng thái. Viết mục tiêu tối thiểu thành ngưỡng quan sát được. Với mỗi chênh lệch, xem đang thiếu dữ liệu, năng lực, cách làm hay thẩm quyền; ghi những cách giải thích khác nhau.",
      ),
      reading: chapter(
        8,
        "The gap analysis process; Use of POPIT in gap analysis",
        t(
          "Compare gaps in information, process, people and organization. Which could persist after a tool upgrade?",
          "So khoảng cách về thông tin, quy trình, con người và tổ chức. Khoảng cách nào có thể còn sau khi nâng cấp công cụ?",
        ),
        [
          43,
          "Define Future State",
          t(
            "Find the role of measurable objectives in showing whether the business need has been addressed.",
            "Tìm vai trò của mục tiêu đo được trong việc xác nhận nhu cầu đã được đáp ứng.",
          ),
        ],
      ),
      worked: t(
        "At one site, 54 of 80 complete packets have a verifiable notice by the end of the next working day. The target is at least 72 of the same 80 (90%). The observed rate is 67.5%, so the minimum gap is 18 notices or 22.5 percentage points for that sample size. Match the 26 cases without notices to intake logs before attributing the gap to delivery failure.",
        "Ở một cơ sở, 54 trong 80 hồ sơ đầy đủ có thông báo kiểm chứng được trước cuối ngày làm việc tiếp theo. Mục tiêu ít nhất 72 trong cùng 80 hồ sơ (90%). Thực tế là 67,5%, còn thiếu ít nhất 18 thông báo, tức 22,5 điểm phần trăm ở quy mô mẫu đó. Khớp 26 hồ sơ chưa có thông báo với sổ quầy trước khi kết luận lỗi gửi.",
      ),
      variation: t(
        "If six notices cannot be verified because events were not logged, record them as not verified. Do not label all six not sent. You can test either the notice service or the completeness of the evidence, depending on what measure the owner actually needs.",
        "Nếu sáu thông báo không kiểm được vì thiếu nhật ký, ghi là chưa xác minh, không mặc định cả sáu chưa gửi. Có thể thử chất lượng gửi hoặc mức đầy đủ của bằng chứng, tùy người phụ trách cần đo gì.",
      ),
      practice: [
        t(
          "In a matched set of 50 claims, 31 are acknowledged by the cutoff. Target is at least 80%. How many more verified acknowledgments are needed, and what does that not prove?",
          "Trong nhóm 50 hồ sơ cùng phạm vi, 31 hồ sơ có xác nhận đúng hạn. Mục tiêu ít nhất 80%. Cần thêm bao nhiêu xác nhận kiểm chứng được? Kết quả chưa chứng minh điều gì?",
        ),
        t(
          "At least 40 must qualify, so nine more are required. It does not prove which step failed or which option can fix it.",
          "Cần ít nhất 40, còn thiếu 9. Con số không chứng minh bước nào vướng hay phương án nào sẽ khắc phục.",
        ),
      ],
      check: [
        t(
          "A site has 32 timely notices out of 50; its agreed target is at least 70%. What is the gap on the same sample?",
          "Một cơ sở có 32 trong 50 xác nhận đúng hạn, mục tiêu ít nhất 70%. Còn thiếu bao nhiêu xác nhận trong cùng mẫu?",
        ),
        t("3 notices.", "3 xác nhận."),
        t("7 notices.", "7 xác nhận."),
        t("18 notices.", "18 xác nhận."),
      ],
    }),
    baLesson({
      key: "separate-touch-time-from-waiting-at-a-handoff",
      title: t(
        "Find where elapsed time differs from staff effort",
        "Tìm bước mất nhiều thời gian chờ dù công xử lý ít",
      ),
      minutes: 30,
      concept: t(
        "Touch time is time spent actively doing work. Elapsed time is the duration between defined start and end events, including queues. Reducing effort can matter without reducing the wait for the person receiving the result. For a sequential case, account for queues and rework separately; for parallel tasks, elapsed time is not the sum of their durations.",
        "Thời gian xử lý trực tiếp là lúc thực sự làm việc. Thời gian từ đầu đến cuối gồm cả lúc chờ giữa hai mốc. Tiết kiệm công chưa chắc làm người nhận kết quả chờ ít hơn. Khi bước nối tiếp nhau, ghi riêng thời gian xếp hàng và làm lại; khi hai bước song song, không cộng thẳng thời lượng để ra thời gian chờ.",
      ),
      method: t(
        "On a timeline for one claim, mark arrival, intake start/end, review start/end, and notices. Measure all minutes on the same clock. Calculate the sum of active intervals and the gaps. Check for overlapping activity and do not infer staffing demand solely from elapsed time.",
        "Trên trục thời gian của một hồ sơ, đánh dấu lúc đến, bắt đầu và xong tiếp nhận, bắt đầu và xong xét duyệt, rồi lúc gửi thông báo. Tính phút trên cùng một đồng hồ. Cộng các khoảng làm việc và tính các khoảng nghỉ giữa bước. Kiểm tra các bước chồng nhau và không suy số nhân viên cần chỉ từ thời gian đầu–cuối.",
      ),
      worked: t(
        "| Event | Clock time |\n| --- | --- |\n| Arrival and intake starts | 09:00 |\n| Intake ends | 09:06 |\n| Review starts | 10:00 |\n| Review ends and notice issued | 10:09 |\n\nElapsed time is 69 minutes: 6 minutes of intake, 54 minutes waiting, and 9 minutes of review. Touch time is 15 minutes. Cutting intake by three minutes will not necessarily move the 10:00 review if work is released in a fixed batch. Test the release rule separately.",
        "| Sự kiện | Giờ ghi nhận |\n| --- | --- |\n| Đến và bắt đầu tiếp nhận | 09:00 |\n| Tiếp nhận xong | 09:06 |\n| Bắt đầu xét duyệt | 10:00 |\n| Xét xong và gửi thông báo | 10:09 |\n\nTừ đầu đến cuối mất 69 phút: tiếp nhận 6 phút, chờ 54 phút, xét 9 phút. Thời gian xử lý trực tiếp là 15 phút. Nếu hồ sơ được chuyển theo đợt cố định, rút ba phút ở quầy chưa chắc làm bước xét bắt đầu trước 10:00. Cần kiểm tra lịch chuyển hồ sơ riêng.",
      ),
      variation: t(
        "If another employee checks duplicate claims while intake is still active, counting both people's work can be useful for staffing. But an overlapping interval is counted once when measuring case elapsed time.",
        "Nếu người khác kiểm tra hồ sơ trùng trong lúc quầy vẫn tiếp nhận, cộng công của hai người có ích khi tính nhân sự. Nhưng khoảng thời gian trùng nhau chỉ tính một lần khi đo thời gian hồ sơ chờ từ đầu đến cuối.",
      ),
      practice: [
        t(
          "Intake is 08:10–08:16, then review is 08:51–09:01. Calculate elapsed, touch and wait. Which alternative targets the wait?",
          "Tiếp nhận 08:10–08:16, xét duyệt 08:51–09:01. Tính thời gian đầu–cuối, thời gian xử lý và chờ. Phương án nào nhắm vào phần chờ?",
        ),
        t(
          "Elapsed is 51 minutes, touch is 16, wait is 35. Investigate whether earlier transfer or a different review schedule would reduce the 35-minute gap; do not assume a shorter form will do it.",
          "Đầu–cuối 51 phút, xử lý 16, chờ 35. Kiểm tra chuyển sớm hơn hoặc đổi lịch xét có giảm 35 phút đó không; đừng mặc định biểu mẫu ngắn sẽ giảm chờ.",
        ),
      ],
      check: [
        t(
          "A case waits 27 minutes between six minutes of intake and nine of review. What are elapsed and touch times?",
          "Hồ sơ chờ 27 phút giữa 6 phút tiếp nhận và 9 phút xét. Thời gian đầu–cuối và xử lý trực tiếp lần lượt là bao nhiêu?",
        ),
        t("42 minutes / 15 minutes.", "42 phút / 15 phút."),
        t("27 minutes / 15 minutes.", "27 phút / 15 phút."),
        t("42 minutes / 27 minutes.", "42 phút / 27 phút."),
      ],
    }),
    ...enterpriseFlow,
    ...enterpriseCapacity,
    ...enterpriseRework,
    ...enterpriseDesign,
    enterpriseWorkshop,
    ...enterpriseEvidence,
    enterpriseRehearsal,
  ],
} as const;
