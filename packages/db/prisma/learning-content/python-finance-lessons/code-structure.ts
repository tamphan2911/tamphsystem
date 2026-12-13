import { node, p, type ReadingFigure } from "../lesson-figures/model";

const structure = (
  key: string,
  title: ReadingFigure["title"],
  caption: ReadingFigure["caption"],
  steps: ReturnType<typeof node>[],
): ReadingFigure => ({
  kind: "flow",
  title,
  caption,
  steps,
  target: { id: `python-finance-${key}-ledger-intro-v1` },
  inline: true,
});

export const introCodeStructures = {
  "intro-code-setup": structure("setup",
    p("From a value to visible output", "Từ giá trị đến kết quả trên màn hình"),
    p("Changing a notebook cell does not change the kernel's values until you run that cell again.", "Sửa nội dung một ô chưa làm đổi giá trị trong kernel. Bạn phải chạy lại ô đó."),
    [
      node(p("Assign", "Gán giá trị"), p("Use = to bind names to the input values.", "Dùng = để gán giá trị đầu vào cho từng tên biến.")),
      node(p("Evaluate", "Tính biểu thức"), p("Read the values and calculate the new result.", "Đọc giá trị của các biến và thực hiện phép tính.")),
      node(p("Display", "Hiển thị"), p("Use print() to show the result in the output area.", "Dùng print() để đưa kết quả ra vùng hiển thị.")),
    ]),
  "intro-code-numbers": structure("numbers",
    p("Convert, calculate, then format", "Đổi kiểu, tính toán, rồi định dạng"),
    p("A formatted amount is text. Keep a numeric value for any later calculation.", "Số tiền đã định dạng là chuỗi. Hãy giữ giá trị dạng số để dùng cho phép tính tiếp theo."),
    [
      node(p("Convert", "Đổi kiểu"), p("Convert numeric text and check the unit of each input.", "Đổi chuỗi sang kiểu số và kiểm tra đơn vị của từng đầu vào.")),
      node(p("Calculate", "Tính toán"), p("Use parentheses to group operations. Keep the same money unit.", "Dùng ngoặc để nhóm phép tính. Giữ thống nhất đơn vị tiền.")),
      node(p("Format", "Định dạng"), p("Convert to display text only at the end.", "Chỉ đổi sang chuỗi hiển thị ở bước cuối.")),
    ]),
  "intro-code-control": structure("control",
    p("Decide inside the loop", "Đặt điều kiện bên trong vòng lặp"),
    p("Decide whether the exact threshold belongs in the accepted branch, then test that boundary.", "Xác định giá trị đúng bằng ngưỡng thuộc nhánh nào, rồi kiểm thử ngay tại ngưỡng đó."),
    [
      node(p("Initialize", "Khởi tạo"), p("Set counters or totals before the first iteration.", "Đặt giá trị ban đầu cho số đếm hoặc tổng trước lượt đầu.")),
      node(p("Loop and branch", "Lặp và rẽ nhánh"), p("For each input, test the condition, then update only the matching branch.", "Với mỗi đầu vào, xét điều kiện và chỉ cập nhật ở nhánh tương ứng.")),
      node(p("Return once", "Trả kết quả một lần"), p("Return the accumulated result after the loop, including for an empty input.", "Trả kết quả tích lũy sau vòng lặp, kể cả khi đầu vào rỗng.")),
    ]),
  "intro-code-functions": structure("functions",
    p("Separate the caller from the function", "Tách nơi gọi hàm khỏi phần định nghĩa"),
    p("Return passes a value back to the caller. Printing alone does not make that value available for the next calculation.", "return chuyển giá trị về nơi gọi. Chỉ in ra màn hình thì phép tính sau không nhận được giá trị đó."),
    [
      node(p("Call", "Gọi hàm"), p("Pass values as arguments.", "Truyền các giá trị cụ thể làm đối số.")),
      node(p("Work with parameters", "Xử lý qua tham số"), p("Use the local parameter names for one call at a time.", "Trong mỗi lần gọi, xử lý dữ liệu qua các tên tham số của hàm.")),
      node(p("Return and reuse", "Trả về và dùng lại"), p("Capture the returned value before calling with another input.", "Nhận giá trị trả về rồi thử gọi lại hàm với đầu vào khác.")),
    ]),
  "intro-code-strings": structure("strings",
    p("Parse a record without changing its identifier", "Tách bản ghi mà không làm đổi mã định danh"),
    p("A reference such as 007 is an identifier, not a quantity. Keep it as text so leading zeros survive.", "Mã như 007 dùng để nhận diện, không phải để tính toán. Giữ kiểu chuỗi để không mất số 0 đầu."),
    [
      node(p("Find the separator", "Xác định dấu phân cách"), p("Split the line at the separator named in the contract.", "Tách dòng tại dấu phân cách đã quy định trong đề.")),
      node(p("Validate the fields", "Kiểm tra các trường"), p("Trim surrounding whitespace and reject missing fields.", "Bỏ khoảng trắng hai đầu và xử lý trường bị thiếu.")),
      node(p("Keep identifier types", "Giữ đúng kiểu của mã"), p("Convert only fields used in arithmetic, then format the output.", "Chỉ đổi kiểu trường cần tính toán, sau đó định dạng kết quả.")),
    ]),
  "intro-code-lists": structure("lists",
    p("Maintain state across list items", "Cập nhật trạng thái khi duyệt danh sách"),
    p("Reordering inputs can leave the final total unchanged while changing the path. Check the path as well as the total.", "Đổi thứ tự đầu vào có thể không làm đổi tổng cuối nhưng làm đổi các giá trị trung gian. Hãy kiểm tra cả hai."),
    [
      node(p("Start the state", "Tạo trạng thái ban đầu"), p("Store the opening value and create an empty result list.", "Lưu giá trị ban đầu và tạo danh sách kết quả rỗng.")),
      node(p("Update in order", "Cập nhật theo thứ tự"), p("Apply the current item and append the new state.", "Xử lý phần tử hiện tại rồi thêm trạng thái vừa tính vào danh sách.")),
      node(p("Return the path", "Trả về dãy kết quả"), p("Keep the order and check the required length for empty input.", "Giữ thứ tự và kiểm tra đề yêu cầu bao nhiêu phần tử khi đầu vào rỗng.")),
    ]),
  "intro-code-files": structure("files",
    p("From CSV text to a checked total", "Từ văn bản CSV đến tổng đã kiểm tra"),
    p("A blank amount is not zero. Track rejected rows separately so the total can be reconciled.", "Ô số tiền bỏ trống không phải số 0. Theo dõi riêng dòng bị loại để có thể đối chiếu tổng."),
    [
      node(p("Read by header", "Đọc theo tên cột"), p("Use csv.DictReader to map each row by column name.", "Dùng csv.DictReader để đọc từng dòng theo tên cột.")),
      node(p("Validate each row", "Kiểm tra từng dòng"), p("Check the required fields before converting amounts.", "Kiểm tra các trường bắt buộc trước khi đổi số tiền sang kiểu số.")),
      node(p("Reconcile", "Đối chiếu"), p("Report accepted and rejected rows along with the total.", "Báo số dòng hợp lệ, số dòng bị loại và tổng số tiền.")),
    ]),
  "intro-code-tkinter": structure("tkinter",
    p("Separate calculation from the Tkinter callback", "Tách hàm tính khỏi hàm xử lý của Tkinter"),
    p("Test the calculation and callback without a window, then test the real button and keyboard focus.", "Kiểm thử hàm tính và hàm xử lý khi chưa mở cửa sổ, sau đó thử nút thật và di chuyển giữa các ô bằng bàn phím."),
    [
      node(p("Read the fields", "Đọc các ô nhập"), p("A click calls on_calculate and reads the current inputs once.", "Mỗi lần bấm gọi on_calculate để đọc các giá trị hiện tại đúng một lần.")),
      node(p("Validate and compute", "Kiểm tra và tính"), p("Pass parsed values to a function that does not depend on widgets.", "Chuyển dữ liệu hợp lệ sang hàm tính không phụ thuộc vào giao diện.")),
      node(p("Replace the message", "Thay thông báo"), p("Show the new result or error instead of leaving the previous text.", "Hiển thị kết quả hoặc lỗi mới, không để lại thông báo cũ.")),
    ]),
} satisfies Record<string, ReadingFigure>;

export function introCodeStructure(id: string, body: string) {
  const section = /^python-finance-([a-z]+)-ledger-(?:intro|submit)-v1$/.exec(id)?.[1]
    ?? (id === "python-finance-tkinter-desktop-capstone" && body.includes("on_calculate")
      ? "tkinter"
      : undefined);
  const figure = `intro-code-${section}`;
  return Object.hasOwn(introCodeStructures, figure)
    ? `::reading-figure ${figure}\n\n${body}`
    : body;
}
