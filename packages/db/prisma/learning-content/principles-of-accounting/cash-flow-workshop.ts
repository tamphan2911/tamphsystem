import {
  independentPractice,
  readingSection,
  type Locale,
} from "../reading-structure";
import { p } from "../textbook-path/model";

export const flowCase = {
  opening: {
    cash: 40,
    receivables: 30,
    inventory: 50,
    equipment: 100,
    depreciation: 20,
    payables: 35,
    wagesPayable: 5,
    debt: 40,
    currentDebt: 15,
    equity: 120,
  },
  closing: {
    cash: 76,
    receivables: 42,
    inventory: 56,
    equipment: 133,
    depreciation: 24,
    payables: 43,
    wagesPayable: 7,
    debt: 73,
    currentDebt: 20,
    equity: 160,
  },
  income: {
    sales: 220,
    costOfSales: 125,
    wages: 34,
    depreciation: 12,
    disposalGain: 3,
  },
  financing: { newCashLoan: 25, principalRepaid: 10, dividendsPaid: 12 },
  investing: {
    cashPurchase: 35,
    notePurchase: 18,
    disposalCash: 15,
    disposalCost: 20,
    disposalDepreciation: 8,
  },
} as const;

export function cashFlowWorkshop(lang: Locale) {
  const t = (en: string, vi: string) => p(en, vi)[lang];
  const captions = {
    cash: p("Cash", "Tiền"),
    receivables: p("Trade receivables", "Phải thu khách hàng"),
    inventory: p("Inventory", "Hàng tồn kho"),
    equipment: p("Equipment at cost", "Nguyên giá máy móc"),
    depreciation: p(
      "Accumulated depreciation (credit)",
      "Khấu hao lũy kế (dư Có)",
    ),
    payables: p(
      "Trade payables for inventory",
      "Phải trả nhà cung cấp hàng hóa",
    ),
    wagesPayable: p("Wages payable", "Phải trả người lao động"),
    debt: p("Loan principal, total", "Tổng nợ gốc"),
    currentDebt: p(
      "Of that principal, due in the next 12 months",
      "Trong tổng nợ gốc, phần đến hạn trong 12 tháng tới",
    ),
    equity: p("Total equity", "Tổng vốn chủ sở hữu"),
  } as const;
  const balances = [
    t("| Account | Opening | Closing |", "| Khoản mục | Đầu kỳ | Cuối kỳ |"),
    "| --- | ---: | ---: |",
    ...Object.entries(captions).map(([key, label]) => {
      const account = key as keyof typeof captions;
      return `| ${label[lang]} | ${flowCase.opening[account]} | ${flowCase.closing[account]} |`;
    }),
  ].join("\n");
  return [
    readingSection(
      p("One quarter at a wholesale supplier", "Một quý của cơ sở bán buôn"),
      [
        t(
          "All amounts are in **millions of VND**. Assume all sales are on credit and all inventory purchases go through trade payables. There are no returns, receivable write-offs, bad debt allowances, interest, taxes, or other items. Wages are the only cash operating expenses apart from payments to inventory suppliers.",
          "Đơn vị: **triệu đồng**. Giả sử mọi lần bán đều bán chịu; mọi khoản mua hàng đều ghi qua Phải trả người bán. Không có trả hàng, xóa nợ, dự phòng phải thu khó đòi, lãi vay, thuế hay khoản mục khác. Ngoài trả tiền cho nhà cung cấp hàng hóa, tiền lương là khoản chi hoạt động duy nhất.",
        ),
        balances,
        t(
          "Sales were 220, cost of sales 125, wages expense 34, depreciation expense 12, and gain on equipment disposal 3. The business paid cash of 35 for equipment, took equipment worth 18 by signing a note directly with the seller (no cash exchanged), and sold old equipment for cash of 15. The item sold had original cost 20 and accumulated depreciation 8 at sale. It received 25 cash from a separate new loan, repaid principal of 10, and paid a cash dividend of 12 declared in the same quarter. There were no other capital movements.",
          "Doanh thu 220, giá vốn hàng bán 125, chi phí lương 34, khấu hao 12 và lãi thanh lý máy 3. Cơ sở chi 35 mua thiết bị, nhận thêm thiết bị trị giá 18 bằng cách ký giấy nhận nợ trực tiếp với bên bán (không trao đổi tiền) và bán máy cũ thu tiền 15. Máy bán có nguyên giá 20, khấu hao lũy kế 8 tại ngày bán. Cơ sở nhận thêm 25 tiền vay từ hợp đồng khác, trả nợ gốc 10 và trả cổ tức tiền mặt 12 đã công bố trong quý. Không có biến động vốn nào khác.",
        ),
      ].join("\n\n"),
      lang,
    ),
    readingSection(
      p(
        "Reconcile the statement and interpret the ratios",
        "Đối chiếu báo cáo và diễn giải các tỷ số",
      ),
      t(
        "1. Derive cash collected from customers, cash paid to suppliers, and wages paid. Show operating cash flow by the direct method. Reconcile net income to the same result under the indirect method; explain the adjustment for the gain.\n2. Calculate investing and financing cash flows and reconcile ending cash. Identify the noncash transaction and how you would report it separately.\n3. Calculate the closing current ratio, quick ratio, and gross margin. Compare the current ratio at opening with closing and state one limitation of interpreting either date in isolation.",
        "1. Tính tiền thu từ khách, tiền trả nhà cung cấp và tiền lương đã trả. Trình bày lưu chuyển tiền từ hoạt động kinh doanh theo phương pháp trực tiếp. Điều chỉnh lợi nhuận để ra cùng kết quả theo phương pháp gián tiếp; giải thích vì sao phải loại lãi thanh lý.\n2. Tính dòng tiền đầu tư, dòng tiền tài chính và đối chiếu tiền cuối kỳ. Chỉ ra nghiệp vụ không dùng tiền và cách trình bày riêng.\n3. Tính hệ số thanh toán hiện hành, hệ số thanh toán nhanh và tỷ suất lợi nhuận gộp cuối kỳ (tỷ suất gộp tính cho cả quý). So hệ số hiện hành đầu và cuối kỳ; nêu một hạn chế nếu chỉ nhìn một ngày.",
      ),
      lang,
    ),
    "::reading-answer",
    t(
      "**Direct operating cash flow.** Collections = 220 − (42 − 30) = 208. Purchases = 125 + (56 − 50) = 131, so supplier payment = 131 − (43 − 35) = 123. Wages paid = 34 − (7 − 5) = 32. Net operating cash flow = 208 − 123 − 32 = **53**.\n\n**Indirect operating cash flow.** Net income = 220 − 125 − 34 − 12 + 3 = 52. Add 12 depreciation, remove the gain of 3, subtract 12 more receivables and 6 more inventory, and add increases of 8 in trade payables and 2 in wages payable. The result is 52 + 12 − 3 − 12 − 6 + 8 + 2 = **53**. The 15 disposal proceeds belong in investing; the 3 gain is not an additional operating receipt.\n\n**Rest of the statement.** Investing cash flow = 15 − 35 = **−20**. Financing cash flow = 25 − 10 − 12 = **3**. Change in cash = 53 − 20 + 3 = 36; 40 + 36 = **76**. Disclose the equipment acquired for a note of 18 as a noncash investing and financing transaction outside the cash totals. It explains why equipment and debt increased by more than the related cash purchases or loans.\n\n**Ratios.** Current liabilities = 43 + 7 + 20 = 70; current assets = 76 + 42 + 56 = 174. Current ratio ≈ **2.49** (opening 120 ÷ 55 ≈ 2.18). The quick ratio is (76 + 42) ÷ 70 ≈ **1.69**, and gross margin = (220 − 125) ÷ 220 ≈ **43.2%**. The current ratio is based on the reporting date; collection delays or a seasonal stock build can change the picture between dates. Check what made cash rise and when obligations fall due.",
      "**Dòng tiền kinh doanh trực tiếp.** Thu từ khách = 220 − (42 − 30) = 208. Hàng mua = 125 + (56 − 50) = 131, nên tiền trả nhà cung cấp = 131 − (43 − 35) = 123. Lương đã trả = 34 − (7 − 5) = 32. Dòng tiền kinh doanh thuần = 208 − 123 − 32 = **53**.\n\n**Dòng tiền kinh doanh gián tiếp.** Lợi nhuận = 220 − 125 − 34 − 12 + 3 = 52. Cộng lại khấu hao 12, trừ lãi thanh lý 3, trừ phần tăng Phải thu 12 và Hàng tồn kho 6, rồi cộng phần tăng Phải trả nhà cung cấp 8 và Phải trả người lao động 2. Kết quả: 52 + 12 − 3 − 12 − 6 + 8 + 2 = **53**. Tiền thu bán máy 15 thuộc hoạt động đầu tư; lãi thanh lý 3 không phải khoản thu kinh doanh thêm.\n\n**Phần còn lại.** Dòng tiền đầu tư = 15 − 35 = **−20**. Dòng tiền tài chính = 25 − 10 − 12 = **3**. Tiền tăng 53 − 20 + 3 = 36; tiền cuối kỳ 40 + 36 = **76**. Trình bày riêng máy mua bằng giấy nhận nợ 18 là nghiệp vụ đầu tư và tài chính không dùng tiền. Khoản này giải thích vì sao thiết bị và nợ tăng nhiều hơn phần mua và vay có phát sinh tiền.\n\n**Tỷ số.** Nợ ngắn hạn = 43 + 7 + 20 = 70; tài sản ngắn hạn = 76 + 42 + 56 = 174. Hệ số thanh toán hiện hành ≈ **2,49** (đầu kỳ 120 ÷ 55 ≈ 2,18). Hệ số nhanh (76 + 42) ÷ 70 ≈ **1,69**; tỷ suất lợi nhuận gộp (220 − 125) ÷ 220 ≈ **43,2%**. Tỷ số hiện hành chỉ phản ánh ngày báo cáo; thu tiền chậm hoặc nhập hàng theo mùa có thể làm tình hình thay đổi giữa hai ngày. Cần xem tiền tăng từ đâu và khi nào nợ đến hạn.",
    ),
    "::end-reading-answer",
    independentPractice(
      [
        p(
          "A repair firm starts with cash 21. Net income is 18, depreciation is 5, and a gain of 2 is included in net income for equipment sold for cash of 9. Receivables increase 7, stock of spare parts falls 4, and operating payables fall 3. The firm buys a tool for cash of 14, borrows 12 in cash, and repays principal of 5. There are no other items. Find the three net cash flows and ending cash. Amounts are in millions of VND.",
          "Một cơ sở sửa máy có Tiền đầu kỳ 21. Lợi nhuận 18, khấu hao 5 và trong lợi nhuận có lãi thanh lý 2 từ máy bán thu tiền 9. Phải thu tăng 7, tồn phụ tùng giảm 4, nợ phải trả từ hoạt động giảm 3. Cơ sở chi 14 mua công cụ, nhận 12 tiền vay và trả gốc 5. Không có khoản khác. Tính ba dòng tiền thuần và Tiền cuối kỳ. Đơn vị: triệu đồng.",
        ),
        p(
          "Operating: 18 + 5 − 2 − 7 + 4 − 3 = **15**. Investing: 9 − 14 = **−5**. Financing: 12 − 5 = **7**. Cash changes by 17 and closes at **38** (21 + 17). The gain of 2 is removed from the operating reconciliation, but the full proceeds of 9 remain in investing cash flow.",
          "Kinh doanh: 18 + 5 − 2 − 7 + 4 − 3 = **15**. Đầu tư: 9 − 14 = **−5**. Tài chính: 12 − 5 = **7**. Tiền tăng 17 và cuối kỳ còn **38** (21 + 17). Loại lãi thanh lý 2 khi đối chiếu dòng tiền kinh doanh, nhưng vẫn trình bày đủ tiền thu 9 ở dòng tiền đầu tư.",
        ),
      ],
      lang,
    ),
  ].join("\n\n");
}
