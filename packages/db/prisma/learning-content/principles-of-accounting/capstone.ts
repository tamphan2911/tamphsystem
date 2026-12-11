import { accountingCapstoneId } from "./capstone-data";

export const accountingCapstone = {
  id: accountingCapstoneId,
  type: "PROJECT" as const,
  estimatedMinutes: 120,
  title: "Capstone: Reconcile a distributor's first-month close",
  titleVi: "Bài tổng hợp: Đối chiếu hồ sơ khóa sổ tháng đầu của nhà phân phối",
  content: `## Close packet: River Lantern Supply

The fictional distributor acquired an existing set of opening balances on 1 May. Use **millions of VND**. Treat the company as a sole-owner teaching model; ignore taxes and interest. All its ordinary sales are on credit, and all inventory purchases flow through trade payables. Apart from the items below there are no events, returns, bad debts, losses of stock, or disposals. All supplier payments are for merchandise. Equipment bought in May was ready for use before month-end. The stated depreciation amount covers all May use. Include the 14 of principal due within twelve months under current liabilities, and classify the other principal as noncurrent.

| Opening debit balances | Amount | Opening credit balances | Amount |
| --- | ---: | --- | ---: |
| Cash | 42 | Accumulated depreciation | 12 |
| Trade receivables | 24 | Trade payables | 20 |
| Inventory | 30 | Loan principal | 44 |
| Equipment at cost | 80 | Owner capital | 100 |

| Reference | Recorded in the May journal | Amount |
| --- | --- | ---: |
| S01 | Credit sales | 86 |
| C01 | Collections applied to existing or May invoices | 65 |
| P01 | Inventory purchases on credit | 47 |
| P02 | Supplier payments recorded when released | 41 |
| I01 | Cost of inventory issued to fill May sales | 43 |
| W01 | Cash wages for May, all recorded as expense | 16 |
| E01 | Cash purchase of equipment | 25 |
| L01 | Principal repayments | 12 |
| L02 | Cash proceeds of new borrowing | 20 |
| O01 | Owner withdrawals in cash | 4 |

| Reference | Evidence not yet resolved at close | Amount |
| --- | --- | ---: |
| B01 | Bank statement balance on 31 May | 32 |
| B02 | Part of C01 deposited on 31 May, credited by the bank on 1 June | 9 |
| B03 | Part of P02 released before month-end but paid by the bank on 2 June | 6 |
| B04 | Bank credit on 31 May, supported by remittance for an existing invoice; not yet in the books | 7 |
| B05 | Bank service fee on 31 May, not yet in the books | 1 |
| A01 | May wages earned and unpaid, not yet recorded | 3 |
| A02 | Total May depreciation per asset schedule, not yet recorded | 2 |

## Prepare the close

1. Verify opening balance equality. Reconstruct the unadjusted closing balances for Cash, Trade receivables, Inventory and Trade payables. Independently check Inventory by reconciling available stock cost to the cost of goods issued and remaining inventory.
2. Reconcile bank and book cash. Record needed bank adjustments and month-end accruals, with source references. Show the adjusted trial balance, income statement, owner's equity rollforward and balance sheet. Post closing entries, then show the post-closing capital and one check that temporary accounts are cleared.
3. Prepare a direct cash-flow statement, reconcile operating cash independently from net income, and tie both methods to ending cash. Report the current and quick ratios. Explain what one dated ratio cannot tell you about paying suppliers in June.
4. On a separate copy, assume the bank verifies B04 is actually a refundable deposit for a July order, not payment of an existing invoice. Record the corrected counterpart. Identify what changes in gross trade receivables, current liabilities, the quick ratio and equity. Using the course's convention for customer advance receipts, explain what stays fixed in total and operating cash. Keep the base case unchanged. Recommend one evidence or review control to prevent mistaken allocation before approving the close.

::reading-answer
Use these partial checkpoints after preparing your own schedules: unadjusted Cash is 29, and May cost available for sale is 77. In the base case, operating cash is 14 and ending cash is 35. The alternative B04 allocation changes the balance sheet and can change liquidity ratios even when the bank balance is identical; check that your two versions use the same cash records.
::end-reading-answer

## Submit

Submit two PDFs: a **close decision brief** (up to two pages) and an **accounting schedules appendix**. The brief names the May results, one control, and the decision under the alternative B04 evidence. In the appendix give labeled calculations, statement dates, journal references, and both versions of affected balances. You can use a spreadsheet or do the calculations by hand; show enough intermediate work for the instructor to reproduce the close.`,
  contentVi: `## Hồ sơ khóa sổ: Cơ sở phân phối Đèn Sông

Cơ sở giả định tiếp nhận các số dư đầu kỳ vào ngày 1/5. Đơn vị: **triệu đồng**. Dùng mô hình cơ sở một chủ để học nguyên lý; không xét thuế hay lãi vay. Mọi lần bán hàng đều bán chịu, và mọi lần nhập đều ghi qua Phải trả người bán. Ngoài các khoản bên dưới, không có nghiệp vụ, hàng trả lại, nợ khó đòi, hao hụt hoặc bán tài sản nào khác. Các khoản chi cho nhà cung cấp đều là tiền hàng hóa. Máy mua trong tháng 5 đã sẵn sàng sử dụng trước cuối tháng. Số khấu hao đã cho bao gồm toàn bộ phần sử dụng tháng 5. Trong nợ gốc cuối kỳ, 14 đến hạn trong 12 tháng tới; phần còn lại xếp dài hạn.

| Số dư Nợ đầu kỳ | Số tiền | Số dư Có đầu kỳ | Số tiền |
| --- | ---: | --- | ---: |
| Tiền | 42 | Khấu hao lũy kế | 12 |
| Phải thu khách hàng | 24 | Phải trả người bán | 20 |
| Hàng tồn kho | 30 | Nợ gốc | 44 |
| Nguyên giá máy móc | 80 | Vốn chủ sở hữu | 100 |

| Mã | Nghiệp vụ đã ghi nhật ký tháng 5 | Số tiền |
| --- | --- | ---: |
| S01 | Bán chịu | 86 |
| C01 | Thu tiền cho hóa đơn đã ghi trước hoặc trong tháng 5 | 65 |
| P01 | Mua chịu hàng hóa | 47 |
| P02 | Chi tiền cho nhà cung cấp, ghi khi thực hiện lệnh chi | 41 |
| I01 | Giá vốn hàng đã xuất bán trong tháng 5 | 43 |
| W01 | Tiền lương tháng 5 đã trả, ghi đủ vào chi phí | 16 |
| E01 | Chi tiền mua máy móc | 25 |
| L01 | Trả nợ gốc | 12 |
| L02 | Nhận tiền khoản vay mới | 20 |
| O01 | Chủ rút vốn bằng tiền | 4 |

| Mã | Chứng từ hoặc chênh lệch chưa xử lý khi khóa sổ | Số tiền |
| --- | --- | ---: |
| B01 | Số dư sao kê ngày 31/5 | 32 |
| B02 | Một phần C01 đã nộp ngày 31/5, ngân hàng ghi Có ngày 1/6 | 9 |
| B03 | Một phần P02 đã thực hiện trước cuối tháng, ngân hàng thanh toán ngày 2/6 | 6 |
| B04 | Ngân hàng ghi Có ngày 31/5; chứng từ chỉ ra khách trả hóa đơn đang nợ, sổ cơ sở chưa ghi | 7 |
| B05 | Phí dịch vụ ngân hàng ngày 31/5, chưa ghi sổ | 1 |
| A01 | Tiền lương tháng 5 đã phát sinh nhưng chưa ghi và chưa trả | 3 |
| A02 | Khấu hao cả tháng 5 theo bảng tài sản, chưa ghi sổ | 2 |

## Lập hồ sơ khóa sổ

1. Kiểm tra hai bên số dư đầu kỳ. Lập lại số dư chưa điều chỉnh của Tiền, Phải thu khách hàng, Hàng tồn kho và Phải trả người bán. Kiểm tra độc lập tồn kho bằng cách đối chiếu tổng giá vốn hàng có thể bán với giá vốn đã xuất và giá trị còn lại.
2. Đối chiếu sao kê và sổ Tiền. Ghi bút toán cần bổ sung từ sao kê và bút toán điều chỉnh cuối kỳ, nêu mã chứng từ. Lập bảng cân đối thử sau điều chỉnh, báo cáo kết quả hoạt động kinh doanh, báo cáo biến động vốn và bảng cân đối kế toán. Ghi bút toán khóa sổ, nêu số dư vốn sau khóa sổ và một cách kiểm tra tài khoản tạm thời đã về 0.
3. Lập báo cáo lưu chuyển tiền tệ trực tiếp, đối chiếu riêng dòng tiền kinh doanh từ lợi nhuận theo cách gián tiếp. So số dư Tiền cuối kỳ theo hai cách. Tính hệ số hiện hành và hệ số nhanh. Giải thích một điều không thể kết luận về khả năng trả nhà cung cấp trong tháng 6 nếu chỉ nhìn tỷ số tại một ngày.
4. Trên bản sao, giả sử ngân hàng xác nhận B04 là tiền đặt trước có thể hoàn lại cho đơn hàng tháng 7, không phải trả hóa đơn cũ. Sửa tài khoản đối ứng. Chỉ ra thay đổi của phải thu gộp, nợ ngắn hạn, hệ số nhanh và vốn chủ sở hữu. Theo cách phân loại tiền khách trả trước trong khóa học, giải thích vì sao tổng dòng tiền và dòng tiền kinh doanh không đổi. Giữ bản gốc không đổi. Đề xuất một chứng từ hoặc bước kiểm tra để tránh gán nhầm tiền thu trước khi duyệt khóa sổ.

::reading-answer
Chỉ dùng các mốc này sau khi tự lập bảng: Tiền chưa điều chỉnh là 29, và tổng giá vốn hàng có thể bán trong tháng 5 là 77. Ở tình huống gốc, dòng tiền kinh doanh là 14 và tiền cuối kỳ là 35. Phân loại lại B04 làm đổi bảng cân đối kế toán và có thể đổi tỷ số thanh khoản dù số dư ngân hàng không đổi. Kiểm tra hai bản có dùng cùng chứng từ thu chi không.
::end-reading-answer

## Nộp bài

Nộp hai tệp PDF: **báo cáo quyết định khóa sổ** (tối đa hai trang) và **phụ lục bảng tính kế toán**. Báo cáo nêu kết quả tháng 5, một biện pháp kiểm soát và quyết định khi có bằng chứng B04 khác đi. Phụ lục cần ghi rõ phép tính, ngày báo cáo, mã bút toán và cả hai phiên bản số dư bị ảnh hưởng. Có thể dùng bảng tính hoặc làm tay; trình bày đủ bước trung gian để giảng viên kiểm tra lại.`,
};
