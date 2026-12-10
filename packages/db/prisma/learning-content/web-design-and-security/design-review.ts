import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p, webCourseId } from "./model";

type Scenario = readonly [
  observation: Text,
  supported: Text,
  next: Text,
  distractor: Text,
];
const scenarios: readonly Scenario[] = [
  [
    p(
      "Students tap through two unrelated pages before finding hours.",
      "Sinh viên phải mở hai trang không liên quan mới thấy giờ.",
    ),
    p(
      "The student task is finding hours, not browsing every service.",
      "Việc sinh viên cần làm là tìm giờ, không phải xem hết các dịch vụ.",
    ),
    p(
      "Specify an observable way to get the current hours from the directory.",
      "Nêu cách kiểm được để tìm giờ hiện hành từ danh mục.",
    ),
    p(
      "The requirement must name the color of every heading.",
      "Yêu cầu phải nêu màu của mọi tiêu đề.",
    ),
  ],
  [
    p(
      "The coordinator asks for 'easy navigation'.",
      "Điều phối viên yêu cầu ‘điều hướng dễ’.",
    ),
    p(
      "The phrase does not identify a task or success condition.",
      "Cụm từ chưa nêu việc cần làm và điều kiện đạt.",
    ),
    p(
      "Write a starting page, keyboard action, and expected destination.",
      "Ghi trang đầu, thao tác bàn phím và đích mong đợi.",
    ),
    p(
      "Leave the phrase unchanged because it is already measurable.",
      "Giữ nguyên vì cụm từ đã đo được.",
    ),
  ],
  [
    p(
      "A candidate contains two conflicting copies of the hours.",
      "Bản dự kiến có hai nơi ghi giờ khác nhau.",
    ),
    p(
      "A repeated value has no verified single source in this build.",
      "Bản dựng chưa đối chiếu giá trị lặp với một nguồn làm căn cứ.",
    ),
    p(
      "Check the approved hours notice and assign an update owner.",
      "Đối chiếu thông báo giờ đã duyệt và giao người phụ trách cập nhật.",
    ),
    p(
      "Treat the later alphabetical filename as authoritative.",
      "Coi tệp đứng sau theo thứ tự chữ cái là nguồn chính thức.",
    ),
  ],
  [
    p(
      "The file was edited Monday and the published schedule starts Thursday.",
      "Tệp sửa thứ Hai, lịch công bố bắt đầu thứ Năm.",
    ),
    p(
      "Modification time and effective date differ.",
      "Ngày sửa tệp khác ngày hiệu lực.",
    ),
    p(
      "Label Thursday as the start of the new schedule.",
      "Ghi rõ thứ Năm là ngày lịch mới có hiệu lực.",
    ),
    p(
      "Tell users the schedule began on Monday.",
      "Báo lịch bắt đầu từ thứ Hai.",
    ),
  ],
  [
    p(
      "The directory searches an already loaded list of rooms.",
      "Danh mục tìm trong danh sách phòng đã tải.",
    ),
    p(
      "The search can be handled in the browser.",
      "Có thể tìm ngay trong trình duyệt.",
    ),
    p(
      "Check filtered results without assuming any shared update.",
      "Kiểm kết quả lọc mà không mặc định dữ liệu dùng chung đã đổi.",
    ),
    p(
      "Require every search to save a new public schedule.",
      "Yêu cầu mọi lần tìm đều lưu lịch công khai mới.",
    ),
  ],
  [
    p(
      "A revised schedule must appear for everybody after approval.",
      "Lịch sửa phải hiện cho mọi người sau khi được duyệt.",
    ),
    p(
      "The change must persist independently of a visitor's browser.",
      "Thay đổi phải lưu được, không lệ thuộc trình duyệt của một khách.",
    ),
    p(
      "Define the responsible write operation and where the approved record is stored.",
      "Xác định nơi xử lý việc ghi và nơi lưu lịch đã duyệt.",
    ),
    p(
      "Store the approval only in the current visitor's presentation.",
      "Chỉ giữ kết quả duyệt trong phần hiển thị của khách hiện tại.",
    ),
  ],
  [
    p(
      "A staff member can draft a new value but is not assigned publication rights.",
      "Nhân viên được soạn giá trị mới nhưng không có quyền công bố.",
    ),
    p(
      "Preparing a change and publishing it are separate permissions.",
      "Soạn thay đổi và công bố là hai quyền khác nhau.",
    ),
    p(
      "Record an expected draft action and an expected non-publication outcome.",
      "Ghi một hành động soạn được phép và kết quả không được công bố.",
    ),
    p(
      "All staff can publish because they can sign in.",
      "Mọi nhân viên đều được công bố vì đăng nhập được.",
    ),
  ],
  [
    p(
      "A link works by mouse, but focus is not visible when it is reached by Tab.",
      "Liên kết mở được bằng chuột nhưng không thấy dấu tiêu điểm khi dùng Tab.",
    ),
    p(
      "Pointer use passed while visible keyboard focus did not.",
      "Bấm chuột đạt, dấu bàn phím thấy được thì chưa.",
    ),
    p(
      "Inspect the focus style and repeat the keyboard sequence.",
      "Kiểm kiểu hiển thị tiêu điểm rồi thử lại bằng bàn phím.",
    ),
    p(
      "Report all accessibility checks as passed.",
      "Báo mọi tiêu chí tiếp cận đã đạt.",
    ),
  ],
  [
    p(
      "The link opens at desktop width but the hours clip at 375 pixels.",
      "Liên kết mở trên màn hình rộng nhưng ở 375 điểm ảnh giờ bị cắt.",
    ),
    p(
      "Navigation succeeds but the narrow reading requirement fails.",
      "Điều hướng đạt nhưng yêu cầu đọc trên màn hình hẹp không đạt.",
    ),
    p(
      "Retest the expected heading and time at the same narrow width after adjustment.",
      "Sửa xong kiểm lại tiêu đề và giờ ở cùng chiều rộng hẹp.",
    ),
    p(
      "Mark the task as fully passing because the route responded.",
      "Ghi toàn bộ thao tác đạt vì đường dẫn có phản hồi.",
    ),
  ],
  [
    p(
      "The new hours show on the preview URL only.",
      "Giờ mới chỉ thấy ở URL xem trước.",
    ),
    p(
      "Preview evidence does not prove the production version changed.",
      "Bằng chứng xem trước không chứng minh bản chính thức đổi.",
    ),
    p(
      "Verify the exact production address and expected version separately.",
      "Kiểm riêng địa chỉ chính thức và phiên bản mong đợi.",
    ),
    p(
      "Treat the preview and production URL as interchangeable.",
      "Coi URL xem trước và chính thức dùng thay cho nhau.",
    ),
  ],
  [
    p(
      "The preview home page returns 200 while a linked required page returns 404.",
      "Trang đầu bản xem trước trả 200 còn trang bắt buộc theo liên kết trả 404.",
    ),
    p(
      "A required acceptance check failed despite a working landing page.",
      "Một tiêu chí bắt buộc chưa đạt dù trang đầu chạy.",
    ),
    p(
      "Hold the release and reconcile the linked file with the inventory.",
      "Giữ lại bản phát hành và đối chiếu tệp đích với danh sách.",
    ),
    p(
      "Publish because only the homepage status matters.",
      "Công bố vì chỉ cần mã của trang đầu.",
    ),
  ],
  [
    p(
      "An archive includes a private notes file along with three intended public files.",
      "Gói tệp chứa ghi chú riêng cùng ba tệp định công khai.",
    ),
    p(
      "The entire workspace is not an appropriate release artifact.",
      "Không nên dùng cả thư mục làm việc làm bộ tệp phát hành.",
    ),
    p(
      "Create an explicit public inventory and leave the private notes out.",
      "Lập danh sách tệp công khai và loại ghi chú riêng.",
    ),
    p(
      "Ship everything so no dependency can be missed.",
      "Đưa tất cả lên để khỏi thiếu tệp phụ thuộc.",
    ),
  ],
  [
    p(
      "DNS has been updated but the expected page has not been checked.",
      "DNS đã cập nhật nhưng chưa thử trang mong đợi.",
    ),
    p(
      "Name resolution proves neither HTTPS validation nor correct page contents.",
      "Tra tên không chứng minh HTTPS hợp lệ hay nội dung đúng.",
    ),
    p(
      "Check the intended hostname, connection and visible served version.",
      "Kiểm tên miền, kết nối và phiên bản hiển thị đúng dự kiến.",
    ),
    p(
      "Consider the deployment verified from the DNS change alone.",
      "Coi triển khai đã kiểm chỉ từ việc đổi DNS.",
    ),
  ],
  [
    p(
      "The browser shows a certificate warning at the claimed public address.",
      "Trình duyệt báo lỗi chứng chỉ ở địa chỉ được gọi là công khai.",
    ),
    p(
      "The intended trustworthy connection is not established.",
      "Kết nối tin cậy dự kiến chưa được thiết lập.",
    ),
    p(
      "Stop the launch check and have the deployment owner fix the warning.",
      "Dừng kiểm công bố và chuyển người phụ trách sửa lỗi.",
    ),
    p(
      "Ignore the warning to count the public check as passed.",
      "Bỏ cảnh báo để tính kiểm công khai đã đạt.",
    ),
  ],
  [
    p(
      "The candidate and baseline are both running on loopback but on different ports.",
      "Bản dự kiến và bản mốc đều chạy vòng lặp nhưng khác cổng.",
    ),
    p(
      "The address determines which local process you are verifying.",
      "Địa chỉ quyết định tiến trình cục bộ đang kiểm.",
    ),
    p(
      "Label the port and directory for every recorded result.",
      "Ghi cổng và thư mục đi kèm mỗi kết quả.",
    ),
    p(
      "Identical page titles prove both addresses serve the same files.",
      "Tiêu đề giống chứng minh hai địa chỉ phục vụ cùng tệp.",
    ),
  ],
  [
    p(
      "A restore folder exists, but no browser has checked it.",
      "Đã có thư mục khôi phục nhưng chưa mở trên trình duyệt.",
    ),
    p(
      "Copying does not establish a working restore.",
      "Sao chép chưa chứng minh khôi phục hoạt động.",
    ),
    p(
      "Serve the restore folder and repeat the original route and content checks.",
      "Chạy từ thư mục khôi phục rồi kiểm lại đường dẫn và nội dung như ban đầu.",
    ),
    p(
      "Close the incident without checking the served result.",
      "Đóng sự cố mà không kiểm kết quả đang phục vụ.",
    ),
  ],
  [
    p(
      "Both candidate and restore return 200, but one shows 09:00 and the other 08:00.",
      "Bản dự kiến và bản khôi phục cùng trả 200, một hiện 09:00, một hiện 08:00.",
    ),
    p(
      "Response success alone does not identify the version.",
      "Mã thành công không tự nhận diện được phiên bản.",
    ),
    p(
      "Compare each recorded address and visible time with its expected release.",
      "Đối chiếu địa chỉ và giờ hiển thị với phiên bản mong đợi.",
    ),
    p(
      "Two 200 results prove the displayed schedules are identical.",
      "Hai mã 200 chứng minh lịch hiển thị giống nhau.",
    ),
  ],
  [
    p(
      "A missing icon is noticed after all essential routes pass.",
      "Phát hiện thiếu biểu tượng sau khi mọi trang thiết yếu đạt.",
    ),
    p(
      "The severity depends on the agreed acceptance criteria.",
      "Mức độ tùy tiêu chí chấp nhận đã thống nhất.",
    ),
    p(
      "Record the issue and check whether the owner made that item a release gate.",
      "Ghi lỗi và kiểm người phụ trách có đặt mục đó làm điều kiện phát hành không.",
    ),
    p(
      "Automatically treat every icon issue as a failed recovery.",
      "Tự coi mọi lỗi biểu tượng là khôi phục thất bại.",
    ),
  ],
  [
    p(
      "A new directory includes a contact list unrelated to its opening-hours task.",
      "Danh mục mới có danh sách liên hệ không cần để xem giờ mở cửa.",
    ),
    p(
      "The contact list needs a separate justification before publication.",
      "Danh sách liên hệ cần lý do riêng trước khi công bố.",
    ),
    p(
      "Keep only information the public task needs.",
      "Chỉ giữ thông tin cần cho mục tiêu công khai.",
    ),
    p(
      "The edit request automatically makes every related record public.",
      "Yêu cầu sửa tự động biến mọi hồ sơ liên quan thành công khai.",
    ),
  ],
  [
    p(
      "The recovered version is correct today, but no one owns tomorrow's hour change.",
      "Bản phục hồi hiện đúng hôm nay, nhưng chưa giao ai cập nhật giờ ngày mai.",
    ),
    p(
      "Successful recovery does not resolve ongoing content responsibility.",
      "Khôi phục thành công chưa giải quyết trách nhiệm cập nhật lâu dài.",
    ),
    p(
      "Assign an owner and record the next review time.",
      "Giao người phụ trách và ghi thời điểm kiểm tiếp.",
    ),
    p(
      "A successful response makes future maintenance unnecessary.",
      "Phản hồi thành công làm việc bảo trì sau này không cần nữa.",
    ),
  ],
];

const ignore = p(
  "Make the decision without recording the affected route or user task.",
  "Quyết định mà không ghi đường dẫn hoặc việc người dùng bị ảnh hưởng.",
);
const same = p(
  "Use a different environment as proof for this one.",
  "Lấy môi trường khác làm bằng chứng thay cho môi trường đang xét.",
);
const easy = scenarios.map(([q, answer, , wrong]) =>
  one(
    p(
      `${q[0]} What does this evidence establish?`,
      `${q[1]} Bằng chứng cho phép kết luận gì?`,
    ),
    answer,
    wrong,
    ignore,
    same,
  ),
);
const medium = scenarios.map(([q, answer, action, wrong]) =>
  both(
    p(
      `${q[0]} Select the supported conclusion and the next check.`,
      `${q[1]} Chọn kết luận có căn cứ và bước kiểm tiếp theo.`,
    ),
    answer,
    action,
    wrong,
    ignore,
  ),
);
const hard = scenarios.map(([q, answer, action, wrong]) =>
  both(
    p(
      `Release note: “${wrong[0]}” Actual observation: ${q[0]} Select the corrected finding and the evidence needed before signing off.`,
      `Phiếu phát hành ghi: “${wrong[1]}” Quan sát thực tế: ${q[1]} Chọn kết luận sửa lại và điều cần kiểm trước khi xác nhận.`,
    ),
    answer,
    action,
    wrong,
    same,
  ),
);
const match: Pair[] = scenarios.slice(0, 8).map(([q, answer]) => [q, answer]);
const diagnose: Pair[] = scenarios
  .slice(8, 16)
  .map(([q, , action]) => [q, action]);

const moduleId = webCourseId + "-design";
export function designReview() {
  return composeAssessment(
    moduleId + "-review",
    [
      analyticsPool(moduleId, {
        easy: [{ key: "identify-the-evidence", cases: easy }],
        medium: [{ key: "connect-result-to-test", cases: medium }],
        hard: [{ key: "correct-release-signoff", cases: hard }],
        match,
        diagnose,
      }),
    ],
    "SECTION_REVIEW",
  );
}
