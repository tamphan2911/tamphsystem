import { jsFiles, jsSources } from "./js-foundations";
import { chapterPractice, p, webLesson, webPractice } from "./model";

const mdn = "https://developer.mozilla.org/en-US/docs/";
export const browserSources = {
  modules: mdn + "Web/JavaScript/Guide/Modules",
  submit: mdn + "Web/API/HTMLFormElement/submit_event",
  number: mdn + "Web/API/HTMLInputElement/valueAsNumber",
  status: mdn + "Web/Accessibility/ARIA/Reference/Roles/status_role",
  jquery: "https://api.jquery.com/on/",
};

export const jsBrowserLessons = [
  webLesson({
    key: "attach-a-module-without-removing-the-fallback",
    title: p(
      "Browser modules and progressive enhancement",
      "Mô-đun trình duyệt và cách bổ sung dần chức năng",
    ),
    theory: [
      p(
        "A browser module imports named bindings from another module. The DOM represents the current page as objects; modules may read those objects, but a function that only accepts values does not need the DOM. Progressive enhancement starts with usable HTML and adds behavior when the required pieces load.",
        "Mô-đun trình duyệt nhập các tên đã xuất từ mô-đun khác. DOM biểu diễn trang hiện tại bằng các đối tượng. Mô-đun có thể đọc chúng, nhưng hàm chỉ nhận giá trị thì không cần DOM. Cách bổ sung dần chức năng bắt đầu bằng HTML dùng được rồi thêm hành vi khi các phần cần thiết đã tải.",
      ),
      p(
        "Serve the practice from loopback rather than opening an HTML file directly. A module script in head runs after HTML parsing unless async changes that behavior. The directory module queries its form and installs listeners only when it finds the expected elements.",
        "Phục vụ bài thực hành từ máy chủ cục bộ thay vì mở thẳng tệp HTML. Mô-đun trong head chạy sau khi phân tích HTML, trừ khi async thay đổi cách chạy. Mô-đun danh mục tìm biểu mẫu và chỉ gắn bộ lắng nghe khi tìm đủ các phần tử cần thiết.",
      ),
      p(
        "A missing import prevents the module from running. Keep the timetable, labels and GET form in HTML so they remain usable without the script. The fallback sends the selected values to the same static page; it does not calculate a personalized result.",
        "Thiếu tệp nhập thì mô-đun không chạy. Hãy giữ bảng giờ, nhãn và biểu mẫu GET ngay trong HTML để vẫn dùng được khi thiếu mã. Phương án dự phòng gửi các giá trị đã chọn về cùng trang tĩnh, không tính kết quả riêng.",
      ),
    ],
    source: [
      browserSources.modules,
      p(
        "Read how modules are applied to an HTML page and why a local server matters.",
        "Đọc cách gắn mô-đun vào HTML và lý do cần máy chủ cục bộ.",
      ),
    ],
    worked: p(
      "The HTML loads directory-behavior.mjs as a module. Its first line imports serviceStatus from directory-hours.mjs using a relative URL. The hour rules remain identical to the Node.js exercise.",
      "HTML nạp directory-behavior.mjs dưới dạng mô-đun. Dòng đầu nhập serviceStatus từ directory-hours.mjs bằng đường dẫn tương đối. Quy tắc giờ giữ nguyên như bài Node.js.",
    ),
    contrast: p(
      "A timetable drawn only by the module would disappear when the script fails. This directory's timetable is present in the original HTML.",
      "Nếu chỉ mô-đun mới vẽ bảng giờ, bảng sẽ biến mất khi mã lỗi. Danh mục này có sẵn bảng giờ trong HTML.",
    ),
    practice: [
      p(
        "Use the chapter workshop and disable JavaScript in DevTools. Submit the library at hour 8, and identify one feature that remains and one enhancement that is absent. Re-enable JavaScript afterward.",
        "Dùng bài thực hành và tắt JavaScript trong DevTools. Gửi lựa chọn thư viện lúc 8 giờ, rồi nêu một chức năng vẫn còn và một phần bổ sung không xuất hiện. Bật lại JavaScript sau khi thử.",
      ),
      p(
        "The timetable remains available and the form adds service=library and visit-hour=8 to the URL. There is no in-page message while JavaScript is disabled.",
        "Bảng giờ vẫn dùng được và biểu mẫu thêm service=library, visit-hour=8 vào URL. Khi tắt JavaScript, không có thông báo ngay trong trang.",
      ),
    ],
    check: [
      p(
        "What is expected when the module fails to load?",
        "Điều gì phải xảy ra khi mô-đun không tải được?",
      ),
      p(
        "The timetable and native form remain available.",
        "Bảng giờ và biểu mẫu mặc định vẫn dùng được.",
      ),
      p(
        "The page removes every service row.",
        "Trang xóa hết các hàng dịch vụ.",
      ),
      p(
        "The browser automatically runs the missing import from the file name.",
        "Trình duyệt tự thực thi tệp nhập còn thiếu dựa vào tên.",
      ),
    ],
    explanation: p(
      "The HTML contains the timetable and form independently of the module.",
      "Bảng và biểu mẫu nằm sẵn trong HTML, độc lập với mô-đun.",
    ),
  }),
  webLesson({
    key: "handle-submit-and-keep-native-validation",
    title: p(
      "Form events, numeric input and default actions",
      "Sự kiện biểu mẫu, giá trị số và hành vi mặc định",
    ),
    theory: [
      p(
        "An event reports a browser interaction. A form's submit event represents a valid submission attempt and can follow a button activation or the Enter key in a field. A click listener on a particular button is not the form's submission contract.",
        "Sự kiện báo một tương tác trong trình duyệt. Sự kiện submit của biểu mẫu đại diện cho lần gửi hợp lệ và có thể đến từ kích hoạt nút hoặc nhấn Enter trong ô nhập. Bộ lắng nghe click trên một nút không phải là quy tắc chung để gửi biểu mẫu.",
      ),
      p(
        "Use addEventListener on the form. Read the number input with valueAsNumber and call the pure schedule function. If there is a translated result to display, preventDefault stops the GET navigation and textContent writes the result as text.",
        "Dùng addEventListener trên biểu mẫu. Đọc ô số bằng valueAsNumber rồi gọi hàm lịch không sửa trang. Nếu có kết quả đã dịch, preventDefault dừng điều hướng GET và textContent ghi kết quả dưới dạng văn bản.",
      ),
      p(
        "An empty number input has no usable numeric value. Native required, min, max and step checks run before a normal submit event; the pure function still checks its own input because callers other than this form can use it. preventDefault neither inserts data nor serves as receiving-application validation.",
        "Ô số bỏ trống không có giá trị số dùng được. Trình duyệt kiểm required, min, max và step trước sự kiện submit thông thường. Hàm vẫn tự kiểm đầu vào vì bên gọi khác có thể dùng nó. preventDefault không lưu dữ liệu và không thay cho kiểm dữ liệu ở ứng dụng nhận.",
      ),
    ],
    source: [
      browserSources.submit,
      p(
        "Compare a submit event with an invalid submission attempt.",
        "Phân biệt sự kiện submit với lần gửi bị chặn vì dữ liệu không hợp lệ.",
      ),
    ],
    worked: p(
      "Select Library, enter 8, and press Enter. The form listener receives the event, passes numeric 8 to serviceStatus, prevents navigation and displays the local result.",
      "Chọn Thư viện, nhập 8 và nhấn Enter. Bộ lắng nghe của biểu mẫu nhận sự kiện, chuyển số 8 vào serviceStatus, dừng điều hướng rồi hiện kết quả cục bộ.",
    ),
    contrast: p(
      "Entering 8.5 violates the whole-hour constraint. The browser blocks submission before the form listener runs.",
      "Nhập 8,5 không thỏa điều kiện giờ nguyên. Trình duyệt chặn lần gửi trước khi bộ lắng nghe của biểu mẫu chạy.",
    ),
    practice: [
      p(
        "On the workshop page, try a blank value, hour 8, and hour 17. Observe whether the input is valid, whether the URL changes, and which message is rendered.",
        "Trên trang thực hành, thử để trống, nhập 8 và nhập 17 giờ. Ghi ô nhập có hợp lệ không, URL có đổi không và hiện thông báo nào.",
      ),
      p(
        "Blank is blocked by required. Both 8 and 17 are valid for the form; the library is open at 8 and closed at 17. The enhanced path stays on the same URL.",
        "Ô trống bị required chặn. Cả 8 và 17 đều hợp lệ trong biểu mẫu; thư viện mở lúc 8 và đóng lúc 17. Khi mã chạy, URL không đổi.",
      ),
    ],
    check: [
      p(
        "Which property reads the hours field as a number in this form?",
        "Thuộc tính nào đọc ô giờ dưới dạng số trong biểu mẫu này?",
      ),
      p("valueAsNumber", "valueAsNumber"),
      p("name", "name"),
      p("textContent", "textContent"),
    ],
    explanation: p(
      "valueAsNumber returns a numeric value for a valid number field rather than the string returned by value.",
      "valueAsNumber trả giá trị số khi ô có số hợp lệ, khác với chuỗi do value trả về.",
    ),
  }),
  webLesson({
    key: "show-feedback-without-moving-focus",
    title: p(
      "Status messages and accessible feedback",
      "Thông báo trạng thái không làm mất tiêu điểm",
    ),
    theory: [
      p(
        "A status region is a named role for advisory updates that can be announced without moving focus. Keep the empty region in the document before updating it. An accessible label identifies a control; a status message reports what just happened.",
        "Vùng trạng thái dùng để báo thông tin không khẩn cấp mà không cần chuyển tiêu điểm. Đặt sẵn vùng rỗng trong tài liệu trước khi cập nhật. Nhãn cho biết điều khiển dùng để làm gì; thông báo trạng thái nói điều gì vừa xảy ra.",
      ),
      p(
        "Use the same stable result codes in both languages and keep translated text with the localized HTML. Write plain text to the existing role=status element. On input change, clear the previous result so it cannot be mistaken for the result of the new selection.",
        "Dùng chung mã kết quả cho hai ngôn ngữ và đặt bản dịch trong HTML tương ứng. Ghi văn bản thuần vào phần tử đã có role=status. Khi đầu vào đổi, xóa kết quả trước để không bị hiểu nhầm là kết quả của lựa chọn mới.",
      ),
      p(
        "A role and visible screen message do not prove every screen reader announces the same words at the same time. Inspect the role and content, verify focus separately, and try representative assistive technology when available.",
        "Có vai trò và thấy thông báo trên màn hình chưa chứng minh mọi trình đọc màn hình thông báo giống nhau. Kiểm vai trò và nội dung, kiểm tiêu điểm riêng rồi thử công nghệ hỗ trợ đại diện nếu có.",
      ),
    ],
    source: [
      browserSources.status,
      p(
        "Check the description of polite updates and focus behavior.",
        "Xem cách cập nhật không khẩn cấp và cách giữ tiêu điểm.",
      ),
    ],
    worked: p(
      "After selecting hour 17 for the library, the status text says Closed at the selected hour. Changing the hour clears that result. Submitting 8 updates the same region, while a keyboard user can continue from the control used for submission.",
      "Sau khi chọn thư viện lúc 17 giờ, vùng trạng thái ghi dịch vụ đóng vào giờ đã chọn. Đổi giờ thì xóa kết quả cũ. Gửi 8 giờ cập nhật cùng vùng; người dùng bàn phím vẫn tiếp tục từ điều khiển đã dùng để gửi.",
    ),
    contrast: p(
      "Moving focus to the result each time may interrupt a visitor who is comparing several hours in succession.",
      "Tự chuyển tiêu điểm sang kết quả mỗi lần có thể làm gián đoạn người đang so sánh nhiều giờ liên tiếp.",
    ),
    practice: [
      p(
        "Use the hour input's Enter key to get a result. Then change the number but do not submit. Check the status and the input focus.",
        "Dùng Enter ngay trong ô giờ để lấy kết quả. Sau đó đổi số nhưng chưa gửi. Kiểm trạng thái và tiêu điểm của ô.",
      ),
      p(
        "After the change the status is empty and the field can keep focus. The next submission reports the new result.",
        "Sau khi đổi số, vùng trạng thái rỗng và ô nhập vẫn có thể giữ tiêu điểm. Lần gửi kế tiếp hiện kết quả mới.",
      ),
    ],
    check: [
      p(
        "Why clear the old status on input change?",
        "Vì sao xóa thông báo cũ khi đầu vào đổi?",
      ),
      p(
        "It no longer describes the current selection.",
        "Nó không còn mô tả lựa chọn hiện tại.",
      ),
      p(
        "The browser cannot render the same region twice.",
        "Trình duyệt không thể hiển thị cùng vùng hai lần.",
      ),
      p(
        "Clearing it moves focus to the submit button.",
        "Xóa thông báo sẽ chuyển tiêu điểm đến nút gửi.",
      ),
    ],
    explanation: p(
      "A stale result can be read as if it referred to the newly chosen value.",
      "Người dùng có thể nhầm kết quả cũ là kết quả của giá trị vừa chọn.",
    ),
  }),
  webLesson({
    key: "compare-legacy-and-native-direct-handlers",
    title: p(
      "Reading a legacy jQuery handler and planning its replacement",
      "Đọc bộ xử lý jQuery cũ và chuẩn bị thay thế",
    ),
    theory: [
      p(
        "jQuery's direct .on call attaches an event handler to every element in a selection. The browser's addEventListener attaches a callback to one event target. For one known form on a local page, a native listener can cover the same direct submit event without a library.",
        "Lệnh .on trực tiếp của jQuery gắn bộ xử lý cho mọi phần tử trong tập đã chọn. addEventListener của trình duyệt gắn hàm cho một đích sự kiện. Với một biểu mẫu đã biết trên trang cục bộ, bộ lắng nghe chuẩn xử lý cùng sự kiện submit mà không cần thư viện.",
      ),
      p(
        "Read the old selector, event name, default action and callback inputs separately. Replace the direct selection with querySelector and guard a missing element. Then register the callback and test Enter, invalid fields, and the no-script fallback.",
        "Đọc riêng bộ chọn cũ, tên sự kiện, hành vi mặc định và đầu vào của hàm. Thay phép chọn trực tiếp bằng querySelector và xử lý trường hợp không tìm thấy. Sau đó gắn hàm rồi thử Enter, ô không hợp lệ và phương án khi không có mã.",
      ),
      p(
        "This translation applies to one direct handler. A delegated listener on a parent, multiple matched elements, and jQuery-specific event shortcuts require separate reasoning. Do not run both handlers on the same form during the comparison.",
        "Cách đổi này áp dụng cho một bộ xử lý trực tiếp. Gắn qua phần tử cha, chọn nhiều phần tử hoặc dùng lối tắt riêng của jQuery đều cần phân tích khác. Không chạy đồng thời cả hai bộ xử lý trên cùng biểu mẫu khi so sánh.",
      ),
    ],
    source: [
      browserSources.jquery,
      p(
        "Compare direct and delegated handlers in the .on reference; use only the direct pattern in this comparison.",
        "So bộ xử lý trực tiếp với bộ xử lý qua phần tử cha trong tài liệu .on; bài này chỉ dùng mẫu trực tiếp.",
      ),
    ],
    worked: p(
      'Read the legacy line without installing a dependency, then find the corresponding native line in the directory source. Both pass the submit event to handler; the native version first checks that the form exists.\n\n```js\n$("#visit-form").on("submit", handler); // Legacy, for comparison only\nform.addEventListener("submit", handler); // One known DOM element\n```',
      'Đọc dòng cũ mà không cần cài thư viện, rồi tìm dòng chuẩn tương ứng trong mã danh mục. Cả hai chuyển sự kiện submit cho handler; bản chuẩn kiểm có biểu mẫu trước.\n\n```js\n$("#visit-form").on("submit", handler); // Mã cũ để đối chiếu\nform.addEventListener("submit", handler); // Một phần tử DOM đã biết\n```',
    ),
    contrast: p(
      "A selector matching two forms would attach twice in jQuery. A single querySelector returns only the first match, so the two patterns are not interchangeable for that requirement.",
      "Bộ chọn khớp hai biểu mẫu sẽ gắn bộ xử lý lên cả hai khi dùng jQuery. Một lệnh querySelector chỉ trả phần tử khớp đầu tiên, nên hai cách không tương đương với yêu cầu đó.",
    ),
    practice: [
      p(
        "In the workbook, mark the element selection, event name and callback in each line. Then use the native workshop to verify one Enter submission and confirm only one status change.",
        "Trong ghi chú, đánh dấu phần chọn phần tử, tên sự kiện và hàm xử lý ở mỗi dòng. Sau đó dùng bản chuẩn của bài thực hành để thử gửi bằng Enter và xác nhận chỉ có một lần cập nhật kết quả.",
      ),
      p(
        "The selector is #visit-form, the event is submit, and the function in both examples is handler. In the supplied native module, the in-page result is set once for a valid Enter submission.",
        "Bộ chọn là #visit-form, sự kiện là submit và hàm trong cả hai ví dụ là handler. Trong mô-đun chuẩn được cung cấp, mỗi lần gửi hợp lệ bằng Enter đặt kết quả một lần.",
      ),
    ],
    check: [
      p(
        "What must you verify before replacing a direct jQuery selection with querySelector?",
        "Cần kiểm gì trước khi thay lệnh chọn trực tiếp jQuery bằng querySelector?",
      ),
      p(
        "That attaching only to the first match is the intended behavior.",
        "Việc chỉ gắn vào phần tử khớp đầu tiên là đúng yêu cầu.",
      ),
      p(
        "That querySelector loads jQuery automatically.",
        "querySelector tự nạp jQuery.",
      ),
      p(
        "That the event name is identical to the ID.",
        "Tên sự kiện trùng với id.",
      ),
    ],
    explanation: p(
      "The native selector returns one element, while a jQuery selection can contain many.",
      "Bộ chọn chuẩn này trả một phần tử, trong khi tập jQuery có thể chứa nhiều phần tử.",
    ),
  }),
];

export const browserFiles = (lang: "en" | "vi") =>
  [
    `behavior-directory${lang === "vi" ? "-vi" : ""}.html.txt`,
    "responsive-directory.css.txt",
    jsFiles(lang)[0],
    "directory-behavior.mjs.txt",
  ] as const;
const downloads = (lang: "en" | "vi") =>
  browserFiles(lang)
    .map((name) => `[${name}](${webPractice}/${name})`)
    .join(" · ");

export const jsBrowserWorkshop = webLesson({
  key: "connect-tested-logic-to-the-directory",
  title: p(
    "Workshop: Add opening-hour feedback in the browser",
    "Thực hành: Hiện kết quả giờ mở cửa trên trình duyệt",
  ),
  workshop: true,
  theory: [
    p(
      "An integration check follows the input from a named control through the existing function to the result shown to the visitor. A logic test alone does not check event wiring.",
      "Phép kiểm tích hợp lần theo dữ liệu từ điều khiển có tên qua hàm đã có đến kết quả người dùng thấy. Kiểm riêng hàm không xác nhận cách gắn sự kiện.",
    ),
    p(
      "Use the same accepted hours in the console and browser checks. Test the successful enhancement and the original HTML path independently. Record the returned result, the URL, and the focus after submission.",
      "Dùng cùng giờ hợp lệ để kiểm hàm và giao diện. Kiểm riêng lúc phần bổ sung chạy và lúc chỉ dùng HTML gốc. Ghi kết quả, URL và tiêu điểm sau lần gửi.",
    ),
    p(
      "The directory is local and synthetic. It does not book, store personal data, or retrieve real opening hours. Keep browser-specific rendering in directory-behavior.mjs and keep the scheduling function independent.",
      "Danh mục giả lập chỉ chạy trên máy. Bài không đặt lịch, không lưu thông tin cá nhân hay lấy giờ thật. Đặt mã hiển thị trong directory-behavior.mjs và giữ hàm lịch độc lập.",
    ),
  ],
  source: [
    browserSources.number,
    p(
      "Read what valueAsNumber returns when conversion is impossible.",
      "Đọc kết quả valueAsNumber khi không thể chuyển thành số.",
    ),
  ],
  worked: p(
    `${downloads("en")}\n\n1. Save the four sources in a new folder as directory.html, directory.css, directory-hours.mjs and directory-behavior.mjs, in that order. Use the original hours module for the first run.\n2. In that folder run python -m http.server 8765 --bind 127.0.0.1 (py can replace python on Windows). Open http://127.0.0.1:8765/directory.html and check both modules load in Network.\n3. Select Library, type 8 and press Enter in the hours field. Expect an open message with no navigation. Change to 17: the old result clears, then Enter shows closed. Try 24 and verify that native validation blocks it.\n4. Disable JavaScript in DevTools and reload. Submit library at 8 again. Verify the URL contains service=library and visit-hour=8, the timetable is visible, and there is no personalized message. Re-enable JavaScript and return to the base URL.`,
    `${downloads("vi")}\n\n1. Đặt bốn tệp trong thư mục mới, đổi tên lần lượt thành directory.html, directory.css, directory-hours.mjs và directory-behavior.mjs. Lần đầu dùng tệp giờ nguyên bản.\n2. Tại thư mục đó chạy python -m http.server 8765 --bind 127.0.0.1 (trên Windows có thể dùng py thay python). Mở http://127.0.0.1:8765/directory.html và kiểm trong Network xem cả hai mô-đun đã tải chưa.\n3. Chọn Thư viện, nhập 8 rồi nhấn Enter trong ô giờ. Trang báo mở cửa và không đổi URL. Đổi sang 17: thông báo cũ biến mất; nhấn Enter thì báo đóng cửa. Thử 24 và kiểm trình duyệt chặn lần gửi.\n4. Tắt JavaScript trong DevTools rồi tải lại. Gửi lựa chọn thư viện lúc 8 giờ. Kiểm URL có service=library và visit-hour=8, vẫn thấy bảng giờ và không có thông báo riêng. Bật lại JavaScript và mở lại URL gốc.`,
  ),
  contrast: p(
    "Alternatively rename directory-hours.mjs temporarily and reload without the cache. The import does not load, so the same HTML fallback applies. Restore the exact filename afterward.",
    "Có thể tạm đổi tên directory-hours.mjs rồi tải lại mà không dùng bộ nhớ đệm. Không tải được tệp nhập nên trang dùng phương án HTML như khi tắt mã. Xong thì trả đúng tên tệp.",
  ),
  practice: [
    p(
      "Add Printing (room B2, 10 to 15) to the hours data, select list, and timetable. Reuse the Node workshop tests. In Chrome, select printing and verify open at 10 and closed at 15 by pressing Enter. Record the message and URL in both cases. Submit the modified HTML, hours module and check output; the behavior module should not need a service-specific change.",
      "Thêm Dịch vụ in (phòng B2, 10 đến 15 giờ) vào dữ liệu giờ, danh sách chọn và bảng giờ. Dùng lại bộ kiểm của bài Node. Trong Chrome, chọn dịch vụ in rồi nhấn Enter để kiểm mở lúc 10 và đóng lúc 15. Ghi thông báo và URL ở cả hai trường hợp. Nộp HTML, mô-đun giờ đã sửa và kết quả kiểm; không cần thêm nhánh riêng cho dịch vụ in trong mô-đun giao diện.",
    ),
    p(
      "Use the ID printing in the data and as the option value. Add a table row whose header names Printing and whose data cells show B2 and 10:00 to 15:00. The existing generic messages apply; opening is inclusive and closing is exclusive. No valid enhanced submit navigates.",
      "Dùng mã printing trong dữ liệu lẫn value của option. Thêm hàng có tiêu đề Dịch vụ in, hai ô dữ liệu là B2 và 10:00 đến 15:00. Dùng lại thông báo chung; giờ mở được tính, giờ đóng không. Lần gửi hợp lệ khi mã chạy không đổi trang.",
    ),
  ],
  check: [
    p(
      "Which test catches a mismatch between the added option and its schedule record?",
      "Phép kiểm nào phát hiện option mới không khớp bản ghi giờ của nó?",
    ),
    p(
      "Select Printing, submit 10, and check for the expected open message.",
      "Chọn Dịch vụ in, gửi 10 và kiểm thông báo mở cửa.",
    ),
    p("Read only the table's caption.", "Chỉ đọc tên bảng."),
    p(
      "Compare button colors before and after the edit.",
      "So màu nút trước và sau khi sửa.",
    ),
  ],
  explanation: p(
    "That submission exercises the actual option value, data lookup and rendered result.",
    "Lần gửi này dùng giá trị option thực tế, tra dữ liệu rồi hiển thị kết quả.",
  ),
});

export const javascriptPractice = chapterPractice(
  "javascript-chapter-practice",
  p(
    "Chapter practice: From a function to a form",
    "Luyện tập cuối chương: từ hàm đến biểu mẫu",
  ),
  [
    [
      p(
        "Why test the exact closing hour in the pure function and again through the form?",
        "Vì sao kiểm đúng giờ đóng cả ở hàm riêng lẫn qua biểu mẫu?",
      ),
      p(
        "The function test checks the comparison. The browser check additionally verifies the selected service, value conversion, event wiring and displayed result.",
        "Phép kiểm hàm đối chiếu dấu so sánh. Phép kiểm trình duyệt còn xác nhận dịch vụ được chọn, việc đổi kiểu giờ, sự kiện và kết quả hiển thị.",
      ),
    ],
    [
      p(
        "A missing import leaves a visible timetable and the GET response works, but no status appears. Which layer failed?",
        "Một tệp nhập bị thiếu. Vẫn thấy bảng giờ và gửi GET được, nhưng không có thông báo. Phần nào đã không hoạt động?",
      ),
      p(
        "The browser enhancement failed to initialize. The independent HTML path still works.",
        "Phần bổ sung JavaScript không khởi chạy. Đường dùng HTML độc lập vẫn hoạt động.",
      ),
    ],
    [
      p(
        "What stays stable when you translate a result from English to Vietnamese?",
        "Khi dịch thông báo từ tiếng Anh sang tiếng Việt, phần nào giữ nguyên?",
      ),
      p(
        "Keep the return code and schedule logic the same. Translate only the user-facing text and keep the same form labels' associations.",
        "Giữ mã kết quả và quy tắc lịch. Chỉ dịch chữ người dùng đọc và giữ liên kết giữa nhãn với ô điều khiển.",
      ),
    ],
  ],
  [
    jsSources.book,
    p(
      "Review the book's DOM and events topics",
      "Ôn phần DOM và sự kiện trong giáo trình",
    ),
  ],
);
