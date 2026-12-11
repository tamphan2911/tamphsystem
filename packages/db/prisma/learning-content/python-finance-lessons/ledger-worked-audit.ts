import { p } from "../textbook-path/model";
import { currentLedgerCase } from "./ledger-contract-audit";
import { ledgerCases, py4eRoot, type LedgerKey } from "./remaster-cases";
import type { NotebookReading } from "./notebook-reading";
import {
  cleanSummary,
  ledgerSample,
  reconcileCode,
  reconcileRunner,
} from "./reconciliation";

const workedKeys = [
  "setup",
  "numbers",
  "control",
  "functions",
  "strings",
  "lists",
  "files",
] as const;
type WorkedKey = (typeof workedKeys)[number];
type Text = ReturnType<typeof p>;
type WorkedNotes = {
  foundation: Text;
  sourceTask: Text;
  task: Text;
  explanation: Text;
  checks: readonly number[];
};

const notes: Record<WorkedKey, WorkedNotes> = {
  setup: {
    foundation: p(
      "A deposit increases cash, and a withdrawal reduces it. The inputs represent positive amounts; their role determines the sign. Assign each amount to a name before computing the balance. The function returns a number so other code can reuse it. The call to print sits outside the function and is only for inspection. This exercise has no withdrawal fee.",
      "Tiền nộp làm số dư tăng, tiền rút làm số dư giảm. Cả hai là số không âm; dấu cộng hay trừ tùy vào vai trò của khoản đó. Đặt tên cho từng khoản rồi mới tính số dư. Hàm trả về kết quả để phần khác của chương trình dùng lại. Lệnh in nằm ngoài hàm, chỉ để xem kết quả. Bài này không tính phí rút.",
    ),
    sourceTask: p(
      "Find the line that displays a value in the textbook example, then identify the separate return and print lines below.",
      "Tìm lệnh hiển thị kết quả trong bài đọc rồi chỉ ra hai dòng return và print riêng biệt trong ví dụ dưới đây.",
    ),
    task: p(
      "Run the function on [500, 0, 45] and [240, 60, 60], where the three values are opening balance, deposits and withdrawals in thousand VND. Add one assertion per case. Explain why the second case could still pass if the implementation ignored both movements.",
      "Chạy hàm với [500, 0, 45] và [240, 60, 60], theo thứ tự số dư đầu, tiền nộp, tiền rút, tính bằng nghìn đồng. Dùng assert cho mỗi ca. Giải thích vì sao ca thứ hai vẫn có thể đúng nếu hàm bỏ qua cả tiền nộp lẫn tiền rút.",
    ),
    explanation: p(
      "The results are 455 and 240. Equal movements cancel, so the withdrawal-only case is needed to verify that the program actually subtracts money.",
      "Hai kết quả là 455 và 240. Hai khoản bằng nhau triệt tiêu nhau, nên cần ca chỉ rút tiền để kiểm tra chương trình có thực sự trừ khoản rút.",
    ),
    checks: [1, 3],
  },
  numbers: {
    foundation: p(
      "A field read as a string cannot be used for numeric multiplication until it is converted. Convert the quantity, unit price and whole-percent rate explicitly. Compute the gross value first, then multiply by the rate and floor-divide by 100. Round down once, after multiplying. Unlike the later trading lab, this function returns the variable commission only, without adding a fixed charge.",
      "Dữ liệu đọc vào là chuỗi nên phải đổi kiểu trước khi nhân số học. Đổi số lượng, đơn giá và tỷ lệ phần trăm sang số nguyên. Tính giá trị giao dịch trước, rồi nhân với tỷ lệ và chia lấy phần nguyên cho 100. Chỉ làm tròn xuống một lần sau phép nhân. Khác bài tính tổng tiền phải trả, hàm này chỉ trả phí theo tỷ lệ, không cộng phí cố định.",
    ),
    sourceTask: p(
      "Compare the order of operations with and without parentheses around rate // 100.",
      "So sánh thứ tự thực hiện của phép tính có và không có ngoặc quanh rate // 100.",
    ),
    task: p(
      "Test two shares at 1,499 dong with a 3% fee, and twelve shares at 2,000 dong with a 0% fee. Keep the three input fields as strings and assert both results. Compare the first case with the result from rounding each share separately.",
      "Thử hai cổ phiếu giá 1.499 đồng, phí 3%, rồi thử mười hai cổ phiếu giá 2.000 đồng, phí 0%. Giữ ba trường đầu vào dưới dạng chuỗi và dùng assert kiểm tra hai kết quả. So ca đầu với kết quả nếu làm tròn phí trên từng cổ phiếu rồi mới nhân số lượng.",
    ),
    explanation: p(
      "At 3%, the whole order gives 89 dong. Rounding per share gives 44 dong each, or 88. The zero rate gives zero under either formula, so it cannot distinguish them.",
      "Phí 3% tính trên cả lệnh là 89 đồng. Làm tròn riêng trên từng cổ phiếu cho 44 đồng mỗi cổ phiếu, tức 88 đồng. Phí 0% cho 0 theo cả hai cách, nên không giúp phân biệt.",
    ),
    checks: [1, 2],
  },
  control: {
    foundation: p(
      "A count tells how many records pass a condition; it is not a sum of their amounts. This limit uses a strict comparison, so equality does not pass. Initialize the counter before the loop and increment once per matching row. Equal amounts in different rows remain separate transactions. An empty list runs no iterations and gives a count of zero.",
      "Đếm là cho biết có bao nhiêu dòng thỏa điều kiện, không phải cộng số tiền của các dòng đó. Ở bài này chỉ đếm khoản lớn hơn hạn mức, không tính khoản bằng hạn mức. Đặt biến đếm trước vòng lặp và tăng một lần cho mỗi dòng đạt điều kiện. Hai dòng cùng số tiền vẫn là hai giao dịch. Danh sách rỗng không chạy lượt nào và cho kết quả đếm bằng 0.",
    ),
    sourceTask: p(
      "Locate the loop counter and identify which test controls an increment.",
      "Tìm biến đếm trong bài đọc rồi chỉ ra điều kiện nào làm biến đếm tăng trong ví dụ.",
    ),
    task: p(
      "Try limit 25 with withdrawals [25, 25] and limit 5 with [6, 7, 8]. Then add a case with limit 5 and two payments of six. Assert the count each time; the repeated payments must be counted separately.",
      "Thử hạn mức 25 với [25, 25] và hạn mức 5 với [6, 7, 8]. Thêm ca hạn mức 5 có hai khoản cùng bằng 6. Dùng assert kiểm tra mỗi số đếm; hai khoản trùng số tiền vẫn phải được tính riêng.",
    ),
    explanation: p(
      "The first list contains no withdrawal above the limit. The second contains three. The repeated sixes add two, not one and not twelve.",
      "Danh sách đầu không có khoản nào vượt hạn mức. Danh sách thứ hai có ba khoản. Hai khoản cùng bằng 6 làm số đếm tăng 2, không phải 1 hay 12.",
    ),
    checks: [1, 4],
  },
  functions: {
    foundation: p(
      "Separate input unpacking from the calculation. The outer function receives a list; the inner helper receives the opening balance, deposit per month, and number of months as separate arguments. It returns a balance, not a printed message. The model has no interest: deposits add monthly amount times the number of months. For zero months no deposit happens.",
      "Tách việc lấy các trường đầu vào khỏi phép tính. Hàm bên ngoài nhận một danh sách; hàm phụ nhận riêng số dư đầu, tiền nộp hằng tháng và số tháng. Hàm phụ trả số dư, không in thông báo. Bài này không có lãi: lấy tiền nộp mỗi tháng nhân số tháng rồi cộng vào số dư đầu. Số tháng bằng 0 thì chưa có khoản nộp nào.",
    ),
    sourceTask: p(
      "Find parameters in the definition and arguments at the call. Note why returning a number lets the caller apply a later comparison.",
      "Chỉ ra tham số ở phần định nghĩa và đối số ở chỗ gọi hàm. Giải thích vì sao trả về số giúp nơi gọi so sánh được kết quả.",
    ),
    task: p(
      "Call the same function for [280, 35, 0] and [0, 15, 4]. Assert both returned balances. Then subtract the second balance from the first using the returned values, not the display text.",
      "Gọi cùng hàm với [280, 35, 0] và [0, 15, 4]. Dùng assert kiểm tra hai số dư trả về. Sau đó lấy kết quả đầu trừ kết quả thứ hai bằng giá trị hàm trả về, không dùng chuỗi đã in.",
    ),
    explanation: p(
      "The balances are 280 and 60; their difference is 220. Nothing from the first call carries over to the second.",
      "Hai số dư là 280 và 60, chênh lệch 220. Dữ liệu của lần gọi đầu không được dùng lại trong lần gọi thứ hai.",
    ),
    checks: [1, 2],
  },
  strings: {
    foundation: p(
      "The two fields have different rules. The branch is standardized to uppercase, but the ID is a key that must retain its characters and letter case. Split before transforming either field. Strip whitespace from each end; do not uppercase the entire label or convert the ID to an integer.",
      "Hai trường có quy tắc khác nhau. Mã chi nhánh được chuẩn hóa bằng chữ hoa, còn mã giao dịch là khóa nhận diện nên phải giữ nguyên ký tự và cách viết hoa, viết thường. Tách hai trường trước khi xử lý, rồi bỏ khoảng trắng ở hai đầu. Không viết hoa cả nhãn và không đổi mã giao dịch thành số nguyên.",
    ),
    sourceTask: p(
      "Find a string method that returns a new value. Explain why only one field uses upper().",
      "Tìm một phương thức trả về chuỗi mới. Giải thích vì sao chỉ một trường dùng upper().",
    ),
    task: p(
      "Test 'hn-0000' and ' q2 - 00aB '. Assert the exact returned strings, including every digit and the original aB case. Then try applying upper() to both fields and see which check catches it.",
      "Thử 'hn-0000' và ' q2 - 00aB '. Dùng assert kiểm tra đúng từng ký tự, kể cả các số 0 và cách viết aB ban đầu. Sau đó thử áp dụng upper() cho cả hai trường để xem ca nào phát hiện lỗi.",
    ),
    explanation: p(
      "The correct results are HN-0000 and Q2-00aB. The all-zero ID catches numeric conversion errors but does not catch uppercasing; the mixed-case ID does.",
      "Kết quả đúng là HN-0000 và Q2-00aB. Mã toàn số 0 phát hiện lỗi đổi sang số nhưng không phát hiện lỗi viết hoa cả mã; cần thêm mã có chữ hoa lẫn chữ thường.",
    ),
    checks: [1, 3],
  },
  lists: {
    foundation: p(
      "Maintain one running balance but create an output entry after each movement. The output has exactly as many entries as the input list of flows. This differs from a minimum-cash exercise, where the opening balance itself is another observation. Negative and zero flows both get entries here, so list length is part of the contract.",
      "Cập nhật một số dư lũy kế, nhưng sau mỗi giao dịch phải ghi thêm một giá trị vào danh sách kết quả. Số phần tử kết quả bằng số dòng tiền đầu vào. Bài này khác bài tìm số dư thấp nhất, nơi phải xét cả số dư đầu như một mốc riêng. Dòng tiền âm và dòng tiền bằng 0 đều có kết quả tương ứng; độ dài danh sách cũng là một phần yêu cầu.",
    ),
    sourceTask: p(
      "Identify where the worked code appends a value and why that instruction belongs inside the loop.",
      "Xác định chỗ thêm phần tử và giải thích vì sao lệnh đó phải nằm trong vòng lặp.",
    ),
    task: p(
      "Assert the output for [80, []], [35, [-50]], and [10, [5, 5]]. Compare output length with the number of flows in each case. Do not add the opening balance to the returned path.",
      "Dùng assert kiểm tra kết quả của [80, []], [35, [-50]] và [10, [5, 5]]. Mỗi lần, so độ dài kết quả với số dòng tiền. Không đưa số dư đầu vào dãy trả về.",
    ),
    explanation: p(
      "The paths are [], [-15], and [15, 20]. The two deposits of five produce two balances, and a valid negative result must remain negative.",
      "Ba dãy là [], [-15] và [15, 20]. Hai khoản nộp cùng bằng 5 vẫn tạo ra hai số dư; kết quả âm hợp lệ phải giữ nguyên dấu.",
    ),
    checks: [1, 2, 3],
  },
  files: {
    foundation: p(
      "A quoted CSV field can contain the same comma that separates columns. Let a parser identify the fields, then address amount by name instead of assuming an index. After parsing, strip spaces from each amount and skip a blank. A recorded zero is valid, and duplicate amounts or accounts are not deduplicated in this task. This function receives CSV text and does not open a file.",
      "Trong CSV, một trường có ngoặc kép có thể chứa dấu phẩy giống dấu phân cách giữa các cột. Dùng trình đọc CSV để tách các trường, rồi lấy amount theo tên cột thay vì theo vị trí cố định. Sau khi tách, bỏ khoảng trắng quanh số tiền và bỏ qua ô trống. Số 0 đã ghi là hợp lệ; bài này không gộp các dòng có cùng số tiền hoặc cùng tài khoản. Hàm nhận nội dung CSV dưới dạng chuỗi, không tự mở tệp.",
    ),
    sourceTask: p(
      "Read how DictReader gets its keys from the header. Predict what changes when note moves before amount.",
      "Đọc cách DictReader lấy tên cột từ dòng đầu. Dự đoán điều gì thay đổi khi chuyển note lên trước amount.",
    ),
    task: p(
      "Run a header-only input and the debit example whose quoted note spans two lines. Assert the totals. Then move the amount column in the worked input without changing its values, and confirm that the total does not depend on column order.",
      "Chạy ca chỉ có dòng tiêu đề và ca có khoản chi kèm ghi chú trong ngoặc kép trải qua hai dòng. Dùng assert kiểm tra tổng. Sau đó đổi vị trí cột amount trong ví dụ đã giải, giữ nguyên dữ liệu và xác nhận tổng không phụ thuộc thứ tự cột.",
    ),
    explanation: p(
      "A header without records sums to zero. The multiline note is one field, so its row contributes -73 and the other row contributes -25; the net is -98.",
      "Tệp chỉ có tiêu đề cho tổng bằng 0. Ghi chú nhiều dòng vẫn là một trường, nên dòng đó góp -73 và dòng kia góp -25; tổng ròng là -98.",
    ),
    checks: [2, 3],
  },
};

function exerciseData(keys: readonly number[], key: LedgerKey) {
  const plan = currentLedgerCase(key);
  const cases = keys.map((index) => plan.cases[index]!);
  return {
    source: `import json\n\ncases = json.loads(${JSON.stringify(JSON.stringify(cases))})`,
    inputsOnly: `import json\n\ninputs = json.loads(${JSON.stringify(JSON.stringify(cases.map(([input]) => input)))})\n# TODO`,
    result: cases
      .map(([, expected]) =>
        Array.isArray(expected)
          ? `[${expected.join(", ")}]`
          : JSON.stringify(expected),
      )
      .join("\n"),
  };
}

const compare = [
  "for data, expected in cases:",
  "    actual = solve(data)",
  "    assert actual == expected, (data, actual, expected)",
  "    print(json.dumps(actual, ensure_ascii=False))",
].join("\n");

const extraChecks: Partial<
  Record<WorkedKey, { code: string; output: string }>
> = {
  numbers: { code: "print(2 * (1499 * 3 // 100))", output: "88" },
  control: {
    code: "assert solve([5, [6, 6]]) == 2\nprint(solve([5, [6, 6]]))",
    output: "2",
  },
  functions: {
    code: "difference = solve([280, 35, 0]) - solve([0, 15, 4])\nassert difference == 220\nprint(difference)",
    output: "220",
  },
  lists: {
    code: "assert all(len(solve(data)) == len(data[1]) for data, _ in cases)",
    output: "",
  },
  files: {
    code: "reordered = 'account,amount,note\\n0007,420,\"Transfer, morning\"\\n0007,,Missing\\n0011,-120,Refund'\nassert solve(reordered) == 300\nprint(solve(reordered))",
    output: "300",
  },
};

function workedReading(key: WorkedKey): NotebookReading {
  const audited = currentLedgerCase(key);
  const note = notes[key];
  const { source, result } = exerciseData([0], key);
  const practice = exerciseData(note.checks, key);
  const extra = extraChecks[key];
  const body = [
    "def solve(data):",
    ...audited.solution.split("\n").map((line) => "    " + line),
  ].join("\n");
  return {
    title: audited.title,
    foundation: p(
      note.foundation[0] + "\n\n" + audited.contract[0],
      note.foundation[1] + "\n\n" + audited.contract[1],
    ),
    source: new URL(ledgerCases[key].reading[1], py4eRoot).href,
    sourceTask: note.sourceTask,
    worked: {
      description: audited.explanation,
      code: body + "\n\n" + source + "\n\n" + compare,
      result,
    },
    prompt: note.task,
    starterCode: practice.inputsOnly,
    answer: {
      description: note.explanation,
      code:
        practice.source + "\n\n" + compare + (extra ? "\n\n" + extra.code : ""),
      result: [practice.result, extra?.output].filter(Boolean).join("\n"),
    },
  };
}

const cleanTrace: NotebookReading = {
  title: p(
    "Read and check the clean branch ledger",
    "Đọc và đối chiếu sổ giao dịch sạch",
  ),
  foundation: p(
    "A CSV record is parsed before you interpret its contents. In this file, IDs are text and amounts are signed integer cents. A quoted comma is part of a memo, not a column boundary. A file-level header error stops the import; a row-level validation error belongs in the rejection log. Report debits as a positive magnitude and subtract them once from credits.",
    "Tách trường CSV trước khi diễn giải nội dung. Trong tệp này, mã giao dịch là chuỗi, số tiền là số nguyên có dấu tính bằng xu. Dấu phẩy nằm trong ngoặc kép thuộc ghi chú, không mở thêm cột. Sai tiêu đề thì dừng đọc cả tệp; lỗi của từng dòng được ghi vào danh sách loại. Báo tổng chi dưới dạng số dương rồi trừ tổng đó khỏi tổng thu đúng một lần.",
  ),
  source: "https://docs.python.org/3.12/library/csv.html#csv.DictReader",
  sourceTask: p(
    "Look up how column names are read and how a row with a missing field differs from a row with an empty string.",
    "Xem cách lấy tên cột và phân biệt dòng thiếu trường với dòng có trường chứa chuỗi rỗng.",
  ),
  worked: {
    description: p(
      "First run this tiny quoted-memo example. It has three fields even though there are three commas in the line. The last field remains the signed amount as text until int converts it.",
      "Chạy ví dụ nhỏ có dấu phẩy trong ghi chú. Dòng vẫn chỉ có ba trường dù có ba dấu phẩy. Trường cuối vẫn là chuỗi biểu diễn số tiền có dấu cho tới khi gọi int.",
    ),
    code: 'from csv import DictReader\n\nexample = next(DictReader([\'id,memo,amount_cents\', \'TX-0002,"Lunch, client",-1750\']))\nprint(len(example), example["memo"], int(example["amount_cents"]))',
    result: "3 Lunch, client -1750",
  },
  prompt: p(
    `Download the [clean branch ledger](${ledgerSample}) beside this notebook. Read the row for TX-0002 and assert that it has three fields, including a single memo. In a separate block, reconcile the file: check the header, convert and post signed amounts, and report count, total credits, debit magnitude and net. Assert that no rows are rejected. Do not edit the input file.`,
    `Tải [sổ giao dịch sạch của chi nhánh](${ledgerSample}) vào cùng thư mục với notebook. Tìm dòng TX-0002 và dùng assert kiểm tra dòng có đúng ba trường, trong đó ghi chú là một trường duy nhất. Trong khối mã riêng, đối chiếu cả tệp: kiểm tra tiêu đề, đổi và ghi sổ các số tiền có dấu, rồi báo số dòng, tổng thu, độ lớn tổng chi và số tiền ròng. Dùng assert kiểm tra không có dòng nào bị loại. Không sửa tệp nguồn.`,
  ),
  starterCode:
    "from pathlib import Path\n\npath = Path('sample-ledger.csv')\n# TODO",
  answer: {
    description: p(
      "The memo is one field. Five records post with no rejections. Credits of 15,500 cents minus debits of 5,350 cents give 10,150 cents net. Unlike the smaller text-only summation, this task validates IDs and headers before posting.",
      "Ghi chú là một trường. Cả năm dòng đều được ghi sổ, không có dòng bị loại. Tổng thu 15.500 xu trừ tổng chi 5.350 xu còn 10.150 xu ròng. Khác bài cộng số tiền từ chuỗi CSV nhỏ, bài này kiểm tra cả mã giao dịch và tiêu đề trước khi ghi sổ.",
    ),
    code:
      reconcileCode +
      '\n\nwith open("sample-ledger.csv", encoding="utf-8", newline="") as file:\n    row = next(item for item in csv.DictReader(file) if item["id"] == "TX-0002")\nassert len(row) == 3 and row["memo"] == "Lunch, client"\n\n' +
      reconcileRunner("sample-ledger.csv") +
      "\nassert (count, credits, debits, net, rejected) == (5, 15500, 5350, 10150, [])",
    result: cleanSummary,
  },
};

export const ledgerWorkedReadings: Record<string, NotebookReading> =
  Object.fromEntries([
    ...workedKeys.map(
      (key) => [key + "-ledger-worked-v1", workedReading(key)] as const,
    ),
    ["files-guided-trace", cleanTrace],
  ]);
