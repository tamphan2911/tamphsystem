import { p, type Concept, type TextbookSection } from "../textbook-path/model";
import { bisOpen, bookChapter } from "./model";

const introKey = "introduction";
const concepts: readonly Concept[] = [
  {
    key: "scope-and-integration",
    after: introKey,
    title: p(
      "What an ERP system integrates",
      "Hệ thống ERP tích hợp những gì?",
    ),
    passage: bookChapter(2, "Enterprise Systems"),
    focus: p(
      "Read for the difference between modules and the end-to-end processes that use them.",
      "Phân biệt phân hệ với quy trình đầu cuối sử dụng các phân hệ đó.",
    ),
    companion: {
      passage: bisOpen.systems,
      focus: p(
        "Identify which components serve more than one business function.",
        "Xác định thành phần nào phục vụ nhiều chức năng nghiệp vụ.",
      ),
    },
    theory: [
      [
        p("Scope and purpose", "Phạm vi và mục đích"),
        p(
          "Enterprise resource planning (ERP) connects operational activities and their records across functions such as purchasing, inventory, sales and accounting. A module covers related work in one area, but an end-to-end transaction often passes through several modules. A sales order can reserve stock; a later confirmed issue may reduce physical stock and create accounting evidence. Those effects are distinct events, not synonyms for the sales order.",
          "Hệ thống hoạch định nguồn lực doanh nghiệp (ERP) kết nối công việc và hồ sơ tác nghiệp giữa các bộ phận như mua hàng, kho, bán hàng và kế toán. Mỗi phân hệ bao quát các công việc liên quan trong một mảng, nhưng một giao dịch đầu cuối thường đi qua nhiều phân hệ. Đơn bán có thể giữ chỗ hàng; khi xác nhận xuất hàng sau đó, tồn kho thực tế có thể giảm và phát sinh căn cứ hạch toán. Đó là các sự kiện riêng, không phải tên khác của đơn bán.",
        ),
      ],
      [
        p(
          "Integration is not the same as one interface",
          "Tích hợp không chỉ là dùng cùng giao diện",
        ),
        p(
          "Systems are integrated when related records share a verified reference and valid state changes can flow across the process. Modules may use one database or coordinate through interfaces. Conversely, a single screen does not make records consistent if one department uses a different customer key or if a successful posting cannot be reconciled to its source.",
          "Hệ thống được tích hợp khi các hồ sơ liên quan dùng mã tham chiếu đã xác minh, và thay đổi trạng thái hợp lệ được chuyển qua các bước. Các phân hệ có thể dùng chung cơ sở dữ liệu hoặc trao đổi qua giao diện kết nối. Ngược lại, chung một màn hình không bảo đảm dữ liệu nhất quán nếu một bộ phận dùng mã khách khác, hoặc không đối chiếu được bút toán đã ghi với chứng từ gốc.",
        ),
      ],
      [
        p(
          "When a standalone tool is enough",
          "Khi nào phần mềm độc lập là đủ?",
        ),
        p(
          "A standalone accounting package can meet bookkeeping and reporting needs where transaction volume is low and operational handoffs are controlled. An ERP can reduce repeated entry and show cross-team state, but it costs time to configure, migrate and train. Begin with the process and control gap: replacing a small working tool is not a goal by itself.",
          "Phần mềm kế toán độc lập có thể đáp ứng ghi sổ và báo cáo khi giao dịch ít và các bước bàn giao được kiểm soát tốt. ERP có thể giảm nhập lặp và giúp các bộ phận biết tình trạng chung, nhưng cần thời gian cấu hình, chuyển dữ liệu và đào tạo. Hãy bắt đầu từ vấn đề trong quy trình và kiểm soát; thay một công cụ nhỏ đang chạy tốt không phải mục tiêu tự thân.",
        ),
      ],
    ],
  },
  {
    key: "entries-organizational-master-transaction",
    after: introKey,
    title: p(
      "Organizational, master, and transactional data",
      "Dữ liệu tổ chức, dữ liệu chủ và dữ liệu giao dịch",
    ),
    passage: bookChapter(2, "Data in an Enterprise System"),
    focus: p(
      "Separate where a transaction belongs, who or what it concerns, and what happened.",
      "Tách nơi ghi nhận giao dịch, đối tượng của giao dịch và sự kiện thực tế phát sinh.",
    ),
    companion: {
      passage: bisOpen.structure,
      focus: p(
        "Distinguish an organizational structure object from the individual records processed inside it.",
        "Phân biệt đối tượng trong cơ cấu tổ chức với các hồ sơ riêng được xử lý trong đơn vị đó.",
      ),
    },
    theory: [
      [
        p(
          "Organizational data define the operating structure",
          "Dữ liệu tổ chức xác định cơ cấu vận hành",
        ),
        p(
          "Organizational data represent units in which work or reporting happens: a company code, plant, warehouse, sales organization or purchasing unit. Their relationships specify where records belong and who is responsible. A company code used for accounting and a warehouse used for storage describe different parts of the structure, even if one physical site is involved.",
          "Dữ liệu tổ chức biểu diễn các đơn vị thực hiện công việc hoặc lập báo cáo: mã công ty, cơ sở, kho, đơn vị bán hàng hoặc mua hàng. Quan hệ giữa các đơn vị cho biết hồ sơ thuộc đâu và ai chịu trách nhiệm. Mã công ty dùng cho kế toán và mã kho dùng cho lưu trữ mô tả hai phần khác nhau của cơ cấu, dù cùng một địa điểm.",
        ),
      ],
      [
        p(
          "Master data identify reusable objects",
          "Dữ liệu chủ nhận diện đối tượng dùng lại",
        ),
        p(
          "A supplier, material or customer master provides a stable identifier and governed attributes that multiple documents can reference. A product description can change; its identifier should remain stable when it still describes the same product. A business partner can have more than one role without every role creating an unrelated identity.",
          "Hồ sơ chủ nhà cung cấp, vật tư hoặc khách hàng có mã ổn định và các thuộc tính được quản lý để nhiều chứng từ cùng tham chiếu. Tên sản phẩm có thể đổi, nhưng mã nên giữ nguyên nếu vẫn là sản phẩm đó. Một đối tác có thể giữ nhiều vai trò mà không cần tạo một danh tính tách rời cho từng vai trò.",
        ),
      ],
      [
        p(
          "Transaction data record an action or event",
          "Dữ liệu giao dịch ghi một hành động hoặc sự kiện",
        ),
        p(
          "Order, receipt, invoice and payment documents each record something that happened or was authorized, with a date, quantities or values and references to upstream records. Several lines can share a document ID. When referring to a line that matters separately, keep both the document ID and line ID; do not assume a product key identifies a particular transaction.",
          "Đơn hàng, phiếu nhận, hóa đơn và chứng từ thanh toán ghi những việc đã xảy ra hoặc đã được phê duyệt, kèm ngày, số lượng hoặc giá trị và mã tham chiếu bước trước. Nhiều dòng có thể dùng chung mã chứng từ. Khi cần xác định riêng một dòng, hãy giữ mã chứng từ cùng mã dòng; mã sản phẩm không đủ để nhận diện giao dịch cụ thể.",
        ),
      ],
    ],
  },
  {
    key: "identity-and-data-ownership",
    after: introKey,
    title: p(
      "Stable identifiers and master-data changes",
      "Mã định danh ổn định và thay đổi dữ liệu chủ",
    ),
    passage: bookChapter(2, "Data in an Enterprise System"),
    focus: p(
      "Check how transaction documents reference master data without relying on a descriptive name as the key.",
      "Xem chứng từ giao dịch tham chiếu dữ liệu chủ ra sao mà không dùng tên mô tả làm mã.",
    ),
    theory: [
      [
        p(
          "Keys and descriptions solve different problems",
          "Mã và tên giải quyết hai việc khác nhau",
        ),
        p(
          "A key identifies one object within a defined scope. A name helps people recognize it, but two firms can share similar names and one firm can change names. When importing data from another system, its local ID may only be unique within that source. A verified cross-reference is safer than matching rows solely by a similar name or last digits.",
          "Mã định danh xác định một đối tượng trong phạm vi đã quy định. Tên giúp người dùng nhận ra đối tượng, nhưng hai doanh nghiệp có thể có tên gần giống và một doanh nghiệp có thể đổi tên. Khi nhập từ hệ thống khác, mã địa phương có thể chỉ duy nhất trong nguồn đó. Bảng đối chiếu mã đã kiểm tra đáng tin hơn ghép chỉ vì tên giống hoặc trùng vài chữ số cuối.",
        ),
      ],
      [
        p(
          "The owner validates and documents changes",
          "Người phụ trách xác minh và ghi lại thay đổi",
        ),
        p(
          "A master-data owner approves corrections, resolves duplicates and defines which fields require evidence. If two records are suspected duplicates, compare legal identifiers or other authoritative attributes first. Mark records inactive or link verified aliases according to policy; do not permanently remove records while posted documents still reference them.",
          "Người phụ trách dữ liệu chủ duyệt sửa đổi, xử lý trùng lặp và quy định trường nào cần chứng cứ. Khi nghi hai hồ sơ trùng, hãy đối chiếu mã pháp lý hoặc thuộc tính đáng tin trước. Theo quy định, có thể ngừng sử dụng hồ sơ hoặc nối các mã thay thế đã xác minh; không xóa hẳn khi chứng từ đã ghi vẫn tham chiếu hồ sơ đó.",
        ),
      ],
      [
        p("Keep historical evidence", "Giữ bằng chứng tại thời điểm giao dịch"),
        p(
          "Changing a customer address for future deliveries does not imply that past invoices or delivery records should silently change. Preserve the historical snapshot or an effective-dated reference when a field documents what applied at posting time. Distinguish display of the current name from evidence of the terms used in a historical transaction.",
          "Đổi địa chỉ khách để giao hàng sau này không có nghĩa hóa đơn hoặc hồ sơ giao cũ phải âm thầm đổi theo. Với thông tin cần chứng minh điều gì có hiệu lực khi ghi nhận, hãy giữ bản chụp lịch sử hoặc tham chiếu có ngày hiệu lực. Phân biệt việc hiển thị tên hiện tại với bằng chứng về điều khoản đã dùng trong giao dịch trước.",
        ),
      ],
    ],
  },
  {
    key: "permissions-roles-and-acceptance",
    after: introKey,
    title: p(
      "Roles, permissions, and evidence of a successful rollout",
      "Vai trò, quyền hạn và bằng chứng triển khai đạt yêu cầu",
    ),
    passage: bookChapter(2, "Enterprise Systems; Reporting"),
    focus: p(
      "Follow a cross-functional document flow, then identify the roles that must be able to see, record or authorize each state.",
      "Theo dõi chuỗi chứng từ qua các phòng ban rồi xác định ai cần xem, ghi nhận hoặc phê duyệt mỗi trạng thái.",
    ),
    theory: [
      [
        p(
          "Business role versus technical access",
          "Vai trò nghiệp vụ và quyền truy cập",
        ),
        p(
          "A business role describes responsibilities; a permission allows a specific action in the system. A receiving clerk may record accepted quantity but should not approve their own supplier payment solely because both actions use the same ERP. Give only the access needed for the job and separately define approval, substitutions and review of exceptions.",
          "Vai trò nghiệp vụ mô tả trách nhiệm; quyền truy cập cho phép thao tác cụ thể trong hệ thống. Nhân viên nhận hàng có thể ghi số lượng chấp nhận nhưng không vì hai việc dùng chung ERP mà được tự duyệt thanh toán nhà cung cấp. Chỉ cấp quyền cần cho công việc, đồng thời quy định riêng ai duyệt, ai thay thế và ai xem xét ngoại lệ.",
        ),
      ],
      [
        p(
          "A successful screen is not a successful handoff",
          "Màn hình báo thành công chưa chứng minh bàn giao thành công",
        ),
        p(
          "A status can describe entry, validation, approval or posting. A screen saying ‘saved’ does not establish that the next team received the item or that an accounting entry posted. A handoff is verified when the downstream record refers to the expected upstream ID, contains the right values, and has the correct accountable state.",
          "Trạng thái có thể nói hồ sơ đã nhập, kiểm tra, duyệt hay ghi sổ. Màn hình báo ‘đã lưu’ không chứng minh bộ phận sau đã nhận hồ sơ hoặc bút toán đã ghi. Bàn giao được xác minh khi hồ sơ ở bước sau có đúng mã tham chiếu bước trước, đúng giá trị và đúng trạng thái mà người phụ trách có thể kiểm tra.",
        ),
      ],
      [
        p(
          "Test the exception before migration",
          "Thử tình huống ngoại lệ trước khi chuyển hệ thống",
        ),
        p(
          "Start with a process map, record ownership and a reconciled data sample. Test a normal flow and at least one rejected or duplicate flow using authorized roles before accepting deployment. During cutover, compare counts and amounts with the source and agree how to correct a mismatch. Automation makes a clear rule faster; it can also replicate a mistaken rule at scale.",
          "Bắt đầu bằng sơ đồ quy trình, người phụ trách dữ liệu và một mẫu đã đối chiếu. Trước khi nghiệm thu, thử luồng bình thường và ít nhất một luồng bị từ chối hoặc bị gửi trùng, theo đúng quyền của từng vai trò. Khi chuyển hệ thống, so số dòng và số tiền với nguồn, rồi thống nhất cách xử lý chênh lệch. Tự động hóa giúp chạy quy tắc rõ ràng nhanh hơn nhưng cũng có thể lặp lại quy tắc sai trên nhiều hồ sơ.",
        ),
      ],
    ],
  },
];

export const enterpriseSection: TextbookSection = {
  moduleId: "business-information-systems-enterprise",
  introKey,
  coreKeys: [],
  concepts,
  bookRange: p(
    "Magal and Word, Ch. 2: enterprise systems, data and reporting.",
    "Magal và Word, chương 2: hệ thống doanh nghiệp, dữ liệu và báo cáo.",
  ),
  map: p(
    "Read in order: ERP scope and integration; organizational, master and transactional records; identifiers and ownership; permissions, status and acceptance evidence.",
    "Đọc theo thứ tự: phạm vi và tích hợp ERP; dữ liệu tổ chức, dữ liệu chủ và giao dịch; mã định danh và người quản lý; quyền, trạng thái và bằng chứng nghiệm thu.",
  ),
  review: [
    [
      p(
        "Two teams use one portal but record different IDs for the same order. Has the process been integrated?",
        "Hai phòng dùng chung cổng nhưng ghi hai mã khác nhau cho cùng đơn. Quy trình đã tích hợp chưa?",
      ),
      p(
        "The common portal does not prove integration. Verify a shared ID or an explicit cross-reference and test whether the next team receives the correct state.",
        "Cổng chung không chứng minh tích hợp. Hãy xác minh mã dùng chung hoặc bảng đối chiếu rõ ràng, rồi thử bước sau có nhận đúng trạng thái không.",
      ),
    ],
    [
      p(
        "Classify a plant code, a reusable material record and a goods receipt.",
        "Phân loại mã cơ sở, hồ sơ vật tư dùng lại và phiếu nhận hàng.",
      ),
      p(
        "Plant code is organizational data; the material record is master data; the receipt is transaction data.",
        "Mã cơ sở là dữ liệu tổ chức; hồ sơ vật tư là dữ liệu chủ; phiếu nhận là dữ liệu giao dịch.",
      ),
    ],
    [
      p(
        "What should remain unchanged when a verified customer corrects the billing address for future orders?",
        "Khi khách đã được xác minh sửa địa chỉ hóa đơn cho đơn sau, phần nào nên giữ nguyên?",
      ),
      p(
        "Retain the customer key, posted records and evidence of the address that applied when those records were created. Apply the new address from the authorized effective date.",
        "Giữ mã khách, chứng từ đã ghi và bằng chứng về địa chỉ có hiệu lực lúc lập chứng từ đó. Áp dụng địa chỉ mới từ ngày hiệu lực đã duyệt.",
      ),
    ],
    [
      p(
        "A saved receipt is visible to receiving but never appears in the invoice matching queue. What is missing from the acceptance evidence?",
        "Phiếu nhận đã lưu và bộ phận nhận thấy, nhưng không xuất hiện ở hàng chờ đối chiếu hóa đơn. Bằng chứng nghiệm thu còn thiếu gì?",
      ),
      p(
        "The downstream receipt reference and accepted status have not been confirmed. Trace the same receipt and verify the invoice team receives it with the expected quantity and authorization state.",
        "Chưa xác nhận mã phiếu và trạng thái được chấp nhận ở bước sau. Theo đúng phiếu nhận đó, kiểm tra bộ phận hóa đơn có nhận đúng số lượng và trạng thái phê duyệt không.",
      ),
    ],
  ],
  practiceSource: p(
    "Review the data and reporting headings in Ch. 2; distinguish sample record levels in the open SAP reading. No SAP account is needed for the LMS questions.",
    "Ôn phần dữ liệu và báo cáo ở chương 2; phân biệt các cấp dữ liệu trong tài liệu SAP công khai. Không cần tài khoản SAP để làm câu hỏi trên LMS.",
  ),
  reviewLinks: [
    bookChapter(2, "Data in an Enterprise System; Reporting"),
    bisOpen.structure,
  ],
};
