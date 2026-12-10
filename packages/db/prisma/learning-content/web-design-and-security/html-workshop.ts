import { htmlSources } from "./html-content";
import { chapterPractice, p, webLesson, webPractice } from "./model";

export const htmlControls = [
  webLesson({
    key: "name-and-group-form-controls",
    title: p(
      "Form labels, groups, and submitted field names",
      "Nhãn, nhóm trường và tên trường được gửi đi",
    ),
    theory: [
      p(
        "A form groups controls used to send values. A label names a control for people; its for attribute refers to the input's id. The input's name is the field name included with its value on submission.",
        "Biểu mẫu gom các ô điều khiển dùng để gửi dữ liệu. Nhãn giúp người dùng biết cần nhập gì; thuộc tính for của nhãn trỏ đến id của ô nhập. Thuộc tính name của ô là tên trường đi kèm giá trị khi gửi.",
      ),
      p(
        "Keep id unique, make label and id agree, and give submitted controls a name. Use a fieldset and legend where the related inputs belong to one group. Use a native submit button with a label that describes the action.",
        "Mỗi id chỉ dùng một lần. Giá trị for phải khớp với id, còn trường cần gửi phải có name. Dùng fieldset và legend khi các ô thuộc cùng một nhóm. Dùng nút gửi có chữ mô tả rõ thao tác.",
      ),
      p(
        "Placeholder text can disappear when a person types and does not replace a visible label. An input can be labeled correctly yet still be absent from the submitted values if it has no name.",
        "Chữ gợi ý có thể biến mất khi người dùng nhập và không thay được nhãn nhìn thấy. Ô nhập có nhãn đúng vẫn có thể không được gửi nếu thiếu name.",
      ),
    ],
    source: [
      htmlSources.forms,
      p(
        "Compare the label, id, and name in the basic form example.",
        "Đối chiếu nhãn, id và name trong ví dụ biểu mẫu cơ bản.",
      ),
    ],
    worked: p(
      "A visible label Visit hour links to id=visit-hour; name=visit-hour makes the value available under that key. The fieldset's legend tells the visitor the field is for planning.",
      "Nhãn Giờ đến trỏ đến id=visit-hour; name=visit-hour giúp giá trị được gửi dưới tên trường đó. Chú thích legend cho biết nhóm trường dùng để dự kiến chuyến đi.",
    ),
    contrast: p(
      "The user-facing label can be translated without changing the key in the URL.",
      "Có thể dịch chữ trên nhãn mà không đổi tên trường trong URL.",
    ),
    practice: [
      p(
        "In the chapter directory, click Visit hour and confirm that the number field receives focus. Add a second label for the new visitors input using a distinct id.",
        "Trong danh mục của chương, bấm nhãn Giờ đến và kiểm ô số nhận tiêu điểm. Thêm nhãn cho ô số khách với id riêng.",
      ),
      p(
        "Use for=visitors on the new label and id=visitors on its input. Set name=visitors so the value is also submitted.",
        "Đặt for=visitors cho nhãn mới, id=visitors cho ô nhập. Thêm name=visitors để giá trị được gửi đi.",
      ),
    ],
    check: [
      p(
        "Which attribute determines the key sent with an input value?",
        "Thuộc tính nào quyết định tên trường đi kèm giá trị được gửi?",
      ),
      p("name", "name"),
      p("id", "id"),
      p("placeholder", "placeholder"),
    ],
    explanation: p(
      "The id connects markup such as the label. The name identifies the submitted value.",
      "id nối các thành phần như nhãn với ô nhập. name xác định tên của giá trị khi gửi.",
    ),
  }),
  webLesson({
    key: "test-native-constraints",
    title: p(
      "Native validation: required values, ranges and limits",
      "Kiểm tra mặc định: trường bắt buộc, khoảng hợp lệ và giới hạn",
    ),
    theory: [
      p(
        "HTML constraints let the browser check whether an input meets the declared conditions when the form is submitted. For a numeric field, required rejects an empty value, min and max bound the value, and step can restrict increments.",
        "Ràng buộc HTML cho trình duyệt kiểm tra ô nhập có đáp ứng điều kiện đã khai báo khi gửi biểu mẫu không. Với ô số, required không cho để trống, min và max giới hạn khoảng, còn step có thể quy định bước nhảy.",
      ),
      p(
        "Test a normal valid value, both edges, a value outside the range, and a missing value. Observe whether the page navigates, not just whether a number can be typed: the browser can allow typing a value that it later rejects on submission.",
        "Thử một giá trị hợp lệ, hai đầu khoảng, một giá trị ngoài khoảng và trường hợp để trống. Hãy xem trang có chuyển đi không, đừng chỉ xem có gõ được số hay không: trình duyệt có thể cho nhập nhưng từ chối lúc gửi.",
      ),
      p(
        "These checks guide the user. They do not replace validation by the receiving application. A GET form sends named values in the URL, so this practice uses only fictional readings of a clock and no identifiers or secrets.",
        "Các kiểm tra này giúp người dùng nhập đúng, không thay cho kiểm tra ở ứng dụng nhận dữ liệu. Biểu mẫu GET đưa giá trị có tên vào URL, nên bài này chỉ dùng giờ giả định, không nhập thông tin định danh hay bí mật.",
      ),
    ],
    source: [
      htmlSources.validation,
      p(
        "Read the intrinsic and basic constraint sections and the limits of relying on client-side checks.",
        "Đọc phần ràng buộc có sẵn và giới hạn của việc chỉ kiểm tra trong trình duyệt.",
      ),
    ],
    worked: p(
      "In the local directory, 8 and 17 pass for Visit hour. At 7 the browser blocks submission. At 12 the URL receives visit-hour=12; the static page is intentionally unchanged.",
      "Trong danh mục cục bộ, 8 và 17 hợp lệ ở ô Giờ đến. Nhập 7 thì trình duyệt chặn gửi. Nhập 12 thì URL có visit-hour=12; trang tĩnh không đổi nội dung.",
    ),
    contrast: p(
      "Submitting a valid value proves the browser serialized the input, not that a booking was stored or a room was checked.",
      "Gửi giá trị hợp lệ chỉ cho thấy trình duyệt đã đưa số vào yêu cầu, không cho thấy có lịch nào được lưu hay phòng nào được kiểm tra.",
    ),
    practice: [
      p(
        "Try hour=7 and then hour=8 in the workshop. Record the URL after each submission attempt.",
        "Trong bài thực hành, nhập lần lượt giờ 7 và giờ 8. Ghi lại URL sau mỗi lần thử gửi.",
      ),
      p(
        "At 7 the URL has no visit-hour query from that attempt. At 8 it ends in ?visit-hour=8 on the starter page.",
        "Với 7, lần gửi đó không thêm visit-hour vào URL. Với 8, URL của trang ban đầu kết thúc bằng ?visit-hour=8.",
      ),
    ],
    check: [
      p(
        "Which evidence shows that an out-of-range submission was blocked?",
        "Dấu hiệu nào cho thấy yêu cầu có số ngoài khoảng bị chặn?",
      ),
      p(
        "The input is invalid and the browser stays on the original URL.",
        "Ô nhập không hợp lệ và trình duyệt vẫn ở URL ban đầu.",
      ),
      p("The number can still be typed.", "Vẫn gõ được số vào ô."),
      p(
        "The table has the same rows after a reload.",
        "Tải lại xong, bảng vẫn có các hàng cũ.",
      ),
    ],
    explanation: p(
      "The validity state and lack of navigation demonstrate browser behavior; the static table never performs validation.",
      "Trạng thái không hợp lệ và việc không chuyển trang cho thấy trình duyệt đã chặn. Bảng tĩnh không thực hiện phép kiểm nào.",
    ),
  }),
  webLesson({
    key: "title-an-embedded-document",
    title: p(
      "Embedded documents and direct alternatives",
      "Tài liệu nhúng và cách mở trực tiếp",
    ),
    theory: [
      p(
        "An iframe loads a separate document inside a page. It is not an image or a nested heading. A descriptive title identifies the frame's purpose, while the embedded document still needs its own language, heading, and navigation.",
        "iframe tải một tài liệu riêng bên trong trang. Nó không phải hình hay tiêu đề con. Thuộc tính title nên nói rõ khung dùng để làm gì; tài liệu bên trong vẫn cần ngôn ngữ, tiêu đề và điều hướng riêng.",
      ),
      p(
        "Provide a visible direct link outside the frame when the content must remain available independently. Check that the link points to the same useful resource and that a keyboard user can still reach the next content.",
        "Khi nội dung cần mở độc lập, đặt liên kết trực tiếp nhìn thấy được ở ngoài khung. Kiểm tra liên kết mở đúng tài liệu và người dùng bàn phím vẫn đến được phần tiếp theo.",
      ),
      p(
        "Embedded documents add their own load and can fail independently or be unavailable for embedding. Keep essential directions in the parent page or another reliable accessible route. This chapter only uses local fictional resources.",
        "Tài liệu nhúng tải riêng và có thể lỗi riêng hoặc không được phép nhúng. Hãy giữ chỉ dẫn thiết yếu trong trang chính hoặc cung cấp một cách mở tương đương đáng tin cậy. Chương này chỉ dùng tài liệu giả lập trên máy.",
      ),
    ],
    source: [
      htmlSources.iframe,
      p(
        "Read Accessibility and identify the recommended attribute for naming a frame.",
        "Đọc phần khả năng tiếp cận và xác định thuộc tính dùng để đặt tên khung.",
      ),
    ],
    worked: p(
      "A local map detail page can appear in a frame titled Campus route details. A normal link immediately after the frame lets the visitor open the same map details separately.",
      "Có thể nhúng trang chi tiết sơ đồ cục bộ vào khung có title là Chi tiết đường đi trong trường. Đặt liên kết thường ngay sau khung để người xem mở riêng trang đó.",
    ),
    contrast: p(
      "For a short text description, place it directly in the directory rather than making readers navigate through an extra frame.",
      "Nếu chỉ có một đoạn mô tả ngắn, để ngay trong danh mục sẽ thuận tiện hơn bắt người đọc đi qua một khung khác.",
    ),
    practice: [
      p(
        "In a plain HTML file, write an iframe whose src is directory.html and whose title names its content. Write a separate link to directory.html outside the frame.",
        "Trong một tệp HTML trống, viết iframe có src là directory.html và title mô tả nội dung. Thêm liên kết riêng đến directory.html ở ngoài khung.",
      ),
      p(
        "Use title=Campus service directory (quote the attribute value) and a visible link named Open the directory directly. Do not point the frame back at its own host document.",
        "Dùng title với giá trị Danh mục dịch vụ trong trường đặt trong dấu ngoặc kép, và liên kết Mở trực tiếp danh mục. Không trỏ khung lại chính trang chứa nó.",
      ),
    ],
    check: [
      p(
        "Does a descriptive frame title replace the direct link?",
        "Tên khung rõ ràng có thay được liên kết mở trực tiếp không?",
      ),
      p(
        "No. It names the frame and does not offer an independent route.",
        "Không. Tên chỉ mô tả khung, không cung cấp đường mở riêng.",
      ),
      p(
        "Yes, it always makes a link automatically.",
        "Có, nó luôn tự tạo liên kết.",
      ),
      p(
        "Yes, if the page happens to be static.",
        "Có, miễn trang nhúng là trang tĩnh.",
      ),
    ],
    explanation: p(
      "The title and direct link solve different problems: identifying the embed and opening it independently.",
      "Hai thành phần giải quyết hai việc khác nhau: nhận biết nội dung khung và mở tài liệu độc lập.",
    ),
  }),
];

const files = (lang: "en" | "vi") =>
  `[${lang === "vi" ? "Tải mã HTML tiếng Việt" : "Download the English HTML source"}](${webPractice}/semantic-directory${lang === "vi" ? "-vi" : ""}.html.txt) • [${lang === "vi" ? "Tải mã sơ đồ" : "Download the route diagram source"}](${webPractice}/semantic-route.svg.txt)`;

export const htmlWorkshop = webLesson({
  key: "verify-a-semantic-directory",
  title: p(
    "Workshop: Make a directory usable with a keyboard",
    "Thực hành: Dùng bàn phím thao tác trên danh mục dịch vụ",
  ),
  workshop: true,
  theory: [
    p(
      "Semantic markup exposes what content means, not just how it looks. The accessibility tree represents controls, names, and relationships that browsers can supply to assistive technology.",
      "HTML ngữ nghĩa mô tả nội dung là gì, không chỉ trông ra sao. Cây trợ năng biểu diễn điều khiển, tên và quan hệ để trình duyệt cung cấp cho công nghệ hỗ trợ.",
    ),
    p(
      "Check structure and behavior separately. Look for the main landmark, named links and form controls, and the caption and headings of the table. Then use Tab and Enter without a mouse to verify the actual route.",
      "Kiểm cấu trúc và hành vi riêng. Tìm vùng nội dung chính, liên kết và ô nhập có tên, cùng tên bảng và tiêu đề. Sau đó dùng Tab và Enter, không dùng chuột, để kiểm đường thao tác thực tế.",
    ),
    p(
      "A checker can identify markup errors, but it cannot decide whether your wording is clear or prove the entire page is accessible. Write down the exact checks you performed and keep essential directions in text.",
      "Công cụ có thể phát hiện lỗi đánh dấu nhưng không quyết định được lời hướng dẫn có rõ hay trang đã đáp ứng mọi nhu cầu tiếp cận không. Ghi rõ đã thử những gì và giữ chỉ dẫn quan trọng dưới dạng chữ.",
    ),
  ],
  source: [
    htmlSources.book,
    p(
      "Revisit Chapters 4–9 on document validation, structural text, links, images, tables, and forms.",
      "Xem lại chương 4–9 về kiểm tra HTML, cấu trúc văn bản, liên kết, hình ảnh, bảng và biểu mẫu.",
    ),
  ],
  worked: p(
    `${files("en")}\n\n1. Save the two sources in an empty folder as directory.html and route.svg. In that folder run the command below. On Windows, use py in place of python if needed.\n2. Open http://127.0.0.1:8765/directory.html. Press Tab from a fresh page and Enter on Skip to main content. Verify that focus moves to main and the URL ends in #main.\n3. Find the table caption and its Library row header. Press Tab to Visit hour and enter 7, then submit. Check that no request with visit-hour was sent. Enter 12 and submit. The URL must include visit-hour=12. This is a static local page, not a booking or search service.\n\n\`\`\`bash\npython -m http.server 8765 --bind 127.0.0.1\n\`\`\``,
    `${files("vi")}\n\n1. Đặt hai tệp trong thư mục trống, đổi tên thành directory.html và route.svg. Mở cửa sổ dòng lệnh tại thư mục đó rồi chạy lệnh dưới đây. Trên Windows có thể dùng py thay python.\n2. Mở http://127.0.0.1:8765/directory.html. Trên trang vừa mở, nhấn Tab rồi Enter ở liên kết Bỏ qua điều hướng, đến nội dung chính. Kiểm tra tiêu điểm chuyển vào vùng main và URL kết thúc bằng #main.\n3. Tìm tên bảng và ô tiêu đề hàng Thư viện. Dùng Tab đến Giờ đến, nhập 7 rồi gửi. Kiểm tra không có yêu cầu chứa visit-hour. Nhập 12 rồi gửi lại; URL phải có visit-hour=12. Đây là trang tĩnh trên máy, không phải dịch vụ đặt lịch hay tìm kiếm.\n\n\`\`\`bash\npython -m http.server 8765 --bind 127.0.0.1\n\`\`\``,
  ),
  contrast: p(
    "Temporarily rename route.svg and reload without the browser cache (Ctrl+Shift+R in Chrome on Windows). The text directions still work and the img retains its alternative. Restore the filename and confirm the image opens again.",
    "Tạm đổi tên route.svg rồi tải lại mà không dùng bộ nhớ đệm (Ctrl+Shift+R trên Chrome ở Windows). Chỉ đường bằng chữ vẫn dùng được và hình vẫn có văn bản thay thế. Đặt lại tên đúng rồi kiểm hình hiển thị lại.",
  ),
  practice: [
    p(
      "Add Printing, room B2, open 10:00 to 15:00, as a scoped row header and two data cells. Inside the fieldset, add a labeled visitors field (required whole number, 1 to 6). With hour 12 try 0 visitors and then 2. Submit the amended directory.html and a short record with the three checks: table row, blocked attempt, and valid query. Stop the local server with Ctrl+C when finished.",
      "Thêm dịch vụ in, phòng B2, mở 10:00 đến 15:00, bằng một ô tiêu đề hàng có scope và hai ô dữ liệu. Trong fieldset, thêm ô số khách có nhãn, bắt buộc nhập số nguyên từ 1 đến 6. Giữ giờ đến là 12, thử lần lượt 0 và 2 khách. Nộp directory.html đã sửa cùng ghi chú về ba kết quả: hàng mới, lần bị chặn và truy vấn hợp lệ. Xong bài, dừng máy chủ cục bộ bằng Ctrl+C.",
    ),
    p(
      "The new row uses th scope=row and two td cells. The input has id and name visitors, type=number, min=1, max=6, step=1 and required; its label has for=visitors. At 0 the form stays on the same URL. At 2 the query contains visit-hour=12 and visitors=2; the original table plus the new entry remains visible.",
      "Hàng mới dùng th scope=row và hai ô td. Ô nhập có id và name là visitors, type=number, min=1, max=6, step=1 và required. Nhãn có for=visitors. Nhập 0 thì trang giữ nguyên URL. Nhập 2 thì URL chứa visit-hour=12 và visitors=2; bảng giữ các hàng cũ cùng hàng vừa thêm.",
    ),
  ],
  check: [
    p(
      "Which result verifies the amended field?",
      "Kết quả nào kiểm tra đúng ô nhập mới?",
    ),
    p(
      "0 visitors is blocked; 2 appears under visitors in the valid query.",
      "0 khách bị chặn; 2 xuất hiện dưới tên visitors trong truy vấn hợp lệ.",
    ),
    p(
      "Both values submit because the field is labeled.",
      "Cả hai giá trị đều gửi được vì ô đã có nhãn.",
    ),
    p(
      "The table looks the same at every input value.",
      "Bảng trông giống nhau với mọi giá trị nhập.",
    ),
  ],
  explanation: p(
    "The first result checks both a rejected boundary and the name and value sent successfully.",
    "Kết quả đầu kiểm cả giá trị ngoài khoảng bị từ chối lẫn tên và giá trị gửi thành công.",
  ),
});

export const htmlPractice = chapterPractice(
  "html-chapter-practice",
  p(
    "Chapter practice: HTML structure and behavior",
    "Luyện tập cuối chương: cấu trúc và hành vi HTML",
  ),
  [
    [
      p(
        "A link's visible text is 'Click here' and it opens a service-hours section. What should change?",
        "Liên kết có chữ “Bấm vào đây” và mở mục giờ dịch vụ. Nên sửa gì?",
      ),
      p(
        "Use a descriptive name such as Service hours and make its fragment match the target element's ID.",
        "Dùng tên như Giờ dịch vụ và bảo đảm phần neo trùng với id của phần tử đích.",
      ),
    ],
    [
      p(
        "Why give an informative route image a text alternative even when the resource itself loads?",
        "Vì sao cần văn bản thay thế cho sơ đồ có thông tin ngay cả khi hình tải được?",
      ),
      p(
        "Loading only shows that the image file is available. The alternative gives equivalent essential information when someone cannot see it.",
        "Tải được chỉ cho thấy tệp có sẵn. Văn bản thay thế truyền đạt thông tin thiết yếu tương đương khi người dùng không thấy hình.",
      ),
    ],
    [
      p(
        "A form passes the browser's required and range checks. What has and has not been verified?",
        "Biểu mẫu vượt qua kiểm tra bắt buộc và khoảng hợp lệ của trình duyệt. Điều gì đã và chưa được kiểm tra?",
      ),
      p(
        "The submitted controls meet the browser's declared conditions. A real receiving application still needs to verify its own data rules and permissions.",
        "Các ô đã đáp ứng điều kiện khai báo trong trình duyệt. Ứng dụng nhận dữ liệu thực tế vẫn cần tự kiểm tra quy tắc dữ liệu và quyền được phép.",
      ),
    ],
  ],
  [
    htmlSources.book,
    p(
      "Compare the HTML chapters' review topics",
      "Đối chiếu mục ôn tập của các chương HTML",
    ),
  ],
);
