import { p, type Concept, type TextbookSection } from "../textbook-path/model";
import { bisOpen, bookChapter } from "./model";
const introKey = "introduction";
const concepts: readonly Concept[] = [
  {
    key: "goals-and-measures",
    after: introKey,
    title: p(
      "Mission, operational objectives, and measures",
      "Sứ mệnh, mục tiêu vận hành và chỉ tiêu",
    ),
    passage: bookChapter(1, "Business Processes"),
    focus: p(
      "Notice how the process is defined by what it delivers. Full textbook access may require a subscription.",
      "Chú ý cách xác định quy trình theo kết quả nó tạo ra. Bản đầy đủ của giáo trình có thể cần tài khoản trả phí.",
    ),
    theory: [
      [
        p("Three levels of purpose", "Ba cấp độ khi xác định mục đích"),
        p(
          "A mission describes the continuing purpose of an organization. An objective states a result the organization wants to achieve. A measure specifies what data it will use to evaluate progress. A reporting deadline or a software installation can be milestones, but neither by itself tells us whether service improved.",
          "Sứ mệnh nêu lý do tổ chức tồn tại lâu dài. Mục tiêu nêu kết quả tổ chức muốn đạt. Chỉ tiêu cho biết sẽ dùng dữ liệu nào để đánh giá tiến độ. Hạn nộp báo cáo hoặc mốc cài phần mềm có thể là các mốc triển khai, nhưng chưa cho biết dịch vụ có tốt lên không.",
        ),
      ],
      [
        p("Make a measure interpretable", "Xây dựng chỉ tiêu có thể diễn giải"),
        p(
          "Name the unit, covered population, start and end events, period and benchmark. A speed measure calculated only on closed requests omits work that remains open. If the share of overdue open requests grows, a shorter average completion time for closed requests alone can give a misleading picture.",
          "Nêu đơn vị đo, nhóm được tính, thời điểm bắt đầu và kết thúc, kỳ đo và mốc so sánh. Chỉ tiêu thời gian chỉ tính các yêu cầu đã đóng sẽ bỏ sót việc còn mở. Nếu tỷ lệ hồ sơ mở quá hạn tăng, thời gian xử lý trung bình của hồ sơ đã đóng ngắn đi vẫn có thể gây hiểu lầm.",
        ),
      ],
      [
        p(
          "Purpose differs by organization",
          "Mục tiêu khác nhau tùy loại tổ chức",
        ),
        p(
          "A commercial firm, nonprofit and public service can all track cost and service quality, but they can have different success criteria. For example, a public service may prioritize meeting standards across every district, not maximizing revenue. A useful system makes trade-offs visible instead of giving every organization the same dashboard.",
          "Doanh nghiệp, tổ chức phi lợi nhuận và đơn vị dịch vụ công đều có thể theo dõi chi phí và chất lượng phục vụ, nhưng tiêu chí thành công có thể khác nhau. Chẳng hạn, đơn vị dịch vụ công có thể ưu tiên đạt chuẩn ở mọi địa bàn thay vì tối đa hóa doanh thu. Hệ thống thông tin hữu ích phải cho thấy các đánh đổi này, không áp một bảng chỉ tiêu cho mọi tổ chức.",
        ),
      ],
    ],
  },
  {
    key: "functions-and-processes",
    after: introKey,
    title: p(
      "Functional departments and end-to-end processes",
      "Phòng ban theo chức năng và quy trình đầu cuối",
    ),
    passage: bookChapter(
      1,
      "The Functional Organizational Structure; Business Processes",
    ),
    focus: p(
      "Identify which parts of the example cross a departmental boundary and what information is exchanged.",
      "Chỉ ra những bước đi qua ranh giới phòng ban và thông tin được bàn giao giữa các bộ phận.",
    ),
    companion: {
      passage: bisOpen.processes,
      focus: p(
        "Use the process illustration to trace the handoff from sales to fulfillment.",
        "Dùng sơ đồ quy trình để theo dõi bước bàn giao từ bán hàng sang thực hiện đơn.",
      ),
    },
    theory: [
      [
        p(
          "Structure and process answer different questions",
          "Cơ cấu và quy trình trả lời hai câu hỏi khác nhau",
        ),
        p(
          "A functional structure groups staff by specialized work, such as sales, procurement, warehouse operations or accounting. It clarifies line responsibility and skill ownership. A process instead follows how work travels from a triggering event to a result, often through several functions. The two views describe the same organization from different angles.",
          "Cơ cấu theo chức năng chia nhân sự theo chuyên môn, chẳng hạn bán hàng, mua hàng, kho và kế toán. Nó làm rõ trách nhiệm quản lý và bộ phận nào có chuyên môn nào. Quy trình thì theo dõi công việc từ sự kiện khởi đầu tới kết quả, thường đi qua nhiều bộ phận. Hai cách nhìn mô tả cùng một tổ chức từ hai góc độ khác nhau.",
        ),
      ],
      [
        p(
          "Inputs, transformations, and outputs",
          "Đầu vào, bước xử lý và đầu ra",
        ),
        p(
          "A process begins when a trigger creates a defined piece of work. It receives inputs such as a request, validated records or materials, transforms them through activities and decisions, and produces an output for someone. The boundary should say what is inside and when work ends. Receiving an order and receiving payment are different end points.",
          "Quy trình bắt đầu khi một sự kiện làm phát sinh công việc xác định. Quy trình nhận đầu vào như yêu cầu, hồ sơ hợp lệ hoặc vật tư, xử lý qua các hoạt động và quyết định, rồi tạo đầu ra cho một bên sử dụng. Ranh giới phải nêu phần nào thuộc quy trình và đâu là điểm kết thúc. Nhận đơn và thu được tiền là hai mốc kết thúc khác nhau.",
        ),
      ],
      [
        p(
          "Department efficiency is not process efficiency",
          "Một phòng làm nhanh chưa chắc cả quy trình nhanh",
        ),
        p(
          "Batching may reduce setup time within one department while increasing wait time at the next handoff. A process owner tracks performance across the full boundary. Department managers still own their local decisions, capacity and controls; end-to-end ownership does not eliminate those responsibilities.",
          "Xử lý theo lô có thể giảm thời gian chuẩn bị trong một phòng nhưng làm công việc chờ lâu hơn ở bước bàn giao tiếp theo. Người phụ trách quy trình theo dõi kết quả từ đầu đến cuối. Quản lý từng phòng vẫn chịu trách nhiệm về quyết định, năng lực xử lý và kiểm soát tại bộ phận mình.",
        ),
      ],
    ],
  },
  {
    key: "transactions-and-management-information",
    after: introKey,
    title: p(
      "From transaction records to management information",
      "Từ bản ghi giao dịch đến thông tin quản lý",
    ),
    passage: bookChapter(2, "Reporting"),
    focus: p(
      "Trace how the result from a business activity informs the team receiving it.",
      "Theo dõi kết quả của một hoạt động nghiệp vụ được bộ phận nhận sử dụng như thế nào.",
    ),
    theory: [
      [
        p("Operational records and reports", "Bản ghi tác nghiệp và báo cáo"),
        p(
          "An operational system records events used to carry out work, such as order acceptance and stock issue. A management information system turns records into information for monitoring and decisions. A weekly backlog report and an individual order record answer different questions even when they come from the same system.",
          "Hệ thống tác nghiệp ghi sự kiện cần để thực hiện công việc, chẳng hạn chấp nhận đơn và xuất kho. Hệ thống thông tin quản lý biến các bản ghi thành thông tin phục vụ theo dõi và ra quyết định. Báo cáo việc tồn đọng theo tuần và hồ sơ của một đơn hàng trả lời hai câu hỏi khác nhau dù lấy từ cùng hệ thống.",
        ),
      ],
      [
        p(
          "Define the metric before aggregating",
          "Định nghĩa chỉ tiêu trước khi tổng hợp",
        ),
        p(
          "A dashboard should use current, traceable definitions. If one order requires multiple shipments, shipment records count fulfillment events, not necessarily orders. Joining the two tables and counting every joined row as an order can overstate the volume. Use the record level where the question is defined.",
          "Bảng theo dõi cần dùng định nghĩa đang có hiệu lực và có thể truy về dữ liệu gốc. Một đơn có thể giao nhiều đợt, nên số bản ghi giao hàng chưa chắc bằng số đơn. Ghép hai bảng rồi đếm mọi dòng kết quả như một đơn có thể làm số đơn bị đếm thừa. Hãy đếm ở đúng cấp độ mà câu hỏi cần.",
        ),
      ],
      [
        p(
          "Controls protect decisions",
          "Kiểm soát để tránh quyết định dựa trên số liệu sai",
        ),
        p(
          "A handoff should preserve a reference and state the condition for acceptance. The next team must be able to tell whether a record is waiting, rejected, cancelled or complete. Missing status is not proof of completion. Check completeness, freshness and ownership before relying on a report.",
          "Bàn giao phải giữ mã tham chiếu và nêu điều kiện tiếp nhận. Bộ phận sau cần phân biệt hồ sơ đang chờ, bị trả lại, bị hủy hay đã hoàn tất. Thiếu trạng thái không có nghĩa công việc đã xong. Trước khi dựa vào báo cáo, hãy kiểm tra mức đầy đủ, độ cập nhật và người chịu trách nhiệm về dữ liệu.",
        ),
      ],
    ],
  },
];

export const organizationSection: TextbookSection = {
  moduleId: "business-information-systems-organization",
  introKey,
  coreKeys: [],
  concepts,
  bookRange: p(
    "Magal and Word, Ch. 1: functional organizational structure and business processes; Ch. 2 reporting as a preview.",
    "Magal và Word, chương 1: cơ cấu theo chức năng và quy trình nghiệp vụ; xem trước phần báo cáo ở chương 2.",
  ),
  map: p(
    "Distinguish organizational purpose from a measurable objective, trace a process across functional handoffs, and explain what a management report can establish from underlying transactions.",
    "Phân biệt sứ mệnh với mục tiêu đo được, lần theo một quy trình qua các lần bàn giao và giải thích báo cáo quản lý cho biết gì từ các giao dịch gốc.",
  ),
  review: [
    [
      p(
        "Does issuing a new dashboard establish that on-time service improved?",
        "Đưa bảng theo dõi mới vào sử dụng có chứng minh tỷ lệ phục vụ đúng hạn đã tăng không?",
      ),
      p(
        "No. The dashboard is an implementation milestone. Check the proportion served by the stated deadline in comparable periods and account for cases still open.",
        "Không. Bảng theo dõi là mốc triển khai. Hãy so tỷ lệ được phục vụ đúng hạn giữa các kỳ tương đương và tính đến các hồ sơ còn mở.",
      ),
    ],
    [
      p(
        "The warehouse works faster by batching, but customers wait longer. How can both be true?",
        "Kho xử lý nhanh hơn nhờ gom lô, nhưng khách chờ lâu hơn. Vì sao cả hai nhận định có thể đúng?",
      ),
      p(
        "Handling time can fall inside the warehouse while completed work waits longer for a batch or downstream handoff. Measure the duration from the customer-facing start to the stated finish as well as the local handling time.",
        "Thời gian thao tác trong kho có thể giảm, nhưng đơn phải chờ đủ lô hoặc chờ bàn giao lâu hơn. Hãy đo từ mốc khách bắt đầu chờ đến mốc hoàn tất đã nêu, bên cạnh thời gian thao tác trong kho.",
      ),
    ],
    [
      p(
        "One order is shipped in three separate deliveries. How many cases should an order-volume report count?",
        "Một đơn được chia làm ba đợt giao. Báo cáo số đơn hàng nên đếm bao nhiêu đơn?",
      ),
      p(
        "One order. Count the unique valid order ID. A separate delivery workload report counts the three shipments, if the events are distinct.",
        "Một đơn. Đếm theo mã đơn hàng hợp lệ, không trùng. Báo cáo khối lượng giao hàng có thể đếm ba đợt, nếu đó là ba sự kiện riêng.",
      ),
    ],
  ],
  practiceSource: p(
    "Use the book's functional-structure and end-to-end process sections for follow-up. The optional SAP reading below is in English.",
    "Đọc thêm phần cơ cấu theo chức năng và quy trình đầu cuối trong sách. Tài liệu SAP tùy chọn dưới đây bằng tiếng Anh.",
  ),
  reviewLinks: [
    bookChapter(1, "Functional structure and business process boundaries"),
    bisOpen.processes,
  ],
};
