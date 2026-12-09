import { trace, witness, type SectionEvidence } from "./bank-evidence-types";

export const stringsEvidence: SectionEvidence = [
  (n) =>
    trace(
      "A branch code contains outer spaces and a transaction ID with leading zeros.",
      "Mã chi nhánh có khoảng trắng hai đầu; mã giao dịch có số 0 ở đầu.",
      `branch, item = ' Hn - 00${10 + n} '.split('-', 1)\nprint(branch.strip().upper(), item.strip())`,
      [`HN 00${10 + n}`, `HN ${10 + n}`, `Hn 00${10 + n}`],
    ),
  (n) =>
    trace(
      "The description may contain more than one separator. This program splits a maximum of one time.",
      "Mô tả có thể chứa nhiều dấu phân cách. Đoạn mã chỉ tách tối đa một lần.",
      `id_, description = 'TX${10 + n}|card|refund'.split('|', 1)\nprint(id_, description)`,
      [
        `TX${10 + n} card|refund`,
        `TX${10 + n} card`,
        `TX${10 + n}|card refund`,
      ],
    ),
  (n) =>
    trace(
      "The report replaces padding spaces with dots so you can count them.",
      "Báo cáo thay khoảng trắng do căn lề bằng dấu chấm để dễ đếm.",
      `code = '00${10 + n}'\nqty = ${10 + n}\nprint(f'{code}:{qty:>4}'.replace(' ', '.'))`,
      [
        `00${10 + n}:..${10 + n}`,
        `00${10 + n}:00${10 + n}`,
        `${10 + n}:..${10 + n}`,
      ],
    ),
  (n) =>
    trace(
      "Observe the difference between an exact prefix removal and trimming a set of characters.",
      "Phân biệt bỏ một tiền tố chính xác với cắt các ký tự thuộc một tập.",
      `raw = 'TX-X${10 + n}'\nprint(raw.removeprefix('TX-'), raw.lstrip('TX-'))`,
      [`X${10 + n} ${10 + n}`, `${10 + n} X${10 + n}`, `X${10 + n} X${10 + n}`],
    ),
  (n) =>
    witness(
      "Clean both sides of the separator, uppercase the branch, and keep the identifier's digits unchanged.",
      "Bỏ khoảng trắng ở từng phần, viết hoa tên chi nhánh và giữ nguyên các chữ số của mã.",
      "def solve(data):\n    branch, identifier = data.split('-', 1)\n    return branch.strip().upper() + '-' + str(int(identifier))",
      [`' hn - 00${10 + n} '`, `' hn - ${10 + n} '`, `'CT-${50 + n}'`],
      "def expected(data):\n    branch, identifier = data.split('-', 1)\n    return branch.strip().upper() + '-' + identifier.strip()",
    ),
  (n) =>
    witness(
      "Only the branch is uppercased. Preserve the identifier's letter case and zeros.",
      "Chỉ viết hoa tên chi nhánh. Giữ nguyên chữ hoa thường và số 0 của mã giao dịch.",
      "def solve(data):\n    return '-'.join(part.strip().upper() for part in data.split('-', 1))",
      [`' dn - a0${n} '`, `' dn - A0${n} '`, `' hn - 00${10 + n} '`],
      "def expected(data):\n    branch, identifier = data.split('-', 1)\n    return branch.strip().upper() + '-' + identifier.strip()",
    ),
];

export const listsEvidence: SectionEvidence = [
  (n) =>
    trace(
      "Balances are recorded after each transaction, including a recorded zero movement.",
      "Ghi số dư sau từng giao dịch, kể cả giao dịch có số tiền bằng 0.",
      `balance = ${30 + n}\npath = []\nfor amount in [5, -3, 0]:\n    balance += amount\n    path.append(balance)\nprint(path)`,
      [
        `[${35 + n}, ${32 + n}, ${32 + n}]`,
        `[${30 + n}, ${35 + n}, ${32 + n}]`,
        `[${35 + n}, ${32 + n}]`,
      ],
    ),
  (n) =>
    trace(
      "Copy the first two flows, then sort the copy. The input keeps its order.",
      "Sao chép hai dòng tiền đầu rồi sắp xếp bản sao. Đầu vào giữ thứ tự cũ.",
      `flows = [${20 + n}, -4, 3]\nfirst = flows[:2]\nfirst.sort()\nprint(flows, first)`,
      [
        `[${20 + n}, -4, 3] [-4, ${20 + n}]`,
        `[-4, ${20 + n}, 3] [-4, ${20 + n}]`,
        `[${20 + n}, -4, 3] [${20 + n}, -4]`,
      ],
    ),
  (n) =>
    trace(
      "The audit keeps a separate list of all flows, not a second name for the same list.",
      "Bản đối chiếu giữ một danh sách riêng, không chỉ đặt thêm tên cho cùng một danh sách.",
      `original = [${10 + n}, 0]\naudit = original.copy()\naudit.append(-2)\nprint(len(original), len(audit), sum(audit))`,
      [`2 3 ${8 + n}`, `3 3 ${8 + n}`, `2 2 ${10 + n}`],
    ),
  (n) =>
    trace(
      "Account totals are summed by group. The report prints the resulting list in group order.",
      "Cộng riêng từng nhóm tài khoản. In các tổng theo đúng thứ tự nhóm.",
      `groups = [[${10 + n}, -1], [], [0, 3]]\nprint([sum(rows) for rows in groups])`,
      [`[${9 + n}, 0, 3]`, `[${9 + n}, 3]`, `[${12 + n}, 0, 3]`],
    ),
  (n) =>
    witness(
      "Return one running balance after each signed flow, preserving the original order. Input is `[opening, flows]`.",
      "Trả số dư lũy kế sau từng dòng tiền có dấu và giữ nguyên thứ tự. Đầu vào là `[số dư đầu, danh sách dòng tiền]`.",
      "def solve(data):\n    balance, flows = data\n    return [balance + x for x in flows]",
      [`[${70 + n}, [5, -2]]`, `[${70 + n}, [-2]]`, `[${70 + n}, []]`],
      "def expected(data):\n    balance, flows = data\n    output = []\n    for x in flows:\n        balance += x\n        output.append(balance)\n    return output",
    ),
  (n) =>
    witness(
      "Return all running balances; a recorded zero still gets its own row. Input is `[opening, flows]`.",
      "Trả đủ số dư lũy kế; giao dịch 0 vẫn có một dòng. Đầu vào là `[số dư đầu, danh sách dòng tiền]`.",
      "def solve(data):\n    balance, flows = data\n    output = []\n    for x in flows:\n        if x:\n            balance += x\n            output.append(balance)\n    return output",
      [`[${70 + n}, [2, 0, -2]]`, `[${70 + n}, []]`, `[${70 + n}, [2, -2]]`],
      "def expected(data):\n    balance, flows = data\n    output = []\n    for x in flows:\n        balance += x\n        output.append(balance)\n    return output",
    ),
];

export const filesEvidence: SectionEvidence = [
  (n) =>
    trace(
      "The CSV has a quoted comma in its memo column. The final field is an amount in cents.",
      "CSV có dấu phẩy trong ghi chú đặt trong ngoặc kép. Cột cuối là số tiền tính theo xu.",
      `import csv\nrow = next(csv.reader(['TX${10 + n},"card, online",${30 + n}']))\nprint(len(row), row[2])`,
      [`3 ${30 + n}`, `4 ${30 + n}`, "3 online"],
    ),
  (n) =>
    trace(
      "Check whether a zero amount and a blank amount lead to the same count of valid rows.",
      "Kiểm tra số 0 và ô trống có cùng được tính là số tiền hợp lệ không.",
      `amounts = ['0', '', '-${10 + n}']\nvalid = [int(x) for x in amounts if x.strip()]\nprint(len(valid), sum(valid))`,
      [`2 -${10 + n}`, `1 -${10 + n}`, `3 -${10 + n}`],
    ),
  (n) =>
    trace(
      "Keep the first valid amount per ID. A repeated amount is not necessarily a repeated transaction.",
      "Giữ số tiền hợp lệ đầu tiên của mỗi mã. Số tiền lặp không đồng nghĩa giao dịch lặp.",
      `posted = {}\nfor key, amount in [('A',${10 + n}),('A',8),('B',${10 + n})]:\n    if key not in posted:\n        posted[key] = amount\nprint(len(posted), sum(posted.values()))`,
      [`2 ${20 + 2 * n}`, `2 ${18 + n}`, `3 ${28 + 2 * n}`],
    ),
  (n) =>
    trace(
      "Count invalid amounts separately from the signed total. An invalid row should not stop the scan.",
      "Đếm riêng dòng có số tiền lỗi rồi tính tổng có dấu. Không dừng khi gặp dòng lỗi.",
      `net, rejected = 0, 0\nfor text in ['${10 + n}', 'unknown', '-3']:\n    try:\n        net += int(text)\n    except ValueError:\n        rejected += 1\nprint(net, rejected)`,
      [`${7 + n} 1`, `${10 + n} 1`, `${13 + n} 0`],
    ),
  (n) =>
    witness(
      "The argument contains the header and one CSV row. Return its amount as an integer. Memos may contain quoted commas. In the answer, `\\n` marks the newline between header and row.",
      "Đối số chứa tiêu đề và một dòng CSV. Trả số tiền dưới dạng số nguyên. Ghi chú có thể chứa dấu phẩy trong ngoặc kép. Trong phương án, `\\n` là ký hiệu xuống dòng giữa tiêu đề và dữ liệu.",
      "def solve(data):\n    return int(data.splitlines()[1].split(',')[2])",
      [
        JSON.stringify(`id,memo,amount\nA,"x, y",${10 + n}`),
        JSON.stringify(`id,memo,amount\nA,plain,${10 + n}`),
        JSON.stringify(`id,memo,amount\nA,plain,-${8 + n}`),
      ],
      'def expected(data):\n    import csv\n    from io import StringIO\n    return int(next(csv.DictReader(StringIO(data)))["amount"])',
    ),
  (n) =>
    witness(
      "The input is a list of parsed amount strings. Sum signed known amounts; skip blanks. A duplicate number is still a separate row.",
      "Đầu vào là danh sách chuỗi số tiền đã đọc. Cộng các khoản có dấu đã biết; bỏ ô trống. Số tiền lặp vẫn là dòng riêng.",
      "def solve(data):\n    return sum({int(x) for x in data if x.strip()})",
      [
        `['${11 + n}', '${11 + n}', '']`,
        `['${11 + n}', '', '-${7 + n}']`,
        `['0', '', '${6 + n}']`,
      ],
      "def expected(data):\n    return sum(int(x) for x in data if x.strip())",
    ),
];

export const tkinterEvidence: SectionEvidence = [
  (n) =>
    trace(
      "This calculation is independent of the window. The entry values begin as strings.",
      "Phép tính chạy độc lập với cửa sổ. Dữ liệu trong ô nhập ban đầu là chuỗi.",
      `opening, deposit, months = '${30 + n}', '8', '2'\nprint(int(opening) + int(deposit)*int(months))`,
      [`${46 + n}`, `${38 + n}`, `${62 + n}`],
    ),
  (n) =>
    trace(
      "The program refuses a fractional number of months rather than silently truncating it.",
      "Chương trình không nhận số tháng lẻ và không âm thầm cắt phần thập phân.",
      `fields = ['${30 + n}', '3.5']\ntry:\n    start, months = map(int, fields)\n    print(start + 5*months)\nexcept ValueError:\n    print('invalid')`,
      ["invalid", `${45 + n}`, `${30 + n}`],
    ),
  (n) =>
    trace(
      "A helper returns a label without opening a graphical window. Zero months is valid.",
      "Hàm phụ trả nội dung nhãn mà không mở cửa sổ. Số tháng bằng 0 vẫn hợp lệ.",
      `def label(opening, deposit, months):\n    return f"Balance: {opening + deposit * months}"\n\nprint(label(${20 + n}, 8, 0))`,
      [`Balance: ${20 + n}`, `Balance: ${28 + n}`, "Balance: 0"],
    ),
  (n) =>
    trace(
      "Assigning a function to a callback is not the same as calling it immediately.",
      "Gán hàm làm hàm xử lý sự kiện không giống gọi hàm ngay lúc gán.",
      `def calculate():\n    print(${10 + n})\n\ncallback = calculate\nprint('ready', end=' / ')\ncallback()`,
      [`ready / ${10 + n}`, `${10 + n} / ready`, "ready"],
    ),
  (n) =>
    witness(
      "Receive three text fields `[opening, deposit, months]`. Accept nonnegative integer values only, with whitespace allowed. Return `'invalid'` for a negative field.",
      "Nhận ba ô văn bản `[số dư đầu, tiền nộp, số tháng]`. Chỉ nhận số nguyên không âm, cho phép khoảng trắng. Trả `'invalid'` nếu có số âm.",
      "def solve(data):\n    try:\n        opening, deposit, months = map(int, data)\n        return opening + deposit * months\n    except ValueError:\n        return 'invalid'",
      [
        `['${100 + n}', '-1', '3']`,
        `[' ${100 + n} ', '1', '3']`,
        `['${100 + n}', 'x', '3']`,
      ],
      "def expected(data):\n    try:\n        opening, deposit, months = map(int, data)\n    except ValueError:\n        return 'invalid'\n    return opening + deposit * months if min(opening, deposit, months) >= 0 else 'invalid'",
    ),
  (n) =>
    witness(
      "Accept only nonnegative integers, not decimal text such as `'2.5'`. The function should calculate without creating a window.",
      "Chỉ chấp nhận số nguyên không âm, không nhận chuỗi thập phân như `'2.5'`. Hàm phải tính được mà không tạo cửa sổ.",
      "def solve(data):\n    try:\n        opening, deposit, months = [int(float(x)) for x in data]\n    except ValueError:\n        return 'invalid'\n    return opening + deposit * months if min(opening, deposit, months) >= 0 else 'invalid'",
      [
        `['${100 + n}', '3', '2.5']`,
        `['${100 + n}', '3', '2']`,
        `['${100 + n}', 'x', '5']`,
      ],
      "def expected(data):\n    try:\n        opening, deposit, months = map(int, data)\n    except ValueError:\n        return 'invalid'\n    return opening + deposit * months if min(opening, deposit, months) >= 0 else 'invalid'",
    ),
];
