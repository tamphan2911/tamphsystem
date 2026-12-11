import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { inventoryId } from "./inventory";

const inventory = p("Inventory", "Hàng tồn kho");
const cogs = p("Cost of goods sold", "Giá vốn hàng bán");
const revenue = p("Sales revenue", "Doanh thu bán hàng");
const returns = p("Sales returns", "Hàng bán bị trả lại");
const cash = p("Cash", "Tiền");
const ap = p("Accounts payable", "Phải trả người bán");
const ar = p("Accounts receivable", "Phải thu khách hàng");
const debit = (account: Text) =>
  p(`Debit ${account[0]}`, `Ghi Nợ ${account[1]}`);
const credit = (account: Text) =>
  p(`Credit ${account[0]}`, `Ghi Có ${account[1]}`);
const units = (en: string, vi: string) =>
  p(`${en} Amounts are in thousands of VND.`, `${vi} Đơn vị: nghìn đồng.`);
const match: Pair[] = [
  [
    inventory,
    p(
      "Assigned acquisition cost of goods still held for sale",
      "Giá vốn đã phân bổ cho số hàng còn giữ để bán",
    ),
  ],
  [
    cogs,
    p(
      "Assigned cost of goods sold in the period",
      "Giá vốn đã phân bổ cho hàng bán trong kỳ",
    ),
  ],
  [
    p("Gross profit", "Lợi nhuận gộp"),
    p(
      "Net sales minus cost of goods sold",
      "Doanh thu thuần trừ giá vốn hàng bán",
    ),
  ],
  [
    p("Gross margin", "Tỷ suất lợi nhuận gộp"),
    p(
      "Gross profit as a share of positive net sales",
      "Lợi nhuận gộp chia doanh thu thuần dương",
    ),
  ],
  [
    p("FIFO", "Nhập trước, xuất trước"),
    p(
      "Assigns oldest available costs to the goods sold",
      "Tính giá xuất theo lô cũ nhất còn trên sổ",
    ),
  ],
  [
    p("Periodic weighted average", "Bình quân gia quyền cuối kỳ"),
    p(
      "Uses cost and units available for the whole period",
      "Dùng giá vốn và số lượng hàng có thể bán trong cả kỳ",
    ),
  ],
];
const diagnose: Pair[] = [
  [
    p(
      "A saleable return was put back into inventory at its selling price",
      "Hàng trả lại còn bán được nhưng đã nhập kho theo giá bán",
    ),
    p(
      "Restore the assigned cost from the original sale",
      "Nhập lại theo giá vốn đã dùng khi xuất bán",
    ),
  ],
  [
    p(
      "July moving average was used for a sale after a new August purchase",
      "Sau khi nhập lô tháng 8, xưởng vẫn dùng đơn giá bình quân tháng 7 cho lần xuất kế tiếp",
    ),
    p(
      "Recalculate from the units and cost on hand plus the new purchase",
      "Tính lại giá bình quân từ số lượng và giá vốn đang có cộng lô nhập mới",
    ),
  ],
  [
    p(
      "A sale increased Cash but did not reduce Inventory or record its cost",
      "Đã ghi tăng Tiền khi bán nhưng không giảm Hàng tồn kho và không ghi giá vốn",
    ),
    p(
      "Post the missing cost-of-sale entry, independently of revenue",
      "Ghi thêm phần giá vốn của giao dịch bán, tách riêng khỏi doanh thu",
    ),
  ],
  [
    p(
      "An inbound carrier bill was excluded from inventory cost",
      "Phí vận chuyển hàng về kho bị bỏ khỏi giá vốn nhập",
    ),
    p(
      "Include the directly attributable inward freight in acquisition cost",
      "Tính phí trực tiếp đưa hàng về kho vào giá vốn nhập",
    ),
  ],
  [
    p(
      "The count is two units short and no customer transaction is supported",
      "Kiểm kê thiếu hai đơn vị, không có chứng từ bán cho khách",
    ),
    p(
      "Investigate the shortage, without booking sales revenue",
      "Xác minh thiếu hàng, không ghi doanh thu bán hàng",
    ),
  ],
  [
    p(
      "The periodic average was computed by averaging two lot prices of unequal quantities",
      "Tính bình quân cuối kỳ bằng trung bình cộng đơn giá của hai lô có số lượng khác nhau",
    ),
    p(
      "Divide total cost available by total units available",
      "Lấy tổng giá vốn hàng có thể bán chia tổng số đơn vị",
    ),
  ],
];

const details: readonly (readonly [Text, Text, Text, Text, Text])[] = [
  [
    p(
      "Which ledger account normally holds the cost of unsold merchandise?",
      "Giá vốn hàng chưa bán thường nằm ở tài khoản nào?",
    ),
    inventory,
    cogs,
    revenue,
    ap,
  ],
  [
    p(
      "Which account is debited for the assigned cost of goods at a perpetual sale?",
      "Khi bán theo kê khai thường xuyên, ghi Nợ tài khoản nào cho phần giá vốn?",
    ),
    cogs,
    inventory,
    ap,
    returns,
  ],
  [
    p(
      "Which account is credited at initial receipt of goods bought on credit?",
      "Khi nhận hàng mua chịu, ghi Có tài khoản nào?",
    ),
    ap,
    cash,
    revenue,
    cogs,
  ],
  [
    p(
      "Which account records the selling-price reduction for a customer return?",
      "Khoản giảm theo giá bán khi khách trả hàng ghi vào tài khoản nào?",
    ),
    returns,
    inventory,
    cogs,
    ap,
  ],
  [
    p(
      "Which account is debited for the selling price on a standard sale on credit?",
      "Khi bán chịu, ghi Nợ tài khoản nào theo giá bán?",
    ),
    ar,
    cash,
    cogs,
    ap,
  ],
];
const conceptQuestions: readonly (readonly [Text, Text, Text, Text, Text])[] = [
  [
    p(
      "What are net sales less cost of goods sold?",
      "Doanh thu thuần trừ giá vốn hàng bán là chỉ tiêu nào?",
    ),
    match[2]![0],
    match[3]![0],
    cogs,
    inventory,
  ],
  [
    p(
      "What does the store divide gross profit by to find gross margin?",
      "Lấy lợi nhuận gộp chia cho khoản nào để tính tỷ suất lợi nhuận gộp?",
    ),
    p("Positive net sales", "Doanh thu thuần dương"),
    p("Units purchased", "Số lượng đã mua"),
    inventory,
    ap,
  ],
  [
    p(
      "When does periodic inventory establish ending stock value?",
      "Khi nào xác định giá trị tồn kho cuối kỳ theo kiểm kê định kỳ?",
    ),
    p(
      "At period-end after counting and assigning costs",
      "Cuối kỳ, sau khi kiểm kê và tính giá",
    ),
    p("Immediately after each sale", "Ngay sau từng lần bán"),
    p("Only when the supplier is paid", "Chỉ khi trả tiền nhà cung cấp"),
    p("Every time a price is quoted", "Mỗi lần báo giá"),
  ],
  [
    p(
      "What costs are assigned first to sales under FIFO?",
      "Khi áp dụng FIFO, giá vốn lô nào đưa vào hàng bán trước?",
    ),
    p("The oldest available costs", "Giá vốn của lô cũ nhất còn trên sổ"),
    p("The newest available costs", "Giá vốn của lô mới nhất"),
    p("The highest available costs", "Giá vốn cao nhất"),
    p("The current selling prices", "Giá bán hiện tại"),
  ],
  [
    p(
      "Which inventory method recomputes a unit cost at each purchase?",
      "Cách tính giá nào xác định lại đơn giá sau mỗi lần nhập?",
    ),
    p("Perpetual moving average", "Bình quân sau mỗi lần nhập"),
    match[5]![0],
    match[4]![0],
    p("Selling price less customer refund", "Giá bán trừ tiền hoàn khách"),
  ],
];
const quantityInputs = [
  [8, 10, 12, 1],
  [14, 8, 16, 2],
  [7, 11, 10, 3],
  [16, 7, 18, 4],
  [5, 9, 12, 1],
] as const;
const valueInputs = [
  [10, 20, 30, 12],
  [12, 15, 25, 15],
  [8, 25, 35, 11],
  [6, 20, 40, 8],
  [15, 12, 20, 19],
] as const;
const netSales = [
  [600, 60, 300],
  [520, 20, 310],
  [880, 80, 480],
  [740, 40, 420],
  [1000, 100, 520],
] as const;
const issues = [
  [
    p(
      "Inbound freight paid to bring merchandise into the store",
      "Trả phí vận chuyển hàng về kho",
    ),
    inventory,
    cash,
    cogs,
    ap,
  ],
  [
    p(
      "Merchandise is received with the full supplier invoice payable",
      "Nhận đủ hàng, chưa trả khoản nào trên hóa đơn nhà cung cấp",
    ),
    inventory,
    ap,
    cogs,
    cash,
  ],
  [
    p(
      "Record only the cost side of a perpetual sale",
      "Chỉ ghi phần giá vốn khi bán theo kê khai thường xuyên",
    ),
    cogs,
    inventory,
    ar,
    revenue,
  ],
  [
    p(
      "Restore only the original cost of a customer's saleable return",
      "Chỉ ghi phần giá vốn nhập lại của hàng khách trả còn bán được",
    ),
    inventory,
    cogs,
    returns,
    cash,
  ],
  [
    p(
      "Refund a customer in cash; record only the selling-price part of the return",
      "Hoàn tiền cho khách; chỉ ghi phần giảm theo giá bán",
    ),
    returns,
    cash,
    inventory,
    cogs,
  ],
] as const;

const easy = [
  {
    key: "accounts",
    cases: details.map(([q, correct, ...wrong]) => one(q, correct, ...wrong)),
  },
  {
    key: "terms",
    cases: conceptQuestions.map(([q, correct, ...wrong]) =>
      one(q, correct, ...wrong),
    ),
  },
  {
    key: "quantity",
    cases: quantityInputs.map(([open, buy, sold, back]) =>
      one(
        p(
          `Opening stock ${open}, receipts ${buy}, sales ${sold}, and saleable customer returns ${back}. How many units should be counted?`,
          `Tồn đầu kỳ ${open}, nhập ${buy}, bán ${sold}, khách trả lại ${back} còn bán được. Kiểm kê phải còn bao nhiêu đơn vị?`,
        ),
        p(String(open + buy - sold + back), String(open + buy - sold + back)),
        p(String(open + buy - sold), String(open + buy - sold)),
        p(String(open + buy - sold - back), String(open + buy - sold - back)),
        p(String(open + buy), String(open + buy)),
      ),
    ),
  },
  {
    key: "system",
    cases: [
      one(
        p(
          "What record verifies physical existence of inventory?",
          "Tài liệu nào xác nhận số lượng hàng thực sự có trong kho?",
        ),
        p("A dated physical count", "Biên bản kiểm kê có ngày"),
        p("A sales quote", "Báo giá bán"),
        p(
          "An old supplier bank account",
          "Số tài khoản ngân hàng cũ của nhà cung cấp",
        ),
        p("A selling-price list", "Bảng giá bán"),
      ),
      one(
        p(
          "Which shipping cost belongs in acquisition cost under this lesson's assumptions?",
          "Theo giả định của bài, phí vận chuyển nào tính vào giá vốn hàng mua?",
        ),
        p("Inbound freight bringing stock to the store", "Phí đưa hàng về kho"),
        p(
          "Delivery of sold goods to the customer",
          "Phí giao hàng đã bán cho khách",
        ),
        p("A staff member's personal fare", "Tiền đi lại riêng của nhân viên"),
        p("Interest paid on a current loan", "Tiền lãi của khoản vay ngắn hạn"),
      ),
      one(
        p(
          "Inventory uses FIFO instead of weighted average. Which input stays exactly the same for a given sale?",
          "Cơ sở dùng FIFO thay cho bình quân gia quyền. Với cùng một giao dịch bán, dữ liệu nào không đổi?",
        ),
        p("The amount charged to the customer", "Số tiền tính cho khách"),
        p("The cost assigned to each unit", "Giá vốn phân bổ cho từng đơn vị"),
        p(
          "Gross profit on that transaction by definition",
          "Lợi nhuận gộp của giao dịch theo định nghĩa",
        ),
        p(
          "The accounting value of all remaining stock by definition",
          "Giá trị trên sổ của toàn bộ hàng còn lại theo định nghĩa",
        ),
      ),
      one(
        p(
          "How often does a perpetual system update stock cost for sales?",
          "Theo kê khai thường xuyên, khi nào cập nhật giá vốn xuất kho?",
        ),
        p("As sales occur", "Khi phát sinh giao dịch bán"),
        p("Only after the year-end count", "Chỉ sau kiểm kê cuối năm"),
        p("When the annual loan is repaid", "Khi trả khoản vay hằng năm"),
        p("When the owner withdraws money", "Khi chủ rút tiền"),
      ),
      one(
        p(
          "A returned unit cannot be resold at full value. What should be done before restoring its cost?",
          "Một đơn vị khách trả lại không còn bán được như hàng nguyên vẹn. Cần làm gì trước khi quyết định giá trị nhập lại?",
        ),
        p(
          "Assess its condition and value",
          "Kiểm tra tình trạng và giá trị của hàng",
        ),
        p("Use the old selling price automatically", "Tự động dùng giá bán cũ"),
        p("Record a second cash sale", "Ghi thêm một giao dịch bán thu tiền"),
        p("Assume it is identical to new stock", "Coi như hàng mới nguyên"),
      ),
    ],
  },
];

const medium = [
  {
    key: "entry",
    cases: issues.map(([q, dr, cr, wrongDr, wrongCr]) =>
      both(
        p(
          `${q[0]}. Which two lines belong in the entry?`,
          `${q[1]}. Chọn hai dòng đúng trong bút toán.`,
        ),
        debit(dr),
        credit(cr),
        debit(wrongDr),
        credit(wrongCr),
      ),
    ),
  },
  {
    key: "net-gross",
    cases: netSales.map(([sales, refund, cost]) =>
      both(
        units(
          `Sales are ${sales}, customer returns at selling price are ${refund}, and cost of goods sold net of the returned cost is ${cost}. Which two results are correct?`,
          `Doanh thu bán hàng ${sales}, hàng bán bị trả lại theo giá bán ${refund}, giá vốn hàng bán sau khi đã trừ giá vốn hàng trả lại ${cost}. Hai kết quả nào đúng?`,
        ),
        p(
          `Net sales are ${sales - refund}`,
          `Doanh thu thuần ${sales - refund}`,
        ),
        p(
          `Gross profit is ${sales - refund - cost}`,
          `Lợi nhuận gộp ${sales - refund - cost}`,
        ),
        p(`Gross profit is ${sales - cost}`, `Lợi nhuận gộp ${sales - cost}`),
        p(`Net sales are ${sales - cost}`, `Doanh thu thuần ${sales - cost}`),
      ),
    ),
  },
  {
    key: "fifo-layer",
    cases: valueInputs.map(([lot, old, recent, sold]) =>
      both(
        units(
          `Opening stock and the new lot each contain ${lot} units. Opening cost is ${old} per unit, new lot cost is ${recent}. The shop sells ${sold} units after receiving the lot. Choose two FIFO results.`,
          `Tồn đầu kỳ và lô nhập mới mỗi nhóm có ${lot} đơn vị. Đơn giá tồn đầu kỳ ${old}, đơn giá lô mới ${recent}. Sau khi nhập, cửa hàng bán ${sold} đơn vị. Chọn hai kết quả theo FIFO.`,
        ),
        p(
          `Cost of goods sold is ${lot * old + (sold - lot) * recent}`,
          `Giá vốn hàng bán ${lot * old + (sold - lot) * recent}`,
        ),
        p(
          `Ending inventory is ${(2 * lot - sold) * recent}`,
          `Hàng tồn cuối kỳ ${(2 * lot - sold) * recent}`,
        ),
        p(
          `Ending inventory is ${(2 * lot - sold) * old}`,
          `Hàng tồn cuối kỳ ${(2 * lot - sold) * old}`,
        ),
        p(
          `Cost of goods sold is ${sold * recent}`,
          `Giá vốn hàng bán ${sold * recent}`,
        ),
      ),
    ),
  },
  {
    key: "interpretation",
    cases: [
      both(
        p(
          "Which two checks help reconcile a perpetual stock schedule?",
          "Hai việc nào giúp đối chiếu sổ hàng theo kê khai thường xuyên?",
        ),
        p(
          "Compare expected stock with a dated count",
          "So hàng dự kiến còn với kiểm kê có ngày",
        ),
        p(
          "Trace cost layers against receiving records",
          "Đối chiếu giá vốn theo lô với chứng từ nhập",
        ),
        p(
          "Assign selling price to all returned goods",
          "Dùng giá bán để nhập lại mọi hàng trả",
        ),
        p(
          "Call every shortage a sale",
          "Ghi mọi chênh lệch thiếu thành bán hàng",
        ),
      ),
      both(
        p(
          "Which two statements correctly compare the systems?",
          "Hai nhận định nào so sánh đúng hai phương pháp theo dõi hàng?",
        ),
        p(
          "Perpetual posting updates inventory for each sale",
          "Kê khai thường xuyên cập nhật tồn kho theo từng lần bán",
        ),
        p(
          "Periodic costing waits until the end of the period",
          "Kiểm kê định kỳ tính giá vốn khi đến cuối kỳ",
        ),
        p(
          "Periodic accounting never records sales",
          "Kiểm kê định kỳ không ghi doanh thu",
        ),
        p(
          "A perpetual ledger guarantees the count is exact",
          "Kê khai thường xuyên bảo đảm số kiểm kê luôn đúng",
        ),
      ),
      both(
        p(
          "Why do two stores with the same net sales sometimes report different gross margins? Select two possible reasons.",
          "Vì sao hai cửa hàng cùng doanh thu thuần vẫn có thể có tỷ suất lãi gộp khác nhau? Chọn hai lý do có thể xảy ra.",
        ),
        p("Their purchase costs differ", "Giá mua hàng của họ khác nhau"),
        p(
          "Their cost-flow methods differ",
          "Họ dùng cách tính giá xuất kho khác nhau",
        ),
        p(
          "One firm changed its owner password",
          "Một cửa hàng đổi mật khẩu của chủ",
        ),
        p("One firm repaid loan principal", "Một cửa hàng trả nợ gốc"),
      ),
      both(
        p(
          "A customer returns a saleable unit. What two figures decline when the return is fully posted under a perpetual system?",
          "Khách trả một đơn vị còn bán được. Khi ghi đủ bút toán theo kê khai thường xuyên, hai chỉ tiêu nào giảm?",
        ),
        p("Net sales", "Doanh thu thuần"),
        cogs,
        inventory,
        ap,
      ),
      both(
        p(
          "Which two records help choose the cost to restore for a return from a multi-lot sale?",
          "Hai tài liệu nào giúp xác định giá vốn nhập lại của hàng trả từ đơn đã xuất qua nhiều lô?",
        ),
        p(
          "The issue record linking the item to its original lot",
          "Phiếu xuất chỉ ra lô ban đầu của món hàng",
        ),
        p(
          "The cost layer used when that item was issued",
          "Thông tin giá vốn của lô đã dùng khi xuất món hàng đó",
        ),
        p("The current price tag alone", "Chỉ tem giá bán hiện tại"),
        p("The courier's staff schedule", "Lịch làm việc của đơn vị giao hàng"),
      ),
    ],
  },
];

const timeCases = [
  [10, 10, 6, 10, 20, 33],
  [8, 8, 4, 8, 12, 22],
  [12, 12, 6, 12, 20, 35],
  [6, 6, 4, 6, 14, 27],
  [15, 15, 10, 15, 18, 34],
] as const;
const hard = [
  {
    key: "periodic-cost",
    cases: valueInputs.map(([lot, old, recent, sold]) => {
      const avg = (old + recent) / 2;
      return both(
        units(
          `The store starts with ${lot} units at ${old} each, receives ${lot} more at ${recent}, and sells ${sold} units. No returns or losses. Which two periodic weighted-average values are correct?`,
          `Cửa hàng tồn đầu kỳ ${lot} đơn vị, giá ${old}; nhập thêm ${lot} đơn vị, giá ${recent}; bán ${sold} đơn vị. Không có trả lại hay hao hụt. Chọn hai kết quả theo bình quân cuối kỳ.`,
        ),
        p(
          `Cost of goods sold is ${avg * sold}`,
          `Giá vốn hàng bán ${String(avg * sold).replace(".", ",")}`,
        ),
        p(
          `Ending inventory is ${avg * (2 * lot - sold)}`,
          `Hàng tồn cuối kỳ ${String(avg * (2 * lot - sold)).replace(".", ",")}`,
        ),
        p(
          `Cost of goods sold is ${old * sold}`,
          `Giá vốn hàng bán ${old * sold}`,
        ),
        p(
          `Ending inventory is ${recent * (2 * lot - sold)}`,
          `Hàng tồn cuối kỳ ${recent * (2 * lot - sold)}`,
        ),
      );
    }),
  },
  {
    key: "return-and-margin",
    cases: netSales.map(([sales, refund, initialCost], index) => {
      const restored = [30, 12, 48, 24, 54][index]!;
      return both(
        units(
          `Initial sales are ${sales}, assigned cost before returns is ${initialCost}, a customer receives a ${refund} refund, and the returned saleable goods originally cost ${restored}. Which two corrected results are right?`,
          `Doanh thu bán hàng ban đầu ${sales}, giá vốn trước khi trả hàng ${initialCost}. Hoàn khách ${refund}; hàng nhận lại còn bán được, giá vốn đã xuất ${restored}. Hai kết quả sau khi ghi hàng trả lại nào đúng?`,
        ),
        p(
          `Net cost of goods sold is ${initialCost - restored}`,
          `Giá vốn hàng bán ròng ${initialCost - restored}`,
        ),
        p(
          `Gross profit is ${sales - refund - initialCost + restored}`,
          `Lợi nhuận gộp ${sales - refund - initialCost + restored}`,
        ),
        p(
          `Gross profit is ${sales - refund - initialCost}`,
          `Lợi nhuận gộp ${sales - refund - initialCost}`,
        ),
        p(
          `Net cost of goods sold is ${initialCost - refund}`,
          `Giá vốn hàng bán ròng ${initialCost - refund}`,
        ),
      );
    }),
  },
  {
    key: "dated-average",
    cases: timeCases.map(([open, first, sold, second, oldCost, newCost]) =>
      both(
        units(
          `Opening stock is ${open} units at ${oldCost}. Day 2 receives ${first} at that same cost; day 3 sells ${sold}; day 7 receives ${second} at ${newCost}. There are no other events. Which two statements about the first sale are right?`,
          `Tồn đầu kỳ ${open} đơn vị giá ${oldCost}. Ngày 2 nhập ${first} đơn vị cùng giá; ngày 3 bán ${sold}; ngày 7 nhập ${second} đơn vị giá ${newCost}. Không có nghiệp vụ khác. Hai nhận định nào đúng về lần bán đầu?`,
        ),
        p(
          `Moving-average cost of that sale is ${sold * oldCost}`,
          `Giá vốn bình quân sau mỗi lần nhập của lần bán đó là ${sold * oldCost}`,
        ),
        p(
          "Periodic weighted average includes the day 7 layer",
          "Bình quân cuối kỳ tính cả lô ngày 7",
        ),
        p(
          `Moving-average cost of that sale is ${sold * newCost}`,
          `Giá vốn bình quân sau mỗi lần nhập của lần bán đó là ${sold * newCost}`,
        ),
        p(
          "Under periodic costing the day 7 lot is always excluded for July",
          "Bình quân cuối kỳ tháng 7 luôn bỏ lô ngày 7",
        ),
      ),
    ),
  },
  {
    key: "diagnosis",
    cases: [
      both(
        p(
          "The shop restores a saleable return at selling price, above original cost, but correctly records the refund. Which two balances are wrong?",
          "Cửa hàng nhập lại hàng còn bán được theo giá bán cao hơn giá vốn, nhưng đã hoàn tiền đúng. Hai số liệu nào sai?",
        ),
        p("Inventory is overstated", "Hàng tồn kho bị ghi cao"),
        p("Cost of goods sold is understated", "Giá vốn hàng bán bị ghi thấp"),
        p("The refund is overstated", "Tiền hoàn bị ghi cao"),
        p(
          "Sales before the return are understated",
          "Doanh thu trước khi trả hàng bị ghi thấp",
        ),
      ),
      both(
        p(
          "A perpetual sale records its revenue correctly but misses the entire cost entry. Which two totals are overstated?",
          "Theo kê khai thường xuyên, cửa hàng ghi đúng doanh thu nhưng bỏ sót toàn bộ bút toán giá vốn. Hai chỉ tiêu nào bị ghi cao?",
        ),
        inventory,
        p("Gross profit", "Lợi nhuận gộp"),
        cogs,
        cash,
      ),
      both(
        p(
          "A batch of still-unsold merchandise excludes directly attributable inbound freight that went to delivery expense instead. What two things need correction?",
          "Hàng nhập chưa bán bị bỏ khỏi giá vốn khoản phí trực tiếp đưa hàng về kho do đã ghi nhầm vào chi phí giao hàng. Hai khoản nào cần sửa?",
        ),
        p("Increase inventory cost", "Tăng giá vốn hàng tồn"),
        p(
          "Reduce the wrongly recorded delivery expense",
          "Giảm chi phí giao hàng đã ghi nhầm",
        ),
        p("Reduce inventory cost again", "Giảm giá vốn hàng tồn lần nữa"),
        p("Pay the carrier again", "Trả tiền vận chuyển lần nữa"),
      ),
      both(
        p(
          "Two methods assign different costs to the same July sales, yet prices, sales and payments are unchanged. What two figures can differ?",
          "Hai cách tính phân bổ giá khác nhau cho cùng các lần bán tháng 7, còn giá bán, số lượng bán và thanh toán không đổi. Hai chỉ tiêu nào có thể khác?",
        ),
        p("Ending inventory value", "Giá trị tồn cuối kỳ"),
        p("Gross margin", "Tỷ suất lợi nhuận gộp"),
        p("Net cash collected from customers", "Tiền thực thu ròng từ khách"),
        p("Number of units purchased", "Số đơn vị đã mua"),
      ),
      both(
        p(
          "A perpetual record shows 21 units but the count shows 19. The clerk applies a different cost method and declares the issue solved. What two responses are right?",
          "Sổ kê khai thường xuyên ghi 21 đơn vị nhưng kiểm kê chỉ có 19. Kế toán đổi cách tính giá rồi cho rằng đã xử lý xong. Hai phản hồi nào đúng?",
        ),
        p("The shortage is still two units", "Vẫn thiếu hai đơn vị"),
        p(
          "Check receipts, issues and count records before deciding the correction",
          "Kiểm tra chứng từ nhập, xuất và kiểm kê trước khi sửa",
        ),
        p(
          "A new unit cost replaces count evidence",
          "Đơn giá mới thay được chứng từ kiểm kê",
        ),
        p(
          "Record two units of sales without evidence",
          "Ghi bán hai đơn vị dù không có chứng từ",
        ),
      ),
    ],
  },
];

export const accountingInventoryPool = () =>
  analyticsPool(inventoryId, { easy, medium, hard, match, diagnose });
export const accountingInventoryReview = () =>
  composeAssessment(
    `${inventoryId}-review`,
    [accountingInventoryPool()],
    "SECTION_REVIEW",
  );
