import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { foundationsId } from "./foundations";

const caseNames = [
  p("A repair shop", "Một xưởng sửa máy"),
  p("A photo studio", "Một tiệm ảnh"),
  p("A translation studio", "Một cơ sở dịch thuật"),
  p("A tailoring shop", "Một tiệm may"),
];
const numbers = [
  [9, 4, 2],
  [14, 5, 3],
  [19, 8, 6],
  [24, 11, 5],
] as const;
const amounts = (en: string, vi: string) =>
  p(`${en} All amounts are in millions of VND.`, `${vi} Đơn vị: triệu đồng.`);
const number = (value: number) => p(String(value), String(value));
const none = p("No change", "Không đổi");
const opCash = p(
  "Net cash from operating activities",
  "Lưu chuyển tiền thuần từ hoạt động kinh doanh",
);
const financing = p(
  "Financing cash inflow",
  "Dòng tiền vào từ hoạt động tài chính",
);
const revenue = p("Service revenue", "Doanh thu dịch vụ");
const cash = p("Cash", "Tiền");
const receivable = p("Accounts receivable", "Phải thu khách hàng");
const liability = p("Liabilities", "Nợ phải trả");
const equity = p("Owner's equity", "Vốn chủ sở hữu");
const match: Pair[] = [
  [
    p("Income statement", "Báo cáo kết quả hoạt động kinh doanh"),
    p(
      "Explains the period's revenue, expenses and profit",
      "Cho biết doanh thu, chi phí và lợi nhuận trong kỳ",
    ),
  ],
  [
    p("Equity rollforward", "Báo cáo biến động vốn chủ sở hữu"),
    p(
      "Explains how profit, contributions and drawings move the owner's balance",
      "Giải thích lợi nhuận, vốn góp và vốn rút làm số dư vốn thay đổi ra sao",
    ),
  ],
  [
    p("Balance sheet", "Bảng cân đối kế toán"),
    p(
      "Shows the position of the business at a specified date",
      "Cho biết tình hình tài sản và nguồn vốn tại một ngày xác định",
    ),
  ],
  [
    p("Cash flow statement", "Báo cáo lưu chuyển tiền tệ"),
    p(
      "Separates cash movements into operating, investing and financing activities",
      "Phân dòng tiền theo hoạt động kinh doanh, đầu tư và tài chính",
    ),
  ],
  [
    p("Managerial accounting", "Kế toán quản trị"),
    p(
      "Can report each job's cost to an internal decision maker",
      "Có thể cung cấp chi phí từng đơn việc cho người quản lý nội bộ",
    ),
  ],
  [
    p(
      "Current receivable in the unit exercises",
      "Khoản phải thu ngắn hạn trong bài học",
    ),
    p(
      "A claim on a customer due in the next billing cycle",
      "Khoản khách hàng phải trả trong kỳ thanh toán sắp tới",
    ),
  ],
];

const diagnose: Pair[] = [
  [
    p(
      "Cash and profit rose because loan proceeds were booked as service revenue",
      "Tiền và lợi nhuận tăng vì kế toán ghi tiền vay vào doanh thu dịch vụ",
    ),
    p(
      "Keep the cash receipt and recognize a loan liability instead of revenue",
      "Giữ khoản tiền đã thu; ghi tăng nợ vay thay cho doanh thu",
    ),
  ],
  [
    p(
      "Closing reports omit the unpaid portion of the current month's wages",
      "Báo cáo cuối kỳ bỏ sót phần lương tháng này chưa trả",
    ),
    p(
      "Recognize an expense and a liability without a current cash outflow",
      "Ghi chi phí và nợ phải trả; chưa ghi dòng tiền ra trong kỳ",
    ),
  ],
  [
    p(
      "A business reports customer collections on old invoices as new service revenue",
      "Cơ sở ghi tiền thu theo hóa đơn cũ thành doanh thu mới",
    ),
    p(
      "Reduce the receivable by the amount collected; do not record the revenue again",
      "Giảm phải thu đúng số tiền đã thu, không ghi lại doanh thu",
    ),
  ],
  [
    p(
      "The owner paid a household bill from business cash and recorded rent expense for the shop",
      "Chủ trả hóa đơn gia đình bằng tiền của cơ sở rồi ghi vào chi phí thuê của tiệm",
    ),
    p(
      "Treat the payment as the owner's withdrawal in the sole-owner example",
      "Trong mô hình một chủ, chuyển khoản chi sang vốn chủ rút",
    ),
  ],
  [
    p(
      "Cash paid for next month's rent is already in this month's expenses",
      "Tiền thuê của tháng sau đã trả và bị ghi ngay vào chi phí tháng này",
    ),
    p(
      "Recognize a prepayment asset at this reporting date",
      "Tại ngày báo cáo, ghi nhận một khoản trả trước trong tài sản",
    ),
  ],
  [
    p(
      "A bank loan due in three years includes principal payable in the next six months; none is current",
      "Khoản vay ba năm có phần gốc phải trả trong sáu tháng tới nhưng không ghi nợ ngắn hạn",
    ),
    p(
      "Separate the portion due in six months from the qualifying long-term remainder",
      "Tách phần nợ gốc đến hạn sau sáu tháng khỏi phần còn lại đủ điều kiện xếp dài hạn",
    ),
  ],
];

const easy = [
  {
    key: "report",
    cases: [
      one(
        p(
          "A loan officer wants the business's liabilities on 30 June. Which report gives the balances?",
          "Cán bộ tín dụng cần xem số dư nợ phải trả ngày 30/6. Cần đọc báo cáo nào?",
        ),
        match[2]![0],
        match[0]![0],
        match[1]![0],
        match[3]![0],
      ),
      one(
        p(
          "Which report distinguishes cash paid for machinery from cash received from a lender last year?",
          "Báo cáo nào tách khoản tiền mua máy khỏi khoản tiền nhận từ bên cho vay trong năm ngoái?",
        ),
        match[3]![0],
        match[2]![0],
        match[0]![0],
        match[1]![0],
      ),
      one(
        p(
          "Which report is the best starting point for comparing service revenue with wages for May?",
          "Muốn so doanh thu dịch vụ với chi phí lương tháng 5, nên xem báo cáo nào trước?",
        ),
        match[0]![0],
        match[2]![0],
        match[3]![0],
        match[1]![0],
      ),
      one(
        p(
          "Which report separates withdrawals from net income to explain a change in the owner's stake?",
          "Báo cáo nào tách vốn chủ rút khỏi lợi nhuận để giải thích vì sao vốn chủ sở hữu thay đổi?",
        ),
        match[1]![0],
        match[0]![0],
        match[2]![0],
        match[3]![0],
      ),
    ],
  },
  {
    key: "audience",
    cases: [
      one(
        p(
          "A manager needs the labor cost of each repair ticket to set prices. What information should they seek?",
          "Người quản lý cần biết chi phí nhân công của từng đơn sửa máy để định giá. Nên xem thông tin nào?",
        ),
        p(
          "Internal report by repair ticket",
          "Báo cáo nội bộ theo từng đơn sửa",
        ),
        p("Only the total cash balance", "Chỉ số dư tiền tổng cộng"),
        p("Only the period's net income", "Chỉ lợi nhuận trong kỳ"),
        p("An owner withdrawal form", "Phiếu rút vốn của chủ"),
      ),
      one(
        p(
          "A new lender wants comparable summaries of a borrower's position and performance. What is the best starting point?",
          "Bên cho vay mới muốn so sánh tình hình tài chính và kết quả kinh doanh của đơn vị qua các kỳ. Nên xem gì trước?",
        ),
        p("General-purpose financial statements", "Bộ báo cáo tài chính"),
        p("The repair schedule for one shift", "Lịch sửa máy của một ca"),
        p("A list of names on a staff roster", "Danh sách tên nhân viên"),
        p("The owner's grocery receipts", "Hóa đơn mua thực phẩm của chủ"),
      ),
      one(
        p(
          "Which event is outside a sole owner's business records?",
          "Việc nào không thuộc sổ sách của cơ sở một chủ?",
        ),
        p(
          "The owner pays a personal dentist from a personal account",
          "Chủ trả tiền nha sĩ cho mình bằng tài khoản cá nhân",
        ),
        p("The owner contributes cash to the shop", "Chủ góp tiền vào cơ sở"),
        p("The shop borrows a bank loan", "Cơ sở vay ngân hàng"),
        p("The shop collects a repair bill", "Cơ sở thu tiền sửa máy"),
      ),
      one(
        p(
          "Which evidence supports recognizing repair revenue for June rather than a possibility of future work?",
          "Căn cứ nào cho thấy có thể ghi doanh thu sửa máy tháng 6, chứ không chỉ là việc có thể làm sau này?",
        ),
        p(
          "A June service completion record accepted by the customer",
          "Biên bản khách xác nhận công việc đã hoàn thành trong tháng 6",
        ),
        p("An unanswered price quote", "Báo giá chưa có phản hồi"),
        p("A calendar slot reserved for July", "Lịch hẹn sửa vào tháng 7"),
        p("An equipment purchase order", "Đơn đặt mua máy móc của cơ sở"),
      ),
    ],
  },
  {
    key: "assets",
    cases: [
      one(
        p(
          "Which item is normally a noncurrent asset in these exercises?",
          "Trong các bài này, khoản nào thường là tài sản dài hạn?",
        ),
        p(
          "A machine held for use over five years",
          "Máy dự kiến sử dụng trong năm năm",
        ),
        p(
          "Ordinary cash available now",
          "Tiền sẵn dùng cho hoạt động thường ngày",
        ),
        p(
          "Customer invoices due next week",
          "Khoản khách phải trả vào tuần tới",
        ),
        p(
          "One month's prepaid rent for next month",
          "Tiền thuê đã trả trước cho tháng tới",
        ),
      ),
      one(
        p(
          "Which item creates a liability for the business?",
          "Khoản nào làm phát sinh nợ phải trả của cơ sở?",
        ),
        p(
          "Wages already earned by staff but not paid",
          "Tiền lương nhân viên đã làm việc nhưng chưa được trả",
        ),
        p("A customer's account receivable", "Khoản phải thu khách hàng"),
        p("A machine paid for in full", "Máy móc đã thanh toán đủ"),
        p("Cash contributed by the owner", "Tiền chủ góp vào cơ sở"),
      ),
      one(
        p(
          "No money has been paid yet for a completed service. Which asset rises at recognition?",
          "Cơ sở đã cung cấp dịch vụ nhưng khách chưa trả đồng nào. Khi ghi nhận, tài sản nào tăng?",
        ),
        receivable,
        cash,
        p("Equipment", "Máy móc"),
        p("Prepaid rent", "Tiền thuê trả trước"),
      ),
      one(
        p(
          "Equity is best described as which amount?",
          "Số vốn chủ sở hữu được xác định thế nào?",
        ),
        p(
          "Recorded assets less liabilities",
          "Tài sản đã ghi nhận trừ nợ phải trả",
        ),
        p("All cash in the bank", "Toàn bộ tiền gửi ngân hàng"),
        p("Total revenue for the month", "Tổng doanh thu trong tháng"),
        p(
          "The estimated selling price of the business",
          "Giá ước tính nếu bán cơ sở",
        ),
      ),
    ],
  },
  {
    key: "recognition",
    cases: [
      one(
        p(
          "In July, a customer pays an invoice for a service recorded as revenue in June. What happens to July revenue from that service?",
          "Tháng 7 khách trả tiền cho dịch vụ đã ghi doanh thu tháng 6. Riêng dịch vụ này làm doanh thu tháng 7 thay đổi thế nào?",
        ),
        none,
        p("Increases by the amount collected", "Tăng đúng số tiền thu"),
        p("Decreases by the amount collected", "Giảm đúng số tiền thu"),
        p(
          "Increases by twice the amount collected",
          "Tăng gấp đôi số tiền thu",
        ),
      ),
      one(
        p(
          "A sole owner takes cash for private spending. Where should the accountant record the equity effect?",
          "Chủ cơ sở rút tiền chi tiêu riêng. Khoản làm giảm vốn này được ghi là gì?",
        ),
        p("Owner withdrawal", "Vốn chủ rút"),
        p("Operating wages", "Chi phí lương"),
        p("Service revenue", "Doanh thu dịch vụ"),
        p("Bank loan repayment", "Trả nợ vay ngân hàng"),
      ),
      one(
        p(
          "Which is a cash movement from investing in this unit?",
          "Khoản nào là dòng tiền đầu tư theo cách phân loại trong bài?",
        ),
        p("Buying equipment for cash", "Chi tiền mua máy móc"),
        p("Paying staff wages", "Trả lương nhân viên"),
        p("Collecting a service fee", "Thu tiền dịch vụ"),
        p("Borrowing from a bank", "Nhận tiền vay ngân hàng"),
      ),
      one(
        p(
          "In this unit, what is rent paid in March for premises to be used only in April, as of 31 March?",
          "Theo giả định của bài, ngày 31/3 phân loại thế nào khoản tiền thuê đã trả trong tháng 3 để chỉ dùng mặt bằng trong tháng 4?",
        ),
        p("Prepaid expense asset", "Tài sản trả trước"),
        p("A liability to the landlord", "Nợ phải trả cho bên cho thuê"),
        p("March rent expense", "Chi phí thuê tháng 3"),
        p("A withdrawal by the owner", "Vốn chủ rút"),
      ),
    ],
  },
  {
    key: "residual",
    cases: numbers.map(([a, b], i) =>
      one(
        amounts(
          `${caseNames[i]![0]} reports ${a} of assets and ${b} of liabilities at month-end. What is equity?`,
          `${caseNames[i]![1]} có tài sản ${a} và nợ phải trả ${b} vào cuối tháng. Vốn chủ sở hữu là bao nhiêu?`,
        ),
        number(a - b),
        number(a + b),
        number(a),
        number(b - a),
      ),
    ),
  },
];

const medium = [
  {
    key: "expense-timing",
    cases: [
      both(
        p(
          "Staff earned April wages but the shop owes the full amount at month-end. Which two changes follow in April?",
          "Nhân viên đã làm việc trong tháng 4 nhưng cuối tháng cơ sở chưa trả lương. Hai khoản nào thay đổi đúng như mô tả?",
        ),
        p("Wages expense rises", "Chi phí lương tăng"),
        p("Wages payable rises", "Nợ lương tăng"),
        p(
          "Cash falls when unpaid wages are recognized",
          "Tiền giảm ngay khi ghi lương chưa trả",
        ),
        p(
          "Recognizing unpaid wages increases equity",
          "Ghi lương chưa trả làm tăng vốn chủ sở hữu",
        ),
      ),
      both(
        p(
          "In May, the shop pays wages recorded as owed at the end of April. Which two effects belong in May?",
          "Tháng 5 cơ sở trả khoản lương đã ghi nợ từ cuối tháng 4. Hai ảnh hưởng nào thuộc tháng 5?",
        ),
        p("Cash falls", "Tiền giảm"),
        p("Wages payable falls", "Nợ lương giảm"),
        p(
          "New wage expense rises by the payment",
          "Chi phí lương mới tăng bằng khoản trả",
        ),
        p(
          "May equity rises from this payment",
          "Khoản trả này làm tăng vốn chủ sở hữu tháng 5",
        ),
      ),
      both(
        p(
          "The shop consumes an entire month of prepaid rent without another payment. Which two effects follow?",
          "Cơ sở đã sử dụng hết phần thuê của một tháng trả trước và không trả thêm. Hai ảnh hưởng nào đúng?",
        ),
        p("Rent expense rises", "Chi phí thuê tăng"),
        p("The prepayment asset falls", "Tài sản trả trước giảm"),
        p("Cash falls in the month of use", "Tiền giảm trong tháng sử dụng"),
        p("A new rent liability appears", "Phát sinh thêm nợ tiền thuê"),
      ),
      both(
        amounts(
          "The shop incurs 9 in wages this month and pays 6 now. Nothing was owed at the start. Which two effects are right?",
          "Cơ sở phát sinh 9 tiền lương tháng này và đã trả 6. Đầu tháng không nợ lương. Hai ảnh hưởng nào đúng?",
        ),
        p("Wage expense for the month is 9", "Chi phí lương trong tháng là 9"),
        p("Wages payable at the end are 3", "Nợ lương cuối tháng là 3"),
        p(
          "Operating cash outflow for wages is 9",
          "Dòng tiền kinh doanh chi trả lương là 9",
        ),
        p(
          "The unpaid 3 do not affect current profit",
          "Phần 3 chưa trả không ảnh hưởng lợi nhuận kỳ này",
        ),
      ),
    ],
  },
  {
    key: "loan",
    cases: numbers.map(([a], i) =>
      both(
        amounts(
          `${caseNames[i]![0]} receives ${a} from a bank. Loan principal is due entirely in three years. Which two observations are correct?`,
          `${caseNames[i]![1]} nhận ${a} tiền vay ngân hàng. Toàn bộ nợ gốc đến hạn sau ba năm. Hai nhận định nào đúng?`,
        ),
        p(`Cash rises by ${a}`, `Tiền tăng ${a}`),
        p(`Noncurrent debt rises by ${a}`, `Nợ dài hạn tăng ${a}`),
        p(`Service revenue rises by ${a}`, `Doanh thu dịch vụ tăng ${a}`),
        p(`Investing cash inflow is ${a}`, `Dòng tiền đầu tư thu vào ${a}`),
      ),
    ),
  },
  {
    key: "paid-collection",
    cases: numbers.map(([a, b], i) =>
      both(
        amounts(
          `${caseNames[i]![0]} collects ${b} of a ${a} service invoice recognized last month. What changes when it collects the money? Choose two.`,
          `${caseNames[i]![1]} thu ${b} trong khoản phải thu ${a} từ dịch vụ đã ghi nhận tháng trước. Khi thu tiền, hai khoản nào thay đổi đúng như mô tả?`,
        ),
        p(`Cash increases by ${b}`, `Tiền tăng ${b}`),
        p(`Receivables decrease by ${b}`, `Phải thu giảm ${b}`),
        p(`Equity increases by ${a}`, `Vốn chủ sở hữu tăng ${a}`),
        p(`New revenue of ${b} is earned`, `Phát sinh doanh thu mới ${b}`),
      ),
    ),
  },
  {
    key: "balance-flow",
    cases: [
      both(
        p(
          "Which two are amounts measured at 31 May rather than over the month?",
          "Hai khoản nào được xác định tại ngày 31/5 thay vì tính trong cả tháng?",
        ),
        cash,
        receivable,
        revenue,
        opCash,
      ),
      both(
        p(
          "Which two represent flows during the period, not amounts still on hand or owed at month-end?",
          "Hai khoản nào là số phát sinh trong kỳ, không phải số còn giữ hoặc còn nợ cuối kỳ?",
        ),
        revenue,
        opCash,
        liability,
        cash,
      ),
      both(
        p(
          "The shop needs figures that explain a change between opening and closing balances. Which two are changes over the period?",
          "Cơ sở cần số liệu giải thích chênh lệch giữa số dư đầu kỳ và cuối kỳ. Hai khoản nào phản ánh biến động trong kỳ?",
        ),
        financing,
        p("Net income", "Lợi nhuận trong kỳ"),
        equity,
        receivable,
      ),
      both(
        p(
          "Which two should use an 'as of' date rather than 'for the month' in a report heading?",
          "Hai khoản nào nên ghi là số liệu 'tại ngày...' thay vì 'trong tháng...' ?",
        ),
        equity,
        liability,
        financing,
        p("March wage expense", "Chi phí lương tháng 3"),
      ),
    ],
  },
  {
    key: "owner-and-assets",
    cases: [
      both(
        p(
          "An owner transfers money to the business expressly as capital. Which two effects follow?",
          "Chủ chuyển tiền vào cơ sở để góp vốn. Hai ảnh hưởng nào đúng?",
        ),
        p("Cash increases", "Tiền tăng"),
        p("Equity increases", "Vốn chủ sở hữu tăng"),
        p("Revenue increases", "Doanh thu tăng"),
        p("A bank debt is created", "Phát sinh nợ vay ngân hàng"),
      ),
      both(
        p(
          "The business pays cash for a machine ready for use next month. Consider only the purchase date. What two changes occur?",
          "Cơ sở trả tiền mua máy, tháng sau máy mới sẵn sàng sử dụng. Chỉ xét ngày mua, hai khoản nào thay đổi?",
        ),
        p("Cash decreases", "Tiền giảm"),
        p("Equipment increases", "Máy móc tăng"),
        p("Wages payable increases", "Nợ lương tăng"),
        p("Owner's withdrawal increases", "Vốn chủ rút tăng"),
      ),
      both(
        p(
          "Cash is taken by the owner for private use. What two effects follow?",
          "Chủ rút tiền để chi tiêu riêng. Hai ảnh hưởng nào đúng?",
        ),
        p("Cash decreases", "Tiền giảm"),
        p("Equity decreases", "Vốn chủ sở hữu giảm"),
        p("Operating expense increases", "Chi phí kinh doanh tăng"),
        p(
          "Operating cash inflow increases",
          "Dòng tiền kinh doanh thu vào tăng",
        ),
      ),
      both(
        p(
          "The business pays only the principal on an old loan. Which two effects follow?",
          "Cơ sở chỉ trả nợ gốc của khoản vay cũ. Hai ảnh hưởng nào đúng?",
        ),
        p("Cash decreases", "Tiền giảm"),
        p("Loan payable decreases", "Nợ vay giảm"),
        p("Current service revenue decreases", "Doanh thu dịch vụ kỳ này giảm"),
        p("Investing cash inflow increases", "Dòng tiền đầu tư thu vào tăng"),
      ),
    ],
  },
];

const hard = [
  {
    key: "timing",
    cases: numbers.map(([a, b, c], i) =>
      both(
        amounts(
          `${caseNames[i]![0]} earns ${a} on credit, collects ${b} on those bills, and owes ${c} in unpaid wages. No other events occur this month. Which two results are correct?`,
          `${caseNames[i]![1]} hoàn thành dịch vụ trị giá ${a} cho khách trả sau, đã thu ${b} trong số đó và còn nợ lương ${c}. Trong tháng không có nghiệp vụ khác. Hai kết quả nào đúng?`,
        ),
        p(`Net income is ${a - c}`, `Lợi nhuận là ${a - c}`),
        p(`Operating cash flow is ${b}`, `Dòng tiền kinh doanh thuần là ${b}`),
        p(`Receivables close at ${a}`, `Phải thu cuối tháng là ${a}`),
        p(
          "No liability remains at month-end",
          "Cuối tháng không còn nợ phải trả",
        ),
      ),
    ),
  },
  {
    key: "equity-roll",
    cases: numbers.map(([a, b, c], i) =>
      both(
        amounts(
          `${caseNames[i]![0]} has opening equity of ${a}, an owner contribution of ${b}, a net loss of ${c}, and a withdrawal of 1. Which two conclusions follow?`,
          `${caseNames[i]![1]} có vốn chủ sở hữu đầu kỳ ${a}, chủ góp thêm ${b}, lỗ ${c} và rút vốn 1. Hai kết luận nào đúng?`,
        ),
        p(
          `Closing equity is ${a + b - c - 1}`,
          `Vốn chủ sở hữu cuối kỳ là ${a + b - c - 1}`,
        ),
        p(
          `Owner transactions alone increase equity by ${b - 1}`,
          `Chỉ tính góp và rút vốn thì vốn chủ sở hữu tăng ${b - 1}`,
        ),
        p(
          `The loss reduces equity by ${b + c}`,
          `Khoản lỗ làm giảm vốn chủ sở hữu ${b + c}`,
        ),
        p(
          `It is enough to report the contribution of ${b} as revenue`,
          `Chỉ cần ghi khoản góp vốn ${b} vào doanh thu`,
        ),
      ),
    ),
  },
  {
    key: "advance",
    cases: numbers.map(([a, b, c], i) =>
      both(
        amounts(
          `${caseNames[i]![0]} collected ${a} from customers, paid ${b} for current wages, and prepaid ${c} for next month's rent. All collections were earned this month. Which two results are correct?`,
          `${caseNames[i]![1]} thu ${a} từ dịch vụ hoàn thành trong tháng, trả lương tháng này ${b} và trả trước tiền thuê tháng sau ${c}. Hai kết quả nào đúng?`,
        ),
        p(`Net income is ${a - b}`, `Lợi nhuận là ${a - b}`),
        p(
          `Cash from operations is ${a - b - c}`,
          `Dòng tiền kinh doanh thuần là ${a - b - c}`,
        ),
        p(
          "There is no prepaid asset after the rent payment",
          "Trả tiền thuê xong không còn tài sản trả trước",
        ),
        p(
          "The rent payment is an investing cash flow",
          "Tiền thuê đã trả thuộc dòng tiền đầu tư",
        ),
      ),
    ),
  },
  {
    key: "skip",
    cases: [
      both(
        p(
          "The business omits a cash loan entirely; no interest applies in this question. Which two statements follow?",
          "Cơ sở bỏ sót toàn bộ khoản tiền vay đã nhận; câu này không xét lãi. Hai nhận định nào đúng?",
        ),
        p(
          "Assets and liabilities are both understated",
          "Tài sản và nợ phải trả đều bị ghi thiếu",
        ),
        p(
          "The accounting equation may still balance",
          "Phương trình kế toán vẫn có thể cân bằng",
        ),
        p(
          "Profit is necessarily understated",
          "Lợi nhuận chắc chắn bị ghi thiếu",
        ),
        p(
          "A transaction-free check of equality will find the error",
          "Chỉ cần kiểm tra hai vế bằng nhau là tìm được lỗi",
        ),
      ),
      both(
        p(
          "A clerk records a credit service twice, in full, before any cash is received. Which two statements follow?",
          "Kế toán ghi hai lần toàn bộ nghiệp vụ cung cấp dịch vụ cho khách trả sau. Khách chưa trả đồng nào. Hai nhận định nào đúng?",
        ),
        p(
          "Receivables and revenue are overstated",
          "Phải thu và doanh thu đều bị ghi thừa",
        ),
        p(
          "The balance sheet can still balance",
          "Bảng cân đối kế toán vẫn có thể cân bằng",
        ),
        p(
          "Cash is overstated by the duplicate amount",
          "Tiền bị ghi thừa đúng phần ghi lặp",
        ),
        p(
          "Liabilities are overstated by the duplicate amount",
          "Nợ phải trả bị ghi thừa đúng phần ghi lặp",
        ),
      ),
      both(
        p(
          "An owner contribution is posted as service revenue in full. Cash is posted correctly. Which two observations are right?",
          "Khoản tiền chủ góp bị ghi hết vào doanh thu dịch vụ. Số tiền thu được ghi đúng. Hai nhận định nào đúng?",
        ),
        p("Profit is overstated", "Lợi nhuận bị ghi cao hơn thực tế"),
        p(
          "Total ending equity can still be correct",
          "Tổng vốn chủ sở hữu cuối kỳ vẫn có thể đúng",
        ),
        p("Cash is understated", "Tiền bị ghi thấp hơn thực tế"),
        p(
          "A receivable should replace cash",
          "Cần thay khoản tiền bằng một khoản phải thu",
        ),
      ),
      both(
        p(
          "The business records only the cash payment for equipment and calls it a current expense. Assume no equipment use yet. Which two amounts are understated?",
          "Cơ sở mua máy bằng tiền và ghi toàn bộ vào chi phí kỳ này dù chưa sử dụng máy. Hai khoản nào bị ghi thấp hơn thực tế?",
        ),
        p("Total assets", "Tổng tài sản"),
        p("Profit", "Lợi nhuận"),
        p("Cash", "Tiền"),
        p("Liabilities", "Nợ phải trả"),
      ),
    ],
  },
  {
    key: "cash-reconcile",
    cases: numbers.map(([a, b, c], i) =>
      both(
        amounts(
          `${caseNames[i]![0]} starts with ${a} cash, buys equipment for ${b} in cash and borrows ${c}. There is no operating cash flow. Which two conclusions are correct?`,
          `${caseNames[i]![1]} có tiền đầu kỳ ${a}, chi ${b} mua máy và nhận ${c} tiền vay. Không có dòng tiền kinh doanh. Hai kết luận nào đúng?`,
        ),
        p(`Closing cash is ${a - b + c}`, `Tiền cuối kỳ là ${a - b + c}`),
        p(`Cash changes by −${b} + ${c}`, `Tiền biến động −${b} + ${c}`),
        p(
          `The purchase reduces profit by ${b} at purchase`,
          `Tại lúc mua, lợi nhuận giảm ${b}`,
        ),
        p(
          `Loan proceeds of ${c} are cash from operations`,
          `Tiền vay ${c} thuộc dòng tiền kinh doanh`,
        ),
      ),
    ),
  },
];

export const accountingFoundationsPool = () =>
  analyticsPool(foundationsId, { easy, medium, hard, match, diagnose });
export const accountingFoundationsReview = () =>
  composeAssessment(
    `${foundationsId}-review`,
    [accountingFoundationsPool()],
    "SECTION_REVIEW",
  );
