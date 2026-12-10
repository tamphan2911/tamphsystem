import { fintechLesson, t } from "./model";

export const governance = [
  fintechLesson({
    key: "separate-user-permission-from-data-need",
    title: t(
      "Decide which data the pilot actually needs",
      "Xác định dữ liệu thực sự cần cho đợt thử",
    ),
    concept: t(
      "Data minimization starts with a stated purpose and asks which fields, how much history, and whose access are necessary for that purpose. A user's willingness to provide a file does not make every field useful or establish that every later use is appropriate. The required inputs of tomorrow's credit product are not automatically required for today's reconciliation pilot.",
      "Giảm dữ liệu thu thập bắt đầu từ một mục đích rõ ràng: cần trường nào, cần dữ liệu trong bao lâu và ai cần quyền xem để làm việc đó? Khách sẵn lòng gửi cả tệp không có nghĩa mọi cột đều cần thiết hoặc sau này có thể dùng tệp vào bất cứ việc gì. Thông tin có thể cần cho sản phẩm tín dụng sau này chưa chắc cần cho đợt thử đối soát hiện nay.",
    ),
    method: t(
      "Create a field inventory. For each field, cite the step or decision that would fail without it. Drop or replace anything without a demonstrated use. Log who can see source files, how exceptions are reviewed, and when data can be deleted. If a partner will access the file, record the purpose, recipient and storage location for review before sharing it; this is a design exercise, not legal clearance.",
      "Lập danh sách các trường. Với mỗi trường, chỉ ra bước nào không thực hiện được hoặc quyết định nào thiếu căn cứ nếu bỏ trường đó. Bỏ hoặc thay thế dữ liệu chưa chứng minh được tác dụng. Ghi rõ ai được xem tệp gốc, ai xử lý sai lệch và khi nào có thể xóa dữ liệu. Nếu đối tác cần truy cập, ghi mục đích, bên nhận và nơi lưu để rà soát trước khi chia sẻ; bài tập thiết kế này không thay cho thẩm định pháp lý.",
    ),
    worked: t(
      "Sổ Quầy matches a provider payout to a store record using an agreed transaction reference, amount and currency, with the payout date used to check scope. The file also includes payer email and phone. Neither contact field participates in matching, so drop both from the pilot import. If the provider can supply a stable reference that is not the customer's phone number, use that reference instead of carrying the phone number as an identifier.",
      "Sổ Quầy ghép khoản tiền về với dòng trong sổ bán hàng bằng mã giao dịch đã thống nhất, số tiền và loại tiền; dùng ngày chuyển tiền để xác định dòng nào thuộc kỳ đối soát. Tệp còn có email và số điện thoại người trả. Hai trường này không tham gia so khớp nên bỏ khi nhập thử. Nếu nhà cung cấp cấp được mã giao dịch ổn định, hãy dùng mã đó thay vì lấy số điện thoại làm định danh.",
    ),
    variation: t(
      "Retaining a small audit log of matched IDs, counts and error codes can make a decision reproducible without keeping every source export. A later credit model is a separate purpose; it needs its own field justification and review before anyone repurposes reconciliation data.",
      "Có thể lưu nhật ký ngắn gồm mã đã ghép, số dòng và mã lỗi để người khác đối chiếu lại mà không cần giữ mọi tệp nguồn. Chấm tín dụng là mục đích khác; trước khi dùng lại dữ liệu đối soát, phải giải trình từng trường cần dùng và rà soát riêng.",
    ),
    practice: [
      t(
        "The pilot imports transaction reference, currency, amount, payout date and customer home address. Staff propose adding a national identifier to prepare for an unapproved lending feature. Deliver a two-column list of fields you would keep and drop, with a reason for each group and one review step before reusing any records.",
        "Đợt thử nhập mã giao dịch, loại tiền, số tiền, ngày chuyển tiền và địa chỉ nhà của khách. Nhân viên muốn thêm số định danh để chuẩn bị cho tính năng cho vay chưa được duyệt. Lập bảng hai cột ‘giữ’ và ‘bỏ’, nêu lý do từng nhóm và một bước rà soát trước khi dùng lại dữ liệu.",
      ),
      t(
        "Keep reference, currency and amount for matching and the payout date for scoping. Drop home address and do not collect the national identifier: neither supports reconciliation. If lending moves forward, require a separate review of purposes, needed fields, access and retention rather than granting access to the existing archive.",
        "Giữ mã giao dịch, loại tiền và số tiền để so khớp; giữ ngày chuyển tiền để lọc đúng kỳ. Bỏ địa chỉ nhà và không thu số định danh vì cả hai không phục vụ đối soát. Nếu tiếp tục nghiên cứu cho vay, hãy rà riêng mục đích, trường cần dùng, quyền truy cập và thời hạn lưu, thay vì mở ngay kho dữ liệu cũ.",
      ),
    ],
    check: [
      t(
        "A vendor requests every historical payer phone number to design a merchant payout report. What should the product team do first?",
        "Nhà cung cấp xin toàn bộ số điện thoại người trả trong quá khứ để thiết kế báo cáo tiền về cho chủ quầy. Nhóm sản phẩm nên làm gì trước?",
      ),
      t(
        "Identify the reporting steps and whether any cannot work with transaction references alone.",
        "Xác định các bước lập báo cáo và xem có bước nào chỉ dùng mã giao dịch thì không thực hiện được.",
      ),
      t(
        "Send the file because the vendor is working on the report.",
        "Gửi tệp vì nhà cung cấp đang làm báo cáo.",
      ),
      t(
        "Keep all phone numbers indefinitely to make future reporting easier.",
        "Giữ số điện thoại vô thời hạn để sau này dễ lập báo cáo.",
      ),
    ],
    explanation: t(
      "The reporting purpose determines which data are necessary. Establish need and review a smaller dataset before transfer; a partnership does not make an entire history necessary.",
      "Mục đích báo cáo mới quyết định dữ liệu nào cần thiết. Hãy xác định nhu cầu và rà bộ dữ liệu nhỏ hơn trước khi chia sẻ. Việc có đối tác không làm toàn bộ lịch sử trở nên cần thiết.",
    ),
    minutes: 16,
    workshop: true,
  }),
];
