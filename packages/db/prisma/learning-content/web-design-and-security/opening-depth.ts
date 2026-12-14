import { independentPractice } from "../reading-structure";
import { p, webCourseId, webSources } from "./model";

type Pair = ReturnType<typeof p>;
type Opening = {
  title: Pair;
  chapter: Pair;
  source: string;
  theory: Pair;
  trace: readonly (readonly [what: Pair, verify: Pair])[];
  example: Pair;
  task: Pair;
  solution: Pair;
};
const mdn = "https://developer.mozilla.org/en-US/docs/";
const textbook = "https://learningwebdesign.com/toc.html";

export const webOpeningDepth = {
  internet: {
    title: p("Internet and Web", "Internet và Web"),
    chapter: p(
      "Learning Web Design 6e, Chapter 2: How the Web Works.",
      "Learning Web Design ấn bản 6, chương 2: Web hoạt động thế nào.",
    ),
    source: webSources.http,
    theory: p(
      "The internet connects systems; the Web is a system of resources and clients that request them. Read a URL as scheme, host, optional port and resource path. Hostname resolution, connection establishment and the HTTP response answer different diagnostic questions. A browser may fetch the main document successfully and fail to load a referenced asset; inspect all request rows before blaming the network.",
      "Internet kết nối các hệ thống; Web gồm tài nguyên và chương trình gửi yêu cầu tới các tài nguyên đó. Đọc URL theo giao thức, máy chủ, cổng nếu có và đường dẫn. Phân giải tên, thiết lập kết nối và phản hồi HTTP trả lời các câu hỏi chẩn đoán khác nhau. Trình duyệt có thể lấy được trang chính nhưng không tải được tệp đi kèm; xem mọi dòng yêu cầu trước khi quy lỗi cho mạng.",
    ),
    trace: [
      [
        p("Address", "Địa chỉ"),
        p(
          "Which scheme, host, port and path?",
          "Giao thức, máy chủ, cổng và đường dẫn nào?",
        ),
      ],
      [
        p("Request", "Yêu cầu"),
        p(
          "Which asset or document was fetched?",
          "Đã yêu cầu trang hay tệp nào?",
        ),
      ],
      [
        p("Response", "Phản hồi"),
        p(
          "Record status and content type for each resource",
          "Ghi mã trạng thái và kiểu nội dung của từng tài nguyên",
        ),
      ],
    ],
    example: p(
      "On a self-owned loopback preview, the document returns 200 but its stylesheet returns 404. The server answered both requests. The page can display unstyled HTML; correct the stylesheet URL or publish the missing file and recheck its response.",
      "Trên bản xem trước tự chạy ở máy, tài liệu trả 200 còn tệp CSS trả 404. Máy chủ đã trả lời cả hai yêu cầu. Trang có thể hiện HTML chưa định dạng; sửa đường dẫn CSS hoặc đặt đúng tệp rồi kiểm phản hồi.",
    ),
    task: p(
      "The HTML returns 200 and the CSS returns 200, but the CSS response is HTML. What would you check before editing CSS declarations?",
      "HTML và CSS đều trả 200, nhưng phản hồi của URL CSS lại là HTML. Trước khi sửa thuộc tính CSS, bạn kiểm gì?",
    ),
    solution: p(
      "Read the response type and inspect the expected URL. A fallback route may be sending a page at the CSS address. Repair the asset path or routing, then confirm a CSS response and the applied styles.",
      "Đọc kiểu nội dung và kiểm URL cần tải. Có thể đường dẫn CSS đang bị trả về trang dự phòng. Sửa đường dẫn hoặc định tuyến rồi xác nhận đã nhận đúng CSS và định dạng được áp dụng.",
    ),
  },
  design: {
    title: p("Requirements and release", "Yêu cầu và phát hành"),
    chapter: p(
      "Learning Web Design 6e, Chapters 1–3: roles, browsers and devices.",
      "Learning Web Design ấn bản 6, chương 1–3: vai trò, trình duyệt và thiết bị.",
    ),
    source:
      mdn +
      "Learn_web_development/Getting_started/Your_first_website/What_will_your_website_look_like",
    theory: p(
      "A useful requirement names a user, a task and an observable success condition. An acceptance check turns that condition into evidence. Preview, candidate and previously approved release are separate states; a passing check on one does not establish what another serves. Record the version and path before deciding whether to promote or restore a candidate.",
      "Yêu cầu hữu ích nêu người dùng, việc cần làm và kết quả quan sát được. Kiểm thử chấp nhận biến kết quả đó thành bằng chứng. Bản xem trước, ứng viên và bản đã được duyệt là ba trạng thái; kiểm một bản không xác nhận bản khác đang phục vụ gì. Ghi phiên bản và đường dẫn trước khi chọn phát hành hay khôi phục.",
    ),
    trace: [
      [
        p("Requirement", "Yêu cầu"),
        p(
          "A keyboard user can find current service hours",
          "Người dùng bàn phím tìm được giờ làm việc hiện hành",
        ),
      ],
      [
        p("Evidence", "Bằng chứng"),
        p(
          "Record focus path, public route and expected hours",
          "Ghi thứ tự focus, đường dẫn công khai và giờ dự kiến",
        ),
      ],
      [
        p("Release choice", "Quyết định"),
        p(
          "Hold candidate if any required task fails",
          "Giữ ứng viên nếu một việc bắt buộc không đạt",
        ),
      ],
    ],
    example: p(
      "A directory preview passes the landing page, but the service-hours route has no content. The acceptance criterion concerns finding hours, so hold the candidate, retain the approved version, and check the required route after correction. A readable title is not evidence for the task.",
      "Bản xem trước mở được trang đầu nhưng trang giờ làm việc không có nội dung. Tiêu chí là tìm được giờ, nên dừng ứng viên, giữ bản đã duyệt và kiểm lại đúng đường dẫn sau khi sửa. Tiêu đề dễ đọc chưa chứng minh hoàn thành nhiệm vụ.",
    ),
    task: p(
      "Rewrite “the new mobile version looks good” as a checkable requirement for someone who needs to find a service contact and operating hours.",
      "Đổi nhận xét “bản di động nhìn đẹp” thành một yêu cầu kiểm được cho người cần tìm liên hệ và giờ của dịch vụ.",
    ),
    solution: p(
      "For example: at 360 CSS pixels, the service detail displays contact and opening hours without horizontal page scrolling; both are reachable via the normal navigation and remain readable at larger text. Record viewport, route and observed data on the candidate.",
      "Ví dụ: ở chiều rộng 360 pixel CSS, trang chi tiết hiện liên hệ và giờ làm việc không cuộn ngang toàn trang; đi tới được theo điều hướng bình thường và vẫn đọc được khi tăng cỡ chữ. Ghi kích thước, đường dẫn và dữ liệu thấy ở bản ứng viên.",
    ),
  },
  html: {
    title: p("Semantic HTML", "HTML có ngữ nghĩa"),
    chapter: p(
      "Learning Web Design 6e, Chapters 4–10: document structure, links and controls.",
      "Learning Web Design ấn bản 6, chương 4–10: cấu trúc, liên kết và điều khiển.",
    ),
    source: mdn + "Web/HTML/Reference/Elements",
    theory: p(
      "Semantic markup describes what content and controls are, not just what they look like. Native headings give the document structure. Use a link when the action navigates, a button for an in-place action, and a label associated with each form control. Meaning helps assistive tools and remains available without styling. In the directory workshop, verify structure first and keyboard behavior second.",
      "HTML có ngữ nghĩa xác định nội dung và điều khiển là gì, không chỉ trông ra sao. Tiêu đề tạo cấu trúc tài liệu. Dùng liên kết để điều hướng, nút cho thao tác tại chỗ và nhãn gắn đúng ô nhập. Ngữ nghĩa giúp công cụ hỗ trợ và vẫn có khi không nạp CSS. Trong bài danh bạ, kiểm cấu trúc trước rồi thử bằng bàn phím.",
    ),
    trace: [
      [
        p("Navigation", "Điều hướng"),
        p(
          "An anchor points to a concrete destination",
          "Thẻ liên kết có đích xác định",
        ),
      ],
      [
        p("Action", "Thao tác"),
        p(
          "A native button has expected keyboard behavior",
          "Nút gốc hỗ trợ cách dùng bàn phím thông thường",
        ),
      ],
      [
        p("Field", "Ô nhập"),
        p(
          "A programmatic label names the input",
          "Nhãn được liên kết với đúng ô",
        ),
      ],
    ],
    example: p(
      "A service record needs a link to its schedule and a button to clear a local filter. Do not make both clickable paragraphs. The link can work when application JavaScript fails; the button signals an action and fits normal focus behavior.",
      "Một dịch vụ cần liên kết tới lịch và nút xóa bộ lọc tại chỗ. Đừng dùng hai đoạn văn gắn sự kiện bấm. Liên kết vẫn có thể hoạt động khi JavaScript ứng dụng lỗi; nút báo đúng loại thao tác và có hành vi focus chuẩn.",
    ),
    task: p(
      "Open the chapter's directory starter. Use the keyboard to locate navigation, jump to content and find the first form control. Which elements would you inspect if Tab never reaches a clickable-looking control?",
      "Mở tệp mẫu danh bạ của chương. Dùng bàn phím tới điều hướng, nhảy tới nội dung và tìm ô nhập đầu tiên. Nếu Tab không tới một điều khiển trông như bấm được, cần xem phần tử nào?",
    ),
    solution: p(
      "Inspect whether it is a native link or button and whether it is disabled or omitted from focus. Use the correct native semantic element for navigation or action and retest keyboard activation. Styling alone cannot make an element operable.",
      "Xem đó có phải liên kết hoặc nút gốc không, có bị vô hiệu hóa hay bỏ khỏi luồng focus không. Dùng phần tử đúng vai trò điều hướng hoặc thao tác, rồi thử kích hoạt bằng bàn phím. Định dạng không tự làm phần tử thao tác được.",
    ),
  },
  css: {
    title: p("CSS and responsive layout", "CSS và bố cục đáp ứng"),
    chapter: p(
      "Learning Web Design 6e, Chapters 11–21: cascade, layout and responsive design.",
      "Learning Web Design ấn bản 6, chương 11–21: tầng quy tắc, bố cục và thiết kế đáp ứng.",
    ),
    source: mdn + "Learn_web_development/Core/CSS_layout/Responsive_Design",
    theory: p(
      "Use the cascade to determine which declarations apply, then box sizing to determine the space they occupy. Flexible tracks, wrapping and intrinsic sizing address different causes of overflow. Add a media query when the content actually needs another layout. A breakpoint alone cannot fix a fixed child width or text that cannot wrap.",
      "Dùng tầng quy tắc để biết khai báo nào thắng, rồi dùng mô hình hộp để tính chỗ phần tử chiếm. Cột co giãn, xuống dòng và kích thước theo nội dung xử lý các nguyên nhân tràn khác nhau. Chỉ thêm điểm đổi bố cục khi nội dung cần. Media query không tự xử lý phần tử con có chiều rộng cố định hoặc chữ không xuống dòng.",
    ),
    trace: [
      [
        p("Rule", "Quy tắc"),
        p(
          "Find the winning declaration in computed styles",
          "Tìm khai báo thắng trong kiểu đã tính",
        ),
      ],
      [
        p("Box", "Hộp"),
        p(
          "Check width, padding, border and minimum width",
          "Kiểm chiều rộng, đệm, viền và độ rộng tối thiểu",
        ),
      ],
      [
        p("Behavior", "Hành vi"),
        p(
          "Test a narrow viewport with enlarged text",
          "Thử khung hẹp và chữ phóng to",
        ),
      ],
    ],
    example: p(
      "A 320px card with content-box width: 100% plus horizontal padding can exceed a 320px parent. Border-box includes padding in the declared width. Verify the actual scroll width after changing the rule, then look separately for an overflowing child.",
      "Thẻ trong khung 320px đặt width: 100% theo content-box rồi cộng đệm ngang có thể vượt cha. Border-box tính đệm trong chiều rộng khai báo. Sửa rồi đo chiều rộng cuộn; nếu vẫn tràn thì kiểm tra phần tử con riêng.",
    ),
    task: p(
      "In the chapter's stylesheet workshop, change the width rule and compare horizontal scroll on a narrow viewport before and after. If a long label still overflows, which condition should you test next?",
      "Trong bài CSS của chương, đổi quy tắc chiều rộng và so cuộn ngang trên khung hẹp trước và sau. Nếu tên dài vẫn tràn, tiếp theo cần kiểm điều kiện nào?",
    ),
    solution: p(
      "First compare computed outer box widths. Then inspect the child’s minimum width and wrapping; try a meaningful wrap on the label and check that it remains readable. Verify keyboard focus did not disappear after the layout change.",
      "Trước hết đối chiếu độ rộng ngoài của hộp. Sau đó xem độ rộng tối thiểu và khả năng xuống dòng của phần tử con; thử cho tên xuống dòng và vẫn đọc được. Kiểm cả focus bàn phím sau khi đổi bố cục.",
    ),
  },
  javascript: {
    title: p("JavaScript", "JavaScript"),
    chapter: p(
      "Learning Web Design 6e, Chapters 22–25: program logic and browser behavior.",
      "Learning Web Design ấn bản 6, chương 22–25: logic chương trình và hành vi trình duyệt.",
    ),
    source: mdn + "Web/JavaScript/Guide/Functions",
    theory: p(
      "A function can encode a rule independently of browser events. Define input types and return value, then test boundaries before wiring a form. The event handler reads input and calls the function; the rendering step displays the result. Keeping these responsibilities separate makes a schedule error reproducible without clicking through a page.",
      "Hàm có thể chứa quy tắc mà không phụ thuộc sự kiện trình duyệt. Xác định kiểu đầu vào và giá trị trả về, rồi thử các mốc biên trước khi nối vào biểu mẫu. Hàm xử lý sự kiện đọc dữ liệu và gọi hàm; bước hiển thị đưa kết quả lên trang. Tách trách nhiệm giúp tái hiện lỗi lịch làm việc mà không cần bấm qua giao diện.",
    ),
    trace: [
      [
        p("Input", "Đầu vào"),
        p(
          "Convert and validate local hours",
          "Chuyển kiểu và kiểm giờ địa phương",
        ),
      ],
      [
        p("Rule", "Quy tắc"),
        p(
          "Return whether a time is in [open, close)",
          "Trả kết quả giờ có trong [mở cửa, đóng cửa) không",
        ),
      ],
      [
        p("Interface", "Giao diện"),
        p(
          "Display output or an input issue distinctly",
          "Hiện riêng kết quả hoặc lỗi đầu vào",
        ),
      ],
    ],
    example: p(
      "With opening at 08:00 and closing at 17:00, exactly 08:00 is open; 16:59 is open; 17:00 is closed. A rule using <= for the close endpoint gives the wrong answer at 17:00 even if every mid-day test passes.",
      "Nếu mở 08:00 và đóng 17:00, đúng 08:00 và 16:59 là đang mở, đúng 17:00 là đóng. Quy tắc dùng <= ở cận đóng cửa cho kết quả sai tại 17:00 dù các phép thử giữa ngày đều đạt.",
    ),
    task: p(
      "Run the chapter assertions. Add a service open 09:00 to 12:00 and check inputs at 08:59, 09:00 and 12:00. Keep browser rendering unchanged.",
      "Chạy các kiểm tra của chương. Thêm dịch vụ mở từ 09:00 đến 12:00 và kiểm 08:59, 09:00, 12:00. Không đổi phần hiển thị.",
    ),
    solution: p(
      "Expect closed, open, closed. Compare parsed times using open <= time and time < close. Run tests on the pure function before trying the form so you can distinguish a logic issue from display behavior.",
      "Kết quả: đóng, mở, đóng. Sau khi đọc giờ, dùng mở ≤ giờ và giờ < đóng. Thử hàm thuần trước biểu mẫu để phân biệt lỗi logic với lỗi hiển thị.",
    ),
  },
  "dom-async": {
    title: p("DOM and asynchronous requests", "DOM và yêu cầu bất đồng bộ"),
    chapter: p(
      "Learning Web Design 6e, Chapter 24; MDN Fetch guide for request and response handling.",
      "Learning Web Design ấn bản 6, chương 24; hướng dẫn Fetch của MDN về xử lý yêu cầu và phản hồi.",
    ),
    source: mdn + "Web/API/Fetch_API/Using_Fetch",
    theory: p(
      "The DOM is the browser's document representation; an asynchronous request supplies data later. Separate transport, status, parsing and rendering. A fulfilled fetch may contain an HTTP error, so inspect the response before parsing. A valid empty array is not failure. Render text and build elements explicitly, and let the local workshop test each distinct state.",
      "DOM là cách trình duyệt biểu diễn tài liệu; yêu cầu bất đồng bộ mang dữ liệu về sau. Tách việc truyền, mã trạng thái, phân tích dữ liệu và hiển thị. Fetch có thể hoàn tất nhưng phản hồi là lỗi HTTP, nên kiểm trạng thái trước khi đọc. Mảng hợp lệ không có dòng không phải lỗi. Tạo phần tử và đưa dữ liệu vào dạng văn bản, rồi dùng bài cục bộ thử từng trạng thái.",
    ),
    trace: [
      [
        p("HTTP 200, valid rows", "HTTP 200, có dòng hợp lệ"),
        p("Show the list", "Hiện danh sách"),
      ],
      [
        p("HTTP 200, empty list", "HTTP 200, danh sách rỗng"),
        p("Show the empty state", "Hiện trạng thái không có bản ghi"),
      ],
      [
        p(
          "HTTP error or wrong data contract",
          "Lỗi HTTP hoặc sai cấu trúc dữ liệu",
        ),
        p(
          "Explain unavailable data and offer a retry",
          "Báo chưa lấy được dữ liệu, cho thử lại",
        ),
      ],
    ],
    example: p(
      "A directory returns 200 and an empty list after a search. A separate request for a missing fixture returns 404. An interface that says 'no services' in both cases hides the fetch failure and directs the user toward the wrong next action.",
      "Danh bạ trả 200 cùng danh sách rỗng khi tìm kiếm. Yêu cầu khác tới tệp không tồn tại trả 404. Nếu giao diện đều hiện 'không có dịch vụ' thì lỗi tải bị che mất và người dùng không biết nên làm gì.",
    ),
    task: p(
      "Use the provided local fixtures: switch from a valid empty file to a missing file, and identify what the person sees in each case. Which stage distinguishes them?",
      "Dùng tệp cục bộ đã cho: đổi từ tệp hợp lệ nhưng rỗng sang tệp không tồn tại. Mỗi trường hợp người dùng thấy gì? Bước nào phân biệt chúng?",
    ),
    solution: p(
      "The 200 result can be parsed and classified as empty. The 404 fails the HTTP status gate before parsing; show an unavailable state and retry. Inspect Network and visible feedback on the local page.",
      "Phản hồi 200 đọc được rồi phân loại là rỗng. 404 không qua bước kiểm HTTP trước khi đọc; báo không lấy được và cho thử lại. Xem Network và thông báo trên trang cục bộ.",
    ),
  },
  "json-migration": {
    title: p(
      "JSON contracts and legacy migration",
      "Hợp đồng dữ liệu JSON và chuyển đổi hệ thống cũ",
    ),
    chapter: p(
      "Learning Web Design 6e, Chapter 25; browser JSON reference for parsing.",
      "Learning Web Design ấn bản 6, chương 25; tài liệu JSON trình duyệt về cách phân tích.",
    ),
    source: mdn + "Web/JavaScript/Reference/Global_Objects/JSON/parse",
    theory: p(
      "Parsing checks JSON syntax; it does not establish a valid application contract. Identify the input version, validate required fields, and normalize to a shared view model. Preserve stable IDs even when labels change. Test old and new fixtures through the same rendering contract; compare output semantics, not only whether the parser accepts both files.",
      "Phân tích JSON kiểm cú pháp, chưa xác nhận dữ liệu đáp ứng yêu cầu ứng dụng. Nhận diện phiên bản đầu vào, kiểm trường bắt buộc rồi chuẩn hóa về một mô hình hiển thị chung. Giữ mã định danh ổn định dù nhãn đổi. Cho tệp cũ và mới đi qua cùng quy tắc hiển thị và so ý nghĩa đầu ra, không chỉ kiểm đọc được cả hai.",
    ),
    trace: [
      [
        p("Parse", "Đọc cú pháp"),
        p(
          "Is the document well-formed JSON?",
          "Tài liệu có đúng cú pháp JSON không?",
        ),
      ],
      [
        p("Validate", "Kiểm hợp đồng"),
        p(
          "Does this version contain meaningful fields and IDs?",
          "Phiên bản này có trường và mã hợp lệ không?",
        ),
      ],
      [
        p("Normalize", "Chuẩn hóa"),
        p(
          "Do both versions produce the same intended view?",
          "Hai bản có cho cùng nội dung hiển thị dự kiến không?",
        ),
      ],
    ],
    example: p(
      "An old record uses name and a new one uses localized labels with the same ID. A small adapter can produce the same visible name in English while preserving Vietnamese when provided. A missing required label should be reported explicitly rather than silently inventing a translation.",
      "Bản ghi cũ dùng trường name; bản mới dùng nhãn theo ngôn ngữ nhưng giữ cùng mã. Bộ chuyển đổi có thể tạo cùng tên tiếng Anh và giữ bản tiếng Việt nếu có. Khi thiếu nhãn bắt buộc, cần báo rõ thay vì tự dựng bản dịch.",
    ),
    task: p(
      "In the local migration workshop remove a required translated label but leave valid JSON. Run the validator and explain why the parser alone cannot catch the problem.",
      "Trong bài chuyển đổi cục bộ, bỏ một nhãn dịch bắt buộc nhưng giữ JSON hợp lệ. Chạy kiểm tra và giải thích vì sao chỉ phân tích cú pháp không thấy lỗi.",
    ),
    solution: p(
      "The JSON still parses. Contract validation should report the missing label and identify the record, without changing its stable ID. Restore the field and compare normalized views for both locales.",
      "JSON vẫn đọc được. Bước kiểm hợp đồng phải báo nhãn thiếu và chỉ ra bản ghi, không đổi mã ổn định. Khôi phục trường rồi so nội dung chuẩn hóa cho hai ngôn ngữ.",
    ),
  },
  defense: {
    title: p(
      "Site administration and defensive security",
      "Quản trị trang và bảo vệ hệ thống",
    ),
    chapter: p(
      "Defensive supplement: verification, incident records and recovery. Use the original local directory and synthetic evidence only.",
      "Phần bổ trợ phòng vệ: kiểm tra, hồ sơ sự cố và khôi phục. Chỉ dùng danh bạ cục bộ và dữ liệu giả lập.",
    ),
    source:
      "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html",
    theory: p(
      "Administrative controls reduce the likelihood and impact of unauthorized changes. Start from a declared baseline, including the approved version, expected access roles and data inventory. A recovery is useful only when the restored copy is checked against that baseline. Logs support investigation but usually record only what the application observed; do not equate a timestamp or user label with attribution. Retain evidence without recording secrets.",
      "Kiểm soát quản trị giúp giảm khả năng và tác động của thay đổi không được phép. Bắt đầu từ bản chuẩn đã công bố: phiên bản duyệt, vai trò có quyền và danh mục dữ liệu. Khôi phục chỉ hữu ích khi bản đưa về được đối chiếu với chuẩn đó. Nhật ký giúp điều tra nhưng chủ yếu ghi điều ứng dụng quan sát; không suy danh tính chỉ từ mốc giờ hay tên tài khoản. Lưu bằng chứng nhưng không ghi bí mật.",
    ),
    trace: [
      [
        p("Baseline", "Chuẩn ban đầu"),
        p(
          "Approved revision and expected route/data set",
          "Phiên bản duyệt và tập trang, dữ liệu dự kiến",
        ),
      ],
      [
        p("Evidence", "Bằng chứng"),
        p(
          "Synthetic event and a separately restored copy",
          "Sự kiện giả lập và bản khôi phục riêng",
        ),
      ],
      [
        p("Decision", "Quyết định"),
        p(
          "Compare behavior and scope before release",
          "Đối chiếu hành vi và phạm vi trước khi mở lại",
        ),
      ],
    ],
    example: p(
      "A restored directory opens, but a service room differs from the approved record. The successful page load proves only availability. Compare normalized records and the route behavior before declaring recovery. Keep the candidate on hold until the cause is understood or the known-good copy is verified.",
      "Danh bạ khôi phục mở được nhưng một phòng dịch vụ khác hồ sơ đã duyệt. Mở được chỉ chứng minh trang phục vụ. So bản ghi chuẩn hóa và hành vi đường dẫn trước khi kết luận đã phục hồi. Tiếp tục giữ bản ứng viên cho đến khi hiểu sai khác hoặc kiểm đúng bản chuẩn.",
    ),
    task: p(
      "Run the local restore checker on the supplied synthetic files. If version and count match but the room differs, what can you conclude, and what additional evidence should you preserve?",
      "Chạy trình kiểm khôi phục trên tệp giả lập đã cho. Nếu phiên bản và số dòng đúng nhưng khác phòng, có thể kết luận gì và cần giữ thêm bằng chứng nào?",
    ),
    solution: p(
      "Recovery is not yet verified because content differs despite matching summary counts. Preserve both copies, the stable record ID, the expected and actual values and the verification output. Do not ascribe the difference to a person from these facts alone.",
      "Chưa xác minh phục hồi hoàn chỉnh vì nội dung khác dù số dòng khớp. Giữ hai bản, mã bản ghi, giá trị dự kiến, giá trị thấy được và đầu ra kiểm tra. Các dữ liệu này chưa đủ quy thay đổi cho một cá nhân.",
    ),
  },
} satisfies Record<string, Opening>;

export type WebOpeningKey = keyof typeof webOpeningDepth;
export const webOpeningPdf = (key: WebOpeningKey, lang: 0 | 1) =>
  `/course-materials/further-reading/web-study-${key}-${lang ? "vi" : "en"}.pdf`;

export function webOpeningBody(
  key: WebOpeningKey,
  lang: 0 | 1,
  download = true,
) {
  const item = webOpeningDepth[key];
  return [
    lang
      ? "## Trình tự và điểm cần nắm"
      : "## Study sequence and key distinctions",
    item.theory[lang],
    [
      lang ? "| Bước | Việc cần kiểm |" : "| Step | What to verify |",
      "| --- | --- |",
      ...item.trace.map(
        ([step, evidence]) => `| ${step[lang]} | ${evidence[lang]} |`,
      ),
    ].join("\n"),
    lang ? "## Ví dụ có lời giải" : "## Worked example",
    item.example[lang],
    independentPractice([item.task, item.solution], lang),
    lang ? "## Đọc trước khi thực hành" : "## Read before the workshop",
    `${item.chapter[lang]} [Source](${item.source})` +
      (key === "defense"
        ? ""
        : ` · [${lang ? "Mục lục giáo trình" : "Textbook contents"}](${textbook})`),
    download &&
      (lang
        ? `[Tải tài liệu do khóa học biên soạn (PDF tiếng Việt)](${webOpeningPdf(key, lang)})`
        : `[Download original course notes (English PDF)](${webOpeningPdf(key, lang)})`),
  ]
    .filter(Boolean)
    .join("\n\n");
}

export const webOpeningId = (key: WebOpeningKey) =>
  `${webCourseId}-${key}-${key}-introduction`;
