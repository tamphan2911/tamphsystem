import { p, webLesson } from "./model";

const css = "https://developer.mozilla.org/en-US/docs/";
const style = css + "Learn_web_development/Core/Styling_basics/";
const layout = css + "Learn_web_development/Core/CSS_layout/";
export const cssSources = {
  book: "https://learningwebdesign.com/toc.html",
  cascade: style + "Handling_conflicts",
  contrast: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html",
  focus: css + "Web/CSS/Reference/Selectors/:focus-visible",
  box: style + "Box_model",
  flow: layout + "Introduction",
  flex: layout + "Flexbox",
  grid: layout + "Grids",
  responsive: layout + "Responsive_Design",
  motion: css + "Web/CSS/Reference/At-rules/@media/prefers-reduced-motion",
};

const colorAndContrast = webLesson({
  key: "pair-text-colors-with-the-rendered-background",
  title: p("Text, surfaces and contrast", "Màu chữ, nền và độ tương phản"),
  theory: [
    p(
      "A text color is readable in context, against the surface where the browser actually paints it. Contrast ratio compares the relative luminance of text and background. Distinct hues can still have nearly the same luminance.",
      "Màu chữ chỉ dễ đọc khi xét cùng màu nền mà trình duyệt thực sự hiển thị. Tỷ lệ tương phản so độ chói tương đối của chữ và nền. Hai màu khác sắc vẫn có thể có độ chói gần bằng nhau.",
    ),
    p(
      "For regular text, use at least 4.5:1 as the WCAG AA contrast target. Large text has a lower minimum. Check default, hover and other rendered states. CSS custom properties let the stylesheet name common values such as --ink and --surface once, but every pair used still needs checking.",
      "Với chữ thông thường, dùng tỷ lệ tối thiểu 4,5:1 theo mức AA của WCAG. Chữ lớn có ngưỡng thấp hơn. Cần kiểm cả kiểu mặc định, khi rê chuột và các trạng thái hiển thị khác. Biến CSS giúp đặt tên một lần cho giá trị dùng chung như --ink và --surface, nhưng vẫn phải kiểm từng cặp màu đã dùng.",
    ),
    p(
      "Passing a color check does not replace checking text enlargement, focus, or labels. Opacity can blend with the background, so checking an isolated hex color alone is not enough.",
      "Đạt yêu cầu về màu không thay cho kiểm phóng to chữ, tiêu điểm hay nhãn. Độ trong suốt có thể hòa chữ với nền nên không thể chỉ kiểm một mã màu riêng lẻ.",
    ),
  ],
  source: [
    cssSources.contrast,
    p(
      "Read the minimum contrast criteria and distinguish ordinary text from large text.",
      "Đọc tiêu chí tương phản và phân biệt chữ thường với chữ lớn.",
    ),
  ],
  worked: p(
    "The starter uses white button text on a dark green background. Inspect the computed foreground and background before evaluating contrast. The visible focus outline is a separate signal, not a substitute for readable button text.",
    "Tệp ban đầu dùng chữ trắng trên nền nút xanh đậm. Kiểm màu chữ và màu nền tính được trước khi đánh giá tương phản. Viền tiêu điểm là dấu hiệu riêng, không thay cho chữ trên nút phải dễ đọc.",
  ),
  contrast: p(
    "Light gray on white can still be too faint even when it looks different from the page's green accent.",
    "Chữ xám nhạt trên nền trắng vẫn có thể quá mờ dù nhìn khác màu xanh nhấn của trang.",
  ),
  practice: [
    p(
      "Use the browser's color inspector to compare the normal link color against the canvas background. Then check the button's text against its own background. Do not compare either against a white swatch if it is not rendered on white.",
      "Dùng công cụ xem màu của trình duyệt để so màu liên kết thường với nền trang. Sau đó so chữ trên nút với nền của nút. Không lấy nền trắng để so nếu chữ không hiển thị trên nền trắng.",
    ),
    p(
      "Compare the computed pairs, not the variable names: the link uses accent over canvas, while the button uses surface over accent. Both starter pairs exceed 4.5:1.",
      "So các cặp màu thực tế, không chỉ nhìn tên biến: liên kết dùng accent trên canvas, còn nút dùng surface trên accent. Cả hai cặp trong tệp ban đầu đều vượt 4,5:1.",
    ),
  ],
  check: [
    p(
      "Which background belongs in a contrast check for text on a solid button?",
      "Nên dùng màu nền nào khi kiểm tương phản chữ trên nút có nền đặc?",
    ),
    p(
      "The button's rendered background behind its text.",
      "Màu nền hiển thị ngay sau chữ trên nút.",
    ),
    p("The page background outside the button.", "Màu nền trang ngoài nút."),
    p(
      "The separate color of the keyboard focus outline.",
      "Màu riêng của viền tiêu điểm bàn phím.",
    ),
  ],
  explanation: p(
    "Contrast is evaluated against the background actually adjacent to the text.",
    "Tỷ lệ tương phản được tính theo nền thực tế ở ngay sau chữ.",
  ),
});

export const cssFoundations = [
  webLesson({
    key: "link-the-stylesheet-and-read-the-cascade",
    title: p(
      "External stylesheets and the cascade",
      "Tệp CSS riêng và cách trình duyệt chọn quy tắc",
    ),
    theory: [
      p(
        "HTML describes the document; a stylesheet supplies presentation rules. A CSS rule has a selector and declarations. For each property on an element, the cascade determines which applicable declaration wins.",
        "HTML mô tả tài liệu, còn tệp CSS chứa quy tắc trình bày. Một quy tắc CSS có bộ chọn và các khai báo. Với từng thuộc tính của một phần tử, cơ chế cascade xác định khai báo nào được áp dụng khi có nhiều khai báo cùng phù hợp.",
      ),
      p(
        "Link the external CSS in head. In the simple case of competing normal rules from the same author and layer, compare selector specificity; use source order to break ties. Inheritance is a separate fallback for inheritable properties such as color when the element has no value of its own.",
        "Liên kết tệp CSS trong head. Khi hai quy tắc thường do cùng tác giả viết và nằm cùng lớp, hãy so độ ưu tiên của bộ chọn. Nếu bằng nhau, quy tắc viết sau thắng. Kế thừa là cơ chế khác: thuộc tính như color có thể lấy giá trị của phần tử cha khi phần tử con không có giá trị riêng.",
      ),
      p(
        "Origin, importance and layer order can decide a winner before specificity. Inspect the computed value and trace it to its source before adding another selector. A failed CSS request and an overridden declaration are different problems.",
        "Nguồn khai báo, mức quan trọng và thứ tự lớp có thể quyết định trước khi so bộ chọn. Hãy xem giá trị tính được và lần về quy tắc nguồn trước khi thêm bộ chọn. Tải tệp CSS thất bại khác với tải được nhưng khai báo bị ghi đè.",
      ),
    ],
    source: [
      cssSources.cascade,
      p(
        "Compare the sections on specificity, source order and inheritance.",
        "Đối chiếu phần độ ưu tiên, thứ tự khai báo và kế thừa.",
      ),
    ],
    worked: p(
      "Link directory.css with a stylesheet link in head. With equal selectors, a later nav a rule changes the link color. A rule that targets a particular class can be more specific than nav a even if placed earlier.",
      "Dùng thẻ link trong head để nạp directory.css. Với hai bộ chọn giống nhau, quy tắc nav a viết sau sẽ quyết định màu. Quy tắc nhắm một lớp cụ thể có thể ưu tiên hơn nav a dù đặt trước.",
    ),
    contrast: p(
      "If the Network panel shows a missing directory.css, reordering selectors inside the file cannot fix the request.",
      "Nếu bảng Network cho thấy không tìm thấy directory.css, đổi thứ tự bộ chọn trong tệp không làm trình duyệt tải được nó.",
    ),
    practice: [
      p(
        "With the workshop open, append a rule that changes only nav links to #1944a0. In DevTools, record which rule wins for a nav link and compare the skip link.",
        "Mở bài thực hành, thêm cuối tệp quy tắc chỉ đổi liên kết trong nav sang #1944a0. Dùng DevTools ghi quy tắc thắng trên một liên kết trong nav rồi so với liên kết bỏ qua.",
      ),
      p(
        "Use nav a { color: #1944a0; }. The nav link now has the new computed color, while the skip link outside nav still uses the original a rule.",
        "Dùng nav a { color: #1944a0; }. Liên kết trong nav nhận màu mới, còn liên kết bỏ qua nằm ngoài nav vẫn dùng quy tắc a cũ.",
      ),
    ],
    check: [
      p(
        "Two normal declarations in the same layer use the identical selector and both apply. Which one wins?",
        "Hai khai báo thường cùng lớp dùng bộ chọn giống hệt nhau và đều áp dụng. Khai báo nào thắng?",
      ),
      p("The later one.", "Khai báo viết sau."),
      p(
        "The one inherited from a sibling.",
        "Khai báo kế thừa từ phần tử anh em.",
      ),
      p("The one with the longer value.", "Khai báo có giá trị dài hơn."),
    ],
    explanation: p(
      "With all earlier factors tied, source order breaks the tie.",
      "Khi các yếu tố ưu tiên trước đó đều bằng nhau, thứ tự khai báo quyết định.",
    ),
  }),
  colorAndContrast,
  webLesson({
    key: "choose-selectors-for-purpose-and-state",
    title: p(
      "Selectors, states and visible keyboard focus",
      "Bộ chọn, trạng thái và dấu tiêu điểm bàn phím",
    ),
    theory: [
      p(
        "Type selectors match element names, class selectors match a reusable label and attribute selectors match an attribute condition. Pseudo-classes such as :hover and :focus-visible match states. They are not equivalent states.",
        "Bộ chọn theo thẻ khớp tên phần tử, bộ chọn lớp khớp nhãn dùng lại được, còn bộ chọn thuộc tính xét điều kiện trên thuộc tính. Các lớp giả như :hover và :focus-visible khớp trạng thái, nhưng chúng không biểu thị cùng một trạng thái.",
      ),
      p(
        "Keep a visible focus indicator for links and controls. Style :focus-visible, then use Tab to check where it appears. Reserve underline or another non-color cue for links when color alone would not distinguish them from nearby text.",
        "Giữ dấu tiêu điểm rõ cho liên kết và điều khiển. Định dạng :focus-visible rồi dùng Tab để xem dấu hiện ở đâu. Giữ gạch chân hoặc dấu hiệu không phụ thuộc màu nếu màu chữ không đủ phân biệt liên kết với phần văn bản gần đó.",
      ),
      p(
        "A hover-only cue does not serve keyboard users. Do not remove an outline without an effective replacement. Read contrast against the rendered surface, not against an unrelated background color.",
        "Dấu chỉ hiện khi rê chuột không giúp người dùng bàn phím. Không bỏ viền tiêu điểm nếu chưa có dấu thay thế hiệu quả. Hãy xét độ tương phản với nền hiển thị thực tế, không so với một màu nền không liên quan.",
      ),
    ],
    source: [
      cssSources.focus,
      p(
        "Read the keyboard examples and why :focus-visible is different from :focus.",
        "Đọc các ví dụ bàn phím và điểm khác nhau giữa :focus-visible với :focus.",
      ),
    ],
    worked: p(
      "The directory uses a visible outline on links, input fields and buttons. The submit button also changes color on hover, but the outline still identifies the focused control without a pointer.",
      "Danh mục hiện viền khi liên kết, ô nhập hoặc nút nhận tiêu điểm phù hợp. Nút gửi cũng đổi màu khi rê chuột, nhưng không cần chuột vẫn nhận ra điều khiển đang có tiêu điểm nhờ viền.",
    ),
    contrast: p(
      "Removing an outline in favor of a background change can make a focused link hard to distinguish inside a paragraph.",
      "Bỏ viền và chỉ đổi nền có thể khiến liên kết đang nhận tiêu điểm khó nhận ra trong đoạn văn.",
    ),
    practice: [
      p(
        "Press Tab through the starter, then record the outline width for the skip link and for the visit-hour control. Check that Enter still activates the link.",
        "Nhấn Tab qua trang ban đầu, rồi ghi độ dày viền ở liên kết bỏ qua và ô giờ đến. Kiểm Enter vẫn mở liên kết.",
      ),
      p(
        "Both controls show a 3px outline when reached with the keyboard. On the skip link, Enter sends focus to the main landmark.",
        "Cả hai hiện viền 3px khi được chọn bằng bàn phím. Khi nhấn Enter ở liên kết bỏ qua, tiêu điểm chuyển sang vùng nội dung chính.",
      ),
    ],
    check: [
      p(
        "Which condition tests a keyboard focus style?",
        "Điều kiện nào kiểm đúng kiểu tiêu điểm bàn phím?",
      ),
      p(
        "Reach the control with Tab and inspect its outline.",
        "Dùng Tab đến điều khiển rồi xem viền.",
      ),
      p(
        "Move only the pointer over its parent.",
        "Chỉ rê chuột lên phần tử cha.",
      ),
      p(
        "Read the button's text without focusing it.",
        "Đọc chữ trên nút khi nút chưa có tiêu điểm.",
      ),
    ],
    explanation: p(
      "Tab exercises the focus state rather than the separate pointer hover state.",
      "Tab tạo trạng thái tiêu điểm, khác với trạng thái rê chuột.",
    ),
  }),
  webLesson({
    key: "measure-the-box-including-padding",
    title: p(
      "The box model, box sizing and usable text",
      "Mô hình hộp, cách tính kích thước và chữ dễ đọc",
    ),
    theory: [
      p(
        "The content, padding and border make up the visible box. Margin creates space outside it. Under content-box, width sets the content width; with border-box, it includes padding and border.",
        "Nội dung, đệm và viền tạo nên hộp nhìn thấy. Margin tạo khoảng cách bên ngoài. Với content-box, width chỉ đặt độ rộng nội dung; với border-box, giá trị đó gồm cả đệm và viền.",
      ),
      p(
        "Use rem for spacing tied to root text size and unitless line height to let the line spacing follow font size. Set a maximum width where comfortable reading needs it, but allow the box and text to shrink or wrap on smaller screens.",
        "Dùng rem cho khoảng cách cần đi theo cỡ chữ gốc và dùng line-height không đơn vị để khoảng dòng thay đổi theo cỡ chữ. Có thể giới hạn chiều rộng tối đa để dễ đọc, nhưng cần cho hộp co và chữ xuống dòng ở màn hình hẹp.",
      ),
      p(
        "A width that fits an English label at one zoom is not proof it fits Vietnamese or larger text. Avoid fixed heights on wrapped text. Border-box does not include margins, and it cannot prevent a long unbreakable token from overflowing by itself.",
        "Chiều rộng vừa với nhãn tiếng Anh ở một mức thu phóng chưa chắc vừa tiếng Việt hay chữ lớn hơn. Tránh đặt chiều cao cố định cho chữ có thể xuống dòng. Border-box không tính margin và không tự ngăn một chuỗi dài không ngắt bị tràn.",
      ),
    ],
    source: [
      cssSources.box,
      p(
        "Locate the standard and alternative box models and inspect the computed diagram.",
        "Tìm mô hình hộp chuẩn, mô hình thay thế và xem sơ đồ kích thước tính được.",
      ),
    ],
    worked: p(
      "A 240px content box with 12px padding and 1px border on each side is 266px wide before margins. With the same values and border-box, the outer width is 240px and the content width is 214px.",
      "Hộp nội dung 240px có đệm 12px và viền 1px mỗi bên sẽ rộng 266px chưa tính lề. Giữ nguyên các giá trị nhưng dùng border-box thì hộp rộng 240px, còn nội dung rộng 214px.",
    ),
    contrast: p(
      "A 240px border box plus two 12px margins still accounts for 264px in the row.",
      "Hộp border-box rộng 240px cộng hai lề 12px vẫn cần 264px trong hàng.",
    ),
    practice: [
      p(
        "Inspect the visit-hour field in DevTools. With default 16px root text and enough space, predict the border-box width of 10rem, then compare it with the page.",
        "Kiểm ô giờ đến trong DevTools. Với cỡ chữ gốc mặc định 16px và đủ chỗ, dự đoán chiều rộng border-box của 10rem rồi đối chiếu trên trang.",
      ),
      p(
        "The outer input box is 160 CSS pixels, including its padding and border. Its content width is smaller.",
        "Hộp ngoài của ô nhập rộng 160 pixel CSS, gồm đệm và viền. Phần nội dung hẹp hơn.",
      ),
    ],
    check: [
      p(
        "Which part is never included in the specified border-box width?",
        "Phần nào không nằm trong chiều rộng khai báo theo border-box?",
      ),
      p("Margin.", "Margin, tức lề ngoài."),
      p("Border.", "Viền."),
      p("Padding.", "Đệm."),
    ],
    explanation: p(
      "Border-box runs through the edges of the border; margins space that box from its neighbors.",
      "Border-box tính đến mép viền; lề ngoài tạo khoảng cách với hộp bên cạnh.",
    ),
  }),
];
