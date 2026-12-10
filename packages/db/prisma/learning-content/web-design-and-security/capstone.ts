import { webDesignCapstoneId } from "../../../../../apps/web/sites/learn/lib/projectRules";

export const webDesignCapstone = {
  id: webDesignCapstoneId,
  title: "Capstone: Verify a directory update and hand off the release",
  titleVi: "Bài tổng hợp: kiểm cập nhật danh mục và bàn giao phát hành",
  type: "PROJECT" as const,
  estimatedMinutes: 90,
  content: `## Release request

The fictional campus adds a quiet study service in room C4, open from 10:00 up to but not including 14:00 on weekdays. Its service ID is quiet-study; the Vietnamese name is Phòng học yên tĩnh. Work only with local copies and the synthetic files already assigned in the workshops. The approval to run this exercise is not permission to deploy or use real records.

## Build and verify

1. Extend the bilingual behavior directory. Add one properly scoped table row and one selectable option, and add the service to the shared hours module. Keep the HTML fallback readable and preserve keyboard focus at 320 and 960 CSS pixels. In Node and through the form, check 09:00, 10:00 and 14:00. Name which layer each check covers.
2. Add a matching notice in JSON and XML: “Quiet study: use the east stairs” and “Phòng học yên tĩnh: đi cầu thang phía đông”, room C4. Compare ordered output in each language. Record a valid empty response and one local missing-file response, then verify retry after restoring the file. Record what visitors can still read when scripts are disabled.
3. In separate copies of the restore lab files, add the approved quiet-study record to the approval and snapshot. Give the approved snapshot the fictional revision approved-016; match the approval reference. Make a candidate with the approved revision and all three services but the wrong room C5 for quiet-study. Run the existing checker against it; restore the approved copy separately and run again. Preserve originals.

## Handoff and submission

Distinguish the wrong room and the denied edit in the supplied log. Include a role table separating viewer, editor and publisher, a short component inventory, and who owns the release decision. Report observed changes and what the evidence cannot establish. Do not claim that a passing local run authorizes publication.

Submit two PDFs: a release handoff and a separate code and verification appendix. Include complete changed HTML, modules and data as selectable text with file names, plus exact commands, actual results and an explanation of each failed and repaired condition. Do not include secrets, personal records or credentials. The instructor grades semantic/responsive behavior, runnable code and data, failure/fallback evidence, restoration, and the defensive handoff (two points each).`,
  contentVi: `## Yêu cầu phát hành

Trường giả lập bổ sung Phòng học yên tĩnh, phòng C4, mở từ 10:00 và không tính đúng giờ đóng 14:00 vào ngày thường. Mã dịch vụ là quiet-study, tên tiếng Anh là Quiet study. Chỉ làm trên bản cục bộ với tệp giả lập đã giao. Quyền làm bài không phải quyền triển khai hay dùng hồ sơ thật.

## Xây dựng và kiểm tra

1. Mở rộng danh mục song ngữ có hành vi JavaScript. Thêm một hàng có tiêu đề hàng đúng phạm vi, một lựa chọn trong biểu mẫu và bản ghi trong mô-đun giờ dùng chung. Giữ HTML dự phòng đọc được và kiểm tiêu điểm bàn phím tại 320 và 960 pixel CSS. Thử 09:00, 10:00 và 14:00 trong Node lẫn qua biểu mẫu. Nêu mỗi phép kiểm thuộc phần nào.
2. Thêm thông báo tương đương trong JSON và XML: “Quiet study: use the east stairs” và “Phòng học yên tĩnh: đi cầu thang phía đông”, phòng C4. So nội dung và thứ tự ở từng ngôn ngữ. Ghi một phản hồi rỗng hợp lệ và một lần thiếu tệp trên máy, sau đó khôi phục tệp và kiểm thử lại. Ghi người xem vẫn đọc được gì khi tắt JavaScript.
3. Sao chép riêng các tệp của bài phục hồi. Thêm quiet-study đã duyệt vào hồ sơ duyệt và bản sao lưu. Đặt phiên bản giả lập approved-016 cho bản sao lưu và đổi mã tham chiếu tương ứng trong hồ sơ duyệt. Tạo bản dự kiến đúng phiên bản và đủ ba dịch vụ nhưng ghi sai phòng C5 cho quiet-study. Chạy công cụ kiểm trên bản dự kiến; sau đó khôi phục từ bản đã duyệt sang tệp khác rồi chạy lại. Giữ nguyên tệp gốc.

## Bàn giao và nộp bài

Phân biệt phòng sai với lần sửa bị từ chối trong nhật ký đã cho. Thêm bảng quyền tách người đọc, người biên tập và người phát hành; danh mục thành phần ngắn; người chịu trách nhiệm quyết định. Nêu thay đổi đã thấy và điều bằng chứng chưa xác nhận. Không nhận định kiểm đạt trên máy là đã được phép công bố.

Nộp hai PDF: bản bàn giao phát hành và phụ lục mã cùng kết quả kiểm. Cung cấp đầy đủ HTML, mô-đun và dữ liệu đã sửa dưới dạng chữ có thể chọn, kèm tên tệp, lệnh thực tế, kết quả và giải thích điều kiện lỗi rồi sửa. Không đưa bí mật, dữ liệu cá nhân hay thông tin đăng nhập. Giảng viên chấm cấu trúc và bố cục đáp ứng, mã chạy được, bằng chứng lỗi và dự phòng, phục hồi và bàn giao phòng thủ (mỗi mục hai điểm).`,
};
