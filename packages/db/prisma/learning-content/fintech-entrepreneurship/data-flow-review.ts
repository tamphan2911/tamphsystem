import { fintechLesson, source, t } from "./model";

export const dataFlowReview = fintechLesson({
  key: "trace-a-new-recipient-before-relying-on-existing-approval",
  title: t(
    "Review what changes when a partner adds a processor",
    "Rà điều gì đổi khi đối tác thêm bên xử lý dữ liệu",
  ),
  concept: t(
    "A data-flow map records who sends which records to whom, for which purpose, under what access and retention conditions. An onward transfer is a later disclosure by a recipient to another party. An unchanged interface or unchanged commercial partner does not mean the flow is unchanged. Trace technical access and contractual scope separately.",
    "Sơ đồ luồng dữ liệu ghi ai gửi hồ sơ nào cho ai, với mục đích gì, điều kiện truy cập và lưu giữ ra sao. Chuyển tiếp là khi bên đã nhận cung cấp hồ sơ cho bên khác. Giao diện và đối tác đứng tên không đổi chưa có nghĩa luồng dữ liệu giữ nguyên. Kiểm riêng quyền truy cập kỹ thuật và phạm vi thỏa thuận.",
  ),
  method: t(
    "Compare old and proposed maps for each dataset. List purpose, sender, direct and onward recipients, where records sit or are accessed, identifiers needed, retention and who approves the change. Mark what is known and what needs verification. A vendor presentation or synthetic test can support the scoping conversation; neither authorizes a live transfer.",
    "So sơ đồ cũ và mới theo từng bộ hồ sơ. Ghi mục đích, bên gửi, bên nhận trực tiếp và nhận tiếp, nơi lưu hoặc nơi truy cập, mã cần dùng, thời gian lưu và người duyệt thay đổi. Đánh dấu điều đã rõ và điều cần kiểm. Phần giới thiệu của đối tác hay thử bằng tệp giả giúp xác định phạm vi, nhưng không cấp quyền chuyển thật.",
  ),
  worked: t(
    "A reconciliation partner proposes giving a separate support vendor in another jurisdiction read access to troubleshoot transaction records. The shop's product looks the same, but a recipient and access location are added. First ask whether fake records or a limited summary are enough. If real records remain necessary, document the new recipient, allowed uses and duration before an authorized reviewer decides whether to enable it.",
    "Đối tác đối soát đề nghị cho một đơn vị hỗ trợ ở khu vực pháp lý khác quyền đọc hồ sơ để xử lý lỗi. Sản phẩm chủ quầy nhìn thấy không đổi nhưng có bên nhận và nơi truy cập mới. Trước hết hỏi dùng hồ sơ giả hoặc bản tóm tắt giới hạn có đủ không. Nếu vẫn cần hồ sơ thật, ghi rõ bên nhận, mục đích được phép và thời hạn trước khi chuyển người có quyền quyết định.",
  ),
  variation: t(
    "A count can replace a full customer export in some support cases, but a very small group can still be identifying. Check whether less detail can answer the question and who will see it. Also check backups if a vendor may keep them longer than the primary store.",
    "Một số đếm có thể thay tệp khách đầy đủ trong vài ca hỗ trợ, nhưng nhóm quá nhỏ vẫn có thể làm lộ một người. Kiểm có thể bỏ chi tiết mà vẫn trả lời được không và ai sẽ xem. Kiểm cả bản sao nếu đối tác giữ chúng lâu hơn kho chính.",
  ),
  practice: [
    t(
      "A refund pilot sends payment ID, timestamp and amount to a named provider. A proposed support service would receive a copy with payer email and retain it for six months. The original agreement names only the first provider. Record three changes, identify one field unnecessary for matching in this case, and say what must be verified before real access.",
      "Đợt thử hoàn tiền gửi mã, giờ và số tiền cho một nhà cung cấp có tên trong thỏa thuận. Dịch vụ hỗ trợ mới sẽ nhận bản sao kèm email người trả và giữ sáu tháng. Thỏa thuận đầu chỉ ghi nhà cung cấp thứ nhất. Ghi ba thay đổi, nêu một trường không cần để ghép trong trường hợp này và chỉ ra điều cần xác minh trước khi mở quyền thật.",
    ),
    t(
      "Record the new recipient and access path, the additional email and the six-month retention. Remove email unless a documented need exists; matching in the exercise can use the existing payment reference. Verify authorized recipient and purpose, retention and deletion conditions, who can approve and which record proves it. Use synthetic evidence or do not expand if those checks remain unresolved.",
      "Ghi bên nhận và đường truy cập mới, trường email thêm vào và thời hạn giữ sáu tháng. Bỏ email nếu chưa chứng minh cần; bài này có thể ghép bằng mã thanh toán sẵn có. Kiểm bên nhận và mục đích được phép, điều kiện lưu và xóa, ai được duyệt và văn bản nào xác nhận. Chưa rõ thì dùng hồ sơ giả hoặc không mở rộng.",
    ),
  ],
  reading: source(
    "https://legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0188",
    "OECD Privacy Guidelines: purpose, use limitation and accountability",
    t(
      "Use the principles to describe what needs review. Verify applicable rules separately in a live situation.",
      "Dựa vào nguyên tắc để nêu điều cần rà. Khi dùng thật, kiểm riêng quy định áp dụng.",
    ),
  ),
  check: [
    t(
      "The signed service is unchanged, but a new company will be able to see real records. What cannot be skipped?",
      "Dịch vụ đã ký không đổi, nhưng công ty mới sẽ xem được hồ sơ thật. Không được bỏ bước nào?",
    ),
    t(
      "Verify the new recipient, scope and authorization before enabling access.",
      "Xác minh bên nhận mới, phạm vi và quyền cho phép trước khi mở truy cập.",
    ),
    t(
      "Assume the first provider's approval extends automatically to the new company.",
      "Coi phê duyệt bên cũ tự áp dụng cho công ty mới.",
    ),
    t(
      "Give every recipient the full set to keep the copies consistent.",
      "Cho mọi bên nhận cả bộ để các bản sao giống nhau.",
    ),
  ],
  explanation: t(
    "A change of recipient changes the flow even when the business purpose is the same. Verify what the new party can access and how it can use the records.",
    "Đổi bên nhận làm thay đổi luồng dù mục đích kinh doanh không đổi. Phải kiểm bên mới được xem gì và dùng thế nào.",
  ),
  minutes: 23,
});
