import { trace, witness, type SectionEvidence } from "./bank-evidence-types";

export const stringsDiagnostics: SectionEvidence = [
  (n) =>
    trace(
      "Clean a two-field branch label and keep the transaction code as text.",
      "Chuẩn hóa nhãn gồm hai trường và giữ mã giao dịch dưới dạng chuỗi.",
      `branch, code = ' Hue - 0${20 + n} '.split('-', 1)\nprint(branch.strip().upper() + '-' + code.strip())`,
      [`HUE-0${20 + n}`, `HUE-${20 + n}`, `HUE:0${20 + n}`],
    ),
  (n) =>
    trace(
      "The first character is at index zero. Compare the first occurrence of each substring.",
      "Ký tự đầu tiên có chỉ số 0. So sánh vị trí xuất hiện đầu tiên của từng chuỗi con.",
      `record = 'TX${10 + n}:refund'\nprint(record.find('TX'), record.find('refund'), record.find('void'))`,
      ["0 5 -1", "1 6 0", "0 4 -1"],
    ),
  (n) =>
    trace(
      "The report makes padding visible by filling with dots. Inspect each end of the label.",
      "Báo cáo dùng dấu chấm thay chỗ trống để nhìn rõ phần căn lề. Hãy xem cả hai đầu của nhãn.",
      `label = 'Q${20 + n}'\nprint(label.ljust(5, '.'), label.rjust(5, '.'))`,
      [
        `Q${20 + n}.. ..Q${20 + n}`,
        `..Q${20 + n} Q${20 + n}..`,
        `.Q${20 + n}. .Q${20 + n}.`,
      ],
    ),
  (n) =>
    trace(
      "Separators in the note are part of its contents. Count them without splitting the note.",
      "Dấu phân cách trong ghi chú là một phần của nội dung. Hãy đếm chúng mà không tách ghi chú.",
      `note = 'TX${20 + n}|cash|refund'\nprint(note.startswith('TX'), note.endswith('refund'), note.count('|'))`,
      ["True True 2", "True False 2", "True True 3"],
    ),
  (n) =>
    witness(
      "Split at the first colon. Trim whitespace from both fields and keep every later colon in the note.",
      "Tách ở dấu hai chấm đầu tiên. Bỏ khoảng trắng ở hai đầu mỗi trường và giữ nguyên các dấu hai chấm còn lại trong ghi chú.",
      "def solve(data):\n    parts = data.split(':')\n    return parts[0].strip() + ':' + parts[1].strip()",
      [
        `' TX${20 + n} : card:refund '`,
        `' TX${20 + n} : card refund '`,
        `'TX${20 + n}:cash'`,
      ],
      "def expected(data):\n    code, note = data.split(':', 1)\n    return code.strip() + ':' + note.strip()",
    ),
  (n) =>
    witness(
      "Keep the transaction code exactly as text, whether it has digits or letters. Return the cleaned label with the branch in uppercase.",
      "Giữ mã giao dịch dưới dạng chuỗi, dù có chữ hay chỉ có số. Trả về nhãn đã bỏ khoảng trắng, với tên chi nhánh viết hoa.",
      "def solve(data):\n    branch, code = data.split('-', 1)\n    return branch.strip().upper() + '-' + str(int(code))",
      [`'HN-X${30 + n}'`, `'HN-${30 + n}'`, `' dn - ${60 + n} '`],
      "def expected(data):\n    branch, code = data.split('-', 1)\n    return branch.strip().upper() + '-' + code.strip()",
    ),
];

export const listsDiagnostics: SectionEvidence = [
  (n) =>
    trace(
      "Insert a correction before the second entry, without replacing that entry.",
      "Chèn khoản điều chỉnh trước giao dịch thứ hai, không ghi đè giao dịch đó.",
      `flows = [${30 + n}, -4]\nflows.insert(1, 0)\nprint(flows)`,
      [`[${30 + n}, 0, -4]`, `[${30 + n}, 0]`, `[${30 + n}, -4, 0]`],
    ),
  (n) =>
    trace(
      "Remove one occurrence of the amount, then read the remaining entries in order.",
      "Xóa một lần xuất hiện của số tiền, rồi đọc các phần tử còn lại theo thứ tự.",
      `flows = [${40 + n}, -4, ${40 + n}, 0]\nflows.remove(${40 + n})\nprint(flows)`,
      [`[-4, ${40 + n}, 0]`, "[-4, 0]", `[${40 + n}, -4, 0]`],
    ),
  (n) =>
    trace(
      "Compare the return value of reverse() with the list it changes.",
      "So sánh giá trị trả về của reverse() với danh sách sau khi đổi thứ tự.",
      `flows = [${50 + n}, 0, -6]\nresult = flows.reverse()\nprint(result, flows)`,
      [
        `None [-6, 0, ${50 + n}]`,
        `None [${50 + n}, 0, -6]`,
        `[-6, 0, ${50 + n}] [-6, 0, ${50 + n}]`,
      ],
    ),
  (n) =>
    trace(
      "Copy the outer list, then append to one of the inner lists.",
      "Sao chép danh sách ngoài rồi thêm một phần tử vào một danh sách bên trong.",
      `batches = [[${10 + n}], []]\nreport = batches.copy()\nreport[0].append(0)\nprint(batches[0], report[0])`,
      [
        `[${10 + n}, 0] [${10 + n}, 0]`,
        `[${10 + n}] [${10 + n}, 0]`,
        `[${10 + n}] [${10 + n}]`,
      ],
    ),
  (n) =>
    witness(
      "Return a new list of balances after each transaction. Do not count the opening balance as a transaction.",
      "Trả về danh sách mới gồm số dư sau từng giao dịch. Không tính số dư đầu kỳ là một giao dịch.",
      "def solve(data):\n    balance, flows = data\n    if not flows:\n        return []\n    out = [balance]\n    for flow in flows:\n        balance += flow\n        out.append(balance)\n    return out",
      [`[${10 + n}, [0]]`, `[${10 + n}, []]`, "[0, []]"],
      "def expected(data):\n    balance, flows = data\n    out = []\n    for flow in flows:\n        balance += flow\n        out.append(balance)\n    return out",
    ),
  (n) =>
    witness(
      "Keep one subtotal per batch, including zero for an empty batch.",
      "Giữ một tổng phụ cho mỗi lô giao dịch, kể cả tổng bằng 0 của lô rỗng.",
      "def solve(data):\n    return [sum(batch) for batch in data if batch]",
      [`[[${50 + n}], []]`, `[[${50 + n}], [0]]`, `[[${50 + n}, -${50 + n}]]`],
      "def expected(data):\n    return [sum(batch) for batch in data]",
    ),
];

export const filesDiagnostics: SectionEvidence = [
  (n) =>
    trace(
      "Use the header to read the amount, even though the amount is the first column.",
      "Dùng dòng tiêu đề để lấy số tiền, dù cột số tiền nằm đầu tiên.",
      `import csv\nrow = next(csv.DictReader(['amount,account', '${20 + n},0042']))\nprint(row['account'], row['amount'])`,
      [`0042 ${20 + n}`, `42 ${20 + n}`, `${20 + n} 0042`],
    ),
  (n) =>
    trace(
      "Read the header separately from the transaction record.",
      "Đọc dòng tiêu đề riêng với dòng giao dịch.",
      `from io import StringIO\nstream = StringIO('header\\nTX${20 + n}\\n')\nprint(stream.readline().strip(), len(stream.readlines()))`,
      ["header 1", "header 2", `TX${20 + n} 1`],
    ),
  (n) =>
    trace(
      "A short record is missing its last field. Compare it with an explicitly empty field.",
      "Dòng thiếu cột không có trường cuối. So sánh với dòng có trường cuối được để trống.",
      `import csv\nrows = list(csv.DictReader(['id,amount', 'TX${20 + n}', 'B,']))\nprint(repr(rows[0]['amount']), repr(rows[1]['amount']))`,
      ["None ''", "'' None", "None None"],
    ),
  (n) =>
    trace(
      "A second open in write mode starts the file again. A temporary directory keeps this example self-contained.",
      "Mở lại ở chế độ ghi sẽ thay nội dung tệp. Ví dụ dùng thư mục tạm để không đổi tệp của bạn.",
      `from pathlib import Path\nfrom tempfile import TemporaryDirectory\nwith TemporaryDirectory() as directory:\n    report = Path(directory) / 'report.txt'\n    report.write_text('TX${30 + n}', encoding='utf-8')\n    report.write_text('done', encoding='utf-8')\n    print(report.read_text(encoding='utf-8'))`,
      ["done", `TX${30 + n}done`, `TX${30 + n}`],
    ),
  (n) =>
    witness(
      "Return the signed sum of nonblank CSV amounts. In each option, `\\n` marks a new line.",
      "Trả về tổng có dấu của các khoản không để trống trong CSV. Trong mỗi phương án, `\\n` biểu thị một dòng mới.",
      "def solve(data):\n    import csv\n    return sum(abs(int(row['amount'])) for row in csv.DictReader(data.splitlines()) if row['amount'].strip())",
      [`'amount\\n-${10 + n}'`, `'amount\\n${10 + n}'`, "'amount\\n0'"],
      "def expected(data):\n    import csv\n    return sum(int(row['amount']) for row in csv.DictReader(data.splitlines()) if row['amount'].strip())",
    ),
  (n) =>
    witness(
      "Accept a recorded zero but skip an empty amount. Return how many amounts were recorded. In each option, `\\n` marks a new line.",
      "Chấp nhận số 0 đã ghi nhưng bỏ qua ô số tiền trống. Trả về số khoản đã ghi. Trong mỗi phương án, `\\n` biểu thị một dòng mới.",
      "def solve(data):\n    import csv\n    return sum(bool(int(row['amount'])) for row in csv.DictReader(data.splitlines()) if row['amount'].strip())",
      [
        `'id,amount\\nA,0\\nB,${10 + n}'`,
        `'id,amount\\nA,\\nB,${10 + n}'`,
        "'id,amount\\nA,'",
      ],
      "def expected(data):\n    import csv\n    return sum(bool(row['amount'].strip()) for row in csv.DictReader(data.splitlines()))",
    ),
];

export const tkinterDiagnostics: SectionEvidence = [
  (n) =>
    trace(
      "This regular Python function stands in for a Tkinter callback. Check how often the action runs.",
      "Hàm Python thường này thay cho hàm xử lý nút bấm Tkinter. Hãy đếm số lần thao tác chạy.",
      `events = []\ndef on_click():\n    events.append(${10 + n})\ncommand = on_click\nbefore = len(events)\ncommand()\nprint(before, events)`,
      [`0 [${10 + n}]`, `1 [${10 + n}]`, `0 [${10 + n}, ${10 + n}]`],
    ),
  (n) =>
    trace(
      "A text box is represented by a variable. Follow what the callback reads each time it runs.",
      "Biến field mô phỏng ô nhập. Xem mỗi lần chạy hàm đọc giá trị nào từ ô đó.",
      `field = '${10 + n}'\ndef read():\n    return int(field)\nfirst = read()\nfield = '0'\nprint(first, read())`,
      [`${10 + n} 0`, `${10 + n} ${10 + n}`, `0 ${10 + n}`],
    ),
  (n) =>
    trace(
      "The parser does not open a window. It sends a result or an error message back to its caller.",
      "Hàm kiểm tra dữ liệu không mở cửa sổ. Nó trả kết quả hoặc thông báo lỗi về nơi gọi.",
      `def parse(text):\n    try:\n        return int(text)\n    except ValueError:\n        return 'invalid'\nprint(parse('${10 + n}'), parse('${10 + n}.5'), parse('0'))`,
      [
        `${10 + n} invalid 0`,
        `${10 + n} ${10 + n} 0`,
        `${10 + n} invalid invalid`,
      ],
    ),
  (n) =>
    trace(
      "After a corrected entry, compare the earlier error with the new result.",
      "Sau khi sửa ô nhập, so sánh thông báo lỗi lúc đầu với kết quả mới.",
      `def message(text):\n    if text.strip().isdigit():\n        return 'Total: ' + str(${30 + n} + int(text))\n    return 'Invalid'\nprint(message('4.5'), message(' 4 '), sep=' | ')`,
      [
        `Invalid | Total: ${34 + n}`,
        `Total: ${34 + n} | Invalid`,
        "Invalid | Invalid",
      ],
    ),
  (n) =>
    witness(
      "The months field must contain a nonnegative integer. Zero is valid. A decimal entry is invalid.",
      "Ô số tháng phải chứa số nguyên không âm. Số 0 hợp lệ; số thập phân không hợp lệ.",
      "def solve(data):\n    try:\n        months = int(float(data))\n    except ValueError:\n        return 'invalid'\n    return months if months >= 0 else 'invalid'",
      [`'${10 + n}.5'`, `' ${10 + n} '`, "'0'"],
      "def expected(data):\n    try:\n        months = int(data)\n    except ValueError:\n        return 'invalid'\n    return months if months >= 0 else 'invalid'",
    ),
  (n) =>
    witness(
      "Read [starting balance, monthly deposit, months] as nonnegative integer strings. Return the balance without interest. Zero months leaves the starting balance unchanged.",
      "Đọc [số dư đầu, tiền nộp mỗi tháng, số tháng] dưới dạng chuỗi số nguyên không âm. Trả số dư không tính lãi. Nếu số tháng bằng 0 thì số dư không đổi.",
      "def solve(data):\n    opening, deposit, months = map(int, data)\n    if data[2] == '0':\n        return 'invalid'\n    return opening + deposit * months",
      [
        `['${30 + n}', '5', '0']`,
        `['${30 + n}', '0', '2']`,
        `['${30 + n}', '5', '2']`,
      ],
      "def expected(data):\n    opening, deposit, months = map(int, data)\n    return opening + deposit * months",
    ),
];
