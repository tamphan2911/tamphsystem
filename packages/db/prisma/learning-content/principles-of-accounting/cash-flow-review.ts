import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { cashFlowId } from "./cash-flow";

const operating = p("Operating cash flow", "Dòng tiền kinh doanh");
const investing = p("Investing cash flow", "Dòng tiền đầu tư");
const financing = p("Financing cash flow", "Dòng tiền tài chính");
const noncash = p(
  "Noncash transaction, disclose separately",
  "Nghiệp vụ không dùng tiền, trình bày riêng",
);
const current = p("Current ratio", "Hệ số thanh toán hiện hành");
const quick = p("Quick ratio", "Hệ số thanh toán nhanh");
const margin = p("Gross margin", "Tỷ suất lợi nhuận gộp");
const cash = p("Cash", "Tiền");
const num = (n: number) => p(String(n), String(n).replace(".", ","));
const line = (en: string, vi: string, n: number) =>
  p(`${en} ${num(n)[0]}`, `${vi} ${num(n)[1]}`);
const amount = (en: string, vi: string) =>
  p(`${en} Amounts are in millions of VND.`, `${vi} Đơn vị: triệu đồng.`);
const category = [operating, investing, financing, noncash];
const match: Pair[] = [
  [
    operating,
    p(
      "Includes collections from ordinary customers",
      "Gồm tiền thu từ khách hàng trong hoạt động thường xuyên",
    ),
  ],
  [
    investing,
    p(
      "Includes proceeds from selling equipment for cash",
      "Gồm tiền thu khi bán máy móc",
    ),
  ],
  [
    financing,
    p(
      "Includes cash proceeds of a new bank loan",
      "Gồm tiền thực nhận từ khoản vay mới",
    ),
  ],
  [
    current,
    p(
      "Current assets divided by current liabilities",
      "Tài sản ngắn hạn chia nợ ngắn hạn",
    ),
  ],
  [
    quick,
    p(
      "Cash plus net trade receivables divided by current liabilities in this unit",
      "Trong bài, lấy Tiền cộng Phải thu thuần rồi chia nợ ngắn hạn",
    ),
  ],
  [
    margin,
    p(
      "Gross profit divided by positive net sales",
      "Lợi nhuận gộp chia doanh thu thuần dương",
    ),
  ],
];
const diagnose: Pair[] = [
  [
    p(
      "A disposal gain is shown as a second cash receipt in Operations",
      "Lãi thanh lý bị ghi như khoản thu tiền thứ hai ở dòng tiền kinh doanh",
    ),
    p(
      "Remove the gain from the indirect reconciliation and show only actual disposal proceeds in Investing",
      "Loại lãi khi đối chiếu gián tiếp và chỉ trình bày tiền thực thu bán máy ở đầu tư",
    ),
  ],
  [
    p(
      "A seller-financed equipment purchase with no cash appears in two cash categories",
      "Mua máy bằng giấy nhận nợ với bên bán nhưng lại ghi vào hai nhóm dòng tiền dù không có tiền",
    ),
    p(
      "Exclude both fictitious flows and disclose the transaction separately",
      "Loại hai dòng tiền không có thật và trình bày riêng nghiệp vụ",
    ),
  ],
  [
    p(
      "A principal repayment was treated as wages paid",
      "Trả gốc vay bị ghi như tiền lương đã trả",
    ),
    p(
      "Place the actual cash outflow in Financing, not Operations",
      "Đưa khoản thực chi vào tài chính, không phải kinh doanh",
    ),
  ],
  [
    p(
      "The indirect calculation adds the increase in ordinary trade receivables from credit sales",
      "Bảng gián tiếp cộng phần phải thu khách hàng tăng do bán chịu",
    ),
    p(
      "Subtract the increase when there are no write-offs or other special movements",
      "Trừ phần tăng khi không có xóa nợ hay biến động đặc biệt khác",
    ),
  ],
  [
    p(
      "A liquidity ratio rose largely because stock piled up",
      "Hệ số hiện hành tăng chủ yếu vì tồn nhiều hàng",
    ),
    p(
      "Compare the quick ratio and examine how rapidly the goods can be sold",
      "So thêm hệ số nhanh và xem hàng có thể bán nhanh thế nào",
    ),
  ],
  [
    p(
      "Both methods show the same ending cash but different operating totals",
      "Hai phương pháp ra cùng tiền cuối kỳ nhưng tổng dòng tiền kinh doanh khác nhau",
    ),
    p(
      "Trace classification and operating adjustments rather than relying on the end total",
      "Rà soát phân loại và điều chỉnh kinh doanh, không chỉ dựa vào việc khớp tiền cuối kỳ",
    ),
  ],
];
const transactions = [
  [
    p(
      "Collect an existing trade receivable in cash",
      "Thu tiền khoản phải thu khách hàng đã ghi sổ",
    ),
    operating,
  ],
  [
    p(
      "Pay cash for wages earned this month",
      "Trả bằng tiền khoản lương phát sinh tháng này",
    ),
    operating,
  ],
  [
    p("Buy equipment and pay the supplier in cash", "Chi tiền mua máy móc"),
    investing,
  ],
  [p("Sell used equipment for cash", "Bán máy cũ thu tiền"), investing],
  [
    p(
      "Receive cash from issuing ordinary shares",
      "Thu tiền phát hành cổ phần phổ thông",
    ),
    financing,
  ],
  [
    p(
      "Repay loan principal from the bank account",
      "Dùng tiền ngân hàng trả nợ gốc",
    ),
    financing,
  ],
  [
    p(
      "Receive a machine by signing a note with its seller; no cash is exchanged",
      "Nhận máy bằng cách ký nhận nợ với bên bán, không trao đổi tiền",
    ),
    noncash,
  ],
  [
    p(
      "Convert a loan into shares with no cash exchanged",
      "Chuyển khoản vay thành cổ phần, không trao đổi tiền",
    ),
    noncash,
  ],
  [
    p(
      "Pay suppliers for inventory bought on account",
      "Chi tiền trả nhà cung cấp hàng hóa đã mua chịu",
    ),
    operating,
  ],
  [
    p(
      "Pay the previously declared cash dividend",
      "Chi tiền trả cổ tức đã công bố",
    ),
    financing,
  ],
] as const;
const values = [
  [120, 12, 7, 5],
  [160, 14, 8, 6],
  [180, 18, 10, 3],
  [200, 16, 9, 4],
  [150, 10, 6, 2],
] as const;
const ratios = [
  [48, 32, 40, 40],
  [36, 24, 30, 30],
  [60, 20, 40, 40],
  [32, 16, 24, 24],
  [30, 15, 15, 15],
] as const;

const easy = [
  {
    key: "category",
    cases: transactions.map(([q, correct]) =>
      one(
        p(
          `${q[0]}. Where does it belong?`,
          `${q[1]}. Khoản này thuộc nhóm nào?`,
        ),
        correct,
        ...category.filter((option) => option !== correct),
      ),
    ),
  },
  {
    key: "ratio",
    cases: [
      one(
        p(
          "Which measure uses current assets and short-term obligations?",
          "Chỉ tiêu nào dùng tài sản ngắn hạn và nợ ngắn hạn?",
        ),
        current,
        margin,
        operating,
        cash,
      ),
      one(
        p(
          "Which liquidity measure in this unit excludes inventory from the numerator?",
          "Hệ số thanh khoản nào của bài không đưa hàng tồn vào tử số?",
        ),
        quick,
        current,
        margin,
        cash,
      ),
      one(
        p(
          "Which measure divides gross profit by net sales?",
          "Chỉ tiêu nào lấy lợi nhuận gộp chia doanh thu thuần?",
        ),
        margin,
        current,
        quick,
        investing,
      ),
      one(
        p(
          "Which operating presentation lists cash received and paid by class?",
          "Cách trình bày nào nêu các nhóm tiền thực thu và thực chi của hoạt động kinh doanh?",
        ),
        p("Direct method", "Trực tiếp"),
        p("Indirect method", "Gián tiếp"),
        p("Gross margin calculation", "Tính tỷ suất gộp"),
        p("Bank-side reconciliation", "Đối chiếu phía sao kê"),
      ),
      one(
        p(
          "Which presentation starts from net income in the unit?",
          "Trong bài, cách trình bày nào bắt đầu từ lợi nhuận trong kỳ?",
        ),
        p("Indirect method", "Gián tiếp"),
        p("Direct method", "Trực tiếp"),
        p("Inventory count", "Kiểm kê hàng"),
        p("Current ratio", "Hệ số hiện hành"),
      ),
    ],
  },
  {
    key: "reconcile-cash",
    cases: values.map(([start, operatingNet, investingOut, financingNet]) =>
      one(
        amount(
          `Cash starts at ${start}. Operating cash inflow net is ${operatingNet}, investing cash outflow net is ${investingOut}, and financing cash inflow net is ${financingNet}. What is ending cash?`,
          `Tiền đầu kỳ ${start}. Dòng tiền kinh doanh thuần thu vào ${operatingNet}, đầu tư thuần chi ra ${investingOut}, tài chính thuần thu vào ${financingNet}. Tiền cuối kỳ bằng bao nhiêu?`,
        ),
        num(start + operatingNet - investingOut + financingNet),
        num(start + operatingNet + investingOut + financingNet),
        num(start + operatingNet - investingOut - financingNet),
        num(start - operatingNet - investingOut + financingNet),
      ),
    ),
  },
];

const medium = [
  {
    key: "collection",
    cases: values.map(([sales, growth, , wages]) =>
      both(
        amount(
          `Only credit sales and collections affect receivables. Sales are ${sales}, receivables increase ${growth}, and wages of ${wages} are paid. Which two statements are right?`,
          `Chỉ bán chịu và thu nợ làm thay đổi phải thu. Doanh thu ${sales}, phải thu tăng ${growth} và đã trả lương ${wages}. Hai nhận định nào đúng?`,
        ),
        line(
          "Cash collected from customers is",
          "Tiền thu từ khách là",
          sales - growth,
        ),
        line(
          "Operating payments include wages of",
          "Tiền chi kinh doanh gồm tiền lương",
          wages,
        ),
        line(
          "Cash collected from customers is",
          "Tiền thu từ khách là",
          sales + growth,
        ),
        p(
          "Wages paid are a financing outflow",
          "Tiền lương đã trả thuộc dòng tiền tài chính",
        ),
      ),
    ),
  },
  {
    key: "direct-supplier",
    cases: values.map(([cost, moreStock, morePayables]) =>
      both(
        amount(
          `Cost of sales is ${cost}; inventory rises ${moreStock} and trade payables for inventory rise ${morePayables}. Purchases are on account; no other movements. Which two figures are correct?`,
          `Giá vốn hàng bán ${cost}; tồn kho tăng ${moreStock}; phải trả nhà cung cấp hàng hóa tăng ${morePayables}. Mọi khoản mua đều ghi qua phải trả, không có biến động khác. Hai số liệu nào đúng?`,
        ),
        line("Purchases are", "Trị giá hàng mua là", cost + moreStock),
        line(
          "Supplier cash payments are",
          "Tiền trả nhà cung cấp là",
          cost + moreStock - morePayables,
        ),
        line("Purchases are", "Trị giá hàng mua là", cost - moreStock),
        line(
          "Supplier cash payments are",
          "Tiền trả nhà cung cấp là",
          cost + moreStock + morePayables,
        ),
      ),
    ),
  },
  {
    key: "ratios",
    cases: ratios.map(([money, ar, inventory, debts]) => {
      const quickRatio = (money + ar) / debts;
      const currentRatio = (money + ar + inventory) / debts;
      return both(
        amount(
          `Cash ${money}, net trade receivables ${ar}, inventory ${inventory}, and current liabilities ${debts}. There are no other current assets. Choose the correct current and quick ratios. Round them to two decimals.`,
          `Tiền ${money}, phải thu thuần ${ar}, tồn kho ${inventory}, nợ ngắn hạn ${debts}. Không có tài sản ngắn hạn khác. Chọn hệ số hiện hành và hệ số nhanh đúng; làm tròn đến hai chữ số thập phân.`,
        ),
        line(
          "Current ratio:",
          "Hệ số hiện hành:",
          Number(currentRatio.toFixed(2)),
        ),
        line("Quick ratio:", "Hệ số nhanh:", Number(quickRatio.toFixed(2))),
        line(
          "Current ratio:",
          "Hệ số hiện hành:",
          Number(quickRatio.toFixed(2)),
        ),
        line("Quick ratio:", "Hệ số nhanh:", Number(currentRatio.toFixed(2))),
      );
    }),
  },
  {
    key: "evidence",
    cases: [
      both(
        p(
          "Which two sources help reconcile ending cash?",
          "Hai nguồn nào giúp đối chiếu tiền cuối kỳ?",
        ),
        p(
          "Opening and closing balances from the balance sheet",
          "Số đầu và cuối kỳ trên bảng cân đối kế toán",
        ),
        p(
          "Cash receipts and payment records for the period",
          "Chứng từ thu, chi trong kỳ",
        ),
        p("Only an equipment price list", "Chỉ bảng giá máy móc"),
        p("Marketing plans for next year", "Kế hoạch tiếp thị năm sau"),
      ),
      both(
        p(
          "What two items need to be distinguished when equipment is sold?",
          "Khi bán máy, cần phân biệt hai khoản nào?",
        ),
        p("Cash proceeds in Investing", "Tiền thực thu ở đầu tư"),
        p(
          "Gain or loss adjustment in indirect Operations",
          "Lãi hay lỗ cần điều chỉnh ở kinh doanh gián tiếp",
        ),
        p(
          "Two separate receipts for the sale",
          "Hai khoản thực thu riêng cho một lần bán",
        ),
        p("The gain as a new loan", "Lãi thanh lý như một khoản vay mới"),
      ),
      both(
        p(
          "Why may the current ratio not describe immediate payment capacity? Select two.",
          "Vì sao hệ số hiện hành có thể không phản ánh khả năng trả nợ ngay? Chọn hai lý do.",
        ),
        p("Inventory may sell slowly", "Hàng tồn có thể bán chậm"),
        p(
          "Cash collection dates may be later than payment dates",
          "Hạn thu tiền có thể muộn hơn hạn trả nợ",
        ),
        p(
          "Every current asset is immediately cash",
          "Mọi tài sản ngắn hạn đều là tiền ngay lập tức",
        ),
        p(
          "Current liabilities never have a due date",
          "Nợ ngắn hạn không bao giờ có hạn trả",
        ),
      ),
      both(
        p(
          "What two statements about the direct and indirect methods are correct here?",
          "Hai nhận định nào đúng về phương pháp trực tiếp và gián tiếp trong bài?",
        ),
        p(
          "Net operating cash flow should agree",
          "Dòng tiền kinh doanh thuần phải bằng nhau",
        ),
        p(
          "The way operating figures are presented differs",
          "Cách trình bày số liệu kinh doanh khác nhau",
        ),
        p(
          "The method determines which equipment purchases were paid in cash",
          "Phương pháp quyết định khoản mua máy nào đã trả tiền",
        ),
        p(
          "The methods should give different closing cash",
          "Hai phương pháp phải ra tiền cuối kỳ khác nhau",
        ),
      ),
      both(
        p(
          "What can explain a higher gross margin without improved cash collection? Select two.",
          "Điều gì có thể giải thích tỷ suất gộp cao hơn dù thu tiền không cải thiện? Chọn hai lý do.",
        ),
        p(
          "A shift toward high-margin products",
          "Bán nhiều hơn các mặt hàng có tỷ suất cao",
        ),
        p(
          "A lower unit cost of products sold",
          "Giá vốn mỗi đơn vị hàng bán giảm",
        ),
        p("A cash loan by itself", "Chỉ nhận tiền vay"),
        p("Repayment of prior borrowing", "Trả nợ vay cũ"),
      ),
    ],
  },
];

const hard = [
  {
    key: "indirect",
    cases: values.map(([profit, dep, ar, gain]) =>
      both(
        amount(
          `Net income ${profit} already includes depreciation expense ${dep} and an equipment sale gain ${gain}. Ordinary receivables rose ${ar}, with no other working-capital movements. Which two results are right?`,
          `Lợi nhuận ${profit} đã bao gồm chi phí khấu hao ${dep} và lãi bán máy ${gain}. Phải thu kinh doanh tăng ${ar}, không có biến động vốn lưu động khác. Hai kết quả nào đúng?`,
        ),
        line(
          "Operating cash is",
          "Dòng tiền kinh doanh là",
          profit + dep - gain - ar,
        ),
        p(
          "The gain is removed from the operating reconciliation",
          "Loại lãi bán máy khi đối chiếu dòng tiền kinh doanh",
        ),
        line(
          "Operating cash is",
          "Dòng tiền kinh doanh là",
          profit + dep + gain - ar,
        ),
        p(
          "Increased receivables are added to profit",
          "Cộng phần phải thu tăng vào lợi nhuận",
        ),
      ),
    ),
  },
  {
    key: "no-cash-debt",
    cases: values.map(([opening, loan, principal, note]) =>
      both(
        amount(
          `Opening debt is ${opening}, new cash loan ${loan}, principal repaid in cash ${principal}, and equipment acquired directly for a note ${note}. No other financing events. Which two results are right?`,
          `Nợ đầu kỳ ${opening}, nhận tiền vay mới ${loan}, trả gốc bằng tiền ${principal}, nhận máy bằng giấy nhận nợ trực tiếp ${note}. Không có nghiệp vụ tài chính khác. Hai kết quả nào đúng?`,
        ),
        line(
          "Closing debt is",
          "Nợ cuối kỳ là",
          opening + loan - principal + note,
        ),
        line(
          "Net financing cash flow is",
          "Dòng tiền tài chính thuần là",
          loan - principal,
        ),
        line("Closing debt is", "Nợ cuối kỳ là", opening + loan - principal),
        line(
          "Net financing cash flow is",
          "Dòng tiền tài chính thuần là",
          loan - principal + note,
        ),
      ),
    ),
  },
  {
    key: "gross-cash",
    cases: values.map(([sales, ar, extra]) =>
      both(
        amount(
          `Sales are ${sales}, cost of sales is ${sales / 2}, and gross receivables rise ${ar}. Only credit sales and collections affect receivables; there are no returns or write-offs. Which two results are right?`,
          `Doanh thu ${sales}, giá vốn ${sales / 2}; phải thu gộp tăng ${ar}. Chỉ bán chịu và thu nợ làm biến động phải thu; không có trả hàng hay xóa nợ. Hai kết quả nào đúng?`,
        ),
        p("Gross margin is 50%", "Tỷ suất lợi nhuận gộp là 50%"),
        line("Customer collections are", "Tiền thu từ khách là", sales - ar),
        line("Customer collections are", "Tiền thu từ khách là", sales + extra),
        p(
          "Gross margin uses cash collections as its denominator",
          "Mẫu số tỷ suất gộp là tiền khách đã trả",
        ),
      ),
    ),
  },
  {
    key: "diagnosis",
    cases: [
      both(
        p(
          "Operating cash is negative but cash rises after large borrowing. What two interpretations are correct?",
          "Dòng tiền kinh doanh âm nhưng tiền cuối kỳ tăng sau khi vay nhiều. Hai diễn giải nào đúng?",
        ),
        p(
          "Financing can explain the increase in cash",
          "Dòng tiền tài chính có thể giải thích vì sao tiền tăng",
        ),
        p(
          "A cash increase alone does not prove operating strength",
          "Chỉ thấy tiền tăng chưa chứng minh hoạt động kinh doanh tốt",
        ),
        p(
          "Negative operating cash proves net income must be negative",
          "Dòng tiền kinh doanh âm chứng minh lợi nhuận chắc chắn âm",
        ),
        p("Loan proceeds belong in sales", "Tiền vay phải đưa vào doanh thu"),
      ),
      both(
        p(
          "Cash from a machine sale was put under Operations instead of Investing. No other error. What two statements follow?",
          "Tiền thu bán máy bị đưa vào kinh doanh thay vì đầu tư. Không có sai sót khác. Hai nhận định nào đúng?",
        ),
        p(
          "Operating cash flow is overstated",
          "Dòng tiền kinh doanh bị ghi cao",
        ),
        p(
          "The total change in cash can still be correct",
          "Tổng biến động tiền vẫn có thể đúng",
        ),
        p(
          "Financing cash flow is necessarily understated",
          "Dòng tiền tài chính chắc chắn bị ghi thấp",
        ),
        p(
          "Net cash change automatically becomes zero",
          "Biến động tiền tự động về 0",
        ),
      ),
      both(
        p(
          "Cash is unchanged at purchase because equipment was acquired by issuing shares directly to the vendor. What two statements are right?",
          "Không đổi Tiền vì công ty phát hành cổ phần giao thẳng cho bên bán để mua máy. Hai nhận định nào đúng?",
        ),
        p(
          "Equipment and contributed equity can still rise",
          "Máy móc và vốn góp vẫn có thể tăng",
        ),
        p(
          "Disclose the noncash transaction apart from cash flows",
          "Trình bày riêng nghiệp vụ không dùng tiền",
        ),
        p("Record a cash investing outflow", "Ghi dòng tiền đầu tư chi ra"),
        p(
          "Record sales revenue equal to issue value",
          "Ghi doanh thu bằng giá trị cổ phần phát hành",
        ),
      ),
      both(
        p(
          "Inventory rises and cash falls by the same amount on a cash purchase. There is no other change and current liabilities are positive. What two effects follow?",
          "Mua hàng bằng tiền, tồn kho tăng và Tiền giảm cùng số tiền. Không có thay đổi khác, nợ ngắn hạn dương. Hai ảnh hưởng nào đúng?",
        ),
        p("The current ratio is unchanged", "Hệ số hiện hành không đổi"),
        p("The quick ratio falls", "Hệ số nhanh giảm"),
        p("The quick ratio rises", "Hệ số nhanh tăng"),
        p("Current liabilities increase", "Nợ ngắn hạn tăng"),
      ),
      both(
        p(
          "A clerk uses the decrease in an account caused by a write-off as evidence of collection without other changes. What two actions are appropriate?",
          "Kế toán coi khoản phải thu giảm do xóa sổ là đã thu tiền, không có biến động khác. Hai việc nào phù hợp?",
        ),
        p(
          "Separate the write-off as noncash",
          "Tách bút toán xóa sổ vì không dùng tiền",
        ),
        p(
          "Verify collections against receipts and ledger references",
          "Kiểm tra tiền đã thu bằng chứng từ và mã sổ",
        ),
        p(
          "Count the write-off as a financing inflow",
          "Tính khoản xóa sổ là dòng tiền tài chính thu vào",
        ),
        p(
          "Assume every decline in receivables is a payment",
          "Coi mọi khoản giảm phải thu là khách đã trả",
        ),
      ),
    ],
  },
];

export const accountingCashFlowPool = () =>
  analyticsPool(cashFlowId, { easy, medium, hard, match, diagnose });
export const accountingCashFlowReview = () =>
  composeAssessment(
    `${cashFlowId}-review`,
    [accountingCashFlowPool()],
    "SECTION_REVIEW",
  );
