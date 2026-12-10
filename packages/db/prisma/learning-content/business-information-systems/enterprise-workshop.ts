import { p } from "../textbook-path/model";
import { enterpriseSection } from "./enterprise";
import { chapterRows, workshop } from "./model";

const masterWorkshop = workshop({
  key: "resolve-master-data-and-release-controls",
  title: p(
    "Resolve supplier identities without breaking document history",
    "Xử lý mã nhà cung cấp mà không làm mất lịch sử chứng từ",
  ),
  setup: p(
    `You are the data steward for a fictional multi-site distributor. Use the tables below on paper or in a spreadsheet. All IDs are training labels. The legal identifier has been verified for each supplier. The ERP key must be preserved for posted documents. Assume the June 1 address change is approved for new documents only.

| Source | Supplier ID | Name | Verified legal ID | Address |
| --- | --- | --- | --- | --- |
| ERP | S-410 | Minh Son Supply | TAX-A | 12 North St |
| ERP | S-420 | Minh Son Logistics | TAX-B | 18 East St |
| Legacy A | 081 | Minh Son Supply | TAX-A | 12 North St |
| Legacy B | 081 | Minh Son Logistics | TAX-B | 18 East St |

| Record | Detail | State |
| --- | --- | --- |
| Plant P-01 | Belongs to company C-01 | Active |
| Invoice I-22 | S-410; May 19; invoice shows 12 North St | Posted |
| Purchase order PO-16 line 10 | S-410; June 2; 9 boxes | Approved |
| Receipt R-31 line 1 | PO-16 line 10; 5 boxes accepted | Saved, not posted |
| Address change A-09 | S-410; from June 1 use 25 West St for new documents | Approved |

The receiving clerk can enter a receipt, the receiving supervisor can authorize posting, and the accounts payable reviewer sees only posted receipts in the matching queue. The receiving roles cannot approve supplier payment.`,
    `Bạn phụ trách dữ liệu của doanh nghiệp phân phối giả định có nhiều cơ sở. Lập bảng trên giấy hoặc dùng bảng tính. Các mã đều là mã thực hành. Mã pháp lý của từng nhà cung cấp đã được xác minh. Phải giữ mã ERP trong chứng từ đã ghi sổ. Giả định việc đổi địa chỉ từ 01/06 đã được duyệt cho chứng từ mới, không áp dụng ngược.

| Nguồn | Mã nhà cung cấp | Tên | Mã pháp lý đã xác minh | Địa chỉ |
| --- | --- | --- | --- | --- |
| ERP | S-410 | Minh Sơn Vật tư | TAX-A | 12 đường Bắc |
| ERP | S-420 | Minh Sơn Vận tải | TAX-B | 18 đường Đông |
| Hệ thống cũ A | 081 | Minh Sơn Vật tư | TAX-A | 12 đường Bắc |
| Hệ thống cũ B | 081 | Minh Sơn Vận tải | TAX-B | 18 đường Đông |

| Hồ sơ | Chi tiết | Trạng thái |
| --- | --- | --- |
| Cơ sở P-01 | Thuộc công ty C-01 | Đang hoạt động |
| Hóa đơn I-22 | S-410; 19/05; địa chỉ trên hóa đơn là 12 đường Bắc | Đã ghi sổ |
| Đơn mua PO-16 dòng 10 | S-410; 02/06; 9 thùng | Đã duyệt |
| Phiếu nhận R-31 dòng 1 | Theo PO-16 dòng 10; chấp nhận 5 thùng | Đã lưu, chưa ghi nhận chính thức |
| Yêu cầu đổi địa chỉ A-09 | S-410; từ 01/06 dùng 25 đường Tây cho chứng từ mới | Đã duyệt |

Nhân viên nhận hàng được nhập phiếu, quản lý nhận hàng được duyệt ghi nhận chính thức. Người đối chiếu công nợ chỉ thấy phiếu đã ghi nhận trong hàng chờ đối chiếu. Hai vai trò nhận hàng không được duyệt chi trả nhà cung cấp.`,
  ),
  attempt: [
    p(
      "1. Classify P-01, S-410 and R-31 as organizational, master or transaction data. Build a two-row cross-reference with source system, source ID, verified legal ID and ERP ID. Explain why source ID alone is insufficient.\n2. State the address shown by I-22 and the approved address used for PO-16. State whether the address change requires a new supplier ID.\n3. Write an acceptance test with a precondition, action and expected result for R-31: verify the payable queue before and after the supervisor authorizes posting. State the document line and quantity that should appear and one action the receiving clerk must not be able to perform.\n4. Change one condition: Legacy B now sends a blank legal ID but the same name and local ID. Record the status of that proposed mapping and the evidence needed to release it. Deliver the cross-reference, a two-line history note and the normal plus changed-condition test results.",
      "1. Phân loại P-01, S-410 và R-31 thành dữ liệu tổ chức, chủ hoặc giao dịch. Lập bảng đối chiếu hai dòng gồm hệ thống nguồn, mã nguồn, mã pháp lý đã xác minh và mã ERP. Giải thích vì sao chỉ mã nguồn chưa đủ.\n2. Ghi địa chỉ hiển thị trên I-22 và địa chỉ đã duyệt dùng cho PO-16. Nêu có cần tạo mã nhà cung cấp mới khi đổi địa chỉ không.\n3. Viết phép thử nghiệm thu cho R-31 với điều kiện trước khi thử, thao tác và kết quả mong đợi: kiểm tra hàng chờ công nợ trước và sau khi quản lý cho phép ghi nhận. Nêu dòng chứng từ, số lượng phải xuất hiện và một thao tác nhân viên nhận hàng không được phép làm.\n4. Đổi một điều kiện: hệ thống cũ B gửi thiếu mã pháp lý nhưng giữ nguyên tên và mã nội bộ. Ghi trạng thái đối chiếu cho dòng đó và chứng cứ cần có trước khi duyệt. Kết quả gồm bảng đối chiếu, ghi chú lịch sử hai dòng và kết quả thử bình thường lẫn tình huống đã đổi.",
    ),
    p(
      "P-01 is organizational; S-410 is master; R-31 records a transaction. Map (Legacy A, 081, TAX-A) to S-410 and (Legacy B, 081, TAX-B) to S-420. The two 081s are different because their keys are local and they represent different verified legal entities.\n\nI-22 retains 12 North St. PO-16 uses the approved 25 West St. The stable supplier key stays S-410.\n\nStart with R-31 saved and not posted: it must be absent from the matching queue. The authorized supervisor posts once. The reviewer should then see R-31 line 1, referring to PO-16 line 10 with five accepted boxes. The receiving clerk must not be able to authorize supplier payment. This test establishes availability for matching, not approval of an invoice or a cash payment.\n\nWith TAX-B missing, hold the proposed Legacy B mapping until an authoritative ID or a previously verified source-specific cross-reference is confirmed by the data owner. Do not merge it with Legacy A solely because both send 081.",
      "P-01 là dữ liệu tổ chức; S-410 là dữ liệu chủ; R-31 ghi một giao dịch. Nối (hệ thống cũ A, 081, TAX-A) với S-410; nối (hệ thống cũ B, 081, TAX-B) với S-420. Hai mã 081 là hai đối tượng khác nhau vì mã chỉ duy nhất trong từng nguồn và hai mã pháp lý đã xác minh khác nhau.\n\nI-22 giữ 12 đường Bắc. PO-16 dùng địa chỉ đã duyệt là 25 đường Tây. Mã nhà cung cấp vẫn là S-410.\n\nBắt đầu khi R-31 mới lưu, chưa ghi nhận: phiếu chưa được xuất hiện trong hàng chờ đối chiếu. Quản lý có thẩm quyền ghi nhận một lần. Người đối chiếu phải thấy R-31 dòng 1, tham chiếu PO-16 dòng 10 với 5 thùng được chấp nhận. Nhân viên nhận hàng không được duyệt chi trả nhà cung cấp. Phép thử chỉ xác nhận phiếu có thể dùng để đối chiếu, chưa xác nhận đã duyệt hóa đơn hay trả tiền.\n\nNếu thiếu TAX-B, giữ dòng đối chiếu của hệ thống cũ B ở trạng thái chờ. Người quản lý dữ liệu phải xác nhận mã từ nguồn có thẩm quyền hoặc đối chiếu riêng theo nguồn đã được xác minh. Không gộp với hệ thống A chỉ vì cả hai gửi mã 081.",
    ),
  ],
});

export function enterpriseRows() {
  return chapterRows(
    enterpriseSection,
    p("Enterprise systems and data", "Hệ thống doanh nghiệp và dữ liệu"),
    [
      p(
        "Compare an integrated ERP with a standalone tool against a specific process need.",
        "So sánh ERP tích hợp với công cụ độc lập theo nhu cầu của một quy trình cụ thể.",
      ),
      p(
        "Classify ERP records and preserve verified identities through data updates.",
        "Phân loại hồ sơ ERP và giữ mã đã xác minh khi cập nhật dữ liệu.",
      ),
      p(
        "Write a handoff acceptance test that checks state, authority and reference.",
        "Viết phép thử nghiệm thu bước bàn giao, kiểm tra trạng thái, thẩm quyền và mã tham chiếu.",
      ),
    ],
    [masterWorkshop],
  );
}
