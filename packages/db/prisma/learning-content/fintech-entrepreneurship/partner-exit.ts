import {
  fintechExitReading,
  fintechLesson,
  fintechPractice,
  source,
  sources,
  t,
} from "./model";

export const partnerExit = fintechLesson({
  key: "separate-an-export-from-a-repeatable-partner-exit",
  title: t(
    "Workshop: Decide whether the partner can be replaced",
    "Thực hành: Kiểm xem có thể thay đối tác hay chưa",
  ),
  concept: t(
    "A service dependency has both an operational side and a governance side. Even if a replacement can read the data, the receiving system must preserve balances and necessary links, and the venture must have permission for the hand-off and any continued use. A critical record can block a migration even when most rows look usable. Treat criticality and overall coverage as independent acceptance criteria.",
    "Phụ thuộc đối tác có cả mặt vận hành lẫn quản trị. Dù bên thay thế đọc được dữ liệu, hệ thống mới phải giữ đúng số dư và liên kết cần thiết, còn dự án cần quyền bàn giao và dùng tiếp. Một hồ sơ quan trọng có thể buộc dừng chuyển dù phần lớn dòng dùng được. Xét riêng độ phủ toàn bộ và điều kiện dành cho hồ sơ quan trọng.",
  ),
  method: t(
    "Keep the full export roster before marking success. For this exercise, a row is usable only with a stable identifier, a matching balance and a confirmed link after import. Report each failed test and preserve which failures affect critical rows. Check export scope, allowed recipient, retention, validation cutoff and final approval independently. Do not count a missing verification as a passed test.",
    "Giữ danh sách xuất đầy đủ trước khi chấm đạt. Trong bài, một dòng chỉ dùng được khi có mã ổn định, khớp số dư và xác nhận liên kết sau khi nhập. Ghi từng lỗi và chỉ ra lỗi nào rơi vào hồ sơ quan trọng. Kiểm riêng phạm vi xuất, bên nhận được phép, thời gian lưu, mốc xác minh và duyệt cuối. Không tính thiếu xác nhận là đạt.",
  ),
  worked: t(
    "A practice batch contains ten rows. One routine row imports without a usable reference; one critical row shows the wrong balance. Eight of ten pass. A rule of at least 80% overall and every critical row passing still fails because the critical balance is wrong. The fix must confirm the correct balance at the same cutoff, not just adjust the displayed total.",
    "Lô tập có mười dòng. Một dòng thường nhập được nhưng thiếu mã dùng được; một dòng quan trọng lệch số dư. Tám trên mười đạt. Quy tắc yêu cầu tổng ít nhất 80% và mọi dòng quan trọng đều đạt nên chưa qua vì số dư quan trọng sai. Việc sửa phải xác minh số dư đúng tại cùng mốc chốt, không chỉ chỉnh số tổng trên màn hình.",
  ),
  variation: t(
    "If the provider grants a short read-only extension, the team may answer basic customer inquiries without committing to migration. Record the usable period and allowed purpose. An extension buys time; it is not proof the long-term exit has succeeded.",
    "Nếu bên cũ cho thêm thời gian chỉ đọc, nhóm có thể trả lời câu hỏi cơ bản của khách mà chưa cần chuyển hẳn. Ghi thời hạn và mục đích được phép. Gia hạn chỉ giúp có thêm thời gian, không chứng minh việc chuyển dài hạn đã xong.",
  ),
  practice: [
    t(
      `Open [the synthetic exit rehearsal roster](${fintechPractice}/partner-exit.csv) in a spreadsheet. Each row is one original record. Compute the number and share of usable rows and list the unusable IDs; report the same counts for critical rows. Both acceptance rules must pass: at least 85% of all original records, and every critical row. The current contract permits using the synthetic file for this rehearsal but does not confirm access or retention after a real exit. Recommend a decision and name evidence needed before approving a move. Then model correcting R04 and R06 without altering R09 and say which checks change.`,
      `Mở [danh sách diễn tập rời đối tác](${fintechPractice}/partner-exit.csv) bằng bảng tính. Mỗi dòng là một hồ sơ gốc. Tính số và tỷ lệ dòng dùng được, liệt kê mã chưa dùng được; tính tương tự cho dòng quan trọng. Phải đạt cả hai: ít nhất 85% hồ sơ gốc và mọi dòng quan trọng. Thỏa thuận hiện chỉ cho thử tệp giả, chưa xác nhận quyền truy cập hay lưu hồ sơ sau khi rời thật. Nêu quyết định và bằng chứng cần có trước khi duyệt chuyển. Sau đó giả lập sửa R04 và R06, giữ nguyên R09, rồi nói điều kiện nào thay đổi.`,
    ),
    t(
      "Initially 13/16 = 81.25% are usable. R04 lacks a stable ID and a confirmed link, R06 has a balance mismatch, and R09 lacks a confirmed link. Of six critical records, four pass: R04 and R06 are the failures. Do not proceed. Check stable identifiers, balance dates and a verified mapping; confirm the permitted recipient, post-exit access and retention terms before using real records. If both R04 and R06 are fully repaired, 15/16 = 93.75% and 6/6 critical pass; both technical checks then pass even though R09 remains open. Still require the authorization and transition sign-off.",
      "Ban đầu 13/16 = 81,25% dùng được. R04 thiếu mã ổn định và chưa xác nhận liên kết, R06 lệch số dư, R09 chưa xác nhận liên kết. Trong sáu hồ sơ quan trọng, bốn đạt; R04 và R06 trượt. Chưa chuyển. Kiểm mã ổn định, ngày chốt số dư và cách ghép đã xác minh; làm rõ bên được nhận, quyền truy cập sau khi rời và thời gian được lưu trước khi dùng hồ sơ thật. Nếu sửa đầy đủ R04 và R06 thì 15/16 = 93,75% và 6/6 dòng quan trọng đạt; hai tiêu chí kỹ thuật đều đạt dù R09 còn mở. Vẫn cần xác nhận quyền và người duyệt chuyển.",
    ),
  ],
  reading: source(
    fintechExitReading,
    "BCBS third-party risk principles: exit planning and testing",
    t(
      "Identify one resource and one proof of readiness that a row-count-only exercise would miss.",
      "Chỉ ra một nguồn lực và một bằng chứng sẵn sàng mà chỉ đếm dòng sẽ bỏ sót.",
    ),
  ),
  check: [
    t(
      "Migration passes the row and critical checks using synthetic records. What must still happen before transferring real data?",
      "Chuyển thử đã đạt điều kiện toàn bộ và hồ sơ quan trọng bằng dữ liệu giả. Trước khi chuyển dữ liệu thật còn phải làm gì?",
    ),
    t(
      "Confirm the permitted scope, recipient and approval for the real transfer.",
      "Xác nhận phạm vi, bên nhận và phê duyệt cho lần chuyển thật.",
    ),
    t(
      "Nothing, because synthetic records confer transfer permission.",
      "Không cần gì vì dùng dữ liệu giả đã cấp quyền chuyển.",
    ),
    t(
      "Copy all retained files immediately to preserve completeness.",
      "Sao chép ngay mọi tệp đang lưu để bảo đảm đủ.",
    ),
  ],
  explanation: t(
    "The test establishes technical behavior in a defined scenario. Authority for actual records is a separate gate.",
    "Đợt thử xác minh khả năng kỹ thuật trong một tình huống. Quyền chuyển hồ sơ thật là điều kiện riêng.",
  ),
  minutes: 29,
  workshop: true,
});
