import { pair as p, topic as t } from "./model";

export const financeStudios = [
  [
    t(
      "ledger-signed-balances",
      p(
        "Signed amounts and the running balance",
        "Số tiền có dấu và số dư lũy kế",
      ),
      p(
        "A ledger records changes to cash, not just positive amounts. Treat a receipt as positive and a payment as negative. A negative resulting balance is an overdraft in this simplified account, not a missing value.",
        "Sổ giao dịch ghi thay đổi tiền mặt, không chỉ số dương. Khoản thu mang dấu dương, khoản chi mang dấu âm. Số dư cuối âm nghĩa là thấu chi trong mô hình này, không phải thiếu dữ liệu.",
      ),
      [
        "Opening balance",
        "Receipt",
        "Payment",
        "Closing balance (thousand VND)",
      ],
      ["Số dư đầu", "Khoản thu", "Khoản chi", "Số dư cuối (nghìn đồng)"],
      p(
        "Add the receipt to the opening balance and subtract the payment. All three inputs are in thousands of VND.",
        "Cộng khoản thu vào số dư đầu rồi trừ khoản chi. Cả ba đầu vào tính bằng nghìn đồng.",
      ),
      [
        [p("Market stall", "Quầy chợ"), [90, 40, 85]],
        [p("Supplier paid early", "Trả nhà cung cấp sớm"), [90, 40, 150]],
        [p("Weekend takings", "Tiền thu cuối tuần"), [45, 105, 75]],
      ],
      p(
        "A positive closing balance does not rule out a negative balance earlier in the day; ordering matters for overdrafts.",
        "Số dư cuối dương không loại trừ thấu chi sớm hơn trong ngày; thứ tự giao dịch có ý nghĩa.",
      ),
      (a, b, c) => a + b - c,
      "answer = a + b - c",
    ),
  ],
  [
    t(
      "ledger-integer-money",
      p(
        "Store money in integer minor units",
        "Lưu tiền bằng số nguyên đơn vị nhỏ nhất",
      ),
      p(
        "Many currencies have fractional minor units. Binary floating point cannot represent every decimal exactly, so store cents as integers for exact addition and subtraction. Keep amounts in the same currency.",
        "Nhiều đồng tiền có đơn vị nhỏ hơn. Số chấm động nhị phân không biểu diễn chính xác mọi số thập phân, nên có thể lưu cent bằng số nguyên để cộng trừ chính xác. Chỉ gộp các khoản cùng đồng tiền.",
      ),
      [
        "Whole dollars",
        "Additional cents",
        "Fee in cents",
        "Net amount (cents)",
      ],
      [
        "Số đô la nguyên",
        "Cent bổ sung",
        "Phí theo cent",
        "Số tiền ròng (cent)",
      ],
      p(
        "Convert dollars to cents by multiplying by 100. Add the extra cents, then subtract the fee.",
        "Nhân số đô la với 100 để đổi sang cent. Cộng cent bổ sung rồi trừ phí.",
      ),
      [
        [p("Card purchase", "Mua bằng thẻ"), [12, 35, 18]],
        [p("Fee waived", "Miễn phí"), [12, 35, 0]],
        [p("Small refund", "Hoàn tiền nhỏ"), [3, 7, 24]],
      ],
      p(
        "For display, 307 cents is 3.07 dollars, not 3.7. Display formatting and internal representation serve different purposes.",
        "Khi hiển thị, 307 cent là 3,07 đô la, không phải 3,7. Định dạng hiển thị và cách lưu nội bộ có mục đích khác nhau.",
      ),
      (a, b, c) => a * 100 + b - c,
      "answer = a * 100 + b - c",
    ),
  ],
  [
    t(
      "ledger-overdraft-boundary",
      p(
        "Inclusive thresholds and overdraft fees",
        "Ngưỡng bao gồm điểm biên và phí thấu chi",
      ),
      p(
        "A conditional selects a branch based on a Boolean expression. A bank that charges only for a strictly negative balance should leave an account ending at exactly zero untouched.",
        "Câu điều kiện chọn nhánh dựa trên biểu thức Boolean. Nếu chỉ tính phí khi số dư thực sự âm thì không tính phí khi số dư đúng bằng 0.",
      ),
      [
        "Starting balance",
        "Withdrawal",
        "Fee",
        "Balance after fee (thousand VND)",
      ],
      ["Số dư ban đầu", "Tiền rút", "Phí", "Số dư sau phí (nghìn đồng)"],
      p(
        "Compute balance after withdrawal. Deduct the fee if, and only if, that balance is strictly below zero.",
        "Tính số dư sau rút tiền. Chỉ trừ phí nếu số dư đó nhỏ hơn 0.",
      ),
      [
        [p("Exactly at zero", "Đúng bằng 0"), [80, 80, 8]],
        [p("One unit past zero", "Vượt ngưỡng một đơn vị"), [80, 81, 8]],
        [p("Partly funded", "Chỉ đủ chi một phần"), [45, 65, 6]],
      ],
      p(
        "Replacing < with <= changes the policy even though many ordinary tests would still pass. Always test both sides and the threshold itself.",
        "Đổi < thành <= làm thay đổi chính sách dù nhiều ca thường vẫn qua kiểm thử. Hãy thử hai phía và ngay tại ngưỡng.",
      ),
      (a, b, c) => a - b - (a < b ? c : 0),
      "balance = a - b\nif balance < 0:\n    balance -= c\nanswer = balance",
    ),
  ],
  [
    t(
      "ledger-interest-function",
      p("A function for simple interest", "Hàm tính lãi đơn"),
      p(
        "A pure function returns a value from its inputs without reading a global balance or printing. This makes the same financial calculation reusable in a notebook, a report or a user interface.",
        "Hàm thuần trả về giá trị từ đầu vào, không đọc số dư toàn cục hay tự in. Nhờ vậy có thể dùng lại phép tính trong notebook, báo cáo hoặc giao diện.",
      ),
      [
        "Principal (thousand VND)",
        "Annual rate (%)",
        "Months",
        "Interest (thousand VND)",
      ],
      ["Gốc (nghìn đồng)", "Lãi năm (%)", "Số tháng", "Tiền lãi (nghìn đồng)"],
      p(
        "Define interest(principal, annual_percent, months). Return principal × (annual_percent / 100) × (months / 12). Assume simple interest and no fees.",
        "Định nghĩa interest(principal, annual_percent, months). Trả về gốc × (lãi năm / 100) × (số tháng / 12). Giả sử lãi đơn, không phí.",
      ),
      [
        [p("Six-month deposit", "Gửi sáu tháng"), [12000, 6, 6]],
        [p("Held for a year", "Giữ đủ một năm"), [12000, 6, 12]],
        [p("Shorter term", "Kỳ hạn ngắn hơn"), [9000, 8, 4]],
      ],
      p(
        "Returning interest lets a caller add principal if it wants the maturity value. Returning the total by mistake violates the function contract.",
        "Trả riêng tiền lãi cho phép bên gọi cộng gốc để tính giá trị đáo hạn. Trả tổng gốc lãi sẽ sai hợp đồng hàm.",
      ),
      (a, b, c) => (a * b * c) / 1200,
      "def interest(principal, annual_percent, months):\n    return principal * annual_percent * months / 1200\n\nanswer = interest(a, b, c)",
    ),
  ],
  [
    t(
      "ledger-reference-format",
      p(
        "Normalize numeric reference fields",
        "Chuẩn hóa phần số trong mã tham chiếu",
      ),
      p(
        "A transaction identifier is text even when all its characters are digits. Padding preserves the format required by the export; arithmetic on identifiers is usually meaningless.",
        "Mã giao dịch là văn bản dù toàn ký tự số. Đệm số 0 giúp giữ định dạng khi xuất dữ liệu; phép tính số học với mã thường không có ý nghĩa.",
      ),
      [
        "Branch code",
        "Minimum branch width",
        "Serial number (five digits)",
        "Characters in the joined reference",
      ],
      [
        "Mã chi nhánh",
        "Độ dài tối thiểu phần chi nhánh",
        "Số thứ tự (năm chữ số)",
        "Số ký tự trong mã ghép",
      ],
      p(
        "Convert the branch code to text, pad it on the left to the specified minimum width, insert a hyphen, then append the serial padded to five characters. Return the total length.",
        "Đổi mã chi nhánh sang chữ, đệm 0 bên trái đến độ dài tối thiểu, thêm dấu gạch ngang rồi ghép số thứ tự đệm đủ năm ký tự. Trả số ký tự của chuỗi ghép.",
      ),
      [
        [p("Reference 007-00042", "Mã 007-00042"), [7, 3, 42]],
        [p("Longer branch field", "Mã chi nhánh dài hơn"), [1288, 3, 42]],
        [p("Expanded schema", "Lược đồ mới"), [12, 6, 231]],
      ],
      p(
        "Padding specifies a minimum width; a branch that already has four digits is not truncated by a width of three. Validate explicitly if excess length is forbidden.",
        "Đệm quy định độ dài tối thiểu; mã đã có bốn chữ số không bị cắt khi độ dài tối thiểu là ba. Hãy kiểm tra riêng nếu không được vượt độ dài.",
      ),
      (a, b, c) =>
        Math.max(String(a).length, b) + 1 + Math.max(String(c).length, 5),
      'reference = str(a).zfill(b) + "-" + str(c).zfill(5)\nanswer = len(reference)',
    ),
    t(
      "ledger-quote-label",
      p(
        "Separate a quote’s value from its formatted label",
        "Tách giá trị báo giá khỏi nhãn định dạng",
      ),
      p(
        "A basis point is one hundredth of a percentage point. Keep an integer quote in basis points for calculations, then format a separate string for people. Do not parse a rounded display label back into a number.",
        "Một điểm cơ bản bằng một phần trăm của một điểm phần trăm. Lưu báo giá nguyên theo điểm cơ bản để tính, rồi định dạng chuỗi riêng cho người đọc. Không phân tích nhãn đã làm tròn ngược lại thành số.",
      ),
      ["Benchmark (bp)", "Spread (bp)", "Discount (bp)", "Quoted rate (bp)"],
      [
        "Lãi chuẩn (đcb)",
        "Biên độ (đcb)",
        "Chiết giảm (đcb)",
        "Lãi báo giá (đcb)",
      ],
      p(
        "Add the spread to the benchmark, subtract the discount, and return integer basis points. Separately, for display only, divide by 100 and show two decimal places followed by %.",
        "Cộng biên độ vào lãi chuẩn, trừ chiết giảm và trả số nguyên điểm cơ bản. Riêng khi hiển thị, chia 100 và dùng hai chữ số lẻ rồi thêm %.",
      ),
      [
        [p("Standard quote", "Báo giá chuẩn"), [245, 110, 15]],
        [p("Reduced margin", "Giảm biên"), [245, 90, 25]],
        [p("New benchmark", "Lãi chuẩn mới"), [390, 70, 9]],
      ],
      p(
        "A quote of 340 bp displays as 3.40%. The formatting belongs in the label, not in the financial calculation.",
        "Báo giá 340 điểm cơ bản hiển thị là 3,40%. Định dạng thuộc nhãn, không thuộc phép tính tài chính.",
      ),
      (a, b, c) => a + b - c,
      "answer = a + b - c",
      'quote_bp = 340\nlabel = f"{quote_bp / 100:.2f}%"\nprint(label)',
    ),
  ],
  [
    t(
      "ledger-minimum-cash",
      p(
        "Cumulative cash and the lowest balance",
        "Tiền lũy kế và số dư thấp nhất",
      ),
      p(
        "Cash-flow entries are increments, while a running balance is a stock. The lowest balance over the path is more informative about short-term funding needs than the endpoint alone.",
        "Dòng tiền là mức thay đổi, còn số dư lũy kế là giá trị tích lũy. Số dư thấp nhất trên đường đi cho biết nhu cầu vốn ngắn hạn rõ hơn chỉ nhìn số cuối.",
      ),
      [
        "Starting cash",
        "Monday net flow",
        "Tuesday net flow",
        "Minimum cash (thousand VND)",
      ],
      [
        "Tiền đầu kỳ",
        "Dòng tiền ròng thứ Hai",
        "Dòng tiền ròng thứ Ba",
        "Tiền thấp nhất (nghìn đồng)",
      ],
      p(
        "Start a list with opening cash. Append Monday's balance and then Tuesday's balance by adding each signed flow. Return the minimum of all three balances.",
        "Bắt đầu danh sách với tiền đầu kỳ. Cộng từng dòng tiền có dấu để thêm số dư thứ Hai và thứ Ba. Trả giá trị nhỏ nhất trong ba số dư.",
      ),
      [
        [p("Payment then collection", "Chi rồi thu"), [80, -110, 160]],
        [p("Collection then payment", "Thu rồi chi"), [80, 160, -110]],
        [p("Weak second day", "Ngày thứ hai yếu"), [25, 30, -80]],
      ],
      p(
        "The first two paths have the same total flow; only one dips below zero. Always retain the dates, not only the net total.",
        "Hai đường đầu có cùng dòng tiền tổng; chỉ một đường xuống dưới 0. Hãy giữ ngày giao dịch, không chỉ tổng ròng.",
      ),
      (a, b, c) => Math.min(a, a + b, a + b + c),
      "balances = [a]\nfor flow in [b, c]:\n    balances.append(balances[-1] + flow)\nanswer = min(balances)",
    ),
  ],
  [
    t(
      "ledger-csv-reconcile",
      p(
        "Reconcile a CSV import before posting",
        "Đối chiếu tệp CSV trước khi ghi sổ",
      ),
      p(
        "A control total is a value supplied independently of the imported rows. Comparing signed transaction totals with this figure helps detect missing or extra amounts before writing them to the ledger.",
        "Tổng kiểm soát là số có nguồn độc lập với các hàng nhập. So tổng giao dịch có dấu với số này giúp phát hiện khoản thiếu hoặc thừa trước khi ghi sổ.",
      ),
      [
        "Imported receipt",
        "Imported payment",
        "Control total",
        "Import minus control (thousand VND)",
      ],
      [
        "Thu đã nhập",
        "Chi đã nhập",
        "Tổng kiểm soát",
        "Số nhập trừ kiểm soát (nghìn đồng)",
      ],
      p(
        "Subtract the payment from the receipt to get the imported signed total; subtract the independent control total.",
        "Lấy thu trừ chi để có tổng nhập có dấu; sau đó trừ tổng kiểm soát độc lập.",
      ),
      [
        [p("Matched feed", "Tệp khớp"), [740, 510, 230]],
        [p("Payment omitted in part", "Bỏ sót một phần chi"), [740, 470, 230]],
        [p("Excess recorded payment", "Ghi thừa khoản chi"), [560, 385, 190]],
      ],
      p(
        "A zero difference is necessary but not sufficient: two offsetting errors can cancel. Check row count and unique transaction IDs as separate controls.",
        "Chênh lệch bằng 0 là điều kiện cần, không đủ: hai lỗi có thể triệt tiêu nhau. Kiểm tra số hàng và mã giao dịch duy nhất riêng.",
      ),
      (a, b, c) => a - b - c,
      "answer = a - b - c",
      'from csv import DictReader\nfrom io import StringIO\n\nrows = DictReader(StringIO("kind,amount\\nreceipt,740\\npayment,510\\n"))\nnet = sum(int(row["amount"]) * (1 if row["kind"] == "receipt" else -1) for row in rows)\nprint(net - 230)',
    ),
  ],
  [
    t(
      "ledger-gui-validation",
      p(
        "Validate an entry before a GUI updates",
        "Kiểm tra đầu vào trước khi cập nhật giao diện",
      ),
      p(
        "A Tkinter callback is invoked in response to an event. Keep its business rule separate from the widgets: read entries in the callback, call a pure calculation, then render a result or a useful validation message.",
        "Hàm callback Tkinter được gọi khi có sự kiện. Tách quy tắc nghiệp vụ khỏi widget: đọc ô nhập trong callback, gọi hàm tính thuần rồi hiển thị kết quả hoặc thông báo kiểm tra.",
      ),
      [
        "Displayed balance",
        "Requested withdrawal",
        "Daily limit",
        "Balance after accepted operation",
      ],
      [
        "Số dư đang hiển thị",
        "Yêu cầu rút",
        "Hạn mức ngày",
        "Số dư sau thao tác hợp lệ",
      ],
      p(
        "Test the core callback with numbers. Accept a positive withdrawal only if it is at most both the available balance and the daily limit. On rejection return the original balance.",
        "Kiểm thử lõi callback với số. Chỉ chấp nhận số rút dương và không vượt số dư lẫn hạn mức ngày. Nếu từ chối thì trả lại số dư ban đầu.",
      ),
      [
        [p("Allowed at the limit", "Cho phép đúng hạn mức"), [200, 80, 80]],
        [p("Over the limit", "Vượt hạn mức"), [200, 81, 80]],
        [p("Insufficient funds", "Không đủ tiền"), [40, 50, 60]],
      ],
      p(
        "The browser lab tests the rule without opening a desktop window. In Tkinter, show a rejection beside the entry and don’t overwrite the balance label with an error string.",
        "Bài chạy trên trình duyệt kiểm thử quy tắc, không mở cửa sổ desktop. Trong Tkinter, báo lỗi cạnh ô nhập và không ghi đè nhãn số dư bằng chuỗi báo lỗi.",
      ),
      (a, b, c) => (b > 0 && b <= a && b <= c ? a - b : a),
      "def withdrawal(balance, amount, limit):\n    if 0 < amount <= min(balance, limit):\n        return balance - amount\n    return balance\n\nanswer = withdrawal(a, b, c)",
    ),
  ],
] as const;
