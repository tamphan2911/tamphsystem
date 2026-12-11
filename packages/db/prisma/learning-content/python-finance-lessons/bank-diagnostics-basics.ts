import { trace, witness, type SectionEvidence } from "./bank-evidence-types";

export const setupDiagnostics: SectionEvidence = [
  (n) =>
    trace(
      "A notebook cell takes a snapshot before the input is changed.",
      "Ô lệnh lưu giá trị cũ trước khi thay đổi dữ liệu đầu vào.",
      `opening = ${50 + n}\nsnapshot = opening\nopening += 8\nprint(snapshot, opening)`,
      [`${50 + n} ${58 + n}`, `${58 + n} ${58 + n}`, `${50 + n} ${50 + n}`],
    ),
  (n) =>
    trace(
      "The second print is on its own line of code. Read what is actually displayed.",
      "Lệnh print thứ hai nằm trên một dòng lệnh riêng. Hãy đọc đúng nội dung được in ra.",
      `deposit = ${10 + n}\nprint('Deposit:', end=' ')\nprint(deposit)`,
      [`Deposit: ${10 + n}`, `Deposit:${10 + n}`, `${10 + n} Deposit:`],
    ),
  (n) =>
    trace(
      "Read the statements in order; the old balance is printed before the assignment on the last line.",
      "Đọc các lệnh theo thứ tự: số dư cũ được in trước phép gán ở dòng cuối.",
      `balance = ${90 + n}\nprint(balance, balance - 5)\nbalance -= 9`,
      [`${90 + n} ${85 + n}`, `${81 + n} ${76 + n}`, `${90 + n} ${81 + n}`],
    ),
  (n) =>
    trace(
      "The last print is outside the if block. Follow the indented statements separately.",
      "Lệnh print cuối nằm ngoài khối if. Chú ý những dòng nào được thụt đầu dòng.",
      `cash = ${10 + n}\nif cash > ${10 + n}:\n    cash = 0\nprint('cash', cash)`,
      [`cash ${10 + n}`, "cash 0", `${10 + n} cash`],
    ),
  (n) =>
    witness(
      "Input is [opening balance, deposit, withdrawal]. Return the closing balance. Equal movements leave it unchanged.",
      "Đầu vào là [số dư đầu, tiền nộp, tiền rút]. Trả về số dư cuối. Nếu nộp và rút bằng nhau thì số dư không đổi.",
      "def solve(data):\n    opening, deposit, withdrawal = data\n    return opening + deposit",
      [`[${40 + n}, 5, 5]`, `[${40 + n}, 0, 0]`, `[${40 + n}, 9, 0]`],
      "def expected(data):\n    opening, deposit, withdrawal = data\n    return opening + deposit - withdrawal",
    ),
  (n) =>
    witness(
      "Return deposits minus withdrawals, not the total of all movements. Both amounts are nonnegative.",
      "Trả về tiền nộp trừ tiền rút, không phải tổng tiền nộp và tiền rút. Cả hai số tiền đều không âm.",
      "def solve(data):\n    deposit, withdrawal = data\n    return deposit + withdrawal",
      [`[${20 + n}, 3]`, `[${20 + n}, 0]`, "[0, 0]"],
      "def expected(data):\n    return data[0] - data[1]",
    ),
];

export const numbersDiagnostics: SectionEvidence = [
  (n) =>
    trace(
      "Convert the quantity and price before multiplying. The two fields arrive as text.",
      "Hai ô nhập trả về chuỗi. Hãy theo dõi việc đổi số lượng và đơn giá sang số trước phép nhân.",
      `units = '3'\nprice = '${12 + n}'\nprint(int(units) * int(price))`,
      [`${36 + 3 * n}`, `3${12 + n}`, `${12 + n}`.repeat(3)],
    ),
  (n) =>
    trace(
      "A cash box is packed into equal bundles. Print the number of complete bundles and the remainder.",
      "Chia tiền trong quỹ thành các bó bằng nhau. Chương trình in số bó đủ và số tiền còn lại.",
      `cash = ${102 + 5 * n}\nprint(cash // 5, cash % 5)`,
      [`${20 + n} 2`, `2 ${20 + n}`, `${21 + n} 2`],
    ),
  (n) =>
    trace(
      "Compare a numeric result with the text used to display it.",
      "So sánh kết quả dạng số với chuỗi dùng để hiển thị kết quả đó.",
      `amount = ${7 + n}.25\nshown = f'{amount:.1f}'\nprint(type(shown).__name__, shown)`,
      [`str ${7 + n}.2`, `float ${7 + n}.2`, `str ${7 + n}.25`],
    ),
  (n) =>
    trace(
      "Integer conversion is performed on the input string, not on a float.",
      "Chương trình gọi int trực tiếp với chuỗi nhập, không đổi qua số thực trước.",
      `text = '${3 + n}.0'\ntry:\n    print(int(text))\nexcept ValueError:\n    print('invalid', text)`,
      [`invalid ${3 + n}.0`, `${3 + n}`, `${3 + n}.0`],
    ),
  (n) =>
    witness(
      "Apply a percentage to the whole transaction, then round the fee down to a whole dong. Input is [value, percent].",
      "Tính phí theo tỷ lệ trên toàn bộ giá trị giao dịch, rồi làm tròn phí xuống đến đồng. Đầu vào là [giá trị, tỷ lệ phần trăm].",
      "def solve(data):\n    value, percent = data\n    return value * (percent // 100)",
      [`[${125 + n}, 3]`, `[${125 + n}, 0]`, "[0, 3]"],
      "def expected(data):\n    return data[0] * data[1] // 100",
    ),
  (n) =>
    witness(
      "Convert a whole-number string to an integer. Return 'invalid' for strings containing a decimal point.",
      "Đổi chuỗi biểu diễn số nguyên thành kiểu int. Nếu chuỗi có dấu chấm thập phân, trả về 'invalid'.",
      "def solve(data):\n    return int(float(data))",
      [`'${15 + n}.0'`, `'  ${15 + n}  '`, "'0'"],
      "def expected(data):\n    try:\n        return int(data)\n    except ValueError:\n        return 'invalid'",
    ),
];

export const controlDiagnostics: SectionEvidence = [
  (n) =>
    trace(
      "Only the first true branch of an if/elif chain runs.",
      "Trong chuỗi if/elif, chỉ nhánh đầu tiên có điều kiện đúng được thực hiện.",
      `amount = ${20 + n}\nif amount >= ${20 + n}:\n    print('review', amount)\nelif amount > 0:\n    print('posted', amount)`,
      [`review ${20 + n}`, `posted ${20 + n}`, "review 0"],
    ),
  (n) =>
    trace(
      "A negative amount skips the rest of the loop body.",
      "Khi gặp số tiền âm, chương trình bỏ qua các lệnh còn lại của lượt lặp đó.",
      `net = ${20 + n}\nfor amount in [4, -9, 2]:\n    if amount < 0:\n        continue\n    net += amount\nprint(net)`,
      [`${26 + n}`, `${17 + n}`, `${24 + n}`],
    ),
  (n) =>
    trace(
      "The limit appears in the list. Check whether the loop exits with break.",
      "Danh sách có khoản đúng bằng hạn mức. Hãy xem vòng lặp có thoát bằng break không.",
      `limit = ${30 + n}\nfor value in [limit - 1, limit]:\n    if value > limit:\n        print('over', value)\n        break\nelse:\n    print('none', limit)`,
      [`none ${30 + n}`, `over ${30 + n}`, `none ${29 + n}`],
    ),
  (n) =>
    trace(
      "The inner loop looks for a large value separately in each batch.",
      "Vòng lặp trong tìm một khoản lớn riêng cho từng lô giao dịch.",
      `cutoff = ${15 + n}\nfor batch in [[cutoff + 1, cutoff + 3], [0, cutoff + 2]]:\n    for value in batch:\n        if value > cutoff:\n            print(value, end=' ')\n            break`,
      [`${16 + n} ${17 + n}`, `${16 + n}`, `${16 + n} ${18 + n} ${17 + n}`],
    ),
  (n) =>
    witness(
      "Count each amount strictly greater than the limit. Input is [limit, amounts].",
      "Đếm từng khoản lớn hơn hạn mức. Đầu vào là [hạn mức, danh sách số tiền].",
      "def solve(data):\n    cap, values = data\n    return sum(value >= cap for value in values)",
      [
        `[${10 + n}, [${10 + n}]]`,
        `[${10 + n}, [${11 + n}]]`,
        `[${10 + n}, []]`,
      ],
      "def expected(data):\n    cap, values = data\n    return sum(value > cap for value in values)",
    ),
  (n) =>
    witness(
      "Return the index of the first amount above the limit, or -1 if none exceeds it. Number the positions from zero.",
      "Trả về vị trí khoản đầu tiên vượt hạn mức, hoặc -1 nếu không có khoản nào vượt. Đánh số vị trí từ 0.",
      "def solve(data):\n    cap, values = data\n    last = -1\n    for i, value in enumerate(values):\n        if value > cap:\n            last = i\n    return last",
      [
        `[${20 + n}, [${22 + n}, ${21 + n}]]`,
        `[${20 + n}, [0, ${21 + n}]]`,
        `[${20 + n}, [0, ${20 + n}]]`,
      ],
      "def expected(data):\n    cap, values = data\n    return next((i for i, value in enumerate(values) if value > cap), -1)",
    ),
];

export const functionsDiagnostics: SectionEvidence = [
  (n) =>
    trace(
      "The return value goes to the caller. A printed value would not.",
      "Giá trị sau return được gửi về nơi gọi hàm. Lệnh print không thay thế được việc đó.",
      `def net(receipts, costs):\n    return receipts - costs\nreported = net(${20 + n}, 5)\nprint(reported, reported + 1)`,
      [`${15 + n} ${16 + n}`, `${15 + n} ${15 + n}`, `${25 + n} ${26 + n}`],
    ),
  (n) =>
    trace(
      "An omitted argument and an explicit zero are two different calls.",
      "Bỏ qua đối số và truyền số 0 là hai cách gọi khác nhau.",
      `def payout(amount, fee=2):\n    return amount - fee\nprint(payout(${20 + n}), payout(${20 + n}, fee=0))`,
      [`${18 + n} ${20 + n}`, `${18 + n} ${18 + n}`, `${20 + n} ${18 + n}`],
    ),
  (n) =>
    trace(
      "The parameter is local. Compare the returned number with the caller's variable.",
      "Tham số thuộc phạm vi của hàm. So sánh giá trị trả về với biến ở nơi gọi.",
      `balance = ${50 + n}\ndef post(balance):\n    balance += 4\n    return balance\nprint(post(balance), balance)`,
      [`${54 + n} ${50 + n}`, `${54 + n} ${54 + n}`, `${50 + n} ${54 + n}`],
    ),
  (n) =>
    trace(
      "The sort key ranks by magnitude, but the list still contains the original signed values.",
      "Khóa sắp xếp dùng độ lớn, nhưng các phần tử trong kết quả vẫn giữ dấu ban đầu.",
      `flows = [${12 + n}, -${20 + n}, 0]\nprint(sorted(flows, key=abs))`,
      [
        `[0, ${12 + n}, -${20 + n}]`,
        `[-${20 + n}, 0, ${12 + n}]`,
        `[0, ${12 + n}, ${20 + n}]`,
      ],
    ),
  (n) =>
    witness(
      "Input is [opening, monthly_deposit, months]. A helper should return a balance the caller can use. Here, find the call where the shown wrapper does not return the required balance.",
      "Đầu vào là [số dư đầu, tiền nộp mỗi tháng, số tháng]. Hàm phụ cần trả số dư để nơi gọi dùng tiếp. Chọn dữ liệu khiến hàm bên ngoài không trả đúng số dư.",
      "def solve(data):\n    def closing(opening, monthly, months):\n        print(opening + monthly * months)\n    opening, monthly, months = data\n    if months == 0 or monthly == 0:\n        return opening\n    return closing(opening, monthly, months)",
      [`[${40 + n}, 5, 2]`, `[${40 + n}, 5, 0]`, `[${40 + n}, 0, 2]`],
      "def expected(data):\n    opening, monthly, months = data\n    return opening + monthly * months",
    ),
  (n) =>
    witness(
      "Input is [amount, fee]. None means use the default fee of 2; an explicit zero means no fee.",
      "Đầu vào là [số tiền, phí]. None nghĩa là dùng mức phí mặc định bằng 2; số 0 nghĩa là không thu phí.",
      "def solve(data):\n    amount, fee = data\n    return amount - (fee or 2)",
      [`[${40 + n}, 0]`, `[${40 + n}, None]`, `[${40 + n}, 5]`],
      "def expected(data):\n    amount, fee = data\n    return amount - (2 if fee is None else fee)",
    ),
];
