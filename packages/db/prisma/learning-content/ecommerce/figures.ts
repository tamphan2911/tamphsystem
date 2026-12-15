import { node, panel, type ReadingFigure } from "../lesson-figures/model";
import { ecommerceIds } from "../programs";
import { moduleId, p } from "./model";

const target = (unit: string, session: string) => ({ id: `${moduleId(ecommerceIds.foundations, unit)}-${session}` });
const specialistTarget = (course: keyof typeof ecommerceIds, unit: string) => ({ id: `${moduleId(ecommerceIds[course], unit)}-concepts` });

export const commerceFigures = {
  "commerce-attribution-comparison": {
    kind: "matrix", inline: true, target: specialistTarget("marketing", "marketing-incrementality"),
    title: p("An attribution report and a holdout answer different questions", "Báo cáo ghi nhận kênh và nhóm giữ lại trả lời hai câu hỏi khác nhau"),
    caption: p("Neither a reported click nor a high attributed return proves that the ad caused a purchase.", "Lượt nhấp hay lợi tức được ghi nhận cao đều không tự chứng minh quảng cáo làm phát sinh lượt mua."),
    corner: p("Method", "Phương pháp"), columns: [p("What it reports", "Cho biết gì?"), p("What to check", "Cần kiểm gì?")],
    rows: [
      { label: p("Attribution rule", "Quy tắc ghi nhận"), cells: [p("Which recorded contact gets credit", "Lượt tiếp xúc nào được tính công"), p("Tracking coverage and lookback window", "Độ đầy đủ của ghi nhận và kỳ truy ngược")] },
      { label: p("Randomized holdout", "Giữ lại ngẫu nhiên"), cells: [p("Difference after assignment to show or withhold the ad", "Chênh lệch giữa nhóm được phân hiển thị và nhóm không hiển thị"), p("Assignment, outcome window and uncertainty", "Phân nhóm, kỳ đo và độ bất định")] },
    ],
  },
  "commerce-payment-evidence": {
    kind: "flow", inline: true, target: specialistTarget("systems", "storefront-payments"),
    title: p("Card authorization to payout: where the evidence changes", "Từ giữ hạn mức đến chuyển tiền: chứng từ thay đổi ở đâu?"),
    caption: p("One illustrative two-step card flow; a failed capture does not create a paid order. Other payment rails can use different states.", "Ví dụ luồng thẻ hai bước; thu tiền không thành công thì không đánh dấu đơn đã trả. Phương thức khác có thể dùng trạng thái khác."),
    steps: [
      node(p("Authorize", "Giữ hạn mức"), p("Check provider authorization and expiry.", "Kiểm mã giữ hạn mức và thời gian hết hạn của bên xử lý.")),
      node(p("Capture", "Ghi nhận thu"), p("Record the confirmed amount and payment ID.", "Ghi số tiền xác nhận thu và mã giao dịch.")),
      node(p("Payout", "Chuyển về ngân hàng"), p("Reconcile the provider batch to a bank entry.", "Đối soát lô chi trả với một bút toán ngân hàng.")),
    ],
  },
  "commerce-inventory-position": {
    kind: "matrix", inline: true, target: specialistTarget("operations", "operations-inventory"),
    title: p("The same stock can give different answers to two questions", "Cùng một kho nhưng có hai số liệu cho hai quyết định"),
    caption: p("80 physically usable, 20 committed, 50 in transit, no backorders beyond those commitments. Inventory position here nets commitments once.", "Có 80 sản phẩm dùng được trong kho, 20 đã cam kết, 50 đang về, không có đơn chờ ngoài số đã cam kết. Chỉ trừ cam kết một lần."),
    corner: p("Decision", "Quyết định"), columns: [p("Calculation", "Cách tính"), p("Units", "Sản phẩm")],
    rows: [
      { label: p("What can I promise today?", "Hôm nay còn bao nhiêu để nhận đơn?"), cells: [p("Usable on hand minus commitments: 80 − 20", "Tồn dùng được trừ đã cam kết: 80 − 20"), p("60", "60")] },
      { label: p("Should I replenish?", "Có cần đặt thêm hàng?"), cells: [p("Usable now plus confirmed inbound minus commitments: 80 + 50 − 20", "Tồn dùng được cộng hàng đang về đã xác nhận, trừ cam kết: 80 + 50 − 20"), p("110", "110")] },
    ],
  },
  "commerce-fulfillment-flow": {
    kind: "flow", inline: true, target: specialistTarget("operations", "operations-fulfillment"),
    title: p("Compare fulfillment checkpoints against the customer promise", "So các mốc hoàn tất đơn với thời hạn đã hẹn khách"),
    caption: p("A recorded carrier handoff can meet the dispatch deadline without meeting the delivery deadline.", "Bàn giao đúng hạn cho hãng vận chuyển không có nghĩa là giao đúng hạn cho khách."),
    steps: [
      node(p("Reserve and pick", "Giữ hàng và lấy hàng"), p("Allocate the correct SKU and compare the scan to the order.", "Giữ đúng mã hàng và so kết quả quét với đơn.")),
      node(p("Pack and dispatch", "Đóng gói và gửi đi"), p("Record the carrier scan and time of handoff.", "Ghi mã quét và giờ bàn giao cho hãng vận chuyển.")),
      node(p("Confirm delivery", "Xác nhận giao hàng"), p("Compare the confirmed delivery time to the promised deadline.", "So giờ xác nhận giao với hạn đã hẹn khách.")),
    ],
  },
  "commerce-analytics-grain": {
    kind: "flow", inline: true, target: specialistTarget("analytics", "analytics-grain"),
    title: p("Reduce events before computing a buyer-level rate", "Gộp sự kiện trước khi tính tỷ lệ theo người mua"),
    caption: p("This is the structure of the first Python lab. A shopper with zero qualifying purchases remains in the denominator.", "Đây là cấu trúc bài Python đầu tiên. Người không có lượt mua hợp lệ vẫn nằm trong mẫu số."),
    steps: [
      node(p("Define eligibility", "Xác định người đủ điều kiện"), p("Start with unique IDs in the assignment list.", "Bắt đầu từ danh sách mã không trùng đã phân nhóm.")),
      node(p("Filter events", "Lọc sự kiện"), p("Keep purchase rows inside the observation window.", "Chỉ lấy dòng mua trong kỳ quan sát.")),
      node(p("Collapse and count", "Gộp rồi đếm"), p("Count the distinct matching IDs, not matching event rows.", "Đếm mã khớp không trùng, không đếm số dòng.")),
    ],
  },
  "commerce-lift-interval": {
    kind: "plots", inline: true, target: specialistTarget("analytics", "analytics-inference"),
    title: p("A positive lift estimate can still leave rollout undecided", "Ước tính mức tăng dương nhưng có thể chưa đủ để triển khai"),
    caption: p("Worked case: +5 percentage points with an approximate interval from −0.17 to +10.17. The vertical line marks no effect; the interval includes it.", "Ví dụ trong phần này: tăng 5 điểm phần trăm, khoảng xấp xỉ từ −0,17 đến +10,17. Đường dọc là không có chênh lệch; khoảng chứa mốc này."),
    panels: [panel([p("Lift (percentage points)", "Chênh lệch (điểm phần trăm)"), p("95% interval", "Khoảng 95%")], {
      lines: [{ points: [[0, 0], [0, 2]], tone: 1 }, { points: [[-.17, 1], [10.17, 1]], tone: 0 }],
      points: [{ at: [5, 1], tone: 0 }],
    }, { xDomain: [-2, 12], yDomain: [0, 2] })],
  },
  "commerce-scope-matrix": {
    kind: "matrix", inline: true, target: target("foundations-scope", "order-boundary"),
    title: p("Same payment technology, different order boundaries", "Cùng công nghệ thanh toán, khác cách xác định đơn"),
    caption: p("Illustrative classifications under OECD's 2025 method, not determinations of legal obligations.", "Minh họa theo cách thống kê OECD 2025; không dùng bảng này để kết luận nghĩa vụ pháp lý."),
    corner: p("Order mechanism", "Cách phát sinh đơn"), columns: [p("Payment", "Cách trả tiền"), p("OECD count", "Tính theo OECD")],
    rows: [
      { label: p("Website checkout", "Đặt qua trang web"), cells: [p("Cash on delivery", "Tiền mặt khi nhận"), p("Yes", "Có")] },
      { label: p("Typed chat message", "Tin nhắn gõ tay"), cells: [p("Bank transfer", "Chuyển khoản"), p("No", "Không")] },
      { label: p("Purchase at the counter", "Mua tại quầy"), cells: [p("QR at till", "QR tại quầy"), p("No", "Không")] },
      { label: p("Structured electronic purchase order", "Đơn điện tử có cấu trúc"), cells: [p("Invoice paid later", "Trả hóa đơn sau"), p("Yes", "Có")] },
    ],
  },
  "commerce-channel-matrix": {
    kind: "matrix", inline: true, target: target("foundations-platforms", "channel-choice"),
    title: p("Channel choice changes the trade-off between reach and control", "Chọn kênh bán là cân đối tiếp cận khách và quyền kiểm soát"),
    caption: p("This compares typical arrangements. Hybrid channels can perform more than one role.", "Bảng so sánh các cách tổ chức thường gặp. Kênh kết hợp có thể đảm nhiệm nhiều vai trò."),
    corner: p("Model", "Mô hình"), columns: [p("Discovery", "Khách biết đến qua"), p("Who sets the checkout?", "Ai thiết kế đặt hàng?")],
    rows: [
      { label: p("Owned store", "Gian hàng riêng"), cells: [p("Merchant acquisition", "Người bán tự thu hút"), p("Merchant", "Người bán")] },
      { label: p("Marketplace", "Sàn giao dịch"), cells: [p("Search and ranking on the platform", "Tìm kiếm và xếp hạng trên sàn"), p("Platform operator", "Đơn vị vận hành sàn")] },
      { label: p("Social discovery only", "Mạng xã hội chỉ để tìm hiểu"), cells: [p("Content and recommendations", "Nội dung và gợi ý"), p("External destination", "Trang nhận đơn bên ngoài")] },
    ],
  },
  "commerce-break-even": {
    kind: "plots", inline: true, target: target("foundations-pricing", "break-even"),
    title: p("Contribution must meet the monthly fixed cost", "Tổng phần đóng góp phải đủ bù chi phí cố định tháng"),
    caption: p("Illustrative model: 50,000 VND per order and 4 million VND fixed cost. Their intersection at 80 orders is not a cash receipt date.", "Mô hình minh họa: phần đóng góp 50.000 đồng mỗi đơn, chi phí cố định 4 triệu đồng. Giao điểm ở 80 đơn không phải ngày thu tiền."),
    panels: [panel([p("Orders per month", "Số đơn mỗi tháng"), p("Million VND", "Triệu đồng")], { lines: [{ points: [[0, 0], [120, 6]], tone: 0 }, { points: [[0, 4], [120, 4]], tone: 1 }], points: [{ at: [80, 4], tone: 0 }] }, { xDomain: [0, 120], yDomain: [0, 6], legend: [p("Total contribution", "Tổng phần đóng góp"), p("Fixed costs", "Chi phí cố định")] })],
  },
  "commerce-launch-flow": {
    kind: "flow", inline: true, target: target("foundations-launch", "launch-gate"),
    title: p("Evidence needed before accepting customer orders", "Bằng chứng cần có trước khi nhận đơn của khách"),
    caption: p("A failed check stops the gate and sends the issue back to the named owner.", "Phép kiểm không đạt thì chưa mở bán và chuyển lỗi về người phụ trách."),
    steps: [node(p("Map roles", "Xác định vai trò"), p("Identify the accountable seller, operator and support owner.", "Chỉ rõ người bán, chủ quản và người phụ trách hỗ trợ.")), node(p("Test the checkout", "Thử đặt hàng"), p("Check total, permitted changes and the retained version.", "Kiểm tổng tiền, nội dung được sửa và bản đã lưu.")), node(p("Approve a small pilot", "Duyệt bán thử quy mô nhỏ"), p("Check stock, cash and stop conditions.", "Kiểm hàng, tiền và điều kiện dừng."))],
  },
} satisfies Record<string, ReadingFigure>;
