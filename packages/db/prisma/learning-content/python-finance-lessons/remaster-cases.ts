type Text = readonly [en: string, vi: string];
type Test = readonly [input: unknown, output: unknown];
type Bug = readonly [python: string, reason: Text];

export type LedgerCase = {
  title: Text;
  topics: Text;
  contract: Text;
  explanation: Text;
  boundary: Text;
  reading: readonly [label: Text, path: string];
  solution: string;
  cases: readonly Test[];
  bugs: readonly Bug[];
};

export const py4eRoot = "https://www.py4e.com/html3/";
export const beginnerPythonTextbook = {
  author: "Charles R. Severance",
  title: "Python for Everybody: Exploring Data Using Python 3",
  edition: [
    "Python 3.12 revision (2024)",
    "Bản cập nhật cho Python 3.12 (2024)",
  ],
  url: "https://www.py4e.com/book",
} as const;

export const ledgerCases = {
  setup: {
    title: ["Reconcile a day's closing balance", "Đối chiếu số dư cuối ngày"],
    topics: [
      "Inputs, assignment, arithmetic, and the console",
      "Đầu vào, phép gán, phép tính và kết quả trên màn hình",
    ],
    contract: [
      "Receive [opening balance, deposits, withdrawals] in thousand VND. Deposits and withdrawals are nonnegative totals. Return the closing balance.",
      "Nhận [số dư đầu ngày, tổng tiền nộp, tổng tiền rút], cùng tính bằng nghìn đồng. Tiền nộp và tiền rút đều được ghi bằng số không âm. Trả về số dư cuối ngày.",
    ],
    explanation: [
      "The opening balance already belongs to the account. A deposit increases it; a withdrawal decreases it. In the first row, add 120 to 500 to get 620, then subtract 80. The assignment to a named variable and printing that variable are separate operations.",
      "Tài khoản đã có 500 nghìn đồng đầu ngày. Khi khách nộp 120 nghìn đồng, số dư lên 620 nghìn đồng; rút thêm 80 nghìn đồng thì còn 540 nghìn đồng. Gán kết quả cho biến và in giá trị của biến là hai việc khác nhau.",
    ],
    boundary: [
      "When deposits and withdrawals happen to be equal, the result equals the opening balance. That case alone cannot detect a program that ignores both movements.",
      "Nếu tiền nộp bằng tiền rút, số dư cuối ngày bằng số dư đầu ngày. Chỉ thử trường hợp này thì không phát hiện được chương trình bỏ qua cả hai khoản.",
    ],
    reading: [
      ["Writing a program", "Viết và chạy một chương trình"],
      "01-intro#writing-a-program",
    ],
    solution:
      "opening, deposits, withdrawals = data\nreturn opening + deposits - withdrawals",
    cases: [
      [[500, 120, 80], 540],
      [[500, 0, 45], 455],
      [[300, 70, 0], 370],
      [[240, 60, 60], 240],
      [[0, 0, 0], 0],
    ],
    bugs: [
      [
        "return data[0] + data[1] + data[2]",
        ["Adds withdrawals to the account.", "Cộng tiền rút vào số dư."],
      ],
      [
        "return data[0] - data[1] + data[2]",
        [
          "Reverses both cash movements.",
          "Đảo dấu cả khoản nộp lẫn khoản rút.",
        ],
      ],
      [
        "return data[0] + data[1]",
        ["Ignores withdrawals.", "Bỏ qua tiền rút."],
      ],
      [
        "return data[1] - data[2]",
        [
          "Reports the change, not the balance.",
          "Chỉ tính phần thay đổi, không tính số dư.",
        ],
      ],
      [
        "return data[0]",
        ["Ignores both cash movements.", "Bỏ qua cả tiền nộp lẫn tiền rút."],
      ],
    ],
  },
  numbers: {
    title: [
      "Calculate a whole-dong trading fee",
      "Tính phí giao dịch đến đơn vị đồng",
    ],
    topics: [
      "Integers, numeric conversion, rates, and order of operations",
      "Số nguyên, chuyển kiểu, tỷ lệ phần trăm và thứ tự tính",
    ],
    contract: [
      "Receive [quantity, price per share in VND, fee rate (%)] as three integer strings with no thousands separators. Return the variable fee in whole VND, rounded down. All three inputs are nonnegative.",
      "Nhận ba chuỗi biểu diễn số nguyên [số cổ phiếu, giá mỗi cổ phiếu (đồng), mức phí (%)], không có dấu tách hàng nghìn. Tính riêng phần phí theo tỷ lệ và làm tròn xuống đến đồng. Ba đầu vào đều không âm.",
    ],
    explanation: [
      "Convert the three strings to integers. For 3 shares at 12,550 VND, the trade value is 37,650 VND. Multiplying by the fee rate of 2 and then dividing by 100 gives 753 VND.",
      "Đổi cả ba chuỗi sang số nguyên. Ba cổ phiếu, mỗi cổ phiếu giá 12.550 đồng, có giá trị giao dịch 37.650 đồng. Nhân với 2 rồi chia 100, ta được 753 đồng tiền phí.",
    ],
    boundary: [
      "Apply floor division last. Using rate // 100 first makes any rate below 100% zero. A zero-rate test does not expose that mistake.",
      "Dùng phép chia lấy phần nguyên ở bước cuối. Nếu tính rate // 100 trước, mọi mức phí dưới 100% đều thành 0. Chỉ thử mức phí 0% sẽ không thấy lỗi.",
    ],
    reading: [
      ["Order of operations", "Thứ tự thực hiện phép tính"],
      "02-variables#order-of-operations",
    ],
    solution:
      "quantity, price, rate = map(int, data)\nreturn quantity * price * rate // 100",
    cases: [
      [["3", "12550", "2"], 753],
      [["2", "1499", "3"], 89],
      [["12", "2000", "0"], 0],
      [["0", "2000", "7"], 0],
      [["1", "130", "8"], 10],
    ],
    bugs: [
      [
        "return int(data[0]) * int(data[1]) * (int(data[2]) // 100)",
        [
          "Truncates the rate before multiplying.",
          "Chia lấy phần nguyên quá sớm, làm mất tỷ lệ phí.",
        ],
      ],
      [
        "return int(data[1]) * int(data[2]) // 100",
        [
          "Computes the fee on one share only.",
          "Chỉ tính phí trên một cổ phiếu.",
        ],
      ],
      [
        "return int(data[0]) * int(data[1])",
        [
          "Returns the trade value rather than the fee.",
          "Trả về giá trị giao dịch thay vì tiền phí.",
        ],
      ],
      [
        "return int(data[0]) * int(data[1]) * int(data[2])",
        [
          "Never converts the percent to a fraction.",
          "Chưa chia 100 để đổi phần trăm sang tỷ lệ.",
        ],
      ],
      [
        "return round(int(data[0]) * int(data[1]) * int(data[2]) / 100)",
        [
          "Rounds to the nearest dong, not down.",
          "Làm tròn đến đồng gần nhất thay vì làm tròn xuống.",
        ],
      ],
    ],
  },
  control: {
    title: [
      "Flag withdrawals above a limit",
      "Đánh dấu khoản rút vượt hạn mức",
    ],
    topics: [
      "Branch conditions, loops, and counters",
      "Điều kiện rẽ nhánh, vòng lặp và biến đếm",
    ],
    contract: [
      "Receive [limit, list of withdrawals], all in thousand VND. Count amounts strictly greater than the limit. An amount exactly at the limit is allowed.",
      "Nhận [hạn mức, danh sách khoản rút], cùng tính bằng nghìn đồng. Đếm khoản rút lớn hơn hạn mức. Khoản đúng bằng hạn mức vẫn được phép.",
    ],
    explanation: [
      "Start the counter at zero outside the loop. With a 100 limit, 80 leaves the count at zero, 100 still leaves it at zero, and each 120 increases it by one. The two 120 entries represent separate withdrawals.",
      "Đặt biến đếm bằng 0 trước khi duyệt danh sách. Với hạn mức 100, khoản 80 và khoản 100 không làm tăng số đếm. Mỗi khoản 120 làm số đếm tăng 1; hai khoản cùng giá trị vẫn là hai giao dịch.",
    ],
    boundary: [
      "An empty list is a valid day with no observed withdrawals. The loop runs zero times and returns zero.",
      "Danh sách rỗng là một ngày không có khoản rút nào. Vòng lặp không chạy lần nào và kết quả là 0.",
    ],
    reading: [
      ["Counting in a loop", "Dùng vòng lặp để đếm"],
      "05-iterations#loop-patterns",
    ],
    solution:
      "limit, withdrawals = data\ncount = 0\nfor amount in withdrawals:\n    if amount > limit:\n        count += 1\nreturn count",
    cases: [
      [[100, [80, 100, 120, 120]], 2],
      [[25, [25, 25]], 0],
      [[80, [81, 10, 90]], 2],
      [[50, []], 0],
      [[5, [6, 7, 8]], 3],
    ],
    bugs: [
      [
        "return sum(n >= data[0] for n in data[1])",
        [
          "Counts withdrawals exactly at the limit.",
          "Tính cả khoản rút đúng bằng hạn mức.",
        ],
      ],
      [
        "return sum(n < data[0] for n in data[1])",
        ["Counts withdrawals below the limit.", "Đếm khoản dưới hạn mức."],
      ],
      [
        "return sum(n for n in data[1] if n > data[0])",
        [
          "Totals money instead of counting withdrawals.",
          "Cộng số tiền thay vì đếm giao dịch.",
        ],
      ],
      [
        "return len({n for n in data[1] if n > data[0]})",
        [
          "Counts equal amounts only once.",
          "Hai giao dịch cùng số tiền chỉ được đếm một lần.",
        ],
      ],
      [
        "return int(any(n > data[0] for n in data[1]))",
        [
          "Only checks whether at least one withdrawal exceeds the limit.",
          "Chỉ kiểm tra có khoản vượt hạn mức hay không.",
        ],
      ],
    ],
  },
  functions: {
    title: [
      "Reuse a monthly balance function",
      "Dùng lại hàm tính số dư tháng",
    ],
    topics: [
      "Function parameters, return values, and repeat calls",
      "Tham số, giá trị trả về và cách gọi hàm nhiều lần",
    ],
    contract: [
      "Receive [opening balance, monthly deposit, number of months], using thousand VND and whole months. Return the closing balance with no interest. Write the calculation in a helper with three parameters, and return the helper's result.",
      "Nhận [số dư đầu kỳ, khoản nộp mỗi tháng, số tháng], với tiền tính bằng nghìn đồng và số tháng là số nguyên. Trả về số dư cuối kỳ, không tính lãi. Viết một hàm phụ có ba tham số rồi trả về kết quả của hàm đó.",
    ],
    explanation: [
      "The helper takes the starting balance and the deposit schedule, not values from a prior run. Three deposits of 20 add 60 to a balance of 100. Returning 160 lets the caller use it in another calculation.",
      "Hàm nhận số dư ban đầu và thông tin về các khoản nộp, không lấy dữ liệu từ lần chạy trước. Nộp 20 nghìn đồng mỗi tháng trong ba tháng thì tăng 60 nghìn đồng. Hàm trả về 160 để phần gọi hàm có thể dùng tiếp trong phép tính khác.",
    ],
    boundary: [
      "With zero months, no deposit has happened. The result must be the original balance, even with a positive monthly deposit.",
      "Nếu số tháng bằng 0 thì chưa có khoản nộp nào. Kết quả vẫn là số dư ban đầu, kể cả khi mức nộp mỗi tháng lớn hơn 0.",
    ],
    reading: [
      ["Parameters and arguments", "Tham số và đối số khi gọi hàm"],
      "04-functions#parameters-and-arguments",
    ],
    solution:
      "def closing(opening, monthly, months):\n    return opening + monthly * months\nreturn closing(*data)",
    cases: [
      [[100, 20, 3], 160],
      [[280, 35, 0], 280],
      [[0, 15, 4], 60],
      [[88, 0, 2], 88],
      [[150, 25, 1], 175],
    ],
    bugs: [
      [
        "return data[0] + data[1]",
        [
          "Posts one deposit regardless of the number of months.",
          "Luôn cộng một khoản nộp dù số tháng thay đổi.",
        ],
      ],
      [
        "return (data[0] + data[1]) * data[2]",
        [
          "Counts the opening balance again each month.",
          "Cộng lặp số dư ban đầu theo số tháng.",
        ],
      ],
      [
        "return data[1] * data[2]",
        [
          "Reports deposits only, not the closing balance.",
          "Chỉ tính tiền nộp, chưa tính số dư cuối kỳ.",
        ],
      ],
      [
        "print(data[0] + data[1] * data[2])",
        [
          "Prints the answer but returns None to the caller.",
          "In kết quả nhưng không trả giá trị cho nơi gọi hàm.",
        ],
      ],
      [
        "return data[0] + data[1] * (data[2] + 1)",
        [
          "Posts an extra deposit before the schedule starts.",
          "Tính thừa một khoản nộp trước khi bắt đầu kỳ hạn.",
        ],
      ],
    ],
  },
  strings: {
    title: [
      "Clean transaction labels without losing zeros",
      "Chuẩn hóa mã giao dịch mà không mất số 0 đầu",
    ],
    topics: [
      "String methods, separators, and identifiers",
      "Phương thức xử lý chuỗi, dấu phân cách và mã định danh",
    ],
    contract: [
      "Receive one string containing a branch and a transaction code separated by one hyphen. Strip outer whitespace from both parts, capitalize the branch, preserve the transaction code as text, and return the normalized label.",
      "Nhận một chuỗi gồm tên chi nhánh và mã giao dịch, ngăn cách bằng một dấu gạch ngang. Bỏ khoảng trắng ở hai đầu từng phần, viết hoa tên chi nhánh, giữ mã giao dịch dưới dạng chuỗi và trả về mã đã chuẩn hóa.",
    ],
    explanation: [
      "For ' hcm - 0042 ', split once at the hyphen. Clean each side independently, then join HCM and 0042. Converting the second field to a number would lose the leading zeros.",
      "Với ' hcm - 0042 ', tách chuỗi tại dấu gạch ngang. Bỏ khoảng trắng ở từng phần, đổi hcm thành HCM rồi ghép lại với 0042. Nếu đổi 0042 sang số, hai số 0 đầu sẽ mất.",
    ],
    boundary: [
      "'0000' is still a valid identifier and must remain four characters. A test with '458' cannot detect loss of leading zeros.",
      "'0000' vẫn là một mã hợp lệ và phải giữ đủ bốn ký tự. Thử với '458' thì không phát hiện được lỗi mất số 0 ở đầu.",
    ],
    reading: [
      ["String methods", "Các phương thức xử lý chuỗi"],
      "06-strings#string-methods",
    ],
    solution:
      "branch, identifier = data.split('-', 1)\nreturn branch.strip().upper() + '-' + identifier.strip()",
    cases: [
      [" hcm - 0042 ", "HCM-0042"],
      ["hn-0000", "HN-0000"],
      [" DN-458 ", "DN-458"],
      ["ct - 05", "CT-05"],
      ["HUE-09", "HUE-09"],
    ],
    bugs: [
      [
        "return data.strip().upper()",
        [
          "Leaves whitespace next to the separator.",
          "Vẫn còn khoảng trắng sát dấu gạch ngang.",
        ],
      ],
      [
        "return data.split('-')[0].strip().upper() + '-' + str(int(data.split('-')[1]))",
        [
          "Drops leading zeros by converting the identifier to int.",
          "Đổi mã sang int làm mất số 0 ở đầu.",
        ],
      ],
      [
        "return '-'.join(part.strip() for part in data.split('-'))",
        ["Does not capitalize the branch.", "Chưa viết hoa tên chi nhánh."],
      ],
      [
        "return data.split('-')[1].strip()",
        ["Drops the branch from the label.", "Bỏ mất tên chi nhánh khỏi mã."],
      ],
      [
        "return '-'.join(part.strip().upper() for part in reversed(data.split('-')))",
        [
          "Reverses the branch and identifier fields.",
          "Đảo vị trí tên chi nhánh và mã giao dịch.",
        ],
      ],
    ],
  },
  lists: {
    title: [
      "Report the balance after every transaction",
      "Theo dõi số dư sau từng giao dịch",
    ],
    topics: [
      "List order, append, and running totals",
      "Thứ tự trong danh sách, append và số dư lũy kế",
    ],
    contract: [
      "Receive [opening balance, list of signed cash flows in date order], in thousand VND. Return a list with one balance after each flow, in the same order. Positive amounts are deposits and negative amounts are withdrawals.",
      "Nhận [số dư đầu kỳ, danh sách dòng tiền có dấu theo thứ tự ngày], cùng tính bằng nghìn đồng. Trả về danh sách số dư sau từng giao dịch, giữ nguyên thứ tự. Số dương là tiền nộp; số âm là tiền rút.",
    ],
    explanation: [
      "Starting at 100, a deposit of 25 gives 125. A withdrawal of 40 brings it to 85. A final zero flow leaves the balance at 85 but still has a row in the output.",
      "Từ 100 nghìn đồng, nộp 25 nghìn thì số dư là 125 nghìn đồng. Rút 40 nghìn thì còn 85 nghìn đồng. Dòng cuối có số tiền bằng 0 nên số dư không đổi, nhưng vẫn phải có một kết quả cho dòng đó.",
    ],
    boundary: [
      "Do not include the opening balance in the returned list. When there are no flows, return an empty list.",
      "Không đưa số dư đầu kỳ vào danh sách kết quả. Không có giao dịch thì trả về danh sách rỗng.",
    ],
    reading: [
      ["Traversing a list", "Duyệt các phần tử của danh sách"],
      "08-lists#traversing-a-list",
    ],
    solution:
      "balance, flows = data\nresult = []\nfor flow in flows:\n    balance += flow\n    result.append(balance)\nreturn result",
    cases: [
      [
        [100, [25, -40, 0]],
        [125, 85, 85],
      ],
      [[80, []], []],
      [[35, [-50]], [-15]],
      [
        [10, [5, 5]],
        [15, 20],
      ],
      [
        [20, [-8, 5]],
        [12, 17],
      ],
    ],
    bugs: [
      [
        "return [data[0] + n for n in data[1]]",
        [
          "Restarts the balance at the opening value for each flow.",
          "Mỗi giao dịch lại bắt đầu từ số dư đầu kỳ.",
        ],
      ],
      [
        "return [data[0] + sum(data[1])]",
        [
          "Returns one final result instead of a balance after each flow.",
          "Chỉ trả về số dư cuối cùng, không theo dõi từng giao dịch.",
        ],
      ],
      [
        "return [data[0] + sum(data[1][:i]) for i in range(len(data[1]))]",
        [
          "Records the balance before each flow.",
          "Ghi số dư trước mỗi giao dịch thay vì sau giao dịch.",
        ],
      ],
      [
        "return [data[0] + sum(data[1][:i+1]) for i, n in enumerate(data[1]) if n != 0]",
        ["Drops rows with a zero flow.", "Bỏ mất dòng có giao dịch bằng 0."],
      ],
      [
        "return [data[0] - sum(data[1][:i+1]) for i in range(len(data[1]))]",
        ["Reverses the sign of every flow.", "Đảo dấu mọi dòng tiền."],
      ],
    ],
  },
  files: {
    title: [
      "Read and reconcile a CSV ledger",
      "Đọc và đối chiếu sổ giao dịch dạng CSV",
    ],
    topics: [
      "CSV headers, text streams, and missing amounts",
      "Tiêu đề cột CSV, dữ liệu dạng văn bản và số tiền còn thiếu",
    ],
    contract: [
      "Receive CSV text with the headers account,amount,note. Sum all nonblank signed amount values in whole VND. Blank means unknown; skip it, but accept a recorded zero. Return zero when there are no known amounts. Notes may contain quoted commas.",
      "Nhận nội dung CSV với ba cột account,amount,note. Cộng các số tiền có dấu ở cột amount, tính bằng đồng. Bỏ qua ô trống vì chưa biết số tiền, nhưng vẫn chấp nhận số 0 đã ghi. Nếu không có khoản nào biết số tiền thì trả về 0. Ghi chú có thể chứa dấu phẩy trong ngoặc kép.",
    ],
    explanation: [
      "A CSV parser reads the header and separates fields without treating a comma inside a quoted note as a boundary. The first input has +420, an unknown value, and -120. Only the two recorded values contribute to 300.",
      "Trình đọc CSV sử dụng dòng tiêu đề và không tách cột tại dấu phẩy nằm trong ghi chú có ngoặc kép. Ví dụ đầu có khoản +420, một ô trống và khoản -120. Chỉ cộng hai khoản đã biết, được 300 đồng.",
    ],
    boundary: [
      "A file with only a header still has the right columns; there are just no records. A row with no amount is different from a row with the amount 0.",
      "Tệp chỉ có tiêu đề vẫn đúng định dạng nhưng chưa có giao dịch. Dòng chưa biết số tiền khác với dòng đã ghi số tiền bằng 0.",
    ],
    reading: [
      [
        "csv.DictReader: read rows by column name",
        "csv.DictReader: đọc từng dòng theo tên cột",
      ],
      "https://docs.python.org/3.12/library/csv.html#csv.DictReader",
    ],
    solution:
      "import csv\nfrom io import StringIO\nrows = csv.DictReader(StringIO(data))\nreturn sum(int(row['amount']) for row in rows if row['amount'].strip())",
    cases: [
      [
        'account,amount,note\n0007,420,"Transfer, morning"\n0007,,Missing\n0011,-120,Refund',
        300,
      ],
      ["account,amount,note\nA,0,Recorded\nB,,Missing", 0],
      ["account,amount,note", 0],
      ["account,amount,note\nA,-73,Debit\nA,-25,Debit", -98],
      ["account,amount,note\nA,10,First\nA,10,Second", 20],
    ],
    bugs: [
      [
        "return sum(int(row.split(',')[1]) for row in data.splitlines())",
        [
          "Tries to convert the header and blanks to integers.",
          "Cố đổi tên cột và ô trống sang số nguyên.",
        ],
      ],
      [
        "return sum(int(row.split(',')[1]) for row in data.splitlines()[1:])",
        [
          "Skips the header but still parses blank amounts as integers.",
          "Bỏ dòng tiêu đề nhưng vẫn cố đổi ô trống thành số nguyên.",
        ],
      ],
      [
        "return sum(abs(int(row.split(',')[1])) for row in data.splitlines()[1:] if row.split(',')[1])",
        [
          "Treats debits as deposits.",
          "Đổi số âm thành số dương, làm khoản chi thành khoản thu.",
        ],
      ],
      [
        "return sum({int(row.split(',')[1]) for row in data.splitlines()[1:] if row.split(',')[1]})",
        [
          "Counts repeated amounts only once.",
          "Chỉ tính một lần nếu nhiều giao dịch có cùng số tiền.",
        ],
      ],
      [
        "return len(data.splitlines()) - 1",
        [
          "Counts data rows instead of summing money.",
          "Đếm số dòng thay vì cộng số tiền.",
        ],
      ],
    ],
  },
  tkinter: {
    title: [
      "Test the savings calculator before connecting its buttons",
      "Kiểm thử hàm tính tiết kiệm trước khi nối với nút bấm",
    ],
    topics: [
      "Input validation, independent calculation, and GUI callbacks",
      "Kiểm tra đầu vào, tách hàm tính toán và xử lý nút bấm",
    ],
    contract: [
      "Receive [starting balance, deposit per month, number of months] as text from three fields. Accept only nonnegative integers. Return the projected balance in thousand VND with no interest, or the string 'invalid' if any field is invalid.",
      "Nhận [số dư ban đầu, tiền nộp mỗi tháng, số tháng] dưới dạng chuỗi lấy từ ba ô nhập. Chỉ nhận số nguyên không âm. Trả về số dư dự kiến (nghìn đồng), chưa tính lãi, hoặc chuỗi 'invalid' nếu có ô không hợp lệ.",
    ],
    explanation: [
      "The callback reads the entry fields, passes the strings to the calculation, and then updates the result label. Here you test that calculation without opening a window. An input of 500, 30, and 4 gives 620.",
      "Khi người dùng bấm nút, hàm xử lý lấy dữ liệu từ ba ô, chuyển cho hàm tính toán rồi cập nhật nhãn kết quả. Bài này kiểm thử phần tính mà không cần mở cửa sổ. Với 500, 30 và 4, kết quả là 620 nghìn đồng.",
    ],
    boundary: [
      "An input such as 3.5 months is invalid, not three months. Zero months is valid and returns the starting balance.",
      "Số tháng như 3,5 không hợp lệ; không được tự cắt còn 3. Số tháng bằng 0 là hợp lệ và cho kết quả bằng số dư ban đầu.",
    ],
    reading: [
      [
        "Catching ValueError with try and except",
        "Xử lý ValueError bằng try và except",
      ],
      "03-conditional#catching-exceptions-using-try-and-except",
    ],
    solution:
      "try:\n    opening, monthly, months = map(int, data)\nexcept ValueError:\n    return 'invalid'\nif min(opening, monthly, months) < 0:\n    return 'invalid'\nreturn opening + monthly * months",
    cases: [
      [["500", "30", "4"], 620],
      [["120", "15", "0"], 120],
      [["120", "15", "3.5"], "invalid"],
      [["100", "-5", "2"], "invalid"],
      [["0", "30", "2"], 60],
    ],
    bugs: [
      [
        "return int(data[0]) + int(data[1]) * int(data[2])",
        [
          "Lets invalid or negative entries pass or raise an exception.",
          "Không xử lý chuỗi sai hoặc số âm.",
        ],
      ],
      [
        "return sum(map(int, data))",
        [
          "Adds the number of months as if it were money.",
          "Cộng số tháng như thể đó là một khoản tiền.",
        ],
      ],
      [
        "return data[0] + data[1] * int(data[2])",
        [
          "Concatenates and repeats text instead of calculating a balance.",
          "Nối và lặp chuỗi thay vì tính số dư.",
        ],
      ],
      [
        "return int(float(data[0])) + int(float(data[1])) * int(float(data[2]))",
        [
          "Silently truncates fractional input.",
          "Tự cắt bỏ phần thập phân của dữ liệu nhập.",
        ],
      ],
      [
        "return 'invalid' if '0' in data else int(data[0]) + int(data[1]) * int(data[2])",
        [
          "Rejects a valid zero and still misses other invalid entries.",
          "Loại số 0 hợp lệ nhưng vẫn bỏ sót dữ liệu sai khác.",
        ],
      ],
    ],
  },
} satisfies Record<string, LedgerCase>;

export type LedgerKey = keyof typeof ledgerCases;
