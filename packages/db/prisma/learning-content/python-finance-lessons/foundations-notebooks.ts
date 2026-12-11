import { p } from "../textbook-path/model";
import type { NotebookReading } from "./notebook-reading";

const book = (fragment: string) => "https://www.py4e.com/html3/" + fragment;
const python = (fragment: string) => "https://docs.python.org/3.12/" + fragment;
type Pair = ReturnType<typeof p>;
const course =
  "/courses/introduction-to-python-in-finance/sessions/python-finance-";
const demo = (en: string, vi: string, code: string, result: string) => ({
  description: p(en, vi),
  code,
  result,
});
function reading(
  title: Pair,
  foundation: Pair,
  source: string,
  sourceTask: Pair,
  worked: NotebookReading["worked"],
  prompt: Pair,
  starterCode: string,
  answer: NotebookReading["answer"],
): NotebookReading {
  return {
    title,
    foundation,
    source,
    sourceTask,
    worked,
    prompt,
    starterCode,
    answer,
  };
}

export const foundationsNotebooks = {
  "setup-unit-summary": reading(
    p("Getting started with Python", "Bắt đầu với Python"),
    p(
      "Start by naming inputs, stating the rule, and deciding what one run should produce. An assignment stores a value under a name; print displays a value. In a notebook, editing a cell does not update its output until you run it. Restart the kernel and run the cells in order when you want to verify that your result does not depend on an earlier run.",
      "Trước khi viết mã, đặt tên cho đầu vào, nêu quy tắc tính và dự đoán kết quả của một lần chạy. Phép gán lưu giá trị vào biến, còn print hiển thị giá trị. Trong notebook, sửa ô mã chưa làm đổi kết quả bên dưới cho tới khi chạy lại ô. Khi cần kiểm tra kết quả không phụ thuộc lần chạy trước, hãy khởi động lại kernel rồi chạy các ô theo thứ tự.",
    ),
    book("01-intro#writing-a-program"),
    p(
      `Find the output instruction and distinguish it from assigning a value. For local practice, launch Jupyter Notebook from Anaconda Navigator using the [workspace setup lesson](${course}setup-desktop-setup). Use the Learning Hub editor for graded submissions.`,
      `Tìm lệnh in kết quả và phân biệt với phép gán biến. Khi luyện trên máy, mở Jupyter Notebook từ Anaconda Navigator theo [bài thiết lập môi trường](${course}setup-desktop-setup). Dùng trình soạn mã trên Learning Hub để nộp bài có chấm điểm.`,
    ),
    demo(
      "Keep principal, rate, interest and closing value separate.",
      "Đặt biến riêng cho tiền gốc, lãi suất, tiền lãi và số dư cuối.",
      "principal = 1000\nrate = 0.05\ninterest = principal * rate\nclosing = principal + interest\nprint(interest, closing)",
      "50.0 1050.0",
    ),
    p(
      "Set the principal to 300. Write code that prints interest and closing value at rates 5% and 0%. Restart the kernel and check both results.",
      "Đặt tiền gốc bằng 300. Viết mã in riêng tiền lãi và số dư cuối ở mức 5% và 0%. Khởi động lại kernel rồi đối chiếu hai kết quả.",
    ),
    "principal = 300\nrate = 0.05\n# TODO: 0.05\nrate = 0.0\n# TODO: 0.0",
    demo(
      "Only the interest goes to zero in the second run.",
      "Ở lần thứ hai, chỉ tiền lãi về 0; tiền gốc vẫn còn.",
      "principal = 300\nrate = 0.05\ninterest = principal * rate\nprint(interest, principal + interest)\n\nrate = 0.0\ninterest = principal * rate\nprint(interest, principal + interest)",
      "15.0 315.0\n0.0 300.0",
    ),
  ),
  "numbers-unit-summary": reading(
    p(
      "Data types, operators, and input",
      "Kiểu dữ liệu, toán tử và dữ liệu nhập",
    ),
    p(
      "A value's type determines what operations mean. Adding integers adds quantities; adding strings joins text. Since input() returns text, convert only fields that represent quantities. Use integer cents when an amount is already in minor units. Use decimal arithmetic when converting entered prices; a displayed price is not the stored numeric value. An identifier such as 00250 must remain a string.",
      "Kiểu dữ liệu quyết định ý nghĩa của phép toán. Cộng số nguyên cho tổng số; cộng chuỗi thì nối văn bản. Vì input() trả chuỗi, chỉ đổi kiểu những trường biểu diễn số lượng hoặc số tiền. Nếu số tiền đã tính bằng xu thì lưu dưới dạng số nguyên. Khi đổi giá nhập theo đô la, dùng kiểu thập phân để tránh sai số nhị phân. Mã như 00250 vẫn phải giữ dưới dạng chuỗi.",
    ),
    book("02-variables#values-and-types"),
    p(
      `Compare a number and the same digits inside quotes. In [operators and units](${course}numbers-operators-and-units), try floor division and remainders with amounts stored in cents.`,
      `So sánh một giá trị số với cùng dãy chữ số trong ngoặc kép. Trong [bài về toán tử và đơn vị](${course}numbers-operators-and-units), hãy thử phép chia lấy phần nguyên và phần dư với số tiền tính bằng xu.`,
    ),
    demo(
      "The two fields look similar but are used differently.",
      "Hai trường trông giống nhau nhưng dùng cho hai mục đích khác nhau.",
      "from decimal import Decimal\nprice = Decimal('2.50')\namount_cents = int(price * 100)\nrecord_id = '00250'\nprint(amount_cents + 5, record_id)",
      "255 00250",
    ),
    p(
      "Convert price '0.07' to whole cents and calculate three units. Separately retain ID '00007'. Assert both the total and the unmodified identifier.",
      "Đổi giá '0.07' sang số xu nguyên rồi tính tiền ba đơn vị. Giữ riêng mã '00007'. Dùng assert kiểm tra tổng tiền và mã chưa bị đổi.",
    ),
    "price_text = '0.07'\nunits = 3\nrecord_id = '00007'\n# TODO",
    demo(
      "The total is 21 cents; the identifier still has five characters.",
      "Tổng là 21 xu; mã vẫn có đủ năm ký tự.",
      "from decimal import Decimal\ntotal = int(Decimal('0.07') * 100) * 3\nrecord_id = '00007'\nassert (total, record_id) == (21, '00007')\nprint(total, record_id)",
      "21 00007",
    ),
  ),
  "control-unit-summary": reading(
    p("Conditions and loops", "Điều kiện và vòng lặp"),
    p(
      "A comparison produces True or False. A branch uses that result to decide which block runs. A for loop visits each item of a known collection; a while loop repeats while its condition holds, so some state must change if the loop is to terminate. Use whole units for exact money comparisons. Test values below, at and above the threshold, and remember that break exits only the innermost loop.",
      "Phép so sánh cho True hoặc False. Câu lệnh rẽ nhánh dùng kết quả đó để chọn khối lệnh. Vòng for duyệt từng phần tử của tập dữ liệu đã có; vòng while lặp khi điều kiện còn đúng, nên phải có giá trị thay đổi để vòng lặp có thể dừng. Khi so sánh tiền, dùng cùng đơn vị nguyên nếu cần chính xác. Kiểm tra giá trị ngay dưới, đúng bằng và ngay trên ngưỡng. Lệnh break chỉ thoát vòng lặp gần nhất.",
    ),
    book("05-iterations#definite-loops-using-for"),
    p(
      "Find the line where the next item is selected.",
      "Tìm dòng lệnh lấy phần tử kế tiếp để xử lý.",
    ),
    demo(
      "The loop counts qualifying rows, not their combined monetary value.",
      "Vòng lặp đếm số dòng đạt ngưỡng, không cộng số tiền.",
      "count = 0\nfor payment in [19, 20, 21]:\n    if payment >= 20:\n        count += 1\nprint(count)",
      "2",
    ),
    p(
      "Compare >= and > on the list [19, 20, 20, 21]. Print both counts. Then run the same code for an empty list and assert both counts are zero.",
      "So sánh >= và > trên danh sách [19, 20, 20, 21]. In hai số đếm. Sau đó chạy lại với danh sách rỗng và dùng assert kiểm tra cả hai đều bằng 0.",
    ),
    "samples = [[19, 20, 20, 21], []]\nlimit = 20\n# TODO",
    demo(
      "Only the inclusive rule counts the two values exactly at the threshold.",
      "Chỉ quy tắc có dấu bằng mới đếm hai khoản đúng ngưỡng.",
      "for payments in ([19, 20, 20, 21], []):\n    inclusive = strict = 0\n    for payment in payments:\n        inclusive += payment >= 20\n        strict += payment > 20\n    print(inclusive, strict)\nassert inclusive == strict == 0",
      "3 1\n0 0",
    ),
  ),
  "functions-unit-summary": reading(
    p("Reusable functions", "Hàm dùng lại được"),
    p(
      "A parameter is the name in a definition; an argument is the supplied value. A function returns a result to its caller. It may instead perform an action such as printing, but that does not return the displayed value. Test a pure calculation before adding I/O. A default applies only when the caller omits its argument. For reproducible practice data, use a local seeded generator; keep those checks separate from exact business-rule cases.",
      "Tham số là tên trong định nghĩa hàm, đối số là giá trị truyền vào khi gọi. Hàm có thể trả kết quả để chỗ gọi dùng tiếp. Hàm cũng có thể chỉ thực hiện việc như in ra màn hình, nhưng in không đồng nghĩa với trả giá trị. Hãy thử hàm tính riêng trước khi ghép với phần nhập hoặc xuất. Giá trị mặc định chỉ dùng khi không truyền đối số. Khi tạo dữ liệu luyện tập có thể lặp lại, dùng bộ sinh ngẫu nhiên có giá trị khởi tạo riêng; vẫn giữ các ca kiểm tra chính xác theo quy tắc.",
    ),
    book("04-functions#definitions-and-uses"),
    p(
      `Identify the definition and the two calls. Compare the omitted rate with the explicit zero. See [lambda and recursion](${course}functions-lambda-and-recursion) for two other ways to use functions.`,
      `Chỉ ra phần định nghĩa và hai lần gọi. So sánh lúc không truyền tỷ lệ với lúc truyền số 0. Xem thêm [lambda và đệ quy](${course}functions-lambda-and-recursion) để học hai cách dùng hàm khác.`,
    ),
    demo(
      "A default of 10% is used only in the first call.",
      "Tỷ lệ mặc định 10% chỉ dùng ở lần gọi đầu.",
      "def fee(amount, percent=10):\n    return amount * percent // 100\n\nprint(fee(80), fee(80, 0))",
      "8 0",
    ),
    p(
      "Write assertions for fee(0), fee(80), and fee(80, 0). With Random(24), generate a repeatable list of integers and check that the zero rate returns zero for every amount. Use this supplemental check, not a replacement for the three exact cases.",
      "Dùng assert kiểm tra fee(0), fee(80) và fee(80, 0). Dùng Random(24) tạo danh sách số nguyên có thể lặp lại, rồi kiểm tra phí 0% luôn cho kết quả 0. Phần này bổ sung, không thay ba ca có kết quả biết trước.",
    ),
    "from random import Random\ngenerator = Random(24)\namounts = [generator.randint(1, 100) for _ in range(4)]\n# TODO",
    demo(
      "Use fee from the worked example. Reusing the seed recreates the practice inputs; the check compares the value fee returns, not the printed text.",
      "Dùng lại hàm fee ở ví dụ trên. Dùng cùng giá trị khởi tạo sẽ tạo lại bộ đầu vào; phép kiểm tra xét giá trị fee trả về, không xét nội dung được in ra.",
      "from random import Random\nassert (fee(0), fee(80), fee(80, 0)) == (0, 8, 0)\nfirst = Random(24)\nsecond = Random(24)\namounts = [first.randint(1, 100) for _ in range(4)]\nassert amounts == [second.randint(1, 100) for _ in range(4)]\nresult = [fee(amount, 0) for amount in amounts]\nassert result == [0] * 4\nprint(result)",
      "[0, 0, 0, 0]",
    ),
  ),
  "strings-unit-summary": reading(
    p("Strings and transaction labels", "Chuỗi và nhãn giao dịch"),
    p(
      "A string is an ordered sequence of characters. Indexing picks one character and slicing picks part of the sequence. A string method returns a new value without changing the original. A route code or ID can contain meaningful zeros. Convert only numeric fields after checking the record format. The same delimiter text inside a quoted CSV field requires a CSV parser; the pipe-separated text here has no quoting.",
      "Chuỗi là dãy ký tự có thứ tự. Chỉ số lấy một ký tự, còn lát cắt lấy một đoạn. Phương thức xử lý chuỗi trả chuỗi mới chứ không sửa bản gốc. Số 0 trong mã có thể mang ý nghĩa. Chỉ đổi kiểu trường số sau khi kiểm tra cấu trúc. Nếu dấu phân cách có thể nằm trong trường CSV có ngoặc kép thì phải dùng trình đọc CSV; ví dụ dùng dấu | ở đây không có quy tắc ngoặc kép.",
    ),
    book("06-strings#a-string-is-a-sequence"),
    p(
      "Predict the first and last character of an identifier before trying an index.",
      "Dự đoán ký tự đầu và cuối của mã trước khi thử chỉ số.",
    ),
    demo(
      "Strip each field, test the prefix and suffix, and keep the padded ID as text.",
      "Bỏ khoảng trắng ở từng trường, kiểm tra đầu và cuối chuỗi, giữ mã có số 0 ở dạng văn bản.",
      "raw = ' PAY | 00250 | VND '\nkind, code, unit = [part.strip() for part in raw.split('|')]\nprint(kind.startswith('P'), code[-2:], unit.endswith('D'))\nprint(raw.find('|'), raw.count('|'))",
      "True 50 True\n5 2",
    ),
    p(
      "Validate the four sample records. A valid row has three fields: PAY, a whole amount written with digits 0–9, and VND. Print the amount as an integer for valid rows and INVALID for the others.",
      "Kiểm tra bốn dòng mẫu. Dòng hợp lệ có ba trường: PAY, số tiền nguyên chỉ gồm các chữ số từ 0 đến 9, và VND. In số tiền dưới dạng số nguyên nếu dòng hợp lệ, ngược lại in INVALID.",
    ),
    "records = ['PAY|250|VND', 'PAY|007|VND', 'PAY|250|USD', 'PAY|2²|VND']\n# TODO",
    demo(
      "A quantity can be converted, unlike an ID. The USD row uses the wrong currency; the superscript ² is not one of the permitted digits.",
      "Có thể đổi kiểu trường số tiền, khác với mã định danh. Dòng USD sai đơn vị tiền; ký tự số mũ ² không thuộc nhóm chữ số được chấp nhận.",
      "for raw in ['PAY|250|VND', 'PAY|007|VND', 'PAY|250|USD', 'PAY|2²|VND']:\n    fields = raw.split('|')\n    if len(fields) == 3:\n        kind, amount, currency = fields\n        if kind == 'PAY' and currency == 'VND' and amount.isascii() and amount.isdigit():\n            print(int(amount))\n            continue\n    print('INVALID')",
      "250\n7\nINVALID\nINVALID",
    ),
  ),
  "lists-unit-summary": reading(
    p("Lists and cash-flow series", "Danh sách và chuỗi dòng tiền"),
    p(
      "A list preserves order and duplicates and can be changed in place. append adds one item, insert adds one at a selected position, and remove drops the first matching value. Equal amounts may still represent different transactions. Sorting or reversing in place changes the order for other code that shares the list. Use a copy when the original chronology matters.",
      "Danh sách giữ thứ tự, cho phép phần tử trùng và có thể sửa trực tiếp. append thêm một phần tử vào cuối, insert chèn tại vị trí chọn, còn remove xóa phần tử đầu tiên bằng giá trị cho trước. Hai giao dịch vẫn có thể khác nhau dù số tiền bằng nhau. Sắp xếp hoặc đảo trực tiếp sẽ đổi thứ tự ở mọi nơi đang dùng cùng danh sách. Hãy tạo bản sao nếu cần giữ thứ tự gốc.",
    ),
    book("08-lists#a-list-is-a-sequence"),
    p(
      "Count the elements when one item is itself a list.",
      "Đếm số phần tử trong ví dụ có một phần tử là danh sách con.",
    ),
    demo(
      "Reverse a copy and check that the recorded series did not change.",
      "Đảo bản sao rồi kiểm tra dãy đã ghi không đổi.",
      "flows = [15, -4, 2]\nnewest_first = flows.copy()\nnewest_first.reverse()\nprint(flows, newest_first, sum(flows))",
      "[15, -4, 2] [2, -4, 15] 13",
    ),
    p(
      "Start with [15, -4, 2]. Insert a zero before the withdrawal and remove the first value of 2 from a copy. Confirm that changing the copy did not alter the source.",
      "Bắt đầu với [15, -4, 2]. Trên bản sao, chèn số 0 trước khoản rút và xóa phần tử đầu tiên có giá trị 2. Kiểm tra danh sách gốc không đổi.",
    ),
    "source = [15, -4, 2]\nreview = source.copy()\n# TODO",
    demo(
      "The copy gains a zero and loses the final deposit; the source and its total do not change.",
      "Bản sao có thêm số 0 và mất khoản nộp cuối; danh sách gốc và tổng của nó vẫn giữ nguyên.",
      "source = [15, -4, 2]\nreview = source.copy()\nreview.insert(1, 0)\nreview.remove(2)\nassert source == [15, -4, 2]\nprint(source, review, sum(review))",
      "[15, -4, 2] [15, 0, -4] 11",
    ),
  ),
  "files-unit-summary": reading(
    p("Reading and writing files", "Đọc và ghi tệp"),
    p(
      "A file can preserve data after the program exits. Specify UTF-8 for these text files. Mode r reads, w replaces the contents, and a appends. A with block closes the file when the block exits. Keep original exports separate from generated reports. For CSV, DictReader uses the header for field names and returns each amount as text. Parse before validating: recognizing a column is not the same as checking its units or finding duplicate IDs.",
      "Tệp có thể giữ dữ liệu sau khi chương trình kết thúc. Chỉ định UTF-8 cho các tệp văn bản trong bài. Chế độ r dùng để đọc, w ghi đè nội dung, còn a nối thêm vào cuối. Khối with tự đóng tệp khi ra khỏi khối. Giữ bản xuất gốc riêng khỏi báo cáo sinh ra. Với CSV, DictReader lấy tiêu đề làm tên trường và trả số tiền dưới dạng chuỗi. Đọc ra được cột chưa có nghĩa là đã kiểm tra đúng đơn vị hay phát hiện mã trùng.",
    ),
    book("07-files#persistence"),
    p(
      "Identify which data is still available when the notebook is restarted.",
      "Chỉ ra dữ liệu nào còn tồn tại sau khi khởi động lại notebook.",
    ),
    demo(
      "Using a temporary folder makes both file-mode examples safe to rerun.",
      "Dùng thư mục tạm để chạy lại ví dụ mà không đổi tệp thật.",
      "from pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nwith TemporaryDirectory() as folder:\n    report = Path(folder) / 'report.txt'\n    report.write_text('old', encoding='utf-8')\n    report.write_text('new', encoding='utf-8')\n    print(report.read_text(encoding='utf-8'))",
      "new",
    ),
    p(
      "In a temporary folder, create a receipt log with R1 and append R2. Use a separate report file, write old and then replace it with new. Assert that the log has two entries while the report has only one.",
      "Tạo nhật ký biên nhận trong thư mục tạm, ghi R1 rồi nối thêm R2. Tạo tệp báo cáo riêng, ghi old rồi thay bằng new. Dùng assert kiểm tra nhật ký có hai dòng còn báo cáo chỉ có một dòng.",
    ),
    "from pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nwith TemporaryDirectory() as folder:\n    log = Path(folder) / 'receipts.txt'\n    report = Path(folder) / 'report.txt'\n    # TODO",
    demo(
      "Append preserves earlier receipts; replacement avoids reporting both snapshots.",
      "Nối thêm giữ biên nhận trước; ghi đè tránh lưu cả hai bản báo cáo trong cùng tệp.",
      "from pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nwith TemporaryDirectory() as folder:\n    log = Path(folder) / 'receipts.txt'\n    report = Path(folder) / 'report.txt'\n    log.write_text('R1\\n', encoding='utf-8')\n    with log.open('a', encoding='utf-8') as stream:\n        stream.write('R2\\n')\n    report.write_text('old\\n', encoding='utf-8')\n    report.write_text('new\\n', encoding='utf-8')\n    receipts = log.read_text(encoding='utf-8').splitlines()\n    lines = report.read_text(encoding='utf-8').splitlines()\n    assert (receipts, lines) == (['R1', 'R2'], ['new'])\n    print(receipts, lines)",
      "['R1', 'R2'] ['new']",
    ),
  ),
  "tkinter-unit-summary": reading(
    p("Designing a Tkinter interface", "Thiết kế giao diện Tkinter"),
    p(
      "Tk() creates the main window. Entry accepts text, Label displays it, and Button responds to a click. Use grid to lay out these widgets by row and column; mainloop waits for and dispatches events. Pass the function object to command; adding parentheses would run the function immediately. The callback reads the current value, validates it, and replaces the result label. We test that flow with ordinary functions in the notebook; run a desktop script to test actual widgets.",
      "Tk() tạo cửa sổ chính. Entry nhận văn bản, Label hiển thị nội dung, còn Button phản hồi khi được bấm. Dùng grid để xếp các thành phần theo hàng và cột; mainloop chờ sự kiện và gọi hàm xử lý tương ứng. Truyền tên hàm vào command; nếu thêm ngoặc, hàm sẽ chạy ngay. Khi được gọi, hàm đọc đầu vào mới nhất, kiểm tra rồi cập nhật nhãn kết quả. Notebook mô phỏng cách xử lý bằng hàm Python thường; chạy tệp riêng trên máy để kiểm thử giao diện thật.",
    ),
    python("library/tkinter.html#a-hello-world-program"),
    p(
      `Locate the event loop and distinguish the setup from the click handler. For a runnable desktop example, use the download in the [layout lesson](${course}tkinter-layout-controls).`,
      `Tìm vòng lặp sự kiện và phân biệt phần dựng giao diện với hàm xử lý nút bấm. Để chạy thử cửa sổ trên máy, tải mã ở [bài bố cục Tkinter](${course}tkinter-layout-controls).`,
    ),
    demo(
      "Register a callable without calling it, then use it for two separate inputs.",
      "Đăng ký hàm mà chưa gọi, sau đó thử gọi với hai đầu vào riêng.",
      "def display(text):\n    try:\n        return str(int(text) + 5)\n    except ValueError:\n        return 'Invalid'\n\ncommand = display\nprint(command('12'), command('twelve'))",
      "17 Invalid",
    ),
    p(
      "Simulate a click after entering 'bad', then correct it to '10' and click again. Assert that the second click replaces the error and gives 15. The mock result list represents the content of one label, not a history.",
      "Mô phỏng bấm nút sau khi nhập 'bad', rồi sửa thành '10' và bấm lại. Dùng assert kiểm tra lần sau thay thông báo lỗi bằng 15. Danh sách trong ví dụ đại diện cho nội dung một nhãn, không phải lịch sử kết quả.",
    ),
    "state = ['Waiting']\nentries = ['bad', '10']\n# TODO",
    demo(
      "Call display from the worked example. Replacing the value on every click prevents an old error from staying on screen.",
      "Gọi hàm display ở ví dụ trên. Cập nhật nhãn sau mỗi lần bấm để lỗi cũ không còn hiện trên màn hình.",
      "state = ['Waiting']\nfor text in ['bad', '10']:\n    state[0] = display(text)\n    print(state[0])\nassert state == ['15']",
      "Invalid\n15",
    ),
  ),
};
