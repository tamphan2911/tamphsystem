import { p } from "../textbook-path/model";
import excerpts from "./textbook-excerpts.json";

export const introPythonId = "introduction-to-python-in-finance";

const roadmaps = {
  setup: p(
    "Start in Jupyter Notebook and verify the selected Python kernel. A notebook stores cells and their output, but the kernel holds the variables created by the cells you ran. Run the input cell, the calculation cell and the output cell in that order. Before submitting, restart the kernel and run all cells from top to bottom: an old variable can make a notebook look correct even when its setup is missing. In the closing-balance example, trace deposits and withdrawals separately. Test an unequal pair as well as a pair that cancels out.",
    "Bắt đầu trong Jupyter Notebook và kiểm tra đang chọn đúng kernel Python. Notebook lưu các ô và kết quả đã hiển thị; các biến đã tạo nằm trong phiên làm việc của kernel. Chạy ô nhập dữ liệu, ô tính và ô hiện kết quả theo thứ tự đó. Trước khi nộp, khởi động lại kernel rồi chạy toàn bộ từ trên xuống: biến còn sót có thể làm bài trông đúng dù thiếu ô khởi tạo. Với ví dụ số dư cuối ngày, theo dõi riêng tiền nộp và tiền rút. Thử một cặp khác nhau và một cặp triệt tiêu nhau.",
  ),
  numbers: p(
    "Separate representation from quantity. The characters in a CSV field are text until you convert them; even a string that looks like a number is not ready for arithmetic. In the fee example, multiply quantity by price before applying the percentage, and apply the prescribed rounding only to the final amount. Run the same code on a zero-rate row and on a small positive-rate row. Together these expose accidental string operations and premature integer division.",
    "Phân biệt cách lưu với giá trị. Dữ liệu trong ô CSV ban đầu là chuỗi, kể cả khi nhìn giống số; cần đổi kiểu trước khi tính. Trong bài tiền phí, nhân số lượng với giá rồi mới áp tỷ lệ phần trăm; làm tròn đúng quy tắc ở kết quả cuối. Chạy cùng đoạn mã cho một dòng phí 0% và một dòng có mức phí dương nhỏ. Hai phép thử giúp phát hiện phép tính nhầm trên chuỗi hoặc chia nguyên quá sớm.",
  ),
  control: p(
    "A conditional chooses what to do for a particular record. A loop repeats a rule across records. First trace a single decision at the threshold, specifying whether equality qualifies. Then trace the count or running total after each loop iteration. The counter should start once, before processing the first record. During practice, include a record below the threshold, one exactly on it, and an empty input if the exercise allows one.",
    "Câu điều kiện chọn việc cần làm với một dòng. Vòng lặp áp dụng quy tắc đó cho nhiều dòng. Trước hết lần theo một quyết định ở đúng ngưỡng và xác định có lấy trường hợp bằng ngưỡng không. Sau đó theo dõi số đếm hoặc tổng cộng dồn sau mỗi lượt lặp. Chỉ khởi tạo bộ đếm một lần trước dòng đầu tiên. Khi thực hành, thử một dòng dưới ngưỡng, một dòng đúng ngưỡng và dữ liệu rỗng nếu đề cho phép.",
  ),
  functions: p(
    "Separate the contract of a function from the steps it performs. Its parameters say what it receives; its return value is what the caller can reuse. Printing a result can help you inspect it, but does not make it the return value. Test the calculation by calling the function twice with different inputs in the same kernel. Then explain which data belong in arguments instead of in variables left over from a previous cell.",
    "Tách giao diện của hàm khỏi các bước xử lý bên trong. Tham số cho biết hàm nhận gì; giá trị trả về là thứ nơi gọi có thể dùng tiếp. Lệnh in giúp quan sát kết quả, nhưng không biến kết quả đó thành giá trị trả về. Gọi hàm hai lần với dữ liệu khác nhau trong cùng kernel. Sau đó giải thích dữ liệu nào phải đưa qua đối số, thay vì lấy từ biến còn sót trong ô trước.",
  ),
  strings: p(
    "A string is an ordered sequence of characters. Indexing retrieves one character and slicing extracts a range whose stop position is excluded. For transaction text, define the separator and expected fields before parsing. Keep the original input if a line fails the format check; it is evidence for diagnosing the issue. Practice with a normal line and one with a missing field instead of assuming all input repeats the example.",
    "Chuỗi là một dãy ký tự có thứ tự. Chỉ số lấy một ký tự; phép cắt lấy một đoạn và không lấy vị trí kết thúc. Khi tách dòng giao dịch, xác định ký tự phân cách và các trường cần có trước. Giữ nguyên dòng gốc nếu không đạt kiểm tra định dạng để còn tìm nguyên nhân. Thử cả một dòng đúng và một dòng thiếu trường; đừng giả định mọi dữ liệu đều giống ví dụ.",
  ),
  lists: p(
    "A list keeps items in order and can contain equal values representing different observations. Decide whether a transformation should update the original list or build a separate list. For a slice, mark the start and the first excluded index; the indices refer to positions, not values. Print both the result and the original list after your code runs. Use repeated values to test whether you processed positions correctly.",
    "Danh sách giữ thứ tự phần tử; hai giá trị bằng nhau vẫn có thể là hai quan sát riêng. Xác định bài yêu cầu sửa danh sách gốc hay tạo danh sách mới. Khi cắt đoạn, đánh dấu vị trí bắt đầu và vị trí đầu tiên không được lấy; chỉ số nói về vị trí, không phải giá trị. Sau khi chạy, in cả kết quả lẫn danh sách gốc. Thử dữ liệu có phần tử lặp để kiểm tra cách xử lý theo vị trí.",
  ),
  files: p(
    "A path identifies a file relative to the working folder unless it is absolute. Opening a file gives a stream; the program still has to decide how to read rows, convert fields and handle invalid values. Before running the exercise, place its downloaded input where the notebook expects it and inspect the first few lines. At the end, reconcile the number of processed and rejected rows to the source instead of relying on the final total alone.",
    "Đường dẫn tương đối được tính từ thư mục đang làm việc; đường dẫn tuyệt đối chỉ rõ vị trí tệp. Mở tệp chỉ tạo nguồn đọc: chương trình vẫn phải quyết định cách đọc dòng, đổi kiểu dữ liệu và xử lý giá trị sai. Trước khi chạy, đặt tệp mẫu tải về đúng chỗ notebook cần, rồi xem vài dòng đầu. Sau khi chạy, đối chiếu số dòng đã xử lý và bị loại với tệp nguồn, không chỉ nhìn tổng cuối.",
  ),
  tkinter: p(
    "In a desktop interface, an event such as a button press invokes a callback. Keep calculation separate from the callback so it can be tested before the window runs. Trace the path from input widget to validation, calculation and result label. Use the desktop environment described in the lesson for the actual interface; use a notebook to test ordinary functions without starting the interface. A bad input should not leave an old result looking current.",
    "Trong giao diện máy tính, một sự kiện như bấm nút sẽ gọi hàm xử lý. Tách phần tính khỏi hàm xử lý để thử được trước khi mở cửa sổ. Theo dõi từ ô nhập đến kiểm tra dữ liệu, phép tính và nhãn kết quả. Chạy giao diện trong môi trường máy tính mà bài hướng dẫn; dùng notebook để thử hàm tính mà không cần mở cửa sổ. Khi dữ liệu sai, không để kết quả cũ trông như vừa tính.",
  ),
};

const links = {
  setup: ["py4e-programs"],
  numbers: ["py4e-values"],
  control: ["py4e-conditions", "py4e-loops"],
  functions: ["py4e-functions"],
  strings: ["py4e-strings"],
  lists: ["py4e-lists"],
  files: ["py4e-files"],
  tkinter: [],
} satisfies Record<keyof typeof roadmaps, string[]>;

export const ledgerRoadmaps = Object.fromEntries(
  (Object.keys(roadmaps) as (keyof typeof roadmaps)[]).map((key) => {
    const read = (lang: 0 | 1) =>
      links[key]
        .map((slug) => {
          const item = excerpts.excerpts.find(
            (excerpt) => excerpt.slug === slug,
          )!;
          const format = lang ? "PDF tiếng Anh" : "English PDF";
          return `- [${item.label[lang]} (${format})](/course-materials/further-reading/${slug}.pdf) · [Source](${item.online})`;
        })
        .join("\n");
    const render = (lang: 0 | 1) =>
      [
        lang
          ? "## Học phần này theo trình tự nào?"
          : "## How to study this section",
        roadmaps[key][lang],
        read(lang),
      ]
        .filter(Boolean)
        .join("\n\n");
    return [
      "python-finance-" + key + "-ledger-intro-v1",
      { before: p(render(0), render(1)) },
    ];
  }),
);
