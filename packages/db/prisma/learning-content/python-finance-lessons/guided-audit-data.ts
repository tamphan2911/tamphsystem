import { p } from "../textbook-path/model";
import type { NotebookReading } from "./notebook-reading";

export const guidedDataReadings = {
  "strings-guided-trace": {
    title: p(
      "Read a transaction label without losing its ID",
      "Tách nhãn giao dịch mà không mất mã gốc",
    ),
    foundation: p(
      "A record can contain several fields even though Python reads it as one string. The separator identifies where to split. The transaction ID identifies a record, so preserve it as text even when it looks numeric. Convert only the fields used in arithmetic. In this example, the label has exactly three fields: ID, gross amount in cents, and a separate fee in cents. The amount credited is gross minus the fee. Strip spaces around each field before checking it.",
      "Python đọc nhãn thành một chuỗi, nhưng bên trong có thể có nhiều trường. Dấu phân cách cho biết cần tách ở đâu. Mã giao dịch dùng để nhận diện bản ghi, nên giữ dưới dạng chuỗi dù trông giống số. Chỉ đổi sang kiểu số những trường dùng để tính toán. Ví dụ này có đúng ba trường: mã giao dịch, số tiền trước khi trừ phí và tiền phí; hai khoản tiền đều tính bằng xu. Số tiền thực nhận bằng số tiền ban đầu trừ phí. Bỏ khoảng trắng ở hai đầu từng trường trước khi kiểm tra.",
    ),
    source: "https://www.py4e.com/html3/06-strings#string-methods",
    sourceTask: p(
      "Find why string methods return a new string. In the example, note which variable still points to the original label after stripping.",
      "Đọc vì sao phương thức của chuỗi trả về chuỗi mới. Trong ví dụ, chỉ ra biến nào vẫn giữ nhãn gốc sau khi bỏ khoảng trắng.",
    ),
    worked: {
      description: p(
        "In the first print, repr shows the ID as the string '0013'. The remaining fields become integers and produce 81 cents after the fee. In the second print, repr shows the spaces in the original string. The self-check below applies the same parsing to a different question: what the customer pays when the fee is added to the charge.",
        "Ở dòng in đầu tiên, `repr` cho thấy mã vẫn là chuỗi '0013'. Hai trường tiền được đổi sang số nguyên; trừ phí xong còn 81 xu. Dòng in thứ hai dùng `repr` để thấy khoảng trắng trong chuỗi gốc. Câu tự kiểm tra dùng cách tách trường tương tự nhưng hỏi tổng số tiền khách phải trả khi cộng thêm phí.",
      ),
      code: "raw = ' 0013 | 88 | 7 '\nfields = raw.split('|')\nkey, gross, fee = [field.strip() for field in fields]\nprint(repr(key), int(gross) - int(fee))\nprint(repr(raw))",
      result: "'0013' 81\n' 0013 | 88 | 7 '",
    },
    prompt: p(
      "Process ' 0042 | 110 | 0 ' and ' 0105 | 90 | 5 '. Print the exact ID and net amount for each. Reject a label with anything other than three fields, including ' 0042 | 110 | 0 | memo '. Assert that the first ID is still '0042' after parsing.",
      "Xử lý hai nhãn ' 0042 | 110 | 0 ' và ' 0105 | 90 | 5 '. In đúng mã gốc và số tiền thực nhận. Loại nhãn không có đúng ba trường, chẳng hạn ' 0042 | 110 | 0 | memo '. Dùng `assert` để kiểm tra sau khi tách, mã đầu tiên vẫn là '0042'.",
    ),
    starterCode:
      "labels = [' 0042 | 110 | 0 ', ' 0105 | 90 | 5 ', ' 0042 | 110 | 0 | memo ']\n# TODO",
    answer: {
      description: p(
        "The zero fee is a known value, so the first credit is 110. The second credit is 85. Checking the field count before unpacking prevents the extra-field record from taking the same path as valid data.",
        "Phí 0 là một giá trị đã biết, nên khoản đầu thực nhận đủ 110 xu. Khoản thứ hai còn 85 xu. Kiểm tra số trường trước khi gán giúp tách riêng nhãn thừa trường khỏi các nhãn hợp lệ.",
      ),
      code: "labels = [' 0042 | 110 | 0 ', ' 0105 | 90 | 5 ', ' 0042 | 110 | 0 | memo ']\nrecords = []\nfor label in labels:\n    fields = [part.strip() for part in label.split('|')]\n    if len(fields) != 3:\n        print('Invalid field count')\n        continue\n    key, gross, fee = fields\n    net = int(gross) - int(fee)\n    records.append((key, net))\n    print(key, net)\nassert records[0] == ('0042', 110)",
      result: "0042 110\n0105 85\nInvalid field count",
    },
  },
  "lists-guided-trace": {
    title: p(
      "Compare the running balance with the final balance",
      "Phân biệt số dư lũy kế với số dư cuối",
    ),
    foundation: p(
      "A list preserves the order of its items. In a series of signed cash movements, deposits are positive and withdrawals are negative, so add each movement as stored. The balance after every row is a path, not just a total. A deposit and a withdrawal commute in a sum, but reversing them can change the lowest balance reached. In this lesson the path includes the opening balance and then one balance per row; the opening value is not itself a movement. A zero movement adds a repeated balance rather than deleting a row.",
      "Danh sách giữ thứ tự các phần tử. Khi khoản nộp mang dấu dương và khoản rút mang dấu âm, cộng từng dòng tiền theo đúng dấu đã ghi. Dãy số dư sau từng dòng cho biết diễn biến, không chỉ kết quả cuối. Đổi thứ tự một khoản nộp và một khoản rút không làm đổi tổng, nhưng có thể làm đổi mức số dư thấp nhất. Trong bài này, dãy bắt đầu bằng số dư đầu kỳ rồi có thêm một số dư cho mỗi dòng tiền. Số dư đầu không phải giao dịch. Giao dịch bằng 0 tạo thêm một số dư trùng giá trị; không được bỏ dòng đó.",
    ),
    source: "https://www.py4e.com/html3/08-lists#traversing-a-list",
    sourceTask: p(
      "Find the example of visiting each list item in turn. Explain why recording a balance inside the loop produces more information than printing it once after the loop.",
      "Tìm ví dụ duyệt lần lượt từng phần tử. Giải thích vì sao lưu số dư ngay trong vòng lặp cho biết nhiều hơn việc chỉ in một lần sau vòng lặp.",
    ),
    worked: {
      description: p(
        "Both orders end at 33. When the withdrawal comes first, the balance briefly drops to 22 instead of staying at 33 or above. This matters if a minimum balance is enforced on every row.",
        "Cả hai thứ tự đều cho số dư cuối 33 đồng. Nếu rút trước, số dư có lúc giảm xuống 22 đồng thay vì luôn từ 33 trở lên. Khác biệt này quan trọng nếu từng giao dịch đều phải giữ số dư trên một mức nhất định.",
      ),
      code: "def path(opening, movements):\n    balance = opening\n    result = [opening]\n    for movement in movements:\n        balance += movement\n        result.append(balance)\n    return result\n\nfor flows in ([11, -14], [-14, 11]):\n    balances = path(36, flows)\n    print(balances, min(balances))",
      result: "[36, 47, 33] 33\n[36, 22, 33] 22",
    },
    prompt: p(
      "Write or reuse the function for an opening balance of 42 and two sequences: [-16, 0, 13] and [13, 0, -16]. Print the path and its minimum each time. Assert that both paths have four entries and end at the same value. Then check that [] yields a path containing only the opening balance.",
      "Viết hoặc dùng lại hàm với số dư đầu 42 đồng và hai dãy [-16, 0, 13] và [13, 0, -16]. Mỗi lần, in dãy số dư và giá trị nhỏ nhất. Dùng `assert` để xác nhận hai dãy đều có bốn phần tử và cùng kết thúc ở một số dư. Cuối cùng, thử danh sách []: dãy kết quả chỉ được chứa số dư đầu kỳ.",
    ),
    starterCode:
      "opening = 42\nfirst = [-16, 0, 13]\nsecond = [13, 0, -16]\n# TODO",
    answer: {
      description: p(
        "In each path the zero leaves two identical adjacent balances, which represent different points in the sequence. The minima differ (26 versus 39), even though both final balances are 39.",
        "Dòng tiền 0 làm hai số dư liền nhau có cùng giá trị, nhưng đó là hai thời điểm khác nhau. Mức thấp nhất lần lượt là 26 và 39 đồng, dù số dư cuối đều bằng 39.",
      ),
      code: "def path(opening, movements):\n    result = [opening]\n    for movement in movements:\n        result.append(result[-1] + movement)\n    return result\n\nfirst = path(42, [-16, 0, 13])\nsecond = path(42, [13, 0, -16])\nassert len(first) == len(second) == 4\nassert first[-1] == second[-1]\nprint(first, min(first))\nprint(second, min(second))\nassert path(42, []) == [42]",
      result: "[42, 26, 26, 39] 26\n[42, 55, 55, 39] 39",
    },
  },
  "tkinter-guided-trace": {
    title: p(
      "Test a savings calculation before wiring a button",
      "Kiểm thử phép tính tiết kiệm trước khi nối nút bấm",
    ),
    foundation: p(
      "Keep three jobs separate: reading text from the input fields, calculating a result, and showing that result or an error. The calculation below takes three numbers and knows nothing about widgets. The callback can convert the text and call it, then send a message to the display. Here the rule is a fixed monthly deposit with no interest, so zero months leaves the opening balance unchanged. This example is not the capstone's annual compound-interest model.",
      "Tách ba việc: đọc chuỗi từ ô nhập, tính kết quả, rồi hiển thị kết quả hoặc thông báo lỗi. Hàm tính dưới đây nhận ba số và không cần biết đến giao diện. Hàm xử lý nút bấm có thể đổi chuỗi sang số, gọi hàm tính rồi gửi thông báo cho nhãn. Ở đây chỉ nộp một khoản cố định mỗi tháng, không tính lãi; nếu số tháng bằng 0 thì số dư không đổi. Bài này không dùng mô hình lãi kép theo năm của đồ án.",
    ),
    source: "https://docs.python.org/3.12/library/tkinter.html#architecture",
    sourceTask: p(
      "Read what happens when Tk receives an event. Identify why the calculation can be tested without waiting for an event or opening a window.",
      "Đọc phần giải thích Tk xử lý sự kiện. Chỉ ra vì sao có thể kiểm thử hàm tính mà không cần đợi bấm nút hay mở cửa sổ.",
    ),
    worked: {
      description: p(
        "Treat the values from the three fields as strings. Convert them before calling forecast. The second call has zero months, so the only money left is the starting balance of 108.",
        "Coi giá trị từ ba ô nhập là chuỗi rồi đổi sang số trước khi gọi `forecast`. Lần thứ hai có số tháng bằng 0, nên kết quả chỉ còn số dư ban đầu là 108.",
      ),
      code: "def forecast(start, deposit, months):\n    return start + deposit * months\n\nfor fields in [('108', '11', '2'), ('108', '11', '0')]:\n    values = [int(field) for field in fields]\n    print(forecast(*values))",
      result: "130\n108",
    },
    prompt: p(
      "Write a function that accepts three strings and returns a message. Return 'Invalid input' for a non-integer field and 'Use nonnegative numbers' for a negative integer. Otherwise return 'Balance: ' plus the computed value. Run it for 508, 22, 4; then replace the months field in three separate calls with '4.5', '-1' and '0'. No GUI is needed.",
      "Viết hàm nhận ba chuỗi và trả về thông báo. Nếu có ô không đổi được sang số nguyên, trả về 'Invalid input'; nếu có số nguyên âm, trả về 'Use nonnegative numbers'. Nếu hợp lệ, trả về 'Balance: ' kèm số dư. Thử với '508', '22', '4', rồi gọi thêm ba lần, mỗi lần chỉ thay ô số tháng bằng '4.5', '-1' hoặc '0'. Không cần mở giao diện.",
    ),
    starterCode:
      "cases = [('508', '22', months) for months in ('4', '4.5', '-1', '0')]\n# TODO",
    answer: {
      description: p(
        "The two errors are distinct: '4.5' fails while converting text to an integer; '-1' converts but then fails the business rule. The fourth call succeeds after the previous errors and returns the opening balance.",
        "Hai lỗi xảy ra ở hai bước khác nhau: '4.5' lỗi khi đổi chuỗi sang số nguyên; '-1' đổi được nhưng vi phạm quy tắc không âm. Lần thứ tư chạy được sau hai lần báo lỗi và trả lại số dư ban đầu.",
      ),
      code: "def forecast(start, deposit, months):\n    return start + deposit * months\n\ndef message(fields):\n    try:\n        values = [int(field) for field in fields]\n    except ValueError:\n        return 'Invalid input'\n    if min(values) < 0:\n        return 'Use nonnegative numbers'\n    return f'Balance: {forecast(*values)}'\n\nfor months in ('4', '4.5', '-1', '0'):\n    result = message(('508', '22', months))\n    print(result)\nassert message(('508', '22', '0')) == 'Balance: 508'",
      result:
        "Balance: 596\nInvalid input\nUse nonnegative numbers\nBalance: 508",
    },
  },
} satisfies Record<string, NotebookReading>;
