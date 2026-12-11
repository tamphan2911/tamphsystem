import { companionLink, introCompanion } from "../coding-companions";
import { independentPractice } from "../reading-structure";
import { p } from "../textbook-path/model";
import { output, py } from "./shared";

type Pair = ReturnType<typeof p>;
type Example = { description: Pair; code: string; result: string };
type Topic = {
  title: Pair;
  foundation: Pair;
  source: string;
  sourceTask: Pair;
  worked: Example;
  figure?: Pair;
  prompt: Pair;
  answer: Example;
};

const textbook = (chapter: string) => "https://www.py4e.com/html3/" + chapter;
const tutorial = (section: string) =>
  "https://docs.python.org/3.12/tutorial/controlflow.html#" + section;
const example = (
  code: string,
  result: string,
  en: string,
  vi: string,
): Example => ({ code: code.trim(), result, description: p(en, vi) });

const withdrawal = (request: number) => `
available = 150
request = ${request}
if request <= available:
    status = "Approved"
    available -= request
else:
    status = "Declined"
print(status, available)
`;

const transfer = (amount: number, frozen: boolean) => `
amount, balance, frozen = ${amount}, 100, ${frozen ? "True" : "False"}
eligible = 0 < amount <= balance and not frozen
if eligible:
    if amount > 50:
        print("Eligible; additional review")
    else:
        print("Eligible; standard transfer")
else:
    print("Not eligible")
`;

const saving = (balance: number, target: number, contribution: number) => `
balance, target, contribution = ${balance}, ${target}, ${contribution}
months = 0
if balance < target and contribution <= 0:
    print("Target unreachable")
else:
    while balance < target:
        balance += contribution
        months += 1
    print(months, balance)
`;

const scan = (inputs: string) => `
for amounts in ${inputs}:
    for amount in amounts:
        if amount is None:
            continue
        if amount < -100:
            print(f"Review {amount}")
            break
    else:
        print("No large outflow found")
`;

export const controlReadings = {
  "control-if-else": {
    title: p(
      "Choose one branch with if and else",
      "Chọn một trong hai nhánh với if và else",
    ),
    foundation: p(
      "An `if … else` statement runs exactly one of two blocks: the first if the condition is true, the second otherwise. Indentation shows which statements belong to each block. When either branch finishes, Python continues with the first statement outside both blocks. Use a full branch when it needs both a decision label and a change to a value.",
      "Câu lệnh `if … else` chỉ chạy một trong hai khối: nếu điều kiện đúng thì chạy khối `if`, nếu sai thì chạy khối `else`. Nhìn độ thụt lề để biết một câu lệnh thuộc khối nào. Sau khi xong nhánh đã chọn, Python chạy tiếp câu lệnh nằm ngoài cả hai nhánh. Nên dùng hai khối lệnh rõ ràng nếu mỗi nhánh cần vừa ghi kết quả xét duyệt vừa xử lý số dư.",
    ),
    source: textbook("03-conditional#conditional-execution"),
    sourceTask: p(
      "Find the lines that belong to the condition and the line Python runs after it.",
      "Xác định các dòng nằm trong nhánh và dòng Python chạy tiếp sau khi ra khỏi nhánh.",
    ),
    worked: example(
      withdrawal(150) + withdrawal(151),
      "Approved 0\nDeclined 150",
      "Amounts are in thousand VND, and requests are positive in this example. Each run begins with the same 150. The rule allows a customer to withdraw exactly the available amount. A rejected request does not change the balance.",
      "Các khoản tiền tính bằng nghìn đồng; ví dụ này chỉ nhận yêu cầu dương. Mỗi lần thử đều bắt đầu với số dư 150. Khách hàng được rút đúng bằng số dư. Nếu bị từ chối, số dư không đổi.",
    ),
    figure: p(
      "Decision diagram: approve and subtract if the request is within the balance; otherwise leave the balance unchanged.",
      "Sơ đồ xét duyệt: nếu khoản rút không vượt số dư thì chấp nhận và trừ tiền; nếu vượt thì giữ nguyên số dư.",
    ),
    prompt: p(
      "Run the code with requests 100 and 151. Then indent the final `print` so it belongs to `else`. Which line disappears, and did the approval rule change?",
      "Chạy mã với hai khoản rút 100 và 151. Sau đó thụt lề lệnh `print` để đưa nó vào nhánh `else`. Dòng nào không còn in ra? Điều kiện xét duyệt có thay đổi không?",
    ),
    answer: example(
      (withdrawal(100) + withdrawal(151)).replaceAll(
        "\nprint(status, available)",
        "\n    print(status, available)",
      ),
      "Declined 150",
      "With print outside both branches, the two lines are Approved 50 and Declined 150. Moving it into else hides the approval line but does not change the decision or the final balance.",
      "Khi đặt lệnh in ngoài cả hai nhánh, kết quả gồm Approved 50 và Declined 150. Đưa lệnh in vào `else` làm mất dòng thông báo chấp nhận, nhưng quyết định và số dư vẫn như cũ.",
    ),
  },
  "control-compound-nested-rules": {
    title: p(
      "Combine conditions and nest a decision",
      "Ghép điều kiện và đặt nhánh lồng nhau",
    ),
    foundation: p(
      "Use `and` when all Boolean tests must be true, `or` when at least one is enough, and `not` to reverse a result. Python can skip the right side of `and` when the left side is already false. A nested decision differs from a combined condition: its second test only makes sense after the first decision has been made. Compare money thresholds using integer units or a stated decimal rule. A tolerance like `math.isclose` is for comparing approximate results, not for silently relaxing policy.",
      "Dùng `and` khi mọi điều kiện đều phải đúng, `or` khi chỉ cần ít nhất một điều kiện đúng, và `not` để đảo kết quả. Nếu vế trái của `and` đã sai, Python không cần xét vế phải. Nhánh lồng nhau khác điều kiện ghép: chỉ đặt câu hỏi thứ hai sau khi đã xử lý câu hỏi thứ nhất. So ngưỡng tiền bằng số nguyên theo đơn vị đã quy định hoặc dùng số thập phân với quy tắc rõ ràng. Dung sai như trong `math.isclose` dành cho kết quả gần đúng, không dùng để tự nới hạn mức.",
    ),
    source: textbook("03-conditional#logical-operators"),
    sourceTask: p(
      "Compare an `and` example with an `or` example. State which tests must pass in each.",
      "So sánh một ví dụ dùng `and` với một ví dụ dùng `or`. Nêu điều kiện cần thỏa ở mỗi ví dụ.",
    ),
    worked: example(
      transfer(75, false) + transfer(75, true),
      "Eligible; additional review\nNot eligible",
      "A transfer must be positive, within the balance, and from an active account. Only then does the team ask whether it exceeds 50 thousand VND. Both requests have the same amount and balance, but the second account is frozen.",
      "Chỉ xét chuyển khoản khi số tiền dương, không vượt số dư và tài khoản không bị khóa. Sau đó mới xét có cần kiểm tra thêm vì vượt 50 nghìn đồng hay không. Hai yêu cầu có cùng số tiền và số dư, nhưng tài khoản thứ hai bị khóa.",
    ),
    prompt: p(
      "Run three cases at a balance of 100: an active account requesting 50, an active account requesting 51, and a frozen account requesting 51. Use the outputs to explain why an approval check cannot look at amount alone.",
      "Giữ số dư 100 rồi chạy ba trường hợp: tài khoản hoạt động yêu cầu 50, tài khoản hoạt động yêu cầu 51 và tài khoản bị khóa yêu cầu 51. Dựa vào kết quả để giải thích vì sao không thể duyệt chỉ theo số tiền.",
    ),
    answer: example(
      transfer(50, false) + transfer(51, false) + transfer(51, true),
      "Eligible; standard transfer\nEligible; additional review\nNot eligible",
      "The boundary is strictly greater than 50, so 50 uses the standard process. The frozen account never reaches either inner branch.",
      "Chỉ chuyển sang kiểm tra thêm khi số tiền lớn hơn 50, nên đúng 50 vẫn đi theo quy trình bình thường. Tài khoản bị khóa không chạy nhánh nào bên trong.",
    ),
  },
  "control-for-accumulate": {
    title: p(
      "Accumulate a running balance with for",
      "Dùng for để tính số dư sau từng giao dịch",
    ),
    foundation: p(
      "A `for` loop runs its body once for each item in order. An accumulator holds the value carried from one iteration to the next. Initialize it before the loop; otherwise every update starts from the same number. Use `range(start, stop)` for generated integers when you need a count or label. It excludes stop. When you already have the cash-flow values, iterate directly over them.",
      "Vòng lặp `for` chạy một lượt cho mỗi phần tử theo thứ tự. Biến cộng dồn giữ kết quả của lượt trước để dùng cho lượt sau. Đặt giá trị ban đầu trước vòng lặp; nếu gán lại trong vòng lặp, mỗi lượt sẽ bắt đầu từ cùng một số. Dùng `range(start, stop)` khi cần tạo dãy số nguyên để đếm hoặc đánh số; dãy không chứa `stop`. Nếu đã có danh sách các khoản thu chi, hãy duyệt trực tiếp từng khoản.",
    ),
    source: textbook("05-iterations#definite-loops-using-for"),
    sourceTask: p(
      "Identify the variable that takes a new item each time through the loop.",
      "Chỉ ra biến lần lượt nhận từng phần tử khi vòng lặp chạy.",
    ),
    worked: example(
      "balance = 100\nfor change in [25, -10, 40]:\n    balance += change\n    print(balance)",
      "125\n115\n155",
      "Start with 100 thousand VND. Add each signed change, including the withdrawal of 10. Printing inside the loop shows the balance after every change, not just the final balance.",
      "Số dư đầu là 100 nghìn đồng. Cộng từng khoản có dấu, kể cả khoản rút 10 được ghi là −10. Đặt lệnh in trong vòng lặp để xem số dư sau từng giao dịch, không chỉ ở cuối.",
    ),
    prompt: p(
      "Write and run a loop starting at 70 with changes −5, 20 and −10. First print inside the loop. Then remove one level of indentation from the print line, without deleting it. Compare the outputs.",
      "Viết và chạy vòng lặp với số dư đầu 70 và các khoản −5, 20, −10. Lần đầu, đặt lệnh in trong vòng lặp. Sau đó giảm một mức thụt lề để đưa lệnh in ra ngoài, không xóa lệnh. So sánh hai kết quả.",
    ),
    answer: example(
      "balance = 70\nfor change in [-5, 20, -10]:\n    balance += change\n    print(balance)\nprint('Final:', balance)",
      "65\n85\n75\nFinal: 75",
      "The three inner prints show 65, 85 and 75. The outer print runs once. If the program has only the outer print, you see only the final balance.",
      "Ba lần in trong vòng lặp cho 65, 85 và 75. Lệnh in ở ngoài chỉ chạy một lần. Nếu chỉ giữ lệnh in ở ngoài thì bạn chỉ thấy số dư cuối.",
    ),
  },
  "control-while-target": {
    title: p(
      "Stop a while loop when a target is reached",
      "Dừng vòng lặp while khi đạt mục tiêu",
    ),
    foundation: p(
      "Python tests a `while` condition before each iteration. The body might run zero times. If it runs, it must update the state so the stop condition can eventually be reached. Use `balance < target` to stop as soon as the target is met or exceeded. If you start below the target and the contribution is not positive, reject the case instead of starting a loop that cannot finish.",
      "Python xét điều kiện của `while` trước mỗi lượt. Nếu điều kiện sai ngay từ đầu, vòng lặp không chạy lần nào. Nếu chạy, khối lệnh phải cập nhật dữ liệu sao cho cuối cùng có thể dừng. Dùng `balance < target` để dừng ngay khi số dư bằng hoặc vượt mục tiêu. Nếu số dư vẫn thấp hơn mục tiêu mà khoản nộp không dương, hãy báo không thể đạt thay vì bắt đầu một vòng lặp không dừng được.",
    ),
    source: textbook("05-iterations#the-while-statement"),
    sourceTask: p(
      "Identify the expression being tested and the statement that makes the next test different.",
      "Tìm biểu thức được kiểm tra và dòng lệnh làm cho lần kiểm tra sau có thể cho kết quả khác.",
    ),
    worked: example(
      saving(150, 350, 70),
      "3 360",
      "A saver starts with 150 thousand VND and adds 70 each month until the balance reaches at least 350. The balances after the first, second and third deposits are 220, 290 and 360. The target does not have to equal a balance exactly.",
      "Người gửi có 150 nghìn đồng và nộp thêm 70 mỗi tháng đến khi đạt ít nhất 350. Sau ba lần nộp, số dư lần lượt là 220, 290 và 360. Không cần số dư đúng bằng mục tiêu.",
    ),
    figure: p(
      "Diagram: test against 350 before adding the next deposit; end at 360.",
      "Sơ đồ: so với 350 trước khi nộp thêm; dừng ở số dư 360.",
    ),
    prompt: p(
      "Run the program with these triples (opening, target, deposit): (120, 200, 35), (200, 200, 35) and (120, 200, 0). Explain the difference between zero iterations and an unreachable target.",
      "Chạy với các bộ (số dư đầu, mục tiêu, khoản nộp): (120, 200, 35), (200, 200, 35) và (120, 200, 0). Giải thích vì sao có trường hợp không cần lặp, còn trường hợp khác lại không thể đạt mục tiêu.",
    ),
    answer: example(
      saving(120, 200, 35) + saving(200, 200, 35) + saving(120, 200, 0),
      "3 225\n0 200\nTarget unreachable",
      "In the first case the balance goes through 155 and 190 before reaching 225. The second case already meets the target. The third is below target and cannot make progress, so the guard skips the loop.",
      "Trường hợp đầu đi qua 155 và 190 rồi đạt 225. Trường hợp thứ hai đã đủ tiền ngay từ đầu. Trường hợp cuối chưa đạt và số dư không thể tăng nên chương trình báo lỗi đầu vào thay vì chạy vòng lặp.",
    ),
  },
  "control-loop-control": {
    title: p(
      "Skip a row, stop at a match, or report no match",
      "Bỏ qua dòng, dừng khi tìm thấy, hoặc báo không có kết quả",
    ),
    foundation: p(
      "`continue` skips the rest of the current iteration. `break` exits the innermost loop. The `else` attached to a loop runs when the loop finishes normally without `break`, even if it was empty. If you need every matching row rather than the first, do not break. In a `while` loop, check that `continue` cannot skip the update needed to reach the stopping condition.",
      "`continue` bỏ phần còn lại của lượt hiện tại và chuyển sang lượt sau. `break` thoát khỏi vòng lặp trong cùng. Khối `else` của một vòng lặp chỉ chạy khi vòng lặp kết thúc bình thường, không gặp `break`, kể cả khi không có phần tử nào. Nếu cần lấy tất cả dòng thỏa điều kiện thì không được dừng ở kết quả đầu tiên. Trong `while`, đừng để `continue` bỏ qua bước cập nhật cần thiết để vòng lặp dừng.",
    ),
    source: tutorial("else-clauses-on-loops"),
    sourceTask: p(
      "Identify why a completed search with no result reaches `else` while an early match does not.",
      "Chỉ ra vì sao duyệt hết mà không tìm thấy thì chạy `else`, còn tìm thấy sớm thì không.",
    ),
    worked: example(
      scan("[[None, 40, -120, -150]]"),
      "Review -120",
      "Find the first posted outflow strictly below −100 thousand VND. Missing amounts are represented by None; skip them instead of comparing them to a number. The row for −150 is not needed once −120 has been found.",
      "Tìm khoản chi đầu tiên có giá trị ghi sổ nhỏ hơn −100 nghìn đồng. Khoản chưa có số được biểu diễn bằng `None`; bỏ qua dòng đó thay vì đem so với số. Khi đã gặp −120, không cần xét dòng −150 nữa.",
    ),
    prompt: p(
      "Run the code on [None, −100, 10], [None, −100, −101], and an empty list. Explain when the loop's `else` runs. Then change the policy to include exactly −100 and run the same inputs again.",
      "Chạy mã với [None, −100, 10], [None, −100, −101] và danh sách rỗng. Giải thích khi nào `else` của vòng lặp chạy. Sau đó sửa điều kiện để lấy cả −100 và chạy lại ba đầu vào.",
    ),
    answer: example(
      scan("[[None, -100, 10], [None, -100, -101], []]"),
      "No large outflow found\nReview -101\nNo large outflow found",
      "If you change < to <=, both nonempty lists stop at −100. An empty list still reaches else. The else is aligned with for, not with the inner if.",
      "Nếu đổi dấu < thành <=, cả hai danh sách có dữ liệu đều dừng ở −100. Danh sách rỗng vẫn chạy `else`. Khối `else` này thẳng hàng với `for`, không phải với `if` bên trong.",
    ),
  },
} satisfies Record<string, Topic>;

const trade = `def trade_total(shares, unit_price, fee=0):
    gross = shares * unit_price
    return gross + fee`;
const finance = `def net_proceeds(shares, price, fee):
    return shares * price - fee`;
const interest = `def rate_to_decimal(percent):
    return percent / 100

def annual_interest(principal, percent):
    rate = rate_to_decimal(percent)
    return principal * rate`;
const fees = `def equal_payments(payment, periods):
    if periods < 0:
        raise ValueError("periods must be nonnegative")
    if periods == 0:
        return 0
    return payment + equal_payments(payment, periods - 1)`;

export const functionReadings = {
  "functions-define-and-call": {
    title: p(
      "Define, call, and return from a function",
      "Định nghĩa, gọi hàm và nhận giá trị trả về",
    ),
    foundation: p(
      "A function groups a computation so it can be reused. A parameter is a name in the definition; an argument is the value passed in a particular call. `def` creates the function. A later call executes its body. `return` gives the caller a value; `print` only displays a value, and a function that finishes without returning anything yields `None`.",
      "Hàm gom các câu lệnh để dùng lại. Tham số là tên trong phần định nghĩa, còn đối số là giá trị truyền vào ở một lần gọi cụ thể. `def` tạo hàm; phần thân chỉ chạy khi gọi. `return` trả kết quả về nơi gọi, còn `print` chỉ hiển thị. Nếu hàm chạy đến cuối mà không trả giá trị, nơi gọi nhận `None`.",
    ),
    source: textbook("04-functions#fruitful-functions-and-void-functions"),
    sourceTask: p(
      "Identify which example produces a value for use in a second calculation.",
      "Tìm ví dụ trả giá trị để dùng tiếp trong một phép tính khác.",
    ),
    worked: example(
      finance +
        "\n\nfirst = net_proceeds(3, 20, 2)\nsecond = net_proceeds(5, 20, 0)\nprint(first, second, first + second)",
      "58 100 158",
      "Both reports use the same rule: sale value less a fixed fee. The calculation is in the function; the calling code displays the individual results and their sum.",
      "Hai báo cáo dùng chung quy tắc: lấy tiền bán trừ một khoản phí cố định. Hàm làm phép tính; phần gọi hàm in từng kết quả và in tổng.",
    ),
    prompt: p(
      "Use the function to combine the proceeds of two shares at 30 with fee 4 and one share at 30 with fee 0. Then replace return with print and rerun. What is stored, and where does addition fail?",
      "Dùng hàm để tính tổng tiền thu từ hai cổ phiếu giá 30, phí 4 và một cổ phiếu giá 30, không mất phí. Sau đó đổi `return` thành `print` rồi chạy thử. Biến nhận giá trị gì và lỗi xảy ra ở đâu khi cộng?",
    ),
    answer: example(
      finance +
        "\n\nfirst = net_proceeds(2, 30, 4)\nsecond = net_proceeds(1, 30, 0)\nprint(first, second, first + second)",
      "56 30 86",
      "Replacing return with print displays 56 and 30, but stores None in both variables. Adding two None values raises a TypeError. Keep return in the calculation.",
      "Đổi thành `print` vẫn hiện 56 và 30, nhưng cả hai biến đều nhận `None`. Phép cộng hai giá trị `None` báo `TypeError`. Giữ `return` trong hàm tính.",
    ),
  },
  "functions-trace-function": {
    title: p(
      "Trace a function call and test its contract",
      "Theo dõi lời gọi hàm và kiểm thử quy ước đầu vào",
    ),
    foundation: p(
      "A function contract states what the inputs mean, what the function returns, and which inputs are allowed. A caller pauses while a nested call runs, then continues with the returned value. Naming the units helps prevent a number like 5 from being mistaken for a rate of 500%. Test one ordinary case and at least one boundary.",
      "Trước khi viết hàm, hãy nêu đầu vào mang ý nghĩa gì, hàm trả kết quả gì và chấp nhận những giá trị nào. Khi gọi hàm khác, phần đang chạy chờ kết quả trả về rồi mới tiếp tục. Ghi rõ đơn vị để không nhầm số 5 là lãi suất 500%. Nên kiểm thử một trường hợp thông thường và ít nhất một trường hợp ở biên.",
    ),
    source: textbook("04-functions#parameters-and-arguments"),
    sourceTask: p(
      "Point out the parameter in the definition and the argument in the call.",
      "Chỉ rõ đâu là tham số trong phần định nghĩa và đâu là đối số ở lời gọi.",
    ),
    worked: example(
      interest + "\n\nprint(annual_interest(800, 5))",
      "40.0",
      "The function takes a principal and a percentage such as 5 for 5%. The inner function returns 0.05. The outer call returns the one-year interest, not the ending balance: 800 × 0.05.",
      "Đầu vào là tiền gốc và lãi suất theo phần trăm, chẳng hạn nhập 5 cho 5%. Hàm bên trong trả 0,05. Hàm bên ngoài trả riêng tiền lãi một năm: 800 × 0,05, không cộng tiền gốc.",
    ),
    figure: p(
      "The outer call passes 5 to rate_to_decimal, receives 0.05, and returns 40.",
      "Hàm ngoài truyền 5 vào rate_to_decimal, nhận 0,05 rồi trả về 40.",
    ),
    prompt: p(
      "Write assertions for 250 at 8%, zero rate, and zero principal. Add code to print the balance after one year for 250 at 8% without changing the interest function.",
      "Viết `assert` cho ba ca: 250 với lãi suất 8%, lãi suất bằng 0, và tiền gốc bằng 0. Viết thêm mã in số dư sau một năm cho 250 với lãi suất 8%, không sửa hàm tính tiền lãi.",
    ),
    answer: example(
      interest +
        "\n\nassert annual_interest(250, 8) == 20\nassert annual_interest(250, 0) == 0\nassert annual_interest(0, 8) == 0\nprint(250 + annual_interest(250, 8))",
      "270.0",
      "The function returns 20, so the caller adds 250 only when it needs the ending balance. For general float comparisons, use a documented tolerance, or Decimal when exact decimal rules are required.",
      "Hàm trả 20; nơi gọi chỉ cộng thêm 250 khi cần số dư cuối kỳ. Khi so sánh kết quả `float` nói chung, quy định sai số cho phép; nếu cần quy tắc thập phân chính xác thì dùng `Decimal`.",
    ),
  },
  "functions-scope-defaults": {
    title: p(
      "Use local variables and default arguments",
      "Dùng biến cục bộ và đối số mặc định",
    ),
    foundation: p(
      "A name assigned inside a function is generally local to that call. The caller receives whatever is returned, not the local names themselves. A default is used only when the caller omits the argument. A keyword argument names its parameter. A number like 0 is a safe default here; a list used as a default can be shared by later calls, so use None and create a new list inside the function.",
      "Tên biến được gán trong hàm thường chỉ có hiệu lực trong lần gọi đó. Nơi gọi nhận giá trị do hàm trả về, không lấy được tên biến cục bộ. Giá trị mặc định chỉ dùng khi người gọi không truyền đối số. Khi truyền theo tên, bạn chỉ rõ đối số thuộc tham số nào. Dùng số 0 làm mặc định ở đây là phù hợp. Nếu cần một danh sách tùy chọn, hãy dùng mặc định `None` rồi tạo danh sách mới trong hàm để các lần gọi không dùng chung một danh sách.",
    ),
    source: tutorial("default-argument-values"),
    sourceTask: p(
      "Compare omitting a parameter with passing a value explicitly, and note when the default is evaluated.",
      "So sánh việc bỏ qua đối số với truyền giá trị rõ ràng, rồi ghi lại thời điểm Python tính giá trị mặc định.",
    ),
    worked: example(
      trade +
        "\n\nprint(trade_total(4, 10))\nprint(trade_total(shares=4, unit_price=10, fee=2))",
      "40\n42",
      "Each call computes its own gross value. The first uses fee 0; the second specifies fee 2. If the caller needs gross proceeds as well as total, the function must expose that value explicitly.",
      "Mỗi lần gọi tính riêng giá trị `gross`. Lần đầu dùng phí mặc định 0; lần hai truyền rõ phí 2. Nếu nơi gọi cũng cần giá trị trước phí, hàm phải trả thêm giá trị đó.",
    ),
    prompt: p(
      "Write tests showing that omitting the fee and passing fee=0 agree for 4 shares at 10. Then check that fee=3 increases the total by 3. Keep the fee as a parameter rather than a global variable.",
      "Viết kiểm thử để chứng minh bỏ qua phí và truyền `fee=0` cho cùng kết quả khi mua 4 cổ phiếu giá 10. Sau đó kiểm tra `fee=3` làm tổng tăng 3. Giữ phí là tham số, không chuyển thành biến toàn cục.",
    ),
    answer: example(
      trade +
        "\n\nassert trade_total(4, 10) == trade_total(4, 10, fee=0)\nassert trade_total(4, 10, fee=3) - trade_total(4, 10) == 3\nprint(trade_total(4, 10, fee=3))",
      "43",
      "An omitted value uses zero by definition. A supplied value replaces the default; it is not added on top of the default.",
      "Không truyền phí thì hàm lấy 0 theo định nghĩa. Nếu đã truyền phí, giá trị đó thay cho mức mặc định.",
    ),
  },
  "functions-utility-functions": {
    title: p(
      "Choose built-ins for totals and comparisons",
      "Chọn hàm có sẵn để cộng và so sánh",
    ),
    foundation: p(
      "A built-in such as `sum`, `min`, or `max` is available without an import; standard-library functions such as `math.sqrt` live in a module. Choose a function based on the question. A net total keeps signs; the largest by magnitude ignores sign during comparison but can still return the original signed value. Formatting to two places produces text for display, not a number for further arithmetic.",
      "Các hàm như `sum`, `min`, `max` có sẵn, không cần lệnh `import`. Hàm trong thư viện chuẩn, chẳng hạn `math.sqrt`, nằm trong một mô-đun. Hãy chọn hàm theo câu hỏi: tính tổng ròng phải giữ dấu; tìm khoản biến động lớn nhất thì so theo độ lớn nhưng vẫn có thể giữ dấu của khoản được chọn. Định dạng hai chữ số sau dấu chấm tạo chuỗi để hiển thị, không phải số để tính tiếp.",
    ),
    source: textbook("04-functions#math-functions"),
    sourceTask: p(
      "Find a call that needs an import. Compare it with a built-in used in the worked code.",
      "Tìm một lời gọi cần `import` rồi so sánh với hàm có sẵn trong ví dụ bên dưới.",
    ),
    worked: example(
      'changes = [40, -65, 15]\nnet = sum(changes)\nlargest = max(changes, key=abs)\nprint(net, largest)\nprint(f"{net:.2f}")',
      "-10 -65\n-10.00",
      "The values are signed cash movements in thousand VND. max compares 40, 65 and 15, then returns the original −65. The displayed −10.00 is text. Do not replace the numeric net with that string if you still need it for arithmetic.",
      "Đây là các khoản thu chi có dấu, tính bằng nghìn đồng. `max` so 40, 65 và 15 rồi trả phần tử gốc −65. Dòng in −10.00 là chuỗi. Nếu còn cần tính tiếp thì giữ `net` dưới dạng số.",
    ),
    prompt: p(
      "Write and run code that reports the net, largest signed movement by magnitude, and sum of magnitudes for [25, −40, 8]. Then run it on an empty list. Use default=None for the search result when no movement exists.",
      "Viết và chạy mã in tổng ròng, khoản có độ lớn cao nhất nhưng giữ dấu, và tổng các độ lớn của [25, −40, 8]. Sau đó thử danh sách rỗng. Dùng `default=None` để báo không có khoản nào được chọn.",
    ),
    answer: example(
      "for changes in ([25, -40, 8], []):\n    print(sum(changes), max(changes, key=abs, default=None), sum(abs(value) for value in changes))",
      "-7 -40 73\n0 None 0",
      "An empty list contributes zero to either total, but it has no largest movement. Do not report that nonexistent row as a real zero-valued transaction.",
      "Danh sách rỗng cho tổng bằng 0, nhưng không có giao dịch nào để chọn. Đừng biến kết quả không tìm thấy thành một giao dịch có giá trị 0.",
    ),
  },
  "functions-lambda-and-recursion": {
    title: p(
      "Read a sort key and trace a recursive call",
      "Đọc khóa sắp xếp và theo dõi lời gọi đệ quy",
    ),
    foundation: p(
      "A lambda creates a small function that evaluates one expression. A sort key is any callable that returns the comparison value for each item. Recursion is unrelated to lambda: a function calls itself with a smaller problem, and a base case returns without another call. For repeated equal payments, multiplication is simpler. Recursion is useful here to show how calls wait and return.",
      "`lambda` tạo một hàm ngắn chỉ tính một biểu thức. Khi sắp xếp, hàm khóa trả về giá trị dùng để so sánh từng phần tử. Đệ quy là khái niệm khác: hàm tự gọi với bài toán nhỏ hơn và trả kết quả ngay ở trường hợp dừng. Với các khoản trả bằng nhau, phép nhân đơn giản hơn. Ví dụ đệ quy ở đây giúp nhìn rõ cách các lần gọi chờ và trả kết quả.",
    ),
    source: tutorial("lambda-expressions"),
    sourceTask: p(
      "In the tutorial's sorting example, point to the input item and the part returned by the lambda.",
      "Trong ví dụ sắp xếp của tài liệu, chỉ ra phần tử đưa vào và phần lambda trả về.",
    ),
    worked: example(
      "prices = [('Fund A', 34), ('Fund B', 20)]\nprint(sorted(prices, key=lambda row: row[1]))\n\n" +
        fees +
        "\n\nprint(equal_payments(80, 3))",
      "[('Fund B', 20), ('Fund A', 34)]\n240",
      "The sort key uses the price without altering the original list. The recursive call for three payments of 80 waits for the result for two, and so on until zero periods returns zero. The returns build 0, 80, 160 and 240. A negative count would move away from the base case, so the function rejects it.",
      "Hàm khóa lấy giá để sắp xếp; danh sách gốc không đổi. Lần gọi tính ba khoản 80 đợi kết quả của hai khoản, rồi tiếp tục đến 0 kỳ thì trả 0. Khi trả ngược về, các kết quả lần lượt là 0, 80, 160 và 240. Nếu số kỳ âm, trừ tiếp 1 sẽ càng xa mốc 0; vì vậy hàm từ chối đầu vào này.",
    ),
    prompt: p(
      "Check that zero periods returns 0, four periods at 50 return 200, and −1 period raises the expected exception. Explain why replacing the zero-period return with payment would overstate the total.",
      "Kiểm thử để thấy 0 kỳ trả 0, bốn kỳ với mỗi khoản 50 trả 200, và −1 kỳ báo lỗi đúng loại. Giải thích vì sao nếu trả một khoản tiền ở mốc 0 kỳ thì tổng sẽ bị tính dư.",
    ),
    answer: example(
      fees +
        "\n\nassert equal_payments(50, 0) == 0\nassert equal_payments(50, 4) == 200\ntry:\n    equal_payments(50, -1)\nexcept ValueError as err:\n    print(err)\nelse:\n    raise AssertionError('negative period was accepted')",
      "periods must be nonnegative",
      "Returning payment in the zero-period case would add a fifth payment to the four-period example. The exception prevents invalid input from recursing.",
      "Nếu trả về một khoản tiền ở mốc 0 kỳ, ví dụ bốn kỳ sẽ bị cộng thêm khoản thứ năm. Việc báo lỗi chặn đầu vào không hợp lệ trước khi gọi đệ quy.",
    ),
  },
} satisfies Record<string, Topic>;

export const controlAndFunctionReadings = {
  ...controlReadings,
  ...functionReadings,
};
export type ControlTopic = keyof typeof controlAndFunctionReadings;
export const controlNotebook = (key: ControlTopic) =>
  introCompanion("reading-" + key);

const figures: Partial<Record<ControlTopic, string>> = {
  "control-if-else": "withdrawal",
  "control-while-target": "savings-loop",
  "functions-trace-function": "function-call",
};

export function controlReadingBody(key: ControlTopic, lang: 0 | 1) {
  const {
    foundation,
    source,
    sourceTask,
    worked,
    figure,
    prompt,
    answer,
  }: Topic = controlAndFunctionReadings[key];
  const name = source.includes("py4e.com")
    ? "Python for Everybody"
    : "Python 3.12";
  const render = (e: Example, locale: 0 | 1) =>
    [e.description[locale], py(e.code).trim(), output(e.result).trim()].join(
      "\n\n",
    );
  return [
    lang ? "## Khái niệm và quy tắc" : "## Concepts and rules",
    foundation[lang],
    `[${name}](${source}): ${sourceTask[lang]}`,
    lang ? "## Ví dụ có lời giải" : "## Worked example",
    render(worked, lang),
    figure &&
      `![${figure[lang]}](/course-materials/python-finance/${figures[key]}.svg)`,
    independentPractice(
      [
        p(
          prompt[0] + "\n\n" + companionLink(controlNotebook(key), 0),
          prompt[1] + "\n\n" + companionLink(controlNotebook(key), 1),
        ),
        p(
          render(answer, 0) +
            "\n\n" +
            companionLink(controlNotebook(key), 0, true),
          render(answer, 1) +
            "\n\n" +
            companionLink(controlNotebook(key), 1, true),
        ),
      ],
      lang,
    ),
  ]
    .filter(Boolean)
    .join("\n\n");
}
