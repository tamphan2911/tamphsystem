import { p } from "../textbook-path/model";
import type { NotebookReading } from "./notebook-reading";

const book = (section: string) => "https://www.py4e.com/html3/" + section;

const closeBalance = [
  "def closing(opening, deposit, withdrawal):",
  "    fee = 3 if withdrawal > 0 else 0",
  "    return opening + deposit - withdrawal - fee",
].join("\n");

const orderCost = [
  "def cost(shares, price_cents, percent):",
  "    if shares == 0:",
  "        return 0",
  "    gross = shares * price_cents",
  "    commission = gross * percent // 100",
  "    return gross + commission + 5",
].join("\n");

const decide = [
  "def process(balance, requests):",
  "    decisions = []",
  "    for amount in requests:",
  "        accepted = 0 < amount <= balance",
  "        if accepted:",
  "            balance -= amount",
  "        decisions.append((amount, accepted, balance))",
  "    return decisions, balance",
].join("\n");

const perTradeFee = [
  "def fee(amount, cap):",
  "    return min(amount // 10, cap)",
].join("\n");

export const boundaryBasicsReadings = {
  "setup-boundary-review": {
    title: p(
      "Test when a withdrawal fee should disappear",
      "Kiểm tra khi nào không thu phí rút tiền",
    ),
    foundation: p(
      "A boundary test uses values at or near the point where a rule changes. A withdrawal is a positive amount here, and the account charges a fee of 3 dong only if the withdrawal is greater than zero. A deposit still increases the balance when the withdrawal is zero. Test with and without a withdrawal while holding the deposit fixed. Otherwise you cannot tell which change produced the difference. The expression before if is used only when the condition is true; the value after else is used otherwise.",
      "Ca kiểm thử biên dùng giá trị ngay tại hoặc sát điểm quy tắc thay đổi. Khoản rút được nhập dưới dạng số dương. Tài khoản chỉ thu phí 3 đồng nếu khoản rút lớn hơn 0. Khi không rút, tiền nộp vẫn làm tăng số dư. Hãy giữ nguyên tiền nộp rồi thử hai trường hợp có và không có khoản rút. Nếu đổi cả hai, bạn khó biết điều gì làm kết quả thay đổi. Trong biểu thức điều kiện, Python chọn phần trước `if` khi điều kiện đúng, và phần sau `else` khi điều kiện sai.",
    ),
    source:
      "https://docs.python.org/3.12/reference/expressions.html#conditional-expressions",
    sourceTask: p(
      "Locate the condition in the language reference, then identify the two possible values of fee in the function.",
      "Xác định vị trí của điều kiện trong tài liệu, rồi chỉ ra hai giá trị mà biến phí có thể nhận.",
    ),
    worked: {
      description: p(
        "Both cases start at 170 and receive 24. With a withdrawal of 12, subtract 12 and then 3. With no withdrawal, neither deduction applies; the result is 194, not 170.",
        "Hai trường hợp cùng bắt đầu ở 170 đồng và nộp thêm 24. Rút 12 đồng thì trừ 12 rồi trừ thêm 3 đồng phí. Không rút thì không trừ khoản nào: số dư là 194, không phải 170.",
      ),
      code:
        closeBalance +
        "\n\nfor withdrawal in (12, 0):\n    print(withdrawal, closing(170, 24, withdrawal))",
      result: "12 179\n0 194",
    },
    prompt: p(
      "Run three cases with an opening balance of 415: deposit 22 with a withdrawal of 0, deposit 22 with a withdrawal of 1, and no movement. Write assertions for all three. Then temporarily make the fee always 3 and identify which assertions catch that error.",
      "Chạy ba ca với số dư đầu 415 đồng: nộp 22 và không rút; nộp 22 và rút 1; không nộp, không rút. Viết `assert` cho cả ba. Sau đó thử sửa hàm thành luôn thu phí 3 đồng và xem ca nào phát hiện lỗi.",
    ),
    starterCode: "cases = [(415, 22, 0), (415, 22, 1), (415, 0, 0)]\n# TODO",
    answer: {
      description: p(
        "A withdrawal of just 1 reduces the balance by 4 compared with the same deposit and no withdrawal. A fixed fee also changes both cases with zero withdrawal, so those assertions catch it.",
        "Rút 1 đồng làm số dư giảm 4 đồng so với trường hợp nộp cùng số tiền nhưng không rút. Nếu luôn thu phí, cả hai ca không rút tiền đều cho kết quả sai.",
      ),
      code:
        closeBalance +
        "\n\nfor args, expected in [((415, 22, 0), 437), ((415, 22, 1), 433), ((415, 0, 0), 415)]:\n    result = closing(*args)\n    assert result == expected\n    print(args, result)",
      result: "(415, 22, 0) 437\n(415, 22, 1) 433\n(415, 0, 0) 415",
    },
  },
  "numbers-boundary-review": {
    title: p(
      "Distinguish a zero rate from a zero-share order",
      "Phân biệt phí 0% với lệnh không có cổ phiếu",
    ),
    foundation: p(
      "An order can have two different charges: a percentage commission and a fixed order charge. Here a filled order pays a 5-cent charge even if the rate is zero. An order with zero shares is not filled and costs nothing. The commission is computed on the entire gross amount and rounded down once. Check an ordinary order first, then vary the rate and the quantity separately. Multiplying by a percentage expressed as an integer requires division by 100; the fixed 5 cents is not a percentage.",
      "Một lệnh có thể phát sinh hai khoản: phí theo tỷ lệ và phí cố định. Theo quy tắc bài này, lệnh đã khớp vẫn chịu phí cố định 5 xu ngay cả khi tỷ lệ phí bằng 0%. Lệnh có số cổ phiếu bằng 0 được coi là chưa khớp và không mất tiền. Tính phí tỷ lệ trên tổng giá trị rồi mới làm tròn xuống một lần. Thử ca thông thường trước, sau đó lần lượt đổi tỷ lệ và số lượng. Tỷ lệ nhập dưới dạng phần trăm phải chia 100; khoản 5 xu là số tiền, không phải tỷ lệ.",
    ),
    source: book("02-variables#order-of-operations"),
    sourceTask: p(
      "Explain which operations must be grouped before using floor division, and why the fixed charge belongs outside that calculation.",
      "Giải thích cần tính những phép nào trước phép chia lấy phần nguyên, và vì sao phí cố định không nằm trong phép tính theo tỷ lệ.",
    ),
    worked: {
      description: p(
        "Six shares at 111 cents give a gross amount of 666. The commission is 33 cents after rounding down. The fixed charge brings the total to 704. If only the rate becomes zero, the total is still 671.",
        "Sáu cổ phiếu giá 111 xu có tổng giá trị 666 xu. Phí theo tỷ lệ sau khi làm tròn xuống là 33 xu. Cộng phí cố định thì phải trả 704 xu. Nếu chỉ đổi tỷ lệ thành 0%, tổng vẫn là 671 xu.",
      ),
      code:
        orderCost +
        "\n\nprint(cost(6, 111, 5), cost(6, 111, 0), cost(0, 111, 5))",
      result: "704 671 0",
    },
    prompt: p(
      "Keep the price at 99 cents. Test (shares, rate) of (0, 3), (1, 0), (1, 1) and (2, 1). Assert the total for each. Explain why the two-share order is the only one of the 1% cases with a nonzero commission.",
      "Giữ đơn giá 99 xu. Thử các cặp (số cổ phiếu, tỷ lệ phần trăm) là (0, 3), (1, 0), (1, 1) và (2, 1). Dùng `assert` cho tổng tiền ở từng ca. Giải thích vì sao trong hai lệnh phí 1%, chỉ lệnh hai cổ phiếu có phí tỷ lệ khác 0.",
    ),
    starterCode: "cases = [(0, 3), (1, 0), (1, 1), (2, 1)]\nprice = 99\n# TODO",
    answer: {
      description: p(
        "An order for one share at 1% incurs a commission of 0.99 cents before rounding down, while two shares incur 1.98 cents. The fixed charge is 5 in all the filled cases and absent from the zero-share case.",
        "Phí 1% của một cổ phiếu là 0,99 xu trước khi làm tròn xuống, còn hai cổ phiếu là 1,98 xu. Phí cố định 5 xu áp dụng cho mọi lệnh đã khớp và không áp dụng khi số lượng bằng 0.",
      ),
      code:
        orderCost +
        "\n\nfor shares, rate, expected in [(0, 3, 0), (1, 0, 104), (1, 1, 104), (2, 1, 204)]:\n    total = cost(shares, 99, rate)\n    assert total == expected\n    print(shares, rate, total)",
      result: "0 3 0\n1 0 104\n1 1 104\n2 1 204",
    },
  },
  "control-boundary-review": {
    title: p(
      "Test a request that uses the entire balance",
      "Thử đề nghị chi đúng bằng số dư",
    ),
    foundation: p(
      "When a condition has endpoints, test values just below, at, and above them. A request must be greater than zero and may be exactly equal to the current balance. Each accepted row changes the state for the rows after it. Checking only the final balance can hide a wrong intermediate decision; keep a decision record with both the request and the balance after processing it. An empty list of requests should yield no records and leave the opening balance unchanged.",
      "Với điều kiện có ngưỡng, hãy thử giá trị ngay dưới, đúng bằng và ngay trên ngưỡng. Số tiền đề nghị phải lớn hơn 0 và có thể đúng bằng số dư hiện tại. Mỗi khoản được chấp nhận làm đổi số dư dùng để xét các khoản sau. Chỉ xem số dư cuối có thể bỏ sót quyết định sai ở giữa; hãy lưu cả khoản đề nghị, kết quả xét và số dư sau đó. Danh sách đề nghị rỗng không sinh dòng kết quả và không làm đổi số dư đầu.",
    ),
    source: book("05-iterations#definite-loops-using-for"),
    sourceTask: p(
      "Identify when a for loop advances to the next value. Compare the number of decisions produced for a list with three values and an empty list.",
      "Xác định lúc vòng `for` chuyển sang giá trị tiếp theo. So sánh số quyết định sinh ra khi có ba đề nghị và khi danh sách rỗng.",
    ),
    worked: {
      description: p(
        "At a balance of 72, a request for 73 fails. The next request for 72 is allowed and leaves zero. The request for 17 fails against zero: it is not compared with the original 72.",
        "Với số dư 72 đồng, khoản 73 bị từ chối. Khoản 72 tiếp theo được chi, đưa số dư về 0. Khoản 17 sau đó phải so với 0 chứ không phải số dư đầu 72.",
      ),
      code:
        decide +
        "\n\nrows, final = process(72, [73, 72, 17])\nfor row in rows:\n    print(row)\nprint('Final:', final)",
      result: "(73, False, 72)\n(72, True, 0)\n(17, False, 0)\nFinal: 0",
    },
    prompt: p(
      "Start at 30. Compare processing [31, 29, 1] and [1, 30, 29]. Test each accepted/rejected sequence and both final balances. Then verify that there are no decisions and no change in balance for [].",
      "Bắt đầu với 30 đồng. So sánh hai thứ tự [31, 29, 1] và [1, 30, 29]. Kiểm tra dãy quyết định chấp nhận hoặc từ chối, cùng số dư cuối của từng lần chạy. Sau đó xác nhận [] không sinh quyết định nào và không làm đổi số dư.",
    ),
    starterCode:
      "opening = 30\nsequences = [[31, 29, 1], [1, 30, 29], []]\n# TODO",
    answer: {
      description: p(
        "Both sequences end at zero, but in the first the opening request fails and in the second the middle one fails. The assertion on the decision sequence catches errors that a final-balance-only check misses.",
        "Cả hai dãy đều đưa số dư về 0, nhưng dãy đầu từ chối khoản đầu, còn dãy sau từ chối khoản ở giữa. Kiểm tra dãy quyết định giúp phát hiện lỗi mà chỉ nhìn số dư cuối sẽ bỏ qua.",
      ),
      code:
        decide +
        "\n\nfor requests, expected in [([31, 29, 1], [False, True, True]), ([1, 30, 29], [True, False, True]), ([], [])]:\n    rows, final = process(30, requests)\n    decisions = [row[1] for row in rows]\n    assert decisions == expected\n    assert final == (0 if requests else 30)\n    print(decisions, final)",
      result: "[False, True, True] 0\n[True, False, True] 0\n[] 30",
    },
  },
  "functions-boundary-review": {
    title: p(
      "Test a fee cap per transaction, not per batch",
      "Kiểm tra mức phí tối đa trên từng giao dịch",
    ),
    foundation: p(
      "A helper's contract specifies the units and scope of its input and output. Here fee accepts one transaction amount and returns a fee in whole dong, rounded down and capped for that transaction. The caller adds those returned values. Capping the sum limits the whole batch, a different policy. For a cap of 5, compare amounts of 49, 50 and 60: they lie below, at, and above the cutoff where the uncapped fee reaches or exceeds the cap. Include zero and a cap of zero as separate valid inputs.",
      "Quy ước của hàm phải nêu rõ đơn vị và phạm vi của đầu vào, đầu ra. Ở đây hàm nhận số tiền của một giao dịch, tính phí, làm tròn xuống đến đồng và áp mức tối đa cho chính giao dịch đó. Nơi gọi cộng các giá trị trả về. Nếu giới hạn sau khi cộng, mức trần sẽ áp cho cả lô: đó là quy tắc khác. Với mức trần 5 đồng, hãy so sánh các khoản 49, 50 và 60 đồng: phí chưa giới hạn lần lượt thấp hơn, đúng bằng và cao hơn mức trần. Khoản tiền bằng 0 và mức trần bằng 0 cũng là hai đầu vào hợp lệ cần thử riêng.",
    ),
    source: book("04-functions#parameters-and-arguments"),
    sourceTask: p(
      "In the textbook, identify where arguments become parameter values. In this example, count how many times the amount changes within the batch.",
      "Trong bài đọc, tìm chỗ đối số được gán cho tham số. Ở ví dụ này, xác định có bao nhiêu lần gọi dùng số tiền khác nhau trong cùng một lô.",
    ),
    worked: {
      description: p(
        "At a cap of 5, amounts 49, 50, and 60 yield 4, 5, and 5. The sum is 14. Applying min once to the sum of uncapped fees would give only 5.",
        "Với mức tối đa 5 đồng, các khoản 49, 50 và 60 lần lượt có phí 4, 5 và 5. Tổng phí là 14 đồng. Nếu cộng phí chưa giới hạn rồi chỉ dùng `min` một lần, kết quả sai sẽ là 5.",
      ),
      code:
        perTradeFee +
        "\n\namounts = [49, 50, 60]\nfees = [fee(amount, 5) for amount in amounts]\nprint(fees, sum(fees), min(sum(a // 10 for a in amounts), 5))",
      result: "[4, 5, 5] 14 5",
    },
    prompt: p(
      "For amounts [0, 29, 30, 49] and a cap of 3, compute a list of individual fees and their sum. Repeat with cap 0. Use assertions for both lists, and show a second expression that would cap the batch instead.",
      "Với các khoản [0, 29, 30, 49] và mức tối đa 3 đồng, tính danh sách phí từng giao dịch và tổng phí. Làm lại với mức tối đa bằng 0. Dùng `assert` kiểm tra cả hai danh sách rồi viết một biểu thức khác để thấy kết quả nếu giới hạn trên cả lô.",
    ),
    starterCode: "amounts = [0, 29, 30, 49]\ncaps = [3, 0]\n# TODO",
    answer: {
      description: p(
        "The capped fees for three are 0, 2, 3 and 3, so their sum is 8 rather than the batch cap of 3. With a cap of zero all calls return zero, so that case by itself cannot distinguish the two policies.",
        "Với mức trần 3 đồng, các khoản phí là 0, 2, 3 và 3, tổng cộng 8 đồng chứ không phải 3 đồng như cách áp trần cả lô. Khi trần bằng 0, tất cả lần gọi đều trả về 0, nên chỉ thử ca này không phân biệt được hai cách.",
      ),
      code:
        perTradeFee +
        "\n\namounts = [0, 29, 30, 49]\nfor cap, expected in [(3, [0, 2, 3, 3]), (0, [0, 0, 0, 0])]:\n    fees = [fee(amount, cap) for amount in amounts]\n    assert fees == expected\n    print(fees, sum(fees), min(sum(amount // 10 for amount in amounts), cap))",
      result: "[0, 2, 3, 3] 8 3\n[0, 0, 0, 0] 0 0",
    },
  },
} satisfies Record<string, NotebookReading>;
