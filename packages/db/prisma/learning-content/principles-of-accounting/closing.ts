import { readingSection, type Locale } from "../reading-structure";
import {
  lessonRows,
  p,
  textbookMap,
  type TextbookSection,
} from "../textbook-path/model";
import { closingWorkshop } from "./closing-workshop";
import { accountingClosingReadings as book, accountingId } from "./textbook";

export const closingId = `${accountingId}-closing`;
const title = p(
  "Completing the accounting cycle",
  "Hoàn tất chu trình kế toán",
);
const section: TextbookSection = {
  moduleId: closingId,
  introKey: "introduction",
  coreKeys: [],
  bookRange: p(
    "OpenStax, Chapter 5: Completing the accounting cycle; review §2.3 for the statements.",
    "OpenStax, Chương 5: Hoàn tất chu trình kế toán; ôn mục 2.3 để lập báo cáo.",
  ),
  map: p(
    "Start from the adjusted trial balance. Learn how the financial statements pass totals to one another, distinguish temporary and permanent accounts, apply closing entries, and verify opening balances for the next period. You should already know how to post an adjustment and compute the resulting account balance.",
    "Bắt đầu từ bảng cân đối thử sau điều chỉnh. Học cách đối chiếu số liệu giữa các báo cáo, phân biệt tài khoản tạm thời và thường xuyên, ghi bút toán khóa sổ rồi kiểm tra số dư đầu kỳ sau. Bạn cần biết cách chuyển bút toán điều chỉnh vào sổ cái và tính số dư sau khi ghi.",
  ),
  concepts: [
    {
      key: "statements-first",
      after: "introduction",
      title: p(
        "Prepare and link the financial statements before closing",
        "Lập và đối chiếu báo cáo tài chính trước khi khóa sổ",
      ),
      passage: book.statements,
      focus: p(
        "Follow net income from the income statement into the equity statement, then locate ending equity on the balance sheet.",
        "Lần theo lợi nhuận từ báo cáo kết quả hoạt động kinh doanh sang báo cáo biến động vốn, rồi tìm số vốn cuối kỳ trên bảng cân đối kế toán.",
      ),
      theory: [
        [
          p(
            "Use the adjusted balances while revenue and expenses are still available",
            "Dùng số dư sau điều chỉnh khi tài khoản doanh thu, chi phí vẫn còn số dư",
          ),
          p(
            "Report the adjusted revenue and expense balances for the period first. If expenses exceed revenue, use a negative result in the equity rollforward: ending equity = beginning equity + contributions + profit or loss − withdrawals. At the same reporting date, present assets and liabilities on the balance sheet and check that the reported difference equals ending equity. In this unit we build these three linked statements; the cash-flow statement gets its own later unit.",
            "Trước hết, dùng số dư doanh thu và chi phí sau điều chỉnh để lập báo cáo kết quả trong kỳ. Nếu chi phí cao hơn doanh thu, đưa số lỗ với dấu âm vào công thức: vốn chủ sở hữu cuối kỳ = vốn đầu kỳ + vốn góp thêm + lãi hoặc lỗ trong kỳ − vốn chủ rút. Trên bảng cân đối kế toán cùng ngày, kiểm tra tổng tài sản trừ nợ phải trả có bằng số vốn cuối kỳ không. Phần này lập ba báo cáo liên kết với nhau; báo cáo lưu chuyển tiền tệ sẽ học riêng ở phần sau.",
          ),
        ],
        [
          p(
            "The same balance can be presented differently in each report",
            "Cùng một số dư có thể được trình bày khác nhau giữa các bảng",
          ),
          p(
            "An adjusted trial balance lists Equipment at cost as a debit and Accumulated depreciation as a credit. The balance sheet deducts the second from the first to show the machine's carrying amount. Revenue and expenses belong to a period; assets, liabilities and ending equity describe a position at a date. Do not label a column total from the trial balance as the business's total assets.",
            "Trên bảng cân đối thử sau điều chỉnh, nguyên giá Máy móc ở bên Nợ và Khấu hao lũy kế ở bên Có. Trên bảng cân đối kế toán, lấy nguyên giá trừ khấu hao lũy kế để trình bày giá trị còn lại. Doanh thu và chi phí tính trong kỳ; tài sản, nợ phải trả và vốn chủ sở hữu cuối kỳ phản ánh tình hình tại một ngày. Không dùng tổng một cột trên bảng cân đối thử làm tổng tài sản của đơn vị.",
          ),
        ],
      ],
    },
    {
      key: "account-lifetimes",
      after: "introduction",
      title: p(
        "Temporary accounts and permanent balances",
        "Tài khoản tạm thời và tài khoản chuyển số dư sang kỳ sau",
      ),
      passage: book.entries,
      focus: p(
        "Identify balances the textbook clears and balances it carries forward. Map dividends and retained earnings in the corporate example to withdrawals and owner capital in our sole-owner model, without treating them as interchangeable legal concepts.",
        "Xác định tài khoản được kết chuyển hết và tài khoản chuyển số dư sang kỳ sau. Sách dùng cổ tức và lợi nhuận giữ lại trong ví dụ công ty; bài này dùng vốn chủ rút và tài khoản vốn của cơ sở một chủ. Hãy đối chiếu vai trò trong quy trình khóa sổ, không coi đây là các khái niệm pháp lý giống nhau.",
      ),
      theory: [
        [
          p("Measure each period separately", "Đo kết quả riêng từng kỳ"),
          p(
            "Revenue and expenses are temporary accounts. They measure activity for one period and start the next period at zero. Owner withdrawals also reset in the sole-owner model, but they are not expenses. Income summary is a temporary clearing account: it takes revenue and expenses during closing, then its net balance transfers to owner capital. It is not a separate income statement line.",
            "Doanh thu và chi phí là tài khoản tạm thời, dùng để đo hoạt động của một kỳ và bắt đầu kỳ mới với số dư 0. Tài khoản Vốn chủ rút cũng về 0 trong mô hình một chủ, nhưng khoản rút không phải chi phí. Tài khoản Xác định kết quả kinh doanh nhận số kết chuyển doanh thu, chi phí, rồi chuyển số lãi hoặc lỗ vào vốn chủ sở hữu. Đây không phải một dòng doanh thu hay chi phí riêng trên báo cáo.",
          ),
        ],
        [
          p(
            "Carry forward balances that still exist",
            "Chuyển sang kỳ sau các số dư vẫn còn",
          ),
          p(
            "Cash, receivables, equipment, accumulated depreciation, obligations and owner capital carry forward. Amounts do not disappear just because the calendar changes. Customer advances stay a liability until the promised work is performed or the obligation is settled. Owner capital is a continuing account: closing moves profit or loss and drawings into this balance instead of treating those amounts as cash.",
            "Tiền, phải thu, máy móc, khấu hao lũy kế, nợ phải trả và vốn chủ sở hữu chuyển số dư sang kỳ sau. Sang tháng mới không làm các khoản này biến mất. Tiền khách trả trước vẫn là nợ phải trả cho đến khi thực hiện dịch vụ hoặc xử lý xong nghĩa vụ. Vốn chủ sở hữu là tài khoản có số dư chuyển tiếp: khóa sổ đưa lãi, lỗ và vốn chủ rút vào số dư này, không ghi thêm khoản thu hay chi tiền nào.",
          ),
        ],
      ],
    },
    {
      key: "closing-entries",
      after: "introduction",
      title: p(
        "Closing entries for profit, loss and withdrawals",
        "Kết chuyển lãi, lỗ và vốn chủ rút",
      ),
      passage: book.entries,
      focus: p(
        "Trace the balance in Income summary after closing revenue and expenses. Compare which side must be used to clear a profit versus a loss.",
        "Tính số dư của tài khoản Xác định kết quả kinh doanh sau khi kết chuyển doanh thu và chi phí. So sánh bên ghi để đưa tài khoản về 0 khi lãi và khi lỗ.",
      ),
      theory: [
        [
          p(
            "Use the opposite side to clear a temporary balance",
            "Ghi vào bên đối diện để đưa số dư tạm thời về 0",
          ),
          p(
            "For a normal credit balance in Revenue, debit Revenue and credit Income summary. For debit balances in Expenses, debit Income summary and credit each expense account. The resulting credit balance of Income summary represents profit; its debit balance represents loss. Clear that balance next, using a credit to Owner capital for profit or a debit for loss. If there is no net result, no transfer is needed.",
            "Doanh thu thường dư Có: ghi Nợ Doanh thu và Có Xác định kết quả kinh doanh để kết chuyển. Chi phí thường dư Nợ: ghi Nợ Xác định kết quả kinh doanh và Có từng tài khoản chi phí. Sau hai bước, tài khoản xác định kết quả dư Có nếu lãi, dư Nợ nếu lỗ. Kết chuyển tiếp để đưa số dư này về 0: có lãi thì ghi Có Vốn chủ sở hữu, bị lỗ thì ghi Nợ Vốn chủ sở hữu. Nếu kết quả bằng 0, không có số tiền cần kết chuyển ở bước này.",
          ),
        ],
        [
          p("Close withdrawals separately", "Kết chuyển vốn chủ rút riêng"),
          p(
            "A withdrawal already reduced cash or another asset when it occurred. At close, debit Owner capital and credit Withdrawals for its recorded debit balance. Do not run it through Income summary: doing so would distort the distinction between performance and distributions. The course uses this sole-owner teaching ledger, not a statutory Vietnamese journal or chart of accounts.",
            "Khi chủ rút vốn, tiền hoặc tài sản đã giảm ở bút toán ban đầu. Đến lúc khóa sổ, ghi Nợ Vốn chủ sở hữu và Có Vốn chủ rút bằng số đang dư Nợ. Không đưa khoản rút qua tài khoản Xác định kết quả kinh doanh: như vậy sẽ lẫn kết quả kinh doanh với khoản phân phối cho chủ. Đây là mô hình sổ học tập cho cơ sở một chủ, không phải mẫu sổ hay hệ thống tài khoản bắt buộc tại Việt Nam.",
          ),
        ],
      ],
    },
    {
      key: "post-closing",
      after: "introduction",
      title: p(
        "Check the post-closing trial balance and reopen",
        "Kiểm tra bảng cân đối thử sau khóa sổ và chuyển kỳ",
      ),
      passage: book.trial,
      focus: p(
        "Check which balances remain and why there are no income-statement accounts in the post-closing table.",
        "Xem những số dư nào được giữ lại và vì sao bảng sau khóa sổ không còn tài khoản doanh thu, chi phí.",
      ),
      companion: {
        passage: book.cycle,
        focus: p(
          "Trace the full cycle once and mark the point at which the statements are prepared.",
          "Lần theo toàn bộ chu trình một lượt và đánh dấu bước lập báo cáo tài chính.",
        ),
      },
      theory: [
        [
          p(
            "Check both the totals and the kinds of accounts",
            "Kiểm tra cả tổng hai cột lẫn loại tài khoản",
          ),
          p(
            "List only nonzero permanent balances after posting the closing entries. The debit and credit totals should agree, and no temporary account should appear with a nonzero balance. Reconcile updated owner capital to the equity statement. If a revenue account still has a balance, trace its closing entry; equal column totals are not evidence that closing is complete.",
            "Sau khi chuyển các bút toán khóa sổ, chỉ liệt kê tài khoản thường xuyên có số dư khác 0. Tổng Nợ và Có phải bằng nhau, đồng thời không còn số dư ở tài khoản tạm thời. Đối chiếu số Vốn chủ sở hữu sau khóa sổ với báo cáo biến động vốn. Nếu Doanh thu vẫn còn số dư, lần lại bút toán kết chuyển; hai cột cân không chứng minh rằng đã khóa sổ xong.",
          ),
        ],
        [
          p(
            "Opening the next period is not a sale or a cash receipt",
            "Chuyển số dư sang kỳ sau không tạo doanh thu hay dòng tiền",
          ),
          p(
            "Begin the next period with the retained permanent balances. A later collection of a receivable reduces the claim and increases cash; it does not earn last month's revenue again. A later service against an advance can earn revenue then because the service is delivered then, not because the balance was carried forward.",
            "Đầu kỳ sau, dùng số dư chuyển tiếp của các tài khoản thường xuyên. Khi thu khoản phải thu kỳ trước, ghi giảm phải thu và tăng Tiền, không ghi lại doanh thu kỳ trước. Nếu kỳ sau mới hoàn thành dịch vụ khách đã trả trước, doanh thu phát sinh khi thực hiện dịch vụ, không phải do đã chuyển số dư sang kỳ mới.",
          ),
        ],
      ],
    },
  ],
  review: [
    [
      p(
        "Why prepare the income statement before posting closing entries?",
        "Vì sao lập báo cáo kết quả hoạt động kinh doanh trước khi ghi bút toán khóa sổ?",
      ),
      p(
        "It uses the adjusted revenue and expense balances of the period. Closing then clears those individual balances for the next period.",
        "Báo cáo cần số dư doanh thu, chi phí của kỳ này sau điều chỉnh. Sau đó mới kết chuyển để đưa số dư từng tài khoản về 0 cho kỳ sau.",
      ),
    ],
    [
      p(
        "Does a debit balance in Income summary after closing revenue and expenses represent a profit?",
        "Sau khi kết chuyển doanh thu, chi phí, tài khoản Xác định kết quả kinh doanh dư Nợ. Cơ sở có lãi không?",
      ),
      p(
        "No. Expenses exceeded revenue. Credit Income summary and debit Owner capital to transfer the loss and clear the account.",
        "Không. Chi phí lớn hơn doanh thu. Ghi Có Xác định kết quả kinh doanh và Nợ Vốn chủ sở hữu để chuyển số lỗ và đưa tài khoản này về 0.",
      ),
    ],
    [
      p(
        "What should happen to accumulated depreciation at close?",
        "Khi khóa sổ, số dư Khấu hao lũy kế được xử lý thế nào?",
      ),
      p(
        "Carry it forward. Depreciation expense is temporary, but accumulated depreciation offsets the cost of the equipment for as long as the equipment remains on these books.",
        "Chuyển số dư sang kỳ sau. Chi phí khấu hao là khoản của từng kỳ; khấu hao lũy kế vẫn điều chỉnh giảm nguyên giá khi máy còn được theo dõi trên sổ.",
      ),
    ],
    [
      p(
        "Can a post-closing trial balance agree when the revenue closing entry was omitted?",
        "Nếu bỏ sót cả bút toán kết chuyển doanh thu, hai cột sau khóa sổ có thể vẫn bằng nhau không?",
      ),
      p(
        "Yes. Omitting both sides preserves arithmetic equality. Find the uncleared revenue balance and reconcile the owner capital balance to the equity statement.",
        "Có. Bỏ cả hai bên không làm lệch tổng Nợ, Có. Kiểm tra xem Doanh thu còn số dư không và đối chiếu Vốn chủ sở hữu với số cuối kỳ trên báo cáo.",
      ),
    ],
    [
      p(
        "Why doesn't a withdrawal reduce operating profit?",
        "Vì sao vốn chủ rút không làm giảm lợi nhuận kinh doanh?",
      ),
      p(
        "It is a distribution to the owner, not a cost of providing goods or services. It reduces ending equity separately from net income.",
        "Đây là khoản phân phối cho chủ, không phải chi phí để cung cấp hàng hóa hay dịch vụ. Vốn chủ sở hữu cuối kỳ giảm do khoản rút, tách riêng khỏi lợi nhuận.",
      ),
    ],
  ],
  reviewLinks: [book.practice],
};

const { texts, review } = lessonRows(section);
function intro(lang: Locale) {
  return [
    textbookMap(section, lang),
    readingSection(
      p("Learning outcomes", "Kết quả cần đạt"),
      p(
        "- Link net income and ending equity across three reports.\n- Choose the closing entries for a profit, a loss, and a withdrawal.\n- Verify the post-closing balances and explain what carries into the new period.",
        "- Đối chiếu lợi nhuận và vốn chủ sở hữu cuối kỳ giữa ba báo cáo.\n- Chọn bút toán kết chuyển khi có lãi, khi bị lỗ và khi chủ rút vốn.\n- Kiểm tra bảng cân đối thử sau khóa sổ và giải thích số dư nào chuyển sang kỳ sau.",
      )[lang],
      lang,
    ),
  ].join("\n\n");
}

export const accountingClosing = {
  id: closingId,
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
      key: "june-closing-workshop",
      title: "Workshop: Close the print shop's June books",
      titleVi: "Thực hành: Khóa sổ tháng 6 của xưởng in",
      content: closingWorkshop(0),
      contentVi: closingWorkshop(1),
      estimatedMinutes: 30,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
