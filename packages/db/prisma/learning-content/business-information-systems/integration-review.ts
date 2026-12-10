import { item, pairs } from "../econometrics/exam-design";
import { integrationSection } from "./integration";
import { bisReview } from "./review";

const cases = [
  item(
    "Warehouse East moves six units to Warehouse West within the same company, and West confirms receipt.|Kho Đông chuyển sáu đơn vị sang kho Tây cùng công ty; kho Tây đã xác nhận nhận.",
    "The transfer changes site balances, not total company supply.|Chuyển làm đổi tồn từng kho, không làm đổi tổng nguồn hàng toàn công ty.",
    "Reconcile the sending and receiving movement under one transfer reference.|Đối chiếu hai đầu xuất và nhập theo một mã chuyển.",
    "Every internal receipt creates new company stock.|Mọi phiếu nhận nội bộ tạo thêm hàng cho công ty.",
    "Count the receipt as external supply without subtracting the sender's shipment.|Cộng phiếu nhận như hàng mua ngoài mà không trừ phần gửi đi.",
  ),
  item(
    "Twenty parts are physically present; eight are under inspection and four separate parts are reserved.|Có 20 linh kiện thực tế; 8 đang kiểm tra và 4 món khác đã giữ chỗ.",
    "Only eight parts are free for a new assignment.|Chỉ còn 8 linh kiện tự do để phân bổ mới.",
    "Verify usable status and prior commitments before updating a promise.|Kiểm tra tình trạng dùng được và lượng đã giữ trước khi sửa lời hẹn.",
    "Physical on-hand always equals the amount free for a new order.|Tồn vật chất luôn bằng số lượng có thể cấp cho đơn mới.",
    "Treat quarantined parts as available before inspection ends.|Coi linh kiện cách ly là dùng được trước khi kiểm xong.",
  ),
  item(
    "An internal job requests 11 units for July 8. Five usable units are on hand and a confirmed delivery of six becomes usable July 9.|Lệnh nội bộ cần 11 ngày 08/07. Có 5 dùng được; chuyến 6 món đã xác nhận nhưng dùng được từ 09/07.",
    "The requirement remains six short on July 8.|Ngày 08/07 vẫn thiếu 6 đơn vị.",
    "Escalate the date mismatch or confirm an earlier usable source.|Báo lệch ngày hoặc xác minh được nguồn dùng sớm hơn.",
    "A confirmed July 9 supply eliminates the July 8 shortage.|Nguồn xác nhận cho 09/07 xóa thiếu ngày 08/07.",
    "Book incoming units before they are usable to retain the original date.|Ghi hàng đến trước khi dùng được để giữ lịch cũ.",
  ),
  item(
    "Each assembly needs three components and ten assemblies are planned. An analyst calls all thirty units a shortage before looking at stock.|Mỗi bộ cần ba linh kiện và kế hoạch có mười bộ. Người phân tích gọi cả 30 món là thiếu trước khi xem tồn kho.",
    "Thirty is gross demand, not necessarily net shortage.|30 là nhu cầu gộp, chưa chắc là số thiếu ròng.",
    "Compare gross demand with usable, uncommitted stock and dated supply.|So nhu cầu gộp với tồn dùng được chưa giữ và nguồn theo ngày.",
    "Gross and net requirements are always equal.|Nhu cầu gộp và ròng luôn bằng nhau.",
    "Ignore existing supply when deciding how much to order.|Bỏ qua nguồn đã có khi quyết định lượng mua.",
  ),
  item(
    "A new item has a planned production order, but the shop has not reported completion.|Mặt hàng mới có lệnh sản xuất dự kiến, xưởng chưa báo hoàn tất.",
    "The plan does not add actual finished stock.|Kế hoạch chưa làm tăng tồn thành phẩm thực tế.",
    "Confirm finished-goods receipt and availability before promising it as on-hand stock.|Xác nhận nhập thành phẩm và trạng thái dùng được trước khi hứa từ tồn.",
    "Planned quantities are identical to actual quantities as soon as the order opens.|Lượng kế hoạch bằng lượng thực tế ngay khi lệnh được tạo.",
    "Post stock against the plan even though work has not finished.|Ghi nhập kho theo kế hoạch dù công việc chưa hoàn thành.",
  ),
  item(
    "A planning table subtracts twelve reserved units and also subtracts the same twelve units as demand.|Bảng kế hoạch vừa trừ 12 đơn vị giữ chỗ, vừa trừ lại đúng 12 dưới mục nhu cầu.",
    "The same commitment was counted twice.|Cùng cam kết bị tính hai lần.",
    "Reconcile reservations to demand IDs and subtract each obligation once.|Đối chiếu giữ chỗ với mã nhu cầu rồi trừ mỗi nghĩa vụ một lần.",
    "Subtracting demand twice is required if it has been reserved.|Nhu cầu đã giữ chỗ thì bắt buộc trừ hai lần.",
    "Duplicate each reservation to make the shortage estimate match the table.|Nhân đôi mỗi lần giữ chỗ cho số thiếu khớp bảng.",
  ),
  item(
    "A receipt message is acknowledged twice, and warehouse stock increased twice for the same approved receipt.|Thông báo nhận hàng được xác nhận hai lần; tồn kho tăng hai lần cho cùng phiếu đã duyệt.",
    "The retry created an incorrect second movement.|Việc gửi lại đã làm phát sinh biến động thứ hai sai.",
    "Check the unique receipt reference and reconcile both warehouse quantity and the journal.|Kiểm tra mã phiếu duy nhất rồi đối chiếu lượng kho lẫn bút toán.",
    "Two acknowledgements prove there were two external deliveries.|Hai phản hồi chứng minh có hai lần giao từ bên ngoài.",
    "Accept duplicate stock movements as normal whenever a message is retried.|Chấp nhận biến động kho lặp như bình thường hễ gửi lại.",
  ),
  item(
    "The new system has the same total stock as the old one, but balances are reversed between two locations.|Hệ thống mới có tổng tồn như cũ nhưng số dư hai kho bị đảo cho nhau.",
    "The total alone does not establish a correct cutover.|Chỉ tổng tồn chưa chứng minh chuyển hệ thống đúng.",
    "Reconcile by item, unit, location and status on the same cutoff.|Đối chiếu theo mặt hàng, đơn vị, kho và trạng thái tại cùng mốc chốt.",
    "A correct total proves every location was migrated correctly.|Tổng đúng chứng minh từng kho chuyển đúng.",
    "Sign off without investigating the location-level differences.|Nghiệm thu mà không kiểm tra lệch theo kho.",
  ),
  item(
    "A transfer is on the road at month-end. The source report includes in-transit stock while the destination report covers only on-site stock.|Hàng chuyển đang trên đường cuối tháng. Báo cáo bên gửi gồm hàng đang chuyển, còn báo cáo kho nhận chỉ gồm hàng tại chỗ.",
    "The reports use different scope for stock in transit.|Hai báo cáo dùng phạm vi khác nhau với hàng đang chuyển.",
    "Resolve ownership and include or exclude in-transit stock consistently for the intended comparison.|Xác định phạm vi sở hữu rồi tính hoặc loại hàng đang chuyển nhất quán khi so.",
    "In-transit units should always be counted as new destination receipts immediately.|Hàng đang chuyển luôn phải tính ngay như đã nhập kho đích.",
    "Add both reports without recording whether in-transit units overlap.|Cộng hai báo cáo mà không xét hàng đang chuyển có bị tính trùng không.",
  ),
  item(
    "Inspection passes for stock already on hand and releases it for use without any new delivery.|Hàng đã có trong kho đạt kiểm tra và được mở để dùng, không có chuyến giao mới.",
    "Available stock can rise while total physical stock stays constant.|Tồn khả dụng có thể tăng trong khi tồn thực tế không đổi.",
    "Verify the disposition update without creating a second physical receipt.|Xác minh cập nhật trạng thái mà không lập phiếu nhập vật chất lần nữa.",
    "The status change adds new stock to the company's total physical count.|Đổi trạng thái làm phát sinh hàng mới trong tổng tồn thực tế.",
    "Post a duplicate external receipt reflecting the inspection release.|Ghi một phiếu nhập ngoài trùng cho số vừa mở kiểm tra.",
  ),
];
const match = pairs([
  [
    "Components needed for a specified finished quantity|Linh kiện cần cho số thành phẩm đã nêu",
    "Bill of materials|Định mức cấu thành",
  ],
  [
    "Authorized shop-floor work to make a product|Công việc xưởng đã được duyệt để làm sản phẩm",
    "Production order|Lệnh sản xuất",
  ],
  [
    "Stock at a site that can be promised after status and commitments are considered|Tồn ở kho có thể hứa sau khi xét trạng thái và lượng đã giữ",
    "Usable uncommitted stock|Tồn dùng được chưa giữ",
  ],
  [
    "Gap after dated usable supply is compared with gross demand|Phần thiếu sau khi so nguồn dùng được theo ngày với nhu cầu gộp",
    "Net requirement|Nhu cầu ròng",
  ],
  [
    "One lot moves from one internal warehouse to another.|Một lô đi từ kho nội bộ này sang kho nội bộ khác.",
    "Stock transfer|Chuyển kho",
  ],
  [
    "At the agreed start date, check opening stocks and documents in the old and new systems.|Tại ngày đã thống nhất, so tồn mở đầu và chứng từ giữa hệ thống cũ và mới.",
    "Cutover reconciliation|Đối chiếu khi chuyển hệ thống",
  ],
]);
const diagnose = pairs([
  [
    "The planned supply date follows the need date.|Ngày dự kiến có nguồn sau ngày cần hàng.",
    "Exclude it for the earlier requirement and identify the shortage by date.|Không tính cho nhu cầu sớm và xác định lượng thiếu theo ngày.",
  ],
  [
    "Free quantity falls twice against the same demand identifier.|Lượng tự do giảm hai lần theo cùng mã nhu cầu.",
    "Check that reservation and demand are not double-counted.|Kiểm tra lượng giữ và nhu cầu không bị tính trùng.",
  ],
  [
    "A retry changes monetary and stock balances again.|Gửi lại làm số tiền và tồn kho đổi lần nữa.",
    "Verify only one posting per business event under the same source reference.|Xác minh chỉ ghi một lần mỗi sự kiện theo cùng mã gốc.",
  ],
  [
    "A receiving screen shows a completed step but accounts payable sees no line.|Màn hình kho báo xong nhưng bộ phận công nợ không thấy dòng.",
    "Trace the accepted receipt and order-line reference into the downstream process.|Lần theo phiếu nhận và mã dòng đơn tới bước xử lý ở sau.",
  ],
  [
    "Stock matches in total but fails by location and status.|Tổng tồn khớp nhưng lệch theo kho và trạng thái.",
    "Reconcile the detailed stock dimensions before approving the migration.|Đối chiếu các chiều chi tiết của tồn trước khi duyệt chuyển đổi.",
  ],
  [
    "A finished-goods order is shown as available before the shop confirms output.|Thành phẩm hiện sẵn dùng trước khi xưởng xác nhận đầu ra.",
    "Check posting of finished-goods receipt before treating planned output as physical supply.|Kiểm tra đã ghi nhập thành phẩm trước khi coi sản lượng kế hoạch là hàng thực tế.",
  ],
]);

export const integrationReview = () =>
  bisReview(integrationSection.moduleId, cases, match, diagnose);
