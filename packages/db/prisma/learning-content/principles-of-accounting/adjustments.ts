import { readingSection, type Locale } from "../reading-structure";
import {
  lessonRows,
  p,
  textbookMap,
  type TextbookSection,
} from "../textbook-path/model";
import { adjustmentWorkshop } from "./adjustment-workshop";
import { accountingAdjustmentReadings as book, accountingId } from "./textbook";

export const adjustmentsId = `${accountingId}-adjustments`;
const title = p(
  "Adjusting entries and the reporting period",
  "Bút toán điều chỉnh và xác định đúng kỳ kế toán",
);
const section: TextbookSection = {
  moduleId: adjustmentsId,
  introKey: "introduction",
  coreKeys: [],
  bookRange: p(
    "OpenStax, Chapter 4: The adjustment process.",
    "OpenStax, Chương 4: Quy trình điều chỉnh cuối kỳ.",
  ),
  map: p(
    "Review why the unadjusted trial balance is not ready for reporting. Learn the reporting cut-off, four common timing differences, and depreciation. Then post the adjustments and read the adjusted trial balance. You should already be able to use debit and credit rules and find a net ledger balance.",
    "Ôn lại vì sao chưa thể dùng ngay bảng cân đối thử trước điều chỉnh để lập báo cáo tài chính. Học cách xác định đúng kỳ, nhận diện bốn trường hợp lệch thời điểm thu chi và tìm hiểu khấu hao. Sau đó ghi sổ các khoản điều chỉnh và đọc bảng cân đối thử sau điều chỉnh. Bạn cần biết quy tắc ghi Nợ, Có và cách tính số dư sổ cái.",
  ),
  concepts: [
    {
      key: "period-cut-off",
      after: "introduction",
      title: p(
        "The cut-off: what belongs in the period?",
        "Doanh thu, chi phí nào thuộc kỳ báo cáo?",
      ),
      passage: book.cutOff,
      focus: p(
        "Compare cash and accrual accounting. Look for the underlying event that makes a revenue or expense belong to the period.",
        "So sánh cơ sở tiền với cơ sở dồn tích. Chú ý sự kiện nào cho biết doanh thu hoặc chi phí thuộc kỳ nào.",
      ),
      theory: [
        [
          p(
            "Reports stop at a particular date",
            "Báo cáo chốt số liệu tại một ngày xác định",
          ),
          p(
            "Under accrual accounting, the question is whether the business performed work or consumed a benefit in this period, not just whether it paid or collected cash. The reporting cut-off separates an activity already completed or incurred from one still in the future. A July payment does not move June wages into July. The payment settles a liability recognized for the work performed in June.",
            "Theo cơ sở dồn tích, cần xem trong kỳ đơn vị đã thực hiện dịch vụ hay đã sử dụng nguồn lực chưa, chứ không chỉ xem đã thu hoặc chi tiền chưa. Mốc kết thúc kỳ giúp phân biệt khoản đã phát sinh với hoạt động còn ở tương lai. Chẳng hạn, trả lương vào tháng 7 không làm chi phí lương tháng 6 chuyển sang tháng 7; khoản trả chỉ thanh toán nghĩa vụ phát sinh từ công việc đã làm trong tháng 6.",
          ),
        ],
        [
          p(
            "Routine entries, adjustments and corrections",
            "Phân biệt ghi nhận thường ngày, điều chỉnh và sửa sai",
          ),
          p(
            "Routine entries record transactions as they occur. A period-end adjustment updates income, expenses, assets, or liabilities for work done or benefits used by the reporting date that the current ledger does not fully reflect. In this chapter the routine cash entries are already correct: the adjustments affect a revenue or expense account and a balance sheet account, not Cash. If a bank receipt was omitted from the journal, record or correct that transaction; do not treat the omission as an accrual.",
            "Bút toán thường ngày ghi các nghiệp vụ khi chúng xảy ra. Bút toán điều chỉnh cập nhật doanh thu, chi phí, tài sản hoặc nợ phải trả khi sổ chưa phản ánh đầy đủ phần đã thực hiện hoặc đã sử dụng tính đến ngày báo cáo. Trong chương này, các khoản thu, chi đã được ghi đúng. Điều chỉnh tác động đến một tài khoản doanh thu hoặc chi phí và một tài khoản trên bảng cân đối kế toán, không ghi vào Tiền. Nếu bỏ sót một khoản đã thu qua ngân hàng, hãy ghi bổ sung hoặc sửa nghiệp vụ đó; không gọi khoản bỏ sót là một khoản dồn tích.",
          ),
        ],
      ],
    },
    {
      key: "accruals-deferrals",
      after: "introduction",
      title: p(
        "Accruals and deferrals: four common patterns",
        "Bốn trường hợp dồn tích và phân bổ khoản trả trước",
      ),
      passage: book.types,
      focus: p(
        "For each example, mark which event happened first: payment, performance, or use. Identify what remains on the balance sheet after adjustment.",
        "Ở mỗi ví dụ, đánh dấu sự kiện xảy ra trước: thanh toán, thực hiện dịch vụ hay sử dụng lợi ích. Xác định số còn lại trên bảng cân đối kế toán sau điều chỉnh.",
      ),
      theory: [
        [
          p(
            "Ask whether cash came before or after the activity",
            "Xét việc thu, chi tiền xảy ra trước hay sau khi phát sinh",
          ),
          p(
            "An accrual records revenue earned or an expense incurred before the related cash moves. A deferral starts with cash recorded before the underlying revenue or expense is recognized. Deferrals in this unit begin with an asset for a payment or a liability for a receipt. The adjustment recognizes only the portion relating to the reporting period.",
            "Với khoản dồn tích, doanh thu hoặc chi phí đã phát sinh trước khi thu, chi tiền. Với khoản trả trước, tiền đã được thu hoặc chi trước khi đủ căn cứ ghi doanh thu hoặc chi phí. Trong bài này, tiền đã trả trước được ghi ban đầu vào tài sản; tiền nhận trước từ khách được ghi vào nợ phải trả. Khi điều chỉnh, chỉ ghi doanh thu hoặc chi phí cho phần thuộc kỳ báo cáo.",
          ),
        ],
        [
          p("Translate the evidence to an entry", "Từ chứng từ đến bút toán"),
          p(
            "| What has happened by month-end? | Debit | Credit |\n| --- | --- | --- |\n| Work delivered, unconditional right to payment; no collection yet | Accounts receivable | Service revenue |\n| Staff earned wages not yet recorded or paid | Wages expense | Wages payable |\n| Part of prepaid insurance coverage expired | Insurance expense | Prepaid insurance |\n| Part of work covered by a customer advance was completed | Customer advances | Service revenue |\n\nA later cash receipt or payment generally settles the existing claim or obligation; it does not repeat the revenue or expense already recognized.",
            "| Việc đã xảy ra đến cuối tháng | Ghi Nợ | Ghi Có |\n| --- | --- | --- |\n| Đã hoàn thành dịch vụ, có quyền thu tiền mà không cần làm thêm; chưa thu tiền | Phải thu khách hàng | Doanh thu dịch vụ |\n| Nhân viên đã làm việc, chưa ghi và chưa trả lương | Chi phí lương | Phải trả người lao động |\n| Một phần thời hạn bảo hiểm trả trước đã qua | Chi phí bảo hiểm | Bảo hiểm trả trước |\n| Đã hoàn thành một phần dịch vụ mà khách trả tiền trước | Tiền khách trả trước | Doanh thu dịch vụ |\n\nKhi thực thu hoặc thực chi sau đó, thường chỉ giảm khoản phải thu hoặc phải trả đã ghi; không ghi doanh thu hay chi phí thêm lần nữa.",
          ),
        ],
      ],
    },
    {
      key: "depreciation",
      after: "introduction",
      title: p(
        "Depreciation: allocate cost over use",
        "Khấu hao: phân bổ giá trị tài sản qua các kỳ sử dụng",
      ),
      passage: book.posting,
      focus: p(
        "Find the depreciation example and trace the expense, accumulated balance, and original equipment cost separately.",
        "Tìm ví dụ về khấu hao và theo dõi riêng chi phí khấu hao, khấu hao lũy kế và nguyên giá tài sản.",
      ),
      theory: [
        [
          p(
            "The cost of using equipment is not all assigned to the purchase date",
            "Không đưa toàn bộ nguyên giá tài sản vào chi phí tại ngày mua",
          ),
          p(
            "For equipment used over several periods, depreciation allocates the depreciable amount over its estimated useful life. In straight-line depreciation, the amount per full period is (cost − estimated residual value) ÷ number of periods. Use the same time units on both sides: if useful life is given in months, the formula gives a monthly amount. Follow the exercise's stated convention for a partial period; do not infer an applicable tax rule.",
            "Với tài sản sử dụng qua nhiều kỳ, khấu hao phân bổ giá trị phải khấu hao trong thời gian sử dụng hữu ích ước tính. Theo phương pháp đường thẳng, mức khấu hao mỗi kỳ đầy đủ = (nguyên giá − giá trị thanh lý ước tính) ÷ số kỳ sử dụng. Nếu thời gian sử dụng tính theo tháng thì kết quả là mức khấu hao một tháng. Với tháng sử dụng không trọn vẹn, làm theo giả định của bài; không suy ra quy định về thuế từ ví dụ học tập.",
          ),
        ],
        [
          p(
            "Distinguish expense, accumulated depreciation and carrying amount",
            "Phân biệt chi phí, khấu hao lũy kế và giá trị còn lại",
          ),
          p(
            "Debit Depreciation expense for this period. Credit Accumulated depreciation, a contra-asset account that keeps a running total without changing Equipment at cost. In these exercises, carrying amount is cost minus accumulated depreciation. That carrying amount is not an estimate of market price; depreciation is an allocation, not a new cash payment or a valuation at today's market price.",
            "Ghi Nợ Chi phí khấu hao cho kỳ này và ghi Có Khấu hao lũy kế. Tài khoản khấu hao lũy kế theo dõi số đã phân bổ từ trước đến nay và làm giảm giá trị trình bày của tài sản, nhưng không đổi nguyên giá trên tài khoản Máy móc. Trong bài này, giá trị còn lại bằng nguyên giá trừ khấu hao lũy kế. Đó không phải giá thị trường: khấu hao là phân bổ nguyên giá, không phải chi tiền lần nữa hay định giá lại theo giá hôm nay.",
          ),
        ],
      ],
    },
    {
      key: "adjusted-trial",
      after: "introduction",
      title: p(
        "Prepare and diagnose the adjusted trial balance",
        "Lập và kiểm tra bảng cân đối thử sau điều chỉnh",
      ),
      passage: book.balance,
      focus: p(
        "Locate the accounts with new balances after posting. Explain why the adjusted trial balance is a starting point for statement preparation, not a replacement for it.",
        "Tìm các tài khoản có số dư mới sau khi chuyển bút toán. Giải thích vì sao bảng cân đối thử sau điều chỉnh là căn cứ để lập báo cáo chứ không thay thế báo cáo tài chính.",
      ),
      theory: [
        [
          p("Update the ledger first", "Cập nhật sổ cái trước khi lập bảng"),
          p(
          "Identify the supporting records, measure the amount that belongs in the reporting period, and post each paired entry as of the reporting cut-off. Recalculate the balances of changed accounts, list each ending balance once, and total the two sides. The adjusted trial balance still contains revenues and expenses alongside assets, liabilities and equity accounts. It is not yet a list of balances after closing.",
            "Đối chiếu chứng từ và mốc thời gian để tính phần thuộc kỳ cần báo cáo. Ghi từng bút toán vào ngày chốt kỳ, rồi tính lại số dư những tài khoản bị ảnh hưởng. Mỗi tài khoản chỉ đưa số dư một lần lên bảng và cuối cùng cộng từng bên. Bảng sau điều chỉnh vẫn có doanh thu, chi phí cùng với tài sản, nợ phải trả và vốn chủ sở hữu; đây chưa phải bảng sau khóa sổ.",
          ),
        ],
        [
          p(
            "Test content, not only arithmetic",
            "Kiểm tra nội dung chứ không chỉ kiểm tra phép cộng",
          ),
          p(
            "If accrued wages were not recorded, both wage expense and wages payable are too low and profit is too high even when the totals agree. Check the dates, amounts, and remaining balances against time sheets, acceptance records, insurance dates and asset schedules. When correcting a missing adjustment, do not change the date or the amount of cash already recorded.",
            "Nếu chưa ghi lương đã phát sinh, chi phí lương và nợ lương đều bị thiếu, còn lợi nhuận bị ghi cao, dù hai cột vẫn khớp. Đối chiếu ngày, số tiền và số dư còn lại với bảng chấm công, biên bản nghiệm thu, thời hạn bảo hiểm và bảng theo dõi tài sản. Khi ghi bổ sung bút toán điều chỉnh, không đổi ngày hay số tiền của khoản thu, chi đã ghi đúng.",
          ),
        ],
      ],
    },
  ],
  review: [
    [
      p(
        "June wages are paid in July. Why is the June adjustment not a cash payment?",
        "Lương tháng 6 trả vào tháng 7. Vì sao bút toán điều chỉnh tháng 6 không ghi chi Tiền?",
      ),
      p(
        "The staff earned the wages in June. Record wage expense and wages payable at the June cut-off. Reduce Cash and the liability when the payment occurs in July.",
        "Nhân viên đã làm việc trong tháng 6, nên tại ngày chốt ghi chi phí lương và nợ lương. Đến lúc trả vào tháng 7 mới ghi giảm Tiền và giảm nợ lương.",
      ),
    ],
    [
      p(
        "The business completed part of an order paid for in advance. What remains a liability?",
        "Đơn vị hoàn thành một phần đơn hàng mà khách đã trả trước. Phần nào còn là nợ phải trả?",
      ),
      p(
        "The amount for the work not yet completed remains a liability. Reduce the advance only by the amount that now represents earned revenue.",
        "Số tiền tương ứng với phần việc chưa hoàn thành vẫn là nợ phải trả. Chỉ giảm số tiền nhận trước bằng phần đã đủ điều kiện ghi doanh thu.",
      ),
    ],
    [
      p(
        "How can equipment cost stay unchanged while carrying amount falls?",
        "Vì sao nguyên giá máy không đổi nhưng giá trị còn lại giảm?",
      ),
      p(
        "Keep cost in Equipment and record each period's allocation in Accumulated depreciation. Deduct that accumulated balance when presenting carrying amount.",
        "Giữ nguyên giá trên tài khoản Máy móc; phần phân bổ từng kỳ được cộng vào Khấu hao lũy kế. Khi trình bày giá trị còn lại, lấy nguyên giá trừ số đã khấu hao lũy kế.",
      ),
    ],
    [
      p(
        "The business forgot to record expired prepaid insurance. What is wrong even if the trial balance agrees?",
        "Cơ sở quên ghi phần bảo hiểm trả trước đã hết hạn. Số liệu nào sai dù hai cột vẫn cân?",
      ),
      p(
        "Prepaid insurance is too high and insurance expense is too low, so profit and equity are too high. The entire balanced entry was omitted, so equality does not catch it.",
        "Bảo hiểm trả trước bị ghi cao, chi phí bảo hiểm bị ghi thấp, kéo theo lợi nhuận và vốn chủ sở hữu cao hơn thực tế. Bỏ cả bút toán cân nên hai cột vẫn khớp.",
      ),
    ],
    [
      p(
        "Why does an adjusted trial balance still show expenses that will later have a zero balance?",
        "Vì sao bảng sau điều chỉnh vẫn có các tài khoản chi phí mà sau này sẽ về số dư 0?",
      ),
      p(
        "The expense balances are needed to prepare the current period's income statement. They are temporary accounts and are cleared by closing entries after reports have been prepared.",
        "Cần số dư chi phí để lập báo cáo kết quả hoạt động kinh doanh của kỳ này. Đó là tài khoản tạm thời; sau khi lập báo cáo mới kết chuyển để đưa số dư về 0.",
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
        "- Identify the period to which a service, wage or prepaid benefit belongs.\n- Record accruals, deferrals and straight-line depreciation without repeating cash entries.\n- Prepare and check an adjusted trial balance, then explain changes in profit and carrying amount.",
        "- Xác định dịch vụ, tiền lương hoặc phần chi phí trả trước thuộc kỳ nào.\n- Ghi bút toán dồn tích, phân bổ khoản trả trước và khấu hao đường thẳng mà không ghi lặp khoản thu, chi.\n- Lập và kiểm tra bảng cân đối thử sau điều chỉnh, rồi giải thích biến động của lợi nhuận và giá trị còn lại của tài sản.",
      )[lang],
      lang,
    ),
  ].join("\n\n");
}

export const accountingAdjustments = {
  id: adjustmentsId,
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
      key: "june-adjustment-workshop",
      title: "Workshop: Adjust the print-shop ledger",
      titleVi: "Thực hành: Điều chỉnh sổ cái của xưởng in",
      content: adjustmentWorkshop(0),
      contentVi: adjustmentWorkshop(1),
      estimatedMinutes: 28,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
