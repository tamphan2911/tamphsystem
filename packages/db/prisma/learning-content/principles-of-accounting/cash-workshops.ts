import {
  independentPractice,
  readingSection,
  type Locale,
} from "../reading-structure";
import { p } from "../textbook-path/model";

export const reconciliationCase = {
  bank: 118.4,
  book: 115.1,
  depositInTransit: 12.6,
  notCleared: 8.8,
  customerTransfer: 9,
  bankFee: 0.4,
  returnedCustomerPayment: 1.5,
} as const;

export const receivableAging = [
  { label: p("Not yet due", "Chưa đến hạn"), balance: 120, risk: 1 },
  { label: p("1–30 days past due", "Quá hạn 1–30 ngày"), balance: 40, risk: 4 },
  {
    label: p("31–60 days past due", "Quá hạn 31–60 ngày"),
    balance: 20,
    risk: 15,
  },
  {
    label: p("More than 60 days past due", "Quá hạn trên 60 ngày"),
    balance: 10,
    risk: 40,
  },
] as const;
export const beforeAllowance = 3.2;

export function bankWorkshop(lang: Locale) {
  const t = (en: string, vi: string) => p(en, vi)[lang];
  return [
    readingSection(
      p(
        "Reconcile the October bank statement",
        "Đối chiếu sao kê ngân hàng tháng 10",
      ),
      [
        t(
          "A packaging supplier compares its own cash ledger and the bank statement as of 31 October. All amounts are in **millions of VND**. The accountant verified all references against receipts or payment instructions and checked the first few days of November. There are no other reconciling items.",
          "Một cơ sở cung cấp bao bì đối chiếu sổ Tiền với sao kê ngân hàng tại ngày 31/10. Đơn vị: **triệu đồng**. Kế toán đã đối chiếu mã giao dịch với chứng từ thu, chi và kiểm tra các ngày đầu tháng 11. Ngoài các khoản dưới đây không còn chênh lệch nào khác.",
        ),
        t(
          "| Record or item | Amount | What the accountant verified |\n| --- | ---: | --- |\n| Bank statement closing balance | 118.4 | Bank records through 31 October |\n| Cash ledger balance before reconciliation | 115.1 | Business records through 31 October |\n| Deposit in transit | 12.6 | The business posted a deposit made on 31 October; the bank posted it on 1 November |\n| Supplier payment not yet cleared | 8.8 | The business posted the check already issued to its supplier; the bank paid the check on 2 November |\n| Customer bank transfer | 9.0 | The bank credited the transfer against a known outstanding invoice; the business had not applied it |\n| Bank fee | 0.4 | Charged by the bank; not yet recorded by the business |\n| Returned customer check | 1.5 | The bank reversed a check previously recorded as collection of a customer receivable; the books still show the collection |",
          "| Chứng từ hoặc khoản chênh lệch | Số tiền | Kết quả kiểm tra |\n| --- | ---: | --- |\n| Số dư cuối kỳ trên sao kê | 118,4 | Ngân hàng ghi đến hết ngày 31/10 |\n| Số dư sổ Tiền trước đối chiếu | 115,1 | Cơ sở ghi đến hết ngày 31/10 |\n| Tiền gửi đang chuyển | 12,6 | Cơ sở đã ghi khoản nộp ngày 31/10; ngân hàng ghi Có ngày 1/11 |\n| Khoản trả nhà cung cấp chưa qua ngân hàng | 8,8 | Cơ sở đã ghi séc giao cho nhà cung cấp; đến ngày 2/11 ngân hàng mới thanh toán |\n| Khách trả tiền qua ngân hàng | 9,0 | Ngân hàng đã ghi Có; có mã hóa đơn đang phải thu nhưng cơ sở chưa ghi khoản thu |\n| Phí ngân hàng | 0,4 | Ngân hàng đã trừ; cơ sở chưa ghi sổ |\n| Séc của khách bị trả lại | 1,5 | Ngân hàng đã đảo khoản thu từ séc; cơ sở vẫn ghi là đã thu khoản phải thu đó |",
        ),
      ].join("\n\n"),
      lang,
    ),
    readingSection(
      p(
        "Prepare and approve the reconciliation",
        "Lập và rà soát bảng đối chiếu",
      ),
      t(
        "1. Adjust each starting balance on its own side and find reconciled cash. Identify which items have already been booked by the business.\n2. Record only the journal entries the business still needs. Explain why none is new sales revenue.\n3. One employee prepares outgoing payments and posts the ledger. Propose a specific independent review and the evidence the reviewer should retain.",
        "1. Điều chỉnh lần lượt số dư theo sao kê và số dư theo sổ để tìm số tiền sau đối chiếu. Chỉ ra khoản nào cơ sở đã ghi rồi.\n2. Chỉ ghi các bút toán còn thiếu trên sổ. Giải thích vì sao không có khoản nào là doanh thu bán hàng mới.\n3. Một nhân viên vừa lập lệnh chi vừa ghi sổ. Đề xuất một bước kiểm tra độc lập cụ thể và nêu bằng chứng người kiểm tra cần lưu.",
      ),
      lang,
    ),
    "::reading-answer",
    t(
      "**Bank side:** 118.4 + 12.6 − 8.8 = **122.2**. The business has already posted those two timing items. Keep them on the reconciliation and check they clear; do not post them again.\n\n**Book side:** 115.1 + 9.0 − 0.4 − 1.5 = **122.2**. Debit Cash 9 and credit Accounts receivable 9; debit Bank fee expense 0.4 and credit Cash 0.4; debit Accounts receivable 1.5 and credit Cash 1.5. Reversing the failed collection restores the customer's debt. The underlying sale was recorded earlier.\n\n**Control:** have a person who did not prepare or post the payments obtain the bank statement directly, compare payee and amount to approved instructions, and sign off on this reconciliation, open items and all corrections. Save dated evidence of the independent review and any follow-up.",
      "**Phía sao kê:** 118,4 + 12,6 − 8,8 = **122,2**. Hai khoản chênh lệch thời điểm này cơ sở đã ghi rồi. Giữ chúng trên bảng đối chiếu và kiểm tra khi ngân hàng ghi nhận, không ghi sổ lần nữa.\n\n**Phía sổ:** 115,1 + 9,0 − 0,4 − 1,5 = **122,2**. Ghi Nợ Tiền 9, Có Phải thu khách hàng 9; Nợ Chi phí ngân hàng 0,4, Có Tiền 0,4; Nợ Phải thu khách hàng 1,5, Có Tiền 1,5. Đảo khoản thu từ séc bị từ chối để khôi phục khoản nợ của khách. Doanh thu của giao dịch gốc đã ghi trước đó.\n\n**Kiểm soát:** Người không lập và không ghi sổ các khoản chi cần lấy sao kê trực tiếp từ ngân hàng, đối chiếu người nhận và số tiền với lệnh đã duyệt, rồi ký xác nhận bảng đối chiếu, các khoản chưa khớp và bút toán sửa. Lưu dấu vết kiểm tra có ngày và việc theo dõi sau đó.",
    ),
    "::end-reading-answer",
    independentPractice(
      [
        p(
          "A bakery's bank statement ends at 74 and its cash ledger shows 70. It already recorded a deposit of 7 and a check payment of 9, neither of which has cleared. The bank shows a fee of 1 and a direct customer transfer of 3 against an existing invoice; neither is in the ledger. Give the reconciled balance on each side and the two entries needed. Amounts are in millions of VND.",
          "Sao kê của một tiệm bánh có số dư 74, sổ Tiền có 70. Tiệm đã ghi khoản nộp 7 và khoản trả bằng séc 9; ngân hàng chưa ghi hai khoản này. Sao kê có phí 1 và khoản khách chuyển 3 để trả hóa đơn cũ; cả hai chưa ghi vào sổ. Tính số dư sau đối chiếu ở mỗi phía và nêu hai bút toán cần ghi. Đơn vị: triệu đồng.",
        ),
        p(
          "Both sides give **72**: bank 74 + 7 − 9; books 70 − 1 + 3. Record a debit to Bank fee expense and credit to Cash of 1, and a debit to Cash and credit to Accounts receivable of 3. No repeat entries for the deposit or check.",
          "Hai phía đều ra **72**: sao kê 74 + 7 − 9; sổ 70 − 1 + 3. Ghi Nợ Chi phí ngân hàng và Có Tiền 1; ghi Nợ Tiền, Có Phải thu khách hàng 3. Không ghi lại khoản nộp và khoản trả bằng séc.",
        ),
      ],
      lang,
    ),
  ].join("\n\n");
}

export function allowanceWorkshop(lang: Locale) {
  const t = (en: string, vi: string) => p(en, vi)[lang];
  const table = [
    t(
      "| Age on 31 October | Gross balance | Estimated uncollectible |",
      "| Tuổi nợ ngày 31/10 | Phải thu gộp | Tỷ lệ ước tính không thu được |",
    ),
    "| --- | ---: | ---: |",
    ...receivableAging.map(
      ({ label, balance, risk }) =>
        `| ${label[lang]} | ${balance} | ${risk}% |`,
    ),
  ].join("\n");
  return [
    readingSection(
      p(
        "Estimate the collectible receivables",
        "Ước tính số phải thu có thể thu hồi",
      ),
      [
        t(
          "After posting the bank entries, the supplier has the receivable aging below. The allowance already has a 3.2 credit balance. Use the stated estimates for this exercise; all amounts are in **millions of VND**. In November, the supplier approves a write-off of 2.5 for one customer already included in the October estimate. There are no other November changes before or at the write-off.",
          "Sau khi ghi các bút toán từ sao kê, cơ sở có bảng tuổi nợ bên dưới. Dự phòng đang dư Có 3,2. Dùng tỷ lệ đề bài cho; đơn vị: **triệu đồng**. Sang tháng 11, cơ sở duyệt xóa sổ 2,5 nợ của một khách đã nằm trong ước tính tháng 10. Trước và tại lúc xóa sổ không có thay đổi nào khác trong tháng 11.",
        ),
        table,
      ].join("\n\n"),
      lang,
    ),
    readingSection(
      p(
        "Calculate the target, adjustment and write-off",
        "Tính dự phòng cần có, khoản điều chỉnh và bút toán xóa sổ",
      ),
      t(
        "1. Estimate uncollectible amounts by age group. Find the required ending allowance, the October expense adjustment, and net accounts receivable after adjustment.\n2. Post the November write-off. Compare gross receivables, the allowance and net receivables immediately before and after it. Explain why the entry is not a new estimate of total expected losses.\n3. A colleague suggests using the same loss rate even after older balances start taking longer to collect. Name one piece of evidence you would check before the next estimate.",
        "1. Tính số ước tính không thu được cho từng nhóm tuổi nợ. Tìm dự phòng cuối kỳ cần có, chi phí điều chỉnh tháng 10 và giá trị phải thu thuần sau điều chỉnh.\n2. Ghi bút toán xóa sổ tháng 11. So phải thu gộp, dự phòng và phải thu thuần ngay trước và sau. Giải thích vì sao bút toán này không phải một lần ước tính mới cho toàn bộ khoản phải thu.\n3. Một đồng nghiệp muốn giữ nguyên tỷ lệ dự phòng dù các khoản nợ cũ đang mất nhiều thời gian hơn mới thu được. Nêu một bằng chứng cần kiểm tra trước lần ước tính sau.",
      ),
      lang,
    ),
    "::reading-answer",
    t(
      "**October estimate.** The four expected losses are 1.2, 1.6, 3.0 and 4.0. The required credit allowance is **9.8**. With 3.2 already credited, debit Bad debt expense and credit Allowance for doubtful accounts for the difference, **6.6**. Net receivables are **180.2** (190.0 − 9.8).\n\n**November write-off.** Debit Allowance and credit Accounts receivable for 2.5. Gross receivables fall from 190.0 to 187.5 and the credit allowance falls from 9.8 to 7.3. Without other updates, net receivables stay **180.2**. Do not record another expense for an amount already provided for by the allowance. Re-estimate the remaining portfolio at the next reporting date.\n\n**Evidence.** Review actual collections since October by age group and compare them with the past collection history underlying the assumed rates. Follow up on large disputed amounts separately.",
      "**Ước tính tháng 10.** Bốn nhóm ước tính không thu được lần lượt 1,2; 1,6; 3,0 và 4,0. Dự phòng cần dư Có **9,8**. Đã có 3,2, nên ghi Nợ Chi phí nợ khó đòi và Có Dự phòng phải thu khó đòi phần chênh **6,6**. Phải thu thuần **180,2** (190,0 − 9,8).\n\n**Xóa sổ tháng 11.** Ghi Nợ Dự phòng, Có Phải thu khách hàng 2,5. Phải thu gộp giảm từ 190,0 còn 187,5, số dư Có của dự phòng giảm từ 9,8 còn 7,3. Nếu không có thay đổi khác, phải thu thuần vẫn **180,2**. Không ghi thêm chi phí cho khoản đã được dự phòng. Đến kỳ báo cáo sau, ước tính lại phần phải thu còn lại.\n\n**Bằng chứng.** Xem số thu thực tế từ sau tháng 10 theo từng nhóm tuổi nợ, rồi so với lịch sử thu tiền dùng để ước tính tỷ lệ. Kiểm tra riêng các khoản tranh chấp có số dư lớn.",
    ),
    "::end-reading-answer",
    independentPractice(
      [
        p(
          "Another company has gross receivables of 82. Its aging suggests an ending allowance of 5. The existing allowance has a debit balance of 1 after earlier write-offs. Find the required credit adjustment and net receivables. Why is the expense larger than the target allowance? Amounts are in millions of VND.",
          "Một cơ sở khác có phải thu gộp 82. Bảng tuổi nợ cho thấy cần dự phòng cuối kỳ 5. Sau các lần xóa sổ trước đó, dự phòng đang dư Nợ 1. Tính số cần ghi Có để điều chỉnh và phải thu thuần. Vì sao chi phí lần này lớn hơn số dư dự phòng cần có? Đơn vị: triệu đồng.",
        ),
        p(
          "Debit Bad debt expense and credit Allowance **6**. One first cancels the existing debit of 1 and the remaining 5 creates the required credit. Net receivables are **77** (82 − 5). The target is an ending balance; expense is the required movement from the current balance.",
          "Ghi Nợ Chi phí nợ khó đòi, Có Dự phòng **6**. Một phần để bù số dư Nợ 1, phần còn lại tạo số dư Có 5 cần có. Phải thu thuần **77** (82 − 5). Mức 5 là số dư đích; chi phí là phần phải điều chỉnh từ số dư hiện tại.",
        ),
      ],
      lang,
    ),
  ].join("\n\n");
}
