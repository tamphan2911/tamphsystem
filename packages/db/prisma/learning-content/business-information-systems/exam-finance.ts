import { decision, type ExamEvidence } from "./exam-core";

export const financeExam = {
  accounting: {
    decisions: [
      decision(
        "A signed invoice establishes an unpaid maintenance expense in August. Which simple accrual entry is appropriate?|Hóa đơn hợp lệ làm phát sinh chi phí bảo trì chưa trả tháng 8. Bút toán dồn tích đơn giản nào phù hợp?",
        "Debit maintenance expense and credit accounts payable.|Ghi Nợ chi phí bảo trì và Có phải trả.",
        "Debit cash and credit revenue.|Ghi Nợ tiền và Có doanh thu.",
        "Debit payables and credit cash.|Ghi Nợ phải trả và Có tiền.",
        "Debit depreciation and credit inventory.|Ghi Nợ khấu hao và Có tồn kho.",
      ),
      decision(
        "The August maintenance invoice is paid in September. Where is the new effect?|Hóa đơn bảo trì tháng 8 được trả tháng 9. Ảnh hưởng mới ở đâu?",
        "Cash and the payable fall, without repeating the expense.|Tiền và phải trả giảm, không ghi lại chi phí.",
        "Revenue rises by the amount paid.|Doanh thu tăng bằng số tiền trả.",
        "Both cash and payables increase.|Tiền và phải trả cùng tăng.",
        "Expense doubles because payment is a second recognition event.|Chi phí gấp đôi vì trả tiền là lần ghi chi phí thứ hai.",
      ),
      decision(
        "A 4,900 invoice has applied payments of 900 and 1,300. What remains open?|Hóa đơn 4.900 đã phân bổ hai khoản trả 900 và 1.300. Còn phải trả bao nhiêu?",
        "2,700|2.700",
        "1,300|1.300",
        "4,900|4.900",
        "2,200|2.200",
      ),
      decision(
        "A company and account are correct, but the expense is assigned to the wrong internal department. What is affected directly?|Công ty và tài khoản đúng, nhưng chi phí gắn sai phòng. Báo cáo nào trực tiếp bị ảnh hưởng?",
        "Internal departmental totals; companywide expense need not change.|Tổng nội bộ theo phòng; không nhất thiết đổi tổng chi phí toàn công ty.",
        "Companywide expense must double.|Chi phí toàn công ty phải tăng gấp đôi.",
        "Cash settlement must have failed.|Việc trả tiền chắc chắn thất bại.",
        "The company registration identifier must change.|Phải đổi mã đăng ký của công ty.",
      ),
      decision(
        "Two payable reports disagree. The general ledger report runs one day later and includes a confirmed payment. What should be done first?|Hai báo cáo phải trả lệch. Sổ cái chốt muộn hơn một ngày và tính thêm khoản đã trả. Nên làm gì trước?",
        "Re-run them at the same cutoff with the same entity and currency.|Chạy lại cùng ngày chốt, cùng công ty và đồng tiền.",
        "Force a manual adjustment for the difference.|Thêm bút toán tay để ép khớp.",
        "Discard the subledger entirely.|Bỏ hẳn sổ chi tiết.",
        "Use whichever balance is larger.|Chọn số dư lớn hơn.",
      ),
      decision(
        "Equipment costs 15,000 and accumulated depreciation is 2,000. What is its carrying amount in this simple exercise?|Thiết bị có nguyên giá 15.000, hao mòn lũy kế 2.000. Giá trị còn lại trong bài là bao nhiêu?",
        "13,000|13.000",
        "17,000|17.000",
        "2,000|2.000",
        "15,000|15.000",
      ),
      decision(
        "A balanced journal cites the wrong invoice and company. What follows?|Bút toán cân nhưng dẫn sai hóa đơn và công ty. Kết luận nào đúng?",
        "Arithmetic balance does not validate the transaction's identity.|Cân số học không xác nhận đúng danh tính nghiệp vụ.",
        "It is accurate because credits equal debits.|Bút toán đúng vì Nợ bằng Có.",
        "No correction is possible after posting.|Đã ghi sổ thì không thể sửa.",
        "Changing the display format corrects the entity.|Đổi định dạng hiển thị sẽ sửa được đơn vị.",
      ),
      decision(
        "Both systems show total receivables of 2,000, but one system has two copies of a 500 item and omits another 500 item. What is missing?|Hai hệ thống đều có tổng phải thu 2.000 nhưng một hệ thống lặp một khoản 500 và thiếu khoản khác 500. Còn thiếu gì?",
        "Document-level reconciliation.|Đối chiếu theo từng chứng từ.",
        "A different currency label only.|Chỉ cần nhãn đồng tiền khác.",
        "Another total from the duplicate system.|Một số tổng khác từ hệ thống có bản trùng.",
        "A more rounded total.|Làm tròn số tổng hơn.",
      ),
      decision(
        "A locked financial period has a valid invoice that has not been posted. What should the clerk do?|Kỳ đã khóa nhưng còn hóa đơn hợp lệ chưa ghi. Nhân viên nên làm gì?",
        "Follow the authorized late-posting or adjustment process and preserve the dates and source.|Theo quy trình ghi muộn hoặc điều chỉnh được duyệt, giữ ngày và chứng từ gốc.",
        "Change the invoice date to fit without documentation.|Sửa ngày hóa đơn cho khớp mà không lưu lý do.",
        "Treat the invoice as posted because its economic period is closed.|Coi là đã ghi vì kỳ phát sinh đã khóa.",
        "Delete the source document so no exception remains.|Xóa chứng từ gốc để không còn ngoại lệ.",
      ),
      decision(
        "A depreciation entry is made before the vendor has been paid. What can this entry establish?|Đã hạch toán khấu hao khi chưa trả nhà cung cấp. Bút toán đó chứng minh gì?",
        "Cost allocation for the period, not supplier cash settlement.|Phân bổ chi phí kỳ, không phải trả tiền nhà cung cấp.",
        "Proof that cash left the bank.|Bằng chứng tiền đã ra khỏi ngân hàng.",
        "Full settlement of the vendor balance.|Đã tất toán toàn bộ nợ nhà cung cấp.",
        "The equipment's current resale price.|Giá bán lại hiện tại của thiết bị.",
      ),
    ],
    meanings: [
      [
        "Account-level register for the whole company|Sổ theo tài khoản của toàn công ty",
        "General ledger|Sổ cái",
      ],
      [
        "Each vendor invoice and remaining amount|Từng hóa đơn nhà cung cấp và số tiền còn lại",
        "Payables subledger|Sổ chi tiết phải trả",
      ],
      [
        "Record of date placed in service and asset identity|Hồ sơ ngày đưa vào sử dụng và mã tài sản",
        "Asset register|Sổ tài sản",
      ],
      [
        "An internal code assigns vehicle costs to field services.|Mã nội bộ tập hợp chi phí xe cho bộ phận hiện trường.",
        "Cost center|Trung tâm chi phí",
      ],
      [
        "Offsetting a posted error with an approved linked entry|Bù bút toán sai đã ghi bằng bút toán được duyệt có tham chiếu",
        "Reversal or correction|Đảo hoặc điều chỉnh",
      ],
      [
        "Closing step that prevents unapproved retroactive posting|Bước chốt ngăn ghi lùi ngày khi chưa được duyệt",
        "Period lock|Khóa kỳ",
      ],
    ],
    fixes: [
      [
        "The detail is in VND but the control report is in thousands of VND.|Chi tiết theo đồng, báo cáo tổng hợp theo nghìn đồng.",
        "Normalize the unit before reconciling the amounts.|Quy về cùng đơn vị trước khi so tiền.",
      ],
      [
        "A valid claim is paid but remains fully open in the vendor ledger.|Khoản hợp lệ đã trả nhưng sổ nhà cung cấp vẫn mở đủ.",
        "Verify the payment allocation against the invoice.|Kiểm tra phân bổ khoản trả vào hóa đơn.",
      ],
      [
        "The equipment tag lacks a valid service start date.|Thẻ thiết bị thiếu ngày đưa vào sử dụng hợp lệ.",
        "Locate commissioning evidence before finalizing depreciation.|Tìm bằng chứng đưa vào sử dụng trước khi chốt khấu hao.",
      ],
      [
        "An entry uses the wrong department but the financial amount is right.|Bút toán sai phòng nhưng số tài chính đúng.",
        "Correct the internal assignment rather than recording a second expense.|Sửa đối tượng nội bộ thay vì ghi thêm chi phí.",
      ],
      [
        "The general ledger includes a payment after the detail report closes.|Sổ cái tính khoản trả sau ngày chốt chi tiết.",
        "Rebuild both reports at the same cutoff.|Lập lại hai báo cáo cùng ngày chốt.",
      ],
      [
        "A posted journal is linked to the wrong legal entity.|Bút toán đã ghi gắn sai pháp nhân.",
        "Verify company evidence and preserve an authorized correction trail.|Xác minh pháp nhân và giữ dấu vết điều chỉnh được duyệt.",
      ],
    ],
  },
  procurement: {
    decisions: [
      decision(
        "A maintenance team approves its request for bearings. A purchasing assistant says a supplier is now contractually instructed. What evidence is missing?|Đội bảo trì duyệt yêu cầu mua vòng bi. Nhân viên mua nói nhà cung cấp đã được đặt. Còn thiếu chứng cứ gì?",
        "An authorized purchase order and evidence it was sent.|Đơn mua được duyệt và bằng chứng đã gửi.",
        "The buyer's office address only.|Chỉ địa chỉ phòng của người mua.",
        "The supplier's future bank balance.|Số dư ngân hàng tương lai của nhà cung cấp.",
        "A shipment reference for an unrelated item.|Mã giao của mặt hàng không liên quan.",
      ),
      decision(
        "Seven boxes arrive; six are accepted and one quarantined. Which quantity can justify receipt-based invoice matching now, before any prior matches?|Bảy thùng đến, sáu đạt, một cách ly. Chưa có đối chiếu trước; lượng nào làm căn cứ nhận hàng?",
        "Six boxes|Sáu thùng",
        "Seven boxes|Bảy thùng",
        "One box|Một thùng",
        "Eight boxes|Tám thùng",
      ),
      decision(
        "A technician completes two service hours against an authorized line. Which evidence must the service owner produce?|Kỹ thuật viên làm hai giờ dịch vụ theo dòng được duyệt. Người phụ trách cần tạo chứng cứ nào?",
        "Authorized acceptance of the service quantity, not a stock receipt.|Nghiệm thu số giờ đúng thẩm quyền, không phải phiếu tăng tồn.",
        "A positive physical stock adjustment.|Điều chỉnh tăng tồn thực tế.",
        "Automatic payment confirmation.|Xác nhận trả tiền tự động.",
        "An unrelated reverse transfer.|Lệnh chuyển kho đảo không liên quan.",
      ),
      decision(
        "An order records 40 units, accepting 25 and later reversing three previously accepted units. What is still due if nothing is cancelled?|Đặt 40, chấp nhận 25 rồi ghi đảo 3 đã chấp nhận. Nếu không hủy, còn chờ bao nhiêu?",
        "18 units|18 đơn vị",
        "15 units|15 đơn vị",
        "12 units|12 đơn vị",
        "22 units|22 đơn vị",
      ),
      decision(
        "One container holds eight parts. A receipt states 3 containers at the approved packing size. What goes into a pieces-based comparison?|Một kiện chứa tám linh kiện. Phiếu nhận ghi ba kiện theo quy cách đã duyệt. So theo chiếc thì dùng bao nhiêu?",
        "24 pieces|24 chiếc",
        "11 pieces|11 chiếc",
        "8 pieces|8 chiếc",
        "3 pieces|3 chiếc",
      ),
      decision(
        "One order has two lines for the same tool but different terms and dates. What is needed to assign a receipt correctly?|Một đơn có hai dòng cùng dụng cụ nhưng khác điều khoản và ngày. Cần gì để gán phiếu nhận đúng?",
        "The order reference and the relevant line ID.|Mã đơn và mã dòng liên quan.",
        "The description only.|Chỉ tên mô tả.",
        "Just the latest receiving site code.|Chỉ mã kho nhận gần nhất.",
        "A note from an unrelated supplier.|Ghi chú của nhà cung cấp khác.",
      ),
      decision(
        "The supplier cannot send an authorized remainder. What keeps the open quantity report trustworthy?|Nhà cung cấp không giao được phần còn lại đã duyệt. Làm gì để báo cáo lượng mở vẫn đáng tin?",
        "Document an approved amendment or cancellation of the remaining line amount.|Lưu hồ sơ sửa hoặc hủy phần lượng còn lại đã được duyệt.",
        "Post a receipt for units never delivered.|Ghi nhận những đơn vị chưa tới.",
        "Replace missing quantity with an unrelated shipment.|Lấy chuyến khác thay lượng thiếu.",
        "Remove all original records from the report.|Xóa toàn bộ chứng từ gốc khỏi báo cáo.",
      ),
      decision(
        "A receipt has the correct quantity, but it is attached to a different plant than specified. What's the next step?|Phiếu nhận đúng lượng nhưng gắn với cơ sở khác cơ sở trong đơn. Nên làm gì?",
        "Verify the authorized destination and correct the receipt or approved terms before posting.|Xác minh nơi nhận được duyệt rồi sửa phiếu hoặc điều khoản theo thẩm quyền trước khi ghi.",
        "Approve because quantity is the only requirement.|Duyệt vì chỉ lượng mới quan trọng.",
        "Use the requesting employee's name as the plant.|Dùng tên người yêu cầu thay mã cơ sở.",
        "Recreate the same receipt at every plant.|Tạo lại một phiếu giống nhau ở mọi cơ sở.",
      ),
      decision(
        "A purchase order's agreed price differs from a newer material default. Which basis applies for reviewing that order?|Giá đã thỏa thuận trên đơn khác giá mặc định mới của vật tư. Xem đơn đó theo giá nào?",
        "Use the authorized order terms in force for the transaction.|Dùng điều khoản đơn được duyệt và có hiệu lực với giao dịch.",
        "Always use the newest master default.|Luôn dùng mặc định mới nhất.",
        "Average both amounts without approval.|Tự lấy trung bình hai mức.",
        "Set price equal to stock count.|Đặt giá bằng số đếm tồn kho.",
      ),
      decision(
        "The same labeled receipt is entered twice for one van arrival. What needs verification before using the accepted totals?|Cùng mã phiếu nhận nhập hai lần cho một chuyến xe. Trước khi dùng tổng chấp nhận cần xác minh gì?",
        "Unique event identity and which receipt actually posted.|Mã duy nhất của sự kiện và phiếu nào thực sự được ghi.",
        "Whether every row has a visible barcode.|Mỗi dòng có mã vạch hiển thị không.",
        "Whether the order quantity is positive.|Lượng đặt có dương không.",
        "Whether the two copies are the same size file.|Hai bản có cùng dung lượng tệp không.",
      ),
    ],
    meanings: [
      [
        "The requesting unit records a need before supplier ordering.|Bộ phận yêu cầu ghi nhu cầu trước khi đặt nhà cung cấp.",
        "Internal requisition|Yêu cầu mua nội bộ",
      ],
      [
        "Purchasing communicates the approved quantity and price to a vendor.|Bộ phận mua gửi lượng và giá đã duyệt cho nhà cung cấp.",
        "Authorized purchase order|Đơn mua đã duyệt",
      ],
      [
        "Receiving confirms accepted physical units by order line.|Kho xác nhận lượng hàng đạt theo dòng đơn.",
        "Goods receipt|Phiếu nhận hàng",
      ],
      [
        "A manager signs off work completed without adding physical stock.|Quản lý nghiệm thu dịch vụ nhưng không tăng tồn vật chất.",
        "Service acceptance|Nghiệm thu dịch vụ",
      ],
      [
        "A return backs out some accepted pieces against the original receipt.|Trả lại một phần hàng đã chấp nhận, tham chiếu phiếu nhận gốc.",
        "Receipt reversal|Phiếu đảo nhận hàng",
      ],
      [
        "Required units have not yet been accepted or cancelled.|Hàng còn phải giao, chưa nhận đạt hoặc được hủy.",
        "Open delivery quantity|Lượng còn chờ giao",
      ],
    ],
    fixes: [
      [
        "Goods arrived in bundles but the order uses pieces.|Hàng đến theo bó, còn đơn dùng chiếc.",
        "Use the agreed product-specific conversion before comparing.|Dùng quy đổi đã duyệt riêng theo mặt hàng trước khi so.",
      ],
      [
        "A draft requisition is treated as a supplier order.|Yêu cầu nháp được coi là đơn gửi nhà cung cấp.",
        "Verify authorized purchase-order issuance and transmission.|Xác minh đã phát hành và gửi đơn mua đúng thẩm quyền.",
      ],
      [
        "The shipment includes stock that failed receiving inspection.|Chuyến giao có hàng không qua kiểm tra lúc nhận.",
        "Record the rejected units separately from accepted stock.|Ghi phần bị từ chối riêng với hàng đã chấp nhận.",
      ],
      [
        "A calibration line appears as positive stock in the warehouse.|Dòng hiệu chuẩn làm tồn kho tăng.",
        "Use service acceptance evidence instead of inventory intake.|Dùng chứng cứ nghiệm thu dịch vụ thay cho nhập tồn.",
      ],
      [
        "A part number appears on multiple order lines.|Một mã linh kiện xuất hiện trên nhiều dòng đơn.",
        "Attach each confirmation to the correct order-line key.|Gắn từng xác nhận với đúng mã dòng đơn.",
      ],
      [
        "A returned unit still counts in net accepted quantity.|Hàng đã trả vẫn tính vào lượng chấp nhận ròng.",
        "Reconcile the posted reversal with its original receipt.|Đối chiếu phiếu đảo đã ghi với phiếu nhận gốc.",
      ],
    ],
  },
} satisfies Record<string, ExamEvidence>;
