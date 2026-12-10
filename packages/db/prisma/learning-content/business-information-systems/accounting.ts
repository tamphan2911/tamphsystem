import { p, type Concept, type TextbookSection } from "../textbook-path/model";
import { bisOpen, bookChapter } from "./model";

const introKey = "introduction";
const concepts: readonly Concept[] = [
  {
    key: "financial-and-management-accounting",
    after: introKey,
    title: p(
      "Financial accounting and management accounting",
      "Kế toán tài chính và kế toán quản trị",
    ),
    passage: bookChapter(3, "Organizational Data; Key Concepts"),
    focus: p(
      "Compare the organizational units for external reporting with the units managers use to track performance.",
      "So sánh đơn vị lập báo cáo bên ngoài với đơn vị mà nhà quản lý dùng để theo dõi kết quả.",
    ),
    companion: {
      passage: bisOpen.accounting,
      focus: p(
        "Identify one accounting object for each reporting purpose.",
        "Tìm một đối tượng kế toán phù hợp với mỗi mục đích báo cáo.",
      ),
    },
    theory: [
      [
        p("Same events, different purposes", "Cùng sự kiện, khác mục đích"),
        p(
          "Financial accounting records events for the entity's financial statements and other formal reporting. Management accounting organizes information for internal decisions, such as evaluating a production line, setting a budget or investigating an expense variance. A transaction can support both views because it has a financial account and can also carry an internal assignment.",
          "Kế toán tài chính ghi nhận sự kiện để lập báo cáo tài chính và báo cáo chính thức của đơn vị. Kế toán quản trị tổ chức thông tin phục vụ quyết định nội bộ, chẳng hạn đánh giá một dây chuyền, lập ngân sách hoặc tìm nguyên nhân chi phí lệch kế hoạch. Một giao dịch có thể dùng cho cả hai vì vừa được ghi vào tài khoản kế toán, vừa có thể gắn với đối tượng quản lý nội bộ.",
        ),
      ],
      [
        p("Company and period", "Đơn vị kế toán và kỳ ghi nhận"),
        p(
          "Specify which company is reporting and which period the posting belongs to. The document date, posting period and payment date can differ. The correct posting period depends on the accounting rule applied to the economic event; using the bank date for everything confuses the event with settlement. Check date and company before combining totals.",
          "Xác định công ty nào lập báo cáo và bút toán thuộc kỳ nào. Ngày chứng từ, kỳ ghi sổ và ngày trả tiền có thể khác nhau. Ghi vào kỳ nào tùy quy tắc kế toán áp dụng cho sự kiện kinh tế; dùng ngày ngân hàng cho mọi nghiệp vụ sẽ nhầm thời điểm phát sinh với lúc thanh toán. Kiểm tra kỳ và công ty trước khi cộng số liệu.",
        ),
      ],
      [
        p(
          "Cost objects explain the internal assignment",
          "Đối tượng tập hợp chi phí cho biết khoản chi thuộc đâu",
        ),
        p(
          "A cost center groups costs for a responsibility area, such as maintenance. A project or job can collect costs that cross departments. Assigning an expense to one cost center instead of another does not by itself change the total expense posted to the entity's financial ledger. The cost object answers a different reporting question from the financial account.",
          "Trung tâm chi phí tập hợp chi phí của một phạm vi trách nhiệm, chẳng hạn bảo trì. Mã dự án hoặc công việc có thể tập hợp chi phí qua nhiều phòng ban. Chuyển khoản chi từ trung tâm này sang trung tâm khác không tự làm đổi tổng chi phí trên sổ tài chính của đơn vị. Đối tượng tập hợp chi phí trả lời câu hỏi khác với tài khoản kế toán.",
        ),
      ],
    ],
  },
  {
    key: "double-entry-and-posting",
    after: introKey,
    title: p(
      "Double-entry posting, source records, and dates",
      "Ghi sổ kép, chứng từ gốc và ngày ghi nhận",
    ),
    passage: bookChapter(3, "Key Concepts; Processes"),
    focus: p(
      "Trace which accounts change and distinguish a posted journal from the document that triggered it.",
      "Theo dõi tài khoản nào thay đổi và phân biệt bút toán đã ghi với chứng từ làm phát sinh bút toán.",
    ),
    theory: [
      [
        p(
          "Debits and credits describe accounting sides",
          "Nợ và Có là hai bên của bút toán",
        ),
        p(
          "Each complete journal entry balances its debit and credit amounts in the accounting currency. Debits generally increase assets and expenses; credits generally increase liabilities, equity and revenue. The terms do not mean good or bad, or always increase or decrease. Determine the account type and economic event before choosing the side.",
          "Mỗi bút toán hoàn chỉnh có tổng bên Nợ bằng tổng bên Có theo đồng tiền hạch toán. Ghi Nợ thường làm tăng tài sản và chi phí; ghi Có thường làm tăng nợ phải trả, vốn chủ sở hữu và doanh thu. Nợ và Có không mang nghĩa tốt hay xấu, cũng không luôn có nghĩa tăng hay giảm. Hãy xác định loại tài khoản và nghiệp vụ trước khi chọn bên ghi.",
        ),
      ],
      [
        p(
          "A posting is not the same as a cash movement",
          "Ghi sổ khác với chuyển tiền",
        ),
        p(
          "In a simple accrual case, receiving and accepting a billed service may lead to a debit to expense and a credit to accounts payable. Later payment debits the payable and credits cash. Payment settles the existing liability; entering the expense again would duplicate it. A quote or an unapproved draft normally does not itself establish the expense or payable in this teaching scenario.",
          "Trong tình huống dồn tích đơn giản, khi đã nhận và chấp nhận dịch vụ có hóa đơn, có thể ghi Nợ chi phí và ghi Có phải trả người bán. Khi thanh toán sau đó, ghi Nợ phải trả và ghi Có tiền. Thanh toán tất toán nghĩa vụ đã có; ghi thêm chi phí sẽ làm ghi trùng. Trong tình huống học này, báo giá hay chứng từ nháp chưa duyệt chưa đủ căn cứ ghi chi phí hoặc công nợ.",
        ),
      ],
      [
        p("Balance does not prove accuracy", "Bút toán cân chưa chắc đã đúng"),
        p(
          "A balanced entry can still use the wrong period, account, company, supplier or amount. Keep the document reference, approval evidence and posting date. Correct a posted error with an attributable reversal or adjustment allowed by policy; deleting the original document can make later reconciliation impossible.",
          "Bút toán cân vẫn có thể sai kỳ, tài khoản, công ty, nhà cung cấp hoặc số tiền. Hãy giữ mã chứng từ, bằng chứng phê duyệt và ngày ghi sổ. Sửa bút toán đã ghi bằng bút toán đảo hoặc điều chỉnh có thể truy vết theo quy định; xóa chứng từ gốc có thể làm mất khả năng đối chiếu sau này.",
        ),
      ],
    ],
  },
  {
    key: "ledgers-and-open-items",
    after: introKey,
    title: p(
      "General ledger, subledgers, and open items",
      "Sổ cái, sổ chi tiết và các khoản chưa tất toán",
    ),
    passage: bookChapter(3, "Master Data; Processes; Reporting"),
    focus: p(
      "Separate an account balance from the document-level details that explain it.",
      "Tách số dư tài khoản khỏi chi tiết chứng từ giải thích số dư đó.",
    ),
    theory: [
      [
        p(
          "The general ledger summarizes; subledgers explain",
          "Sổ cái tổng hợp, sổ chi tiết giải thích",
        ),
        p(
          "The general ledger holds balances by account for a reporting entity. A payables subledger can track each supplier, invoice, payment and open amount; a receivables subledger tracks customer balances. Their detail should reconcile with the corresponding control accounts in the ledger, provided the company, date, currency and scope match.",
          "Sổ cái giữ số dư theo tài khoản của đơn vị báo cáo. Sổ chi tiết phải trả có thể theo dõi từng nhà cung cấp, hóa đơn, khoản thanh toán và số còn nợ; sổ chi tiết phải thu theo dõi số dư khách hàng. Tổng chi tiết phải khớp các tài khoản tổng hợp tương ứng trong sổ cái khi dùng cùng công ty, ngày chốt, đồng tiền và phạm vi.",
        ),
      ],
      [
        p(
          "An open amount is not the same as an original amount",
          "Số còn mở khác số tiền ban đầu",
        ),
        p(
          "An unpaid invoice is open. A partial settlement reduces its open amount without changing the amount on the original invoice. A fully cleared item can remain in history even though its open balance is zero. An unapplied receipt or a supplier credit note can require a separate allocation before an invoice should be treated as settled.",
          "Hóa đơn chưa thanh toán là khoản còn mở. Trả một phần làm giảm số còn nợ nhưng không đổi số tiền trên hóa đơn gốc. Khoản đã tất toán có thể vẫn nằm trong lịch sử với số dư mở bằng 0. Khoản tiền nhận chưa phân bổ hoặc chứng từ giảm nợ của nhà cung cấp có thể cần được phân bổ trước khi coi hóa đơn là đã tất toán.",
        ),
      ],
      [
        p("Reconcile before adjusting", "Đối chiếu trước khi điều chỉnh"),
        p(
          "For a difference, check that the two reports use the same date, legal entity and currency. Then trace individual postings to see whether a timing difference, an unposted document, a duplicate or a manual journal explains it. A plug adjustment without an identified cause can leave the general ledger equal to a wrong subledger total.",
          "Khi có chênh lệch, trước hết kiểm tra hai báo cáo có cùng ngày, pháp nhân và đồng tiền không. Sau đó lần theo bút toán để xem nguyên nhân là lệch thời điểm, chứng từ chưa ghi sổ, chứng từ trùng hay bút toán tay. Điều chỉnh cho khớp số mà chưa xác định nguyên nhân có thể làm sổ cái bằng một tổng chi tiết vốn đã sai.",
        ),
      ],
    ],
  },
  {
    key: "fixed-asset-register-and-close",
    after: introKey,
    title: p(
      "Fixed-asset records, depreciation, and period close",
      "Sổ tài sản cố định, khấu hao và khóa sổ",
    ),
    passage: bookChapter(3, "Master Data; Key Concepts; Reporting"),
    focus: p(
      "Identify the fields and dates the asset register needs, then relate the register to the financial ledger.",
      "Xác định các trường và ngày cần có trong sổ tài sản rồi nối sổ đó với sổ tài chính.",
    ),
    theory: [
      [
        p(
          "Recognizing an asset differs from paying for it",
          "Ghi nhận tài sản khác với trả tiền",
        ),
        p(
          "An equipment purchase may qualify as a fixed asset under the applicable policy instead of being treated entirely as an immediate expense. An asset register holds the asset identity, acquisition value, service date and depreciation information. The accounting record, physical tag and supplier invoice support different aspects of verification.",
          "Mua thiết bị có thể đủ điều kiện ghi nhận là tài sản cố định theo chính sách áp dụng, thay vì ghi hết ngay vào chi phí. Sổ tài sản giữ mã tài sản, giá trị mua, ngày đưa vào sử dụng và dữ liệu khấu hao. Hồ sơ kế toán, tem tài sản thực tế và hóa đơn của nhà cung cấp phục vụ những khâu xác minh khác nhau.",
        ),
      ],
      [
        p(
          "Depreciation and the cash timeline",
          "Khấu hao và thời điểm chi tiền",
        ),
        p(
          "Depreciation allocates a depreciable asset's cost over its useful life under a method and timing rule. A typical posting debits depreciation expense and credits accumulated depreciation. It is not another payment to the supplier. The net carrying amount is separate from the original acquisition cost and may differ from market value.",
          "Khấu hao phân bổ giá trị phải khấu hao của tài sản trong thời gian sử dụng hữu ích, theo phương pháp và quy tắc về thời điểm. Bút toán thường ghi Nợ chi phí khấu hao và Có hao mòn lũy kế. Đây không phải khoản trả thêm cho nhà cung cấp. Giá trị còn lại trên sổ khác nguyên giá và có thể khác giá thị trường.",
        ),
      ],
      [
        p("What close confirms", "Khóa sổ xác nhận điều gì?"),
        p(
          "Before closing a period, reconcile subledger balances, review unposted items and run required period-end entries. Locking a period reduces accidental late changes; it does not validate the data automatically. If a permitted later adjustment is needed, follow the authorized period and retain the reason and references.",
          "Trước khi khóa sổ, đối chiếu sổ chi tiết, xem chứng từ chưa ghi và thực hiện các bút toán cuối kỳ cần thiết. Khóa kỳ giúp hạn chế sửa nhầm sau hạn nhưng không tự xác minh dữ liệu. Nếu được phép điều chỉnh sau đó, hãy dùng kỳ đã được phê duyệt và lưu lý do cùng chứng từ tham chiếu.",
        ),
      ],
    ],
  },
];

export const accountingSection: TextbookSection = {
  moduleId: "business-information-systems-accounting",
  introKey,
  coreKeys: [],
  concepts,
  bookRange: p(
    "Magal and Word, Ch. 3: organizational data, master data, key concepts, processes and reporting.",
    "Magal và Word, chương 3: dữ liệu tổ chức, dữ liệu chủ, khái niệm, quy trình và báo cáo kế toán.",
  ),
  map: p(
    "Read in order: financial versus management reporting; debit, credit and posting dates; subledger reconciliation; fixed assets and period close.",
    "Đọc theo thứ tự: báo cáo tài chính và quản trị; Nợ, Có và ngày ghi sổ; đối chiếu sổ chi tiết; tài sản cố định và khóa sổ.",
  ),
  review: [
    [
      p(
        "An expense is moved from one department to another without changing the account or amount. Which report can change even though total expense does not?",
        "Khoản chi được chuyển từ phòng này sang phòng khác mà không đổi tài khoản hay số tiền. Báo cáo nào có thể đổi dù tổng chi phí không đổi?",
      ),
      p(
        "The cost center report changes its distribution across departments. The total on the same financial account does not change simply because the internal assignment changed.",
        "Báo cáo theo trung tâm chi phí đổi cách phân bổ giữa các phòng. Tổng trên cùng tài khoản tài chính không đổi chỉ vì đổi đối tượng nội bộ.",
      ),
    ],
    [
      p(
        "A posted supplier invoice is paid in the following month. Why should settling it not increase the original expense again?",
        "Hóa đơn nhà cung cấp đã ghi sổ được trả vào tháng sau. Vì sao thanh toán không nên làm chi phí gốc tăng lần nữa?",
      ),
      p(
        "The invoice already produced the expense and payable in this assumption. Payment reduces the open payable and cash, without booking a second expense.",
        "Theo giả định, hóa đơn đã làm phát sinh chi phí và khoản phải trả. Thanh toán làm giảm khoản phải trả còn mở và giảm tiền, không ghi chi phí lần thứ hai.",
      ),
    ],
    [
      p(
        "Accounts payable totals match between two reports, but one supplier is listed twice and another of equal balance is missing. Has reconciliation passed?",
        "Tổng phải trả khớp nhưng một nhà cung cấp bị lặp và một nhà cung cấp có số dư bằng nhau bị thiếu. Đối chiếu đã đạt chưa?",
      ),
      p(
        "No. Check the underlying supplier and document identities, not just their sum. Equal totals can hide offsetting errors.",
        "Chưa. Phải kiểm tra mã nhà cung cấp và mã chứng từ gốc, không chỉ tổng. Hai sai sót có thể bù nhau nên số tổng vẫn bằng nhau.",
      ),
    ],
    [
      p(
        "Does recording depreciation represent a cash payment in that accounting period?",
        "Ghi khấu hao có phải là một lần chi tiền trong kỳ đó không?",
      ),
      p(
        "No. Depreciation allocates the cost of a fixed asset over time. Reconcile the expense and accumulated depreciation with the asset register and keep any supplier payment separate.",
        "Không. Khấu hao phân bổ giá trị tài sản cố định qua các kỳ. Đối chiếu chi phí và hao mòn lũy kế với sổ tài sản, còn khoản trả nhà cung cấp theo dõi riêng.",
      ),
    ],
  ],
  practiceSource: p(
    "Use Ch. 3's concepts and reporting sections to compare posting and open-item evidence. This LMS practice is original and does not need an SAP account.",
    "Đọc phần khái niệm và báo cáo ở chương 3 để phân biệt bút toán với căn cứ theo dõi khoản còn mở. Bài luyện tập được soạn riêng, không cần tài khoản SAP.",
  ),
  reviewLinks: [
    bookChapter(3, "Key Concepts; Processes; Reporting"),
    bisOpen.accounting,
  ],
};
