import { readingSection, type Locale } from "../reading-structure";
import {
  lessonRows,
  p,
  textbookMap,
  type TextbookSection,
} from "../textbook-path/model";
import { inventoryWorkshop } from "./inventory-workshop";
import { accountingId, accountingInventoryReadings as book } from "./textbook";

export const inventoryId = `${accountingId}-inventory`;
const title = p(
  "Merchandising, inventory and gross margin",
  "Hàng hóa, hàng tồn kho và tỷ suất lợi nhuận gộp",
);
const section: TextbookSection = {
  moduleId: inventoryId,
  introKey: "introduction",
  coreKeys: [],
  bookRange: p(
    "OpenStax, Chapters 6 and 10: Merchandising transactions and inventory.",
    "OpenStax, Chương 6 và 10: Nghiệp vụ mua bán hàng hóa và hàng tồn kho.",
  ),
  map: p(
    "First separate selling price from inventory cost. Then learn when a purchase or sale reaches the accounts, how a perpetual system differs from a periodic one, and how cost flows affect reported margin. You should already be able to post a basic journal entry. The practice can be done by hand or with a spreadsheet.",
    "Trước hết, phân biệt giá bán với giá vốn hàng hóa. Sau đó tìm hiểu cách định khoản mua bán, sự khác nhau giữa kê khai thường xuyên và kiểm kê định kỳ, và ảnh hưởng của cách tính giá xuất kho đến lợi nhuận gộp. Bạn cần biết định khoản cơ bản. Có thể làm bài trên giấy hoặc bằng bảng tính.",
  ),
  concepts: [
    {
      key: "gross-margin",
      after: "introduction",
      title: p(
        "Inventory, cost of goods sold and gross margin",
        "Hàng tồn kho, giá vốn hàng bán và tỷ suất lợi nhuận gộp",
      ),
      passage: book.commerce,
      focus: p(
        "Compare a service business with a seller of goods. Find the cost that must be deducted before computing gross profit.",
        "So sánh đơn vị cung cấp dịch vụ với đơn vị bán hàng hóa. Xem doanh nghiệp thương mại trừ khoản chi phí nào trước khi tính lợi nhuận gộp.",
      ),
      theory: [
        [
          p(
            "A purchase is not automatically an expense",
            "Mua hàng chưa đồng nghĩa với phát sinh ngay chi phí",
          ),
          p(
            "Merchandise inventory is an asset held for sale. The goods' cost normally starts in inventory and becomes Cost of goods sold when the goods are sold. Use two records for the sale under perpetual accounting: the amount earned at the selling price, and the separate cost assigned to the goods issued. The net amount left in inventory is not measured using the selling price.",
            "Hàng hóa mua để bán là tài sản. Giá vốn lúc đầu nằm trong Hàng tồn kho; khi bán mới chuyển phần giá vốn của số hàng đã bán sang Giá vốn hàng bán. Theo phương pháp kê khai thường xuyên, cần ghi riêng hai phần: doanh thu theo giá bán và giá vốn của hàng đã xuất. Không dùng giá bán để định giá số hàng còn trong kho.",
          ),
        ],
        [
          p(
            "Gross profit is an amount; gross margin is a rate",
            "Lợi nhuận gộp là số tiền; tỷ suất lợi nhuận gộp là tỷ lệ",
          ),
          p(
            "In the unit exercises, net sales = sales minus customer returns and any stated sales reductions. Gross profit = net sales − cost of goods sold. When net sales are positive, gross margin = gross profit ÷ net sales. A shop that sells 500 and has cost of goods sold of 350 makes gross profit of 150 and a margin of 30%, before costs such as selling and administration. Neither measure is the amount of cash collected or the final profit after other expenses.",
            "Trong bài, doanh thu thuần bằng doanh thu bán hàng trừ hàng bán bị trả lại và các khoản giảm trừ được nêu. Lợi nhuận gộp = doanh thu thuần − giá vốn hàng bán. Khi doanh thu thuần dương, tỷ suất lợi nhuận gộp = lợi nhuận gộp ÷ doanh thu thuần. Nếu doanh thu thuần 500 và giá vốn 350 thì lãi gộp 150, tỷ suất 30%, trước khi trừ chi phí bán hàng và quản lý. Cả hai chỉ tiêu không phải số tiền đã thu hay lợi nhuận cuối cùng sau các chi phí khác.",
          ),
        ],
      ],
    },
    {
      key: "perpetual-periodic",
      after: "introduction",
      title: p(
        "Perpetual and periodic inventory records",
        "Kê khai thường xuyên và kiểm kê định kỳ",
      ),
      passage: book.systems,
      focus: p(
        "Identify when each system updates the inventory balance and records cost of goods sold. Describe what a physical count still contributes in a perpetual system.",
        "Xác định thời điểm mỗi phương pháp cập nhật hàng tồn kho và ghi giá vốn hàng bán. Giải thích vì sao vẫn cần kiểm kê thực tế khi kê khai thường xuyên.",
      ),
      theory: [
        [
          p(
            "When does the ledger update?",
            "Khi nào sổ cập nhật số liệu hàng tồn kho?",
          ),
          p(
            "Perpetual inventory updates the ledger for purchases, sales and returns as they occur. Under periodic accounting, purchases are accumulated separately and ending inventory is established at period-end using a count and a cost assignment method. The revenue for a sale is still recorded when earned. The main timing difference here is when the cost side is updated, not when cash or revenue is recorded.",
            "Kê khai thường xuyên cập nhật sổ hàng tồn kho theo từng lần nhập, bán hoặc trả hàng. Với kiểm kê định kỳ, theo dõi riêng phần mua trong kỳ; đến cuối kỳ kiểm kê và tính giá số hàng tồn để xác định số cuối kỳ. Doanh thu vẫn ghi khi đã bán hàng và đủ điều kiện ghi nhận. Khác biệt chính ở đây là thời điểm cập nhật phần giá vốn, không phải thời điểm thu tiền hay ghi doanh thu.",
          ),
        ],
        [
          p(
            "Reconcile both quantities and costs",
            "Đối chiếu cả số lượng và giá vốn",
          ),
          p(
            "Units available = opening units + units received, net of any supplier returns. Expected units on hand reflect sales and any items customers returned to saleable stock. Compare the resulting quantity with the count; an unrecorded shortage should be investigated rather than called a sale. In the exercises with no losses, cost available for sale = opening inventory cost + net cost of purchases, and it is divided between cost of goods sold and ending inventory.",
            "Số lượng có thể bán bằng tồn đầu kỳ cộng số nhập, sau khi trừ hàng trả lại nhà cung cấp. Khi tính số đáng lẽ còn trong kho, trừ số đã bán và cộng số khách trả lại còn bán được. So số trên sổ với kiểm kê; thiếu hàng chưa rõ nguyên nhân phải kiểm tra, không ghi như một giao dịch bán. Với các bài không có hao hụt, tổng giá vốn hàng có thể bán bằng tồn đầu kỳ cộng giá vốn hàng nhập ròng, rồi phân bổ vào giá vốn hàng bán và tồn cuối kỳ.",
          ),
        ],
      ],
    },
    {
      key: "purchase-sale-return",
      after: "introduction",
      title: p(
        "Post a purchase, a sale, and a return",
        "Ghi sổ mua hàng, bán hàng và hàng khách trả lại",
      ),
      passage: book.purchases,
      focus: p(
        "Find a purchase on credit and a shipping example. Separate total acquisition cost from payment method.",
        "Tìm ví dụ mua chịu và ví dụ có phí vận chuyển. Phân biệt giá vốn nhập kho với cách thanh toán.",
      ),
      companion: {
        passage: book.sales,
        focus: p(
          "Follow both sides of the sale and of the return. Restore saleable inventory at cost, not selling price.",
          "Lần theo hai phần doanh thu và giá vốn khi bán cũng như khi nhận hàng trả lại. Nhập lại hàng còn bán được theo giá vốn, không theo giá bán.",
        ),
      },
      theory: [
        [
          p(
            "What goes into inventory cost?",
            "Khoản nào được tính vào giá vốn nhập kho?",
          ),
          p(
            "In these simple exercises, the purchase price and directly attributable inbound freight are both part of inventory cost; delivery to an already-served customer is not a cost of acquiring the stock. A perpetual credit purchase debits Inventory and credits Accounts payable for the supplier amount. Pay freight with a separate debit to Inventory and credit to Cash if the carrier has already been paid.",
            "Trong các bài đơn giản này, giá mua và phí trực tiếp vận chuyển hàng về kho đều tính vào giá vốn hàng nhập. Phí giao hàng cho khách không phải chi phí đưa hàng về kho. Khi mua chịu theo kê khai thường xuyên, ghi Nợ Hàng tồn kho, Có Phải trả người bán theo số nợ nhà cung cấp. Nếu đã trả tiền vận chuyển hàng về kho, ghi riêng Nợ Hàng tồn kho, Có Tiền.",
          ),
        ],
        [
          p(
            "Record selling price and cost separately",
            "Ghi riêng phần giá bán và phần giá vốn",
          ),
          p(
            "At sale, debit Cash or Accounts receivable and credit Sales for the selling price; debit Cost of goods sold and credit Inventory for the assigned cost. If the customer returns saleable goods, use a separate Sales returns account to reduce net sales and credit Cash or Accounts receivable at the amount refunded or credited. Restore Inventory and reverse Cost of goods sold at the documented cost of the returned item. A damaged item is not assumed to be fully saleable; its condition needs separate review.",
            "Khi bán, ghi Nợ Tiền hoặc Phải thu khách hàng và Có Doanh thu theo giá bán; ghi Nợ Giá vốn hàng bán và Có Hàng tồn kho theo giá vốn đã xác định. Nếu khách trả lại hàng còn bán được, dùng tài khoản Hàng bán bị trả lại để giảm doanh thu thuần, đồng thời ghi Có Tiền hoặc Phải thu theo số hoàn hoặc giảm nợ cho khách. Nhập lại hàng và giảm Giá vốn hàng bán theo giá vốn đã xuất của món hàng. Nếu hàng hỏng, cần kiểm tra tình trạng; không tự giả định còn bán được như hàng nguyên vẹn.",
          ),
        ],
      ],
    },
    {
      key: "cost-flow",
      after: "introduction",
      title: p(
        "FIFO, periodic average and moving average",
        "FIFO, bình quân cuối kỳ và bình quân sau mỗi lần nhập",
      ),
      passage: book.assumptions,
      focus: p(
        "Distinguish an assumption about which costs are assigned from the physical order in which items are shipped. Focus on FIFO and weighted average.",
        "Phân biệt giả định về thứ tự tính giá với thứ tự xuất hàng thực tế. Tập trung vào nhập trước, xuất trước và bình quân gia quyền.",
      ),
      companion: {
        passage: book.periodic,
        focus: p(
          "Compute the weighted unit cost from total cost and total units in the worked periodic example.",
          "Trong ví dụ kiểm kê định kỳ, lấy tổng giá vốn chia tổng số đơn vị để tìm giá bình quân gia quyền.",
        ),
      },
      theory: [
        [
          p(
            "The same goods can be assigned different costs",
            "Cùng số hàng nhưng có thể được phân bổ giá vốn khác nhau",
          ),
          p(
            "FIFO assigns the oldest available costs to units sold; ending inventory typically contains newer costs. FIFO is a cost-flow rule, not proof of the order in which a worker physically picked items. With rising purchase costs and no other changes, FIFO commonly produces lower cost of goods sold and higher gross profit than average costing for the same sales. The comparison can change when purchase prices fall or costs and volumes vary.",
            "FIFO (nhập trước, xuất trước) dùng giá vốn của lô cũ nhất còn trên sổ để tính giá xuất; hàng tồn cuối kỳ thường còn giá của các lô mới hơn. Đây là quy tắc tính giá, không chứng minh nhân viên đã lấy đúng hộp cũ nhất ra giao. Khi giá mua tăng và các yếu tố khác giữ nguyên, FIFO thường cho giá vốn thấp hơn và lãi gộp cao hơn bình quân với cùng lượng bán. Kết quả có thể thay đổi khi giá mua giảm hoặc lượng nhập, mức giá biến động.",
          ),
        ],
        [
          p(
            "Use units as weights, and respect the date",
            "Bình quân theo số lượng và đúng mốc thời gian",
          ),
          p(
            "Periodic weighted average divides cost available for the period by units available. Moving average under perpetual accounting recomputes the average after each purchase using the cost and units already on hand plus the new lot. Apply the current average at sale; do not go back and reprice an earlier sale after a later purchase. Carry sufficient precision and round the final reported figures, unless an exercise specifies a different convention.",
            "Bình quân cuối kỳ lấy tổng giá vốn hàng có thể bán trong kỳ chia cho tổng số đơn vị tương ứng. Bình quân sau mỗi lần nhập lấy tổng giá trị và số lượng còn ngay trước lần nhập, cộng số liệu của lô mới rồi tính giá bình quân mới. Khi bán, dùng giá đang có tại thời điểm xuất kho; lần nhập sau không làm thay đổi giá của lần xuất trước. Giữ đủ chữ số khi tính và chỉ làm tròn ở kết quả, trừ khi đề quy định cách khác.",
          ),
        ],
      ],
    },
    {
      key: "compare-outputs",
      after: "introduction",
      title: p(
        "Verify the cost schedule and explain changes in margin",
        "Kiểm tra bảng giá vốn và giải thích chênh lệch lãi gộp",
      ),
      passage: book.perpetual,
      focus: p(
        "Follow the moving-average calculation after a receipt and check which rate the next sale uses.",
        "Theo dõi phép tính bình quân sau một lần nhập và kiểm tra giá nào được dùng cho lần xuất tiếp theo.",
      ),
      theory: [
        [
          p(
            "Two reconciliations answer two questions",
            "Hai phép đối chiếu trả lời hai câu hỏi khác nhau",
          ),
          p(
            "A quantity reconciliation checks whether the unit flow matches physical stock; a cost reconciliation checks whether the opening and incoming costs were fully assigned to inventory and goods sold. In a case with no shrinkage or write-downs, both should reconcile. A wrong cost method can still give the right count; the cost layers and unit costs must be checked independently.",
            "Đối chiếu số lượng để xem luồng nhập, xuất có khớp số kiểm kê không. Đối chiếu giá vốn để xem toàn bộ giá trị tồn đầu kỳ và hàng nhập đã được phân bổ đủ cho hàng bán và hàng còn lại chưa. Khi không có hao hụt hay giảm giá trị, cả hai phép đối chiếu đều phải khớp. Dùng sai phương pháp vẫn có thể ra đúng số hộp, nên cần kiểm tra thêm lô hàng và đơn giá xuất kho.",
          ),
        ],
        [
          p(
            "A higher accounting margin is not new cash",
            "Tỷ suất lãi gộp cao hơn không tạo thêm tiền",
          ),
          p(
            "When two methods are applied to the same events, they can change cost of goods sold, ending inventory and gross profit without changing the number of goods sold, their prices, the customer's refund or the timing of payments. Label the cost method when comparing margins. Also check selling prices and the mix of products before blaming a margin change on inventory cost alone.",
            "Với cùng nghiệp vụ, hai cách tính giá có thể cho giá vốn, hàng tồn và lãi gộp khác nhau mà không làm thay đổi số lượng bán, giá bán, số tiền hoàn hay lúc thanh toán. Khi so tỷ suất lãi gộp, cần nêu rõ cách tính giá vốn. Nếu tỷ suất đổi giữa hai kỳ, cũng xem giá bán và cơ cấu mặt hàng, không vội quy hết cho giá vốn.",
          ),
        ],
      ],
    },
  ],
  review: [
    [
      p(
        "Why does inventory stay an asset after purchase?",
        "Vì sao hàng mua về còn nằm trong tài sản?",
      ),
      p(
        "It is held for sale and has not yet been charged to cost of goods sold. Selling it transfers the assigned cost out of Inventory into expense.",
        "Hàng còn giữ để bán, chưa phải giá vốn của hàng đã bán. Khi bán mới chuyển giá vốn tương ứng từ Hàng tồn kho sang chi phí Giá vốn hàng bán.",
      ),
    ],
    [
      p(
        "Which cost belongs in inventory: freight to receive the goods or delivery to a customer?",
        "Khoản nào vào giá vốn nhập kho: phí đưa hàng về kho hay phí giao hàng cho khách?",
      ),
      p(
        "The inbound freight belongs in the acquisition cost under the unit's assumptions. Customer delivery is not cost of acquiring stock.",
        "Theo giả định của bài, phí đưa hàng về kho được tính vào giá vốn nhập. Phí giao hàng cho khách không phải chi phí để có hàng trong kho.",
      ),
    ],
    [
      p(
        "A saleable item is returned. Why are two amounts needed?",
        "Khách trả lại hàng còn bán được. Vì sao cần hai mức tiền?",
      ),
      p(
        "Reverse the selling price against net sales and the customer's cash or receivable. Restore inventory and reduce cost of goods sold using the original assigned cost.",
        "Giảm doanh thu thuần và hoàn tiền hoặc giảm phải thu theo giá bán. Nhập lại kho và giảm giá vốn hàng bán theo giá vốn đã xuất.",
      ),
    ],
    [
      p(
        "Can a purchase on 20 July alter the moving-average cost of a 15 July sale?",
        "Lô nhập ngày 20/7 có đổi giá vốn bình quân của hàng xuất ngày 15/7 không?",
      ),
      p(
        "Not under perpetual moving average. The 15 July sale uses the average already available at that date. A periodic average for July would include the purchase on the 20th.",
        "Không, nếu dùng bình quân sau mỗi lần nhập. Lần xuất ngày 15/7 dùng giá bình quân có tại thời điểm đó. Nếu tính bình quân cả tháng 7 thì có dùng lô nhập ngày 20/7.",
      ),
    ],
    [
      p(
        "Does a correct item count prove the gross margin is right?",
        "Kiểm kê đúng số lượng có chứng minh tỷ suất lợi nhuận gộp đúng không?",
      ),
      p(
        "No. Cost per item, which layer was issued, recorded returns and net sales also need checking. The count confirms quantities, not how their costs were assigned.",
        "Không. Còn phải kiểm tra đơn giá, lô hàng tính vào giá vốn, hàng khách trả lại và doanh thu thuần. Kiểm kê xác nhận số lượng, không xác nhận cách phân bổ giá vốn.",
      ),
    ],
  ],
  reviewLinks: [book.practice],
};

const { texts, review } = lessonRows(section);
function intro(lang: Locale) {
  return [
    textbookMap(section, lang),
    readingSection(
      p("Learning outcomes", "Kết quả cần đạt"),
      p(
        "- Distinguish net sales, cost of goods sold, gross profit and gross margin.\n- Post inventory changes for a purchase, a sale and a saleable return.\n- Compare FIFO and both average methods while reconciling units and cost.",
        "- Phân biệt doanh thu thuần, giá vốn hàng bán, lợi nhuận gộp và tỷ suất lợi nhuận gộp.\n- Định khoản biến động hàng tồn kho khi mua, bán và nhận hàng trả lại còn có thể bán.\n- So sánh FIFO với hai cách tính bình quân, đồng thời đối chiếu số lượng và giá vốn.",
      )[lang],
      lang,
    ),
  ].join("\n\n");
}

export const accountingInventory = {
  id: inventoryId,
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
      key: "july-inventory-workshop",
      title: "Workshop: Reconcile July stock and margin",
      titleVi: "Thực hành: Đối chiếu hàng tồn và lãi gộp tháng 7",
      content: inventoryWorkshop(0),
      contentVi: inventoryWorkshop(1),
      estimatedMinutes: 32,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
