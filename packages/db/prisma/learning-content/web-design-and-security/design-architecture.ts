import { p, webLesson } from "./model";

export const designSources = {
  planning:
    "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website/What_will_your_website_look_like",
  clientServer:
    "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview",
  accessibility: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Understanding_WCAG/Keyboard",
  publishing:
    "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website/Publishing_your_website",
  book: "https://www.oreilly.com/library/view/learning-web-design/9781098137670/LWD6_ch03_Big_Concepts.xhtml",
} as const;

export const designArchitecture = [
  webLesson({
    key: "inventory-content-and-name-its-owner",
    title: p(
      "Content inventory, ownership, and freshness",
      "Danh mục nội dung, người phụ trách và thời điểm cập nhật",
    ),
    theory: [
      p(
        "A content inventory records what the site publishes, which audience uses it, the source of truth, the update owner, and the path where it appears. The source of truth is the record that settles disagreements. The owner is responsible for confirming and updating it.",
        "Danh mục nội dung ghi thông tin trang công bố, nhóm đọc thông tin, nguồn làm căn cứ, người phụ trách cập nhật và đường dẫn hiển thị. Nguồn làm căn cứ là nơi đối chiếu khi các bản ghi khác nhau. Người phụ trách xác nhận và cập nhật thông tin.",
      ),
      p(
        "For each item, record its effective date and when to check it again. Publish one maintained value rather than copying it into several pages without a way to keep them consistent.",
        "Với từng mục, ghi ngày hiệu lực và thời điểm kiểm tra lại. Hãy dùng một giá trị được cập nhật có trách nhiệm thay vì chép sang nhiều trang mà không có cách giữ cho chúng khớp nhau.",
      ),
      p(
        "A file's last modification time is not necessarily the date its information took effect. A current directory also does not need unrelated internal contact details or personal records.",
        "Ngày sửa tệp không nhất thiết là ngày thông tin có hiệu lực. Danh mục công khai cũng không cần thông tin liên hệ nội bộ hay hồ sơ cá nhân không liên quan.",
      ),
    ],
    source: [
      designSources.planning,
      p(
        "Connect the planning questions about page content to a named source and owner.",
        "Nối các câu hỏi lập kế hoạch về nội dung với nguồn và người phụ trách cụ thể.",
      ),
    ],
    worked: p(
      "For Library Hours, the inventory identifies the public hours notice as source, the library service team as owner, the date the schedule starts, and /hours.html as the public path. The start page links to it rather than repeating the entire schedule.",
      "Với Giờ mở cửa thư viện, danh mục ghi nguồn là thông báo giờ công khai, người phụ trách là bộ phận dịch vụ thư viện, cùng ngày lịch có hiệu lực và đường dẫn /hours.html. Trang đầu dẫn liên kết tới đó thay vì chép lại cả lịch.",
    ),
    contrast: p(
      "For temporary holidays, keep normal hours distinct from the dated closure so the temporary entry can expire without changing the normal schedule.",
      "Với ngày nghỉ tạm thời, tách lịch thường khỏi thông báo đóng cửa có ngày để có thể bỏ thông báo hết hiệu lực mà không sửa lịch thường.",
    ),
    practice: [
      p(
        "Create a four-column row for a help desk's location. Include the owner, source, public path, and when it must be rechecked.",
        "Lập một dòng bốn cột cho vị trí quầy hỗ trợ. Nêu người phụ trách, nguồn, đường dẫn công khai và khi nào cần kiểm lại.",
      ),
      p(
        "One valid row is: campus services team / approved public campus map / /desk.html / at the start of each term and whenever the room changes.",
        "Một dòng phù hợp: bộ phận dịch vụ trong trường / bản đồ công khai đã duyệt / /desk.html / đầu mỗi học kỳ và khi chuyển phòng.",
      ),
    ],
    check: [
      p(
        "Which date tells a visitor when a new schedule starts?",
        "Ngày nào cho khách biết lịch mới bắt đầu khi nào?",
      ),
      p("The schedule's effective date.", "Ngày hiệu lực của lịch."),
      p("The editor's installation date.", "Ngày cài trình soạn thảo."),
      p("Always the last file edit date.", "Luôn là ngày sửa tệp gần nhất."),
    ],
    explanation: p(
      "Editing, verification, and effective dates measure different events.",
      "Ngày sửa, ngày xác minh và ngày hiệu lực là ba mốc khác nhau.",
    ),
  }),
  webLesson({
    key: "assign-work-to-browser-server-or-data",
    title: p(
      "Frontend, server, and data responsibilities",
      "Trách nhiệm của giao diện, máy chủ và dữ liệu",
    ),
    theory: [
      p(
        "The frontend presents and interacts with content in the browser. A backend can apply shared business rules, coordinate data and authorize changes. A data store persists records independently of the current page. A static directory can start without a custom backend or database.",
        "Phần giao diện hiển thị nội dung và xử lý tương tác trong trình duyệt. Phần máy chủ có thể áp quy tắc dùng chung, quản lý dữ liệu và cho phép thay đổi. Kho dữ liệu lưu bản ghi độc lập với trang đang mở. Danh mục tĩnh có thể bắt đầu mà chưa cần máy chủ ứng dụng riêng hay cơ sở dữ liệu.",
      ),
      p(
        "Choose the boundary from the requirement. A public read-only list may be served from files. A change that must persist across users needs an authorized service and a recorded update. Filtering data already loaded in the browser need not perform a shared write.",
        "Chọn nơi xử lý theo yêu cầu. Danh sách công khai chỉ đọc có thể phục vụ từ tệp. Thay đổi cần lưu và dùng chung cho nhiều người phải qua dịch vụ được phép và có ghi nhận. Lọc dữ liệu đã tải trong trình duyệt không nhất thiết phải ghi dữ liệu dùng chung.",
      ),
      p(
        "Browser presentation can help guide a user, but is not the place to decide authority for protected actions. This chapter reasons about boundaries without creating an administrative service.",
        "Giao diện có thể hướng dẫn thao tác, nhưng không phải nơi quyết định quyền thực hiện việc cần bảo vệ. Chương này phân tích ranh giới, không tạo dịch vụ quản trị.",
      ),
    ],
    source: [
      designSources.clientServer,
      p(
        "Find how serving a file differs from producing a response from application logic.",
        "Xem phục vụ tệp khác với việc dùng mã ứng dụng để tạo phản hồi ra sao.",
      ),
    ],
    worked: p(
      "Display and filter the fictional directory in the browser. Keep public hours in the published files. If staff later need shared edits, design a decision point that confirms who can change hours and a record that persists the effective date.",
      "Hiển thị và lọc danh mục giả lập trong trình duyệt. Giữ giờ công khai trong tệp phát hành. Nếu sau này nhân viên cần sửa dùng chung, thiết kế bước xác định ai được sửa và nơi ghi ngày hiệu lực.",
    ),
    contrast: p(
      "Changing a label in a visitor's browser is not the same as changing the official schedule for everyone.",
      "Thay nhãn trong trình duyệt của một khách không đồng nghĩa với cập nhật giờ chính thức cho mọi người.",
    ),
    practice: [
      p(
        "Assign three requirements: sort the visible rooms, persist a manager's approved schedule, and preserve that schedule after a browser restart.",
        "Phân công nơi xử lý ba yêu cầu: sắp xếp các phòng đang hiển thị, lưu lịch đã được quản lý phê duyệt, và giữ lịch sau khi khởi động lại trình duyệt.",
      ),
      p(
        "Sorting can be done in the frontend. A backend should authorize and apply the shared change. Durable storage keeps the approved schedule independently of a browser session.",
        "Giao diện có thể sắp xếp. Phía máy chủ cần kiểm quyền và ghi thay đổi dùng chung. Kho lưu trữ lâu dài giữ lịch đã duyệt, không phụ thuộc phiên trình duyệt.",
      ),
    ],
    check: [
      p(
        "Where should a shared edit be authorized?",
        "Kiểm quyền sửa nội dung dùng chung ở đâu?",
      ),
      p(
        "At the responsible application boundary before storing the change.",
        "Tại phần xử lý có trách nhiệm, trước khi lưu thay đổi.",
      ),
      p("By the color of the edit button.", "Dựa vào màu nút chỉnh sửa."),
      p("By the order of the page headings.", "Dựa vào thứ tự tiêu đề."),
    ],
    explanation: p(
      "Shared changes must be authorized where the operation is accepted, not inferred from appearance.",
      "Phải kiểm quyền tại nơi tiếp nhận thao tác dùng chung, không suy từ giao diện.",
    ),
  }),
  webLesson({
    key: "define-public-editor-and-approver-roles",
    title: p(
      "Visitors, editors, and approvers",
      "Khách truy cập, người biên tập và người phê duyệt",
    ),
    theory: [
      p(
        "A role groups responsibilities. A visitor consumes public information. An editor prepares a change. An approver checks whether to publish it. The exact division depends on the service; use specific capabilities instead of giving each role all actions.",
        "Vai trò xác định nhóm trách nhiệm. Khách đọc thông tin công khai. Người biên tập chuẩn bị thay đổi. Người phê duyệt quyết định có công bố không. Cách chia tùy dịch vụ; hãy nêu từng quyền thay vì cho mỗi vai trò làm mọi việc.",
      ),
      p(
        "Write a role–action matrix for reading, drafting, approving and publishing. Check both an allowed action and a disallowed action for each role when the system eventually supports those operations. Keep the actor and action explicit.",
        "Lập bảng vai trò – thao tác cho đọc, soạn, duyệt và phát hành. Khi hệ thống triển khai các thao tác đó, kiểm cả việc được làm lẫn việc không được làm của từng vai trò. Ghi rõ người thực hiện và hành động.",
      ),
      p(
        "Being signed in identifies a user but does not settle which actions they are authorized to take. In the current static project, no public editing path is offered at all.",
        "Đăng nhập xác định người dùng là ai, chưa quyết định họ được làm gì. Trong dự án tĩnh hiện tại, không có chức năng sửa công khai.",
      ),
    ],
    source: [
      designSources.clientServer,
      p(
        "Identify the difference between a page's controls and the server's responsibility for shared actions.",
        "Xác định điểm khác giữa nút điều khiển trên trang và trách nhiệm của máy chủ với thao tác dùng chung.",
      ),
    ],
    worked: p(
      "Set the public role to read only; let an editor propose tomorrow's hours; give publication authority to an approver. The requirements must say whether the editor may also publish; do not infer it from a staff account.",
      "Cho vai trò công khai chỉ được đọc; người biên tập đề xuất giờ ngày mai; người duyệt có quyền phát hành. Yêu cầu phải ghi người biên tập có được tự công bố không, không suy từ việc có tài khoản nhân viên.",
    ),
    contrast: p(
      "In an emergency one person might be authorized for two roles, but document which role and authority they used for the decision.",
      "Trong tình huống khẩn, một người có thể được giao hai vai trò, nhưng vẫn phải ghi họ dùng vai trò và quyền nào khi quyết định.",
    ),
    practice: [
      p(
        "For an editor who cannot publish, name one allowed and one disallowed action. How would you describe the expected result in a review plan?",
        "Với biên tập viên không được xuất bản, nêu một việc được làm và một việc không được làm. Ghi kết quả mong đợi khi rà soát thế nào?",
      ),
      p(
        "The editor can create a draft. They cannot publish it or affect the public content without approval. The public directory should still show the previously approved version.",
        "Người biên tập có thể tạo bản nháp. Họ không được công bố hay làm đổi nội dung công khai nếu chưa duyệt. Danh mục vẫn hiện bản đã được duyệt trước đó.",
      ),
    ],
    check: [
      p(
        "What does sign-in alone establish?",
        "Chỉ đăng nhập cho biết điều gì?",
      ),
      p("Identity, not every permission.", "Danh tính, không phải mọi quyền."),
      p("Permission to publish anything.", "Quyền công bố mọi nội dung."),
      p("Approval of all current drafts.", "Tất cả bản nháp đã được duyệt."),
    ],
    explanation: p(
      "Identity and allowed actions are separate decisions.",
      "Xác định danh tính và xác định quyền thao tác là hai quyết định riêng.",
    ),
  }),
  webLesson({
    key: "set-keyboard-and-narrow-screen-criteria",
    title: p(
      "Accessibility as an acceptance requirement",
      "Khả năng tiếp cận là tiêu chí chấp nhận",
    ),
    theory: [
      p(
        "Accessibility requirements describe whether people can perceive and operate content with different inputs and display needs. A keyboard check asks whether controls can be reached and operated without a pointer. A reflow check asks whether content remains usable at a narrower width.",
        "Yêu cầu tiếp cận cho biết người dùng với nhu cầu hiển thị hay cách nhập khác nhau có đọc và thao tác được không. Kiểm bàn phím xem có đi tới và dùng được điều khiển mà không cần chuột không. Kiểm dàn lại nội dung xem trang còn dùng được khi thu hẹp hay không.",
      ),
      p(
        "Use meaningful link names, native interactive elements, and visible focus. Test the same task with keyboard and mouse at an agreed width. Record the exact expected destination and what you observed.",
        "Dùng tên liên kết có nghĩa, phần tử tương tác chuẩn và dấu thấy được khi lấy tiêu điểm. Thử cùng việc bằng bàn phím và chuột ở chiều rộng đã chọn. Ghi trang đích mong đợi và kết quả thực tế.",
      ),
      p(
        "One keyboard path and viewport test do not establish full accessibility conformance. Record exactly which paths and conditions you checked.",
        "Kiểm một đường đi bằng bàn phím và một kích thước không chứng minh đáp ứng toàn bộ chuẩn tiếp cận. Ghi rõ đường đi và điều kiện đã thử.",
      ),
    ],
    source: [
      designSources.accessibility,
      p(
        "Read the keyboard requirements and compare them with your directory's navigation path.",
        "Đọc yêu cầu bàn phím rồi đối chiếu với đường điều hướng của danh mục.",
      ),
    ],
    worked: p(
      "At 375 pixels wide, press Tab until the Library Hours link has a visible focus indicator, then Enter. The hours heading and time must fit without needing page-wide horizontal scrolling.",
      "Ở chiều rộng 375 điểm ảnh, bấm Tab tới khi liên kết Giờ mở cửa thư viện có dấu lấy tiêu điểm, rồi Enter. Tiêu đề và giờ phải đọc được mà không cần cuộn ngang cả trang.",
    ),
    contrast: p(
      "A pointer click can succeed even when the link has no visible keyboard focus. Record those results separately.",
      "Bấm chuột có thể mở được dù người dùng bàn phím không thấy dấu lấy tiêu điểm. Hãy ghi riêng hai kết quả.",
    ),
    practice: [
      p(
        "A tester can Tab to the link and activate it but cannot see where focus is. What passes and what fails?",
        "Người thử dùng Tab đến và mở được liên kết nhưng không nhìn thấy vị trí lấy tiêu điểm. Việc nào đạt, việc nào chưa?",
      ),
      p(
        "Keyboard reachability and activation work in this path. Visible focus does not; inspect its style and verify again.",
        "Đường đi tới liên kết và việc kích hoạt bằng bàn phím đã đạt. Dấu lấy tiêu điểm chưa đạt; kiểm định kiểu rồi thử lại.",
      ),
    ],
    check: [
      p(
        "Does a successful pointer click prove keyboard operability?",
        "Bấm chuột thành công có chứng minh dùng bàn phím được không?",
      ),
      p("No; test both paths.", "Không; phải thử cả hai cách."),
      p("Yes, for every browser.", "Có, với mọi trình duyệt."),
      p("Yes, whenever the page has a title.", "Có nếu trang có tiêu đề."),
    ],
    explanation: p(
      "The two input paths must be observed independently.",
      "Hai cách nhập cần được kiểm độc lập.",
    ),
  }),
];
