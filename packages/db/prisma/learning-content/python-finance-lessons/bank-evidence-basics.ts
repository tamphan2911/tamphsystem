import { trace, witness, type SectionEvidence } from "./bank-evidence-types";

export const setupEvidence: SectionEvidence = [
  (n) =>
    trace(
      "A cashier records a balance in thousand VND. Read the assignments in order.",
      "Nhân viên ghi số dư theo nghìn đồng. Đọc các lệnh gán theo thứ tự.",
      `opening = ${20 + n}\nbalance = opening\nbalance += 7\nprint(opening, balance)`,
      [`${20 + n} ${27 + n}`, `${27 + n} ${27 + n}`, `${27 + n} ${20 + n}`],
    ),
  (n) =>
    trace(
      "The value from the entry field is text, even though it contains digits.",
      "Giá trị lấy từ ô nhập là chuỗi dù chỉ chứa chữ số.",
      `entered = '${20 + n}'\nprint(entered + '5', int(entered) + 5)`,
      [`${20 + n}5 ${25 + n}`, `${25 + n} ${25 + n}`, `${20 + n}5 ${20 + n}5`],
    ),
  (n) =>
    trace(
      "The branch report captures the change before deducting the desk fee.",
      "Báo cáo ghi mức thay đổi trước khi trừ phí tại quầy.",
      `opening = ${100 + n}\nbalance = opening + 20\nchange = balance - opening\nbalance -= 5\nprint(change, balance)`,
      [`20 ${115 + n}`, `15 ${115 + n}`, `20 ${120 + n}`],
    ),
  (n) =>
    trace(
      "The first print is inside the program; the variable is then assigned a new value.",
      "Lệnh in đầu chạy trước, sau đó biến được gán giá trị mới.",
      `balance = ${30 + n}\nprint(balance, end=' / ')\nbalance = balance - 4\nprint(balance + 1)`,
      [
        `${30 + n} / ${27 + n}`,
        `${27 + n} / ${27 + n}`,
        `${30 + n} / ${26 + n}`,
      ],
    ),
  (n) =>
    witness(
      "The argument is `[opening, deposit, withdrawal]` in thousand VND. Withdrawals are nonnegative and must be subtracted.",
      "Đối số là `[số dư đầu, tiền nộp, tiền rút]`, đơn vị nghìn đồng. Tiền rút là số không âm và phải được trừ.",
      "def solve(data):\n    opening, deposit, withdrawal = data\n    return opening + deposit",
      [`[${80 + n}, 0, 7]`, `[${80 + n}, 7, 0]`, `[${81 + n}, 0, 0]`],
      "def expected(data):\n    opening, deposit, withdrawal = data\n    return opening + deposit - withdrawal",
    ),
  (n) =>
    witness(
      "The result must be closing balance, not net movement. Inputs are `[opening, deposits, withdrawals]`, all in thousand VND.",
      "Kết quả phải là số dư cuối kỳ, không phải dòng tiền ròng. Đầu vào là `[số dư đầu, tiền nộp, tiền rút]`, tính theo nghìn đồng.",
      "def solve(data):\n    _, deposits, withdrawals = data\n    return deposits - withdrawals",
      [`[${40 + n}, 5, 5]`, `[0, ${5 + n}, 5]`, `[0, 0, ${5 + n}]`],
      "def expected(data):\n    return data[0] + data[1] - data[2]",
    ),
];

export const numbersEvidence: SectionEvidence = [
  (n) =>
    trace(
      "A field stores quantity as text. The code compares repetition with multiplication.",
      "Cột số lượng lưu kiểu chuỗi. Đoạn mã so phép lặp chuỗi với phép nhân số.",
      `quantity = '${12 + n}'\nprint(quantity * 2, int(quantity) * 2)`,
      [
        `${12 + n}${12 + n} ${24 + 2 * n}`,
        `${24 + 2 * n} ${24 + 2 * n}`,
        `${12 + n}${12 + n} ${12 + n}${12 + n}`,
      ],
    ),
  (n) =>
    trace(
      "The first output counts complete bundles of five. The second counts remaining shares.",
      "Giá trị đầu đếm số lô đủ năm cổ phiếu. Giá trị sau đếm số cổ phiếu còn lẻ.",
      `shares = ${5 * n + 3}\nprint(shares // 5, shares % 5)`,
      [`${n} 3`, `${n + 1} 3`, `${n} 0`],
    ),
  (n) =>
    trace(
      "The fee rule rounds down only after multiplying amount by the percentage rate.",
      "Quy tắc phí chỉ lấy phần nguyên sau khi nhân số tiền với mức phần trăm.",
      `amount = ${149 + 100 * n}\nrate = 3\nprint(amount * rate // 100, amount * (rate // 100))`,
      [`${4 + 3 * n} 0`, `${5 + 3 * n} 0`, `0 ${4 + 3 * n}`],
    ),
  (n) =>
    trace(
      "The digit strings have no thousands separators. Read the types before reading the total.",
      "Hai chuỗi số không có dấu tách hàng nghìn. Xem kiểu dữ liệu trước khi xét tổng.",
      `a, b = '${10 + n}', '27'\nprint(a + b, int(a) + int(b), type(int(a)).__name__)`,
      [
        `${10 + n}27 ${37 + n} int`,
        `${37 + n} ${37 + n} int`,
        `${10 + n}27 ${37 + n} str`,
      ],
    ),
  (n) =>
    witness(
      "The fee in whole VND is `quantity * price * percent // 100`. Each argument item is a numeric string.",
      "Phí nguyên đồng bằng `số lượng * giá * phần trăm // 100`. Mỗi phần tử đầu vào là chuỗi số.",
      "def solve(data):\n    quantity, price, percent = map(int, data)\n    return quantity * price * (percent // 100)",
      [
        `['2', '${500 + n}', '3']`,
        `['2', '${500 + n}', '0']`,
        `['0', '${900 + n}', '3']`,
      ],
      "def expected(data):\n    quantity, price, percent = map(int, data)\n    return quantity * price * percent // 100",
    ),
  (n) =>
    witness(
      "Allocate whole VND per person by discarding the remainder, not by rounding to the nearest integer. The argument is `[total, people]`.",
      "Chia tiền theo đồng nguyên bằng cách bỏ phần dư, không làm tròn đến số nguyên gần nhất. Đối số là `[tổng tiền, số người]`.",
      "def solve(data):\n    total, people = data\n    return round(total / people)",
      [`[${4 * n + 3}, 4]`, `[${4 * n + 1}, 4]`, `[${4 * n + 4}, 4]`],
      "def expected(data):\n    total, people = data\n    return total // people",
    ),
];

export const controlEvidence: SectionEvidence = [
  (n) =>
    trace(
      "Only withdrawals strictly above the limit should be flagged.",
      "Chỉ gắn cờ khoản rút lớn hơn hạn mức.",
      `limit = ${10 + n}\namounts = [limit-1, limit, limit+1, limit+1]\nprint([i for i, x in enumerate(amounts) if x > limit])`,
      ["[2, 3]", "[1, 2, 3]", "[2]"],
    ),
  (n) =>
    trace(
      "A negative amount is a withdrawal; zero is recorded but is not a deposit.",
      "Số âm là khoản rút. Số 0 vẫn được ghi nhận nhưng không phải khoản nộp.",
      `for value in [0, ${1 + n}, -${2 + n}]:\n    if value > 0:\n        print('in', end=' ')\n    elif value == 0:\n        print('zero', end=' ')\n    else:\n        print('out', end=' ')`,
      ["zero in out", "in zero out", "out in zero"],
    ),
  (n) =>
    trace(
      "The review scans in file order and stops at the end marker, not at a zero.",
      "Bản rà soát đọc theo thứ tự tệp và dừng tại dấu kết thúc, không dừng khi gặp số 0.",
      `processed = []\nfor x in [${4 + n}, 0, ${5 + n}, 'end', 9]:\n    if x == 'end':\n        break\n    if x == 0:\n        continue\n    processed.append(x)\nprint(processed)`,
      [`[${4 + n}, ${5 + n}]`, `[${4 + n}]`, `[${4 + n}, 0, ${5 + n}]`],
    ),
  (n) =>
    trace(
      "A while loop posts 10 at the end of each month, stopping as soon as it meets or exceeds the target.",
      "Vòng while ghi nộp 10 vào cuối mỗi tháng, dừng ngay khi số dư đạt hoặc vượt mục tiêu.",
      `balance = ${7 + n}\nmonths = 0\nwhile balance < ${27 + n}:\n    balance += 10\n    months += 1\nprint(months, balance)`,
      [`2 ${27 + n}`, `3 ${37 + n}`, `2 ${17 + n}`],
    ),
  (n) =>
    witness(
      "Input is `[limit, withdrawals]`. The amount must be strictly greater to count.",
      "Đầu vào là `[hạn mức, các khoản rút]`. Chỉ đếm khoản lớn hơn hạn mức.",
      "def solve(data):\n    limit, withdrawals = data\n    return sum(x >= limit for x in withdrawals)",
      [
        `[${20 + n}, [${20 + n}]]`,
        `[${20 + n}, [${21 + n}]]`,
        `[${20 + n}, []]`,
      ],
      "def expected(data):\n    limit, withdrawals = data\n    return sum(x > limit for x in withdrawals)",
    ),
  (n) =>
    witness(
      "Count positive amounts in the whole list; zeros must not end the scan.",
      "Đếm số dương trong cả danh sách; số 0 không làm dừng vòng lặp.",
      "def solve(data):\n    count = 0\n    for x in data:\n        if x == 0:\n            break\n        count += x > 0\n    return count",
      [`[0, ${4 + n}]`, `[${4 + n}, 0, -1]`, `[-${4 + n}, 0]`],
      "def expected(data):\n    return sum(x > 0 for x in data)",
    ),
];

export const functionsEvidence: SectionEvidence = [
  (n) =>
    trace(
      "The caller stores the function's return value in `credit`.",
      "Nơi gọi hàm lưu giá trị trả về vào `credit`.",
      `def monthly(amount):\n    return amount + 2\n\ncredit = monthly(${10 + n})\nprint(credit, monthly(credit))`,
      [`${12 + n} ${14 + n}`, `${12 + n} ${12 + n}`, `${10 + n} ${12 + n}`],
    ),
  (n) =>
    trace(
      "Two calls omit and then override a default fee.",
      "Lần gọi đầu dùng phí mặc định; lần sau truyền phí khác.",
      `def net(amount, fee=2):\n    return amount - fee\n\nprint(net(${10 + n}), net(${10 + n}, fee=5))`,
      [`${8 + n} ${5 + n}`, `${8 + n} ${8 + n}`, `${12 + n} ${15 + n}`],
    ),
  (n) =>
    trace(
      "Printing in a function is not the same as returning to the caller.",
      "In bên trong hàm không giống trả giá trị cho nơi gọi.",
      `def fee(amount):\n    print(amount - 2, end=' / ')\n\nresult = fee(${8 + n})\nprint(result)`,
      [`${6 + n} / None`, `None / ${6 + n}`, `${6 + n} / ${6 + n}`],
    ),
  (n) =>
    trace(
      "An assignment inside the function uses a local name.",
      "Lệnh gán bên trong hàm dùng biến cục bộ.",
      `rate = ${3 + n}\ndef example(value):\n    rate = 2\n    return rate * value\n\nprint(example(4), rate)`,
      [`8 ${3 + n}`, `${12 + 4 * n} ${3 + n}`, "8 2"],
    ),
  (n) =>
    witness(
      "Return projected balance for `[opening, deposit, months]`. Deposit starts at the end of month one, so there is no deposit if months is zero.",
      "Trả số dư dự kiến cho `[số dư đầu, tiền nộp mỗi tháng, số tháng]`. Khoản đầu tiên đến cuối tháng một; số tháng bằng 0 thì chưa nộp.",
      "def solve(data):\n    opening, deposit, months = data\n    return opening + deposit * (months + 1)",
      [`[${15 + n}, 6, 0]`, `[${15 + n}, 0, 0]`, `[${15 + n}, 0, 4]`],
      "def expected(data):\n    opening, deposit, months = data\n    return opening + deposit * months",
    ),
  (n) =>
    witness(
      "Return the opening balance plus each deposit. Do not charge the opening balance again in each month.",
      "Cộng số dư đầu kỳ với các khoản nộp. Không cộng lặp số dư đầu cho mỗi tháng.",
      "def solve(data):\n    opening, deposit, months = data\n    return (opening + deposit) * months",
      [`[${70 + n}, 5, 2]`, `[0, ${5 + n}, 2]`, `[${70 + n}, 5, 1]`],
      "def expected(data):\n    return data[0] + data[1] * data[2]",
    ),
];
