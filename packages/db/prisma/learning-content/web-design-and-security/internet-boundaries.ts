import { p, webLesson, webSources as s } from "./model";

export const internetBoundaries = [
  webLesson({
    key: "distinguish-origin-and-local-file-addresses",
    title: p(
      "Origins, loopback, and file URLs",
      "Nguồn Web, địa chỉ vòng lặp và URL tệp",
    ),
    theory: [
      p(
        "For HTTP and HTTPS, an origin is the combination of scheme, host and port. Paths and queries are not part of that identity. Loopback points back to the current device; 127.0.0.1 is the IPv4 address used by these exercises.",
        "Với HTTP và HTTPS, một nguồn Web được xác định bằng giao thức, máy chủ và cổng. Đường dẫn và truy vấn không thuộc định danh đó. Địa chỉ vòng lặp trỏ về chính thiết bị đang dùng; 127.0.0.1 là địa chỉ IPv4 dùng trong bài.",
      ),
      p(
        "Compare the three components independently. A link can lead to another origin, but browser rules govern how documents and their scripts interact across origins. Keeping local exercise files on the same origin removes an unrelated variable while you learn requests.",
        "So riêng từng thành phần. Liên kết có thể mở nguồn khác, còn quy tắc trình duyệt quy định tài liệu và mã của chúng được tương tác giữa các nguồn thế nào. Đặt tệp thực hành cùng nguồn giúp loại một yếu tố không cần thiết khi học yêu cầu HTTP.",
      ),
      p(
        "Opening a local file is not a web-server test; file URL handling can also differ between browsers. Do not weaken browser security settings to make a workshop work. Use the local HTTP setup instead.",
        "Mở tệp cục bộ không kiểm được máy chủ Web; cách xử lý URL tệp cũng có thể khác giữa các trình duyệt. Không tắt bảo vệ trình duyệt để chạy bài. Hãy dùng máy chủ HTTP cục bộ.",
      ),
    ],
    source: [
      s.origin,
      p(
        "Read the definition of an origin and compare the examples that change one component.",
        "Đọc định nghĩa nguồn Web rồi đối chiếu những ví dụ chỉ đổi một thành phần.",
      ),
    ],
    worked: p(
      "The addresses http://127.0.0.1:8765/index.html and http://127.0.0.1:8765/hours.html have one origin. Substitute port 8766 for one of them and the origins differ even on the same laptop.",
      "Hai địa chỉ http://127.0.0.1:8765/index.html và http://127.0.0.1:8765/hours.html cùng nguồn. Đổi cổng của một địa chỉ sang 8766 thì nguồn khác, dù vẫn trên cùng máy.",
    ),
    contrast: p(
      "Changing only the page's path or query leaves the origin unchanged.",
      "Chỉ đổi đường dẫn hoặc truy vấn thì nguồn Web không đổi.",
    ),
    practice: [
      p(
        "Compare http://127.0.0.1:8765/index.html and http://localhost:8765/index.html. Do their written hosts define the same origin?",
        "So http://127.0.0.1:8765/index.html với http://localhost:8765/index.html. Tên máy chủ ghi như vậy có tạo cùng nguồn không?",
      ),
      p(
        "No. The hosts are written differently, even if the name resolves to the same device. Use the same host text throughout the exercise.",
        "Không. Máy chủ trong hai địa chỉ được ghi khác nhau, kể cả khi tên phân giải về cùng thiết bị. Hãy giữ một cách ghi máy chủ trong suốt bài.",
      ),
    ],
    check: [
      p(
        "Which change can alter the origin?",
        "Thay đổi nào có thể đổi nguồn Web?",
      ),
      p("Changing the port.", "Đổi cổng."),
      p("Changing just the path.", "Chỉ đổi đường dẫn."),
      p("Changing just the fragment.", "Chỉ đổi phần neo."),
    ],
    explanation: p(
      "Origin includes the port, but not the path or fragment.",
      "Nguồn Web gồm cổng, không gồm đường dẫn hay phần neo.",
    ),
  }),
  webLesson({
    key: "separate-transport-from-the-returned-content",
    title: p(
      "HTTP, HTTPS, and what a secure connection proves",
      "HTTP, HTTPS và giới hạn của kết nối được bảo vệ",
    ),
    theory: [
      p(
        "HTTPS carries HTTP over a protected connection using TLS. For ordinary public sites, the browser validates the server's certificate and its name. Connection protection is distinct from the content, the site's business practices, and user authorization.",
        "HTTPS truyền HTTP qua kết nối được bảo vệ bằng TLS. Với trang công khai thông thường, trình duyệt kiểm chứng chỉ và tên máy chủ. Bảo vệ đường truyền là vấn đề riêng với nội dung, cách tổ chức vận hành trang và quyền của người dùng.",
      ),
      p(
        "Keep three questions separate: did a connection form, did the browser trust the identity it was presented with, and did the site return the intended content? Every public release plan should include checking the deployed HTTPS address normally, without bypassing warnings.",
        "Tách ba câu hỏi: đã kết nối được chưa, trình duyệt có tin danh tính máy chủ hay không, và trang có trả đúng nội dung không? Khi phát hành công khai, cần kiểm địa chỉ HTTPS theo cách thông thường, không bỏ qua cảnh báo.",
      ),
      p(
        "The classroom example deliberately serves only non-sensitive files on loopback using HTTP. That describes one local teaching setup, not how to run a public site or collect real records.",
        "Ví dụ chỉ phục vụ tệp không nhạy cảm qua địa chỉ vòng lặp bằng HTTP. Đây là cách chạy riêng cho bài thực hành, không phải cách vận hành trang công khai hay thu thập hồ sơ thật.",
      ),
    ],
    source: [
      s.http,
      p(
        "Read where connection protection fits below the HTTP message layer.",
        "Xem lớp bảo vệ kết nối nằm ở đâu so với lớp thông điệp HTTP.",
      ),
    ],
    worked: p(
      "A public HTTPS directory can return an authenticated server response of 404 for a mistyped path. The protected connection and the missing file are both true; fixing the filename is a different job from checking certificate validity.",
      "Trang danh mục HTTPS công khai có thể trả phản hồi 404 đã được truyền qua kết nối xác thực nếu gõ sai đường dẫn. Kết nối được bảo vệ và tệp không tìm thấy đều đúng; sửa tên tệp là việc khác với kiểm chứng chỉ.",
    ),
    contrast: p(
      "When a browser reports a certificate failure, the absence of the expected page is not evidence that the page was removed. Resolve the deployment issue through the site owner instead of proceeding past the warning.",
      "Khi trình duyệt báo lỗi chứng chỉ, không thấy trang mong muốn chưa chứng minh trang bị xóa. Báo người quản lý để sửa triển khai thay vì tiếp tục qua cảnh báo.",
    ),
    practice: [
      p(
        "Someone says a site returning 200 over HTTPS proves every user has permission to modify it. State two separate facts HTTPS and 200 actually support.",
        "Có người nói nhận 200 qua HTTPS chứng minh mọi người được sửa trang. Nêu hai điều thực tế có thể suy từ HTTPS và 200.",
      ),
      p(
        "HTTPS protects communication to the validated endpoint, and 200 describes the success of that request. Neither supplies permission to carry out another action.",
        "HTTPS bảo vệ trao đổi với điểm kết nối đã xác thực; 200 chỉ nói yêu cầu đó thành công. Cả hai không cấp quyền thực hiện thao tác khác.",
      ),
    ],
    check: [
      p(
        "Does HTTPS alone establish that a response contains correct information?",
        "Chỉ HTTPS có chứng minh thông tin trong phản hồi là đúng không?",
      ),
      p(
        "No; connection protection and content accuracy are separate.",
        "Không; bảo vệ kết nối và tính đúng của nội dung là hai việc riêng.",
      ),
      p(
        "Yes, if the browser window is maximized.",
        "Có nếu cửa sổ trình duyệt được mở tối đa.",
      ),
      p(
        "Yes, if the document name ends in .html.",
        "Có nếu tên tài liệu kết thúc bằng .html.",
      ),
    ],
    explanation: p(
      "A protected connection does not validate the truth of the document.",
      "Kết nối được bảo vệ không xác minh thông tin trong tài liệu có đúng sự thật hay không.",
    ),
  }),
  webLesson({
    key: "identify-static-files-and-dynamic-responses",
    title: p(
      "Static files, browser behavior, and dynamic responses",
      "Tệp tĩnh, hành vi trình duyệt và phản hồi động",
    ),
    theory: [
      p(
        "A static file is a stored representation the server can return without building its content for each request. A dynamic response is produced at request time from inputs, application logic or stored data. Page animation or interaction alone does not tell you which approach the server used.",
        "Tệp tĩnh là nội dung đã lưu mà máy chủ có thể trả lại mà không phải tạo lại cho mỗi yêu cầu. Phản hồi động được tạo lúc nhận yêu cầu dựa trên đầu vào, xử lý ứng dụng hoặc dữ liệu đã lưu. Trang có chuyển động hay tương tác chưa cho biết máy chủ dùng cách nào.",
      ),
      p(
        "Ask where a change would be made. Editing a stored hours.html file changes the next file the server returns. In a server-generated directory, changing a data record may change a response without directly editing an HTML file. JavaScript can also change displayed content in the browser after a static document has loaded.",
        "Hãy hỏi thay đổi được thực hiện ở đâu. Sửa hours.html thì lần sau máy chủ trả phiên bản tệp mới. Nếu ứng dụng tạo danh mục trên máy chủ, sửa bản ghi dữ liệu có thể đổi phản hồi mà không sửa trực tiếp tệp HTML. JavaScript cũng có thể đổi nội dung hiển thị trong trình duyệt sau khi trang tĩnh đã tải.",
      ),
      p(
        "A single request is not enough to prove how the server generated a response. For a project you own, use the source files and deployment configuration to verify it.",
        "Một yêu cầu không đủ chứng minh máy chủ đã tạo phản hồi bằng cách nào. Với dự án của mình, hãy kiểm tệp nguồn và cấu hình triển khai để xác minh.",
      ),
    ],
    source: [
      s.web,
      p(
        "Identify the HTML and dependent files delivered to the browser.",
        "Xác định tài liệu HTML và các tệp phụ thuộc được gửi tới trình duyệt.",
      ),
    ],
    worked: p(
      "The local hours page is static. Editing the file from 08:00 to 09:00 changes what the next uncached request returns. No database or application template is required for the lab.",
      "Trang giờ mở cửa cục bộ là tệp tĩnh. Sửa giờ trong tệp từ 08:00 thành 09:00 thì yêu cầu mới không dùng bộ nhớ đệm sẽ nhận nội dung đã sửa. Bài không cần cơ sở dữ liệu hay mẫu trên máy chủ.",
    ),
    contrast: p(
      "If the same HTML shows hours queried from a dataset after clicking a filter, that is browser-side behavior. The first document may still have been served as a static file.",
      "Nếu trang đó hiển thị giờ lấy từ bộ dữ liệu sau khi bấm bộ lọc thì đó là hành vi phía trình duyệt. Tài liệu đầu tiên vẫn có thể được trả từ tệp tĩnh.",
    ),
    practice: [
      p(
        "Version A changes a year only when index.html is edited. Version B uses a template and a year calculated on the server per request. Classify the two responses and name the evidence.",
        "Phiên bản A chỉ đổi năm khi sửa index.html. B dùng mẫu và tính năm trên máy chủ mỗi yêu cầu. Phân loại hai phản hồi và nêu căn cứ.",
      ),
      p(
        "A is a static-file response and its changed data is in the saved document. B is generated dynamically and can change without editing that HTML source.",
        "A trả tệp tĩnh, dữ liệu đổi nằm trong tài liệu đã lưu. B tạo phản hồi động và có thể đổi mà không sửa tệp HTML nguồn đó.",
      ),
    ],
    check: [
      p(
        "Does clicking a working browser-side filter prove the initial page was server-generated?",
        "Bộ lọc phía trình duyệt chạy được có chứng minh trang đầu do máy chủ tạo động không?",
      ),
      p(
        "No; a static initial document can run JavaScript in the browser.",
        "Không; tài liệu ban đầu là tệp tĩnh vẫn chạy được JavaScript trên trình duyệt.",
      ),
      p(
        "Yes, because every click always runs on the server.",
        "Có vì mọi lần bấm đều chạy trên máy chủ.",
      ),
      p(
        "Yes, because styling requires a server template.",
        "Có vì định kiểu cần mẫu trên máy chủ.",
      ),
    ],
    explanation: p(
      "Browser-side behavior and server response generation are independent choices.",
      "Hành vi phía trình duyệt và cách máy chủ tạo phản hồi là hai lựa chọn độc lập.",
    ),
  }),
];
