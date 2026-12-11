import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { corporateFinanceFoundationsId } from "./foundations";

const format = (number: number) => String(number).replace("-", "−");
const n = (value: number) => p(format(value), format(value));
const statement = (en: string, vi: string, value: number) =>
  p(`${en} ${format(value)}`, `${vi} ${format(value)}`);
const amounts = (en: string, vi: string) =>
  p(`${en} Amounts are in millions of VND.`, `${vi} Đơn vị: triệu đồng.`);
const data = [
  [60, 14, 8, 21, 5],
  [72, 16, 9, 25, 6],
  [85, 17, 12, 28, 7],
  [96, 20, 13, 33, 8],
  [110, 23, 15, 37, 9],
] as const;
const working = [
  [11, 7, 3],
  [12, 8, 5],
  [16, 9, 4],
  [19, 6, 8],
  [20, 11, 7],
] as const;

const invest = p("Investment", "Đầu tư");
const funding = p("Financing", "Tài trợ");
const payout = p("Payout", "Phân phối lợi nhuận");
const shortRun = p(
  "Operating working-capital management",
  "Quản trị vốn lưu động hoạt động",
);
const optionTypes: readonly Text[] = [invest, funding, payout, shortRun];
const actions = [
  [
    p(
      "Choose whether to install a new machine",
      "Xét có nên lắp máy mới hay không",
    ),
    invest,
  ],
  [
    p(
      "Choose a term loan rather than issuing shares",
      "Chọn vay có kỳ hạn thay cho phát hành cổ phần",
    ),
    funding,
  ],
  [
    p(
      "Decide whether to buy back shares with surplus cash",
      "Quyết định có dùng tiền dư mua lại cổ phần không",
    ),
    payout,
  ],
  [
    p(
      "Set credit terms to shorten the time between sales and collections",
      "Đặt điều khoản bán chịu để rút ngắn thời gian từ lúc bán đến lúc thu tiền",
    ),
    shortRun,
  ],
  [
    p(
      "Compare two factory sites before committing to either",
      "So hai địa điểm đặt xưởng trước khi chọn một",
    ),
    invest,
  ],
] as const;
const match: Pair[] = [
  [
    invest,
    p(
      "Commit funds to assets or activities that can generate future benefits",
      "Bỏ vốn vào tài sản hoặc hoạt động có thể tạo lợi ích sau này",
    ),
  ],
  [
    funding,
    p(
      "Determine who provides funds and on what terms",
      "Chọn ai cấp vốn và với điều kiện nào",
    ),
  ],
  [
    payout,
    p(
      "Determine how much cash to distribute to shareholders",
      "Quyết định số tiền phân phối cho cổ đông",
    ),
  ],
  [
    p("Reported operating cash flow", "Dòng tiền kinh doanh trên báo cáo"),
    p(
      "Measures operating receipts and payments under the stated reporting convention",
      "Đo các khoản thu chi thuộc kinh doanh theo quy ước báo cáo đã nêu",
    ),
  ],
  [
    p("Operating working capital", "Vốn lưu động hoạt động"),
    p(
      "Trade receivables and stock less trade payables in this unit",
      "Trong bài bằng phải thu khách hàng cộng tồn kho trừ phải trả nhà cung cấp",
    ),
  ],
  [
    p("EBIT", "EBIT"),
    p(
      "Profit before financing interest and tax",
      "Lợi nhuận trước lãi vay và thuế",
    ),
  ],
];
const diagnose: Pair[] = [
  [
    p(
      "A manager calls every borrowed đồng new operating cash",
      "Quản lý coi toàn bộ tiền vay là tiền tạo ra từ kinh doanh",
    ),
    p(
      "Move loan receipts to the financing schedule and keep them out of FCFF",
      "Đưa tiền vay vào bảng tài trợ, không tính vào FCFF",
    ),
  ],
  [
    p(
      "A model subtracts the closing inventory balance instead of measuring movements",
      "Mô hình trừ toàn bộ tồn kho cuối kỳ thay vì tính phần biến động",
    ),
    p(
      "Compare closing and opening balances and subtract only the incremental investment",
      "Lấy cuối kỳ trừ đầu kỳ rồi chỉ trừ phần vốn đầu tư tăng thêm",
    ),
  ],
  [
    p(
      "Reported operating cash deducts interest and is used as the pre-financing measure",
      "Dùng dòng tiền kinh doanh đã trừ lãi vay làm dòng tiền trước tài trợ",
    ),
    p(
      "Reconcile interest and the tax basis before comparing with EBIT-based free cash",
      "Điều chỉnh lãi vay và thống nhất cơ sở tính thuế trước khi so với dòng tiền tính từ EBIT",
    ),
  ],
  [
    p(
      "Cash rose because supplier payments were postponed just before close",
      "Tiền tăng vì hoãn trả nhà cung cấp ngay trước ngày chốt",
    ),
    p(
      "Check whether that release of working capital reverses next period",
      "Kiểm tra tiền giải phóng từ vốn lưu động có phải chi lại kỳ tới không",
    ),
  ],
  [
    p(
      "Payouts to owners are greater than current free cash, yet no financing source is shown",
      "Chi cho cổ đông vượt dòng tiền tự do nhưng không thấy nguồn tài trợ",
    ),
    p(
      "Trace beginning cash and net funding before claiming the payout is sustainable",
      "Đối chiếu tiền đầu kỳ và nguồn tài trợ ròng trước khi kết luận có thể duy trì chi trả",
    ),
  ],
  [
    p(
      "Interest-bearing short-term borrowing is netted with stock and customer accounts",
      "Nợ vay ngắn hạn có lãi được bù trừ chung với hàng tồn và phải thu",
    ),
    p(
      "Remove interest-bearing debt from operating working capital and classify it as financing",
      "Loại nợ vay có lãi khỏi vốn lưu động hoạt động rồi xếp vào tài trợ",
    ),
  ],
];

const easy = [
  {
    key: "decisions",
    cases: actions.map(([action, valid]) =>
      one(
        p(
          `${action[0]}. What type of decision is this?`,
          `${action[1]}. Đây là loại quyết định nào?`,
        ),
        valid,
        ...optionTypes.filter((item) => item !== valid),
      ),
    ),
  },
  {
    key: "income",
    cases: data.map(([ebit, taxes, dep]) =>
      one(
        amounts(
          `EBIT is ${ebit}, already net of depreciation of ${dep}. Hypothetical operating tax is ${taxes}. What is after-tax operating profit?`,
          `EBIT ${ebit}, đã trừ khấu hao ${dep}. Thuế giả định trên hoạt động ${taxes}. Lợi nhuận hoạt động sau thuế là bao nhiêu?`,
        ),
        n(ebit - taxes),
        n(ebit + taxes),
        n(ebit - dep),
        n(ebit - taxes + dep),
      ),
    ),
  },
  {
    key: "capital",
    cases: working.map(([ar, stock, ap]) =>
      one(
        amounts(
          `Closing trade receivables are ${ar}, inventory ${stock}, and supplier payables ${ap}. What is closing operating working capital?`,
          `Phải thu cuối kỳ ${ar}, tồn kho ${stock}, phải trả nhà cung cấp ${ap}. Vốn lưu động hoạt động cuối kỳ bằng bao nhiêu?`,
        ),
        n(ar + stock - ap),
        n(ar + stock + ap),
        n(ar - stock + ap),
        n(ar + stock),
      ),
    ),
  },
  {
    key: "classify",
    cases: [
      one(
        p(
          "Which item does this unit exclude from operating working capital?",
          "Khoản nào không tính vào vốn lưu động hoạt động trong bài?",
        ),
        p("Interest-bearing bank debt", "Nợ vay ngân hàng có lãi"),
        p("Trade payables", "Phải trả nhà cung cấp"),
        p("Stock held for sale", "Hàng giữ để bán"),
        p("Trade receivables", "Phải thu khách hàng"),
      ),
      one(
        p(
          "Who can receive cash under an FCFF valuation?",
          "FCFF dùng để định giá dòng tiền dành cho ai?",
        ),
        p("Debt and equity investors together", "Cả bên cho vay và cổ đông"),
        p("Only ordinary shareholders", "Chỉ cổ đông phổ thông"),
        p("Only suppliers", "Chỉ nhà cung cấp"),
        p("Only lenders", "Chỉ bên cho vay"),
      ),
      one(
        p(
          "What does a negative net cash payment to lenders mean?",
          "Tiền chi ròng cho bên cho vay mang dấu âm nghĩa là gì?",
        ),
        p(
          "They supplied more than they received",
          "Họ cấp tiền nhiều hơn số nhận lại",
        ),
        p(
          "The firm paid no interest by definition",
          "Theo định nghĩa, cơ sở không trả lãi",
        ),
        p("Reported sales are negative", "Doanh thu đã ghi âm"),
        p("Equipment spending is always zero", "Chi cho máy móc luôn bằng 0"),
      ),
      one(
        p(
          "Which near-term measure alone does not establish that a project creates value?",
          "Chỉ tiêu ngắn hạn nào nếu dùng riêng thì không chứng minh dự án tạo giá trị?",
        ),
        p("This year's accounting profit", "Lợi nhuận kế toán năm nay"),
        p(
          "The full timing and risk of all future cash flows taken together",
          "Thời điểm và rủi ro của toàn bộ dòng tiền tương lai được xét cùng nhau",
        ),
        p(
          "Net present value under defensible assumptions",
          "Giá trị hiện tại ròng theo giả định có căn cứ",
        ),
        p(
          "Risk-adjusted present value net of required investment",
          "Giá trị hiện tại đã xét rủi ro, sau khi trừ vốn đầu tư cần thiết",
        ),
      ),
      one(
        p(
          "Under this unit's reported cash-flow convention, where is interest paid shown?",
          "Theo quy ước báo cáo lưu chuyển tiền tệ của bài, lãi vay đã trả nằm ở đâu?",
        ),
        p("Operating cash flow", "Dòng tiền kinh doanh"),
        p("Dividend payout", "Chi trả cổ tức"),
        p("Equipment spending", "Chi mua máy móc"),
        p("No cash flow of any kind", "Không thuộc dòng tiền nào"),
      ),
    ],
  },
];

const medium = [
  {
    key: "operating-change",
    cases: working.map(([ar, stock, ap]) =>
      both(
        amounts(
          `Receivables rise ${ar}, inventory falls ${stock}, and supplier payables rise ${ap}. No other operating account changes. Which two statements are true?`,
          `Phải thu tăng ${ar}, tồn kho giảm ${stock}, phải trả nhà cung cấp tăng ${ap}. Tài khoản hoạt động khác không đổi. Hai nhận định nào đúng?`,
        ),
        statement(
          "Closing minus opening operating working capital is",
          "Vốn lưu động hoạt động cuối kỳ trừ đầu kỳ bằng",
          ar - stock - ap,
        ),
        p(
          "Increasing supplier payables partly offsets the cash locked in receivables",
          "Phải trả nhà cung cấp tăng bù một phần tiền nằm trong phải thu",
        ),
        statement(
          "Closing minus opening operating working capital is",
          "Vốn lưu động hoạt động cuối kỳ trừ đầu kỳ bằng",
          ar + stock + ap,
        ),
        p(
          "The change uses more cash because inventory falls",
          "Tồn kho giảm làm tăng số tiền bị giữ trong vốn lưu động",
        ),
      ),
    ),
  },
  {
    key: "cash-before-capex",
    cases: data.map(([ebit, taxes, dep, , interest]) =>
      both(
        amounts(
          `EBIT ${ebit} includes depreciation ${dep}; cash tax equals operating tax at ${taxes}; interest paid and expensed is ${interest}. Operating working capital is unchanged. Which two results are correct?`,
          `EBIT ${ebit} đã trừ khấu hao ${dep}; thuế thực nộp bằng thuế hoạt động ${taxes}; lãi vay đã trả và đã ghi chi phí ${interest}. Vốn lưu động hoạt động không đổi. Hai kết quả nào đúng?`,
        ),
        statement(
          "Net income is",
          "Lợi nhuận sau thuế là",
          ebit - taxes - interest,
        ),
        statement(
          "Operating cash before financing and reinvestment is",
          "Dòng tiền hoạt động trước tài trợ và tái đầu tư là",
          ebit - taxes + dep,
        ),
        statement("Net income is", "Lợi nhuận sau thuế là", ebit - taxes + dep),
        statement(
          "Cash before financing and reinvestment is",
          "Dòng tiền trước tài trợ và tái đầu tư là",
          ebit - taxes - interest,
        ),
      ),
    ),
  },
  {
    key: "lenders",
    cases: data.map(([loan, repaid, , , interest]) =>
      both(
        amounts(
          `Lenders provide ${loan}, principal repaid is ${repaid}, and interest paid is ${interest}. Use a positive sign for cash paid to lenders. Which two statements are correct?`,
          `Nhận tiền vay ${loan}, trả gốc ${repaid} và trả lãi ${interest}. Quy ước tiền chi cho bên cho vay mang dấu dương. Hai nhận định nào đúng?`,
        ),
        statement(
          "Net cash paid to lenders is",
          "Tiền chi ròng cho bên cho vay bằng",
          repaid + interest - loan,
        ),
        p("Lenders supplied cash net", "Bên cho vay cấp tiền ròng"),
        statement(
          "Net cash paid to lenders is",
          "Tiền chi ròng cho bên cho vay bằng",
          loan - repaid - interest,
        ),
        p(
          "Principal repaid is an operating expense that reduces EBIT",
          "Trả nợ gốc là chi phí kinh doanh làm giảm EBIT",
        ),
      ),
    ),
  },
  {
    key: "checks",
    cases: [
      both(
        p(
          "A customer pays later, with revenue unchanged and no other changes. Which two results are true before that payment arrives?",
          "Khách trả muộn hơn, doanh thu và các khoản khác không đổi. Trước khi thu tiền, hai nhận định nào đúng?",
        ),
        p("Receivables are higher", "Phải thu cao hơn"),
        p("Cash collected is lower", "Tiền thực thu thấp hơn"),
        p("Revenue must be lower", "Doanh thu chắc chắn thấp hơn"),
        p("Loan principal must be higher", "Nợ gốc chắc chắn cao hơn"),
      ),
      both(
        p(
          "Which two represent cash paid to owners in a net payout bridge?",
          "Hai khoản nào là tiền chi cho cổ đông khi tính chi trả ròng?",
        ),
        p("Cash dividend paid", "Cổ tức tiền mặt đã trả"),
        p("Cash share repurchase", "Chi tiền mua lại cổ phần"),
        p("Loan interest paid", "Lãi vay đã trả"),
        p("Cash purchases of equipment", "Tiền chi mua máy"),
      ),
      both(
        p(
          "Which two requirements help make a value-creating decision rather than maximizing one year's profit?",
          "Hai việc nào giúp chọn phương án tạo giá trị thay vì chỉ tối đa lợi nhuận một năm?",
        ),
        p(
          "Check when future cash arrives",
          "Kiểm tra tiền tương lai về lúc nào",
        ),
        p("Consider risk in the comparison", "Xét rủi ro khi so sánh"),
        p(
          "Ignore later investment requirements",
          "Bỏ qua nhu cầu đầu tư sau này",
        ),
        p(
          "Replace evidence with the manager's bonus target",
          "Dùng mục tiêu thưởng của quản lý thay cho bằng chứng",
        ),
      ),
      both(
        p(
          "Which two figures come from long-lived asset reinvestment in a net equipment cash schedule?",
          "Hai khoản nào thuộc bảng tiền đầu tư ròng vào máy móc sử dụng lâu dài?",
        ),
        p("Cash spent to acquire equipment", "Tiền chi mua máy"),
        p(
          "Actual cash proceeds from prior equipment sold",
          "Tiền thực thu bán máy cũ",
        ),
        p("Cash raised from new shares", "Tiền thu phát hành cổ phần mới"),
        p("Principal repaid", "Nợ gốc đã trả"),
      ),
      both(
        p(
          "Which two items help trace differences between report-based operating cash and a valuation measure?",
          "Hai khoản nào cần xem khi đối chiếu dòng tiền kinh doanh trên báo cáo với dòng tiền dùng để định giá?",
        ),
        p("Interest classification", "Cách phân loại lãi vay"),
        p(
          "Actual versus operating tax assumptions",
          "Thuế thực tế so với giả định thuế hoạt động",
        ),
        p(
          "The alphabetical order of accounts",
          "Thứ tự tên tài khoản theo bảng chữ cái",
        ),
        p(
          "Whether the line item is printed in bold",
          "Khoản mục có in đậm hay không",
        ),
      ),
    ],
  },
];

const hard = [
  {
    key: "fcff",
    cases: data.map(([ebit, tax, dep, capex, growth]) =>
      both(
        amounts(
          `EBIT ${ebit}, hypothetical operating tax ${tax}, depreciation ${dep}, equipment cash spend ${capex}, and an increase in operating working capital of ${growth}. Which two statements are correct?`,
          `EBIT ${ebit}, thuế giả định trên hoạt động ${tax}, khấu hao ${dep}, chi tiền cho thiết bị ${capex}, vốn lưu động hoạt động tăng ${growth}. Hai nhận định nào đúng?`,
        ),
        statement("FCFF is", "FCFF bằng", ebit - tax + dep - capex - growth),
        p(
          "The rise in operating working capital absorbs cash",
          "Vốn lưu động hoạt động tăng làm giảm dòng tiền",
        ),
        statement("FCFF is", "FCFF bằng", ebit - tax + dep - capex + growth),
        p(
          "Loan borrowing should be added to this measure",
          "Phải cộng tiền vay vào chỉ tiêu này",
        ),
      ),
    ),
  },
  {
    key: "reconcile-tax",
    cases: data.map(([reportedCfo, equipment, interestPaid, , taxExcess]) =>
      both(
        amounts(
          `Reported operating cash is ${reportedCfo} after ${interestPaid} cash interest. Cash tax paid exceeds hypothetical operating tax by ${taxExcess}. Equipment cash spend is ${equipment}; no further differences. Which two statements match this bridge?`,
          `Dòng tiền kinh doanh báo cáo ${reportedCfo} đã trừ lãi vay thực trả ${interestPaid}. Thuế thực nộp cao hơn thuế hoạt động giả định ${taxExcess}. Chi tiền cho thiết bị ${equipment}, không có chênh lệch khác. Hai nhận định nào đúng?`,
        ),
        statement(
          "FCFF is",
          "FCFF bằng",
          reportedCfo - equipment + interestPaid + taxExcess,
        ),
        p(
          "Both cash interest and excess cash tax must be added back",
          "Cộng lại cả lãi vay đã trả và phần thuế thực nộp cao hơn",
        ),
        statement(
          "FCFF is",
          "FCFF bằng",
          reportedCfo - equipment + interestPaid - taxExcess,
        ),
        p(
          "Equipment spending is added rather than deducted",
          "Chi thiết bị cần cộng thay vì trừ",
        ),
      ),
    ),
  },
  {
    key: "funding-and-payout",
    cases: data.map(([newDebt, principal, interest, payoutValue, shares]) =>
      both(
        amounts(
          `New debt ${newDebt}, principal repaid ${principal}, interest paid ${interest}, dividends paid ${payoutValue}, and shares issued for cash ${shares}. No buybacks. Which two net investor cash results are correct?`,
          `Tiền vay mới ${newDebt}, trả gốc ${principal}, trả lãi ${interest}, trả cổ tức ${payoutValue}, phát hành cổ phần thu tiền ${shares}. Không mua lại cổ phần. Chọn hai số tiền chi ròng đúng.`,
        ),
        statement(
          "Cash paid net to lenders is",
          "Tiền chi ròng cho bên cho vay bằng",
          principal + interest - newDebt,
        ),
        statement(
          "Cash paid net to shareholders is",
          "Tiền chi ròng cho cổ đông bằng",
          payoutValue - shares,
        ),
        statement(
          "Cash paid net to lenders is",
          "Tiền chi ròng cho bên cho vay bằng",
          newDebt - principal - interest,
        ),
        statement(
          "Cash paid net to shareholders is",
          "Tiền chi ròng cho cổ đông bằng",
          payoutValue + shares,
        ),
      ),
    ),
  },
  {
    key: "sensitivity",
    cases: working.map(([base, ar, payables]) =>
      both(
        amounts(
          `Base FCFF is ${base}. Holding EBIT and everything else fixed, receivables end ${ar} higher and supplier payables ${payables} higher than the base. What two conclusions follow?`,
          `FCFF ban đầu ${base}. Giữ nguyên EBIT và các yếu tố khác; phải thu cuối kỳ cao hơn ${ar}, phải trả nhà cung cấp cao hơn ${payables} so với ban đầu. Hai kết luận nào đúng?`,
        ),
        statement("Revised FCFF is", "FCFF mới bằng", base - ar + payables),
        statement(
          "Additional investment in operating working capital is",
          "Vốn lưu động hoạt động tăng thêm",
          ar - payables,
        ),
        statement("Revised FCFF is", "FCFF mới bằng", base - ar - payables),
        p(
          "An increase in payables uses cash on its own",
          "Riêng phải trả tăng làm giảm tiền",
        ),
      ),
    ),
  },
];

export const corporateFinanceFoundationsPool = () =>
  analyticsPool(corporateFinanceFoundationsId, {
    easy,
    medium,
    hard,
    match,
    diagnose,
  });
export const corporateFinanceFoundationsReview = () =>
  composeAssessment(
    `${corporateFinanceFoundationsId}-review`,
    [corporateFinanceFoundationsPool()],
    "SECTION_REVIEW",
  );
