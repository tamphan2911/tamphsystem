import { materials } from "./shared";

export const savingsCapstoneId = "python-finance-tkinter-desktop-capstone";
export const savingsCapstoneFiles = [
  "savings_core.py",
  "savings_app.py",
  "test_savings.py",
  "acceptance_cases.csv",
] as const;
export const savingsCapstoneDir = `${materials}/savings-capstone`;

export const savingsCapstoneBody = [
  `## Build and test a desktop savings calculator

Create a Tkinter application that takes a principal amount, an annual rate entered as a percent, and a whole number of years. It assumes interest is added once a year and there are no fees, taxes, or new deposits. Develop on a computer with Python 3 and Tkinter; the browser runner cannot open the window.

## Download the starter and cases

Download all four files to the same folder. Each has a separate role:

- [\`savings_core.py\`](${savingsCapstoneDir}/savings_core.py): complete the parser and calculation without importing Tkinter here.
- [\`savings_app.py\`](${savingsCapstoneDir}/savings_app.py): complete the button handler; the starter supplies the fields and window.
- [\`test_savings.py\`](${savingsCapstoneDir}/test_savings.py): run this after each change. An unfinished starter is expected to fail.
- [\`acceptance_cases.csv\`](${savingsCapstoneDir}/acceptance_cases.csv): inspect the valid and rejected rows the tests read. Add your own cases without deleting these.

## Agree on the input and result

- After trimming whitespace, accept a principal from 0 through 1,000,000,000 with at most two decimal places, and a rate from 0 through 100 with at most four decimal places. Use plain digits and a decimal point, without grouping separators, signs, exponents, or underscores. Years accept digits only, from 0 through 50.
- Use \`Decimal\` for principal and rate. In \`project_balance\`, divide the percent by 100, apply annual compounding, then round **once at the end** to cents with \`ROUND_HALF_UP\`. Return a \`Decimal\`. Raise \`ValueError\` with a message identifying the bad field when parsing fails.
- Keep \`on_calculate(read_fields, show_message)\` independent of widgets. Read the fields once. Show \`Ending balance: 1102.50\` for the first sample, with no comma separators, or \`Error: \` plus a useful explanation. Every click replaces the previous message.

## Run the checks and submit

1. Run \`python -m unittest -v\` in the project folder. On Windows, \`py -3 -m unittest -v\` also works. Start with the calculation and parser before completing the callback.
2. Run \`python savings_app.py\` on your computer. Press Tab to reach each field and the button. Try an invalid input, then correct it and confirm the old error disappears. Resize the window and check that the result remains readable.
3. Submit the two completed Python files and a short test report through your instructor's submission channel. Include two cases you added, their expected and actual results, and one screenshot after correcting an error. Learn records this session's progress, not an automatic project grade.`,
  `## Viết và kiểm thử ứng dụng tính tiền tiết kiệm

Viết ứng dụng Tkinter nhận tiền gốc, lãi suất năm theo phần trăm và kỳ hạn tính theo số năm nguyên. Giả sử lãi nhập gốc mỗi năm một lần, không có phí, thuế hay khoản nộp thêm. Dùng Python 3 có Tkinter trên máy; trình chạy trên web không mở được cửa sổ.

## Tải mã khởi đầu và dữ liệu kiểm thử

Đặt cả bốn tệp vào cùng một thư mục:

- [\`savings_core.py\`](${savingsCapstoneDir}/savings_core.py): hoàn thành phần đọc dữ liệu và tính số dư, không nhập Tkinter trong tệp này.
- [\`savings_app.py\`](${savingsCapstoneDir}/savings_app.py): hoàn thành hàm xử lý nút bấm; mã khởi đầu đã có các ô nhập và cửa sổ.
- [\`test_savings.py\`](${savingsCapstoneDir}/test_savings.py): chạy lại sau mỗi lần sửa. Khi chưa điền mã, kiểm thử báo lỗi là bình thường.
- [\`acceptance_cases.csv\`](${savingsCapstoneDir}/acceptance_cases.csv): xem các dòng hợp lệ và bị từ chối mà bài kiểm thử sử dụng. Thêm trường hợp của bạn mà không xóa dòng có sẵn.

## Quy định về đầu vào và kết quả

- Sau khi bỏ khoảng trắng hai đầu, nhận tiền gốc từ 0 đến 1.000.000.000, tối đa hai chữ số lẻ. Nhận lãi suất từ 0 đến 100, tối đa bốn chữ số lẻ. Dùng chữ số và dấu chấm thập phân; không dùng dấu tách hàng nghìn, dấu cộng/trừ, số mũ hay gạch dưới. Số năm chỉ gồm chữ số và nằm trong khoảng 0 đến 50.
- Dùng \`Decimal\` cho tiền gốc và lãi suất. Trong \`project_balance\`, chia lãi suất cho 100 rồi tính lãi nhập gốc. Chỉ làm tròn đến hai chữ số **một lần ở cuối** bằng \`ROUND_HALF_UP\`. Trả một giá trị \`Decimal\`. Nếu dữ liệu sai, báo \`ValueError\` và nêu rõ ô nào cần sửa.
- Giữ \`on_calculate(read_fields, show_message)\` tách khỏi các thành phần giao diện. Chỉ đọc ba ô một lần. Với mẫu đầu tiên, hiển thị \`Ending balance: 1102.50\` không có dấu tách hàng nghìn. Nếu sai, hiển thị \`Error: \` kèm lý do. Khi bấm lại, thay thông báo cũ bằng kết quả mới.

## Chạy kiểm thử và nộp bài

1. Mở dòng lệnh trong thư mục dự án và chạy \`python -m unittest -v\` (trên Windows có thể dùng \`py -3 -m unittest -v\`). Hoàn thành hàm đọc dữ liệu và hàm tính trước, rồi mới nối nút bấm.
2. Chạy \`python savings_app.py\` trên máy. Dùng Tab để đi lần lượt qua các ô và nút. Nhập sai một giá trị, sau đó sửa lại và kiểm tra thông báo cũ đã biến mất. Thử đổi kích thước cửa sổ để xem kết quả còn dễ đọc không.
3. Nộp hai tệp Python đã hoàn thành và báo cáo ngắn qua kênh giảng viên quy định. Ghi hai trường hợp bạn tự bổ sung, kết quả mong đợi và kết quả thực tế; đính kèm một ảnh cửa sổ sau khi sửa lỗi nhập liệu. Learn ghi nhận tiến độ của buổi này, không tự chấm điểm dự án.`,
] as const;
