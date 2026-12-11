import { p } from "../textbook-path/model";
import type { NotebookReading } from "./notebook-reading";
import {
  ledgerExport,
  reconcileCode,
  reconcileRunner,
  reviewedSummary,
} from "./reconciliation";

const netCredit = [
  "def credit(label):",
  "    parts = [field.strip() for field in label.split('|')]",
  "    if len(parts) != 3 or not parts[0]:",
  "        raise ValueError('Expected ID, amount, fee')",
  "    key, amount, fee = parts",
  "    extra = 0 if key.startswith('0') else 2",
  "    return key, int(amount) - int(fee) - extra",
].join("\n");

const minimumBalance = [
  "def balances(opening, flows):",
  "    path = [opening]",
  "    for flow in flows:",
  "        path.append(path[-1] + flow)",
  "    return path",
].join("\n");

const forecast = [
  "def forecast(start, deposit, periods):",
  "    path = [start]",
  "    for _ in range(periods):",
  "        funded = path[-1] + deposit",
  "        path.append(funded + funded // 100)",
  "    return path",
].join("\n");

export const boundaryDataReadings = {
  "strings-boundary-review": {
    title: p(
      "Check padding without changing a transaction ID",
      "Kiểm tra độ rộng mà không làm đổi mã giao dịch",
    ),
    foundation: p(
      "In a format such as 04d, four is the minimum display width and 0 is the padding character. The format does not trim a longer number. Use numeric formatting only when creating a new display label from a number. If you are reading an existing ID, keep it as text after trimming spaces. This example deducts an extra 2 cents only when an ID does not start with 0. That distinction depends on the string, not on its numeric value. Test both prefixes and a value longer than the display width.",
      "Trong định dạng `04d`, số 4 là độ rộng hiển thị tối thiểu, còn 0 là ký tự dùng để đệm. Định dạng không cắt bớt số dài hơn. Chỉ định dạng kiểu số khi tạo nhãn hiển thị mới từ một số. Nếu đang đọc mã có sẵn, hãy bỏ khoảng trắng ở hai đầu rồi giữ nguyên chuỗi. Ví dụ này chỉ trừ thêm 2 xu khi mã không bắt đầu bằng 0. Quy tắc xét ký tự đầu của chuỗi, không xét giá trị số. Hãy thử cả hai loại tiền tố và cả mã dài hơn độ rộng tối thiểu.",
    ),
    source:
      "https://docs.python.org/3.12/library/string.html#format-specification-mini-language",
    sourceTask: p(
      "Find the definition of width. Predict what happens when formatting 15 and 10015 with the same width.",
      "Tìm định nghĩa của độ rộng. Dự đoán kết quả nếu định dạng 15 và 10015 với cùng độ rộng.",
    ),
    worked: {
      description: p(
        "Use the same gross amount of 104 and fee of 9. Formatting creates 0015 for 15, so the credit is 95. The five-character display 10015 stays intact and incurs the extra 2, so the credit is 93.",
        "Giữ nguyên số tiền trước phí 104 xu và tiền phí 9 xu. Số 15 được định dạng thành 0015, nên thực nhận 95 xu. Mã 10015 vẫn đủ năm ký tự và bị trừ thêm 2 xu, nên thực nhận 93 xu.",
      ),
      code:
        netCredit +
        "\n\nfor number in (15, 10015):\n    label = f' {number:04d} | 104 | 9 '\n    print(*credit(label))",
      result: "0015 95\n10015 93",
    },
    prompt: p(
      "Process the existing IDs 0000, 12 and 0012, each with a gross of 200 cents and base fee of 8. Do not reformat an existing ID. Assert all three returned ID/credit pairs. Finally, reject a blank ID with a ValueError instead of treating it as a prefix that owes the extra fee.",
      "Đọc ba mã có sẵn 0000, 12 và 0012, đều có số tiền trước phí 200 xu và phí cơ bản 8 xu. Không định dạng lại mã. Dùng `assert` kiểm tra cả mã và số tiền thực nhận ở từng ca. Cuối cùng, nếu mã rỗng thì báo `ValueError`, không coi đó là mã phải chịu phí thêm.",
    ),
    starterCode:
      "labels = [' 0000 | 200 | 8 ', '12|200|8', '0012|200|8', ' |200|8']\n# TODO",
    answer: {
      description: p(
        "12 and 0012 are different existing IDs. Even though int would make them equal, this rule keeps both strings and charges only 12 the extra amount. An empty string is rejected separately.",
        "12 và 0012 là hai mã khác nhau. Đổi sang `int` sẽ cho cùng một số, nhưng quy tắc ở đây giữ nguyên chuỗi và chỉ tính phí thêm cho mã 12. Mã rỗng bị loại riêng.",
      ),
      code:
        netCredit +
        "\n\nfor label, expected in [(' 0000 | 200 | 8 ', ('0000', 192)), ('12|200|8', ('12', 190)), ('0012|200|8', ('0012', 192))]:\n    result = credit(label)\n    assert result == expected\n    print(*result)\ntry:\n    credit(' |200|8')\nexcept ValueError:\n    print('Blank ID rejected')\nelse:\n    raise AssertionError('Blank ID must be rejected')",
      result: "0000 192\n12 190\n0012 192\nBlank ID rejected",
    },
  },
  "lists-boundary-review": {
    title: p(
      "Include the opening balance when checking a minimum",
      "Tính cả số dư đầu kỳ khi tìm mức thấp nhất",
    ),
    foundation: p(
      "Decide first what the minimum measures. Here it is the lowest balance from the opening snapshot through the last transaction, so the list starts with the opening balance. If it started with an empty list and there were no flows, min would have no value to compare. If every transaction were a deposit, excluding the opening balance would overstate the minimum. A recorded zero still contributes an observation. A negative minimum is valid in this exercise because we are reporting movements, not rejecting overdrafts.",
      "Trước hết, hãy xác định mức thấp nhất được tính trong khoảng nào. Ở đây xét từ số dư đầu kỳ đến sau giao dịch cuối, vì vậy danh sách bắt đầu bằng số dư đầu. Nếu danh sách ban đầu rỗng và không có dòng tiền, `min` sẽ không có giá trị nào để so sánh. Nếu chỉ có tiền nộp, bỏ số dư đầu sẽ làm mức thấp nhất bị tính cao hơn thực tế. Dòng tiền bằng 0 vẫn tạo một điểm quan sát. Bài này chỉ báo cáo diễn biến, không từ chối giao dịch vượt số dư, nên mức thấp nhất có thể âm.",
    ),
    source: "https://www.py4e.com/html3/08-lists#list-operations",
    sourceTask: p(
      "Locate the discussion of list operations. Mark the value read by path[-1] on the first and second iterations of the worked code.",
      "Tìm phần nói về thao tác trên danh sách. Trong mã mẫu, chỉ ra `path[-1]` đọc giá trị nào ở lượt lặp thứ nhất và thứ hai.",
    ),
    worked: {
      description: p(
        "Starting at 42, a withdrawal of 16 produces 26; a deposit of 13 produces 39. The minimum is 26. With only the deposit, the minimum instead occurs before any transaction, at 42.",
        "Bắt đầu ở 42 đồng, rút 16 còn 26; nộp 13 thành 39. Mức thấp nhất là 26 đồng. Nếu chỉ nộp 13 đồng, mức thấp nhất lại là 42 đồng trước khi có giao dịch.",
      ),
      code:
        minimumBalance +
        "\n\nfor flows in ([-16, 13], [13]):\n    path = balances(42, flows)\n    print(path, min(path))",
      result: "[42, 26, 39] 26\n[42, 55] 42",
    },
    prompt: p(
      "With opening balance 20, test no movement, [0], and [-25, 5]. Your program should assert both the number of observations and the minimum in each case. Explain why [] and [0] have the same minimum but are not the same data.",
      "Với số dư đầu 20 đồng, thử ba dãy: không có giao dịch, [0], và [-25, 5]. Dùng `assert` kiểm tra cả số điểm quan sát và mức thấp nhất ở mỗi ca. Giải thích vì sao [] và [0] có cùng mức thấp nhất nhưng không phải cùng một bộ dữ liệu.",
    ),
    starterCode: "cases = [[], [0], [-25, 5]]\nopening = 20\n# TODO",
    answer: {
      description: p(
        "No transactions produce one observation; the recorded zero produces two observations at 20. The last case reaches -5 before ending at zero. Testing only the final value would miss that shortfall.",
        "Không có giao dịch thì chỉ có một điểm quan sát. Ghi một khoản 0 đồng thì có hai điểm cùng giá trị 20. Ca cuối có lúc xuống -5 đồng rồi mới về 0; chỉ kiểm tra số dư cuối sẽ bỏ sót lần thiếu tiền đó.",
      ),
      code:
        minimumBalance +
        "\n\nfor flows, expected in [([], 20), ([0], 20), ([-25, 5], -5)]:\n    path = balances(20, flows)\n    assert len(path) == len(flows) + 1\n    assert min(path) == expected\n    print(path, min(path))",
      result: "[20] 20\n[20, 20] 20\n[20, -5, 0] -5",
    },
  },
  "files-boundary-review": {
    title: p(
      "Keep corrected CSV rows and report what was rejected",
      "Giữ dòng đã sửa và báo các dòng CSV bị loại",
    ),
    foundation: p(
      "CSV parsing and validation are different jobs. The parser keeps quoted commas inside a field; validation checks the columns, ID, and amount. Under this exercise's rule, reserve an ID only after posting its first valid row. A valid correction can therefore follow an invalid amount. Repeating an already posted ID is different from using the same amount on a different ID. A recorded zero is valid. A blank or unknown amount is not a zero, and a short row is a structural error.",
      "Đọc CSV và kiểm tra dữ liệu là hai việc khác nhau. Trình đọc giữ dấu phẩy trong trường có ngoặc kép; bước kiểm tra mới xét số cột, mã và số tiền. Theo quy tắc bài này, chỉ đánh dấu mã đã xuất hiện sau khi ghi sổ một dòng hợp lệ. Vì vậy dòng sửa hợp lệ vẫn được nhận nếu dòng đầu có số tiền sai. Lặp lại mã đã ghi khác với việc hai mã khác nhau có cùng số tiền. Số 0 đã ghi là hợp lệ. Ô trống hoặc giá trị chưa biết không phải số 0; dòng thiếu cột là lỗi cấu trúc.",
    ),
    source: "https://docs.python.org/3.12/library/csv.html#csv.DictReader",
    sourceTask: p(
      "Find how DictReader represents extra and missing fields. Explain why the parser can read a number as text without deciding whether it should be posted.",
      "Tìm cách `DictReader` biểu diễn trường thừa và trường thiếu. Giải thích vì sao trình đọc có thể trả số tiền dưới dạng chuỗi mà chưa quyết định có được ghi sổ hay không.",
    ),
    worked: {
      description: p(
        "This four-record rehearsal uses a temporary CSV so the notebook runs without the course download. A's first amount is invalid, but its correction of 20 can post. B is a valid zero. Only the second valid row for A is treated as a duplicate.",
        "Ví dụ bốn dòng dùng tệp CSV tạm nên có thể chạy notebook trước khi tải dữ liệu của khóa học. Số tiền đầu tiên của A không hợp lệ, nhưng dòng sửa thành 20 được ghi sổ. B là giao dịch 0 hợp lệ. Chỉ dòng hợp lệ thứ hai của A bị xem là trùng.",
      ),
      code:
        reconcileCode +
        "\n\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nwith TemporaryDirectory() as folder:\n    path = Path(folder) / 'rehearsal.csv'\n    path.write_text('id,memo,amount_cents\\nA,unknown,?\\nA,corrected,20\\nB,no movement,0\\nA,repeated,20\\n', encoding='utf-8')\n    print(reconcile(path))",
      result: "(2, 20, 0, 20, [(2, 'invalid amount'), (5, 'duplicate ID')])",
    },
    prompt: p(
      `Download the [branch export](${ledgerExport}) and place it beside the notebook. Apply the worked function to the actual CSV. Print posted count, credits, debit magnitude, and net, then every rejection. Check the decision for TX-005 and confirm that TX-006 and TX-008 both count. Add assertions for one structural error and one duplicate ID without editing the file.`,
      `Tải [bản xuất của chi nhánh](${ledgerExport}) và đặt cạnh notebook. Dùng hàm trong ví dụ để đọc đúng tệp CSV này. In số dòng được ghi sổ, tổng thu, độ lớn tổng chi và số tiền ròng, rồi in từng dòng bị loại. Kiểm tra cách xử lý TX-005 và xác nhận TX-006 lẫn TX-008 đều được tính. Dùng \`assert\` kiểm tra một dòng sai cấu trúc và một mã trùng; không sửa tệp dữ liệu.`,
    ),
    starterCode: "file = 'branch-ledger-reconciliation.csv'\n# TODO",
    answer: {
      description: p(
        "The corrected TX-005 is included, whereas the repeat of the already-posted TX-002 is rejected. TX-006 and TX-008 are separate transactions. Rejections identify physical CSV line numbers; for a record with a multiline quoted field, the number would identify its last line.",
        "Dòng sửa của TX-005 được tính, còn TX-002 lặp lại sau khi đã ghi sổ thì bị loại. TX-006 và TX-008 là hai giao dịch riêng. Số dòng báo lỗi là vị trí trong tệp CSV; nếu một trường có ngoặc kép kéo dài nhiều dòng, số đó là dòng cuối của bản ghi.",
      ),
      code:
        reconcileRunner("branch-ledger-reconciliation.csv") +
        '\nassert (13, "wrong column count") in rejected\nassert len(rejected) == 8',
      result: reviewedSummary,
    },
  },
  "tkinter-boundary-review": {
    title: p(
      "Test zero periods and the order of savings updates",
      "Kiểm tra kỳ bằng 0 và thứ tự cập nhật tiền tiết kiệm",
    ),
    foundation: p(
      "This exercise models a fictional savings rule: deposit at the start of each period, then add 1% of the funded balance rounded down to whole units. The balance carried to the next round includes the previous interest. Zero periods means no loop iterations and no deposit or interest. If the deposit pushes the balance from below 100 to at least 100, applying interest before versus after the deposit changes the answer. Keep this model separate from the capstone's annual calculation and from the earlier no-interest example.",
      "Bài này dùng quy tắc tiết kiệm giả định: đầu mỗi kỳ nộp tiền, rồi cộng lãi 1% trên số dư sau khi nộp và làm tròn xuống đến đơn vị nguyên. Số dư chuyển sang kỳ tiếp theo đã gồm lãi kỳ trước. Nếu số kỳ bằng 0 thì vòng lặp không chạy: không nộp thêm, không cộng lãi. Khi tiền nộp đưa số dư từ dưới 100 lên ít nhất 100, tính lãi trước hay sau khi nộp sẽ cho kết quả khác. Quy tắc này khác cả mô hình tính theo năm của đồ án lẫn ví dụ không tính lãi trước đó.",
    ),
    source:
      "https://docs.python.org/3.12/tutorial/controlflow.html#the-range-function",
    sourceTask: p(
      "Check the endpoint rule for range. Predict the number of iterations for zero periods and for two periods.",
      "Đọc quy tắc về điểm kết thúc của `range`. Dự đoán số lượt lặp khi số kỳ bằng 0 và khi có hai kỳ.",
    ),
    worked: {
      description: p(
        "With 95 and a deposit of 5, the funded balance reaches 100 in the first period, so it earns 1. The second deposit is added to 101, not to 100. With zero periods the whole path contains just 95.",
        "Từ 95, nộp 5 thì vừa đạt 100 trong kỳ đầu, nên được cộng 1 tiền lãi. Khoản nộp kỳ hai cộng vào 101 chứ không phải 100. Nếu không có kỳ nào, dãy chỉ chứa số dư đầu 95.",
      ),
      code:
        forecast + "\n\nprint(forecast(95, 5, 0))\nprint(forecast(95, 5, 2))",
      result: "[95]\n[95, 101, 107]",
    },
    prompt: p(
      "Test the function for starting balances of 94 and 95 with a deposit of 5 and one period, and then for starting at 100 with no deposit and two periods. Assert the complete paths. Explain why a zero deposit is not the same as zero periods.",
      "Thử số dư đầu 94 và 95 với khoản nộp 5 trong một kỳ. Sau đó thử số dư đầu 100, không nộp thêm và có hai kỳ. Dùng `assert` kiểm tra toàn bộ dãy số dư. Giải thích vì sao khoản nộp bằng 0 khác với số kỳ bằng 0.",
    ),
    starterCode: "cases = [(94, 5, 1), (95, 5, 1), (100, 0, 2)]\n# TODO",
    answer: {
      description: p(
        "After the deposit, 99 earns zero whole units whereas 100 earns one. In the last run, the loop still executes twice and adds interest even though there is no new deposit.",
        "Sau khi nộp, số dư 99 chưa đủ để cộng một đơn vị lãi, còn 100 được cộng 1. Ở lần chạy cuối, dù không nộp tiền, vòng lặp vẫn chạy hai lần và cộng lãi.",
      ),
      code:
        forecast +
        "\n\nfor args, expected in [((94, 5, 1), [94, 99]), ((95, 5, 1), [95, 101]), ((100, 0, 2), [100, 101, 102])]:\n    path = forecast(*args)\n    assert path == expected\n    print(path)",
      result: "[94, 99]\n[95, 101]\n[100, 101, 102]",
    },
  },
} satisfies Record<string, NotebookReading>;
