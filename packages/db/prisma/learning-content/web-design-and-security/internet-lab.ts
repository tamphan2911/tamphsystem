import {
  chapterPractice,
  p,
  webLesson,
  webPractice,
  webSources as s,
} from "./model";

const en =
  `- [Directory HTML](${webPractice}/local-index.html.txt) → ` +
  "`index.html`" +
  `
- [Library hours HTML](${webPractice}/local-hours.html.txt) → ` +
  "`hours.html`" +
  `
- [Shared CSS](${webPractice}/local-site.css.txt) → ` +
  "`site.css`";
const vi =
  `- [Mã HTML danh mục](${webPractice}/local-index-vi.html.txt) → ` +
  "`index.html`" +
  `
- [Mã HTML giờ mở cửa](${webPractice}/local-hours-vi.html.txt) → ` +
  "`hours.html`" +
  `
- [CSS dùng chung](${webPractice}/local-site.css.txt) → ` +
  "`site.css`";
const command = "python -m http.server 8765 --bind 127.0.0.1";

export const localDirectoryLab = webLesson({
  key: "serve-and-verify-a-local-directory",
  title: p(
    "Workshop: serve and verify a local directory",
    "Thực hành: chạy và kiểm tra danh mục trên máy",
  ),
  workshop: true,
  theory: [
    p(
      "A static server returns files from a specified directory. In this workshop, the terminal's current directory supplies the files and the Python standard-library command runs the server. The HTML, not Python programming, is what you will change.",
      "Máy chủ tĩnh trả các tệp từ một thư mục xác định. Trong bài này, thư mục hiện tại của cửa sổ lệnh chứa tệp và lệnh có sẵn của Python chạy máy chủ. Bạn sẽ sửa HTML, không phải lập trình Python.",
    ),
    p(
      "A relative link such as hours.html resolves against the current document's address. If the browser opens /index.html, the link leads to /hours.html on the same origin. A request for an absent file produces a response different from a successful one.",
      "Liên kết tương đối như hours.html được tính dựa vào địa chỉ tài liệu đang mở. Từ /index.html, liên kết dẫn đến /hours.html ở cùng nguồn. Yêu cầu một tệp chưa có sẽ nhận phản hồi khác với yêu cầu thành công.",
    ),
    p(
      "Bind only to 127.0.0.1 and use a new folder with fictional files. This development server is not a hosting setup, does not need cloud credentials, and should be stopped when you finish.",
      "Chỉ lắng nghe tại 127.0.0.1 và dùng thư mục mới chứa tệp giả lập. Đây không phải cách đưa trang lên mạng, không cần tài khoản dịch vụ đám mây, và nên tắt máy chủ khi làm xong.",
    ),
  ],
  source: [
    s.localServer,
    p(
      "Use the local-folder workflow. This course adds the explicit loopback option so the workshop stays on your machine.",
      "Đọc cách chạy từ thư mục cục bộ. Bài này thêm lựa chọn địa chỉ vòng lặp để máy chủ chỉ nhận yêu cầu từ máy của bạn.",
    ),
  ],
  worked: p(
    `Download all three source files into a new folder named campus-directory. Rename them as shown; the double extension keeps downloads as plain text on Learn. Use your operating system's file-extension display to make sure an extra .txt is not still attached.\n\n${en}\n\n1. Open that folder in your editor and in a terminal. Run the command below. On Windows, if python is unavailable but the launcher is installed, replace python with py; on macOS or Linux use python3 if that is your command. If the port is occupied, use 8766 both here and in the browser.\n\n\`\`\`text\n${command}\n\`\`\`\n\n2. Open http://127.0.0.1:8765/index.html. In Chrome, open Developer Tools → Network, choose Disable cache while the panel is open, then reload. Find the 200 responses for index.html and site.css. Ignore an unrelated favicon request.\n\n3. Click Library opening hours. Find the 200 response for hours.html and verify the visible opening hours. Return using the document's Back link. Keep the server running for the exercise.`,
    `Tải ba tệp mã nguồn vào thư mục mới tên campus-directory. Đổi tên đúng như bảng dưới; đuôi kép giữ tệp ở dạng văn bản khi tải từ Learn. Bật hiển thị phần mở rộng trong trình quản lý tệp để chắc chắn không còn đuôi .txt.\n\n${vi}\n\n1. Mở đúng thư mục đó trong trình soạn thảo và cửa sổ lệnh. Chạy lệnh dưới đây. Trên Windows, nếu không có lệnh python nhưng có trình khởi chạy, thay python bằng py; trên macOS hoặc Linux dùng python3 nếu đó là lệnh trên máy. Nếu cổng bị chiếm, dùng 8766 cả trong lệnh lẫn trên trình duyệt.\n\n\`\`\`text\n${command}\n\`\`\`\n\n2. Mở http://127.0.0.1:8765/index.html. Trong Chrome, mở Công cụ dành cho nhà phát triển → Network (Mạng), bật Disable cache khi bảng còn mở rồi tải lại. Tìm phản hồi 200 của index.html và site.css. Không cần xét yêu cầu biểu tượng favicon.\n\n3. Bấm Giờ mở cửa thư viện. Tìm phản hồi 200 của hours.html và đối chiếu giờ hiển thị. Quay lại bằng liên kết của trang. Giữ máy chủ chạy để làm bài tiếp theo.`,
  ),
  contrast: p(
    "Opening index.html from the file manager can show the page with a file URL, but that does not test the HTTP status or whether the local web server uses the intended directory.",
    "Mở index.html từ trình quản lý tệp vẫn có thể hiện trang qua URL dạng file, nhưng không kiểm được mã HTTP hay việc máy chủ đang phục vụ đúng thư mục.",
  ),
  practice: [
    p(
      "In index.html, add a second anchor inside main labeled Service desk hours with href desk.html. Save and reload. Click the new link while desk.html is absent and record its path and HTTP status. Then create desk.html by duplicating hours.html in the same folder. Change the title and h1 to Service Desk Hours and the time to 09:00–16:00. Follow the link again and record its new status and visible time. Keep the two Network rows or write them down; stop the server with Ctrl+C when done.",
      "Trong index.html, thêm liên kết thứ hai trong main, đặt chữ Giờ làm việc của quầy hỗ trợ và href là desk.html. Lưu và tải lại. Bấm liên kết khi chưa có desk.html và ghi đường dẫn cùng mã HTTP. Sau đó nhân bản hours.html thành desk.html trong cùng thư mục. Đổi title và h1 thành Giờ làm việc của quầy hỗ trợ, rồi đổi giờ thành 09:00–16:00. Bấm lại và ghi mã mới cùng giờ hiển thị. Lưu hai dòng Network hoặc chép ra giấy; làm xong nhấn Ctrl+C để tắt máy chủ.",
    ),
    p(
      'The new link can be written as `<a href="desk.html">Service desk hours</a>`. It initially reaches /desk.html with 404; after you create the correctly named file the same request returns 200 and the page shows 09:00–16:00. If the server still returns 404, check directory and extension rather than claiming the browser rejected the HTML.',
      'Liên kết có thể viết `<a href="desk.html">Giờ làm việc của quầy hỗ trợ</a>`. Lúc chưa có tệp, /desk.html trả 404; tạo đúng tên thì cùng yêu cầu trả 200 và trang hiện 09:00–16:00. Nếu vẫn trả 404, kiểm thư mục và phần mở rộng trước khi cho rằng trình duyệt không chấp nhận mã HTML.',
    ),
  ],
  check: [
    p(
      "Your /index.html is 200 and /desk.html is 404. What should you verify first?",
      "Nếu /index.html trả 200 còn /desk.html trả 404, cần kiểm gì trước?",
    ),
    p(
      "Whether desk.html exists with that exact name in the directory being served.",
      "Tệp desk.html có đúng tên và nằm trong thư mục đang được phục vụ không.",
    ),
    p(
      "Whether the public DNS cache was flushed.",
      "Đã xóa bộ nhớ đệm DNS công khai chưa.",
    ),
    p(
      "Whether browser zoom is set to 100%.",
      "Trình duyệt đã đặt độ thu phóng 100% chưa.",
    ),
  ],
  explanation: p(
    "A server responded for both paths. One resource was not found, so check what that server can read at the requested path.",
    "Máy chủ đã phản hồi cho cả hai địa chỉ. Một tài nguyên không tìm thấy, nên kiểm tệp mà máy chủ đọc tại đường dẫn đó.",
  ),
});

export const internetPractice = chapterPractice(
  "internet-chapter-practice",
  p(
    "Chapter practice: follow a request",
    "Luyện tập cuối chương: theo dấu một yêu cầu",
  ),
  [
    [
      p(
        "Which part of a URL chooses a subsection of a loaded page?",
        "Phần nào của URL chọn một mục trong trang đã tải?",
      ),
      p(
        "The fragment after #. The browser normally handles it itself.",
        "Đoạn neo sau #. Trình duyệt thường tự xử lý phần này.",
      ),
    ],
    [
      p(
        "Is a successful DNS lookup the same as a successful response?",
        "Tra DNS thành công có đồng nghĩa nhận phản hồi thành công không?",
      ),
      p(
        "No. Resolution helps find the address; the service must still accept the connection and serve the target.",
        "Không. Phân giải cho biết địa chỉ; dịch vụ vẫn phải nhận kết nối và trả đúng tài nguyên.",
      ),
    ],
    [
      p(
        "A local document is 200 but its stylesheet is 404. Why can both results be correct?",
        "Tài liệu cục bộ trả 200 nhưng CSS trả 404. Vì sao hai kết quả đều có thể đúng?",
      ),
      p(
        "These are separate requests. The server found the document but did not find the specified stylesheet.",
        "Đó là hai yêu cầu riêng. Máy chủ tìm được tài liệu nhưng không thấy tệp định kiểu đã nêu.",
      ),
    ],
  ],
  [
    s.bookWeb,
    p(
      "Revisit Chapter 2 and its textbook self-check",
      "Đọc lại chương 2 và phần tự kiểm tra của giáo trình",
    ),
  ],
);
