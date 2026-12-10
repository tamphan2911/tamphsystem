import { chapterPractice, p, webLesson, webPractice } from "./model";

const mdn = "https://developer.mozilla.org/en-US/docs/";
const scripting = mdn + "Learn_web_development/Core/Scripting/";
export const jsSources = {
  book: "https://learningwebdesign.com/toc.html",
  variables: scripting + "Variables",
  numbers: mdn + "Web/JavaScript/Reference/Global_Objects/Number/isInteger",
  functions: scripting + "Functions",
  conditionals: scripting + "Conditionals",
  loops: scripting + "Loops",
};

export const jsFiles = (lang: "en" | "vi") =>
  [
    `directory-hours${lang === "vi" ? "-vi" : ""}.mjs.txt`,
    `check-directory-hours${lang === "vi" ? "-vi" : ""}.mjs.txt`,
  ] as const;
const downloads = (lang: "en" | "vi") =>
  jsFiles(lang)
    .map((file) => `[${file}](${webPractice}/${file})`)
    .join(" · ");
const code = (lang: string, body: string) =>
  "\x60\x60\x60" + lang + "\n" + body + "\n\x60\x60\x60";

export const jsFoundations = [
  webLesson({
    key: "read-values-and-types-in-a-module",
    title: p(
      "Statements, values and JavaScript types",
      "Câu lệnh, giá trị và kiểu dữ liệu JavaScript",
    ),
    theory: [
      p(
        "A statement performs a step; an expression produces a value. A literal with quotes is a string even when it looks like a number. Use const for a binding that is not reassigned and let for a value you intend to reassign.",
        "Câu lệnh thực hiện một bước; biểu thức tạo ra giá trị. Giá trị viết trong dấu nháy là chuỗi dù nhìn giống một con số. Dùng const cho tên không được gán lại và let nếu cần gán giá trị khác.",
      ),
      p(
        "Keep the type contract at a clear boundary. The directory's schedule function accepts a service ID as text and an hour as a number. A UI may first read a string, but the UI is responsible for checking and converting that text before calling the numeric function.",
        "Quy định kiểu dữ liệu ở ranh giới rõ ràng. Hàm lịch dịch vụ nhận mã dưới dạng chuỗi và giờ dưới dạng số. Giao diện có thể đọc được giá trị chuỗi trước, nhưng cần kiểm tra và chuyển đổi trước khi gọi hàm nhận số.",
      ),
      p(
        "Const does not by itself make objects immutable: it prevents rebinding. A runtime can report a wrong type or return a status; silently coercing it may make malformed input harder to distinguish from a valid hour.",
        "Riêng const không làm đối tượng bất biến; nó chỉ ngăn gán lại tên đó. Chương trình có thể báo sai kiểu hoặc trả mã trạng thái. Tự ép kiểu mà không kiểm soát có thể khiến dữ liệu sai khó phân biệt với giờ hợp lệ.",
      ),
    ],
    source: [
      jsSources.variables,
      p(
        "Find the examples that distinguish a value's type from its declaration.",
        "Tìm ví dụ phân biệt kiểu của giá trị với cách khai báo tên.",
      ),
    ],
    worked: p(
      '8 is a number and "8" is a string. Number.isInteger(8) is true; Number.isInteger("8") is false. An input text display can look the same in both cases.',
      '8 là số, còn "8" là chuỗi. Number.isInteger(8) trả true; Number.isInteger("8") trả false. Khi hiển thị, cả hai vẫn có thể trông giống nhau.',
    ),
    contrast: p(
      'Converting the empty string with Number("") returns 0, so that conversion alone cannot verify that a visitor entered midnight.',
      'Number("") trả 0, nên riêng phép đổi đó không xác nhận người dùng đã nhập giờ nửa đêm.',
    ),
    practice: [
      p(
        'Open the browser console on an empty page. Run typeof 8, typeof "8", and Number.isInteger("8"). Record the three results in order.',
        'Mở Console trên trang trống. Chạy lần lượt typeof 8, typeof "8" và Number.isInteger("8"). Ghi ba kết quả theo thứ tự.',
      ),
      p(
        'The results are "number", "string" and false. The quoted value has not become numeric just because it displays digits.',
        'Kết quả là "number", "string" và false. Giá trị trong dấu nháy không tự thành số chỉ vì nó gồm chữ số.',
      ),
    ],
    check: [
      p(
        'What type is the literal "17"?',
        'Giá trị viết là "17" thuộc kiểu nào?',
      ),
      p("String.", "Chuỗi."),
      p("Number.", "Số."),
      p("Boolean.", "Boolean."),
    ],
    explanation: p(
      "Quotation marks make the literal a string; its characters happen to be digits.",
      "Dấu nháy tạo giá trị chuỗi; các ký tự trong chuỗi tình cờ là chữ số.",
    ),
  }),
  webLesson({
    key: "define-a-function-contract-before-using-the-ui",
    title: p(
      "Parameters, return values and function contracts",
      "Tham số, giá trị trả về và hợp đồng của hàm",
    ),
    theory: [
      p(
        "A function has inputs and produces a return value or an effect. A parameter names a slot in the definition; an argument is what a caller passes. A contract describes valid input, possible outputs, and relevant effects.",
        "Hàm nhận đầu vào rồi trả giá trị hoặc tạo tác động. Tham số là tên ô nhận giá trị trong định nghĩa; đối số là giá trị truyền vào lúc gọi. Hợp đồng của hàm nêu đầu vào hợp lệ, kết quả có thể nhận và tác động nếu có.",
      ),
      p(
        "Keep serviceStatus separate from display. It returns open, closed, invalid-hour, or unknown-service without editing a page or reading the current time. Test that return directly. A different interface can then translate the status without changing the scheduling rules.",
        "Tách serviceStatus khỏi phần hiển thị. Hàm trả open, closed, invalid-hour hoặc unknown-service, không sửa trang hay đọc giờ hiện tại. Hãy kiểm trực tiếp mã trả về. Mỗi giao diện có thể dịch mã đó mà không đổi quy tắc giờ dịch vụ.",
      ),
      p(
        "Printing a value is not the same as returning it. A function that only calls console.log may display the expected text but gives its caller undefined unless it returns a value elsewhere.",
        "In giá trị khác với trả giá trị. Hàm chỉ gọi console.log có thể hiện đúng chữ nhưng trả undefined cho bên gọi nếu không có lệnh return khác.",
      ),
    ],
    source: [
      jsSources.functions,
      p(
        "Compare function parameters and calling a function; then look for what the caller can use.",
        "So tham số với cách gọi hàm; sau đó xem bên gọi có thể dùng giá trị nào.",
      ),
    ],
    worked: p(
      'In serviceStatus("library", 8), the arguments are the library ID and hour 8. The returned value "open" can be checked or translated; no text is printed by the function itself.',
      'Trong serviceStatus("library", 8), hai đối số là mã thư viện và giờ 8. Bên gọi có thể kiểm hoặc dịch giá trị "open"; bản thân hàm không in chữ.',
    ),
    contrast: p(
      'A call for "printing" with a valid hour returns "unknown-service" on the starter, not "closed".',
      'Gọi "printing" với giờ hợp lệ trong tệp ban đầu trả "unknown-service", không phải "closed".',
    ),
    practice: [
      p(
        'After preparing the files in the chapter workshop, open check-directory-hours.mjs. Add an assertion that serviceStatus("help-desk", 15) returns "open". Run the checks again.',
        'Sau khi chuẩn bị tệp theo bài thực hành, mở check-directory-hours.mjs. Thêm phép kiểm serviceStatus("help-desk", 15) trả "open". Chạy lại các phép kiểm.',
      ),
      p(
        'Use assert.equal(serviceStatus("help-desk", 15), "open"). Change the printed count to 11 so the message stays accurate.',
        'Dùng assert.equal(serviceStatus("help-desk", 15), "open"). Đổi số được in thành 11 để thông báo đúng.',
      ),
    ],
    check: [
      p(
        "What is the best direct evidence for a function's return contract?",
        "Bằng chứng trực tiếp nhất cho giá trị hàm trả về là gì?",
      ),
      p(
        "An assertion on the returned value for a specified input.",
        "Phép kiểm giá trị trả về với đầu vào đã nêu.",
      ),
      p(
        "A line displayed elsewhere in the console.",
        "Một dòng chữ hiện ở chỗ khác trong Console.",
      ),
      p("The function's name alone.", "Chỉ tên hàm."),
    ],
    explanation: p(
      "An assertion checks the contract a caller depends on, independently of what gets displayed.",
      "Phép kiểm đối chiếu hợp đồng mà bên gọi dựa vào, không phụ thuộc chữ được hiển thị.",
    ),
  }),
  webLesson({
    key: "test-conditionals-at-opening-and-closing",
    title: p(
      "Conditionals and inclusive or exclusive bounds",
      "Điều kiện và ngưỡng có tính hoặc không tính điểm biên",
    ),
    theory: [
      p(
        "Conditionals select behavior based on true or false. A guard can return before later processing when input is invalid. A compound guard using or rejects a value if any invalid condition is true.",
        "Câu điều kiện chọn cách xử lý dựa trên đúng hoặc sai. Điều kiện chặn có thể trả về sớm nếu đầu vào không hợp lệ. Khi ghép bằng hoặc, chỉ cần một điều kiện sai phạm đúng là giá trị bị từ chối.",
      ),
      p(
        "The directory accepts whole hours from 0 to 23 inclusive. A service is open when opens <= hour and hour < closes. A half-open interval is inclusive at the start and exclusive at the end. Keep invalid input, unknown service, and a known closed service separate.",
        "Danh mục nhận giờ nguyên từ 0 đến 23, tính cả hai đầu. Dịch vụ mở khi opens <= hour đồng thời hour < closes. Khoảng nửa kín tính điểm đầu nhưng không tính điểm cuối. Tách giờ không hợp lệ, mã không tồn tại và dịch vụ có thật nhưng đã đóng.",
      ),
      p(
        "This simplified model does not cover minutes, time zones, or overnight schedules. It does not infer the hour from someone's device clock. Do not extend the interval rule to those cases without updating the contract and tests.",
        "Mô hình đơn giản này chưa xét phút, múi giờ hay lịch qua nửa đêm. Hàm không tự đọc giờ trên thiết bị. Không áp quy tắc khoảng này cho các trường hợp đó nếu chưa cập nhật hợp đồng và phép kiểm.",
      ),
    ],
    source: [
      jsSources.conditionals,
      p(
        "Read the if and logical operator examples, then trace the two comparisons of the interval.",
        "Đọc ví dụ if và toán tử logic, rồi lần theo hai phép so sánh của khoảng giờ.",
      ),
    ],
    worked: p(
      "Library hours are 8–17. At 8 the left bound is satisfied and 8 < 17 is true. At 17 the first condition still holds but 17 < 17 is false, so the result is closed.",
      "Thư viện mở từ 8 đến 17. Lúc 8, điều kiện bên trái thỏa và 8 < 17 đúng. Lúc 17, điều kiện đầu vẫn đúng nhưng 17 < 17 sai nên kết quả là closed.",
    ),
    contrast: p(
      "Changing hour < closes to hour <= closes incorrectly makes the directory report open at the published closing hour.",
      "Đổi hour < closes thành hour <= closes làm danh mục báo mở vào đúng giờ đóng đã công bố.",
    ),
    practice: [
      p(
        "With the chapter files ready, add checks for hour 0 and hour 24 at a known service. Predict the statuses before running.",
        "Khi đã có tệp thực hành, thêm phép kiểm giờ 0 và 24 trên một dịch vụ có thật. Dự đoán hai mã trước khi chạy.",
      ),
      p(
        "Hour 0 is valid but the listed service is closed. Hour 24 returns invalid-hour before looking up the service.",
        "0 là giờ hợp lệ nhưng dịch vụ đang đóng. 24 trả invalid-hour trước bước tìm dịch vụ.",
      ),
    ],
    check: [
      p(
        "At closing hour 17, what does the half-open rule return for a known service?",
        "Đúng giờ đóng 17, quy tắc khoảng nửa kín trả gì cho dịch vụ có thật?",
      ),
      p("closed", "closed"),
      p("open", "open"),
      p("invalid-hour", "invalid-hour"),
    ],
    explanation: p(
      "17 is a valid hour, but the interval excludes its closing endpoint.",
      "17 là giờ hợp lệ, nhưng khoảng mở cửa không tính điểm cuối.",
    ),
  }),
  webLesson({
    key: "represent-services-as-records-and-loop-once",
    title: p(
      "Arrays, record fields and a lookup loop",
      "Mảng, trường dữ liệu và vòng lặp tìm bản ghi",
    ),
    theory: [
      p(
        "An array is an ordered collection; a record object groups values under names such as id, opens and closes. Keeping data in records lets one function use the same rule for every service.",
        "Mảng là tập hợp có thứ tự; đối tượng bản ghi gom giá trị theo tên trường như id, opens và closes. Lưu dữ liệu dạng bản ghi để một hàm áp cùng quy tắc cho mọi dịch vụ.",
      ),
      p(
        "A for...of loop visits array values. Compare each record ID to the requested ID, return a status when found, and place the unknown-service return after the loop. Returning from the function stops further iteration.",
        "Vòng for...of lần lượt lấy các giá trị trong mảng. So mã mỗi bản ghi với mã đang tìm, trả trạng thái khi khớp và đặt return unknown-service sau vòng lặp. Lệnh return kết thúc hàm nên vòng lặp cũng dừng.",
      ),
      p(
        "A sequential scan is suitable for these few local records. It assumes service IDs are unique. It is not a replacement for checking the schema of later input files or handling duplicate IDs.",
        "Quét lần lượt phù hợp với vài bản ghi cục bộ này và giả định mã dịch vụ không trùng. Cách quét không thay cho kiểm cấu trúc tệp dữ liệu hoặc xử lý mã trùng khi đọc dữ liệu ở chương sau.",
      ),
    ],
    source: [
      jsSources.loops,
      p(
        "Find the for...of example and identify the loop variable's value on each step.",
        "Tìm ví dụ for...of và xác định giá trị của biến lặp ở từng lượt.",
      ),
    ],
    worked: p(
      'For serviceStatus("help-desk", 9), the library row does not match, but the second row does. The function then applies the hour rule to the help desk and returns "open".',
      'Khi gọi serviceStatus("help-desk", 9), dòng thư viện không khớp nhưng dòng thứ hai khớp. Hàm áp quy tắc giờ cho quầy hỗ trợ rồi trả "open".',
    ),
    contrast: p(
      "If unknown-service is returned after the first mismatch, every service except the first is incorrectly reported missing.",
      "Nếu trả unknown-service ngay khi dòng đầu không khớp, tất cả dịch vụ sau dòng đầu đều bị báo thiếu sai.",
    ),
    practice: [
      p(
        "Before changing the starter, list the IDs the loop visits for a library lookup, a help-desk lookup and a printing lookup.",
        "Trước khi sửa tệp ban đầu, ghi các mã vòng lặp đi qua khi tìm thư viện, quầy hỗ trợ và dịch vụ in.",
      ),
      p(
        "Library returns on the first record. Help desk visits both and returns on the second. Printing visits both and only then returns unknown-service.",
        "Tìm thư viện thì trả về ở dòng đầu. Tìm quầy hỗ trợ thì đi qua cả hai và trả về tại dòng thứ hai. Tìm dịch vụ in thì đi qua cả hai rồi mới trả unknown-service.",
      ),
    ],
    check: [
      p(
        "Where does the fallback for an unknown ID belong?",
        "Nên đặt lệnh trả kết quả mã không tồn tại ở đâu?",
      ),
      p(
        "After the loop has checked every record.",
        "Sau khi vòng lặp kiểm hết bản ghi.",
      ),
      p("Before the first comparison.", "Trước phép so sánh đầu tiên."),
      p(
        "After the first nonmatching row inside the loop.",
        "Ngay trong vòng, sau dòng không khớp đầu tiên.",
      ),
    ],
    explanation: p(
      "A nonmatching record tells you nothing about the rows the loop has not seen.",
      "Một dòng không khớp không cho biết gì về những dòng chưa được kiểm.",
    ),
  }),
];

export const jsLogicWorkshop = webLesson({
  key: "run-directory-hours-as-tested-code",
  title: p(
    "Workshop: Write and test opening-hours rules",
    "Thực hành: Viết và kiểm quy tắc giờ mở cửa",
  ),
  workshop: true,
  theory: [
    p(
      "A repeatable test supplies a concrete input and checks an expected result automatically. Boundary checks are particularly valuable where a one-character comparison change can reverse a decision.",
      "Phép kiểm lặp lại được cung cấp đầu vào cụ thể rồi tự đối chiếu với kết quả mong đợi. Kiểm điểm biên đặc biệt hữu ích khi chỉ đổi một ký tự so sánh cũng làm kết quả đảo ngược.",
    ),
    p(
      "Run the provided checks on the starter before editing. Add a record and update the tests to describe the intended new behavior. Keep all old boundary and type checks to catch regressions.",
      "Chạy các phép kiểm có sẵn trên tệp ban đầu trước khi sửa. Thêm bản ghi rồi cập nhật phép kiểm cho hành vi mới. Giữ các phép kiểm kiểu và điểm biên cũ để phát hiện lỗi phát sinh.",
    ),
    p(
      "Successful assertions show the cases tested, not correctness for time zones or overnight opening. Do not treat a printed success line as the only evidence; the process must also finish without an assertion failure.",
      "Phép kiểm đạt chỉ chứng minh các trường hợp đã thử, không chứng minh lịch có múi giờ hoặc qua đêm là đúng. Không chỉ nhìn dòng thông báo; tiến trình phải kết thúc mà không có lỗi đối chiếu.",
    ),
  ],
  source: [
    jsSources.numbers,
    p(
      "Check the examples of integers and non-number values before tracing the guard.",
      "Xem ví dụ số nguyên và giá trị không phải số trước khi lần theo điều kiện chặn.",
    ),
  ],
  worked: p(
    `${downloads("en")}\n\n1. Use Node.js. In an empty folder, rename the downloads directory-hours.mjs and check-directory-hours.mjs and open the terminal in that folder.\n2. Run the command below. Expect 10 directory checks passed. The module describes library hours 8 to 17 and help-desk hours 9 to 16, excluding the exact closing hour.\n3. Read the assertion for hour 17 in the library. Temporarily change hour < service.closes to hour <= service.closes. Run the same command; expect an assertion for closing time to fail. Restore the comparison and rerun.\n\n${code("bash", "node check-directory-hours.mjs")}`,
    `${downloads("vi")}\n\n1. Dùng Node.js. Trong thư mục trống, đổi tên hai tệp tải về thành directory-hours.mjs và check-directory-hours.mjs. Mở cửa sổ dòng lệnh tại thư mục đó.\n2. Chạy lệnh dưới đây. Dòng cuối cần hiện Đã đạt 10 phép kiểm giờ dịch vụ. Mô-đun có lịch thư viện từ 8 đến 17 giờ và quầy hỗ trợ từ 9 đến 16 giờ, không tính đúng giờ đóng.\n3. Tìm phép kiểm thư viện lúc 17 giờ. Tạm đổi hour < service.closes thành hour <= service.closes. Chạy lại; cần thấy phép kiểm đúng giờ đóng bị lỗi. Khôi phục dấu so sánh rồi chạy lại.\n\n${code("bash", "node check-directory-hours.mjs")}`,
  ),
  contrast: p(
    'The string "8" does not pass the integer guard. A service that is absent from the data is not the same as a listed service that is closed.',
    'Chuỗi "8" không qua điều kiện số nguyên. Dịch vụ không có dữ liệu khác với dịch vụ có trong danh mục nhưng đang đóng.',
  ),
  practice: [
    p(
      'Add printing as a third record, with opening at 10 and closing at 15. Change its 10:00 test from "unknown-service" to "open". Add a "closed" test for printing at 15:00 and an "unknown-service" test for archive at 12:00. Update the printed count. Submit both .mjs files and the successful terminal output.',
      'Thêm dịch vụ in làm bản ghi thứ ba, mở lúc 10 và đóng lúc 15. Đổi kết quả kiểm printing lúc 10 từ "unknown-service" thành "open". Thêm phép kiểm printing lúc 15 là "closed" và archive lúc 12 là "unknown-service". Cập nhật số lượng được in. Nộp hai tệp .mjs và kết quả chạy thành công.',
    ),
    p(
      'Add a record with id "printing", opens: 10 and closes: 15 to services. Keep the comparison unchanged. Add checks for serviceStatus("printing", 15) and serviceStatus("archive", 12). The revised suite passes 12 checks; the original library and help-desk boundaries are unchanged.',
      'Thêm bản ghi có id "printing", opens: 10 và closes: 15 vào services. Giữ dấu so sánh cũ. Thêm phép kiểm serviceStatus("printing", 15) và serviceStatus("archive", 12). Bộ kiểm mới đạt 12 phép; các ngưỡng thư viện và quầy hỗ trợ không đổi.',
    ),
  ],
  check: [
    p(
      "Which new test distinguishes an exclusive close from an inclusive close for printing?",
      "Phép kiểm nào phân biệt được việc có tính đúng giờ đóng của dịch vụ in không?",
    ),
    p(
      'Assert that printing at 15 returns "closed".',
      'Kiểm printing lúc 15 trả "closed".',
    ),
    p(
      'Assert that printing at 12 returns "open".',
      'Kiểm printing lúc 12 trả "open".',
    ),
    p(
      "Check only that the printing record exists.",
      "Chỉ kiểm bản ghi printing tồn tại.",
    ),
  ],
  explanation: p(
    "A time inside the interval passes either comparison; the endpoint distinguishes the rules.",
    "Giờ nằm bên trong khoảng đúng với cả hai dấu so sánh; điểm cuối mới phân biệt được quy tắc.",
  ),
});

export const jsLogicPractice = chapterPractice(
  "javascript-logic-practice",
  p(
    "Practice: Trace a function before connecting it to the page",
    "Luyện tập: Lần theo hàm trước khi nối với trang",
  ),
  [
    [
      p(
        'Why must the caller distinguish "8" from 8 in this function?',
        'Vì sao bên gọi phải phân biệt "8" với 8 khi dùng hàm này?',
      ),
      p(
        "The parameter contract requires a number. The function rejects strings rather than guessing whether input text was entered correctly.",
        "Hợp đồng yêu cầu số. Hàm từ chối chuỗi thay vì đoán chữ nhập vào có đúng không.",
      ),
    ],
    [
      p(
        "A service opens at 9 and closes at 16. Explain the results at 9 and 16.",
        "Dịch vụ mở lúc 9 và đóng lúc 16. Giải thích kết quả lúc 9 và 16.",
      ),
      p(
        "9 satisfies both comparisons and is open; 16 fails the exclusive upper comparison and is closed.",
        "9 thỏa cả hai phép so sánh nên mở; 16 không thỏa điều kiện nhỏ hơn giờ đóng nên đóng.",
      ),
    ],
    [
      p(
        "Why place the unknown-service return after the loop?",
        "Vì sao đặt return unknown-service sau vòng lặp?",
      ),
      p(
        "One nonmatching record cannot rule out another record later in the array.",
        "Một bản ghi không khớp chưa loại trừ bản ghi khớp nằm sau trong mảng.",
      ),
    ],
  ],
  [
    jsSources.book,
    p(
      "Revisit the book's statements, functions and loops",
      "Xem lại câu lệnh, hàm và vòng lặp trong giáo trình",
    ),
  ],
);
