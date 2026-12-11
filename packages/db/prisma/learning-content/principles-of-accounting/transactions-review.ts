import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { transactionsId } from "./transactions";

const dr = (en: string, vi: string) => p(`Debit ${en}`, `Ghi Nợ ${vi}`);
const cr = (en: string, vi: string) => p(`Credit ${en}`, `Ghi Có ${vi}`);
const debit = p("Debit", "Bên Nợ");
const credit = p("Credit", "Bên Có");
const bothSides = p(
  "List separate amounts on both sides",
  "Ghi riêng số tiền vào cả hai bên",
);
const noBalance = p(
  "There is no balance to list",
  "Không có số dư để đưa lên bảng",
);
const journal = p("Dated journal entry", "Bút toán nhật ký theo ngày");
const ledger = p(
  "Ledger for the named account",
  "Sổ cái của tài khoản tương ứng",
);
const trial = p("Unadjusted trial balance", "Bảng cân đối thử chưa điều chỉnh");
const dateSource = p(
  "Source evidence of the event",
  "Chứng từ xác nhận nghiệp vụ",
);
const cash = p("Cash", "Tiền");
const ar = p("Accounts receivable", "Phải thu khách hàng");
const ap = p("Accounts payable", "Phải trả người bán");
const advances = p("Customer advances", "Tiền khách trả trước");
const equipment = p("Equipment", "Máy móc, thiết bị");
const revenue = p("Service revenue", "Doanh thu dịch vụ");
const rent = p("Rent expense", "Chi phí thuê mặt bằng");
const capital = p("Owner capital", "Vốn chủ sở hữu góp");
const debitAccount = ([en, vi]: Text) => dr(en, vi);
const creditAccount = ([en, vi]: Text) => cr(en, vi);

const matches: Pair[] = [
  [
    dateSource,
    p(
      "Establishes what happened and when",
      "Làm căn cứ xác định nghiệp vụ và thời điểm xảy ra",
    ),
  ],
  [
    journal,
    p(
      "Groups the lines of one event by date and reference",
      "Tập hợp các dòng của một nghiệp vụ theo ngày và mã tham chiếu",
    ),
  ],
  [
    ledger,
    p(
      "Groups movements and balances by account",
      "Tập hợp phát sinh và số dư theo từng tài khoản",
    ),
  ],
  [
    trial,
    p(
      "Compares debit and credit totals of posted net balances before adjustments",
      "So tổng hai cột số dư trước điều chỉnh",
    ),
  ],
  [
    p("Compound journal entry", "Bút toán có từ ba dòng trở lên"),
    p(
      "Records an event with more than two affected accounts",
      "Ghi một nghiệp vụ ảnh hưởng hơn hai tài khoản",
    ),
  ],
  [
    p("Normal balance", "Bên có số dư thông thường"),
    p(
      "The side on which an account of that type ordinarily increases",
      "Bên thường dùng để ghi tăng tài khoản thuộc loại đó",
    ),
  ],
];

const diagnoses: Pair[] = [
  [
    p(
      "Bank shows a receipt for a service performed next month, but the journal credits revenue",
      "Sao kê có khoản nhận trước cho dịch vụ tháng sau nhưng nhật ký đã ghi Có doanh thu",
    ),
    p(
      "Use the delivery record to verify timing; credit a customer advance instead",
      "Đối chiếu thời điểm hoàn thành dịch vụ; ghi Có tiền khách trả trước thay cho doanh thu",
    ),
  ],
  [
    p(
      "A payment line appears twice in Cash but once in the journal and other account",
      "Một khoản chi xuất hiện hai lần trên sổ Tiền nhưng chỉ một lần ở nhật ký và tài khoản đối ứng",
    ),
    p(
      "Reverse only the extra posting in Cash after checking the reference",
      "Kiểm tra mã tham chiếu và hủy đúng dòng ghi thừa trong sổ Tiền",
    ),
  ],
  [
    p(
      "Two credits in the journal are collapsed into one on the supplier ledger",
      "Hai dòng Có trong nhật ký bị gộp thành một ở sổ nhà cung cấp",
    ),
    p(
      "Check the two account names and post each amount separately",
      "Kiểm tra tên hai tài khoản và chuyển đúng từng khoản vào sổ tương ứng",
    ),
  ],
  [
    p(
      "The trial balance shows Cash debits and credits as two separate numbers",
      "Bảng cân đối thử ghi cả tổng phát sinh Nợ và tổng phát sinh Có của Tiền",
    ),
    p(
      "Subtract the smaller side and list only the net balance",
      "Lấy bên lớn trừ bên nhỏ và chỉ ghi số dư",
    ),
  ],
  [
    p(
      "An accepted delivery with supplier debt is missing from both journal and ledger",
      "Đã nhận hàng và phát sinh nợ nhà cung cấp nhưng cả nhật ký lẫn sổ cái đều chưa ghi",
    ),
    p(
      "Use receiving evidence to record the missing event; agreement of totals will not flag it",
      "Dựa vào chứng từ nhận hàng để ghi nghiệp vụ còn thiếu; hai cột cân không báo lỗi này",
    ),
  ],
  [
    p(
      "The bank is correct, but a debit in the journal was copied as a credit in the other account",
      "Dòng Tiền đúng nhưng một dòng Nợ từ nhật ký bị chuyển sang bên Có của tài khoản đối ứng",
    ),
    p(
      "Remove the wrong-side posting and place the original amount on the correct side",
      "Hủy dòng chuyển sai bên rồi ghi đúng số tiền vào bên Nợ",
    ),
  ],
];

const accountQuestions = [
  [cash, debit],
  [ar, debit],
  [equipment, debit],
  [rent, debit],
  [ap, credit],
  [advances, credit],
  [capital, credit],
  [revenue, credit],
] as const;
const evidence = [
  [
    p(
      "When was the print order actually completed and accepted?",
      "Đơn in thực sự hoàn thành và được khách nghiệm thu khi nào?",
    ),
    p(
      "Completed job record signed by the customer",
      "Biên bản khách ký xác nhận hoàn thành",
    ),
    p("Quote not yet accepted", "Báo giá khách chưa chấp nhận"),
    p("Staff availability list", "Danh sách ca làm còn trống"),
    p("Next month's booking calendar", "Lịch đặt chỗ tháng sau"),
  ],
  [
    p(
      "Did the shop receive the cash shown on the incoming transfer?",
      "Xưởng đã thực nhận khoản tiền chuyển vào chưa?",
    ),
    p(
      "Bank record showing a completed receipt",
      "Chứng từ ngân hàng xác nhận đã nhận tiền",
    ),
    p("Customer's unapproved estimate", "Bản dự toán khách chưa duyệt"),
    p(
      "Packing note with no payment record",
      "Phiếu đóng gói không có thông tin thanh toán",
    ),
    p("Personal list of household spending", "Danh sách chi tiêu gia đình"),
  ],
  [
    p(
      "Was the invoiced machine physically received in June?",
      "Máy trên hóa đơn có được giao đến xưởng trong tháng 6 không?",
    ),
    p(
      "Equipment receiving record dated in June",
      "Biên bản nhận máy đề ngày trong tháng 6",
    ),
    p("Quote from a second supplier", "Báo giá của nhà cung cấp khác"),
    p("Employee time sheet", "Bảng chấm công"),
    p(
      "Signed order with a future delivery date and no receipt",
      "Đơn đặt hàng đã ký nhưng chưa đến ngày giao, chưa có chứng từ nhận",
    ),
  ],
  [
    p(
      "Which old invoice did this partial collection settle?",
      "Khoản tiền thu một phần này dùng để thanh toán hóa đơn cũ nào?",
    ),
    p(
      "Remittance advice identifying the paid invoice number",
      "Thông báo thanh toán ghi số hóa đơn được trả",
    ),
    p("Supplier wages summary", "Bảng tổng hợp lương của nhà cung cấp"),
    p("Blank copy of the receipt form", "Mẫu phiếu thu chưa điền"),
    p("Shop rent schedule", "Lịch trả tiền thuê xưởng"),
  ],
] as const;

const easy = [
  {
    key: "normal-side",
    cases: accountQuestions.map(([account, side]) =>
      one(
        p(
          `On which side does ${account[0]} normally increase?`,
          `Khi tăng, tài khoản ${account[1]} thường ghi bên nào?`,
        ),
        side,
        side === debit ? credit : debit,
        bothSides,
        noBalance,
      ),
    ),
  },
  {
    key: "evidence",
    cases: evidence.map(([prompt, right, ...wrong]) =>
      one(prompt, right, ...wrong),
    ),
  },
  {
    key: "document",
    cases: [
      one(
        p(
          "Where can you see both account lines as one event on 8 June?",
          "Xem cả hai dòng của nghiệp vụ ngày 8/6 cùng nhau ở đâu?",
        ),
        journal,
        ledger,
        trial,
        dateSource,
      ),
      one(
        p(
          "Where do you see all dated movements in Cash and their net balance?",
          "Xem tất cả các khoản phát sinh theo ngày và số dư ròng của Tiền ở đâu?",
        ),
        ledger,
        trial,
        dateSource,
        journal,
      ),
      one(
        p(
          "Where do you compare the net debit and credit balances of all accounts before adjustments?",
          "So tổng số dư Nợ và tổng số dư Có của tất cả tài khoản trước điều chỉnh ở bảng nào?",
        ),
        trial,
        dateSource,
        journal,
        ledger,
      ),
      one(
        p(
          "What is used first to verify that an event actually occurred rather than only being planned?",
          "Xem gì trước để biết nghiệp vụ thực sự xảy ra chứ không chỉ nằm trong kế hoạch?",
        ),
        dateSource,
        journal,
        ledger,
        trial,
      ),
    ],
  },
  {
    key: "net-side",
    cases: [
      [15, 7],
      [5, 12],
      [18, 3],
      [9, 16],
    ].map(([a, b]) =>
      one(
        p(
          `The ledger shows debit movements of ${a} and credit movements of ${b}, with no opening balance. On which side does its balance go?`,
          `Tài khoản có tổng phát sinh Nợ ${a}, tổng phát sinh Có ${b} và số dư đầu kỳ bằng 0. Điền số dư vào bên nào?`,
        ),
        a! > b! ? debit : credit,
        a! > b! ? credit : debit,
        bothSides,
        noBalance,
      ),
    ),
  },
];

const events = [
  [
    p(
      "Collect an old service invoice. The revenue was recorded last month.",
      "Thu tiền theo hóa đơn dịch vụ đã ghi doanh thu tháng trước.",
    ),
    cash,
    ar,
    revenue,
    ap,
  ],
  [
    p(
      "Purchase equipment on credit with nothing paid at delivery.",
      "Nhận máy mua chịu, chưa trả tiền khi nhận.",
    ),
    equipment,
    ap,
    rent,
    cash,
  ],
  [
    p(
      "Receive a customer's payment before starting the service.",
      "Nhận tiền khách trả trước khi bắt đầu làm dịch vụ.",
    ),
    cash,
    advances,
    ar,
    revenue,
  ],
  [
    p(
      "Finish and deliver a service on credit.",
      "Hoàn thành dịch vụ và cho khách trả sau.",
    ),
    ar,
    revenue,
    cash,
    advances,
  ],
  [
    p(
      "Pay part of a previously recorded debt to a supplier.",
      "Trả bớt khoản nợ nhà cung cấp đã ghi sổ.",
    ),
    ap,
    cash,
    rent,
    equipment,
  ],
  [
    p(
      "The owner transfers money to the business as a contribution.",
      "Chủ chuyển tiền vào đơn vị để góp vốn.",
    ),
    cash,
    capital,
    ar,
    revenue,
  ],
  [
    p(
      "Pay rent in cash for premises used in the current month.",
      "Chi tiền thuê mặt bằng đã sử dụng trong tháng này.",
    ),
    rent,
    cash,
    equipment,
    ap,
  ],
  [
    p(
      "The business completes all work covered by an advance already collected and recorded as a liability.",
      "Cơ sở hoàn thành toàn bộ công việc mà khách đã trả trước và kế toán đã ghi nợ phải trả.",
    ),
    advances,
    revenue,
    cash,
    ap,
  ],
] as const;

const medium = [
  {
    key: "accounts",
    cases: events.map(([event, drName, crName, wrongDr, wrongCr]) =>
      both(
        p(
          `${event[0]} Which two lines belong in the entry?`,
          `${event[1]} Chọn hai dòng cần ghi trong bút toán.`,
        ),
        debitAccount(drName),
        creditAccount(crName),
        debitAccount(wrongDr),
        creditAccount(wrongCr),
      ),
    ),
  },
  {
    key: "ledger-check",
    cases: [
      [17, 5],
      [8, 15],
      [19, 4],
      [6, 14],
      [27, 12],
      [4, 21],
      [28, 16],
      [11, 33],
    ].map(([a, b]) =>
      both(
        p(
          `An account with no opening balance has debit entries totaling ${a} and credits totaling ${b}. Choose the correct balance and test of the posting.`,
          `Tài khoản không có số dư đầu kỳ, tổng phát sinh bên Nợ ${a}, bên Có ${b}. Chọn số dư đúng và cách kiểm tra việc chuyển sổ.`,
        ),
        p(
          `List ${Math.abs(a! - b!)} on the ${a! > b! ? "debit" : "credit"} side`,
          `Ghi dư ${a! > b! ? "Nợ" : "Có"} ${Math.abs(a! - b!)}`,
        ),
        p(
          "Trace the ledger lines to the dated journal entries",
          "Lần theo từng dòng sổ cái về bút toán nhật ký cùng ngày",
        ),
        p(`List ${a! + b!} on the debit side`, `Ghi dư Nợ ${a! + b!}`),
        p(
          "Reverse every credit when it reaches the ledger",
          "Đổi mọi dòng Có thành Nợ khi chuyển sổ",
        ),
      ),
    ),
  },
  {
    key: "stages",
    cases: [
      both(
        p(
          "On posting one debit line for equipment, which two details must agree with the journal?",
          "Khi chuyển một dòng Nợ của Máy móc, hai chi tiết nào phải khớp với nhật ký?",
        ),
        p("The account name", "Tên tài khoản"),
        p("The debit side", "Bên Nợ"),
        p("The trial balance column total", "Tổng cột trên bảng cân đối thử"),
        p(
          "The supplier's separate monthly total",
          "Số tổng cuối tháng của riêng nhà cung cấp",
        ),
      ),
      both(
        p(
          "Before listing an account in the trial balance, what two steps are needed?",
          "Trước khi đưa một tài khoản lên bảng cân đối thử, cần thực hiện hai bước nào?",
        ),
        p("Find its net balance", "Tính số dư ròng"),
        p(
          "Determine the side of the net balance",
          "Xác định số dư ở bên Nợ hay Có",
        ),
        p(
          "List gross changes in both columns",
          "Điền tổng phát sinh vào cả hai cột",
        ),
        p(
          "Move all balances to the credit column",
          "Chuyển mọi số dư sang cột Có",
        ),
      ),
      both(
        p(
          "What belongs in each dated journal entry? Choose two.",
          "Một bút toán nhật ký có ngày cần kèm hai thông tin nào?",
        ),
        p("The affected accounts", "Các tài khoản liên quan"),
        p(
          "Amounts and sides for each line",
          "Số tiền và bên ghi của từng dòng",
        ),
        p(
          "One net amount for all accounts combined",
          "Một số tiền ròng gộp mọi tài khoản",
        ),
        p(
          "The business's final market valuation",
          "Giá thị trường cuối cùng của cả đơn vị",
        ),
      ),
      both(
        p(
          "A trial balance differs before adjustments. Which two actions help locate the cause?",
          "Bảng cân đối thử chưa điều chỉnh bị lệch. Hai việc nào giúp tìm sai sót?",
        ),
        p("Re-add both columns", "Cộng lại cả hai cột"),
        p(
          "Compare listed balances with the ledger",
          "So số dư đã ghi trên bảng với sổ cái",
        ),
        p(
          "Post the whole difference as service revenue",
          "Ghi toàn bộ chênh lệch thành doanh thu dịch vụ",
        ),
        p("Delete the smaller column", "Xóa cột có tổng nhỏ hơn"),
      ),
    ],
  },
];

const amounts = [
  [19, 5],
  [23, 8],
  [31, 14],
  [16, 7],
  [27, 11],
] as const;
const hard = [
  {
    key: "compound",
    cases: amounts.map(([total, paid]) =>
      both(
        p(
          `The shop receives equipment worth ${total} million VND. It pays ${paid} now and owes the rest. The Cash credit is already correct. Which two lines complete the entry?`,
          `Xưởng nhận máy trị giá ${total} triệu đồng, trả ngay ${paid} và còn nợ phần còn lại. Dòng Có Tiền đã đúng. Hai dòng nào hoàn thành bút toán?`,
        ),
        dr(`Equipment ${total}`, `Máy móc ${total}`),
        cr(
          `Accounts payable ${total - paid}`,
          `Phải trả người bán ${total - paid}`,
        ),
        dr(`Equipment ${paid}`, `Máy móc ${paid}`),
        cr(`Accounts payable ${total}`, `Phải trả người bán ${total}`),
      ),
    ),
  },
  {
    key: "wrong-side",
    cases: amounts.map(([opening, amount]) =>
      both(
        p(
          `A Rent expense debit of ${amount} was posted as a credit. The journal and Cash posting are correct. Immediately before posting this entry, Rent expense had a debit balance of ${opening}. What two checks describe the error before correction?`,
          `Một dòng Nợ Chi phí thuê ${amount} bị chuyển sang bên Có. Nhật ký và sổ Tiền đã đúng. Ngay trước khi chuyển bút toán, Chi phí thuê dư Nợ ${opening}. Hai nhận định nào mô tả đúng sai sót trước khi sửa?`,
        ),
        p(
          `Rent expense now shows a debit balance of ${opening - amount}`,
          `Chi phí thuê hiện dư Nợ ${opening - amount}`,
        ),
        p(
          `Credit exceeds debit by ${2 * amount} if this is the only error`,
          `Tổng Có lớn hơn tổng Nợ ${2 * amount} nếu chỉ có lỗi này`,
        ),
        p(
          `Rent expense correctly shows a debit balance of ${opening + amount}`,
          `Chi phí thuê đã ghi đúng, dư Nợ ${opening + amount}`,
        ),
        p(
          `The totals still agree because Cash was correct`,
          `Hai cột vẫn cân vì Tiền đã ghi đúng`,
        ),
      ),
    ),
  },
  {
    key: "balanced-but-wrong",
    cases: [
      both(
        p(
          "Both sides of a credit sale are posted twice. No money was received. Which two observations are correct?",
          "Cả hai bên của bút toán cung cấp dịch vụ cho khách trả sau đều bị chuyển sổ hai lần. Chưa thu tiền. Hai nhận định nào đúng?",
        ),
        p(
          "Receivables and revenue are overstated",
          "Phải thu và doanh thu bị ghi cao hơn thực tế",
        ),
        p(
          "The trial balance can still agree",
          "Bảng cân đối thử vẫn có thể cân",
        ),
        p("Cash must also be overstated", "Tiền chắc chắn cũng bị ghi thừa"),
        p(
          "An adjusting entry for rent would correct the duplicate",
          "Bút toán điều chỉnh tiền thuê sẽ sửa được lỗi ghi trùng",
        ),
      ),
      both(
        p(
          "Equipment paid for in cash was debited to Rent expense. Cash was correctly credited. Which two statements are true?",
          "Mua máy bằng tiền nhưng ghi Nợ Chi phí thuê; dòng Có Tiền đã đúng. Hai nhận định nào đúng?",
        ),
        p("Equipment is understated", "Máy móc bị ghi thấp hơn thực tế"),
        p(
          "Moving the debit to Equipment will not change the debit-column total here",
          "Chuyển dòng Nợ sang Máy móc không làm thay đổi tổng cột Nợ trong trường hợp này",
        ),
        p(
          "The original trial balance must be out of balance",
          "Bảng cân đối thử ban đầu chắc chắn bị lệch",
        ),
        p(
          "The cash payment should be recorded a second time",
          "Cần ghi khoản chi tiền lần thứ hai",
        ),
      ),
      both(
        p(
          "The shop's receipt of loan proceeds was left out entirely. Which two statements are true?",
          "Cơ sở bỏ sót toàn bộ nghiệp vụ nhận tiền vay. Hai nhận định nào đúng?",
        ),
        p(
          "Cash and the liability are both understated",
          "Tiền và nợ vay đều bị ghi thiếu",
        ),
        p(
          "Matching loan and bank records can find the gap",
          "Đối chiếu hồ sơ vay với sao kê có thể phát hiện khoản còn thiếu",
        ),
        p(
          "The debit side must exceed the credit side",
          "Tổng Nợ chắc chắn lớn hơn tổng Có",
        ),
        p(
          "The missing loan was earned revenue",
          "Khoản vay bị bỏ sót vốn là doanh thu đã thực hiện",
        ),
      ),
      both(
        p(
          "A partial collection on a fully recorded prior service is credited to Revenue instead of Receivables. Cash is correct. Which two accounts are overstated?",
          "Thu một phần tiền dịch vụ đã ghi nhận đầy đủ kỳ trước nhưng ghi Có Doanh thu thay vì Phải thu. Sổ Tiền đã đúng. Hai tài khoản nào có số dư cao hơn thực tế?",
        ),
        ar,
        revenue,
        cash,
        ap,
      ),
      both(
        p(
          "A one-sided credit is missing after posting a three-line equipment purchase. The debit and the other credit are correct. Which two actions would help?",
          "Khi chuyển bút toán mua máy có ba dòng, kế toán bỏ sót một dòng Có; hai dòng còn lại đã đúng. Hai việc nào giúp xử lý?",
        ),
        p(
          "Look for a missing credit equal to the difference",
          "Tìm dòng Có bị thiếu có số tiền bằng chênh lệch",
        ),
        p(
          "Compare every entry line with its ledger account",
          "Đối chiếu từng dòng nhật ký với sổ cái của tài khoản tương ứng",
        ),
        p("Reverse the correct debit", "Hủy dòng Nợ đã ghi đúng"),
        p(
          "Post on the debit side until both totals agree",
          "Ghi thêm vào bên Nợ cho đến khi hai cột bằng nhau",
        ),
      ),
    ],
  },
  {
    key: "netting",
    cases: amounts.map(([asset, payment]) =>
      both(
        p(
          `A shop has opening Cash of ${asset}, receives 6 in cash for owner capital and pays ${payment} against an existing credit balance owed to a supplier. Ignore other balances. Which two conclusions are right?`,
          `Cơ sở có Tiền đầu kỳ ${asset}, nhận 6 vốn chủ góp bằng tiền và trả ${payment} cho khoản nợ nhà cung cấp đã ghi Có. Không xét các số dư khác. Hai kết luận nào đúng?`,
        ),
        p(
          `Closing Cash is a debit of ${asset + 6 - payment}`,
          `Tiền cuối kỳ dư Nợ ${asset + 6 - payment}`,
        ),
        p(
          `The payment reduces Accounts payable by ${payment}`,
          `Khoản trả làm giảm Phải trả người bán ${payment}`,
        ),
        p(
          `The contribution adds 6 to Service revenue`,
          `Khoản góp vốn làm Doanh thu dịch vụ tăng 6`,
        ),
        p(
          `The supplier payment raises the supplier liability by ${payment}`,
          `Khoản trả làm nợ nhà cung cấp tăng ${payment}`,
        ),
      ),
    ),
  },
];

export const accountingTransactionsPool = () =>
  analyticsPool(transactionsId, {
    easy,
    medium,
    hard,
    match: matches,
    diagnose: diagnoses,
  });
export const accountingTransactionsReview = () =>
  composeAssessment(
    `${transactionsId}-review`,
    [accountingTransactionsPool()],
    "SECTION_REVIEW",
  );
