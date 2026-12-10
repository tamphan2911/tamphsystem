import { cssSources } from "./css-foundations";
import { chapterPractice, p, webLesson, webPractice } from "./model";

const mdn = "https://developer.mozilla.org/en-US/docs/Web/API/";
export const asyncSources = {
  nodes: mdn + "Document/createElement",
  text: mdn + "Node/textContent",
  fetch: mdn + "Fetch_API/Using_Fetch",
};

export const domFoundations = [
  webLesson({
    key: "create-nodes-and-assign-their-text",
    title: p(
      "DOM nodes, list structure and text content",
      "Nút DOM, cấu trúc danh sách và nội dung chữ",
    ),
    theory: [
      p(
        "The DOM is the browser's in-memory representation of a document. A program can create an element before inserting it into the page. Use an element for structure and a text value for the service label.",
        "DOM là biểu diễn tài liệu trong bộ nhớ của trình duyệt. Chương trình có thể tạo phần tử trước khi đưa vào trang. Dùng phần tử cho cấu trúc và giá trị văn bản cho nhãn dịch vụ.",
      ),
      p(
        "Create a list item with document.createElement, assign its textContent, then insert it in the existing ul. Replace the previous items when refreshing, so rendering the same records twice does not duplicate them.",
        "Tạo một mục danh sách bằng document.createElement, gán textContent rồi đưa vào ul đã có. Mỗi lần tải lại, thay các mục cũ để hiển thị cùng bản ghi hai lần không làm lặp dòng.",
      ),
      p(
        "Text assignment does not create links or headings from the supplied string. If a feature genuinely needs those structures, create the appropriate element explicitly and define which fields it accepts.",
        "Gán văn bản không tự tạo liên kết hay tiêu đề từ chuỗi đã nhận. Nếu tính năng thực sự cần cấu trúc đó, hãy tạo phần tử phù hợp một cách tường minh và xác định trường dữ liệu nào được dùng.",
      ),
    ],
    source: [
      asyncSources.nodes,
      p(
        "Find the example that creates an element before attaching it to the page.",
        "Tìm ví dụ tạo phần tử rồi mới gắn vào trang.",
      ),
    ],
    worked: p(
      'A record whose label is "Library: use entrance A" and room is "A1" becomes one li containing Library: use entrance A (A1). The ul and its accessible name already exist in HTML.',
      'Bản ghi có nhãn "Thư viện: đi lối A" và phòng "A1" trở thành một li chứa Thư viện: đi lối A (A1). Khung ul và tên trợ năng đã có từ HTML.',
    ),
    contrast: p(
      "Appending on every refresh would show the same notice twice; replacing the children makes the list represent the current response.",
      "Nếu lần nào cũng nối thêm, cùng một thông báo có thể hiện hai lần. Thay các phần tử con để danh sách phản ánh lần tải hiện tại.",
    ),
    practice: [
      p(
        "Run the downloads in the workshop. Load notices twice and count list items after each load.",
        "Chạy các tệp theo bài thực hành. Tải thông báo hai lần và đếm số mục sau mỗi lần.",
      ),
      p(
        "The initial file has two records, so each completed load shows two items. The second render replaces the first.",
        "Tệp ban đầu có hai bản ghi nên mỗi lần tải xong đều có hai mục. Lần hiển thị thứ hai thay lần đầu.",
      ),
    ],
    check: [
      p(
        "Which change keeps a fresh list from accumulating previous results?",
        "Thay đổi nào khiến danh sách mới không tích lũy kết quả cũ?",
      ),
      p(
        "Replace its old child nodes with the newly created items.",
        "Thay các phần tử con cũ bằng mục vừa tạo.",
      ),
      p(
        "Append to the current list without checking it.",
        "Nối thêm vào danh sách mà không kiểm dữ liệu cũ.",
      ),
      p(
        "Change the page title on every request.",
        "Đổi tên trang sau mỗi yêu cầu.",
      ),
    ],
    explanation: p(
      "Replacement keeps the rendered list aligned with the current response.",
      "Thay các mục giúp danh sách hiển thị khớp dữ liệu hiện tại.",
    ),
  }),
  webLesson({
    key: "separate-http-success-from-decoded-data",
    title: p(
      "Fetch, the response status and decoding",
      "Fetch, trạng thái phản hồi và giải mã dữ liệu",
    ),
    theory: [
      p(
        "Fetch starts an asynchronous request. Its promise normally resolves to a Response after the headers are available, including an HTTP error response such as 404. Reading its body as JSON is another asynchronous step.",
        "Fetch bắt đầu một yêu cầu bất đồng bộ. Promise thường trả đối tượng Response khi nhận phần đầu phản hồi, kể cả khi máy chủ trả lỗi HTTP như 404. Đọc nội dung thành JSON là một bước bất đồng bộ khác.",
      ),
      p(
        "Await fetch, check response.ok, then await response.json. Check the decoded structure before rendering. In the course directory, a valid list contains records with a label in the page language and a room string.",
        "Chờ fetch, kiểm response.ok, rồi chờ response.json. Kiểm cấu trúc đã đọc trước khi hiển thị. Danh sách hợp lệ của bài gồm bản ghi có nhãn theo ngôn ngữ trang và phòng dạng chuỗi.",
      ),
      p(
        "A successful HTTP response is not proof of the expected structure. The empty array is a valid response, not a failure. An absent file or a different structure is a different result and should not be reported as no notices.",
        "HTTP thành công không chứng minh cấu trúc đúng. Mảng rỗng là phản hồi hợp lệ, không phải lỗi. Thiếu tệp hoặc sai cấu trúc là kết quả khác, không nên báo là không có thông báo.",
      ),
    ],
    source: [
      asyncSources.fetch,
      p(
        "Read Checking response status and Reading the response body.",
        "Đọc hai phần kiểm trạng thái phản hồi và đọc nội dung phản hồi.",
      ),
    ],
    worked: p(
      "The original file replies 200 and decodes to two records. The empty fixture also replies 200 but decodes to []. Temporarily removing the file yields 404, even though fetch still supplies a Response.",
      "Tệp gốc trả 200 và đọc được hai bản ghi. Tệp rỗng cũng trả 200 nhưng đọc được []. Tạm bỏ tệp sẽ nhận 404 dù fetch vẫn trả một Response.",
    ),
    contrast: p(
      "Treating both 404 and [] as the same would hide whether there really were no notices or the directory could not read them.",
      "Coi 404 và [] giống nhau sẽ che mất khác biệt giữa thật sự không có thông báo và không đọc được thông báo.",
    ),
    practice: [
      p(
        "In the workshop, use the empty fixture and then remove the served JSON file. Record the response status and feedback for both.",
        "Trong bài thực hành, dùng tệp rỗng rồi tạm bỏ tệp JSON đang phục vụ. Ghi trạng thái phản hồi và thông báo ở cả hai lần.",
      ),
      p(
        "The empty fixture gives 200 and no notices. The missing file gives 404 and an error with a retry option.",
        "Tệp rỗng trả 200 và báo không có thông báo. Tệp thiếu trả 404 và báo lỗi để thử lại.",
      ),
    ],
    check: [
      p(
        "Is a 404 necessarily a rejected fetch promise?",
        "404 có nhất thiết làm promise của fetch bị từ chối không?",
      ),
      p(
        "No; check the returned Response status.",
        "Không; cần kiểm trạng thái của Response.",
      ),
      p(
        "Yes; the caller cannot inspect the response.",
        "Có; bên gọi không thể xem phản hồi.",
      ),
      p(
        "Only if the displayed list is empty.",
        "Chỉ khi danh sách hiển thị đang rỗng.",
      ),
    ],
    explanation: p(
      "HTTP error statuses can arrive in ordinary Response objects.",
      "Trạng thái lỗi HTTP vẫn có thể nằm trong một đối tượng Response thông thường.",
    ),
  }),
  webLesson({
    key: "design-loading-empty-success-and-error-states",
    title: p(
      "Loading, empty, success and retry states",
      "Các trạng thái đang tải, rỗng, thành công và thử lại",
    ),
    theory: [
      p(
        "A request state tells users what the interface knows now. Pending means the operation has not finished. Empty means it finished with no records. Error means the application cannot provide the current records.",
        "Trạng thái yêu cầu cho biết giao diện đang có thông tin gì. Đang tải nghĩa là thao tác chưa xong. Rỗng nghĩa là đã hoàn tất nhưng không có bản ghi. Lỗi nghĩa là ứng dụng chưa cung cấp được dữ liệu hiện tại.",
      ),
      p(
        "Set loading before awaiting a response and expose that state in an existing status region. Ignore duplicate activation while pending. On every terminal path, restore the control's ability to request again and update the visible text.",
        "Đặt trạng thái đang tải trước khi chờ phản hồi, rồi hiện trong vùng trạng thái có sẵn. Bỏ qua thao tác lặp khi đang chờ. Khi hoàn tất theo bất kỳ nhánh nào, cho dùng lại nút và cập nhật chữ hiển thị.",
      ),
      p(
        "An aria-disabled state communicates that an operation is temporarily unavailable; it does not stop events itself. In this lab the code ignores the second activation while keeping the initiating button focusable.",
        "aria-disabled cho biết tạm thời không thể thao tác, nhưng không tự chặn sự kiện. Trong bài này, mã bỏ qua lần kích hoạt thứ hai và vẫn giữ nút trong thứ tự tiêu điểm.",
      ),
    ],
    source: [
      asyncSources.fetch,
      p(
        "Follow the await sequence and identify where the UI should show pending and error.",
        "Lần theo các bước await rồi xác định khi nào giao diện báo đang chờ hoặc bị lỗi.",
      ),
    ],
    worked: p(
      "On Load notices, the status changes immediately to loading and the old list clears. The response leads to loaded, empty or retry text. The same button works again after each outcome.",
      "Khi bấm Tải thông báo, trạng thái chuyển ngay sang đang tải và xóa danh sách cũ. Phản hồi dẫn đến báo đã tải, báo rỗng hoặc yêu cầu thử lại. Nút dùng được trở lại sau mọi kết quả.",
    ),
    contrast: p(
      "Loading on a fast local server can be too brief to see. DevTools throttling lets you inspect it without adding an artificial delay to the code.",
      "Máy chủ cục bộ có thể tải nhanh đến mức khó thấy trạng thái chờ. Dùng chế độ giới hạn tốc độ trong DevTools để quan sát mà không thêm độ trễ vào mã.",
    ),
    practice: [
      p(
        "Throttle the network, refresh notices with Enter, and press Enter again before it completes. Record how many notice requests appear for the two activations.",
        "Giới hạn tốc độ mạng, dùng Enter tải thông báo rồi nhấn Enter lần nữa trước khi xong. Ghi có bao nhiêu yêu cầu tải thông báo cho hai lần kích hoạt.",
      ),
      p(
        "One request appears while the operation is pending. The next activation after completion may start a new request.",
        "Chỉ có một yêu cầu trong thời gian đang chờ. Lần kích hoạt sau khi hoàn tất có thể bắt đầu yêu cầu mới.",
      ),
    ],
    check: [
      p(
        "What should be true after an error if users must be able to retry?",
        "Sau khi lỗi, điều gì phải đúng để người dùng thử lại?",
      ),
      p(
        "The button can start another request.",
        "Nút có thể bắt đầu yêu cầu khác.",
      ),
      p(
        "Keep the control permanently in its pending state.",
        "Giữ điều khiển ở trạng thái đang chờ vĩnh viễn.",
      ),
      p(
        "Report the result as a successful empty response.",
        "Báo kết quả là phản hồi rỗng thành công.",
      ),
    ],
    explanation: p(
      "Error and retry are distinct from pending; clear the pending guard when the attempt ends.",
      "Lỗi và thử lại khác với đang chờ; khi yêu cầu kết thúc phải bỏ chặn thao tác.",
    ),
  }),
];

export const asyncFiles = (lang: "en" | "vi") =>
  [
    `async-directory${lang === "vi" ? "-vi" : ""}.html.txt`,
    "responsive-directory.css.txt",
    "directory-notices.mjs.txt",
    "directory-notices.json",
    "directory-notices-empty.json",
  ] as const;
const links = (locale: "en" | "vi") =>
  asyncFiles(locale)
    .map((name) => `[${name}](${webPractice}/${name})`)
    .join(" · ");

export const asyncWorkshop = webLesson({
  key: "load-notices-and-recover-from-an-error",
  title: p(
    "Workshop: Load local notices and recover after an error",
    "Thực hành: Tải thông báo cục bộ và phục hồi sau lỗi",
  ),
  workshop: true,
  theory: [
    p(
      "An interface shows state and data together. The notice list is the rendered result; the status explains whether that result is pending, populated, empty or unavailable.",
      "Giao diện thể hiện trạng thái cùng dữ liệu. Danh sách là kết quả hiển thị; vùng trạng thái giải thích đang chờ, đã có dữ liệu, không có dữ liệu hay chưa đọc được.",
    ),
    p(
      "Change one condition at a time and use Network alongside the visible text. A 200 response with [] must differ from 404. Restore the source and request again to check recovery without a reload.",
      "Mỗi lần chỉ đổi một điều kiện và đối chiếu bảng Network với chữ trên trang. Phản hồi 200 có [] phải khác 404. Khôi phục tệp rồi yêu cầu lại để kiểm hồi phục mà không phải tải lại trang.",
    ),
    p(
      "The exercise only reads a fictional local file. It demonstrates request handling; it does not create an admin endpoint or write anything on submission.",
      "Bài chỉ đọc tệp giả lập cục bộ. Mục tiêu là xử lý yêu cầu, không tạo điểm cuối quản trị và không ghi dữ liệu khi thao tác.",
    ),
  ],
  source: [
    asyncSources.text,
    p(
      "Compare assigning textContent with inserting interpreted HTML.",
      "So việc gán textContent với chèn nội dung để trình duyệt hiểu thành HTML.",
    ),
  ],
  worked: p(
    `${links("en")}\n\n1. In a new folder rename the first three sources notices.html, directory.css and directory-notices.mjs. Leave the two JSON filenames unchanged. Run python -m http.server 8765 --bind 127.0.0.1 in that folder (use py on Windows if needed) and open http://127.0.0.1:8765/notices.html.\n2. Use Tab and Enter on Load notices. The original file gives two notices. Reload the notices, not the page, and check there are still exactly two. Turn on network throttling to see the loading message.\n3. Keep a copy of the original JSON. Replace the contents of directory-notices.json with the empty fixture's contents and load again. Expect 200, zero rows and the empty message.\n4. Temporarily rename directory-notices.json. Load again and record 404 and the retry message. Restore the original file and retry. Expect 200 and the original two notices; the button remains usable.`,
    `${links("vi")}\n\n1. Trong thư mục mới, đổi tên ba tệp đầu thành notices.html, directory.css và directory-notices.mjs. Giữ tên hai tệp JSON. Tại thư mục đó chạy python -m http.server 8765 --bind 127.0.0.1 (có thể dùng py trên Windows), rồi mở http://127.0.0.1:8765/notices.html.\n2. Dùng Tab và Enter ở nút Tải thông báo. Tệp gốc cho hai thông báo. Bấm tải lại thông báo, không tải lại trang, rồi kiểm vẫn đúng hai mục. Bật giới hạn tốc độ mạng để nhìn thấy trạng thái đang tải.\n3. Giữ một bản JSON ban đầu. Thay nội dung directory-notices.json bằng nội dung tệp rỗng rồi tải lại thông báo. Cần thấy 200, không có mục nào và hiện thông báo rỗng.\n4. Tạm đổi tên directory-notices.json. Tải lại thông báo và ghi 404 cùng lời nhắc thử lại. Khôi phục tệp ban đầu rồi thử lại. Cần thấy 200, hai thông báo ban đầu và nút vẫn dùng được.`,
  ),
  contrast: p(
    "If the file has valid JSON but is an object instead of an array, the request may succeed while the application reports an unexpected format.",
    "Nếu tệp là JSON hợp lệ nhưng chứa đối tượng thay vì mảng, yêu cầu có thể thành công mà ứng dụng vẫn báo sai cấu trúc.",
  ),
  practice: [
    p(
      'Add a third notice for Printing in room B2. In English use "Printing: ask for A4 paper"; in Vietnamese use "Dịch vụ in: hỏi giấy A4". Load again and verify an exact third list item in the active language. Rename the JSON, check error, and restore the amended file. Hand in your JSON and a table recording initial, empty, unavailable and recovered states.',
      'Thêm thông báo thứ ba cho Dịch vụ in ở phòng B2. Dùng tiếng Anh "Printing: ask for A4 paper" và tiếng Việt "Dịch vụ in: hỏi giấy A4". Tải lại và kiểm có đúng mục thứ ba theo ngôn ngữ trang. Đổi tên tệp để kiểm lỗi rồi phục hồi tệp đã sửa. Nộp JSON và bảng ghi trạng thái ban đầu, rỗng, không đọc được và phục hồi.',
    ),
    p(
      'Add an object with label.en and label.vi as specified and room set to "B2". The initial state has two rows, the empty state zero, the unavailable state reports retry, and the recovered amended state has three rows. Use Ctrl+C to stop the local server.',
      'Thêm đối tượng có label.en và label.vi đúng như đề, room là "B2". Ban đầu có hai mục; trạng thái rỗng không có mục; khi thiếu tệp có lời nhắc thử lại; sau khi khôi phục tệp mới có ba mục. Dùng Ctrl+C để dừng máy chủ.',
    ),
  ],
  check: [
    p(
      "Which result demonstrates recovery from the missing-file state?",
      "Kết quả nào cho thấy đã phục hồi sau khi thiếu tệp?",
    ),
    p(
      "The same control loads the restored file and shows three amended records.",
      "Cùng nút tải được tệp đã khôi phục và hiện ba mục đã sửa.",
    ),
    p(
      "The error message persists while the URL stays unchanged.",
      "Thông báo lỗi vẫn còn và URL không đổi.",
    ),
    p(
      "The empty fixture loads but the amended file is never tried.",
      "Tệp rỗng tải được nhưng chưa thử tệp đã sửa.",
    ),
  ],
  explanation: p(
    "Recovery includes a new successful request and rendering the restored data.",
    "Phục hồi gồm một yêu cầu mới thành công và hiển thị dữ liệu đã khôi phục.",
  ),
});

export const asyncPractice = chapterPractice(
  "dom-async-practice",
  p(
    "Practice: Explain the notice-loading states",
    "Luyện tập: giải thích các trạng thái tải thông báo",
  ),
  [
    [
      p(
        "Why can HTTP 200 still lead to an error message?",
        "Vì sao HTTP 200 vẫn có thể hiện thông báo lỗi?",
      ),
      p(
        "HTTP succeeded, but JSON decoding or the app's format check can still fail.",
        "Yêu cầu HTTP thành công nhưng việc đọc JSON hoặc kiểm cấu trúc có thể thất bại.",
      ),
    ],
    [
      p(
        "What changes between a [] response and a missing file?",
        "Phản hồi [] khác gì với tệp bị thiếu?",
      ),
      p(
        "An empty array intentionally contains no rows. A missing file provides no valid data for the application to interpret.",
        "Mảng rỗng có nghĩa không có bản ghi. Thiếu tệp khiến ứng dụng không có dữ liệu hợp lệ để đọc.",
      ),
    ],
    [
      p(
        "Why use a persistent status region and not move focus on every result?",
        "Vì sao giữ vùng trạng thái có sẵn và không dời tiêu điểm mỗi lần có kết quả?",
      ),
      p(
        "The update explains what happened while the user remains on the control for retry or comparison.",
        "Thông báo giải thích kết quả trong khi người dùng vẫn ở nút để thử lại hoặc đối chiếu.",
      ),
    ],
  ],
  [
    asyncSources.fetch,
    p("Revisit response handling in MDN", "Ôn xử lý phản hồi trong MDN"),
  ],
);
