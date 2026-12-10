import { p, webLesson, webSources as s } from "./model";

export const internetFoundations = [
  webLesson({
    key: "internet-versus-the-web",
    title: p(
      "Internet, web, and the roles of client and server",
      "Internet, Web và vai trò của máy khách, máy chủ",
    ),
    theory: [
      p(
        "The internet is the network infrastructure that connects devices. The web is a system of resources that clients access over protocols such as HTTP. A client initiates a request. A server provides an answer, often a document, stylesheet, or data file.",
        "Internet là hạ tầng mạng kết nối các thiết bị. Web là hệ thống tài nguyên mà máy khách truy cập qua các giao thức như HTTP. Máy khách gửi yêu cầu; máy chủ trả lời, chẳng hạn bằng tài liệu, tệp định kiểu hoặc tệp dữ liệu.",
      ),
      p(
        "A browser requests a document, interprets its HTML and asks for dependent resources as needed. The server does not ordinarily draw the page on the user's screen. It sends responses; the browser builds the display from what it receives.",
        "Trình duyệt yêu cầu tài liệu, đọc HTML rồi yêu cầu thêm các tài nguyên phụ thuộc khi cần. Thông thường, máy chủ không vẽ trang trên màn hình người dùng. Máy chủ gửi phản hồi; trình duyệt dùng nội dung đó để hiển thị.",
      ),
      p(
        "Client and server describe roles, not fixed kinds of computer. Both can run on one laptop for local practice. Internet and web are also not interchangeable: email transport is a network application even if the interface you use is a web page.",
        "Máy khách và máy chủ là hai vai trò, không phải hai loại máy cố định. Cả hai có thể chạy trên cùng máy tính khi thực hành. Internet cũng không đồng nghĩa với Web: việc chuyển thư điện tử là một ứng dụng mạng, dù bạn có thể đọc thư qua trang Web.",
      ),
    ],
    source: [
      s.web,
      p(
        "Compare the parts played by the browser, network and server in a page load.",
        "Đối chiếu vai trò của trình duyệt, mạng và máy chủ khi tải một trang.",
      ),
    ],
    worked: p(
      "A browser requests the mock campus directory. The server returns HTML. When the browser finds a reference to site.css, it requests that stylesheet and then renders the page. On a local computer these steps are separate even if the messages never leave the machine.",
      "Trình duyệt yêu cầu trang danh mục giả lập của trường. Máy chủ trả HTML. Khi thấy nội dung tham chiếu đến site.css, trình duyệt yêu cầu tệp này rồi hiển thị trang. Khi chạy cục bộ, các bước vẫn tách biệt dù dữ liệu không rời máy.",
    ),
    contrast: p(
      "A plain text editor can display the same HTML source without acting as a web client or painting the page as a browser would.",
      "Trình soạn thảo có thể hiện mã HTML đó mà không đóng vai máy khách Web và không hiển thị trang như trình duyệt.",
    ),
    practice: [
      p(
        "A directory page shows headings but no styling. Does that prove the server was unreachable? Identify the two resources you would check separately.",
        "Trang danh mục hiện tiêu đề nhưng không có định dạng. Điều đó có chứng minh không truy cập được máy chủ không? Nêu hai tài nguyên cần kiểm riêng.",
      ),
      p(
        "No. The document may have loaded while the stylesheet did not. Look at the document response and then the response for the CSS file.",
        "Không. Tài liệu có thể đã tải còn tệp định kiểu thì chưa. Kiểm phản hồi của tài liệu HTML trước, rồi kiểm phản hồi của tệp CSS.",
      ),
    ],
    check: [
      p(
        "Which role lays out the resulting page on the screen?",
        "Thành phần nào sắp xếp trang để hiển thị trên màn hình?",
      ),
      p(
        "The browser using the resources it received.",
        "Trình duyệt, dựa trên các tài nguyên đã nhận.",
      ),
      p(
        "DNS, after it resolves the hostname.",
        "DNS, sau khi phân giải tên máy chủ.",
      ),
      p(
        "The text editor used by the site author.",
        "Trình soạn thảo của người tạo trang.",
      ),
    ],
    explanation: p(
      "The browser interprets and renders the response; DNS and the editor have different jobs.",
      "Trình duyệt đọc và hiển thị phản hồi; DNS và trình soạn thảo làm nhiệm vụ khác.",
    ),
  }),
  webLesson({
    key: "read-a-url-from-scheme-to-fragment",
    title: p(
      "URL schemes, hosts, ports, paths, and fragments",
      "Giao thức, máy chủ, cổng, đường dẫn và đoạn neo URL",
    ),
    theory: [
      p(
        "A Uniform Resource Locator (URL) identifies a resource and how to address it. For an HTTP URL, the scheme is usually http or https; the host is a name or IP address. An optional port selects a listening service. The path names a location within the origin. The query can carry parameters, and a fragment usually selects a position within the fetched document.",
        "URL cho biết tài nguyên nào cần truy cập và cách định địa chỉ. Với URL Web, sơ đồ giao thức thường là http hoặc https; máy chủ được ghi bằng tên hoặc địa chỉ IP. Nếu có cổng thì nó chọn dịch vụ đang lắng nghe. Đường dẫn xác định tài nguyên trong máy chủ, phần truy vấn chứa tham số, còn đoạn neo thường chỉ một vị trí bên trong tài liệu.",
      ),
      p(
        "Separate the pieces before diagnosing an error. The browser normally sends the path and query in the HTTP request but keeps the fragment for its own use. A missing anchor and a missing document therefore differ: one can be a navigation issue even after a successful resource response.",
        "Tách từng phần trước khi tìm lỗi. Trình duyệt thường gửi đường dẫn và tham số truy vấn trong yêu cầu HTTP, nhưng giữ đoạn neo để tự dùng. Vì vậy, thiếu điểm neo khác thiếu tài liệu: trang có thể tải thành công nhưng không cuộn đến đúng vị trí.",
      ),
      p(
        "Query parameters are not files. A static server can return the same document regardless of query value. Do not place sensitive test data in a URL; URLs can appear in history and logs.",
        "Tham số truy vấn không phải tên tệp. Máy chủ tĩnh có thể trả cùng tài liệu dù tham số đổi. Không đặt dữ liệu nhạy cảm trong URL; địa chỉ có thể xuất hiện trong lịch sử và nhật ký.",
      ),
    ],
    source: [
      s.url,
      p(
        "Locate the address components and distinguish what the fragment does.",
        "Tìm các thành phần địa chỉ và phân biệt chức năng của đoạn neo.",
      ),
    ],
    worked: p(
      "For `http://127.0.0.1:8765/hours.html?day=mon#library`, the scheme is http; the host and port are 127.0.0.1 and 8765; the path is /hours.html; the query is day=mon; the fragment is library. Changing the port asks a different service, not a different section of the document.",
      "Với `http://127.0.0.1:8765/hours.html?day=mon#library`, giao thức là http; máy chủ và cổng là 127.0.0.1 và 8765; đường dẫn /hours.html; truy vấn day=mon; đoạn neo library. Đổi cổng là hỏi dịch vụ khác, không phải chuyển mục trong tài liệu.",
    ),
    contrast: p(
      "Changing only #library to #contact usually does not require another HTTP response for the same page.",
      "Chỉ đổi #library thành #contact thường không cần một phản hồi HTTP khác cho cùng trang.",
    ),
    practice: [
      p(
        "For `http://127.0.0.1:8080/index.html?lang=en#help`, identify the service port and what the browser normally requests.",
        "Với `http://127.0.0.1:8080/index.html?lang=en#help`, nêu cổng dịch vụ và phần địa chỉ trình duyệt thường yêu cầu.",
      ),
      p(
        "Port 8080. The request target is /index.html?lang=en; #help is handled in the browser.",
        "Cổng 8080. Yêu cầu nhắm vào /index.html?lang=en; trình duyệt tự xử lý #help.",
      ),
    ],
    check: [
      p(
        "Which component selects the named section on a loaded page?",
        "Thành phần nào chỉ mục cần chuyển đến trong trang đã tải?",
      ),
      p("The fragment after #.", "Đoạn neo sau #."),
      p("The server port.", "Cổng máy chủ."),
      p("The hostname.", "Tên máy chủ."),
    ],
    explanation: p(
      "A fragment is for navigation within the representation; it is not the server path.",
      "Đoạn neo dùng điều hướng trong tài liệu, không phải đường dẫn của máy chủ.",
    ),
  }),
  webLesson({
    key: "connect-hostnames-dns-and-ip",
    title: p(
      "Hostnames, DNS, and IP addresses",
      "Tên máy chủ, DNS và địa chỉ IP",
    ),
    theory: [
      p(
        "A hostname is a name used to address a host. The Domain Name System (DNS) provides information about that name, often an address to contact. An Internet Protocol address identifies a network endpoint; it is not a page or its title.",
        "Tên máy chủ là tên dùng để định địa chỉ một máy hoặc dịch vụ. Hệ thống tên miền (DNS) cung cấp thông tin về tên đó, thường là địa chỉ cần kết nối. Địa chỉ IP định danh điểm cuối mạng, không phải trang hay tiêu đề trang.",
      ),
      p(
        "For a public hostname, a resolver can obtain an IPv4 or IPv6 address, or use a cached answer. The connection then uses the address and service port. The HTTP host still matters because one address can serve several named sites.",
        "Với tên miền công khai, bộ phân giải có thể lấy địa chỉ IPv4 hoặc IPv6, hoặc dùng kết quả đã lưu. Sau đó hệ thống kết nối tới địa chỉ và cổng dịch vụ. Tên máy chủ trong HTTP vẫn quan trọng vì một địa chỉ có thể phục vụ nhiều trang theo tên khác nhau.",
      ),
      p(
        "DNS resolution is not proof of a successful HTTP request. A correct lookup can be followed by a failed connection or an HTTP error. For 127.0.0.1, the numeric address already denotes IPv4 loopback; public DNS is not needed to map it.",
        "Phân giải tên thành công không chứng minh yêu cầu HTTP sẽ thành công. Hệ thống có thể biết đúng địa chỉ nhưng kết nối thất bại hoặc máy chủ trả lỗi HTTP. Với 127.0.0.1, địa chỉ số đã là địa chỉ vòng lặp IPv4, nên không cần DNS công khai để tra tên.",
      ),
    ],
    source: [
      s.web,
      p(
        "Find the point in a page request at which name resolution happens.",
        "Xác định bước phân giải tên nằm ở đâu trong quá trình tải trang.",
      ),
    ],
    worked: p(
      "The workshop visits 127.0.0.1:8765, so the browser can contact the loopback endpoint without looking up a public name. It still gets no classroom page if no server is listening on that port.",
      "Xưởng thực hành mở 127.0.0.1:8765, nên trình duyệt có thể kết nối vòng lặp mà không phải tra tên công khai. Tuy vậy, nếu chưa có máy chủ lắng nghe cổng đó thì vẫn không nhận được trang.",
    ),
    contrast: p(
      "If a named server resolves but reports that a specific path does not exist, changing DNS does not create the missing file.",
      "Nếu tên máy chủ tra được nhưng máy chủ báo thiếu một đường dẫn cụ thể, đổi DNS không làm tệp bị thiếu xuất hiện.",
    ),
    practice: [
      p(
        "A fictional domain's name resolves and the website returns 404 for one document. Which layer succeeded and what should you check next?",
        "Tên miền giả lập đã phân giải và trang trả 404 cho một tài liệu. Bước nào đã thành công và cần kiểm gì tiếp?",
      ),
      p(
        "Name resolution and an HTTP exchange took place. Check the document path, publish location, and whether the URL matches the filename.",
        "Đã phân giải tên và có phản hồi HTTP. Kiểm đường dẫn của tài liệu, nơi đặt tệp và tên tệp có khớp URL không.",
      ),
    ],
    check: [
      p(
        "Does a successful DNS response prove the requested HTML exists?",
        "DNS trả lời thành công có chứng minh tệp HTML tồn tại không?",
      ),
      p(
        "No; the application still has to return the requested resource.",
        "Không; ứng dụng vẫn phải trả được tài nguyên được yêu cầu.",
      ),
      p(
        "Yes, a name answer includes every page.",
        "Có, kết quả tra tên chứa mọi trang.",
      ),
      p("Yes, if the URL uses a port.", "Có, nếu URL ghi cổng."),
    ],
    explanation: p(
      "DNS helps find an endpoint; resource lookup belongs to the service at the endpoint.",
      "DNS giúp tìm điểm kết nối; tra tài nguyên là việc của dịch vụ ở điểm đó.",
    ),
  }),
];
