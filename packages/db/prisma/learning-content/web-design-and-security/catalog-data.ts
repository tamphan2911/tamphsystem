import { chapterPractice, p, webLesson, webPractice } from "./model";

export const catalogSources = {
  json: "https://www.rfc-editor.org/rfc/rfc8259",
  parse:
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse",
  legacy: "https://docs.angularjs.org/misc/version-support-status",
};

export const catalogFiles = (locale: "en" | "vi") =>
  [
    "catalog-v1.json",
    "catalog-v2.json",
    "catalog-legacy-reference.txt",
    `catalog-migration${locale === "vi" ? "-vi" : ""}.mjs.txt`,
    `check-catalog-migration${locale === "vi" ? "-vi" : ""}.mjs.txt`,
  ] as const;
const links = (locale: "en" | "vi") =>
  catalogFiles(locale)
    .map((file) => `[${file}](${webPractice}/${file})`)
    .join(" · ");

export const catalogLessons = [
  webLesson({
    key: "read-json-and-check-its-contract",
    title: p(
      "JSON syntax and an application data contract",
      "Cú pháp JSON và cấu trúc dữ liệu ứng dụng",
    ),
    theory: [
      p(
        "JSON represents objects, arrays, strings, numbers, booleans and null. Decoding a JSON document turns that representation into values. A contract specifies which shapes, types and meanings are accepted for a particular feature.",
        "JSON biểu diễn đối tượng, mảng, chuỗi, số, giá trị đúng sai và null. Đọc JSON chuyển cách biểu diễn đó thành giá trị. Quy ước dữ liệu xác định cấu trúc, kiểu và ý nghĩa mà một tính năng chấp nhận.",
      ),
      p(
        "The directory accepts a versioned object and a list of service records. After reading the file, check the version, record list, both labels, room, unique IDs, and numeric hour interval before using the records.",
        "Danh mục nhận một đối tượng có phiên bản và danh sách bản ghi dịch vụ. Sau khi đọc tệp, kiểm phiên bản, danh sách, cả hai nhãn, phòng, mã không trùng và khoảng giờ dạng số trước khi dùng.",
      ),
      p(
        "Valid JSON is not necessarily a valid catalog. An unknown version, a blank label, and a closing hour before opening can all appear in valid JSON. None should be treated as a valid empty list.",
        "JSON đúng cú pháp chưa chắc là danh mục dùng được. Phiên bản chưa hỗ trợ, nhãn rỗng hoặc giờ đóng trước giờ mở đều có thể nằm trong JSON hợp lệ. Không trường hợp nào nên được coi là danh sách rỗng hợp lệ.",
      ),
    ],
    source: [
      catalogSources.json,
      p(
        "Read the sections on JSON values, objects and arrays.",
        "Đọc các mục về giá trị, đối tượng và mảng trong JSON.",
      ),
    ],
    worked: p(
      'In version 2, hours.open is a number. The number 8 satisfies that part of the contract; the quoted value "8" is valid JSON but not a valid hour value for this catalog.',
      'Ở phiên bản 2, hours.open là số. Giá trị 8 thỏa phần đó của quy ước; "8" trong dấu nháy đúng cú pháp JSON nhưng không phải giá trị giờ hợp lệ cho danh mục.',
    ),
    contrast: p(
      "A supported version with an empty services array is a deliberate empty result. A typo in the array key is a contract error.",
      "Phiên bản được hỗ trợ có mảng services rỗng là kết quả rỗng hợp lệ. Viết sai tên trường mảng là lỗi cấu trúc.",
    ),
    practice: [
      p(
        "Compare the two fixture files. List the field that selects the reader, the two collection keys, and where the English label is stored in each.",
        "So hai tệp dữ liệu. Ghi trường chọn bộ đọc, hai tên danh sách và vị trí nhãn tiếng Anh trong từng tệp.",
      ),
      p(
        "version selects the reader. Version 1 uses entries and titleEn; version 2 uses services and label.en.",
        "version chọn bộ đọc. Phiên bản 1 dùng entries và titleEn; phiên bản 2 dùng services và label.en.",
      ),
    ],
    check: [
      p(
        "Which fact alone is sufficient to establish that a file parses, but not that its contract is valid?",
        "Kết quả nào chỉ cho biết đọc được tệp, chưa xác nhận tệp đúng cấu trúc?",
      ),
      p("JSON.parse returns a value.", "JSON.parse trả về một giá trị."),
      p(
        "Every required field and domain rule has been checked.",
        "Tất cả trường và quy tắc đã được kiểm.",
      ),
      p(
        "The same version passes all contract tests.",
        "Phiên bản đó đã qua mọi phép kiểm cấu trúc.",
      ),
    ],
    explanation: p(
      "The syntax decoder recognizes JSON; application checks establish the intended meaning.",
      "Bộ đọc cú pháp nhận dạng JSON; phép kiểm ứng dụng xác nhận ý nghĩa cần dùng.",
    ),
  }),
  webLesson({
    key: "normalize-versions-before-formatting-rows",
    title: p(
      "Normalize input versions before building view rows",
      "Chuẩn hóa phiên bản đầu vào trước khi tạo hàng hiển thị",
    ),
    theory: [
      p(
        "Normalization maps two accepted representations to one application shape. A view model then chooses the fields and labels needed by a particular display. These steps do not need to mutate the source data.",
        "Chuẩn hóa chuyển hai cách biểu diễn được chấp nhận về một cấu trúc ứng dụng. Dữ liệu giao diện sau đó chọn trường và nhãn cần hiển thị. Hai bước này không cần sửa dữ liệu nguồn.",
      ),
      p(
        "Map code to id and the old labels to a bilingual label object. Use the same validation for both versions after mapping. Keep language choice and time formatting in the view step; retain the numeric hours in normalized records.",
        "Ánh xạ code thành id và gom nhãn cũ vào đối tượng song ngữ. Sau khi ánh xạ, dùng cùng phép kiểm cho cả hai phiên bản. Chọn ngôn ngữ và định dạng giờ ở bước hiển thị; giữ giờ dạng số trong bản ghi đã chuẩn hóa.",
      ),
      p(
        "Do not guess that an unrecognized version is the latest. Unsupported input should fail clearly. Keep the stable ID separate from translated names, which may legitimately change.",
        "Không đoán phiên bản chưa biết là phiên bản mới nhất. Đầu vào chưa hỗ trợ cần báo lỗi rõ ràng. Mã ổn định phải tách khỏi tên dịch, vì tên dịch có thể thay đổi hợp lệ.",
      ),
    ],
    source: [
      catalogSources.parse,
      p(
        "Note what parsing produces before tracing the separate normalization step.",
        "Xem bước đọc JSON trả gì rồi lần theo bước chuẩn hóa riêng biệt.",
      ),
    ],
    worked: p(
      "For the library, code in version 1 and id in version 2 both become the same id library. The Vietnamese view displays Thư viện and 08:00 - 17:00; the identity and numeric hours are unchanged.",
      "Với thư viện, code ở phiên bản 1 và id ở phiên bản 2 đều thành mã library. Dòng tiếng Việt hiện Thư viện và 08:00 - 17:00; mã và giờ dạng số không đổi.",
    ),
    contrast: p(
      "If the view keys its rows by the translated label, switching languages changes the keys even though the services have not changed.",
      "Nếu giao diện dùng tên dịch làm khóa, đổi ngôn ngữ làm khóa đổi dù dịch vụ không đổi.",
    ),
    practice: [
      p(
        "Find the fields used in the old row and the normalized record. Write down one field that is renamed and one value only changed for display.",
        "Tìm trường được dùng ở hàng cũ và bản ghi chuẩn. Ghi một trường được đổi tên và một giá trị chỉ đổi khi hiển thị.",
      ),
      p(
        "code becomes id. Hour 8 remains a number until the view formats it as 08:00.",
        "code thành id. Giờ 8 vẫn là số cho đến khi phần hiển thị định dạng thành 08:00.",
      ),
    ],
    check: [
      p(
        "Which value should be the stable row identity across languages?",
        "Giá trị nào nên làm khóa ổn định cho hàng khi đổi ngôn ngữ?",
      ),
      p("The service ID.", "Mã dịch vụ."),
      p("The rendered label.", "Tên đang hiển thị."),
      p("The formatted opening hour.", "Giờ mở đã định dạng."),
    ],
    explanation: p(
      "Translations and formatted values can change without changing which service a row represents.",
      "Tên dịch và giá trị định dạng có thể đổi mà không làm đổi dịch vụ của hàng.",
    ),
  }),
  webLesson({
    key: "read-an-angularjs-template-as-a-migration-contract",
    title: p(
      "Read a historical AngularJS controller and template",
      "Đọc bộ điều khiển và mẫu giao diện AngularJS cũ",
    ),
    theory: [
      p(
        "A controller can prepare view data; a template describes what gets rendered. In the historical example the controller exposes entries and ng-repeat draws one row per entry. track by uses a stable key to identify rows.",
        "Bộ điều khiển có thể chuẩn bị dữ liệu cho giao diện; mẫu mô tả nội dung hiển thị. Trong ví dụ cũ, bộ điều khiển đưa ra entries và ng-repeat tạo một hàng cho mỗi bản ghi. track by dùng mã ổn định để nhận diện hàng.",
      ),
      p(
        "Read the old template for visible fields, record order and key, then write those as checks for a replacement. This exercise uses Node.js to test the data-to-view mapping. It does not ask for a new AngularJS application or an installation.",
        "Đọc mẫu cũ để xác định trường nhìn thấy, thứ tự và khóa rồi viết chúng thành tiêu chí kiểm cho cách làm mới. Bài dùng Node.js kiểm ánh xạ dữ liệu giao diện, không yêu cầu cài hay làm ứng dụng AngularJS mới.",
      ),
      p(
        "AngularJS and modern Angular are different projects. Official AngularJS support ended in January 2022. The original source is useful for understanding legacy behavior, not evidence that it should remain a new dependency.",
        "AngularJS và Angular hiện đại là hai dự án khác nhau. AngularJS đã kết thúc hỗ trợ chính thức từ tháng 1 năm 2022. Mã cũ hữu ích để hiểu hành vi trước đây, nhưng không phải lý do đưa nó vào làm phụ thuộc mới.",
      ),
    ],
    source: [
      catalogSources.legacy,
      p(
        "Identify the support notice and distinguish AngularJS from Angular.",
        "Xem thông báo hỗ trợ và phân biệt AngularJS với Angular.",
      ),
    ],
    worked: p(
      `Read [the historical source](${webPractice}/catalog-legacy-reference.txt). The old row key is entry.code and the three visible values describe the service, the room and the hours. The replacement tests preserve those meanings while adding a Vietnamese label and leading zero.`,
      `Đọc [mã tham khảo cũ](${webPractice}/catalog-legacy-reference.txt). Khóa hàng là entry.code. Ba giá trị nhìn thấy cho biết dịch vụ, phòng và giờ. Bộ kiểm giữ nguyên ý nghĩa đó, đồng thời bổ sung nhãn tiếng Việt và số không đầu giờ.`,
    ),
    contrast: p(
      "Changing a title translation is expected. Accidentally dropping the service ID while changing the format is a regression.",
      "Đổi bản dịch tên là thay đổi có chủ ý. Vô tình bỏ mã dịch vụ khi đổi định dạng là lỗi phát sinh.",
    ),
    practice: [
      p(
        "Write three acceptance rules for retiring the old row template: one about identity, one about display, and one about an invalid producer.",
        "Viết ba tiêu chí để bỏ mẫu hàng cũ: một về mã, một về nội dung hiển thị và một về nguồn dữ liệu sai.",
      ),
      p(
        "Examples: keep stable IDs in the original order, show the expected name and room in each language, and reject an unsupported version rather than rendering wrong rows.",
        "Ví dụ: giữ đúng mã và thứ tự cũ; hiện tên, phòng đúng ở mỗi ngôn ngữ; từ chối phiên bản chưa hỗ trợ thay vì vẽ hàng sai.",
      ),
    ],
    check: [
      p(
        "What is the purpose of the historical AngularJS sample here?",
        "Ví dụ AngularJS cũ dùng để làm gì trong bài này?",
      ),
      p(
        "Read the old behavior and verify its replacement.",
        "Hiểu hành vi cũ rồi kiểm cách thay thế.",
      ),
      p("Install it on the live Learn server.", "Cài vào máy chủ Learn."),
      p(
        "Rename the JSON file without inspecting the fields.",
        "Đổi tên tệp JSON mà không xem các trường.",
      ),
    ],
    explanation: p(
      "Migration starts by making the old observable expectations explicit.",
      "Chuyển đổi bắt đầu bằng việc ghi rõ những hành vi cũ cần giữ.",
    ),
  }),
];

export const catalogWorkshop = webLesson({
  key: "compare-versioned-catalogs-before-switching",
  title: p(
    "Workshop: Test a versioned catalog migration",
    "Thực hành: kiểm chuyển đổi phiên bản danh mục",
  ),
  workshop: true,
  theory: [
    p(
      "Migration parity means the supported old and new inputs lead to equivalent application results, except for explicitly agreed improvements.",
      "Hai phiên bản tương đương khi đầu vào cũ và mới được hỗ trợ cho cùng kết quả ứng dụng, trừ các cải thiện đã thống nhất trước.",
    ),
    p(
      "Compare both normalized records and the visible rows in each locale. Retain old-format tests during the transition. Add negative checks so a reader that accepts incomplete or ambiguous records does not appear correct just because both valid fixtures pass.",
      "So cả bản ghi chuẩn hóa lẫn hàng hiển thị trong mỗi ngôn ngữ. Giữ bộ kiểm định dạng cũ trong giai đoạn chuyển tiếp. Thêm phép kiểm đầu vào sai để bộ đọc không được coi là đúng chỉ vì đọc được hai tệp hợp lệ.",
    ),
    p(
      "The exercise uses a local adapter and original files. Passing these examples does not authorize a production switch or imply support for overnight schedules. The accepted integer hours run from 0 to 23 with opening before closing.",
      "Bài dùng mã chuyển đổi và tệp tự tạo trên máy. Vượt qua các ví dụ không đồng nghĩa có thể đổi hệ thống thật hay dùng lịch qua đêm. Giờ được chấp nhận là số nguyên từ 0 đến 23, giờ mở phải trước giờ đóng.",
    ),
  ],
  source: [
    catalogSources.json,
    p(
      "Compare JSON number and string types before changing the fixtures.",
      "So kiểu số và kiểu chuỗi của JSON trước khi sửa tệp.",
    ),
  ],
  worked: p(
    `${links("en")}\n\n1. Read catalog-legacy-reference.txt. Keep both JSON names unchanged. Save the two script downloads as catalog-migration.mjs and check-catalog-migration.mjs in the same folder.\n2. Run node check-catalog-migration.mjs. The ten checks compare old and new records, localized display, empty data, wrong version, duplicate ID and a missing translation.\n3. Temporarily remove titleVi from the first version-1 entry. Run again and inspect the failure. Restore it and confirm the original checks pass.`,
    `${links("vi")}\n\n1. Đọc catalog-legacy-reference.txt. Giữ tên hai tệp JSON. Đổi tên hai tệp mã thành catalog-migration.mjs và check-catalog-migration.mjs trong cùng thư mục.\n2. Chạy node check-catalog-migration.mjs. Mười phép kiểm đối chiếu dữ liệu cũ và mới, chữ hiển thị ở hai ngôn ngữ, mảng rỗng, sai phiên bản, mã trùng và thiếu bản dịch.\n3. Tạm bỏ titleVi của bản ghi đầu tiên trong tệp phiên bản 1. Chạy lại và đọc lỗi. Khôi phục trường đó rồi kiểm bộ kiểm ban đầu đạt.`,
  ),
  contrast: p(
    "A row formatter can print 08:00, but that does not replace checking that the original hour was numeric, within range and before closing.",
    "Bộ định dạng có thể in 08:00, nhưng không thay cho phép kiểm giờ gốc là số, nằm trong khoảng và trước giờ đóng.",
  ),
  practice: [
    p(
      "Add Printing / Dịch vụ in, id printing, room B2, open 10 and close 15 to both files. Update the expected ordered IDs, keep the original parity checks, and add one assertion for the room of the new Vietnamese row and one rejecting an amended copy that closes at 9. Run again. Submit both JSON files and the updated check script.",
      "Thêm Printing / Dịch vụ in, mã printing, phòng B2, mở 10 giờ và đóng 15 giờ vào cả hai tệp. Cập nhật danh sách mã mong đợi, giữ các phép so cũ và thêm một phép kiểm phòng của hàng tiếng Việt mới, một phép từ chối bản sao sửa giờ đóng thành 9. Chạy lại rồi nộp hai tệp JSON cùng tệp kiểm đã sửa.",
    ),
    p(
      "Version 1 needs code, titleEn, titleVi, room, opens and closes. Version 2 needs id, label, room and hours. The new view row has room B2 and the wrapper rejects closing at 9 with RangeError. The updated check count is 12.",
      "Phiên bản 1 dùng code, titleEn, titleVi, room, opens và closes. Phiên bản 2 dùng id, label, room và hours. Hàng mới có phòng B2; lớp đọc từ chối giờ đóng 9 bằng RangeError. Bộ kiểm sau sửa có 12 phép.",
    ),
  ],
  check: [
    p(
      "Which check would catch a mismatch between the new version-1 and version-2 room?",
      "Phép kiểm nào phát hiện phòng của bản ghi mới không khớp giữa phiên bản 1 và 2?",
    ),
    p(
      "Deep equality of the normalized records.",
      "So bằng nhau toàn bộ bản ghi sau chuẩn hóa.",
    ),
    p(
      "Confirming each JSON file has three rows.",
      "Xác nhận mỗi tệp JSON có ba bản ghi.",
    ),
    p(
      "Reading the framework support status.",
      "Đọc trạng thái hỗ trợ framework.",
    ),
  ],
  explanation: p(
    "Counts alone miss conflicting field values; comparing normalized records detects the difference.",
    "Chỉ đếm không phát hiện trường có giá trị khác nhau; đối chiếu bản ghi chuẩn hóa sẽ thấy chênh lệch.",
  ),
});

export const catalogPractice = chapterPractice(
  "json-migration-practice",
  p(
    "Practice: Reason about a catalog migration",
    "Luyện tập: lập luận về chuyển đổi danh mục",
  ),
  [
    [
      p(
        "Can JSON be syntactically valid but fail the directory contract?",
        "JSON đúng cú pháp nhưng không đạt cấu trúc danh mục được không?",
      ),
      p(
        "Yes. It can omit the version, use text for an hour, or repeat a supposedly unique identifier.",
        "Có. Tệp có thể thiếu phiên bản, dùng chuỗi cho giờ hoặc lặp mã cần duy nhất.",
      ),
    ],
    [
      p(
        "Why keep the same stable key when a display label changes?",
        "Vì sao giữ khóa khi đổi nhãn hiển thị?",
      ),
      p(
        "The key represents the service identity, not how its label is rendered.",
        "Khóa đại diện cho danh tính dịch vụ, không phải cách hiển thị tên.",
      ),
    ],
    [
      p(
        "What would you check before removing the reader for version 1?",
        "Cần kiểm gì trước khi bỏ bộ đọc phiên bản 1?",
      ),
      p(
        "Verify all supported producers have migrated and that accepted version-2 files preserve expected records and behavior. Keep a tested rollback plan during the switch.",
        "Xác nhận mọi nguồn đang hỗ trợ đã chuyển xong và tệp phiên bản 2 giữ đúng bản ghi, hành vi mong đợi. Giữ phương án quay lại đã kiểm trong lúc chuyển đổi.",
      ),
    ],
  ],
  [
    catalogSources.json,
    p(
      "Review value types and arrays in the JSON standard",
      "Ôn kiểu giá trị và mảng trong chuẩn JSON",
    ),
  ],
);
