import { p, webLesson, webPractice } from "./model";
import { asyncFiles } from "./dom-async";

const mdn = "https://developer.mozilla.org/en-US/docs/";
export const xmlSources = {
  book: "https://learningwebdesign.com/toc.html",
  structure: mdn + "Web/XML/Guides/XML_introduction",
  parser: mdn + "Web/API/DOMParser/parseFromString",
};

export const xmlLessons = [
  webLesson({
    key: "read-an-xml-tree-as-records",
    title: p(
      "XML documents, elements and attributes",
      "Tài liệu XML, phần tử và thuộc tính",
    ),
    theory: [
      p(
        "XML represents data as a nested document with one root element. Element names and attribute names are case-sensitive. In the notice fixture, notices is the root; each notice element is a record; room is an attribute; en and vi are text children.",
        "XML biểu diễn dữ liệu thành tài liệu lồng nhau có một phần tử gốc. Tên phần tử và thuộc tính phân biệt hoa thường. Trong tệp thông báo, notices là gốc; mỗi notice là một bản ghi; room là thuộc tính; en và vi là hai phần tử con chứa chữ.",
      ),
      p(
        "Read the expected root and direct children, then map those fields to the same records the JSON path renders. For the fixture use application/xml with DOMParser. Read the room attribute and each label as text; create new list items for display.",
        "Đọc phần tử gốc và các phần tử con trực tiếp đã quy định rồi ánh xạ sang dạng bản ghi mà nhánh JSON dùng. Với tệp này, dùng DOMParser ở chế độ application/xml. Đọc thuộc tính room và chữ trong từng nhãn, rồi tạo mục danh sách mới để hiển thị.",
      ),
      p(
        "An XML document can be well-formed without matching the app's contract. This example accepts this one simple document shape, not arbitrary XML vocabularies, namespaces or mixed markup.",
        "XML có thể đúng cú pháp nhưng không đúng cấu trúc ứng dụng cần. Bài này chỉ chấp nhận dạng tài liệu đơn giản đã nêu, không xử lý mọi bộ từ vựng XML, không gian tên hay nội dung pha lẫn thẻ.",
      ),
    ],
    source: [
      xmlSources.structure,
      p(
        "Read the difference between well-formed syntax and the rules of a particular vocabulary.",
        "Đọc sự khác biệt giữa XML đúng cú pháp và các quy tắc riêng của một bộ từ vựng.",
      ),
    ],
    worked: p(
      'A notice with room="A1" and a vi child containing Thư viện: đi lối A maps to a record with room A1 and that Vietnamese label. The renderer produces one list item, just as with JSON.',
      'Một notice có room="A1" và phần tử vi chứa Thư viện: đi lối A được đọc thành bản ghi phòng A1 với nhãn tiếng Việt đó. Bộ hiển thị tạo một mục danh sách, giống khi dùng JSON.',
    ),
    contrast: p(
      "A document with an inventory root could be valid XML but is not a directory notice feed.",
      "Tài liệu có gốc inventory có thể là XML đúng cú pháp nhưng không phải nguồn thông báo của danh mục.",
    ),
    practice: [
      p(
        "Open the original XML fixture. Identify the root, the second record's room attribute, and its English and Vietnamese text.",
        "Mở tệp XML gốc. Xác định phần tử gốc, thuộc tính phòng của bản ghi thứ hai và chữ tiếng Anh, tiếng Việt của bản ghi đó.",
      ),
      p(
        "The root is notices. The second notice has room A2 and two labels for the help desk.",
        "Gốc là notices. Bản ghi notice thứ hai có phòng A2 và hai nhãn cho quầy hỗ trợ.",
      ),
    ],
    check: [
      p(
        "Where does the room code live in the original XML record?",
        "Mã phòng nằm ở đâu trong bản ghi XML gốc?",
      ),
      p(
        "In the room attribute on the notice element.",
        "Trong thuộc tính room của phần tử notice.",
      ),
      p(
        "In the document's encoding declaration.",
        "Trong khai báo mã hóa của tài liệu.",
      ),
      p("In the en element name.", "Trong tên phần tử en."),
    ],
    explanation: p(
      "The attribute is metadata on the record; the language children carry its display text.",
      "Thuộc tính đi kèm bản ghi; hai phần tử ngôn ngữ chứa chữ để hiển thị.",
    ),
  }),
  webLesson({
    key: "distinguish-an-xml-parse-error-from-an-empty-root",
    title: p(
      "XML parsing, expected shape and error states",
      "Phân tích XML, cấu trúc mong đợi và trạng thái lỗi",
    ),
    theory: [
      p(
        "Fetching an XML file retrieves a response. Reading it as text supplies a string, and parsing that string produces a separate document. These are different operations from asking the browser to display a result.",
        "Fetch một tệp XML để lấy phản hồi. Đọc dưới dạng text cho một chuỗi, rồi phân tích chuỗi đó thành tài liệu riêng. Các thao tác này khác với việc yêu cầu trình duyệt hiển thị kết quả.",
      ),
      p(
        "After checking response.ok, read response.text and parse it as XML. Check for a parser error, confirm the notices root, and extract only direct notice children with the specified fields. A valid notices root with no records is a successful empty result.",
        "Sau khi kiểm response.ok, đọc response.text rồi phân tích thành XML. Kiểm lỗi cú pháp, xác nhận gốc notices và chỉ đọc các notice con trực tiếp có trường đã quy định. Gốc notices hợp lệ nhưng không có bản ghi là kết quả rỗng thành công.",
      ),
      p(
        "An error in transport, syntax or record shape must not be displayed as an empty schedule. The student lab uses local, authored files and reports a retry message when the data cannot be interpreted.",
        "Lỗi khi truyền, lỗi cú pháp hay sai cấu trúc bản ghi không được hiển thị như lịch rỗng. Bài dùng tệp tự soạn trên máy và hiện lời nhắc thử lại khi không đọc được dữ liệu.",
      ),
    ],
    source: [
      xmlSources.parser,
      p(
        "Read how malformed XML is represented in the returned document.",
        "Đọc cách tài liệu trả về biểu diễn XML sai cú pháp.",
      ),
    ],
    worked: p(
      "Both an empty notice document and a document with an unclosed element can be returned with HTTP 200. The first parses into a notices root with zero records; the second produces a parse error.",
      "Cả tài liệu thông báo rỗng lẫn tài liệu có thẻ chưa đóng đều có thể được trả với HTTP 200. Tài liệu đầu tạo gốc notices không có bản ghi; tài liệu sau báo lỗi cú pháp.",
    ),
    contrast: p(
      "Removing a file changes the HTTP result, not the parser's interpretation. Record those stages separately when diagnosing a load.",
      "Bỏ tệp làm kết quả HTTP đổi, không phải làm bộ phân tích hiểu tệp theo cách khác. Khi tìm lỗi, ghi riêng hai bước này.",
    ),
    practice: [
      p(
        "With the workshop setup, temporarily remove the root closing tag from a copy of the XML file. Compare that load with the provided empty XML fixture.",
        "Sau khi chuẩn bị bài thực hành, tạm bỏ thẻ đóng của gốc trong bản sao tệp XML. So kết quả với tệp XML rỗng được cung cấp.",
      ),
      p(
        "Both requests may return 200. Only the valid empty fixture displays no notices; the malformed copy shows the retry message. Restore the original afterward.",
        "Cả hai yêu cầu có thể trả 200. Chỉ tệp rỗng hợp lệ báo không có thông báo; bản sai cú pháp báo thử lại. Sau đó khôi phục tệp gốc.",
      ),
    ],
    check: [
      p(
        "Which finding distinguishes a correct empty XML response from malformed XML?",
        "Kết quả nào phân biệt phản hồi XML rỗng đúng với XML sai cú pháp?",
      ),
      p(
        "A parsed notices root with zero records and no parser error.",
        "Có gốc notices đã đọc được, không có bản ghi và không có lỗi cú pháp.",
      ),
      p("The browser saw status 200.", "Trình duyệt nhận trạng thái 200."),
      p(
        "The response file used the .xml extension.",
        "Tệp phản hồi có đuôi .xml.",
      ),
    ],
    explanation: p(
      "HTTP status and file name alone cannot establish a usable XML structure.",
      "Chỉ trạng thái HTTP và tên tệp không chứng minh XML có cấu trúc dùng được.",
    ),
  }),
];

export const xmlFiles = [
  "directory-notices.xml.txt",
  "directory-notices-empty.xml.txt",
] as const;
const links = (lang: "en" | "vi") =>
  [...asyncFiles(lang), ...xmlFiles]
    .map((file) => `[${file}](${webPractice}/${file})`)
    .join(" · ");

export const xmlWorkshop = webLesson({
  key: "compare-json-and-xml-notice-responses",
  title: p(
    "Workshop: Compare JSON and XML in the same list",
    "Thực hành: so sánh JSON và XML trong cùng danh sách",
  ),
  workshop: true,
  theory: [
    p(
      "Two wire formats can describe the same application records. The format reader maps the outer representation to records; the renderer should not need to know which file supplied them.",
      "Hai định dạng có thể mô tả cùng các bản ghi của ứng dụng. Bộ đọc chuyển cách biểu diễn bên ngoài thành bản ghi; bộ hiển thị không cần biết dữ liệu đến từ tệp nào.",
    ),
    p(
      "Hold the language, notice order and room values constant when comparing files. Change only the selected format. Then use one legal empty document and one malformed copy to identify different outcomes.",
      "Giữ nguyên ngôn ngữ, thứ tự thông báo và mã phòng khi so hai tệp. Chỉ đổi định dạng đã chọn. Sau đó dùng một tài liệu rỗng hợp lệ và một bản sai cú pháp để phân biệt kết quả.",
    ),
    p(
      "Matching rows in a single test do not prove all XML can be read. This lab is limited to both provided formats and the declared record shape.",
      "Một phép kiểm cho hai danh sách giống nhau không chứng minh đọc được mọi XML. Bài chỉ xét hai định dạng đã cung cấp với cấu trúc bản ghi đã khai báo.",
    ),
  ],
  source: [
    xmlSources.structure,
    p(
      "Review XML elements and attributes before representing the existing record.",
      "Ôn phần tử và thuộc tính XML trước khi biểu diễn bản ghi đã có.",
    ),
  ],
  worked: p(
    `${links("en")}\n\n1. Use the notices folder from the JSON lab or apply the same setup to the first five downloads. Rename the XML sources directory-notices.xml and directory-notices-empty.xml. Run python -m http.server 8765 --bind 127.0.0.1 if the local server is not already running, then open http://127.0.0.1:8765/notices.html.\n2. Load JSON and record its two rows. Select XML and press Load notices. Confirm the XML request returns 200 and the two displayed texts match in the same order.\n3. Save a copy of the original XML and replace its contents with the empty fixture. Load XML again: expect 200 and no notices. Now try a copy without the closing notices tag: expect 200 and the retry message. Restore the original XML.`,
    `${links("vi")}\n\n1. Dùng thư mục thông báo của bài JSON hoặc chuẩn bị lại năm tệp đầu theo bài đó. Đổi tên hai tệp XML thành directory-notices.xml và directory-notices-empty.xml. Nếu máy chủ chưa chạy, dùng python -m http.server 8765 --bind 127.0.0.1 rồi mở http://127.0.0.1:8765/notices.html.\n2. Tải JSON và ghi hai mục. Chọn XML rồi bấm Tải thông báo. Xác nhận yêu cầu XML trả 200 và hai dòng chữ khớp cả nội dung lẫn thứ tự.\n3. Giữ bản sao XML gốc rồi dùng nội dung tệp rỗng thay thế. Tải lại XML: cần thấy 200 và không có thông báo. Sau đó thử bản thiếu thẻ đóng notices: cần thấy 200 và lời nhắc thử lại. Khôi phục XML gốc.`,
  ),
  contrast: p(
    "A room value missing from otherwise valid XML is a record-shape error, not a syntax error or a valid empty list.",
    "Thiếu thuộc tính phòng trong XML đúng cú pháp là lỗi cấu trúc bản ghi, không phải lỗi cú pháp hay danh sách rỗng hợp lệ.",
  ),
  practice: [
    p(
      "Add the same Printing notice from the JSON workshop to the XML file, with room B2 and both labels. Confirm that each format displays three rows after you load it. Submit your XML and record the HTTP status and visible result for populated, empty and malformed XML.",
      "Thêm đúng thông báo Dịch vụ in ở bài JSON vào XML, dùng phòng B2 và cả hai nhãn. Xác nhận mỗi định dạng hiện ba mục sau khi tải. Nộp XML cùng trạng thái HTTP và kết quả hiển thị khi XML có dữ liệu, rỗng và sai cú pháp.",
    ),
    p(
      "Add a third notice directly under notices, with room=B2 and one en and one vi element matching the JSON labels. Populated and empty documents both return 200, but differ in list items; the malformed copy returns 200 and shows the error instead.",
      "Thêm notice thứ ba ngay dưới notices, đặt room=B2 và thêm một en, một vi khớp nhãn JSON. Tài liệu có dữ liệu và tài liệu rỗng đều trả 200 nhưng số mục khác nhau; bản sai cú pháp trả 200 và hiện lỗi.",
    ),
  ],
  check: [
    p(
      "Which comparison tests equivalence of the two format readers?",
      "Phép so sánh nào kiểm hai bộ đọc cho kết quả tương đương?",
    ),
    p(
      "Load equal records in both formats and compare the resulting ordered text in the same language.",
      "Tải các bản ghi tương đương ở hai định dạng rồi so thứ tự và chữ trong cùng ngôn ngữ.",
    ),
    p(
      "Compare only the lengths of the source files in bytes.",
      "Chỉ so độ dài tính bằng byte của tệp.",
    ),
    p(
      "Check that both buttons look alike.",
      "Kiểm hai nút có cùng kiểu hiển thị.",
    ),
  ],
  explanation: p(
    "Equivalent input records should produce the same observable representation even though the source syntax differs.",
    "Các bản ghi đầu vào tương đương nên cho cùng kết quả quan sát được dù cú pháp nguồn khác nhau.",
  ),
});
