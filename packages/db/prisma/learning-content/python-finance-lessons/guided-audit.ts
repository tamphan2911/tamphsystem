import { p } from "../textbook-path/model";
import { guidedDataReadings } from "./guided-audit-data";
import { notebookReadingBody, type NotebookReading } from "./notebook-reading";

const book = (section: string) => "https://www.py4e.com/html3/" + section;

export const guidedReadings = {
  ...guidedDataReadings,
  "setup-guided-trace": {
    title: p(
      "Trace a cash balance one line at a time",
      "Theo dõi số dư qua từng dòng lệnh",
    ),
    foundation: p(
      "A variable is a name that refers to a value. An assignment evaluates its right side first, then binds the name on the left. Printing a value does not assign it. Here the starting balance belongs to the account before any movement. The deposit and withdrawal are both entered as positive amounts, so the program adds the deposit and subtracts the withdrawal once. Do not also enter the withdrawal with a minus sign: that would reverse its effect. All amounts are in whole dong.",
      "Biến là tên dùng để gọi một giá trị. Khi gặp phép gán, Python tính vế phải trước rồi gán kết quả cho tên ở vế trái. Lệnh `print` chỉ hiển thị, không gán lại giá trị. Trong bài này, số dư đầu là số tiền đã có trong tài khoản. Cả tiền nộp lẫn tiền rút đều nhập dưới dạng số dương, nên ta cộng tiền nộp và trừ tiền rút một lần. Nếu vừa nhập tiền rút với dấu âm vừa dùng phép trừ, số dư sẽ tăng sai. Mọi khoản đều tính bằng đồng.",
    ),
    source: book("02-variables#statements"),
    sourceTask: p(
      "Find the distinction between an assignment and a print statement. In the example below, say which line changes a name and which only reports values.",
      "Đọc phần phân biệt phép gán và lệnh in. Trong ví dụ dưới đây, chỉ ra dòng nào gán giá trị cho biến và dòng nào chỉ hiển thị.",
    ),
    worked: {
      description: p(
        "Start at 155, add a deposit of 21, then subtract a withdrawal of 9. Printing both intermediate values lets you tell whether a wrong balance came from the deposit step or the withdrawal step. The original variable still holds 155.",
        "Bắt đầu với 155 đồng, nộp thêm 21 đồng rồi rút 9 đồng. In số dư sau từng bước để biết sai lệch xảy ra ở khoản nộp hay khoản rút. Biến `opening` vẫn giữ giá trị 155.",
      ),
      code: "opening = 155\ndeposit = 21\nwithdrawal = 9\nafter_deposit = opening + deposit\nclosing = after_deposit - withdrawal\nprint(opening, after_deposit, closing)",
      result: "155 176 167",
    },
    prompt: p(
      "Use 405, 20 and 15 for the starting balance, deposit and withdrawal. Write assignments for both intermediate balances and print them. Then change only the withdrawal to zero and rerun; check that the closing balance now equals the balance after the deposit. Add an assert for that equality in the zero-withdrawal run.",
      "Dùng 405, 20, 15 đồng lần lượt cho số dư đầu, tiền nộp và tiền rút. Viết phép gán cho số dư sau khi nộp và số dư cuối, rồi in cả hai. Sau đó chỉ đổi tiền rút thành 0 và chạy lại. Dùng `assert` để kiểm tra số dư cuối lúc này bằng số dư sau khi nộp.",
    ),
    starterCode: "opening = 405\ndeposit = 20\nwithdrawal = 15\n# TODO",
    answer: {
      description: p(
        "Both runs reach 425 after the deposit. The first withdrawal reduces that to 410, while the second run leaves 425. The equality check is meaningful because the withdrawal is zero in that run.",
        "Sau khi nộp, cả hai lần chạy đều cho 425 đồng. Rút 15 đồng thì còn 410 đồng; không rút thì vẫn còn 425 đồng. Phép kiểm tra hai số dư bằng nhau chỉ áp dụng cho lần không rút.",
      ),
      code: "opening, deposit = 405, 20\nafter_deposit = opening + deposit\nwithdrawal = 15\nclosing = after_deposit - withdrawal\nprint(after_deposit, closing)\nwithdrawal = 0\nclosing = after_deposit - withdrawal\nassert closing == after_deposit\nprint(after_deposit, closing)",
      result: "425 410\n425 425",
    },
  },
  "numbers-guided-trace": {
    title: p(
      "Apply a percentage before rounding the fee",
      "Tính phí theo tỷ lệ rồi mới làm tròn",
    ),
    foundation: p(
      "With integer operands, floor division `//` rounds the quotient down. In this rule the values are nonnegative, so that discards the fractional part of a cent. Keep the units consistent: shares times cents per share gives total cents, then multiplying by the percentage and dividing by 100 gives the fee. Do not compute `percent // 100` on its own: for every rate below 100%, that expression is zero. The rule rounds down once, after multiplying.",
      "Với hai số nguyên, phép `//` làm tròn thương xuống. Trong bài này các giá trị đều không âm, nên phần lẻ của một xu bị bỏ đi. Số cổ phiếu nhân với đơn giá tính bằng xu cho ra tổng giá trị tính bằng xu. Lấy tổng đó nhân với tỷ lệ phần trăm rồi chia 100 để tính phí. Đừng tính riêng `percent // 100`: mọi tỷ lệ dưới 100% sẽ thành 0. Quy tắc ở đây chỉ làm tròn một lần sau phép nhân.",
    ),
    source: book("02-variables#order-of-operations"),
    sourceTask: p(
      "Look at how parentheses change which operation runs first. Compare floor division after multiplication with floor division inside parentheses.",
      "Đọc cách dấu ngoặc thay đổi thứ tự tính. So sánh việc chia lấy phần nguyên sau phép nhân với việc đưa phép chia vào trong ngoặc.",
    ),
    worked: {
      description: p(
        "Five shares at 99 cents total 495 cents. The 4% fee before rounding is 19.8 cents, so the rule charges 19 cents. Rounding each share first would give 3 cents per share, or only 15 cents for the order.",
        "Năm cổ phiếu, mỗi cổ phiếu 99 xu, có tổng giá trị 495 xu. Phí 4% trước khi làm tròn là 19,8 xu, nên phí phải thu là 19 xu. Nếu làm tròn phí trên từng cổ phiếu trước, mỗi cổ phiếu chỉ còn 3 xu phí, cả lệnh chỉ thu được 15 xu.",
      ),
      code: "shares, price_cents, percent = 5, 99, 4\ngross = shares * price_cents\nfee = gross * percent // 100\nper_share_first = shares * (price_cents * percent // 100)\nprint(gross, fee, per_share_first)",
      result: "495 19 15",
    },
    prompt: p(
      "Write code that compares the two formulas above for 4 shares at 97 cents and a 3% fee. Print both fees. Then use the same code to show a zero-rate case and find one positive-rate case where the formulas agree. Avoid writing any of the answers directly into print.",
      "Viết mã so sánh hai công thức trên với 4 cổ phiếu, giá 97 xu, phí 3%. In hai mức phí. Dùng lại mã để thử mức phí 0%, rồi tìm một trường hợp tỷ lệ dương mà hai công thức cho cùng kết quả. Không ghi sẵn đáp án vào lệnh `print`.",
    ),
    starterCode: "orders = [(4, 97, 3), (4, 97, 0)]\n# TODO",
    answer: {
      description: p(
        "The two fees differ when fractions from different shares add up to a cent or more. At 200 cents and 3%, each share costs exactly 6 cents in fees, so neither formula loses a fractional cent.",
        "Hai kết quả khác nhau khi phần lẻ phí của nhiều cổ phiếu cộng lại đủ ít nhất một xu. Với đơn giá 200 xu và phí 3%, phí trên mỗi cổ phiếu đúng bằng 6 xu, nên cả hai cách đều không làm mất phần lẻ.",
      ),
      code: "orders = [(4, 97, 3), (4, 97, 0), (4, 200, 3)]\nfor shares, price, rate in orders:\n    order_fee = shares * price * rate // 100\n    unit_fee = shares * (price * rate // 100)\n    print(order_fee, unit_fee)",
      result: "11 8\n0 0\n24 24",
    },
  },
  "control-guided-trace": {
    title: p(
      "Apply each request to the current balance",
      "Xét từng đề nghị theo số dư hiện tại",
    ),
    foundation: p(
      "An if statement tests its condition before running the body. The chained comparison `0 < amount <= balance` requires both a positive request and enough money to pay it. In a loop, the name `balance` carries the result of the previous decision into the next iteration. A rejected request leaves that value unchanged. Exactly matching the available amount is allowed by `<=`; using `<` would reject it. A negative request is not a refund under this rule and must not increase the balance.",
      "Câu lệnh `if` kiểm tra điều kiện trước khi chạy khối lệnh bên trong. Điều kiện `0 < amount <= balance` đòi hỏi số tiền đề nghị phải dương và không vượt số dư. Trong vòng lặp, `balance` giữ số dư sau lần xét trước để dùng cho lần kế tiếp. Nếu từ chối, số dư không đổi. Dấu `<=` cho phép chi đúng bằng số dư; nếu đổi thành `<`, khoản đó sẽ bị từ chối. Theo quy tắc này, một đề nghị có số tiền âm không được coi là khoản hoàn trả.",
    ),
    source: book("03-conditional#chained-conditionals"),
    sourceTask: p(
      "Identify which instructions belong to a branch in the reading. Then point out which line below runs for accepted and rejected requests alike.",
      "Xác định các lệnh thuộc từng nhánh trong bài đọc. Sau đó chỉ ra dòng nào của ví dụ chạy cả khi chấp nhận lẫn khi từ chối.",
    ),
    worked: {
      description: p(
        "Starting at 66, the first request for 24 leaves 42. The request for 50 fails against 42, not 66. Print the decision and the current balance for every row so a reordering mistake is visible.",
        "Bắt đầu với 66 đồng, chi 24 đồng thì còn 42. Đề nghị chi 50 phải so với 42, không phải 66, nên bị từ chối. In kết quả xét và số dư ở từng dòng để dễ phát hiện lỗi đổi thứ tự xử lý.",
      ),
      code: "balance = 66\nfor amount in (24, 50, 42):\n    accepted = 0 < amount <= balance\n    if accepted:\n        balance -= amount\n    print(amount, accepted, balance)",
      result: "24 True 42\n50 False 42\n42 True 0",
    },
    prompt: p(
      "Start with 40 and process the requests 0, -5, 40, and 1 in order. Print each request, the Boolean decision and the remaining balance. Then change only `<=` to `<` and identify which request first changes its result.",
      "Bắt đầu với 40 đồng rồi lần lượt xét các khoản 0, -5, 40 và 1 đồng. In số tiền đề nghị, kết quả đúng/sai và số dư còn lại. Sau đó chỉ đổi `<=` thành `<`, rồi chỉ ra đề nghị đầu tiên có kết quả khác.",
    ),
    starterCode: "balance = 40\nrequests = (0, -5, 40, 1)\n# TODO",
    answer: {
      description: p(
        "The first two requests are rejected and leave 40. At 40 the comparisons differ for the first time. That choice also affects the final request, because the two runs no longer have the same balance.",
        "Hai khoản đầu bị từ chối, nên vẫn còn 40 đồng. Hai cách so sánh cho kết quả khác nhau lần đầu ở khoản 40. Quyết định đó cũng ảnh hưởng khoản cuối vì số dư ở hai lần chạy lúc này đã khác nhau.",
      ),
      code: "for exact_allowed in (True, False):\n    balance = 40\n    for amount in (0, -5, 40, 1):\n        if exact_allowed:\n            accepted = 0 < amount <= balance\n        else:\n            accepted = 0 < amount < balance\n        if accepted:\n            balance -= amount\n        print(amount, accepted, balance)",
      result:
        "0 False 40\n-5 False 40\n40 True 0\n1 False 0\n0 False 40\n-5 False 40\n40 False 40\n1 True 39",
    },
  },
  "functions-guided-trace": {
    title: p(
      "Return a fee so the caller can reuse it",
      "Trả về tiền phí để dùng tiếp khi gọi hàm",
    ),
    foundation: p(
      "A parameter is a name in the function definition. An argument is the value supplied on a call. The function below takes an amount and a cap; it returns the smaller of the rounded fee and the cap. A cap is a ceiling, not an extra charge. The calculation returns a number rather than printing it because the caller needs to add or compare that number. If execution reaches the end without a return, Python supplies None, even when the function has already printed a plausible fee.",
      "Tham số là tên được ghi trong định nghĩa hàm. Đối số là giá trị truyền vào khi gọi hàm. Hàm dưới đây nhận số tiền và mức phí tối đa, rồi trả về giá trị nhỏ hơn giữa phí đã làm tròn và mức tối đa. Đây là mức trần, không phải khoản thu thêm. Hàm dùng `return` để phần gọi có thể cộng hoặc so sánh kết quả. Nếu hàm chạy hết mà không trả giá trị, Python cho kết quả `None`, kể cả khi trên màn hình đã hiện đúng tiền phí.",
    ),
    source: book("04-functions#fruitful-functions-and-void-functions"),
    sourceTask: p(
      "Find the reading's distinction between a function used for its return value and one called for its side effect. Use that distinction to explain why adding two calls works here.",
      "Tìm chỗ bài đọc phân biệt hàm được gọi để lấy giá trị trả về với hàm được gọi để thực hiện một thao tác. Dựa vào đó, giải thích vì sao ở đây có thể cộng kết quả của hai lần gọi.",
    ),
    worked: {
      description: p(
        "Apply 10%, rounded down to whole dong, to each amount. With a cap of 3, the fee for 40 is cut from 4 to 3, but the fee for 18 stays 1. The caller adds 3 and 1. Applying the cap to that sum would answer a different question.",
        "Tính phí 10% trên từng khoản rồi làm tròn xuống đến đồng. Nếu mức tối đa là 3 đồng, khoản 40 đồng có phí giảm từ 4 xuống 3; khoản 18 đồng vẫn có phí 1. Nơi gọi cộng hai khoản phí thành 4. Áp mức tối đa lên tổng phí là một quy tắc khác.",
      ),
      code: "def fee(amount, limit):\n    return min(amount // 10, limit)\n\nfirst = fee(40, 3)\nsecond = fee(18, 3)\nprint(first, second, first + second)",
      result: "3 1 4",
    },
    prompt: p(
      "Write the fee function and use its return value for cases (0, 5), (199, 5), and (21, 5), where each pair is (amount, cap). Collect the returned fees in a list and print its sum. Add assertions for a zero input and an input that reaches the cap.",
      "Viết hàm tính phí rồi gọi với (0, 5), (199, 5) và (21, 5); mỗi cặp gồm số tiền và mức phí tối đa. Đưa các giá trị trả về vào danh sách rồi in tổng. Dùng `assert` để kiểm tra riêng khoản bằng 0 và khoản chạm mức phí tối đa.",
    ),
    starterCode: "cases = [(0, 5), (199, 5), (21, 5)]\n# TODO",
    answer: {
      description: p(
        "The three calls return 0, 5, and 2. The sum is 7. Replacing return with print would leave None entries in the list and the sum would fail.",
        "Ba lần gọi lần lượt trả về 0, 5 và 2 đồng. Tổng phí là 7 đồng. Nếu thay `return` bằng `print`, danh sách sẽ chứa `None` và không tính được tổng.",
      ),
      code: "def fee(amount, limit):\n    return min(amount // 10, limit)\n\nfees = [fee(amount, cap) for amount, cap in [(0, 5), (199, 5), (21, 5)]]\nassert fees[0] == 0\nassert fees[1] == 5\nprint(fees)\nprint(sum(fees))",
      result: "[0, 5, 2]\n7",
    },
  },
} satisfies Record<string, NotebookReading>;

export type GuidedTopic = keyof typeof guidedReadings;

export function guidedReadingBody(key: GuidedTopic, lang: 0 | 1) {
  return notebookReadingBody(guidedReadings[key], key, lang);
}
