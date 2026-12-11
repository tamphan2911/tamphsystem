import { composeAssessment } from "../assessment-banks";
import type { BankQuestion } from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { p } from "../textbook-path/model";
import { accountingId } from "./textbook";

type Text = ReturnType<typeof p>;
type ExamKind = "MIDTERM" | "FINAL";
type Card = readonly [Text, Text];
type AnswerSet = readonly [
  question: Text,
  result: number,
  wrong1: number,
  wrong2: number,
  wrong3: number,
];
const id = accountingId;
const names = [
  "foundations",
  "transactions",
  "adjustments",
  "closing",
  "inventory",
  "cash-receivables",
  "capital",
  "cash-flow",
] as const;
export const accountingFinalScope = names.map((name) => `${id}-${name}`);
export const accountingMidtermScope = accountingFinalScope.slice(0, 6);
export const accountingExamId = (kind: ExamKind) =>
  `${id}-${kind.toLowerCase()}`;
const card = (
  en: string,
  vi: string,
  enMeaning: string,
  viMeaning: string,
): Card => [p(en, vi), p(enMeaning, viMeaning)];

const concepts = [
  [
    card(
      "Paid by the owner personally for groceries",
      "Chủ tự trả tiền mua thực phẩm gia đình",
      "Outside the business reporting boundary",
      "Ngoài phạm vi sổ của cơ sở",
    ),
    card(
      "Cash balance at the end of May",
      "Số dư Tiền cuối tháng 5",
      "A stock at a point in time",
      "Số dư tại một thời điểm",
    ),
    card(
      "Service income earned during May",
      "Doanh thu dịch vụ phát sinh trong tháng 5",
      "A flow for a reporting interval",
      "Số phát sinh trong một kỳ báo cáo",
    ),
    card(
      "Funds supplied by the owner for capital",
      "Tiền chủ đưa vào để góp vốn",
      "Financing rather than revenue",
      "Nguồn tài chính, không phải doanh thu",
    ),
    card(
      "The cost of each of twenty custom jobs",
      "Chi phí của từng đơn trong hai mươi đơn làm riêng",
      "Useful internal management detail",
      "Số liệu chi tiết phục vụ quản lý nội bộ",
    ),
    card(
      "Unpaid wages at month-end",
      "Nợ lương còn lại cuối tháng",
      "An obligation arising from work performed",
      "Nghĩa vụ phát sinh từ công việc đã thực hiện",
    ),
  ],
  [
    card(
      "An accepted delivery slip",
      "Phiếu giao nhận đã xác nhận",
      "Evidence of receipt date and quantity",
      "Căn cứ về ngày và số lượng đã nhận",
    ),
    card(
      "A numbered journal entry",
      "Bút toán nhật ký có mã",
      "All debit and credit lines for one event",
      "Tập hợp các dòng Nợ, Có của một nghiệp vụ",
    ),
    card(
      "A supplier account in the ledger",
      "Tài khoản nhà cung cấp trong sổ cái",
      "Chronological postings to the same account",
      "Các dòng ghi theo ngày vào cùng tài khoản",
    ),
    card(
      "Unadjusted trial balance",
      "Bảng cân đối thử chưa điều chỉnh",
      "A list of net balances before month-end entries",
      "Danh sách số dư ròng trước điều chỉnh cuối kỳ",
    ),
    card(
      "A duplicate balanced credit sale",
      "Ghi trùng cả hai bên của khoản bán chịu",
      "Can overstate receivables without changing equality of columns",
      "Có thể làm phải thu bị ghi cao dù hai cột vẫn bằng nhau",
    ),
    card(
      "A normal liability balance",
      "Số dư thông thường của nợ phải trả",
      "Ordinarily appears on the credit side",
      "Thông thường nằm ở bên Có",
    ),
  ],
  [
    card(
      "Earned fee with unconditional right to payment",
      "Phí dịch vụ đã thực hiện, có quyền thu tiền vô điều kiện",
      "Accrue a receivable and revenue without recording cash",
      "Ghi phải thu và doanh thu dồn tích, không ghi Tiền",
    ),
    card(
      "Staff hours worked without payment yet",
      "Giờ làm đã phát sinh nhưng chưa trả lương",
      "Accrue a wage expense and liability",
      "Ghi chi phí lương và nợ lương",
    ),
    card(
      "A month of prepaid coverage expires",
      "Đã qua một tháng bảo hiểm trả trước",
      "Recognize expense and reduce the prepaid asset",
      "Ghi chi phí và giảm tài sản trả trước",
    ),
    card(
      "Delivery of an order funded with an advance",
      "Đã giao đơn hàng mà khách trả tiền trước",
      "Reduce the advance liability and recognize the earned amount",
      "Giảm tiền nhận trước và ghi doanh thu đã thực hiện",
    ),
    card(
      "Debit depreciation expense and credit the offset account",
      "Ghi Nợ chi phí khấu hao, Có tài khoản điều chỉnh giảm",
      "Allocate equipment cost without lowering its original cost account",
      "Phân bổ giá vốn máy móc mà không giảm tài khoản nguyên giá",
    ),
    card(
      "Collection after receivable recognition",
      "Đã ghi phải thu rồi mới thu tiền",
      "Settle the claim instead of earning the same revenue again",
      "Thanh toán khoản phải thu thay vì ghi doanh thu lần nữa",
    ),
  ],
  [
    card(
      "Operating profit for the month",
      "Lãi kinh doanh trong tháng",
      "Prepared from adjusted revenue and expense before closing",
      "Tính từ doanh thu, chi phí sau điều chỉnh và trước khóa sổ",
    ),
    card(
      "The temporary account holding net loss during closing",
      "Tài khoản tạm giữ số lỗ khi khóa sổ",
      "Income summary normally carries a debit before transfer to capital",
      "Tài khoản Xác định kết quả kinh doanh dư Nợ trước khi chuyển vào vốn",
    ),
    card(
      "Owner withdrawals for the period",
      "Vốn chủ rút trong kỳ",
      "Close directly against capital, not against profit",
      "Kết chuyển thẳng vào vốn, không qua lãi lỗ",
    ),
    card(
      "An advance still unearned at close",
      "Tiền nhận trước chưa đủ điều kiện ghi doanh thu",
      "A continuing liability that carries into the next period",
      "Khoản nợ thường xuyên chuyển sang kỳ sau",
    ),
    card(
      "The equipment offset account",
      "Tài khoản điều chỉnh giảm nguyên giá máy",
      "Accumulated depreciation stays even after depreciation expense is closed",
      "Khấu hao lũy kế vẫn còn sau khi kết chuyển chi phí khấu hao",
    ),
    card(
      "A new period before new sales",
      "Đầu kỳ mới chưa phát sinh bán hàng",
      "The revenue account starts at zero",
      "Tài khoản Doanh thu có số dư đầu kỳ bằng 0",
    ),
  ],
  [
    card(
      "Merchandise sent to the warehouse",
      "Hàng hóa vận chuyển về kho",
      "Direct inbound transport can belong to acquisition cost",
      "Phí trực tiếp đưa hàng về kho có thể vào giá vốn nhập",
    ),
    card(
      "Selling price refunded for a saleable return",
      "Hoàn tiền theo giá bán khi khách trả hàng còn bán được",
      "Reduce net sales at the refund amount",
      "Giảm doanh thu thuần theo số hoàn",
    ),
    card(
      "Restore a saleable unit after a return",
      "Nhập lại kho hàng trả còn bán được",
      "Use the cost originally assigned to the returned unit",
      "Dùng giá vốn đã xuất của đơn vị được trả lại",
    ),
    card(
      "A later receipt under moving average",
      "Lô hàng nhập sau theo cách bình quân sau mỗi lần nhập",
      "Updates unit cost for subsequent issues",
      "Cập nhật đơn giá cho lần xuất sau",
    ),
    card(
      "A dated stock count",
      "Biên bản kiểm kê hàng có ngày",
      "Tests units on hand against expected units",
      "Đối chiếu số thực có với số đáng lẽ còn",
    ),
    card(
      "Gross profit against positive net sales",
      "So lợi nhuận gộp với doanh thu thuần dương",
      "A rate before selling and administration expenses",
      "Tỷ suất trước chi phí bán hàng và quản lý",
    ),
  ],
  [
    card(
      "Deposit already in the ledger, bank credits it later",
      "Đã ghi khoản nộp, ngân hàng ghi Có sau",
      "Add on the bank side pending clearance",
      "Cộng phía sao kê khi chưa qua ngân hàng",
    ),
    card(
      "Confirmed bank fee missing from ledger",
      "Sao kê có phí đã xác nhận nhưng sổ chưa ghi",
      "Post an expense and reduction of Cash",
      "Ghi chi phí và giảm Tiền",
    ),
    card(
      "Confirmed transfer applied to an old invoice",
      "Khách chuyển tiền cho hóa đơn cũ đã xác nhận",
      "Record Cash against Receivables, not revenue",
      "Ghi Tiền đối ứng Phải thu, không ghi doanh thu",
    ),
    card(
      "Age-group target credit",
      "Dự phòng cần dư Có theo nhóm tuổi nợ",
      "An ending allowance balance rather than the new expense",
      "Số dư dự phòng cuối kỳ, không phải chi phí tăng thêm",
    ),
    card(
      "Write-off using an existing allowance",
      "Xóa sổ bằng dự phòng đã có",
      "Reduces gross receivables and the allowance equally",
      "Giảm phải thu gộp và dự phòng cùng một số tiền",
    ),
    card(
      "Independent reviewer checks the original statement",
      "Người độc lập kiểm tra sao kê gốc",
      "A detection control separate from releasing payments",
      "Kiểm soát phát hiện, tách khỏi việc thực hiện chi",
    ),
  ],
  [
    card(
      "Original cost less cumulative depreciation",
      "Nguyên giá trừ khấu hao đã trích lũy kế",
      "Carrying amount absent impairment",
      "Giá trị còn lại khi không có giảm giá trị",
    ),
    card(
      "Principal falling due within twelve months",
      "Nợ gốc đến hạn trong 12 tháng tới",
      "Current portion in the course examples",
      "Phần nợ ngắn hạn trong ví dụ của khóa học",
    ),
    card(
      "Routine oil and filter replacement",
      "Thay dầu và bộ lọc định kỳ",
      "Period cost rather than additional machine cost",
      "Chi phí trong kỳ, không tăng nguyên giá máy",
    ),
    card(
      "Interest accrued but unpaid at year-end",
      "Lãi vay đã phát sinh nhưng chưa trả cuối năm",
      "A borrowing expense and a liability",
      "Chi phí vay và nợ phải trả",
    ),
    card(
      "New shares purchased for cash",
      "Thu tiền khi phát hành cổ phần mới",
      "Contributed capital rather than operating revenue",
      "Vốn góp, không phải doanh thu kinh doanh",
    ),
    card(
      "Cash dividend declared but unpaid",
      "Cổ tức tiền mặt đã công bố nhưng chưa trả",
      "Reduces retained earnings and creates a payable",
      "Giảm lợi nhuận giữ lại và làm tăng nợ phải trả",
    ),
  ],
  [
    card(
      "Actual cash paid to acquire equipment",
      "Tiền thực chi để mua máy",
      "Investing outflow",
      "Dòng tiền đầu tư chi ra",
    ),
    card(
      "Cash received from a loan",
      "Tiền thực nhận từ khoản vay",
      "Financing inflow",
      "Dòng tiền tài chính thu vào",
    ),
    card(
      "A machine received directly for a note",
      "Nhận máy trực tiếp bằng giấy nhận nợ",
      "Noncash investing and financing disclosure",
      "Trình bày riêng nghiệp vụ đầu tư, tài chính không dùng tiền",
    ),
    card(
      "Cash paid to trade suppliers for inventory",
      "Thực trả nhà cung cấp hàng hóa",
      "Operating outflow",
      "Dòng tiền kinh doanh chi ra",
    ),
    card(
      "Gain included in net income from an asset sale",
      "Lãi bán tài sản đã nằm trong lợi nhuận",
      "Remove from indirect operating cash",
      "Loại khỏi phần đối chiếu gián tiếp của kinh doanh",
    ),
    card(
      "A rise in inventory funded by ordinary cash",
      "Tồn kho tăng do dùng tiền mua hàng",
      "May leave the current ratio unchanged and reduce the quick ratio",
      "Có thể giữ nguyên hệ số hiện hành nhưng làm giảm hệ số nhanh",
    ),
  ],
] as const;

function data(
  scope: number,
  kind: ExamKind,
  index: number,
  hard: boolean,
): AnswerSet {
  const n = index + 1 + (kind === "FINAL" ? 12 : 0);
  const x = 20 + 3 * n;
  const y = 4 + n;
  const z = 2 + n;
  if (hard) {
    switch (scope) {
      case 0:
        return [
          p(
            `Opening equity ${x}; owner contributes ${y}, revenue ${x + y}, expenses ${x}, and draws ${z}. What is ending equity?`,
            `Vốn đầu kỳ ${x}; chủ góp ${y}, doanh thu ${x + y}, chi phí ${x}, chủ rút ${z}. Vốn cuối kỳ bằng bao nhiêu?`,
          ),
          x + 2 * y - z,
          x + y - z,
          x + 2 * y + z,
          x + 2 * y,
        ];
      case 1:
        return [
          p(
            `Credit sales of ${x} precede a collection of ${y}. The opening receivable is ${z}. What net receivable should be posted to the trial balance?`,
            `Bán chịu ${x}, sau đó thu được ${y}; phải thu đầu kỳ ${z}. Đưa số dư phải thu nào lên bảng cân đối thử?`,
          ),
          z + x - y,
          x - y,
          z + x + y,
          x + y,
        ];
      case 3:
        return [
          p(
            `Capital opens at ${x}. After closing revenue and expenses, Income summary shows a debit of ${y}; withdrawals are ${z}. Find ending capital.`,
            `Vốn đầu kỳ ${x}. Sau kết chuyển doanh thu, chi phí, Xác định kết quả kinh doanh dư Nợ ${y}; vốn chủ rút ${z}. Tính vốn cuối kỳ.`,
          ),
          x - y - z,
          x + y - z,
          x - y,
          x + z,
        ];
      case 4:
        return [
          p(
            `Opening merchandise: 5 units at ${y}; bought 5 more at ${x}; sold 7 and received one saleable return from the cost-${x} layer. Find net FIFO cost of goods sold.`,
            `Tồn đầu kỳ 5 đơn vị giá ${y}; nhập 5 đơn vị giá ${x}; bán 7 rồi nhận lại một đơn vị còn bán được từ lô giá ${x}. Tính giá vốn ròng theo FIFO.`,
          ),
          5 * y + x,
          5 * y + 2 * x,
          6 * x,
          5 * y,
        ];
      case 6:
        return [
          p(
            `A sold machine cost ${2 * x}; accumulated depreciation was ${y}; proceeds were ${2 * x - y + z}. What gain is recognized?`,
            `Máy đã bán có nguyên giá ${2 * x}, khấu hao lũy kế ${y}, tiền thu ${2 * x - y + z}. Ghi lãi thanh lý bao nhiêu?`,
          ),
          z,
          y,
          z + y,
          2 * x - y,
        ];
    }
  }
  switch (scope) {
    case 0:
      return [
        p(
          `An entity has assets ${x} and liabilities ${y}. What is book equity?`,
          `Một đơn vị có tài sản ${x}, nợ phải trả ${y}. Vốn chủ sở hữu trên sổ là bao nhiêu?`,
        ),
        x - y,
        x + y,
        x,
        y,
      ];
    case 1:
      return [
        p(
          `One inventory account has opening debit ${x}, purchase debits ${y}, and issue credits ${z}, with no other postings. What debit balance remains?`,
          `Hàng tồn kho dư Nợ đầu kỳ ${x}, ghi Nợ hàng mua ${y} và ghi Có hàng xuất ${z}, không có khoản khác. Còn dư Nợ bao nhiêu?`,
        ),
        x + y - z,
        x - y - z,
        x + y + z,
        x - y + z,
      ];
    case 2:
      return [
        p(
          `The business prepaid ${4 * y} for four equal months of service. Exactly one month has been used at close. What still belongs in prepaid assets?`,
          `Cơ sở trả trước ${4 * y} cho bốn tháng dịch vụ, giá từng tháng bằng nhau. Đến ngày chốt đã dùng đúng một tháng. Tài sản trả trước còn bao nhiêu?`,
        ),
        3 * y,
        4 * y,
        y,
        2 * y,
      ];
    case 3:
      return [
        p(
          `The closing entry debits a Revenue balance of ${x}. How much revenue stays in the opening ledger for the new period, before any new sale?`,
          `Bút toán kết chuyển ghi Nợ tài khoản Doanh thu đang có số dư ${x}. Đầu kỳ mới trước khi bán thêm, Doanh thu còn số dư bao nhiêu?`,
        ),
        0,
        x,
        y,
        z,
      ];
    case 4:
      return [
        p(
          `Gross sales are ${x}, refunds at selling price are ${y}, and the already-adjusted cost of sales is ${z}. What is gross profit?`,
          `Doanh thu trước giảm trừ ${x}, hoàn hàng theo giá bán ${y}, giá vốn đã điều chỉnh ${z}. Lợi nhuận gộp bằng bao nhiêu?`,
        ),
        x - y - z,
        x - z,
        x + y - z,
        x - y + z,
      ];
    case 5:
      return [
        p(
          `A bank closing balance of ${x} omits a deposit of ${y} already in the books and a payment of ${z} already recorded. What is adjusted cash on the bank side?`,
          `Số dư sao kê ${x} chưa gồm khoản nộp ${y} và khoản chi ${z} đã ghi sổ. Số dư sau điều chỉnh phía sao kê là bao nhiêu?`,
        ),
        x + y - z,
        x - y - z,
        x + y + z,
        x - y + z,
      ];
    case 6:
      return [
        p(
          `Outstanding principal is ${x}. Of it, ${y} falls due within twelve months and the rest later. What principal is noncurrent?`,
          `Nợ gốc còn ${x}, trong đó ${y} đến hạn trong 12 tháng tới, phần còn lại trả sau. Nợ gốc dài hạn bao nhiêu?`,
        ),
        x - y,
        x + y,
        x,
        y,
      ];
    default:
      return [
        p(
          `Opening cash ${x}; net operating cash inflow ${y}; net investing outflow ${z}; no financing cash flow. What is ending cash?`,
          `Tiền đầu kỳ ${x}; kinh doanh thu ròng ${y}; đầu tư chi ròng ${z}; không có dòng tiền tài chính. Tiền cuối kỳ bao nhiêu?`,
        ),
        x + y - z,
        x - y - z,
        x + y + z,
        x - y + z,
      ];
  }
}

function numeric(
  kind: ExamKind,
  scope: number,
  index: number,
  hard: boolean,
): BankQuestion {
  const [question, right, first, second, third] = data(
    scope,
    kind,
    index,
    hard,
  );
  const place = (index + scope) % 4;
  const wrong = [first, second, third];
  const labels = Array.from({ length: 4 }, (_, i) =>
    String(i === place ? right : wrong.shift()),
  );
  const unit = (locale: 0 | 1) =>
    locale ? " Đơn vị: triệu đồng." : " All amounts are in millions of VND.";
  return {
    id: `${kind}-${scope}-${hard ? "reason" : "foundation"}-${index}`,
    kind: "SINGLE_CHOICE",
    difficulty: hard ? "HARD" : "EASY",
    prompt: question[0] + unit(0),
    promptVi: question[1] + unit(1),
    definition: { options: labels, correct: [place] },
    definitionVi: { options: labels, correct: [place] },
  };
}

const errorCases: Partial<Record<number, readonly Card[]>> = {
  2: [
    card(
      "The client accepted work on 31 May; no invoice or cash was recorded",
      "Khách nghiệm thu ngày 31/5 nhưng chưa lập hóa đơn, chưa thu và chưa ghi gì",
      "Recognize earned revenue if the right to payment is unconditional",
      "Ghi doanh thu đã thực hiện nếu đã có quyền thu tiền vô điều kiện",
    ),
    card(
      "May wages were posted only on the June payment date",
      "Lương tháng 5 chỉ được ghi vào ngày trả trong tháng 6",
      "Accrue wages in May and settle the liability in June",
      "Ghi chi phí và nợ lương tháng 5, thanh toán nợ trong tháng 6",
    ),
    card(
      "Six months of insurance were expensed in the first month",
      "Đưa phí bảo hiểm sáu tháng vào chi phí hết trong tháng đầu",
      "Restore the unused portion of the premium as an asset",
      "Đưa phần phí chưa sử dụng về tài sản trả trước",
    ),
    card(
      "The whole order deposit was called revenue although only half the work was done",
      "Ghi cả tiền nhận trước thành doanh thu dù chỉ hoàn thành nửa công việc",
      "Recognize only the earned portion and retain the rest as a liability",
      "Chỉ ghi phần đã thực hiện; giữ phần còn lại là nợ phải trả",
    ),
    card(
      "Depreciation was credited directly to Equipment at cost",
      "Ghi Có khấu hao trực tiếp vào nguyên giá Máy móc",
      "Use the contra-asset account to preserve the original cost",
      "Dùng tài khoản điều chỉnh giảm để giữ nguyên nguyên giá",
    ),
    card(
      "Collection on an already recorded receivable was credited to Revenue",
      "Thu khoản phải thu đã ghi nhưng ghi Có Doanh thu",
      "Restore the old revenue figure and reduce the receivable instead",
      "Đưa doanh thu về số cũ và giảm khoản phải thu",
    ),
  ],
  5: [
    card(
      "The bank cleared an issued check on the first day of the next month",
      "Ngân hàng trả một séc đã giao vào ngày đầu tháng sau",
      "Subtract it on the earlier bank side without repeating the book entry",
      "Trừ ở phía sao kê cuối tháng trước, không ghi sổ lần nữa",
    ),
    card(
      "Bank reversed a check used to settle a customer's old invoice",
      "Ngân hàng đảo khoản séc dùng trả hóa đơn cũ của khách",
      "Restore the receivable and reduce Cash",
      "Khôi phục phải thu và giảm Tiền",
    ),
    card(
      "The entire aging target was expensed although a credit balance already exists",
      "Đã có dư Có dự phòng nhưng vẫn ghi chi phí bằng toàn bộ mức mục tiêu từ bảng tuổi nợ",
      "Use only the additional credit needed to reach the target",
      "Chỉ ghi phần Có tăng thêm để đạt số dư mục tiêu",
    ),
    card(
      "An approved write-off was charged to bad debt expense a second time",
      "Khoản đã duyệt xóa sổ bị ghi chi phí nợ khó đòi thêm lần nữa",
      "Charge the existing allowance instead of a new expense",
      "Ghi giảm dự phòng đã có, không tạo thêm chi phí",
    ),
    card(
      "The employee releasing payments is the only reviewer of the statement",
      "Người thực hiện chi là người duy nhất kiểm tra sao kê",
      "Give the statement and approvals to a separate reviewer",
      "Giao sao kê và lệnh đã duyệt cho người kiểm tra độc lập",
    ),
    card(
      "Customers are taking longer to pay but the credit manager uses the same aging rates",
      "Khách trả tiền chậm hơn nhưng người quản lý công nợ vẫn dùng tỷ lệ tuổi nợ cũ",
      "Check actual collections and customer evidence before changing the estimate",
      "Xem tiền thu thực tế và bằng chứng từ khách trước khi đổi ước tính",
    ),
  ],
  7: [
    card(
      "Profit includes a gain from selling machinery",
      "Lợi nhuận đã gồm lãi bán máy",
      "Subtract the gain in indirect operations; keep total proceeds in investing",
      "Trừ khoản lãi ở phần gián tiếp; giữ đủ tiền thu trong đầu tư",
    ),
    card(
      "Goods bought by issuing a note directly to the seller",
      "Mua tài sản bằng cách ký nhận nợ với bên bán",
      "Disclose without adding equal artificial inflow and outflow",
      "Trình bày riêng, không tự thêm thu và chi cùng số tiền",
    ),
    card(
      "Working-capital adjustment uses cash borrowing",
      "Điều chỉnh vốn lưu động bằng tiền nhận từ vay",
      "Classify the cash borrowing as financing",
      "Xếp tiền nhận từ vay vào tài chính",
    ),
    card(
      "Expenses include a charge for depreciation",
      "Chi phí gồm khoản khấu hao",
      "Add it back under the indirect method, but do not call it cash received",
      "Cộng lại theo cách gián tiếp, không gọi là tiền thu",
    ),
    card(
      "Gross receivables declined solely because of an approved write-off",
      "Phải thu gộp giảm chỉ vì đã duyệt xóa sổ",
      "Exclude the noncash movement from a direct collections estimate",
      "Loại biến động không dùng tiền khi tính tiền thu trực tiếp",
    ),
    card(
      "The liquidity claim relies on current ratio while inventory grows and cash falls",
      "Nhận định thanh khoản dựa vào hệ số hiện hành trong khi tồn kho tăng, tiền giảm",
      "Check the quick ratio and the timing of receipts and liabilities",
      "Xem thêm hệ số nhanh và thời hạn thu, trả",
    ),
  ],
};

function matches(kind: ExamKind, scope: number, hard: boolean): BankQuestion[] {
  const all = (hard ? errorCases[scope] : concepts[scope])!;
  const index = kind === "MIDTERM" ? [0, 1, 2, 3, 4] : [1, 2, 3, 4, 5];
  const combinations = index.flatMap((a, i) =>
    index
      .slice(i + 1)
      .flatMap((b, j) => index.slice(i + j + 2).map((c) => [a, b, c])),
  );
  const direction = kind === "MIDTERM";
  return combinations.map((keys, i) => {
    const pairs = (locale: 0 | 1) =>
      keys.map((key) => {
        const [term, detail] = all[key]!;
        return {
          left: (direction ? term : detail)[locale],
          right: (direction ? detail : term)[locale],
        };
      });
    const instruction = hard
      ? direction
        ? p(
            "Match each close exception with its correction.",
            "Ghép mỗi sai lệch khi khóa sổ với cách sửa.",
          )
        : p(
            "Match each corrective action to the exception it addresses.",
            "Ghép mỗi cách sửa với sai lệch cần xử lý.",
          )
      : direction
        ? p(
            "Match each record or accounting term to the relevant treatment.",
            "Ghép mỗi chứng từ hoặc thuật ngữ với cách xử lý phù hợp.",
          )
        : p(
            "Match each accounting treatment to the specific record or term it describes.",
            "Ghép mỗi cách xử lý với chứng từ hoặc thuật ngữ tương ứng.",
          );
    return {
      id: `${kind}-${scope}-${hard ? "trace" : "match"}-${i}`,
      kind: "MATCHING",
      difficulty: hard ? "HARD" : "MEDIUM",
      prompt: instruction[0],
      promptVi: instruction[1],
      definition: { pairs: pairs(0) },
      definitionVi: { pairs: pairs(1) },
    };
  });
}

export function accountingExam(kind: ExamKind) {
  const scope =
    kind === "MIDTERM" ? accountingMidtermScope : accountingFinalScope;
  const slots = scope.map((poolKey, i) => {
    const hardMatches = i % 3 === 2 || i === scope.length - 1;
    return {
      id: poolKey,
      hardKind: "SINGLE_CHOICE" as const,
      questions: [
        ...Array.from({ length: 10 }, (_, j) => numeric(kind, i, j, false)),
        ...matches(kind, i, false),
        ...(hardMatches
          ? matches(kind, i, true)
          : Array.from({ length: 10 }, (_, j) => numeric(kind, i, j, true))),
      ],
    };
  });
  return composeAssessment(accountingExamId(kind), slots, kind);
}
