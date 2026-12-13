import { node, p, value as v } from "../lesson-figures/model";
import {
  choice,
  fptFiling,
  multi,
  section as s,
  source,
  type Clinic,
} from "./model";

const open = (label: ReturnType<typeof p>, slug: string) =>
  source(
    label,
    "https://openstax.org/books/principles-financial-accounting/pages/" + slug,
  );

export const accountingRemaining = [
  {
    key: "statement-links",
    module: "principles-of-accounting-foundations",
    lesson: "textbook-four-statements-v1",
    title: p(
      "Follow a credit sale through the four statements",
      "Theo dõi một khoản bán chịu qua bốn báo cáo",
    ),
    opening: p(
      "Distinguish balances at a date from movements over a period. Follow profit into equity without treating it as cash.",
      "Phân biệt số dư tại một ngày với biến động trong kỳ. Theo dõi lợi nhuận chuyển vào vốn chủ mà không coi đó là tiền.",
    ),
    theory: [
      s(
        p("Four statements, four questions", "Bốn báo cáo trả lời bốn câu hỏi"),
        p(
          "The balance sheet is a snapshot of assets, liabilities and equity. The income statement measures revenues less expenses over a period. A statement of changes in equity explains how profit, owner transactions and other applicable changes move equity from opening to closing. The cash-flow statement explains movements in cash, not changes in every asset. First check the entity, dates, currency and consolidation scope before linking numbers from different statements.",
          "Bảng cân đối kế toán cho biết tài sản, nợ phải trả và vốn chủ tại một thời điểm. Báo cáo kết quả kinh doanh đo doanh thu trừ chi phí trong kỳ. Bảng biến động vốn chủ giải thích vốn thay đổi từ đầu đến cuối kỳ do lợi nhuận, giao dịch với chủ sở hữu và các khoản khác nếu có. Báo cáo lưu chuyển tiền tệ giải thích biến động tiền, không giải thích biến động của mọi tài sản. Trước khi nối số liệu, kiểm tra cùng đơn vị báo cáo, kỳ, đồng tiền và phạm vi hợp nhất.",
        ),
      ),
      s(
        p("Recognition and collection", "Ghi nhận doanh thu và thu tiền"),
        p(
          "When a service has been earned and qualifies for recognition, a credit sale increases revenue and receivables. Later collection exchanges a receivable for cash and ordinarily does not earn revenue again. Profit can increase equity before collection, but is not the same as the change in equity or cash.",
          "Khi dịch vụ đã thực hiện và đủ điều kiện ghi nhận, bán chịu làm tăng doanh thu và phải thu. Khi khách trả tiền, doanh nghiệp chuyển phải thu thành tiền chứ không ghi doanh thu lần nữa. Lợi nhuận có thể làm vốn chủ tăng trước khi thu tiền, nhưng không đồng nhất với mức tăng của vốn chủ hoặc của tiền.",
        ),
      ),
    ],
    figure: {
      kind: "matrix",
      title: p(
        "Two dates, one earned sale",
        "Hai thời điểm, chỉ một lần ghi doanh thu",
      ),
      caption: p(
        "Simplified 30 million VND service transaction. No expenses, tax or distributions.",
        "Giao dịch dịch vụ đơn giản trị giá 30 triệu đồng. Không có chi phí, thuế hay phân phối lợi nhuận.",
      ),
      corner: p("Statement measure", "Chỉ tiêu"),
      columns: [
        p("Service delivered on credit", "Hoàn thành dịch vụ, chưa thu"),
        p("Customer pays later", "Khách thanh toán sau"),
      ],
      rows: [
        {
          label: p("Revenue for the event", "Doanh thu của sự kiện"),
          cells: [v("+30"), v("0")],
        },
        {
          label: p("Change in receivables", "Biến động phải thu"),
          cells: [v("+30"), v("−30")],
        },
        {
          label: p("Change in cash", "Biến động tiền"),
          cells: [v("0"), v("+30")],
        },
        {
          label: p(
            "Change in equity through profit",
            "Thay đổi vốn chủ qua lợi nhuận",
          ),
          cells: [v("+30"), v("0")],
        },
      ],
    },
    worked: p(
      "At delivery the firm earns 30 million; the accounting equation balances through receivables and equity. Collection affects two asset accounts. In FPT's audited FY2025 statements, about VND 70,113 billion of net revenue is a period measure; the VND 10,522 billion cash and equivalents at 31 December is a balance. Their difference is not uncollected revenue.",
      "Khi giao dịch vụ, doanh nghiệp ghi 30 triệu doanh thu; phương trình kế toán cân bằng nhờ phải thu và vốn chủ cùng tăng. Thu tiền sau đó làm thay đổi hai tài khoản tài sản. Trên báo cáo hợp nhất FPT 2025 đã kiểm toán, doanh thu thuần khoảng 70.113 tỷ đồng là chỉ tiêu trong kỳ, còn khoảng 10.522 tỷ đồng tiền và tương đương tiền là số dư ngày 31/12. Lấy hai số trừ nhau không ra doanh thu chưa thu tiền.",
    ),
    task: p(
      "Only 18 million has been collected before month-end. With the full service delivered, report cumulative revenue and the receivable left. Where will the 18 million cash receipt appear?",
      "Đến cuối tháng mới thu 18 triệu, nhưng dịch vụ đã hoàn thành toàn bộ. Tính doanh thu lũy kế và phải thu còn lại. Khoản thu 18 triệu nằm ở phần nào của báo cáo lưu chuyển tiền tệ?",
    ),
    solution: p(
      "Revenue is 30; the receivable is 12 million. The receipt is operating cash, directly shown as part of collections under the direct method or reflected in the operating reconciliation under the indirect method.",
      "Doanh thu là 30 triệu, còn phải thu 12 triệu. Khoản thu thuộc dòng tiền kinh doanh: nằm trong phần thu từ khách hàng nếu trình bày trực tiếp hoặc phản ánh qua đối chiếu hoạt động kinh doanh nếu trình bày gián tiếp.",
    ),
    sources: [
      open(
        p(
          "OpenStax §2.1: links among the statements",
          "OpenStax §2.1: Mối liên hệ giữa các báo cáo",
        ),
        "2-1-describe-the-income-statement-statement-of-owners-equity-balance-sheet-and-statement-of-cash-flows-and-how-they-interrelate",
      ),
      source(
        p(
          "FPT FY2025 audited financial statements",
          "FPT: Báo cáo tài chính 2025 đã kiểm toán",
        ),
        fptFiling + "#page=165",
      ),
    ],
    check: choice(
      p(
        "Which statement reports the cash balance at a specific date?",
        "Báo cáo nào cho biết số dư tiền tại một ngày cụ thể?",
      ),
      1,
      p("Income statement", "Báo cáo kết quả kinh doanh"),
      p("Balance sheet", "Bảng cân đối kế toán"),
      p(
        "None; cash is not reported at a date",
        "Không có; tiền không được báo cáo tại một ngày",
      ),
    ),
    applied: multi(
      p(
        "A completed service is billed on credit. No other event occurs. Select all effects at billing.",
        "Dịch vụ đã hoàn thành và được lập hóa đơn bán chịu. Không có sự kiện khác. Chọn các tác động lúc lập hóa đơn.",
      ),
      [0, 3],
      p("Trade receivables increase.", "Phải thu khách hàng tăng."),
      p("Cash receipts increase immediately.", "Tiền thực thu tăng ngay."),
      p("A borrowing liability increases.", "Nợ vay tăng."),
      p("Earned revenue increases.", "Doanh thu đã thực hiện tăng."),
    ),
  },
  {
    key: "trial-balance-evidence",
    module: "principles-of-accounting-transactions",
    lesson: "textbook-trial-balance-v1",
    title: p(
      "What a balanced trial balance does not prove",
      "Bảng cân đối thử cân bằng chưa chứng minh điều gì?",
    ),
    opening: p(
      "Use source evidence, a journal entry and the ledger to diagnose a balanced but misclassified purchase.",
      "Dùng chứng từ, bút toán và sổ cái để tìm một khoản mua ghi sai tài khoản dù bảng cân đối thử vẫn cân.",
    ),
    theory: [
      s(
        p(
          "Journal, ledger and trial balance",
          "Nhật ký, sổ cái và bảng cân đối thử",
        ),
        p(
          "The journal preserves the event-by-event record. Posting puts amounts into each ledger account. A trial balance lists ledger balances and compares total debits with total credits. An unequal total is a signal to check postings or arithmetic. Equal totals only prove equality of recorded debits and credits, not completeness, classification or cut-off.",
          "Nhật ký ghi theo từng nghiệp vụ. Chuyển sổ đưa số tiền vào từng tài khoản sổ cái. Bảng cân đối thử liệt kê số dư và đối chiếu tổng Nợ với tổng Có. Nếu hai tổng lệch nhau, cần kiểm tra số học hoặc việc chuyển sổ. Nếu bằng nhau, mới biết tổng Nợ và Có đã ghi cân, chưa biết có ghi đủ, đúng tài khoản hay đúng kỳ không.",
        ),
      ),
      s(
        p(
          "Find the error with independent evidence",
          "Dùng chứng từ độc lập để tìm lỗi",
        ),
        p(
          "Trace a recorded entry to an invoice or receiving record to verify what was bought. Trace source documents forward to the ledger to find omissions. If the correct account was debited but the wrong expense or asset account was used on another entry, classify the correction against its actual effect, rather than moving both sides again.",
          "Lần từ bút toán đến hóa đơn hay phiếu nhận hàng để xác minh đã mua gì. Lần ngược từ tập chứng từ đến sổ để tìm nghiệp vụ bị bỏ sót. Nếu số tiền ở một bên đúng nhưng bên kia vào nhầm tài khoản chi phí hoặc tài sản, chỉ sửa tài khoản đã ghi sai; không ghi lại cả hai bên.",
        ),
      ),
    ],
    figure: {
      kind: "matrix",
      title: p(
        "One wrong account, balanced totals",
        "Sai một tài khoản nhưng hai tổng vẫn cân",
      ),
      caption: p(
        "A machine costing 18 million VND was paid in cash. Ignore tax and depreciation here.",
        "Mua máy 18 triệu đồng trả tiền ngay. Chưa xét thuế và khấu hao.",
      ),
      corner: p("Entry", "Bút toán"),
      columns: [p("Debit", "Ghi Nợ"), p("Credit", "Ghi Có")],
      rows: [
        {
          label: p("Incorrect posting", "Đã ghi sai"),
          cells: [
            p("Repairs 18", "Chi phí sửa chữa 18"),
            p("Cash 18", "Tiền 18"),
          ],
        },
        {
          label: p("Correct original entry", "Bút toán ban đầu đúng"),
          cells: [p("Equipment 18", "Thiết bị 18"), p("Cash 18", "Tiền 18")],
        },
        {
          label: p("Correction now", "Bút toán sửa"),
          cells: [
            p("Equipment 18", "Thiết bị 18"),
            p("Repairs 18", "Chi phí sửa chữa 18"),
          ],
        },
      ],
    },
    worked: p(
      "With the error, equipment and profit are both understated by 18 million before depreciation. Cash was recorded correctly. Debit equipment and credit repairs once to fix both affected accounts and leave cash unchanged.",
      "Khi ghi sai, giá trị thiết bị và lợi nhuận đều bị ghi thấp 18 triệu trước khấu hao. Tiền đã ghi đúng. Ghi Nợ Thiết bị và Có Chi phí sửa chữa một lần để sửa hai tài khoản bị ảnh hưởng, không đụng đến Tiền.",
    ),
    task: p(
      "A valid customer invoice for 12 million is omitted entirely. Will the trial balance detect it? Give the correction and one source-to-ledger check.",
      "Một hóa đơn bán chịu hợp lệ 12 triệu bị bỏ sót cả hai bên. Bảng cân đối thử có phát hiện được không? Nêu bút toán sửa và một cách lần chứng từ đến sổ.",
    ),
    solution: p(
      "No; neither debit nor credit was recorded. Debit Trade receivables 12 and credit Revenue 12 when recognition criteria are met. Match the sequential invoice or dispatch list to posted journal and ledger entries.",
      "Không, vì cả Nợ lẫn Có đều chưa ghi. Khi đủ điều kiện ghi nhận, ghi Nợ Phải thu khách hàng 12, Có Doanh thu 12. Đối chiếu danh sách hóa đơn đánh số liên tục hoặc danh sách giao hàng với nhật ký và sổ cái.",
    ),
    sources: [
      open(
        p(
          "OpenStax §3.6: prepare a trial balance",
          "OpenStax §3.6: Lập bảng cân đối thử",
        ),
        "3-6-prepare-a-trial-balance",
      ),
    ],
    check: choice(
      p(
        "Which error can leave total debits equal to total credits?",
        "Lỗi nào có thể khiến tổng Nợ và tổng Có vẫn bằng nhau?",
      ),
      0,
      p("Omitting an entire balanced entry", "Bỏ cả bút toán cân bằng"),
      p("Posting only the debit of a sale", "Chỉ ghi bên Nợ nghiệp vụ bán"),
      p("Adding 10 to only the credit total", "Cộng thêm 10 riêng vào tổng Có"),
    ),
    applied: multi(
      p(
        "A paid equipment purchase was booked entirely to repairs. Which steps fix the error without changing the confirmed bank movement?",
        "Mua thiết bị đã trả tiền nhưng ghi cả vào chi phí sửa chữa. Bước nào sửa lỗi mà không đổi số tiền ngân hàng đã xác nhận?",
      ),
      [1, 2],
      p("Credit Cash again.", "Ghi Có Tiền thêm lần nữa."),
      p("Debit Equipment.", "Ghi Nợ Thiết bị."),
      p("Credit Repairs expense.", "Ghi Có Chi phí sửa chữa."),
      p(
        "Delete the confirmed payment from the bank statement.",
        "Xóa khoản chi đã xác nhận khỏi sao kê.",
      ),
    ),
  },
  {
    key: "close-retained-earnings",
    module: "principles-of-accounting-closing",
    lesson: "textbook-closing-entries-v1",
    title: p(
      "Close the period without erasing obligations",
      "Khóa sổ kỳ này mà không xóa các nghĩa vụ còn lại",
    ),
    opening: p(
      "Run an adjusted trial balance through the close and explain why temporary accounts reset while permanent balances carry forward.",
      "Dùng số dư sau điều chỉnh để khóa sổ và giải thích vì sao tài khoản tạm thời về 0 còn số dư thường xuyên chuyển sang kỳ sau.",
    ),
    theory: [
      s(
        p(
          "Temporary and permanent accounts",
          "Tài khoản tạm thời và tài khoản thường xuyên",
        ),
        p(
          "Revenue and expense accounts measure performance for one period, so their balances are transferred and reset. In this corporation example, net income closes to retained earnings and dividends reduce retained earnings separately. Assets, liabilities and enduring equity accounts carry forward. Retained earnings is accumulated accounting equity, not a segregated cash account.",
          "Tài khoản doanh thu và chi phí đo kết quả của một kỳ nên phải kết chuyển rồi đưa số dư về 0. Trong ví dụ công ty cổ phần, lợi nhuận được kết chuyển vào lợi nhuận giữ lại, còn cổ tức làm giảm lợi nhuận giữ lại riêng. Tài sản, nợ phải trả và vốn chủ có số dư thường xuyên tiếp tục sang kỳ sau. Lợi nhuận giữ lại là một phần vốn chủ lũy kế theo kế toán, không phải một tài khoản tiền dành riêng.",
        ),
      ),
      s(
        p("Keep the order of work", "Giữ đúng thứ tự"),
        p(
          "Post adjustments, prepare statements from adjusted balances, post closing entries, then prepare a post-closing trial balance. An income summary account is a temporary bridge, not a required statement line. A remaining revenue balance after closing is evidence to investigate; a remaining wages payable balance may represent a real amount owed.",
          "Ghi các bút toán điều chỉnh, lập báo cáo từ số dư đã điều chỉnh, ghi bút toán khóa sổ rồi lập bảng cân đối thử sau khóa sổ. Tài khoản xác định kết quả chỉ dùng để kết chuyển, không phải một dòng bắt buộc trên báo cáo. Doanh thu còn số dư sau khóa sổ là dấu hiệu cần kiểm tra; lương phải trả còn số dư có thể là nghĩa vụ thực tế.",
        ),
      ),
    ],
    figure: {
      kind: "flow",
      title: p("The closing sequence", "Trình tự khóa sổ"),
      caption: p(
        "Each step uses the output from the preceding step. Million VND in the example.",
        "Mỗi bước dùng kết quả của bước trước. Đơn vị triệu đồng.",
      ),
      steps: [
        node(
          p("Report the period", "Lập báo cáo trong kỳ"),
          p(
            "Adjusted revenue 110 and expenses 75 give profit 35.",
            "Doanh thu đã điều chỉnh 110, chi phí 75, lợi nhuận 35.",
          ),
        ),
        node(
          p("Transfer temporary balances", "Kết chuyển tài khoản tạm thời"),
          p(
            "Add profit 35 to opening retained earnings 60; deduct dividends 12.",
            "Cộng lợi nhuận 35 vào số đầu kỳ 60; trừ cổ tức 12.",
          ),
        ),
        node(
          p(
            "Carry surviving balances forward",
            "Chuyển số dư còn lại sang kỳ sau",
          ),
          p(
            "Retained earnings is 83. Only permanent balances remain.",
            "Lợi nhuận giữ lại 83. Chỉ còn số dư tài khoản thường xuyên.",
          ),
        ),
      ],
    },
    worked: p(
      "Using Income Summary, debit revenue and credit summary 110; debit summary and credit expenses 75; debit summary and credit retained earnings 35. Clear the 12 dividend balance against retained earnings. Wages payable, if already booked, is not closed.",
      "Nếu dùng tài khoản xác định kết quả: ghi Nợ Doanh thu, Có Xác định kết quả 110; ghi Nợ Xác định kết quả, Có Chi phí 75; ghi Nợ Xác định kết quả, Có Lợi nhuận giữ lại 35. Kết chuyển số cổ tức 12 làm giảm lợi nhuận giữ lại. Khoản lương phải trả đã ghi nhận không bị khóa về 0.",
    ),
    task: p(
      "An omitted wage accrual of 8 million is found before statements and closing. Report revised profit and closing retained earnings. Does the accrued liability survive closing?",
      "Trước khi lập báo cáo và khóa sổ, phát hiện còn thiếu khoản lương phải trả 8 triệu. Tính lại lợi nhuận và lợi nhuận giữ lại cuối kỳ. Khoản nợ này có còn sau khóa sổ không?",
    ),
    solution: p(
      "Expenses rise to 83 and profit falls to 27. Closing retained earnings: 60 + 27 − 12 = 75 million. The unpaid wages liability carries forward until paid or otherwise settled.",
      "Chi phí lên 83, lợi nhuận giảm còn 27. Lợi nhuận giữ lại cuối kỳ là 60 + 27 − 12 = 75 triệu. Lương chưa trả vẫn là số dư nợ phải trả cho đến khi thanh toán hoặc xử lý nghĩa vụ.",
    ),
    sources: [
      open(
        p("OpenStax §5.1: closing entries", "OpenStax §5.1: Bút toán khóa sổ"),
        "5-1-describe-and-prepare-closing-entries-for-a-business",
      ),
    ],
    check: choice(
      p(
        "Which account normally remains after closing?",
        "Tài khoản nào thường còn số dư sau khóa sổ?",
      ),
      2,
      p("Service revenue", "Doanh thu dịch vụ"),
      p("Wages expense", "Chi phí lương"),
      p("Wages payable", "Lương phải trả"),
    ),
    applied: multi(
      p(
        "After posting closing entries, which balances should carry into the next period?",
        "Sau khi kết chuyển, số dư nào chuyển sang kỳ tiếp theo?",
      ),
      [0, 2],
      p("Accumulated depreciation", "Hao mòn lũy kế"),
      p("Depreciation expense", "Chi phí khấu hao"),
      p("Retained earnings", "Lợi nhuận giữ lại"),
      p("Service revenue", "Doanh thu dịch vụ"),
    ),
  },
  {
    key: "reconciliation-evidence",
    module: "principles-of-accounting-cash-receivables",
    lesson: "textbook-bank-reconcile-v1",
    title: p(
      "Reconcile bank timing differences and book omissions separately",
      "Tách chênh lệch do thời điểm ngân hàng với khoản chưa ghi sổ",
    ),
    opening: p(
      "Classify each reconciliation item by which side lacks it, determine what requires a new entry, and match both adjusted balances.",
      "Xác định mỗi khoản chênh lệch còn thiếu ở phía nào, khoản nào cần ghi sổ mới, rồi đối chiếu hai số dư đã điều chỉnh.",
    ),
    theory: [
      s(
        p(
          "Adjust both records to the same point",
          "Điều chỉnh hai nguồn về cùng một mốc",
        ),
        p(
          "A bank reconciliation explains why the statement balance differs from the company's ledger. Items already in the books but not processed by the bank, such as deposits in transit and outstanding payments, reconcile the bank side. Items already processed by the bank but not recorded by the firm, such as service fees or direct customer receipts, reconcile the book side. Check cut-off and bank errors separately.",
          "Đối chiếu ngân hàng giải thích vì sao số dư sao kê khác sổ của doanh nghiệp. Khoản đã ghi sổ nhưng ngân hàng chưa xử lý, như tiền nộp đang chuyển và khoản chi còn treo, được điều chỉnh phía sao kê. Khoản ngân hàng đã xử lý nhưng doanh nghiệp chưa ghi, như phí ngân hàng hay tiền khách chuyển thẳng, được điều chỉnh phía sổ. Kiểm tra thêm thời điểm khóa sổ và lỗi ngân hàng.",
        ),
      ),
      s(
        p(
          "Reconciliation is not itself posting",
          "Bảng đối chiếu không thay cho bút toán",
        ),
        p(
          "Post missing or incorrect book items with supporting evidence; do not post timing items twice. Independently verify outstanding transactions against later bank statements. An unexplained difference is not a balancing expense: investigate who recorded what and which period it belongs to.",
          "Ghi bổ sung hoặc sửa khoản sai trên sổ dựa vào chứng từ; không ghi lại khoản chỉ lệch thời điểm. Kiểm tra khoản còn treo với sao kê sau ngày khóa sổ. Chênh lệch chưa rõ nguyên nhân không phải chi phí để ép cho cân: cần xác minh ai đã ghi gì và đúng kỳ nào.",
        ),
      ),
    ],
    figure: {
      kind: "matrix",
      title: p(
        "Two paths to reconciled cash",
        "Hai phía đối chiếu về cùng số dư tiền",
      ),
      caption: p(
        "Hypothetical month-end, million VND. The final balances must agree.",
        "Cuối tháng giả định, đơn vị triệu đồng. Số dư sau điều chỉnh phải khớp.",
      ),
      corner: p("Stage", "Bước"),
      columns: [
        p("Bank statement", "Sao kê"),
        p("Company books", "Sổ doanh nghiệp"),
      ],
      rows: [
        {
          label: p("Unadjusted", "Chưa điều chỉnh"),
          cells: [v("92"), v("96")],
        },
        {
          label: p("Add", "Cộng"),
          cells: [
            p("Deposit in transit 8", "Tiền nộp đang chuyển 8"),
            p("Customer transfer 2", "Tiền khách chuyển 2"),
          ],
        },
        {
          label: p("Subtract", "Trừ"),
          cells: [
            p("Outstanding payment 5", "Khoản chi chưa xử lý 5"),
            p("Bank fee 3", "Phí ngân hàng 3"),
          ],
        },
        {
          label: p("Adjusted", "Đã điều chỉnh"),
          cells: [v("95"), v("95")],
          tone: "result",
        },
      ],
    },
    worked: p(
      "Book the customer's 2 million as debit Cash and credit Receivables if the invoice was already recognized. Book the 3 million fee as debit Bank expense and credit Cash. Do not book the deposit in transit or outstanding payment again. The adjusted cash is 95 million on both sides.",
      "Với 2 triệu khách chuyển, ghi Nợ Tiền và Có Phải thu nếu đã ghi nhận hóa đơn. Với phí 3 triệu, ghi Nợ Chi phí ngân hàng, Có Tiền. Không ghi lại tiền nộp đang chuyển hoặc khoản chi còn treo. Số dư sau điều chỉnh khớp nhau ở 95 triệu.",
    ),
    task: p(
      "A second bank fee of 1 million was included in the bank's posted transactions but missed when copying the closing bank balance into the table. The accurate bank balance is 91. Update both sides and list the additional entry.",
      "Một khoản phí 1 triệu nữa đã nằm trong sao kê nhưng bị bỏ qua khi chép số dư cuối vào bảng. Số dư sao kê đúng là 91. Tính lại hai phía và nêu bút toán bổ sung.",
    ),
    solution: p(
      "Bank: 91 + 8 − 5 = 94. Books: 96 + 2 − 3 − 1 = 94. Debit Bank expense 1; credit Cash 1. Do not deduct the same fee again from the accurate bank balance.",
      "Sao kê: 91 + 8 − 5 = 94. Sổ: 96 + 2 − 3 − 1 = 94. Ghi Nợ Chi phí ngân hàng 1, Có Tiền 1. Không trừ phí lần nữa khỏi số dư sao kê đã đúng.",
    ),
    sources: [
      open(
        p(
          "OpenStax §8.6: bank reconciliation",
          "OpenStax §8.6: Đối chiếu ngân hàng",
        ),
        "8-6-define-the-purpose-of-a-bank-reconciliation-and-prepare-a-bank-reconciliation-and-its-associated-journal-entries",
      ),
    ],
    check: choice(
      p(
        "A payment is already in the company's ledger but has not cleared the bank. Which side is adjusted?",
        "Khoản chi đã ghi trên sổ nhưng ngân hàng chưa xử lý. Điều chỉnh phía nào?",
      ),
      1,
      p("Company books only", "Chỉ phía sổ"),
      p("Bank statement side only", "Chỉ phía sao kê"),
      p("Add it to both sides", "Cộng vào cả hai phía"),
    ),
    applied: multi(
      p(
        "Which two reconciliations normally require a new company-side entry?",
        "Hai khoản đối chiếu nào thường cần bút toán mới phía doanh nghiệp?",
      ),
      [0, 3],
      p("An unrecorded bank fee", "Phí ngân hàng chưa ghi"),
      p(
        "A payment in the ledger that clears tomorrow",
        "Khoản chi đã ghi sổ, ngày mai mới xử lý",
      ),
      p("A deposit already posted in the ledger", "Tiền nộp đã ghi sổ"),
      p(
        "An unrecorded transfer from a customer on an existing invoice",
        "Khách chuyển tiền cho hóa đơn đã ghi nhưng chưa ghi thu",
      ),
    ),
  },
  {
    key: "asset-cost-boundary",
    module: "principles-of-accounting-capital",
    lesson: "textbook-asset-cost-v1",
    title: p(
      "Draw the boundary between asset cost and current expenses",
      "Xác định ranh giới giữa nguyên giá và chi phí trong kỳ",
    ),
    opening: p(
      "Build the equipment cost from invoices, then separate carrying value, depreciation expense and disposal proceeds.",
      "Lập nguyên giá thiết bị từ chứng từ rồi phân biệt giá trị còn lại, chi phí khấu hao và tiền thu khi thanh lý.",
    ),
    theory: [
      s(
        p(
          "Get the asset ready for intended use",
          "Đưa tài sản vào trạng thái sẵn sàng sử dụng",
        ),
        p(
          "Under this textbook example, the cost of equipment includes purchase price after discounts plus directly attributable costs needed to bring it to its intended location and usable condition. Ordinary maintenance after readiness is expensed. Depreciation allocates the depreciable amount over useful life; it is not an appraisal of market price. Use the entity's applicable accounting policy for an actual filing.",
          "Theo mô hình giáo trình, nguyên giá thiết bị gồm giá mua sau chiết khấu và khoản chi trực tiếp cần thiết để đưa thiết bị đến đúng nơi và sẵn sàng sử dụng. Bảo trì định kỳ sau đó là chi phí. Khấu hao phân bổ giá trị phải khấu hao trong thời gian sử dụng hữu ích, không phải định giá theo thị trường. Khi đọc hồ sơ thực tế, phải xem chính sách kế toán áp dụng.",
        ),
      ),
      s(
        p(
          "Depreciation and disposal answer different questions",
          "Khấu hao và thanh lý trả lời hai câu hỏi khác nhau",
        ),
        p(
          "Straight-line depreciation is (capitalized cost minus estimated residual value) divided by useful life. Carrying amount is cost less accumulated depreciation and any applicable impairment. Disposal gain or loss compares net disposal proceeds with carrying amount on the disposal date, after recording depreciation to that date.",
          "Khấu hao đường thẳng bằng nguyên giá trừ giá trị thu hồi ước tính, chia cho thời gian sử dụng hữu ích. Giá trị ghi sổ bằng nguyên giá trừ hao mòn lũy kế và khoản giảm giá trị nếu có. Lãi, lỗ thanh lý là chênh lệch giữa tiền thu thuần và giá trị ghi sổ tại ngày thanh lý, sau khi đã tính khấu hao đến ngày đó.",
        ),
      ),
    ],
    figure: {
      kind: "matrix",
      title: p(
        "Classify the equipment costs",
        "Phân loại các khoản liên quan đến thiết bị",
      ),
      caption: p(
        "Example in million VND; no recoverable taxes or impairment are modeled.",
        "Ví dụ theo triệu đồng; không xét thuế được khấu trừ hay giảm giá trị.",
      ),
      corner: p("Cost", "Khoản chi"),
      columns: [
        p("Capitalize", "Tính vào nguyên giá"),
        p("Expense now", "Ghi chi phí kỳ này"),
      ],
      rows: [
        {
          label: p("Equipment after discount", "Giá thiết bị sau chiết khấu"),
          cells: [v("100"), v("0")],
        },
        {
          label: p(
            "Freight and installation before readiness",
            "Vận chuyển và lắp đặt trước khi sẵn sàng",
          ),
          cells: [v("10"), v("0")],
        },
        {
          label: p(
            "Routine service after readiness",
            "Bảo dưỡng thường xuyên sau khi sẵn sàng",
          ),
          cells: [v("0"), v("6")],
        },
        {
          label: p("Total", "Tổng"),
          cells: [v("110"), v("6")],
          tone: "result",
        },
      ],
    },
    worked: p(
      "Cost is 110. Assume a 10 million residual value and a five-year useful life. One full year of straight-line depreciation is 20 and carrying amount is 90. The separate 6 million maintenance expense does not change this calculation.",
      "Nguyên giá là 110 triệu. Giả sử giá trị thu hồi 10 triệu và thời gian hữu ích 5 năm. Khấu hao đường thẳng một năm đủ là 20 triệu, giá trị ghi sổ còn 90 triệu. Khoản bảo dưỡng 6 triệu ghi chi phí riêng, không đổi phép tính khấu hao.",
    ),
    task: p(
      "Sell the machine for net proceeds of 68 million at the end of the second full year. Calculate carrying amount and the disposal result.",
      "Bán máy cuối năm thứ hai, thu ròng 68 triệu đồng. Tính giá trị ghi sổ và lãi hoặc lỗ thanh lý.",
    ),
    solution: p(
      "Accumulated depreciation is 40; carrying amount is 110 − 40 = 70. The disposal loss is 2 million. Remove equipment cost and accumulated depreciation, not just the net book balance from the equipment account.",
      "Hao mòn lũy kế là 40, giá trị ghi sổ 110 − 40 = 70. Lỗ thanh lý 2 triệu. Xóa nguyên giá thiết bị và hao mòn lũy kế ở hai tài khoản, không chỉ ghi giảm giá trị thuần vào tài khoản thiết bị.",
    ),
    sources: [
      open(
        p(
          "OpenStax §11.3: depreciation and capitalized costs",
          "OpenStax §11.3: Khấu hao và chi phí vốn hóa",
        ),
        "11-3-explain-and-apply-depreciation-methods-to-allocate-capitalized-costs",
      ),
    ],
    check: choice(
      p(
        "Which cost normally goes into equipment cost in the textbook example?",
        "Khoản nào thường được tính vào nguyên giá theo ví dụ giáo trình?",
      ),
      2,
      p(
        "Routine maintenance after readiness",
        "Bảo trì thường xuyên sau khi sẵn sàng",
      ),
      p("Advertising the finished output", "Quảng cáo sản phẩm sẽ làm ra"),
      p(
        "Installation to make equipment usable",
        "Lắp đặt để đưa thiết bị vào sử dụng",
      ),
    ),
    applied: multi(
      p(
        "At disposal, what belongs in calculating the gain or loss?",
        "Khi thanh lý, khoản nào dùng để tính lãi hoặc lỗ?",
      ),
      [1, 3],
      p(
        "Sales revenue of the company for the year",
        "Doanh thu bán hàng cả năm",
      ),
      p("Net disposal proceeds", "Tiền thu thanh lý sau chi phí"),
      p("Next year's forecast depreciation", "Khấu hao dự kiến năm sau"),
      p(
        "Carrying amount on the disposal date",
        "Giá trị ghi sổ tại ngày thanh lý",
      ),
    ),
  },
] satisfies readonly Clinic[];
