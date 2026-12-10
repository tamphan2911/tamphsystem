import { p } from "../textbook-path/model";
import { accountingSection } from "./accounting";
import { chapterRows, workshop } from "./model";

export const postingFixture = {
  invoices: [
    { id: "IV-151", supplier: "S-11", day: 4, amount: 6000, debit: "repairs" },
    {
      id: "IV-152",
      supplier: "S-12",
      day: 11,
      amount: 12000,
      debit: "equipment",
    },
  ],
  payments: [
    { id: "PAY-9", for: "IV-151", day: 20, amount: 2500 },
    { id: "PAY-10", for: "IV-152", day: 26, amount: 4000 },
  ],
  delayedDay: 32,
  cutoff: 30,
  generalLedgerReported: 12000,
  depreciation: 500,
} as const;

const f = postingFixture;
const format = (amount: number, lang: 0 | 1) =>
  new Intl.NumberFormat(lang ? "vi-VN" : "en-US").format(amount);
const rows = [
  ...f.invoices.map(
    (row) => [row.id, row.supplier, row.day, row.amount] as const,
  ),
  ...f.payments.map((row) => [row.id, row.for, row.day, row.amount] as const),
];
const records = (lang: 0 | 1) =>
  rows
    .map(
      ([id, ref, day, amount]) =>
        `| ${id} | ${ref} | ${lang ? `${day}/06` : `June ${day}`} | ${format(amount, lang)} |`,
    )
    .join("\n");

const accountingWorkshop = workshop({
  key: "reconcile-postings-and-open-items",
  title: p(
    "Reconcile payables and the general ledger at June close",
    "Đối chiếu công nợ phải trả với sổ cái khi khóa sổ tháng 6",
  ),
  setup: p(
    `You prepare the June close for fictional company C-01. All amounts are in thousands of VND. There are no opening payables, taxes, discounts or other June entries in this exercise. Invoices are approved and posted on the dates shown; payments are posted and applied to the invoice shown. IV-151 is an accepted repair service assigned to maintenance cost center CC-04. IV-152 is capital equipment recognized on June 11 and put into use that day. Apply the specified June depreciation of 500; you do not need to calculate depreciation from tax rules.\n\n| Document | Supplier or upstream invoice | Posting date | Amount (thousand VND) |\n| --- | --- | --- | --- |\n${records(0)}\n\nAt June 30, an independently extracted general-ledger payables control balance shows a credit of 12,000. Compare it with the case documents before signing off. Work on paper or in any spreadsheet.`,
    `Bạn chuẩn bị khóa sổ tháng 6 cho công ty giả định C-01. Tất cả số tiền tính bằng nghìn đồng. Bài này không có số dư phải trả đầu kỳ, thuế, chiết khấu hoặc bút toán tháng 6 nào khác. Hóa đơn được duyệt và ghi sổ theo ngày trong bảng; khoản trả được ghi sổ và phân bổ cho đúng hóa đơn đã nêu. IV-151 là dịch vụ sửa chữa đã nghiệm thu, tập hợp vào trung tâm chi phí bảo trì CC-04. IV-152 là thiết bị đủ điều kiện ghi tăng tài sản ngày 11/06 và đưa vào sử dụng cùng ngày. Khấu hao tháng 6 đã cho là 500; không cần tính theo quy định thuế.\n\n| Chứng từ | Nhà cung cấp hoặc hóa đơn gốc | Ngày ghi sổ | Số tiền (nghìn đồng) |\n| --- | --- | --- | --- |\n${records(1)}\n\nTại ngày 30/06, báo cáo sổ cái được trích xuất riêng cho thấy tài khoản tổng hợp phải trả có số dư Có 12.000. Hãy đối chiếu với chứng từ của bài trước khi xác nhận khóa sổ. Có thể làm trên giấy hoặc bảng tính.`,
  ),
  attempt: [
    p(
      "1. Write the two-account debit and credit for each of the four rows and for June depreciation. Keep each source reference and identify the one cost-center assignment.\n2. List the two June 30 invoice open amounts and compare their sum with the reported control account. State the direction and amount of any difference, whether you can sign off now, and one specific document-level check to run.\n3. In a separate scenario, move PAY-10 to July 2 and leave everything else unchanged. Update the June open items, bank cash outflow and the June expense. Do not treat the reported 12,000 as a newly verified July-variant ledger balance. Deliver both open-item schedules, the journal list and your close decision.",
      "1. Với từng dòng trong bốn chứng từ và bút toán khấu hao tháng 6, ghi tài khoản Nợ, tài khoản Có và số tiền. Giữ mã chứng từ gốc và xác định khoản nào gắn với trung tâm chi phí.\n2. Tính số còn phải trả của từng hóa đơn tại 30/06 rồi so tổng với số dư tài khoản tổng hợp. Nêu chênh lệch theo chiều nào, bao nhiêu, đã có thể xác nhận khóa sổ chưa và cần kiểm tra chứng từ cụ thể nào.\n3. Trong tình huống riêng, chuyển PAY-10 sang 02/07, giữ nguyên các dữ kiện còn lại. Cập nhật số phải trả tháng 6, tiền đã chi qua ngân hàng và chi phí tháng 6. Không coi số dư báo cáo 12.000 là số đã được xác minh lại cho tình huống đổi ngày. Kết quả gồm hai bảng công nợ, bảng bút toán và quyết định khóa sổ.",
    ),
    p(
      "IV-151: debit repairs 6,000 (CC-04), credit payables 6,000. IV-152: debit equipment 12,000, credit payables 12,000. PAY-9: debit payables and credit cash 2,500. PAY-10: debit payables and credit cash 4,000. Depreciation: debit depreciation expense and credit accumulated depreciation 500. Each entry balances.\n\nThe open balances are IV-151 **3,500** and IV-152 **8,000**; total **11,500**. The reported ledger credit exceeds the documented detail by **500**. Do not sign off: compare individual debits and credits against IV-151, IV-152, PAY-9 and PAY-10 under C-01 at the same cutoff. The difference happens to equal depreciation, but that coincidence does not prove its cause.\n\nIf PAY-10 posts July 2, June open balances are **3,500** and **12,000**, totaling **15,500**. June payments fall from **6,500** to **2,500**; June expense remains **6,500** (repair 6,000 plus depreciation 500). Equipment's June net carrying amount is 11,500. The revised June general ledger should be independently extracted and reconciled again.",
      "IV-151: Nợ chi phí sửa chữa 6.000 (CC-04), Có phải trả 6.000. IV-152: Nợ thiết bị 12.000, Có phải trả 12.000. PAY-9: Nợ phải trả, Có tiền 2.500. PAY-10: Nợ phải trả, Có tiền 4.000. Khấu hao: Nợ chi phí khấu hao, Có hao mòn lũy kế 500. Từng bút toán đều cân.\n\nSố còn nợ IV-151 là **3.500**, IV-152 là **8.000**, tổng **11.500**. Số dư Có trên báo cáo sổ cái cao hơn chứng từ chi tiết **500**. Chưa xác nhận khóa sổ: so từng phát sinh Nợ và Có với IV-151, IV-152, PAY-9 và PAY-10 của C-01 tại cùng ngày chốt. Chênh lệch tình cờ bằng khấu hao, nhưng trùng số tiền không đủ chứng minh nguyên nhân.\n\nNếu PAY-10 ghi ngày 02/07, số phải trả cuối tháng 6 là **3.500** và **12.000**, tổng **15.500**. Tiền trả trong tháng 6 giảm từ **6.500** xuống **2.500**; chi phí tháng 6 vẫn **6.500** (sửa chữa 6.000 và khấu hao 500). Giá trị thiết bị còn lại trên sổ cuối tháng 6 là 11.500. Hãy trích xuất lại sổ cái theo tình huống mới rồi đối chiếu độc lập.",
    ),
  ],
});

export function accountingRows() {
  return chapterRows(
    accountingSection,
    p(
      "Financial and management accounting",
      "Kế toán tài chính và kế toán quản trị",
    ),
    [
      p(
        "Separate the company ledger, cost-center reporting and source documents.",
        "Phân biệt sổ cái của công ty, báo cáo theo trung tâm chi phí và chứng từ gốc.",
      ),
      p(
        "Trace a balanced posting and distinguish the expense, liability and payment dates.",
        "Lần theo bút toán cân và phân biệt lúc ghi chi phí, phát sinh công nợ và thanh toán.",
      ),
      p(
        "Reconcile open invoice balances and explain what changes when a payment crosses the cutoff.",
        "Đối chiếu số còn nợ trên hóa đơn và giải thích điều gì đổi khi khoản trả qua ngày chốt.",
      ),
    ],
    [accountingWorkshop],
  );
}
