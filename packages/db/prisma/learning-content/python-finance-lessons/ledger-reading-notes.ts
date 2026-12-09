import { ledgerCases, py4eRoot, type LedgerKey } from "./remaster-cases";

const prompts = {
  setup: [
    "Find the short example that writes output. In the ledger program above, identify the line that returns a value and the separate line that displays it.",
    "Tìm ví dụ ngắn có in kết quả. Quay lại đoạn mã tính số dư ở trên: dòng nào trả giá trị từ hàm, dòng nào mới hiển thị giá trị đó?",
  ],
  numbers: [
    "Check which operators bind first. Then compare multiplying the trade value by the fee rate before floor division with dividing the rate first. Use the nonzero fee example above.",
    "Xem các phép tính được thực hiện theo thứ tự nào. Dùng ví dụ có phí khác 0 ở trên để so hai cách: nhân giá trị giao dịch với mức phí rồi chia lấy phần nguyên, hoặc chia mức phí trước.",
  ],
  control: [
    "Locate the counter that changes inside a loop. In the withdrawal example, explain what must be true before the count increases and why equality with the limit does not count.",
    "Tìm biến đếm thay đổi bên trong vòng lặp. Trong ví dụ rút tiền, nêu điều kiện để biến đếm tăng và giải thích vì sao rút đúng hạn mức không được tính là vượt mức.",
  ],
  functions: [
    "Distinguish parameters in a definition from arguments at a call. Then label the inputs of the balance function above and explain which part calls it with a new list.",
    "Phân biệt tham số trong phần định nghĩa và đối số lúc gọi hàm. Sau đó nêu ý nghĩa các giá trị đầu vào của hàm tính số dư và chỉ ra chỗ gọi hàm với bộ dữ liệu mới.",
  ],
  strings: [
    "Find a method that returns a new string. Identify where the worked example uses that result and why the identifier must not be converted to an integer.",
    "Tìm một phương thức trả về chuỗi mới. Chỉ ra đoạn mã ở trên dùng chuỗi mới ở đâu và giải thích vì sao không được đổi mã giao dịch sang số nguyên.",
  ],
  lists: [
    "Read the example that visits items in a list. In the balance program, trace which balance is appended after each signed change and why ending cash alone cannot replace that list.",
    "Đọc ví dụ duyệt từng phần tử. Với chương trình tính số dư ở trên, theo dõi số dư được thêm vào sau từng khoản thu, chi và giải thích vì sao chỉ giữ số cuối kỳ là chưa đủ.",
  ],
  files: [
    "Read how `DictReader` uses the first row for column names. Check where the worked code looks up `amount` and distinguish the blank field from a recorded zero.",
    "Xem `DictReader` lấy tên cột ở dòng đầu như thế nào. Tìm chỗ đoạn mã đọc cột `amount`, rồi phân biệt ô trống với giá trị 0 đã ghi.",
  ],
  tkinter: [
    "Follow the text-to-number example. Run the lesson with `3.5` months and explain why the conversion is inside `try` rather than rounding the input.",
    "Theo dõi ví dụ đổi chuỗi sang số. Chạy bài này với số tháng `3.5` và giải thích vì sao phép đổi kiểu nằm trong `try` thay vì làm tròn đầu vào.",
  ],
} satisfies Record<LedgerKey, readonly [string, string]>;

export function ledgerReadingNote(key: LedgerKey, lang: 0 | 1) {
  const [label, path] = ledgerCases[key].reading;
  const url = new URL(path, py4eRoot).href;
  return [
    lang ? "## Đọc đúng phần cần dùng" : "## Apply the reading",
    `[${label[lang]}](${url})${lang ? " (tiếng Anh)." : " (English)."} ${prompts[key][lang]}`,
  ].join("\n\n");
}

export function reviseLedgerReading(key: LedgerKey, body: string, lang: 0 | 1) {
  const [label, path] = ledgerCases[key].reading;
  const url = new URL(path, py4eRoot).href;
  const old = `${label[lang]} ${lang ? "(tiếng Anh)" : "(English)"}. [Source](${url})`;
  if (!body.endsWith(`\n\n${old}`)) return body;
  return body.slice(0, -old.length) + ledgerReadingNote(key, lang);
}
