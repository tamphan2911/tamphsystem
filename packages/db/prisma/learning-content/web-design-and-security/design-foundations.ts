import { p, webLesson } from "./model";

const plan =
  "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website/What_will_your_website_look_like";
const publishing =
  "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website/Publishing_your_website";
const book =
  "https://www.oreilly.com/library/view/learning-web-design/9781098137670/LWD6_ch03_Big_Concepts.xhtml";

const audience = webLesson({
  key: "define-the-reader-task-before-the-interface",
  title: p(
    "Audience, user task, and content requirements",
    "Đối tượng sử dụng, việc cần làm và yêu cầu nội dung",
  ),
  theory: [
    p(
      "An audience is the group the site is intended to serve. A user task is something a particular visitor needs to accomplish. A content requirement specifies the information needed to support it. A design choice, such as tabs or cards, is one possible way to present that material.",
      "Đối tượng sử dụng là nhóm mà trang phục vụ. Việc cần làm là mục tiêu cụ thể của người truy cập. Yêu cầu nội dung nêu thông tin cần có để họ đạt mục tiêu. Thẻ hay các tab chỉ là một cách trình bày.",
    ),
    p(
      "Write the role, the action and the evidence of success. Inventory the facts, sources, update owners and destinations. Resolve whether each item is public or internal before deciding on a page layout.",
      "Nêu ai thực hiện, họ cần làm gì và dấu hiệu cho thấy đã làm được. Lập danh mục thông tin, nguồn, người cập nhật và nơi sẽ hiển thị. Xác định phần công khai và phần nội bộ trước khi chọn bố cục.",
    ),
    p(
      "A design preference is not evidence of a user need. When several audiences want different outcomes, write separate requirements instead of treating every visitor as the same person.",
      "Sở thích về giao diện không phải bằng chứng về nhu cầu. Nếu mỗi nhóm có mục tiêu khác nhau, hãy ghi yêu cầu riêng thay vì coi mọi người truy cập giống nhau.",
    ),
  ],
  source: [
    plan,
    p(
      "Find the planning questions about information and appearance, and keep the two decisions separate.",
      "Tìm các câu hỏi về thông tin và hình thức, rồi tách riêng hai nhóm quyết định.",
    ),
  ],
  worked: p(
    "A student needs to decide whether to visit the library this afternoon. The directory needs the service name, current hours, location, and an update owner. A three-card layout is not part of that requirement.",
    "Sinh viên cần quyết định chiều nay có đến thư viện được không. Danh mục cần tên dịch vụ, giờ hiện hành, địa điểm và người phụ trách cập nhật. Bố cục ba thẻ không thuộc yêu cầu đó.",
  ),
  contrast: p(
    "A service manager needs to correct next week's hours. That is a separate task and does not imply that the public page should expose editing.",
    "Người quản lý cần sửa giờ tuần tới. Đó là việc khác, không có nghĩa trang công khai phải cho phép sửa.",
  ),
  practice: [
    p(
      "Write a content requirement to help a student find the service desk without logging in. Name one item not needed for that task.",
      "Viết yêu cầu nội dung để sinh viên tìm quầy hỗ trợ mà không đăng nhập. Nêu một thông tin không cần cho việc đó.",
    ),
    p(
      "Publish the desk location, hours and accessible directions. Staff private contact details are not required.",
      "Công khai vị trí, giờ làm việc và chỉ dẫn đường đi có thể tiếp cận. Không cần thông tin liên hệ riêng của nhân viên.",
    ),
  ],
  check: [
    p("Which is a user task?", "Mục nào là việc người dùng cần làm?"),
    p(
      "Find the service desk's current opening time.",
      "Tìm giờ mở cửa hiện tại của quầy hỗ trợ.",
    ),
    p("Use CSS Grid for the homepage.", "Dùng CSS Grid cho trang đầu."),
    p("Choose a blue border.", "Chọn viền màu xanh."),
  ],
  explanation: p(
    "Finding the opening time describes the visitor's goal, not how the interface is built.",
    "Tìm giờ mở cửa là mục tiêu của người dùng, không phải cách dựng giao diện.",
  ),
});

const acceptance = webLesson({
  key: "write-observable-acceptance-criteria",
  title: p(
    "Acceptance criteria and repeatable checks",
    "Tiêu chí chấp nhận và cách kiểm tra lặp lại được",
  ),
  theory: [
    p(
      "An acceptance criterion is an observable condition that must hold for a requirement to be accepted. A test is the procedure for checking that condition against a prepared state. Expected results describe evidence, not preferences such as 'looks fine'.",
      "Tiêu chí chấp nhận là điều kiện quan sát được để xác nhận yêu cầu đã đạt. Ca kiểm thử là các bước kiểm điều kiện đó với trạng thái ban đầu rõ ràng. Kết quả mong đợi phải nêu bằng chứng, không ghi cảm nhận như ‘trông ổn’.",
    ),
    p(
      "Specify the starting page, the action, and the observable result. Include the failing boundary separately. Test one change at a time and capture enough evidence for someone else to repeat the check.",
      "Nêu trang bắt đầu, thao tác và kết quả quan sát được. Ghi riêng trường hợp không đạt. Mỗi lần chỉ đổi một yếu tố và lưu đủ căn cứ để người khác lặp lại.",
    ),
    p(
      "An acceptance test demonstrates what the product did in that scenario; it does not prove that every device or browser will behave the same. State what you actually checked.",
      "Kiểm thử chấp nhận cho biết sản phẩm làm gì trong tình huống cụ thể; không chứng minh mọi thiết bị hay trình duyệt giống nhau. Ghi rõ phạm vi thực sự đã kiểm.",
    ),
  ],
  source: [
    book,
    p(
      "Use the discussion of accessibility and device differences to identify a criterion more specific than 'it works'.",
      "Dùng phần khả năng tiếp cận và khác biệt thiết bị để viết tiêu chí rõ hơn ‘trang chạy được’.",
    ),
  ],
  worked: p(
    "Given the local directory on /index.html, use Tab and Enter to open Library Hours. The destination should return 200, expose a level-one Library Hours heading, and show 08:00–17:00. Record browser, viewport and result.",
    "Từ trang danh mục cục bộ /index.html, dùng Tab rồi Enter để mở Giờ mở cửa thư viện. Trang đích phải trả 200, có tiêu đề cấp một về giờ thư viện và hiện 08:00–17:00. Ghi trình duyệt, kích thước màn hình và kết quả.",
  ),
  contrast: p(
    "The wrong URL check expects 404 and must not be mistaken for a failure of the working Library Hours link.",
    "Phép kiểm URL cố ý sai mong đợi 404; đừng nhầm với lỗi của liên kết Giờ mở cửa thư viện đang hoạt động.",
  ),
  practice: [
    p(
      "Write a valid acceptance check for the service-desk link after you finish the first workshop. Include a keyboard action and an outcome.",
      "Viết ca kiểm chấp nhận cho liên kết quầy hỗ trợ sau khi xong bài thực hành đầu. Ghi thao tác bàn phím và kết quả.",
    ),
    p(
      "Starting at /index.html, Tab to Service Desk Hours and press Enter. Expect /desk.html with status 200 and 09:00–16:00 visible.",
      "Từ /index.html, nhấn Tab đến Giờ làm việc của quầy hỗ trợ rồi Enter. Mong đợi /desk.html trả 200 và hiện 09:00–16:00.",
    ),
  ],
  check: [
    p(
      "Which criterion is repeatable?",
      "Tiêu chí nào người khác kiểm lại được?",
    ),
    p(
      "At 375 pixels wide, a keyboard user can open the hours link and read the heading without horizontal scroll.",
      "Ở chiều rộng 375 điểm ảnh, dùng bàn phím mở được liên kết giờ và đọc tiêu đề mà không cuộn ngang.",
    ),
    p("The page feels professional.", "Trang tạo cảm giác chuyên nghiệp."),
    p("The developer likes the layout.", "Người phát triển thích bố cục."),
  ],
  explanation: p(
    "A second tester can reproduce the viewport and action and observe the same stated conditions.",
    "Người kiểm khác có thể dùng cùng kích thước, thao tác và đối chiếu các điều kiện đã nêu.",
  ),
});

const deploy = webLesson({
  key: "separate-hosting-domain-and-release-evidence",
  title: p(
    "Hosting, domains, and verifying a release",
    "Lưu trữ Web, tên miền và xác minh bản phát hành",
  ),
  theory: [
    p(
      "Hosting serves the artifacts or runs the application. A domain is a name used to locate it. Deployment makes a particular build available in a particular environment. Local, preview and production environments should be identified separately.",
      "Dịch vụ lưu trữ phục vụ tệp hoặc chạy ứng dụng. Tên miền là tên để tìm tới dịch vụ. Triển khai đưa một bản dựng cụ thể vào một môi trường xác định. Cần phân biệt môi trường cục bộ, xem trước và chính thức.",
    ),
    p(
      "List the files to deploy, confirm which folder is the serving root, then verify the exact routes using the intended address. Use versioned files and a written rollback plan. For this exercise, keep all files and checks on your own computer.",
      "Liệt kê tệp cần đưa lên, xác nhận thư mục nào được phục vụ, rồi kiểm các đường dẫn tại đúng địa chỉ. Lưu phiên bản tệp và ghi cách quay lại bản trước. Trong bài, mọi tệp và phép kiểm chỉ chạy trên máy của bạn.",
    ),
    p(
      "A successful build or a configured hostname is not proof that a user can reach the right content. Keep private material out of the deployment folder; publishing permissions and data exposure are intentional choices.",
      "Dựng thành công hay cấu hình tên miền xong chưa chứng minh người dùng mở được đúng nội dung. Không đưa dữ liệu riêng vào thư mục triển khai; lựa chọn công khai và quyền truy cập phải có chủ đích.",
    ),
  ],
  source: [
    publishing,
    p(
      "Separate hosting, domain and publication responsibilities. Do not create hosting accounts for this exercise.",
      "Phân biệt lưu trữ, tên miền và công việc phát hành. Không cần tạo tài khoản hosting cho bài này.",
    ),
  ],
  worked: p(
    "The directory preview should serve exactly index.html, hours.html, desk.html and site.css from the rehearsal folder. Check both links after copying, not just the startup message. If a file was left behind, fix the build artifact rather than editing a remote service.",
    "Bản xem trước phải phục vụ đúng index.html, hours.html, desk.html và site.css từ thư mục thử. Sau khi sao chép hãy kiểm cả hai liên kết, không chỉ xem thông báo khởi động. Nếu bỏ sót tệp thì sửa bộ tệp triển khai, không sửa dịch vụ ở xa.",
  ),
  contrast: p(
    "A web host can respond while serving an earlier version; check a visible value that changed between the two versions.",
    "Máy chủ có thể trả lời nhưng vẫn đang chạy bản cũ; hãy kiểm một giá trị hiển thị đã đổi giữa hai bản.",
  ),
  practice: [
    p(
      "Write a three-step local release checklist for publishing the new Service Desk Hours page to a separate rehearsal folder.",
      "Viết ba bước kiểm phát hành cục bộ để đưa trang Giờ làm việc của quầy hỗ trợ vào thư mục thử riêng.",
    ),
    p(
      "Copy only the known release files into the new folder; start the loopback server there; check the directory link, destination status and expected hours. Keep the prior files if you need to restore them.",
      "Chỉ sao chép các tệp của bản phát hành vào thư mục mới; chạy máy chủ vòng lặp tại đó; kiểm liên kết, mã của trang đích và giờ mong đợi. Giữ tệp cũ để có thể khôi phục.",
    ),
  ],
  check: [
    p(
      "Which evidence best distinguishes the intended preview from a previous one?",
      "Bằng chứng nào phân biệt bản xem trước mong đợi với bản cũ?",
    ),
    p(
      "The target route responds and shows the new expected content.",
      "Đường dẫn đích trả lời và hiện nội dung mới đã xác định.",
    ),
    p("The terminal window is open.", "Cửa sổ lệnh đang mở."),
    p(
      "A filename somewhere contains the word final.",
      "Tên một tệp đâu đó có chữ final.",
    ),
  ],
  explanation: p(
    "Checking the actual published route and its content establishes what was served.",
    "Kiểm đúng đường dẫn đã phục vụ và nội dung trả về mới cho biết bản nào đang chạy.",
  ),
});

export const designFoundations = [audience, acceptance, deploy];
