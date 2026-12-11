import {
  independentPractice,
  readingSection,
  type Locale,
} from "../reading-structure";
import { p } from "../textbook-path/model";

type Text = ReturnType<typeof p>;
const accounts = {
  cash: p("Cash", "Tiền"),
  receivable: p("Accounts receivable", "Phải thu khách hàng"),
  equipment: p("Equipment", "Máy móc, thiết bị"),
  payable: p("Accounts payable", "Phải trả người bán"),
  deposit: p("Customer advances", "Tiền khách trả trước"),
  capital: p("Owner capital", "Vốn chủ sở hữu góp"),
  revenue: p("Service revenue", "Doanh thu dịch vụ"),
  rent: p("Rent expense", "Chi phí thuê mặt bằng"),
};
type Line = readonly [account: keyof typeof accounts, amount: number];
// Positive amounts are debits; negative amounts are credits.
type Event = { date: string; record: Text; entries: readonly Line[] };

export const juneJournal = [
  {
    date: "01",
    record: p(
      "Bank receipt: owner contributes 30 in cash",
      "Báo Có ngân hàng: chủ góp vốn 30 bằng tiền",
    ),
    entries: [
      ["cash", 30],
      ["capital", -30],
    ],
  },
  {
    date: "04",
    record: p(
      "Equipment received for 18; paid 6 now and owe 12 to the supplier",
      "Đã nhận máy giá 18; trả ngay 6 và còn phải trả nhà cung cấp 12",
    ),
    entries: [
      ["equipment", 18],
      ["cash", -6],
      ["payable", -12],
    ],
  },
  {
    date: "08",
    record: p(
      "Customer accepts completed printing work for 10; nothing paid yet",
      "Khách nghiệm thu đơn in trị giá 10; chưa thanh toán",
    ),
    entries: [
      ["receivable", 10],
      ["revenue", -10],
    ],
  },
  {
    date: "12",
    record: p(
      "Bank receives 4 against the 8 June invoice",
      "Ngân hàng báo thu 4 cho hóa đơn ngày 8/6",
    ),
    entries: [
      ["cash", 4],
      ["receivable", -4],
    ],
  },
  {
    date: "20",
    record: p(
      "Shop transfers 5 to the equipment supplier against the earlier debt",
      "Xưởng chuyển 5 cho nhà cung cấp máy để trả bớt khoản nợ trước đó",
    ),
    entries: [
      ["payable", 5],
      ["cash", -5],
    ],
  },
  {
    date: "25",
    record: p(
      "Receives 3 for a July order; no part of that order is completed in June",
      "Nhận trước 3 cho đơn in tháng 7; chưa thực hiện phần nào trong tháng 6",
    ),
    entries: [
      ["cash", 3],
      ["deposit", -3],
    ],
  },
  {
    date: "30",
    record: p(
      "Pays 2 for premises used entirely in June",
      "Trả 2 tiền thuê cho phần mặt bằng đã sử dụng trong tháng 6",
    ),
    entries: [
      ["rent", 2],
      ["cash", -2],
    ],
  },
] as const satisfies readonly Event[];

export function workshop(lang: Locale) {
  const txt = (en: string, vi: string) => p(en, vi)[lang];
  const records = [
    txt(
      "| Day in June | Source record or confirmed event |",
      "| Ngày trong tháng 6 | Chứng từ hoặc nghiệp vụ đã xác nhận |",
    ),
    "| ---: | --- |",
    ...juneJournal.map(({ date, record }) => `| ${date} | ${record[lang]} |`),
  ].join("\n");
  const journal = [
    txt("| Day | Account | Debit | Credit |", "| Ngày | Tài khoản | Nợ | Có |"),
    "| ---: | --- | ---: | ---: |",
    ...juneJournal.flatMap(({ date, entries }) =>
      entries.map(
        ([account, value], i) =>
          `| ${i === 0 ? date : ""} | ${accounts[account][lang]} | ${value > 0 ? value : ""} | ${value < 0 ? -value : ""} |`,
      ),
    ),
  ].join("\n");
  return [
    readingSection(
      p(
        "June records for a neighborhood print shop",
        "Chứng từ tháng 6 của một xưởng in",
      ),
      [
        txt(
          "The business starts on 1 June with zero balances. Amounts are in **millions of VND**. Treat all receipts and payments as movements in the Cash account. Use the eight accounts shown below; ignore tax and do not enter period-end adjustments yet.",
          "Xưởng bắt đầu hoạt động ngày 1/6 với các số dư bằng 0. Đơn vị: **triệu đồng**. Ghi các khoản thu, chi qua ngân hàng vào tài khoản Tiền. Dùng tám tài khoản dưới đây, không xét thuế và chưa ghi bút toán điều chỉnh cuối kỳ.",
        ),
        Object.values(accounts)
          .map((labels) => labels[lang])
          .join(" · "),
        records,
      ].join("\n\n"),
      lang,
    ),
    readingSection(
      p("Journalize, post, and check", "Ghi nhật ký, chuyển sổ và kiểm tra"),
      txt(
        "1. For each record, identify the accounts and enter each debit and credit in date order. Explain why 4 June has three lines.\n2. Post the lines to individual accounts. Show the dates and calculate the closing balance for Cash and Accounts payable; then prepare the complete unadjusted trial balance on 30 June.\n3. Suppose the clerk credited Service revenue instead of Customer advances on 25 June. Would the trial balance still agree? Give one check against the source record that would reveal the mistake.",
        "1. Với từng chứng từ, xác định tài khoản liên quan và ghi Nợ, Có theo thứ tự ngày. Giải thích vì sao bút toán ngày 4/6 có ba dòng.\n2. Chuyển từng dòng sang sổ cái của tài khoản tương ứng. Ghi ngày và tính số dư cuối kỳ của Tiền và Phải trả người bán, rồi lập bảng cân đối thử chưa điều chỉnh ngày 30/6.\n3. Giả sử ngày 25/6 kế toán ghi Có Doanh thu dịch vụ thay vì Tiền khách trả trước. Tổng bên Nợ và bên Có còn bằng nhau không? Nêu một cách đối chiếu chứng từ để phát hiện lỗi.",
      ),
      lang,
    ),
    "::reading-answer",
    txt(
      "**Journal.** The equipment arrived in full, but only part was paid. Record the full asset and split its credits between cash and the supplier debt.",
      "**Nhật ký.** Xưởng đã nhận máy nhưng mới trả một phần. Ghi Nợ đủ giá trị máy; bên Có tách phần tiền đã trả và phần còn nợ.",
    ),
    journal,
    txt(
      "**Ledger.** Cash: debits on 01, 12 and 25 June are 30, 4 and 3; credits on 04, 20 and 30 June are 6, 5 and 2. Balance: **24 debit**. Accounts payable: credit 12 on 04 June and debit 5 on 20 June. Balance: **7 credit**. Keep the dates so each line can be traced back to the journal.",
      "**Sổ cái.** Tài khoản Tiền ghi Nợ 30, 4 và 3 vào ngày 1, 12 và 25/6; ghi Có 6, 5 và 2 vào ngày 4, 20 và 30/6. Số dư **Nợ 24**. Phải trả người bán ghi Có 12 ngày 4/6 và ghi Nợ 5 ngày 20/6, còn dư **Có 7**. Giữ ngày để lần ngược từng dòng về nhật ký.",
    ),
    txt(
      "**Unadjusted trial balance, 30 June.** Debit: Cash 24, Accounts receivable 6, Equipment 18, Rent expense 2. Credit: Accounts payable 7, Customer advances 3, Owner capital 30, Service revenue 10. Each column totals **50**. These totals are sums of net account balances, not the sums of all journal movements.",
      "**Bảng cân đối thử chưa điều chỉnh ngày 30/6.** Dư Nợ: Tiền 24, Phải thu khách hàng 6, Máy móc thiết bị 18, Chi phí thuê 2. Dư Có: Phải trả người bán 7, Tiền khách trả trước 3, Vốn chủ sở hữu góp 30, Doanh thu dịch vụ 10. Mỗi cột cộng được **50**. Đây là tổng số dư từng bên, không phải tổng phát sinh trong nhật ký.",
    ),
    txt(
      "**Check the advance.** The error would still give 50 on each side, but revenue would be 13 and the advance liability would be missing. Compare the receipt to the July order and look for evidence that printing was complete by 30 June. It was not, so the 3 remains a liability at that date.",
      "**Kiểm tra tiền nhận trước.** Hai cột vẫn cùng bằng 50, nhưng doanh thu sẽ thành 13 và thiếu nợ phải trả do nhận trước. Đối chiếu phiếu thu với đơn hàng tháng 7 và kiểm tra đã hoàn thành đơn trước hết ngày 30/6 chưa. Xưởng chưa in, nên 3 vẫn là nợ phải trả tại ngày đó.",
    ),
    "::end-reading-answer",
    independentPractice(
      [
        p(
          "A design studio starts with cash 16 and owner capital 16. In August, it earns 9 on credit, collects 2 against that bill, and pays 3 for rent used in August. A clerk posts the first two events correctly but posts the rent debit on the credit side of Rent expense. The cash line is correct. Find the correct account balances, the trial-balance totals if not corrected, and how to fix the posting without touching cash again. Amounts are in millions of VND.",
          "Đầu kỳ, một cơ sở thiết kế có Tiền 16 và Vốn chủ sở hữu góp 16. Trong tháng 8, cơ sở hoàn thành dịch vụ trị giá 9 cho khách trả sau, thu được 2 trong khoản đó và trả 3 tiền thuê cho mặt bằng đã sử dụng trong tháng 8. Hai nghiệp vụ đầu được chuyển sổ đúng. Riêng tiền thuê, kế toán ghi nhầm dòng Nợ sang bên Có của Chi phí thuê, còn dòng Tiền đã ghi đúng. Tính số dư đúng của các tài khoản, tổng hai cột nếu chưa sửa và cách sửa mà không ghi Tiền lần nữa. Đơn vị: triệu đồng.",
        ),
        p(
          "Correct debit balances: Cash **15** (16 + 2 − 3), Receivables **7** (9 − 2), Rent expense **3**. Correct credits: Owner capital **16** and Revenue **9**. Both columns should total 25. The bad posting leaves debit total 22 and credit total 28. In the posting records reverse the erroneous credit of 3 and enter the original debit of 3, with references to the correct journal entry. Do not post the cash line again.",
          "Số dư Nợ đúng: Tiền **15** (16 + 2 − 3), Phải thu **7** (9 − 2), Chi phí thuê **3**. Số dư Có đúng: Vốn chủ sở hữu góp **16** và Doanh thu **9**. Hai cột đúng cùng bằng 25. Ghi nhầm làm tổng Nợ còn 22 và tổng Có thành 28. Trên sổ cái, hủy dòng ghi Có 3 sai và chuyển đúng dòng Nợ 3 từ nhật ký sang, ghi rõ tham chiếu bút toán gốc. Không ghi lại dòng Tiền.",
        ),
      ],
      lang,
    ),
  ].join("\n\n");
}
