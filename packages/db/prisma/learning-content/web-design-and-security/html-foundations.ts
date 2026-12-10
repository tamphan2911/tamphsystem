import { p, webLesson } from "./model";

const core =
  "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/";

export const htmlFoundations = [
  webLesson({
    key: "build-the-document-shell-and-declare-language",
    title: p(
      "HTML document structure and page language",
      "Cấu trúc tài liệu HTML và ngôn ngữ của trang",
    ),
    theory: [
      p(
        "HTML describes the parts and meaning of a document. A doctype asks the browser to use standard rendering. The html element wraps the document. Its head contains metadata, including the page title; its body contains the content users read or operate.",
        "HTML mô tả các phần và ý nghĩa của tài liệu. Khai báo doctype yêu cầu trình duyệt hiển thị theo chuẩn. Phần tử html bao cả tài liệu. head chứa thông tin mô tả, trong đó có title; body chứa phần người dùng đọc hoặc thao tác.",
      ),
      p(
        "Declare the page language on html, set UTF-8 so Vietnamese text can be represented, and write a page-specific title. Put the visible main heading in the body. The browser tab title and the visible heading can use similar text, but have distinct roles.",
        "Khai báo ngôn ngữ tại html, đặt UTF-8 để thể hiện chữ tiếng Việt và viết title riêng cho từng trang. Đặt tiêu đề chính nhìn thấy trong body. Tên trên tab và tiêu đề trên trang có thể giống chữ, nhưng có vai trò khác nhau.",
      ),
      p(
        "A browser can recover from some malformed markup. Seeing a page does not mean the structure is valid or the chosen language matches the content. Inspect the resulting document and validate the source.",
        "Trình duyệt có thể tự xử lý một số lỗi mã. Trang hiện ra không có nghĩa cấu trúc hợp lệ hay ngôn ngữ khai báo khớp nội dung. Hãy xem tài liệu được dựng và kiểm mã nguồn.",
      ),
    ],
    source: [
      core + "Basic_HTML_syntax",
      p(
        "Find the document skeleton, especially the difference between head and body.",
        "Tìm khung của tài liệu, nhất là phần khác nhau giữa head và body.",
      ),
    ],
    worked: p(
      "The directory declares English in the English file and Vietnamese in the Vietnamese file. In each, the title is in head and the h1 is in body. The file can show a meaningful tab and heading without CSS.",
      "Tệp tiếng Anh của danh mục khai báo tiếng Anh, tệp tiếng Việt khai báo tiếng Việt. Mỗi tệp đặt title trong head và h1 trong body. Không cần CSS vẫn có tên tab và tiêu đề trang rõ nghĩa.",
    ),
    contrast: p(
      "Putting a heading-shaped string only in title does not make a visible h1.",
      "Đặt một dòng tên trong title thôi không tạo tiêu đề h1 nhìn thấy trên trang.",
    ),
    practice: [
      p(
        "Open your original directory source. Change the title to Campus Directory - Student Services while leaving the h1 unchanged. Reload and record which text changed in the browser tab and which remains in the document.",
        "Mở mã nguồn danh mục ban đầu. Đổi title thành Danh mục trong trường - Dịch vụ sinh viên, giữ nguyên h1. Tải lại rồi ghi chữ nào đổi trên tab và chữ nào không đổi trong tài liệu.",
      ),
      p(
        "The new string appears in the tab. The existing visible h1 is unchanged. If the heading changes too, inspect that you edited only the title element.",
        "Chuỗi mới xuất hiện trên tab. Tiêu đề h1 đang có không đổi. Nếu tiêu đề trang cũng đổi, kiểm xem bạn đã chỉ sửa phần tử title hay chưa.",
      ),
    ],
    check: [
      p(
        "Where does the tab title belong in the source?",
        "Tên hiện trên tab nằm ở đâu trong mã?",
      ),
      p("In title inside head.", "Trong title nằm trong head."),
      p("Only in h1 inside body.", "Chỉ trong h1 ở body."),
      p("Only in the URL fragment.", "Chỉ ở phần neo URL."),
    ],
    explanation: p(
      "The tab title is document metadata, separate from the visible heading.",
      "Tên tab là thông tin mô tả tài liệu, khác với tiêu đề hiện trên trang.",
    ),
  }),
  webLesson({
    key: "select-landmarks-for-their-document-role",
    title: p(
      "Landmarks: header, nav, main, and footer",
      "Các vùng trang: header, nav, main và footer",
    ),
    theory: [
      p(
        "Semantic elements describe a role rather than just a style. A site header introduces the site, nav groups major navigation, main identifies the central content, and a site footer holds supplementary site information. A generic div has no such meaning by itself.",
        "Phần tử ngữ nghĩa nói vùng đó làm gì, không chỉ trông thế nào. header của trang giới thiệu trang, nav gom điều hướng chính, main đánh dấu nội dung trọng tâm và footer đặt thông tin bổ sung. Một div thông thường tự nó không mang nghĩa đó.",
      ),
      p(
        "Partition by what the reader needs to find. In the directory, put the service list and opening-hours title under main. Reserve nav for meaningful site navigation rather than wrapping every inline link in a nav.",
        "Chia vùng theo thông tin người đọc cần tìm. Với danh mục, đặt danh sách dịch vụ và tiêu đề giờ mở cửa trong main. Dành nav cho điều hướng có vai trò rõ, không bọc mọi liên kết trong câu bằng nav.",
      ),
      p(
        "Using named elements does not by itself make every task accessible. Label repeated navigation regions when needed and keep the source order meaningful without CSS.",
        "Dùng phần tử có ngữ nghĩa chưa bảo đảm mọi thao tác đều tiếp cận được. Khi có nhiều vùng điều hướng, đặt nhãn phân biệt nếu cần và giữ thứ tự mã dễ đọc khi bỏ CSS.",
      ),
    ],
    source: [
      core + "Structuring_documents",
      p(
        "Compare large document regions with generic wrappers.",
        "Phân biệt các vùng chính của tài liệu với các phần tử bao chung.",
      ),
    ],
    worked: p(
      "Place the directory heading and description in main. Put routes that switch between sections in nav if they form major navigation. A single contextual link to a specific service can stay in main.",
      "Đặt tiêu đề và mô tả danh mục trong main. Các đường dẫn chuyển giữa những phần lớn có thể đặt trong nav. Liên kết đơn lẻ đến một dịch vụ cụ thể có thể ở ngay trong main.",
    ),
    contrast: p(
      "Making a div visually large does not make it the page's main landmark.",
      "Làm một div trông lớn hơn không biến nó thành vùng nội dung chính của trang.",
    ),
    practice: [
      p(
        "In the directory, add a footer with one sentence saying the data are fictional. Keep the opening-hours link in main, reload, and inspect that the footer is outside main.",
        "Trong danh mục, thêm footer ghi một câu rằng dữ liệu là giả lập. Giữ liên kết giờ trong main, tải lại và kiểm footer nằm bên ngoài main.",
      ),
      p(
        "Use a footer after the main closing tag. The page should still have one main element and the opening-hours link should work unchanged.",
        "Đặt footer sau thẻ đóng main. Trang vẫn có một phần tử main và liên kết giờ mở cửa vẫn hoạt động như trước.",
      ),
    ],
    check: [
      p(
        "Which element identifies the page's primary content?",
        "Phần tử nào đánh dấu nội dung trọng tâm của trang?",
      ),
      p("main", "main"),
      p("footer", "footer"),
      p("head", "head"),
    ],
    explanation: p(
      "Main describes the central content, while head holds metadata.",
      "main mô tả nội dung chính, còn head chứa thông tin mô tả.",
    ),
  }),
  webLesson({
    key: "organize-headings-and-list-service-items",
    title: p(
      "Headings, paragraphs, and lists",
      "Tiêu đề, đoạn văn và danh sách",
    ),
    theory: [
      p(
        "Headings give readers a navigable outline. Heading levels express depth, not size. A paragraph represents a coherent block of prose. Use an unordered list for peer items and an ordered list when sequence itself matters.",
        "Tiêu đề tạo dàn bài để người đọc điều hướng. Cấp tiêu đề thể hiện mức phân chia, không phải độ lớn. Đoạn văn gom một ý diễn đạt liền nhau. Dùng danh sách không thứ tự cho các mục ngang hàng và danh sách có thứ tự khi thứ tự có ý nghĩa.",
      ),
      p(
        "Start with the page's primary heading. Use the next level for sections, then deeper levels for subsections. Use CSS to change the visual scale separately from the outline.",
        "Bắt đầu bằng tiêu đề chính của trang. Dùng cấp ngay dưới cho các mục, rồi cấp sâu hơn cho tiểu mục. Độ lớn chữ chỉnh bằng CSS, không dùng nó để quyết định dàn bài.",
      ),
      p(
        "Bold text and blank lines can look like headings or list items without exposing those relationships. Keep the markup correct even if the page looks acceptable with default styles.",
        "Chữ đậm và dòng trống có thể trông giống tiêu đề hay mục danh sách mà không thể hiện quan hệ đó. Giữ mã đúng nghĩa kể cả khi định dạng mặc định đã nhìn ổn.",
      ),
    ],
    source: [
      core + "Headings_and_paragraphs",
      p(
        "Read the sections on hierarchy and ordered versus unordered lists.",
        "Đọc phần cấp bậc tiêu đề và cách chọn danh sách có hay không có thứ tự.",
      ),
    ],
    worked: p(
      "Use Campus Services Directory as h1, Student Services as h2, and an unordered list for Library and Service Desk. Use an ordered list only for steps such as an arrival or check-in procedure.",
      "Dùng Danh mục dịch vụ trong trường làm h1, Dịch vụ sinh viên làm h2, rồi dùng danh sách không thứ tự cho Thư viện và Quầy hỗ trợ. Chỉ dùng danh sách có thứ tự cho các bước như quy trình đến và nhận hỗ trợ.",
    ),
    contrast: p(
      "If the library needs a subheading for holiday hours, use one level below its section heading rather than choosing by font size.",
      "Nếu thư viện có tiểu mục giờ ngày nghỉ, chọn cấp thấp hơn tiêu đề của mục đó thay vì chọn theo cỡ chữ.",
    ),
    practice: [
      p(
        "Change two service links in your local directory into two items of an unordered list under a meaningful h2. Verify each remains a keyboard-operable link.",
        "Đưa hai liên kết dịch vụ trong danh mục cục bộ thành hai mục của danh sách không thứ tự dưới h2 có nghĩa. Dùng bàn phím kiểm vẫn mở được từng liên kết.",
      ),
      p(
        "Use one ul with two li elements, each containing its own anchor. Press Tab and Enter on each; both routes should still be reachable with the link labels preserved.",
        "Dùng một ul có hai li, mỗi li chứa liên kết riêng. Nhấn Tab rồi Enter ở từng liên kết; cả hai đường dẫn vẫn mở được và tên liên kết còn nguyên.",
      ),
    ],
    check: [
      p(
        "Why should the section heading level not be chosen by visual size?",
        "Vì sao không nên chọn cấp tiêu đề theo cỡ chữ?",
      ),
      p(
        "The level communicates hierarchy independently of style.",
        "Cấp tiêu đề mô tả thứ bậc, độc lập với định kiểu.",
      ),
      p("Larger fonts disable links.", "Chữ lớn làm mất tác dụng liên kết."),
      p(
        "Smaller headings always hide lists.",
        "Tiêu đề nhỏ luôn ẩn danh sách.",
      ),
    ],
    explanation: p(
      "Use semantic hierarchy for structure and CSS for visual size.",
      "Dùng cấp ngữ nghĩa cho cấu trúc và CSS cho cỡ chữ.",
    ),
  }),
];
