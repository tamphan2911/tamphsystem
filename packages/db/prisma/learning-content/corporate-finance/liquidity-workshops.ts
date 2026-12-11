import {
  independentPractice,
  readingSection,
  type Locale,
} from "../reading-structure";
import { p } from "../textbook-path/model";

export const growthCase = {
  baseSales: 1000,
  nextSales: 1250,
  operatingCurrent: 200,
  netEquipment: 300,
  tradePayables: 90,
  debt: 160,
  commonCapital: 150,
  retained: 100,
  margin: 0.08,
  dividends: 40,
  expansion: 70,
  addedDividend: 10,
} as const;

export const cashCase = {
  openingCash: 30,
  reserve: 25,
  limit: 45,
  monthlyRate: 0.01,
  sameMonthCollection: 0.6,
  priorSales: 100,
  priorPurchases: 70,
  delayedReceipt: 18,
  months: [
    { sales: 120, purchases: 92, otherCash: 48, equipment: 0 },
    { sales: 160, purchases: 110, otherCash: 52, equipment: 32 },
    { sales: 180, purchases: 84, otherCash: 54, equipment: 0 },
  ],
} as const;

export function growthWorkshop(lang: Locale) {
  const t = (en: string, vi: string) => p(en, vi)[lang];
  return [
    readingSection(
      p(
        "Project only accounts tied to growth",
        "Chỉ dự báo theo doanh thu với khoản có liên hệ",
      ),
      [
        t(
          "A wholesaler expects sales to rise from **1,000 to 1,250 million VND** next year. Its current assets shown below are receivables and inventory only; the opening teaching balance sheet has no other accounts. Assume these assets and trade payables scale with sales, but existing debt and contributed capital stay unchanged. The forecast net margin is 8% after existing financing costs, before any interest on new borrowing. The board intends to distribute 40 million of the forecast profit. All totals are in millions of VND.",
          "Doanh nghiệp bán buôn dự kiến doanh thu năm tới tăng từ **1.000 lên 1.250 triệu đồng**. Tài sản ngắn hạn trong bảng chỉ gồm phải thu và tồn kho; bảng cân đối giản lược không có khoản mục khác. Giả định hai tài sản này và phải trả người bán tăng theo doanh thu, nhưng nợ vay hiện có và vốn góp không đổi. Biên lợi nhuận ròng dự báo 8%, đã trừ chi phí tài trợ hiện có nhưng chưa tính lãi vay mới. Hội đồng dự kiến chia 40 triệu từ lợi nhuận dự báo. Đơn vị: triệu đồng.",
        ),
        t(
          "| Opening account | Amount |\n| --- | ---: |\n| Receivables and inventory | 200 |\n| Net equipment | 300 |\n| Trade payables | 90 |\n| Existing debt | 160 |\n| Contributed common capital | 150 |\n| Retained earnings | 100 |",
          "| Khoản mục đầu kỳ | Số tiền |\n| --- | ---: |\n| Phải thu và tồn kho | 200 |\n| Giá trị còn lại của thiết bị | 300 |\n| Phải trả người bán | 90 |\n| Nợ vay hiện có | 160 |\n| Vốn cổ phần đã góp | 150 |\n| Lợi nhuận giữ lại | 100 |",
        ),
        t(
          "Compare two capacity forecasts. Under spare capacity, net equipment stays at 300. Under expansion, ending net equipment is 370, reflecting all equipment purchases and depreciation already. The margin is held fixed in both cases to isolate the balance-sheet effect. These are planning assumptions, not instructions to scale every account by sales.",
          "So hai dự báo công suất. Nếu còn công suất dư, giá trị còn lại của thiết bị giữ ở 300. Nếu mở rộng, giá trị còn lại cuối kỳ là 370, đã phản ánh mua thiết bị và khấu hao. Giữ nguyên biên lợi nhuận trong cả hai để thấy riêng tác động trên bảng cân đối. Đây là giả định lập kế hoạch, không phải quy tắc tăng mọi khoản theo doanh thu.",
        ),
      ].join("\n\n"),
      lang,
    ),
    readingSection(
      p(
        "Reconcile the gap before choosing debt or equity",
        "Đối chiếu phần thiếu trước khi chọn vay hay phát hành",
      ),
      t(
        "1. Forecast receivables and inventory, payables, net income and ending retained earnings.\n2. Find assets, sources before discretionary financing, and the external funding gap under each capacity assumption. Show where the extra 70 appears.\n3. Explain why the exercise does not tell you the first date on which cash runs short, and what a new loan could change in the forecast.",
        "1. Dự báo phải thu và tồn kho, phải trả, lợi nhuận ròng và lợi nhuận giữ lại cuối kỳ.\n2. Tính tài sản, nguồn vốn trước huy động thêm và phần thiếu vốn bên ngoài theo từng giả định. Chỉ ra khoản tăng 70 nằm ở đâu.\n3. Giải thích vì sao bài này chưa cho biết ngày đầu tiên thiếu tiền, và nếu vay mới thì dự báo có thể đổi khoản nào.",
      ),
      lang,
    ),
    "::reading-answer",
    t(
      "**Forecast amounts.** Sales grow 25%. Receivables and inventory increase to **250** and trade payables to **112.50**. Net income is 1,250 × 8% = **100**; the addition to retained earnings is 100 − 40 = 60, so closing retained earnings are **160**. Planned sources before new borrowing or equity total 112.50 + 160 + 150 + 160 = **582.50**.\n\n**Spare capacity.** Assets total 250 + 300 = **550**; external financing needed is 550 − 582.50 = **−32.50**. This is a surplus in the projection, not a claim about cash on hand. The final balance sheet would need to show where that surplus goes, such as cash or debt repayment.\n\n**Expansion.** Assets total 250 + 370 = **620**; external financing needed is 620 − 582.50 = **37.50 million VND**. The additional 70 in net equipment changes the gap by 70. A dated cash budget is still needed for deposits, collections and payment dates. If financed with debt, incremental interest could lower net income and retained earnings, so recheck the funding calculation after specifying the loan.",
      "**Các số dự báo.** Doanh thu tăng 25%. Phải thu và tồn kho tăng lên **250**, phải trả người bán lên **112,50**. Lợi nhuận ròng = 1.250 × 8% = **100**; giữ thêm 100 − 40 = 60, nên lợi nhuận giữ lại cuối kỳ là **160**. Tổng nguồn vốn trước khi vay mới hay phát hành thêm = 112,50 + 160 + 150 + 160 = **582,50**.\n\n**Còn công suất dư.** Tài sản = 250 + 300 = **550**; nhu cầu vốn bên ngoài = 550 − 582,50 = **−32,50**. Đây là phần dư theo dự báo, không phải kết luận hiện có tiền mặt. Bảng cân đối hoàn chỉnh phải ghi phần dư đi đâu, chẳng hạn tăng tiền hoặc trả bớt nợ.\n\n**Mở rộng.** Tài sản = 250 + 370 = **620**; nhu cầu vốn bên ngoài = 620 − 582,50 = **37,50 triệu đồng**. Giá trị thiết bị tăng 70 làm chênh lệch vốn tăng đúng 70. Vẫn cần lịch tiền để biết ngày đặt cọc, thu và trả tiền. Nếu vay, lãi tăng có thể làm giảm lợi nhuận ròng và lợi nhuận giữ lại; cần tính lại nhu cầu vốn sau khi có điều khoản vay.",
    ),
    "::end-reading-answer",
    independentPractice(
      [
        p(
          "Under expansion, management proposes an extra 10 million VND dividend. All other pre-financing inputs are unchanged. What happens to the funding gap and why?",
          "Khi mở rộng, quản lý đề nghị chia thêm 10 triệu đồng cổ tức. Các đầu vào trước tài trợ khác không đổi. Nhu cầu vốn đổi thế nào và vì sao?",
        ),
        p(
          "The closing retained earnings balance falls by 10, so the projected gap rises by 10 to **47.50 million VND**. This is not a higher operating asset requirement; it is lower internally retained funding.",
          "Lợi nhuận giữ lại cuối kỳ giảm 10, nên phần thiếu tăng 10 lên **47,50 triệu đồng**. Không phải doanh nghiệp cần nhiều tài sản hoạt động hơn, mà là giữ lại ít vốn nội bộ hơn.",
        ),
      ],
      lang,
    ),
  ].join("\n\n");
}

export function budgetWorkshop(lang: Locale) {
  const t = (en: string, vi: string) => p(en, vi)[lang];
  return [
    readingSection(
      p(
        "Use separate schedules for sales, purchasing and cash",
        "Tách lịch bán hàng, mua hàng và thu chi tiền",
      ),
      [
        t(
          "A distributor opens January with **30 million VND** cash and no credit-line balance. It collects 60% of each month's sales that month and the other 40% next month. December sales were 100 million; collect the unpaid portion in January. All purchases are paid the month after purchase; December purchases were 70 million. Other cash expenses and equipment purchases are paid in the month shown. The case measures end-of-month liquidity, not individual days. All amounts are in millions of VND.",
          "Doanh nghiệp phân phối đầu tháng 1 có **30 triệu đồng** tiền mặt, chưa rút hạn mức nào. Thu 60% doanh thu trong tháng bán, 40% còn lại vào tháng sau. Doanh thu tháng 12 là 100 triệu; thu phần còn lại trong tháng 1. Tất cả khoản mua hàng trả vào tháng sau; tháng 12 mua 70 triệu. Chi tiền khác và tiền mua thiết bị trả trong tháng ghi ở bảng. Bài này xét thanh khoản cuối tháng, chưa xét từng ngày. Đơn vị: triệu đồng.",
        ),
        t(
          "| Month | Sales | Purchases | Other cash expenses | Equipment cash payment |\n| --- | ---: | ---: | ---: | ---: |\n| Jan | 120 | 92 | 48 | 0 |\n| Feb | 160 | 110 | 52 | 32 |\n| Mar | 180 | 84 | 54 | 0 |",
          "| Tháng | Doanh thu | Mua hàng | Khoản chi tiền khác | Tiền chi mua thiết bị |\n| --- | ---: | ---: | ---: | ---: |\n| Tháng 1 | 120 | 92 | 48 | 0 |\n| Tháng 2 | 160 | 110 | 52 | 32 |\n| Tháng 3 | 180 | 84 | 54 | 0 |",
        ),
        t(
          "Maintain at least **25** of ending cash when feasible. A committed credit line caps outstanding principal at **45**. Interest is 1% of opening loan principal per month and is paid that month. Draw or repay only at month-end, after operating cash flows and interest. Draw only what is needed for the cash minimum, and repay as much as possible without going below it. Ignore other financing charges.",
          "Nếu có thể, giữ số dư cuối tháng ít nhất **25**. Hạn mức vay đã cam kết cho phép dư nợ gốc tối đa **45**. Tiền lãi tháng bằng 1% dư nợ gốc đầu tháng và trả ngay trong tháng đó. Chỉ rút hoặc trả gốc cuối tháng, sau các khoản thu chi hoạt động và lãi vay. Chỉ rút đủ để đạt số dư tối thiểu; nếu dư thì trả gốc nhiều nhất có thể mà không xuống dưới mức đó. Bỏ qua phí khác.",
        ),
      ].join("\n\n"),
      lang,
    ),
    readingSection(
      p(
        "Track cash and loan balances together",
        "Theo dõi số dư tiền và dư nợ cùng lúc",
      ),
      t(
        "1. Compute customer collections and supplier payments for January to March.\n2. Each month, calculate interest, ending cash before financing, the draw or repayment, funded ending cash and closing loan balance. Carry full precision until the final display.\n3. Identify the month of greatest use of the credit line and its unused capacity after financing. Explain why a credit limit is not the same as cash.",
        "1. Tính tiền thu khách hàng và tiền trả nhà cung cấp từ tháng 1 đến tháng 3.\n2. Mỗi tháng, tính tiền lãi, số dư tiền trước tài trợ, số tiền rút hoặc trả gốc, số dư cuối tháng sau tài trợ và dư nợ cuối tháng. Chỉ làm tròn khi trình bày.\n3. Tháng nào dùng hạn mức nhiều nhất? Sau tài trợ còn rút thêm tối đa bao nhiêu? Giải thích vì sao hạn mức không phải tiền đang có.",
      ),
      lang,
    ),
    "::reading-answer",
    t(
      "**Collections and payments.** January collects 0.60 × 120 + 0.40 × 100 = **112**. February collects **144**, March **172**. Pay suppliers **70, 92, 110** in those months. March purchases of 84 are payable in April and still matter to the next forecast.\n\n| Month | Interest | Cash before financing | Draw (+) or repay (−) | Ending cash | Ending debt |\n| --- | ---: | ---: | ---: | ---: | ---: |\n| Jan | 0.00 | 24.00 | +1.00 | 25.00 | 1.00 |\n| Feb | 0.01 | −7.01 | +32.01 | 25.00 | 33.01 |\n| Mar | 0.33 | 32.67 | −7.67 | 25.00 | 25.34 |\n\n**Trace the peak.** February starts with 25 cash and 1 debt; 25 + 144 − 92 − 52 − 32 − 0.01 = **−7.01** before drawing. To reach 25, draw **32.01**; debt peaks at **33.01**, leaving **11.99** of unused borrowing capacity. In March, interest is exactly 0.3301 before rounding, so repay only the surplus above 25. Unused capacity is a conditional ability to borrow, not money already in the account.",
      "**Lịch thu và trả.** Tháng 1 thu 0,60 × 120 + 0,40 × 100 = **112**. Tháng 2 thu **144**, tháng 3 thu **172**. Trả nhà cung cấp lần lượt **70; 92; 110**. Khoản mua 84 tháng 3 trả vào tháng 4, cần đưa vào dự báo kỳ tới.\n\n| Tháng | Lãi vay | Tiền trước tài trợ | Rút (+) hoặc trả gốc (−) | Tiền cuối tháng | Dư nợ cuối tháng |\n| --- | ---: | ---: | ---: | ---: | ---: |\n| Tháng 1 | 0,00 | 24,00 | +1,00 | 25,00 | 1,00 |\n| Tháng 2 | 0,01 | −7,01 | +32,01 | 25,00 | 33,01 |\n| Tháng 3 | 0,33 | 32,67 | −7,67 | 25,00 | 25,34 |\n\n**Lần theo tháng cao điểm.** Tháng 2 đầu kỳ có 25 tiền và dư nợ 1; tiền trước khi rút = 25 + 144 − 92 − 52 − 32 − 0,01 = **−7,01**. Để lên 25, rút **32,01**; dư nợ cao nhất là **33,01**, phần hạn mức còn dùng được **11,99**. Tháng 3 lãi chính xác là 0,3301 trước khi làm tròn; chỉ dùng phần tiền vượt 25 để trả gốc. Phần hạn mức chưa dùng là khả năng vay theo điều kiện, không phải tiền sẵn trong tài khoản.",
    ),
    "::end-reading-answer",
    independentPractice(
      [
        p(
          "An 18 million VND collection expected in February moves to March, with no change in sales. What is the most you can draw in February, and how far below the reserve do you finish? Is there still a negative month-end cash balance after the maximum draw?",
          "Khoản thu 18 triệu đồng dự kiến tháng 2 chuyển sang tháng 3, doanh thu không đổi. Tháng 2 rút tối đa bao nhiêu? Số dư cuối tháng thấp hơn mức dự trữ bao nhiêu? Sau khi rút tối đa, tiền cuối tháng còn âm không?",
        ),
        p(
          "Cash before financing falls to **−25.01**. With opening debt 1, at most **44.00** can be drawn. Closing cash is **18.99**, positive but **6.01 million VND** below the reserve. Escalate the reserve breach and test payment dates within the month; do not assume the line covers every operating risk.",
          "Tiền trước tài trợ giảm còn **−25,01**. Đầu tháng đã nợ 1, nên chỉ rút được **44,00**. Cuối tháng còn **18,99**, vẫn dương nhưng thấp hơn mức dự trữ **6,01 triệu đồng**. Cần báo việc không đạt mức dự trữ và kiểm tra các ngày trả trong tháng; không coi hạn mức là đủ để xử lý mọi rủi ro.",
        ),
      ],
      lang,
    ),
  ].join("\n\n");
}
