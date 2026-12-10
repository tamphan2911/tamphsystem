import { cssSources } from "./css-foundations";
import { chapterPractice, p, webLesson, webPractice } from "./model";

export const cssStarter = (lang: "en" | "vi") =>
  [
    lang === "vi"
      ? "semantic-directory-vi.html.txt"
      : "semantic-directory.html.txt",
    "semantic-route.svg.txt",
    "responsive-directory.css.txt",
  ] as const;

const htmlLink = '<link rel="stylesheet" href="directory.css">';
const fence = (language: string, text: string) =>
  "\x60\x60\x60" + language + "\n" + text + "\n\x60\x60\x60";
const links = (lang: "en" | "vi") =>
  cssStarter(lang)
    .map((file) => `[${file}](${webPractice}/${file})`)
    .join(" · ");

export const cssWorkshop = webLesson({
  key: "verify-responsive-directory",
  title: p(
    "Workshop: Style the directory and test the breakpoint",
    "Thực hành: Định dạng danh mục và kiểm tra điểm chuyển",
  ),
  workshop: true,
  theory: [
    p(
      "Responsive behavior is a property of the rendered document, not just a line in a stylesheet. The task is to keep the same service information and working controls across available widths.",
      "Khả năng đáp ứng là cách tài liệu thực sự hiển thị, không chỉ là một dòng trong tệp CSS. Mục tiêu là giữ nguyên thông tin dịch vụ và điều khiển sử dụng được ở nhiều chiều rộng.",
    ),
    p(
      "Check the resource request first, then inspect computed styles and geometry. Compare both sides of the breakpoint, a narrow viewport, and a wide viewport. Include one keyboard path and one valid form submission so layout changes do not disguise broken behavior.",
      "Trước hết kiểm yêu cầu tải tệp, sau đó xem kiểu tính được và kích thước. So hai phía sát điểm chuyển, một chiều rộng hẹp và một chiều rộng lớn. Thử một đường thao tác bàn phím và một lần gửi biểu mẫu hợp lệ để thay đổi bố cục không che khuất lỗi chức năng.",
    ),
    p(
      "The workshop uses synthetic values on the local server. The form echoes values in a URL but has no booking service. The directory does not need CSS libraries, a network connection outside the device, or any private data.",
      "Bài dùng giá trị giả định trên máy chủ cục bộ. Biểu mẫu đưa số lên URL nhưng không có dịch vụ đặt lịch. Không cần thư viện CSS, kết nối ra ngoài máy hay dữ liệu riêng tư.",
    ),
  ],
  source: [
    cssSources.responsive,
    p(
      "Read the testing guidance and compare how the layout changes with available width.",
      "Đọc phần hướng dẫn kiểm thử và đối chiếu cách bố cục đổi theo chiều rộng.",
    ),
  ],
  worked: p(
    `${links("en")}\n\n1. Put the three sources in an empty folder as directory.html, route.svg and directory.css respectively. Add this line inside head of directory.html, before its closing tag.\n\n${fence("html", htmlLink)}\n\n2. Start the local server in that folder (on Windows, py can replace python). Open http://127.0.0.1:8765/directory.html. In DevTools, confirm directory.css loads and main computes to display: grid.\n\n${fence("bash", "python -m http.server 8765 --bind 127.0.0.1")}\n\n3. Use responsive mode and the browser's default text size: try 320, 767, 768 and 1280 CSS pixels. Check the image fits and read the schedule and form labels without horizontal page scrolling. Expected columns: 1, 1, 2, 2.\n4. At 320px, use Tab, Enter on the skip link, then Tab to Visit hour. Check the focus ring and submit 12. The local URL includes visit-hour=12. In DevTools, turn on reduced motion and verify the button transition duration is zero.`,
    `${links("vi")}\n\n1. Đặt ba tệp trong thư mục trống và đổi tên lần lượt thành directory.html, route.svg và directory.css. Thêm dòng dưới đây vào bên trong head của directory.html, trước thẻ đóng.\n\n${fence("html", htmlLink)}\n\n2. Chạy máy chủ cục bộ trong thư mục đó (trên Windows có thể dùng py thay python). Mở http://127.0.0.1:8765/directory.html. Trong DevTools, xác nhận directory.css tải được và kiểu tính được của main là display: grid.\n\n${fence("bash", "python -m http.server 8765 --bind 127.0.0.1")}\n\n3. Mở chế độ mô phỏng chiều rộng với cỡ chữ mặc định: thử 320, 767, 768 và 1280 pixel CSS. Kiểm hình không tràn; đọc được lịch và nhãn biểu mẫu mà không cuộn ngang cả trang. Số cột lần lượt là 1, 1, 2, 2.\n4. Ở 320px, nhấn Tab, dùng Enter mở liên kết bỏ qua, rồi Tab đến Giờ đến. Kiểm viền tiêu điểm và gửi số 12. URL cục bộ có visit-hour=12. Mô phỏng tùy chọn giảm chuyển động trong DevTools rồi kiểm thời lượng chuyển tiếp của nút bằng không.`,
  ),
  contrast: p(
    "At 320px with larger browser text, a two-line label or a wrapped navigation item is normal. A hidden label, clipped text or unclickable item is not. Keep the stylesheet-driven visual order consistent with the source order.",
    "Ở 320px với chữ lớn hơn, nhãn xuống hai dòng hoặc mục điều hướng xuống hàng là bình thường. Nhãn bị ẩn, chữ bị cắt hoặc mục không mở được thì không. Giữ thứ tự hiển thị của CSS phù hợp với thứ tự trong mã nguồn.",
  ),
  practice: [
    p(
      "Change the breakpoint from 48rem to 56rem and split the desktop tracks evenly. Add an extra navigation item pointing to #planning with the label Review planning instructions before visiting. At default 16px initial text sizing, record columns at 895 and 896 CSS pixels and use the new link at 320px. At 320px repeat with larger text. Turn in directory.html, directory.css and a table of viewport, column count, overflow and observed keyboard result. Stop the server with Ctrl+C.",
      "Đổi điểm chuyển từ 48rem sang 56rem và chia hai cột rộng bằng nhau. Thêm mục điều hướng trỏ tới #planning, ghi Xem hướng dẫn dự kiến trước khi đến. Với cỡ chữ ban đầu mặc định 16px, ghi số cột ở 895 và 896 pixel CSS rồi thử mở liên kết mới ở 320px. Tại 320px, thử thêm với chữ lớn hơn. Nộp directory.html, directory.css cùng bảng gồm chiều rộng, số cột, tình trạng tràn và kết quả bàn phím. Dừng máy chủ bằng Ctrl+C.",
    ),
    p(
      `Update the existing media rule, not the body width. At 895px there is one column and at 896px two equal columns. Add the anchor inside a new li and keep flex wrapping enabled. The URL fragment becomes #planning; it does not trigger form submission. Example media block:\n\n${fence("css", "@media (min-width: 56rem) {\n  main { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n  main > p, main > figure { grid-column: 1 / -1; }\n}")}`,
      `Sửa media query đã có, không đổi chiều rộng body. 895px có một cột, 896px có hai cột bằng nhau. Đặt liên kết trong li mới và giữ chế độ flex cho xuống hàng. Phần neo URL đổi sang #planning nhưng không gửi biểu mẫu. Ví dụ khối media:\n\n${fence("css", "@media (min-width: 56rem) {\n  main { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n  main > p, main > figure { grid-column: 1 / -1; }\n}")}`,
    ),
  ],
  check: [
    p(
      "Which combination verifies the revised layout most directly?",
      "Tổ hợp nào kiểm trực tiếp bố cục sau khi sửa?",
    ),
    p(
      "One track at 895px, two equal tracks at 896px, and a usable new keyboard link at 320px.",
      "Một cột ở 895px, hai cột bằng nhau ở 896px và dùng được liên kết mới bằng bàn phím ở 320px.",
    ),
    p(
      "Two headings are green in a desktop screenshot.",
      "Hai tiêu đề hiện màu xanh trong ảnh màn hình rộng.",
    ),
    p(
      "The stylesheet loads with status 200, so no layout or keyboard check is needed.",
      "Tệp CSS trả 200 nên không cần kiểm bố cục hay bàn phím.",
    ),
  ],
  explanation: p(
    "The breakpoint, track geometry and keyboard check test separate pieces of the acceptance criteria.",
    "Điểm chuyển, kích thước cột và thao tác bàn phím kiểm ba phần khác nhau trong tiêu chí chấp nhận.",
  ),
});

export const cssPractice = chapterPractice(
  "css-chapter-practice",
  p(
    "Chapter practice: Read and test the layout",
    "Luyện tập cuối chương: đọc và kiểm bố cục",
  ),
  [
    [
      p(
        "The stylesheet loads but a visited link does not use your intended color. Which evidence helps distinguish source order from selector specificity?",
        "Tệp CSS tải được nhưng liên kết đã mở không dùng màu dự kiến. Dấu hiệu nào giúp phân biệt ảnh hưởng của thứ tự và độ ưu tiên bộ chọn?",
      ),
      p(
        "Inspect the matched rules and computed color on the actual link in that state. Compare origins, importance and layers first; for competing normal rules in the same layer, compare specificity, then source order.",
        "Xem quy tắc khớp và màu tính được trên chính liên kết ở trạng thái đó. So nguồn, mức quan trọng và lớp trước. Nếu các quy tắc thường cùng lớp, so độ ưu tiên bộ chọn rồi mới xét thứ tự.",
      ),
    ],
    [
      p(
        "A fieldset overflows when a long label wraps. Why not just hide page overflow?",
        "Nhóm biểu mẫu vẫn vượt khung khi gặp nhãn dài. Vì sao không chỉ ẩn phần tràn của trang?",
      ),
      p(
        "That can clip information or controls. Find the constrained box, allow a smaller minimum or text wrapping where appropriate, and verify the full field remains reachable.",
        "Làm vậy có thể cắt mất nội dung hay điều khiển. Hãy tìm hộp đang bị ràng buộc, cho giảm kích thước tối thiểu hoặc cho chữ xuống dòng nếu phù hợp, rồi kiểm cả ô vẫn tiếp cận được.",
      ),
    ],
    [
      p(
        "Why do you test both 767px and 768px in addition to phone and desktop widths?",
        "Vì sao cần thử cả 767px và 768px ngoài cỡ điện thoại và máy tính?",
      ),
      p(
        "They straddle the default 48rem boundary. The pair detects an off-by-one or reversed media rule that distant widths may not reveal.",
        "Hai cỡ nằm ngay hai phía ngưỡng 48rem với cỡ chữ mặc định. Thử sát ngưỡng giúp phát hiện sai một đơn vị hoặc điều kiện media bị viết ngược mà hai cỡ cách xa nhau có thể không cho thấy.",
      ),
    ],
  ],
  [
    cssSources.book,
    p(
      "Compare the topics in the book's CSS chapters",
      "Đối chiếu các chủ đề ở phần CSS của giáo trình",
    ),
  ],
);
