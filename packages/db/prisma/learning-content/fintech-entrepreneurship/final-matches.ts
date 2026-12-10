import type { Pair } from "../large-scale-data-analytics/review-builder";
import { pair, type FinalSection } from "./final-cases";

export const finalMatch: Record<FinalSection, readonly Pair[]> = {
  ecosystem: [
    pair(
      "The storage app compares a delivery invoice against a bank entry",
      "Ứng dụng kho so hóa đơn giao hàng với giao dịch ngân hàng",
      "Record reconciliation rather than transfer of funds",
      "Đối soát hồ sơ, không phải chuyển tiền",
    ),
    pair(
      "A processor accepts the customer's instruction before the bank credit",
      "Đơn vị xử lý nhận lệnh của khách trước khi ngân hàng ghi có",
      "Payment initiated, receipt not yet verified",
      "Đã gửi lệnh, chưa xác minh tiền về",
    ),
    pair(
      "The service earns a stated charge per invoice handled",
      "Dịch vụ hưởng khoản phí đã nêu trên mỗi hóa đơn xử lý",
      "Service fee, not the principal paid by the customer",
      "Phí dịch vụ, không phải toàn bộ tiền khách trả",
    ),
    pair(
      "The insurer accepts a defined risk for a premium",
      "Bên bảo hiểm nhận một rủi ro xác định để đổi lấy phí",
      "Risk transfer under stated coverage",
      "Chuyển giao rủi ro theo phạm vi bảo hiểm đã nêu",
    ),
    pair(
      "A lender advances funds and holds the repayment claim",
      "Bên cho vay ứng vốn và có quyền đòi nợ",
      "Credit exposure belongs to the named lender in the case",
      "Rủi ro tín dụng thuộc bên cho vay trong tình huống",
    ),
  ],
  competition: [
    pair(
      "Only one connector supplies the required warehouse IDs",
      "Chỉ một bộ kết nối cung cấp được mã kho bắt buộc",
      "Supplier dependence to verify before launch",
      "Phụ thuộc nhà cung cấp, cần kiểm trước khi ra mắt",
    ),
    pair(
      "A membership spreadsheet already serves the same job without buying software",
      "Bảng tính hội viên đáp ứng cùng nhu cầu mà không cần mua phần mềm",
      "Existing substitute for the product",
      "Cách làm hiện có thay thế sản phẩm",
    ),
    pair(
      "A consortium controls the volume and can negotiate a reduced fee",
      "Một nhóm hội viên nắm lượng giao dịch lớn và có thể đàm phán giảm phí",
      "Buyer bargaining power",
      "Sức mặc cả của bên mua",
    ),
    pair(
      "The new vendor's test rebuilds the original statement and keys",
      "Bản thử của bên mới dựng lại đúng bảng kê và mã định danh",
      "Verified technical recovery in the test",
      "Đã xác minh khả năng khôi phục kỹ thuật trong lần thử",
    ),
    pair(
      "A test vendor wants a real borrower file beyond the existing consent scope",
      "Bên thử muốn nhận hồ sơ vay thật ngoài phạm vi đã cho phép",
      "Separate authorization needed for the new use",
      "Phải xác nhận quyền riêng cho mục đích mới",
    ),
  ],
  discovery: [
    pair(
      "A forklift dispatcher can describe the last billing mismatch but cannot order software",
      "Điều phối viên xe nâng mô tả được lần lệch hóa đơn gần nhất nhưng không thể mua phần mềm",
      "Operator evidence, not a purchase decision",
      "Bằng chứng từ người thao tác, chưa phải quyết định mua",
    ),
    pair(
      "The cooperative finance manager signs and funds a trial",
      "Quản lý tài chính hợp tác xã ký duyệt và chi tiền thử",
      "Evidence from an economic buyer",
      "Bằng chứng từ người quyết ngân sách",
    ),
    pair(
      "A member logs the actual minutes spent rebuilding an invoice",
      "Một hội viên ghi thời gian thực tế để lập lại hóa đơn",
      "Direct workflow measurement",
      "Đo trực tiếp thao tác",
    ),
    pair(
      "A site signs up after a staff member finishes the task for it",
      "Kho đăng ký sau khi nhân viên làm hộ tác vụ",
      "Assisted behavior, not independent completion",
      "Hành vi có hỗ trợ, chưa phải tự làm được",
    ),
    pair(
      "Only new sites at a vendor event were asked about interest",
      "Chỉ hỏi các kho mới tại sự kiện của nhà cung cấp",
      "Recruitment frame limits generalization",
      "Nguồn tuyển giới hạn phạm vi suy rộng",
    ),
  ],
  canvas: [
    pair(
      "A one-page claim promises fewer billing discrepancies before close of business",
      "Tờ giới thiệu hứa cuối ngày còn ít sai lệch hóa đơn hơn",
      "Customer-facing value proposition",
      "Lời hứa giá trị dành cho khách hàng",
    ),
    pair(
      "Sites repeat a verified close-out without a staff member",
      "Kho tự chốt sổ lần nữa, kết quả đã xác minh",
      "Key measure for recurrence of use",
      "Chỉ số chính về việc dùng lại",
    ),
    pair(
      "A second data source is added only after the single-source test meets the threshold",
      "Chỉ thêm nguồn dữ liệu thứ hai khi phép thử một nguồn đạt ngưỡng",
      "Experiment sequence with an evidence gate",
      "Thứ tự thử nghiệm có điều kiện bằng chứng",
    ),
    pair(
      "Contracts price each licensed storage site per month",
      "Hợp đồng tính phí tháng theo từng kho được cấp quyền dùng",
      "Defined recurring pricing unit",
      "Đơn vị tính phí định kỳ đã xác định",
    ),
    pair(
      "New and experienced sites need different buyers and approval paths",
      "Kho mới và kho lâu năm có người mua và quy trình duyệt khác nhau",
      "Reason to test the segments separately",
      "Lý do thử riêng từng nhóm khách",
    ),
  ],
  economics: [
    pair(
      "A rebate reduces revenue per paying site but not its direct support cost",
      "Chiết khấu làm giảm thu trên mỗi kho trả tiền nhưng phí hỗ trợ trực tiếp không đổi",
      "Lower contribution at the same volume",
      "Mức đóng góp giảm nếu lượng bán không đổi",
    ),
    pair(
      "A warehouse subscription payment clears after month-end",
      "Tiền thuê bao kho về sau ngày cuối tháng",
      "Record cash in the later period",
      "Ghi dòng tiền vào kỳ sau",
    ),
    pair(
      "Every new ledger requires paid manual matching",
      "Mỗi sổ mới phải trả phí đối soát thủ công",
      "A direct variable servicing cost",
      "Chi phí phục vụ trực tiếp biến đổi",
    ),
    pair(
      "The team needs a dedicated support shift after 300 sites",
      "Vượt 300 kho thì nhóm cần mở thêm ca hỗ trợ",
      "Capacity-triggered increase in fixed spending",
      "Chi cố định tăng khi vượt công suất",
    ),
    pair(
      "The same receipts and costs are dated week by week",
      "Các khoản thu và chi được đặt đúng tuần phát sinh tiền",
      "A tool for finding the cash trough",
      "Cách tìm thời điểm số dư tiền thấp nhất",
    ),
  ],
  funding: [
    pair(
      "The lender takes principal and interest on contracted dates",
      "Bên cho vay thu gốc và lãi theo lịch hợp đồng",
      "Dated debt service",
      "Dòng tiền trả nợ theo lịch",
    ),
    pair(
      "Existing holders keep their share counts when a new buyer subscribes",
      "Cổ đông cũ giữ nguyên số cổ phần khi có người mua cổ phần mới",
      "A larger ownership denominator after issuance",
      "Mẫu số sở hữu tăng sau phát hành",
    ),
    pair(
      "Release is allowed only after the field test passes review",
      "Chỉ giải ngân sau khi đợt thử tại kho được nghiệm thu",
      "A condition that delays usable funding",
      "Điều kiện ảnh hưởng thời điểm dùng được vốn",
    ),
    pair(
      "An investor presents a verified receipt for a first installation",
      "Nhà đầu tư đưa chứng từ đã xác minh của lượt cài đặt đầu tiên",
      "Recorded one-time payment evidence",
      "Bằng chứng đã thu một khoản một lần",
    ),
    pair(
      "A special class must approve the sale of the business",
      "Việc bán doanh nghiệp cần một nhóm cổ đông chấp thuận riêng",
      "A distinct consent gate, not the price per share",
      "Một điều kiện chấp thuận riêng, không phải giá cổ phần",
    ),
  ],
  underwriting: [
    pair(
      "A customer asks the team to count a gross order that has not paid",
      "Khách đề nghị tính luôn đơn hàng gộp chưa thu được tiền",
      "Verify ordinary spendable receipts before treating them as capacity",
      "Xác minh tiền vận hành thực thu trước khi tính khả năng trả",
    ),
    pair(
      "A cash-flow test compares available cash with total scheduled service",
      "Phép thử lấy tiền dùng được so với tổng trả nợ theo lịch",
      "Test of repayment capacity",
      "Phép kiểm khả năng trả nợ",
    ),
    pair(
      "A proposed borrower depends on the same buyer as several current borrowers",
      "Khách vay mới phụ thuộc cùng bên mua với nhiều khách đang vay",
      "Check connected exposure, not just separate company IDs",
      "Xét dư nợ liên quan, không chỉ tách theo mã doanh nghiệp",
    ),
    pair(
      "Independent approval is pending after all minimum screens pass",
      "Đã đạt các bước sàng lọc tối thiểu, còn chờ duyệt độc lập",
      "Eligible for review, not approval or payment",
      "Đủ điều kiện để rà, chưa duyệt hay giải ngân",
    ),
    pair(
      "A new dated payment schedule replaces a provisional estimate",
      "Lịch trả mới có ngày thay cho số tạm tính",
      "Log and rerun with verified inputs without rewriting the old decision",
      "Lưu và xét lại theo số đã xác minh, không ghi đè quyết định cũ",
    ),
  ],
  risk: [
    pair(
      "A verified part-payment leaves a balance past the original due date",
      "Đã xác minh trả một phần nhưng vẫn còn tiền sau hạn cũ",
      "Verified arrears remain for the unpaid amount",
      "Phần chưa trả vẫn là tiền quá hạn đã xác minh",
    ),
    pair(
      "A new warehouse loan has not reached the measurement age",
      "Khoản vay kho mới chưa đủ tuổi để đo",
      "Not eligible for the day-30 outcome yet",
      "Chưa tính vào kết quả ngày thứ 30",
    ),
    pair(
      "A debt installment is unchanged but the linked group's share rises",
      "Nghĩa vụ trả nợ không đổi nhưng tỷ trọng nhóm liên quan tăng",
      "Recheck both current exposure components",
      "Kiểm lại cả tử số và mẫu số dư nợ hiện tại",
    ),
    pair(
      "A statement outage delays payment verification",
      "Sự cố bảng kê làm chưa xác minh được khoản trả",
      "Unresolved outcome rather than verified delinquency",
      "Kết quả chưa rõ, không phải chậm trả đã xác minh",
    ),
    pair(
      "An adverse scenario raises both default probability and loss severity",
      "Kịch bản bất lợi làm tăng cả xác suất vỡ nợ lẫn mức mất vốn",
      "Recompute modeled loss under the joint scenario",
      "Tính lại tổn thất mô hình theo kịch bản kết hợp",
    ),
  ],
};

export const finalDiagnose: Partial<Record<FinalSection, readonly Pair[]>> = {
  discovery: [
    pair(
      "Head office did not attend, but staff enthusiasm is presented as agreement to purchase",
      "Trụ sở không tham dự nhưng sự hào hứng của nhân viên được ghi thành đồng ý mua",
      "Check purchasing authority and observe a dated buying decision",
      "Xác minh quyền mua và tìm quyết định mua có ngày",
    ),
    pair(
      "Each site saw a different staff member demonstrate the proposed tool",
      "Mỗi kho xem một nhân viên khác nhau trình diễn công cụ",
      "Control assistance when comparing independently completed tasks",
      "Giữ mức hỗ trợ tương đương khi so lượt tự làm xong",
    ),
    pair(
      "The sample reached only current members of a subsidized program",
      "Mẫu chỉ có hội viên hiện đang được trợ giá",
      "Recruit outside that channel before using the result for the wider market",
      "Tuyển thêm ngoài kênh đó trước khi áp kết quả cho thị trường rộng hơn",
    ),
    pair(
      "The notes list reported delays but no damaged invoices or occurrence dates",
      "Ghi chú nói có chậm nhưng không có hóa đơn bị ảnh hưởng hay ngày xảy ra",
      "Ask for one dated example with records and reconstruct the sequence",
      "Hỏi một ca có ngày và hồ sơ rồi dựng lại diễn biến",
    ),
    pair(
      "The trial treats invited members and enrolled members as one adoption base",
      "Đợt thử gộp người được mời và người đã đăng ký vào một mẫu số sử dụng",
      "Define the stage before selecting its eligible denominator",
      "Xác định đúng bước đang đo rồi mới chọn mẫu số đủ điều kiện",
    ),
  ],
  funding: [
    pair(
      "A larger conditional round is shown as covering a smaller cash deficit before it can clear",
      "Vòng vốn lớn có điều kiện được ghi là bù thiếu tiền dù lúc thiếu vốn chưa thể về",
      "Cover the earlier cutoff from confirmed usable funding",
      "Dùng vốn đã xác nhận để bù ngay ở mốc thiếu sớm",
    ),
    pair(
      "The founder's share sale appears as a larger balance in the company's own bank forecast",
      "Tiền nhà sáng lập bán cổ phần lại làm tăng số dư dự báo của doanh nghiệp",
      "Separate personal proceeds from a primary cash issue",
      "Tách tiền cá nhân nhận khỏi tiền phát hành cổ phần mới",
    ),
    pair(
      "Headlines compare nominal loan cash to equity without later loan outflows",
      "Bảng so chỉ lấy số vay danh nghĩa so với vốn cổ phần, bỏ dòng trả nợ sau đó",
      "Compare net disbursement and all scheduled repayment dates",
      "So tiền thực nhận và mọi ngày trả nợ theo lịch",
    ),
    pair(
      "The offer is deemed unrestricted because money has cleared",
      "Khoản vốn được coi là dùng tùy ý chỉ vì tiền đã về",
      "Check the agreed spending restrictions separately from settlement",
      "Kiểm giới hạn mục đích chi riêng, không gộp với việc đã nhận tiền",
    ),
    pair(
      "Both a preferred payout and all converted ownership proceeds are counted for a non-participating right",
      "Cộng cả ưu tiên và toàn bộ phần nhận nếu chuyển đổi dù quyền ưu tiên không chia thêm",
      "Apply only the more valuable stated alternative in the exit exercise",
      "Trong bài thoái vốn chỉ chọn phương án đã nêu có số tiền cao hơn",
    ),
  ],
  risk: [
    pair(
      "14 of 20 eligible day-30 statuses are known, two late. The pilot requires at least 80% known.",
      "Trong 20 khoản đủ tuổi ngày 30, đã rõ 14 khoản, hai khoản chậm. Yêu cầu có dữ liệu ít nhất 80%.",
      "Pause for data coverage; confirm at least two more statuses and then recalculate lateness.",
      "Dừng vì thiếu dữ liệu; xác minh thêm ít nhất hai khoản rồi tính lại tỷ lệ chậm.",
    ),
    pair(
      "A group stays at 48 of 150 million VND; another group repays 20 million before sign-off. The cap is 35%.",
      "Nhóm liên quan giữ 48 trên 150 triệu đồng; nhóm khác trả 20 triệu trước lúc ký. Trần là 35%.",
      "Use 48/130, which exceeds the live concentration cap.",
      "Dùng 48/130; tỷ trọng hiện tại vượt trần.",
    ),
    pair(
      "One account posts a verified overdue amount before a future-dated change to its schedule.",
      "Một khoản đã xác minh quá hạn trước ngày lịch trả mới có hiệu lực.",
      "Preserve the old cutoff result and the new effective date as separate facts.",
      "Giữ kết quả ở mốc cũ và ngày hiệu lực lịch mới như hai thông tin riêng.",
    ),
    pair(
      "Every current numeric gate passes, but no independent restart authorization has been issued.",
      "Mọi ngưỡng số hiện đạt nhưng chưa có chấp thuận mở lại từ người độc lập.",
      "Continue existing servicing and send the current snapshot for sign-off.",
      "Vẫn phục vụ khách hiện có và gửi bộ số mới để xin chấp thuận.",
    ),
    pair(
      "A scenario models 60 million VND exposure at 5% PD and 40% loss severity; a slide labels the result maximum loss.",
      "Kịch bản có dư nợ 60 triệu đồng, xác suất vỡ nợ 5%, mất vốn 40%; slide gọi kết quả là mất tối đa.",
      "Report 1.2 million VND as simplified scenario expected loss, not a worst-case bound.",
      "Ghi 1,2 triệu đồng là tổn thất kỳ vọng giản lược theo kịch bản, không phải cận xấu nhất.",
    ),
  ],
};
