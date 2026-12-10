import { item, pairs } from "../econometrics/exam-design";
import { accountingSection } from "./accounting";
import { bisReview } from "./review";

const cases = [
  item(
    "A cleaning expense is posted to the correct company and account but the wrong internal department.|Chi phí vệ sinh được ghi đúng công ty và tài khoản nhưng sai phòng chịu chi phí.",
    "The financial total can be right while the cost-center report is wrong.|Tổng tài chính có thể đúng dù báo cáo theo trung tâm chi phí sai.",
    "Correct the internal assignment with an authorized entry and preserve the original reference.|Điều chỉnh đối tượng chịu chi phí theo thẩm quyền và giữ mã chứng từ gốc.",
    "The company must have overstated total expense compared with the original invoice.|Công ty chắc chắn ghi chi phí toàn đơn vị cao hơn hóa đơn gốc.",
    "Record the same invoice again in the proper department without a correction entry.|Ghi lại hóa đơn vào phòng đúng mà không điều chỉnh lần ghi trước.",
  ),
  item(
    "The company accepts a billed installation service in September and pays its September invoice in October. Assume the service was expensed in September.|Công ty nghiệm thu dịch vụ lắp đặt có hóa đơn trong tháng 9 và trả hóa đơn tháng 9 vào tháng 10. Giả định đã ghi chi phí trong tháng 9.",
    "The October payment settles an existing liability.|Khoản thanh toán tháng 10 tất toán nghĩa vụ đã phát sinh.",
    "Debit the payable and credit cash when the amount is paid.|Khi trả, ghi Nợ phải trả và Có tiền.",
    "October payment creates a second installation expense.|Thanh toán tháng 10 tạo thêm một khoản chi phí lắp đặt.",
    "Debit installation expense again instead of clearing the payable.|Ghi Nợ lại chi phí lắp đặt thay vì giảm khoản phải trả.",
  ),
  item(
    "A customer invoice is 3,200; an applied receipt is 1,000, both in the same units and period.|Hóa đơn khách hàng là 3.200; khoản tiền nhận đã phân bổ vào đó là 1.000, cùng đơn vị và kỳ.",
    "The invoice remains open for 2,200.|Hóa đơn còn phải thu 2.200.",
    "Keep the original invoice amount and trace the allocation of the receipt to its open balance.|Giữ số tiền hóa đơn gốc và theo dõi khoản đã phân bổ vào số dư còn mở.",
    "Receiving a partial amount always clears the entire invoice.|Nhận một phần tiền luôn tất toán cả hóa đơn.",
    "Replace the original invoice amount with the current balance in the posted record.|Đổi số tiền gốc trên chứng từ đã ghi thành số dư hiện tại.",
  ),
  item(
    "A journal for an office supply expense is balanced but belongs to a different company than the one posted.|Bút toán chi phí văn phòng phẩm cân nhưng ghi sai công ty.",
    "Balance does not validate the reporting entity.|Bút toán cân không xác nhận đã chọn đúng đơn vị báo cáo.",
    "Identify the company on the source evidence and use an authorized correction.|Xác định công ty từ chứng từ gốc rồi điều chỉnh theo thẩm quyền.",
    "A balanced journal cannot allocate an expense to the wrong legal entity.|Bút toán cân không thể phân bổ chi phí sai pháp nhân.",
    "Use matching debits and credits as the sole acceptance check.|Chỉ kiểm tra tổng Nợ bằng tổng Có để nghiệm thu.",
  ),
  item(
    "One payable report is as of November 30; the other includes a payment posted December 1.|Một báo cáo phải trả chốt 30/11; báo cáo kia tính cả khoản trả ghi ngày 01/12.",
    "The two balances do not describe the same cutoff.|Hai số dư không phản ánh cùng mốc chốt.",
    "Rerun both reports on the same date and trace the December payment separately.|Chạy lại hai báo cáo tại cùng ngày và theo dõi riêng khoản trả tháng 12.",
    "A difference here proves a duplicated vendor invoice.|Chênh lệch này chứng minh hóa đơn nhà cung cấp bị trùng.",
    "Insert a November adjustment solely to force the December-inclusive report to match.|Thêm bút toán tháng 11 chỉ để khớp với báo cáo có số tháng 12.",
  ),
  item(
    "Both an equipment addition and the first month's depreciation are posted, but the supplier has not been paid.|Đã ghi tăng thiết bị và khấu hao tháng đầu, nhưng chưa trả nhà cung cấp.",
    "The asset and depreciation entries do not establish a supplier cash payment.|Hai bút toán tài sản và khấu hao không chứng minh đã chi tiền cho nhà cung cấp.",
    "Check the supplier payable and payment records separately from the asset register.|Kiểm tra công nợ và chứng từ trả tiền riêng với sổ tài sản.",
    "Depreciation pays down the equipment supplier balance each month.|Khấu hao làm giảm công nợ với nhà cung cấp thiết bị mỗi tháng.",
    "Match the depreciation document against supplier cash remittances as proof of payment.|Dùng chứng từ khấu hao đối chiếu như bằng chứng đã chuyển tiền.",
  ),
  item(
    "A bank deposit cannot be matched to any known customer invoice by the cutoff.|Một khoản tiền vào ngân hàng chưa ghép được với hóa đơn khách nào tại ngày chốt.",
    "Receipt of cash does not establish which invoice has been settled.|Có tiền vào chưa xác định đã tất toán hóa đơn nào.",
    "Investigate the remittance reference and keep the amount unapplied until verified.|Kiểm tra thông tin chuyển tiền và giữ trạng thái chưa phân bổ đến khi xác minh.",
    "Any unpaid invoice for the same amount must be the one that was paid.|Hóa đơn mở cùng số tiền chắc chắn là hóa đơn đã được trả.",
    "Clear the first invoice with a matching amount without evidence of the payer.|Tất toán hóa đơn đầu tiên trùng tiền dù chưa có chứng cứ về người trả.",
  ),
  item(
    "The asset register has a physical tag and cost but no verified service date.|Sổ tài sản có tem và nguyên giá nhưng chưa xác minh ngày đưa vào sử dụng.",
    "The record is incomplete for applying a depreciation rule that starts when the asset is in service.|Hồ sơ chưa đủ để áp dụng quy tắc khấu hao bắt đầu khi đưa tài sản vào sử dụng.",
    "Obtain the commissioning evidence before finalizing the period's depreciation.|Lấy bằng chứng đưa vào sử dụng trước khi chốt khấu hao kỳ.",
    "The asset tag automatically supplies the correct depreciation start date.|Tem tài sản tự cho biết ngày bắt đầu khấu hao đúng.",
    "Use the item name as the depreciation date source.|Dùng tên tài sản làm nguồn xác định ngày khấu hao.",
  ),
  item(
    "The financial ledger and payable details have equal totals, but the total combines records in two currencies without conversion.|Sổ cái và chi tiết phải trả có cùng tổng số, nhưng cộng hồ sơ bằng hai đồng tiền mà không quy đổi.",
    "The totals on an inconsistent currency basis are not reconciliation evidence.|Tổng trên cơ sở đồng tiền không nhất quán không phải bằng chứng đối chiếu.",
    "Run comparable single-currency balances or verify conversion into one accounting currency.|Chạy số dư theo từng đồng tiền có thể so sánh hoặc kiểm tra quy đổi về cùng đồng tiền hạch toán.",
    "Equal numeric totals prove currency does not matter.|Tổng số bằng nhau chứng minh đồng tiền không quan trọng.",
    "Remove currency codes before reconciling amounts.|Xóa mã tiền tệ trước khi đối chiếu số tiền.",
  ),
  item(
    "A posted freight invoice is later found to be a duplicate of another valid document.|Hóa đơn cước đã ghi sổ sau đó được phát hiện trùng với một chứng từ hợp lệ khác.",
    "The correction must retain an audit trail to the duplicate posting.|Việc sửa phải giữ dấu vết truy về bút toán trùng.",
    "Use the authorized reversal or adjustment referencing the duplicate.|Dùng bút toán đảo hoặc điều chỉnh được duyệt, tham chiếu chứng từ trùng.",
    "Deleting all source evidence is the best way to correct a posted duplicate.|Xóa mọi chứng cứ gốc là cách tốt nhất để sửa bút toán trùng đã ghi.",
    "Keep both accounting entries and hide one invoice from reports manually.|Giữ cả hai bút toán rồi ẩn thủ công một hóa đơn khỏi báo cáo.",
  ),
];
const match = pairs([
  [
    "Reporting depreciation expense in the entity's monthly accounts|Báo chi phí khấu hao trong sổ kế toán tháng của đơn vị",
    "Financial accounting|Kế toán tài chính",
  ],
  [
    "Comparing repair expense between two responsibility areas|So chi phí sửa chữa giữa hai phạm vi trách nhiệm",
    "Management accounting|Kế toán quản trị",
  ],
  [
    "The balance of the company's payables control account|Số dư tài khoản tổng hợp phải trả của công ty",
    "General ledger|Sổ cái",
  ],
  [
    "A list of suppliers, original invoices and their open amounts|Danh sách nhà cung cấp, hóa đơn gốc và số tiền còn phải trả",
    "Payable subledger|Sổ chi tiết phải trả",
  ],
  [
    "The code that links monthly costs to the maintenance department|Mã nối chi phí tháng với bộ phận bảo trì",
    "Cost center|Trung tâm chi phí",
  ],
  [
    "The acquisition and service dates of specific equipment items|Ngày mua và ngày đưa vào sử dụng từng thiết bị",
    "Fixed-asset register|Sổ tài sản cố định",
  ],
]);
const diagnose = pairs([
  [
    "An unpaid purchase is marked paid even though no bank posting exists.|Giao dịch mua chưa trả bị đánh dấu đã trả dù không có bút toán ngân hàng.",
    "Trace settlement to supporting payment evidence.|Đối chiếu việc tất toán với chứng từ thanh toán.",
  ],
  [
    "The same supplier invoice is included twice in a migration report.|Cùng hóa đơn nhà cung cấp xuất hiện hai lần trong báo cáo chuyển dữ liệu.",
    "Reconcile source document identifiers and resolve the duplicated invoice.|Đối chiếu mã chứng từ gốc và xử lý hóa đơn trùng.",
  ],
  [
    "Reported open balances contain a payment dated after the reporting cutoff.|Số dư mở được báo có cả khoản thanh toán mang ngày sau mốc chốt.",
    "Rebuild both extracts using the same date before comparing them.|Trích xuất lại cả hai báo cáo tại cùng mốc ngày rồi mới so.",
  ],
  [
    "The asset exists in the ledger but its physical tag belongs to different equipment.|Tài sản có trên sổ nhưng tem thực tế lại thuộc thiết bị khác.",
    "Verify the register-to-physical record before confirming asset identity.|Đối chiếu sổ tài sản với hiện vật trước khi xác nhận mã nhận diện.",
  ],
  [
    "Two departments share an expense with no internal assignment.|Hai phòng sử dụng chung dịch vụ nhưng chi phí chưa gắn với đối tượng nội bộ.",
    "Determine an approved allocation basis before publishing department totals.|Xác định tiêu thức phân bổ được duyệt trước khi báo tổng theo phòng.",
  ],
  [
    "Each journal balances but some entries use the wrong company number.|Từng bút toán đều cân nhưng một số dùng sai mã công ty.",
    "Check the legal entity against source evidence for each affected posting.|Đối chiếu pháp nhân với chứng từ gốc cho từng bút toán liên quan.",
  ],
]);

export const accountingReview = () =>
  bisReview(accountingSection.moduleId, cases, match, diagnose);
