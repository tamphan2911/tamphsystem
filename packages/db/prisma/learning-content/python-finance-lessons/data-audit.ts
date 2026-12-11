import { p } from "../textbook-path/model";
import { csvSchemaCode } from "./csv-schema";
import { notebookReadingBody, type NotebookReading } from "./notebook-reading";

const textbook = (chapter: string) => "https://www.py4e.com/html3/" + chapter;
const csvReference =
  "https://docs.python.org/3.12/library/csv.html#csv.DictReader";
export const ledgerSamplePath =
  "/course-materials/python-finance/sample-ledger.csv";
const sampleLedgerSetup = p(
  `Download [sample-ledger.csv](${ledgerSamplePath}) and put it next to the notebook. Keep the filename unchanged. If Python cannot find the file, run \`print(Path.cwd())\` to see where the kernel is looking.`,
  `Tải [sample-ledger.csv](${ledgerSamplePath}) và đặt cạnh notebook. Giữ nguyên tên tệp. Nếu Python báo không tìm thấy tệp, chạy \`print(Path.cwd())\` để xem kernel đang tìm ở thư mục nào.`,
);

const balancePath = `def balance_path(opening, changes):
    balances = []
    for amount in changes:
        opening += amount
        balances.append(opening)
    return balances`;

const summarizeMonth = `def summarize_months(rows, months):
    if any(len(row) != months for row in rows):
        raise ValueError("A row has a missing or extra month")
    account_totals = [sum(row) for row in rows]
    monthly_totals = [sum(row[month] for row in rows) for month in range(months)]
    return account_totals, monthly_totals`;

const readLedger = `import csv
from pathlib import Path

with Path("sample-ledger.csv").open(encoding="utf-8", newline="") as file:
    ledger = list(csv.DictReader(file))

def reconcile(rows):
    seen = set()
    credits = debits = 0
    for row in rows:
        reference = row["id"].strip()
        if not reference:
            raise ValueError("Missing ID")
        if reference in seen:
            raise ValueError(f"Duplicate ID: {reference}")
        amount = int(row["amount_cents"])
        seen.add(reference)
        if amount >= 0:
            credits += amount
        else:
            debits -= amount
    return len(seen), credits, debits, credits - debits`;

const modeSetup = `from pathlib import Path
from tempfile import TemporaryDirectory`;

export const dataReadings = {
  "lists-list-edits": {
    title: p(
      "Edit a cash-flow list without losing periods",
      "Sửa danh sách dòng tiền mà không làm lệch kỳ",
    ),
    foundation: p(
      "A list keeps its elements in order and allows you to change them. Assignment at an index replaces one existing value. append adds one object, even if it is a list; extend adds the elements individually. Use insert to add a missing position. A recorded zero is a real period, not an unknown amount. Equal amounts can belong to different transactions, so do not use remove(amount) to identify a transaction.",
      "Danh sách giữ thứ tự các phần tử và cho phép sửa. Gán ở một chỉ số sẽ thay giá trị đã có tại vị trí đó. `append` thêm một đối tượng, kể cả khi đối tượng đó là cả danh sách; `extend` thêm từng phần tử. Dùng `insert` để chèn vào giữa. Số 0 đã ghi là một kỳ không có dòng tiền, khác với kỳ chưa có số liệu. Hai giao dịch có thể cùng số tiền, nên không dùng `remove(amount)` để xác định giao dịch cần xóa.",
    ),
    source: textbook("08-lists#list-operations"),
    sourceTask: p(
      "Compare joining two lists with repeating a list. Then identify which edit in the example keeps a month at its original position.",
      "So sánh nối hai danh sách với lặp lại danh sách. Sau đó chỉ ra thao tác nào trong ví dụ giữ nguyên vị trí của kỳ được sửa.",
    ),
    worked: {
      description: p(
        "Each entry is one consecutive month, in thousand VND. Correct month 3 from 130 to 135, then add 140 and 80 for two new months. Do not change the source list.",
        "Mỗi phần tử là một tháng liên tiếp, tính bằng nghìn đồng. Sửa tháng 3 từ 130 thành 135 rồi thêm hai tháng mới có dòng tiền 140 và 80. Giữ nguyên danh sách gốc.",
      ),
      code: "source = [-500, 0, 130]\ncorrected = source.copy()\ncorrected[2] = 135\ncorrected.extend([140, 80])\nprint(corrected)\nprint(source)",
      result: "[-500, 0, 135, 140, 80]\n[-500, 0, 130]",
    },
    prompt: p(
      "Start with [30, -10]. Try append([5, 8]) and extend([5, 8]) on two separate copies. Print both results, then run sum on the flat list. Explain which list still has one number per month.",
      "Bắt đầu với [30, -10]. Tạo hai bản sao, một bản dùng `append([5, 8])`, một bản dùng `extend([5, 8])`. In cả hai rồi dùng `sum` cho danh sách phẳng. Danh sách nào còn giữ đúng một số cho mỗi tháng?",
    ),
    starterCode:
      "source = [30, -10]\nappended = source.copy()\nextended = source.copy()\n# TODO",
    answer: {
      description: p(
        "append adds the whole pair as one nested item. extend retains the four monthly observations, whose net amount is 33.",
        "`append` đặt cả cặp vào một phần tử lồng bên trong. `extend` giữ bốn số cho bốn tháng, với tổng ròng là 33.",
      ),
      code: "source = [30, -10]\nappended = source.copy()\nextended = source.copy()\nappended.append([5, 8])\nextended.extend([5, 8])\nprint(appended)\nprint(extended)\nprint(sum(extended))",
      result: "[30, -10, [5, 8]]\n[30, -10, 5, 8]\n33",
    },
  },
  "lists-slicing-and-sorting": {
    title: p(
      "Keep chronology when slicing and sorting flows",
      "Cắt và sắp xếp dòng tiền mà vẫn giữ trình tự gốc",
    ),
    foundation: p(
      "A slice selects positions, not the largest or smallest values. The stop position is excluded; a negative start counts backward from the end. sorted returns a separate ordered list, while list.sort changes the list itself. A slice copies the outer list only; its nested elements can still be shared. Rank on a separate copy when the original order carries meaning.",
      "Phép cắt lấy phần tử theo vị trí, không chọn số lớn nhất hay nhỏ nhất. Vị trí kết thúc không được lấy; chỉ số bắt đầu âm đếm từ cuối. `sorted` trả danh sách mới, còn `list.sort()` sửa danh sách hiện có. Phép cắt chỉ sao chép danh sách bên ngoài, vẫn có thể dùng chung các phần tử lồng bên trong. Nếu thứ tự ban đầu mang ý nghĩa, hãy xếp hạng trên bản riêng.",
    ),
    source: textbook("08-lists#list-slices"),
    sourceTask: p(
      "Trace a slice and mark the excluded endpoint before using a negative index in the example.",
      "Theo dõi một phép cắt, đánh dấu mốc không được lấy rồi mới thử chỉ số âm trong ví dụ.",
    ),
    worked: {
      description: p(
        "From the last three chronological changes, calculate the balances from 10 thousand VND. Compare that with the same changes sorted by amount. Both finish at the same total, but they do not show the same lowest balance.",
        "Lấy ba khoản gần nhất theo đúng trình tự rồi tính số dư từ 10 nghìn đồng. So với cách xếp lại ba khoản theo số tiền. Số dư cuối bằng nhau nhưng số dư thấp nhất không giống nhau.",
      ),
      code:
        balancePath +
        "\n\nflows = [30, -18, 20, -7, 50]\nrecent = flows[-3:]\nranked = sorted(recent)\nprint(recent, ranked)\nprint(balance_path(10, recent))\nprint(balance_path(10, ranked))",
      result: "[20, -7, 50] [-7, 20, 50]\n[30, 23, 73]\n[3, 23, 73]",
    },
    prompt: p(
      "Repeat from opening 15 with [25, -40, 30]. Print the minimum after a change for the actual order and for the ranked order. Also verify that taking the last three from a one-item list does not raise an error.",
      "Lặp lại với số dư đầu 15 và [25, -40, 30]. In số dư thấp nhất sau giao dịch theo trình tự gốc và theo thứ tự đã sắp. Kiểm tra thêm rằng lấy tối đa ba phần tử cuối của danh sách một phần tử không gây lỗi.",
    ),
    starterCode: "opening = 15\nflows = [25, -40, 30]\n# TODO",
    answer: {
      description: p(
        "In order, the balances are 40, 0 and 30. Sorting moves the debit first and gives a misleading minimum of −25. A one-item slice still has one item.",
        "Đúng trình tự thì số dư lần lượt là 40, 0 và 30. Sắp lại đưa khoản chi lên trước và làm số dư thấp nhất thành −25, không đúng diễn biến gốc. Danh sách một phần tử sau khi cắt vẫn chỉ có một phần tử.",
      ),
      code:
        balancePath +
        "\n\nflows = [25, -40, 30]\nprint(min(balance_path(15, flows)))\nprint(min(balance_path(15, sorted(flows))))\nprint([7][-3:])",
      result: "0\n-25\n[7]",
    },
  },
  "lists-two-dimensional-lists": {
    title: p(
      "Reconcile account rows and month columns",
      "Đối chiếu theo hàng tài khoản và cột tháng",
    ),
    foundation: p(
      "A nested list can represent a table if each row follows the same column order. The outer index selects an account and the inner index selects a month. Summing a row answers a different question from summing a column. This exercise rejects uneven rows: a missing month is not zero. If you build rows yourself, construct a fresh inner list for each account so edits do not affect another row.",
      "Danh sách lồng nhau có thể biểu diễn bảng nếu các hàng dùng cùng thứ tự cột. Chỉ số bên ngoài chọn tài khoản; chỉ số bên trong chọn tháng. Cộng một hàng khác với cộng một cột. Bài này từ chối các hàng không đủ hoặc thừa tháng: chưa có số liệu không đồng nghĩa với 0. Khi tự tạo bảng, tạo riêng một danh sách con cho mỗi tài khoản để sửa hàng này không làm đổi hàng khác.",
    ),
    source: textbook("08-lists#lists-and-functions"),
    sourceTask: p(
      "Read how sum handles one list. Decide which list must be handed to it for the second-month total.",
      "Xem `sum` cộng một danh sách như thế nào. Xác định cần đưa các phần tử nào vào `sum` để tính tổng tháng thứ hai.",
    ),
    worked: {
      description: p(
        "Each row is one account, with three months ordered left to right. Validate the row lengths before indexing. Report both sets of totals and verify that they add to the same grand total.",
        "Mỗi hàng là một tài khoản, gồm ba tháng theo thứ tự từ trái sang phải. Kiểm tra độ dài từng hàng trước khi lấy phần tử. In hai nhóm tổng rồi kiểm tra hai nhóm cho cùng tổng cộng.",
      ),
      code:
        summarizeMonth +
        "\n\naccounts, months = summarize_months([[100, -20, 30], [40, 70, -10]], 3)\nassert sum(accounts) == sum(months)\nprint(accounts, months)",
      result: "[110, 100] [140, 50, 20]",
    },
    prompt: p(
      "Run [[10, 5], [3, -2]] for two months. Print the second account's total and the second month's total. Then remove the second value from the second row and verify that the code reports the problem. Try replacing the missing value with a recorded zero as a separate case.",
      "Chạy [[10, 5], [3, -2]] cho hai tháng. In tổng tài khoản thứ hai và tổng tháng thứ hai. Sau đó bỏ giá trị thứ hai của hàng hai và kiểm tra chương trình có báo lỗi không. Thử lại riêng với trường hợp giá trị thứ hai đã được ghi là 0.",
    ),
    starterCode:
      "complete = [[10, 5], [3, -2]]\nmissing = [[10, 5], [3]]\nrecorded_zero = [[10, 5], [3, 0]]\n# TODO",
    answer: {
      description: p(
        "The original second account sums to 1 and the second month to 3. With a recorded zero the account total is 3 and the month total is 5. An absent cell stops the summary instead of inventing a zero.",
        "Ban đầu tài khoản thứ hai có tổng 1, tháng thứ hai có tổng 3. Nếu đã ghi số 0 thì hai tổng lần lượt là 3 và 5. Nếu thiếu hẳn ô dữ liệu, chương trình dừng tổng hợp thay vì tự điền 0.",
      ),
      code:
        summarizeMonth +
        "\n\nfor rows in ([[10, 5], [3, -2]], [[10, 5], [3]], [[10, 5], [3, 0]]):\n    try:\n        accounts, months = summarize_months(rows, 2)\n        print(accounts[1], months[1])\n    except ValueError as error:\n        print(error)",
      result: "1 3\nA row has a missing or extra month\n3 5",
    },
  },
  "files-files-and-formats": {
    title: p(
      "Choose a file format, path, and encoding",
      "Chọn định dạng tệp, đường dẫn và bảng mã",
    ),
    foundation: p(
      "Persistence means data can be read after the program ends. A text log suits chronological messages. CSV suits flat records with shared columns. JSON can keep multiple review events inside one transaction. The format describes the structure; an encoding such as UTF-8 determines how characters are stored. A relative path starts at the Python process's working directory, not necessarily the directory you see in a browser tab.",
      "Lưu dữ liệu vào tệp giúp đọc lại sau khi chương trình kết thúc. Nhật ký văn bản phù hợp với thông báo theo trình tự. CSV phù hợp với dữ liệu dạng bảng dùng chung các cột. JSON giữ được nhiều lần duyệt trong một giao dịch. Định dạng quy định cấu trúc, còn bảng mã như UTF-8 quy định cách lưu ký tự. Đường dẫn tương đối tính từ thư mục làm việc của tiến trình Python, không nhất thiết là thư mục đang thấy trong trình duyệt.",
    ),
    source: textbook("07-files#opening-files"),
    sourceTask: p(
      "Identify the filename passed to open and explain why Python's working directory matters for a relative path.",
      "Chỉ ra tên tệp được truyền vào `open` và giải thích vì sao thư mục làm việc quan trọng khi dùng đường dẫn tương đối.",
    ),
    worked: {
      description: p(
        "Write a Vietnamese review label to a scratch file and use an assertion to confirm it survives the UTF-8 read. The directory is temporary and is removed when the block ends. In a notebook on your computer, the kernel works with your local files; the Learn editor uses its own sandbox.",
        "Ghi trạng thái duyệt có dấu tiếng Việt vào tệp tạm rồi dùng `assert` để kiểm tra đọc lại đúng bằng UTF-8. Thư mục tạm sẽ được dọn khi ra khỏi khối lệnh. Kernel của notebook trên máy làm việc với tệp trên máy; trình chạy của Learn dùng vùng tệp riêng.",
      ),
      code:
        modeSetup +
        '\n\nlabel = "Đã duyệt"\nwith TemporaryDirectory() as directory:\n    draft = Path(directory) / "review.txt"\n    draft.write_text(label, encoding="utf-8")\n    text = draft.read_text(encoding="utf-8")\n    assert text == label\n    print(text == label)',
      result: "True",
    },
    prompt: p(
      "Store one transaction with ID TX-0007, amount_cents 120525, and two review labels in JSON. Read it back and verify the ID and integer amount. Why should the amount not be stored as the displayed string 1,205.25?",
      "Lưu một giao dịch vào JSON với mã TX-0007, `amount_cents` là 120525 và hai trạng thái duyệt. Đọc lại, kiểm tra mã và số tiền kiểu số nguyên. Vì sao không lưu số tiền dưới dạng chuỗi hiển thị 1,205.25?",
    ),
    starterCode:
      'record = {"id": "TX-0007", "amount_cents": 120525, "reviews": ["Đã nhận", "Đã duyệt"]}\n# TODO',
    answer: {
      description: p(
        "Use a list for the review labels and keep the amount in integer cents. The label is still text after reading it, while the amount can be used in arithmetic.",
        "Lưu hai trạng thái trong danh sách và giữ số tiền dưới dạng cent nguyên. Sau khi đọc, trạng thái vẫn là văn bản, còn số tiền có thể đem tính tiếp.",
      ),
      code: `import json
${modeSetup}
record = {"id": "TX-0007", "amount_cents": 120525, "reviews": ["Đã nhận", "Đã duyệt"]}
with TemporaryDirectory() as directory:
    path = Path(directory) / "review.json"
    path.write_text(json.dumps(record, ensure_ascii=False), encoding="utf-8")
    restored = json.loads(path.read_text(encoding="utf-8"))
    assert restored == record and isinstance(restored["amount_cents"], int)
    print(restored["id"], restored["amount_cents"], len(restored["reviews"]))`,
      result: "TX-0007 120525 2",
    },
  },
  "files-write-and-read": {
    title: p(
      "Read, create, and append without losing a log",
      "Đọc, tạo mới và nối thêm mà không mất nhật ký",
    ),
    foundation: p(
      "Choose a file mode before opening it. r reads without changing the file. a adds at the end. w removes old content immediately when opening an existing file; x refuses to open if the file already exists. with closes the handle when the block ends. A missing file is not the same as a permission or encoding error; handle the error you actually expect.",
      "Chọn chế độ trước khi mở tệp. `r` đọc mà không sửa, `a` ghi thêm ở cuối. `w` xóa nội dung cũ ngay khi mở tệp đã có; `x` từ chối mở nếu tên tệp đã tồn tại. `with` đóng tệp khi ra khỏi khối lệnh. Không tìm thấy tệp khác với thiếu quyền hoặc sai bảng mã; chỉ xử lý riêng loại lỗi đã dự kiến.",
    ),
    source: textbook("07-files#writing-files"),
    sourceTask: p(
      "Find when write mode may replace content. Use the example to compare that behavior with append.",
      "Tìm đoạn nói khi nào chế độ ghi thay nội dung. Sau đó dùng ví dụ để đối chiếu với cách ghi nối thêm.",
    ),
    worked: {
      description: p(
        "Create a new log in a temporary directory, append an event, then read it. The path is disposable, so the demonstration cannot overwrite a real log.",
        "Tạo nhật ký mới trong thư mục tạm, ghi thêm một sự kiện rồi đọc lại. Đường dẫn chỉ dùng cho ví dụ nên không ghi đè nhật ký thật.",
      ),
      code:
        modeSetup +
        '\n\nwith TemporaryDirectory() as directory:\n    path = Path(directory) / "audit.log"\n    with path.open("x", encoding="utf-8") as log:\n        log.write("opened\\n")\n    with path.open("a", encoding="utf-8") as log:\n        log.write("reconciled\\n")\n    with path.open("r", encoding="utf-8") as log:\n        for line in log:\n            print(line.rstrip("\\n"))',
      result: "opened\nreconciled",
    },
    prompt: p(
      "In a temporary directory, create a log with two records. Try creating it again with x and catch FileExistsError specifically. Then write a third record with w in that same scratch directory. Compare the contents before and after w.",
      "Trong thư mục tạm, tạo nhật ký có hai dòng. Thử tạo lại bằng `x` và bắt riêng `FileExistsError`. Sau đó mở chính tệp tạm đó bằng `w` rồi ghi dòng thứ ba. So nội dung trước và sau khi dùng `w`.",
    ),
    starterCode:
      'from pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nwith TemporaryDirectory() as directory:\n    path = Path(directory) / "audit.log"\n    # TODO\n    pass',
    answer: {
      description: p(
        "The second x fails and the first two records remain. Opening with w truncates the file, so only the new record survives. Use a for the real append task.",
        "Lần mở `x` thứ hai báo lỗi, hai dòng trước vẫn còn. Khi mở bằng `w`, nội dung cũ bị xóa; chỉ dòng mới còn lại. Với nhật ký thật cần nối thêm, hãy dùng `a`.",
      ),
      code:
        modeSetup +
        '\n\nwith TemporaryDirectory() as directory:\n    path = Path(directory) / "audit.log"\n    with path.open("x", encoding="utf-8") as log:\n        log.write("opened\\nreconciled\\n")\n    try:\n        with path.open("x", encoding="utf-8"):\n            pass\n    except FileExistsError:\n        print("File already exists")\n    print(path.read_text(encoding="utf-8"), end="")\n    path.write_text("closed\\n", encoding="utf-8")\n    print(path.read_text(encoding="utf-8"), end="")',
      result: "File already exists\nopened\nreconciled\nclosed",
    },
  },
  "files-csv-schema": {
    title: p(
      "Separate CSV header errors from rejected records",
      "Phân biệt lỗi tiêu đề CSV với bản ghi bị loại",
    ),
    foundation: p(
      "A CSV parser handles delimiters and quotes; it does not know the business meaning of a field. The schema defines required columns and how to interpret the values. Reject a missing or duplicate header before relying on its names. With a valid header, report bad field counts or amounts row by row. A missing field, a blank field, and recorded zero are different inputs.",
      "Bộ đọc CSV xử lý dấu phân cách và dấu ngoặc kép; nó không biết ý nghĩa nghiệp vụ của từng trường. Quy cách dữ liệu xác định cột bắt buộc và cách đọc giá trị. Nếu thiếu tên cột hoặc có tên trùng, hãy dừng trước khi dựa vào tên đó. Khi tiêu đề đúng, báo riêng từng dòng sai số trường hoặc sai số tiền. Trường thiếu, ô rỗng và ô ghi số 0 là ba trường hợp khác nhau.",
    ),
    source: csvReference,
    sourceTask: p(
      "Find what DictReader returns for extra fields and missing fields. Compare those values with what comes from an empty amount cell.",
      "Xem `DictReader` trả gì khi dư hoặc thiếu trường. So với giá trị nhận được khi cột tiền có mặt nhưng ô để trống.",
    ),
    worked: {
      description: p(
        "The example keeps Lunch, client as one memo because it is quoted. Numbers arrive as text and are converted to cents explicitly. A record number is not necessarily a physical file line if a memo spans lines.",
        "Ví dụ giữ Lunch, client trong một trường vì ghi chú được đặt trong ngoặc kép. Số tiền được đọc dưới dạng chuỗi rồi mới chuyển sang cent nguyên. Nếu một ghi chú trải qua nhiều dòng, số thứ tự bản ghi có thể khác số dòng trong tệp.",
      ),
      code: csvSchemaCode,
      result: "TX-01 Lunch, client 1200",
    },
    illustration: p(
      "::reading-figure python-csv-fields",
      "::reading-figure python-csv-fields",
    ),
    prompt: p(
      "Run the sample. Rename amount_cents to total and verify no rows are processed. Then restore the header and test a row with too few fields, a present but blank amount, and a recorded zero. State which records can still be processed.",
      "Chạy mẫu rồi đổi tên cột `amount_cents` thành `total` và kiểm tra không dòng nào được xử lý. Khôi phục tiêu đề rồi thử một dòng thiếu trường, một dòng có ô tiền rỗng và một dòng ghi số 0. Nêu bản ghi nào vẫn đọc được.",
    ),
    starterCode:
      'bad_header = "id,memo,total\\nTX-01,Fee,10\\n"\nrecords = "id,memo,amount_cents\\nTX-02,short\\nTX-03,blank,\\nTX-04,no movement,0\\n"\n# TODO',
    answer: {
      description: p(
        "A broken header stops the whole import. With the correct header the short and blank rows are both reported, and the recorded zero is accepted. The row-level errors must not be replaced with zero.",
        "Sai tiêu đề thì dừng cả lượt đọc. Nếu tiêu đề đúng, hai dòng thiếu trường và trống tiền được báo riêng; dòng có số 0 vẫn được nhận. Không được tự điền 0 cho dòng lỗi.",
      ),
      code:
        csvSchemaCode.slice(0, csvSchemaCode.indexOf("\n\nsample =")) +
        '\n\ninspect_csv("id,memo,total\\nTX-01,Fee,10\\n")\ninspect_csv("id,memo,amount_cents\\nTX-02,short\\nTX-03,blank,\\nTX-04,no movement,0\\n")',
      result:
        "Missing columns: amount_cents\nWrong field count in record 1\nInvalid amount in record 2\nTX-04 no movement 0",
    },
  },
  "files-sample-ledger": {
    title: p(
      "Reconcile the downloadable signed ledger",
      "Đối chiếu sổ giao dịch có dấu từ tệp tải về",
    ),
    foundation: p(
      "A reconciliation checks that the processed records agree with the stated inputs. Treat transaction IDs as text; leading zeros are part of an ID. For this checked file, require each ID to be nonblank and unique and each amount to be integer cents. Credit totals keep positive amounts; debit totals report outflow magnitude. Net is credits minus debit magnitude, not credits minus an already-negative number.",
      "Đối chiếu là kiểm tra kết quả xử lý có khớp dữ liệu đã nhận hay không. Giữ mã giao dịch dưới dạng chuỗi vì số 0 ở đầu là một phần của mã. Với tệp mẫu này, mã phải có nội dung, không trùng và số tiền phải là cent nguyên. Tổng thu cộng khoản dương; tổng chi ghi theo độ lớn dương. Dòng tiền ròng là tổng thu trừ độ lớn tổng chi, không trừ một số vốn đã mang dấu âm.",
    ),
    source: "https://docs.python.org/3.12/library/csv.html#csv.reader",
    sourceTask: p(
      "Check how quotes protect a comma in a field and why the program converts amount_cents after reading.",
      "Xem dấu ngoặc kép giữ dấu phẩy trong cùng một trường như thế nào và vì sao phải chuyển kiểu cột `amount_cents` sau khi đọc.",
    ),
    worked: {
      description: p(
        sampleLedgerSetup[0] +
          "\n\nPrint the number of transactions, credits, debit magnitude, and net, in that order. The quoted memo must remain Lunch, client.",
        sampleLedgerSetup[1] +
          "\n\nIn lần lượt số giao dịch, tổng thu, độ lớn tổng chi và dòng tiền ròng. Ghi chú có dấu phẩy phải còn nguyên là Lunch, client.",
      ),
      code:
        readLedger +
        '\n\nassert ledger[1]["memo"] == "Lunch, client"\nprint(*reconcile(ledger))',
      result: "5 15500 5350 10150",
    },
    prompt: p(
      "Without editing the CSV, add a new record in memory with a unique ID and an amount of zero. Reconcile that version, then try adding the original first record again. Which check catches it? Finally confirm that the original ledger still gives its original count and totals.",
      "Không sửa tệp CSV. Tạo bản thử trong bộ nhớ với một mã mới và số tiền 0 rồi đối chiếu. Sau đó thử thêm lại giao dịch đầu của tệp: kiểm tra nào phát hiện lỗi? Cuối cùng chạy lại dữ liệu gốc để xác nhận số dòng và các tổng vẫn như ban đầu.",
    ),
    starterCode:
      'zero = {"id": "TX-0006", "memo": "No movement", "amount_cents": "0"}\n# TODO',
    answer: {
      description: p(
        "A valid zero adds one record without changing the money totals. A duplicate ID is rejected even when its amount is a valid integer. Creating new lists protects the original source.",
        "Bản ghi 0 hợp lệ làm số giao dịch tăng một nhưng không đổi tổng tiền. Mã trùng bị từ chối dù số tiền là số nguyên hợp lệ. Tạo danh sách mới giúp giữ nguyên dữ liệu gốc.",
      ),
      code:
        readLedger +
        '\n\nzero = {"id": "TX-0006", "memo": "No movement", "amount_cents": "0"}\nprint(*reconcile(ledger + [zero]))\ntry:\n    reconcile(ledger + [ledger[0]])\nexcept ValueError as error:\n    print(error)\nprint(*reconcile(ledger))',
      result: "6 15500 5350 10150\nDuplicate ID: TX-0001\n5 15500 5350 10150",
    },
  },
} satisfies Record<string, NotebookReading>;

export type DataTopic = keyof typeof dataReadings;

export function dataReadingBody(key: DataTopic, lang: 0 | 1) {
  return notebookReadingBody(dataReadings[key], key, lang);
}
