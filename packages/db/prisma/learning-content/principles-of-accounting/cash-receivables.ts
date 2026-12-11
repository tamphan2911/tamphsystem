import { readingSection, type Locale } from "../reading-structure";
import {
  lessonRows,
  p,
  textbookMap,
  type TextbookSection,
} from "../textbook-path/model";
import { allowanceWorkshop, bankWorkshop } from "./cash-workshops";
import { accountingId, accountingCashReadings as book } from "./textbook";

export const cashReceivablesId = `${accountingId}-cash-receivables`;
const title = p(
  "Cash controls, bank reconciliation and receivables",
  "Kiểm soát tiền, đối chiếu ngân hàng và khoản phải thu",
);
const section: TextbookSection = {
  moduleId: cashReceivablesId,
  introKey: "introduction",
  coreKeys: [],
  bookRange: p(
    "OpenStax, Chapters 8–9: Internal controls, cash, and receivables.",
    "OpenStax, Chương 8–9: Kiểm soát nội bộ, tiền và các khoản phải thu.",
  ),
  map: p(
    "Begin with duties and evidence, then reconcile bank and book balances, estimate the allowance for doubtful accounts, and apply it to a write-off. Review debits and credits for cash and receivables before starting. The workshops need no programming.",
    "Bắt đầu với phân công trách nhiệm và bằng chứng kiểm soát. Sau đó đối chiếu sổ Tiền với sao kê, ước tính dự phòng phải thu khó đòi và dùng dự phòng khi xóa sổ. Trước khi học, ôn cách ghi Nợ, Có của Tiền và Phải thu khách hàng. Bài thực hành không cần lập trình.",
  ),
  concepts: [
    {
      key: "cash-controls",
      after: "introduction",
      title: p(
        "Who authorizes, handles, records and checks cash?",
        "Ai duyệt, giữ, ghi sổ và kiểm tra tiền?",
      ),
      passage: book.controls,
      focus: p(
        "Identify the purposes of internal control and why even good controls cannot guarantee accuracy.",
        "Xác định mục đích kiểm soát nội bộ và vì sao kiểm soát tốt vẫn không bảo đảm số liệu luôn đúng.",
      ),
      companion: {
        passage: book.roles,
        focus: p(
          "Find a separation-of-duties example and explain what independent evidence the reviewer should see.",
          "Tìm ví dụ phân chia nhiệm vụ và nêu chứng từ độc lập người kiểm tra cần có.",
        ),
      },
      theory: [
        [
          p(
            "Make authorization, custody and recording visible",
            "Phân rõ việc duyệt, giữ tiền và ghi sổ",
          ),
          p(
            "Internal control is a set of practices that helps protect assets and make records reliable. Authorization decides who may approve a receipt, payment or refund. Custody includes possession of cash or the ability to move funds. Recording puts the transaction in the ledger. Reconciliation independently compares that record with evidence. Giving one person all four duties makes an error harder to prevent or detect.",
            "Kiểm soát nội bộ gồm các biện pháp bảo vệ tài sản và giúp số liệu đáng tin cậy. Người có quyền phê duyệt quyết định khoản nào được thu, chi hoặc hoàn. Người giữ tiền có thể cầm tiền mặt hoặc thực hiện chuyển tiền. Người ghi sổ cập nhật nghiệp vụ. Người đối chiếu độc lập so sổ với chứng từ, chẳng hạn sao kê. Nếu giao hết cho một người thì khó ngăn ngừa và phát hiện sai sót hơn.",
          ),
        ],
        [
          p(
            "Controls need evidence and follow-up",
            "Có thực hiện, có bằng chứng và có theo dõi",
          ),
          p(
            "An approval before release can prevent an unauthorized payment. An independent reconciliation can detect a discrepancy later. Both should leave evidence: a dated approval, bank records obtained separately, and a review of unresolved items. Small teams may compensate when they cannot separate every task: for example, have an owner who did not prepare the payment review the original statement and exceptions. No control guarantees error-free records; oversight and follow-up remain necessary.",
            "Duyệt trước khi chi giúp ngăn khoản chưa được phép. Đối chiếu độc lập giúp phát hiện chênh lệch sau đó. Cả hai cần có dấu vết: phê duyệt có ngày, sao kê lấy từ nguồn độc lập và danh sách khoản chưa xử lý. Nếu cơ sở nhỏ không tách được hết các việc, có thể bù bằng bước kiểm tra của chủ không tham gia lập lệnh chi: xem sao kê gốc và kiểm tra khoản chưa khớp. Không kiểm soát nào bảo đảm sổ không có lỗi; vẫn cần rà soát và theo dõi.",
          ),
        ],
      ],
    },
    {
      key: "bank-reconcile",
      after: "introduction",
      title: p(
        "Reconcile the bank statement and the ledger",
        "Đối chiếu sao kê ngân hàng với sổ Tiền",
      ),
      passage: book.reconciliation,
      focus: p(
        "Mark the items that adjust the statement side and the entries needed for the book side.",
        "Đánh dấu khoản nào điều chỉnh phía sao kê, khoản nào cần ghi thêm vào sổ.",
      ),
      theory: [
        [
          p(
            "Use the same cut-off and match individual items",
            "Dùng cùng ngày chốt và so từng giao dịch",
          ),
          p(
            "Begin with the statement and the business ledger at the same date. Match deposits and payments by amount, reference, and date, not just by total. On the bank side, add deposits already recorded by the business but not by the bank; subtract payments already recorded by the business but not cleared by the bank. These timing items normally need no repeat journal entry. An actual bank error goes on the statement side while the business asks the bank to correct it.",
            "Lấy sao kê và sổ Tiền tại cùng một ngày. So khoản nộp, khoản chi theo số tiền, mã tham chiếu và ngày, không chỉ so tổng. Phía sao kê cộng tiền cơ sở đã ghi nộp nhưng ngân hàng chưa ghi Có; trừ khoản cơ sở đã ghi chi nhưng ngân hàng chưa thanh toán. Thông thường không ghi lại các khoản lệch thời điểm này. Nếu ngân hàng ghi sai, điều chỉnh ở phía sao kê và đề nghị ngân hàng sửa.",
          ),
        ],
        [
          p(
            "Update the books only for valid differences",
            "Chỉ ghi vào sổ những chênh lệch thực sự cần cập nhật",
          ),
          p(
            "A valid customer transfer on the statement but not in the ledger increases book Cash; a bank fee or returned collection reduces it. Choose the other account using the evidence. A returned collection of an old customer debt normally restores the receivable, not a reduction in sales. Investigate unexplained differences rather than using a balancing plug. Compare the adjusted totals and track outstanding items to later clearance.",
            "Khoản khách chuyển tiền hợp lệ có trên sao kê nhưng thiếu trong sổ làm tăng Tiền trên sổ. Phí ngân hàng hoặc khoản thu bị ngân hàng đảo làm giảm Tiền. Chọn tài khoản đối ứng theo chứng từ. Nếu khoản thu nợ cũ bị trả lại, thường khôi phục Phải thu khách hàng chứ không giảm doanh thu. Tìm nguyên nhân khoản chưa khớp, không tự đặt một khoản để ép cân. So hai số dư sau điều chỉnh và theo dõi các khoản chưa qua ngân hàng đến khi hoàn tất.",
          ),
        ],
      ],
    },
    {
      key: "receivable-allowance",
      after: "introduction",
      title: p(
        "Estimate the receivables allowance and carrying amount",
        "Ước tính dự phòng và giá trị phải thu thuần",
      ),
      passage: book.allowance,
      focus: p(
        "Follow the aging approach. Mark the required ending credit before calculating the adjustment from the current balance.",
        "Theo dõi cách dùng bảng tuổi nợ. Xác định số dư Có cần có cuối kỳ trước khi tính số điều chỉnh từ số dư hiện tại.",
      ),
      theory: [
        [
          p(
            "Gross receivables are not cash expected with certainty",
            "Phải thu gộp không phải số tiền chắc chắn thu được",
          ),
          p(
            "Gross receivables show what customers owe. The allowance is a contra-asset, normally with a credit balance, used to deduct estimated uncollectible amounts. Gross receivables less the allowance gives net receivables in these examples. An aging schedule classifies open invoices by how long they are overdue; estimate each group's uncollectible amount using the given loss rate and sum the groups. Rates should reflect the evidence rather than being assumed constant.",
            "Phải thu gộp là số khách còn nợ. Dự phòng phải thu khó đòi là tài khoản điều chỉnh giảm tài sản, thường dư Có, phản ánh số ước tính không thu được. Phải thu thuần trong bài bằng phải thu gộp trừ dự phòng. Bảng tuổi nợ chia hóa đơn chưa thu theo thời gian quá hạn; lấy số dư từng nhóm nhân tỷ lệ ước tính khó thu rồi cộng lại. Cần dựa vào bằng chứng để cập nhật tỷ lệ, không mặc định luôn giữ nguyên.",
          ),
        ],
        [
          p(
            "A target balance is different from this period's expense",
            "Số dư cần có khác chi phí điều chỉnh trong kỳ",
          ),
          p(
            "An aging approach estimates the required ending credit balance in the allowance. If the required credit is 10 and the existing credit is 4, increase the allowance by 6. If the allowance instead has a debit balance of 1 after write-offs, credit 11 to reach the same target. A percentage-of-sales approach in the textbook estimates the expense directly; do not apply the aging adjustment formula to that method.",
            "Theo cách lập bảng tuổi nợ, kết quả ước tính là số dư Có dự phòng cần có cuối kỳ. Nếu cần dư Có 10 và hiện đã dư Có 4, ghi tăng dự phòng 6. Nếu sau khi xóa sổ tài khoản lại đang dư Nợ 1, phải ghi Có 11 mới đạt dư Có 10. Cách tính theo tỷ lệ doanh thu trong sách ước tính chi phí trực tiếp; không lấy công thức điều chỉnh theo tuổi nợ áp cho cách đó.",
          ),
        ],
      ],
    },
    {
      key: "write-off",
      after: "introduction",
      title: p(
        "Write off a specific balance without counting the loss twice",
        "Xóa sổ một khoản nợ mà không ghi chi phí hai lần",
      ),
      passage: book.allowance,
      focus: p(
        "Compare the entry to establish the allowance with the entry to write off a customer balance.",
        "So bút toán lập dự phòng với bút toán xóa sổ một khoản phải thu cụ thể.",
      ),
      theory: [
        [
          p(
            "Recognize the estimate first, then use it when needed",
            "Ước tính trước, sử dụng dự phòng khi có khoản phải xóa sổ",
          ),
          p(
            "Under the allowance method used here, an increase in the estimate debits Bad debt expense and credits the allowance. An approved write-off then debits Allowance and credits Accounts receivable for the named balance. Gross receivables and the allowance fall by the same amount, so that write-off alone does not change net receivables or create another expense. Keep the approval and customer-level reference separate from the estimate.",
            "Theo phương pháp dự phòng dùng trong bài, khi tăng ước tính ghi Nợ Chi phí nợ khó đòi, Có Dự phòng. Khi duyệt xóa sổ một khoản cụ thể, ghi Nợ Dự phòng, Có Phải thu khách hàng theo số của khách đó. Phải thu gộp và dự phòng giảm cùng một số tiền, nên riêng bút toán xóa sổ không đổi phải thu thuần và không tạo thêm chi phí. Lưu phê duyệt và mã của khoản nợ riêng với bảng ước tính.",
          ),
        ],
        [
          p(
            "A later recovery and a new estimate are separate events",
            "Thu hồi sau xóa sổ và ước tính lại là hai việc khác nhau",
          ),
          p(
            "In the textbook's allowance example, recovery first restores the previously deleted receivable and the allowance for the amount to be collected, then records Cash against that receivable. It is not a new credit sale. Separately, update the overall allowance at the next reporting date if payment patterns or specific account evidence changed. This unit teaches the bookkeeping model, not domestic tax rules for deducting or writing off debts.",
            "Theo ví dụ dùng dự phòng trong sách, khi thu lại khoản đã xóa sổ, trước hết khôi phục Phải thu và Dự phòng theo số sẽ thu, rồi ghi thu Tiền và giảm Phải thu. Đây không phải bán chịu lần mới. Riêng tại ngày báo cáo sau, cập nhật dự phòng chung nếu tình hình thanh toán hoặc thông tin về khoản nợ thay đổi. Bài này dạy mô hình ghi sổ, không hướng dẫn thủ tục xóa nợ hay khấu trừ thuế trong nước.",
          ),
        ],
      ],
    },
  ],
  review: [
    [
      p(
        "Why should the person who records a payment not be the only one to reconcile it?",
        "Vì sao người ghi sổ khoản chi không nên là người duy nhất đối chiếu khoản đó?",
      ),
      p(
        "Independent review can compare the original bank evidence with the authorized payment and challenge mistakes or unexplained changes without relying only on the record created by the same person.",
        "Người kiểm tra độc lập có thể so sao kê gốc với khoản đã duyệt và kiểm tra lỗi hay thay đổi bất thường, thay vì chỉ dựa vào sổ do chính người ghi khoản đó lập.",
      ),
    ],
    [
      p(
        "An issued payment clears the bank next month. Must the business credit Cash again?",
        "Khoản chi đã ghi, tháng sau ngân hàng mới thanh toán. Cơ sở có phải ghi Có Tiền lần nữa không?",
      ),
      p(
        "No, if its first posting was right. Subtract it on the bank side and check the later clearance. A second entry would record the same payment twice.",
        "Không, nếu đã ghi đúng lần đầu. Trừ khoản đó ở phía sao kê khi đối chiếu và kiểm tra lúc ngân hàng thanh toán. Ghi Có lần nữa sẽ trùng khoản chi.",
      ),
    ],
    [
      p(
        "Why is a reversed customer collection not a second sale or a sales return?",
        "Vì sao khoản thu bị đảo không phải doanh thu mới hay hàng bán bị trả lại?",
      ),
      p(
        "The creditor has not collected the old debt, but the underlying sale has not been canceled. Restore the receivable and reduce cash.",
        "Cơ sở chưa thu được khoản nợ cũ, nhưng giao dịch bán gốc không bị hủy. Ghi tăng phải thu và giảm Tiền.",
      ),
    ],
    [
      p(
        "Aging calls for a credit allowance of 8 and the current credit balance is 2. What does the 6 represent?",
        "Bảng tuổi nợ yêu cầu dự phòng dư Có 8, hiện dư Có 2. Số 6 là khoản gì?",
      ),
      p(
        "It is the current increase in allowance and expense, not the new total allowance. After posting 6, the credit balance is 8.",
        "Đó là phần tăng dự phòng và chi phí kỳ này, không phải tổng dự phòng mới. Sau khi ghi Có 6, dự phòng dư Có 8.",
      ),
    ],
    [
      p(
        "Why is net receivables unchanged immediately after a write-off using the existing allowance?",
        "Vì sao phải thu thuần không đổi ngay khi dùng dự phòng để xóa sổ?",
      ),
      p(
        "The same amount is deducted from gross receivables and from the contra-asset balance, leaving their difference unchanged. A new estimate is a separate adjustment.",
        "Phải thu gộp và số dư dự phòng cùng giảm một số tiền, nên hiệu của hai số không đổi. Nếu ước tính lại thì ghi bút toán điều chỉnh riêng.",
      ),
    ],
  ],
  reviewLinks: [book.bankPractice, book.allowancePractice],
};

const { texts, review } = lessonRows(section);
function intro(lang: Locale) {
  return [
    textbookMap(section, lang),
    readingSection(
      p("Learning outcomes", "Kết quả cần đạt"),
      p(
        "- Propose an independent review for a cash process.\n- Prepare a bank reconciliation and post only the book-side items that need entries.\n- Estimate the allowance from an aging schedule and explain the effect of a write-off.",
        "- Đề xuất một bước kiểm tra độc lập cho quy trình thu, chi tiền.\n- Lập bảng đối chiếu sao kê và chỉ ghi sổ các khoản thực sự cần cập nhật.\n- Tính dự phòng từ bảng tuổi nợ và giải thích ảnh hưởng của việc xóa sổ.",
      )[lang],
      lang,
    ),
  ].join("\n\n");
}

export const accountingCashReceivables = {
  id: cashReceivablesId,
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
      key: "bank-workshop",
      title: "Workshop: Reconcile cash at the bank",
      titleVi: "Thực hành: Đối chiếu tiền gửi ngân hàng",
      content: bankWorkshop(0),
      contentVi: bankWorkshop(1),
      estimatedMinutes: 25,
      type: "LESSON_WORKSHOP" as const,
    },
    {
      key: "allowance-workshop",
      title: "Workshop: Age receivables and post a write-off",
      titleVi: "Thực hành: Tính dự phòng theo tuổi nợ và ghi xóa sổ",
      content: allowanceWorkshop(0),
      contentVi: allowanceWorkshop(1),
      estimatedMinutes: 24,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
