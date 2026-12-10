import { crowdLesson, t } from "./model";

export const readingGovernanceAccess = crowdLesson({
  key: "design-separate-access-for-review-and-cash-release",
  title: t(
    "Give each reviewer only the access their decision needs",
    "Chỉ cấp quyền đúng với việc từng người cần quyết định",
  ),
  concept: t(
    "Separating duties means different responsibilities, not merely separate login names. Collecting evidence, authorizing a payout, and sending funds are distinct actions. Limit access to the records necessary for each task, set a clear expiry on temporary privileges, and retain an audit trail that does not expose unnecessary personal details.",
    "Tách nhiệm vụ nghĩa là chia trách nhiệm thực sự, không chỉ dùng các tên đăng nhập khác nhau. Thu chứng từ, duyệt khoản chi và thực hiện chuyển tiền là ba việc riêng. Chỉ cấp quyền xem hồ sơ cần cho từng việc, đặt hạn hết quyền tạm thời và lưu dấu kiểm tra mà không làm lộ thông tin cá nhân không cần thiết.",
  ),
  method: t(
    "Foundry needs to process eight synthetic payout requests. A case analyst can confirm that a required document exists, a reviewer can compare the evidence and authorize a specific amount, and a payment operator can execute the approved instruction. A supervisor must approve exceptions; this is a fictional operating design.",
    "Foundry cần xử lý tám đề nghị giả định. Nhân viên hồ sơ xác nhận đã có chứng từ bắt buộc; người duyệt đối chiếu chứng từ và duyệt một số tiền cụ thể; nhân viên thanh toán thực hiện lệnh đã duyệt. Ngoại lệ cần quản lý phê duyệt. Đây là cách tổ chức giả định.",
  ),
  worked: t(
    "| Role | Can do | Cannot do alone |\n| --- | --- | --- |\n| Case analyst | Attach evidence and flag gaps | Approve or send cash |\n| Independent reviewer | Read required evidence and authorize one capped payout | Change destination or send cash |\n| Payment operator | Execute the unchanged approved instruction | Alter amount or destination without new review |\n\nA support representative needs only the case status and callback procedure. They do not need bank paperwork. Audit an attempted change after approval by showing which instruction version was approved, which version was submitted, and whether they match.",
    "| Vai trò | Được làm | Không được tự làm một mình |\n| --- | --- | --- |\n| Nhân viên hồ sơ | Gắn chứng từ và ghi mục thiếu | Duyệt hoặc gửi tiền |\n| Người duyệt độc lập | Xem chứng từ cần thiết và duyệt một khoản có giới hạn | Đổi tài khoản nhận hoặc gửi tiền |\n| Nhân viên thanh toán | Thực hiện đúng lệnh đã duyệt | Sửa số tiền hay tài khoản mà không xét lại |\n\nNhân viên hỗ trợ chỉ cần trạng thái hồ sơ và cách hẹn gọi lại, không cần chứng từ ngân hàng. Muốn kiểm tra thay đổi sau phê duyệt, ghi phiên bản lệnh đã duyệt, phiên bản gửi đi và hai bản có khớp không.",
  ),
  variationTitle: t(
    "Handle temporary coverage without removing the independent check",
    "Bố trí người thay không bỏ bước kiểm tra độc lập",
  ),
  variation: t(
    "If the reviewer is absent, assign another authorized reviewer whose role is separate from evidence collection and payment execution. Record the scope and expiry of cover. If staffing cannot meet the rule, hold the payout rather than let one person attach evidence and approve their own work.",
    "Nếu người duyệt vắng, giao người có thẩm quyền khác độc lập với khâu thu chứng từ và chuyển tiền. Ghi phạm vi và hạn của quyền thay ca. Nếu không đủ người để làm đúng, giữ khoản chuyển thay vì để một người tự gắn chứng từ rồi duyệt công việc của mình.",
  ),
  practice: [
    t(
      "A new operator can view full bank paperwork and change both account and amount on approved requests. Identify two access changes and one audit field that would show whether a changed request was independently reapproved.",
      "Nhân viên thanh toán mới xem được toàn bộ chứng từ ngân hàng và sửa cả tài khoản lẫn số tiền trên đề nghị đã duyệt. Nêu hai quyền nên sửa và một trường nhật ký giúp biết bản sửa đã được duyệt độc lập chưa.",
    ),
    t(
      "Limit document access to what execution needs; remove unilateral changes to amount or destination after approval. Compare the approved instruction version and approver against the execution version.",
      "Giới hạn quyền xem ở thông tin cần để chuyển; bỏ quyền tự đổi số tiền hoặc tài khoản sau duyệt. Đối chiếu phiên bản đã duyệt và người duyệt với phiên bản thực hiện.",
    ),
  ],
  check: [
    t(
      "What best preserves separation when a payout destination changes after approval?",
      "Cách nào giữ đúng nguyên tắc tách nhiệm vụ khi đổi tài khoản sau duyệt?",
    ),
    t(
      "Hold execution and submit the new instruction for independent review.",
      "Dừng chuyển và đưa lệnh mới đi xét độc lập.",
    ),
    t(
      "Let the operator edit and execute under the old approval.",
      "Cho nhân viên sửa rồi chuyển theo phê duyệt cũ.",
    ),
    t(
      "Share the previous reviewer's login so the next step looks approved.",
      "Dùng chung tài khoản người duyệt cũ để bước sau trông như đã được duyệt.",
    ),
  ],
  minutes: 35,
});
