import { p } from "../textbook-path/model";
import { fulfillmentSection } from "./fulfillment";
import { chapterRows, workshop } from "./model";

export const fulfillmentFixture = {
  ordered: 12,
  price: 200,
  unitCost: 120,
  issues: [
    { id: "D-61", quantity: 9, day: 14 },
    { id: "D-62", quantity: 3, day: 16 },
  ],
  billed: { id: "AR-51", delivery: "D-61", quantity: 9, day: 15 },
  receipt: { id: "RC-14", amount: 1100, day: 17 },
  returned: { id: "RT-07", from: "D-61", quantity: 2, day: 19 },
  credit: { id: "CR-08", against: "AR-51", quantity: 2, day: 21 },
  initialCutoff: 18,
} as const;

const traceWorkshop = workshop({
  key: "reconcile-issue-billing-and-cash",
  title: p(
    "Reconcile partial billing, collection, and return credits",
    "Đối chiếu hóa đơn từng phần, thu tiền và giảm phải thu do trả hàng",
  ),
  setup: p(
    "You review SO-906 line 10 for 12 filters at 200 thousand VND each. A filter costs this company 120 thousand VND. This scenario starts after credit release. Billing policy allows each confirmed issue to be billed once. Use the stated dates as the posting dates, no taxes or freight, and no replacement for accepted returns. Use paper or a spreadsheet.\n\n| Date (June) | Reference | Evidence |\n| --- | --- | --- |\n| 14 | D-61 | Confirmed issue of 9 filters against SO-906/10 |\n| 15 | AR-51 | Posted customer invoice for all 9 on D-61 |\n| 16 | D-62 | Confirmed issue of the remaining 3; not yet billed |\n| 17 | RC-14 | Confirmed and applied deposit of 1,100 thousand VND against AR-51 |\n| 19 | RT-07 | Two filters from D-61 returned; in quarantine, not available for resale |\n| 21 | CR-08 | Posted credit for the two returned filters, applied against AR-51 |",
    "Bạn kiểm tra SO-906 dòng 10 đặt 12 bộ lọc, giá 200 nghìn đồng/bộ. Giá vốn của doanh nghiệp là 120 nghìn đồng/bộ. Tình huống bắt đầu sau khi đã mở chặn tín dụng. Mỗi lần xuất đã xác nhận được tính tiền một lần theo quy định. Coi các ngày trong bảng là ngày ghi nhận; không có thuế, phí vận chuyển hay giao thay khi chấp nhận hàng trả. Làm trên giấy hoặc bảng tính.\n\n| Ngày tháng 6 | Mã | Bằng chứng |\n| --- | --- | --- |\n| 14 | D-61 | Đã xác nhận xuất 9 bộ theo SO-906/10 |\n| 15 | AR-51 | Đã ghi hóa đơn cho cả 9 bộ từ D-61 |\n| 16 | D-62 | Đã xác nhận xuất 3 bộ còn lại; chưa lập hóa đơn |\n| 17 | RC-14 | Ngân hàng xác nhận nhận 1.100 nghìn đồng và đã phân bổ cho AR-51 |\n| 19 | RT-07 | Khách trả 2 bộ từ D-61; cách ly, chưa sẵn sàng bán lại |\n| 21 | CR-08 | Ghi giảm tiền 2 bộ trả lại và phân bổ giảm cho AR-51 |",
  ),
  attempt: [
    p(
      "1. At close of June 18, compute issued, shipment outstanding, billed and unbilled units. Show what stock movement and simple accrual entries the issues, invoice, and applied cash support. Show the open balance by invoice.\n2. Compare close of June 19 and June 21. State whether the two filters enter usable stock, the original order needs new shipments, and the open receivable changes on each date. Do not post a usable-stock or cost reversal: quarantine valuation is outside this exercise.\n3. In a separate June 21 variation, the bank receipt is real but has not been allocated to an invoice. Recompute AR-51's open amount after CR-08. Explain what the bank deposit proves and what it cannot prove. Submit the reconciliation by date and one sentence on how to avoid repeat billing.",
      "1. Tại cuối ngày 18/06, tính lượng đã xuất, còn chờ xuất, đã lập hóa đơn và chưa lập. Ghi chuyển động tồn kho và bút toán dồn tích đơn giản cho hai lần xuất, hóa đơn và khoản thu đã phân bổ. Nêu số còn phải thu theo hóa đơn.\n2. So cuối ngày 19/06 và 21/06. Nêu hai bộ trả có vào tồn khả dụng không, đơn gốc có phải giao thêm không và công nợ thay đổi ngày nào. Không ghi tăng tồn khả dụng hay đảo giá vốn: bài không xét cách định giá hàng cách ly.\n3. Trong tình huống riêng tại 21/06, tiền đã về nhưng chưa phân bổ vào hóa đơn. Tính lại số phải thu còn mở của AR-51 sau CR-08. Giải thích tiền vào ngân hàng chứng minh điều gì và chưa chứng minh điều gì. Nộp bảng đối chiếu theo ngày và một câu về cách tránh lập hóa đơn trùng.",
    ),
    p(
      "June 18: issued 12, open to ship **0**, billed 9, and **3** on D-62 are unbilled. Confirmed issues remove 12 from inventory and support debit cost of goods sold / credit inventory of **1,440 thousand VND** in total. AR-51 posts debit receivables / credit sales 1,800. RC-14 posts debit cash / credit receivables 1,100 and is applied to AR-51. Its remaining balance is **700**.\n\nJune 19: the two returned filters are quarantined. Usable stock does not increase; no replacement is due; AR-51 remains **700** because credit is not yet posted. June 21: CR-08 reduces AR-51 by 2 × 200 = 400, leaving **300**. D-62 still has 3 unbilled units. The credit for returned D-61 goods does not authorize billing those goods again.\n\nIn the separate unapplied-cash scenario, AR-51 remains open for 1,800 − 400 = **1,400** at the invoice level. Cash still arrived, but the receipt has not settled the specific invoice. Match billing by delivery and line and check earlier posted bills, credits and reversals before creating a new invoice.",
      "Ngày 18/06: đã xuất 12, chờ xuất **0**, đã tính tiền 9 và còn **3** trên D-62 chưa lập hóa đơn. Hai lần xuất giảm tồn 12 bộ, ghi Nợ giá vốn/Có tồn kho tổng **1.440 nghìn đồng**. AR-51 ghi Nợ phải thu/Có doanh thu 1.800. RC-14 ghi Nợ tiền/Có phải thu 1.100 và phân bổ vào AR-51. Hóa đơn còn **700**.\n\nNgày 19/06: hai bộ trả nằm cách ly, không tăng tồn khả dụng; không phải giao thay; AR-51 vẫn **700** vì chưa ghi giảm. Ngày 21/06: CR-08 giảm AR-51 số 2 × 200 = 400, còn **300**. D-62 vẫn còn 3 bộ chưa lập hóa đơn. Khoản giảm cho hàng trả từ D-61 không cho phép tính tiền lại phần đó.\n\nỞ tình huống tiền chưa phân bổ, AR-51 còn mở 1.800 − 400 = **1.400** ở cấp hóa đơn. Tiền vẫn đã về, nhưng khoản nhận chưa tất toán đúng hóa đơn. Đối chiếu theo mã chuyến và dòng; kiểm tra hóa đơn, chứng từ giảm và chứng từ đảo đã ghi trước khi lập hóa đơn mới.",
    ),
  ],
});

export function fulfillmentRows() {
  return chapterRows(
    fulfillmentSection,
    p("Sales: from delivery to cash", "Bán hàng: từ giao hàng đến thu tiền"),
    [
      p(
        "Identify when an outbound delivery changes inventory and cost of goods sold.",
        "Xác định lúc nào một chuyến giao làm thay đổi tồn kho và giá vốn.",
      ),
      p(
        "Reconcile shipped, billed and unbilled quantities without invoicing the same delivery twice.",
        "Đối chiếu lượng xuất, đã tính và chưa tính tiền mà không lập hóa đơn trùng một chuyến.",
      ),
      p(
        "Reconcile an open receivable after customer cash, an unapplied receipt or a linked return credit.",
        "Đối chiếu phải thu còn mở sau khoản tiền khách trả, tiền chưa phân bổ hoặc chứng từ giảm có tham chiếu hàng trả.",
      ),
    ],
    [traceWorkshop],
  );
}
