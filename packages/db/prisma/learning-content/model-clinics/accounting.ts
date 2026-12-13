import { node, p, value } from "../lesson-figures/model";
import { fptFiling, section, type Clinic } from "./model";

export const accountingClinics = [
  {
    key: "cut-off",
    module: "principles-of-accounting-adjustments",
    lesson: "textbook-period-cut-off-v1",
    title: p(
      "One service contract across three month-ends",
      "Theo dõi một hợp đồng dịch vụ qua ba kỳ kế toán",
    ),
    opening: p(
      "Trace a customer's advance across three periods. For each date, identify cash, the obligation to deliver service and the revenue earned during that period.",
      "Theo dõi khoản khách hàng trả trước qua ba kỳ. Ở mỗi mốc, xác định số tiền đã nhận, nghĩa vụ cung cấp dịch vụ còn lại và phần doanh thu đã thực hiện trong kỳ.",
    ),
    theory: [
      section(
        p("The recognition event", "Sự kiện làm phát sinh ghi nhận"),
        p(
          "Accrual accounting records revenue when the service has been provided, not simply when cash arrives. Cash received in advance creates a liability: the firm still owes service. If the customer pays later instead, completing the service may first create a receivable; collection later reduces that receivable. Both cases recognize revenue on the service date in this simplified example.",
          "Kế toán dồn tích ghi nhận doanh thu khi doanh nghiệp đã cung cấp dịch vụ, không chỉ vì tiền đã về. Nhận tiền trước làm phát sinh một khoản nợ phải trả vì doanh nghiệp vẫn còn nghĩa vụ cung cấp dịch vụ. Nếu khách trả sau, khi hoàn thành dịch vụ có thể phải ghi nhận khoản phải thu trước; lúc thu tiền, khoản phải thu giảm. Trong ví dụ đơn giản này, hai cách thanh toán đều ghi nhận doanh thu vào kỳ thực hiện dịch vụ.",
        ),
      ),
      section(
        p(
          "Reconcile the opening and closing liability",
          "Đối chiếu số dư nghĩa vụ đầu kỳ và cuối kỳ",
        ),
        p(
          "For one advance, closing unearned revenue equals the opening liability plus newly deferred cash, less revenue earned from that liability. When recognizing the earned amount, debit the liability and credit revenue. A common error is to book a second debit to cash at period end even though collection happened earlier.",
          "Với khoản trả trước, số dư doanh thu chưa thực hiện cuối kỳ bằng số dư đầu kỳ cộng tiền mới nhận nhưng chưa cung cấp dịch vụ, trừ phần doanh thu đã thực hiện. Khi ghi nhận phần dịch vụ đã hoàn thành, ghi Nợ tài khoản doanh thu chưa thực hiện và ghi Có doanh thu. Lỗi thường gặp là ghi Nợ tiền thêm lần nữa vào cuối kỳ dù đã ghi nhận lúc thu tiền.",
        ),
      ),
    ],
    figure: {
      kind: "flow",
      title: p(
        "Advance, performance, then close",
        "Nhận trước, thực hiện dịch vụ, rồi khóa sổ",
      ),
      caption: p(
        "Each step follows the same contract. Amounts are millions of VND; the January and February entries do not touch cash.",
        "Ba bước thuộc cùng một hợp đồng. Đơn vị triệu đồng; bút toán tháng 1 và 2 không ghi vào tài khoản tiền.",
      ),
      steps: [
        node(
          p("December: collect 24", "Tháng 12: thu 24"),
          p(
            "Debit Cash 24; credit Unearned revenue 24.",
            "Nợ Tiền 24; Có Doanh thu chưa thực hiện 24.",
          ),
        ),
        node(
          p("January: deliver half", "Tháng 1: thực hiện một nửa"),
          p(
            "Debit Unearned revenue 12; credit Revenue 12.",
            "Nợ Doanh thu chưa thực hiện 12; Có Doanh thu 12.",
          ),
        ),
        node(
          p("February: complete", "Tháng 2: hoàn thành"),
          p(
            "Recognize 12 more; liability falls to zero.",
            "Ghi thêm 12 doanh thu; nghĩa vụ còn lại bằng 0.",
          ),
        ),
      ],
    },
    worked: p(
      "A maintenance company collects VND 24 million in December for equal services in January and February. Assume no service in December, no tax and no refund. At 31 December, cash has increased by 24 and unearned revenue is 24; December revenue is zero. At 31 January the remaining liability is 12 and January revenue is 12. In February, revenue increases by another 12 for that month and the remaining liability is zero.",
      "Doanh nghiệp bảo trì thu trước 24 triệu đồng trong tháng 12 cho hai phần dịch vụ bằng nhau vào tháng 1 và 2. Giả sử tháng 12 chưa cung cấp dịch vụ, không tính thuế và không hoàn tiền. Ngày 31/12, tiền tăng 24 triệu, doanh thu chưa thực hiện là 24 triệu và doanh thu tháng 12 bằng 0. Ngày 31/1, nghĩa vụ còn 12 triệu và doanh thu tháng 1 là 12 triệu. Tháng 2 ghi nhận thêm 12 triệu doanh thu và không còn nghĩa vụ chưa thực hiện.",
    ),
    task: p(
      "Change only the payment date to 15 March. Draw the January, February and March entries; which balance now reaches 24 million at the end of February?",
      "Chỉ đổi ngày thanh toán thành ngày 15/3. Lập các bút toán tháng 1, 2 và 3. Tài khoản nào có số dư 24 triệu đồng cuối tháng 2?",
    ),
    solution: p(
      "January and February: debit Receivables 12 and credit Revenue 12 each month. Receivables reach 24 at the end of February. March: debit Cash 24 and credit Receivables 24; do not recognize the same revenue again.",
      "Tháng 1 và 2: mỗi tháng ghi Nợ Phải thu 12 triệu và Có Doanh thu 12 triệu. Cuối tháng 2, phải thu là 24 triệu. Tháng 3 ghi Nợ Tiền 24 triệu và Có Phải thu 24 triệu, không ghi nhận lại doanh thu.",
    ),
    sources: [
      {
        label: p(
          "OpenStax: principles and timing of adjusting entries",
          "OpenStax: Nguyên tắc và thời điểm lập bút toán điều chỉnh",
        ),
        url: "https://openstax.org/books/principles-financial-accounting/pages/4-1-explain-the-concepts-and-guidelines-affecting-adjusting-entries",
      },
    ],
    check: {
      prompt: p(
        "A firm receives 30 million VND for three equal months of service. It has delivered one month at reporting date. What remains as a liability?",
        "Doanh nghiệp nhận trước 30 triệu đồng cho ba tháng dịch vụ có giá trị bằng nhau. Đến ngày lập báo cáo đã thực hiện một tháng. Nghĩa vụ còn lại là bao nhiêu?",
      ),
      options: [
        p("10 million VND", "10 triệu đồng"),
        p("30 million VND", "30 triệu đồng"),
        p("20 million VND", "20 triệu đồng"),
      ],
      correct: 2,
    },
  },
  {
    key: "inventory-bridge",
    module: "principles-of-accounting-inventory",
    lesson: "textbook-cost-flow-v1",
    title: p(
      "Inventory: allocate cost first, test recoverability second",
      "Hàng tồn kho: phân bổ giá gốc trước, kiểm tra giá trị thu hồi sau",
    ),
    opening: p(
      "Use a two-lot inventory ledger to distinguish cost of sales from an inventory write-down. Then identify gross inventory, the provision and the net balance in FPT’s filing.",
      "Dùng thẻ kho hai lô để phân biệt giá vốn hàng bán với khoản giảm giá hàng tồn kho. Sau đó tìm giá gốc, dự phòng và giá trị thuần trên báo cáo FPT.",
    ),
    theory: [
      section(
        p(
          "Cost allocation does not revalue what is left",
          "Phân bổ giá gốc không phải là đánh giá lại hàng còn tồn",
        ),
        p(
          "FIFO assigns the cost of earlier purchases to units sold first; a weighted average assigns a common cost under the stated averaging method. These are cost-flow assumptions, not necessarily the physical movement of units. Under the simplified periodic example, goods available at cost = cost of sales + ending inventory at cost.",
          "FIFO tính giá vốn hàng xuất bán theo đơn giá của lô nhập trước; phương pháp bình quân dùng một đơn giá theo cách tính bình quân đã chọn. Đây là giả định về cách phân bổ giá gốc, không nhất thiết giống thứ tự xuất hàng thực tế. Trong ví dụ kiểm kê định kỳ đơn giản, giá gốc hàng có thể bán bằng giá vốn hàng bán cộng giá gốc hàng còn tồn cuối kỳ.",
        ),
      ),
      section(
        p(
          "Recoverability is a separate test",
          "Kiểm tra khả năng thu hồi là bước riêng",
        ),
        p(
          "Net realizable value (NRV) is the estimated selling price less the estimated costs to complete and sell. A write-down reduces carrying value where NRV is below cost; it does not change which purchase costs were allocated to sales. First fix the costing method and quantities, then compare cost with NRV for the remaining stock under the relevant policy.",
          "Giá trị thuần có thể thực hiện được là giá bán ước tính trừ chi phí ước tính để hoàn thiện và bán hàng. Nếu giá trị thuần thấp hơn giá gốc, ghi giảm giá trị còn lại; bước này không làm thay đổi giá gốc của các đơn vị đã bán. Trước hết xác định số lượng và phương pháp tính giá, sau đó mới đối chiếu giá gốc với giá trị thuần của hàng còn tồn theo chính sách áp dụng.",
        ),
      ),
    ],
    figure: {
      kind: "matrix",
      title: p(
        "The same sale under two cost assumptions",
        "Cùng một giao dịch bán dưới hai giả định về giá gốc",
      ),
      caption: p(
        "Illustration: buy 10 units at 100 and 10 at 120; sell 12. Values in thousand VND. Ending inventory contains eight units.",
        "Ví dụ: mua 10 đơn vị giá 100, 10 đơn vị giá 120 rồi bán 12 đơn vị. Đơn vị tính nghìn đồng. Cuối kỳ còn 8 đơn vị.",
      ),
      corner: p("Measurement", "Chỉ tiêu"),
      columns: [value("FIFO"), p("Weighted average", "Bình quân")],
      rows: [
        {
          label: p("Goods available at cost", "Giá gốc hàng có thể bán"),
          cells: [value("2 200"), value("2 200")],
        },
        {
          label: p("Cost of 12 units sold", "Giá vốn 12 đơn vị đã bán"),
          cells: [value("1 240"), value("1 320")],
        },
        {
          label: p("Ending stock at cost", "Giá gốc hàng tồn cuối kỳ"),
          cells: [value("960"), value("880")],
        },
        {
          label: p(
            "Net ending stock at NRV 105 per unit",
            "Giá trị còn lại nếu NRV là 105/đơn vị",
          ),
          cells: [value("840"), value("840")],
          tone: "result",
        },
      ],
    },
    worked: p(
      "The two methods produce the same ending carrying value of 840 in this particular example, but require different write-downs: 120 under FIFO and 40 under weighted average. In FPT’s audited 2025 balance sheet, gross inventory of about VND 2,277.4 billion less provision of about VND 83.6 billion yields about VND 2,193.8 billion net. You cannot recover the purchase-lot costs or infer the period’s expense from those balances alone.",
      "Trong ví dụ này, cả hai cách cho cùng giá trị còn lại 840 nhưng mức ghi giảm khác nhau: FIFO giảm 120, bình quân giảm 40. Trên bảng cân đối kế toán hợp nhất đã kiểm toán năm 2025 của FPT, giá gốc hàng tồn kho khoảng 2.277,4 tỷ đồng trừ dự phòng khoảng 83,6 tỷ đồng, còn khoảng 2.193,8 tỷ đồng. Chỉ từ các số dư đó không thể suy ra đơn giá từng lô hoặc chi phí dự phòng trong kỳ.",
    ),
    task: p(
      "Using the same purchases and sales, set NRV to 115 thousand per unit instead of 105. Compute both write-downs and explain why the results differ.",
      "Giữ nguyên lượng mua và bán nhưng đổi NRV từ 105 thành 115 nghìn đồng mỗi đơn vị. Tính khoản ghi giảm theo hai phương pháp và giải thích vì sao kết quả khác nhau.",
    ),
    solution: p(
      "NRV totals 8 × 115 = 920. Under FIFO, write down 960 − 920 = 40. Under weighted average, cost 880 is already below 920, so the write-down is zero. Higher NRV does not permit increasing inventory above cost in this example.",
      "NRV của hàng tồn là 8 × 115 = 920. Theo FIFO, ghi giảm 960 − 920 = 40. Theo bình quân, giá gốc 880 đã thấp hơn 920 nên không ghi giảm. NRV cao hơn giá gốc không phải là căn cứ ghi tăng hàng tồn trong ví dụ này.",
    ),
    sources: [
      {
        label: p(
          "OpenStax: inventory valuation and cost-flow assumptions",
          "OpenStax: Định giá hàng tồn kho và giả định về luân chuyển giá gốc",
        ),
        url: "https://openstax.org/books/principles-financial-accounting/pages/10-1-describe-and-demonstrate-the-basic-inventory-valuation-methods-and-their-cost-flow-assumptions",
      },
      {
        label: p(
          "FPT audited FY2025 consolidated balance sheet: codes 140, 141 and 149",
          "FPT: Bảng cân đối kế toán hợp nhất 2025 đã kiểm toán, mã số 140, 141 và 149",
        ),
        url: fptFiling + "#page=165",
      },
    ],
    check: {
      prompt: p(
        "Ending inventory costs 540 million VND. Estimated sales proceeds are 560 million and the cost to complete and sell is 45 million. How much is the write-down?",
        "Giá gốc hàng tồn là 540 triệu đồng. Tiền bán ước tính 560 triệu, chi phí hoàn thiện và bán là 45 triệu. Cần ghi giảm bao nhiêu?",
      ),
      options: [
        p("25 million VND", "25 triệu đồng"),
        p("No write-down", "Không ghi giảm"),
        p("45 million VND", "45 triệu đồng"),
      ],
      correct: 0,
    },
  },
  {
    key: "cash-reconciliation",
    module: "principles-of-accounting-cash-flow",
    lesson: "textbook-indirect-method-v1",
    title: p(
      "Reconcile the cash statement to closing cash",
      "Đối chiếu báo cáo lưu chuyển tiền tệ với số dư tiền cuối kỳ",
    ),
    opening: p(
      "Explain the signs of working-capital adjustments, then reconcile FPT’s operating, investing and financing totals plus the exchange-rate effect to closing cash.",
      "Giải thích dấu cộng, trừ khi điều chỉnh vốn lưu động, rồi đối chiếu dòng tiền kinh doanh, đầu tư, tài chính và ảnh hưởng tỷ giá trên báo cáo FPT với số dư tiền cuối kỳ.",
    ),
    theory: [
      section(
        p(
          "How the indirect method works",
          "Phương pháp gián tiếp thực hiện thế nào?",
        ),
        p(
          "Start with the profit measure shown in the filing. Reverse noncash charges and gains or losses whose cash effect is reported elsewhere, then adjust for timing differences in operating assets and liabilities. An increase in trade receivables usually means less cash has been collected than the related revenue recognized, so subtract it in the bridge. An increase in operating payables usually means some recognized costs have not been paid, so add it. Use the cash-flow reconciliation, not just changes in consolidated balance-sheet lines that may also reflect acquisitions or currency.",
          "Bắt đầu từ chỉ tiêu lợi nhuận nêu trên báo cáo. Loại ảnh hưởng của chi phí không dùng tiền và phần lãi, lỗ có dòng tiền trình bày ở mục khác; sau đó điều chỉnh chênh lệch do thời điểm ghi nhận tài sản và nợ phục vụ kinh doanh. Phải thu tăng thường cho thấy tiền thu chưa theo kịp doanh thu đã ghi nhận, nên điều chỉnh giảm. Phải trả phục vụ kinh doanh tăng thường nghĩa là một phần chi phí đã ghi nhưng chưa trả tiền, nên điều chỉnh tăng. Dùng số liệu điều chỉnh trên báo cáo lưu chuyển tiền tệ, thay vì chỉ lấy chênh lệch số dư có thể chịu ảnh hưởng từ hợp nhất hoặc tỷ giá.",
        ),
      ),
      section(
        p("Cash flows and currency effects", "Dòng tiền và ảnh hưởng tỷ giá"),
        p(
          "Opening cash plus net operating, investing and financing flows does not always equal reported closing cash. The exchange-rate effect on cash held in other currencies is shown separately; it changes the reporting-currency amount without being another operating, investing or financing cash transaction.",
          "Tiền đầu kỳ cộng ba dòng tiền thuần kinh doanh, đầu tư và tài chính chưa chắc bằng tiền cuối kỳ trên báo cáo. Ảnh hưởng tỷ giá đối với tiền giữ bằng ngoại tệ được trình bày riêng: khoản này làm thay đổi giá trị quy đổi sang đồng tiền báo cáo nhưng không phải một giao dịch thu chi kinh doanh, đầu tư hay tài chính mới.",
        ),
      ),
    ],
    figure: {
      kind: "matrix",
      title: p(
        "FPT’s cash reconciliation for 2025",
        "Đối chiếu số dư tiền của FPT năm 2025",
      ),
      caption: p(
        "Audited consolidated numbers, billion VND rounded to three decimals. Cash means cash and cash equivalents.",
        "Số liệu hợp nhất đã kiểm toán, đơn vị tỷ đồng, làm tròn đến ba chữ số thập phân. Tiền ở đây gồm tiền và các khoản tương đương tiền.",
      ),
      corner: p("Cash bridge", "Các bước đối chiếu"),
      columns: [p("Billion VND", "Tỷ đồng")],
      rows: [
        {
          label: p("Opening balance", "Số dư đầu kỳ"),
          cells: [value("9 315.440")],
        },
        {
          label: p(
            "Net cash movement before FX",
            "Lưu chuyển tiền thuần trước ảnh hưởng tỷ giá",
          ),
          cells: [value("+1 312.623")],
        },
        {
          label: p("Exchange-rate effect", "Ảnh hưởng thay đổi tỷ giá"),
          cells: [value("−105.958")],
        },
        {
          label: p("Closing balance", "Số dư cuối kỳ"),
          cells: [value("10 522.106")],
          tone: "result",
        },
      ],
    },
    worked: p(
      "In the FPT cash-flow statement, the four adjustments for receivables, inventory, payables and prepaid expenses sum to a reduction of about VND 1,249.071 billion. That subtotal is not total operating cash; noncash items, interest paid, taxes and other lines also matter. At the bottom of the statement, the three net activity totals sum to VND 1,312.623 billion before currency effects. Using the unrounded figures reconciles exactly to VND 10,522,105,729,992 closing cash.",
      "Trên báo cáo FPT, cộng bốn dòng điều chỉnh phải thu, hàng tồn kho, phải trả và chi phí trả trước, ta được khoản giảm khoảng 1.249,071 tỷ đồng. Đây chưa phải dòng tiền kinh doanh, vì còn các dòng như khoản phi tiền tệ, tiền trả lãi và tiền nộp thuế. Ở cuối báo cáo, tổng dòng tiền thuần từ ba hoạt động khoảng 1.312,623 tỷ đồng trước ảnh hưởng tỷ giá. Dùng số liệu chưa làm tròn sẽ khớp với tiền cuối kỳ 10.522.105.729.992 đồng.",
    ),
    task: p(
      "Reconcile the final three rows using the original VND figures. If someone leaves out the exchange-rate row, explain how much and in which direction they miss reported closing cash.",
      "Dùng số liệu gốc theo đồng Việt Nam để đối chiếu các dòng cuối. Nếu bỏ dòng ảnh hưởng tỷ giá, kết quả sai bao nhiêu và cao hay thấp hơn số dư cuối kỳ đã công bố?",
    ),
    solution: p(
      "9,315,440,438,884 + 1,312,623,193,814 − 105,957,902,706 = 10,522,105,729,992 VND. Omitting FX overstates closing cash by 105,957,902,706 VND; the effect reported here is negative.",
      "9.315.440.438.884 + 1.312.623.193.814 − 105.957.902.706 = 10.522.105.729.992 đồng. Bỏ ảnh hưởng tỷ giá làm số dư tính được cao hơn 105.957.902.706 đồng vì khoản ảnh hưởng trên báo cáo mang dấu âm.",
    ),
    sources: [
      {
        label: p(
          "FPT audited FY2025 consolidated cash-flow statement",
          "FPT: Báo cáo lưu chuyển tiền tệ hợp nhất 2025 đã kiểm toán",
        ),
        url: fptFiling + "#page=172",
      },
      {
        label: p(
          "OpenStax: cash flows under the indirect method",
          "OpenStax: Lập báo cáo lưu chuyển tiền tệ theo phương pháp gián tiếp",
        ),
        url: "https://openstax.org/books/principles-financial-accounting/pages/16-3-prepare-the-statement-of-cash-flows-using-the-indirect-method",
      },
    ],
    check: {
      prompt: p(
        "Opening cash is 320 million VND, net movement from the three activities is +86 million, and the FX effect is −6 million. What is closing cash?",
        "Tiền đầu kỳ là 320 triệu đồng, lưu chuyển tiền thuần từ ba hoạt động là +86 triệu và ảnh hưởng tỷ giá là −6 triệu. Tiền cuối kỳ bằng bao nhiêu?",
      ),
      options: [
        p("406 million VND", "406 triệu đồng"),
        p("400 million VND", "400 triệu đồng"),
        p("412 million VND", "412 triệu đồng"),
      ],
      correct: 1,
    },
  },
] satisfies readonly Clinic[];
