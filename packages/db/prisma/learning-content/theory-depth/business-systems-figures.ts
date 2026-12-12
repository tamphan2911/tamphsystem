import { node, p, type ReadingFigure } from "../lesson-figures/model";

export const businessSystemsFigures = {
  "depth-bis-handoff": {
    kind: "flow", inline: true,
    target: {id: "business-information-systems-organization-introduction"},
    title: p("The order reference joins work across teams", "Mã đơn nối công việc giữa các bộ phận"),
    caption: p("The receiving team needs both the reference and the state that makes the next step eligible. Record wait time separately from processing time.", "Bên nhận cần cả mã tham chiếu lẫn trạng thái cho phép xử lý bước sau. Ghi thời gian chờ riêng với thời gian thực hiện."),
    steps: [
      node(p("Sales", "Bán hàng"), p("Confirm an order and promised date", "Xác nhận đơn và ngày hẹn")),
      node(p("Warehouse", "Kho"), p("Post quantity shipped against the order", "Ghi lượng giao theo mã đơn")),
      node(p("Billing", "Lập hóa đơn"), p("Match eligible quantities and preserve the reference", "Đối chiếu lượng đủ điều kiện và giữ mã tham chiếu")),
    ],
  },
  "depth-bis-procurement": {
    kind: "flow", inline: true,
    target: {id: "business-information-systems-procurement-introduction"},
    title: p("Three records support three different decisions", "Ba hồ sơ hỗ trợ ba quyết định khác nhau"),
    caption: p("The request supports internal approval. The order supports commitment to a supplier. Accepted performance separately supports the later invoice review.", "Đề nghị làm căn cứ duyệt nội bộ. Đơn đặt làm căn cứ cam kết với nhà cung cấp. Phần đã chấp nhận là bằng chứng riêng cho kiểm tra hóa đơn về sau."),
    steps: [
      node(p("Requisition", "Đề nghị mua"), p("Record what the business needs", "Ghi nhu cầu của đơn vị")),
      node(p("Purchase order", "Đơn đặt hàng"), p("Send authorized terms and quantities", "Gửi điều khoản và lượng đã duyệt")),
      node(p("Receipt or service acceptance", "Nhận hàng hoặc nghiệm thu"), p("Confirm what counts as accepted performance", "Xác nhận phần được chấp nhận")),
    ],
  },
  "depth-bis-three-way": {
    kind: "matrix", inline: true,
    target: {id: "business-information-systems-payables-introduction"},
    title: p("What each record establishes in invoice verification", "Mỗi chứng từ xác lập điều gì khi kiểm tra hóa đơn"),
    caption: p("Work at the order-line level. A valid new quantity claim cannot exceed net accepted units less quantities already matched.", "Đối chiếu ở cấp dòng đơn. Lượng yêu cầu mới không được vượt lượng chấp nhận ròng trừ phần đã khớp trước."),
    corner: p("Record", "Chứng từ"),
    columns: [p("Evidence", "Bằng chứng"), p("Does not establish by itself", "Chưa đủ để khẳng định")],
    rows: [
      {label: p("Purchase order", "Đơn đặt hàng"), cells: [p("Authorized terms and quantities", "Điều khoản và lượng đã duyệt"), p("Delivery has occurred", "Hàng đã giao")]},
      {label: p("Receipt or acceptance", "Phiếu nhận hoặc nghiệm thu"), cells: [p("Accepted performance", "Phần đã chấp nhận"), p("An invoice exists", "Đã có hóa đơn")]},
      {label: p("Supplier invoice", "Hóa đơn nhà cung cấp"), cells: [p("Amount claimed", "Số tiền yêu cầu"), p("Cash has been paid", "Tiền đã trả")]},
    ],
  },
  "depth-bis-fulfillment": {
    kind: "flow", inline: true,
    target: {id: "business-information-systems-fulfillment-introduction"},
    title: p("A shipment, an invoice, and cash are separate events", "Giao hàng, lập hóa đơn và thu tiền là ba sự kiện riêng"),
    caption: p("The events can fall on different dates. Payment received and invoice clearing can also differ if the payment is not yet allocated.", "Các sự kiện có thể vào ngày khác nhau. Nhận tiền và cấn hóa đơn cũng có thể lệch nếu tiền chưa được phân bổ."),
    steps: [
      node(p("Goods issue", "Ghi xuất hàng"), p("Reduce recorded stock for shipped goods", "Giảm tồn theo số đã giao")),
      node(p("Billing", "Lập hóa đơn"), p("Create the customer's open item", "Tạo khoản còn mở của khách")),
      node(p("Collection and clearing", "Thu tiền và cấn trừ"), p("Reconcile cash received and allocated", "Đối chiếu tiền thu và tiền đã phân bổ")),
    ],
  },
  "depth-bis-planning": {
    kind: "matrix", inline: true,
    target: {id: "business-information-systems-integration-introduction"},
    title: p("A later receipt does not fill today's order", "Hàng nhận sau không bù được đơn đến hạn hôm nay"),
    caption: p("Nine usable units face a Tuesday need of 14. Six more arrive Wednesday, leaving one unit if the remaining five are fulfilled then. There is still a Tuesday shortfall.", "Có 9 đơn vị dùng được trước nhu cầu 14 vào thứ Ba. Thứ Tư nhận thêm 6, còn 1 nếu giao nốt 5 hôm đó. Thứ Ba vẫn thiếu hàng."),
    corner: p("Date", "Ngày"),
    columns: [p("Usable supply before fulfillment", "Lượng dùng được trước khi cấp"), p("Due or carried need", "Nhu cầu đến hạn hoặc chuyển sang"), p("Result", "Kết quả")],
    rows: [
      {label: p("Tuesday", "Thứ Ba"), cells: [p("9 units", "9 đơn vị"), p("14 due", "14 đến hạn"), p("5 short", "Thiếu 5")]},
      {label: p("Wednesday", "Thứ Tư"), cells: [p("6 newly received", "Nhận thêm 6"), p("5 carried from Tuesday", "5 chuyển từ thứ Ba"), p("1 left", "Còn 1")], tone: "result"},
    ],
  },
} satisfies Readonly<Record<string, ReadingFigure>>;
