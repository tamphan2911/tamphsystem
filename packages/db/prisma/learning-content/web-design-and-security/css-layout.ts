import { cssSources } from "./css-foundations";
import { p, webLesson } from "./model";

export const cssLayout = [
  webLesson({
    key: "keep-normal-flow-and-source-order",
    title: p(
      "Normal flow, positioning and reading order",
      "Luồng bố cục mặc định, định vị và thứ tự đọc",
    ),
    theory: [
      p(
        "In normal flow, block boxes generally stack in the block direction and inline content wraps into lines. Relative positioning offsets a box without removing its original space. An absolutely positioned box normally leaves flow and is placed relative to a containing block.",
        "Trong luồng bố cục mặc định, hộp khối thường xếp nối nhau theo chiều khối, còn nội dung nội dòng xuống dòng khi thiếu chỗ. Định vị tương đối dời hộp nhưng giữ chỗ cũ. Hộp định vị tuyệt đối thường rời luồng và được đặt theo khối chứa.",
      ),
      p(
        "Keep headings and the corresponding content in the logical source order. Use layout containers for alignment. Base keyboard checks on Tab order and the page structure, not just on the position of a box in a screenshot.",
        "Giữ tiêu đề và nội dung tương ứng theo thứ tự hợp lý trong mã HTML. Dùng phần tử chứa để căn bố cục. Khi kiểm bàn phím, dựa vào thứ tự Tab và cấu trúc trang; ảnh chụp vị trí các hộp không đủ.",
      ),
      p(
        "Positioning content by offsets alone can create overlap when text wraps or gets larger. Floats are still useful for text wrapping around a figure, but they are not necessary for assembling the directory layout.",
        "Đặt nội dung chỉ bằng các khoảng dịch chuyển có thể làm phần tử chồng lên nhau khi chữ xuống dòng hoặc lớn hơn. Float vẫn hữu ích để chữ bao quanh hình, nhưng không cần dùng để dàn bố cục danh mục.",
      ),
    ],
    source: [
      cssSources.flow,
      p(
        "Identify the sections on normal flow, floats and positioning.",
        "Tìm các phần về luồng mặc định, float và định vị.",
      ),
    ],
    worked: p(
      "Both the hours section and the planning section stay in flow. On a phone the second section follows the first vertically. On a wide screen Grid places them side by side without rewriting the source.",
      "Mục giờ dịch vụ và mục dự kiến giờ đến đều nằm trong luồng. Trên điện thoại, mục sau nằm dưới mục trước. Khi màn hình rộng, Grid đặt hai mục cạnh nhau mà không đổi thứ tự trong mã.",
    ),
    contrast: p(
      "An absolutely positioned planning section can overlap the table once the side-by-side assumptions stop holding.",
      "Nếu định vị tuyệt đối mục dự kiến, nó có thể đè lên bảng khi không còn đủ chỗ để hai mục đứng cạnh nhau.",
    ),
    practice: [
      p(
        "At 360 CSS pixels, record which section comes first visually and where the keyboard next reaches after activating the skip link.",
        "Ở chiều rộng 360 pixel CSS, ghi mục nào xuất hiện trước và bàn phím tới đâu sau khi mở liên kết bỏ qua.",
      ),
      p(
        "The hours section is above planning. After the skip link focuses main, Tab reaches the visit-hour input, the first control inside main.",
        "Mục giờ dịch vụ đứng trên mục dự kiến. Sau khi liên kết đưa tiêu điểm tới main, Tab đến ô giờ, là điều khiển đầu tiên trong main.",
      ),
    ],
    check: [
      p(
        "What happens to the original space of a relatively positioned box?",
        "Chỗ ban đầu của hộp định vị tương đối thay đổi thế nào?",
      ),
      p(
        "It remains reserved in normal flow.",
        "Vẫn được giữ trong luồng mặc định.",
      ),
      p("It always disappears.", "Luôn biến mất."),
      p(
        "It becomes part of the following element.",
        "Trở thành một phần của phần tử sau.",
      ),
    ],
    explanation: p(
      "Relative offsets affect where the box appears, not the space the normal layout reserved for it.",
      "Độ dịch tương đối đổi vị trí hiển thị, không xóa chỗ bố cục mặc định đã dành.",
    ),
  }),
  webLesson({
    key: "use-flexbox-to-wrap-the-menu",
    title: p(
      "Flexbox: axes, wrapping and local alignment",
      "Flexbox: hai trục, xuống hàng và căn trong nhóm",
    ),
    theory: [
      p(
        "Flexbox lays its items out along a main axis and aligns them across a cross axis. The main axis depends on flex-direction. A flex container is useful for navigation links or small groups of controls whose labels may have different widths.",
        "Flexbox xếp các phần tử theo trục chính và căn chúng theo trục phụ. Trục chính phụ thuộc flex-direction. Hộp Flexbox phù hợp với nhóm liên kết hoặc điều khiển nhỏ có nhãn dài ngắn khác nhau.",
      ),
      p(
        "Set flex-wrap: wrap when items may need another line and use gap for spacing between items. At a small width, check long labels as well as short ones. Keep an understandable DOM order because visual reordering can differ from keyboard traversal.",
        "Đặt flex-wrap: wrap khi phần tử cần xuống hàng và dùng gap để đặt khoảng cách. Ở chiều rộng hẹp, thử cả nhãn dài lẫn nhãn ngắn. Giữ thứ tự DOM dễ hiểu vì thứ tự nhìn thấy có thể khác thứ tự di chuyển bằng bàn phím.",
      ),
      p(
        "Wrapping creates separate flex lines, not a common set of two-dimensional tracks. If items must line up consistently in both rows and columns, Grid is usually the better starting point.",
        "Xuống hàng tạo các dòng flex riêng, không tạo hệ hàng cột chung. Nếu cần nhiều phần tử thẳng hàng theo cả hai chiều, thường nên bắt đầu bằng Grid.",
      ),
    ],
    source: [
      cssSources.flex,
      p(
        "Read the axes and wrapping sections; inspect what changes between row and column.",
        "Đọc phần trục và xuống hàng; để ý khi đổi từ row sang column thì trục nào thay đổi.",
      ),
    ],
    worked: p(
      "The directory styles nav ul as a row with wrapping. The list and anchors still have their HTML roles. Adding a long third item lets it move to the next line without overlapping the header.",
      "Danh mục đặt nav ul thành một hàng cho phép xuống dòng. Danh sách và liên kết vẫn giữ vai trò HTML. Thêm mục thứ ba dài thì mục đó có thể xuống hàng sau mà không đè lên đầu trang.",
    ),
    contrast: p(
      "A fixed-width menu with nowrap can push links beyond a narrow viewport.",
      "Menu có chiều rộng cứng và nowrap có thể đẩy liên kết ra ngoài vùng nhìn trên màn hình hẹp.",
    ),
    practice: [
      p(
        "Add a third nav anchor targeting #planning and label it 'Review planning instructions before visiting'. At 320px, find the wrapped line and check the anchor still works.",
        "Thêm liên kết thứ ba trong nav trỏ #planning, đặt chữ ‘Xem hướng dẫn dự kiến trước khi đến’. Ở 320px, tìm hàng mới và thử liên kết.",
      ),
      p(
        "Place it in a new li. Keep flex-wrap: wrap on the list and let long text wrap. Activating the link changes the URL fragment to #planning.",
        "Đặt liên kết trong một li mới. Giữ flex-wrap: wrap trên danh sách và cho chữ dài xuống dòng. Mở liên kết thì phần neo URL đổi thành #planning.",
      ),
    ],
    check: [
      p(
        "Which rule lets flex items continue on another line?",
        "Quy tắc nào cho phép phần tử flex chuyển sang hàng khác?",
      ),
      p("flex-wrap: wrap", "flex-wrap: wrap"),
      p("justify-content: center", "justify-content: center"),
      p("text-align: right", "text-align: right"),
    ],
    explanation: p(
      "The wrap setting governs whether new flex lines can be formed.",
      "Thuộc tính wrap quyết định có được tạo thêm dòng flex hay không.",
    ),
  }),
  webLesson({
    key: "use-grid-for-readable-tracks",
    title: p(
      "Grid tracks and flexible minimums",
      "Đường lưới Grid và chiều rộng tối thiểu linh hoạt",
    ),
    theory: [
      p(
        "Grid defines rows and columns called tracks. A fraction unit shares the available space after fixed contributions such as gaps. An item can span multiple tracks, while the semantic order of the source stays the same.",
        "Grid xác định các hàng và cột, gọi chung là track. Đơn vị fr chia phần không gian còn lại sau khi trừ khoảng cách và các phần cố định. Một phần tử có thể trải qua nhiều track mà thứ tự ngữ nghĩa trong mã vẫn giữ nguyên.",
      ),
      p(
        "For columns that must be able to shrink, use minmax(0, 3fr) and minmax(0, 2fr) rather than relying on a content-driven minimum. Ensure the content also wraps; track sizing alone is not enough. Set introductory text and the diagram to span both tracks where that helps reading.",
        "Nếu cột cần co được, dùng minmax(0, 3fr) và minmax(0, 2fr) thay vì để nội dung tự quyết định độ rộng tối thiểu. Vẫn phải cho nội dung xuống dòng vì kích thước track không tự xử lý chữ tràn. Có thể cho đoạn giới thiệu và sơ đồ trải qua cả hai cột để dễ đọc.",
      ),
      p(
        "A 3:2 track ratio allocates available width; it does not guarantee every child has enough room. Check long text and controls separately before concluding the page fits.",
        "Tỷ lệ 3:2 chia chiều rộng có sẵn, không bảo đảm mọi phần tử con đều đủ chỗ. Hãy kiểm tra riêng chữ dài và điều khiển trước khi kết luận trang vừa màn hình.",
      ),
    ],
    source: [
      cssSources.grid,
      p(
        "Read flexible tracks, gaps, and positioning an item across grid lines.",
        "Đọc phần track linh hoạt, khoảng cách và đặt một phần tử trải qua các đường lưới.",
      ),
    ],
    worked: p(
      "With 816px inside main and a 16px gap, 800px remains for tracks. A 3:2 split produces tracks of 480px and 320px. The figure spans both tracks plus the separating gap.",
      "Nếu trong main có 816px và khoảng cách giữa cột là 16px, còn 800px để chia. Theo tỷ lệ 3:2, hai cột rộng 480px và 320px. Sơ đồ trải qua cả hai cột và khoảng giữa.",
    ),
    contrast: p(
      "A single-column layout does not need to reserve a gap for a second track.",
      "Bố cục một cột không cần dành khoảng cách cho cột thứ hai.",
    ),
    practice: [
      p(
        "On a wide viewport, use the computed Grid inspector to confirm there are two tracks and the first is wider. Compare with the same document at 360px.",
        "Ở màn hình rộng, dùng công cụ Grid để xác nhận có hai cột và cột đầu rộng hơn. Mở cùng tài liệu ở 360px để đối chiếu.",
      ),
      p(
        "At the wide setting the ratios are 3:2 after the gap. At 360px there is one column, and the hours and planning sections stack.",
        "Ở chiều rộng lớn, hai cột chia theo tỷ lệ 3:2 sau khi trừ khoảng giữa. Ở 360px chỉ có một cột, hai mục xếp dọc.",
      ),
    ],
    check: [
      p(
        "Are gaps included before or after the leftover space is divided across fr tracks?",
        "Khoảng cách giữa cột được tính trước hay sau khi chia phần còn lại theo fr?",
      ),
      p(
        "Reserve the gaps before sharing out the remaining space.",
        "Chừa khoảng cách trước rồi mới chia chỗ còn lại.",
      ),
      p(
        "Add the gaps afterward without considering container width.",
        "Chia xong rồi cộng khoảng cách mà không xét chiều rộng hộp.",
      ),
      p("Gaps replace the smaller track.", "Khoảng cách thay cho cột nhỏ hơn."),
    ],
    explanation: p(
      "The track fractions divide the remaining space after the gap is accounted for.",
      "Đơn vị fr chia không gian còn lại sau khi đã tính khoảng giữa.",
    ),
  }),
  webLesson({
    key: "pick-breakpoints-from-content",
    title: p(
      "Responsive layout, breakpoints and flexible images",
      "Bố cục đáp ứng, điểm chuyển và hình co theo khung",
    ),
    theory: [
      p(
        "A responsive layout adapts to the available space. Start with a usable narrow arrangement, then apply a media query where the content has enough room for a different arrangement. CSS widths in such a query refer to the viewport, not the model name of the device.",
        "Bố cục đáp ứng điều chỉnh theo không gian đang có. Bắt đầu với cách bày dùng tốt ở màn hình hẹp, rồi dùng media query khi nội dung đủ chỗ để bày khác đi. Chiều rộng dùng trong câu truy vấn là chiều rộng vùng nhìn, không phải tên mẫu thiết bị.",
      ),
      p(
        "Use the viewport meta element on mobile. Let images shrink within the container with max-inline-size: 100% and block-size: auto to retain the shape. Test immediately below and at a min-width threshold as well as common narrow and wide sizes.",
        "Dùng thẻ meta viewport trên điện thoại. Cho hình thu nhỏ trong khung bằng max-inline-size: 100% và block-size: auto để giữ tỷ lệ. Ngoài các chiều rộng thường gặp, hãy thử ngay dưới và đúng tại ngưỡng min-width.",
      ),
      p(
        "Never hide horizontal overflow just to make a scrollbar disappear. Find which piece exceeds the container, then allow it to shrink or wrap, or give a genuinely wide data component an independent scrolling region. Verify the important content is still available.",
        "Không ẩn phần tràn ngang chỉ để thanh cuộn biến mất. Tìm phần vượt khung rồi cho nó co hoặc xuống dòng; nếu dữ liệu thực sự cần rộng, có thể cho riêng thành phần đó cuộn. Kiểm lại thông tin quan trọng vẫn đọc được.",
      ),
    ],
    source: [
      cssSources.responsive,
      p(
        "Read the fluid layout, flexible image and viewport sections before trying the breakpoint.",
        "Đọc phần bố cục linh hoạt, hình co theo khung và viewport trước khi thử điểm chuyển.",
      ),
    ],
    worked: p(
      "The workshop switches to two tracks at 48rem, normally 768 CSS pixels with the browser's default 16px initial font size. At 767px the two directory sections are stacked; at 768px they share a row.",
      "Bài thực hành chuyển sang hai cột ở 48rem, thường là 768 pixel CSS khi cỡ chữ ban đầu của trình duyệt là 16px. Ở 767px, hai mục xếp dọc; ở 768px, chúng nằm cùng hàng.",
    ),
    contrast: p(
      "When new words make the planning fieldset too narrow, use the content as evidence for changing the breakpoint rather than picking another phone size.",
      "Nếu nhãn mới làm nhóm biểu mẫu quá chật, dựa vào nội dung để đổi điểm chuyển thay vì chọn theo kích thước một mẫu điện thoại khác.",
    ),
    practice: [
      p(
        "Resize to 320, 767, 768 and 1280 CSS pixels. Record the column count at each width and verify the horizontal scrollbar is unnecessary.",
        "Đổi lần lượt sang 320, 767, 768 và 1280 pixel CSS. Ghi số cột tại mỗi chiều rộng và kiểm xem có phải cuộn ngang cả trang không.",
      ),
      p(
        "With default browser text sizing the counts are 1, 1, 2 and 2. The text and image fit at the narrow size without discarding anything.",
        "Với cỡ chữ mặc định của trình duyệt, số cột lần lượt là 1, 1, 2 và 2. Chữ và hình vừa ở chiều rộng hẹp mà không mất nội dung.",
      ),
    ],
    check: [
      p(
        "Which observation checks the exact threshold rather than just two distant sizes?",
        "Quan sát nào kiểm đúng điểm chuyển thay vì chỉ thử hai cỡ cách xa nhau?",
      ),
      p(
        "Compare 767px with 768px at the default text size.",
        "So 767px với 768px ở cỡ chữ mặc định.",
      ),
      p("Compare two different colors at 1280px.", "So hai màu ở 1280px."),
      p(
        "Use only a screenshot of a large desktop.",
        "Chỉ xem ảnh chụp màn hình rộng.",
      ),
    ],
    explanation: p(
      "Adjacent viewport widths reveal whether the layout changes at the declared boundary.",
      "Hai chiều rộng sát nhau cho biết bố cục có đổi tại ngưỡng đã khai báo không.",
    ),
  }),
  webLesson({
    key: "keep-motion-and-utilities-optional",
    title: p(
      "Transitions, reduced motion and CSS utilities",
      "Hiệu ứng chuyển tiếp, giảm chuyển động và lớp tiện ích",
    ),
    theory: [
      p(
        "A transition interpolates an animatable property between states. A transform changes the rendered position or shape without generally moving surrounding boxes in normal flow. A utility class applies a small styling rule; a framework bundles such classes and other conventions.",
        "Hiệu ứng chuyển tiếp nội suy giữa các giá trị có thể chuyển động của một thuộc tính. Transform đổi vị trí hoặc hình dạng khi hiển thị, thường không dời các hộp xung quanh trong luồng. Lớp tiện ích áp dụng một quy tắc nhỏ; framework gom các lớp như vậy cùng những quy ước khác.",
      ),
      p(
        "Make a state readable without animation. For optional motion, declare it only when prefers-reduced-motion is no-preference. Learn the underlying property before adopting utility names so you can explain the CSS the browser actually applies.",
        "Thiết kế sao cho trạng thái vẫn nhận ra được dù không có hiệu ứng. Với chuyển động không bắt buộc, chỉ khai báo khi prefers-reduced-motion là no-preference. Hiểu thuộc tính gốc trước khi dùng lớp tiện ích để giải thích được CSS thực tế trình duyệt áp dụng.",
      ),
      p(
        "Reduced motion does not mean controls lose interaction feedback. Show the final style immediately. A framework does not guarantee accessibility, good breakpoints or correct source order, and this local exercise needs no remote dependency.",
        "Giảm chuyển động không có nghĩa là điều khiển mất phản hồi. Hãy hiện ngay kiểu cuối. Framework không bảo đảm khả năng tiếp cận, điểm chuyển hợp lý hay thứ tự HTML đúng; bài thực hành trên máy cũng không cần thư viện từ xa.",
      ),
    ],
    source: [
      cssSources.motion,
      p(
        "Find how browser preference changes the query and compare both states.",
        "Xem tùy chọn của người dùng làm câu truy vấn thay đổi thế nào, rồi so hai trạng thái.",
      ),
    ],
    worked: p(
      "The directory's button changes background on hover. In the no-preference branch it interpolates over 120ms. In the reduce setting the background change is immediate, and the keyboard outline still appears.",
      "Nút của danh mục đổi nền khi rê chuột. Khi người dùng không yêu cầu giảm chuyển động, hiệu ứng kéo dài 120ms. Khi yêu cầu giảm, nền đổi ngay và viền tiêu điểm bàn phím vẫn hiện.",
    ),
    contrast: p(
      "A utility that removes outlines for all buttons can harm the same keyboard behavior even when the framework is working exactly as designed.",
      "Lớp tiện ích bỏ viền của mọi nút có thể làm hỏng dấu hiệu bàn phím dù framework hoạt động đúng thiết kế.",
    ),
    practice: [
      p(
        "Emulate reduced motion in browser DevTools. Compare the button's computed transition duration with and without that preference.",
        "Trong DevTools, mô phỏng tùy chọn giảm chuyển động. So thời lượng transition của nút khi có và không có tùy chọn đó.",
      ),
      p(
        "The duration is 0s with reduced motion and 0.12s without it. Keyboard focus remains visible in both settings.",
        "Thời lượng là 0 giây khi giảm chuyển động và 0,12 giây ở chế độ thường. Dấu tiêu điểm bàn phím vẫn hiện trong cả hai trường hợp.",
      ),
    ],
    check: [
      p(
        "Which part should still work when reduced motion is enabled?",
        "Bật giảm chuyển động thì phần nào vẫn phải hoạt động?",
      ),
      p(
        "The control's interaction and visible focus state.",
        "Tương tác với điều khiển và dấu tiêu điểm nhìn thấy được.",
      ),
      p(
        "Every optional transition must remain.",
        "Mọi hiệu ứng tùy chọn phải giữ nguyên.",
      ),
      p(
        "The framework must load a larger stylesheet.",
        "Framework phải tải tệp CSS lớn hơn.",
      ),
    ],
    explanation: p(
      "Reduce removes optional motion, not the information or functionality a control conveys.",
      "Giảm chuyển động chỉ bỏ hiệu ứng tùy chọn, không bỏ thông tin hay chức năng của điều khiển.",
    ),
  }),
];
