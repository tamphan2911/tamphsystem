import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { capitalId } from "./capital";

const cash = p("Cash", "Tiền");
const loan = p("Loan payable", "Nợ vay");
const cost = p("Equipment at cost", "Nguyên giá máy móc");
const accum = p("Accumulated depreciation", "Khấu hao lũy kế");
const interest = p("Interest expense", "Chi phí lãi vay");
const interestDue = p("Interest payable", "Lãi vay phải trả");
const paidIn = p("Contributed equity", "Vốn góp");
const retained = p("Retained earnings", "Lợi nhuận giữ lại");
const dividendDue = p("Dividends payable", "Cổ tức phải trả");
const revenue = p("Sales revenue", "Doanh thu bán hàng");
const ordinaryExpense = p("Maintenance expense", "Chi phí bảo dưỡng");
const dr = (a: Text) => p(`Debit ${a[0]}`, `Ghi Nợ ${a[1]}`);
const cr = (a: Text) => p(`Credit ${a[0]}`, `Ghi Có ${a[1]}`);
const units = (en: string, vi: string) =>
  p(`${en} Amounts are in millions of VND.`, `${vi} Đơn vị: triệu đồng.`);

const match: Pair[] = [
  [
    cost,
    p(
      "Recorded acquisition cost before deduction of depreciation",
      "Nguyên giá đã ghi trước khi trừ khấu hao",
    ),
  ],
  [
    accum,
    p(
      "Depreciation allocated to the asset through the reporting date",
      "Phần nguyên giá đã phân bổ qua khấu hao đến ngày báo cáo",
    ),
  ],
  [
    p("Current portion of principal", "Phần nợ gốc ngắn hạn"),
    p(
      "Scheduled principal due within the next twelve months in these exercises",
      "Nợ gốc theo lịch phải trả trong 12 tháng tới theo giả định của bài",
    ),
  ],
  [
    interestDue,
    p(
      "Cost of borrowing already incurred but not yet paid",
      "Lãi vay đã phát sinh nhưng chưa thanh toán",
    ),
  ],
  [
    paidIn,
    p(
      "Amounts received in exchange for newly issued ownership claims",
      "Khoản nhận khi phát hành quyền sở hữu mới",
    ),
  ],
  [
    retained,
    p(
      "Accumulated results after distributions to shareholders",
      "Kết quả kinh doanh tích lũy sau phân phối cho cổ đông",
    ),
  ],
];
const diagnose: Pair[] = [
  [
    p(
      "The bookkeeper debited the entire packing-machine purchase to maintenance",
      "Kế toán ghi toàn bộ khoản mua máy đóng gói vào Chi phí bảo dưỡng",
    ),
    p(
      "Capitalize the qualifying acquisition cost rather than expensing the whole purchase",
      "Ghi khoản mua đủ điều kiện vào nguyên giá, không đưa toàn bộ vào chi phí",
    ),
  ],
  [
    p(
      "A machine was sold; its gross cost and accumulated depreciation still appear on the ledger",
      "Đã bán máy nhưng nguyên giá và khấu hao lũy kế vẫn còn trên sổ",
    ),
    p(
      "Remove both balances and compare the proceeds with the carrying amount",
      "Xóa cả hai số dư và so số tiền thu với giá trị còn lại",
    ),
  ],
  [
    p(
      "A multi-year loan was classified entirely as noncurrent despite two instalments due next year",
      "Khoản vay nhiều năm bị xếp toàn bộ vào nợ dài hạn dù có hai kỳ trả năm tới",
    ),
    p(
      "Separate the part of principal due within twelve months",
      "Tách phần nợ gốc phải trả trong 12 tháng tới",
    ),
  ],
  [
    p(
      "A payment was made for interest already accrued last month and expense was recorded again",
      "Đã ghi lãi phải trả kỳ trước, nhưng khi trả tiền lại ghi chi phí lần nữa",
    ),
    p(
      "Reduce the existing payable instead of recording a second expense",
      "Giảm khoản lãi phải trả đã ghi, không tính chi phí lần nữa",
    ),
  ],
  [
    p(
      "A new share issue was recorded as operating revenue",
      "Phát hành cổ phần mới bị ghi vào doanh thu kinh doanh",
    ),
    p(
      "Move the credit to contributed equity without changing the cash receipt",
      "Chuyển dòng Có sang vốn góp, không thay đổi khoản tiền đã thu",
    ),
  ],
  [
    p(
      "A dividend already declared was charged to expense again at payment",
      "Cổ tức đã công bố nhưng đến lúc trả tiền lại bị ghi vào chi phí",
    ),
    p(
      "Settle Dividends payable without posting an operating expense",
      "Thanh toán Cổ tức phải trả, không ghi chi phí kinh doanh",
    ),
  ],
];

const accountQuestions: readonly (readonly [Text, Text, Text, Text, Text])[] = [
  [
    p(
      "Which account records necessary installation before a machine is ready?",
      "Phí lắp đặt cần thiết trước khi máy sẵn sàng sử dụng ghi vào đâu?",
    ),
    cost,
    interest,
    ordinaryExpense,
    loan,
  ],
  [
    p(
      "Which account records routine upkeep after a machine is in use?",
      "Bảo dưỡng định kỳ sau khi máy đưa vào sử dụng ghi vào đâu?",
    ),
    ordinaryExpense,
    cost,
    loan,
    paidIn,
  ],
  [
    p(
      "Which balance has a normal credit and offsets gross equipment cost?",
      "Tài khoản nào thường dư Có và dùng để trừ khỏi nguyên giá máy?",
    ),
    accum,
    cash,
    interest,
    cost,
  ],
  [
    p(
      "Which account increases when a loan is received?",
      "Khi nhận tiền vay, tài khoản nợ nào tăng?",
    ),
    loan,
    paidIn,
    revenue,
    interestDue,
  ],
  [
    p(
      "Which balance increases when an unpaid cash dividend is declared?",
      "Khi công bố cổ tức tiền mặt chưa chi, tài khoản nào tăng?",
    ),
    dividendDue,
    revenue,
    paidIn,
    cash,
  ],
  [
    p(
      "Which account reflects interest accrued but due for payment next month?",
      "Lãi đã phát sinh, tháng sau mới trả, nằm ở tài khoản nào?",
    ),
    interestDue,
    cash,
    paidIn,
    ordinaryExpense,
  ],
  [
    p(
      "Cash is received for newly issued shares. Which group is credited?",
      "Thu tiền phát hành cổ phần mới. Ghi Có nhóm tài khoản nào?",
    ),
    paidIn,
    revenue,
    loan,
    retained,
  ],
  [
    p(
      "What account is reduced by a dividend declaration in this unit?",
      "Công bố cổ tức làm giảm tài khoản nào theo mô hình của bài?",
    ),
    retained,
    revenue,
    loan,
    cash,
  ],
  [
    p(
      "Which account is debited when previously declared dividends are paid?",
      "Khi trả cổ tức đã công bố, ghi Nợ tài khoản nào?",
    ),
    dividendDue,
    retained,
    interest,
    ordinaryExpense,
  ],
  [
    p(
      "What is the gain or loss on sale based on?",
      "Dựa vào đâu để tính lãi hoặc lỗ khi bán máy?",
    ),
    p("Proceeds minus carrying amount", "Tiền thu trừ giá trị còn lại"),
    p("Proceeds minus dividends", "Tiền thu trừ cổ tức"),
    p(
      "Annual interest minus residual value",
      "Lãi vay cả năm trừ giá trị thanh lý ước tính",
    ),
    p("Original cost plus upkeep", "Nguyên giá cộng phí bảo dưỡng"),
  ],
];
const assets = [
  [48, 8, 4, 2],
  [42, 6, 3, 4],
  [72, 12, 6, 3],
  [100, 20, 10, 4],
  [75, 15, 5, 5],
] as const;
const schedules = [
  [42, 10, 8, 3],
  [60, 12, 10, 6],
  [75, 15, 12, 2],
  [92, 20, 18, 5],
  [36, 9, 6, 4],
] as const;

const easy = [
  {
    key: "definitions",
    cases: accountQuestions.map(([q, a, ...wrong]) => one(q, a, ...wrong)),
  },
  {
    key: "carrying",
    cases: assets.map(([gross, dep]) =>
      one(
        units(
          `Equipment cost is ${gross}, and accumulated depreciation is ${dep}. No other write-down. What is the carrying amount?`,
          `Nguyên giá ${gross}, khấu hao lũy kế ${dep}, không có khoản giảm giá trị khác. Giá trị còn lại bằng bao nhiêu?`,
        ),
        p(String(gross - dep), String(gross - dep)),
        p(String(gross + dep), String(gross + dep)),
        p(String(gross), String(gross)),
        p(String(dep), String(dep)),
      ),
    ),
  },
  {
    key: "contract",
    cases: [
      one(
        p(
          "What determines the current portion of an instalment note?",
          "Phần nợ ngắn hạn của khoản vay trả dần được xác định theo gì?",
        ),
        p(
          "Principal due in the applicable period after the reporting date",
          "Nợ gốc đến hạn trong khoảng thời gian xét từ ngày báo cáo",
        ),
        p(
          "The word 'long-term' in the account name",
          "Chữ ‘dài hạn’ trong tên tài khoản",
        ),
        p("Dividends declared", "Cổ tức đã công bố"),
        p("Historical equipment cost", "Nguyên giá máy móc"),
      ),
      one(
        p(
          "What is a coupon on an ordinary bond?",
          "Khoản coupon của trái phiếu thông thường là gì?",
        ),
        p(
          "An interest payment specified in the bond terms",
          "Khoản tiền lãi theo điều khoản trái phiếu",
        ),
        p("An owner withdrawal", "Khoản chủ rút vốn"),
        p("Part of accumulated depreciation", "Một phần khấu hao lũy kế"),
        p("The price of a new share issue", "Giá phát hành cổ phần mới"),
      ),
      one(
        p(
          "When is a cash dividend recorded as payable in this unit?",
          "Theo bài này, khi nào ghi nhận Cổ tức phải trả?",
        ),
        p("At declaration", "Khi công bố"),
        p(
          "When the company first issues shares",
          "Khi công ty phát hành cổ phần lần đầu",
        ),
        p("At the record date only", "Chỉ vào ngày chốt danh sách"),
        p("When a loan is approved", "Khi được duyệt vay"),
      ),
      one(
        p(
          "A loan has already repaid part of its principal. Which balance is relevant to simple interest for the next interval?",
          "Đã trả một phần gốc. Số dư nào dùng để tính lãi đơn cho khoảng thời gian tiếp theo?",
        ),
        p(
          "Outstanding loan principal during the interval",
          "Nợ gốc còn lại trong khoảng thời gian đó",
        ),
        p("The full original loan forever", "Luôn dùng toàn bộ gốc ban đầu"),
        p("Total cash dividends payable", "Tổng cổ tức phải trả"),
        p("The asset's original cost", "Nguyên giá tài sản"),
      ),
      one(
        p(
          "What does retained earnings not measure?",
          "Lợi nhuận giữ lại không đo khoản nào?",
        ),
        p(
          "Cash reserved in a bank account",
          "Tiền được dành riêng trong tài khoản ngân hàng",
        ),
        p(
          "Accumulated profit less distributions in this model",
          "Kết quả tích lũy sau khi trừ các khoản phân phối trong mô hình",
        ),
        p("Part of equity", "Một phần vốn chủ sở hữu"),
        p(
          "The earnings retained rather than distributed",
          "Kết quả được giữ lại thay vì phân phối",
        ),
      ),
    ],
  },
];

const entries = [
  [p("Receive a cash loan", "Nhận tiền vay"), cash, loan, retained, revenue],
  [
    p(
      "Accrue current interest not yet paid",
      "Ghi lãi vay phát sinh trong kỳ nhưng chưa trả",
    ),
    interest,
    interestDue,
    loan,
    cash,
  ],
  [
    p(
      "Pay principal only on an existing loan",
      "Chỉ trả gốc của khoản vay đã ghi",
    ),
    loan,
    cash,
    interest,
    interestDue,
  ],
  [
    p(
      "Issue shares in a simplified single contributed equity account",
      "Phát hành cổ phần, dùng một tài khoản vốn góp trong mô hình giản lược",
    ),
    cash,
    paidIn,
    ordinaryExpense,
    revenue,
  ],
  [
    p(
      "Declare a cash dividend payable next month",
      "Công bố cổ tức tiền mặt trả tháng sau",
    ),
    retained,
    dividendDue,
    interest,
    cash,
  ],
] as const;
const medium = [
  {
    key: "entries",
    cases: entries.map(([q, a, b, wrongA, wrongB]) =>
      both(
        p(
          `${q[0]}. Which two sides are correct?`,
          `${q[1]}. Chọn hai dòng định khoản đúng.`,
        ),
        dr(a),
        cr(b),
        dr(wrongA),
        cr(wrongB),
      ),
    ),
  },
  {
    key: "classify",
    cases: schedules.map(([balance, a, b]) =>
      both(
        units(
          `Outstanding principal is ${balance}. Instalments of ${a} and ${b} fall within twelve months, with all others later. Which two amounts are right?`,
          `Nợ gốc còn ${balance}. Hai kỳ trả ${a} và ${b} đến hạn trong 12 tháng tới, phần khác trả sau. Hai số liệu nào đúng?`,
        ),
        p(`Current principal is ${a + b}`, `Nợ gốc ngắn hạn ${a + b}`),
        p(
          `Noncurrent principal is ${balance - a - b}`,
          `Nợ gốc dài hạn ${balance - a - b}`,
        ),
        p(`Current principal is ${a}`, `Nợ gốc ngắn hạn ${a}`),
        p(`Noncurrent principal is ${balance}`, `Nợ gốc dài hạn ${balance}`),
      ),
    ),
  },
  {
    key: "capitalize",
    cases: assets.map(([invoice, transport, install, upkeep]) =>
      both(
        units(
          `The machine invoice is ${invoice}; necessary freight ${transport} and testing ${install}. Later routine upkeep is ${upkeep}. Which two amounts are right at the time of recording?`,
          `Hóa đơn máy ${invoice}; phí vận chuyển cần thiết ${transport} và chạy thử ${install}. Bảo dưỡng định kỳ sau đó ${upkeep}. Hai số liệu nào đúng khi ghi nhận?`,
        ),
        p(
          `Capitalized cost is ${invoice + transport + install}`,
          `Nguyên giá ${invoice + transport + install}`,
        ),
        p(`Maintenance expense is ${upkeep}`, `Chi phí bảo dưỡng ${upkeep}`),
        p(
          `Capitalized cost includes upkeep and is ${invoice + transport + install + upkeep}`,
          `Nguyên giá gồm cả bảo dưỡng và là ${invoice + transport + install + upkeep}`,
        ),
        p(
          `Freight and installation must both be charged as upkeep`,
          `Phải ghi cả vận chuyển và chạy thử vào chi phí bảo dưỡng`,
        ),
      ),
    ),
  },
  {
    key: "funding",
    cases: [
      both(
        p(
          "What two outcomes follow a cash loan receipt?",
          "Nhận tiền vay làm thay đổi hai khoản nào?",
        ),
        p("Cash increases", "Tiền tăng"),
        p("Loan payable increases", "Nợ vay tăng"),
        p("Earnings increase", "Lợi nhuận tăng"),
        p("Dividends payable increase", "Cổ tức phải trả tăng"),
      ),
      both(
        p(
          "At payment of an already-declared dividend what two changes occur?",
          "Khi trả cổ tức đã công bố, hai khoản nào thay đổi?",
        ),
        p("Cash falls", "Tiền giảm"),
        p("Dividends payable falls", "Cổ tức phải trả giảm"),
        p("A new current expense arises", "Phát sinh thêm chi phí trong kỳ"),
        p("Contributed equity rises", "Vốn góp tăng"),
      ),
      both(
        p(
          "What two items does a no-par, single-account share issuance for cash increase in this exercise?",
          "Phát hành cổ phần thu tiền, ghi vào một tài khoản vốn góp theo mô hình đơn giản của bài, làm tăng hai khoản nào?",
        ),
        cash,
        paidIn,
        revenue,
        interestDue,
      ),
      both(
        p(
          "A note is payable in instalments while a plain bond pays coupons and principal at maturity. What are two reasons to inspect their schedules?",
          "Khoản vay trả dần còn trái phiếu thông thường trả lãi định kỳ và hoàn gốc khi đáo hạn. Vì sao cần đọc lịch trả của cả hai? Chọn hai lý do.",
        ),
        p(
          "Principal can fall at different dates",
          "Các ngày giảm nợ gốc có thể khác nhau",
        ),
        p(
          "Interest and principal can have different timings",
          "Thời điểm trả lãi và trả gốc có thể khác nhau",
        ),
        p(
          "Both must generate sales revenue",
          "Cả hai phải tạo doanh thu bán hàng",
        ),
        p(
          "Both distribute dividends every time a payment is made",
          "Mỗi lần trả tiền đều là chia cổ tức",
        ),
      ),
      both(
        p(
          "Which two balances are removed when selling a depreciable machine?",
          "Khi bán máy đã trích khấu hao, cần xóa hai số dư nào?",
        ),
        cost,
        accum,
        interestDue,
        retained,
      ),
    ],
  },
];

const hard = [
  {
    key: "sale-effect",
    cases: assets.map(([gross, dep, gain]) =>
      both(
        units(
          `Original cost is ${gross}, accumulated depreciation ${dep}, and cash proceeds ${gross - dep + gain}. No disposal costs. Which two observations follow?`,
          `Nguyên giá ${gross}, khấu hao lũy kế ${dep}, thu tiền bán ${gross - dep + gain}. Không có chi phí thanh lý. Hai nhận định nào đúng?`,
        ),
        p(`The gain is ${gain}`, `Lãi thanh lý ${gain}`),
        p(
          `Credit Equipment for its full cost of ${gross}`,
          `Ghi Có Máy móc đủ nguyên giá ${gross}`,
        ),
        p(`Debit Loss for ${gain}`, `Ghi Nợ Lỗ thanh lý ${gain}`),
        p(
          `Credit Equipment for only ${gross - dep}`,
          `Chỉ ghi Có Máy móc ${gross - dep}`,
        ),
      ),
    ),
  },
  {
    key: "net-equity",
    cases: assets.map(([open, issued, profit, distribution]) =>
      both(
        units(
          `Opening retained earnings are ${open}, new shares are issued for ${issued}, current profit is ${profit}, and a dividend of ${distribution} is declared but unpaid. No other change. Which two statements are correct?`,
          `Lợi nhuận giữ lại đầu kỳ ${open}, phát hành cổ phần thu ${issued}, lãi trong kỳ ${profit}, công bố cổ tức ${distribution} chưa trả. Không có thay đổi khác. Hai nhận định nào đúng?`,
        ),
        p(
          `Retained earnings end at ${open + profit - distribution}`,
          `Lợi nhuận giữ lại cuối kỳ ${open + profit - distribution}`,
        ),
        p(
          `Total equity increases by ${issued + profit - distribution}`,
          `Tổng vốn chủ sở hữu tăng ${issued + profit - distribution}`,
        ),
        p(
          `Retained earnings include the share proceeds of ${issued}`,
          `Lợi nhuận giữ lại bao gồm tiền phát hành cổ phần ${issued}`,
        ),
        p(
          `Profit falls by the dividend of ${distribution}`,
          `Lợi nhuận trong kỳ giảm do cổ tức ${distribution}`,
        ),
      ),
    ),
  },
  {
    key: "principal-versus-interest",
    cases: schedules.map(([opening, principal, , paidInterest]) =>
      both(
        units(
          `Opening loan principal is ${opening}. A payment covers ${principal} principal and ${paidInterest} interest incurred in this period and not yet booked. Which two conclusions follow?`,
          `Nợ gốc đầu kỳ ${opening}. Khoản trả gồm ${principal} tiền gốc và ${paidInterest} tiền lãi phát sinh trong kỳ chưa ghi sổ. Hai kết luận nào đúng?`,
        ),
        p(
          `Remaining principal is ${opening - principal}`,
          `Nợ gốc còn ${opening - principal}`,
        ),
        p(
          `Profit is reduced by ${paidInterest}`,
          `Lợi nhuận giảm ${paidInterest}`,
        ),
        p(
          `Remaining principal is ${opening - principal - paidInterest}`,
          `Nợ gốc còn ${opening - principal - paidInterest}`,
        ),
        p(
          `Profit is reduced by ${principal + paidInterest}`,
          `Lợi nhuận giảm ${principal + paidInterest}`,
        ),
      ),
    ),
  },
  {
    key: "diagnose",
    cases: [
      both(
        p(
          "Maintenance is incorrectly capitalized. No depreciation has yet been posted. Which two figures are too high?",
          "Bảo dưỡng bị ghi nhầm vào nguyên giá. Chưa ghi khấu hao. Hai chỉ tiêu nào bị ghi cao?",
        ),
        cost,
        p("Current profit", "Lợi nhuận trong kỳ"),
        cash,
        ordinaryExpense,
      ),
      both(
        p(
          "The asset sale proceeds are less than carrying amount. Which two effects are right?",
          "Tiền bán máy thấp hơn giá trị còn lại. Hai nhận định nào đúng?",
        ),
        p("Record a loss", "Ghi lỗ thanh lý"),
        dr(accum),
        p("Record a gain", "Ghi lãi thanh lý"),
        cr(accum),
      ),
      both(
        p(
          "A dividend payable was properly recorded at declaration. At payment, the accountant correctly credited Cash but debited Retained earnings again. Which two balances are wrong?",
          "Đã ghi đúng Cổ tức phải trả khi công bố. Lúc trả, kế toán ghi Có Tiền đúng nhưng lại ghi Nợ Lợi nhuận giữ lại. Hai khoản nào bị ghi sai?",
        ),
        p("Retained earnings are understated", "Lợi nhuận giữ lại bị ghi thấp"),
        p("Dividends payable are overstated", "Cổ tức phải trả bị ghi cao"),
        p("Cash is overstated", "Tiền bị ghi cao"),
        p(
          "Current profit is understated by the posting",
          "Lợi nhuận trong kỳ bị ghi thấp do bút toán này",
        ),
      ),
      both(
        p(
          "Cash from new shares was correctly debited, but the credit was posted to Loan payable. Which two errors result?",
          "Tiền thu từ phát hành cổ phần đã ghi Nợ đúng nhưng ghi Có Nợ vay. Hai sai lệch nào phát sinh?",
        ),
        p("Liabilities are overstated", "Nợ phải trả bị ghi cao"),
        p("Contributed equity is understated", "Vốn góp bị ghi thấp"),
        p("Cash is overstated", "Tiền bị ghi cao"),
        p(
          "The amount should instead be current sales",
          "Phải ghi khoản này vào doanh thu trong kỳ",
        ),
      ),
      both(
        p(
          "A machine sale was recorded using the original cost as its carrying amount even though it was depreciated. Which two checks correct the analysis?",
          "Khi bán máy, kế toán dùng nguyên giá làm giá trị còn lại dù đã ghi khấu hao. Hai việc nào sửa được cách tính?",
        ),
        p(
          "Find accumulated depreciation through the disposal date",
          "Tính khấu hao lũy kế đến ngày bán",
        ),
        p(
          "Compare proceeds with cost net of accumulated depreciation",
          "So tiền thu với nguyên giá đã trừ khấu hao lũy kế",
        ),
        p(
          "Add residual value to the proceeds",
          "Cộng giá trị thanh lý ước tính vào tiền thu",
        ),
        p(
          "Keep the sold asset's accumulated depreciation on the books",
          "Giữ khấu hao lũy kế của máy đã bán trên sổ",
        ),
      ),
    ],
  },
];

export const accountingCapitalPool = () =>
  analyticsPool(capitalId, { easy, medium, hard, match, diagnose });
export const accountingCapitalReview = () =>
  composeAssessment(
    `${capitalId}-review`,
    [accountingCapitalPool()],
    "SECTION_REVIEW",
  );
