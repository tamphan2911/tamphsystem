import { readingSection, type Locale } from "../reading-structure";
import { py4eRoot, type LedgerKey } from "./remaster-cases";

type Text = readonly [string, string];
export type PythonTheory = {
  concept: Text;
  mechanism: Text;
  limits: Text;
  source: string;
  reading: Text;
};

export const pythonFoundations = {
  setup: {
    concept: [
      "A program is a set of instructions a computer can execute. A value is a piece of data, such as the integer 7. An expression is code Python evaluates to obtain a value, such as 7 + 2. A name lets the program refer to a value in later instructions. In a simple script like this one, statements execute from top to bottom.",
      "Chương trình là tập hợp chỉ dẫn mà máy tính có thể thực hiện. Giá trị là một dữ liệu cụ thể, chẳng hạn số nguyên 7. Biểu thức là đoạn mã Python tính để cho ra một giá trị, chẳng hạn 7 + 2. Tên biến giúp chương trình dùng lại giá trị trong các lệnh sau. Với đoạn mã đơn giản trong bài, các lệnh chạy lần lượt từ trên xuống.",
    ],
    mechanism: [
      "In x = 7 + 2, Python evaluates the expression on the right to get 9, then binds the name x to 9. The equals sign here assigns a value; it does not ask whether the two sides are equal. If the next line is x = x + 1, Python reads the old x on the right before assigning 10 to the name. Assignment by itself does not display anything. Calling print(x) sends a representation of the current value to the output.",
      "Với x = 7 + 2, Python tính vế phải được 9 rồi gán giá trị 9 cho tên x. Dấu bằng ở đây là phép gán, không phải phép kiểm tra hai vế có bằng nhau hay không. Nếu dòng sau là x = x + 1, Python lấy giá trị x cũ ở vế phải rồi mới gán lại x thành 10. Lệnh gán tự nó không hiện kết quả. Gọi print(x) mới in giá trị hiện tại ra khung kết quả.",
    ],
    limits: [
      "Naming intermediate results makes a calculation easier to trace and reuse. Referring to a name before it has a value raises an error; a valid name with the wrong formula can still print a plausible number. Predict the result before running, then test a changed input. Editing the program does not update a previous run.",
      "Đặt tên cho kết quả trung gian giúp dễ theo dõi và dùng lại phép tính. Dùng tên chưa được gán sẽ gây lỗi; dùng tên đúng nhưng công thức sai vẫn có thể in ra con số trông hợp lý. Hãy đoán kết quả trước khi chạy, rồi đổi một đầu vào để thử lại. Sửa mã không làm kết quả lần chạy trước tự đổi.",
    ],
    source: py4eRoot + "02-variables#variables",
    reading: [
      "Python for Everybody, Chapter 2, Variables. In the first assignment, identify the expression being evaluated and the name that can be reused.",
      "Python for Everybody, Chương 2, mục Biến (tiếng Anh). Ở phép gán đầu tiên, chỉ ra biểu thức được tính và tên có thể dùng lại.",
    ],
  },
  numbers: {
    concept: [
      'A type determines what a value means to Python and which operations it supports. An integer represents a whole number. A float represents a number with limited precision. A string represents text, including text made of digits. A Boolean represents true or false. The value 7 and the text "7" therefore have different types even though they look similar on the screen.',
      'Kiểu dữ liệu cho Python biết giá trị thuộc loại nào và có thể dùng với phép toán nào. Số nguyên biểu thị giá trị không có phần lẻ. Số thực dấu phẩy động lưu số với độ chính xác hữu hạn. Chuỗi lưu văn bản, kể cả văn bản chỉ gồm chữ số. Kiểu Boolean lưu giá trị đúng hoặc sai. Vì thế số 7 và chuỗi "7" khác kiểu dù hiển thị trông giống nhau.',
    ],
    mechanism: [
      'Choose a type from the meaning of the input before computing. Adding two integers adds their quantities, but adding two strings joins their text. Convert entered text only when it represents a quantity: integer conversion of "007" yields 7 and removes the leading zeros. Use the same unit at both sides of an operation; a value of 8 in percent units becomes 0.08 as a decimal rate.',
      'Chọn kiểu theo ý nghĩa của đầu vào trước khi tính. Cộng hai số nguyên là cộng số lượng; dùng dấu cộng với hai chuỗi là nối văn bản. Chỉ đổi văn bản sang số khi nó thực sự biểu thị số lượng: chuyển "007" sang số nguyên được 7 và mất các số 0 đầu. Dùng cùng đơn vị khi tính; giá trị 8 theo đơn vị phần trăm tương ứng với tỷ lệ thập phân 0,08.',
    ],
    limits: [
      "Integers are a straightforward way to keep exact amounts in whole minor currency units when the input already uses that unit. Floating-point values are useful for approximate rates, but display rounding is not the same as exact arithmetic or a business rounding rule. Keeping identifiers as text preserves their form but does not make text suitable for arithmetic.",
      "Số nguyên thuận tiện để giữ đúng số tiền theo đơn vị tiền nhỏ nhất khi dữ liệu gốc đã dùng đơn vị đó. Số dấu phẩy động hữu ích với tỷ lệ gần đúng, nhưng làm tròn khi hiển thị không biến phép tính thành chính xác hay thay cho quy tắc làm tròn nghiệp vụ. Giữ mã định danh ở dạng chuỗi giúp bảo toàn cách ghi, không có nghĩa chuỗi dùng được để tính tiền.",
    ],
    source: py4eRoot + "02-variables#values-and-types",
    reading: [
      "Python for Everybody, Chapter 2, Values and types. Compare the type of a number with the type of the same digits in quotes.",
      "Python for Everybody, Chương 2, mục Giá trị và kiểu dữ liệu (tiếng Anh). So kiểu của một số với kiểu của cùng dãy chữ số đặt trong dấu nháy.",
    ],
  },
  control: {
    concept: [
      "Control flow is the order in which statements run. A condition is a test Python uses to decide whether a block runs. A comparison such as amount >= limit produces a Boolean, either True or False. A branch selects a path; a loop repeats actions. They solve different problems even though both can use conditions.",
      "Luồng điều khiển là thứ tự các lệnh được thực hiện. Điều kiện là phép kiểm tra để Python quyết định có chạy một khối lệnh hay không. Phép so sánh như amount >= limit cho một giá trị Boolean: True hoặc False. Rẽ nhánh để chọn đường thực hiện; vòng lặp để làm lại thao tác. Hai việc khác nhau dù đều có thể dùng điều kiện.",
    ],
    mechanism: [
      "An if/elif/else chain tests conditions in order and runs the first matching block, or the else block if no test matches. Indentation marks which statements belong to a block. Two separate if statements are different: both may run. A for loop visits items from a collection; a while loop tests its condition again before each repetition.",
      "Cấu trúc if/elif/else xét điều kiện theo thứ tự, chạy khối đầu tiên thỏa điều kiện, hoặc chạy else nếu không có điều kiện nào đúng. Thụt lề cho biết lệnh thuộc khối nào. Hai lệnh if riêng thì khác: cả hai có thể chạy. Vòng for xử lý lần lượt các phần tử; vòng while kiểm tra lại điều kiện trước mỗi lượt.",
    ],
    limits: [
      "A single chain is useful when outcomes are mutually exclusive. Separate tests are useful when several outcomes can apply. An overlapping rule needs an explicit priority, and a threshold needs a boundary test: x > 10 and x >= 10 disagree at exactly 10. A while loop needs a way to reach a false condition; otherwise it may not stop.",
      "Một chuỗi rẽ nhánh phù hợp khi chỉ được chọn một kết quả. Các phép kiểm tra riêng phù hợp khi có thể áp dụng nhiều kết quả cùng lúc. Nếu điều kiện chồng nhau, phải xác định thứ tự ưu tiên. Nếu có ngưỡng, hãy thử đúng tại mốc: x > 10 và x >= 10 khác nhau khi x đúng bằng 10. Vòng while cần có cách đi tới lúc điều kiện sai, nếu không có thể chạy mãi.",
    ],
    source: py4eRoot + "03-conditional#boolean-expressions",
    reading: [
      "Python for Everybody, Chapter 3, Boolean expressions. Check how equality differs from assignment, and which comparisons include the boundary.",
      "Python for Everybody, Chương 3, mục Biểu thức Boolean (tiếng Anh). Phân biệt so sánh bằng với phép gán và chỉ ra phép so sánh nào tính cả giá trị tại ngưỡng.",
    ],
  },
  functions: {
    concept: [
      "A function is a named, reusable group of instructions. A parameter is a name used in its definition; an argument is the value supplied by a call. The function's contract states what it accepts, what it returns, and any requirements on the inputs or units. A function can print something without returning a useful value to its caller.",
      "Hàm là nhóm chỉ dẫn có tên để gọi lại khi cần. Tham số là tên ghi trong định nghĩa hàm; đối số là giá trị truyền vào khi gọi. Quy ước của hàm cho biết hàm nhận gì, trả về gì và đầu vào phải thỏa điều kiện hay đơn vị nào. Hàm có thể in kết quả mà không trả một giá trị hữu ích cho đoạn mã gọi nó.",
    ],
    mechanism: [
      "A def statement defines a function without executing its body. A call binds arguments to parameters and runs that body. A return statement ends the call and supplies a result that the caller can store, combine with another value or print. If a Python function finishes without giving a return value, the caller receives None. Names created inside a normal call are local to it unless the code explicitly says otherwise.",
      "Câu lệnh def định nghĩa hàm nhưng chưa thực hiện phần thân. Khi gọi, Python gắn đối số với tham số rồi mới chạy phần thân. Lệnh return kết thúc lần gọi và gửi kết quả về để đoạn mã gọi có thể lưu, tính tiếp hoặc in. Hàm chạy xong mà không trả giá trị thì nơi gọi nhận None. Tên biến tạo trong lần gọi thường chỉ dùng trong lần gọi đó, trừ khi mã quy định khác.",
    ],
    limits: [
      "A small function that returns a value without changing external state is easy to test on new inputs. Printing from inside the function can help during debugging but is not a substitute for returning a value. A function name also does not tell the caller what units to supply or what happens at a boundary; document and test those choices.",
      "Hàm nhỏ chỉ tính và trả giá trị, không làm đổi dữ liệu bên ngoài, thường dễ kiểm thử với đầu vào mới. In trong hàm có thể giúp tìm lỗi nhưng không thay thế việc trả kết quả. Tên hàm cũng chưa cho người dùng biết cần truyền đơn vị nào hay xử lý tại ngưỡng ra sao; hãy ghi rõ và thử các lựa chọn đó.",
    ],
    source: py4eRoot + "04-functions#definitions-and-uses",
    reading: [
      "Python for Everybody, Chapter 4, Definitions and uses. Find the line that defines the function and the later line that actually runs it.",
      "Python for Everybody, Chương 4, mục Định nghĩa và sử dụng hàm (tiếng Anh). Chỉ ra dòng định nghĩa hàm và dòng gọi làm thân hàm chạy.",
    ],
  },
  strings: {
    concept: [
      "A string is an ordered sequence of characters. It can represent a name, an identifier or entered text before conversion. A digit sequence does not automatically denote a number. A leading zero can be meaningful data in an identifier.",
      "Chuỗi là dãy ký tự có thứ tự. Chuỗi có thể lưu tên, mã định danh hoặc văn bản nhập vào trước khi chuyển kiểu. Dãy chữ số không mặc nhiên biểu thị số lượng. Số 0 đầu chuỗi có thể là một phần quan trọng của mã.",
    ],
    mechanism: [
      "Indexing selects one position, starting at zero. A slice selects a range without including its stop index. A method such as strip() returns a new string with surrounding whitespace removed; it does not change the original. If a cleaned value is needed later, keep the returned value. Split and join also create results rather than editing an existing string in place.",
      "Truy cập theo chỉ số lấy một vị trí, bắt đầu đếm từ 0. Cắt chuỗi lấy một đoạn nhưng không tính vị trí kết thúc. Phương thức như strip() trả về chuỗi mới đã bỏ khoảng trắng ở hai đầu, không sửa chuỗi gốc. Muốn dùng giá trị đã làm sạch về sau, hãy lưu kết quả trả về. Tách và nối chuỗi cũng tạo kết quả mới thay vì sửa trực tiếp chuỗi cũ.",
    ],
    limits: [
      "Normalization makes consistent comparisons easier when the business rule defines what counts as equivalent. It can also destroy information: converting an identifier to int removes leading zeros, and lowercasing can merge distinct codes. A simple split is only safe when separator rules are simple; quoted CSV fields need a parser later in the course.",
      "Chuẩn hóa giúp so sánh nhất quán khi đã biết trường hợp nào được coi là giống nhau. Làm sai quy tắc có thể mất thông tin: đổi mã sang int làm mất các số 0 đầu, còn đổi hết sang chữ thường có thể gộp hai mã vốn khác nhau. Chỉ tách đơn giản khi quy tắc dấu phân cách đơn giản; trường CSV có dấu nháy cần bộ đọc phù hợp ở phần sau.",
    ],
    source: py4eRoot + "06-strings#a-string-is-a-sequence",
    reading: [
      "Python for Everybody, Chapter 6, A string is a sequence. Predict the first and last character before checking the index examples.",
      "Python for Everybody, Chương 6, mục Chuỗi là một dãy (tiếng Anh). Đoán ký tự đầu và cuối rồi kiểm tra bằng các ví dụ truy cập theo chỉ số.",
    ],
  },
  lists: {
    concept: [
      "A list is an ordered, mutable collection of items. It can hold repeated items and can grow or shrink. Indexing picks one item and slicing picks a range. Unlike a string, a list lets you replace an item in place. A list does not enforce dates, units, or consistent item types for you.",
      "Danh sách là tập hợp phần tử có thứ tự và có thể sửa đổi. Danh sách có thể chứa phần tử lặp và thay đổi độ dài. Chỉ số chọn một phần tử; phép cắt chọn một đoạn. Khác với chuỗi, danh sách cho phép thay ngay một phần tử. Python không tự kiểm tra ngày, đơn vị hay kiểu của mọi phần tử có đồng nhất không.",
    ],
    mechanism: [
      "Start at index zero; the stop index of a slice is excluded. Iterate directly when each item can be processed in sequence, or keep an index when position matters. Adding a new item changes the list. Assigning a second name to the same list does not copy it, so edits through either name can affect the same contents.",
      "Chỉ số bắt đầu từ 0; phép cắt không lấy vị trí kết thúc. Duyệt trực tiếp nếu chỉ cần xử lý từng phần tử theo thứ tự; dùng thêm chỉ số khi vị trí có ý nghĩa. Thêm phần tử làm đổi danh sách. Gán thêm một tên cho cùng danh sách không tạo bản sao, nên sửa qua tên nào cũng có thể làm đổi cùng một dữ liệu.",
    ],
    limits: [
      "Lists are a simple choice when order and duplicates carry information. Sorting a series can help to find extremes but can destroy chronological order. Summing the changes may give the same ending balance after sorting, while changing intermediate balances. When there are no items, do not assume there is a first item to read.",
      "Danh sách thuận tiện khi cần giữ thứ tự và phần tử lặp. Sắp xếp có thể giúp tìm số lớn nhất hoặc nhỏ nhất nhưng làm mất thứ tự thời gian. Cộng các khoản biến động có thể vẫn ra cùng số dư cuối sau khi sắp xếp, còn số dư từng bước có thể khác. Với danh sách rỗng, đừng giả định có phần tử đầu để đọc.",
    ],
    source: py4eRoot + "08-lists#a-list-is-a-sequence",
    reading: [
      "Python for Everybody, Chapter 8, A list is a sequence. Identify the number of items when one item is itself a list.",
      "Python for Everybody, Chương 8, mục Danh sách là một dãy (tiếng Anh). Đếm số phần tử ở cấp ngoài khi một phần tử bản thân là danh sách.",
    ],
  },
  files: {
    concept: [
      "A file stores data beyond a program run. A text file represents characters through an encoding such as UTF-8. CSV is a text format with records and fields, conventionally separated by commas. It does not automatically give each field a Python type or establish that a row is valid for the task.",
      "Tệp giúp lưu dữ liệu sau khi chương trình đã kết thúc. Tệp văn bản biểu diễn ký tự bằng bảng mã như UTF-8. CSV là định dạng văn bản gồm các bản ghi và trường dữ liệu, thường phân cách bằng dấu phẩy. CSV không tự quy định kiểu Python của mỗi trường hay bảo đảm dòng dữ liệu đáp ứng yêu cầu bài toán.",
    ],
    mechanism: [
      "Separate three steps: open the file with a declared mode and encoding, parse the structure into records and fields, then validate the resulting data against the task. A CSV parser respects quoting, so a comma inside a quoted description is not another field. A validly parsed amount cell is still text until conversion succeeds. Use a context manager to close the file after the block.",
      "Tách ba bước: mở tệp với chế độ và bảng mã đã nêu, đọc cấu trúc bản ghi và trường, rồi kiểm tra dữ liệu theo yêu cầu. Bộ đọc CSV nhận biết dấu nháy, nên dấu phẩy bên trong phần mô tả được đặt trong dấu nháy không tạo trường mới. Ô tiền đọc đúng cấu trúc vẫn là chuỗi cho đến khi chuyển kiểu thành công. Dùng cấu trúc with để tệp được đóng sau khi xong khối lệnh.",
    ],
    limits: [
      "CSV is readable and easy to exchange, but does not enforce required columns, unique IDs, or amounts in the correct unit. Reading in text mode and handling rows one at a time can suit large files, but comparing multiple rows may need stored state. Writing in mode w replaces existing contents; check the output path and use a different file for the report.",
      "CSV dễ đọc và dễ trao đổi, nhưng không bắt buộc đủ cột, mã không trùng hay số tiền đúng đơn vị. Đọc dạng văn bản và xử lý từng bản ghi có thể phù hợp với tệp lớn, nhưng muốn so nhiều dòng có thể phải lưu lại dữ liệu cần thiết. Mở ở chế độ w sẽ thay nội dung cũ; hãy kiểm tra đường dẫn và dùng tệp riêng cho báo cáo.",
    ],
    source: py4eRoot + "07-files#persistence",
    reading: [
      "Python for Everybody, Chapter 7, Persistence. Explain what data survives when a program exits and what must be saved explicitly.",
      "Python for Everybody, Chương 7, mục Lưu trữ lâu dài (tiếng Anh). Giải thích dữ liệu nào còn sau khi chương trình thoát và dữ liệu nào phải chủ động lưu.",
    ],
  },
  tkinter: {
    concept: [
      "A graphical program uses widgets such as input boxes, buttons and labels. An event is a user or system action. A callback is a function registered to respond to an event. Unlike a straight-line script, a typical GUI sets up the controls first, then waits for events rather than asking for all inputs in a fixed order.",
      "Chương trình có giao diện dùng các thành phần như ô nhập, nút và nhãn. Sự kiện là thao tác của người dùng hoặc hoạt động do hệ thống báo. Hàm xử lý sự kiện là hàm được đăng ký để chạy khi có sự kiện tương ứng. Khác với đoạn mã chạy lần lượt, chương trình giao diện thường tạo các thành phần trước rồi chờ thao tác, không buộc người dùng nhập mọi thứ theo một thứ tự cố định.",
    ],
    mechanism: [
      "The event loop receives an event and calls the registered handler. A handler reads the current entries, validates the data, calls a separate calculation and updates the display or reports an error. Pass the handler itself when configuring the button; calling it with parentheses during setup runs it immediately instead of waiting for the click.",
      "Vòng lặp sự kiện nhận thao tác rồi gọi hàm đã đăng ký. Hàm đọc các ô hiện tại, kiểm tra dữ liệu, gọi hàm tính riêng rồi cập nhật nội dung hiển thị hoặc báo lỗi. Khi cài nút, hãy truyền tên hàm xử lý; nếu thêm ngoặc để gọi ngay lúc tạo nút thì hàm chạy liền, không đợi bấm.",
    ],
    limits: [
      "A GUI makes a repeatable calculation easier to use but does not make the calculation correct. Keeping the calculation independent lets you test invalid inputs and boundary values without opening a window. Long-running work in a callback can keep the event loop from repainting or handling clicks. The full window example needs desktop Tkinter; the numerical function can be checked on its own.",
      "Giao diện giúp thao tác với phép tính lặp lại dễ hơn nhưng không làm công thức tự đúng. Tách hàm tính giúp thử đầu vào sai và giá trị sát ngưỡng mà không cần mở cửa sổ. Nếu hàm xử lý chạy quá lâu, vòng lặp sự kiện có thể chưa cập nhật được màn hình hoặc chưa nhận thêm thao tác bấm. Ví dụ mở cửa sổ cần Tkinter trên máy; có thể kiểm thử riêng hàm tính.",
    ],
    source: "https://tkdocs.com/tutorial/eventloop.html#blocking",
    reading: [
      "TkDocs, Event Loop, Blocking the event loop. Compare the execution timelines: what is the interface waiting for when a handler runs for too long?",
      "TkDocs, mục vòng lặp sự kiện bị chặn (tiếng Anh). So các dòng thời gian: giao diện đang chờ gì nếu hàm xử lý chạy quá lâu?",
    ],
  },
} satisfies Record<LedgerKey, PythonTheory>;

export function addPythonFoundation(
  key: LedgerKey,
  original: string,
  lang: Locale,
) {
  return addPythonTheory(pythonFoundations[key], original, lang);
}

export function addPythonTheory(
  theory: PythonTheory,
  original: string,
  lang: Locale,
) {
  return [
    readingSection(
      ["Definition and scope", "Định nghĩa và phạm vi"],
      theory.concept[lang],
      lang,
    ),
    readingSection(
      ["How it works", "Cơ chế hoạt động"],
      theory.mechanism[lang],
      lang,
    ),
    readingSection(
      [
        "When it helps and what to watch for",
        "Khi nào nên dùng và cần lưu ý gì",
      ],
      theory.limits[lang],
      lang,
    ),
    readingSection(
      ["Read before the example", "Đọc trước khi xem ví dụ"],
      "[Source](" + theory.source + "): " + theory.reading[lang],
      lang,
    ),
    original,
  ].join("\n\n");
}
