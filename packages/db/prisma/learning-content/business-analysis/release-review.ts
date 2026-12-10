import { both } from "../large-scale-data-analytics/review-builder";
import { t } from "./model";

export const changeReleaseReview = [
  both(
    t(
      "A trained day shift passes a fallback drill. A night shift shares its queue but has not verified its fallback. Choose two actions.",
      "Ca ngày đã tập huấn và diễn tập dự phòng đạt. Ca tối dùng chung hàng đợi nhưng chưa kiểm cách dự phòng. Chọn hai việc.",
    ),
    t(
      "Do not infer night-shift readiness from the day-shift drill.",
      "Không suy từ ca ngày sang mức sẵn sàng của ca tối.",
    ),
    t(
      "Monitor the shared queue if an approved release affects the day shift alone.",
      "Nếu chỉ duyệt cho ca ngày, theo dõi hàng chờ dùng chung.",
    ),
    t(
      "Release on both shifts because staff training occurred.",
      "Mở cả hai ca vì đã có tập huấn.",
    ),
    t(
      "Ignore the night shift because it is outside the first phase.",
      "Bỏ theo dõi ca tối vì không thuộc đợt đầu.",
    ),
  ),
  both(
    t(
      "Of 80 eligible visitors, 60 can access a new route, 24 use it and 18 finish. Choose the use ratio among those with access and the completion ratio among users.",
      "Trong 80 khách đủ điều kiện, 60 tiếp cận được luồng mới, 24 dùng và 18 làm xong. Chọn tỷ lệ dùng trong nhóm tiếp cận và tỷ lệ hoàn tất trong nhóm đã dùng.",
    ),
    t(
      "Use among those with access is 40%.",
      "Tỷ lệ dùng trong nhóm tiếp cận là 40%.",
    ),
    t(
      "Completion among users is 75%.",
      "Tỷ lệ hoàn tất trong nhóm đã dùng là 75%.",
    ),
    t(
      "Use among those with access is 75%.",
      "Tỷ lệ dùng trong nhóm tiếp cận là 75%.",
    ),
    t(
      "Completion among users is 30%.",
      "Tỷ lệ hoàn tất trong nhóm đã dùng là 30%.",
    ),
  ),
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
      "A retry after a lost confirmation leaves one booking but reserves two seats. Choose the verdict and the evidence needed.",
      "Gửi lại sau khi mất xác nhận vẫn chỉ có một lượt đặt nhưng giữ hai chỗ. Chọn kết luận và bằng chứng cần kiểm.",
    ),
    t(
      "Fail: a downstream reservation was duplicated.",
      "Không đạt: khâu sau giữ chỗ trùng.",
    ),
    t(
      "Verify one durable reservation while retaining both attempt records.",
      "Kiểm chỉ có một lượt giữ chỗ và vẫn lưu hai lần thử.",
    ),
    t(
      "Pass because the main booking count is one.",
      "Đạt vì bảng đặt chỗ chính chỉ có một dòng.",
    ),
    t(
      "Erase the first attempt as the correction.",
      "Sửa bằng cách xóa lần thử đầu.",
    ),
  ),
  both(
    t(
      "A pickup sample meets its waiting target, but a user without authority receives a dispatch notice. Choose two elements of a defensible recommendation.",
      "Mẫu nhận đồ đạt mục tiêu thời gian, nhưng người không có quyền lại nhận được tin chuyển đồ. Chọn hai ý cần có khi đề xuất.",
    ),
    t(
      "Keep expansion on hold if that disclosure violates a mandatory safeguard.",
      "Tiếp tục giữ việc mở rộng nếu ca lộ vi phạm điều kiện bắt buộc.",
    ),
    t(
      "Require a negative test that checks the resulting notice history.",
      "Yêu cầu ca bị chặn và kiểm cả lịch sử thông báo phát sinh.",
    ),
    t(
      "Release because mean waiting time passed.",
      "Phát hành vì thời gian chờ trung bình đạt.",
    ),
    t(
      "Test only the visible refusal; ignore sent notices.",
      "Chỉ kiểm lời từ chối trên màn hình, bỏ qua tin đã gửi.",
    ),
  ),
  both(
    t(
      "An application export leaves the paid total blank if the settlement partner cannot be contacted. Choose two data rules.",
      "Tệp của dịch vụ để trống tổng đã chi nếu không liên hệ được đơn vị thanh toán. Chọn hai quy tắc dữ liệu phù hợp.",
    ),
    t(
      "Keep unavailable and confirmed zero as different states.",
      "Giữ trạng thái chưa biết khác với đã xác nhận bằng 0.",
    ),
    t(
      "Record the authoritative settlement source and observation cutoff.",
      "Ghi nguồn thanh toán có thẩm quyền và mốc chốt quan sát.",
    ),
    t(
      "Default missing payments to zero for eligibility decisions.",
      "Tự gán số tiền chưa biết bằng 0 để xét điều kiện.",
    ),
    t(
      "Use the first report found even if it counts planned, not settled, amounts.",
      "Dùng báo cáo tìm thấy đầu tiên dù chỉ là tiền dự kiến.",
    ),
  ),
  both(
    t(
      "For a service fee, one rule covers amounts at most 50; a second covers amounts at least 50. Both prescribe different actions and have no precedence. Select both relevant test conditions.",
      "Với phí dịch vụ, một quy tắc áp khi số tiền không quá 50, quy tắc kia từ 50 trở lên. Hai bên đòi cách xử lý khác nhau và chưa có thứ tự ưu tiên. Chọn hai điều cần kiểm.",
    ),
    t(
      "An amount exactly 50 reveals incompatible overlap.",
      "Số tiền đúng 50 sẽ cho thấy chỗ chồng lấn mâu thuẫn.",
    ),
    t(
      "An unavailable amount needs a documented outcome if permitted by the data model.",
      "Nếu mô hình cho phép thiếu số tiền thì phải ghi cách xử lý ca đó.",
    ),
    t(
      "An amount of 40 matches both threshold rules.",
      "Số tiền 40 khớp cả hai quy tắc ngưỡng.",
    ),
    t(
      "Always let whichever row was edited last take precedence.",
      "Luôn ưu tiên dòng được sửa sau cùng.",
    ),
  ),
  both(
    t(
      "A desk needs 80% of 25 due requests on time. Eighteen are confirmed on time, four late and three unmatched. Select the possible bounds.",
      "Quầy yêu cầu 80% trong 25 hồ sơ đã đến hạn phải đúng hạn. Có 18 xác nhận đúng, bốn trễ, ba chưa ghép được. Chọn hai cận có thể xảy ra.",
    ),
    t(
      "At worst, 18 of 25 are on time.",
      "Trường hợp xấu nhất, 18 trên 25 đúng hạn.",
    ),
    t(
      "At best, 21 of 25 are on time.",
      "Trường hợp tốt nhất, 21 trên 25 đúng hạn.",
    ),
    t(
      "At worst, 18 of 22 are on time.",
      "Trường hợp xấu nhất, 18 trên 22 đúng hạn.",
    ),
    t(
      "At best, 25 of 25 are on time.",
      "Trường hợp tốt nhất, cả 25 đều đúng hạn.",
    ),
  ),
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
