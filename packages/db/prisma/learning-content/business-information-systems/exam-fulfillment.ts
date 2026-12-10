import { decision, type ExamEvidence } from "./exam-core";

export const fulfillmentExam = {
  fulfillment: {
    decisions: [
      decision(
        "A courier manifest lists eight boxes, but the issue posting is missing. What is verified so far?|Bảng kê vận chuyển ghi tám thùng nhưng thiếu ghi xuất. Đến đây đã xác minh được gì?",
        "The list exists; it does not establish the inventory posting.|Có bảng kê; chưa xác nhận bút toán tồn kho.",
        "The stock ledger has definitely fallen by eight.|Sổ tồn chắc chắn giảm tám.",
        "The customer has paid all eight units.|Khách đã trả toàn bộ tám đơn vị.",
        "Billing is complete.|Đã tính tiền xong.",
      ),
      decision(
        "A confirmed issue covers 13 units at cost 40 each. What amount can move from stock to cost of sales in this example?|Đã xác nhận xuất 13 đơn vị giá vốn 40 mỗi đơn vị. Bài này chuyển bao nhiêu từ tồn sang giá vốn?",
        "520|520",
        "13|13",
        "40|40",
        "27|27",
      ),
      decision(
        "An order is for 18 units; 15 have been issued and 12 billed. How many shipped units remain eligible to bill under a strict delivery-billing rule?|Đặt 18; đã xuất 15 và tính tiền 12. Theo quy tắc tính tiền theo xuất, còn bao nhiêu đơn vị đã xuất có thể tính?",
        "3|3",
        "6|6",
        "15|15",
        "18|18",
      ),
      decision(
        "An invoice records 2,900 of receivables and the customer's bank receipt for 800 is allocated to it. How much remains on this invoice?|Hóa đơn ghi phải thu 2.900, tiền vào 800 được phân bổ cho hóa đơn. Còn bao nhiêu?",
        "2,100|2.100",
        "800|800",
        "2,900|2.900",
        "3,700|3.700",
      ),
      decision(
        "A deposit is confirmed, but the invoice number on the bank note is invalid. What should the collector report?|Đã xác nhận tiền về nhưng số hóa đơn trên điện chuyển không hợp lệ. Người theo dõi thu nên báo gì?",
        "Cash received, invoice allocation not verified.|Tiền đã về, phân bổ vào hóa đơn chưa xác minh.",
        "Every open invoice has been settled.|Mọi hóa đơn mở đã tất toán.",
        "No cash arrived at all.|Hoàn toàn chưa có tiền về.",
        "The original quantity shipped is zero.|Lượng giao gốc bằng không.",
      ),
      decision(
        "Goods are received back into quarantine; finance has not approved a credit. What is known?|Đã nhận hàng trả vào khu cách ly; tài chính chưa duyệt giảm. Đã biết được gì?",
        "Physical return happened; usability and invoice credit remain separate.|Hàng đã về thực tế; dùng được và giảm hóa đơn là hai quyết định riêng.",
        "Usable stock and credited receivables already changed.|Tồn dùng được và giảm phải thu đều đã đổi.",
        "The entire sales order is automatically replaced.|Toàn bộ đơn bán tự động được giao thay.",
        "The customer must receive immediate cash by definition.|Khách chắc chắn được hoàn tiền ngay.",
      ),
      decision(
        "A credit note explicitly references invoice F-81, but the dashboard reduces F-18. What is the main error?|Chứng từ giảm dẫn hóa đơn F-81 nhưng báo cáo trừ F-18. Sai ở đâu?",
        "Invalid invoice allocation despite the approved return amount.|Phân bổ sai hóa đơn dù số giảm do trả đã được duyệt.",
        "No posting can ever be corrected after billing.|Không thể sửa bút toán sau khi tính tiền.",
        "The shipment date must be changed.|Phải đổi ngày gửi hàng.",
        "The sale must be repeated as a new order.|Phải lập lại giao dịch như đơn mới.",
      ),
      decision(
        "Warehouse posted a Monday issue and the customer signed on Wednesday. What date should drive a customer receipt service metric?|Kho ghi xuất thứ Hai và khách ký nhận thứ Tư. Chỉ tiêu khách nhận hàng dùng ngày nào?",
        "The verified Wednesday receipt.|Ngày nhận thứ Tư đã xác minh.",
        "The Monday issue regardless of the metric.|Ngày xuất thứ Hai bất kể chỉ tiêu.",
        "The price quote date.|Ngày báo giá.",
        "The date the invoice becomes overdue.|Ngày hóa đơn quá hạn.",
      ),
      decision(
        "The same outbound delivery appears twice in the billing worklist. What must be checked first?|Cùng chuyến xuất hiện hai lần trong danh sách tính tiền. Trước hết cần kiểm tra gì?",
        "Prior invoices and billing eligibility against the unique delivery line.|Hóa đơn trước và điều kiện lập theo dòng chuyến duy nhất.",
        "The font size of the printed invoice.|Cỡ chữ hóa đơn in.",
        "The remaining stock for unrelated goods.|Tồn còn của hàng khác.",
        "The most recent cash balance without any reference.|Số dư tiền gần nhất không có tham chiếu.",
      ),
      decision(
        "No quantity remains to ship, but one issued line has not been invoiced and another invoice is still open. Is fulfillment-to-cash complete?|Không còn lượng chờ giao, nhưng một dòng xuất chưa tính tiền và hóa đơn khác còn mở. Luồng đến thu tiền đã xong chưa?",
        "No. Warehouse completion does not imply billing and collection completion.|Chưa. Kho xong không có nghĩa hóa đơn và thu tiền đã xong.",
        "Yes, because shipment controls everything.|Rồi, vì xuất hàng quyết định mọi khâu.",
        "Yes, if a quotation exists.|Rồi nếu có báo giá.",
        "Yes, if the buyer's name has not changed.|Rồi nếu tên bên mua không đổi.",
      ),
    ],
    meanings: [
      [
        "The picker gathers stock for a scheduled outbound movement.|Nhân viên gom hàng cho chuyến xuất theo lịch.",
        "Picking|Soạn hàng",
      ],
      [
        "A confirmed outbound movement decreases stock at the relevant warehouse.|Nghiệp vụ xuất đã xác nhận làm giảm tồn tại kho liên quan.",
        "Posted issue|Đã ghi xuất",
      ],
      [
        "Shipped goods have not yet been charged on an invoice.|Hàng đã xuất nhưng chưa lập hóa đơn.",
        "Unbilled issue|Xuất chưa tính tiền",
      ],
      [
        "The bank received funds but no single invoice is identified yet.|Ngân hàng nhận tiền nhưng chưa xác định hóa đơn cụ thể.",
        "Unallocated cash|Tiền chưa phân bổ",
      ],
      [
        "A verified credit reduces the amount due on a named customer invoice.|Khoản giảm đã xác minh làm giảm số phải thu của hóa đơn khách đã nêu.",
        "Linked billing credit|Chứng từ giảm có tham chiếu",
      ],
      [
        "Customer signing proves the specific shipment reached the agreed recipient.|Khách ký nhận chứng minh chuyến tới đúng bên nhận đã thỏa thuận.",
        "Proof of delivery|Bằng chứng giao hàng",
      ],
    ],
    fixes: [
      [
        "The invoice worklist contains two rows for one delivery event.|Danh sách lập hóa đơn có hai dòng cho một chuyến.",
        "Verify existing posted billing against the delivery-line key.|Xác minh hóa đơn đã ghi theo khóa dòng chuyến.",
      ],
      [
        "Quantity removed from stock has no confirmed outbound movement.|Tồn bị giảm nhưng chưa có sự kiện xuất được xác nhận.",
        "Trace the warehouse stock decrease to the goods issue posting.|Lần chỗ tồn giảm về phiếu ghi xuất.",
      ],
      [
        "An incoming payment has no valid invoice number.|Tiền vào không có số hóa đơn hợp lệ.",
        "Keep it unapplied until remittance supports allocation.|Giữ chưa phân bổ đến khi thông tin chuyển tiền đủ căn cứ.",
      ],
      [
        "Returned goods are reported ready to resell during inspection.|Hàng trả vẫn kiểm tra nhưng báo sẵn sàng bán lại.",
        "Check disposition before classifying those pieces as usable.|Xem quyết định xử lý trước khi xếp hàng vào nhóm dùng được.",
      ],
      [
        "The credit for a completed return reduces the wrong customer's bill.|Khoản giảm do hàng trả làm giảm hóa đơn của sai khách.",
        "Correct the credit-to-invoice reference with authorization.|Sửa mã nối chứng từ giảm với hóa đơn theo thẩm quyền.",
      ],
      [
        "A service metric treats dispatch date as customer receipt date.|Chỉ tiêu phục vụ coi ngày xuất là ngày khách nhận.",
        "Use proof-of-delivery dates for customer receipt measures.|Dùng ngày xác nhận giao cho chỉ tiêu khách nhận.",
      ],
    ],
  },
  integration: {
    decisions: [
      decision(
        "Central sends eight units to West within one company; the transfer finishes. What happens to companywide quantity from this movement alone?|Kho Trung tâm gửi tám đơn vị sang Tây cùng công ty; chuyển đã xong. Riêng chuyển kho làm tổng công ty đổi sao?",
        "It stays unchanged.|Không đổi.",
        "It rises by eight.|Tăng tám.",
        "It falls by eight.|Giảm tám.",
        "It rises by sixteen.|Tăng mười sáu.",
      ),
      decision(
        "An assembly needs four screens per kit and six kits are demanded. What is gross demand before netting stock?|Mỗi bộ cần bốn màn hình và nhu cầu sáu bộ. Trước khi xét tồn, nhu cầu gộp bao nhiêu?",
        "24|24",
        "10|10",
        "4|4",
        "6|6",
      ),
      decision(
        "Ten usable units are free at the due date and demand is 13. Five units on order cannot be used until tomorrow. What is today's shortage?|Đến hạn có mười đơn vị rảnh dùng được, cần 13. Năm đơn vị đã đặt tới mai mới dùng được. Hôm nay thiếu bao nhiêu?",
        "3|3",
        "0|0",
        "5|5",
        "8|8",
      ),
      decision(
        "Shop-floor work has been authorized, but no output receipt has posted. Which quantity can be claimed?|Đã duyệt lệnh cho xưởng nhưng chưa ghi nhập thành phẩm. Có thể khẳng định lượng nào?",
        "Planned quantity, not confirmed physical output.|Lượng dự kiến, chưa phải sản lượng thực tế đã xác nhận.",
        "Finished on-hand quantity equal to the plan.|Tồn thành phẩm bằng kế hoạch.",
        "Inventory increase for unspecified components.|Tồn linh kiện không nêu rõ đã tăng.",
        "Cash settlement for finished products.|Đã thu tiền thành phẩm.",
      ),
      decision(
        "Two different warehouses own commitments for the same available five units in the aggregate report. What needs fixing first?|Hai kho cùng báo đã giữ đúng năm đơn vị khả dụng đó trong tổng. Trước hết cần sửa gì?",
        "Trace commitment identity and allocation by warehouse, then remove double counting.|Truy mã và phân bổ theo kho rồi loại tính trùng.",
        "Record twice as much new external supply automatically.|Tự ghi gấp đôi nguồn ngoài mới.",
        "Reduce reported unit price to match.|Giảm đơn giá báo cáo để khớp.",
        "Add a second stock adjustment without source evidence.|Thêm điều chỉnh tồn nữa mà không có chứng từ.",
      ),
      decision(
        "Previously blocked parts pass inspection without a new delivery. What changes?|Linh kiện bị chặn đã qua kiểm tra, không có chuyến mới. Điều gì đổi?",
        "Available quantity can rise without raising physical stock.|Lượng dùng được có thể tăng dù tồn thực tế không tăng.",
        "Company physical stock must increase by that amount.|Tồn thực tế toàn công ty phải tăng bằng lượng đó.",
        "All supplier invoices are automatically paid.|Mọi hóa đơn nhà cung cấp tự được trả.",
        "Existing cost-of-sales journals reverse automatically.|Bút toán giá vốn cũ tự đảo.",
      ),
      decision(
        "A test submits one approved receipt again with the same reference. What is the acceptance result?|Phép thử gửi lại một phiếu nhận đã duyệt với cùng mã. Kết quả đạt là gì?",
        "One inventory movement and one linked accounting effect in total.|Tổng cộng một biến động tồn và một ảnh hưởng kế toán nối đúng.",
        "Two movements because there were two submissions.|Hai biến động vì gửi hai lần.",
        "Zero movements both times without explanation.|Không có biến động cả hai lần, không giải thích.",
        "Inventory changes twice, but accounting once.|Tồn đổi hai lần, kế toán chỉ một.",
      ),
      decision(
        "At cutover, the combined balance is right but stock at each site differs from the source. Is the aggregate enough?|Khi chuyển hệ thống, tổng đúng nhưng tồn từng kho lệch nguồn. Chỉ tổng có đủ không?",
        "No. Verify the site, item and availability status separately.|Không. Xác minh riêng kho, mã hàng và trạng thái dùng được.",
        "Yes, because a global total validates each local record.|Có, vì tổng xác nhận từng bản ghi kho.",
        "Yes, if the report has the expected filename.|Có nếu tên tệp đúng.",
        "Yes, if inventory was counted last quarter.|Có nếu đã kiểm kê quý trước.",
      ),
      decision(
        "A transfer is in transit at cutoff. The company inventory report includes in-transit units. Should receiving also count those units as on site before confirmation?|Hàng đang chuyển lúc chốt. Báo cáo công ty có hàng đang chuyển. Kho nhận có tính đã ở kho trước khi xác nhận không?",
        "No. Keep transit and destination stock distinct until confirmed receipt.|Không. Tách hàng đang chuyển và tồn kho đích đến khi xác nhận.",
        "Yes, and both should be added to company total.|Có, rồi cộng cả hai vào tổng công ty.",
        "Yes, transit proves physical receipt.|Có, đang chuyển chứng minh đã nhận thực tế.",
        "No, and goods must be removed from all company reporting.|Không, và phải bỏ hàng khỏi mọi báo cáo công ty.",
      ),
      decision(
        "A material plan suggests buying ten components. Purchasing has not approved the requisition. What is their status?|Kế hoạch đề xuất mua mười linh kiện. Bộ phận mua chưa duyệt yêu cầu. Trạng thái là gì?",
        "Planning proposal, not authorized or confirmed external supply.|Đề xuất kế hoạch, chưa phải nguồn ngoài được duyệt hay xác nhận.",
        "Accepted goods receipt.|Phiếu nhận đã chấp nhận.",
        "Available stock ready to ship.|Tồn đã sẵn để xuất.",
        "A cleared supplier payable.|Khoản phải trả đã tất toán.",
      ),
    ],
    meanings: [
      [
        "Plans component quantities for each unit of output|Quy định số linh kiện dùng cho mỗi đơn vị đầu ra",
        "Bill of materials|Định mức cấu thành",
      ],
      [
        "Creates a proposal to cover timed material shortfalls|Tạo đề xuất bù thiếu vật tư theo ngày",
        "Material requirements planning|Hoạch định nhu cầu vật tư",
      ],
      [
        "Changes position of goods without buying new units|Đổi nơi lưu hàng mà không mua thêm",
        "Internal transfer|Chuyển kho nội bộ",
      ],
      [
        "Records actual complete and usable output|Ghi đầu ra thực tế hoàn tất và dùng được",
        "Finished-goods receipt|Phiếu nhập thành phẩm",
      ],
      [
        "Tests that expected downstream records and balances agree before opening the system|Thử hồ sơ và số dư bước sau khớp trước khi mở hệ thống",
        "Acceptance test|Phép thử nghiệm thu",
      ],
      [
        "Verifies old and new balances at the same transition date|Xác minh số dư hệ thống cũ và mới cùng ngày chuyển",
        "Cutover reconciliation|Đối chiếu chuyển hệ thống",
      ],
    ],
    fixes: [
      [
        "A new supply date is after the customer promise.|Ngày nguồn bổ sung nằm sau lịch đã hẹn khách.",
        "Show unmet demand at the promised date and seek earlier documented supply.|Nêu phần chưa đáp ứng tại ngày hẹn và tìm nguồn sớm có chứng cứ.",
      ],
      [
        "The same transfer appears as a sending movement and a separate external replenishment.|Cùng lệnh chuyển vừa ghi xuất kho gửi vừa coi là bổ sung từ bên ngoài.",
        "Reconcile both legs to the single internal transfer reference.|Đối chiếu cả hai đầu theo cùng mã chuyển nội bộ.",
      ],
      [
        "A migration total is correct but the distribution across stock statuses differs.|Tổng chuyển đổi đúng, nhưng lệch phân bổ theo trạng thái hàng.",
        "Verify opening quantity by item, location, and usability before release.|Xác minh tồn đầu theo hàng, kho và khả năng dùng trước khi triển khai.",
      ],
      [
        "A retry creates another stock movement with the same source receipt identifier.|Gửi lại tạo thêm một biến động tồn với cùng mã phiếu nhận gốc.",
        "Block approval until the original event produces only one business posting.|Tạm dừng nghiệm thu đến khi mỗi sự kiện gốc chỉ tạo một lần ghi.",
      ],
      [
        "A reserved demand is deducted again when planning net requirements.|Nhu cầu đã giữ chỗ bị trừ lần nữa khi tính thiếu ròng.",
        "Link the reservation and demand record and count the commitment only once.|Nối hồ sơ giữ chỗ và nhu cầu, chỉ tính cam kết một lần.",
      ],
      [
        "A finished product is shown in available stock merely because a job opened.|Thành phẩm hiện ở tồn khả dụng chỉ vì đã mở lệnh sản xuất.",
        "Confirm completion and receipt before counting it as physically on hand.|Xác nhận hoàn tất và nhập trước khi coi là tồn thực tế.",
      ],
    ],
  },
} satisfies Record<string, ExamEvidence>;
