import { conceptOpening as lesson, source, term as t } from "./notes";

const ref = (chapter: string) =>
  source(
    `OpenStax, Principles of Financial Accounting, ${chapter}`,
    "https://openstax.org/details/books/principles-financial-accounting",
  );
export const accountingOpenings = {
  foundations: lesson(
    t(
      "Financial statements: position, performance, and cash",
      "Báo cáo tài chính: tình hình, kết quả và dòng tiền",
    ),
    t(
      "Identify what each statement measures and reconcile a simple transaction with the accounting equation.",
      "Xác định từng báo cáo đo gì và đối chiếu một nghiệp vụ với phương trình kế toán.",
    ),
    [
      [
        t("Position at a date", "Tình hình tại một ngày"),
        t(
          "The balance sheet reports assets controlled by the business, obligations to others, and owners' residual equity at a date. The accounting equation is assets = liabilities + equity. It is a structural relationship, not a claim that equity book value equals the market value of the business. Records separate the entity from its owners.",
          "Bảng cân đối kế toán trình bày tài sản doanh nghiệp kiểm soát, nghĩa vụ với bên khác và phần còn lại thuộc chủ sở hữu tại một ngày. Phương trình là tài sản = nợ phải trả + vốn chủ sở hữu. Đây là quan hệ cấu trúc, không có nghĩa vốn ghi sổ bằng giá thị trường của doanh nghiệp. Sổ sách tách doanh nghiệp khỏi chủ sở hữu.",
        ),
        t("Read stocks at the reporting date.", "Đọc số dư tại ngày báo cáo."),
      ],
      [
        t(
          "Performance, equity changes, and cash over a period",
          "Kết quả, biến động vốn và dòng tiền trong kỳ",
        ),
        t(
          "The income statement subtracts expenses from revenue recognized for the period. The statement of changes in equity links opening and closing equity through profit and owner transactions, among other changes. The cash-flow statement explains movements in cash. Recognition under accrual accounting can happen before or after receipt or payment.",
          "Báo cáo kết quả kinh doanh lấy doanh thu đã ghi nhận trong kỳ trừ chi phí. Báo cáo thay đổi vốn chủ sở hữu nối số đầu và cuối kỳ qua lợi nhuận, giao dịch với chủ và thay đổi khác. Báo cáo lưu chuyển tiền giải thích biến động tiền. Ghi nhận theo cơ sở dồn tích có thể trước hoặc sau khi thu, chi tiền.",
        ),
        t(
          "Profit and net cash flow answer different questions.",
          "Lợi nhuận và lưu chuyển tiền thuần trả lời hai câu hỏi khác nhau.",
        ),
      ],
    ],
    t(
      "An owner contributes 100 in cash. Assets and equity each rise by 100. It is a financing inflow, not revenue; there is no profit merely because cash increased.",
      "Chủ góp 100 bằng tiền. Tài sản và vốn chủ sở hữu cùng tăng 100. Đó là tiền vào từ tài trợ, không phải doanh thu; tiền tăng không tự tạo lợi nhuận.",
    ),
    [
      t(
        "A customer has received a service on credit. Can revenue rise without cash rising?",
        "Khách đã nhận dịch vụ nhưng mua chịu. Doanh thu có thể tăng mà tiền chưa tăng không?",
      ),
      t(
        "Yes, if recognition criteria are met. Recognize revenue and a receivable; cash comes when the customer pays.",
        "Có, nếu thỏa điều kiện ghi nhận. Ghi doanh thu và khoản phải thu; tiền chỉ tăng khi khách thanh toán.",
      ),
    ],
    t(
      "Read the four statements and their time bases, then follow the equation through the first transaction exercises.",
      "Đọc bốn báo cáo và kỳ đo của từng loại, rồi theo dõi phương trình qua các nghiệp vụ đầu tiên.",
    ),
    ref("Chapters 1–2"),
  ),
  transactions: lesson(
    t(
      "From transaction evidence to the trial balance",
      "Từ chứng từ giao dịch đến bảng cân đối thử",
    ),
    t(
      "Trace account effects through journal, ledger and trial balance.",
      "Theo dõi ảnh hưởng lên tài khoản từ nhật ký qua sổ cái đến bảng cân đối thử.",
    ),
    [
      [
        t(
          "Account type determines which side increases",
          "Loại tài khoản quyết định bên ghi tăng",
        ),
        t(
          "Debit is the left side and credit the right, not a universal increase or decrease. Assets and expenses ordinarily increase with debits. Liabilities, equity and revenue ordinarily increase with credits. A transaction affects at least two accounts, and total debits must equal total credits. Start with the document and economic event before choosing the accounts.",
          "Nợ là bên trái và Có là bên phải, không phải lúc nào cũng là tăng hay giảm. Tài sản và chi phí thường tăng bên Nợ. Nợ phải trả, vốn và doanh thu thường tăng bên Có. Một nghiệp vụ ảnh hưởng ít nhất hai tài khoản và tổng ghi Nợ phải bằng tổng ghi Có. Hãy bắt đầu từ chứng từ và nội dung kinh tế trước khi chọn tài khoản.",
        ),
        t(
          "Identify the account type before selecting a side.",
          "Xác định loại tài khoản trước khi chọn bên ghi.",
        ),
      ],
      [
        t(
          "From chronological entry to account balance",
          "Từ ghi theo thời gian đến số dư từng tài khoản",
        ),
        t(
          "A journal keeps transactions in chronological order. Posting transfers entries to individual ledger accounts. The trial balance lists account balances and checks that totals agree. A balanced trial balance does not catch omitted transactions or entries posted to the wrong account on the correct side.",
          "Nhật ký ghi nghiệp vụ theo thời gian. Chuyển sổ đưa các bút toán vào từng tài khoản sổ cái. Bảng cân đối thử liệt kê số dư và kiểm tra hai tổng bằng nhau. Hai bên bằng nhau không phát hiện được nghiệp vụ bị bỏ sót hay bút toán vào nhầm tài khoản nhưng đúng bên.",
        ),
        t(
          "A mathematical check is not a full audit.",
          "Cân bằng số học không thay thế kiểm tra nghiệp vụ.",
        ),
      ],
    ],
    t(
      "The business buys supplies for 30 on credit. Debit Supplies 30 and credit Payables 30. Payment later debits Payables and credits Cash; it does not record the original purchase again.",
      "Doanh nghiệp mua chịu vật tư 30. Ghi Nợ Vật tư 30 và Có Phải trả 30. Khi thanh toán, ghi Nợ Phải trả và Có Tiền; không ghi mua lại lần nữa.",
    ),
    [
      t(
        "An entire sale was omitted. Must the trial balance be unequal?",
        "Một nghiệp vụ bán hàng bị bỏ sót hoàn toàn. Bảng cân đối thử có bắt buộc lệch không?",
      ),
      t(
        "No. Both sides were omitted. Reconcile source documents to detect such errors.",
        "Không. Cả hai bên bị bỏ sót. Muốn phát hiện phải đối chiếu với chứng từ.",
      ),
    ],
    t(
      "Practice transaction analysis, journalize and post, then reconcile to the trial balance.",
      "Phân tích nghiệp vụ, ghi nhật ký và chuyển sổ, rồi đối chiếu bảng cân đối thử.",
    ),
    ref("Chapter 3"),
  ),
  adjustments: lesson(
    t(
      "Adjusting entries and the reporting cut-off",
      "Bút toán điều chỉnh và ranh giới kỳ báo cáo",
    ),
    t(
      "Use when the service or benefit occurred to distinguish an accrual from a deferral.",
      "Dựa vào thời điểm cung cấp dịch vụ hoặc hưởng lợi để phân biệt dồn tích với hoãn ghi nhận.",
    ),
    [
      [
        t(
          "Recognize the activity in the relevant period",
          "Ghi nhận hoạt động đúng kỳ liên quan",
        ),
        t(
          "Accrual accounting recognizes earned revenue and incurred expenses in the appropriate period even if cash moves in another period. Accrual adjustments record something earned or incurred but not yet recorded. Deferral adjustments recognize the portion of a prepaid asset consumed or an advance liability earned. Start with what remains unearned, unused, owed or collectible at period end.",
          "Kế toán dồn tích ghi doanh thu đã kiếm được và chi phí đã phát sinh đúng kỳ dù tiền chuyển ở kỳ khác. Điều chỉnh dồn tích ghi phần đã phát sinh nhưng chưa ghi sổ. Điều chỉnh khoản nhận trước hoặc trả trước ghi phần đã được thực hiện hoặc tiêu dùng trong kỳ. Hãy bắt đầu từ phần chưa thực hiện, chưa dùng, còn phải trả hay còn phải thu vào cuối kỳ.",
        ),
        t(
          "Separate cash timing from recognition timing.",
          "Tách thời điểm thu chi tiền khỏi thời điểm ghi nhận.",
        ),
      ],
      [
        t(
          "Allocation is not a cash transaction",
          "Phân bổ không phải giao dịch tiền",
        ),
        t(
          "Depreciation allocates the depreciable cost of a long-lived asset across its useful life under the method chosen. It is not a fresh cash payment and does not directly measure what the asset would sell for. Adjustments can change period income without changing cash at the date of the entry.",
          "Khấu hao phân bổ nguyên giá phải khấu hao của tài sản dài hạn qua thời gian sử dụng hữu ích theo phương pháp đã chọn. Đó không phải khoản chi tiền mới và không trực tiếp cho biết tài sản bán được bao nhiêu. Bút toán điều chỉnh có thể đổi lợi nhuận kỳ mà không đổi tiền tại thời điểm ghi.",
        ),
        t(
          "Track which asset or liability remains after the entry.",
          "Theo dõi tài sản hoặc khoản nợ nào còn lại sau bút toán.",
        ),
      ],
    ],
    t(
      "Prepaid rent of 12 covers three equal months. After one month, record expense of 4 and reduce prepaid rent by 4; the remaining asset is 8. There is no new cash payment at adjustment.",
      "Tiền thuê trả trước 12 cho ba tháng bằng nhau. Sau một tháng, ghi chi phí 4 và giảm tiền thuê trả trước 4; tài sản còn 8. Không phát sinh chi tiền mới lúc điều chỉnh.",
    ),
    [
      t(
        "A December electricity bill is received and paid in January. When does the expense belong if December consumption is known?",
        "Hóa đơn điện tháng Mười Hai nhận và trả tháng Một. Nếu biết điện đã dùng trong tháng Mười Hai, chi phí thuộc kỳ nào?",
      ),
      t(
        "Recognize the December expense and payable; January payment settles the payable.",
        "Ghi chi phí và khoản phải trả tháng Mười Hai; tháng Một thanh toán khoản nợ đó.",
      ),
    ],
    t(
      "Establish the cut-off, classify accruals and deferrals, then post common adjustments and check the adjusted trial balance.",
      "Xác định ranh giới kỳ, phân loại dồn tích và trả trước, rồi ghi điều chỉnh và kiểm tra cân đối thử đã điều chỉnh.",
    ),
    ref("Chapter 4"),
  ),
  closing: lesson(
    t(
      "Closing entries and the next reporting period",
      "Bút toán kết chuyển và kỳ báo cáo tiếp theo",
    ),
    t(
      "Distinguish preparation of statements from resetting temporary accounts.",
      "Phân biệt việc lập báo cáo với việc đưa tài khoản tạm thời về số dư 0.",
    ),
    [
      [
        t(
          "Prepare reports from adjusted balances",
          "Lập báo cáo từ số dư đã điều chỉnh",
        ),
        t(
          "Adjusting entries complete the period's accrual records. The adjusted trial balance provides balances for preparing statements. Revenue and expenses determine period income; income is one component of the change in equity. The statements describe the completed period before temporary accounts are reset.",
          "Điều chỉnh giúp ghi đầy đủ nghiệp vụ dồn tích của kỳ. Bảng cân đối thử sau điều chỉnh cung cấp số dư để lập báo cáo. Doanh thu và chi phí xác định kết quả kỳ; kết quả là một phần thay đổi vốn. Báo cáo mô tả kỳ vừa hoàn tất trước khi đưa tài khoản tạm thời về 0.",
        ),
        t(
          "Adjust, prepare statements, then close.",
          "Điều chỉnh, lập báo cáo, rồi kết chuyển.",
        ),
      ],
      [
        t(
          "Temporary versus permanent accounts",
          "Tài khoản tạm thời và tài khoản thường xuyên",
        ),
        t(
          "Revenue, expense and distribution accounts track activity within a period; closing clears their balances and transfers the net equity effect. Asset, liability and permanent equity balances carry forward. A post-closing trial balance should contain only permanent accounts. Closing does not undo prior transactions or move cash.",
          "Doanh thu, chi phí và khoản phân phối theo dõi hoạt động trong kỳ. Kết chuyển đưa số dư về 0 và chuyển ảnh hưởng ròng sang vốn. Tài sản, nợ và vốn thường xuyên chuyển số dư sang kỳ sau. Bảng cân đối thử sau kết chuyển chỉ còn tài khoản thường xuyên. Kết chuyển không xóa nghiệp vụ trước đó và không chuyển tiền.",
        ),
        t(
          "Next period begins with continuing balance-sheet accounts.",
          "Kỳ mới giữ số dư các tài khoản trên bảng cân đối.",
        ),
      ],
    ],
    t(
      "Revenue 80 and expense 50 yield profit of 30. Closing clears their nominal balances and adds 30 to retained earnings before any distributions. The bank balance does not change merely because the accounts were closed.",
      "Doanh thu 80 trừ chi phí 50 cho lợi nhuận 30. Kết chuyển xóa số dư tài khoản tạm thời và làm lợi nhuận giữ lại tăng 30 trước khi xét phân phối. Tiền gửi ngân hàng không đổi chỉ vì đã kết chuyển.",
    ),
    [
      t(
        "Should a machine's balance disappear when the expenses are closed?",
        "Khi kết chuyển chi phí, số dư máy móc có phải mất đi không?",
      ),
      t(
        "No. The machine is a permanent asset account, carried forward at its recorded basis with related accumulated depreciation.",
        "Không. Máy là tài sản thường xuyên, chuyển số dư sang kỳ sau cùng khấu hao lũy kế liên quan.",
      ),
    ],
    t(
      "Link statements to equity, practice closing and check the new opening balances.",
      "Nối báo cáo với vốn, thực hành kết chuyển và kiểm tra số dư đầu kỳ mới.",
    ),
    ref("Chapter 5"),
  ),
  inventory: lesson(
    t(
      "Inventory, cost of goods sold, and gross margin",
      "Hàng tồn kho, giá vốn và lợi nhuận gộp",
    ),
    t(
      "Trace the two sides of a sale and distinguish periodic from perpetual records.",
      "Theo dõi hai phần của nghiệp vụ bán và phân biệt kiểm kê định kỳ với kê khai thường xuyên.",
    ),
    [
      [
        t(
          "A sale transfers inventory cost to expense",
          "Bán hàng chuyển giá trị tồn kho sang chi phí",
        ),
        t(
          "Unsold merchandise remains inventory. When it is sold, the related cost becomes cost of goods sold. Recording the sale and cost are separate: price determines sales revenue; assigned inventory cost determines the expense. Gross profit is net sales less cost of goods sold; it excludes selling and administration costs.",
          "Hàng chưa bán còn là tồn kho. Khi bán, chi phí của hàng đó chuyển thành giá vốn. Ghi bán hàng và ghi giá vốn là hai phần riêng: giá bán xác định doanh thu, giá trị hàng được phân bổ xác định chi phí. Lợi nhuận gộp bằng doanh thu thuần trừ giá vốn, chưa trừ chi phí bán hàng và quản lý.",
        ),
        t(
          "Follow sales value and inventory cost independently.",
          "Theo dõi riêng giá bán và giá trị tồn kho.",
        ),
      ],
      [
        t(
          "When the system updates the cost",
          "Hệ thống cập nhật giá vốn khi nào?",
        ),
        t(
          "A perpetual system updates inventory and cost of goods sold as transactions occur. A periodic system uses beginning stock, net purchases and ending stock to compute cost for the period. Cost-flow choices can allocate different values to ending inventory and sales when unit costs change; the method does not necessarily describe physical movement.",
          "Kê khai thường xuyên cập nhật hàng tồn kho và giá vốn ngay khi nghiệp vụ phát sinh. Kiểm kê định kỳ lấy tồn đầu, mua thuần và tồn cuối để tính giá vốn trong kỳ. Khi đơn giá đổi, cách phân bổ giá vốn có thể cho giá trị hàng cuối kỳ và giá vốn khác nhau; cách tính không nhất thiết mô tả hàng vật chất di chuyển ra sao.",
        ),
        t(
          "Distinguish timing of records from cost-flow assumptions.",
          "Tách thời điểm ghi nhận khỏi giả định phân bổ giá vốn.",
        ),
      ],
    ],
    t(
      "A store sells a unit for 30 that cost 18. It records revenue of 30 and cost of 18. Gross profit is 12 before other expenses, even if the customer has not yet paid.",
      "Cửa hàng bán một sản phẩm giá 30 với giá vốn 18. Ghi doanh thu 30 và giá vốn 18. Lợi nhuận gộp là 12 trước các chi phí khác, kể cả khi khách chưa trả tiền.",
    ),
    [
      t(
        "If ending inventory at cost is overstated, all else fixed, how is periodic cost of goods sold affected?",
        "Nếu tồn cuối kỳ theo giá vốn bị ghi cao, các yếu tố khác giữ nguyên, giá vốn định kỳ bị ảnh hưởng thế nào?",
      ),
      t(
        "It is understated because ending inventory is subtracted from goods available for sale.",
        "Giá vốn bị ghi thấp vì tồn cuối kỳ được trừ khỏi giá trị hàng có thể bán.",
      ),
    ],
    t(
      "Compare record systems and record merchandise transactions before applying cost-flow methods.",
      "So hệ thống ghi nhận và thực hành nghiệp vụ hàng hóa trước khi áp dụng phương pháp tính giá vốn.",
    ),
    ref("Chapters 6 and 10"),
  ),
  "cash-receivables": lesson(
    t(
      "Cash controls, reconciliation, and receivable collectibility",
      "Kiểm soát tiền, đối chiếu ngân hàng và khả năng thu nợ",
    ),
    t(
      "Distinguish timing differences from ledger corrections and gross receivables from carrying amount.",
      "Tách chênh lệch thời điểm khỏi bút toán sửa sổ và phân biệt phải thu gộp với giá trị ghi sổ.",
    ),
    [
      [
        t(
          "Separate custody, authorization, and reconciliation",
          "Tách giữ tiền, phê duyệt và đối chiếu",
        ),
        t(
          "Internal controls reduce errors or misuse by separating authorization, custody and recordkeeping where practical. Bank reconciliation brings the bank balance and the ledger to the same adjusted amount. Outstanding checks and deposits in transit usually correct the bank side of the reconciliation; bank fees not yet recorded normally require a ledger entry.",
          "Kiểm soát nội bộ giảm sai sót và lạm dụng bằng cách tách phê duyệt, giữ tiền và ghi sổ khi có thể. Đối chiếu ngân hàng đưa số dư sao kê và sổ về cùng số đã điều chỉnh. Séc chưa thanh toán và tiền gửi đang chuyển thường điều chỉnh phía ngân hàng; phí ngân hàng chưa ghi thường phải ghi bút toán vào sổ.",
        ),
        t(
          "Ask which side has not yet recorded the item.",
          "Xem bên nào chưa ghi khoản đó.",
        ),
      ],
      [
        t(
          "Receivables are not all collectible",
          "Không phải mọi khoản phải thu đều thu được",
        ),
        t(
          "A receivable records a customer's obligation. Its carrying amount subtracts an allowance for estimated uncollectible amounts. Estimating the allowance and later writing off a specific balance are different events; a write-off against an existing allowance does not create the expense a second time. Explain the estimate assumptions rather than treating a past loss rate as certain.",
          "Phải thu phản ánh nghĩa vụ của khách hàng. Giá trị ghi sổ trừ dự phòng phần ước tính không thu được. Ước tính dự phòng và xóa một khoản cụ thể là hai nghiệp vụ khác; xóa bằng dự phòng đã lập không tạo lại chi phí lần nữa. Hãy giải thích giả định ước tính, không xem tỷ lệ mất nợ quá khứ là chắc chắn.",
        ),
        t(
          "Report gross receivables and the allowance separately.",
          "Báo riêng phải thu gộp và dự phòng.",
        ),
      ],
    ],
    t(
      "The bank statement shows 96 and the ledger shows 100. A deposit of 7 is still in transit and a bank fee of 3 is unrecorded. Adjusted bank cash is 103, while adjusted ledger cash is 97; a further difference of 6 still needs investigation.",
      "Sao kê ghi 96, sổ ghi 100. Có tiền gửi đang chuyển 7 và phí ngân hàng chưa ghi 3. Số ngân hàng điều chỉnh là 103, số sổ điều chỉnh là 97; vẫn còn chênh 6 phải điều tra.",
    ),
    [
      t(
        "Does a deposit in transit require recording the same deposit again in the ledger?",
        "Tiền gửi đang chuyển có cần ghi lại vào sổ lần nữa không?",
      ),
      t(
        "No. It is already in the ledger. It explains why the bank side has not caught up.",
        "Không. Sổ đã ghi. Khoản này giải thích vì sao sao kê chưa cập nhật.",
      ),
    ],
    t(
      "Start with separation of duties and bank reconciliation, then estimate and report collectible receivables.",
      "Bắt đầu với phân nhiệm và đối chiếu, rồi ước lượng và báo cáo phần phải thu có thể thu được.",
    ),
    ref("Chapters 8–9"),
  ),
  capital: lesson(
    t(
      "Long-term assets, borrowing, and owners' equity",
      "Tài sản dài hạn, đi vay và vốn chủ sở hữu",
    ),
    t(
      "Separate capitalization, cost allocation, and financing claims.",
      "Phân biệt vốn hóa, phân bổ chi phí và quyền của bên cấp vốn.",
    ),
    [
      [
        t(
          "Capitalize qualifying acquisition costs",
          "Vốn hóa khoản chi đủ điều kiện",
        ),
        t(
          "Capitalization records a qualifying outlay as an asset because it provides future service. Routine costs of using or maintaining an asset are generally period expenses. Depreciation allocates eligible cost less residual value across useful life. On disposal, compare proceeds with carrying amount, not with original cost alone.",
          "Vốn hóa ghi khoản chi đủ điều kiện thành tài sản vì nó mang lại lợi ích sử dụng sau này. Chi phí dùng hay bảo dưỡng thường xuyên thường là chi phí kỳ. Khấu hao phân bổ nguyên giá sau khi trừ giá trị còn lại qua thời gian hữu ích. Khi thanh lý, so tiền thu với giá trị còn lại trên sổ, không chỉ với giá mua ban đầu.",
        ),
        t(
          "Distinguish acquisition, use, and disposal.",
          "Tách mua sắm, sử dụng và thanh lý.",
        ),
      ],
      [
        t(
          "Distinguish principal, interest, and ownership",
          "Phân biệt nợ gốc, lãi và quyền sở hữu",
        ),
        t(
          "Borrowing creates a liability with repayment terms. Principal repayments reduce that obligation; interest measures the period's financing cost. Equity contributions increase ownership claims rather than creating revenue or a scheduled principal obligation. A payment schedule can contain both interest and principal, which must not be treated as the same expense.",
          "Đi vay tạo nghĩa vụ có kỳ hạn trả. Trả gốc làm nghĩa vụ giảm; lãi là chi phí tài trợ của kỳ. Chủ góp vốn làm tăng quyền sở hữu, không tạo doanh thu hay nghĩa vụ trả gốc theo lịch. Một kỳ thanh toán có thể gồm cả lãi và gốc, không ghi cả hai thành một khoản chi phí.",
        ),
        t(
          "Classify the source of financing separately from the asset acquired.",
          "Phân loại nguồn tài trợ riêng với tài sản mua bằng nguồn đó.",
        ),
      ],
    ],
    t(
      "A machine cost 100 and has accumulated depreciation of 40. Selling it for 65 gives a gain of 5 compared with its carrying amount of 60. Any remaining loan is a separate liability unless it is settled under the sale terms.",
      "Máy có nguyên giá 100, khấu hao lũy kế 40. Bán với giá 65 tạo lãi 5 so với giá trị còn lại 60. Khoản vay còn dư là nghĩa vụ riêng, trừ khi được thanh toán theo điều kiện bán.",
    ),
    [
      t(
        "A loan installment of 14 includes 4 interest. How much reduces principal?",
        "Khoản trả nợ 14 gồm 4 tiền lãi. Bao nhiêu làm giảm nợ gốc?",
      ),
      t(
        "10 reduces principal; 4 is interest under the stated schedule.",
        "10 làm giảm nợ gốc; 4 là lãi theo lịch đã nêu.",
      ),
    ],
    t(
      "Classify asset costs, follow depreciation and disposal, then compare debt and equity records.",
      "Phân loại chi phí tài sản, theo dõi khấu hao và thanh lý rồi so ghi nhận nợ với vốn.",
    ),
    ref("Chapters 11–14"),
  ),
  "cash-flow": lesson(
    t(
      "Cash-flow statements and financial analysis",
      "Báo cáo lưu chuyển tiền và phân tích tài chính",
    ),
    t(
      "Classify cash flows and explain why net income differs from operating cash.",
      "Phân loại dòng tiền và giải thích vì sao lợi nhuận thuần khác tiền từ hoạt động kinh doanh.",
    ),
    [
      [
        t(
          "Classify the cash event, not just the account name",
          "Phân loại theo giao dịch tiền, không chỉ theo tên tài khoản",
        ),
        t(
          "Operating flows generally arise from ordinary business activity, investing flows from acquiring or selling productive assets, and financing flows from borrowing and owner financing. Some classifications depend on the applicable reporting framework, so state the conventions of the exercise. A noncash transaction belongs in separate disclosure when relevant, not as invented cash inflow and outflow.",
          "Dòng tiền kinh doanh thường từ hoạt động thường ngày, đầu tư từ mua hay bán tài sản phục vụ sản xuất, và tài trợ từ đi vay hay giao dịch với chủ. Một số cách phân loại tùy khuôn khổ báo cáo, nên phải nêu quy ước bài tập. Giao dịch phi tiền tệ được thuyết minh riêng nếu cần, không ghi thành hai dòng tiền giả.",
        ),
        t(
          "Trace actual cash movements and state the classification policy.",
          "Theo dõi tiền thực chuyển và nêu quy ước phân loại.",
        ),
      ],
      [
        t(
          "Why indirect operating cash adjusts profit",
          "Vì sao cách gián tiếp điều chỉnh lợi nhuận?",
        ),
        t(
          "The indirect method starts with accrual income and removes noncash effects or items classified elsewhere, then adjusts for changes in relevant operating working capital. A rise in receivables can mean recognized sales exceed cash collected. Depreciation is added back to reconcile profit, not because depreciation itself generated cash.",
          "Phương pháp gián tiếp bắt đầu từ lợi nhuận dồn tích, loại khoản phi tiền hoặc khoản được xếp ở nhóm khác, rồi điều chỉnh thay đổi vốn lưu động hoạt động. Phải thu tăng có thể nghĩa là doanh thu đã ghi lớn hơn tiền đã thu. Cộng lại khấu hao để đối chiếu lợi nhuận với tiền, không phải vì khấu hao tự tạo tiền.",
        ),
        t(
          "Change in working capital explains timing, not necessarily performance.",
          "Đổi vốn lưu động giải thích thời điểm thu chi, chưa chắc phản ánh kết quả kinh doanh.",
        ),
      ],
    ],
    t(
      "Profit is 30, depreciation is 5 and operating receivables rise by 8. With no other adjustments, operating cash is 27. A machine bought for 20 cash is an investing outflow and is not deducted again from operating cash.",
      "Lợi nhuận 30, khấu hao 5 và phải thu hoạt động tăng 8. Nếu không có điều chỉnh khác, tiền thuần từ kinh doanh là 27. Mua máy bằng tiền 20 là dòng chi đầu tư, không trừ lần nữa ở dòng kinh doanh.",
    ),
    [
      t(
        "Can a profitable firm have negative operating cash in a period?",
        "Doanh nghiệp có lãi có thể có dòng tiền kinh doanh âm trong kỳ không?",
      ),
      t(
        "Yes. Collection delays, inventory buildup and other cash commitments can exceed accrual profits.",
        "Có. Thu tiền chậm, tồn kho tăng và các khoản phải chi có thể lớn hơn lợi nhuận dồn tích.",
      ),
    ],
    t(
      "Classify flows, reconcile income to operating cash and then interpret liquidity measures together with the statements.",
      "Phân loại dòng tiền, đối chiếu lợi nhuận với tiền kinh doanh, rồi đọc chỉ tiêu thanh khoản cùng các báo cáo.",
    ),
    ref("Chapter 16 and Appendix A"),
  ),
};
