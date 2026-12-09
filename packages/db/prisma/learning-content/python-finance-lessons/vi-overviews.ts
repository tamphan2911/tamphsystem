import { independentPractice } from "../reading-structure";
import { py } from "./shared";

type Overview = {
  title: string;
  concept: string;
  result: string;
  task: string;
  answer: string;
};

export const viOverviews = {
  setup: {
    title: "Từ bài toán tiền gửi đến chương trình Python",
    concept:
      "Một khoản gửi 1.000 nghìn đồng hưởng lãi 5% sau một năm, không tính thuế hay phí. Tách bài toán thành ba việc: xác định dữ liệu đầu vào, tính số dư cuối năm, rồi in kết quả. Số `0.05` trong Python biểu diễn 5%; không đưa số `5` trực tiếp vào công thức.",
    result:
      "Chương trình in `1050.0`. Dòng gán lưu kết quả vào `ending_balance`; chỉ dòng `print(...)` mới hiển thị kết quả. Nếu gặp lỗi khi chạy, đọc dòng cuối của thông báo để biết loại lỗi, rồi kiểm tra số dòng Python chỉ ra.",
    task: "Sửa mã để chạy hai khoản gửi: 300 và 800 nghìn đồng, cùng lãi suất 5%. In số dư cuối năm trên hai dòng. Sau đó thử lãi suất bằng 0 để kiểm tra chương trình có giữ nguyên tiền gốc không.",
    answer:
      "Có thể duyệt `for principal in (300, 800):` rồi in `principal * (1 + rate)` trong vòng lặp. Kết quả lần lượt là `315.0` và `840.0`. Khi gán `rate = 0`, hai dòng phải là `300` và `800` (hoặc hiển thị thêm `.0`).",
  },
  numbers: {
    title: "Chọn kiểu dữ liệu cho từng trường giao dịch",
    concept:
      'Số lượng cổ phiếu là số nguyên (`int`). Mã tài khoản `"00250"` phải là chuỗi (`str`) để giữ hai số 0 ở đầu. Trạng thái đã thanh toán có thể dùng `bool`. `float` biểu diễn số gần đúng; khi cần cộng trừ tiền chính xác, có thể lưu theo số cent nguyên hoặc dùng `Decimal` từ chuỗi gốc.',
    result:
      'Ví dụ chuyển chuỗi `"32.50"` sang số rồi nhân với 4. Cú pháp `:.2f` chỉ định dạng phần hiển thị thành `Total: 130.00`, không thay đổi giá trị dùng để tính. `input()` luôn cho chuỗi, nên hãy chọn cách chuyển kiểu theo ý nghĩa của từng ô nhập.',
    task: 'Viết mã cho hai dòng `("00250", "4", "3250")` và `("00003", "2", "999")`. Thứ tự là mã giao dịch, số cổ phiếu và giá mỗi cổ phiếu tính bằng cent. In mã và tổng cent trên mỗi dòng. Không chuyển mã giao dịch sang số.',
    answer:
      "Giữ nguyên biến mã, rồi tính `int(quantity) * int(unit_price_cents)`. Hai dòng cần in là `00250 13000` và `00003 1998`. Nếu dòng hai bắt đầu bằng `3`, bạn đã đổi kiểu nhầm trường.",
  },
  control: {
    title: "Chọn nhánh và duyệt từng giao dịch",
    concept:
      "Dùng `if` để kiểm tra một điều kiện, `elif` để xét điều kiện kế tiếp khi nhánh trước không đúng, và `else` cho các trường hợp còn lại. Dùng `for` khi cần đi qua từng giao dịch đã có; dùng `while` khi cần lặp tới khi điều kiện không còn đúng. Thụt lề cho biết câu lệnh thuộc khối nào.",
    result:
      "Dữ liệu là dòng tiền có dấu: khoản thu dương, khoản chi âm. Vòng lặp chỉ cộng độ lớn của hai khoản chi `-25` và `-15`, nên tổng chi là `40`. Tổng chi khác tổng dòng tiền ròng vì không tính khoản thu vào đây.",
    task: "Đổi danh sách thành `[20, -20, -19, 0, -42]`. Viết thêm biến đếm số khoản chi từ 20 trở lên, tính theo độ lớn; in cả tổng chi và số khoản đạt ngưỡng. Thử xem nếu bỏ dấu bằng trong điều kiện thì kết quả nào đổi.",
    answer:
      "Tổng chi là `81`. Hai khoản `-20` và `-42` đạt ngưỡng. Trong nhánh `amount < 0`, kiểm tra tiếp `-amount >= 20` rồi tăng biến đếm. Nếu dùng `> 20`, chỉ còn một khoản; tổng chi vẫn là 81.",
  },
  functions: {
    title: "Dùng lại một phép tính bằng hàm",
    concept:
      "Định nghĩa hàm bằng `def`. Khi gọi hàm, đối số là các giá trị truyền vào; tham số là tên dùng để nhận các giá trị đó trong hàm. Dùng `return` để trả kết quả cho nơi gọi. Phần gọi hàm mới quyết định in kết quả, dùng tiếp trong phép tính hay ghi ra tệp.",
    result:
      "`future_value` tính số dư với lãi nhập gốc mỗi năm và mặc định `years=1`. Kỳ hạn hai năm cho `1210.00`; nếu không truyền kỳ hạn thì chỉ tính một năm. Trong ví dụ, `rate` là tỷ lệ đã chia cho 100: 10% phải truyền là `0.1`.",
    task: "Chạy cùng một hàm với vốn 1.000, lãi suất 10% và ba cách gọi: không truyền `years`, truyền `years=0`, rồi truyền `years=2`. In mỗi kết quả với hai chữ số thập phân. Kỳ hạn nào không phát sinh lãi?",
    answer:
      "Ba kết quả theo thứ tự là `1100.00`, `1000.00`, `1210.00`. Kỳ hạn 0 không phát sinh lãi vì `(1 + rate) ** 0` bằng 1. Cách gọi không truyền `years` dùng kỳ hạn mặc định, không phải kỳ hạn 0.",
  },
  strings: {
    title: "Tách và chuẩn hóa nhãn giao dịch",
    concept:
      'Mã và nhãn giao dịch là chuỗi. `strip()` bỏ khoảng trắng ở hai đầu; `upper()` đổi sang chữ hoa. Cả hai trả chuỗi mới, không sửa chuỗi nguồn. Với nhãn có dấu `|`, dùng `split("|")` rồi kiểm tra số phần trước khi gán vào biến. Tệp CSV có quy tắc dấu ngoặc kép riêng, không xử lý bằng cách tách dấu phẩy trực tiếp.',
    result:
      "Ví dụ tách nhãn thành `payroll` và `operating`, sau đó in `PAYROLL Operating`. Chỉ đổi chữ hoa, chữ thường ở trường cần chuẩn hóa; mã giao dịch có thể phân biệt hoa, thường hoặc chứa số 0 có ý nghĩa.",
    task: 'Dùng Python xử lý `" PAY | 250 | VND "` và `" PAY | VND "`. Chỉ đổi trường số tiền sang `int` khi có đúng ba phần theo thứ tự loại, số tiền, đơn vị. In kết quả cho dòng hợp lệ; dòng còn lại in `Invalid field count`.',
    answer:
      'Sau `split("|")`, dùng `strip()` cho từng phần. Dòng đầu có ba phần, cho `PAY 250 VND` và số tiền là `int`. Dòng hai chỉ có hai phần nên báo `Invalid field count`; đừng xem `VND` là giá trị số.',
  },
  lists: {
    title: "Giữ thứ tự của chuỗi dòng tiền",
    concept:
      "Danh sách giữ thứ tự các khoản. `flows[0]` lấy phần tử đầu, `flows[-1]` lấy phần tử cuối, `flows[:3]` lấy tối đa ba phần tử đầu. `append()` thêm phần tử vào danh sách hiện có. `sorted(flows)` trả danh sách mới, hữu ích khi xếp hạng mà vẫn cần giữ trình tự gốc.",
    result:
      "Sau khi thêm 45, hai phần tử cuối là 80 và 45, nên `sum(cash_flows[-2:])` in `125`. Cùng một tổng dòng tiền có thể cho các mức số dư thấp nhất khác nhau nếu đổi thứ tự thu, chi.",
    task: "Bắt đầu với số dư 3 nghìn đồng. Dùng vòng lặp dựng dãy số dư (gồm cả số dư đầu) cho `[15, -4, 2]` rồi cho `sorted([15, -4, 2])`. In số dư cuối và số dư thấp nhất của mỗi dãy; đừng sửa danh sách gốc khi thử.",
    answer:
      "Hai dãy là `[3, 18, 14, 16]` và `[3, -1, 1, 16]`. Cùng chốt ở 16, nhưng mức thấp nhất lần lượt là 3 và −1. Nếu đánh giá có thiếu tiền giữa kỳ hay không, phải dùng thứ tự giao dịch đã xảy ra.",
  },
  files: {
    title: "Đọc, ghi và kiểm tra dữ liệu giữa các lần chạy",
    concept:
      'Nhật ký văn bản phù hợp với ghi chú theo thời gian; CSV phù hợp với bảng có hàng tiêu đề; JSON hữu ích khi dữ liệu có nhiều cấp. Dùng `with open(...)` để Python đóng tệp khi rời khối lệnh. Chỉ định `encoding="utf-8"` với dữ liệu UTF-8 để đọc đúng tiếng Việt có dấu.',
    result:
      'Ví dụ tạo luồng văn bản ngay trong bộ nhớ và để `csv.DictReader` đọc tên cột từ hàng đầu. Các giá trị `120` và `-20` ban đầu là chuỗi, nên phải chuyển sang `int` trước khi cộng. Với tệp thật, dùng `open(..., newline="", encoding="utf-8")` và giữ tệp nguồn ở chế độ đọc.',
    task: "Chạy mã với ba dòng số liệu 120, −20 và 15. Sau đó dùng một tệp thử riêng: lần đầu ghi `opened`, lần hai thêm `reconciled`. Hãy chọn chế độ mở để không mất dòng đầu và đọc lại cả hai dòng bằng Python.",
    answer:
      'CSV mới cho tổng `115`. Với nhật ký thử, dùng `"w"` để tạo nội dung ban đầu, `"a"` để thêm dòng sau, và `"r"` để đọc. Nếu mở lần hai bằng `"w"`, dòng `opened` sẽ bị thay thế.',
  },
  tkinter: {
    title: "Tách giao diện Tkinter khỏi phép tính",
    concept:
      "Chạy ví dụ có cửa sổ bằng Python trên máy, không chạy trong trình duyệt. `Tk()` tạo cửa sổ chính, `Entry` nhận dữ liệu, `Label` hiển thị chữ, và `grid()` đặt các thành phần vào hàng, cột. `mainloop()` chờ thao tác của người dùng.",
    result:
      "Nút dùng `command=calculate`, tức truyền hàm để gọi khi bấm, không phải `command=calculate()`. Ví dụ chỉ minh họa sự kiện: lãi suất cố định 5% cho một năm. Nhập `1000` rồi bấm nút sẽ hiện `1050.00`; nhập chữ sẽ hiện thông báo. Bài sau tách phép tính khỏi Tkinter để kiểm thử thêm đầu vào.",
    task: "Trên máy, thử lần lượt `1000`, `abc`, rồi `0` và bấm nút sau mỗi lần. Ghi lại nội dung nhãn. Sau đó chuyển riêng phép nhân sang một hàm nhận số tiền và kiểm tra hàm đó không cần mở cửa sổ.",
    answer:
      "Nhãn lần lượt hiện `1050.00`, `Enter a numeric principal.` và `0.00`. Có thể dùng `def one_year(amount): return amount * 1.05`, rồi gọi hàm sau bước chuyển chuỗi sang số. Nhãn phải đổi lại từ lỗi sang kết quả khi nhập số hợp lệ.",
  },
} satisfies Record<string, Overview>;

export function viOverview(body: Overview, code: string) {
  return [
    `## ${body.title}`,
    body.concept,
    "## Ví dụ chạy được",
    py(code).trim(),
    body.result,
    independentPractice(
      [
        [body.task, body.task],
        [body.answer, body.answer],
      ],
      1,
    ),
  ].join("\n\n");
}
