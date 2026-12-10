import { p } from "../textbook-path/model";
import { chapterRows, workshop } from "./model";
import { procurementSection } from "./procurement";

export const procurementFixture = {
  ordered: [
    { line: "10", unit: "piece", qty: 20 },
    { line: "20", unit: "hour", qty: 6 },
  ],
  received: [
    { id: "GR-61", line: "10", qty: 12, accepted: 9 },
    { id: "GR-62", line: "10", qty: 5, accepted: 5 },
    { id: "SV-13", line: "20", qty: 6, accepted: 4 },
  ],
  reversal: { id: "RV-07", reverses: "GR-62", line: "10", qty: 2 },
} as const;
const f = procurementFixture;
const quantityRows = (lang: 0 | 1) =>
  f.received
    .map(
      ({ id, line, qty, accepted }) =>
        `| ${id} | ${line} | ${qty} | ${accepted} | ${lang ? (line === "10" ? "chiếc" : "giờ") : line === "10" ? "pieces" : "hours"} |`,
    )
    .join("\n");

const receiptWorkshop = workshop({
  key: "reconcile-partial-receipts-and-service",
  title: p(
    "Reconcile a partial delivery and a service acceptance",
    "Đối chiếu giao hàng từng phần và nghiệm thu dịch vụ",
  ),
  setup: p(
    `Take the buyer's role at fictional An Hoa Supply. REQ-38 was approved internally, then the authorized buyer sent PO-702 to supplier S-31. PO-702 line 10 orders ${f.ordered[0].qty} gauges in pieces; line 20 orders ${f.ordered[1].qty} calibration hours. At the exercise cutoff, the warehouse issued the GR records below and the service supervisor approved the SV record. The quantity presented in a goods record is what arrived; in a service record it is what the contractor claimed. Accepted quantities are posted. There are no cancellations, overdelivery tolerances, receipts backed out or previous invoice matches in the opening snapshot. Use paper or a spreadsheet.\n\n| Evidence | PO-702 line | Presented | Accepted | Unit |\n| --- | --- | --- | --- | --- |\n${quantityRows(0)}`,
    `Bạn là nhân viên mua của doanh nghiệp giả định An Hòa. Yêu cầu REQ-38 được duyệt nội bộ, sau đó người mua có thẩm quyền gửi PO-702 cho nhà cung cấp S-31. Dòng 10 đặt ${f.ordered[0].qty} đồng hồ đo, tính theo chiếc; dòng 20 đặt ${f.ordered[1].qty} giờ hiệu chuẩn. Tại mốc chốt của bài, kho lập các phiếu GR sau đây và người phụ trách dịch vụ duyệt phiếu SV. Số ghi nhận ở phiếu hàng là số thực đến; ở phiếu dịch vụ là số giờ nhà thầu đề nghị nghiệm thu. Số được chấp nhận đã ghi nhận chính thức. Ban đầu không có phần đơn hủy, dung sai giao vượt, phiếu đảo hoặc lượng đã đối chiếu hóa đơn. Làm trên giấy hoặc bảng tính.\n\n| Chứng từ | Dòng PO-702 | Số ghi nhận | Số chấp nhận | Đơn vị |\n| --- | --- | --- | --- | --- |\n${quantityRows(1)}`,
  ),
  attempt: [
    p(
      "1. Identify which record authorizes the supplier order, which records document observed goods and which documents accepted service. Name the responsible role for each.\n2. Make a table per order line: ordered, presented, accepted, not accepted, open for delivery or service, and available to substantiate invoice matching. Do not add pieces to hours. The remainder stays open.\n3. In a second snapshot, the receiver posts RV-07 against GR-62 because two previously accepted gauges were returned and will be replaced. There is no cancellation. Recompute line 10's net accepted, open and available for matching quantities. Leave line 20 unchanged. Submit both snapshots and a note explaining why the arrival count and the allowed invoice quantity differ.",
      "1. Chỉ ra chứng từ nào cho phép đặt nhà cung cấp, chứng từ nào ghi hàng thực đến và chứng từ nào xác nhận dịch vụ đã nghiệm thu. Nêu vai trò phụ trách từng loại.\n2. Lập một bảng theo từng dòng đơn: đã đặt, đã ghi nhận, đã chấp nhận, không chấp nhận, còn chờ giao hoặc thực hiện và lượng có căn cứ đối chiếu hóa đơn. Không cộng chiếc với giờ. Phần còn lại tiếp tục để mở.\n3. Ở mốc chốt thứ hai, kho ghi phiếu đảo RV-07 tham chiếu GR-62 vì hai đồng hồ đã chấp nhận được trả lại và sẽ giao bù. Không hủy phần nào của đơn. Tính lại số chấp nhận ròng, số còn chờ và số có căn cứ đối chiếu của dòng 10. Giữ nguyên dòng 20. Nộp hai bảng cùng lời giải thích vì sao số hàng đến khác lượng đủ căn cứ đối chiếu hóa đơn.",
    ),
    p(
      "The requester and approver act on REQ-38; the authorized buyer sends PO-702. Receiving checks GR-61 and GR-62 against line 10; the service supervisor certifies SV-13 against line 20.\n\nLine 10: 20 ordered, 17 presented, 14 accepted, 3 not accepted, 6 open, 14 supported for matching. Line 20: 6 hours ordered, 6 presented, 4 accepted, 2 not accepted, 2 open, 4 hours supported. The four hours do not enter inventory. The matchable amounts still require price and other invoice checks.\n\nAfter RV-07, retain the history of 17 pieces presented and 3 initially not accepted, and separately show 2 accepted pieces subsequently returned. Line 10 is now **12 net accepted, 8 open, 12 supported for matching**. Nothing changes on line 20. Arrival documents do not establish accepted quantity where inspection, acceptance or a later reversal differs from arrival.",
      "Người yêu cầu và người duyệt xử lý REQ-38; người mua có thẩm quyền gửi PO-702. Kho đối chiếu GR-61 và GR-62 với dòng 10; người phụ trách dịch vụ xác nhận SV-13 theo dòng 20.\n\nDòng 10: đặt 20, đến 17, chấp nhận 14, không chấp nhận 3, còn chờ 6, có căn cứ đối chiếu 14 chiếc. Dòng 20: đặt 6 giờ, ghi nhận 6, nghiệm thu 4, không nghiệm thu 2, còn chờ 2, có căn cứ đối chiếu 4 giờ. Bốn giờ này không nhập tồn kho. Số lượng có căn cứ vẫn phải kiểm tra đơn giá và các điều kiện khác của hóa đơn.\n\nSau RV-07, giữ lịch sử 17 chiếc đã đến và 3 chiếc không đạt lúc nhận, ghi riêng 2 chiếc từng chấp nhận sau đó được trả. Dòng 10 còn **12 chiếc chấp nhận ròng, 8 chiếc chờ giao, 12 chiếc có căn cứ đối chiếu**. Dòng 20 không đổi. Phiếu hàng đến không xác định được số lượng chấp nhận nếu còn khâu kiểm tra hoặc có giao dịch đảo về sau.",
    ),
  ],
});

export function procurementRows() {
  return chapterRows(
    procurementSection,
    p(
      "Procurement: from request to receipt",
      "Mua hàng: từ yêu cầu đến nhận hàng",
    ),
    [
      p(
        "Distinguish internal demand, approval and commitment to a supplier.",
        "Phân biệt nhu cầu nội bộ, phê duyệt và cam kết với nhà cung cấp.",
      ),
      p(
        "Trace accepted quantities by order line for goods and services.",
        "Theo dõi lượng chấp nhận theo từng dòng đơn đối với hàng và dịch vụ.",
      ),
      p(
        "Explain how a partial delivery, rejection or reversal changes open quantities.",
        "Giải thích giao một phần, từ chối hoặc ghi đảo làm số còn chờ thay đổi thế nào.",
      ),
    ],
    [receiptWorkshop],
  );
}
