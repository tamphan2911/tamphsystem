import {
  independentPractice,
  type ReadingPractice,
} from "../reading-structure";
import { output, py } from "./shared";

type Pair = readonly [string, string];
type Reading = {
  title: Pair;
  foundation: Pair;
  worked: Pair;
  code: string;
  result: string;
  practice: ReadingPractice;
};

const chapter = "https://www.py4e.com/html3/06-strings";

export const stringReadings = {
  "string-positions": {
    title: [
      "Indexing and slicing identifiers",
      "Lấy ký tự và cắt chuỗi mã giao dịch",
    ],
    foundation: [
      "A string is a sequence of characters. An index selects one character, starting at 0; a negative index counts back from the end. A slice selects a new string between two positions. It includes the start and stops before the end. Indexing beyond the string raises an error, but an out-of-range slice end is clipped. Use indexing when the character must exist, and validate length before relying on a fixed-width format.",
      "Chuỗi là một dãy ký tự có thứ tự. Chỉ số dùng để lấy một ký tự: chỉ số 0 chỉ ký tự đầu, còn chỉ số âm đếm từ cuối chuỗi. Phép cắt lấy từ vị trí bắt đầu đến ngay trước vị trí kết thúc. Lấy một ký tự ở vị trí không tồn tại sẽ báo lỗi; cắt đến một vị trí quá xa thì Python chỉ lấy đến hết chuỗi. Vì vậy, với mã có độ dài quy định, hãy kiểm tra độ dài trước khi dựa vào vị trí từng ký tự.",
    ],
    worked: [
      "Our export uses two letters, a dash, then four digits. The dash is at position 2; the serial starts at position 3. Do not convert the serial to an integer: `0071` and `71` are different strings. Strings cannot be edited character by character, so construct a new value and retain the original.",
      "Tệp xuất dùng hai chữ cái, một dấu gạch nối rồi đến bốn chữ số. Dấu gạch nối nằm ở vị trí 2, phần số bắt đầu từ vị trí 3. Đừng đổi phần số sang số nguyên: `0071` và `71` là hai chuỗi khác nhau. Không thể sửa trực tiếp một ký tự của chuỗi; hãy tạo chuỗi mới và giữ bản gốc để đối chiếu.",
    ],
    code: 'reference = "TX-0071"\nprint(reference[2])\nprint(reference[:2], reference[3:])\nprint("AB" + reference[2:])',
    result: "-\nTX 0071\nAB-0071",
    practice: [
      [
        "For `ref = 'AX-0047'`, write Python to print the prefix and serial separately, then print the new code with prefix `VN`. Run it again with `AX-0000` and check that the four digits are preserved.",
        "Với `ref = 'AX-0047'`, viết mã Python để in riêng tiền tố và phần số, rồi in mã mới có tiền tố `VN`. Chạy lại với `AX-0000` và kiểm tra xem còn đủ bốn chữ số không.",
      ],
      [
        "The first run prints AX, 0047 and VN-0047 on separate lines. With AX-0000, the second and third lines are 0000 and VN-0000." +
          py(
            'ref = "AX-0047"\nprint(ref[:2])\nprint(ref[3:])\nprint("VN" + ref[2:])',
          ),
        "Lần đầu in AX, 0047 và VN-0047 trên ba dòng. Khi đổi thành AX-0000, dòng thứ hai và thứ ba là 0000 và VN-0000." +
          py(
            'ref = "AX-0047"\nprint(ref[:2])\nprint(ref[3:])\nprint("VN" + ref[2:])',
          ),
      ],
    ],
  },
  "normalize-and-inspect": {
    title: [
      "Normalize categories without changing raw text",
      "Chuẩn hóa loại giao dịch và giữ nguyên nhãn gốc",
    ],
    foundation: [
      "Normalization gives equivalent labels a common form for comparison. It does not repair missing information. `strip()` removes whitespace at the ends, not between words. `lower()` returns a new string, leaving the original unchanged. Normalize only the field used as a key if the description should remain as written. A missing separator and an empty field are separate checks.",
      "Chuẩn hóa giúp so sánh các nhãn có cùng ý nghĩa nhưng khác cách viết. Nó không bổ sung thông tin còn thiếu. `strip()` bỏ khoảng trắng ở hai đầu, không xóa khoảng cách giữa các từ. `lower()` tạo chuỗi viết thường mới, không sửa chuỗi gốc. Nếu cần giữ nguyên lời mô tả, chỉ chuẩn hóa trường dùng để phân nhóm. Có dấu phân cách chưa có nghĩa là cả hai trường đều có nội dung.",
    ],
    worked: [
      "These labels use the first colon to separate a category from a note. A second colon is allowed inside the note. `partition(':')` always returns three strings: before, separator, and after. If the separator is absent, the second and third strings are empty. Do not treat the result of `find()` as a Boolean: position 0 is false and -1 is true.",
      "Với dạng nhãn này, dấu hai chấm đầu tiên ngăn loại giao dịch với ghi chú. Trong ghi chú có thể có thêm dấu hai chấm. `partition(':')` luôn trả về ba chuỗi: phần trước dấu, chính dấu phân cách và phần sau dấu. Nếu không tìm thấy dấu, hai chuỗi sau sẽ rỗng. Đừng dùng kết quả `find()` trực tiếp làm điều kiện: vị trí 0 được coi là sai, còn -1 lại được coi là đúng.",
    ],
    code: 'raw = "  Fee : MONTHLY: account  "\ncategory, colon, note = raw.partition(":")\nkey, note = category.strip().lower(), note.strip()\nif colon and key and note:\n    print(key, note, sep=" / ")\nelse:\n    print("INVALID")',
    result: "fee / MONTHLY: account",
    practice: [
      [
        "Keep the same code. Run it on `' Card : Office '`, `' Fee: '`, and `': service'`. Record which field is missing in each rejected label. Then compare with `'card'`, which has no separator.",
        "Giữ nguyên mã và lần lượt chạy với `' Card : Office '`, `' Fee: '` và `': service'`. Với mỗi nhãn bị loại, ghi trường nào bị thiếu. Sau đó thử `'card'`, dòng không có dấu phân cách.",
      ],
      [
        "The outputs are `card / Office`, `INVALID`, `INVALID`, and `INVALID`. The second line has no note, the third has no category, and the fourth lacks a separator. To debug, print `repr(key), repr(colon), repr(note)` before the condition.",
        "Kết quả lần lượt là `card / Office`, `INVALID`, `INVALID` và `INVALID`. Dòng thứ hai thiếu ghi chú, dòng thứ ba thiếu loại giao dịch, dòng cuối thiếu dấu phân cách. Khi cần tìm lỗi, in `repr(key), repr(colon), repr(note)` trước câu lệnh điều kiện.",
      ],
    ],
  },
  "parse-and-format": {
    title: [
      "Validate two fields before formatting a report",
      "Kiểm tra hai trường trước khi trình bày báo cáo",
    ],
    foundation: [
      "A text record follows a format agreed with whoever produces it. Here the format allows exactly one pipe, with a nonempty category and memo on either side. `split('|')` returns every field, including empty ones. `split('|', 1)` would hide any additional delimiter inside the second field. Check the number of fields and their contents before unpacking them. Formatting adds spaces for human readers; it does not change the stored values.",
      "Mỗi dòng văn bản phải theo định dạng đã thống nhất với bên xuất dữ liệu. Trong bài này, dòng chỉ được có một dấu `|`, với loại giao dịch và ghi chú đều không rỗng. `split('|')` trả về tất cả các trường, kể cả trường rỗng. Nếu dùng `split('|', 1)`, dấu thứ hai sẽ nằm lẫn trong trường ghi chú. Hãy kiểm tra số trường và nội dung trước khi gán từng trường vào biến. Khoảng trắng để căn cột chỉ dùng khi hiển thị, không đưa ngược vào dữ liệu.",
    ],
    worked: [
      "The sample has two fields. Strip only their outer whitespace, capitalize the category, then print it in a column at least eight characters wide. Compare the spaces in the output with the data used to produce it. This format is not CSV: use the CSV library for quoted table fields.",
      "Dòng mẫu có đúng hai trường. Bỏ khoảng trắng ở hai đầu từng trường, viết hoa loại giao dịch rồi in trường này trong cột có ít nhất tám ký tự. Đối chiếu khoảng trắng trong kết quả với dữ liệu trước khi in. Đây không phải CSV: nếu đọc bảng CSV có trường đặt trong ngoặc kép, hãy dùng thư viện CSV.",
    ],
    code: 'record = " fee | monthly account service "\nparts = [part.strip() for part in record.split("|")]\nif len(parts) == 2 and all(parts):\n    category, memo = parts\n    print(f"{category.upper():<8}| {memo}")\nelse:\n    print("INVALID")',
    result: "FEE     | monthly account service",
    practice: [
      [
        "Run the code with `'007|cash deposit'`, `'CARD||250'`, `' fee| '` and `'fee'`. Add one case of your own that a program using `split('|', 1)` would accept incorrectly. Explain why deleting empty fields before counting would change the format.",
        "Chạy mã với `'007|cash deposit'`, `'CARD||250'`, `' fee| '` và `'fee'`. Tự thêm một dòng mà chương trình dùng `split('|', 1)` sẽ chấp nhận nhầm. Giải thích vì sao không nên xóa trường rỗng rồi mới đếm.",
      ],
      [
        "Only the first line is valid, and the category remains `007`. The other lines have three fields, a blank memo, or one field. `'FEE|Office|USD'` is another invalid line that split-once would accept. Removing the blank field from `CARD||250` would turn a three-field record into a seemingly valid two-field record.",
        "Chỉ dòng đầu hợp lệ và mã loại vẫn là `007`. Ba dòng còn lại lần lượt có ba trường, thiếu nội dung ghi chú, hoặc chỉ có một trường. `'FEE|Office|USD'` là một ví dụ khác sẽ lọt qua nếu chỉ tách một lần. Xóa trường rỗng khỏi `CARD||250` sẽ biến dòng ba trường thành dòng hai trường có vẻ hợp lệ.",
      ],
    ],
  },
} satisfies Record<string, Reading>;

export function stringReadingBody(
  key: keyof typeof stringReadings,
  lang: 0 | 1,
) {
  const { foundation, worked, code, result, practice } = stringReadings[key];
  const source =
    key === "string-positions"
      ? [`${chapter}#string-slices`, "String slices", "Cắt chuỗi"]
      : key === "normalize-and-inspect"
        ? [
            `${chapter}#string-methods`,
            "String methods",
            "Phương thức xử lý chuỗi",
          ]
        : [
            `${chapter}#parsing-strings`,
            "Parsing strings",
            "Tách dữ liệu trong chuỗi",
          ];
  return [
    lang ? "## Khái niệm và quy tắc" : "## Concepts and rules",
    foundation[lang],
    `[Python for Everybody, ${source[lang + 1]}](${source[0]})`,
    lang ? "## Ví dụ có lời giải" : "## Worked example",
    worked[lang],
    py(code).trim(),
    output(result).trim(),
    independentPractice(practice, lang),
  ].join("\n\n");
}
