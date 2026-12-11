import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { cashReceivablesId } from "./cash-receivables";

const cash = p("Cash", "Tiền");
const ar = p("Accounts receivable", "Phải thu khách hàng");
const allowance = p(
  "Allowance for doubtful accounts",
  "Dự phòng phải thu khó đòi",
);
const badDebt = p("Bad debt expense", "Chi phí nợ khó đòi");
const fee = p("Bank fee expense", "Chi phí ngân hàng");
const debit = (a: Text) => p(`Debit ${a[0]}`, `Ghi Nợ ${a[1]}`);
const credit = (a: Text) => p(`Credit ${a[0]}`, `Ghi Có ${a[1]}`);
const amount = (en: string, vi: string) =>
  p(`${en} Amounts are in millions of VND.`, `${vi} Đơn vị: triệu đồng.`);
const noEntry = p(
  "No new business journal entry",
  "Không ghi thêm bút toán trên sổ cơ sở",
);

const match: Pair[] = [
  [
    p("Authorization", "Phê duyệt"),
    p(
      "Permission granted before a payment is released",
      "Cho phép chi trước khi thực hiện khoản thanh toán",
    ),
  ],
  [
    p("Custody of funds", "Giữ và sử dụng tiền"),
    p(
      "Possession of cash or ability to move funds",
      "Giữ tiền mặt hoặc có khả năng thực hiện chuyển tiền",
    ),
  ],
  [
    p("Deposit in transit", "Tiền gửi đang chuyển"),
    p(
      "Already in the business ledger, not yet credited by the bank",
      "Cơ sở đã ghi khoản nộp nhưng ngân hàng chưa ghi Có",
    ),
  ],
  [
    p("Outstanding payment", "Khoản chi chưa được ngân hàng thanh toán"),
    p(
      "Already recorded as a payment in the books, not yet paid by the bank",
      "Sổ đã ghi chi nhưng ngân hàng chưa thực hiện",
    ),
  ],
  [
    allowance,
    p(
      "A contra-asset representing estimated uncollectible receivables",
      "Khoản điều chỉnh giảm tài sản do ước tính phải thu khó đòi",
    ),
  ],
  [
    p("Aging schedule", "Bảng tuổi nợ"),
    p(
      "Groups outstanding invoices by time past their due dates",
      "Xếp các hóa đơn chưa thu theo thời gian quá hạn",
    ),
  ],
];

const diagnose: Pair[] = [
  [
    p(
      "A deposit was booked by the business and appears in next month's statement",
      "Cơ sở đã ghi khoản nộp, tháng sau khoản đó xuất hiện trên sao kê",
    ),
    p(
      "Add it on the bank side for this cut-off; do not post again",
      "Cộng vào phía sao kê tại ngày chốt này, không ghi sổ lần nữa",
    ),
  ],
  [
    p(
      "A bank fee appears on the statement but not in the ledger",
      "Sao kê có phí ngân hàng nhưng sổ chưa ghi",
    ),
    p(
      "Record fee expense and reduce book Cash",
      "Ghi chi phí ngân hàng và giảm Tiền trên sổ",
    ),
  ],
  [
    p(
      "An identified transfer settles an invoice previously booked as revenue",
      "Khoản khách chuyển có mã hóa đơn đã ghi doanh thu trước đó",
    ),
    p(
      "Increase Cash and reduce the related receivable without new revenue",
      "Tăng Tiền, giảm khoản phải thu liên quan, không ghi doanh thu mới",
    ),
  ],
  [
    p(
      "The allowance has a debit balance before applying an aging credit target",
      "Dự phòng đang dư Nợ trước khi tính số dư Có cần có theo bảng tuổi nợ",
    ),
    p(
      "Credit enough to cancel the debit and establish the credit target",
      "Ghi Có đủ để bù số dư Nợ rồi tạo số dư Có cần có",
    ),
  ],
  [
    p(
      "An approved individual write-off was covered by an existing allowance",
      "Khoản nợ được duyệt xóa sổ đã nằm trong dự phòng",
    ),
    p(
      "Use the allowance and reduce the named receivable instead of recording another expense",
      "Dùng dự phòng và giảm phải thu của khách đó, không ghi thêm chi phí",
    ),
  ],
  [
    p(
      "The same clerk creates, releases and records payments",
      "Một nhân viên vừa lập, vừa thực hiện, vừa ghi sổ các khoản chi",
    ),
    p(
      "Have a separate reviewer verify original bank and approval records",
      "Giao người độc lập đối chiếu sao kê gốc và chứng từ phê duyệt",
    ),
  ],
];

const easyCases: readonly (readonly [Text, Text, Text, Text, Text])[] = [
  [
    p(
      "Who should review a bank reconciliation?",
      "Ai nên rà soát bảng đối chiếu ngân hàng?",
    ),
    p(
      "Someone independent of payment preparation and posting",
      "Người không lập lệnh chi và không ghi sổ khoản chi",
    ),
    p(
      "Only the person who entered all payments",
      "Chỉ người đã ghi sổ mọi khoản chi",
    ),
    p("Only the supplier who received payment", "Chỉ nhà cung cấp nhận tiền"),
    p("Only the employee with custody of cash", "Chỉ người đang giữ tiền"),
  ],
  [
    p(
      "What should the reviewer use to confirm the bank's closing balance?",
      "Người kiểm tra nên dùng gì để xác nhận số dư cuối kỳ phía ngân hàng?",
    ),
    p(
      "An original statement for the same cut-off",
      "Sao kê gốc đến cùng ngày chốt",
    ),
    p("A prior sales forecast", "Dự báo bán hàng kỳ trước"),
    p("A list of estimated bad debts", "Danh sách ước tính nợ khó đòi"),
    p("An old purchase quotation", "Báo giá mua hàng cũ"),
  ],
  [
    p(
      "Which side is adjusted for a genuine bank error not caused by the business?",
      "Nếu ngân hàng ghi sai và sổ cơ sở ghi đúng, điều chỉnh phía nào trên bảng đối chiếu?",
    ),
    p("Statement side", "Phía sao kê"),
    p("Business ledger side", "Phía sổ cơ sở"),
    p("Owner capital account", "Tài khoản Vốn chủ sở hữu"),
    p("Revenue account", "Tài khoản Doanh thu"),
  ],
  [
    p(
      "The business already posted a deposit; it has not reached the statement. Does it post another entry?",
      "Cơ sở đã ghi khoản nộp nhưng sao kê chưa có. Có cần ghi thêm một bút toán không?",
    ),
    noEntry,
    debit(cash),
    credit(cash),
    credit(ar),
  ],
  [
    p(
      "Which account is credited when a previously unrecorded bank fee becomes known?",
      "Khi phát hiện phí ngân hàng chưa ghi, bút toán ghi Có tài khoản nào?",
    ),
    cash,
    allowance,
    ar,
    fee,
  ],
  [
    p(
      "How is the allowance classified?",
      "Dự phòng phải thu khó đòi thuộc loại nào?",
    ),
    p("Contra-asset", "Tài khoản điều chỉnh giảm tài sản"),
    p("Gross sales", "Doanh thu gộp"),
    p("Bank deposit", "Tiền gửi ngân hàng"),
    p("Owner distribution", "Khoản chủ rút vốn"),
  ],
  [
    p(
      "What is the balance expected to be collected in the aging example?",
      "Trong ví dụ tuổi nợ, chỉ tiêu nào phản ánh số dự kiến thu được?",
    ),
    p("Gross receivables less allowance", "Phải thu gộp trừ dự phòng"),
    p("Gross receivables plus allowance", "Phải thu gộp cộng dự phòng"),
    p("Cash plus gross receivables", "Tiền cộng phải thu gộp"),
    p("The allowance by itself", "Riêng số dự phòng"),
  ],
  [
    p(
      "What does an aging approach directly estimate?",
      "Phương pháp dựa trên bảng tuổi nợ trực tiếp ước tính khoản nào?",
    ),
    p("The required ending allowance", "Số dư dự phòng cần có cuối kỳ"),
    p("All cash deposits this month", "Mọi khoản nộp tiền trong tháng"),
    p("New sales expected next month", "Doanh thu mới dự kiến tháng tới"),
    p("The bank closing balance", "Số dư cuối kỳ theo ngân hàng"),
  ],
  [
    p(
      "Which account is debited in a write-off under the allowance method?",
      "Khi xóa sổ khoản nợ theo phương pháp dự phòng, ghi Nợ tài khoản nào?",
    ),
    allowance,
    cash,
    ar,
    fee,
  ],
  [
    p(
      "Which event justifies increasing a customer's receivable on the book side of a bank reconciliation?",
      "Nghiệp vụ nào làm tăng Phải thu khách hàng khi cập nhật sổ từ bảng đối chiếu?",
    ),
    p(
      "Bank reverses the customer's earlier collection",
      "Ngân hàng đảo khoản thu của khách đã ghi trước đó",
    ),
    p(
      "Bank clears a supplier check",
      "Ngân hàng thanh toán séc của nhà cung cấp",
    ),
    p("Owner deposits capital", "Chủ nộp vốn"),
    p("Bank records a service fee", "Ngân hàng thu phí dịch vụ"),
  ],
];

const cases = [
  [72, 9, 4, 2],
  [93, 12, 6, 3],
  [124, 11, 3, 5],
  [105, 10, 7, 4],
  [67, 13, 8, 6],
] as const;
const counts = [
  [96, 11, 4, 3],
  [120, 12, 6, 4],
  [143, 13, 5, 2],
  [188, 17, 7, 6],
  [83, 9, 3, 2],
] as const;
const easy = [
  {
    key: "definitions",
    cases: easyCases.map(([q, right, ...wrong]) => one(q, right, ...wrong)),
  },
  {
    key: "statement",
    cases: cases.map(([balance, deposit, outstanding]) =>
      one(
        amount(
          `The bank shows ${balance}. A deposit of ${deposit} already in the books is in transit, and an issued payment of ${outstanding} has not cleared. What is adjusted bank cash?`,
          `Sao kê có số dư ${balance}. Đã ghi sổ khoản nộp ${deposit} nhưng ngân hàng chưa ghi Có. Đã ghi khoản chi ${outstanding} nhưng ngân hàng chưa thanh toán. Số dư sau điều chỉnh phía sao kê là bao nhiêu?`,
        ),
        p(
          String(balance + deposit - outstanding),
          String(balance + deposit - outstanding),
        ),
        p(
          String(balance + deposit + outstanding),
          String(balance + deposit + outstanding),
        ),
        p(
          String(balance - deposit - outstanding),
          String(balance - deposit - outstanding),
        ),
        p(
          String(balance - deposit + outstanding),
          String(balance - deposit + outstanding),
        ),
      ),
    ),
  },
  {
    key: "gross-net",
    cases: counts.map(([gross, target]) =>
      one(
        amount(
          `Gross receivables are ${gross}, and the adjusted allowance credit is ${target}. How much is shown as net receivables?`,
          `Phải thu gộp ${gross}, dự phòng sau điều chỉnh dư Có ${target}. Phải thu thuần là bao nhiêu?`,
        ),
        p(String(gross - target), String(gross - target)),
        p(String(gross + target), String(gross + target)),
        p(String(gross), String(gross)),
        p(String(target), String(target)),
      ),
    ),
  },
];

const journal = [
  [
    p(
      "An identified customer transfer against an outstanding invoice has not been posted",
      "Khách chuyển tiền trả một hóa đơn còn phải thu nhưng sổ chưa ghi",
    ),
    cash,
    ar,
    badDebt,
    allowance,
  ],
  [
    p(
      "An unrecorded bank fee is confirmed",
      "Xác nhận phí ngân hàng chưa ghi sổ",
    ),
    fee,
    cash,
    ar,
    allowance,
  ],
  [
    p(
      "The bank reverses an earlier customer collection after the check is returned",
      "Ngân hàng đảo khoản thu nợ cũ do séc của khách bị trả lại",
    ),
    ar,
    cash,
    allowance,
    fee,
  ],
  [
    p(
      "The ending allowance needs to increase",
      "Cần tăng số dư Có dự phòng cuối kỳ",
    ),
    badDebt,
    allowance,
    cash,
    ar,
  ],
  [
    p(
      "A specific account is written off using an existing allowance",
      "Xóa sổ một khoản phải thu cụ thể bằng dự phòng hiện có",
    ),
    allowance,
    ar,
    badDebt,
    cash,
  ],
] as const;

const medium = [
  {
    key: "entries",
    cases: journal.map(([q, dr, cr, wrongDr, wrongCr]) =>
      both(
        p(
          `${q[0]}. Which two lines should be posted?`,
          `${q[1]}. Cần ghi hai dòng nào?`,
        ),
        debit(dr),
        credit(cr),
        debit(wrongDr),
        credit(wrongCr),
      ),
    ),
  },
  {
    key: "bank-and-books",
    cases: cases.map(([bank, deposit, outstanding, feeAmount]) =>
      both(
        amount(
          `Statement balance is ${bank}, deposit in transit ${deposit}, and outstanding payment ${outstanding}. The only book-side difference is a bank fee of ${feeAmount} not yet recorded. Which two statements are right?`,
          `Số dư sao kê ${bank}, tiền gửi đang chuyển ${deposit}, khoản đã ghi chi nhưng ngân hàng chưa trả ${outstanding}. Phía sổ chỉ thiếu khoản phí ngân hàng ${feeAmount}. Hai nhận định nào đúng?`,
        ),
        p(
          `Adjusted bank balance is ${bank + deposit - outstanding}`,
          `Số dư điều chỉnh phía sao kê là ${bank + deposit - outstanding}`,
        ),
        p(
          `The fee reduces book Cash by ${feeAmount}`,
          `Phí làm giảm Tiền trên sổ ${feeAmount}`,
        ),
        p(
          `The deposit reduces the bank side by ${deposit}`,
          `Khoản nộp làm giảm phía sao kê ${deposit}`,
        ),
        p(
          "Post the outstanding payment again in the business ledger",
          "Ghi lại khoản chi chưa qua ngân hàng vào sổ",
        ),
      ),
    ),
  },
  {
    key: "target-and-net",
    cases: counts.map(([gross, target, old]) =>
      both(
        amount(
          `Gross receivables are ${gross}; aging requires an ending credit of ${target}. The current allowance credit is ${old}. Which two results are correct?`,
          `Phải thu gộp ${gross}; bảng tuổi nợ yêu cầu dự phòng dư Có ${target}. Hiện dự phòng dư Có ${old}. Hai kết quả nào đúng?`,
        ),
        p(
          `Adjustment expense is ${target - old}`,
          `Chi phí điều chỉnh là ${target - old}`,
        ),
        p(
          `Net receivables are ${gross - target}`,
          `Phải thu thuần là ${gross - target}`,
        ),
        p(`Adjustment expense is ${target}`, `Chi phí điều chỉnh là ${target}`),
        p(
          `Net receivables are ${gross - old}`,
          `Phải thu thuần là ${gross - old}`,
        ),
      ),
    ),
  },
  {
    key: "control",
    cases: [
      both(
        p(
          "What two pieces of evidence are especially useful for independently reviewing a supplier payment?",
          "Hai bằng chứng nào hữu ích khi kiểm tra độc lập khoản trả nhà cung cấp?",
        ),
        p("The approved payment instruction", "Lệnh chi đã được duyệt"),
        p(
          "The original bank record showing the payee and amount",
          "Chứng từ ngân hàng gốc cho biết người nhận và số tiền",
        ),
        p("An unrelated sales quote", "Báo giá bán không liên quan"),
        p("Last year's tax estimate alone", "Chỉ ước tính thuế năm trước"),
      ),
      both(
        p(
          "Which two items belong on the bank side and need no repeat journal entry?",
          "Hai khoản nào điều chỉnh phía sao kê và không ghi sổ lần nữa?",
        ),
        p(
          "A deposit in transit already recorded",
          "Tiền gửi đang chuyển đã ghi sổ",
        ),
        p(
          "A payment already booked that has not cleared",
          "Khoản chi đã ghi sổ nhưng chưa qua ngân hàng",
        ),
        p("A fee missing in the books", "Phí ngân hàng chưa ghi sổ"),
        p(
          "A customer transfer missing in the books",
          "Khoản khách chuyển chưa ghi sổ",
        ),
      ),
      both(
        p(
          "What two steps are appropriate for unexplained reconciliation differences?",
          "Hai việc nào phù hợp khi chưa rõ nguyên nhân chênh lệch đối chiếu?",
        ),
        p(
          "Trace the reference and the date to supporting records",
          "So mã tham chiếu và ngày với chứng từ gốc",
        ),
        p(
          "Document follow-up and check later clearance",
          "Ghi lại việc theo dõi và kiểm tra kỳ sau đã khớp chưa",
        ),
        p(
          "Treat the difference as sales without evidence",
          "Coi chênh lệch là doanh thu dù chưa có chứng từ",
        ),
        p(
          "Force Cash to the statement total immediately",
          "Sửa Tiền ngay cho bằng tổng sao kê",
        ),
      ),
      both(
        p(
          "After a write-off against an existing allowance, what two gross balances fall?",
          "Sau khi dùng dự phòng để xóa sổ, hai số dư nào giảm?",
        ),
        ar,
        allowance,
        cash,
        p("Sales", "Doanh thu"),
      ),
      both(
        p(
          "What two sources can inform the next aging loss estimate?",
          "Hai nguồn dữ liệu nào giúp ước tính lại tỷ lệ nợ khó đòi kỳ sau?",
        ),
        p(
          "Collection history by past-due group",
          "Lịch sử thu tiền theo nhóm quá hạn",
        ),
        p(
          "Documented disputes on outstanding invoices",
          "Hồ sơ tranh chấp của hóa đơn chưa thanh toán",
        ),
        p(
          "The next equipment delivery calendar alone",
          "Chỉ lịch nhận máy sắp tới",
        ),
        p("The bank's advertising schedule", "Lịch quảng cáo của ngân hàng"),
      ),
    ],
  },
];

const hard = [
  {
    key: "debit-open",
    cases: counts.map(([gross, target, , debitBalance]) =>
      both(
        amount(
          `Gross receivables are ${gross}. A required ending credit allowance of ${target} is estimated, but it currently has a debit balance of ${debitBalance}. Which two results are correct?`,
          `Phải thu gộp ${gross}. Dự phòng cần dư Có ${target} nhưng hiện đang dư Nợ ${debitBalance}. Hai kết quả nào đúng?`,
        ),
        p(
          `Credit the allowance by ${target + debitBalance}`,
          `Ghi Có Dự phòng ${target + debitBalance}`,
        ),
        p(
          `Show net receivables of ${gross - target}`,
          `Trình bày phải thu thuần ${gross - target}`,
        ),
        p(
          `Credit the allowance by only ${target - debitBalance}`,
          `Chỉ ghi Có Dự phòng ${target - debitBalance}`,
        ),
        p(
          `Show net receivables of ${gross + debitBalance}`,
          `Trình bày phải thu thuần ${gross + debitBalance}`,
        ),
      ),
    ),
  },
  {
    key: "write-off-effect",
    cases: counts.map(([gross, target, written]) =>
      both(
        amount(
          `Immediately before a write-off, gross receivables are ${gross} and the allowance credit is ${target}. The authorized write-off is ${written}. No other changes. Which two resulting balances are correct?`,
          `Ngay trước khi xóa sổ, phải thu gộp ${gross} và dự phòng dư Có ${target}. Khoản được duyệt xóa sổ là ${written}. Không có thay đổi khác. Hai số dư nào đúng sau khi ghi?`,
        ),
        p(
          `Net receivables remain ${gross - target}`,
          `Phải thu thuần vẫn là ${gross - target}`,
        ),
        p(
          `Allowance credit becomes ${target - written}`,
          `Dự phòng còn dư Có ${target - written}`,
        ),
        p(
          `Net receivables fall to ${gross - target - written}`,
          `Phải thu thuần giảm còn ${gross - target - written}`,
        ),
        p(
          `Allowance credit increases to ${target + written}`,
          `Dự phòng tăng dư Có lên ${target + written}`,
        ),
      ),
    ),
  },
  {
    key: "book-bridge",
    cases: cases.map(([balance, transfer, feeAmount, reversal]) =>
      both(
        amount(
          `Book Cash is ${balance}. A statement shows an unposted customer collection of ${transfer}, fee of ${feeAmount}, and reversal of a previously recorded customer collection of ${reversal}. Which two results follow after posting?`,
          `Tiền trên sổ ${balance}. Sao kê có khoản thu nợ khách chưa ghi ${transfer}, phí ${feeAmount} và khoản thu nợ đã ghi nay bị đảo ${reversal}. Hai kết quả nào đúng sau khi cập nhật?`,
        ),
        p(
          `Book Cash becomes ${balance + transfer - feeAmount - reversal}`,
          `Tiền trên sổ thành ${balance + transfer - feeAmount - reversal}`,
        ),
        p(
          `Gross receivables decrease overall by ${transfer - reversal}`,
          `Tổng phải thu gộp giảm ${transfer - reversal}`,
        ),
        p(
          `Book Cash becomes ${balance + transfer + feeAmount + reversal}`,
          `Tiền trên sổ thành ${balance + transfer + feeAmount + reversal}`,
        ),
        p(`New revenue is ${transfer}`, `Phát sinh doanh thu mới ${transfer}`),
      ),
    ),
  },
  {
    key: "diagnostics",
    cases: [
      both(
        p(
          "A clerk posts another Cash debit for a bank deposit already recorded and still in transit. Which two responses are correct?",
          "Kế toán ghi Nợ Tiền thêm lần nữa cho khoản nộp đã ghi sổ nhưng ngân hàng chưa ghi Có. Hai cách xử lý nào đúng?",
        ),
        p("Reverse the duplicate book entry", "Hủy bút toán trùng trên sổ"),
        p(
          "Keep the legitimate timing item on the bank side until it clears",
          "Giữ khoản chênh lệch thời điểm ở phía sao kê đến khi ngân hàng ghi nhận",
        ),
        p("Treat the duplicate as sales", "Coi khoản trùng là doanh thu"),
        p(
          "Ask the bank to post the deposit twice",
          "Yêu cầu ngân hàng ghi Có hai lần",
        ),
      ),
      both(
        p(
          "A transfer for an old invoice correctly debits Cash but mistakenly credits Sales. Which two balances are overstated?",
          "Khoản khách chuyển trả hóa đơn cũ đã ghi Nợ Tiền đúng nhưng ghi Có Doanh thu. Hai chỉ tiêu nào bị ghi cao?",
        ),
        ar,
        p("Sales revenue", "Doanh thu bán hàng"),
        cash,
        allowance,
      ),
      both(
        p(
          "A specific write-off should use the allowance. The clerk credits Receivables correctly but debits expense instead. Which two amounts are overstated relative to the correct result?",
          "Một khoản xóa sổ cần dùng dự phòng. Kế toán ghi Có Phải thu đúng nhưng ghi Nợ Chi phí thay cho Dự phòng. Hai khoản nào cao hơn cách ghi đúng?",
        ),
        badDebt,
        allowance,
        ar,
        cash,
      ),
      both(
        p(
          "The supervisor receives only a summary made by the clerk who approves and records refunds. What two changes would improve review?",
          "Người giám sát chỉ nhận bảng tổng hợp của nhân viên vừa duyệt vừa ghi sổ tiền hoàn. Hai cách nào cải thiện kiểm tra?",
        ),
        p(
          "Obtain the original bank statement independently",
          "Tự lấy sao kê gốc từ ngân hàng",
        ),
        p(
          "Sample refunds against approved customer records and retain sign-off",
          "Chọn mẫu khoản hoàn để so hồ sơ khách đã duyệt và lưu xác nhận",
        ),
        p(
          "Give the clerk sole sign-off on their own work",
          "Chỉ để nhân viên tự ký xác nhận việc mình làm",
        ),
        p("Discard unresolved differences", "Bỏ các chênh lệch chưa xử lý"),
      ),
      both(
        p(
          "November brings cash recovery for a customer balance that was written off. Which two actions fit the unit's allowance model?",
          "Tháng 11 thu lại tiền của một khoản phải thu từng xóa sổ. Hai việc nào đúng theo phương pháp dự phòng trong bài?",
        ),
        p(
          "Restore the recovered part to Receivables and Allowance",
          "Khôi phục phần thu hồi vào Phải thu và Dự phòng",
        ),
        p(
          "Record Cash against the restored receivable",
          "Ghi tăng Tiền và giảm khoản phải thu vừa khôi phục",
        ),
        p("Record a new sale", "Ghi một lần bán mới"),
        p(
          "Reduce the allowance as though this were a new write-off",
          "Giảm dự phòng như khi xóa thêm nợ",
        ),
      ),
    ],
  },
];

export const accountingCashReceivablesPool = () =>
  analyticsPool(cashReceivablesId, { easy, medium, hard, match, diagnose });
export const accountingCashReceivablesReview = () =>
  composeAssessment(
    `${cashReceivablesId}-review`,
    [accountingCashReceivablesPool()],
    "SECTION_REVIEW",
  );
