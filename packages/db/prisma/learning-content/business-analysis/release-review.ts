import { both } from "../large-scale-data-analytics/review-builder";
import { t } from "./model";

export const changeReleaseReview = [
  both(
    t(
      "An approved exception applies to the repair desk from 10:00 until, but not including, 14:00. The system remains unavailable past 14:00. Choose the correct treatment for a case at 14:00 and the next action.",
      "Ngoại lệ tại quầy sửa chữa có hiệu lực từ 10:00 đến trước 14:00. Qua 14:00 hệ thống vẫn chưa chạy lại. Chọn cách xử lý hồ sơ đúng 14:00 và bước tiếp theo.",
    ),
    t(
      "The case is outside the existing exception.",
      "Hồ sơ nằm ngoài thời hạn ngoại lệ hiện có.",
    ),
    t(
      "Use the approved hold route and ask the authority to record any extension.",
      "Dùng luồng tạm giữ đã chốt và xin người có quyền ghi quyết định nếu cần gia hạn.",
    ),
    t(
      "The exception lasts as long as somebody still needs it.",
      "Ngoại lệ còn hiệu lực chừng nào vẫn có người cần.",
    ),
    t(
      "Extend it by changing a date in the working spreadsheet.",
      "Kéo dài bằng cách sửa ngày trong bảng làm việc.",
    ),
  ),
  both(
    t(
      "A visitor service requires both operating approval and authorization to use live records. Operations approves, but the information owner permits only fictional records. Pick two correct statements.",
      "Dịch vụ khách tham quan cần cả duyệt vận hành lẫn quyền dùng hồ sơ thật. Vận hành đã duyệt, nhưng người phụ trách dữ liệu chỉ cho dùng hồ sơ giả lập. Chọn hai nhận định đúng.",
    ),
    t(
      "Fictional-data work may continue within the recorded scope.",
      "Có thể tiếp tục với dữ liệu giả lập trong phạm vi đã ghi.",
    ),
    t(
      "Using live records is not authorized by the operations decision alone.",
      "Quyết định vận hành riêng không cho phép dùng hồ sơ thật.",
    ),
    t(
      "Operations can automatically sign for the information owner.",
      "Vận hành tự động được ký thay người phụ trách dữ liệu.",
    ),
    t(
      "A majority vote replaces either missing permission.",
      "Biểu quyết đa số thay được quyền còn thiếu.",
    ),
  ),
  both(
    t(
      "Both branches were approved for a new cutoff. The online flow uses it; the mailed notice shows the old one. Pick two defensible actions.",
      "Hai kênh đã được duyệt dùng hạn mới. Luồng trực tuyến dùng đúng, nhưng thư gửi vẫn in hạn cũ. Chọn hai việc có căn cứ.",
    ),
    t(
      "Keep the change open as partially implemented.",
      "Giữ thay đổi ở trạng thái đã triển khai một phần.",
    ),
    t(
      "Retest the issued mail after correction before closing.",
      "Sửa rồi kiểm lại thông báo gửi thư trước khi đóng.",
    ),
    t(
      "Close it because the code deployed successfully.",
      "Đóng vì phần mềm đã triển khai thành công.",
    ),
    t(
      "Remove mail from scope without a decision.",
      "Tự loại thư khỏi phạm vi mà không xin quyết định.",
    ),
  ),
  both(
    t(
      "A new version handles fresh requests only; one case has no trustworthy intake time and another already has a final decision. Choose both dispositions.",
      "Bản mới chỉ áp cho hồ sơ mới. Một hồ sơ thiếu giờ nhận đáng tin, một hồ sơ khác đã có quyết định cuối. Chọn hai cách xử lý.",
    ),
    t(
      "Use the agreed reconciliation path for the missing time.",
      "Dùng cách đối chiếu đã chốt cho hồ sơ thiếu giờ.",
    ),
    t(
      "Preserve the final historical decision unless explicitly reversed by its owner.",
      "Giữ quyết định cuối trong lịch sử, trừ khi đúng người có quyền ra quyết định đảo.",
    ),
    t(
      "Assign both cases to the newest version automatically.",
      "Tự gán cả hai vào bản mới nhất.",
    ),
    t(
      "Use the latest edit time as proof of receipt.",
      "Coi giờ sửa cuối là bằng chứng giờ nhận.",
    ),
  ),
];

export const validationReleaseReview = [
  both(
    t(
      "A cancellation code is changed and is reused by accounting and the notification template. Choose one confirmation and one regression check.",
      "Mã hủy thay đổi, được dùng chung trong kế toán và mẫu thông báo. Chọn một ca xác nhận và một ca hồi quy.",
    ),
    t(
      "For a canceled booking, verify the updated code is stored.",
      "Với lượt đặt bị hủy, kiểm đã lưu đúng mã mới.",
    ),
    t(
      "Verify an older cancellation still appears with its intended meaning in the report.",
      "Kiểm lượt hủy cũ vẫn được hiểu đúng trong báo cáo.",
    ),
    t("Read only the new label and stop.", "Chỉ đọc nhãn mới rồi dừng."),
    t(
      "Clear the earlier records so the test cannot see them.",
      "Xóa bản ghi cũ để ca kiểm không nhìn thấy.",
    ),
  ),
  both(
    t(
      "A move produces identical row counts and totals. One ID is absent and one repeats with the same amount. Select two responses.",
      "Chuyển dữ liệu xong vẫn đủ số dòng và tổng tiền. Một mã biến mất, một mã lặp với cùng số tiền. Chọn hai cách xử lý.",
    ),
    t(
      "Report the unmatched and duplicate keys separately.",
      "Báo riêng mã không ghép được và mã bị trùng.",
    ),
    t(
      "Do not sign off until the affected relationships are reconciled.",
      "Chưa ký nghiệm thu đến khi đối chiếu đúng các liên kết bị ảnh hưởng.",
    ),
    t("Sign off because financial sums match.", "Ký vì tổng tiền khớp."),
    t(
      "Replace the missing ID with the most recent duplicate.",
      "Thay mã thiếu bằng dòng trùng mới nhất.",
    ),
  ),
  both(
    t(
      "Ten tests are planned: six pass, two valid runs fail, and two cannot start. Select valid execution coverage and pass rate among valid runs.",
      "Dự kiến mười ca: sáu đạt, hai ca chạy hợp lệ bị trượt, hai ca chưa chạy được. Chọn độ bao phủ chạy hợp lệ và tỷ lệ đạt trong số đã chạy hợp lệ.",
    ),
    t("Execution coverage is 8/10.", "Có kết quả hợp lệ 8/10."),
    t(
      "Pass rate among valid executions is 6/8.",
      "Tỷ lệ đạt trong số chạy hợp lệ là 6/8.",
    ),
    t("Execution coverage is 10/10.", "Có kết quả hợp lệ 10/10."),
    t(
      "Pass rate among valid executions is 8/10.",
      "Tỷ lệ đạt trong số chạy hợp lệ là 8/10.",
    ),
  ),
];
