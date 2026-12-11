import {
  independentPractice,
  readingSection,
  type Locale,
} from "../reading-structure";
import { p } from "../textbook-path/model";
import { adjustmentAccounts, juneAdjustedLedger } from "./adjustment-workshop";

const accounts = {
  ...adjustmentAccounts,
  capital: p("Owner capital", "Vốn chủ sở hữu"),
  summary: p("Income summary", "Tài khoản xác định kết quả kinh doanh"),
};
type Account = keyof typeof accounts;
type Line = readonly [account: Account, amount: number];
export const juneClosingInputs = juneAdjustedLedger();

export const juneClosingEntries = [
  [
    ["revenue", 16],
    ["summary", -16],
  ],
  [
    ["summary", 5.5],
    ["rent", -2],
    ["insuranceExpense", -1],
    ["wageExpense", -2],
    ["depreciation", -0.5],
  ],
  [
    ["summary", 10.5],
    ["capital", -10.5],
  ],
] as const satisfies readonly (readonly Line[])[];

export function closingWorkshop(lang: Locale) {
  const t = (en: string, vi: string) => p(en, vi)[lang];
  const format = new Intl.NumberFormat(lang ? "vi-VN" : "en-US", {
    maximumFractionDigits: 1,
  });
  const rows = Object.entries(juneClosingInputs) as [Account, number][];
  const closing: Record<Account, number> = { ...juneClosingInputs, summary: 0 };
  for (const entry of juneClosingEntries)
    for (const [account, amount] of entry) closing[account] += amount;
  const trialTable = (balances: [Account, number][], total: number) =>
    [
      t("| Account | Debit | Credit |", "| Tài khoản | Nợ | Có |"),
      "| --- | ---: | ---: |",
      ...balances
        .filter(([, n]) => n !== 0)
        .map(
          ([account, n]) =>
            `| ${accounts[account][lang]} | ${n > 0 ? format.format(n) : ""} | ${n < 0 ? format.format(-n) : ""} |`,
        ),
      `| **${t("Total", "Cộng")}** | **${format.format(total)}** | **${format.format(total)}** |`,
    ].join("\n");
  const entries = [
    t(
      "| Entry | Account | Debit | Credit |",
      "| Bút toán | Tài khoản | Nợ | Có |",
    ),
    "| ---: | --- | ---: | ---: |",
    ...juneClosingEntries.flatMap((entry, i) =>
      entry.map(
        ([account, n], j) =>
          `| ${j === 0 ? i + 1 : ""} | ${accounts[account][lang]} | ${n > 0 ? format.format(n) : ""} | ${n < 0 ? format.format(-n) : ""} |`,
      ),
    ),
  ].join("\n");
  return [
    readingSection(
      p(
        "Start from the 30 June adjusted trial balance",
        "Bắt đầu từ bảng cân đối thử sau điều chỉnh ngày 30/6",
      ),
      [
        t(
          "Use the print-shop balances after all five adjustments from the previous unit. The shop opened in June with zero balances. The owner contributed 30 and made no withdrawals. No income tax is included. Use **millions of VND**. Do not record any of the June transactions or adjustments a second time.",
          "Dùng số dư của xưởng in sau cả năm bút toán điều chỉnh ở phần trước. Xưởng mở cửa đầu tháng 6 với các số dư bằng 0. Chủ góp 30 và không rút vốn. Bài này không xét thuế thu nhập. Đơn vị: **triệu đồng**. Không ghi lại các nghiệp vụ hay bút toán điều chỉnh tháng 6.",
        ),
        trialTable(rows, 62.5),
      ].join("\n\n"),
      lang,
    ),
    readingSection(
      p(
        "Prepare the reports, then close June",
        "Lập báo cáo rồi khóa sổ tháng 6",
      ),
      t(
        "1. Prepare an income statement for June, a statement showing the change in owner's equity, and a balance sheet as of 30 June. Check that their net income and equity agree across reports.\n2. Record closing entries dated 30 June using Income summary. There is no entry for withdrawals because there were none. Post the entries and show which balances remain in the post-closing trial balance.\n3. A coworker says closing made cash increase by the amount of June profit. Use the reported cash balance and the entries you posted to respond. Explain what happens to the cash balance and the revenue balance on 1 July before new business takes place.",
        "1. Lập báo cáo kết quả hoạt động kinh doanh tháng 6, báo cáo biến động vốn chủ sở hữu và bảng cân đối kế toán ngày 30/6. Kiểm tra lợi nhuận và vốn chủ sở hữu có khớp giữa các báo cáo không.\n2. Ghi bút toán khóa sổ ngày 30/6 qua tài khoản Xác định kết quả kinh doanh. Không có bút toán cho vốn chủ rút vì tháng này không phát sinh. Chuyển sổ rồi lập bảng cân đối thử sau khóa sổ.\n3. Một đồng nghiệp nói khóa sổ làm tiền tăng bằng lợi nhuận tháng 6. Dùng số dư tiền và các bút toán vừa ghi để trả lời. Số dư Tiền và Doanh thu đầu ngày 1/7, trước khi có nghiệp vụ mới, là bao nhiêu?",
      ),
      lang,
    ),
    "::reading-answer",
    t(
      "**June income statement.** Revenue 16 minus rent 2, insurance 1, wages 2 and depreciation 0.5 gives total expenses of 5.5 and profit of **10.5**.\n\n**Owner's equity.** Beginning equity 0 + contribution 30 + profit 10.5 − withdrawals 0 = **40.5**.\n\n**Balance sheet, 30 June.** Current assets are 24 cash + 10 receivables + 5 prepaid insurance = 39. Equipment net of accumulated depreciation is 18 − 0.5 = 17.5. Total assets are **56.5**. Payables of 7, advances of 7 and wages payable of 2 make liabilities of 16. Check: **56.5 = 16 + 40.5**.",
      "**Kết quả hoạt động kinh doanh tháng 6.** Doanh thu 16. Chi phí gồm thuê 2, bảo hiểm 1, lương 2 và khấu hao 0,5, tổng cộng 5,5. Lợi nhuận **10,5**.\n\n**Vốn chủ sở hữu.** Vốn đầu kỳ 0 + vốn góp 30 + lợi nhuận 10,5 − vốn rút 0 = **40,5**.\n\n**Bảng cân đối kế toán ngày 30/6.** Tài sản ngắn hạn gồm Tiền 24 + Phải thu 10 + Bảo hiểm trả trước 5 = 39. Giá trị còn lại của máy = 18 − 0,5 = 17,5. Tổng tài sản **56,5**. Phải trả người bán 7, Tiền khách trả trước 7 và Phải trả người lao động 2 tạo thành nợ phải trả 16. Kiểm tra: **56,5 = 16 + 40,5**.",
    ),
    t(
      "**Closing entries, 30 June.** First move revenue and the expenses to Income summary. Its credit balance of 10.5 is profit, so debit Income summary and credit Owner capital to clear it.",
      "**Bút toán khóa sổ ngày 30/6.** Kết chuyển doanh thu và chi phí vào tài khoản Xác định kết quả kinh doanh. Số dư Có 10,5 là lãi; ghi Nợ tài khoản này, Có Vốn chủ sở hữu, để đưa số dư tài khoản xác định kết quả về 0.",
    ),
    entries,
    t(
      "**Post-closing trial balance.** Only permanent accounts have balances. Each column totals 57, unlike total assets on the balance sheet (56.5): the 0.5 accumulated depreciation remains a separate credit.",
      "**Bảng cân đối thử sau khóa sổ.** Chỉ còn các tài khoản thường xuyên có số dư. Tổng mỗi cột là 57, khác với tổng tài sản trên bảng cân đối kế toán (56,5), vì khấu hao lũy kế 0,5 vẫn để riêng ở cột Có.",
    ),
    trialTable(Object.entries(closing) as [Account, number][], 57),
    t(
      "**Opening 1 July.** Cash stays **24**; the closing entries had no cash line. The revenue balance starts at **0** so July activity can be measured separately. Customer advances still carries 7 as an obligation, not as June or July revenue merely because the period changed.",
      "**Đầu ngày 1/7.** Tiền vẫn là **24** vì không bút toán khóa sổ nào ghi vào Tiền. Doanh thu bắt đầu từ **0** để đo riêng kết quả tháng 7. Tiền khách trả trước vẫn còn dư Có 7; sang tháng mới không tự động biến khoản đó thành doanh thu.",
    ),
    "::end-reading-answer",
    independentPractice(
      [
        p(
          "A design studio starts with owner capital of 20. At close its adjusted balances include revenue 7, wages expense 9, rent expense 2 and owner withdrawals 3; there were no new contributions. Ignore tax. Calculate net income or loss and closing capital. Give the direction and amounts of the entries that close Income summary and Withdrawals. Would a credit balance from a customer's advance be cleared at close? Amounts are in millions of VND.",
          "Một cơ sở thiết kế có vốn chủ đầu kỳ 20. Sau điều chỉnh, doanh thu 7, chi phí lương 9, chi phí thuê 2 và vốn chủ rút 3; chủ không góp thêm. Không xét thuế. Tính lãi hoặc lỗ và vốn chủ cuối kỳ. Nêu bên Nợ, bên Có và số tiền của bút toán kết chuyển tài khoản Xác định kết quả kinh doanh và Vốn chủ rút. Số dư Có của tiền khách trả trước có kết chuyển hết khi khóa sổ không? Đơn vị: triệu đồng.",
        ),
        p(
          "Loss is **4** (7 − 9 − 2), so Income summary has a debit balance of 4 after closing revenues and expenses. Close it by debiting Owner capital 4 and crediting Income summary 4. Debit Owner capital 3 and credit Withdrawals 3. Ending capital is **13** (20 − 4 − 3). The customer's advance is a liability; keep it until the obligation is satisfied or otherwise settled.",
          "Lỗ **4** (7 − 9 − 2), nên sau khi kết chuyển doanh thu và chi phí, tài khoản Xác định kết quả kinh doanh dư Nợ 4. Ghi Nợ Vốn chủ sở hữu 4, Có Xác định kết quả kinh doanh 4. Ghi Nợ Vốn chủ sở hữu 3, Có Vốn chủ rút 3. Vốn chủ cuối kỳ là **13** (20 − 4 − 3). Tiền khách trả trước là nợ phải trả, giữ nguyên cho đến khi hoàn thành dịch vụ hoặc xử lý xong nghĩa vụ.",
        ),
      ],
      lang,
    ),
  ].join("\n\n");
}
