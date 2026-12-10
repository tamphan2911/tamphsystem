import { decision, type ExamEvidence } from "./exam-core";

export const orderExam = {
  payables: {
    decisions: [
      decision(
        "The warehouse accepts 16 parts and invoices have matched 11. How many accepted parts remain eligible for matching?|Kho nhận đạt 16 linh kiện, hóa đơn đã đối chiếu 11. Còn bao nhiêu linh kiện đủ căn cứ đối chiếu?",
        "5|5",
        "16|16",
        "11|11",
        "27|27",
      ),
      decision(
        "A supplier bills 70 per unit against an approved price of 65. There is no tolerance. What is appropriate?|Nhà cung cấp tính 70 mỗi đơn vị so với giá duyệt 65. Không có dung sai. Nên xử lý thế nào?",
        "Hold and verify terms with purchasing.|Tạm giữ và xác minh điều khoản với bộ phận mua.",
        "Post if the quantity matches, regardless of price.|Cứ ghi nếu khớp lượng, không xét giá.",
        "Treat the extra 5 as an automatic discount.|Coi 5 tăng thêm là giảm giá tự động.",
        "Reclassify the invoice as a goods receipt.|Phân loại lại hóa đơn thành phiếu nhận.",
      ),
      decision(
        "A supplier resends a posted invoice because they cannot find their confirmation. Which record is decisive for preventing another payable?|Nhà cung cấp gửi lại hóa đơn đã ghi vì không tìm thấy xác nhận. Hồ sơ nào giúp ngăn ghi phải trả lần nữa?",
        "The existing supplier posting linked to the same verified invoice number.|Bút toán phải trả có cùng nhà cung cấp và số hóa đơn đã xác minh.",
        "A screenshot of the supplier website homepage.|Ảnh chụp trang chủ nhà cung cấp.",
        "The count of warehouse staff on duty.|Số nhân viên kho đang trực.",
        "A new scan date on the resubmitted document.|Ngày quét mới trên bản gửi lại.",
      ),
      decision(
        "An invoice matches quantity and price but the supplier on it is a different legal entity. What follows?|Hóa đơn khớp lượng và giá nhưng tên pháp nhân nhà cung cấp khác. Nên kết luận gì?",
        "Hold pending verification of the counterparty and its authority.|Tạm giữ để xác minh đối tác và thẩm quyền.",
        "Release because only quantity and price matter.|Duyệt vì chỉ lượng và giá quan trọng.",
        "Pay both companies to resolve the discrepancy.|Trả cả hai công ty để hết chênh lệch.",
        "Change the legal supplier automatically.|Tự đổi nhà cung cấp pháp lý.",
      ),
      decision(
        "An applied payment of 320 settles part of a posted payable of 920. Which balance is open?|Phân bổ khoản trả 320 vào khoản phải trả đã ghi 920. Số còn mở là bao nhiêu?",
        "600|600",
        "320|320",
        "920|920",
        "1,240|1.240",
      ),
      decision(
        "A transfer is listed in yesterday's payment proposal but was never sent to the bank. What should be reported?|Khoản chuyển có trong đề nghị chi hôm qua nhưng chưa gửi ngân hàng. Nên báo thế nào?",
        "The payable is not settled by the proposal.|Đề nghị chưa làm tất toán khoản phải trả.",
        "The vendor has received funds.|Nhà cung cấp đã nhận tiền.",
        "The invoice is a duplicate.|Hóa đơn bị trùng.",
        "The quantity is now unreceived.|Lượng đã nhận trở thành chưa nhận.",
      ),
      decision(
        "A stock receipt already debited inventory and credited receipt clearing. The matching invoice arrives. Which simplified entry avoids double-counting inventory?|Nhận hàng đã ghi Nợ tồn, Có trung gian. Hóa đơn khớp đến. Bút toán đơn giản nào tránh ghi tồn hai lần?",
        "Debit receipt clearing and credit supplier payable.|Ghi Nợ trung gian nhận hàng và Có phải trả người bán.",
        "Debit inventory and credit sales revenue.|Ghi Nợ tồn và Có doanh thu.",
        "Debit cost of sales and credit cash.|Ghi Nợ giá vốn và Có tiền.",
        "Debit receivables and credit inventory.|Ghi Nợ phải thu và Có tồn kho.",
      ),
      decision(
        "The maintenance vendor claims six tasks. The owner certified four. What evidence would support the other two?|Nhà thầu bảo trì tính sáu việc. Người phụ trách nghiệm thu bốn. Chứng cứ nào hỗ trợ hai việc còn lại?",
        "A verified service acceptance for the additional tasks.|Nghiệm thu xác thực thêm hai việc.",
        "A bank payment forecast.|Dự báo thanh toán ngân hàng.",
        "An empty inventory location.|Ô kho trống.",
        "The supplier's repeat statement alone.|Chỉ lời báo lại của nhà cung cấp.",
      ),
      decision(
        "Two entities use the same invoice number under different verified suppliers. How should the reviewer check duplication?|Hai pháp nhân dùng cùng số hóa đơn nhưng là hai nhà cung cấp đã xác minh khác nhau. Kiểm tra trùng thế nào?",
        "Use supplier and invoice identity together, with other evidence where needed.|Dùng cả nhà cung cấp và số hóa đơn, thêm chứng cứ khi cần.",
        "Reject both automatically.|Tự động bác cả hai.",
        "Use the first invoice number digit only.|Chỉ dùng chữ số đầu.",
        "Treat both as one open balance regardless of legal entity.|Gộp thành một khoản còn mở bất kể pháp nhân.",
      ),
      decision(
        "A payable report at May close excludes a transfer applied June 2. The supplier asks why May still shows it. What is the explanation?|Báo cáo cuối tháng 5 không tính lệnh trả phân bổ ngày 02/06. Nhà cung cấp hỏi sao tháng 5 còn nợ. Giải thích gì?",
        "The June allocation is outside the May reporting cutoff.|Phân bổ tháng 6 nằm ngoài mốc chốt tháng 5.",
        "The payment can never clear the invoice.|Khoản trả không bao giờ tất toán được hóa đơn.",
        "The order quantity must be changed.|Phải sửa lượng đặt.",
        "The original invoice date automatically becomes June 2.|Ngày hóa đơn gốc tự đổi thành 02/06.",
      ),
    ],
    meanings: [
      [
        "The approved amount per unit on a released purchase line|Số tiền mỗi đơn vị đã duyệt trên dòng đơn mua",
        "Agreed price basis|Cơ sở đơn giá thỏa thuận",
      ],
      [
        "A receipt is reconciled with authorized terms and the supplier bill.|Phiếu nhận đối chiếu với điều khoản được duyệt và hóa đơn.",
        "Three-way match|Đối chiếu ba bên",
      ],
      [
        "Records show that some accepted units were used on a previous bill.|Hồ sơ cho thấy một phần nghiệm thu đã dùng trên hóa đơn trước.",
        "Prior match quantity|Lượng đã đối chiếu trước",
      ],
      [
        "The invoice was held because the same reference already posted.|Hóa đơn bị giữ vì cùng số đã được ghi.",
        "Duplicate control|Kiểm soát hóa đơn trùng",
      ],
      [
        "A list identifies invoices the organization plans to send to the bank.|Danh sách xác định hóa đơn dự kiến trả qua ngân hàng.",
        "Payment proposal|Đề nghị thanh toán",
      ],
      [
        "The applied confirmed transfer closes the specified outstanding item.|Tiền chuyển đã xác nhận và phân bổ tất toán khoản chỉ định.",
        "Payment settlement|Tất toán khoản trả",
      ],
    ],
    fixes: [
      [
        "Supplier identity differs even though the invoice matches the purchase price.|Sai nhà cung cấp dù khớp giá đơn mua.",
        "Validate the legal counterparty before continuing matching.|Xác minh đối tác pháp lý trước khi tiếp tục đối chiếu.",
      ],
      [
        "A cumulative billed count exceeds accepted units.|Lượng tính tiền lũy kế vượt số chấp nhận.",
        "Reconcile previous matches against net acceptance.|Đối chiếu phần đã khớp trước với lượng nghiệm thu ròng.",
      ],
      [
        "A transfer was authorized but never executed.|Lệnh chuyển được duyệt nhưng chưa thực hiện.",
        "Confirm the bank event before treating the item as paid.|Xác minh sự kiện ngân hàng trước khi coi khoản đã trả.",
      ],
      [
        "A confirmed payment was applied to another vendor item.|Khoản trả đã xác nhận được phân bổ cho khoản nhà cung cấp khác.",
        "Trace remittance and correct allocation with an audit trail.|Lần thông tin chuyển tiền và sửa phân bổ có dấu vết.",
      ],
      [
        "The supplier price changed after the approved order was sent.|Giá nhà cung cấp đổi sau khi gửi đơn đã duyệt.",
        "Ask purchasing for approved terms or a corrected invoice.|Yêu cầu bộ phận mua xác nhận điều khoản duyệt hoặc hóa đơn sửa.",
      ],
      [
        "Two copies with the same supplier and invoice number are awaiting posting.|Hai bản cùng nhà cung cấp và số hóa đơn chờ ghi.",
        "Resolve the duplicate before approving either unsupported copy.|Xử lý hồ sơ trùng trước khi duyệt bản chưa có căn cứ.",
      ],
    ],
  },
  sales: {
    decisions: [
      decision(
        "A school asks how many laptops could be supplied in September. No terms are offered. What document is this?|Trường hỏi tháng 9 có thể giao bao nhiêu máy tính. Chưa có điều khoản đề nghị. Đây là chứng từ gì?",
        "An inquiry|Hỏi hàng",
        "A goods issue|Phiếu xuất",
        "A paid invoice|Hóa đơn đã trả",
        "A credit note|Chứng từ giảm",
      ),
      decision(
        "The seller offers a unit price valid until Tuesday and no agreement has been reached. What is this record?|Bên bán đưa đơn giá có hiệu lực đến thứ Ba, chưa đạt thỏa thuận. Đây là hồ sơ gì?",
        "A quotation|Báo giá",
        "An approved warehouse issue|Xuất kho đã duyệt",
        "A payment allocation|Phân bổ tiền trả",
        "A customer receipt|Khoản thu khách",
      ),
      decision(
        "A customer order goes to a warehouse in Hải Phòng while its head office pays. Which party must be confirmed for credit control?|Đơn giao tới kho Hải Phòng nhưng trụ sở chính trả. Kiểm tra tín dụng theo bên nào?",
        "The contractually designated payer|Bên thanh toán được chỉ định theo hợp đồng",
        "The courier|Bên vận chuyển",
        "The warehouse bin|Ô kho",
        "The quotation author|Người lập báo giá",
      ),
      decision(
        "The customer PO reference is B18 and the seller creates order S21. What is needed for traceability?|Đơn mua khách có mã B18, bên bán lập đơn S21. Cần gì để truy vết?",
        "Link both IDs and the relevant line for the agreed transaction.|Nối hai mã và dòng liên quan của giao dịch đã thống nhất.",
        "Change one ID to the name of the salesperson.|Đổi một mã thành tên nhân viên bán.",
        "Retain only the warehouse route.|Chỉ giữ tuyến giao.",
        "Discard one approved document once both exist.|Bỏ một chứng từ đã duyệt khi đã có cả hai.",
      ),
      decision(
        "An order asks for 11. Stock is 20, of which 4 are already committed and 7 more are blocked. Under this snapshot, how many can be promised now?|Đơn cần 11. Tồn 20, có 4 đã giữ và 7 đơn vị khác bị chặn. Tại mốc này có thể hứa mấy món?",
        "9|9",
        "11|11",
        "13|13",
        "20|20",
      ),
      decision(
        "The buyer needs eight on the 4th. Only five are free that day and three more are usable on the 7th. What is a feasible offer?|Khách cần tám vào ngày 4. Ngày đó chỉ rảnh năm, thêm ba dùng được ngày 7. Có thể đề xuất gì?",
        "A split of five on the 4th and three on the 7th, if accepted.|Chia giao năm ngày 4 và ba ngày 7 nếu khách đồng ý.",
        "All eight on the 4th because receipts are planned.|Giao cả tám ngày 4 vì đã dự kiến hàng về.",
        "Three on the 4th and five backdated to the 3rd.|Giao ba ngày 4 và lùi ghi năm về ngày 3.",
        "No future offer is ever possible.|Không thể đưa lịch trong tương lai.",
      ),
      decision(
        "The full order would take exposure to 54, above a limit of 50. Stock is ready. What is the release state?|Tính cả đơn sẽ dùng tín dụng 54, vượt hạn mức 50. Kho đã sẵn hàng. Đơn ở trạng thái nào?",
        "Held for authorized credit resolution.|Bị giữ chờ vai trò tín dụng xử lý.",
        "Free to dispatch immediately.|Được xuất ngay.",
        "Already settled in cash.|Đã tất toán bằng tiền.",
        "Posted goods issue by definition.|Theo định nghĩa đã ghi xuất.",
      ),
      decision(
        "The regulator requires an updated bill-to office. Shipment location and payment agreement do not change. What should be updated?|Quy định yêu cầu sửa nơi nhận hóa đơn. Nơi giao và thỏa thuận trả không đổi. Nên sửa gì?",
        "The bill-to role under an approved change.|Vai trò nhận hóa đơn theo sửa đổi đã duyệt.",
        "Ship-to, payer and all historical invoices.|Nơi giao, bên trả và toàn bộ hóa đơn cũ.",
        "Warehouse stock balances only.|Chỉ số dư tồn.",
        "The sales order identifier for every customer.|Mã đơn bán của mọi khách.",
      ),
      decision(
        "An order is saved at an estimated date that the customer has not accepted. What can be claimed?|Đơn được lưu với ngày dự kiến chưa được khách chấp nhận. Có thể khẳng định gì?",
        "A saved request exists; the agreed date remains unconfirmed.|Đã có yêu cầu được lưu; ngày thống nhất chưa xác nhận.",
        "The customer agreed to the date when the clerk saved it.|Khách đã đồng ý ngày lúc nhân viên lưu.",
        "Revenue has posted because the order exists.|Đã ghi doanh thu vì có đơn.",
        "Physical stock has left the warehouse.|Hàng đã thực sự rời kho.",
      ),
      decision(
        "The decline of overdue exposure frees credit, but the order site cannot replenish stock until next week. What changes?|Giảm dư nợ quá hạn giúp còn hạn mức nhưng kho đặt đơn tuần sau mới bổ sung. Điều gì thay đổi?",
        "Credit is improved; the stock constraint remains until usable supply arrives.|Tín dụng cải thiện, nhưng vẫn thiếu hàng đến khi nguồn có thể dùng về.",
        "Credit improvement makes the goods physically available now.|Tín dụng tốt hơn làm hàng thực tế có ngay.",
        "The order is already shipped.|Đơn đã giao.",
        "Update the stock quantity by the amount of cash.|Đổi tồn theo số tiền thu.",
      ),
    ],
    meanings: [
      [
        "A buyer seeks terms without an accepted commitment.|Bên mua hỏi điều khoản, chưa có cam kết được chấp nhận.",
        "Inquiry|Hỏi hàng",
      ],
      [
        "A valid price offer issued by the seller|Đề nghị giá còn hiệu lực do bên bán lập",
        "Quotation|Báo giá",
      ],
      [
        "Buyer's authorized instruction to acquire specified products|Chỉ thị đã duyệt của bên mua để mua sản phẩm nêu rõ",
        "Buyer purchase order|Đơn mua của khách",
      ],
      [
        "The party to whom the invoice should be addressed|Bên phải nhận hóa đơn",
        "Bill-to|Bên nhận hóa đơn",
      ],
      [
        "The agreed party that is responsible for the bill|Bên theo thỏa thuận có nghĩa vụ thanh toán",
        "Payer|Bên trả tiền",
      ],
      [
        "Confirmation depends on the usable date and existing stock commitments.|Xác nhận giao phụ thuộc ngày dùng được và phần đã giữ.",
        "Availability check|Kiểm tra khả dụng",
      ],
    ],
    fixes: [
      [
        "An expired quote is cited on a new order.|Đơn mới tham chiếu báo giá quá hạn.",
        "Confirm current terms with the customer before accepting.|Xác nhận điều khoản hiện hành với khách trước khi nhận.",
      ],
      [
        "An inbound shipment is booked two days after the requested delivery.|Lô hàng về sau ngày cần giao hai ngày.",
        "Agree a feasible later or split schedule based on usable dates.|Thống nhất lịch trễ hơn hoặc chia chuyến theo ngày dùng được.",
      ],
      [
        "Shipping address is used to overwrite the payer's legal identity.|Địa chỉ giao được dùng để ghi đè danh tính pháp lý bên trả.",
        "Verify each partner role separately against approved terms.|Xác minh từng vai trò riêng theo điều khoản đã duyệt.",
      ],
      [
        "A new order exceeds approved exposure even though stock is free.|Đơn mới vượt mức tín dụng dù tồn còn rảnh.",
        "Route the independent block to the authorized credit decision maker.|Chuyển chặn độc lập này đến người có thẩm quyền tín dụng.",
      ],
      [
        "A repeated buyer order is resent after a temporary communication failure.|Khách gửi lại đơn sau gián đoạn truyền tin.",
        "Look up the existing seller order by verified buyer reference.|Tra đơn bán hiện có theo mã khách đã xác minh.",
      ],
      [
        "Free stock reports include quality-controlled stock not yet usable.|Tồn rảnh bao gồm hàng đang kiểm tra chưa dùng được.",
        "Separate physical inventory from available-to-promise quantities.|Tách tồn vật chất khỏi lượng có thể cam kết.",
      ],
    ],
  },
} satisfies Record<string, ExamEvidence>;
