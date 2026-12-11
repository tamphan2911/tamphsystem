import { companionLink, introCompanion } from "../coding-companions";
import { output } from "./shared";

type Case = readonly [input: string, output: string];
export type LegacyPractice = {
  id: string;
  task: readonly [string, string];
  starter: string;
  solution: string;
  cases: readonly [Case, Case, Case, Case, Case?];
};

const todo = "# Write your solution here.";
const exercise = (
  id: string,
  task: LegacyPractice["task"],
  starter: string,
  replacement: string,
  cases: LegacyPractice["cases"],
): LegacyPractice => ({
  id,
  task,
  starter: starter + "\n",
  solution:
    starter.replace("\n    pass\n\n", "\n\n").replace(todo, replacement) + "\n",
  cases,
});
const json = (value: unknown) => JSON.stringify(value);

export const legacyPractice: readonly LegacyPractice[] = [
  exercise(
    "python-finance-setup-cash-movements",
    [
      "Read opening cash, receipts, and withdrawals in that order, all in thousand VND. Receipts and withdrawals are nonnegative. Print the closing balance. Subtract withdrawals exactly once, even when the result is negative.",
      "Đọc số dư đầu, tổng thu và tổng chi theo thứ tự đó, cùng tính bằng nghìn đồng. Hai khoản thu, chi không âm. In số dư cuối kỳ; chỉ trừ khoản chi một lần, kể cả khi kết quả âm.",
    ],
    `opening_balance, inflow, withdrawal = map(int, input().split())\n\n${todo}`,
    "ending_balance = opening_balance + inflow - withdrawal\nprint(ending_balance)",
    [
      ["500 240 85", "655"],
      ["250 0 0", "250"],
      ["100 40 150", "-10"],
      ["80 35 35", "80"],
    ],
  ),
  exercise(
    "9332cd10-0e6f-4201-93ca-8ebff97e1f01",
    [
      "Read the principal and annual rate as a decimal ratio, not a percentage (0.075 means 7.5%). Add one year of interest, with no fees. Print only the ending balance to two decimal places.",
      "Đọc tiền gốc và tỷ lệ lãi một năm dưới dạng số thập phân, không phải phần trăm (`0.075` nghĩa là 7,5%). Tính số dư sau một năm, không có phí. Chỉ in số dư với hai chữ số sau dấu chấm.",
    ],
    `principal, rate = map(float, input().split())\n\n${todo}`,
    'ending = principal * (1 + rate)\nprint(f"{ending:.2f}")',
    [
      ["800 0.075", "860.00"],
      ["125.5 0", "125.50"],
      ["250 0.04", "260.00"],
      ["0 0.13", "0.00"],
    ],
  ),
  exercise(
    "2cc6a523-fd77-48e3-8dec-c466f1824096",
    [
      "Read the price per share followed by the share count. The starter gives you two strings. Convert the price to a numeric value and the count to an integer. Multiply them and print the total without a label, to two decimal places.",
      "Đọc giá mỗi cổ phiếu rồi đến số cổ phiếu. Mã khởi đầu nhận hai chuỗi. Đổi giá sang số và số cổ phiếu sang số nguyên. Nhân hai giá trị rồi in tổng với hai chữ số sau dấu chấm, không kèm nhãn.",
    ],
    `price_text, shares_text = input().split()\n\n${todo}`,
    'total = float(price_text) * int(shares_text)\nprint(f"{total:.2f}")',
    [
      ["32.50 4", "130.00"],
      ["9.95 3", "29.85"],
      ["18.20 0", "0.00"],
      ["0.25 12", "3.00"],
    ],
  ),
  exercise(
    "python-finance-numbers-trade-commission",
    [
      "Read the number of shares, price per share, and one flat commission, in that order. Assume valid nonnegative inputs. The commission applies once per order, not to every share. Print `Total: ` followed by the amount to two decimal places.",
      "Đọc số cổ phiếu, giá mỗi cổ phiếu và phí cố định của cả lệnh. Giả sử các đầu vào hợp lệ và không âm. Chỉ cộng phí một lần cho cả lệnh, không cộng cho từng cổ phiếu. In `Total: ` rồi đến tổng tiền với hai chữ số sau dấu chấm.",
    ],
    `from decimal import Decimal\n\nshares_text, price_text, fee_text = input().split()\n\n${todo}`,
    'total = int(shares_text) * Decimal(price_text) + Decimal(fee_text)\nprint(f"Total: {total:.2f}")',
    [
      ["6 24.50 1.25", "Total: 148.25"],
      ["6 24.50 0", "Total: 147.00"],
      ["2 7.40 3.15", "Total: 17.95"],
      ["1 0.10 0.05", "Total: 0.15"],
    ],
  ),
  exercise(
    "python-finance-control-approval-lab",
    [
      "Read the requested amount, available balance, and a frozen flag (`1` frozen, `0` active). First print `decline` if frozen, if the amount is not positive, or if it exceeds the available balance. From the remaining requests, print `review` for amounts of 1000 or more and `approve` for the rest.",
      "Đọc số tiền yêu cầu, số dư khả dụng và trạng thái (`1` là khóa, `0` là hoạt động). Trước tiên in `decline` nếu tài khoản bị khóa, số tiền không dương hoặc vượt số dư. Với những yêu cầu còn lại, in `review` nếu từ 1000 trở lên; nếu thấp hơn thì in `approve`.",
    ],
    `amount, available, frozen = map(int, input().split())\n\n${todo}`,
    'if frozen or amount <= 0 or amount > available:\n    print("decline")\nelif amount >= 1000:\n    print("review")\nelse:\n    print("approve")',
    [
      ["1000 1200 0", "review"],
      ["999 999 0", "approve"],
      ["1201 1200 0", "decline"],
      ["1000 1200 1", "decline"],
      ["0 1200 0", "decline"],
    ],
  ),
  exercise(
    "python-finance-control-ledger-lab",
    [
      "Read a JSON list of signed integer changes. The starter converts JSON `null` to Python `None`. Skip missing entries, keep zero as valid, and count only strictly negative entries. Print the net sum and negative-entry count on separate lines.",
      "Đọc danh sách JSON gồm các khoản tiền có dấu. Mã khởi đầu đổi `null` của JSON thành `None` trong Python. Bỏ qua mục thiếu; số 0 vẫn hợp lệ nhưng không được tính là khoản âm. In tổng ròng và số khoản âm trên hai dòng riêng.",
    ],
    `import json\n\nchanges = json.loads(input())\nnet_change = 0\nnegative_count = 0\n\n${todo}`,
    "for value in changes:\n    if value is None:\n        continue\n    net_change += value\n    if value < 0:\n        negative_count += 1\nprint(net_change)\nprint(negative_count)",
    [
      [json([50, null, -20, 0, -60]), "-30\n2"],
      [json([null, null]), "0\n0"],
      [json([20, 0, 11]), "31\n0"],
      [json([-25, 25, null]), "0\n1"],
    ],
  ),
  exercise(
    "37991b0f-0ebe-4c70-9fd4-60278bce7187",
    [
      "Read the JSON list of signed transactions. Use a loop and a condition to sum the magnitudes of outgoing amounts only. Print a nonnegative total; if there are no debits, print `0`.",
      "Đọc danh sách JSON gồm các giao dịch có dấu. Dùng vòng lặp và điều kiện để cộng độ lớn của riêng các khoản chi. In tổng không âm; nếu không có khoản chi thì in `0`.",
    ],
    `import json\n\ntransactions = json.loads(input())\n\n${todo}`,
    "debits = 0\nfor amount in transactions:\n    if amount < 0:\n        debits += -amount\nprint(debits)",
    [
      [json([150, -30, 20, -12, -8]), "50"],
      [json([13, 0]), "0"],
      [json([-9, -9, -2]), "20"],
      [json([]), "0"],
    ],
  ),
  exercise(
    "python-finance-functions-function-contract-lab",
    [
      "Implement `net_proceeds(shares, price_cents, fee_cents=0)` to return integer cents after subtracting the fee. Keep both calls in the starter: one gives the fee and the other omits it. Print only the two returned values. Inputs are share count, unit price in cents, and explicit fee in cents.",
      "Hoàn thành `net_proceeds(shares, price_cents, fee_cents=0)`: trả số cent nguyên sau khi trừ phí. Giữ cả hai lời gọi trong mã khởi đầu: lần đầu truyền phí, lần sau dùng mặc định. Chỉ in hai giá trị trả về. Đầu vào là số cổ phiếu, giá mỗi cổ phiếu và phí; hai giá trị tiền đều tính bằng cent.",
    ],
    `def net_proceeds(shares, price_cents, fee_cents=0):\n    ${todo}\n    pass\n\nshares, price, fee = map(int, input().split())\nprint(net_proceeds(shares, price, fee_cents=fee))\nprint(net_proceeds(shares, price))`,
    "return shares * price_cents - fee_cents",
    [
      ["3 2500 125", "7375\n7500"],
      ["1 1750 0", "1750\n1750"],
      ["5 83 25", "390\n415"],
      ["2 108 1", "215\n216"],
    ],
  ),
  exercise(
    "b6c1bb46-524a-4e82-96f1-450c80d2aa31",
    [
      "Complete `future_value(principal, rate, years=1)`. The second input is a decimal ratio, so 0.08 means 8%. Interest is added to principal at the end of each year; there are no other cash flows. The third input is a whole number of years. Print the balance to two decimal places.",
      "Hoàn thành `future_value(principal, rate, years=1)`. Đầu vào thứ hai là tỷ lệ thập phân (`0.08` nghĩa là 8%). Lãi nhập gốc cuối mỗi năm, không có các khoản thu chi khác. Đầu vào thứ ba là số năm nguyên. In số dư với hai chữ số sau dấu chấm.",
    ],
    `def future_value(principal, rate, years=1):\n    ${todo}\n    pass\n\np, r, y = input().split()\nprint(f"{future_value(float(p), float(r), int(y)):.2f}")`,
    "return principal * (1 + rate) ** years",
    [
      ["500 0.08 2", "583.20"],
      ["300 0.2 0", "300.00"],
      ["100 0.1 3", "133.10"],
      ["850 0 6", "850.00"],
    ],
  ),
  exercise(
    "python-finance-strings-normalize-export",
    [
      "Read one text line with two fields separated by `|`. Strip surrounding whitespace from each field. If there are not exactly two fields or either is empty, print `INVALID`. Otherwise uppercase the first field, lowercase the second, and join with ` / ` including the spaces.",
      "Đọc một dòng gồm hai trường cách nhau bằng `|`. Bỏ khoảng trắng ở hai đầu mỗi trường. Nếu không có đúng hai trường hoặc có trường trống, in `INVALID`. Nếu hợp lệ, viết hoa trường đầu, viết thường trường sau, rồi ghép bằng ` / ` có khoảng trắng hai bên.",
    ],
    `raw = input()\n\n${todo}`,
    'parts = [part.strip() for part in raw.split("|")]\nif len(parts) != 2 or not all(parts):\n    print("INVALID")\nelse:\n    print(parts[0].upper() + " / " + parts[1].lower())',
    [
      ["  trf | Online TRANSFER  ", "TRF / online transfer"],
      ["007 | Cash DEPOSIT", "007 / cash deposit"],
      ["trf|   ", "INVALID"],
      ["trf", "INVALID"],
      ["TRF|Cash|USD", "INVALID"],
    ],
  ),
  exercise(
    "a9d3cfd8-5819-4d46-a5bf-8c5316007ab3",
    [
      "Read a line with exactly two nonempty fields separated by `|`. Trim each field, uppercase only the first field, and join them with `:` and no extra spaces. Preserve the second field's case and any internal spaces.",
      "Đọc một dòng có đúng hai trường không trống, ngăn bởi `|`. Bỏ khoảng trắng ở hai đầu mỗi trường, chỉ viết hoa trường đầu rồi ghép bằng `:` không có khoảng trắng hai bên. Giữ nguyên chữ hoa, chữ thường và khoảng trắng bên trong trường thứ hai.",
    ],
    `label = input()\n\n${todo}`,
    'kind, memo = (part.strip() for part in label.split("|"))\nprint(kind.upper() + ":" + memo)',
    [
      ["  rent | office  ", "RENT:office"],
      ["   TRf | Main Office  ", "TRF:Main Office"],
      ["007 | Office 2", "007:Office 2"],
      ["fee|FX desk", "FEE:FX desk"],
    ],
  ),
  exercise(
    "6523e2a3-7ddb-48b7-b242-de489040a578",
    [
      "Read a JSON pair: the list of cash flows in recorded order and the latest signed cash flow. Append the latest flow, then print the sum of at most the last three entries. Do not sort before slicing; lists shorter than three entries are valid.",
      "Đọc cặp JSON gồm danh sách dòng tiền theo thứ tự ghi nhận và khoản mới nhất có dấu. Thêm khoản mới vào cuối, rồi in tổng của tối đa ba phần tử cuối. Không sắp xếp trước khi cắt danh sách; ít hơn ba phần tử vẫn hợp lệ.",
    ],
    `import json\n\nflows, latest = json.loads(input())\n\n${todo}`,
    "flows.append(latest)\nprint(sum(flows[-3:]))",
    [
      [json([[120, -20, 35, 80], -25]), "90"],
      [json([[100, -5, 10], -10]), "-5"],
      [json([[4], -10]), "-6"],
      [json([[], 17]), "17"],
    ],
  ),
  exercise(
    "python-finance-lists-balance-path",
    [
      "Read a JSON pair with opening cash and a nonempty list of signed changes. Build the balances after each change in the original order; do not include the opening balance in this output list. Print the list as Python displays it, then print the minimum of that list on the next line.",
      "Đọc cặp JSON gồm số dư đầu kỳ và danh sách không rỗng các khoản thu chi có dấu. Tính số dư sau từng khoản theo đúng thứ tự; không đưa số dư đầu kỳ vào danh sách kết quả. In danh sách theo cách Python hiển thị, rồi in số nhỏ nhất trong danh sách ở dòng sau.",
    ],
    `import json\n\nopening, changes = json.loads(input())\nbalances = []\n\n${todo}`,
    "balance = opening\nfor change in changes:\n    balance += change\n    balances.append(balance)\nprint(balances)\nprint(min(balances))",
    [
      [json([90, [20, -40, 30, 20]]), "[110, 70, 100, 120]\n70"],
      [json([20, [4, 9]]), "[24, 33]\n24"],
      [json([30, [-40, 65]]), "[-10, 55]\n-10"],
      [json([40, [0]]), "[40]\n40"],
    ],
  ),
  exercise(
    "606f3a3f-adbe-49c0-b959-0d47109d2892",
    [
      "The single line of input is a JSON string containing a CSV; keep the quotes and the `\\n` escapes when using the sample. The starter creates a file-like stream. Use `csv.DictReader` to read the `amount` column, convert each signed amount to an integer, and print the net total. A file containing only the header has a total of zero.",
      "Dòng đầu vào là một chuỗi JSON chứa CSV. Khi dùng mẫu, giữ dấu ngoặc kép và các ký tự `\\n`. Mã khởi đầu tạo luồng văn bản để đọc như tệp. Dùng `csv.DictReader`, đổi từng giá trị có dấu ở cột `amount` sang số nguyên và in tổng ròng. Tệp chỉ có tiêu đề cho tổng bằng 0.",
    ],
    `import csv\nimport json\nfrom io import StringIO\n\ndata = StringIO(json.loads(input()))\n\n${todo}`,
    'total = 0\nfor row in csv.DictReader(data):\n    total += int(row["amount"])\nprint(total)',
    [
      [json("amount\n100\n-45\n70\n"), "125"],
      [json("amount\n-13\n-7\n"), "-20"],
      [json("amount\n"), "0"],
      [json('memo,amount\n"Rent, June",-25\nPay,40\n'), "15"],
    ],
  ),
  exercise(
    "python-finance-files-read-and-report",
    [
      "Read the CSV encoded as a single JSON string. Its header is `id,memo,amount_cents`, and memos can contain commas inside quotes. Use `csv.DictReader`. Add valid signed integer amounts; count missing or invalid amounts once each and continue. Print the net valid cents and rejection count on separate lines. Zero is valid.",
      "Đọc CSV dưới dạng một chuỗi JSON. Tiêu đề là `id,memo,amount_cents`; ghi chú trong ngoặc kép có thể chứa dấu phẩy. Dùng `csv.DictReader`. Cộng các số tiền có dấu hợp lệ; đếm mỗi số tiền bị thiếu hoặc sai một lần rồi đọc tiếp. In tổng cent hợp lệ và số bản ghi bị loại trên hai dòng. Số 0 là hợp lệ.",
    ],
    `import csv\nimport json\nfrom io import StringIO\n\nraw = json.loads(input())\n\n${todo}`,
    'net = 0\nrejected = 0\nfor row in csv.DictReader(StringIO(raw)):\n    try:\n        net += int(row["amount_cents"])\n    except (TypeError, ValueError):\n        rejected += 1\nprint(net)\nprint(rejected)',
    [
      [
        json(
          'id,memo,amount_cents\nTX-01,Deposit,10000\nTX-02,"Lunch, client",-1750\nTX-03,Missing,unknown\n',
        ),
        "8250\n1",
      ],
      [json("id,memo,amount_cents\nA,Zero,0\nB,Empty,\nC,Missing\n"), "0\n2"],
      [
        json(
          'id,memo,amount_cents\n1,"Fee, account",-250\n2,Deposit,80\n3,Fee,-20\n',
        ),
        "-190\n0",
      ],
      [json("id,memo,amount_cents\n"), "0\n0"],
    ],
  ),
  exercise(
    "d0e3b8aa-dc8d-4132-b63c-50234535f469",
    [
      "Implement `calculate(text)` for a button handler without opening Tkinter. The input is a JSON list of strings. For each one, return the amount after one year at 5% as text to two decimal places. For blank, nonnumeric, or nonfinite values return `Enter a numeric principal.`. Keep the loop that prints each return value on its own line.",
      "Hoàn thành `calculate(text)` cho hàm xử lý nút mà không cần mở Tkinter. Đầu vào là danh sách chuỗi JSON. Với mỗi chuỗi, tính số tiền sau một năm ở mức 5% rồi trả chuỗi có hai chữ số sau dấu chấm. Nếu trống, không phải số hoặc không hữu hạn, trả `Enter a numeric principal.`. Giữ vòng lặp in mỗi kết quả trên một dòng.",
    ],
    `import json\nimport math\n\ndef calculate(text):\n    ${todo}\n    pass\n\nfor value in json.loads(input()):\n    print(calculate(value))`,
    'try:\n        principal = float(text)\n    except ValueError:\n        return "Enter a numeric principal."\n    if not math.isfinite(principal):\n        return "Enter a numeric principal."\n    return f"{principal * 1.05:.2f}"',
    [
      [
        json(["1000", "200", "invalid"]),
        "1050.00\n210.00\nEnter a numeric principal.",
      ],
      [json([" 0 ", ""]), "0.00\nEnter a numeric principal."],
      [json(["50.25", "NaN"]), "52.76\nEnter a numeric principal."],
      [json(["24", "inf"]), "25.20\nEnter a numeric principal."],
    ],
  ),
  exercise(
    "python-finance-tkinter-savings-projection",
    [
      "Complete `project_balance(principal, rate_percent, periods)`. Input is a JSON list of triples; the last element of each triple is a whole number of years. Return `Invalid input` for any negative value. Otherwise compound annually at the rate entered as a percent and return the ending balance with two decimal places. A term of zero years returns the principal.",
      "Hoàn thành `project_balance(principal, rate_percent, periods)`. Đầu vào là danh sách JSON gồm các bộ ba; phần tử cuối mỗi bộ là số năm nguyên. Trả `Invalid input` nếu có giá trị âm. Nếu hợp lệ, tính lãi nhập gốc mỗi năm theo lãi suất nhập dưới dạng phần trăm. Trả số dư cuối kỳ với hai chữ số sau dấu chấm; kỳ hạn 0 trả lại tiền gốc.",
    ],
    `import json\n\ndef project_balance(principal, rate_percent, periods):\n    ${todo}\n    pass\n\nfor case in json.loads(input()):\n    print(project_balance(*case))`,
    'if min(principal, rate_percent, periods) < 0:\n        return "Invalid input"\n    ending = principal * (1 + rate_percent / 100) ** periods\n    return f"{ending:.2f}"',
    [
      [
        json([
          [1000, 5, 2],
          [250, 5, 0],
          [250, -5, 3],
        ]),
        "1102.50\n250.00\nInvalid input",
      ],
      [
        json([
          [350, 0, 6],
          [100, 10, 3],
        ]),
        "350.00\n133.10",
      ],
      [
        json([
          [20, 5, -1],
          [-20, 5, 1],
        ]),
        "Invalid input\nInvalid input",
      ],
      [json([[0, 9, 2]]), "0.00"],
    ],
  ),
];

const inheritedStems: Readonly<Record<string, string>> = {
  "9332cd10-0e6f-4201-93ca-8ebff97e1f01": "one-year-balance",
  "2cc6a523-fd77-48e3-8dec-c466f1824096": "trade-total",
  "37991b0f-0ebe-4c70-9fd4-60278bce7187": "outgoing-transactions",
  "b6c1bb46-524a-4e82-96f1-450c80d2aa31": "compound-interest",
  "a9d3cfd8-5819-4d46-a5bf-8c5316007ab3": "transaction-record",
  "6523e2a3-7ddb-48b7-b242-de489040a578": "recent-cash-flow",
  "606f3a3f-adbe-49c0-b959-0d47109d2892": "csv-total",
  "d0e3b8aa-dc8d-4132-b63c-50234535f469": "calculator-logic",
};

export function legacyNotebook(plan: LegacyPractice) {
  return introCompanion(
    "practice-" +
      (inheritedStems[plan.id] ?? plan.id.replace(/^python-finance-/, "")),
  );
}

export function legacyPracticeFields(
  plan: LegacyPractice,
  withNotebook = true,
) {
  const notebook = legacyNotebook(plan);
  const body = (lang: 0 | 1) =>
    [
      plan.task[lang],
      lang ? "## Đầu vào để chạy thử" : "## Sample input",
      `\x60\x60\x60text\n${plan.cases[0][0]}\n\x60\x60\x60`,
      lang ? "## Kết quả của lần chạy mẫu" : "## Expected sample output",
      output(plan.cases[0][1]),
      lang
        ? "Nhập dòng mẫu vào ô **Đầu vào chương trình**, rồi chạy mã. Giữ phần đọc đầu vào; đừng gán sẵn số liệu mẫu trong mã. Khi kiểm thử, hệ thống sẽ chạy chương trình với nhiều đầu vào khác nhau."
        : "Enter the sample line in **Program input** and run your code. Keep the input-reading lines; do not hard-code the sample values. The coding check runs your program on several different inputs.",
      withNotebook &&
        (lang
          ? `${companionLink(notebook, lang)} để làm thử trong Jupyter Notebook. Khi nộp trên Learn, gõ phần mã bạn viết vào chỗ tương ứng trong trình soạn thảo. Giữ dòng đọc bằng \`input()\`; không chép ô dữ liệu mẫu.`
          : `${companionLink(notebook, lang)} to work in Jupyter Notebook. Type the code you write into the matching place in Learn's editor. Keep the \`input()\` line and leave the sample-data cell in the notebook.`),
      withNotebook && "::reading-answer",
      withNotebook &&
        (lang
          ? "Hãy thử tự viết mã trước. Dùng notebook lời giải khi cần gỡ vướng hoặc để đối chiếu thêm một đầu vào khác."
          : "Try writing the code first. Use the solution notebook when you need help or to check a second input."),
      withNotebook && companionLink(notebook, lang, true),
      withNotebook && "::end-reading-answer",
    ]
      .filter(Boolean)
      .join("\n\n");
  return {
    content: body(0),
    contentVi: body(1),
    initialCode: plan.starter,
    expectedOutput: null,
    completionTests: plan.cases.flatMap((example) =>
      example ? [{ input: example[0], expectedOutput: example[1] }] : [],
    ),
  };
}
