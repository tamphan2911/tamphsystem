import { p } from "../textbook-path/model";
import { chapterRows, workshop } from "./model";
import { organizationSection } from "./organization";

export const orders = [
  { id: "O-101", accepted: "06-08", due: "06-10", boxes: 8 },
  { id: "O-102", accepted: "06-08", due: "06-10", boxes: 4 },
  { id: "O-103", accepted: "06-09", due: "06-11", boxes: 6 },
  { id: "O-104", accepted: "06-10", due: "06-14", boxes: 3 },
] as const;

export type Delivery = {
  id: string;
  orderId: string;
  date: string;
  boxes: number;
};
export const deliveries: readonly Delivery[] = [
  { id: "D-41", orderId: "O-101", date: "06-09", boxes: 3 },
  { id: "D-42", orderId: "O-101", date: "06-10", boxes: 5 },
  { id: "D-43", orderId: "O-102", date: "06-11", boxes: 4 },
  { id: "D-44", orderId: "O-103", date: "06-10", boxes: 2 },
];

const changedDelivery = {
  id: "D-45",
  orderId: "O-103",
  date: "06-12",
  boxes: 4,
};
const asOf = "06-12";

const markdownTable = (
  header: readonly string[],
  rows: readonly (readonly (string | number)[])[],
) =>
  [header, header.map(() => "---"), ...rows]
    .map((row) => "| " + row.join(" | ") + " |")
    .join("\n");

function openingRecords(lang: 0 | 1) {
  const date = (value: string) =>
    lang
      ? value.slice(3) + "/" + value.slice(0, 2)
      : value.slice(0, 2) + "/" + value.slice(3);
  return [
    markdownTable(
      lang
        ? ["Mã đơn", "Ngày nhận đơn", "Hạn giao đủ", "Số thùng"]
        : ["Order ID", "Accepted", "Full delivery due", "Boxes"],
      orders.map((o) => [o.id, date(o.accepted), date(o.due), o.boxes]),
    ),
    markdownTable(
      lang
        ? ["Mã lần giao", "Mã đơn được giao", "Ngày giao", "Số thùng đã giao"]
        : ["Delivery ID", "Order ID", "Delivery date", "Boxes delivered"],
      deliveries.map((d) => [d.id, d.orderId, date(d.date), d.boxes]),
    ),
  ].join("\n\n");
}

const handoffWorkshop = workshop({
  key: "reconcile-order-handoffs",
  title: p(
    "Reconcile order handoffs and a service measure",
    "Đối chiếu bàn giao đơn hàng và chỉ tiêu đúng hạn",
  ),
  setup: p(
    `You are the fulfillment coordinator at the fictional An Hoa Supply. Sales accepts orders and promises one date for delivery of the full order. The warehouse releases boxes; logistics records each confirmed delivery using the original order ID. Only confirmed quantities count. Take the snapshot at close of June 12. All dates are in the same June. Work in a table on paper or in any spreadsheet; no SAP login or code is needed.\n\n${openingRecords(0)}`,
    `Bạn phụ trách theo dõi đơn tại doanh nghiệp giả định An Hòa. Bộ phận bán hàng xác nhận đơn và hẹn một ngày giao đủ. Kho xuất thùng; bộ phận giao nhận ghi từng lần đã giao, giữ mã đơn gốc. Chỉ tính số thùng đã xác nhận giao. Chốt số liệu cuối ngày 12/06. Tất cả các ngày đều thuộc tháng 6. Có thể lập bảng trên giấy hoặc dùng bảng tính; không cần SAP hay lập trình.\n\n${openingRecords(1)}`,
  ),
  attempt: [
    p(
      "1. Draw the process from order acceptance to full delivery. Name the owner of each step. At the warehouse-to-logistics handoff, state the identifier that must accompany every delivery.\n2. Create one row per order: boxes delivered by its due date (or the June 12 snapshot if due later), boxes delivered by the snapshot, remaining boxes, and status. Use four possible labels: on time, complete but late, overdue and incomplete, or not yet due. A promise for the full order is met only when all boxes arrive on or before its due date.\n3. Compute one measure: orders fully delivered on time divided by all orders due by June 12. Include overdue incomplete orders in this denominator. Below the table, explain why counting delivery records instead of orders changes the measure.\n4. Add a separate confirmed delivery D-45: O-103 gets its remaining 4 boxes on June 12. Update the status and state whether the on-time rate changes. Deliver the diagram, the four-row table, and these two explanations.",
      "1. Vẽ quy trình từ khi xác nhận đơn đến khi giao đủ. Ghi bộ phận phụ trách từng bước. Ở bước kho bàn giao cho bộ phận giao nhận, nêu mã phải đi kèm mỗi lần giao.\n2. Lập bảng mỗi đơn một dòng: số thùng đã giao tính đến hạn (hoặc đến 12/06 nếu chưa đến hạn), số thùng đã giao đến lúc chốt, số thùng còn thiếu và trạng thái. Dùng một trong bốn nhãn: đúng hạn, giao đủ nhưng trễ, quá hạn chưa đủ hoặc chưa đến hạn. Chỉ coi là đúng hẹn nếu khách nhận đủ toàn bộ số thùng không muộn hơn ngày hẹn.\n3. Tính tỷ lệ số đơn giao đủ đúng hạn trên toàn bộ đơn đến hạn tính đến 12/06. Giữ cả đơn quá hạn chưa đủ trong mẫu số. Dưới bảng, giải thích vì sao không thể đếm theo số lần giao.\n4. Thêm lần giao đã xác nhận D-45: ngày 12/06, đơn O-103 nhận nốt 4 thùng. Cập nhật trạng thái và cho biết tỷ lệ đúng hạn có đổi không. Kết quả gồm sơ đồ, bảng bốn dòng và hai lời giải thích.",
    ),
    p(
      "Sales accepts the order and records O-ID and the promised date. Warehouse prepares and hands off the boxes under that O-ID. Logistics confirms a distinct D-ID for every delivery while retaining the originating O-ID and quantity. The fulfillment coordinator compares the confirmed totals with the promised quantity and date.\n\n| Order | By due date or earlier snapshot | By snapshot | Remaining | Status |\n| --- | --- | --- | --- | --- |\n| O-101 | 8 | 8 | 0 | On time |\n| O-102 | 0 | 4 | 0 | Complete but late |\n| O-103 | 2 | 2 | 4 | Overdue and incomplete |\n| O-104 | 0 | 0 | 3 | Not yet due |\n\nThree orders are due and only O-101 is fully on time: **1/3**. Four delivery rows do not mean four completed orders: O-101 appears twice and the O-103 delivery is partial. With D-45, O-103 becomes complete but late, with 6 delivered by the snapshot and none remaining. It still had only 2 delivered by June 11, so the on-time rate remains **1/3**. Open overdue orders change from one to zero while historical on-time performance does not.",
      "Bán hàng xác nhận đơn, ghi mã O và ngày giao hẹn. Kho soạn hàng và bàn giao theo mã O. Bộ phận giao nhận xác nhận từng lần giao bằng mã D riêng nhưng vẫn giữ mã O gốc và số thùng đã giao. Người phụ trách đơn so số thùng đã giao với số lượng và thời hạn đã cam kết.\n\n| Mã đơn | Đã giao đến hạn hoặc lúc chốt nếu sớm hơn | Đã giao đến lúc chốt | Còn thiếu | Trạng thái |\n| --- | --- | --- | --- | --- |\n| O-101 | 8 | 8 | 0 | Đúng hạn |\n| O-102 | 0 | 4 | 0 | Giao đủ nhưng trễ |\n| O-103 | 2 | 2 | 4 | Quá hạn chưa đủ |\n| O-104 | 0 | 0 | 3 | Chưa đến hạn |\n\nCó ba đơn đến hạn, chỉ O-101 giao đủ đúng hạn: **1/3**. Bốn bản ghi giao hàng không phải bốn đơn đã hoàn tất: O-101 xuất hiện hai lần và lần giao của O-103 chỉ là giao một phần. Có D-45, O-103 thành giao đủ nhưng trễ, đã giao 6 thùng và không còn thiếu. Đến hạn 11/06 vẫn mới giao 2 thùng, nên tỷ lệ đúng hạn giữ nguyên **1/3**. Số đơn quá hạn đang mở giảm từ một xuống không, nhưng kết quả giao đúng hạn trong quá khứ không đổi.",
    ),
  ],
});

export function organizationRows() {
  return chapterRows(
    organizationSection,
    p(
      "Organizations, processes, and management information",
      "Tổ chức, quy trình và thông tin quản lý",
    ),
    [
      p(
        "Write an operational objective with a traceable unit and reporting denominator.",
        "Viết mục tiêu vận hành kèm đơn vị đo và mẫu số có thể đối chiếu.",
      ),
      p(
        "Trace the start, handoffs and end of an order process.",
        "Chỉ ra điểm bắt đầu, các bước bàn giao và điểm kết thúc của quy trình đơn hàng.",
      ),
      p(
        "Reconcile order-level performance against separate shipment records.",
        "Đối chiếu kết quả theo đơn hàng với các bản ghi giao hàng riêng lẻ.",
      ),
    ],
    [handoffWorkshop],
  );
}

export const organizationFixture = { asOf, changedDelivery };
