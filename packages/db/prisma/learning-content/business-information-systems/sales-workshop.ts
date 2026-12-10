import { p } from "../textbook-path/model";
import { chapterRows, workshop } from "./model";
import { salesSection } from "./sales";

export const salesFixture = {
  order: { quantity: 12, price: 200, requestedDay: 14 },
  stock: {
    onHand: 16,
    priorCommitments: 4,
    unavailable: 3,
    laterReceipt: 5,
    laterDay: 16,
  },
  credit: { limit: 10000, existing: 8000, confirmedReduction: 650 },
} as const;
const f = salesFixture;

const orderWorkshop = workshop({
  key: "separate-order-availability-and-credit",
  title: p(
    "Decide whether an order can be promised and released",
    "Xác định đơn có thể hứa giao và được phép xuất hay không",
  ),
  setup: p(
    `You coordinate sales at fictional An Hoa Supply. Customer R-09 asked about filters in inquiry IQ-31. Quote Q-401, still valid, offered 200 thousand VND per filter. R-09 then sent buyer PO-B52 for ${f.order.quantity} filters requested June 14. The seller records the request as SO-906 line 10, subject to stock and credit checks. R-09 head office orders; site ST-4 receives; accounts unit B-3 receives the invoice; payer PY-3 owes the bill. At the supplying warehouse, ${f.stock.onHand} filters are on hand, ${f.stock.priorCommitments} already promised to other orders and ${f.stock.unavailable} quarantined, with no overlap. Another ${f.stock.laterReceipt} become usable June 16; no other changes are expected. PY-3 has a 10,000 thousand VND credit limit and existing exposure of 8,000. Under this exercise rule, add the full new order to exposure before release, even if delivery is split. A credit hold prevents shipment. Use the records on paper or a spreadsheet.`,
    `Bạn điều phối bán hàng ở doanh nghiệp giả định An Hòa. Khách R-09 hỏi bộ lọc theo IQ-31. Báo giá Q-401 còn hiệu lực, giá 200 nghìn đồng/bộ. Sau đó R-09 gửi đơn mua PO-B52 đặt ${f.order.quantity} bộ, yêu cầu ngày 14/06. Bên bán ghi SO-906 dòng 10, còn phải kiểm tra kho và tín dụng. Trụ sở R-09 đặt hàng; cơ sở ST-4 nhận hàng; bộ phận B-3 nhận hóa đơn; bên PY-3 chịu trách nhiệm trả. Kho có ${f.stock.onHand} bộ tồn thực tế, trong đó ${f.stock.priorCommitments} bộ đã hứa cho đơn khác và ${f.stock.unavailable} bộ bị cách ly, hai nhóm không trùng nhau. Thêm ${f.stock.laterReceipt} bộ có thể dùng từ 16/06; không dự kiến thay đổi nào khác. PY-3 có hạn mức tín dụng 10.000 nghìn đồng, đang sử dụng 8.000. Theo quy tắc bài này, trước khi cho xuất phải cộng toàn bộ giá trị đơn mới vào mức sử dụng, dù chia chuyến. Đơn bị chặn tín dụng không được xuất. Làm trên giấy hoặc bảng tính.`,
  ),
  attempt: [
    p(
      "1. Sketch the document chain and name the sold-to, ship-to, bill-to and payer. State which IDs must be retained if buyer and seller review the same transaction.\n2. Build a two-date schedule: what could physically be assigned by June 14, and how could the rest be assigned on June 16? Separately determine the credit status using the full order. State what can be dispatched now.\n3. Before June 14, an independently confirmed payment of 650 thousand VND reduces prior credit exposure; inventory is unchanged. Recheck credit and report the quantity and date of each proposed delivery. Record the step required to change the promised date. Deliver the document chain, two-date schedule, credit check and concise customer-facing decision.",
      "1. Vẽ chuỗi chứng từ và nêu mã bên đặt, bên nhận hàng, bên nhận hóa đơn và bên trả. Nêu phải giữ mã nào để khách và bên bán đối chiếu cùng giao dịch.\n2. Lập lịch hai ngày: đến 14/06 có thể phân bổ bao nhiêu từ kho, phần còn lại phân bổ ngày 16/06 ra sao? Tính riêng tình trạng tín dụng theo toàn đơn và nêu hiện được phép xuất bao nhiêu.\n3. Trước 14/06, khoản trả đã xác nhận độc lập trị giá 650 nghìn đồng làm giảm mức sử dụng tín dụng cũ; hàng trong kho không đổi. Kiểm tra lại tín dụng, nêu số lượng và ngày của từng chuyến đề xuất. Ghi bước cần làm để đổi ngày hẹn. Nộp chuỗi chứng từ, lịch hai ngày, kiểm tra tín dụng và thông báo ngắn cho khách.",
    ),
    p(
      "IQ-31 leads to quote Q-401, then buyer PO-B52, then seller SO-906 line 10. Keep both order IDs and the line reference. Sold-to R-09; ship-to ST-4; bill-to B-3; payer PY-3.\n\nIndependent of credit, **9 filters** are available June 14 (16 − 4 − 3), and 3 more can be assigned June 16 when 5 other filters become usable. Do not promise all 12 for June 14. Credit exposure would reach 8,000 + 2,400 = **10,400 thousand VND**, above the limit. While credit is blocked, **nothing can dispatch**.\n\nAfter the confirmed reduction, total including the full order is 8,000 − 650 + 2,400 = **9,750**, inside the limit. If the authorized release is recorded and the customer approves the revised promise, schedule 9 for June 14 and 3 for June 16; later usable stock does not change the earlier availability. No delivery, invoice or cash collection is created merely by the order.",
      "IQ-31 dẫn đến báo giá Q-401, rồi đơn mua PO-B52 và đơn bán SO-906 dòng 10. Giữ cả hai mã đơn và tham chiếu dòng. Bên đặt R-09, bên nhận ST-4, bên nhận hóa đơn B-3, bên trả PY-3.\n\nXét riêng kho, ngày 14/06 có **9 bộ** khả dụng (16 − 4 − 3); ngày 16/06 có thêm 5 bộ dùng được nên có thể phân bổ 3 bộ còn lại. Không hứa giao đủ 12 bộ ngày 14/06. Tín dụng sau khi tính thêm đơn là 8.000 + 2.400 = **10.400 nghìn đồng**, vượt hạn mức. Khi còn chặn tín dụng, **chưa xuất bộ nào**.\n\nSau khoản giảm đã xác nhận, tổng kể cả toàn đơn là 8.000 − 650 + 2.400 = **9.750**, trong hạn mức. Nếu ghi nhận việc mở chặn có thẩm quyền và khách chấp nhận lịch mới, hẹn 9 bộ ngày 14/06 và 3 bộ ngày 16/06. Hàng dùng được ngày sau không làm tăng lượng khả dụng ngày trước. Lập đơn không tự tạo chuyến giao, hóa đơn hay khoản thu tiền.",
    ),
  ],
});

export function salesRows() {
  return chapterRows(
    salesSection,
    p("Sales: from inquiry to order", "Bán hàng: từ hỏi hàng đến đơn hàng"),
    [
      p(
        "Link buyer and seller references without confusing quotes, orders and postings.",
        "Nối mã bên mua và bên bán mà không nhầm báo giá, đơn hàng và ghi sổ.",
      ),
      p(
        "Identify distinct customer roles on an order.",
        "Xác định các vai trò khách hàng khác nhau trên đơn.",
      ),
      p(
        "Separate date-specific stock availability from credit authorization.",
        "Tách lượng hàng khả dụng theo ngày khỏi phê duyệt tín dụng.",
      ),
    ],
    [orderWorkshop],
  );
}
