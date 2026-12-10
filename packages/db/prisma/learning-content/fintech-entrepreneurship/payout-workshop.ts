import { fintechLesson, fintechPractice, t } from "./model";

export const payoutWorkshop = fintechLesson({
  key: "reconcile-payout-batches-to-dated-bank-entries",
  title: t(
    "Workshop: Reconcile six payout batches",
    "Thực hành: Đối soát sáu lô chi trả",
  ),
  concept: t(
    "A reconciliation explains how one set of records agrees with another. A batch can split into multiple credits, and two merchants can have the same batch label. A match needs the correct record keys, not just a similar amount. Items remaining unmatched are part of the result: they are not records to hide so the totals agree.",
    "Đối soát giải thích hai bộ chứng từ khớp nhau đến đâu. Một lô có thể được ghi có nhiều lần, và hai quầy có thể trùng mã lô. Muốn ghép đúng cần đúng mã nhận diện, không chỉ nhìn số tiền gần nhau. Các khoản chưa khớp cũng là kết quả, không được giấu đi để làm tổng trông cân.",
  ),
  method: t(
    "Keep an untouched copy of both sources. Check repeated bank-entry IDs: identical duplicates in this fixture get counted once, while conflicting details would need verification. Group unique bank credits by merchant, batch and currency. Calculate expected net from its components for each corresponding provider row. Compare first as of the cutoff, then after the later verified posting. Keep bank-only entries in a separate list.",
    "Giữ bản gốc của cả hai nguồn. Kiểm mã giao dịch ngân hàng bị lặp: dòng trùng hoàn toàn trong bài chỉ tính một lần; nếu chi tiết khác nhau thì phải xác minh. Gom các khoản ghi có duy nhất theo quầy, mã lô và loại tiền. Tính số ròng dự kiến từ từng thành phần của dòng chi trả tương ứng. So tại mốc chốt trước, rồi tính lại khi có ghi có xác minh sau đó. Để riêng các khoản chỉ có trên sao kê.",
  ),
  worked: t(
    "A provider expects 450,000 VND for one merchant. Unique bank credits under the same merchant and batch are 300,000 and 150,000. The first line appears twice in the export. The balance is 450,000 after removing the duplicate, not 750,000. A fourth credit with the same batch label under a different merchant cannot be assigned to this merchant.",
    "Một nhà cung cấp dự kiến chuyển 450.000 đồng cho một quầy. Hai giao dịch ngân hàng khác mã nhưng cùng quầy và lô là 300.000 và 150.000. Dòng 300.000 xuất hiện hai lần trong tệp. Bỏ dòng trùng thì tổng là 450.000, không phải 750.000. Một khoản khác trùng mã lô nhưng thuộc quầy khác không được ghép vào quầy này.",
  ),
  variation: t(
    "A new statement can confirm a payment after the reporting cutoff. The later reconciliation should show it cleared and when; the historical bank total at the original cutoff should remain readable. If payment has not arrived by its agreed date, use the missing reference and provider schedule to request a trace.",
    "Sao kê mới có thể xác nhận một khoản về sau mốc chốt. Bản đối soát sau ghi đã nhận và ngày nhận; vẫn giữ số ngân hàng ở mốc cũ. Nếu qua ngày đã hẹn mà chưa nhận, dùng mã lô còn thiếu và lịch nhà cung cấp để yêu cầu tra soát.",
  ),
  practice: [
    t(
      `Open [provider batches](${fintechPractice}/payout-batches.csv) and [bank entries](${fintechPractice}/payout-bank-entries.csv) in one spreadsheet. All amounts are VND. In the provider sheet, compute gross minus posted refunds, fees and new holds plus releases. In the bank sheet, count identical repeats of a \`bank_entry\` once; keep genuinely separate credits even when a batch is split. Match on \`merchant\`, \`batch\` and \`currency\`. Build one row per provider batch with expected net, unique matched bank cash through May 31 inclusive, difference (expected minus matched), and status. List bank-only amounts separately. Then add June 1 and explain which differences remain and why. Do not use the bank-only entry to fill a different batch.`,
      `Mở [bảng lô chi trả](${fintechPractice}/payout-batches.csv) và [sao kê ngân hàng](${fintechPractice}/payout-bank-entries.csv) trong cùng tệp bảng tính. Mọi số tính bằng đồng. Ở bảng lô, lấy tổng thu trừ hoàn tiền đã ghi, phí và tạm giữ mới, rồi cộng phần trả lại từ tạm giữ. Ở sao kê, mã \`bank_entry\` lặp y hệt chỉ tính một lần; giữ các khoản ghi có khác mã nếu lô được chia. Ghép theo \`merchant\` (quầy), \`batch\` (lô) và \`currency\` (loại tiền). Lập mỗi lô một dòng gồm số ròng dự kiến, tiền ngân hàng khớp đến hết 31/5, chênh lệch (dự kiến trừ đã khớp) và trạng thái. Liệt kê riêng số chỉ có trên sao kê. Sau đó tính thêm 1/6, giải thích phần nào vẫn lệch và vì sao. Không lấy khoản chỉ có trên sao kê để lấp lô khác.`,
    ),
    t(
      "Expected by row: 830,000; 625,000; 520,000; 620,000; 390,000; 292,000 VND, totaling 3,277,000. Matched through May 31: 830,000; 0; 510,000; 620,000; 390,000; 0, totaling 2,350,000. On May 31, the 927,000 gap comprises 625,000 not yet posted, 10,000 short on stall 1 B03, and 292,000 unmatched on stall 2 B05. Stall 2 B04 correctly combines the two different bank entries. Bank-only X09 is 180,000; all unique May bank cash in the inputs totals 2,530,000, of which 2,350,000 is assigned. On June 1 B02 posts, raising matched cash to 2,975,000 and lowering the unresolved difference to 302,000. Keep the 10,000 mismatch and B05 open for trace, and keep X09 separately pending assignment.",
      "Số ròng dự kiến theo thứ tự: 830.000; 625.000; 520.000; 620.000; 390.000; 292.000 đồng, tổng 3.277.000. Tiền khớp đến hết 31/5: 830.000; 0; 510.000; 620.000; 390.000; 0, tổng 2.350.000. Chênh ngày 31/5 là 927.000 gồm 625.000 chưa ghi có, 10.000 nhận thiếu tại B03 quầy 1 và 292.000 chưa khớp ở B05 quầy 2. B04 quầy 2 cộng đúng hai giao dịch ngân hàng khác mã. X09 chỉ có trên sao kê, 180.000; toàn bộ tiền ngân hàng không trùng trong tháng 5 là 2.530.000, trong đó 2.350.000 đã ghép. Ngày 1/6 nhận B02, tổng đã khớp lên 2.975.000 và chênh chưa giải thích còn 302.000. Giữ 10.000 nhận thiếu và B05 để tra soát; để riêng X09 chờ xác định lô.",
    ),
  ],
  check: [
    t(
      "A bank credit has the same batch label and amount as a provider row but a different merchant. What should the reconciliation record?",
      "Khoản ghi có trùng mã lô và số tiền với một dòng chi trả nhưng khác quầy. Bảng đối soát ghi gì?",
    ),
    t(
      "Keep it unassigned until the merchant and reference are verified.",
      "Để chưa ghép cho tới khi xác minh quầy và mã tham chiếu.",
    ),
    t(
      "Match it immediately because the amount agrees.",
      "Ghép ngay vì số tiền bằng nhau.",
    ),
    t(
      "Allocate it twice, once to each merchant.",
      "Phân bổ hai lần, mỗi quầy một lượt.",
    ),
  ],
  explanation: t(
    "Agreeing on amount does not prove the parties are the same. A match must preserve the merchant and reference.",
    "Cùng số tiền chưa chứng minh đúng bên nhận. Khi ghép phải giữ đúng quầy và mã tham chiếu.",
  ),
  minutes: 34,
  workshop: true,
});
