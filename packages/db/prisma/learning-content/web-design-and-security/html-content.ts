import { p, webLesson } from "./model";

const mdn =
  "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/";
export const htmlSources = {
  book: "https://learningwebdesign.com/toc.html",
  links: mdn + "Creating_links",
  images: mdn + "HTML_images",
  tables: mdn + "HTML_table_basics",
  forms: mdn + "HTML_forms",
  iframe:
    "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe",
  validation:
    "https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Constraint_validation",
};

export const htmlContent = [
  webLesson({
    key: "give-links-an-informative-name-and-destination",
    title: p(
      "Links, descriptive names, and page anchors",
      "Liên kết, tên có nghĩa và điểm neo trong trang",
    ),
    theory: [
      p(
        "An anchor with href navigates to a destination. Its link text should identify that destination or purpose. A fragment targets an element with a matching ID inside the document rather than a separate file.",
        "Phần tử a có href dùng để mở một đích. Chữ trên liên kết cần nói rõ nơi đến hoặc công dụng. Phần neo trỏ đến phần tử có ID tương ứng trong cùng tài liệu, không phải tệp khác.",
      ),
      p(
        "Write a label that makes sense when read by itself, and test the href from the actual served location. Prefer a native link for navigation and a button for an action that does not navigate to a resource.",
        "Viết tên mà khi đọc riêng vẫn có nghĩa, rồi thử href tại đúng vị trí phục vụ. Dùng liên kết chuẩn để điều hướng, còn nút phù hợp với thao tác không mở một tài nguyên.",
      ),
      p(
        "A destination that opens successfully can still be misleading when the label promises different content. Do not rely on surrounding paragraphs or a tooltip for an essential description of the target.",
        "Đích mở được vẫn có thể gây hiểu lầm nếu tên liên kết hứa nội dung khác. Đừng dựa vào đoạn văn xung quanh hoặc lời gợi ý khi rê chuột để nói thông tin quan trọng về đích.",
      ),
    ],
    source: [
      htmlSources.links,
      p(
        "Read the parts on descriptive link text and document fragments.",
        "Đọc phần tên liên kết có nghĩa và đoạn neo trong tài liệu.",
      ),
    ],
    worked: p(
      "Use an anchor labeled Library opening hours that points to hours.html. In a longer directory, an additional link called Skip to service hours can point to #service-hours where an element has id=service-hours.",
      "Dùng liên kết Giờ mở cửa thư viện trỏ đến hours.html. Nếu danh mục dài, có thể thêm liên kết Chuyển đến giờ dịch vụ trỏ tới #service-hours trên phần tử có id=service-hours.",
    ),
    contrast: p(
      "The word 'here' does not distinguish hours from directions if both links appear together.",
      "Chữ ‘tại đây’ không phân biệt giờ mở cửa với chỉ đường khi hai liên kết nằm cạnh nhau.",
    ),
    practice: [
      p(
        "In a served HTML file, add a link to #hours and an h2 with id=hours. Verify that Enter follows the link and that the address ends in #hours.",
        "Trong tệp HTML đang phục vụ, thêm liên kết đến #hours và h2 có id=hours. Dùng Enter mở liên kết rồi kiểm địa chỉ kết thúc bằng #hours.",
      ),
      p(
        "For example, use an anchor whose href is #hours and whose text is Service hours. The target needs exactly id=hours, without the leading #.",
        "Ví dụ, dùng liên kết có href là #hours và chữ Giờ dịch vụ. Phần tử đích ghi đúng id=hours, không có dấu # ở đầu.",
      ),
    ],
    check: [
      p(
        "Which name best describes a link to a page of opening times?",
        "Tên nào phù hợp nhất cho liên kết tới trang ghi giờ mở cửa?",
      ),
      p("Library opening hours.", "Giờ mở cửa thư viện."),
      p("Here.", "Tại đây."),
      p("More.", "Xem thêm."),
    ],
    explanation: p(
      "The first label describes what users will find even outside the surrounding sentence.",
      "Tên đầu cho biết nội dung ở đích kể cả khi đọc ngoài câu xung quanh.",
    ),
  }),
  webLesson({
    key: "write-alternative-text-for-the-image-purpose",
    title: p(
      "Images, alternative text, and captions",
      "Hình ảnh, văn bản thay thế và chú thích",
    ),
    theory: [
      p(
        "An image can convey information, support a link, or be purely decorative. Alternative text identifies the meaning or function needed when the image cannot be seen. A caption is visible context; it does not automatically replace the alternative for the image itself.",
        "Hình có thể cung cấp thông tin, làm một phần liên kết hoặc chỉ để trang trí. Văn bản thay thế nêu ý nghĩa hay công dụng cần biết khi không nhìn thấy hình. Chú thích là phần giải thích nhìn thấy trên trang, không tự động thay thế mô tả của hình.",
      ),
      p(
        "Choose the text by purpose. For a simple directional diagram, state what someone needs to do; for decoration with no additional information, use an empty alt attribute. If several details matter, put them in readable surrounding prose as well.",
        "Chọn văn bản theo mục đích. Với sơ đồ chỉ đường đơn giản, nêu người xem cần đi đâu; với hình thuần trang trí không bổ sung thông tin, để alt rỗng. Nếu nhiều chi tiết quan trọng, trình bày thêm bằng văn bản đọc được cạnh hình.",
      ),
      p(
        "A filename is not a useful alternative. Do not repeat an adjacent sentence unnecessarily, and do not rely on color or the image loading to communicate a mandatory instruction.",
        "Tên tệp không phải văn bản thay thế hữu ích. Không lặp câu bên cạnh khi không cần, và không dùng riêng màu sắc hay hình tải được để truyền đạt chỉ dẫn bắt buộc.",
      ),
    ],
    source: [
      htmlSources.images,
      p(
        "Compare the roles of alt, src and figcaption.",
        "Đối chiếu vai trò của alt, src và figcaption.",
      ),
    ],
    worked: p(
      "A diagram shows the service desk to the east of the main entrance. The alternative can say that relationship, while a caption identifies the graphic as a fictional wayfinding sketch.",
      "Sơ đồ cho thấy quầy hỗ trợ ở phía đông lối vào chính. Alt có thể nêu quan hệ vị trí này; chú thích cho biết đây là sơ đồ chỉ đường giả lập.",
    ),
    contrast: p(
      "If the same diagram were decorative behind a complete text direction and added nothing, leave alt explicitly empty rather than announcing its filename.",
      "Nếu sơ đồ chỉ để trang trí bên cạnh phần chỉ đường đã đủ thông tin, hãy đặt alt rỗng thay vì để trình đọc màn hình đọc tên tệp.",
    ),
    practice: [
      p(
        "Find the diagram in the chapter workshop. Temporarily rename its source file and reload. Verify that the stored alt still describes where to go, then restore the filename.",
        "Tìm sơ đồ trong bài thực hành. Tạm đổi tên tệp hình rồi tải lại. Kiểm thông tin alt vẫn nói được cần đi đâu, sau đó đặt lại tên tệp.",
      ),
      p(
        "The request may fail, but the img element should retain its informative alternative. Restoring the referenced filename makes the diagram display again without changing the description.",
        "Yêu cầu hình có thể lỗi nhưng phần tử img vẫn giữ văn bản thay thế có thông tin. Khôi phục đúng tên được tham chiếu để hình hiện lại mà không cần sửa mô tả.",
      ),
    ],
    check: [
      p(
        "What is appropriate for a purely decorative image that adds no information?",
        "Với hình chỉ trang trí, không bổ sung thông tin, chọn cách nào?",
      ),
      p("An empty alt attribute.", "Thuộc tính alt rỗng."),
      p(
        "The absolute path of the file as alt.",
        "Dùng đường dẫn tuyệt đối làm alt.",
      ),
      p(
        "A random word added only for length.",
        "Thêm một từ ngẫu nhiên chỉ để có chữ.",
      ),
    ],
    explanation: p(
      "An empty alt marks the image as intentionally without replacement text, unlike an omitted attribute.",
      "Alt rỗng cho biết chủ ý không cần văn bản thay thế, khác với bỏ quên thuộc tính.",
    ),
  }),
  webLesson({
    key: "mark-up-row-and-column-relationships",
    title: p(
      "Data tables: captions, rows, and headers",
      "Bảng dữ liệu: tên bảng, hàng và ô tiêu đề",
    ),
    theory: [
      p(
        "A data table expresses relationships across rows and columns. A caption names the table. Use tr for rows, th for a header, and td for a data cell. Column headers identify the kind of information in a column; row headers name the particular record.",
        "Bảng dữ liệu thể hiện quan hệ giữa các hàng và cột. caption đặt tên bảng. Dùng tr cho hàng, th cho ô tiêu đề và td cho ô dữ liệu. Tiêu đề cột chỉ loại thông tin trong cột; tiêu đề hàng gọi tên bản ghi cụ thể.",
      ),
      p(
        "For a simple table, set scope=col on column headers and scope=row on row headers. Arrange records consistently. Check that a reader can connect each value to both its service and its type of information.",
        "Trong bảng đơn giản, đặt scope=col cho tiêu đề cột và scope=row cho tiêu đề hàng. Xếp các dòng nhất quán. Kiểm người đọc nối mỗi giá trị với cả tên dịch vụ và loại thông tin tương ứng.",
      ),
      p(
        "A table is not a page layout tool. Bold text alone does not identify a header to browser tooling. For more complex table structures, verify the actual associations rather than assuming scope is sufficient for every case.",
        "Bảng không dùng để chia bố cục trang. Chữ đậm không tự cho công cụ trình duyệt biết đó là tiêu đề. Với bảng phức tạp hơn, kiểm quan hệ thực tế giữa các ô, không mặc định scope luôn đủ.",
      ),
    ],
    source: [
      htmlSources.tables,
      p(
        "Review structural cells and distinguish headings from ordinary data.",
        "Ôn cấu trúc ô, phân biệt tiêu đề với dữ liệu thường.",
      ),
    ],
    worked: p(
      "A service-hours table has column headings Service, Location, and Hours. In the library row, Library is the row header, A1 is a location cell, and 08:00 to 17:00 is an hours cell.",
      "Bảng giờ dịch vụ có tiêu đề cột Dịch vụ, Địa điểm và Giờ. Ở dòng thư viện, Thư viện là tiêu đề hàng, A1 là ô địa điểm, 08:00 đến 17:00 là ô giờ.",
    ),
    contrast: p(
      "Adding a row for the help desk preserves the same column meanings; do not add the time in the location column just because its alignment looks fine.",
      "Thêm dòng quầy hỗ trợ vẫn phải giữ nghĩa của từng cột; không đặt giờ vào cột địa điểm chỉ vì nhìn thấy cân đối.",
    ),
    practice: [
      p(
        "Add Printing, room B2, 10:00 to 15:00 to the workshop table. Use a proper row header and check its three values in the browser.",
        "Thêm Dịch vụ in, phòng B2, 10:00 đến 15:00 vào bảng thực hành. Dùng đúng ô tiêu đề hàng rồi kiểm ba giá trị trong trình duyệt.",
      ),
      p(
        "Use a new tr with th scope=row for Printing, then two td cells for B2 and the time. The existing column header row and caption should stay unchanged.",
        "Thêm tr với th scope=row cho Dịch vụ in rồi hai td cho B2 và giờ. Giữ nguyên hàng tiêu đề cột và tên bảng.",
      ),
    ],
    check: [
      p(
        "Which cell identifies the specific service in its row?",
        "Ô nào xác định dịch vụ cụ thể trong hàng?",
      ),
      p("A th with scope=row.", "Ô th có scope=row."),
      p("A bold td anywhere on the page.", "Ô td in đậm ở bất cứ đâu."),
      p("A second caption.", "Tên bảng thứ hai."),
    ],
    explanation: p(
      "A row header identifies the record; the column headers identify the type of data.",
      "Tiêu đề hàng xác định bản ghi; tiêu đề cột cho biết loại dữ liệu.",
    ),
  }),
];
