import { readingSection, type Locale } from "../reading-structure";
import {
  lessonRows,
  p,
  textbookMap,
  type TextbookSection,
} from "../textbook-path/model";
import {
  accountingId,
  accountingTransactionReadings as book,
} from "./textbook";
import { workshop } from "./transaction-workshop";

export const transactionsId = `${accountingId}-transactions`;
const title = p(
  "From transaction to trial balance",
  "Từ nghiệp vụ đến bảng cân đối thử",
);
const section: TextbookSection = {
  moduleId: transactionsId,
  introKey: "introduction",
  coreKeys: [],
  bookRange: p(
    "OpenStax, Chapter 3: Analyzing and recording transactions (sections 3.2–3.6).",
    "OpenStax, Chương 3: Phân tích và ghi sổ nghiệp vụ (mục 3.2–3.6).",
  ),
  map: p(
    "Recall assets = liabilities + equity and the distinction between earning revenue and receiving cash. Then learn normal balances, identify a recordable event and its accounts, write and post journal entries, and prepare and check an unadjusted trial balance. Work on paper or in a spreadsheet; no software is required.",
    "Ôn lại phương trình Tài sản = Nợ phải trả + Vốn chủ sở hữu và cách phân biệt lúc có doanh thu với lúc thu tiền. Sau đó, học bên có số dư thông thường của các tài khoản, xác định nghiệp vụ đủ căn cứ ghi sổ, định khoản và chuyển sổ cái, rồi lập và kiểm tra bảng cân đối thử chưa điều chỉnh. Có thể làm trên giấy hoặc bảng tính.",
  ),
  concepts: [
    {
      key: "debit-credit",
      after: "introduction",
      title: p(
        "Account types and the debit and credit sides",
        "Loại tài khoản và hai bên Nợ, Có",
      ),
      passage: book.equation,
      focus: p(
        "Trace why revenue increases equity and expenses decrease it, then compare normal balances by account type.",
        "Xem vì sao doanh thu làm tăng vốn chủ sở hữu còn chi phí làm giảm vốn. Sau đó đối chiếu bên có số dư thông thường của từng loại tài khoản.",
      ),
      theory: [
        [
          p(
            "An account groups changes to one item",
            "Mỗi tài khoản theo dõi biến động của một khoản mục",
          ),
          p(
            "An account keeps increases, decreases and a resulting balance for one item, such as Cash or Wages payable. A T-account is a sketch of that record: debits go on the left; credits go on the right. Neither word means good, bad, positive, or negative on its own. Accounts reflecting the same kind of item tend to increase on the same side.",
            "Một tài khoản tập hợp các khoản tăng, giảm và số dư của một mục, như Tiền hoặc Phải trả người lao động. Tài khoản chữ T minh họa cách trình bày: bên trái ghi Nợ, bên phải ghi Có. Từ Nợ ở đây không có nghĩa là đang mắc nợ; cũng không thể hiểu cứ ghi Có là tăng. Phải xác định loại tài khoản trước để biết ghi tăng ở bên nào.",
          ),
        ],
        [
          p("Which side increases the account?", "Ghi tăng ở bên nào?"),
          p(
            "| Accounts in this unit | Increase and usual balance | Decrease |\n| --- | --- | --- |\n| Assets, expenses, owner withdrawals | Debit | Credit |\n| Liabilities, owner capital, revenue | Credit | Debit |\n\nRevenue and expenses are tracked separately so profit can be measured before it becomes part of ending equity. Withdrawals reduce equity without reducing profit. Later you will see contra accounts, which are designed to offset another account and do not follow its usual side.",
            "| Nhóm tài khoản trong bài | Bên ghi tăng và thường có số dư | Bên ghi giảm |\n| --- | --- | --- |\n| Tài sản, chi phí, vốn chủ rút | Nợ | Có |\n| Nợ phải trả, vốn chủ góp, doanh thu | Có | Nợ |\n\nDoanh thu và chi phí được theo dõi riêng để tính lợi nhuận trước khi đưa lợi nhuận vào vốn chủ sở hữu cuối kỳ. Vốn chủ rút làm giảm vốn chủ sở hữu nhưng không làm giảm lợi nhuận. Các bài sau sẽ giới thiệu tài khoản điều chỉnh giảm: chúng dùng để đối trừ với tài khoản khác nên có bên số dư ngược với tài khoản được điều chỉnh.",
          ),
        ],
      ],
    },
    {
      key: "source-evidence",
      after: "introduction",
      title: p(
        "From source evidence to transaction analysis",
        "Từ chứng từ đến phân tích nghiệp vụ",
      ),
      passage: book.cycle,
      focus: p(
        "List the initial steps and identify what each step produces before the financial statements are prepared.",
        "Liệt kê các bước đầu của chu trình kế toán và xác định kết quả của từng bước trước khi lập báo cáo tài chính.",
      ),
      companion: {
        passage: book.analysis,
        focus: p(
          "For each event in the reading, separate what changes in the equation from whether any cash moves.",
          "Với mỗi nghiệp vụ trong phần đọc, xem những khoản nào thay đổi trong phương trình kế toán và có thực sự phát sinh thu, chi tiền không.",
        ),
      },
      theory: [
        [
          p("What happened, and when?", "Việc gì đã xảy ra, vào ngày nào?"),
          p(
            "Start with evidence rather than with the bank balance. An accepted delivery or service record helps identify whether performance already occurred. An invoice identifies what was billed; a bank record identifies payment and amount. Neither the invoice date nor the payment date alone proves when the service was performed. Match source records for the same event and keep the reference with the entry.",
            "Bắt đầu từ chứng từ, không suy ngược chỉ dựa vào số dư ngân hàng. Biên bản giao nhận hoặc nghiệm thu giúp xác định đã giao hàng hay làm xong dịch vụ chưa. Hóa đơn cho biết khoản đã lập hóa đơn; chứng từ ngân hàng cho biết số tiền và thời điểm thanh toán. Chỉ nhìn ngày hóa đơn hay ngày thu tiền thì chưa đủ để biết thời điểm hoàn thành dịch vụ. Đối chiếu chứng từ liên quan đến cùng một nghiệp vụ rồi lưu mã tham chiếu cùng bút toán.",
          ),
        ],
        [
          p(
            "Separate changes before choosing a side",
            "Xác định khoản tăng, giảm trước khi định khoản",
          ),
          p(
            "Identify the entity and date, name the affected accounts, decide whether each increases or decreases, and apply the debit or credit rule. An event can change more than two accounts. If a purchase is partly paid and partly owed, equipment increases by the full amount while cash decreases and a supplier liability increases. When a customer pays before the work is done, cash increases along with a liability to perform the work; revenue is not yet earned in these exercises.",
            "Xác định đơn vị và ngày ghi nhận, gọi tên các tài khoản liên quan, xét từng tài khoản tăng hay giảm rồi mới chọn bên Nợ hoặc Có. Một nghiệp vụ có thể ảnh hưởng hơn hai tài khoản. Nếu mua máy mới trả một phần, máy móc tăng đủ giá mua, tiền giảm và nợ nhà cung cấp tăng. Nếu khách trả tiền khi cơ sở chưa làm dịch vụ, tiền và nghĩa vụ thực hiện dịch vụ cùng tăng; theo giả định của bài, lúc này chưa ghi doanh thu.",
          ),
        ],
      ],
    },
    {
      key: "journal-ledger",
      after: "introduction",
      title: p(
        "Journal entries and posting to the ledger",
        "Ghi nhật ký và chuyển bút toán sang sổ cái",
      ),
      passage: book.journal,
      focus: p(
        "Follow one journal line to its T-account, keeping its amount, side, date and reference the same.",
        "Lần theo một dòng nhật ký sang tài khoản chữ T; kiểm tra số tiền, bên ghi, ngày và mã tham chiếu đều giữ nguyên.",
      ),
      theory: [
        [
          p(
            "The journal tells the story by date",
            "Sổ nhật ký ghi các nghiệp vụ theo ngày",
          ),
          p(
            "A journal entry records an entire event, its date, affected accounts, amounts, and a short explanation or reference. List debit lines before credit lines. Total debits must equal total credits for the entry, though there may be more lines on one side. Equality is a check on the mechanics, not proof that the accounts or date are right.",
            "Một bút toán trong nhật ký có ngày, các tài khoản liên quan, số tiền và diễn giải hoặc mã chứng từ. Ghi các dòng Nợ trước các dòng Có. Tổng tiền ghi Nợ phải bằng tổng tiền ghi Có trong bút toán, dù số dòng hai bên có thể khác nhau. Hai bên bằng nhau chỉ chứng tỏ bút toán cân về số tiền, chưa cho biết đã chọn đúng tài khoản hay đúng ngày chưa.",
          ),
        ],
        [
          p(
            "The ledger groups entries by account",
            "Sổ cái tập hợp phát sinh theo tài khoản",
          ),
          p(
            "Posting copies every line to the corresponding ledger account without changing sides. Keep the journal reference to trace a mistake both ways. To find the balance, compare total debits (including any debit opening balance) with total credits (including any credit opening balance). The balance is the difference, on the side with the larger total. If both totals are equal, the balance is zero.",
            "Khi chuyển sổ, đưa từng dòng vào đúng tài khoản trên sổ cái và giữ nguyên bên Nợ hoặc Có. Giữ mã bút toán để kiểm tra ngược từ sổ cái về nhật ký và ngược lại. Cộng từng bên, kể cả số dư đầu kỳ ở bên tương ứng, rồi lấy hai tổng trừ nhau. Tài khoản có số dư ở bên có tổng lớn hơn. Nếu hai tổng bằng nhau, số dư bằng không.",
          ),
        ],
      ],
    },
    {
      key: "trial-balance",
      after: "introduction",
      title: p(
        "The unadjusted trial balance and its limits",
        "Bảng cân đối thử chưa điều chỉnh và giới hạn kiểm tra",
      ),
      passage: book.trial,
      focus: p(
        "Compare the net account balances with the posting detail, then identify one error that equality alone cannot detect.",
        "So số dư từng tài khoản với các dòng phát sinh trên sổ cái. Tìm một lỗi mà việc kiểm tra hai cột bằng nhau không phát hiện được.",
      ),
      theory: [
        [
          p(
            "List balances rather than movements",
            "Liệt kê số dư, không cộng lại phát sinh",
          ),
          p(
            "An unadjusted trial balance lists ledger balances at a specified date before period-end adjustments. Put each nonzero balance in just one column, debit or credit. A cash account with 29 of debits and 11 of credits goes in the debit column as 18, not as 29 and 11. This is a worksheet for checking and preparing financial reports, not a balance sheet for external readers.",
            "Bảng cân đối thử chưa điều chỉnh liệt kê số dư sổ cái tại một ngày, trước khi ghi bút toán điều chỉnh cuối kỳ. Mỗi tài khoản có số dư khác 0 chỉ điền vào một cột, Nợ hoặc Có. Nếu Tiền có tổng Nợ 29 và tổng Có 11 thì ghi dư Nợ 18, không đưa cả 29 và 11 lên bảng. Bảng này dùng để kiểm tra và chuẩn bị báo cáo, không phải bảng cân đối kế toán gửi cho người đọc bên ngoài.",
          ),
        ],
        [
          p(
            "Investigate the difference and check the evidence",
            "Tìm nguyên nhân chênh lệch và đối chiếu chứng từ",
          ),
          p(
            "If totals differ, re-add the columns, compare the listed balances with the ledger, then trace any suspicious entries back to the journal. An amount posted to the wrong side changes the difference by twice that amount. Even when totals match, a missing transaction, duplicate entry, or incorrect account on the right side can go unnoticed. Use reconciliations and source evidence to test completeness and classification; never invent an entry to force agreement.",
            "Nếu hai cột lệch nhau, cộng lại từng cột, so số dư với sổ cái, rồi lần ngược các dòng đáng nghi về nhật ký. Một khoản chuyển nhầm sang bên đối diện làm chênh lệch bằng hai lần số tiền đó nếu không có lỗi khác. Ngay cả khi hai cột khớp, vẫn có thể bỏ sót nghiệp vụ, ghi trùng hoặc ghi nhầm tài khoản nhưng đúng bên. Phải đối chiếu chứng từ và kiểm tra sổ chi tiết để biết đã ghi đủ và phân loại đúng chưa; không tự đặt bút toán để ép hai bên cân.",
          ),
        ],
      ],
    },
  ],
  review: [
    [
      p(
        "Does a debit always mean cash increased? Explain using a supplier payment.",
        "Ghi Nợ có luôn nghĩa là tiền tăng không? Giải thích qua trường hợp trả tiền cho nhà cung cấp.",
      ),
      p(
        "No. A supplier payment reduces Accounts payable with a debit and reduces Cash with a credit. The side depends on the account and the direction of change.",
        "Không. Trả nợ nhà cung cấp thì ghi Nợ Phải trả người bán để giảm nợ và ghi Có Tiền để giảm tiền. Phải xét tài khoản nào tăng hay giảm mới chọn bên ghi.",
      ),
    ],
    [
      p(
        "A customer signs a quote on 29 June, prepays on 30 June and accepts all the work on 3 July. What is the June receipt?",
        "Khách ký báo giá ngày 29/6, trả trước ngày 30/6 và nghiệm thu toàn bộ ngày 3/7. Tiền nhận ngày 30/6 được ghi nhận là gì?",
      ),
      p(
        "Debit Cash and credit Customer advances in June. The quote and the cash receipt do not show completed work. Recognize the earned revenue in July and reduce the obligation then.",
        "Tháng 6, ghi Nợ Tiền và Có Tiền khách trả trước. Báo giá và phiếu thu không chứng minh đã hoàn thành dịch vụ. Đến tháng 7 mới ghi nhận doanh thu và giảm nghĩa vụ tương ứng.",
      ),
    ],
    [
      p(
        "How do you know whether one dated journal line reached the correct ledger?",
        "Làm sao biết một dòng nhật ký đã được chuyển đúng sang sổ cái?",
      ),
      p(
        "Find the journal reference in the named account and compare the date, amount and side. Then compare the net account balance, not the raw line, with the trial balance.",
        "Tìm mã bút toán trong sổ cái của đúng tài khoản, so ngày, số tiền và bên ghi. Sau đó đối chiếu số dư ròng của tài khoản, không phải số tiền của riêng dòng đó, với bảng cân đối thử.",
      ),
    ],
    [
      p(
        "Debit and credit totals match. Could an entire cash entry be missing? What record might help?",
        "Hai cột Nợ, Có bằng nhau. Có thể vẫn thiếu hẳn một nghiệp vụ thu, chi tiền không? Nên xem thêm chứng từ nào?",
      ),
      p(
        "Yes. Omitting both sides changes neither column total. Compare an independent cash or bank record with all linked journal entries, and investigate missing or unmatched amounts.",
        "Có. Nếu bỏ cả hai bên, tổng vẫn bằng nhau. So chứng từ tiền hoặc sao kê ngân hàng với các bút toán liên quan và kiểm tra khoản nào chưa tìm thấy trong sổ.",
      ),
    ],
    [
      p(
        "Why does a trial balance before adjustments not establish the final profit?",
        "Vì sao bảng cân đối thử trước điều chỉnh chưa cho biết lợi nhuận cuối cùng?",
      ),
      p(
        "It lists the net balances as currently posted. Some benefits may already have been consumed or obligations incurred before the related adjustments were made. The next unit checks what belongs in the reporting period.",
        "Bảng chỉ phản ánh số dư đã ghi sổ đến lúc lập. Có khoản đã sử dụng hoặc nghĩa vụ đã phát sinh nhưng chưa ghi điều chỉnh. Bài sau sẽ xác định phần doanh thu, chi phí thuộc kỳ báo cáo.",
      ),
    ],
  ],
  reviewLinks: [book.practice],
};

const { texts, review } = lessonRows(section);
const intro = (lang: Locale) =>
  [
    textbookMap(section, lang),
    readingSection(
      p("Learning outcomes", "Kết quả cần đạt"),
      p(
        "- Explain debits and credits using the account type and direction of change.\n- Journalize and post an event supported by source evidence.\n- Prepare an unadjusted trial balance and distinguish numerical agreement from accurate records.",
        "- Giải thích vì sao ghi Nợ hay Có dựa vào loại tài khoản và khoản tăng, giảm.\n- Lập bút toán dựa vào chứng từ rồi chuyển từng dòng sang sổ cái.\n- Lập bảng cân đối thử chưa điều chỉnh và giải thích vì sao hai cột cân chưa có nghĩa là sổ đã đúng.",
      )[lang],
      lang,
    ),
  ].join("\n\n");

export const accountingTransactions = {
  id: transactionsId,
  title: title[0],
  titleVi: title[1],
  lessons: [
    {
      key: section.introKey,
      title: title[0],
      titleVi: title[1],
      content: intro(0),
      contentVi: intro(1),
      estimatedMinutes: 6,
      type: "LESSON_INTRODUCTION" as const,
    },
    ...texts.map(({ after: _, ...row }) => ({
      ...row,
      type: "LESSON_TEXT" as const,
    })),
    {
      key: "june-workshop",
      title: "Workshop: Post a month of print-shop transactions",
      titleVi: "Thực hành: Ghi sổ tháng 6 cho xưởng in",
      content: workshop(0),
      contentVi: workshop(1),
      estimatedMinutes: 27,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
