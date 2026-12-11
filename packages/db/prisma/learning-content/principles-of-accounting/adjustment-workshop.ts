import {
  independentPractice,
  readingSection,
  type Locale,
} from "../reading-structure";
import { p } from "../textbook-path/model";

export const adjustmentAccounts = {
  cash: p("Cash", "Tiền"),
  receivable: p("Accounts receivable", "Phải thu khách hàng"),
  insurance: p("Prepaid insurance", "Bảo hiểm trả trước"),
  equipment: p("Equipment", "Máy móc, thiết bị"),
  accumulated: p("Accumulated depreciation", "Khấu hao lũy kế"),
  payable: p("Accounts payable", "Phải trả người bán"),
  deposit: p("Customer advances", "Tiền khách trả trước"),
  wagesPayable: p("Wages payable", "Phải trả người lao động"),
  capital: p("Owner capital", "Vốn chủ sở hữu góp"),
  revenue: p("Service revenue", "Doanh thu dịch vụ"),
  rent: p("Rent expense", "Chi phí thuê mặt bằng"),
  insuranceExpense: p("Insurance expense", "Chi phí bảo hiểm"),
  wageExpense: p("Wages expense", "Chi phí lương"),
  depreciation: p("Depreciation expense", "Chi phí khấu hao"),
};
type Account = keyof typeof adjustmentAccounts;
type Line = readonly [account: Account, amount: number];

// All amounts are VND millions; positive amounts are debits and negative amounts credits.
export const juneBeforeAdjustments = {
  cash: 24,
  receivable: 6,
  insurance: 6,
  equipment: 18,
  accumulated: 0,
  payable: -7,
  deposit: -9,
  wagesPayable: 0,
  capital: -30,
  revenue: -10,
  rent: 2,
  insuranceExpense: 0,
  wageExpense: 0,
  depreciation: 0,
} satisfies Record<Account, number>;

export const juneAdjustments = [
  {
    evidence: p(
      "Insurance: the 6 paid on 1 June covers June through November equally. June coverage has expired.",
      "Bảo hiểm: đã trả 6 vào ngày 1/6 để được bảo hiểm từ tháng 6 đến hết tháng 11, với mức phí như nhau mỗi tháng. Đến ngày 30/6, xưởng đã sử dụng một tháng bảo hiểm.",
    ),
    lines: [
      ["insuranceExpense", 1],
      ["insurance", -1],
    ],
  },
  {
    evidence: p(
      "Customer advances: of the two orders, 2 of the advance of 6 relates to accepted work completed by 30 June. No work has been done against the separate advance of 3.",
      "Tiền khách trả trước: trong khoản nhận trước 6, có 2 tương ứng với phần việc đã hoàn thành và được nghiệm thu đến ngày 30/6. Riêng đơn đã nhận trước 3 thì chưa thực hiện phần nào.",
    ),
    lines: [
      ["deposit", 2],
      ["revenue", -2],
    ],
  },
  {
    evidence: p(
      "Unbilled work: a third customer accepted a completed job worth 4 on 30 June. The right to payment is unconditional; the invoice will be sent in July. No cash was received and nothing has been recorded for this job.",
      "Dịch vụ chưa lập hóa đơn: khách thứ ba nghiệm thu đơn in trị giá 4 ngày 30/6. Xưởng đã có quyền thu tiền, không còn điều kiện nào phải hoàn thành; hóa đơn sẽ gửi vào tháng 7. Xưởng chưa thu tiền và chưa ghi sổ đơn này.",
    ),
    lines: [
      ["receivable", 4],
      ["revenue", -4],
    ],
  },
  {
    evidence: p(
      "Payroll: staff earned 2 by 30 June that will be paid in July. It has not yet been recorded.",
      "Tiền lương: nhân viên đã làm việc và được hưởng 2 tính đến ngày 30/6. Xưởng sẽ trả vào tháng 7 và hiện chưa ghi khoản này.",
    ),
    lines: [
      ["wageExpense", 2],
      ["wagesPayable", -2],
    ],
  },
  {
    evidence: p(
      "Equipment: the machine cost 18, was ready for use in June, has a 36-month useful life, and has zero residual value. For this exercise use one full month of straight-line depreciation in June.",
      "Máy móc: nguyên giá 18, sẵn sàng sử dụng trong tháng 6, thời gian sử dụng hữu ích 36 tháng và giá trị thanh lý ước tính bằng 0. Bài này tính đủ một tháng khấu hao theo phương pháp đường thẳng cho tháng 6.",
    ),
    lines: [
      ["depreciation", 0.5],
      ["accumulated", -0.5],
    ],
  },
] as const satisfies readonly {
  evidence: ReturnType<typeof p>;
  lines: readonly Line[];
}[];

export function juneAdjustedLedger() {
  const adjusted = { ...juneBeforeAdjustments };
  for (const { lines } of juneAdjustments)
    for (const [account, amount] of lines) adjusted[account] += amount;
  return adjusted;
}

export function adjustmentWorkshop(lang: Locale) {
  const accounts = adjustmentAccounts;
  const t = (en: string, vi: string) => p(en, vi)[lang];
  const format = (n: number) =>
    new Intl.NumberFormat(lang ? "vi-VN" : "en-US", {
      maximumFractionDigits: 1,
    }).format(n);
  const accountHeader = t(
    "| Account | Debit | Credit |",
    "| Tài khoản | Nợ | Có |",
  );
  const separator = "| --- | ---: | ---: |";
  const row = (account: Account, amount: number) =>
    `| ${accounts[account][lang]} | ${amount > 0 ? format(amount) : ""} | ${amount < 0 ? format(-amount) : ""} |`;
  const before = Object.entries(juneBeforeAdjustments) as [Account, number][];
  const unadjustedTable = [
    accountHeader,
    separator,
    ...before.filter(([, n]) => n !== 0).map(([account, n]) => row(account, n)),
    t("| **Total** | **56** | **56** |", "| **Cộng** | **56** | **56** |"),
  ].join("\n");
  const entries = [
    t(
      "| Check | Debit | Credit | Amount |",
      "| Mục đối chiếu | Ghi Nợ | Ghi Có | Số tiền |",
    ),
    "| ---: | --- | --- | ---: |",
    ...juneAdjustments.map(
      ({ lines: [[dr, amount], [cr]] }, index) =>
        `| ${index + 1} | ${accounts[dr][lang]} | ${accounts[cr][lang]} | ${format(amount)} |`,
    ),
  ].join("\n");
  const adjusted = juneAdjustedLedger();
  const adjustedTable = [
    accountHeader,
    separator,
    ...before.map(([account]) => row(account, adjusted[account])),
    t(
      "| **Total** | **62.5** | **62.5** |",
      "| **Cộng** | **62,5** | **62,5** |",
    ),
  ].join("\n");

  return [
    readingSection(
      p(
        "Use the expanded June ledger",
        "Dùng sổ cái tháng 6 có thêm hai nghiệp vụ",
      ),
      [
        t(
          "This is an expanded version of the print-shop workshop in Chapter 3. Two receipts or payments have already been added to the journal and posted correctly: the shop paid 6 for six months of insurance and received a further advance of 6 from another customer. The balances below include both changes. Do not re-enter them. Use millions of VND, ignore tax, and use no assumptions beyond those stated.",
          "Bài này nối tiếp tình huống xưởng in ở Chương 3 nhưng đã bổ sung hai nghiệp vụ: chi 6 mua bảo hiểm sáu tháng và nhận thêm 6 tiền trả trước từ một khách hàng khác. Cả hai đã được ghi nhật ký và chuyển sổ đúng; bảng dưới đây đã bao gồm hai khoản đó. Không ghi lại. Đơn vị: triệu đồng; không xét thuế và chỉ dùng các giả định đã nêu.",
        ),
        unadjustedTable,
      ].join("\n\n"),
      lang,
    ),
    readingSection(
      p(
        "Review the evidence available on 30 June",
        "Đối chiếu chứng từ ngày 30/6",
      ),
      juneAdjustments
        .map(({ evidence }, index) => `${index + 1}. ${evidence[lang]}`)
        .join("\n"),
      lang,
    ),
    readingSection(
      p(
        "Prepare and check the adjustments",
        "Ghi và kiểm tra bút toán điều chỉnh",
      ),
      t(
        "Write one 30 June adjusting entry for each item. Post them to the balances above, adding new accounts as needed. Prepare the adjusted trial balance and calculate June profit and the net carrying amount of the machine. Explain why Cash stays fixed and why Customer advances still has a credit balance.",
        "Lập một bút toán điều chỉnh ngày 30/6 cho mỗi mục. Cập nhật các số dư ở trên, mở thêm tài khoản nếu cần. Lập bảng cân đối thử sau điều chỉnh, tính lợi nhuận tháng 6 và giá trị còn lại của máy. Giải thích vì sao Tiền không đổi và vì sao Tiền khách trả trước vẫn dư Có.",
      ),
      lang,
    ),
    "::reading-answer",
    t(
      "**Five adjustments dated 30 June.** Each pair below is a separate entry.",
      "**Năm bút toán điều chỉnh ngày 30/6.** Mỗi dòng dưới đây là một bút toán riêng.",
    ),
    entries,
    t(
      "**Adjusted trial balance.** Add the five entries to the ledger before copying net balances to the table.",
      "**Bảng cân đối thử sau điều chỉnh.** Cập nhật năm bút toán vào sổ cái rồi mới đưa số dư ròng lên bảng.",
    ),
    adjustedTable,
    t(
      "**Read the totals.** Revenue becomes 10 + 2 + 4 = 16. June expenses are 2 rent + 1 insurance + 2 wages + 0.5 depreciation = 5.5. Profit is **10.5**. Equipment remains recorded at cost of 18; its carrying amount is **17.5** after deducting accumulated depreciation of 0.5. Cash remains **24**. We moved 2 from Customer advances to earned revenue; the other 4 from that order and all 3 from the July order are still obligations, a total credit of **7**.",
      "**Đọc kết quả.** Doanh thu thành 10 + 2 + 4 = 16. Chi phí tháng 6 gồm thuê 2, bảo hiểm 1, lương 2 và khấu hao 0,5, cộng lại **5,5**. Lợi nhuận là **10,5**. Máy vẫn ghi theo nguyên giá 18; trừ khấu hao lũy kế 0,5 thì giá trị còn lại là **17,5**. Tiền vẫn là **24**. Chỉ kết chuyển 2 từ khoản khách trả trước sang doanh thu; còn 4 của đơn này và cả 3 của đơn tháng 7 vẫn là nghĩa vụ, nên Tiền khách trả trước còn dư Có **7**.",
    ),
    "::end-reading-answer",
    independentPractice(
      [
        p(
          "A studio's only activity in September is paying 12 for four months of insurance starting 1 September and collecting a deposit of 8 from a client. Both cash transactions were recorded correctly as a prepayment and as an advance, respectively. By 30 September the client accepted work priced at 5 of that advance. Staff earned 1 in wages not yet recorded or paid. Prepare the three adjustments. Find the remaining prepaid asset, remaining advance, wages payable, and September profit. Tell a colleague why cash will not change as you post the entries. Use millions of VND.",
          "Tháng 9, một tiệm ảnh trả 12 phí bảo hiểm cho bốn tháng tính từ ngày 1/9 và thu trước 8 của một khách. Hai nghiệp vụ thu, chi đã ghi đúng: một khoản vào tài sản trả trước, một khoản vào tiền khách trả trước. Đến ngày 30/9, khách đã nghiệm thu phần việc trị giá 5 trong số tiền đã ứng. Tiệm còn 1 tiền lương nhân viên đã làm việc, chưa ghi sổ và chưa trả. Không có hoạt động nào khác. Lập ba bút toán điều chỉnh. Tính bảo hiểm trả trước còn lại, tiền khách trả trước còn lại, nợ lương và lợi nhuận tháng 9. Giải thích vì sao khi chuyển các bút toán này vào sổ, số dư Tiền không đổi. Đơn vị: triệu đồng.",
        ),
        p(
          "Debit Insurance expense and credit Prepaid insurance **3**; debit Customer advances and credit Revenue **5**; debit Wages expense and credit Wages payable **1**. Prepaid insurance remains **9** (12 − 3); advances remaining are **3** (8 − 5); wages payable are **1**. Profit: 5 − 3 − 1 = **1**. Cash was already recorded for the two cash transactions; none of the three adjustments represents another payment or collection.",
          "Ghi Nợ Chi phí bảo hiểm, Có Bảo hiểm trả trước **3**; ghi Nợ Tiền khách trả trước, Có Doanh thu **5**; ghi Nợ Chi phí lương, Có Phải trả người lao động **1**. Bảo hiểm trả trước còn **9** (12 − 3); tiền khách trả trước còn **3** (8 − 5); nợ lương **1**. Lợi nhuận: 5 − 3 − 1 = **1**. Đã ghi Tiền ở hai nghiệp vụ thu, chi; ba bút toán điều chỉnh không có khoản thực thu hay thực chi nào mới.",
        ),
      ],
      lang,
    ),
  ].join("\n\n");
}
