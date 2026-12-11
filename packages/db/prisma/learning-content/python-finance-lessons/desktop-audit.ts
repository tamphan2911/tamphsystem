import { p } from "../textbook-path/model";
import { notebookReadingBody, type NotebookReading } from "./notebook-reading";
import { materials } from "./shared";

const python = "https://docs.python.org/3.12/";
export const layoutDemo =
  "/course-materials/practice/introduction-to-python-in-finance/tkinter-layout-demo.py";

const eventModel = `def build_button(command):
    return command

def show_result():
    print("Result updated")`;

const callback = `from decimal import Decimal, InvalidOperation

def balance_message(principal_text, rate_text):
    try:
        principal = Decimal(principal_text.strip())
        rate = Decimal(rate_text.strip())
    except InvalidOperation:
        return "Enter numeric values."
    if not principal.is_finite() or not rate.is_finite():
        return "Enter finite values."
    if principal < 0 or rate < 0:
        return "Enter nonnegative values."
    balance = principal * (1 + rate / 100)
    return f"Ending balance: {balance:,.2f}"

def update_result(read_fields, show_message):
    message = balance_message(*read_fields())
    show_message(message)`;

const integerProjection = `def solve(data):
    try:
        opening, monthly, months = map(int, data)
    except ValueError:
        return "invalid"
    if min(opening, monthly, months) < 0:
        return "invalid"
    return opening + monthly * months`;

export const desktopReadings = {
  "tkinter-desktop-and-events": {
    title: p(
      "Register a callback and let the window wait",
      "Đăng ký hàm xử lý và chờ thao tác trên cửa sổ",
    ),
    foundation: p(
      "A graphical interface uses widgets such as labels, buttons, and text fields. An event is an action the window receives, such as a click. A callback is the function it calls in response. Set up the widgets before mainloop, then let Tk handle events. Calling the function while building the button runs it too early; registering the function itself lets Tk call it later. A long-running callback can delay repainting and new input.",
      "Giao diện đồ họa dùng các thành phần như nhãn, nút và ô nhập. Sự kiện là thao tác cửa sổ nhận được, chẳng hạn một lần bấm. Hàm xử lý là hàm được gọi để phản hồi. Tạo các thành phần trước khi chạy `mainloop`, rồi để Tk nhận và xử lý sự kiện. Nếu gọi hàm ngay lúc tạo nút, nó chạy quá sớm; truyền chính hàm để Tk gọi sau. Hàm xử lý chạy lâu có thể làm cửa sổ chậm cập nhật và chậm nhận thao tác mới.",
    ),
    source: "https://tkdocs.com/tutorial/eventloop.html#blocking",
    sourceTask: p(
      "Look at the event-loop timeline and identify which event is waiting while a handler is busy. On your computer, run `python -m tkinter` to confirm a Tk demo window opens.",
      "Xem dòng thời gian của vòng lặp sự kiện và chỉ ra thao tác nào phải chờ khi hàm xử lý còn bận. Trên máy, chạy `python -m tkinter` để kiểm tra cửa sổ minh họa có mở được không.",
    ),
    worked: {
      description: p(
        "The little Python simulation models registration without importing Tkinter. Printing Ready simulates a window that has finished setup; calling the saved handler simulates a click. The actual window needs desktop Python and Tkinter, not the Learn editor.",
        "Mô phỏng Python nhỏ dưới đây chỉ minh họa đăng ký hàm, không nhập Tkinter. In Ready giống thời điểm cửa sổ đã tạo xong; gọi hàm đã lưu giống một lần bấm. Muốn mở cửa sổ thật, dùng Python có Tkinter trên máy, không dùng trình chạy của Learn.",
      ),
      code:
        eventModel +
        '\n\nclick = build_button(show_result)\nprint("Ready")\nclick()',
      result: "Ready\nResult updated",
    },
    prompt: p(
      "Run the simulation, add a second call after Ready, and check that each click triggers one update. Then try build_button(show_result()) without calling its return value. Explain why an update printed during setup would be wrong for a real button.",
      "Chạy mô phỏng, thêm lần gọi thứ hai sau Ready, rồi kiểm tra mỗi lần bấm tạo đúng một cập nhật. Sau đó thử `build_button(show_result())` mà không gọi giá trị trả về. Giải thích vì sao in kết quả lúc tạo nút là sai thời điểm.",
    ),
    starterCode:
      "click = build_button(show_result)\n# TODO: print Ready and simulate two clicks",
    answer: {
      description: p(
        "In the first run, Ready comes before two updates. In the second, calling show_result with parentheses prints immediately and supplies None to the registration step. A button would no longer have the intended function.",
        "Lần đầu, Ready xuất hiện trước hai dòng cập nhật. Lần sau, thêm ngoặc khiến `show_result` in ngay và truyền `None` vào bước đăng ký. Nút không còn nhận được hàm cần gọi.",
      ),
      code:
        eventModel +
        '\n\nclick = build_button(show_result)\nprint("Ready")\nclick()\nclick()\nprint("Registering incorrectly")\nwrong = build_button(show_result())\nprint(wrong is None)',
      result:
        "Ready\nResult updated\nResult updated\nRegistering incorrectly\nResult updated\nTrue",
    },
  },
  "tkinter-layout-controls": {
    title: p(
      "Place fields and connect a visible status",
      "Bố trí ô nhập và nhãn phản hồi",
    ),
    foundation: p(
      "An Entry receives text; a Label describes a field or shows feedback. grid positions each widget inside its parent. Create an Entry, keep its variable, then call grid separately: grid does not return the widget. A StringVar can keep the displayed message in sync with the handler. The layout demo only echoes inputs; it does not calculate interest.",
      "`Entry` nhận văn bản, còn `Label` mô tả ô nhập hoặc hiện phản hồi. `grid` đặt từng thành phần vào hàng và cột trong vùng chứa. Tạo `Entry`, giữ biến trỏ đến nó rồi gọi `grid` ở dòng riêng vì `grid` không trả về ô nhập. `StringVar` giúp nhãn hiển thị thông báo mới sau khi gọi hàm xử lý. Bản minh họa bố cục chỉ hiện lại dữ liệu đã nhập, chưa tính lãi.",
    ),
    source: "https://tkdocs.com/tutorial/grid.html",
    sourceTask: p(
      "Find the roles of row, column, and sticky. In the demo identify which column stretches when the window widens.",
      "Tìm tác dụng của hàng, cột và `sticky`. Trong bản minh họa, xác định cột nào giãn ra khi cửa sổ rộng hơn.",
    ),
    worked: {
      description: p(
        `Download the [Tkinter layout demo](${layoutDemo}) and run \`python tkinter-layout-demo.py\` locally. Type 1000 and 5. Show input displays the current strings, not a calculated balance. This notebook uses a small text-only example of the same message so it does not open a window.`,
        `Tải [mã minh họa bố cục Tkinter](${layoutDemo}) rồi chạy \`python tkinter-layout-demo.py\` trên máy. Nhập 1000 và 5. Nút Show input hiện lại hai chuỗi đang nhập, không tính số dư. Notebook dùng ví dụ văn bản cho cùng thông báo nên không mở cửa sổ.`,
      ),
      code: 'principal_text, rate_text = "1000", "5"\nprint(f"Principal: {principal_text} | Rate: {rate_text}%")',
      result: "Principal: 1000 | Rate: 5%",
    },
    illustration: p(
      `![Layout sketch with two inputs, a button and a result below.](${materials}/calculator-layout.svg)`,
      `![Phác thảo hai ô nhập, nút bấm và nhãn kết quả bên dưới.](${materials}/calculator-layout.svg)`,
    ),
    prompt: p(
      "Change the sample inputs to 250 and 0. Run the text-only code, then try those values in the desktop demo. Change only the result label's grid row in the .py file and rerun. Which change affects the message, and which only affects its position?",
      "Đổi dữ liệu mẫu thành 250 và 0. Chạy mã văn bản rồi thử hai giá trị đó trong cửa sổ thật. Trong tệp .py, chỉ đổi hàng `grid` của nhãn kết quả rồi chạy lại. Thay đổi nào làm khác thông báo, thay đổi nào chỉ đổi vị trí?",
    ),
    starterCode:
      'principal_text, rate_text = "250", "0"\n# TODO: format the display text',
    answer: {
      description: p(
        "Changing the field values changes the result text. To move the desktop result, change the final Label grid call from row=3 to row=4 and keep its StringVar. The same message should display below the button. Resizing should widen the entry column, not change the values.",
        "Đổi giá trị ở các ô làm đổi nội dung. Để chuyển vị trí nhãn trên cửa sổ, sửa `row=3` thành `row=4` ở lệnh `grid` cuối và giữ nguyên `StringVar`. Thông báo vẫn giống cũ và nằm dưới nút. Kéo rộng cửa sổ làm cột ô nhập giãn ra, không đổi dữ liệu.",
      ),
      code: 'principal_text, rate_text = "250", "0"\nmessage = f"Principal: {principal_text} | Rate: {rate_text}%"\nprint(message)',
      result: "Principal: 250 | Rate: 0%",
    },
  },
  "tkinter-callback-and-validation": {
    title: p(
      "Validate a click without opening a window",
      "Kiểm thử một lần bấm nút mà không mở cửa sổ",
    ),
    foundation: p(
      "Conversion interprets the entry text; validation checks whether the value fits the task. Decimal can parse NaN, so successful conversion does not guarantee a finite number. Test finiteness before range or arithmetic. Keep the calculation independent of widgets and let the handler read, calculate, and replace one display message per click.",
      "Chuyển kiểu là đọc chuỗi thành giá trị; kiểm tra hợp lệ là xét xem giá trị có phù hợp bài toán không. `Decimal` đọc được NaN, nên chuyển kiểu thành công chưa chắc cho số hữu hạn. Hãy kiểm tra tính hữu hạn trước khi so phạm vi hoặc tính toán. Tách hàm tính khỏi giao diện; mỗi lần bấm, hàm xử lý chỉ đọc dữ liệu, tính rồi thay một thông báo.",
    ),
    source: python + "tutorial/errors.html#handling-exceptions",
    sourceTask: p(
      "Identify which conversion the example protects and which exception it catches. Here a Decimal parser catches InvalidOperation, not every error.",
      "Xác định phép chuyển kiểu và loại ngoại lệ mà ví dụ trong tài liệu xử lý. Ở bài này, phần đọc `Decimal` bắt riêng `InvalidOperation`, không bắt mọi lỗi.",
    ),
    worked: {
      description: p(
        "One click supplies two strings. A one-year projection accepts finite nonnegative amounts and rates, and assumes no new deposits. Use print as a stand-in for StringVar.set to check the message without Tkinter.",
        "Một lần bấm đưa vào hai chuỗi. Bản tính một năm nhận số tiền và tỷ lệ hữu hạn, không âm, không có khoản nộp thêm. Dùng `print` thay cho `StringVar.set` để thử thông báo mà không cần Tkinter.",
      ),
      code:
        callback +
        '\n\nupdate_result(lambda: ("1000", "5"), print)\nupdate_result(lambda: ("1000", "NaN"), print)',
      result: "Ending balance: 1,050.00\nEnter finite values.",
    },
    prompt: p(
      "Simulate three clicks: blank principal, negative rate, then principal 250 at rate 0. Store the current display in a one-item list. Verify the corrected input replaces the earlier error, rather than leaving a stale message beside it.",
      "Mô phỏng ba lần bấm: tiền gốc trống, lãi suất âm, rồi tiền gốc 250 với tỷ lệ 0. Lưu thông báo hiện tại trong danh sách một phần tử. Kiểm tra đầu vào sửa đúng thay thế lỗi cũ, không để lỗi cũ hiện cạnh kết quả.",
    ),
    starterCode:
      'status = ["Waiting"]\ncases = [("", "5"), ("1000", "-1"), ("250", "0")]\n# TODO: use update_result and replace status[0] each time',
    answer: {
      description: p(
        "The first two inputs get different messages. Replacing index zero models a label that updates rather than appends. The final state is the new valid balance.",
        "Hai đầu vào đầu tiên nhận hai thông báo khác nhau. Gán lại phần tử 0 giống nhãn thay nội dung thay vì nối thêm. Trạng thái cuối là số dư hợp lệ mới.",
      ),
      code:
        callback +
        '\n\nstatus = ["Waiting"]\n\ndef replace_message(text):\n    status[0] = text\n\nfor fields in (("", "5"), ("1000", "-1"), ("250", "0")):\n    update_result(lambda: fields, replace_message)\n    print(status[0])\nassert status == ["Ending balance: 250.00"]',
      result:
        "Enter numeric values.\nEnter nonnegative values.\nEnding balance: 250.00",
    },
  },
  "tkinter-ledger-worked-v1": {
    title: p(
      "Test a monthly-deposit model before wiring buttons",
      "Kiểm thử mô hình nộp tiền hằng tháng trước khi nối nút",
    ),
    foundation: p(
      "A pure calculation can be tested without a window. In this lab, three strings represent opening balance, deposit per month, and number of months. Use nonnegative integers and no interest. This is a different model from the capstone, which compounds annually and takes no new deposits. A format error is not zero and should not be silently repaired by rounding.",
      "Hàm tính độc lập có thể kiểm thử mà không cần cửa sổ. Trong bài này, ba chuỗi là số dư đầu, khoản nộp mỗi tháng và số tháng. Chỉ dùng số nguyên không âm và không tính lãi. Đây là mô hình khác với dự án cuối khóa: dự án tính lãi nhập gốc hằng năm và không có khoản nộp mới. Sai định dạng không có nghĩa là 0 và không được tự làm tròn để chấp nhận.",
    ),
    source:
      "https://www.py4e.com/html3/03-conditional#catching-exceptions-using-try-and-except",
    sourceTask: p(
      "Locate the conversion inside try and explain why a fractional string should not be rounded by the handler.",
      "Tìm phép chuyển kiểu trong `try` và giải thích vì sao hàm xử lý không làm tròn chuỗi chỉ số tháng lẻ.",
    ),
    worked: {
      description: p(
        "The opening balance is 500 thousand VND and the monthly deposit is 30 for four months. The function takes the same list of three strings the later coding submission receives.",
        "Số dư đầu là 500 nghìn đồng, mỗi tháng nộp thêm 30 trong bốn tháng. Hàm nhận cùng kiểu danh sách ba chuỗi như bài nộp mã ở phần sau.",
      ),
      code: integerProjection + '\n\nprint(solve(["500", "30", "4"]))',
      result: "620",
    },
    prompt: p(
      "Run the function with ['120', '15', '0'], then with a fractional month count and with a negative deposit. Write assertions for all three before looking at the solution.",
      "Chạy hàm với ['120', '15', '0'], rồi thử số tháng lẻ và khoản nộp âm. Viết `assert` cho cả ba trường hợp trước khi xem lời giải.",
    ),
    starterCode:
      'cases = [(["120", "15", "0"], 120), (["120", "15", "3.5"], "invalid"), (["120", "-15", "2"], "invalid")]\n# TODO: assert the output from solve for each input',
    answer: {
      description: p(
        "Zero months still leaves the opening balance. A fractional month cannot be read as an integer, and a negative deposit is parsed but fails the range rule. Both invalid paths keep the same return contract expected by the graded submission.",
        "Không có tháng nào thì số dư vẫn bằng số dư đầu. Số tháng lẻ không đổi được sang số nguyên, còn khoản nộp âm đổi được nhưng không đạt quy tắc phạm vi. Cả hai đường lỗi đều trả `invalid` như bài nộp mã yêu cầu.",
      ),
      code:
        integerProjection +
        '\n\nfor data, expected in ((["120", "15", "0"], 120), (["120", "15", "3.5"], "invalid"), (["120", "-15", "2"], "invalid")):\n    actual = solve(data)\n    assert actual == expected\n    print(actual)',
      result: "120\ninvalid\ninvalid",
    },
  },
} satisfies Record<string, NotebookReading>;

export type DesktopTopic = keyof typeof desktopReadings;
export function desktopReadingBody(key: DesktopTopic, lang: 0 | 1) {
  return notebookReadingBody(desktopReadings[key], key, lang);
}
