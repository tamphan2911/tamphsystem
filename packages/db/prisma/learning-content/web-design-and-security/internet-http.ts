import { p, webLesson, webSources as s } from "./model";

export const internetHttp = [
  webLesson({
    key: "trace-an-http-message-pair",
    title: p("HTTP requests and responses", "Yêu cầu và phản hồi HTTP"),
    theory: [
      p(
        "HTTP is a request–response protocol. A request has a method, a target and headers; some requests also carry a body. A response has a status, headers and sometimes a body. A header is metadata, such as the media type of the representation.",
        "HTTP là giao thức yêu cầu – phản hồi. Yêu cầu có phương thức, đích và các trường tiêu đề; một số yêu cầu còn có phần thân. Phản hồi có mã trạng thái, các trường tiêu đề và có thể có phần thân. Trường tiêu đề là thông tin mô tả, chẳng hạn kiểu nội dung được gửi.",
      ),
      p(
        "A page load is not one message pair for everything. Start with the document request, then record the dependent file requests that the browser makes. Match each response to its own request and inspect its status before interpreting the visual result.",
        "Tải trang không phải một cặp yêu cầu – phản hồi cho mọi thứ. Bắt đầu từ yêu cầu tài liệu, sau đó ghi các yêu cầu tệp phụ thuộc mà trình duyệt tạo. Ghép từng phản hồi với yêu cầu tương ứng và kiểm mã trước khi kết luận từ giao diện.",
      ),
      p(
        "The browser may use a cache or open requests in parallel. Row order is not proof of a strict processing order. For the introductory trace, disable the cache while DevTools is open and reload once.",
        "Trình duyệt có thể dùng bộ nhớ đệm hoặc gửi nhiều yêu cầu song song. Thứ tự dòng không chứng minh trình tự xử lý cố định. Khi thực hành lượt đầu, tắt bộ nhớ đệm lúc đang mở DevTools rồi tải lại một lần.",
      ),
    ],
    source: [
      s.http,
      p(
        "Read the request and response message sections; identify method, status and headers.",
        "Đọc phần cấu trúc yêu cầu và phản hồi; tìm phương thức, trạng thái và trường tiêu đề.",
      ),
    ],
    worked: p(
      "The directory sends GET /index.html. The local server replies 200 with HTML. The browser then requests /site.css and gets its own response. The HTML response does not contain the separate stylesheet merely because it names it.",
      "Trình duyệt gửi GET /index.html. Máy chủ cục bộ trả 200 cùng HTML. Trình duyệt yêu cầu tiếp /site.css và nhận phản hồi riêng. Phản hồi HTML không chứa tệp định kiểu chỉ vì trong HTML có tên tệp đó.",
    ),
    contrast: p(
      "If the stylesheet is included in a style element inside the document, there need not be a separate request for a stylesheet file.",
      "Nếu mã định kiểu nằm trong phần tử style của tài liệu, có thể không cần yêu cầu riêng cho tệp CSS.",
    ),
    practice: [
      p(
        "A trace lists successful responses for /index.html and /hours.html but a 404 for /site.css. Explain which error is evidenced.",
        "Nhật ký ghi /index.html và /hours.html thành công, còn /site.css trả 404. Sai sót nào đã được xác định?",
      ),
      p(
        "The stylesheet path was not found on this server. The other statuses establish that both documents were served, not that either document was styled.",
        "Máy chủ không tìm thấy tài nguyên tại đường dẫn CSS. Hai mã còn lại cho biết hai tài liệu đã được trả, không cho biết chúng đã có định dạng.",
      ),
    ],
    check: [
      p("Where does the status code appear?", "Mã trạng thái nằm ở đâu?"),
      p(
        "In the response for a particular request.",
        "Trong phản hồi của một yêu cầu cụ thể.",
      ),
      p("In the DNS address.", "Trong địa chỉ do DNS trả."),
      p(
        "As the last character of the request method.",
        "Ở ký tự cuối của phương thức yêu cầu.",
      ),
    ],
    explanation: p(
      "The server uses the response status to report what happened to that request.",
      "Máy chủ dùng trạng thái phản hồi để báo kết quả của yêu cầu đó.",
    ),
  }),
  webLesson({
    key: "separate-get-head-and-post",
    title: p("GET, HEAD, and POST", "Các phương thức GET, HEAD và POST"),
    theory: [
      p(
        "A method states the intended action of the request. GET requests a representation. HEAD requests the headers that would accompany a GET response without returning the representation body. POST asks the target to process the supplied content according to its rules.",
        "Phương thức cho biết mục đích của yêu cầu. GET yêu cầu nội dung tài nguyên. HEAD yêu cầu các trường tiêu đề tương ứng với GET nhưng không trả phần thân. POST yêu cầu đích xử lý nội dung gửi lên theo quy tắc của dịch vụ.",
      ),
      p(
        "Use GET for retrieval through a link. Use a tested form or application route when an action submits records. Decide on the method from the operation, not from what the button looks like.",
        "Dùng GET để đọc nội dung qua liên kết. Dùng biểu mẫu hoặc đường dẫn ứng dụng đã kiểm thử khi thao tác gửi dữ liệu. Chọn phương thức theo hành động, không theo hình thức của nút.",
      ),
      p(
        "A plain static file server does not become a form processor just because the page contains a form. This module uses a synthetic read-only directory, no live submissions, and no personal records.",
        "Máy chủ tệp tĩnh không tự xử lý biểu mẫu chỉ vì trang có biểu mẫu. Chương này dùng danh mục giả lập chỉ để đọc, không gửi dữ liệu thật hay hồ sơ cá nhân.",
      ),
    ],
    source: [
      s.methods,
      p(
        "Compare what each method requests and whether HEAD returns a response body.",
        "So mục đích của từng phương thức và xem phản hồi HEAD có thân hay không.",
      ),
    ],
    worked: p(
      "Opening the Library Hours link is retrieval, so the browser uses GET. A diagnostic check of response headers can use HEAD; that does not show that the HTML body was correctly authored.",
      "Mở liên kết Giờ mở cửa thư viện là đọc nội dung nên trình duyệt dùng GET. Có thể dùng HEAD để kiểm tiêu đề phản hồi, nhưng kết quả đó không chứng minh mã HTML đã viết đúng.",
    ),
    contrast: p(
      "A future directory update would be a separate application action rather than another way of viewing the public hours. Publishing a write action would require its own design, permissions, and tests.",
      "Cập nhật giờ trong tương lai là một thao tác riêng của ứng dụng, không phải cách khác để đọc giờ công khai. Muốn đưa thao tác ghi vào sử dụng cần thiết kế, kiểm quyền và kiểm thử riêng.",
    ),
    practice: [
      p(
        "Pick a method to open a public help page, check response headers without downloading its body, and submit a new support record to an authorized form handler.",
        "Chọn phương thức để mở trang trợ giúp, kiểm tiêu đề mà không tải thân phản hồi, và gửi hồ sơ hỗ trợ mới đến bộ xử lý được phép.",
      ),
      p(
        "Use GET to retrieve the page, HEAD to request just the metadata, and POST for that defined submission operation.",
        "Dùng GET để đọc trang, HEAD để yêu cầu thông tin mô tả và POST cho thao tác gửi hồ sơ đã định nghĩa.",
      ),
    ],
    check: [
      p(
        "What distinguishes HEAD from GET in a normal successful response?",
        "Điểm khác giữa HEAD và GET trong phản hồi thành công thông thường là gì?",
      ),
      p("HEAD omits the response body.", "HEAD không trả phần thân."),
      p("HEAD always edits the file.", "HEAD luôn sửa tệp."),
      p("HEAD does not return a status.", "HEAD không trả mã trạng thái."),
    ],
    explanation: p(
      "HEAD still returns a status and headers; it leaves out the representation body.",
      "HEAD vẫn trả mã và trường tiêu đề, chỉ không gửi thân nội dung.",
    ),
  }),
  webLesson({
    key: "interpret-status-without-guessing-the-cause",
    title: p(
      "Status classes and missing resources",
      "Nhóm mã HTTP và tài nguyên không tìm thấy",
    ),
    theory: [
      p(
        "Status codes summarize the result of a request. 2xx indicates success; 3xx generally indicates further action such as redirection or reuse of a cached response; 4xx indicates a problem with satisfying this request; 5xx indicates a server-side failure to fulfill it.",
        "Mã trạng thái tóm tắt kết quả một yêu cầu. Nhóm 2xx chỉ thành công; 3xx thường cho biết cần bước khác, chẳng hạn chuyển hướng hoặc dùng lại dữ liệu đã lưu; 4xx chỉ vấn đề khi đáp ứng yêu cầu này; 5xx cho biết phía máy chủ gặp lỗi khi xử lý.",
      ),
      p(
        "Pair the code with the request target and the origin. A 200 for the main document can coexist with a 404 for a stylesheet. A connection failure has no HTTP status if the browser did not receive an HTTP response.",
        "Đối chiếu mã với đích yêu cầu và nơi gửi. Tài liệu chính có thể trả 200 trong khi CSS trả 404. Nếu không nhận được phản hồi HTTP vì kết nối thất bại thì không có mã HTTP.",
      ),
      p(
        "A code constrains the diagnosis but does not identify the root cause by itself. A missing resource might be a typo, wrong working directory or unavailable route. Do not guess from appearance alone.",
        "Mã giúp thu hẹp phạm vi tìm lỗi nhưng tự nó không xác định nguyên nhân. Tài nguyên có thể mất vì sai tên, chạy từ nhầm thư mục hoặc đường dẫn chưa được cung cấp. Không suy đoán chỉ từ giao diện.",
      ),
    ],
    source: [
      s.status,
      p(
        "Compare 200, 404 and 500; see why the code belongs to a response.",
        "Đối chiếu 200, 404 và 500; xem vì sao mã thuộc phản hồi.",
      ),
    ],
    worked: p(
      "A link asks for /hour.html while the local file is named hours.html. The server answers 404 for /hour.html and adding an s to the URL returns 200. This comparison supports a path problem in this local project.",
      "Liên kết yêu cầu /hour.html nhưng tệp có tên hours.html. Máy chủ trả 404 cho /hour.html; thêm chữ s vào URL thì trả 200. So sánh này cho thấy lỗi đường dẫn trong dự án cục bộ.",
    ),
    contrast: p(
      "If the server process is stopped, the browser cannot make the same comparison by status code because there is no application response.",
      "Nếu đã tắt máy chủ, trình duyệt không thể dùng mã để so như trên vì không nhận được phản hồi ứng dụng.",
    ),
    practice: [
      p(
        "Write a two-row diagnosis for (A) 404 from /site.css and (B) a connection error from the same URL. State the first thing to verify in each case.",
        "Lập hai dòng chẩn đoán cho (A) /site.css trả 404 và (B) cùng URL báo lỗi kết nối. Nêu việc kiểm đầu tiên ở mỗi trường hợp.",
      ),
      p(
        "A: the service responded, so verify path spelling and server directory. B: verify that the expected local process is listening on the exact host and port; no HTTP status was received.",
        "A: máy chủ có trả lời, nên kiểm cách viết đường dẫn và thư mục đang phục vụ. B: xác minh tiến trình đang lắng nghe đúng địa chỉ và cổng; chưa nhận được mã HTTP.",
      ),
    ],
    check: [
      p(
        "Which observation establishes an HTTP exchange?",
        "Quan sát nào chứng minh đã có trao đổi HTTP?",
      ),
      p("A response with status 404.", "Một phản hồi có mã 404."),
      p("A text editor opened the file.", "Trình soạn thảo mở được tệp."),
      p(
        "A window shows a connection refusal with no response.",
        "Cửa sổ báo từ chối kết nối và không có phản hồi.",
      ),
    ],
    explanation: p(
      "404 is a response status. A local file view or refused connection alone is not.",
      "404 là mã phản hồi. Mở tệp cục bộ hay bị từ chối kết nối thì chưa có mã đó.",
    ),
  }),
];
