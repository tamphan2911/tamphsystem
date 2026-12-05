import type { PracticeUnit } from "./applied-practice";

export const financePractice: readonly PracticeUnit[] = [
  {
    key: "setup",
    title: ["trace a cash balance", "theo dõi số dư tiền mặt"],
    context: [
      "The starting balance is a snapshot; deposits and debits are changes to that snapshot. Keep each quantity in its own variable so you can see which sign to use. Amounts here are whole units of currency.",
      "Số dư đầu kỳ là giá trị tại một thời điểm; tiền nộp và tiền rút làm thay đổi giá trị đó. Hãy lưu từng khoản vào một biến riêng để dễ xác định dấu. Các ví dụ dùng số tiền nguyên.",
    ],
    vars: ["opening", "deposit", "debit"],
    cases: (i) => [150 + 5 * i, 20 + (i % 17), 8 + (i % 11)],
    boundary: [150, 0, 0],
    stages: [
      {
        code: "print(opening + deposit)",
        solve: (a, b) => a + b,
        explain: [
          "A deposit increases the balance. Add it to the starting value before you consider any debits.",
          "Tiền nộp làm tăng số dư. Cộng khoản nộp vào số dư đầu kỳ trước khi xét các khoản rút.",
        ],
      },
      {
        code: "after_deposit = opening + deposit\nprint(after_deposit - debit)",
        solve: (a, b, c) => a + b - c,
        explain: [
          "A debit is given as a positive magnitude. Subtract it once, after storing the intermediate balance.",
          "Khoản rút được cho dưới dạng số dương. Hãy lưu số dư trung gian rồi trừ khoản rút đúng một lần.",
        ],
      },
      {
        code: "balance = opening + deposit - debit\nfee = 3 if debit > 0 else 0\nprint(balance - fee)",
        solve: (a, b, c) => a + b - c - (c > 0 ? 3 : 0),
        explain: [
          "Charge a service fee only if money is withdrawn. Trace the balance and the fee on separate lines.",
          "Chỉ tính phí dịch vụ nếu có khoản rút. Theo dõi số dư và phí trên hai dòng riêng.",
        ],
      },
    ],
    labGoal: [
      "Print the ending balance. Deduct a fee of 3 only when the debit is positive.",
      "In số dư cuối kỳ. Chỉ trừ phí 3 đơn vị nếu khoản rút lớn hơn 0.",
    ],
    review: [
      "Try a zero debit as a separate test. The fee must disappear, but the deposit must still change the balance. A zero-only test would not catch a reversed debit sign.",
      "Thử thêm trường hợp khoản rút bằng 0. Phí phải bằng 0, nhưng khoản nộp vẫn làm thay đổi số dư. Chỉ thử với khoản rút bằng 0 sẽ không phát hiện lỗi sai dấu.",
    ],
  },
  {
    key: "numbers",
    title: [
      "calculate a trade in integer cents",
      "tính lệnh giao dịch bằng xu nguyên",
    ],
    context: [
      "Store currency in integer cents instead of mixing dollars with cents. Keep counts as integers and represent a whole-percent rate as an integer such as 2 for 2%.",
      "Lưu tiền bằng số xu nguyên thay vì trộn đô la và xu. Số lượng là số nguyên; tỷ lệ phần trăm nguyên như 2 biểu thị mức 2%.",
    ],
    vars: ["shares", "price_cents", "percent"],
    cases: (i) => [2 + (i % 8), 83 + 7 * i, (i % 7) + 1],
    boundary: [3, 101, 0],
    stages: [
      {
        code: "print(shares * price_cents)",
        solve: (a, b) => a * b,
        explain: [
          "Multiply count by the price per share. The answer is in cents because the unit price is in cents.",
          "Nhân số lượng với giá mỗi cổ phiếu. Kết quả vẫn tính bằng xu vì đơn giá dùng đơn vị xu.",
        ],
      },
      {
        code: "gross = shares * price_cents\nprint(gross * percent // 100)",
        solve: (a, b, c) => Math.floor((a * b * c) / 100),
        explain: [
          "This exercise rounds fees down to whole cents. Multiply before floor division so you do not truncate a small rate to zero.",
          "Bài này làm tròn phí xuống số xu nguyên. Nhân trước khi chia lấy phần nguyên để không biến tỷ lệ nhỏ thành 0.",
        ],
      },
      {
        code: "gross = shares * price_cents\ncommission = gross * percent // 100\nprint(gross + commission + 5)",
        solve: (a, b, c) => a * b + Math.floor((a * b * c) / 100) + 5,
        explain: [
          "Calculate gross and percentage commission separately, then add a fixed processing charge of 5 cents. The fixed charge is not part of the percentage base.",
          "Tính giá trị giao dịch và phí phần trăm riêng biệt, sau đó cộng thêm 5 xu phí cố định. Không dùng phí cố định làm cơ sở tính phần trăm.",
        ],
      },
    ],
    labGoal: [
      "Print gross trade value plus the percentage commission rounded down and a fixed 5-cent charge.",
      "In giá trị giao dịch cộng phí phần trăm đã làm tròn xuống và 5 xu phí cố định.",
    ],
    review: [
      "Try 0% and a small positive rate. A 0% commission must not remove the fixed fee. If the positive rate still produces 0, check where you used //.",
      "Thử mức 0% và một tỷ lệ dương nhỏ. Phí phần trăm bằng 0 không làm mất phí cố định. Nếu mức dương vẫn luôn cho 0, hãy xem lại vị trí dùng //.",
    ],
  },
  {
    key: "control",
    title: [
      "trace approvals with a spending limit",
      "theo dõi phê duyệt theo hạn mức",
    ],
    context: [
      "An approval rule needs an inclusive boundary when spending exactly the available balance is valid. Then add a separate guard against nonpositive requests.",
      "Quy tắc phải bao gồm trường hợp chi đúng số dư nếu trường hợp đó hợp lệ. Tiếp theo, thêm điều kiện loại các yêu cầu không dương.",
    ],
    vars: ["balance", "request", "next_request"],
    cases: (i) => [
      60 + 3 * i,
      i % 4 === 0 ? 60 + 3 * i : 20 + 2 * i,
      i % 3 === 0 ? -4 : 13 + i,
    ],
    boundary: [70, 70, 1],
    stages: [
      {
        code: "print(balance - request if request <= balance else balance)",
        solve: (a, b) => (b <= a ? a - b : a),
        explain: [
          "At equality the withdrawal is approved. The resulting balance is zero, not a decline.",
          "Khi hai giá trị bằng nhau, lệnh rút được chấp nhận. Số dư còn 0 chứ không phải lệnh bị từ chối.",
        ],
      },
      {
        code: "if 0 < request <= balance:\n    balance -= request\nprint(balance)",
        solve: (a, b) => (b > 0 && b <= a ? a - b : a),
        explain: [
          "Add a positive-amount guard. Otherwise subtracting a negative request would incorrectly increase the balance.",
          "Thêm điều kiện số tiền phải dương. Nếu không, trừ một yêu cầu âm sẽ làm tăng số dư sai quy tắc.",
        ],
      },
      {
        code: "for amount in (request, next_request):\n    if 0 < amount <= balance:\n        balance -= amount\nprint(balance)",
        solve: (a, b, c) =>
          [b, c].reduce((x, y) => (y > 0 && y <= x ? x - y : x), a),
        explain: [
          "The second decision uses the updated balance. Write one row per iteration with the old balance, request, decision, and new balance.",
          "Quyết định thứ hai dùng số dư đã cập nhật. Viết một hàng cho mỗi vòng lặp, gồm số dư cũ, số tiền, quyết định và số dư mới.",
        ],
      },
    ],
    labGoal: [
      "Process both requests in order. Subtract a request only when it is positive and no greater than the current balance. Print the final balance.",
      "Xử lý hai yêu cầu theo thứ tự. Chỉ trừ khi số tiền dương và không vượt số dư hiện tại. In số dư cuối cùng.",
    ],
    review: [
      "Compare a request equal to the balance with one unit above it. Then reverse the two requests. If only one can be approved, changing their order may change the final balance.",
      "So sánh yêu cầu bằng số dư với yêu cầu vượt đúng một đơn vị. Sau đó đảo thứ tự hai yêu cầu. Nếu chỉ có thể duyệt một khoản, đổi thứ tự có thể làm thay đổi số dư cuối.",
    ],
  },
  {
    key: "functions",
    title: ["reuse a fee function", "tái sử dụng hàm tính phí"],
    context: [
      "Give a function a small contract: accept a whole-currency amount and a fee cap, and return a fee. Calculation functions should return their result so the caller decides when to print it.",
      "Xác định giao kèo ngắn cho hàm: nhận số tiền nguyên và mức phí tối đa, rồi trả về tiền phí. Hàm tính toán nên trả về kết quả để nơi gọi quyết định khi nào in.",
    ],
    vars: ["first", "second", "cap"],
    cases: (i) => [31 + 9 * i, 12 + 6 * i, 2 + (i % 15)],
    boundary: [0, 199, 5],
    stages: [
      {
        code: "def fee(amount):\n    return amount // 10\n\nprint(fee(first))",
        solve: (a) => Math.floor(a / 10),
        explain: [
          "The return value is the amount divided by 10, rounded down. A second number is present in the input, but this example calls the function only once.",
          "Giá trị trả về là số tiền chia 10 và làm tròn xuống. Đầu vào có số thứ hai, nhưng ví dụ chỉ gọi hàm một lần.",
        ],
      },
      {
        code: "def fee(amount, limit):\n    return min(amount // 10, limit)\n\nprint(fee(first, cap))",
        solve: (a, _, c) => Math.min(Math.floor(a / 10), c),
        explain: [
          "The cap is a maximum, not an additional fee. Use min to select the lower amount.",
          "Hạn mức là giá trị tối đa chứ không phải khoản phí cộng thêm. Dùng min để lấy số nhỏ hơn.",
        ],
      },
      {
        code: "def fee(amount, limit):\n    return min(amount // 10, limit)\n\nprint(fee(first, cap) + fee(second, cap))",
        solve: (a, b, c) =>
          Math.min(Math.floor(a / 10), c) + Math.min(Math.floor(b / 10), c),
        explain: [
          "Apply the cap independently to each transaction and add the two return values. Capping the combined result would change the contract.",
          "Áp dụng hạn mức riêng cho từng giao dịch rồi cộng hai giá trị trả về. Áp hạn mức cho tổng sẽ làm sai giao kèo của hàm.",
        ],
      },
    ],
    labGoal: [
      "Write a function that returns a fee of 10% rounded down and capped per transaction. Call it twice and print the combined fee.",
      "Viết hàm trả về phí 10% làm tròn xuống và không vượt hạn mức cho từng giao dịch. Gọi hàm hai lần và in tổng phí.",
    ],
    review: [
      "Use one zero amount and one amount above the cap threshold. The first call should return zero and the other the cap. Diagnose unexpected extra console lines by checking for print inside the function.",
      "Dùng một khoản bằng 0 và một khoản vượt ngưỡng. Lời gọi thứ nhất trả về 0, lời gọi còn lại trả về mức trần. Nếu đầu ra thừa dòng, kiểm tra xem có lệnh print bên trong hàm không.",
    ],
  },
  {
    key: "strings",
    title: [
      "read fields from a transaction label",
      "đọc trường từ nhãn giao dịch",
    ],
    context: [
      "An identifier such as 0032 is text, not the integer 32. A label can contain leading zeros and separators that carry meaning. Split it before converting the amount fields.",
      "Mã như 0032 là văn bản, không phải số nguyên 32. Các số 0 ở đầu và dấu phân cách trong nhãn có ý nghĩa. Hãy tách nhãn trước khi đổi kiểu dữ liệu cho trường số tiền.",
    ],
    vars: ["identifier", "cents", "fee"],
    cases: (i) => [
      i % 3 === 0 ? 1011 + i : i % 3 === 1 ? 10011 + i : 11 + i,
      72 + 8 * i,
      5 + (i % 14),
    ],
    boundary: [7, 0, 3],
    stages: [
      {
        code: "label = f'{identifier:04d}|{cents}'\nprint(len(label.split('|')[0]))",
        solve: (a) => String(a).padStart(4, "0").length,
        explain: [
          "The f-string pads the numeric source to a four-character text identifier. Splitting on | keeps all four characters in the first field.",
          "Chuỗi f thêm số 0 ở đầu để tạo mã bốn ký tự. Tách theo | sẽ giữ đủ bốn ký tự trong trường đầu tiên.",
        ],
      },
      {
        code: "label = f'{identifier:04d}|{cents}|{fee}'\nkey, amount_text, fee_text = label.split('|')\nprint(int(amount_text) + int(fee_text))",
        solve: (_, b, c) => b + c,
        explain: [
          "Convert only the amount fields. Adding two unconverted strings concatenates them instead of adding their values.",
          "Chỉ đổi kiểu cho hai trường tiền. Nếu cộng hai chuỗi chưa chuyển kiểu, Python sẽ nối chuỗi thay vì cộng số.",
        ],
      },
      {
        code: "label = f'  {identifier:04d} | {cents} | {fee}  '\nkey, amount_text, fee_text = [field.strip() for field in label.split('|')]\nnet = int(amount_text) - int(fee_text)\nprint(net if key.startswith('0') else net - 2)",
        solve: (a, b, c) => b - c - (String(a).length >= 4 ? 2 : 0),
        explain: [
          "Strip extra spaces, keep the identifier as text, and subtract fees. For this teaching rule only, a code not beginning with 0 adds a two-cent handling fee.",
          "Bỏ khoảng trắng, giữ mã ở dạng chuỗi và trừ phí. Trong quy tắc minh họa này, mã không bắt đầu bằng 0 phải chịu thêm phí 2 xu.",
        ],
      },
    ],
    labGoal: [
      "Format the identifier to at least four digits. Print cents minus fee, and subtract 2 more when the formatted identifier does not start with 0.",
      "Định dạng mã với ít nhất bốn chữ số. In số xu sau khi trừ phí, và trừ thêm 2 nếu mã đã định dạng không bắt đầu bằng 0.",
    ],
    review: [
      "Use IDs 7 and 1007 with identical money values. The reporting rule must see 0007 and 1007 as strings. Do not remove zeros or replace negative net with zero.",
      "Dùng hai mã 7 và 1007 với cùng số tiền. Quy tắc phải thấy 0007 và 1007 dưới dạng chuỗi. Không bỏ các số 0 hay thay số tiền ròng âm bằng 0.",
    ],
  },
  {
    key: "lists",
    title: [
      "trace a running cash-flow series",
      "theo dõi chuỗi dòng tiền lũy kế",
    ],
    context: [
      "A sequence of changes is not the same as a sequence of balances. A negative change reduces the running balance, but the resulting balance can still be positive.",
      "Chuỗi thay đổi khác với chuỗi số dư. Một khoản thay đổi âm làm giảm số dư lũy kế, nhưng số dư vẫn có thể dương.",
    ],
    vars: ["opening", "credit", "debit"],
    cases: (i) => [
      30 + 3 * i,
      9 + (i % 13),
      i % 2 === 0 ? 12 + (i % 11) : 50 + 4 * i,
    ],
    boundary: [0, 5, 5],
    stages: [
      {
        code: "changes = [credit, -debit]\nprint(sum(changes))",
        solve: (_, b, c) => b - c,
        explain: [
          "Put signed changes into a list and sum them to find the net change, excluding the opening balance.",
          "Đưa các khoản thay đổi có dấu vào danh sách rồi tính tổng. Kết quả là mức thay đổi ròng, chưa gồm số dư đầu kỳ.",
        ],
      },
      {
        code: "changes = [credit, -debit]\nbalance = opening\nfor change in changes:\n    balance += change\nprint(balance)",
        solve: (a, b, c) => a + b - c,
        explain: [
          "Initialize the balance once before the loop. Each iteration updates the same balance.",
          "Khởi tạo số dư một lần trước vòng lặp. Mỗi lần lặp cập nhật cùng một biến số dư.",
        ],
      },
      {
        code: "balances = [opening]\nfor change in [-debit, credit]:\n    balances.append(balances[-1] + change)\nprint(min(balances))",
        solve: (a, _, c) => a - c,
        explain: [
          "The debit happens first in this scenario. Save the opening and both intermediate balances because the lowest balance may occur before the final one.",
          "Trong tình huống này, khoản rút xảy ra trước. Lưu số dư đầu kỳ và cả hai số dư trung gian, vì mức thấp nhất có thể xuất hiện trước cuối kỳ.",
        ],
      },
    ],
    labGoal: [
      "Build the balance history from the opening balance, then the debit, then the credit. Print the lowest balance, including the opening balance.",
      "Tạo lịch sử số dư từ số dư đầu kỳ, sau đó trừ khoản rút rồi cộng khoản nộp. In số dư thấp nhất, tính cả số dư đầu kỳ.",
    ],
    review: [
      "Try the same positive credit and debit. The end balance equals the opening balance, but the account may have dipped below zero in between. Listing only the endpoint hides that risk.",
      "Thử khoản nộp và khoản rút dương bằng nhau. Số dư cuối bằng số dư đầu, nhưng số dư giữa kỳ có thể âm. Chỉ nhìn số dư cuối sẽ bỏ sót điều đó.",
    ],
  },
  {
    key: "files",
    title: [
      "validate and reconcile small CSV rows",
      "kiểm tra và đối soát tệp CSV nhỏ",
    ],
    context: [
      "Separate CSV parsing from business validation. The parser should preserve a quoted field containing a comma; the reporting code then decides which rows are usable.",
      "Tách việc đọc CSV khỏi việc kiểm tra nghiệp vụ. Bộ đọc phải giữ nguyên trường trong dấu ngoặc kép có dấu phẩy; mã báo cáo sẽ quyết định hàng nào dùng được.",
    ],
    vars: ["first", "second", "adjustment"],
    cases: (i) => [
      80 + 8 * i,
      i % 2 === 0 ? -4 - i : 19 + i,
      i % 3 === 0 ? 1 : -10 - (i % 15),
    ],
    boundary: [20, -20, 0],
    stages: [
      {
        code: `from csv import reader\nrow = next(reader([f'A,"card, online",{first}']))\nprint(int(row[2]))`,
        solve: (a) => a,
        explain: [
          "The quoted memo contains a comma but stays in one column. The amount remains at index 2.",
          "Ghi chú trong dấu ngoặc kép có dấu phẩy nhưng vẫn nằm trong một cột. Số tiền ở chỉ số 2.",
        ],
      },
      {
        code: "from csv import reader\nrows = reader([f'A,{first}', f'B,{second}', 'C,missing'])\nprint(sum(int(value) for _, value in rows if value.lstrip('-').isdigit()))",
        solve: (a, b) => a + b,
        explain: [
          "Convert signed integers and ignore the literal missing marker. Zero is a valid amount; a missing amount is not a zero.",
          "Đổi chuỗi số nguyên có dấu và bỏ qua giá trị đánh dấu thiếu. Số 0 là một số tiền hợp lệ; thiếu giá trị không có nghĩa là 0.",
        ],
      },
      {
        code: "from csv import reader\nrows = reader([f'A,{first}', f'A,{adjustment}', f'B,{second}', 'C,missing'])\nvalid = {}\nfor key, value in rows:\n    if key not in valid and value.lstrip('-').isdigit():\n        valid[key] = int(value)\nprint(sum(valid.values()) + len(valid) * adjustment)",
        solve: (a, b, c) => a + b + 2 * c,
        explain: [
          "Use the first valid row per ID, skip invalid rows, and apply a separate adjustment to each retained entry. The second A row does not replace the first.",
          "Giữ hàng hợp lệ đầu tiên cho mỗi mã, bỏ hàng không hợp lệ và áp dụng điều chỉnh riêng cho mỗi mục giữ lại. Hàng A thứ hai không thay thế hàng đầu.",
        ],
      },
    ],
    labGoal: [
      "Treat the first two amounts as valid rows with distinct IDs. Ignore a duplicate and a row marked missing. Print their total after applying the adjustment to each valid row.",
      "Coi hai số tiền đầu là hai hàng hợp lệ có mã khác nhau. Bỏ một hàng trùng mã và hàng bị thiếu. In tổng sau khi áp dụng điều chỉnh cho từng hàng hợp lệ.",
    ],
    review: [
      "Try offsetting amounts and zero adjustment: the total should be zero, but there are still two valid rows. Counting rows and computing net answer different questions.",
      "Thử hai khoản triệt tiêu nhau và điều chỉnh bằng 0: tổng bằng 0 nhưng vẫn có hai hàng hợp lệ. Đếm hàng và tính giá trị ròng trả lời hai câu hỏi khác nhau.",
    ],
  },
  {
    key: "tkinter",
    title: [
      "test calculator logic before adding a window",
      "kiểm thử phần tính toán trước khi tạo cửa sổ",
    ],
    context: [
      "A Tkinter callback should read inputs, invoke a calculation, and update the display. Keep arithmetic in an independent function; the examples and lab can run without opening a window.",
      "Hàm xử lý sự kiện Tkinter nên đọc đầu vào, gọi hàm tính và cập nhật giao diện. Tách phần tính toán thành hàm độc lập để các ví dụ và bài thực hành chạy được mà không cần mở cửa sổ.",
    ],
    vars: ["principal", "contribution", "periods"],
    cases: (i) => [100 + 8 * i, 10 + (i % 13), (i % 8) + 1],
    boundary: [100, 10, 0],
    stages: [
      {
        code: "print(principal + contribution)",
        solve: (a, b) => a + b,
        explain: [
          "Begin with a single contribution. Check this number manually before working with multiple periods.",
          "Bắt đầu với một khoản đóng góp. Kiểm tra số này bằng tay trước khi xét nhiều kỳ.",
        ],
      },
      {
        code: "def forecast(start, amount, count):\n    return start + amount * count\n\nprint(forecast(principal, contribution, periods))",
        solve: (a, b, c) => a + b * c,
        explain: [
          "The calculation belongs in forecast, not on the button. Returning the value makes it possible to test the arithmetic without a GUI.",
          "Phần tính toán thuộc về hàm forecast chứ không nằm trong nút. Trả về giá trị giúp kiểm tra phép tính mà không cần giao diện.",
        ],
      },
      {
        code: "def forecast(start, amount, count):\n    balance = start\n    for _ in range(count):\n        balance += amount\n        balance += balance // 100\n    return balance\n\nprint(forecast(principal, contribution, periods))",
        solve: (a, b, c) => {
          for (let i = 0; i < c; i++) {
            a += b;
            a += Math.floor(a / 100);
          }
          return a;
        },
        explain: [
          "Each period deposits first, then adds 1% of the new balance rounded down. Interest changes the base used in later periods, so a single multiplication does not model it.",
          "Mỗi kỳ cộng khoản đóng góp trước, sau đó cộng 1% của số dư mới đã làm tròn xuống. Tiền lãi làm thay đổi cơ sở của kỳ sau nên một phép nhân đơn lẻ không mô tả đúng.",
        ],
      },
    ],
    labGoal: [
      "Print the final balance after the given number of periods. For each period, add the contribution, then add 1% of that balance rounded down.",
      "In số dư cuối sau số kỳ đã cho. Mỗi kỳ cộng khoản đóng góp trước, rồi cộng 1% số dư đó, làm tròn xuống.",
    ],
    review: [
      "Zero periods must return the opening principal. Compare one and two periods by hand. In the desktop version, display the returned value or a validation message without changing the calculation function.",
      "Số kỳ bằng 0 phải trả về vốn ban đầu. Tính tay một kỳ và hai kỳ để so sánh. Trong bản có giao diện, hiển thị kết quả hoặc thông báo kiểm tra đầu vào mà không thay đổi hàm tính.",
    ],
  },
];
