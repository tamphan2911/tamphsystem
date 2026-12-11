import { p } from "../textbook-path/model";
import { notebookReadingBody, type NotebookReading } from "./notebook-reading";

const chapter = "https://www.py4e.com/html3/02-variables";
const python = "https://docs.python.org/3.12/";

const tradeTotal = `from decimal import Decimal

def trade_total(quantity_text, price_text):
    shares = int(quantity_text)
    price = Decimal(price_text)
    return shares * price`;

const interest = `def ending_balance(principal, annual_percent, years):
    annual_rate = annual_percent / 100
    return principal * (1 + annual_rate) ** years`;

export const basicsReadings = {
  "setup-first-program": {
    title: p(
      "Assign values and print a first result",
      "Gán giá trị và in kết quả đầu tiên",
    ),
    foundation: p(
      "A value is data; an expression computes a value; a variable name lets you use the value again. In a short script Python runs statements in order. In an assignment, Python computes the right side before binding the name on the left. Changing an input after a calculation does not recompute the result. In Jupyter run the input and calculation cells again in order; assignment alone does not print.",
      "Giá trị là dữ liệu; biểu thức là đoạn mã tính ra một giá trị; tên biến giúp dùng lại giá trị đó. Với một đoạn mã ngắn, Python chạy lần lượt từ trên xuống. Khi gán, Python tính vế phải trước rồi gán cho tên ở vế trái. Đổi đầu vào sau khi tính không làm kết quả tự cập nhật. Trong Jupyter, hãy chạy lại ô nhập dữ liệu rồi ô tính; lệnh gán tự nó không in gì.",
    ),
    source: chapter + "#variables",
    sourceTask: p(
      "Look at the assignment examples. Point to the name on the left and the value given to that name.",
      "Xem các ví dụ về phép gán. Chỉ ra tên ở vế trái và giá trị được gán cho tên đó.",
    ),
    worked: {
      description: p(
        "The opening balance is 1,200 thousand VND and the deposit is 150. The first line printed after the deposit changes is still the earlier result. Only repeating the calculation updates it.",
        "Số dư đầu là 1.200 nghìn đồng, khoản nộp là 150. Sau khi đổi khoản nộp, lần in tiếp theo vẫn cho kết quả cũ. Chỉ khi chạy lại phép tính thì số dư mới đổi.",
      ),
      code: "opening = 1200\ndeposit = 150\nclosing = opening + deposit\nprint(closing)\ndeposit = 200\nprint(closing)\nclosing = opening + deposit\nprint(closing)",
      result: "1350\n1350\n1400",
    },
    prompt: p(
      "Start with 90 thousand VND, receive 25, then pay 40. Use one name for the balance after the receipt and another for the closing balance. Run Python and print only the closing balance. Then change the payment to zero and rerun the calculation.",
      "Bắt đầu với 90 nghìn đồng, thu thêm 25 rồi chi 40. Đặt một tên cho số dư sau khoản thu và một tên khác cho số dư cuối. Chạy Python và chỉ in số dư cuối. Sau đó đổi khoản chi về 0 rồi chạy lại phép tính.",
    ),
    starterCode: "opening = 90\nreceipt = 25\npayment = 40\n# TODO",
    answer: {
      description: p(
        "The balance after the receipt is 115. With the payment it closes at 75; with zero payment it stays at 115. The intermediate calculation need not print anything.",
        "Sau khi thu, số dư là 115. Chi 40 thì còn 75; nếu không chi thì vẫn là 115. Không cần in phép tính trung gian.",
      ),
      code: "opening = 90\nreceipt = 25\npayment = 40\nafter_receipt = opening + receipt\nclosing = after_receipt - payment\nprint(closing)\npayment = 0\nclosing = after_receipt - payment\nprint(closing)",
      result: "75\n115",
    },
  },
  "setup-debug-first-program": {
    title: p(
      "Read an error and test the repaired program",
      "Đọc thông báo lỗi và kiểm thử sau khi sửa",
    ),
    foundation: p(
      "An exception interrupts a running program. Read the last line of the traceback to find the error type, then look for the relevant line in your code. NameError means the requested name is not available; check its spelling and whether the assignment ran. A logic error can produce a normal-looking result without raising anything. Test an input that makes the intended and mistaken formulas disagree.",
      "Ngoại lệ làm chương trình đang chạy bị gián đoạn. Đọc dòng cuối của thông báo lỗi để biết loại lỗi, rồi tìm dòng có liên quan trong mã. `NameError` nghĩa là Python không tìm được tên đang dùng; hãy so chính tả và kiểm tra xem lệnh gán đã chạy chưa. Lỗi logic có thể cho ra một con số trông hợp lý mà không báo lỗi. Hãy chọn đầu vào khiến công thức đúng và công thức sai cho hai kết quả khác nhau.",
    ),
    source: python + "tutorial/errors.html#exceptions",
    sourceTask: p(
      "Find the unresolved name in the NameError example. Locate the exception type and the line that triggered it.",
      "Tìm tên Python không nhận ra trong ví dụ `NameError`. Chỉ đúng loại lỗi và dòng lệnh gây lỗi.",
    ),
    worked: {
      description: p(
        "The attempted print uses ending_balnce, which does not match the name assigned. The small try block prints only the exception type so this notebook can continue. To see the full traceback, run the bad print alone in a fresh cell, then remove or repair it before using Run All.",
        "Lệnh in viết nhầm thành `ending_balnce`, khác tên đã gán. Khối `try` nhỏ chỉ in loại lỗi để notebook chạy tiếp. Muốn xem thông báo đầy đủ, chạy riêng lệnh in sai trong một ô mới; sửa hoặc bỏ ô lỗi trước khi chạy lại tất cả.",
      ),
      code: "opening = 1200\ndeposit = 150\nending_balance = opening + deposit\ntry:\n    print(ending_balnce)\nexcept NameError as error:\n    print(type(error).__name__)\nprint(ending_balance)",
      result: "NameError\n1350",
    },
    prompt: p(
      "Start at 200 with a receipt of 30. Run the mistaken subtraction, then repair it and run again. Repeat with a receipt of zero. Use the outputs to explain why a zero-only test misses a reversed sign.",
      "Bắt đầu với 200 và khoản thu 30. Chạy phép trừ nhầm, sửa thành phép cộng rồi chạy lại. Thử lại cả hai công thức với khoản thu bằng 0. Dựa vào kết quả để giải thích vì sao chỉ thử số 0 thì không phát hiện được sai dấu.",
    ),
    starterCode:
      "opening = 200\nreceipt = 30\nprint(opening - receipt)\n# TODO: repair the formula and compare both input cases",
    answer: {
      description: p(
        "At receipt 30, subtraction gives 170 and addition gives 230. Both formulas give 200 when the receipt is zero, so that input alone cannot diagnose the mistake.",
        "Khi thu 30, phép trừ cho 170 còn phép cộng cho 230. Khi khoản thu là 0, cả hai cho 200 nên chỉ đầu vào này không đủ phát hiện lỗi.",
      ),
      code: "opening = 200\nfor receipt in (30, 0):\n    wrong = opening - receipt\n    corrected = opening + receipt\n    print(wrong, corrected)",
      result: "170 230\n200 200",
    },
  },
  "numbers-type-choices": {
    title: p(
      "Choose types before doing arithmetic",
      "Chọn kiểu dữ liệu trước khi tính",
    ),
    foundation: p(
      "A type determines what a value represents and which operations make sense. Use int for whole counts or whole cents; float for approximate quantities such as an estimated rate; str for text identifiers; and bool for a two-state flag. A code that contains only digits is still text if arithmetic has no meaning for it. A string reading False is not the Boolean False.",
      "Kiểu dữ liệu cho biết giá trị biểu diễn điều gì và có thể dùng vào phép toán nào. Dùng `int` cho số lượng nguyên hoặc số cent nguyên; `float` cho số gần đúng như một tỷ lệ ước tính; `str` cho mã; và `bool` cho trạng thái có hoặc không. Mã toàn chữ số vẫn là chuỗi nếu không cần đem tính. Chuỗi chứa chữ `False` không phải giá trị logic `False`.",
    ),
    source: chapter + "#values-and-types",
    sourceTask: p(
      "Compare the book's examples of values with and without quotes. Predict what type() will report for the account code below.",
      "So sánh các giá trị có và không có dấu nháy trong sách. Dự đoán `type()` sẽ báo kiểu gì cho mã tài khoản bên dưới.",
    ),
    worked: {
      description: p(
        "A quote has four shares at 2,450 cents each. Keep the zero-padded account code as text, and calculate the total with integer cents.",
        "Lệnh có bốn cổ phiếu, mỗi cổ phiếu giá 2.450 cent. Giữ mã tài khoản có số 0 ở đầu dưới dạng chuỗi, rồi nhân để tính tổng bằng cent nguyên.",
      ),
      code: 'account_code = "0071"\nshares = 4\nprice_cents = 2450\nsettled = False\ntotal_cents = shares * price_cents\nprint(account_code, total_cents, settled)\nprint(type(account_code).__name__, type(total_cents).__name__, type(settled).__name__)',
      result: "0071 9800 False\nstr int bool",
    },
    prompt: p(
      "A row supplies account code '00027', a receipt '125' in cents, and a field 'False'. Print the unchanged ID and total after adding the receipt to 50 cents. Then print bool('False') and the result of explicitly checking whether the text says 'True'. Explain why they differ.",
      "Một dòng có mã '00027', khoản thu '125' cent và trạng thái 'False'. In mã không đổi và tổng sau khi cộng khoản thu vào 50 cent. Sau đó in `bool('False')` và kết quả kiểm tra chuỗi có đúng bằng 'True' không. Giải thích vì sao khác nhau.",
    ),
    starterCode:
      'account_code = "00027"\nreceipt_text = "125"\nsettled_text = "False"\n# TODO',
    answer: {
      description: p(
        "int converts only the receipt. bool on a nonempty string is true regardless of what the text says. Use an explicit mapping for declared tokens; if more than True and False are possible, validate the token first.",
        "`int` chỉ dùng cho khoản thu. Chuỗi không rỗng luôn cho `True` khi gọi `bool`, bất kể nội dung. Hãy quy định cách chuyển từng giá trị trạng thái; nếu dữ liệu không chắc chỉ có True và False thì phải kiểm tra trước.",
      ),
      code: 'account_code = "00027"\nreceipt_text = "125"\nsettled_text = "False"\nprint(account_code, 50 + int(receipt_text))\nprint(bool(settled_text), settled_text == "True")',
      result: "00027 175\nTrue False",
    },
  },
  "numbers-operators-and-units": {
    title: p(
      "Group numeric operations and convert units",
      "Nhóm phép tính và đổi đơn vị trước khi tính",
    ),
    foundation: p(
      "Parentheses make the intended grouping explicit. In the expressions here, exponentiation happens before multiplication, which happens before addition. A percent is per hundred, so convert a percent input to a decimal ratio before multiplying. For a nonnegative share count and a positive lot size, // gives the number of full lots and % gives the leftover quantity; / gives the ordinary ratio. Floor division is not rounding to nearest.",
      "Dùng ngoặc để chỉ rõ phép tính nào đi cùng nhau. Trong các biểu thức của bài, lũy thừa được tính trước phép nhân, rồi mới đến phép cộng. Phần trăm là số phần trên một trăm, nên phải đổi về tỷ lệ thập phân trước khi nhân. Với số cổ phiếu không âm và cỡ lô dương, `//` cho số lô đủ, `%` cho số cổ phiếu lẻ, còn `/` cho tỷ số thông thường. Chia lấy phần nguyên theo hướng xuống không phải làm tròn đến số gần nhất.",
    ),
    source: chapter + "#order-of-operations",
    sourceTask: p(
      "Trace an expression with parentheses and exponentiation. Check which part is operated on first.",
      "Theo dõi một biểu thức có ngoặc và lũy thừa. Chỉ ra phần nào được tính trước.",
    ),
    worked: {
      description: p(
        "Start with 500 thousand VND at 8% per year with annual compounding. Calculate the year-one and year-two balances. In a separate order, split 17 shares into full lots of 5 and leftover shares.",
        "Gửi 500 nghìn đồng với lãi suất 8% mỗi năm, lãi nhập gốc hằng năm. Tính số dư sau năm thứ nhất và thứ hai. Với một lệnh khác, chia 17 cổ phiếu thành các lô đủ 5 cổ phiếu và phần dư.",
      ),
      code:
        interest +
        '\n\nprint(f"{ending_balance(500, 8, 1):.2f}")\nprint(f"{ending_balance(500, 8, 2):.2f}")\nshares = 17\nlot_size = 5\nprint(shares // lot_size, shares % lot_size, shares / lot_size)',
      result: "540.00\n583.20\n3 2 3.4",
    },
    prompt: p(
      "On a balance of 250 cents, calculate a charge of 4% of the balance plus a separate 5 cents. Then run a zero-rate case. Also split 15 shares into lots of 5 and verify the remainder. Use code and print all three checks.",
      "Với số dư 250 cent, tính khoản phí gồm 4% số dư rồi cộng riêng 5 cent. Chạy lại với tỷ lệ 0%. Chia thêm 15 cổ phiếu thành các lô 5 và kiểm tra phần dư. Viết mã rồi in ba kết quả.",
    ),
    starterCode:
      "balance_cents = 250\nfixed_fee_cents = 5\nrates_percent = [4, 0]\nshares, lot_size = 15, 5\n# TODO",
    answer: {
      description: p(
        "The percentage part at 4% is 10 cents, so the total is 15. The zero-rate case still pays the fixed 5 cents. The share count is exactly three full lots. This example does not introduce a rule for rounding fractional cents.",
        "Ở mức 4%, phần phí theo tỷ lệ là 10 cent, tổng phí là 15. Khi tỷ lệ bằng 0 vẫn thu 5 cent cố định. Số cổ phiếu chia hết thành ba lô. Ví dụ này chưa đặt quy tắc làm tròn khi phần phí có lẻ cent.",
      ),
      code: 'balance_cents = 250\nfixed_fee_cents = 5\nfor rate_percent in (4, 0):\n    fee = balance_cents * (rate_percent / 100) + fixed_fee_cents\n    print(f"{fee:.2f}")\nshares, lot_size = 15, 5\nprint(shares // lot_size, shares % lot_size)',
      result: "15.00\n5.00\n3 0",
    },
  },
  "numbers-keyboard-and-output": {
    title: p(
      "Convert text input before formatting a result",
      "Chuyển kiểu dữ liệu nhập rồi mới định dạng kết quả",
    ),
    foundation: p(
      "input returns text even when you type digits. Convert the quantity with int and build Decimal directly from the price string, not from a float. Decimal represents these entered decimal prices without the binary approximation of float; a price with more decimal places may still need a policy decision. An f-string formats a result for display. It does not change the value used for further arithmetic.",
      "`input()` trả chuỗi dù bạn gõ toàn chữ số. Dùng `int` cho số lượng; tạo `Decimal` trực tiếp từ chuỗi giá, không chuyển qua `float`. Với giá thập phân nhập vào, cách này tránh xấp xỉ nhị phân của `float`; nếu giá có nhiều chữ số lẻ hơn quy định thì vẫn cần quy tắc xử lý. Chuỗi f chỉ định dạng kết quả để hiển thị, không đổi giá trị dùng để tính tiếp.",
    ),
    source: python + "library/functions.html#input",
    sourceTask: p(
      "Check the return type of input(). Explain why two input lines containing 4 and 32.50 cannot be multiplied as raw strings.",
      "Xem `input()` trả về kiểu gì. Giải thích vì sao không thể nhân trực tiếp hai chuỗi nhập là 4 và 32.50.",
    ),
    worked: {
      description: p(
        "The two strings stand in for two input() calls so the notebook can run without pausing. At a terminal, replace the arguments with input() calls and enter 4 on the first line, then 32.50 on the second. Use a decimal point for this program.",
        "Hai chuỗi thay cho hai lời gọi `input()` để notebook chạy một mạch. Khi dùng cửa sổ dòng lệnh, thay hai đối số bằng hai lần gọi `input()`, nhập 4 ở dòng đầu rồi 32.50 ở dòng sau. Chương trình này dùng dấu chấm thập phân.",
      ),
      code:
        tradeTotal +
        '\n\namount = trade_total("4", "32.50")\nshown = f"{amount:.2f}"\nprint("Trade total:", shown)\nprint(type(amount).__name__, type(shown).__name__)',
      result: "Trade total: 130.00\nDecimal str",
    },
    prompt: p(
      "Run the same conversion with ('0', '32.50') and ('3', '0.10'). Then test a quantity of '4.5'. Print two-decimal totals for valid rows and report ValueError for the invalid quantity. Do not round a fractional count into an integer.",
      "Chạy lại với ('0', '32.50') và ('3', '0.10'). Sau đó thử số lượng '4.5'. Với dòng hợp lệ, in tiền đến hai chữ số sau dấu chấm; với số lượng sai, báo `ValueError`. Không làm tròn số cổ phiếu lẻ thành số nguyên.",
    ),
    starterCode:
      'samples = [("0", "32.50"), ("3", "0.10"), ("4.5", "32.50")]\n# TODO: use trade_total from the previous cell',
    answer: {
      description: p(
        "Zero shares is valid and gives 0.00. Three at 0.10 gives 0.30. The fractional quantity does not match the whole-number input format and is rejected by int.",
        "Không cổ phiếu là đầu vào hợp lệ, cho 0.00. Ba cổ phiếu giá 0.10 cho 0.30. Chuỗi số lượng '4.5' không đúng định dạng số nguyên nên `int` báo lỗi.",
      ),
      code:
        tradeTotal +
        '\n\nfor quantity, price in (("0", "32.50"), ("3", "0.10"), ("4.5", "32.50")):\n    try:\n        print(f"{trade_total(quantity, price):.2f}")\n    except ValueError as error:\n        print(type(error).__name__)',
      result: "0.00\n0.30\nValueError",
    },
  },
  "numbers-classify-errors": {
    title: p(
      "Diagnose conversion, type, and formula errors",
      "Chẩn đoán lỗi chuyển kiểu, lỗi kiểu và sai công thức",
    ),
    foundation: p(
      "SyntaxError means Python cannot parse the statement. ValueError can mean the conversion is allowed but the particular text is invalid. TypeError means an operation cannot use those argument types together. A unit mistake can run to completion: 5 is a valid number but is not a decimal ratio for 5%. Record inputs, check the exception if present, and run a small case that distinguishes the intended formula from the incorrect one.",
      "`SyntaxError` nghĩa là Python không đọc được cấu trúc câu lệnh. `ValueError` có thể xảy ra khi phép chuyển kiểu hợp lệ nhưng chuỗi cụ thể không đổi được. `TypeError` xảy ra khi phép toán không hỗ trợ các kiểu đang dùng cùng nhau. Nhầm đơn vị có thể không báo lỗi: 5 là số hợp lệ nhưng không phải tỷ lệ thập phân của 5%. Ghi lại đầu vào, xem thông báo lỗi nếu có, rồi thử một ca nhỏ cho kết quả khác nhau giữa công thức đúng và sai.",
    ),
    source: python + "tutorial/errors.html#syntax-errors",
    sourceTask: p(
      "Find the line marked by the parser. Compare that stopping point with the unit error below, where both formulas are valid Python.",
      "Tìm dòng được Python đánh dấu lỗi cú pháp. So với lỗi đơn vị bên dưới, khi cả hai công thức đều là mã Python hợp lệ.",
    ),
    worked: {
      description: p(
        "The first formula treats an entered percent as a decimal ratio. With principal 1,000 and a displayed annual rate of 5%, it prints 6,000 instead of 1,050. The second formula converts the units. Two decimal places cannot fix a unit mistake.",
        "Công thức đầu dùng số phần trăm nhập vào như tỷ lệ thập phân. Gốc 1.000, lãi suất 5% mà kết quả là 6.000 thay vì 1.050. Công thức thứ hai đã đổi đơn vị. In hai chữ số sau dấu chấm không sửa được lỗi này.",
      ),
      code: 'principal = 1000\npercent = 5\nprint(f"{principal * (1 + percent):.2f}")\nprint(f"{principal * (1 + percent / 100):.2f}")',
      result: "6000.00\n1050.00",
    },
    prompt: p(
      "Use Python to test rates 'unknown', '0', and '5'. Convert the text; for rows that convert, run the corrected one-year formula. Report the conversion error without turning it into zero. Show why a zero-only numeric test would not catch the unit mistake.",
      "Dùng Python chạy thử ba lãi suất 'unknown', '0' và '5'. Chuyển chuỗi sang số; trường hợp chuyển được thì dùng công thức một năm đã sửa. Báo lỗi chuyển kiểu thay vì tự điền 0. Giải thích vì sao nếu chỉ kiểm thử tỷ lệ bằng 0 thì không bắt được lỗi đơn vị.",
    ),
    starterCode: 'principal = 1000\nrate_texts = ["unknown", "0", "5"]\n# TODO',
    answer: {
      description: p(
        "The first row reports invalid text. At zero, even the incorrect formula gives 1,000. The 5% row gives 1,050 after conversion, which exposes the bug in the unconverted formula.",
        "Dòng đầu báo chuỗi không hợp lệ. Ở mức 0%, ngay cả công thức sai cũng cho 1.000. Dòng 5% cho 1.050 sau khi đổi đơn vị, nhờ đó phát hiện được lỗi quên chia 100.",
      ),
      code: 'principal = 1000\nfor text in ("unknown", "0", "5"):\n    try:\n        percent = float(text)\n    except ValueError:\n        print("Invalid rate")\n        continue\n    print(f"{principal * (1 + percent / 100):.2f}")',
      result: "Invalid rate\n1000.00\n1050.00",
    },
  },
} satisfies Record<string, NotebookReading>;

export type BasicsTopic = keyof typeof basicsReadings;

export function basicsReadingBody(key: BasicsTopic, lang: 0 | 1) {
  return notebookReadingBody(basicsReadings[key], key, lang);
}
