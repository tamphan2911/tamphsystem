import { baLesson, baPractice, chapter, t } from "./model";

export const planningWorkshop = [
  baLesson({
    key: "secure-and-version-planning-evidence",
    title: t(
      "Plan how evidence will be stored, accessed and reviewed",
      "Lập cách lưu bằng chứng, cấp quyền xem và duyệt",
    ),
    minutes: 23,
    concept: t(
      "An information management plan governs where analysis artifacts live, who can read or modify them, the identifying version, and what may be retained or shared. The evidence itself and a summary of findings often need different access because direct records can identify people. A decision log should remain understandable without copying restricted data into it.",
      "Kế hoạch quản lý thông tin ghi tài liệu phân tích lưu ở đâu, ai được xem hay sửa, phiên bản nào là bản chính và được giữ hay chia sẻ những gì. Bằng chứng gốc và bản tóm tắt thường cần quyền khác nhau vì dữ liệu gốc có thể nhận diện người. Sổ quyết định vẫn phải đọc hiểu được mà không chép dữ liệu hạn chế vào đó.",
    ),
    method: t(
      "Define stable artifact IDs, owners and document states. Assign access at each level, log allowed uses, keep a pointer to supporting evidence and record the approval version. Check that recipients get reviewed materials before their decision deadline. Revisit access when roles change.",
      "Đặt mã tài liệu ổn định, người phụ trách và trạng thái bản thảo, đã xem, đã duyệt. Phân quyền theo từng loại, ghi mục đích được dùng, giữ tham chiếu tới bằng chứng và ghi phiên bản được duyệt. Kiểm người quyết định nhận đúng tài liệu trước hạn. Xem lại quyền khi người phụ trách thay đổi.",
    ),
    reading: chapter(
      11,
      "Documentation styles",
      t(
        "Choose a format that can carry the source key, review status, and version.",
        "Chọn dạng ghi được mã nguồn, trạng thái xem xét và phiên bản.",
      ),
      [
        30,
        "Plan Business Analysis Information Management",
        t(
          "Distinguish availability to reviewers from access to raw evidence.",
          "Phân biệt người xem được bản tổng hợp với người được truy dữ liệu gốc.",
        ),
      ],
    ),
    worked: t(
      "Use `OBS-04` for an anonymized observation summary, with a narrow link from the restricted folder to the underlying extracts. The process map mentions only the summary ID and relevant event times. Finance sees `MAP-02 v1.2`, not the staff notes. When `v1.3` changes routing, record which reviewers must recheck it; do not replace `v1.2` under the same filename.",
      "Dùng `OBS-04` cho bản tóm tắt quan sát đã bỏ nhận dạng, có tham chiếu đến tệp gốc trong thư mục phân quyền. Sơ đồ chỉ nêu mã tóm tắt và mốc giờ cần thiết. Tài chính xem `MAP-02 v1.2`, không xem ghi chép riêng của nhân viên. Nếu `v1.3` đổi luồng, ghi ai phải xem lại; không ghi đè `v1.2` dưới cùng tên tệp.",
    ),
    variation: t(
      "If the person who owns an evidence folder leaves, arrange access handover to an authorized replacement. Sending all extracts to a general mailing list is not a substitute for continuity.",
      "Nếu người quản lý thư mục rời nhóm, bàn giao quyền cho người thay được phép. Gửi mọi tệp gốc vào danh sách email chung không phải cách giữ công việc liên tục.",
    ),
    practice: [
      t(
        "A reviewer needs to verify which of two draft requirements was approved, but cannot see private interview notes. Specify the two records to send and what not to send.",
        "Người xem cần biết một trong hai bản yêu cầu đã được duyệt, nhưng không có quyền đọc ghi chép phỏng vấn riêng. Nêu hai thứ gửi và thứ không gửi.",
      ),
      t(
        "Share the approved requirement version and the decision record showing approver and referenced evidence keys. Do not send the raw notes; use a permitted summary if evidence must be revisited.",
        "Gửi bản yêu cầu được duyệt và dòng quyết định có người duyệt, mã bằng chứng. Không gửi ghi chép gốc; dùng bản tổng hợp được phép nếu cần xem lại bằng chứng.",
      ),
    ],
    check: [
      t(
        "Which record should a reviewer cite when approving a requirement?",
        "Khi duyệt yêu cầu, người xem nên viện bản nào?",
      ),
      t(
        "The stable requirement identifier and the exact reviewed version.",
        "Mã yêu cầu ổn định và đúng phiên bản đã xem.",
      ),
      t(
        "Whichever draft happens to appear first in search.",
        "Bản nháp nào tìm thấy trước cũng được.",
      ),
      t(
        "A folder name with no document or version.",
        "Tên thư mục, không có tệp hay phiên bản.",
      ),
    ],
  }),
  baLesson({
    key: "rehearse-the-requirements-work-plan",
    title: t(
      "Replan a short assessment when evidence and approval dates move",
      "Xếp lại kế hoạch khi mốc thu bằng chứng và duyệt thay đổi",
    ),
    minutes: 37,
    workshop: true,
    concept: t(
      "A planning rehearsal checks whether the proposed work fits both role capacity and dependency order. Work estimates do not identify the approval date on their own. Use a single critical assumption set and record what can continue while a decision is waiting.",
      "Diễn tập kế hoạch kiểm xem các việc có vừa công của từng vai trò và đúng thứ tự phụ thuộc không. Tổng giờ công riêng nó không cho biết ngày chốt. Dùng chung các giả định chính và ghi việc có thể làm tiếp khi đang chờ quyết định.",
    ),
    method: t(
      "Open [the synthetic work-plan table](" +
        baPractice +
        "/planning-work-plan.csv) in a spreadsheet. Codes in `prerequisites` are separated by semicolons. The hours columns measure effort by role; `ready_day` is the earliest evidence or availability date on a six-working-day calendar. Many short tasks can finish on the same day if prerequisite order and role capacity allow. Finance only signs on days 3 and 6; on day 3 the slot is before G's expected evidence. Treat notes in `window` as constraints, not descriptive labels.",
      "Mở [bảng kế hoạch giả định](" +
        baPractice +
        "/planning-work-plan.csv) bằng bảng tính. Cột `prerequisites` ngăn mã việc bằng dấu chấm phẩy. Các cột giờ đo công theo vai trò; `ready_day` là ngày sớm nhất có bằng chứng hoặc người làm, trong lịch sáu ngày làm việc. Nhiều việc ngắn có thể xong cùng ngày nếu đúng thứ tự và đủ công. Tài chính chỉ ký ngày 3 và 6; buổi ngày 3 diễn ra trước lúc có bằng chứng G. Coi ghi chú ở `window` là ràng buộc, không chỉ là nhãn.",
    ),
    worked: t(
      "Core approval is H; A–E and G support it. Their analyst hours are 2 + 4 + 3 + 2 + 4 + 2 = 17 and reviewer hours 1 + 2 + 1 = 4 (including H). G opens on day 4, so H cannot use day 3 even though day 6 needs only one reviewer hour. F is a separate prototype; it can move before H when E is available and must not be added as a prerequisite. Including F gives 20 analyst hours and five reviewer hours for the whole listed plan.",
      "H là việc chốt chính; A–E và G phục vụ H. Công phân tích là 2 + 4 + 3 + 2 + 4 + 2 = 17 giờ; công người xem là 1 + 2 + 1 = 4 giờ (gồm H). G từ ngày 4 nên H không thể dùng lịch ngày 3 dù bản thân H chỉ mất một giờ xem vào ngày 6. F là thử mẫu riêng; có thể làm trước H khi E xong và không được biến F thành điều kiện của H. Tính cả F thì toàn bộ bảng có 20 giờ phân tích và năm giờ xem.",
    ),
    variation: t(
      "If G becomes ready on day 3 after the Finance slot, approval stays on day 6. Rescheduling the slot requires confirming an authorized reviewer and that they can read the completed evidence beforehand.",
      "Nếu ngày 3 mới có G sau giờ tài chính duyệt, vẫn phải chờ ngày 6. Dời giờ duyệt cần xác nhận người có quyền và bảo đảm họ đủ thời gian đọc bằng chứng đã hoàn tất.",
    ),
    practice: [
      t(
        "Assume F is explicitly removed from scope. On day 2 one interview fails and adds two analyst hours before G. State revised analyst effort, reviewer effort and earliest approval if G still finishes day 4.",
        "Giả sử đã chốt bỏ F khỏi phạm vi. Ngày 2 hỏng một buổi phỏng vấn nên cần thêm hai giờ phân tích trước G. Tính lại công theo hai vai trò và ngày duyệt sớm nhất nếu G vẫn xong ngày 4.",
      ),
      t(
        "With F removed, 17 + 2 = 19 analyst hours and 4 reviewer hours. Day 6 remains first eligible. Update the interview contingency and inform the approval owner rather than using the old estimate.",
        "Bỏ F thì công phân tích 17 + 2 = 19 giờ, công người xem 4 giờ. Ngày 6 vẫn là sớm nhất. Cập nhật dự phòng phỏng vấn và báo người chốt, không giữ số ước cũ.",
      ),
    ],
    check: [
      t(
        "Which change could actually recover the day-3 sign-off?",
        "Thay đổi nào mới có khả năng kịp duyệt ngày 3?",
      ),
      t(
        "G becomes reviewable before the day-3 slot and the authorised approver confirms it.",
        "G đủ để xem trước lịch ngày 3 và người có quyền xác nhận kịp xem.",
      ),
      t(
        "F is moved one day earlier but G is unchanged.",
        "Dời F sớm một ngày còn G không đổi.",
      ),
      t(
        "Report a lower estimated effort without moving the required evidence.",
        "Báo ít giờ công hơn mà không dời bằng chứng cần thiết.",
      ),
    ],
  }),
];
