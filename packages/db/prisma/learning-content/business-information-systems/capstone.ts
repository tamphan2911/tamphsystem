export const bisCapstoneId = "business-information-systems-cutover-capstone";

export const bisCutoverFixture = {
  north: 24,
  south: 11,
  transfer: 5,
  purchase: 12,
  vendorPrice: 180,
  received: 8,
  vendorPaid: 500,
  sold: 16,
  issued: 10,
  unitCost: 175,
  billed: 9,
  salesPrice: 260,
  customerPaid: 1200,
  candidate: {
    north: 35,
    south: 6,
    purchaseOpen: 4,
    payableOpen: 940,
    receivableOpen: 1140,
  },
} as const;

export const bisCapstone = {
  id: bisCapstoneId,
  type: "PROJECT" as const,
  estimatedMinutes: 90,
  title: "Capstone: Reconcile an ERP cutover and make a release decision",
  titleVi:
    "Bài tổng hợp: đối chiếu chuyển hệ thống ERP và quyết định triển khai",
  content: `## Setting and complete evidence

You review the June 30 cutover for fictional company C-01. Both warehouses are inside C-01. Quantities are pieces of the same sensor model and amounts are thousand VND. There are no taxes, opening payables or receivables, other movements or fees. Work on paper or in a spreadsheet; no SAP account is needed.

| Document | Confirmed evidence |
| --- | --- |
| Opening | North 24, South 11 |
| TR-98 | 5 transferred from South to North, both legs confirmed |
| PO-901/10 | 12 ordered for 180 each |
| GR-990 | North accepted 8 once against PO-901/10 |
| V-901 | Supplier invoiced 8 at 180; 500 was confirmed and applied |
| SO-551/10 | Customer ordered 16 at 260 each |
| D-195 | North issued 10 against SO-551/10 at inventory cost 175 each |
| A-551 | Invoice for 9 against D-195; 1,200 was confirmed and applied |

The candidate shows North stock 35, South stock 6, 4 units open on the purchase line, 940 open payable, and 1,140 open receivable. An operator reports submitting the receipt screen twice using the same reference; that report alone does not establish what was posted. Here, receiving debits inventory and credits receipt clearing. Vendor billing offsets receipt clearing and creates a payable, goods issue moves cost from stock to cost of sales, and customer billing debits receivables and credits revenue. Only issued units are eligible to bill.

## Required work

1. Trace purchase to payment and sales order to cash, with roles, IDs, postings and remaining state. Identify which movement is internal.
2. Reconcile each warehouse and companywide stock; open purchase and sales quantities; unbilled issues; and both open financial balances. Compare with the candidate and distinguish a verified discrepancy from a possible cause. Show entries for receiving, vendor invoicing and payment, goods issue, billing and customer receipt.
3. Keep all facts unchanged except that the confirmed customer payment is not allocated to A-551. Report the invoice's open amount, what the bank evidence proves, and what evidence you still need to allocate it.
4. Recommend proceed or hold. Specify normal and duplicate-submission checks for GR-990 using the same starting state, expected one-time changes to stock and ledger, the responsible roles, and an approval gate.

## Submit

Submit a release decision (up to two pages) and a separate reconciliation and testing appendix as PDFs. Include both document chains, calculations with IDs and units, and expected results of both tests. The instructor assesses document trace, stock and quantity reconciliation, financial reconciliation, the changed scenario, and the release decision.`,
  contentVi: `## Bối cảnh và toàn bộ dữ liệu

Bạn phụ trách nghiệm thu chuyển hệ thống cuối ngày 30/06 cho công ty giả định C-01. Hai kho thuộc cùng công ty. Số lượng đều là chiếc của cùng một mã cảm biến; tiền tính bằng nghìn đồng. Không có thuế, phí, số dư phải trả hay phải thu đầu kỳ, hoặc biến động ngoài bảng. Có thể làm trên giấy hoặc bảng tính, không cần tài khoản SAP.

| Chứng từ | Bằng chứng đã xác nhận |
| --- | --- |
| Tồn đầu | Bắc 24, Nam 11 |
| TR-98 | Chuyển 5 từ Nam sang Bắc, hai đầu đã xác nhận |
| PO-901/10 | Đặt 12 chiếc, giá 180/chiếc |
| GR-990 | Kho Bắc nhận đạt 8 chiếc một lần, theo PO-901/10 |
| V-901 | Hóa đơn nhà cung cấp 8 chiếc giá 180; đã trả và phân bổ 500 |
| SO-551/10 | Khách đặt 16 chiếc giá 260/chiếc |
| D-195 | Bắc xuất 10 chiếc theo SO-551/10, giá vốn 175/chiếc |
| A-551 | Hóa đơn cho 9 chiếc theo D-195; đã thu và phân bổ 1.200 |

Hệ thống mới đang xét hiển thị tồn Bắc 35, Nam 6, dòng đơn mua còn chờ 4 chiếc, phải trả còn 940 và phải thu còn 1.140. Người thao tác báo đã gửi phiếu nhận hai lần với cùng mã; thông tin này chưa chứng minh số lần đã ghi. Trong bài, nhận hàng ghi Nợ tồn kho, Có tài khoản trung gian nhận hàng. Hóa đơn nhà cung cấp giảm khoản trung gian và tạo phải trả; xuất kho chuyển giá trị tồn sang giá vốn; hóa đơn khách ghi Nợ phải thu, Có doanh thu. Chỉ hàng đã xuất đủ điều kiện mới được tính tiền.

## Công việc cần làm

1. Theo dõi luồng từ mua đến trả tiền và từ đơn bán đến thu tiền. Ghi vai trò, mã, bút toán và trạng thái còn lại. Chỉ ra luồng chuyển nội bộ.
2. Đối chiếu tồn từng kho và toàn công ty; lượng còn chờ theo đơn mua và đơn bán; lượng đã xuất chưa tính tiền; và hai số dư công nợ. So với hệ thống đang xét, tách chênh lệch đã xác minh khỏi nguyên nhân còn nghi ngờ. Ghi Nợ, Có và mã tham chiếu cho nhận hàng, hóa đơn nhà cung cấp và trả tiền, xuất kho, lập hóa đơn khách và thu tiền.
3. Giữ nguyên mọi dữ kiện, chỉ đổi khoản khách chuyển đã xác nhận thành chưa phân bổ cho A-551. Nêu hóa đơn còn bao nhiêu, bằng chứng ngân hàng xác nhận điều gì và cần gì để phân bổ.
4. Kiến nghị triển khai hoặc tạm dừng. Viết phép thử ghi GR-990 bình thường và gửi lại cùng mã từ cùng trạng thái ban đầu. Nêu thay đổi chỉ được ghi một lần ở kho và sổ, vai trò phụ trách và điều kiện được duyệt triển khai.

## Nộp bài

Nộp hai PDF: kiến nghị triển khai tối đa hai trang và phụ lục đối chiếu, kiểm thử riêng. Đưa vào cả hai chuỗi chứng từ, phép tính có mã và đơn vị, và kết quả mong đợi của hai phép thử. Giảng viên chấm khả năng truy chứng từ, đối chiếu tồn và số lượng, đối chiếu công nợ, xử lý tình huống đổi và quyết định triển khai.`,
};
