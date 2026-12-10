import { py4eRoot } from "./remaster-cases";
import type { PythonTheory } from "./theory-foundations";

const tutorial = "https://docs.python.org/3.12/tutorial/";

export const pythonApplicationTheory = {
  "setup-debug-first-program": {
    concept: [
      "A syntax error prevents Python from understanding the code. An exception is an error detected while executing otherwise valid code. A logic error is an incorrect result from code that can run successfully. These diagnoses require different evidence; an empty console does not by itself name the cause.",
      "Lỗi cú pháp khiến Python không đọc được cấu trúc mã. Ngoại lệ là lỗi được phát hiện khi chạy mã đúng cú pháp. Lỗi logic là chương trình chạy được nhưng cho kết quả sai. Mỗi loại cần cách kiểm tra khác nhau; không thể nhìn khung kết quả trống rồi kết luận ngay vì sao.",
    ],
    mechanism: [
      "For an exception, read the final line of the traceback for the type and message, then look up the relevant line in your own code. NameError means Python could not find the name it was asked to use; check both spelling and the order of assignments. For a logic error, trace key inputs and intermediate values against a small expected result.",
      "Khi có ngoại lệ, đọc dòng cuối bản báo lỗi để biết loại lỗi và thông báo, rồi tìm dòng có liên quan trong mã của mình. NameError nghĩa là Python không tìm thấy tên đang được dùng; kiểm tra cả chính tả lẫn thứ tự gán. Với lỗi logic, theo dõi các đầu vào và giá trị trung gian rồi so với kết quả đã tính trước ở một ví dụ nhỏ.",
    ],
    limits: [
      "Correcting one error lets you run the next check; it does not prove the program now follows the intended rule. For example, a test that adds zero cannot distinguish addition from subtraction. Include a value for which the two operations should give different results.",
      "Sửa xong một lỗi chỉ giúp chạy bước kiểm tra tiếp theo, chưa chứng minh chương trình đã làm đúng yêu cầu. Chẳng hạn, thử cộng 0 không phân biệt được cộng với trừ. Cần thử thêm giá trị mà hai phép tính phải cho kết quả khác nhau.",
    ],
    source: tutorial + "errors.html#exceptions",
    reading: [
      "Python tutorial, Exceptions. Find the NameError example and identify the unresolved name.",
      "Hướng dẫn Python, mục Ngoại lệ (tiếng Anh). Tìm ví dụ NameError và chỉ ra tên Python không tìm được.",
    ],
  },
  "numbers-operators-and-units": {
    concept: [
      "Operator precedence decides how an expression groups operations when parentheses do not already specify the grouping. It does not convert units. A percent is a quantity per hundred; a decimal rate is the ratio used in multiplication.",
      "Thứ tự ưu tiên toán tử quyết định các phép toán được nhóm thế nào khi không có ngoặc chỉ rõ. Quy tắc đó không tự đổi đơn vị. Một phần trăm là một phần trên một trăm; khi nhân để tính tiền, dùng tỷ lệ ở dạng thập phân.",
    ],
    mechanism: [
      "In the expressions used here, powers bind before multiplication or division, which bind before addition or subtraction. Parentheses make the intended grouping explicit. For example, 2 + 3 * 4 is 14, while (2 + 3) * 4 is 20. For nonnegative integer quantities, // gives the whole quotient and % gives the remainder. Ordinary / does not discard a fractional part.",
      "Trong các biểu thức của bài, tính lũy thừa trước, rồi nhân hoặc chia, sau đó mới cộng hoặc trừ. Dùng ngoặc để ghi rõ nhóm phép tính mong muốn. Ví dụ, 2 + 3 * 4 bằng 14, còn (2 + 3) * 4 bằng 20. Với số nguyên không âm, // cho thương nguyên và % cho số dư. Phép / thông thường không bỏ phần lẻ.",
    ],
    limits: [
      "A correct expression with inputs in the wrong units still produces the wrong answer. Label percentages separately from decimal ratios. Integer floor division is not rounding to nearest; if the quantities can be negative, its rounding direction must be considered explicitly.",
      "Biểu thức đúng nhưng đầu vào sai đơn vị vẫn cho số sai. Ghi rõ tỷ lệ đang ở đơn vị phần trăm hay dạng thập phân. Chia lấy phần nguyên theo hướng xuống không phải làm tròn đến số gần nhất; nếu đầu vào có thể âm, cần xem rõ phép chia làm tròn về phía nào.",
    ],
    source: py4eRoot + "02-variables#modulus-operator",
    reading: [
      "Python for Everybody, Chapter 2, Modulus operator. Explain why a zero remainder tells you something different from the quotient.",
      "Python for Everybody, Chương 2, mục Phép chia lấy dư (tiếng Anh). Giải thích vì sao số dư bằng 0 cho biết điều khác với thương.",
    ],
  },
  "control-compound-nested-rules": {
    concept: [
      "A compound Boolean test combines smaller tests. For Boolean inputs, and requires both to be true, or requires at least one to be true, and not reverses a truth value. A nested branch asks a new question only after execution reaches that part of the program.",
      "Điều kiện ghép kết hợp nhiều phép kiểm tra nhỏ. Với hai giá trị đúng hoặc sai, and yêu cầu cả hai đúng, or yêu cầu ít nhất một giá trị đúng, còn not đảo đúng thành sai và ngược lại. Nhánh lồng nhau chỉ đặt câu hỏi tiếp khi chương trình đã đi đến khối tương ứng.",
    ],
    mechanism: [
      "Python evaluates and and or from left to right and can stop once the result is known. For instance, if x is zero, x != 0 and 12 / x > 2 does not evaluate the division. A named Boolean is useful for a single combined rule; a nested branch is useful when the next check applies only to a subset.",
      "Python xét and và or từ trái sang phải và có thể dừng khi đã biết kết quả. Chẳng hạn, nếu x bằng 0 thì x != 0 and 12 / x > 2 không thực hiện phép chia. Đặt tên cho biểu thức Boolean giúp diễn đạt một điều kiện chung; dùng nhánh lồng khi phép kiểm tra sau chỉ áp dụng cho một nhóm đã được chọn.",
    ],
    limits: [
      "A later test might never run, so do not hide a required action, such as recording a result, inside it. Use parentheses to make mixed conditions clear. Test both the exact boundary and one case just outside it.",
      "Phép kiểm tra phía sau có thể không chạy. Đừng đặt thao tác bắt buộc, như ghi kết quả, bên trong phép đó. Dùng ngoặc để làm rõ nhóm điều kiện khi kết hợp nhiều toán tử. Thử đúng giá trị tại ngưỡng và thêm một ca ngay ngoài ngưỡng.",
    ],
    source: py4eRoot + "03-conditional#logical-operators",
    reading: [
      "Python for Everybody, Chapter 3, Logical operators. Compare an and test with a not test, then state what each requires.",
      "Python for Everybody, Chương 3, mục Toán tử logic (tiếng Anh). So ví dụ dùng and với ví dụ dùng not và nói mỗi phép kiểm tra yêu cầu gì.",
    ],
  },
  "control-while-target": {
    concept: [
      "A while loop repeats a block as long as its condition is true. Unlike a for loop over a list, the stopping point may depend on a value produced by the loop itself. The initial state, the condition and the update together determine how many times the body runs.",
      "Vòng while lặp lại một khối lệnh chừng nào điều kiện còn đúng. Khác với for duyệt một danh sách, lúc dừng có thể phụ thuộc vào giá trị do chính vòng lặp tính ra. Trạng thái ban đầu, điều kiện và bước cập nhật quyết định thân vòng chạy bao nhiêu lần.",
    ],
    mechanism: [
      "Check the condition before each iteration. If it is already false, the body runs zero times. If it is true, run the block, update the relevant state, and test again. For a rule that adds 3 while a value is below 7, starting at 2 gives 5 then 8. The first state where the test is false is 8, not necessarily exactly 7.",
      "Kiểm tra điều kiện trước mỗi lượt. Nếu điều kiện đã sai ngay từ đầu, thân vòng không chạy lần nào. Nếu đúng, chạy khối lệnh, cập nhật trạng thái liên quan rồi kiểm tra lại. Với quy tắc cộng 3 khi giá trị còn dưới 7, bắt đầu từ 2 sẽ lần lượt được 5 rồi 8. Lần đầu điều kiện sai là ở 8, không nhất thiết phải đúng bằng 7.",
    ],
    limits: [
      "Use while when the stopping rule is clearer than a fixed count. Verify that each relevant path can reach the stop condition. A zero update may prevent progress. Reject invalid inputs or handle a justified limit explicitly rather than assuming more iterations always help.",
      "Dùng while khi điều kiện dừng diễn đạt bài toán rõ hơn số lượt cố định. Kiểm tra mọi nhánh liên quan có thể tiến tới lúc dừng. Nếu mỗi lượt cộng 0, trạng thái có thể đứng yên. Hãy từ chối đầu vào không hợp lệ hoặc xử lý giới hạn có lý do rõ ràng, thay vì nghĩ lặp thêm sẽ tự giải quyết được.",
    ],
    source: py4eRoot + "05-iterations#the-while-statement",
    reading: [
      "Python for Everybody, Chapter 5, The while statement. Locate the repeated test and the line that changes the tested value.",
      "Python for Everybody, Chương 5, mục Câu lệnh while (tiếng Anh). Chỉ ra điều kiện được kiểm tra lại và dòng làm thay đổi giá trị đang xét.",
    ],
  },
  "control-loop-control": {
    concept: [
      "Loop control changes which part of a loop runs next. continue skips the rest of the current iteration. break ends the innermost loop immediately. A loop else records normal completion without a break, not whether any particular if condition was false.",
      "Lệnh điều khiển vòng lặp thay đổi phần mã chạy tiếp theo. continue bỏ qua phần còn lại của lượt hiện tại. break thoát ngay vòng lặp trong cùng. Khối else của vòng lặp chạy khi vòng kết thúc mà không gặp break; nó không phải nhánh ứng với một điều kiện if sai.",
    ],
    mechanism: [
      "For a first-match search, skip an unusable item, process the first usable match and then break. When there is no break, a for loop can finish after the last item or without ever entering its body. Both paths reach its else block. An early return or an uncaught exception does not reach that block.",
      "Khi tìm phần tử phù hợp đầu tiên, bỏ qua phần tử không dùng được, xử lý phần tử đầu tiên thỏa điều kiện rồi thoát bằng break. Nếu không có break, vòng for có thể chạy hết danh sách hoặc chưa vào thân vòng lần nào. Cả hai đường đều đến khối else. Nếu hàm đã return sớm hoặc có ngoại lệ không được xử lý, chương trình không chạy khối đó.",
    ],
    limits: [
      "Stopping at the first match is efficient when only one result is needed, but it does not count all matches. In a while loop, a continue placed before the required state update can prevent termination. Test the empty, first-match, and no-match paths separately.",
      "Dừng ở ca đầu tiên giúp bớt việc khi chỉ cần một kết quả, nhưng không đếm được mọi ca phù hợp. Trong while, nếu continue bỏ qua bước cập nhật cần thiết thì vòng có thể không dừng. Thử riêng dữ liệu rỗng, khớp ngay phần tử đầu và không có phần tử nào khớp.",
    ],
    source: tutorial + "controlflow.html#else-clauses-on-loops",
    reading: [
      "Python tutorial, else clauses on loops. In its search example, distinguish finishing a search from stopping it early.",
      "Hướng dẫn Python, mục else trong vòng lặp (tiếng Anh). Trong ví dụ tìm kiếm, phân biệt duyệt hết với thoát sớm.",
    ],
  },
  "functions-lambda-and-recursion": {
    concept: [
      "A lambda expression creates a function whose body is one expression. Recursion is a different idea: a function solves a problem by calling itself on a smaller instance of the same problem. A recursive function can use def; recursion does not require lambda.",
      "Biểu thức lambda tạo một hàm có thân là một biểu thức duy nhất. Đệ quy là ý khác: hàm tự gọi chính nó để giải một trường hợp nhỏ hơn của cùng bài toán. Hàm đệ quy có thể viết bằng def, không cần lambda.",
    ],
    mechanism: [
      "A sort key returns the value used to compare each item. A compact lambda can make that mapping clear. In recursion, the base case returns directly without another call. Every recursive path must move toward a base case. Calls wait for each smaller result before returning; reducing a count from 3 to 0 is the calling phase, not the final arithmetic.",
      "Hàm khóa sắp xếp trả về giá trị dùng để so các phần tử. Lambda ngắn có thể diễn đạt rõ cách lấy giá trị đó. Với đệ quy, trường hợp cơ sở trả kết quả ngay, không gọi tiếp. Mỗi đường gọi đệ quy phải tiến về một trường hợp cơ sở. Lần gọi bên ngoài đợi kết quả của lần gọi nhỏ hơn rồi mới trả; đếm từ 3 xuống 0 là lúc gọi vào, chưa phải kết quả các lần trả ra.",
    ],
    limits: [
      "Use def when a descriptive name, explanation or more statements would help. Use recursion when it mirrors the structure of the problem; for a simple repeated payment, multiplication or iteration is usually simpler. Invalid input can miss the base case, and a large number of nested calls can exceed Python's recursion limit.",
      "Dùng def nếu cần tên rõ nghĩa, lời giải thích hoặc nhiều câu lệnh. Dùng đệ quy khi bài toán có cấu trúc phù hợp; với khoản trả lặp đều, phép nhân hay vòng lặp thường đơn giản hơn. Đầu vào sai có thể không tới được trường hợp cơ sở, và gọi lồng quá nhiều lần có thể vượt giới hạn đệ quy của Python.",
    ],
    source: tutorial + "controlflow.html#lambda-expressions",
    reading: [
      "Python tutorial, Lambda Expressions. In the sorting example, identify the input to the key function and the value it returns.",
      "Hướng dẫn Python, mục Biểu thức lambda (tiếng Anh). Trong ví dụ sắp xếp, chỉ ra đầu vào và giá trị trả về của hàm khóa.",
    ],
  },
  "lists-slicing-and-sorting": {
    concept: [
      "A slice takes positions from a sequence; it does not rank values. Sorting creates an order based on the values themselves or on a specified key. A chronological series and a ranked series can contain exactly the same values and support different conclusions.",
      "Phép cắt lấy phần tử theo vị trí, không xếp hạng theo giá trị. Sắp xếp tạo thứ tự dựa vào giá trị hoặc khóa đã chọn. Dãy theo thời gian và dãy xếp hạng có thể chứa đúng cùng các số nhưng trả lời hai câu hỏi khác nhau.",
    ],
    mechanism: [
      "For a forward slice, the start position is included and the stop position is excluded. Python permits an omitted bound or a negative index counted from the end. For a list, sorted(values) returns a new list; values.sort() changes the list in place and returns None. If the elements themselves are mutable, a list slice does not recursively copy them.",
      "Khi cắt xuôi, lấy vị trí bắt đầu nhưng không lấy vị trí dừng. Có thể bỏ trống một mốc hoặc dùng chỉ số âm đếm từ cuối. Với danh sách, sorted(values) trả về danh sách mới; values.sort() sửa ngay danh sách cũ và trả về None. Nếu từng phần tử cũng sửa được, phép cắt không tạo bản sao riêng của các phần tử bên trong.",
    ],
    limits: [
      "Keep the original order when the question depends on time. Sorting can reveal the largest transactions but cannot locate the lowest chronological balance. Make the comparison goal explicit before choosing the operation.",
      "Giữ nguyên thứ tự nếu câu hỏi phụ thuộc thời gian. Sắp xếp có thể tìm khoản lớn nhất nhưng không xác định được số dư thấp nhất theo trình tự giao dịch. Nói rõ mục đích so sánh trước khi chọn thao tác.",
    ],
    source: py4eRoot + "08-lists#list-slices",
    reading: [
      "Python for Everybody, Chapter 8, List slices. Trace one slice and mark which end is excluded.",
      "Python for Everybody, Chương 8, mục Cắt danh sách (tiếng Anh). Theo dõi một phép cắt và đánh dấu đầu mút không được lấy.",
    ],
  },
  "files-csv-schema": {
    concept: [
      "A schema specifies the columns and the constraints each record must satisfy. A CSV reader interprets the file structure; a validator checks the schema and business rules. A quoted description with a comma can be structurally valid even when a required amount elsewhere on the row is missing.",
      "Lược đồ dữ liệu quy định các cột và điều kiện mỗi bản ghi phải thỏa. Bộ đọc CSV xác định cấu trúc tệp; bước kiểm tra xác nhận dòng có đúng lược đồ và yêu cầu nghiệp vụ không. Một mô tả có dấu phẩy nằm trong dấu nháy vẫn đúng cấu trúc, dù ô tiền bắt buộc ở chỗ khác trên dòng bị bỏ trống.",
    ],
    mechanism: [
      "A DictReader maps fields to column names. Check the header before relying on that mapping, including required and duplicate names. Then distinguish structural issues, such as too few columns, from conversion or rule failures, such as a nonnumeric or disallowed amount. Keep counts or reasons for rejected rows rather than silently replacing them with zero.",
      "DictReader ghép các trường với tên cột. Trước khi dùng cách ghép đó, kiểm tra hàng tiêu đề có đủ tên bắt buộc và có tên nào trùng không. Sau đó tách lỗi cấu trúc như thiếu cột khỏi lỗi chuyển kiểu hoặc sai quy tắc như số tiền không đọc được hay không được phép. Đếm hoặc ghi lý do loại dòng, không tự thay bằng 0.",
    ],
    limits: [
      "Reading by name is less sensitive to column reordering than relying on an index. It does not resolve duplicate columns, confirm currency units, or decide whether to reject a row or stop the import. Set that policy before totaling data.",
      "Đọc theo tên ít phụ thuộc thứ tự cột hơn lấy theo vị trí. Cách này không tự xử lý cột trùng, xác nhận đơn vị tiền hay quyết định bỏ dòng hoặc dừng nhập cả tệp. Chốt cách xử lý trước khi cộng tổng.",
    ],
    source: "https://docs.python.org/3.12/library/csv.html#csv.reader",
    reading: [
      "Python csv reference, reader. Check the type of the fields returned with the default settings. Which conversion is still your responsibility?",
      "Tài liệu thư viện csv, mục reader (tiếng Anh). Xem kiểu của các trường ở thiết lập mặc định. Phần chuyển kiểu nào vẫn phải tự làm?",
    ],
  },
  "tkinter-callback-and-validation": {
    concept: [
      "Conversion turns text into a value. Validation decides whether that value is permitted for the task. Exception handling is the program's response when a specific operation fails. Successfully converting a value does not guarantee it is finite or within the intended range.",
      "Chuyển kiểu biến văn bản thành một giá trị. Kiểm tra hợp lệ xác định giá trị đó có được dùng cho bài toán không. Xử lý ngoại lệ là cách chương trình phản ứng khi một thao tác cụ thể thất bại. Chuyển kiểu thành công chưa bảo đảm giá trị hữu hạn hay nằm trong phạm vi cho phép.",
    ],
    mechanism: [
      "Keep the operation that might fail inside try. Catch the expected exception by type and provide a useful response. If conversion succeeds, check finiteness and range before calculation; then format only the result to display. The callback passes the text to the calculation function and shows its response rather than implementing another copy of the rules.",
      "Đặt thao tác có thể thất bại trong try. Bắt đúng loại ngoại lệ dự kiến và trả thông báo có ích. Nếu chuyển kiểu thành công, kiểm tra giá trị hữu hạn và đúng phạm vi trước khi tính; sau đó mới định dạng kết quả để hiển thị. Hàm xử lý nút truyền văn bản cho hàm tính và hiện phản hồi, không chép lại quy tắc ở một chỗ khác.",
    ],
    limits: [
      "Catching every error indiscriminately can hide programming defects. Returning a friendly message is appropriate at this input boundary, but an invalid rate is not zero. Test blank input, text, a nonfinite number and the smallest valid input without a window; test the real interface separately.",
      "Bắt mọi lỗi không phân biệt có thể che lỗi lập trình. Ở chỗ nhận dữ liệu, trả thông báo dễ hiểu là phù hợp, nhưng không được biến lãi suất không hợp lệ thành 0. Thử ô trống, chữ, giá trị không hữu hạn và mức hợp lệ nhỏ nhất mà không cần mở cửa sổ; kiểm tra giao diện thật riêng.",
    ],
    source: tutorial + "errors.html#handling-exceptions",
    reading: [
      "Python tutorial, Handling Exceptions. In the input example, identify what can raise ValueError and what the handler does next.",
      "Hướng dẫn Python, mục Xử lý ngoại lệ (tiếng Anh). Trong ví dụ nhập dữ liệu, chỉ ra thao tác có thể gây ValueError và bước xử lý tiếp theo.",
    ],
  },
} satisfies Record<string, PythonTheory>;
