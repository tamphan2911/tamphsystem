import { node, panel, type ReadingFigure } from "../lesson-figures/model";
import { ecommerceIds } from "../programs";
import { moduleId, p } from "./model";

const target = (unit: string, session: string) => ({ id: `${moduleId(ecommerceIds.foundations, unit)}-${session}` });

export const commerceFigures = {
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
