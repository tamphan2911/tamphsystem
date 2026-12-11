import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { adjustmentsId } from "./adjustments";

const cash = p("Cash", "Tiền");
const ar = p("Accounts receivable", "Phải thu khách hàng");
const revenue = p("Service revenue", "Doanh thu dịch vụ");
const wage = p("Wages expense", "Chi phí lương");
const wageDue = p("Wages payable", "Phải trả người lao động");
const insurance = p("Prepaid insurance", "Bảo hiểm trả trước");
const insuranceCost = p("Insurance expense", "Chi phí bảo hiểm");
const advance = p("Customer advances", "Tiền khách trả trước");
const equipment = p("Equipment", "Máy móc, thiết bị");
const dep = p("Depreciation expense", "Chi phí khấu hao");
const accum = p("Accumulated depreciation", "Khấu hao lũy kế");
const rent = p("Rent expense", "Chi phí thuê mặt bằng");
const dr = (a: Text) => p(`Debit ${a[0]}`, `Ghi Nợ ${a[1]}`);
const cr = (a: Text) => p(`Credit ${a[0]}`, `Ghi Có ${a[1]}`);
const number = (n: number) => p(String(n), String(n).replace(".", ","));

const match: Pair[] = [
  [
    p("Accrued revenue", "Doanh thu dồn tích"),
    p(
      "Earned before cash is collected",
      "Đã thực hiện dịch vụ nhưng chưa thu tiền",
    ),
  ],
  [
    p("Accrued wage expense", "Chi phí lương dồn tích"),
    p(
      "Work already performed by staff but not yet paid",
      "Nhân viên đã làm việc nhưng chưa được trả tiền",
    ),
  ],
  [
    insurance,
    p(
      "Recorded cost of insurance coverage still available",
      "Chi phí đã trả cho phần thời hạn bảo hiểm còn lại",
    ),
  ],
  [
    advance,
    p(
      "Cash received for services still owed",
      "Tiền đã nhận cho phần dịch vụ chưa thực hiện",
    ),
  ],
  [
    accum,
    p(
      "Total equipment cost allocated through depreciation to date",
      "Tổng phần nguyên giá đã phân bổ qua khấu hao đến ngày báo cáo",
    ),
  ],
  [
    p("Adjusted trial balance", "Bảng cân đối thử sau điều chỉnh"),
    p(
      "Lists ledger balances after adjustments but before closing",
      "Liệt kê số dư sổ cái sau điều chỉnh và trước khóa sổ",
    ),
  ],
];

const diagnose: Pair[] = [
  [
    p(
      "June wages paid in July are missing entirely at June close",
      "Lương tháng 6 trả tháng 7 bị bỏ sót khi chốt tháng 6",
    ),
    p(
      "Recognize June expense and a payable without changing Cash",
      "Ghi chi phí và nợ lương tháng 6, không ghi vào Tiền",
    ),
  ],
  [
    p(
      "All insurance paid for six months is still in assets after one month expires",
      "Đã qua một tháng nhưng toàn bộ bảo hiểm sáu tháng vẫn còn trong tài sản",
    ),
    p(
      "Move only the expired portion from the prepayment to expense",
      "Chỉ ghi phần đã hết hạn từ tài sản trả trước vào chi phí",
    ),
  ],
  [
    p(
      "A client paid for two jobs, and a signed acceptance covers only the first",
      "Khách trả trước cho hai đơn nhưng biên bản nghiệm thu chỉ có đơn thứ nhất",
    ),
    p(
      "Reduce the advance by only the amount associated with the accepted work",
      "Giảm tiền khách trả trước bằng đúng phần công việc đã nghiệm thu",
    ),
  ],
  [
    p(
      "Equipment book value has not been reduced despite a month in use",
      "Máy đã sử dụng một tháng nhưng giá trị còn lại chưa giảm",
    ),
    p(
      "Record the period expense and credit the contra-asset without changing original cost",
      "Ghi chi phí trong kỳ và Có khấu hao lũy kế, giữ nguyên nguyên giá",
    ),
  ],
  [
    p(
      "A completed and accepted credit job was missed because the invoice comes next month",
      "Bỏ sót đơn đã nghiệm thu cho khách trả sau vì hóa đơn đến tháng sau mới lập",
    ),
    p(
      "Verify the unconditional right to payment and accrue revenue in the current period",
      "Kiểm tra quyền thu tiền và ghi doanh thu dồn tích trong kỳ này",
    ),
  ],
  [
    p(
      "A bank record shows a completed transfer missing from the original journal",
      "Sao kê có khoản đã chuyển nhưng thiếu trong nhật ký ban đầu",
    ),
    p(
      "Record the omitted cash transaction rather than creating an accrual",
      "Ghi bổ sung nghiệp vụ thu, chi bị bỏ sót, không tạo khoản dồn tích",
    ),
  ],
];

const scenarios = [
  [
    p(
      "Work was completed and accepted in June. The unconditional amount due is not collected until July.",
      "Dịch vụ đã hoàn thành và nghiệm thu trong tháng 6. Đến tháng 7 mới thu khoản đã có quyền thu.",
    ),
    ar,
    revenue,
    cash,
    advance,
  ],
  [
    p(
      "June staff wages are not yet recorded or paid.",
      "Lương nhân viên đã làm việc trong tháng 6 nhưng chưa ghi và chưa trả.",
    ),
    wage,
    wageDue,
    ar,
    cash,
  ],
  [
    p(
      "One month of already-recorded prepaid insurance expired in June.",
      "Một tháng bảo hiểm đã ghi trả trước hết hạn trong tháng 6.",
    ),
    insuranceCost,
    insurance,
    cash,
    revenue,
  ],
  [
    p(
      "Part of a customer advance already recorded as a liability was earned in June.",
      "Trong tháng 6, đã thực hiện một phần công việc mà tiền khách trả trước đã được ghi vào nợ phải trả.",
    ),
    advance,
    revenue,
    cash,
    wageDue,
  ],
  [
    p(
      "The owner records one month's use of equipment with straight-line depreciation.",
      "Cơ sở ghi một tháng khấu hao đường thẳng cho thiết bị.",
    ),
    dep,
    accum,
    equipment,
    cash,
  ],
] as const;

const easy = [
  {
    key: "adjusted-debit",
    cases: scenarios.map(([context, debit, credit, other, fourth]) =>
      one(
        p(
          `${context[0]} Which account is debited in the adjustment?`,
          `${context[1]} Bút toán điều chỉnh ghi Nợ tài khoản nào?`,
        ),
        debit,
        credit,
        other,
        fourth,
      ),
    ),
  },
  {
    key: "adjusted-credit",
    cases: scenarios.map(([context, debit, credit, other, fourth]) =>
      one(
        p(
          `${context[0]} Which account is credited in the adjustment?`,
          `${context[1]} Bút toán điều chỉnh ghi Có tài khoản nào?`,
        ),
        credit,
        debit,
        other,
        fourth,
      ),
    ),
  },
  {
    key: "timing",
    cases: [
      one(
        p(
          "June wages are paid on 5 July. On what date is the June closing adjustment made?",
          "Lương tháng 6 trả ngày 5/7. Bút toán điều chỉnh khi chốt tháng 6 ghi ngày nào?",
        ),
        p("30 June", "30/6"),
        p("5 July", "5/7"),
        p("31 July", "31/7"),
        p("No entry has a date", "Không ghi ngày cho bút toán"),
      ),
      one(
        p(
          "A customer pays in June for work still to be done in July. At the end of June, how is the remaining obligation classified?",
          "Khách trả tiền tháng 6 cho việc sẽ làm trong tháng 7. Cuối tháng 6, phân loại nghĩa vụ còn lại thế nào?",
        ),
        p("Liability", "Nợ phải trả"),
        p("Revenue", "Doanh thu"),
        p("Expense", "Chi phí"),
        p("Equity contribution", "Vốn chủ góp"),
      ),
      one(
        p(
          "What should the accountant do with a payment left out of the original journal?",
          "Kế toán cần làm gì với khoản đã chi nhưng bị bỏ sót trong nhật ký ban đầu?",
        ),
        p(
          "Record the omitted cash transaction",
          "Ghi bổ sung nghiệp vụ chi tiền",
        ),
        p(
          "Record a second depreciation entry",
          "Ghi thêm một bút toán khấu hao",
        ),
        p("Call it unearned revenue", "Coi đó là doanh thu chưa thực hiện"),
        p(
          "Ignore it if the trial balance agrees",
          "Bỏ qua nếu bảng cân đối thử cân",
        ),
      ),
      one(
        p(
          "Which source is most directly relevant to measuring accrued wages?",
          "Chứng từ nào có liên quan trực tiếp nhất khi tính lương đã phát sinh nhưng chưa trả?",
        ),
        p(
          "Approved time records for the period",
          "Bảng chấm công trong kỳ đã được duyệt",
        ),
        p("Equipment schedule", "Bảng theo dõi máy móc"),
        p("Customer order list", "Danh sách đơn của khách"),
        p("Insurance policy term", "Thời hạn hợp đồng bảo hiểm"),
      ),
      one(
        p(
          "Which is a contra-asset account?",
          "Tài khoản nào dùng để điều chỉnh giảm giá trị tài sản khi trình bày?",
        ),
        accum,
        equipment,
        wageDue,
        dep,
      ),
    ],
  },
  {
    key: "role",
    cases: [
      one(
        p(
          "When is the adjusted trial balance prepared?",
          "Lập bảng cân đối thử sau điều chỉnh vào bước nào?",
        ),
        p(
          "After adjustments are posted and before closing",
          "Sau khi chuyển sổ bút toán điều chỉnh và trước khi khóa sổ",
        ),
        p(
          "Before any event is journalized",
          "Trước khi ghi nhật ký nghiệp vụ nào",
        ),
        p(
          "After all temporary accounts are closed",
          "Sau khi kết chuyển hết tài khoản tạm thời",
        ),
        p(
          "Before any trial balance can list net balances",
          "Trước khi bảng cân đối thử có thể ghi số dư ròng",
        ),
      ),
      one(
        p(
          "What does the adjusted trial balance list for a nonzero account?",
          "Trên bảng cân đối thử sau điều chỉnh, ghi gì cho một tài khoản có số dư?",
        ),
        p(
          "One net balance in the appropriate column",
          "Một số dư ròng ở đúng cột",
        ),
        p("Two gross movement totals", "Hai tổng phát sinh Nợ và Có"),
        p("Every source transaction date", "Ngày của từng chứng từ"),
        p("The current market value", "Giá thị trường lúc lập bảng"),
      ),
      one(
        p(
          "Which account does not change when posting the standard adjustment for unpaid June wages?",
          "Tài khoản nào không đổi khi ghi bút toán điều chỉnh lương tháng 6 chưa trả?",
        ),
        cash,
        wageDue,
        wage,
        p("None of these", "Không có tài khoản nào trong các lựa chọn"),
      ),
      one(
        p(
          "What is the basic purpose of an adjusting entry in this unit?",
          "Mục đích chính của bút toán điều chỉnh trong bài là gì?",
        ),
        p(
          "Reflect activity that belongs in the reporting period",
          "Phản ánh đúng phần nghiệp vụ thuộc kỳ báo cáo",
        ),
        p(
          "Force equal totals by any entry",
          "Dùng bất kỳ bút toán nào để ép hai cột bằng nhau",
        ),
        p("Replace the source documents", "Thay thế chứng từ gốc"),
        p(
          "Close every temporary account immediately",
          "Đưa mọi tài khoản tạm thời về 0 ngay",
        ),
      ),
      one(
        p(
          "Which amount does straight-line depreciation allocate over useful life?",
          "Khấu hao đường thẳng phân bổ giá trị nào trong thời gian sử dụng hữu ích?",
        ),
        p(
          "Cost less estimated residual value",
          "Nguyên giá trừ giá trị thanh lý ước tính",
        ),
        p("Cash remaining in the bank", "Số tiền còn trong ngân hàng"),
        p(
          "Revenue earned from operating equipment",
          "Doanh thu tạo ra khi dùng máy",
        ),
        p("Debt owed to the supplier", "Nợ phải trả nhà cung cấp"),
      ),
    ],
  },
];

const prepaidExamples = [
  [12, 4, 1],
  [18, 6, 2],
  [20, 5, 3],
  [15, 5, 2],
  [24, 8, 3],
] as const;
const agreementExamples = [
  [18, 6, 2],
  [24, 8, 3],
  [35, 12, 4],
  [16, 5, 1],
  [28, 7, 3],
] as const;
const machineExamples = [
  [18, 0, 36, 2],
  [30, 6, 24, 3],
  [37, 7, 20, 4],
  [54, 6, 24, 5],
  [25, 7, 12, 4],
] as const;
const monthAdjustments = [
  [
    p(
      "The prepaid asset was not reduced for coverage used in the month.",
      "Chưa giảm tài sản trả trước cho phần bảo hiểm đã hết hạn trong tháng.",
    ),
    p("Assets are overstated", "Tài sản bị ghi cao"),
    p("Profit is overstated", "Lợi nhuận bị ghi cao"),
    p("Cash is overstated", "Tiền bị ghi cao"),
    p("Wages payable are understated", "Nợ lương bị ghi thấp"),
  ],
  [
    p(
      "June accrued wages were omitted entirely.",
      "Bỏ sót toàn bộ khoản lương đã phát sinh trong tháng 6.",
    ),
    p("Liabilities are understated", "Nợ phải trả bị ghi thấp"),
    p("Profit is overstated", "Lợi nhuận bị ghi cao"),
    p("Cash is understated", "Tiền bị ghi thấp"),
    p("Service revenue is overstated", "Doanh thu dịch vụ bị ghi cao"),
  ],
  [
    p(
      "Earned revenue with an unconditional receivable was omitted.",
      "Bỏ sót doanh thu đã thực hiện dù đã có quyền thu tiền.",
    ),
    p("Receivables are understated", "Phải thu bị ghi thấp"),
    p("Profit is understated", "Lợi nhuận bị ghi thấp"),
    p("Cash is overstated", "Tiền bị ghi cao"),
    p("Customer advances are understated", "Tiền khách trả trước bị ghi thấp"),
  ],
  [
    p(
      "All of a cash advance stays in liabilities even though some work has been accepted.",
      "Toàn bộ tiền khách trả trước vẫn nằm ở nợ phải trả dù một phần công việc đã nghiệm thu.",
    ),
    p("Liabilities are overstated", "Nợ phải trả bị ghi cao"),
    p("Profit is understated", "Lợi nhuận bị ghi thấp"),
    p("Cash is understated", "Tiền bị ghi thấp"),
    p("Expense is overstated", "Chi phí bị ghi cao"),
  ],
  [
    p(
      "June depreciation was omitted. Equipment was used during the month.",
      "Không ghi khấu hao tháng 6 dù máy móc đã được sử dụng trong tháng.",
    ),
    p("The carrying amount is overstated", "Giá trị còn lại bị ghi cao"),
    p("Profit is overstated", "Lợi nhuận bị ghi cao"),
    p("Original equipment cost is overstated", "Nguyên giá máy bị ghi cao"),
    p("A cash payment must be made to fix it", "Phải chi tiền để sửa sai sót"),
  ],
] as const;

const medium = [
  {
    key: "entries",
    cases: scenarios.map(([context, debit, credit, wrongDr, wrongCr]) =>
      both(
        p(
          `${context[0]} Which two lines belong in the adjustment?`,
          `${context[1]} Chọn hai dòng đúng của bút toán điều chỉnh.`,
        ),
        dr(debit),
        cr(credit),
        dr(wrongDr),
        cr(wrongCr),
      ),
    ),
  },
  {
    key: "prepayment",
    cases: prepaidExamples.map(([total, months, used]) =>
      both(
        p(
          `A shop prepays ${total} for ${months} equal months of insurance. The payment is in Prepaid insurance and the first ${used} month(s) have expired. Which two balances are correct after adjustment? Amounts are in millions of VND.`,
          `Cơ sở trả trước ${total} cho ${months} tháng bảo hiểm, chi phí đều từng tháng. Đã ghi vào Bảo hiểm trả trước và đã qua ${used} tháng đầu. Chọn hai số dư đúng sau điều chỉnh. Đơn vị: triệu đồng.`,
        ),
        p(
          `Insurance expense for coverage used is ${(total * used) / months}`,
          `Chi phí phần đã sử dụng là ${(total * used) / months}`,
        ),
        p(
          `The prepaid asset is ${total - (total * used) / months}`,
          `Tài sản trả trước còn ${total - (total * used) / months}`,
        ),
        p(
          `The prepaid asset is still ${total}`,
          `Tài sản trả trước vẫn là ${total}`,
        ),
        p("Cash falls again at adjustment", "Tiền giảm thêm khi điều chỉnh"),
      ),
    ),
  },
  {
    key: "advance",
    cases: agreementExamples.map(([total, earned]) =>
      both(
        p(
          `A customer paid ${total} in advance. By close, ${earned} is earned and no other activity occurs. The receipt was posted to the advance liability. Which two statements are true after adjustment? Amounts are in millions of VND.`,
          `Khách đã trả trước ${total}. Đến ngày chốt kỳ, đã thực hiện phần việc trị giá ${earned} và không có nghiệp vụ nào khác. Lúc thu đã ghi vào nợ phải trả. Chọn hai nhận định đúng sau điều chỉnh. Đơn vị: triệu đồng.`,
        ),
        p(`Revenue is ${earned}`, `Doanh thu là ${earned}`),
        p(
          `The remaining obligation is ${total - earned}`,
          `Nghĩa vụ còn lại là ${total - earned}`,
        ),
        p(`Revenue is ${total}`, `Doanh thu là ${total}`),
        p("The adjustment debits Cash", "Bút toán điều chỉnh ghi Nợ Tiền"),
      ),
    ),
  },
  {
    key: "review",
    cases: [
      both(
        p(
          "Which two records help determine what belongs in June before adjusting?",
          "Hai chứng từ nào giúp xác định đúng phần thuộc tháng 6 trước khi điều chỉnh?",
        ),
        p("Dates of insurance coverage", "Thời hạn bảo hiểm"),
        p(
          "Customer's dated acceptance of completed work",
          "Biên bản có ngày khách nghiệm thu phần việc đã xong",
        ),
        p(
          "December forecast without actual dates",
          "Dự báo tháng 12 không có ngày thực hiện",
        ),
        p("Owner's personal wishlist", "Danh sách dự định mua sắm của chủ"),
      ),
      both(
        p(
          "What are two checks after preparing the adjusted trial balance?",
          "Hai việc nào cần kiểm tra sau khi lập bảng cân đối thử sau điều chỉnh?",
        ),
        p("Compare the debit and credit totals", "So tổng hai cột Nợ và Có"),
        p(
          "Verify affected balances against supporting schedules",
          "Đối chiếu số dư bị ảnh hưởng với bảng theo dõi chi tiết",
        ),
        p(
          "Change the Cash balance until both totals match",
          "Sửa Tiền đến khi hai tổng bằng nhau",
        ),
        p(
          "Clear all revenues before preparing reports",
          "Xóa số dư mọi doanh thu trước khi lập báo cáo",
        ),
      ),
      both(
        p(
          "What normally happens in July when paying a wage liability already recorded in June?",
          "Khi trả nợ lương đã ghi từ tháng 6 vào tháng 7, hai khoản nào thay đổi?",
        ),
        p("Cash decreases", "Tiền giảm"),
        p("Wages payable decreases", "Phải trả người lao động giảm"),
        p(
          "July wage expense increases by that payment",
          "Chi phí lương tháng 7 tăng đúng khoản đã trả",
        ),
        p("Service revenue decreases", "Doanh thu dịch vụ giảm"),
      ),
      both(
        p(
          "What happens when an already recognized receivable is collected in full?",
          "Khi thu đủ khoản phải thu đã ghi trước, hai khoản nào thay đổi?",
        ),
        p("Cash increases", "Tiền tăng"),
        p("Receivables decrease", "Phải thu giảm"),
        p("Revenue is earned a second time", "Doanh thu được ghi thêm lần nữa"),
        p("Wages payable increases", "Nợ lương tăng"),
      ),
      both(
        p(
          "What is true of the adjusted trial balance before closing?",
          "Hai nhận định nào đúng về bảng cân đối thử sau điều chỉnh nhưng trước khóa sổ?",
        ),
        p(
          "It still includes revenue and expense balances",
          "Vẫn có số dư doanh thu và chi phí",
        ),
        p(
          "It is used in preparing financial statements",
          "Dùng làm căn cứ lập báo cáo tài chính",
        ),
        p(
          "It proves the ledger is error-free",
          "Chứng minh sổ cái không còn lỗi",
        ),
        p(
          "It includes only permanent accounts",
          "Chỉ có tài khoản thường xuyên",
        ),
      ),
    ],
  },
];

const hard = [
  {
    key: "omissions",
    cases: monthAdjustments.map(([context, right1, right2, wrong1, wrong2]) =>
      both(
        p(
          `${context[0]} Which two statements about the uncorrected reports are true?`,
          `${context[1]} Hai nhận định nào đúng về báo cáo khi chưa sửa?`,
        ),
        right1,
        right2,
        wrong1,
        wrong2,
      ),
    ),
  },
  {
    key: "machine",
    cases: machineExamples.map(([cost, residual, life, elapsed]) => {
      const perMonth = (cost - residual) / life;
      const carrying = cost - perMonth * elapsed;
      return both(
        p(
          `A machine costs ${cost}, residual value is ${residual}, and useful life is ${life} months. After ${elapsed} full months using straight-line, which two results are right? Amounts are in millions of VND.`,
          `Máy có nguyên giá ${cost}, giá trị thanh lý ước tính ${residual}, dùng trong ${life} tháng. Sau ${elapsed} tháng tính đủ theo đường thẳng, hai kết quả nào đúng? Đơn vị: triệu đồng.`,
        ),
        p(
          `The most recent month's expense is ${number(perMonth)[0]}`,
          `Chi phí khấu hao của tháng gần nhất là ${number(perMonth)[1]}`,
        ),
        p(
          `Carrying amount is ${number(carrying)[0]}`,
          `Giá trị còn lại là ${number(carrying)[1]}`,
        ),
        p(
          `The original cost account falls to ${number(carrying)[0]}`,
          `Số dư tài khoản nguyên giá giảm còn ${number(carrying)[1]}`,
        ),
        p(
          `Cash decreases by ${number(perMonth)[0]} with each adjustment`,
          `Mỗi lần điều chỉnh làm tiền giảm ${number(perMonth)[1]}`,
        ),
      );
    }),
  },
  {
    key: "profit-bridge",
    cases: agreementExamples.map(([start, earned, wages]) =>
      both(
        p(
          `Unadjusted June profit is ${start}. The only missing entries are earned service revenue of ${earned} not yet billed and unpaid wages of ${wages}. Which two results are right? Amounts are in millions of VND.`,
          `Lợi nhuận tháng 6 trước điều chỉnh là ${start}. Chỉ còn thiếu doanh thu dịch vụ đã thực hiện nhưng chưa lập hóa đơn ${earned} và lương chưa trả ${wages}. Chọn hai kết quả đúng. Đơn vị: triệu đồng.`,
        ),
        p(
          `Adjusted profit is ${start + earned - wages}`,
          `Lợi nhuận sau điều chỉnh là ${start + earned - wages}`,
        ),
        p(
          "Cash is unchanged by both entries",
          "Cả hai bút toán không làm thay đổi Tiền",
        ),
        p(
          `Adjusted profit is ${start - earned - wages}`,
          `Lợi nhuận sau điều chỉnh là ${start - earned - wages}`,
        ),
        p(`Wages payable decreases by ${wages}`, `Nợ lương giảm ${wages}`),
      ),
    ),
  },
  {
    key: "separate-cash",
    cases: [
      both(
        p(
          "The accountant records June wage expense and credits Cash instead of Wages payable. Which two statements are true?",
          "Kế toán ghi đúng chi phí lương tháng 6 nhưng ghi Có Tiền thay vì Phải trả người lao động. Hai nhận định nào đúng?",
        ),
        p("Cash is understated", "Tiền bị ghi thấp"),
        p("Wages payable is understated", "Nợ lương bị ghi thấp"),
        p("The recorded expense is overstated", "Chi phí lương bị ghi cao"),
        p(
          "The trial balance must necessarily be unequal",
          "Bảng cân đối thử chắc chắn lệch",
        ),
      ),
      both(
        p(
          "The shop records both the insurance payment to Prepaid insurance and, a second time, the same payment to Insurance expense. No coverage has expired yet. Which two problems result?",
          "Cơ sở đã ghi khoản trả trước vào Bảo hiểm trả trước, rồi ghi trùng khoản chi đó vào Chi phí bảo hiểm. Chưa qua ngày bảo hiểm nào. Hai sai lệch nào phát sinh?",
        ),
        p("Cash is understated", "Tiền bị ghi thấp"),
        p("Insurance expense is overstated", "Chi phí bảo hiểm bị ghi cao"),
        p("Cash is overstated", "Tiền bị ghi cao"),
        p(
          "The amount correctly in the prepaid asset should be zero",
          "Tài sản trả trước đúng ra phải bằng 0",
        ),
      ),
      both(
        p(
          "The shop debited Accounts receivable for an earned service and also received the payment in the following month. The payment was recorded as new revenue. Which two balances are overstated after the second posting?",
          "Cơ sở đã ghi Nợ Phải thu khi làm xong dịch vụ rồi thu tiền tháng sau. Khoản thu lại được ghi thành doanh thu mới. Sau lần ghi thứ hai, hai số liệu nào bị ghi cao?",
        ),
        ar,
        revenue,
        cash,
        advance,
      ),
      both(
        p(
          "All of an advance was recognized as revenue but only part of the service is complete. Cash was recorded once and correctly. What two actions repair the data?",
          "Đã ghi toàn bộ tiền nhận trước vào doanh thu dù mới làm xong một phần. Chỉ thu một lần và đã ghi Tiền đúng. Hai việc nào sửa được số liệu?",
        ),
        p(
          "Reverse revenue for the work still owed",
          "Giảm doanh thu tương ứng với phần việc chưa làm",
        ),
        p(
          "Restore a liability for that same amount",
          "Ghi lại nợ phải trả đúng bằng số tiền đó",
        ),
        p(
          "Record the entire receipt again",
          "Ghi lại toàn bộ khoản thu lần nữa",
        ),
        p(
          "Reverse all revenue including earned work",
          "Giảm hết doanh thu kể cả phần đã thực hiện",
        ),
      ),
      both(
        p(
          "The accountant debits depreciation expense and credits Equipment instead of Accumulated depreciation. No other data are wrong. Which two statements are true?",
          "Kế toán ghi Nợ Chi phí khấu hao đúng nhưng ghi Có Máy móc thay vì Khấu hao lũy kế. Không có sai sót khác. Hai nhận định nào đúng?",
        ),
        p(
          "Equipment at original cost is understated",
          "Nguyên giá trên tài khoản Máy móc bị ghi thấp",
        ),
        p(
          "Accumulated depreciation is understated",
          "Khấu hao lũy kế bị ghi thấp",
        ),
        p(
          "Depreciation expense is understated",
          "Chi phí khấu hao bị ghi thấp",
        ),
        p(
          "An extra cash payment is needed to correct it",
          "Phải chi thêm tiền mới sửa được",
        ),
      ),
    ],
  },
];

export const accountingAdjustmentsPool = () =>
  analyticsPool(adjustmentsId, { easy, medium, hard, match, diagnose });
export const accountingAdjustmentsReview = () =>
  composeAssessment(
    `${adjustmentsId}-review`,
    [accountingAdjustmentsPool()],
    "SECTION_REVIEW",
  );
