import {
  independentPractice,
  readingSection,
  type Locale,
} from "../reading-structure";
import {
  lessonRows,
  p,
  textbookMap,
  type TextbookSection,
} from "../textbook-path/model";
import {
  accountingFoundationsReadings as book,
  accountingId,
} from "./textbook";

export const foundationsId = `${accountingId}-foundations`;
const title = p(
  "What financial statements tell us",
  "Đọc và hiểu các báo cáo tài chính",
);

const section: TextbookSection = {
  moduleId: foundationsId,
  introKey: "introduction",
  coreKeys: [],
  bookRange: p(
    "OpenStax, Chapters 1–2: The role of accounting; Introduction to financial statements.",
    "OpenStax, Chương 1–2: Vai trò của kế toán; Nhập môn báo cáo tài chính.",
  ),
  map: p(
    "Begin with the people who use accounting information and the decisions they make. Then learn what the four financial statements show, how to classify their main items, and how the reports connect. No bookkeeping experience is needed; you should be comfortable adding, subtracting, and reading a table.",
    "Trước hết, tìm hiểu ai dùng thông tin kế toán và họ dùng để quyết định việc gì. Sau đó, học cách đọc bốn báo cáo tài chính, phân loại các khoản mục chính và đối chiếu số liệu giữa các báo cáo. Bạn chưa cần biết ghi sổ; chỉ cần biết cộng, trừ và đọc bảng số liệu.",
  ),
  concepts: [
    {
      key: "purpose",
      after: "introduction",
      title: p("What accounting is for", "Kế toán dùng để làm gì?"),
      passage: book.purpose,
      focus: p(
        "Compare the audiences and decisions in the financial and managerial accounting discussion.",
        "Đối chiếu xem kế toán tài chính và kế toán quản trị phục vụ ai và giúp họ ra quyết định gì.",
      ),
      companion: {
        passage: book.roles,
        focus: p(
          "Compare what a lender needs to know with what a manager needs to know.",
          "So sánh thông tin bên cho vay cần biết với thông tin người quản lý cần biết.",
        ),
      },
      theory: [
        [
          p(
            "From business events to usable information",
            "Từ nghiệp vụ đến thông tin có thể sử dụng",
          ),
          p(
            "Accounting identifies, measures, records, and reports economic events of a defined entity. Bookkeeping is the recording part; accounting also requires deciding what belongs in the records, checking the evidence, and interpreting what the totals mean. A quote for a future repair is not evidence that work has already been done.",
            "Kế toán xác định nghiệp vụ nào thuộc đơn vị, đo lường bằng tiền, ghi sổ và lập báo cáo. Ghi sổ chỉ là một khâu. Người làm kế toán còn phải xem chứng từ, xác định nghiệp vụ nào đủ căn cứ để ghi nhận và giải thích ý nghĩa của số liệu. Chẳng hạn, báo giá sửa máy chưa chứng minh rằng công việc đã hoàn thành.",
          ),
        ],
        [
          p(
            "Financial and managerial accounting",
            "Kế toán tài chính và kế toán quản trị",
          ),
          p(
            "Financial accounting provides general-purpose information that outside users such as lenders and owners can compare across periods. Management also uses those reports, but for internal decisions it often needs more detail, such as the cost of each repair job or the cash needed next week. These managerial reports can be tailored to a specific decision; they are not substitutes for the entity's financial statements.",
            "Kế toán tài chính cung cấp thông tin chung để người đọc như chủ sở hữu và bên cho vay có thể so sánh tình hình qua các kỳ. Người quản lý cũng dùng báo cáo tài chính, nhưng khi điều hành họ thường cần số liệu chi tiết hơn, như chi phí của từng đơn sửa máy hay số tiền cần chi tuần tới. Báo cáo quản trị có thể thiết kế riêng cho từng quyết định; nó không thay thế báo cáo tài chính của đơn vị.",
          ),
        ],
        [
          p(
            "Draw the reporting boundary",
            "Xác định phạm vi của đơn vị kế toán",
          ),
          p(
            "Keep the business separate from its owner. A transfer from the owner's personal account into the business may be a contribution; a personal grocery bill paid by the owner from their own account is outside the business records. If the same personal bill is paid from business cash in our sole-owner example, record the withdrawal, not a business expense.",
            "Tách giao dịch của cơ sở kinh doanh khỏi chi tiêu riêng của chủ. Tiền chủ chuyển từ tài khoản cá nhân vào cơ sở có thể là vốn góp. Tiền mua thực phẩm cho gia đình mà chủ tự trả không ghi vào sổ của cơ sở. Nếu dùng tiền của cơ sở để trả khoản đó, trong mô hình một chủ của bài này ta ghi là chủ rút vốn, không ghi chi phí kinh doanh.",
          ),
        ],
      ],
    },
    {
      key: "four-statements",
      after: "introduction",
      title: p(
        "Four statements, four questions",
        "Bốn báo cáo trả lời bốn câu hỏi",
      ),
      passage: book.statements,
      focus: p(
        "Look at the dates in the headings and trace net income and ending equity between reports.",
        "Chú ý mốc thời gian ở đầu mỗi báo cáo. Lần theo lợi nhuận và vốn chủ sở hữu cuối kỳ xem chúng đi từ báo cáo nào sang báo cáo nào.",
      ),
      theory: [
        [
          p(
            "Balances at a date and movements over a period",
            "Số dư tại một ngày và biến động trong kỳ",
          ),
          p(
            "A balance is measured at a date: cash of 12 million VND on 31 March. A movement is measured over an interval: net cash inflow of 12 million VND in March. Those amounts need not match; if cash was 5 million on 1 March, a 12-million inflow makes ending cash 17 million VND.",
            "Số dư được xác định tại một ngày, chẳng hạn còn 12 triệu đồng vào ngày 31/3. Biến động được tính trong một khoảng thời gian, chẳng hạn thu ròng 12 triệu đồng trong tháng 3. Hai con số không nhất thiết bằng nhau: nếu đầu tháng có 5 triệu đồng và trong tháng thu ròng 12 triệu đồng thì cuối tháng còn 17 triệu đồng.",
          ),
        ],
        [
          p("A reading map", "Chọn báo cáo theo câu hỏi cần trả lời"),
          p(
            "| Report | Question | Timing |\n| --- | --- | --- |\n| Income statement | What did the business earn after expenses? | Over the period |\n| Statement of owner's equity | Why did the owner's claim change? | Over the period |\n| Balance sheet | What assets, obligations, and equity exist? | At a date |\n| Statement of cash flows | What generated or used cash? | Over the period |",
            "| Báo cáo | Câu hỏi cần trả lời | Thời điểm hoặc kỳ báo cáo |\n| --- | --- | --- |\n| Báo cáo kết quả hoạt động kinh doanh | Doanh thu sau khi trừ chi phí còn lãi hay lỗ? | Trong kỳ |\n| Báo cáo biến động vốn chủ sở hữu | Vì sao vốn chủ sở hữu tăng hoặc giảm? | Trong kỳ |\n| Bảng cân đối kế toán | Tại ngày lập báo cáo, đơn vị có tài sản, nợ phải trả và vốn chủ sở hữu bao nhiêu? | Tại một ngày |\n| Báo cáo lưu chuyển tiền tệ | Tiền vào từ đâu và được chi vào việc gì? | Trong kỳ |",
          ),
        ],
        [
          p(
            "Connect the numbers without treating them as interchangeable",
            "Số liệu liên kết với nhau nhưng không thay thế cho nhau",
          ),
          p(
            "Net income feeds the equity rollforward. Ending equity appears on the balance sheet. Beginning cash plus net cash flow equals ending cash, which must agree with the balance sheet for the same date. The textbook presents U.S. illustrations; this course uses a simplified sole-owner model in VND. The formats and names in this exercise are not instructions for filing statutory statements in Vietnam.",
            "Lợi nhuận trong kỳ làm thay đổi vốn chủ sở hữu. Vốn chủ sở hữu cuối kỳ xuất hiện trên bảng cân đối kế toán. Tiền đầu kỳ cộng lưu chuyển tiền thuần bằng tiền cuối kỳ; số này phải khớp với số dư tiền trên bảng cân đối kế toán cùng ngày. Giáo trình minh họa theo bối cảnh Hoa Kỳ; khóa học dùng mô hình giản lược, một chủ, tính bằng đồng Việt Nam. Các bảng này dùng để học nguyên lý, không phải mẫu báo cáo để nộp tại Việt Nam.",
          ),
        ],
      ],
    },
    {
      key: "classification",
      after: "introduction",
      title: p(
        "Assets, liabilities, equity and the accounting equation",
        "Tài sản, nợ phải trả, vốn chủ sở hữu và phương trình kế toán",
      ),
      passage: book.elements,
      focus: p(
        "Read the distinction between current and noncurrent items, then check which examples would appear in the income statement instead.",
        "Đọc cách phân biệt khoản mục ngắn hạn và dài hạn. Sau đó, xác định mục nào thuộc báo cáo kết quả hoạt động kinh doanh chứ không nằm trên bảng cân đối kế toán.",
      ),
      theory: [
        [
          p(
            "What the balance sheet measures",
            "Bảng cân đối kế toán đo lường những gì?",
          ),
          p(
            "An asset is a resource the entity controls with the potential to provide benefit. A liability is a present obligation arising from a past event. Equity is the residual: what remains in the accounting equation after subtracting liabilities from assets. Equity is neither the cash available to the owner nor a market valuation of the business.",
            "Tài sản là nguồn lực do đơn vị kiểm soát và có khả năng đem lại lợi ích. Nợ phải trả là nghĩa vụ hiện tại phát sinh từ một sự kiện đã xảy ra. Vốn chủ sở hữu là phần chênh lệch giữa tài sản và nợ phải trả. Số vốn này không phải là số tiền chủ có thể rút ngay, cũng không phải giá bán của cả cơ sở trên thị trường.",
          ),
        ],
        [
          p(
            "Assets = liabilities + equity",
            "Tài sản = Nợ phải trả + Vốn chủ sở hữu",
          ),
          p(
            "A new bank loan raises assets (cash) and liabilities (loan payable) by the same amount, without creating revenue. Buying a machine with cash changes the mix of assets but does not, by itself, change total assets. A balanced equation is necessary but not sufficient: omitting an entire loan would still leave both sides equal.",
            "Khi nhận tiền vay ngân hàng, tài sản (tiền) và nợ phải trả (nợ vay) tăng cùng một số tiền; không có doanh thu. Nếu mua máy bằng tiền có sẵn, cơ cấu tài sản thay đổi nhưng riêng giao dịch này không làm thay đổi tổng tài sản. Phương trình cân bằng là điều kiện cần, không phải bằng chứng sổ đã đúng: bỏ sót cả khoản tiền vay lẫn nợ vay thì hai vế vẫn bằng nhau.",
          ),
        ],
        [
          p("Current and noncurrent", "Ngắn hạn và dài hạn"),
          p(
            "Use the expected timing of recovery or settlement, not the size or name of the amount. In these exercises, assume a normal operating cycle shorter than one year, with no special classification facts. Cash available for ordinary use and receivables due next month are current assets; a machine held for use over several years is noncurrent. Classify the portion of debt due within one year as current and the qualifying remainder as noncurrent.",
            "Khi phân loại, căn cứ vào thời gian dự kiến thu hồi tài sản hoặc thanh toán nợ, không căn cứ vào số tiền lớn hay nhỏ. Các bài này giả định chu kỳ kinh doanh thông thường ngắn hơn một năm và không có điều kiện đặc biệt. Tiền dùng cho hoạt động thường ngày và khoản phải thu đến hạn tháng sau là tài sản ngắn hạn; máy dùng trong nhiều năm là tài sản dài hạn. Tách phần nợ vay đến hạn trong một năm vào nợ ngắn hạn; phần đủ điều kiện còn lại là nợ dài hạn.",
          ),
        ],
      ],
    },
    {
      key: "profit-cash-equity",
      after: "introduction",
      title: p(
        "Profit, cash, and changes in equity",
        "Lợi nhuận, tiền và biến động vốn chủ sở hữu",
      ),
      passage: book.preparation,
      focus: p(
        "Follow the preparation order: calculate net income, roll forward owner's equity, then use that ending equity on the balance sheet.",
        "Theo dõi thứ tự lập báo cáo: tính lợi nhuận, xác định vốn chủ sở hữu cuối kỳ, rồi đưa số vốn cuối kỳ vào bảng cân đối kế toán.",
      ),
      theory: [
        [
          p(
            "Recognize the activity separately from payment",
            "Tách thời điểm thực hiện khỏi thời điểm thu, chi tiền",
          ),
          p(
            "In these simple accrual examples, recognize service revenue when the service is provided, even if the customer will pay later. Record an expense when the related benefit has been used or the wages have been earned by staff, even if payment is later. Collecting a receivable replaces a claim with cash; it does not record the original revenue a second time. Payment in advance for a benefit not yet used starts as an asset in this course's examples.",
            "Trong các tình huống dồn tích đơn giản của bài này, ghi doanh thu khi đã cung cấp dịch vụ, dù khách sẽ trả sau. Ghi chi phí khi đã sử dụng dịch vụ hoặc khi nhân viên đã làm việc và có quyền nhận lương, dù chưa trả tiền. Thu khoản khách còn nợ chỉ làm tăng tiền và giảm khoản phải thu, không ghi doanh thu lần nữa. Khoản trả trước cho lợi ích chưa sử dụng được ghi nhận ban đầu là tài sản trong các ví dụ của bài.",
          ),
        ],
        [
          p(
            "Equity has more than one source of change",
            "Vốn chủ sở hữu thay đổi vì nhiều lý do",
          ),
          p(
            "In a sole-owner exercise: ending equity = beginning equity + owner contributions + net income − owner withdrawals. Net income equals revenue minus expenses; a net loss enters the equation as a negative amount. A contribution is not revenue and a withdrawal is not an expense. The purchase of an asset is not itself a withdrawal.",
            "Với cơ sở một chủ: vốn chủ sở hữu cuối kỳ = vốn đầu kỳ + vốn góp thêm + lợi nhuận trong kỳ − vốn chủ rút. Lợi nhuận bằng doanh thu trừ chi phí; nếu lỗ, đưa số âm vào công thức. Vốn góp không phải doanh thu và vốn rút không phải chi phí. Cơ sở mua tài sản để sử dụng cũng không phải là chủ rút vốn.",
          ),
        ],
        [
          p("Three reasons for cash movements", "Ba nhóm dòng tiền"),
          p(
            "Operating cash flows come from ordinary business operations, such as collecting service bills or paying staff. Investing cash flows include buying or selling equipment for cash. Financing cash flows include receiving loan proceeds and contributions, repaying loan principal, or distributing money to owners. A credit sale with no deposit does not belong in current cash flows, though it can affect current income.",
            "Dòng tiền từ hoạt động kinh doanh gồm các khoản như thu tiền cung cấp dịch vụ hoặc trả lương. Dòng tiền đầu tư gồm các khoản như chi tiền mua máy móc hoặc thu tiền bán máy. Dòng tiền tài chính gồm nhận tiền vay, nhận vốn chủ góp, trả nợ gốc hoặc chi tiền cho chủ sở hữu. Cung cấp dịch vụ cho khách trả sau, chưa thu đồng nào, có thể làm tăng doanh thu kỳ này nhưng chưa tạo dòng tiền trong kỳ.",
          ),
        ],
      ],
    },
  ],
  review: [
    [
      p(
        "A lender and a repair manager ask for different information. What does each need?",
        "Bên cho vay và người phụ trách xưởng sửa máy cần những thông tin gì khác nhau?",
      ),
      p(
        "The lender can use general-purpose statements to compare obligations, earnings, and cash across periods. The manager may need a job-by-job cost report to decide how to price repairs; published totals alone do not show that detail.",
        "Bên cho vay có thể dùng báo cáo tài chính để so sánh nợ phải trả, lợi nhuận và tiền qua các kỳ. Người phụ trách xưởng có thể cần bảng chi phí theo từng đơn để định giá sửa chữa; chỉ nhìn số tổng không đủ để quyết định.",
      ),
    ],
    [
      p(
        "Why is cash on 31 May not the same concept as cash collected in May?",
        "Vì sao số dư tiền ngày 31/5 khác với số tiền thu trong tháng 5?",
      ),
      p(
        "The first is a balance at a date. The second is gross receipts during a period. Ending cash also reflects opening cash and payments, so even net cash flow equals ending cash only when opening cash is zero.",
        "Số dư ngày 31/5 là lượng tiền còn tại một thời điểm. Số tiền thu trong tháng là tổng các khoản thu, chưa trừ tiền chi. Khi tính tiền cuối tháng còn phải xét tiền đầu tháng và các khoản chi; ngay cả thu ròng cũng chỉ bằng số dư cuối kỳ nếu số dư đầu kỳ bằng 0.",
      ),
    ],
    [
      p(
        "A business pays cash for a tool it will use for several years. Why is total assets unchanged at purchase?",
        "Cơ sở dùng tiền mua một máy sẽ dùng nhiều năm. Vì sao tại lúc mua tổng tài sản không đổi?",
      ),
      p(
        "It exchanges one asset (cash) for another (equipment) of equal recorded value in the simplified example. The composition of assets changes. Expense recognition over time is covered later.",
        "Trong bài giản lược, tiền giảm bao nhiêu thì máy móc tăng bấy nhiêu. Cơ cấu tài sản đổi nhưng tổng giá trị tài sản chưa đổi. Cách ghi nhận chi phí qua các kỳ sẽ học sau.",
      ),
    ],
    [
      p(
        "A customer pays in June for work already recorded as revenue in May. What changes in June?",
        "Tháng 6 khách trả tiền cho dịch vụ đã ghi doanh thu tháng 5. Tháng 6 thay đổi khoản nào?",
      ),
      p(
        "Cash increases and the receivable decreases by the amount collected. The June cash flow is operating; the May revenue is not recognized again.",
        "Tháng 6 ghi tăng tiền và giảm khoản phải thu đúng số thu được. Đây là dòng tiền kinh doanh tháng 6; không ghi lại doanh thu đã ghi tháng 5.",
      ),
    ],
    [
      p(
        "Can the equation balance if wages already earned by employees are omitted?",
        "Nếu bỏ sót tiền lương nhân viên đã làm việc nhưng chưa được trả, phương trình có còn cân bằng không?",
      ),
      p(
        "Yes. Recording the event would raise wages payable and lower profit and equity by the same amount; assets would not change. Omitting both keeps the equation balanced but understates liabilities and overstates profit and equity.",
        "Có. Nếu ghi đúng, nợ lương tăng, chi phí lương tăng nên lợi nhuận và vốn chủ sở hữu giảm cùng số tiền; tài sản không đổi. Bỏ sót cả hai ảnh hưởng vẫn cho hai vế bằng nhau, nhưng làm nợ phải trả thấp hơn thực tế và lợi nhuận, vốn chủ sở hữu cao hơn thực tế.",
      ),
    ],
  ],
  reviewLinks: [book.practice],
};

export const foundationsWorkedRows = [
  [
    "Owner contributes cash",
    "Chủ góp vốn bằng tiền",
    40,
    0,
    0,
    0,
    0,
    0,
    0,
    40,
    0,
    "financing",
  ],
  [
    "Bank loan received; principal due in two years",
    "Nhận tiền vay ngân hàng; nợ gốc đến hạn sau hai năm",
    20,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    "financing",
  ],
  [
    "Equipment bought for cash; ready for use in April",
    "Mua máy bằng tiền; tháng 4 máy mới sẵn sàng sử dụng",
    -15,
    0,
    15,
    0,
    0,
    0,
    0,
    0,
    0,
    "investing",
  ],
  [
    "Repairs completed and paid for immediately",
    "Hoàn thành đơn sửa máy và thu tiền ngay",
    12,
    0,
    0,
    0,
    0,
    0,
    12,
    0,
    0,
    "operating",
  ],
  [
    "Repairs completed on credit",
    "Hoàn thành thêm đơn sửa máy, cho khách trả sau",
    0,
    8,
    0,
    0,
    0,
    0,
    8,
    0,
    0,
    null,
  ],
  [
    "Collected part of the amount owed by customers",
    "Thu một phần tiền sửa máy khách còn nợ",
    3,
    -3,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    "operating",
  ],
  [
    "March wages already paid",
    "Trả một phần lương tháng 3",
    -6,
    0,
    0,
    0,
    0,
    0,
    -6,
    0,
    0,
    "operating",
  ],
  [
    "Additional March wages still owed",
    "Phần lương tháng 3 còn nợ nhân viên",
    0,
    0,
    0,
    0,
    2,
    0,
    -2,
    0,
    0,
    null,
  ],
  [
    "April rent paid in advance",
    "Trả trước tiền thuê mặt bằng tháng 4",
    -4,
    0,
    0,
    4,
    0,
    0,
    0,
    0,
    0,
    "operating",
  ],
  [
    "Owner withdraws cash for personal use",
    "Chủ rút tiền để chi tiêu cá nhân",
    -5,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    -5,
    "financing",
  ],
] as const satisfies readonly (readonly [
  event: string,
  eventVi: string,
  cash: number,
  receivable: number,
  equipment: number,
  prepayment: number,
  wagesPayable: number,
  loan: number,
  profit: number,
  contribution: number,
  withdrawal: number,
  activity: "financing" | "investing" | "operating" | null,
])[];

function workshop(lang: Locale) {
  const txt = (en: string, vi: string) => p(en, vi)[lang];
  const descriptions = foundationsWorkedRows.map(
    ([en, vi, cash, receivable, , , wagesPayable], i) =>
      `| ${i + 1} | ${txt(en, vi)} | ${Math.abs(cash || receivable || wagesPayable)} |`,
  );
  return [
    readingSection(
      p(
        "March records for a new repair shop",
        "Số liệu tháng 3 của một cơ sở sửa máy mới",
      ),
      [
        txt(
          "The shop starts with zero assets, liabilities, and equity. All amounts are in **millions of VND**. Assume no other transactions, no March depreciation, and ignore tax and interest in this exercise.",
          "Khi bắt đầu, tài sản, nợ phải trả và vốn chủ sở hữu đều bằng 0. Đơn vị tính: **triệu đồng**. Giả sử không có nghiệp vụ khác và chưa trích khấu hao trong tháng 3; bài này không xét thuế hay lãi vay.",
        ),
        [
          txt("| No. | Event | Amount |", "| STT | Nghiệp vụ | Số tiền |"),
          "| ---: | --- | ---: |",
          ...descriptions,
        ].join("\n"),
      ].join("\n\n"),
      lang,
    ),
    readingSection(
      p("Reconcile the four reports", "Lập và đối chiếu bốn báo cáo"),
      txt(
        "On paper or in a spreadsheet, first mark which events affect revenue and expense. Calculate March profit; use it and the owner's transactions to calculate ending equity. List and sum assets and liabilities on 31 March. Finally, classify March cash receipts and payments as operating, investing, or financing and reconcile ending cash. Show which lines explain any gap between net income and operating cash flow.",
        "Bạn có thể làm trên giấy hoặc bảng tính. Trước hết, đánh dấu nghiệp vụ làm tăng doanh thu hoặc chi phí. Tính lợi nhuận tháng 3, sau đó dùng lợi nhuận và các khoản chủ góp, rút để tính vốn chủ sở hữu cuối kỳ. Liệt kê và tính tổng tài sản, nợ phải trả ngày 31/3. Cuối cùng, phân loại từng khoản thu, chi vào dòng tiền kinh doanh, đầu tư hoặc tài chính rồi đối chiếu với số dư tiền. Nêu rõ những khoản tạo ra chênh lệch giữa lợi nhuận và dòng tiền kinh doanh.",
      ),
      lang,
    ),
    "::reading-answer",
    txt(
      "1. **Income statement:** revenue = 12 + 8 = 20. Wages expense = 6 + 2 = 8. Net income = **12**. The April rent is not an expense in March.\n2. **Owner's equity:** 0 + 40 + 12 − 5 = **47**. Neither the bank loan nor the owner's contribution is revenue.\n3. **Balance sheet:** cash 45 + receivables 5 + prepaid rent 4 + equipment 15 = **69**. Liabilities = wages payable 2 + loan payable 20 = **22**. Check: 69 = 22 + 47. Current assets are 54; equipment of 15 is noncurrent. The wages payable is current and the loan is noncurrent at the reporting date under the stated facts.\n4. **Cash flow statement:** operating = 12 + 3 − 6 − 4 = **5**; investing = **−15**; financing = 40 + 20 − 5 = **55**. Cash ends at 0 + 5 − 15 + 55 = **45**, matching the balance sheet. Starting from profit of 12, subtract the 5 still uncollected, add back unpaid wages of 2, and subtract the 4 prepaid for April: 12 − 5 + 2 − 4 = 5.",
      "1. **Kết quả hoạt động kinh doanh:** Doanh thu = 12 + 8 = 20. Chi phí lương = 6 + 2 = 8. Lợi nhuận = **12**. Tiền thuê tháng 4 chưa phải chi phí tháng 3.\n2. **Vốn chủ sở hữu cuối tháng:** 0 + 40 + 12 − 5 = **47**. Tiền vay và vốn chủ góp đều không phải doanh thu.\n3. **Bảng cân đối kế toán:** Tiền 45 + phải thu khách hàng 5 + tiền thuê trả trước 4 + máy móc 15 = **69**. Nợ phải trả = nợ lương 2 + nợ vay 20 = **22**. Kiểm tra: 69 = 22 + 47. Tài sản ngắn hạn là 54; máy móc 15 thuộc tài sản dài hạn. Theo giả định của bài, nợ lương là nợ ngắn hạn, còn khoản vay là nợ dài hạn tại ngày báo cáo.\n4. **Lưu chuyển tiền tệ:** Kinh doanh = 12 + 3 − 6 − 4 = **5**; đầu tư = **−15**; tài chính = 40 + 20 − 5 = **55**. Tiền cuối kỳ = 0 + 5 − 15 + 55 = **45**, khớp bảng cân đối kế toán. Từ lợi nhuận 12, trừ 5 chưa thu của khách, cộng lại 2 lương chưa trả và trừ 4 tiền thuê đã trả trước: 12 − 5 + 2 − 4 = 5.",
    ),
    "::end-reading-answer",
    independentPractice(
      [
        p(
          "An independent photo studio starts with zero balances. In July, its owner contributes 18 and borrows 7 from a bank. The studio pays 3 for rent used in July, completes jobs worth 10 on credit, and receives 4 against those bills before month-end. The owner withdraws 2. All amounts are in millions of VND. Find July profit, ending cash, receivables and equity; show how much of the change in cash is operating versus financing. Why is the 4 collected not extra revenue?",
          "Một tiệm ảnh mở cửa đầu tháng 7, các số dư ban đầu bằng 0. Chủ góp 18 và vay ngân hàng 7. Tiệm trả 3 tiền thuê mặt bằng tháng 7, hoàn thành dịch vụ trị giá 10 cho khách trả sau và đến cuối tháng đã thu được 4 trong số đó. Chủ rút 2. Đơn vị: triệu đồng. Tính lợi nhuận, tiền, phải thu và vốn chủ sở hữu cuối tháng. Bao nhiêu tiền tăng thêm đến từ hoạt động kinh doanh, bao nhiêu đến từ hoạt động tài chính? Vì sao 4 đã thu không phải doanh thu thêm?",
        ),
        p(
          "Net income is **7** (10 − 3). Ending cash is **24** (18 + 7 − 3 + 4 − 2) and receivables are **6** (10 − 4). Ending equity is **23** (18 + 7 profit − 2). Operating cash flow is **1** (4 − 3) and financing cash flow is **23** (18 + 7 borrowed − 2); there is no investing cash flow. Assets of 30 equal liabilities of 7 plus equity of 23. The 4 pays part of the receivable already recognized when the work was completed.",
          "Lợi nhuận là **7** (10 − 3). Tiền cuối tháng là **24** (18 + 7 − 3 + 4 − 2), phải thu còn **6** (10 − 4). Vốn chủ sở hữu cuối tháng là **23** (18 + 7 lợi nhuận − 2). Dòng tiền kinh doanh là **1** (4 − 3), dòng tiền tài chính là **23** (18 + 7 tiền vay − 2), không có dòng tiền đầu tư. Tài sản 30 bằng nợ phải trả 7 cộng vốn chủ sở hữu 23. Khoản 4 chỉ là tiền khách thanh toán cho một phần công nợ đã ghi khi hoàn thành dịch vụ.",
        ),
      ],
      lang,
    ),
  ].join("\n\n");
}

const { texts, review } = lessonRows(section);
const intro = (lang: Locale) =>
  [
    textbookMap(section, lang),
    readingSection(
      p("Learning outcomes", "Kết quả cần đạt"),
      p(
        "- Distinguish financial reporting from an internal management report.\n- Explain the accounting equation and classify accounts by purpose and timing.\n- Reconcile profit, ending equity, and ending cash across four linked statements.",
        "- Phân biệt báo cáo tài chính với báo cáo nội bộ phục vụ quản lý.\n- Giải thích phương trình kế toán và phân loại các khoản mục theo bản chất, thời hạn.\n- Đối chiếu lợi nhuận, vốn chủ sở hữu và tiền cuối kỳ giữa bốn báo cáo.",
      )[lang],
      lang,
    ),
  ].join("\n\n");

export const accountingFoundations = {
  id: foundationsId,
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
      key: "march-workshop",
      title: "Workshop: Reconcile the March statements",
      titleVi: "Thực hành: Lập và đối chiếu báo cáo tháng 3",
      content: workshop(0),
      contentVi: workshop(1),
      estimatedMinutes: 25,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
