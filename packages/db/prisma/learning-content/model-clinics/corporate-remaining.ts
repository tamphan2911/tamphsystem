import { p, panel, value as v } from "../lesson-figures/model";
import { corporateFinanceBook } from "../corporate-finance/textbook";
import {
  choice,
  fptFiling,
  multi,
  section as s,
  source,
  type Clinic,
} from "./model";

const open = (en: string, vi: string, path: string) =>
  source(
    p(en, vi),
    "https://openstax.org/books/principles-finance-2e/pages/" + path,
  );
const ross = (chapter: number, title: ReturnType<typeof p>) =>
  source(
    p(
      "Ross et al., Ch. " + chapter + ": " + title[0],
      "Ross và cộng sự, Chương " + chapter + ": " + title[1],
    ),
    corporateFinanceBook.url,
  );

export const corporateRemaining = [
  {
    key: "rate-conversion",
    module: "corporate-finance-time-value",
    lesson: "textbook-rate-conventions-v1",
    title: p(
      "Compare rates only after matching their periods",
      "Quy đổi về cùng kỳ trước khi so sánh lãi suất",
    ),
    opening: p(
      "Build the payment timeline and convert a quoted annual rate into the rate that actually applies to each cash flow.",
      "Lập trục thời gian thanh toán rồi quy đổi lãi suất công bố theo năm thành lãi suất đúng kỳ của từng khoản tiền.",
    ),
    theory: [
      s(
        p(
          "Stated, periodic and effective rates",
          "Lãi suất công bố, lãi suất mỗi kỳ và lãi suất hiệu dụng",
        ),
        p(
          "A nominal annual rate j compounded m times a year uses j/m per compounding period. The one-year growth factor is (1 + j/m)ᵐ; its effective annual rate is that factor minus one. To obtain an equivalent monthly rate from an effective annual rate r, solve (1 + i)¹² = 1 + r. Dividing r by 12 is not the same operation.",
          "Lãi suất danh nghĩa năm j ghép lãi m lần trong năm tương ứng j/m mỗi kỳ ghép lãi. Hệ số tăng sau một năm là (1 + j/m)ᵐ; trừ 1 sẽ ra lãi suất hiệu dụng năm. Muốn tìm lãi suất tháng tương đương với lãi suất hiệu dụng năm r, giải (1 + i)¹² = 1 + r. Chia thẳng r cho 12 không cho kết quả tương đương.",
        ),
      ),
      s(
        p(
          "Choose a common date and a common basis",
          "Thống nhất thời điểm và cơ sở so sánh",
        ),
        p(
          "Discount each cash flow by the number of periods between its date and the valuation date. Compare contracts on the same net cash flows: fees paid today do not compound like interest charged later, and an annualized rate alone does not describe a repayment schedule. State the compounding convention and when the first payment occurs.",
          "Chiết khấu từng dòng tiền theo số kỳ từ ngày phát sinh về ngày định giá. Khi so hợp đồng, phải đưa cả phí vào đúng dòng tiền: phí trả ngay không ghép lãi như lãi trả về sau, và tỷ lệ quy đổi theo năm không thể thay cho lịch trả nợ. Ghi rõ cách ghép lãi và ngày trả khoản đầu tiên.",
        ),
      ),
    ],
    figure: {
      kind: "matrix",
      title: p(
        "Two ways to quote a one-year loan",
        "Hai cách báo giá khoản vay một năm",
      ),
      caption: p(
        "Hypothetical principal: 100 million VND. One payment at maturity; no fees.",
        "Gốc giả định 100 triệu đồng. Trả một lần khi đáo hạn, không phí.",
      ),
      corner: p("Measure", "Chỉ tiêu"),
      columns: [
        p(
          "A: 12% nominal, monthly compounding",
          "A: 12% danh nghĩa, ghép lãi tháng",
        ),
        p("B: 12.5% effective annual", "B: 12,5% hiệu dụng năm"),
      ],
      rows: [
        {
          label: p("One-year growth factor", "Hệ số tăng sau một năm"),
          cells: [v("1.01¹²"), v("1.125")],
        },
        {
          label: p("Amount due (million VND)", "Số tiền phải trả (triệu đồng)"),
          cells: [p("112.68", "112,68"), p("112.50", "112,50")],
          tone: "result",
        },
      ],
    },
    worked: p(
      "A loan at 12% nominal with monthly compounding charges 1% per month, so 100 × 1.01¹² ≈ 112.68 million VND. B's one payment is 112.50 million. Despite quoting the lower number, A costs about 0.18 million more on these assumptions. No claim is made about actual bank pricing.",
      "Khoản A có lãi suất danh nghĩa 12%, ghép lãi theo tháng, tức 1% mỗi tháng. Số tiền cuối năm là 100 × 1,01¹² ≈ 112,68 triệu đồng. Khoản B chỉ phải trả 112,50 triệu. Dù con số công bố nhỏ hơn, khoản A đắt hơn khoảng 0,18 triệu theo giả định. Đây không phải bảng lãi suất của ngân hàng.",
    ),
    task: p(
      "Suppose B also charges 0.30 million at origination, deducted from the proceeds. Compute its effective one-year cost from the cash the borrower actually receives. Re-rank the loans.",
      "Giả sử khoản B thu thêm 0,30 triệu lúc giải ngân và trừ trực tiếp vào tiền người vay nhận. Tính chi phí hiệu dụng năm trên số tiền thực nhận rồi xếp lại hai khoản vay.",
    ),
    solution: p(
      "B pays out 99.70 at origination and collects 112.50 at maturity. Its cost is 112.50/99.70 − 1 ≈ 12.84%, above A's approximately 12.68%.",
      "B giải ngân ròng 99,70 triệu và thu 112,50 triệu cuối năm. Chi phí là 112,50/99,70 − 1 ≈ 12,84%, cao hơn mức khoảng 12,68% của A.",
    ),
    sources: [
      ross(
        6,
        p(
          "discounted cash-flow valuation",
          "Định giá theo dòng tiền chiết khấu",
        ),
      ),
      open(
        "OpenStax §8.4: stated versus effective rates",
        "OpenStax §8.4: Lãi suất công bố và hiệu dụng",
        "8-4-stated-versus-effective-rates",
      ),
    ],
    check: choice(
      p(
        "A 9.6% nominal annual rate is compounded monthly. What rate applies per month?",
        "Lãi suất danh nghĩa năm 9,6% ghép lãi tháng. Lãi suất mỗi tháng là bao nhiêu?",
      ),
      1,
      p("9.6%", "9,6%"),
      p("0.8%", "0,8%"),
      p("9.6%/365", "9,6%/365"),
    ),
    applied: multi(
      p(
        "Two bullet loans repay the same amounts on the same date. One deducts an origination fee. Select the valid comparison steps.",
        "Hai khoản vay trả cùng số tiền vào cùng ngày. Một khoản khấu trừ phí lúc giải ngân. Chọn các bước so sánh đúng.",
      ),
      [0, 2],
      p("Use net proceeds at time zero.", "Dùng số tiền thực nhận tại mốc 0."),
      p(
        "Ignore the fee because it is not periodic.",
        "Bỏ qua phí vì không thu định kỳ.",
      ),
      p(
        "Calculate each cost over the same horizon.",
        "Tính chi phí của cả hai trên cùng thời hạn.",
      ),
      p(
        "Rank by the advertised rates alone.",
        "Xếp hạng chỉ theo lãi suất quảng cáo.",
      ),
    ),
  },
  {
    key: "project-risk-layers",
    module: "corporate-finance-project-risk",
    lesson: "textbook-break-even-v1",
    title: p(
      "Distinguish operating break-even from financial break-even",
      "Phân biệt hòa vốn hoạt động với hòa vốn theo NPV",
    ),
    opening: p(
      "Compute the threshold under two definitions and explain why a project may cover cash running costs but destroy value.",
      "Tính ngưỡng theo hai định nghĩa rồi giải thích vì sao dự án có thể đủ tiền vận hành nhưng vẫn làm giảm giá trị.",
    ),
    theory: [
      s(
        p(
          "Contribution and fixed cash costs",
          "Lãi góp và chi phí tiền mặt cố định",
        ),
        p(
          "Unit contribution is selling price less variable cost per unit. With a positive constant contribution c and fixed cash cost F, operating cash before tax and capital spending is Qc − F. Its zero point is F/c. An accounting break-even starting from EBIT also takes depreciation into account, although depreciation itself does not require a current payment.",
          "Lãi góp đơn vị bằng giá bán trừ biến phí mỗi đơn vị. Nếu lãi góp c dương và không đổi, định phí bằng tiền là F, thì dòng tiền hoạt động trước thuế và đầu tư tài sản bằng Qc − F. Điểm bằng 0 là F/c. Nếu tính hòa vốn kế toán theo EBIT thì còn tính khấu hao, dù khấu hao không làm phát sinh khoản chi tiền trong kỳ.",
        ),
      ),
      s(
        p(
          "Recovering investment requires a present-value test",
          "Muốn thu hồi vốn đầu tư phải xét giá trị hiện tại",
        ),
        p(
          "NPV break-even is the sales level at which discounted operating cash and terminal proceeds exactly cover initial outlays. One-variable sensitivity holds other inputs fixed; a scenario changes inputs together. If cutting price also changes volume, do not claim a single-variable threshold predicts the result of a real price change.",
          "Hòa vốn theo NPV là mức bán tại đó giá trị hiện tại của dòng tiền hoạt động và tiền thu cuối dự án vừa đủ bù vốn bỏ ra ban đầu. Phân tích độ nhạy từng biến giữ nguyên đầu vào khác; phân tích kịch bản đổi đồng thời nhiều đầu vào. Nếu giảm giá cũng làm lượng bán thay đổi, ngưỡng tính theo một biến không thể dự báo đầy đủ tác động thực tế.",
        ),
      ),
    ],
    figure: {
      kind: "plots",
      title: p(
        "Cash and value at different sales levels",
        "Tiền hoạt động và NPV theo lượng bán",
      ),
      caption: p(
        "Illustrative one-year model; the two zero crossings answer different questions.",
        "Mô hình giả định một năm; hai giao điểm với trục ngang trả lời hai câu hỏi khác nhau.",
      ),
      panels: [
        panel(
          [p("Units sold", "Sản phẩm bán"), p("Million VND", "Triệu đồng")],
          {
            lines: [
              {
                points: [
                  [0, -80],
                  [1200, 160],
                ],
                tone: 0,
              },
              {
                points: [
                  [0, -182.73],
                  [1000, -0.91],
                  [1200, 35.45],
                ],
                tone: 1,
              },
            ],
          },
          {
            xDomain: [0, 1200],
            legend: [p("Operating cash", "Dòng tiền hoạt động"), v("NPV")],
          },
        ),
      ],
    },
    worked: p(
      "A project costs 110 million VND today. Unit contribution is 0.2 million; fixed cash cost is 80 million. Ignore taxes and terminal proceeds. Operating cash breaks even at 400 units. At 10%, the one-year project must generate 121 million at year-end to recover the outlay, so Q = (80 + 121)/0.2 = 1,005 units.",
      "Dự án cần 110 triệu đồng hôm nay. Lãi góp mỗi sản phẩm là 0,2 triệu, định phí bằng tiền 80 triệu. Bỏ qua thuế và tiền thu cuối dự án. Dòng tiền hoạt động hòa vốn ở 400 sản phẩm. Với tỷ lệ chiết khấu 10%, dự án một năm phải thu 121 triệu cuối năm để bù vốn, nên Q = (80 + 121)/0,2 = 1.005 sản phẩm.",
    ),
    task: p(
      "Supplier costs lower unit contribution to 0.16 million. Find both break-even levels, rounding up when necessary.",
      "Chi phí đầu vào làm lãi góp giảm còn 0,16 triệu mỗi sản phẩm. Tìm cả hai mức hòa vốn, làm tròn lên khi cần.",
    ),
    solution: p(
      "Operating cash: 80/0.16 = 500 units. NPV: 201/0.16 = 1,256.25, so at least 1,257 whole units. This holds other assumptions constant.",
      "Hòa vốn tiền hoạt động: 80/0,16 = 500 sản phẩm. Hòa vốn NPV: 201/0,16 = 1.256,25, tức tối thiểu 1.257 sản phẩm nguyên. Các giả định khác được giữ nguyên.",
    ),
    sources: [
      ross(
        11,
        p("project analysis and evaluation", "Phân tích và đánh giá dự án"),
      ),
      source(
        p(
          "OpenStax §16.2: net present value",
          "OpenStax §16.2: Giá trị hiện tại thuần",
        ),
        "https://openstax.org/books/principles-finance/pages/16-2-net-present-value-npv-method",
      ),
    ],
    check: choice(
      p(
        "At cash operating break-even, what equals zero?",
        "Ở mức hòa vốn tiền hoạt động, đại lượng nào bằng 0?",
      ),
      0,
      p(
        "Operating cash before investment and tax",
        "Dòng tiền hoạt động trước đầu tư và thuế",
      ),
      v("NPV"),
      p("The initial equipment cost", "Tiền mua thiết bị ban đầu"),
    ),
    applied: multi(
      p(
        "Sales are above cash break-even but below NPV break-even in the stated model. What follows?",
        "Trong mô hình đã nêu, lượng bán trên ngưỡng hòa vốn tiền hoạt động nhưng dưới ngưỡng hòa vốn NPV. Kết luận nào đúng?",
      ),
      [1, 3],
      p(
        "The project necessarily creates value.",
        "Dự án chắc chắn tạo thêm giá trị.",
      ),
      p("Operating cash is positive.", "Dòng tiền hoạt động dương."),
      p(
        "The initial cost is not relevant.",
        "Chi phí ban đầu không liên quan.",
      ),
      p(
        "Discounted benefits do not cover the investment.",
        "Lợi ích sau chiết khấu không đủ bù vốn đầu tư.",
      ),
    ),
  },
  {
    key: "leverage-claims",
    module: "corporate-finance-financing-structure",
    lesson: "textbook-leverage-v1",
    title: p(
      "Trace the same operating outcome through debt and equity",
      "Theo dõi cùng một kết quả kinh doanh qua nợ và vốn chủ",
    ),
    opening: p(
      "Compare two ways to fund identical assets. Explain how fixed interest changes the range of equity outcomes and why an EPS crossover is not a valuation rule.",
      "So hai cách tài trợ cho cùng lượng tài sản. Giải thích lãi vay cố định làm biên độ kết quả của cổ đông thay đổi ra sao và vì sao điểm giao EPS không phải quy tắc định giá.",
    ),
    theory: [
      s(
        p(
          "Fixed claims and residual claims",
          "Quyền nhận khoản cố định và quyền nhận phần còn lại",
        ),
        p(
          "Operating income starts from the assets, not from how they were financed. Debt interest reduces earnings left for equity and gives creditors a prior contractual claim. With fewer shares after replacing some equity with debt, earnings per share can respond more strongly in either direction. This is financial leverage, distinct from operating leverage caused by fixed production costs.",
          "Lợi nhuận hoạt động bắt đầu từ tài sản, không bắt đầu từ cách tài trợ. Lãi vay làm giảm lợi nhuận còn lại cho cổ đông; chủ nợ có quyền theo hợp đồng được thanh toán trước. Khi thay một phần vốn chủ bằng nợ, số cổ phần ít hơn nên lợi nhuận trên mỗi cổ phần có thể tăng hoặc giảm mạnh hơn. Đây là đòn bẩy tài chính, khác với đòn bẩy hoạt động do chi phí sản xuất cố định.",
        ),
      ),
      s(
        p(
          "EPS crossover is not firm value",
          "Điểm giao EPS không phải giá trị doanh nghiệp",
        ),
        p(
          "An EBIT–EPS comparison holds operating outcomes fixed and solves for the EBIT at which two financing plans give the same EPS. It does not value financial distress, refinancing exposure, restrictions or taxes unless they are explicitly modeled. A firm can report positive EPS and still lack cash to repay debt principal at maturity.",
          "Phân tích EBIT–EPS giữ nguyên kết quả hoạt động rồi tìm mức EBIT tại đó hai phương án cho cùng EPS. Phép tính không đo chi phí kiệt quệ tài chính, rủi ro đảo nợ, ràng buộc hợp đồng hay thuế nếu không đưa các yếu tố đó vào. Doanh nghiệp có EPS dương vẫn có thể thiếu tiền trả nợ gốc khi đến hạn.",
        ),
      ),
    ],
    figure: {
      kind: "matrix",
      title: p(
        "Same EBIT, different residual earnings",
        "Cùng EBIT nhưng lợi nhuận còn lại khác nhau",
      ),
      caption: p(
        "Illustrative figures: EBIT in million VND; EPS in thousand VND. No tax, no preferred shares.",
        "Số liệu giả định: EBIT tính theo triệu đồng, EPS tính theo nghìn đồng. Không tính thuế và cổ phần ưu đãi.",
      ),
      corner: v("EBIT"),
      columns: [
        p("10,000 shares, no debt", "10.000 cổ phần, không nợ"),
        p(
          "5,000 shares, interest 30 million",
          "5.000 cổ phần, lãi vay 30 triệu",
        ),
      ],
      rows: [
        { label: v("40"), cells: [v("4"), v("2")] },
        { label: v("60"), cells: [v("6"), v("6")], tone: "result" },
        { label: v("100"), cells: [v("10"), v("14")] },
      ],
    },
    worked: p(
      "Let EBIT be x million VND. EPS is x/10 in plan A and (x − 30)/5 in plan B, in thousand VND. Equating them gives x = 60. At EBIT of 100, B has higher EPS. At 40, A has higher EPS. Neither comparison alone answers which funding plan has higher market value.",
      "Gọi EBIT là x triệu đồng. EPS theo nghìn đồng là x/10 ở A và (x − 30)/5 ở B. Cho hai vế bằng nhau được x = 60. EBIT bằng 100 thì B có EPS cao hơn; EBIT bằng 40 thì A cao hơn. Chưa thể dựa vào đó để kết luận phương án nào có giá trị thị trường cao hơn.",
    ),
    task: p(
      "If annual interest rises to 40 million before a refinancing, find the new crossover. At EBIT of 50, can you infer that the firm has enough cash to repay debt at maturity?",
      "Nếu lãi vay năm tăng lên 40 triệu trước khi tái cấp vốn, hãy tìm điểm giao mới. Khi EBIT là 50 triệu, có thể suy ra doanh nghiệp đủ tiền trả nợ gốc lúc đáo hạn không?",
    ),
    solution: p(
      "x/10 = (x − 40)/5 gives x = 80 million. No: EBIT is a profit measure and does not give the cash balance, debt principal or maturity schedule.",
      "Giải x/10 = (x − 40)/5 được x = 80 triệu đồng. Không: EBIT là chỉ tiêu lợi nhuận, không cho biết số dư tiền, nợ gốc phải trả hay lịch đáo hạn.",
    ),
    sources: [
      ross(
        16,
        p(
          "financial leverage and capital structure",
          "Đòn bẩy tài chính và cơ cấu vốn",
        ),
      ),
      open(
        "OpenStax §17.4: capital structure choices",
        "OpenStax §17.4: Lựa chọn cơ cấu vốn",
        "17-4-capital-structure-choices",
      ),
    ],
    check: choice(
      p(
        "What creates financial leverage in a simple EBIT–EPS comparison?",
        "Yếu tố nào tạo đòn bẩy tài chính trong phép so EBIT–EPS đơn giản?",
      ),
      2,
      p("A fixed warehouse rent", "Tiền thuê kho cố định"),
      p("A higher selling price", "Giá bán tăng"),
      p("Contractual debt interest", "Lãi vay phải trả theo hợp đồng"),
    ),
    applied: multi(
      p(
        "A debt plan gives higher EPS under the base case. What should be checked before adopting it?",
        "Phương án dùng nợ cho EPS cao hơn ở kịch bản cơ sở. Trước khi chọn, cần kiểm tra gì?",
      ),
      [0, 3],
      p(
        "Debt maturities against cash available on those dates.",
        "Lịch đáo hạn so với tiền sẵn có đúng các ngày đó.",
      ),
      p("Only the number of shares retired.", "Chỉ số cổ phiếu giảm đi."),
      p(
        "Assume higher EPS guarantees higher firm value.",
        "Giả định EPS cao hơn bảo đảm giá trị doanh nghiệp cao hơn.",
      ),
      p(
        "Equity outcomes when EBIT falls below plan.",
        "Kết quả của cổ đông khi EBIT thấp hơn kế hoạch.",
      ),
    ),
  },
  {
    key: "liquidity-timing",
    module: "corporate-finance-liquidity",
    lesson: "textbook-budget-v1",
    title: p(
      "Size the cash buffer from the worst funding date",
      "Tính khoản dự phòng theo thời điểm thiếu tiền nhiều nhất",
    ),
    opening: p(
      "Convert billed revenue into timed collections, then use a minimum cash balance to size the funding gap. Check how disclosed receivables differ from a collection schedule.",
      "Chuyển doanh thu đã lập hóa đơn thành lịch thu tiền, rồi tính mức thiếu theo số dư tiền tối thiểu. Phân biệt số dư phải thu trong báo cáo với lịch thu nợ.",
    ),
    theory: [
      s(
        p("A balance is not a schedule", "Số dư không phải lịch thu chi"),
        p(
          "A cash budget begins with available cash, adds expected receipts on their settlement dates, and subtracts payments as they fall due. A year-end balance sheet gives a stock of receivables, not a dated forecast of which customers will pay. For near-term planning, use aging, customer commitments, and conservative assumptions about late receipts.",
          "Ngân sách tiền bắt đầu từ số tiền có thể dùng, cộng các khoản dự kiến thu vào đúng ngày tiền về và trừ các khoản đến hạn chi. Bảng cân đối cuối năm cho biết số dư phải thu chứ không cho biết ngày từng khách sẽ trả. Khi lập kế hoạch ngắn hạn, cần bảng tuổi nợ, cam kết của khách và giả định thận trọng về các khoản trả chậm.",
        ),
      ),
      s(
        p(
          "Peak gap, not total shortfall",
          "Tìm mức thiếu lớn nhất tại một mốc",
        ),
        p(
          "End-of-period cash before financing can be carried forward as a running balance. Compare every date with the minimum acceptable balance. The largest shortfall is the minimum line under the assumptions, not the sum of monthly gaps. Fees, lender draw timing and within-period movements may require a larger buffer.",
          "Có thể chuyển số dư cuối kỳ trước tài trợ sang kỳ sau để tính số dư lũy kế. So từng mốc với mức tiền tối thiểu chấp nhận được. Mức thiếu lớn nhất là hạn mức tối thiểu theo giả định, không phải tổng các khoản thiếu từng tháng. Phí, thời điểm giải ngân và thu chi trong kỳ có thể khiến cần dự phòng nhiều hơn.",
        ),
      ),
    ],
    figure: {
      kind: "matrix",
      title: p(
        "Rolling cash before financing",
        "Số dư tiền lũy kế trước tài trợ",
      ),
      caption: p(
        "Illustrative figures in million VND. Opening cash is 60; required cash floor is 25.",
        "Số liệu giả định theo triệu đồng. Tiền đầu kỳ là 60; số dư tối thiểu là 25.",
      ),
      corner: p("Line", "Khoản mục"),
      columns: [
        p("Week 1", "Tuần 1"),
        p("Week 2", "Tuần 2"),
        p("Week 3", "Tuần 3"),
      ],
      rows: [
        {
          label: p("Collections", "Tiền thu"),
          cells: [v("50"), v("20"), v("100")],
        },
        {
          label: p("Payments", "Tiền chi"),
          cells: [v("75"), v("70"), v("40")],
        },
        {
          label: p("Closing before financing", "Cuối tuần trước tài trợ"),
          cells: [v("35"), v("−15"), v("45")],
          tone: "result",
        },
      ],
    },
    worked: p(
      "The lowest projected balance is −15 in week 2, so a draw of 40 million preserves the 25 million floor. FPT's audited balance sheet separately reports about 14,402 billion VND of short-term receivables at end-2025. That group-wide number includes different types of receivables and is not a timetable or immediately available cash.",
      "Số dư dự tính thấp nhất là −15 triệu ở tuần 2, nên cần rút 40 triệu để giữ tối thiểu 25 triệu. Cuối năm 2025, FPT báo cáo khoảng 14.402 tỷ đồng phải thu ngắn hạn trên bảng cân đối hợp nhất đã kiểm toán. Số liệu toàn tập đoàn gồm nhiều loại phải thu, không phải lịch thu nợ hay số tiền dùng được ngay.",
    ),
    task: p(
      "Move the 20 million collection in week 2 to week 3, with everything else unchanged. Size the new line. Does the final pre-financing cash move?",
      "Chuyển khoản thu 20 triệu ở tuần 2 sang tuần 3, giữ nguyên các khoản khác. Tính hạn mức mới. Tiền cuối tuần 3 trước tài trợ có thay đổi không?",
    ),
    solution: p(
      "Week 2 ends at −35, so the line grows to 60. The final pre-financing cash remains 45 because both the amount collected and the total payments over the three weeks are unchanged.",
      "Tuần 2 kết thúc ở −35 triệu nên hạn mức tăng lên 60 triệu. Số dư cuối tuần 3 trước tài trợ vẫn là 45 triệu vì tổng thu và tổng chi của cả ba tuần không đổi.",
    ),
    sources: [
      ross(
        18,
        p("short-term finance and planning", "Tài chính và kế hoạch ngắn hạn"),
      ),
      source(
        p("OpenStax §19.1: working capital", "OpenStax §19.1: Vốn lưu động"),
        "https://openstax.org/books/principles-finance/pages/19-1-what-is-working-capital",
      ),
      source(
        p(
          "FPT FY2025 consolidated balance sheet",
          "FPT: Bảng cân đối kế toán hợp nhất 2025",
        ),
        fptFiling + "#page=165",
      ),
    ],
    check: choice(
      p(
        "The lowest pre-financing cash balance is −12 million VND and the floor is 18 million. How large is the funding gap?",
        "Số dư thấp nhất trước tài trợ là −12 triệu đồng, mức tối thiểu là 18 triệu. Cần bù bao nhiêu?",
      ),
      1,
      v("6"),
      p("30 million VND", "30 triệu đồng"),
      v("12"),
    ),
    applied: multi(
      p(
        "A collection is delayed two weeks, but still arrives in the same quarter. What should the treasury analyst do?",
        "Một khoản thu chậm hai tuần nhưng vẫn nhận trong quý. Người lập ngân sách tiền cần làm gì?",
      ),
      [1, 2],
      p("Keep the weekly budget unchanged.", "Giữ nguyên ngân sách tuần."),
      p(
        "Move the receipt to its new expected week.",
        "Dời khoản thu sang tuần dự kiến mới.",
      ),
      p(
        "Recalculate weekly balances and the peak funding need.",
        "Tính lại số dư từng tuần và nhu cầu tài trợ lớn nhất.",
      ),
      p(
        "Treat the invoice as available cash until then.",
        "Coi hóa đơn là tiền có thể dùng trong lúc chờ.",
      ),
    ),
  },
] satisfies readonly Clinic[];
