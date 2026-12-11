import { p } from "../textbook-path/model";
import type { NotebookReading } from "./notebook-reading";

const book = (fragment: string) => "https://www.py4e.com/html3/" + fragment;
const pair = p;

export const earlyConceptNotebooks = {
  "control-boolean-tests": {
    title: pair(
      "Boolean expressions and the first if statement",
      "Biểu thức đúng sai và câu lệnh if đầu tiên",
    ),
    foundation: pair(
      "Comparisons return True or False. Use == to compare values; a single = assigns a name. The condition after if controls its indented block. Code after the block still runs even when the condition is false. Use >= to include an exact threshold and > to exclude it.",
      "Phép so sánh trả True hoặc False. Dùng == để so hai giá trị; một dấu = dùng để gán biến. Điều kiện sau if quyết định khối lệnh thụt vào có chạy không. Phần sau khối vẫn chạy dù điều kiện sai. Dùng >= nếu tính cả giá trị đúng ngưỡng, hoặc > nếu loại giá trị đó.",
    ),
    source: book("03-conditional#boolean-expressions"),
    sourceTask: pair(
      "Compare the purpose of == and = in the examples.",
      "So sánh công dụng của == và = trong các ví dụ.",
    ),
    worked: {
      description: pair(
        "999 does not qualify; 1000 does. Both runs print done.",
        "999 không đạt điều kiện; 1000 thì đạt. Cả hai lần đều in done.",
      ),
      code: "amount = 999\nprint(amount >= 1000)\nif amount >= 1000:\n    print('Review')\nprint('done')\n\namount = 1000\nprint(amount >= 1000)\nif amount >= 1000:\n    print('Review')\nprint('done')",
      result: "False\ndone\nTrue\nReview\ndone",
    },
    prompt: pair(
      "Write and run a rule that accepts amounts strictly below 500. Test 499, 500 and 501. Compare the results with a second rule that includes 500.",
      "Viết và chạy quy tắc chỉ nhận khoản dưới 500. Thử 499, 500 và 501. So kết quả với quy tắc thứ hai có nhận cả 500.",
    ),
    starterCode: "amounts = [499, 500, 501]\n# TODO",
    answer: {
      description: pair(
        "The exact threshold is the only row that changes.",
        "Chỉ dòng đúng bằng ngưỡng có kết quả khác.",
      ),
      code: "for amount in [499, 500, 501]:\n    strict = False\n    inclusive = False\n    if amount < 500:\n        strict = True\n    if amount <= 500:\n        inclusive = True\n    print(amount, strict, inclusive)",
      result: "499 True True\n500 False True\n501 False False",
    },
  },
  "control-tiered-rules": {
    title: pair(
      "Order multiple branches with if, elif, and else",
      "Sắp thứ tự các nhánh if, elif và else",
    ),
    foundation: pair(
      "An if/elif chain stops at the first true condition. When threshold rules overlap, put the stricter condition first. Otherwise the broader branch can hide a rule that ought to apply. In the starting policy balances of 2,000 or more pay zero, balances from 1,000 up to 2,000 pay two, and the rest pay five.",
      "Chuỗi if/elif dừng ở điều kiện đúng đầu tiên. Khi các ngưỡng chồng lên nhau, đặt điều kiện hẹp hơn lên trước. Nếu không, nhánh rộng có thể nhận cả trường hợp lẽ ra áp dụng quy tắc khác. Theo quy tắc ban đầu, từ 2.000 trở lên không thu phí, từ 1.000 đến dưới 2.000 thu 2, các trường hợp còn lại thu 5.",
    ),
    source:
      "https://docs.python.org/3.12/tutorial/controlflow.html#if-statements",
    illustration: pair(
      "::reading-figure python-fee-boundaries\n\nTwo separate if statements are not equivalent to if/elif: both can run, so the second assignment could overwrite the first. Try reversing the thresholds and explain why 2,400 would enter the wrong tier.",
      "::reading-figure python-fee-boundaries\n\nHai câu if riêng không giống chuỗi if/elif: cả hai có thể chạy, nên phép gán sau có thể ghi đè kết quả trước. Thử đảo thứ tự hai ngưỡng và giải thích vì sao số dư 2.400 lại rơi vào mức phí sai.",
    ),
    sourceTask: pair(
      "Find how another elif adds a test to the same chain.",
      "Xem cách thêm một elif vào cùng chuỗi điều kiện.",
    ),
    worked: {
      description: pair(
        "Test both edges using one function and a small list of inputs.",
        "Dùng một hàm và một danh sách ngắn để thử cả hai ngưỡng.",
      ),
      code: "def fee(balance):\n    if balance >= 2000:\n        return 0\n    elif balance >= 1000:\n        return 2\n    else:\n        return 5\n\nprint([fee(x) for x in (999, 1000, 1999, 2000)])",
      result: "[5, 2, 2, 0]",
    },
    prompt: pair(
      "Add a charge of 1 for balances from 1,500 up to but not including 2,000. Leave all other charges unchanged. Test 1,499, 1,500, 1,999, and 2,000.",
      "Thêm mức phí 1 cho số dư từ 1.500 đến dưới 2.000. Giữ nguyên các mức còn lại. Thử 1.499, 1.500, 1.999 và 2.000.",
    ),
    starterCode: "balances = [1499, 1500, 1999, 2000]\n# TODO",
    answer: {
      description: pair(
        "The new branch goes below the 2,000 threshold and above the 1,000 threshold.",
        "Nhánh mới nằm sau điều kiện 2.000 và trước điều kiện 1.000.",
      ),
      code: "def fee(balance):\n    if balance >= 2000:\n        return 0\n    elif balance >= 1500:\n        return 1\n    elif balance >= 1000:\n        return 2\n    return 5\n\nfees = [fee(x) for x in (1499, 1500, 1999, 2000)]\nassert fees == [2, 1, 1, 0]\nprint(fees)",
      result: "[2, 1, 1, 0]",
    },
  },
  "strings-string-positions": {
    title: pair(
      "Indexing and slicing identifiers",
      "Đọc ký tự và cắt đoạn trong mã định danh",
    ),
    foundation: pair(
      "An index starts at zero; a negative index counts from the end. A slice includes the start but excludes the stop. Slicing creates text, not a number, so leading zeros remain. Fixed positions work only when the input format guarantees each field width. A differently structured record needs a separator or a different parser.",
      "Chỉ số bắt đầu từ 0; chỉ số âm đếm từ cuối. Lát cắt lấy từ vị trí đầu nhưng không lấy vị trí dừng. Kết quả lát cắt vẫn là chuỗi nên giữ số 0 ở đầu. Chỉ lấy theo vị trí cố định khi định dạng bảo đảm độ dài từng phần. Với bản ghi có cấu trúc khác, cần dựa vào dấu phân cách hoặc cách đọc khác.",
    ),
    source: book("06-strings#string-slices"),
    sourceTask: pair(
      "Identify the character excluded by each stop index.",
      "Chỉ ra ký tự không được lấy tại mỗi vị trí dừng.",
    ),
    worked: {
      description: pair(
        "The dash is the third character, at index 2.",
        "Dấu gạch ngang là ký tự thứ ba, có chỉ số 2.",
      ),
      code: "ref = 'HN-0071'\nprint(ref[:2], ref[2], ref[3:], ref[-1])",
      result: "HN - 0071 1",
    },
    prompt: pair(
      "For AX-0047 and AX-0000, print the prefix and serial, then replace the prefix with VN. Assert that the last four characters do not change.",
      "Thử AX-0047 và AX-0000: in tiền tố và số thứ tự, rồi thay tiền tố bằng VN. Dùng assert kiểm tra bốn ký tự cuối không đổi.",
    ),
    starterCode: "refs = ['AX-0047', 'AX-0000']\n# TODO",
    answer: {
      description: pair(
        "Keep the dash and serial by concatenating the new prefix with ref[2:].",
        "Giữ dấu gạch ngang và số thứ tự bằng cách nối tiền tố mới với ref[2:].",
      ),
      code: "for ref in ('AX-0047', 'AX-0000'):\n    changed = 'VN' + ref[2:]\n    assert changed[-4:] == ref[-4:]\n    print(ref[:2], ref[3:], changed)",
      result: "AX 0047 VN-0047\nAX 0000 VN-0000",
    },
  },
  "strings-normalize-and-inspect": {
    title: pair(
      "Normalize categories without changing raw text",
      "Chuẩn hóa nhóm mà không sửa chuỗi gốc",
    ),
    foundation: pair(
      "Normalize only what the rule permits. Here the category is trimmed and lowercased, but the note keeps its case. partition splits at the first separator and returns three strings, including the separator itself. An empty separator means it was absent; a present separator can still have an empty field on either side.",
      "Chỉ chuẩn hóa phần được quy tắc cho phép. Bài này bỏ khoảng trắng và viết thường tên nhóm; ghi chú giữ nguyên chữ hoa chữ thường. partition tách ở dấu phân cách đầu tiên và trả ba chuỗi, trong đó có chính dấu phân cách. Nếu chuỗi ở giữa rỗng nghĩa là không tìm thấy dấu; nếu có dấu thì hai bên vẫn có thể bị trống.",
    ),
    source: book("06-strings#string-methods"),
    sourceTask: pair(
      "Check which operations return a new string rather than editing the original.",
      "Xem thao tác nào trả chuỗi mới thay vì sửa chuỗi gốc.",
    ),
    worked: {
      description: pair(
        "The second colon belongs to the note and must survive.",
        "Dấu hai chấm thứ hai thuộc ghi chú và phải được giữ.",
      ),
      code: "def parse_label(raw):\n    category, separator, note = raw.partition(':')\n    if not separator or not category.strip() or not note.strip():\n        return 'INVALID'\n    return category.strip().lower() + ' / ' + note.strip()\n\nraw = ' Card : Office: May '\nprint(parse_label(raw))\nprint(repr(raw))",
      result: "card / Office: May\n' Card : Office: May '",
    },
    prompt: pair(
      "Run the parser on ' Card : Office ', ' Fee: ', ': service', and 'card'. For each rejected record, use repr on all three fields to identify the missing part.",
      "Chạy hàm với ' Card : Office ', ' Fee: ', ': service' và 'card'. Với mỗi dòng bị loại, dùng repr để xem cả ba trường và chỉ ra phần bị thiếu.",
    ),
    starterCode:
      "rows = [' Card : Office ', ' Fee: ', ': service', 'card']\n# TODO",
    answer: {
      description: pair(
        "Reuse parse_label from the worked example. The three failures lack a note, a category, and a separator, respectively.",
        "Dùng lại hàm parse_label ở ví dụ trên. Ba ca lỗi lần lượt thiếu ghi chú, tên nhóm và dấu phân cách.",
      ),
      code: "for raw in [' Card : Office ', ' Fee: ', ': service', 'card']:\n    parsed = parse_label(raw)\n    print(parsed)\n    if parsed == 'INVALID':\n        print(repr(raw.partition(':')))",
      result:
        "card / Office\nINVALID\n(' Fee', ':', ' ')\nINVALID\n('', ':', ' service')\nINVALID\n('card', '', '')",
    },
  },
  "strings-parse-and-format": {
    title: pair(
      "Validate two fields before formatting a report",
      "Kiểm tra hai trường trước khi định dạng báo cáo",
    ),
    foundation: pair(
      "The input contract allows exactly one pipe and two nonempty fields. Use split without a limit so an extra pipe creates an extra field that you can reject. Strip whitespace and check both fields before formatting. Padding helps a person scan the report; it is not part of the stored category.",
      "Đầu vào hợp lệ có đúng một dấu | và hai trường không rỗng. Dùng split không giới hạn số lần tách để phát hiện dấu | thừa qua số trường tăng lên. Bỏ khoảng trắng và kiểm tra cả hai trường trước khi định dạng. Khoảng đệm giúp đọc báo cáo, không thuộc tên nhóm lưu trong dữ liệu.",
    ),
    source: book("06-strings#parsing-strings"),
    sourceTask: pair(
      "Locate the step that extracts a field, then distinguish parsing from output formatting.",
      "Tìm bước lấy trường từ chuỗi, rồi phân biệt tách dữ liệu với định dạng đầu ra.",
    ),
    worked: {
      description: pair(
        "Show the separators in the output so padding is visible without editing the original fields.",
        "In dấu phân cách để nhìn thấy phần đệm mà không sửa dữ liệu gốc.",
      ),
      code: "def report(raw):\n    fields = [field.strip() for field in raw.split('|')]\n    if len(fields) != 2 or not all(fields):\n        return 'INVALID'\n    category, memo = fields\n    return '{:<8} | {}'.format(category.upper(), memo)\n\nprint(report(' fee | Office '))",
      result: "FEE      | Office",
    },
    prompt: pair(
      "Try '007|cash deposit', 'CARD||250', ' fee| ', and 'fee'. Add one extra-pipe case that split('|', 1) could mistakenly accept. Check that only the first record prints as a report row.",
      "Thử '007|cash deposit', 'CARD||250', ' fee| ' và 'fee'. Thêm một ca thừa dấu | mà split('|', 1) có thể nhận nhầm. Kiểm tra chỉ dòng đầu in ra như một dòng báo cáo.",
    ),
    starterCode:
      "rows = ['007|cash deposit', 'CARD||250', ' fee| ', 'fee']\n# TODO",
    answer: {
      description: pair(
        "Reuse report from the worked example. Reject either the wrong number of separators or an empty field before padding.",
        "Dùng lại hàm report ở ví dụ trên. Trước khi căn cột, loại cả dòng sai số lượng dấu phân cách lẫn dòng có trường rỗng.",
      ),
      code: "rows = ['007|cash deposit', 'CARD||250', ' fee| ', 'fee', 'FEE|Office|USD']\nresult = [report(raw) for raw in rows]\nassert result[1:] == ['INVALID'] * 4\nprint('\\n'.join(result))",
      result: "007      | cash deposit\nINVALID\nINVALID\nINVALID\nINVALID",
    },
  },
} satisfies Record<string, NotebookReading>;
