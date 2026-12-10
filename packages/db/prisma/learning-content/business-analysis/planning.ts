import { baIntroduction, baLesson, reading, t } from "./model";
import { planningPeople } from "./planning-people";
import { planningEstimates } from "./planning-estimates";
import { planningWorkshop } from "./planning-workshop";
import { planningCapacity } from "./planning-capacity";
import { planningDecisions } from "./planning-decisions";
import { planningHandover } from "./planning-handover";

export const businessPlanning = {
  key: "planning",
  title: t("Planning requirements work", "Lập kế hoạch phân tích yêu cầu"),
  lessons: [
    baIntroduction(
      t(
        "What work must happen before a requirements decision?",
        "Cần làm gì trước khi chốt yêu cầu?",
      ),
      [
        t(
          "Separate analysis work packages from proposed software features.",
          "Tách nhóm việc phân tích khỏi các chức năng phần mềm dự kiến.",
        ),
        t(
          "Schedule evidence, decisions and specialist availability.",
          "Xếp lịch thu bằng chứng, ra quyết định và huy động người có chuyên môn.",
        ),
        t(
          "Choose delivery checkpoints that suit the project lifecycle.",
          "Chọn mốc kiểm phù hợp với cách triển khai.",
        ),
        t(
          "Replan when a specialist, an approval slot, or an evidence source becomes unavailable.",
          "Xếp lại kế hoạch khi thiếu người có chuyên môn, lịch duyệt hoặc nguồn bằng chứng.",
        ),
      ],
      t(
        "River Campus has funding to investigate the new service, but Finance can only review draft rules twice before term starts. Intake managers can arrange observation sessions, not authorize policy changes.",
        "Cơ sở River đã có kinh phí tìm hiểu cách làm mới, nhưng tài chính chỉ bố trí được hai buổi xem dự thảo quy tắc trước học kỳ. Quản lý tiếp nhận có thể sắp lịch quan sát, không có quyền đổi chính sách.",
      ),
      t(
        "Prepare a plan that makes responsibilities, evidence checkpoints, estimated effort and decision dates visible before promising delivery.",
        "Lập kế hoạch trong đó nhìn rõ ai làm gì, mốc nào cần bằng chứng, dự tính mất bao nhiêu công và khi nào được chốt quyết định.",
      ),
    ),
    baLesson({
      key: "decompose-analysis-work-by-verifiable-output",
      title: t(
        "Break requirements work into packages with outputs",
        "Chia việc phân tích yêu cầu theo kết quả bàn giao",
      ),
      minutes: 24,
      concept: t(
        "A work package in an analysis plan is a manageable unit of effort tied to a deliverable or decision. A product feature describes what the eventual solution might do; it is not a plan for finding or testing the underlying requirement. Break down work until owners can estimate it and a reviewer can see whether it is done.",
        "Gói việc trong kế hoạch phân tích là phần việc có thể giao và ước lượng, gắn với sản phẩm bàn giao hoặc quyết định. Chức năng sản phẩm mô tả giải pháp sau này có thể làm gì, chưa phải kế hoạch tìm và kiểm yêu cầu đằng sau. Chia đến khi người làm ước được công và người kiểm biết dựa vào đâu để xác nhận đã xong.",
      ),
      method: t(
        "Start with the decision and decompose the evidence backwards. For each package identify output, acceptance, owner and prerequisite. Use task verbs that describe analyst work. Stop dividing when smaller items would not improve estimating or coordination.",
        "Bắt đầu từ quyết định cần ra rồi lần ngược xem cần bằng chứng nào. Mỗi gói việc ghi đầu ra, tiêu chí chấp nhận, người làm và việc phải có trước. Dùng động từ mô tả việc phân tích. Không cần chia nhỏ hơn nếu không giúp ước lượng hoặc phối hợp tốt hơn.",
      ),
      worked: t(
        "Instead of planning ‘build an automated reminder’, name three outputs: (1) a sampled catalog of actual notice and reply events; (2) a draft decision table identifying who should receive which reminder; (3) a testable requirement set reviewed by the person who can approve notification rules. Package two depends on the event sample; package three needs both the table and a confirmed reviewer slot. No package assumes automation is the final design.",
        "Thay vì ghi ‘làm nhắc tự động’, đặt ba đầu ra: (1) sổ mẫu các lượt thông báo và phản hồi thực tế; (2) bảng quyết định dự thảo chỉ ra ai cần nhận nhắc gì; (3) bộ yêu cầu kiểm được, đã được người có quyền duyệt quy tắc thông báo xem xét. Gói hai cần mẫu sự kiện. Gói ba cần cả bảng lẫn lịch xem đã chốt. Chưa gói nào giả định phải tự động hóa.",
      ),
      variation: t(
        "When the final solution must integrate with a supplier, add an interface-evidence package with a real sample and acceptance criteria. Do not hide the outside dependency inside a generic ‘finish analysis’ task.",
        "Nếu giải pháp cuối cần kết nối với nhà cung cấp, thêm gói bằng chứng về giao diện gồm bản mẫu thật và tiêu chí đạt. Đừng giấu phụ thuộc bên ngoài trong việc chung chung ‘hoàn tất phân tích’.",
      ),
      practice: [
        t(
          "A sponsor says ‘deliver an approvals dashboard’. Propose two analysis work packages and one observable acceptance condition.",
          "Người bảo trợ nói ‘làm bảng theo dõi duyệt’. Đề nghị hai gói việc phân tích và một tiêu chí có thể kiểm.",
        ),
        t(
          "Map existing approval events and review exceptions with frontline reviewers; then draft what data and status the dashboard would have to show. Accept the mapping when a reviewer can trace sample approval and rejection events to the correct claim IDs without relying on guesses.",
          "Lập bản ghi các sự kiện duyệt hiện có và đối chiếu ngoại lệ với người trực tiếp xét; sau đó viết yêu cầu dữ liệu và trạng thái cần hiển thị. Chấp nhận bản mô tả khi người xét ghép được cả mẫu duyệt và từ chối vào đúng mã hồ sơ mà không cần đoán.",
        ),
      ],
      check: [
        t(
          "Which belongs as an analysis work package?",
          "Việc nào nên ghi thành một gói phân tích?",
        ),
        t(
          "Reconcile three exception scenarios and get the rule table reviewed.",
          "Đối chiếu ba ngoại lệ và tổ chức xem xét bảng quy tắc.",
        ),
        t("Make a modern home page.", "Làm trang chủ hiện đại."),
        t(
          "Use a particular supplier because the sponsor mentioned it.",
          "Dùng một nhà cung cấp chỉ vì người bảo trợ có nhắc.",
        ),
      ],
    }),
    baLesson({
      key: "plan-evidence-checkpoints-around-delivery-style",
      title: t(
        "Choose when to review requirements in linear and iterative delivery",
        "Chọn mốc xem yêu cầu khi triển khai tuần tự hoặc lặp",
      ),
      minutes: 27,
      concept: t(
        "In linear delivery, major work phases generally follow one another and a requirements baseline can feed formal design approval. Incremental delivery releases useful parts over time. Iterative work refines understanding and a solution through review cycles; a cycle does not necessarily release anything. Any approach still needs authority for mandatory controls and evidence that the solution meets them.",
        "Triển khai tuần tự thường đi qua các giai đoạn lớn theo thứ tự; bộ yêu cầu đã chốt có thể làm đầu vào duyệt thiết kế. Triển khai tăng dần bàn giao từng phần dùng được. Làm theo vòng lặp dùng nhiều lần phản hồi để hiểu rõ và sửa giải pháp; một vòng chưa chắc đã bàn giao. Cách nào cũng phải có người phê duyệt điều kiện bắt buộc và bằng chứng đáp ứng.",
      ),
      method: t(
        "Ask which decisions have long lead times, which can be reversed after a small trial and who can change what. Put fixed controls and interface commitments at explicit gates. For uncertain design details, put a small review with a usable artifact before the next commitment. Maintain the source and version as requirements change.",
        "Hỏi quyết định nào phải chờ lâu, quyết định nào có thể đổi sau khi thử nhỏ và ai được quyền đổi nội dung gì. Đặt mốc riêng cho điều kiện cố định và cam kết kết nối. Với chi tiết thiết kế chưa chắc, xem một bản thử dùng được trước khi cam kết thêm. Khi sửa yêu cầu, giữ nguồn và phiên bản.",
      ),
      reading: reading(
        "BCS Foundation syllabus, §13.1: Delivery lifecycles",
        "https://www.bcs.org/media/e3fllbw3/ba-foundation-syllabus.pdf#page=35",
        t(
          "Compare the lifecycle descriptions to Paul et al., ch. 13, Delivery lifecycles. Name what actually changes between the reviews below.",
          "Đọc đối chiếu với mục Delivery lifecycles, chương 13 của Paul và cộng sự. Chỉ ra nội dung nào thật sự đổi giữa các lần xem bên dưới.",
        ),
      ),
      worked: t(
        "The bank's interface contract must be agreed six weeks before opening. Give it an early approval gate with sample references and a reliable owner. The explanation shown after uploading proof is uncertain and can be refined through two reviews with fictional users. The first round changes the wording; the second tests a different layout. Neither round changes approved evidence retention or commits to a bank connection. Release only the increment that Operations can support.",
        "Hợp đồng kết nối với ngân hàng phải chốt trước mở dịch vụ sáu tuần. Đặt mốc duyệt sớm, có mẫu tham chiếu và người phụ trách. Phần giải thích sau khi tải chứng từ còn chưa rõ: có thể thử hai vòng với người dùng giả định. Vòng đầu sửa câu chữ, vòng hai kiểm cách bố trí khác. Hai vòng không tự đổi việc giữ chứng từ đã duyệt hay cam kết kết nối ngân hàng. Chỉ bàn giao phần vận hành có thể đảm nhận.",
      ),
      variation: t(
        "An iterative team can set a firm control baseline early while refining workflow details later. ‘Iterative’ is not permission to leave authority or acceptance criteria undefined.",
        "Nhóm làm lặp vẫn có thể chốt điều kiện kiểm từ đầu, rồi sửa chi tiết thao tác sau. Làm lặp không có nghĩa để trống người có quyền hoặc tiêu chí chấp nhận.",
      ),
      practice: [
        t(
          "A prototype's screen layout is easy to change, but a third-party field definition requires signed agreement. Put each decision at the appropriate checkpoint.",
          "Bố cục mẫu dễ sửa, nhưng định nghĩa trường dữ liệu của đối tác cần có chữ ký thống nhất. Đặt từng quyết định vào mốc phù hợp.",
        ),
        t(
          "Set an explicit sign-off date for the third-party field before integration. Use short review sessions with accessible examples for screen layout; approve the version tested before release.",
          "Đặt hạn ký riêng cho trường của đối tác trước khi kết nối. Cho xem nhanh vài phiên bản bố cục với ví dụ dễ tiếp cận; xác nhận đúng bản đã thử trước khi đưa vào dùng.",
        ),
      ],
      check: [
        t(
          "An iterative cycle changed a label but produced no release. Which description fits?",
          "Một vòng lặp sửa nhãn nhưng không bàn giao bản nào. Cách mô tả nào đúng?",
        ),
        t(
          "Iteration occurred; it need not create a delivered increment.",
          "Đã có một vòng điều chỉnh, không nhất thiết có phần bàn giao.",
        ),
        t(
          "A release happened by definition.",
          "Định nghĩa nói đã có phát hành.",
        ),
        t(
          "No requirements evidence was produced.",
          "Không thể có thêm bằng chứng về yêu cầu.",
        ),
      ],
    }),
    ...planningPeople,
    ...planningEstimates,
    ...planningCapacity,
    ...planningDecisions,
    ...planningHandover,
    ...planningWorkshop,
  ],
} as const;
