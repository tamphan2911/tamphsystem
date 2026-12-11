import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { closingId } from "./closing";

const income = p("Income statement", "Báo cáo kết quả hoạt động kinh doanh");
const equity = p(
  "Statement of owner's equity",
  "Báo cáo biến động vốn chủ sở hữu",
);
const balance = p("Balance sheet", "Bảng cân đối kế toán");
const post = p("Post-closing trial balance", "Bảng cân đối thử sau khóa sổ");
const capital = p("Owner capital", "Vốn chủ sở hữu");
const summary = p("Income summary", "Xác định kết quả kinh doanh");
const revenue = p("Service revenue", "Doanh thu dịch vụ");
const wages = p("Wages expense", "Chi phí lương");
const rent = p("Rent expense", "Chi phí thuê");
const drawings = p("Owner withdrawals", "Vốn chủ rút");
const cash = p("Cash", "Tiền");
const advances = p("Customer advances", "Tiền khách trả trước");
const accum = p("Accumulated depreciation", "Khấu hao lũy kế");
const dr = (a: Text, n?: number) =>
  p(
    `Debit ${a[0]}${n === undefined ? "" : ` ${n}`}`,
    `Ghi Nợ ${a[1]}${n === undefined ? "" : ` ${n}`}`,
  );
const cr = (a: Text, n?: number) =>
  p(
    `Credit ${a[0]}${n === undefined ? "" : ` ${n}`}`,
    `Ghi Có ${a[1]}${n === undefined ? "" : ` ${n}`}`,
  );

const match: Pair[] = [
  [
    income,
    p(
      "Reports revenue and expenses for the period",
      "Phản ánh doanh thu và chi phí trong kỳ",
    ),
  ],
  [
    equity,
    p(
      "Explains the change from opening to ending equity",
      "Giải thích chênh lệch giữa vốn đầu kỳ và cuối kỳ",
    ),
  ],
  [
    balance,
    p(
      "Presents assets, liabilities and equity on a date",
      "Trình bày tài sản, nợ phải trả và vốn chủ sở hữu tại một ngày",
    ),
  ],
  [
    post,
    p(
      "Lists the net balances that remain after closing",
      "Liệt kê các số dư ròng còn lại sau khóa sổ",
    ),
  ],
  [
    summary,
    p(
      "Temporarily holds the closing result before its transfer to capital",
      "Tạm giữ lãi hoặc lỗ trước khi chuyển vào vốn chủ sở hữu",
    ),
  ],
  [
    drawings,
    p(
      "Tracks owner distributions separately from operating expenses",
      "Theo dõi khoản rút của chủ, tách khỏi chi phí kinh doanh",
    ),
  ],
];

const diagnose: Pair[] = [
  [
    p(
      "Reports were to be prepared from the adjusted accounts, but expenses have already been closed",
      "Cần lập báo cáo nhưng các tài khoản chi phí đã được kết chuyển",
    ),
    p(
      "Retrieve the pre-closing adjusted expense balances for the reporting period",
      "Lấy lại số dư chi phí sau điều chỉnh nhưng trước khóa sổ của kỳ báo cáo",
    ),
  ],
  [
    p(
      "The revenue-closing entry was entirely omitted",
      "Bỏ sót toàn bộ bút toán kết chuyển doanh thu",
    ),
    p(
      "Trace the remaining revenue credit and record its missing debit against Income summary",
      "Đối chiếu số dư Có của doanh thu và ghi bút toán còn thiếu: Nợ Doanh thu, Có Xác định kết quả kinh doanh",
    ),
  ],
  [
    p(
      "After profit is moved correctly to capital, withdrawals still show a debit balance",
      "Sau khi chuyển lãi đúng vào vốn, tài khoản Vốn chủ rút vẫn dư Nợ",
    ),
    p(
      "Close withdrawals directly to Owner capital, not to profit",
      "Kết chuyển vốn chủ rút trực tiếp vào Vốn chủ sở hữu, không qua lãi lỗ",
    ),
  ],
  [
    p(
      "A clerk clears a customer advance even though the work remains unfinished",
      "Kế toán kết chuyển hết tiền khách trả trước dù chưa làm xong việc",
    ),
    p(
      "Restore the liability and carry it into the next period",
      "Khôi phục khoản nợ và chuyển số dư sang kỳ sau",
    ),
  ],
  [
    p(
      "An opening balance of zero was entered for accumulated depreciation on equipment still held",
      "Đã nhập số dư đầu kỳ Khấu hao lũy kế bằng 0 dù vẫn còn sử dụng máy",
    ),
    p(
      "Restore the prior credit balance of the contra-asset",
      "Khôi phục số dư Có kỳ trước của tài khoản điều chỉnh giảm tài sản",
    ),
  ],
  [
    p(
      "Profit was correctly moved to Owner capital but the clerk also debited Cash and credited Owner capital for the same profit",
      "Lãi đã chuyển đúng vào vốn nhưng kế toán còn ghi thừa Nợ Tiền, Có Vốn chủ sở hữu cùng số tiền",
    ),
    p(
      "Remove the extra cash entry only; carry forward the actual cash balance",
      "Chỉ hủy bút toán Tiền ghi thừa; chuyển tiếp số dư tiền thực tế",
    ),
  ],
];

const reportQuestions: readonly (readonly [Text, Text])[] = [
  [
    p(
      "Which report measures profit for June?",
      "Báo cáo nào cho biết lãi hoặc lỗ trong tháng 6?",
    ),
    income,
  ],
  [
    p(
      "Which report shows whether assets less liabilities match ending equity on 30 June?",
      "Báo cáo nào cho biết tài sản trừ nợ phải trả có bằng vốn cuối kỳ ngày 30/6 không?",
    ),
    balance,
  ],
  [
    p(
      "Which report lists profit and withdrawals separately as changes in capital?",
      "Báo cáo nào tách riêng lợi nhuận và vốn chủ rút khi giải thích biến động vốn?",
    ),
    equity,
  ],
  [
    p(
      "Which worksheet should list only nonzero permanent accounts after all closing entries are posted?",
      "Bảng kiểm tra nào chỉ liệt kê tài khoản thường xuyên có số dư sau khi đã chuyển hết các bút toán khóa sổ?",
    ),
    post,
  ],
];
const accountTypes = [
  revenue,
  wages,
  rent,
  drawings,
  cash,
  advances,
  accum,
  capital,
] as const;
const temporary = p(
  "Temporary; clear its balance for the next period",
  "Tạm thời; đưa số dư về 0 cho kỳ sau",
);
const permanent = p(
  "Permanent; carry the ending balance forward",
  "Thường xuyên; chuyển số dư cuối kỳ sang kỳ sau",
);
const cases = [
  [19, 12, 3, 28],
  [22, 15, 2, 35],
  [18, 11, 4, 30],
  [25, 13, 6, 42],
  [16, 10, 1, 24],
] as const;
const losses = [
  [8, 11, 2, 21],
  [9, 16, 3, 27],
  [12, 17, 1, 23],
  [14, 18, 4, 31],
  [10, 19, 5, 35],
] as const;
const amounts = (en: string, vi: string) =>
  p(`${en} Amounts are in millions of VND.`, `${vi} Đơn vị: triệu đồng.`);

const easy = [
  {
    key: "report",
    cases: reportQuestions.map(([question, answer]) =>
      one(
        question,
        answer,
        ...[income, equity, balance, post].filter((entry) => entry !== answer),
      ),
    ),
  },
  {
    key: "classification",
    cases: accountTypes.map((a, i) =>
      one(
        p(
          `How is ${a[0]} treated when closing this sole-owner ledger?`,
          `Khi khóa sổ cơ sở một chủ, tài khoản ${a[1]} được xử lý thế nào?`,
        ),
        i < 4 ? temporary : permanent,
        i < 4 ? permanent : temporary,
        p(
          "Reclassify it as revenue in every case",
          "Luôn chuyển sang doanh thu",
        ),
        p(
          "Remove it from the ledger with no record",
          "Xóa khỏi sổ mà không cần ghi bút toán",
        ),
      ),
    ),
  },
  {
    key: "direction",
    cases: [
      one(
        p(
          "Income summary has a credit balance after revenues and expenses close. What does this indicate?",
          "Sau khi kết chuyển doanh thu, chi phí, Xác định kết quả kinh doanh dư Có. Điều này cho biết gì?",
        ),
        p("Profit", "Có lãi"),
        p("Loss", "Bị lỗ"),
        p("A cash collection", "Có khoản thu tiền"),
        p("An owner withdrawal", "Chủ đã rút vốn"),
      ),
      one(
        p(
          "Which way does Owner capital move on closing a net loss?",
          "Khi kết chuyển số lỗ, Vốn chủ sở hữu thay đổi thế nào?",
        ),
        dr(capital),
        cr(capital),
        dr(cash),
        cr(advances),
      ),
      one(
        p(
          "Which way does Owner capital move on closing a net profit?",
          "Khi kết chuyển số lãi, Vốn chủ sở hữu thay đổi thế nào?",
        ),
        cr(capital),
        dr(capital),
        cr(cash),
        dr(revenue),
      ),
      one(
        p(
          "What is the closing side for a temporary revenue account with a normal credit balance?",
          "Tài khoản doanh thu tạm thời có số dư Có thông thường. Khi kết chuyển, ghi bên nào để xóa số dư?",
        ),
        dr(revenue),
        cr(revenue),
        dr(cash),
        cr(capital),
      ),
    ],
  },
  {
    key: "restart",
    cases: [
      one(
        p(
          "What is the opening balance in Service revenue immediately after a correct close?",
          "Sau khi khóa sổ đúng, số dư đầu kỳ của Doanh thu dịch vụ là bao nhiêu?",
        ),
        p("Zero", "Bằng 0"),
        p("Last period's revenue", "Bằng doanh thu kỳ trước"),
        p("Last period's cash balance", "Bằng số dư tiền kỳ trước"),
        p("Last period's equity", "Bằng vốn chủ sở hữu kỳ trước"),
      ),
      one(
        p(
          "When should the current period's reports be prepared relative to closing entries?",
          "So với thời điểm kết chuyển, báo cáo của kỳ này cần được lập khi nào?",
        ),
        p(
          "Before closing, using adjusted balances",
          "Trước khi kết chuyển, dùng số dư sau điều chỉnh",
        ),
        p(
          "After closing, from only permanent balances",
          "Sau khi kết chuyển, chỉ dùng số dư thường xuyên",
        ),
        p(
          "Before any required adjustment",
          "Trước khi ghi bút toán điều chỉnh cần thiết",
        ),
        p("Only after payment of all liabilities", "Chỉ sau khi trả hết nợ"),
      ),
      one(
        p(
          "When a customer pays an earlier receivable after the close, which account decreases?",
          "Khi khách trả khoản đã ghi phải thu sau ngày khóa sổ, tài khoản nào giảm?",
        ),
        p("Accounts receivable", "Phải thu khách hàng"),
        revenue,
        cash,
        advances,
      ),
      one(
        p(
          "What should a correct close do to cash before the next period starts?",
          "Khóa sổ đúng làm số dư Tiền thay đổi thế nào trước khi sang kỳ mới?",
        ),
        p(
          "Nothing: the balance carries forward",
          "Không đổi: chuyển số dư sang kỳ sau",
        ),
        p("Add net income to cash", "Cộng lãi vào Tiền"),
        p("Set the amount to zero", "Đưa số dư về 0"),
        p(
          "Replace the balance with owner capital",
          "Thay số dư bằng vốn chủ sở hữu",
        ),
      ),
    ],
  },
];

const medium = [
  {
    key: "steps",
    cases: [
      both(
        p(
          "Close the normal credit balance of Service revenue. What two lines belong in that entry?",
          "Kết chuyển số dư Có của Doanh thu dịch vụ. Hai dòng nào thuộc bút toán?",
        ),
        dr(revenue),
        cr(summary),
        cr(revenue),
        dr(cash),
      ),
      both(
        p(
          "Close a debit balance in Wages expense. What two lines belong in that entry?",
          "Kết chuyển số dư Nợ của Chi phí lương. Hai dòng nào thuộc bút toán?",
        ),
        dr(summary),
        cr(wages),
        cr(summary),
        dr(wages),
      ),
      both(
        p(
          "Close a credit balance in Income summary. What two lines belong in that entry?",
          "Kết chuyển số dư Có của Xác định kết quả kinh doanh. Hai dòng nào thuộc bút toán?",
        ),
        dr(summary),
        cr(capital),
        cr(summary),
        dr(cash),
      ),
      both(
        p(
          "Close a debit balance in Income summary. What two lines belong in that entry?",
          "Kết chuyển số dư Nợ của Xác định kết quả kinh doanh. Hai dòng nào thuộc bút toán?",
        ),
        dr(capital),
        cr(summary),
        cr(capital),
        dr(rent),
      ),
      both(
        p(
          "Close a debit balance in Owner withdrawals. What two lines belong in that entry?",
          "Kết chuyển số dư Nợ của Vốn chủ rút. Hai dòng nào thuộc bút toán?",
        ),
        dr(capital),
        cr(drawings),
        dr(summary),
        cr(cash),
      ),
    ],
  },
  {
    key: "profit-and-withdrawals",
    cases: cases.map(([sales, costs, withdrawal, opening]) =>
      both(
        amounts(
          `Opening equity is ${opening}, earned revenue is ${sales}, expenses are ${costs}, and withdrawals are ${withdrawal}. No contribution was made. Which two figures are correct?`,
          `Vốn đầu kỳ ${opening}, doanh thu ${sales}, chi phí ${costs}, vốn chủ rút ${withdrawal}. Chủ không góp thêm. Hai số liệu nào đúng?`,
        ),
        p(`Profit is ${sales - costs}`, `Lợi nhuận là ${sales - costs}`),
        p(
          `Ending equity is ${opening + sales - costs - withdrawal}`,
          `Vốn cuối kỳ là ${opening + sales - costs - withdrawal}`,
        ),
        p(
          `Profit is ${sales - costs - withdrawal}`,
          `Lợi nhuận là ${sales - costs - withdrawal}`,
        ),
        p(
          `Ending equity is ${opening + sales - costs}`,
          `Vốn cuối kỳ là ${opening + sales - costs}`,
        ),
      ),
    ),
  },
  {
    key: "post-close",
    cases: [
      both(
        p(
          "Two accounts retain their balances after closing. Which pair?",
          "Hai tài khoản nào giữ số dư sau khi khóa sổ?",
        ),
        cash,
        capital,
        wages,
        revenue,
      ),
      both(
        p(
          "Two accounts should start the next period at zero. Which pair?",
          "Hai tài khoản nào phải có số dư đầu kỳ bằng 0?",
        ),
        rent,
        drawings,
        advances,
        accum,
      ),
      both(
        p(
          "Which two checks are useful after closing?",
          "Hai việc nào hữu ích khi kiểm tra sau khóa sổ?",
        ),
        p(
          "Compare permanent debit and credit totals",
          "So tổng Nợ và Có của tài khoản thường xuyên",
        ),
        p(
          "Check for nonzero temporary balances",
          "Kiểm tra còn số dư ở tài khoản tạm thời không",
        ),
        p("Re-record all cash receipts", "Ghi lại mọi khoản đã thu"),
        p(
          "Replace owner capital with monthly revenue",
          "Thay vốn chủ bằng doanh thu tháng",
        ),
      ),
      both(
        p(
          "Which two balances should appear on the post-closing trial balance when nonzero?",
          "Hai tài khoản nào phải xuất hiện trên bảng sau khóa sổ nếu còn số dư?",
        ),
        advances,
        accum,
        summary,
        rent,
      ),
      both(
        p(
          "Which two amounts are linked across different reports for the same close?",
          "Hai số liệu nào phải khớp khi chuyển từ báo cáo này sang báo cáo khác trong cùng kỳ?",
        ),
        p(
          "Net income into the equity statement",
          "Lợi nhuận chuyển sang báo cáo biến động vốn",
        ),
        p(
          "Ending owner's equity into the balance sheet",
          "Vốn chủ cuối kỳ chuyển sang bảng cân đối kế toán",
        ),
        p(
          "Prior withdrawals into this period's expenses",
          "Vốn rút kỳ trước chuyển sang chi phí kỳ này",
        ),
        p(
          "Net income directly into the Cash balance",
          "Lợi nhuận chuyển thẳng vào số dư Tiền",
        ),
      ),
    ],
  },
  {
    key: "next-period",
    cases: [
      both(
        p(
          "A July collection settles a receivable recognized in June. What changes in July?",
          "Tháng 7 thu khoản phải thu đã ghi tháng 6. Tháng 7 thay đổi những tài khoản nào?",
        ),
        dr(cash),
        cr(p("Accounts receivable", "Phải thu khách hàng")),
        cr(revenue),
        dr(drawings),
      ),
      both(
        p(
          "A July payment settles wages payable from June. What changes in July?",
          "Tháng 7 trả hết khoản nợ lương tháng 6. Tháng 7 ghi những dòng nào?",
        ),
        dr(p("Wages payable", "Phải trả người lao động")),
        cr(cash),
        dr(wages),
        cr(revenue),
      ),
      both(
        p(
          "In July the shop performs all work covered by an advance recorded in June. What two lines recognize the work in July?",
          "Tháng 7 xưởng làm xong toàn bộ phần việc khách đã trả trước trong tháng 6. Khi ghi nhận tháng 7, ghi hai dòng nào?",
        ),
        dr(advances),
        cr(revenue),
        dr(cash),
        cr(capital),
      ),
      both(
        p(
          "After a correct June close, there has been no July activity yet. What is true?",
          "Tháng 6 đã khóa sổ đúng, tháng 7 chưa phát sinh nghiệp vụ. Hai nhận định nào đúng?",
        ),
        p(
          "The Cash balance equals the prior ending balance",
          "Tiền bằng số dư cuối kỳ trước",
        ),
        p(
          "July service revenue has an opening balance of zero",
          "Doanh thu dịch vụ tháng 7 có số dư đầu kỳ bằng 0",
        ),
        p(
          "All June expenses remain balances for July",
          "Mọi chi phí tháng 6 còn nguyên số dư trong tháng 7",
        ),
        p(
          "There can be no continuing liabilities",
          "Không thể còn nợ phải trả chuyển tiếp",
        ),
      ),
      both(
        p(
          "Assume the owner drew cash in June and the drawing was recorded correctly. What is true when closing it?",
          "Chủ đã rút tiền trong tháng 6 và đã ghi đúng nghiệp vụ. Khi kết chuyển vốn rút, hai nhận định nào đúng?",
        ),
        p("The withdrawal account goes to zero", "Vốn chủ rút về số dư 0"),
        p("Cash does not change again", "Tiền không thay đổi thêm"),
        p("Revenue is reduced a second time", "Doanh thu giảm lần thứ hai"),
        p(
          "It increases income summary",
          "Khoản rút làm tăng số dư Xác định kết quả kinh doanh",
        ),
      ),
    ],
  },
];

const hard = [
  {
    key: "transfer-loss",
    cases: losses.map(([sales, costs, drawing, opening]) =>
      both(
        amounts(
          `A studio has beginning capital ${opening}, revenue ${sales}, expenses ${costs}, and owner withdrawals ${drawing}. There was no contribution. Which two conclusions about closing are correct?`,
          `Một cơ sở có vốn đầu kỳ ${opening}, doanh thu ${sales}, chi phí ${costs}, vốn chủ rút ${drawing}. Không có góp thêm. Hai kết luận nào về khóa sổ là đúng?`,
        ),
        cr(summary, costs - sales),
        p(
          `Closing capital is ${opening + sales - costs - drawing}`,
          `Vốn cuối kỳ là ${opening + sales - costs - drawing}`,
        ),
        dr(summary, costs - sales),
        p(
          `Closing capital is ${opening + sales - costs}`,
          `Vốn cuối kỳ là ${opening + sales - costs}`,
        ),
      ),
    ),
  },
  {
    key: "transfer-profit",
    cases: cases.map(([sales, costs, drawing, opening]) =>
      both(
        amounts(
          `Opening capital is ${opening}, revenue ${sales}, expenses ${costs}, and withdrawals ${drawing}. Two separate entries will transfer the profit and close withdrawals. What belongs in those entries?`,
          `Vốn đầu kỳ ${opening}, doanh thu ${sales}, chi phí ${costs}, vốn chủ rút ${drawing}. Dùng hai bút toán riêng để kết chuyển lãi và vốn chủ rút. Hai dòng nào đúng trong các bút toán này?`,
        ),
        dr(summary, sales - costs),
        cr(drawings, drawing),
        cr(summary, sales - costs),
        dr(cash, drawing),
      ),
    ),
  },
  {
    key: "net-assets",
    cases: [
      [30, 5, 11],
      [40, 9, 15],
      [26, 4, 7],
      [38, 8, 13],
      [51, 12, 22],
    ].map(([assets, dep, debt]) =>
      both(
        amounts(
          `The total debit side after closing is ${assets}, consisting only of positive asset balances at recorded gross amounts. Accumulated depreciation of ${dep} is listed separately on the credit side; the only other credits are liabilities of ${debt} and owner capital. Which two figures are correct?`,
          `Tổng Nợ sau khóa sổ là ${assets}, chỉ gồm các tài sản có số dư Nợ, chưa trừ khấu hao lũy kế. Bên Có ghi riêng khấu hao lũy kế ${dep}; các số dư Có còn lại chỉ có nợ phải trả ${debt} và vốn chủ sở hữu. Hai số liệu nào đúng?`,
        ),
        p(
          `Total assets on the balance sheet are ${assets! - dep!}`,
          `Tổng tài sản trên bảng cân đối kế toán là ${assets! - dep!}`,
        ),
        p(
          `Owner capital is ${assets! - dep! - debt!}`,
          `Vốn chủ sở hữu là ${assets! - dep! - debt!}`,
        ),
        p(
          `Owner capital is ${assets! - debt!}`,
          `Vốn chủ sở hữu là ${assets! - debt!}`,
        ),
        p(
          `Total assets on the balance sheet are ${assets}`,
          `Tổng tài sản trên bảng cân đối kế toán là ${assets}`,
        ),
      ),
    ),
  },
  {
    key: "diagnose-close",
    cases: [
      both(
        p(
          "The expense-closing entry was omitted in full, but revenue was closed and the resulting credit in Income summary was moved to capital. Which two statements are true?",
          "Bỏ sót toàn bộ bút toán kết chuyển chi phí, nhưng đã kết chuyển doanh thu và chuyển số dư Có của tài khoản xác định kết quả vào vốn. Hai nhận định nào đúng?",
        ),
        p("Closing capital is overstated", "Vốn cuối kỳ bị ghi cao"),
        p(
          "The trial balance can still agree",
          "Hai cột trên bảng cân đối thử vẫn có thể bằng nhau",
        ),
        p("The closing cash balance is overstated", "Tiền cuối kỳ bị ghi cao"),
        p("All expense accounts are zero", "Mọi tài khoản chi phí đã về 0"),
      ),
      both(
        p(
          "All balances are correct except that a temporary drawing account is still open. What two actions correct the close?",
          "Các số dư đều đúng, riêng tài khoản Vốn chủ rút còn số dư chưa kết chuyển. Cần ghi hai dòng nào để hoàn tất khóa sổ?",
        ),
        dr(capital),
        cr(drawings),
        cr(cash),
        dr(summary),
      ),
      both(
        p(
          "A clerk removes both the advance liability and its equal cash balance at closing though the work is unfinished. Which two outcomes follow?",
          "Khi khóa sổ, kế toán ghi giảm cả tiền khách trả trước và Tiền cùng số tiền dù chưa làm xong dịch vụ. Hai hậu quả nào đúng?",
        ),
        p(
          "Both Cash and liabilities are understated",
          "Tiền và nợ phải trả đều bị ghi thấp",
        ),
        p(
          "Column totals alone may not reveal the error",
          "Chỉ so tổng hai cột có thể không phát hiện lỗi",
        ),
        p(
          "The advance becomes earned revenue",
          "Khoản nhận trước đã trở thành doanh thu",
        ),
        p(
          "Profit must be understated by that amount",
          "Lợi nhuận chắc chắn bị ghi thấp đúng số tiền đó",
        ),
      ),
      both(
        p(
          "The trial balance agrees, but the post-closing list still includes a nonzero Revenue balance. What two checks help before approving the close?",
          "Hai cột bằng nhau nhưng bảng sau khóa sổ vẫn có số dư Doanh thu. Cần kiểm tra hai việc nào trước khi xác nhận đã khóa sổ?",
        ),
        p(
          "Trace the Revenue closing entry",
          "Lần lại bút toán kết chuyển Doanh thu",
        ),
        p(
          "Reconcile Owner capital to reported ending equity",
          "Đối chiếu Vốn chủ sở hữu với vốn cuối kỳ trên báo cáo",
        ),
        p("Redistribute the balance to Cash", "Chuyển số dư vào Tiền"),
        p(
          "Approve because equal totals override classifications",
          "Xác nhận vì hai tổng bằng nhau quan trọng hơn loại tài khoản",
        ),
      ),
      both(
        p(
          "June closing is complete. In July a clerk collects an old receivable but credits Revenue instead. Cash was posted correctly. What two figures are overstated?",
          "Đã khóa sổ tháng 6. Sang tháng 7, kế toán thu khoản phải thu cũ nhưng ghi Có Doanh thu. Dòng Tiền đã đúng. Hai số liệu nào bị ghi cao?",
        ),
        p("Accounts receivable", "Phải thu khách hàng"),
        p("July revenue", "Doanh thu tháng 7"),
        p("Cash received", "Tiền thực thu"),
        p("June wages payable", "Nợ lương tháng 6"),
      ),
    ],
  },
];

export const accountingClosingPool = () =>
  analyticsPool(closingId, { easy, medium, hard, match, diagnose });
export const accountingClosingReview = () =>
  composeAssessment(
    `${closingId}-review`,
    [accountingClosingPool()],
    "SECTION_REVIEW",
  );
