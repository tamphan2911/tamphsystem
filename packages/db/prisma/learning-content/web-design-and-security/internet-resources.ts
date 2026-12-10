import { p, webLesson, webSources as s } from "./model";

export const internetResources = [
  webLesson({
    key: "resolve-relative-links-from-the-current-document",
    title: p(
      "Relative paths and the document address",
      "Đường dẫn tương đối và địa chỉ tài liệu",
    ),
    theory: [
      p(
        "An absolute URL includes the addressing scheme and destination. A root-relative URL begins with a slash and uses the current origin's root. A document-relative reference is resolved from the document's base URL, normally its address.",
        "URL tuyệt đối ghi đầy đủ giao thức và nơi đến. Đường dẫn bắt đầu bằng dấu gạch chéo lấy gốc của nguồn hiện tại. Tham chiếu tương đối theo tài liệu được tính từ URL cơ sở, thường là địa chỉ của chính tài liệu.",
      ),
      p(
        "Find the current directory portion of the document address first, then apply the reference. A name like hours.html stays in that directory. A leading slash starts at the root instead. A parent segment moves up one directory.",
        "Xác định phần thư mục trong địa chỉ tài liệu trước, rồi áp dụng tham chiếu. Tên hours.html giữ nguyên thư mục hiện tại. Có dấu gạch chéo ở đầu thì tính từ gốc. Đoạn chỉ thư mục cha đưa địa chỉ lên một cấp.",
      ),
      p(
        "Do not infer the URL from where a file appears in the editor alone. The serving root may differ from your workspace root. Check the result with the browser's request address.",
        "Không suy ra URL chỉ từ vị trí tệp trong trình soạn thảo. Thư mục gốc mà máy chủ phục vụ có thể khác gốc của dự án. Kiểm kết quả bằng địa chỉ yêu cầu trong trình duyệt.",
      ),
    ],
    source: [
      s.url,
      p(
        "Compare absolute and relative addresses in the URL guide.",
        "So địa chỉ tuyệt đối và tương đối trong hướng dẫn URL.",
      ),
    ],
    worked: p(
      'On /campus/index.html, href="hours.html" resolves to /campus/hours.html. Changing it to href="/hours.html" asks for the root-level file instead. Both use the same origin.',
      'Ở /campus/index.html, href="hours.html" trỏ đến /campus/hours.html. Đổi thành href="/hours.html" sẽ yêu cầu tệp ngay tại gốc. Cả hai vẫn dùng cùng nguồn.',
    ),
    contrast: p(
      "Moving index.html to the root changes how the first link resolves; it does not change what the second link means.",
      "Chuyển index.html ra gốc làm đổi đích liên kết đầu, nhưng không đổi đích của liên kết thứ hai.",
    ),
    practice: [
      p(
        "For /campus/help/index.html, resolve ../hours.html and /hours.html. Which one still includes campus?",
        "Từ /campus/help/index.html, xác định đích của ../hours.html và /hours.html. Đường dẫn nào còn chứa campus?",
      ),
      p(
        "../hours.html becomes /campus/hours.html. /hours.html stays /hours.html. Only the parent-relative reference still includes campus.",
        "../hours.html thành /campus/hours.html. /hours.html vẫn là /hours.html. Chỉ đường đi qua thư mục cha còn chứa campus.",
      ),
    ],
    check: [
      p(
        'From /campus/index.html, what path does href="about.html" use?',
        'Từ /campus/index.html, href="about.html" dùng đường dẫn nào?',
      ),
      p("/campus/about.html", "/campus/about.html"),
      p("/about.html", "/about.html"),
      p("/campus/index.html/about.html", "/campus/index.html/about.html"),
    ],
    explanation: p(
      "A relative filename is placed next to the current document.",
      "Tên tệp tương đối được đặt cạnh tài liệu hiện tại.",
    ),
  }),
  webLesson({
    key: "distinguish-content-type-from-file-extension",
    title: p(
      "Media types and how browsers interpret responses",
      "Kiểu nội dung và cách trình duyệt xử lý phản hồi",
    ),
    theory: [
      p(
        "A media type is a label that identifies the kind of content in a response. Content-Type can describe HTML, CSS, JSON, or plain text. The URL and filename help people navigate the project, but the response headers describe what was actually sent.",
        "Kiểu nội dung cho biết phản hồi chứa dữ liệu dạng nào. Content-Type có thể báo HTML, CSS, JSON hoặc văn bản thuần. URL và tên tệp giúp ta tìm trong dự án, còn tiêu đề phản hồi mô tả dữ liệu thật sự được gửi.",
      ),
      p(
        "Start by checking the response status, then inspect Content-Type and the response content. If a request for CSS gets an HTML error page instead, changing CSS selectors cannot fix that mismatch. Correct the path or server response.",
        "Kiểm mã trạng thái trước, rồi xem Content-Type và nội dung phản hồi. Nếu yêu cầu CSS lại nhận trang lỗi HTML thì sửa bộ chọn CSS không giải quyết được. Cần sửa đường dẫn hoặc cách máy chủ trả dữ liệu.",
      ),
      p(
        "The classroom downloads use a .txt suffix to be served as source text on Learn. The renamed copies in the workshop are separate files served from your own loopback folder. Do not treat an HTML-looking filename as evidence that a production content type is correct.",
        "Tệp tải từ Learn có đuôi .txt để được phục vụ dưới dạng mã nguồn văn bản. Các bản đã đổi tên trong bài là tệp khác, chạy từ thư mục vòng lặp trên máy bạn. Tên trông giống HTML chưa chứng minh kiểu nội dung khi triển khai là đúng.",
      ),
    ],
    source: [
      s.media,
      p(
        "Compare media types for text, CSS and HTML.",
        "Đối chiếu kiểu nội dung của văn bản, CSS và HTML.",
      ),
    ],
    worked: p(
      "The directory references site.css. On the local server a successful response has Content-Type text/css. Request a missing sibling path and the server may send an HTML error body, even though the requested name ends in .css.",
      "Trang danh mục tham chiếu site.css. Phản hồi thành công của máy chủ cục bộ có Content-Type là text/css. Yêu cầu một đường dẫn bên cạnh không tồn tại có thể nhận thân lỗi HTML dù tên được yêu cầu có đuôi .css.",
    ),
    contrast: p(
      "Opening the .html.txt source download is meant to give you editable text. Serving the renamed HTML on your local HTTP server is meant to render the page.",
      "Mở tệp tải .html.txt để lấy văn bản có thể sửa. Đưa bản HTML đã đổi tên lên máy chủ cục bộ để trình duyệt hiển thị trang.",
    ),
    practice: [
      p(
        "The browser asks for /site.css and receives 404 with text/html. Is this evidence of invalid CSS syntax? Explain.",
        "Trình duyệt hỏi /site.css và nhận 404 kèm text/html. Đây có phải bằng chứng cú pháp CSS sai không? Giải thích.",
      ),
      p(
        "No. The expected stylesheet was not returned. Correct the resource path and confirm a successful text/css response before checking CSS syntax.",
        "Không. Máy chủ chưa trả tệp CSS mong đợi. Sửa đường dẫn và xác nhận phản hồi text/css thành công trước khi kiểm cú pháp.",
      ),
    ],
    check: [
      p(
        "Which field tells you the server sent CSS rather than plain text?",
        "Trường nào cho biết máy chủ gửi CSS chứ không phải văn bản thuần?",
      ),
      p("The response's Content-Type.", "Content-Type của phản hồi."),
      p("The number of browser tabs.", "Số tab của trình duyệt."),
      p("The page's main heading.", "Tiêu đề chính của trang."),
    ],
    explanation: p(
      "Content-Type describes the representation received for that request.",
      "Content-Type mô tả nội dung đã nhận cho yêu cầu đó.",
    ),
  }),
  webLesson({
    key: "collect-a-local-request-trace",
    title: p(
      "Reading a request trace and controlling the cache",
      "Đọc nhật ký yêu cầu và kiểm soát bộ đệm",
    ),
    theory: [
      p(
        "A request trace is a record of browser requests. An initiator tells you what caused a request. A cache stores a reusable response under its applicable rules. A page that appears instantly can be using an earlier response.",
        "Nhật ký yêu cầu ghi các lần trình duyệt gửi yêu cầu. Cột Initiator cho biết thành phần đã khởi tạo yêu cầu. Bộ đệm giữ phản hồi có thể dùng lại theo quy tắc. Trang hiện ngay có thể đang dùng phản hồi trước đó.",
      ),
      p(
        "Use a known starting URL. In DevTools Network, clear earlier rows, disable cache while the panel is open, reload, and inspect a specific request. Record the exact URL, method, status and content type. Repeat with one intentional change so the difference can be explained.",
        "Bắt đầu từ URL đã biết. Trong bảng Network của DevTools, xóa các dòng cũ, tắt bộ đệm khi bảng đang mở, tải lại và chọn một yêu cầu cụ thể. Ghi URL, phương thức, mã trạng thái và kiểu nội dung. Lặp lại sau khi chỉ đổi một yếu tố để giải thích được chênh lệch.",
      ),
      p(
        "Timing can vary even under the same setup, and icons can generate extra requests. Do not use an isolated duration or an unrelated favicon status as proof that the directory is broken.",
        "Thời gian có thể dao động trong cùng cách chạy, và biểu tượng có thể phát sinh yêu cầu riêng. Không dùng một số thời gian hay trạng thái favicon không liên quan để kết luận danh mục bị lỗi.",
      ),
    ],
    source: [
      s.network,
      p(
        "Find where Chrome lists a request's URL, status and response headers.",
        "Tìm chỗ Chrome hiển thị URL, trạng thái và tiêu đề phản hồi của một yêu cầu.",
      ),
    ],
    worked: p(
      "Reload /index.html with the panel open. Name one row for the main HTML and another for the linked CSS. The CSS row's initiator can point to the loading document, while the row still records its own status.",
      "Tải lại /index.html lúc bảng đang mở. Chỉ ra một dòng HTML chính và một dòng CSS liên kết. Dòng CSS có thể cho biết tài liệu nào khởi tạo, nhưng vẫn ghi mã trạng thái riêng.",
    ),
    contrast: p(
      "If you click a link to another local document, the new document has its own request. Preserve or write down the earlier rows before comparing them.",
      "Nếu bấm liên kết sang tài liệu khác, tài liệu mới có yêu cầu riêng. Giữ lại hoặc chép các dòng cũ trước khi so.",
    ),
    practice: [
      p(
        "A teammate reports 'it works' because the page title appears, while you see no styling. Describe a two-row record that could resolve the disagreement.",
        "Bạn cùng nhóm nói trang chạy vì thấy tiêu đề, còn bạn không thấy định dạng. Hãy mô tả bảng hai dòng có thể làm rõ khác biệt.",
      ),
      p(
        "Record URL, method, status and content type for the HTML and CSS separately. If the first is 200 and the second 404, both observations can be correct.",
        "Ghi URL, phương thức, mã và kiểu nội dung của HTML và CSS riêng. Nếu HTML trả 200 còn CSS trả 404 thì cả hai quan sát đều có thể đúng.",
      ),
    ],
    check: [
      p(
        "What should you record when assigning a 404 to a missing asset?",
        "Khi quy mã 404 cho một tài nguyên bị thiếu, cần ghi gì?",
      ),
      p(
        "The exact request URL together with the status.",
        "URL chính xác của yêu cầu cùng mã trạng thái.",
      ),
      p("Only the time of day.", "Chỉ thời điểm trong ngày."),
      p(
        "Only the document's visible title.",
        "Chỉ tiêu đề hiển thị của tài liệu.",
      ),
    ],
    explanation: p(
      "The URL connects the response status to the resource you are checking.",
      "URL nối mã phản hồi với đúng tài nguyên đang kiểm.",
    ),
  }),
];
