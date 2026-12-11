import {
  independentPractice,
  readingSection,
  type Locale,
} from "../reading-structure";
import { p } from "../textbook-path/model";

export const machineCase = {
  invoice: 96,
  freight: 4,
  installation: 8,
  upkeep: 3,
  residual: 12,
  usefulMonths: 48,
  soldAfter: 18,
  salePrice: 67,
} as const;
export const fundingCase = {
  openingCash: 20,
  openingRetained: 20,
  commonStock: 20,
  additionalCapital: 40,
  loan: 50,
  interestPercent: 12,
  elapsedMonths: 3,
  principalPayments: [10, 10, 10, 10, 10],
  dividends: 4,
} as const;

export function assetWorkshop(lang: Locale) {
  const t = (en: string, vi: string) => p(en, vi)[lang];
  return [
    readingSection(
      p(
        "A packing machine from purchase to sale",
        "Theo dõi một máy đóng gói từ khi mua đến khi bán",
      ),
      t(
        "A manufacturer pays 96 for a packing machine, 4 to bring it to the factory, and 8 for installation and testing required before it can operate. After it is ready, it pays 3 for routine maintenance. The machine has an estimated residual value of 12 and 48 full months of useful life. It is sold for 67 in cash immediately after 18 full months of straight-line depreciation. Assume no write-downs, disposal costs or taxes. All amounts are in **millions of VND**.",
        "Một cơ sở sản xuất trả 96 để mua máy đóng gói, 4 để vận chuyển máy về xưởng và 8 để lắp đặt, chạy thử trước khi máy có thể hoạt động. Sau khi máy sẵn sàng sử dụng, cơ sở trả 3 để bảo dưỡng định kỳ. Máy có giá trị thanh lý ước tính 12 và thời gian sử dụng hữu ích 48 tháng trọn vẹn. Cơ sở bán máy thu tiền ngay 67, sau khi đã trích đủ 18 tháng khấu hao đường thẳng. Không có giảm giá trị, chi phí bán máy hoặc thuế. Đơn vị: **triệu đồng**.",
      ),
      lang,
    ),
    readingSection(
      p(
        "Record the cost, use and disposal",
        "Ghi sổ nguyên giá, khấu hao và thanh lý",
      ),
      t(
        "1. Find the capitalized cost and record the acquisition and later maintenance.\n2. Find the monthly depreciation, accumulated depreciation, and carrying amount just before the sale.\n3. Record the disposal and explain why the 67 cash receipt is different from the gain or loss. What would happen to first-month profit if the maintenance were capitalized and depreciation had not yet been posted?",
        "1. Tính nguyên giá và ghi bút toán mua máy, sau đó ghi khoản bảo dưỡng.\n2. Tính khấu hao tháng, khấu hao lũy kế và giá trị còn lại ngay trước khi bán.\n3. Ghi bút toán bán máy và giải thích vì sao tiền thu 67 không phải số lãi hoặc lỗ. Nếu đưa bảo dưỡng vào nguyên giá và chưa ghi khấu hao, lợi nhuận tháng đầu sẽ sai lệch thế nào?",
      ),
      lang,
    ),
    "::reading-answer",
    t(
      "**Acquisition and upkeep.** Debit Equipment and credit Cash **108** (96 + 4 + 8). Record maintenance separately: debit Maintenance expense and credit Cash **3**. If that maintenance were added to the asset instead, first-month profit before any depreciation posting would be overstated by 3.\n\n**Use.** Monthly depreciation = (108 − 12) ÷ 48 = **2**. After 18 months, accumulated depreciation is **36** and carrying amount is **72** (108 − 36).\n\n**Sale.** Debit Cash 67, debit Accumulated depreciation 36, debit Loss on disposal **5**, and credit Equipment **108**. Debits 67 + 36 + 5 equal the credit of 108. The gain or loss compares proceeds of 67 with the carrying amount of 72, not with the original invoice or residual estimate.",
      "**Mua và bảo dưỡng.** Ghi Nợ Máy móc, Có Tiền **108** (96 + 4 + 8). Ghi riêng bảo dưỡng: Nợ Chi phí bảo dưỡng, Có Tiền **3**. Nếu đưa 3 vào nguyên giá, lợi nhuận tháng đầu trước khi ghi khấu hao sẽ cao hơn thực tế 3.\n\n**Trong thời gian sử dụng.** Khấu hao mỗi tháng = (108 − 12) ÷ 48 = **2**. Sau 18 tháng, khấu hao lũy kế **36**, giá trị còn lại **72** (108 − 36).\n\n**Bán máy.** Ghi Nợ Tiền 67, Nợ Khấu hao lũy kế 36, Nợ Lỗ thanh lý **5**, Có Máy móc **108**. Tổng Nợ 67 + 36 + 5 bằng tổng Có 108. Muốn tính lãi hay lỗ, so tiền thu 67 với giá trị còn lại 72, không so với giá trên hóa đơn mua hay giá trị thanh lý ước tính.",
    ),
    "::end-reading-answer",
    independentPractice(
      [
        p(
          "A machine cost 54 and had residual value 6 and useful life 4 years. The business retires it after 3 full years of straight-line depreciation, immediately receiving 21 in cash. Find the carrying amount and gain or loss; list both balances removed from the ledger. Amounts are in millions of VND.",
          "Một máy có nguyên giá 54, giá trị thanh lý ước tính 6, thời gian sử dụng hữu ích 4 năm. Cơ sở bán máy thu ngay 21 sau khi đã ghi khấu hao đường thẳng đủ 3 năm. Tính giá trị còn lại và lãi hoặc lỗ; nêu hai số dư phải xóa khỏi sổ. Đơn vị: triệu đồng.",
        ),
        p(
          "Depreciation is (54 − 6) ÷ 4 = 12 per year; accumulated depreciation is **36**. Carrying amount is **18**. Proceeds of 21 give a gain of **3**. Credit Equipment 54 and debit Accumulated depreciation 36 to remove both balances; debit Cash 21 and credit Gain 3.",
          "Khấu hao mỗi năm (54 − 6) ÷ 4 = 12; khấu hao lũy kế **36**. Giá trị còn lại **18**. Thu 21 nên lãi **3**. Ghi Có Máy móc 54, Nợ Khấu hao lũy kế 36 để xóa hai số dư; ghi thêm Nợ Tiền 21, Có Lãi thanh lý 3.",
        ),
      ],
      lang,
    ),
  ].join("\n\n");
}

export function fundingWorkshop(lang: Locale) {
  const t = (en: string, vi: string) => p(en, vi)[lang];
  return [
    readingSection(
      p(
        "Build a year-end balance sheet from financing records",
        "Lập bảng cân đối kế toán cuối năm từ hồ sơ tài trợ vốn",
      ),
      t(
        "A simplified company starts the quarter with Cash 20 and Retained earnings 20; all other balances start at zero. On 1 October it receives 60 cash for issued shares (20 assigned to Common stock at par, 40 to Additional paid-in capital) and borrows 50 at simple annual interest of 12%. It pays 108 for equipment ready to use that day, then 3 in routine maintenance. The machine costs 108, has residual value 12 and a useful life of 48 months. Recognize October through December depreciation. On 31 December the company declares a cash dividend of 4, payable in January. No sales, taxes or other transactions occur this quarter. All amounts are in **millions of VND**.",
        "Một công ty giả định đầu quý có Tiền 20 và Lợi nhuận giữ lại 20; các số dư khác bằng 0. Ngày 1/10 công ty thu 60 tiền phát hành cổ phần (20 theo mệnh giá ghi vốn cổ phần phổ thông, 40 ghi thặng dư vốn cổ phần) và vay 50, lãi đơn 12%/năm. Công ty chi 108 mua máy sẵn sàng sử dụng trong ngày, rồi chi 3 bảo dưỡng định kỳ. Máy có nguyên giá 108, giá trị thanh lý ước tính 12, thời gian sử dụng hữu ích 48 tháng. Tính khấu hao từ tháng 10 đến hết tháng 12. Ngày 31/12 công ty công bố cổ tức tiền mặt 4, trả vào tháng 1. Quý này không bán hàng, không xét thuế và không có nghiệp vụ nào khác. Đơn vị: **triệu đồng**.",
      ),
      lang,
    ),
    readingSection(
      p(
        "Apply the payment calendar rather than the loan name",
        "Phân loại nợ theo lịch trả, không dựa vào tên khoản vay",
      ),
      t(
        "Five instalments of loan principal, each 10, come due on 30 June and 31 December next year, 30 June and 31 December the year after, and 30 June of the third year. Interest already accrued through 31 December will be paid on the first instalment date. At the 31 December reporting date, determine current and noncurrent principal, accrued interest, quarterly profit or loss, ending retained earnings, and total assets, liabilities and equity. Show the entries for receipt of the loan, interest accrual and dividend declaration. Explain whether the dividend changed current profit or current cash.",
        "Nợ gốc trả năm lần, mỗi lần 10: ngày 30/6 và 31/12 năm sau, ngày 30/6 và 31/12 năm sau nữa, rồi ngày 30/6 năm thứ ba. Lãi đã phát sinh đến 31/12 sẽ trả vào kỳ trả gốc đầu tiên. Tại ngày báo cáo 31/12, tính nợ gốc ngắn hạn, nợ gốc dài hạn, lãi phải trả, lãi hoặc lỗ trong quý, lợi nhuận giữ lại cuối kỳ, tổng tài sản, nợ phải trả và vốn chủ sở hữu. Định khoản khi nhận tiền vay, ghi lãi phải trả và công bố cổ tức. Cổ tức này có làm đổi lợi nhuận hoặc tiền trong quý không?",
      ),
      lang,
    ),
    "::reading-answer",
    t(
      "**Borrowing and interest.** At receipt, debit Cash and credit Loan payable 50. Two principal instalments fall within the next 12 months: current principal **20**, noncurrent principal **30**. Interest through 31 December: 50 × 12% × 3/12 = **1.5**. Debit Interest expense, credit Interest payable for 1.5. No cash was paid for interest yet.\n\n**Distribution.** Debit Retained earnings and credit Dividends payable **4** in this simplified exercise. No current expense or cash payment arises. When paid in January, debit Dividends payable and credit Cash, without recording the distribution again.\n\n**Quarter and position.** Cash ends at **19** (20 + 60 + 50 − 108 − 3). Equipment net is 108 − 6 = **102**. Loss: 3 maintenance + 6 depreciation + 1.5 interest = **10.5**. Retained earnings = 20 − 10.5 − 4 = **5.5**. Equity is 20 common stock + 40 additional paid-in capital + 5.5 retained earnings = **65.5**. Liabilities: 20 principal due within a year + 30 longer principal + 1.5 interest payable + 4 dividends payable = **55.5**. Assets = **121** = 55.5 + 65.5.",
      "**Vay và ghi lãi.** Khi nhận tiền, ghi Nợ Tiền, Có Nợ vay 50. Hai kỳ trả gốc nằm trong 12 tháng tới: gốc ngắn hạn **20**, gốc dài hạn **30**. Lãi đến 31/12 = 50 × 12% × 3/12 = **1,5**. Ghi Nợ Chi phí lãi vay, Có Lãi vay phải trả 1,5. Chưa chi tiền trả lãi.\n\n**Cổ tức.** Trong bài đơn giản này, ghi Nợ Lợi nhuận giữ lại, Có Cổ tức phải trả **4**. Chưa chi tiền và không phát sinh chi phí của quý. Khi trả vào tháng 1 mới ghi Nợ Cổ tức phải trả và Có Tiền, không ghi giảm vốn lần nữa.\n\n**Kết quả quý và số dư cuối kỳ.** Tiền cuối kỳ **19** (20 + 60 + 50 − 108 − 3). Giá trị còn lại của máy 108 − 6 = **102**. Lỗ gồm bảo dưỡng 3, khấu hao 6 và lãi vay 1,5, cộng **10,5**. Lợi nhuận giữ lại = 20 − 10,5 − 4 = **5,5**. Vốn chủ sở hữu = 20 vốn cổ phần phổ thông + 40 thặng dư + 5,5 lợi nhuận giữ lại = **65,5**. Nợ phải trả = 20 gốc ngắn hạn + 30 gốc dài hạn + 1,5 lãi phải trả + 4 cổ tức phải trả = **55,5**. Tài sản = **121** = 55,5 + 65,5.",
    ),
    "::end-reading-answer",
    independentPractice(
      [
        p(
          "A company with no other transactions receives cash of 30 from issuing shares and 40 from a loan. It later pays 7 to the lender: 6 principal and 1 interest incurred in that same period and not yet posted. How much cash and debt from these transactions remain? What changes in profit and equity? Amounts are in millions of VND.",
          "Một công ty không có nghiệp vụ nào khác, thu 30 từ phát hành cổ phần và vay 40. Sau đó công ty trả 7 cho bên cho vay: 6 gốc và 1 lãi phát sinh trong kỳ, chưa ghi sổ lãi. Từ các nghiệp vụ này, còn lại bao nhiêu tiền và nợ vay? Lợi nhuận và vốn chủ sở hữu thay đổi thế nào? Đơn vị: triệu đồng.",
        ),
        p(
          "Cash from these events is **63** (30 + 40 − 7); loan principal is **34** (40 − 6). Interest expense reduces profit by **1**. Equity increases **29**: 30 contributed capital less the loss of 1. The 6 principal payment reduces debt, not profit. Check 63 = 34 + 29.",
          "Tiền từ các nghiệp vụ này còn **63** (30 + 40 − 7); nợ gốc còn **34** (40 − 6). Chi phí lãi vay làm lợi nhuận giảm **1**. Vốn chủ sở hữu tăng **29**: vốn góp 30 trừ lỗ 1. Trả gốc 6 làm giảm nợ, không làm giảm lợi nhuận. Kiểm tra 63 = 34 + 29.",
        ),
      ],
      lang,
    ),
  ].join("\n\n");
}
