const lessonEdits: Readonly<
  Record<string, readonly (readonly [string, string])[]>
> = {
  "python-finance-setup-desktop-setup": [
    [
      "Trình duyệt này là đủ cho các bài thực hành mã hóa của khóa học này. Cần có trình thông dịch trên máy tính để bàn cho các tệp dự án của riêng bạn và cho các cửa sổ Tkinter trong mô-đun cuối cùng. Nếu Python đã được cài đặt, hãy kiểm tra phiên bản và vị trí trước khi cài đặt lại.",
      "Bạn có thể làm các bài lập trình ngay trên trình duyệt. Chỉ cần cài Python trên máy khi muốn chạy tệp của mình hoặc mở cửa sổ Tkinter ở chương cuối. Nếu đã cài, hãy kiểm tra phiên bản và vị trí cài đặt trước.",
    ],
    [
      "[bản tải xuống chính thức] (https://www.python.org/downloads/)",
      "[trang tải Python chính thức](https://www.python.org/downloads/)",
    ],
    ["Trong thiết bị đầu cuối, hãy chạy", "Mở cửa sổ dòng lệnh và chạy"],
    [
      "Kiểm tra xem nó có báo cáo phiên bản Python 3 không.",
      "Kết quả phải cho biết phiên bản Python 3 đang dùng.",
    ],
    [
      "Một môi trường ảo dự án mới là ổn.",
      "Bạn có thể tạo một môi trường ảo riêng cho dự án.",
    ],
    ["## Nếu nó không chạy", "## Nếu không chạy được"],
    [
      "Nếu lệnh đầu cuối của bạn không được nhận dạng, hãy kiểm tra hướng dẫn cài đặt cho hệ điều hành của bạn. Nếu thiết bị đầu cuối hoạt động nhưng PyCharm thì không, hãy xem trình thông dịch đã chọn của dự án và đảm bảo hành động chạy trỏ đến `first_balance.py`. Tránh đặt tên tập lệnh dự án theo mô-đun thư viện như `math.py` hoặc `random.py`.",
      "Nếu máy không nhận lệnh, xem lại hướng dẫn cài Python cho hệ điều hành của bạn. Nếu chạy được từ dòng lệnh nhưng không chạy được trong PyCharm, kiểm tra bản Python đã chọn cho dự án và chọn đúng tệp `first_balance.py`. Tránh đặt tên tệp trùng tên thư viện, chẳng hạn `math.py` hoặc `random.py`.",
    ],
    [
      "Sổ ghi chép rất hữu ích cho việc khám phá. Các tập lệnh rất hữu ích để chạy lại cùng một quy trình từ trên xuống dưới. Lưu các tập lệnh thí nghiệm đã hoàn thành của bạn vào một thư mục chuyên dụng để bạn có thể xem lại chúng một cách độc lập.",
      "Dùng notebook khi muốn thử từng đoạn mã; dùng tệp `.py` khi cần chạy lại toàn bộ quy trình theo đúng thứ tự. Lưu các bài đã làm vào một thư mục riêng để dễ chạy lại.",
    ],
  ],
  "python-finance-setup-debug-first-program": [
    [
      "## Bắt đầu từ dòng cuối cùng của truy nguyên",
      "## Đọc dòng cuối của thông báo lỗi",
    ],
    [
      "Đọc loại ngoại lệ, sau đó tìm tệp và dòng có liên quan. Chương trình này không thành công trước khi in một số vì tên cuối cùng bị sai chính tả:",
      "Xem Python báo lỗi gì rồi tìm tên tệp và số dòng. Đoạn mã sau dừng ở lệnh in vì tên biến bị gõ sai:",
    ],
    [
      "Dòng cuối cùng báo cáo `NameError`. So sánh tên trong `print` với tên bạn đã gán. Hãy khắc phục sự cố đó, chạy lại và so sánh kết quả với 1.350.",
      "Dòng cuối báo `NameError`. So sánh tên trong `print` với tên biến đã gán. Sửa thành `ending_balance` rồi chạy lại; chương trình phải in `1350`.",
    ],
    [
      "## Một chương trình có thể chạy mà vẫn báo lỗi",
      "## Chạy được, nhưng kết quả vẫn có thể sai",
    ],
    [
      "Khoản tiền gửi bằng 0 không bắt được vì phép cộng và phép trừ tạo ra kết quả giống nhau cho số 0. Sử dụng trường hợp khác không là tốt.",
      "Nếu tiền nộp bằng 0, cộng hay trừ cũng ra cùng số dư. Hãy thử thêm một khoản nộp khác 0 để phát hiện lỗi sai dấu.",
    ],
  ],
  "python-finance-tkinter-desktop-and-events": [
    [
      "## Một chương trình máy tính để bàn đang chờ mọi người",
      "## Cửa sổ tiếp nhận thao tác của người dùng",
    ],
    [
      "Chạy `python -m tkinter` bằng trình thông dịch trên máy tính để bàn của bạn hoặc `python3 -m tkinter` nếu đó là lệnh của bạn. Nếu cửa sổ demo mở ra, Tkinter có sẵn. Trình duyệt hỗ trợ các bài thực hành tính toán nhưng không thể mở cửa sổ màn hình Tk. Hãy thử các ví dụ về giao diện trong dự án PyCharm tại địa phương của bạn.",
      "Chạy `python -m tkinter` hoặc `python3 -m tkinter` trên máy. Cửa sổ minh họa xuất hiện nghĩa là Tkinter đã sẵn sàng. Trình duyệt chạy được phần tính toán, nhưng không mở được cửa sổ Tk. Hãy thử đoạn mã giao diện trong dự án Python trên máy.",
    ],
    [
      "Root là cửa sổ cấp cao nhất. Một tiện ích cần có cha mẹ và trình quản lý hình học để xuất hiện. `mainloop()` xử lý các sự kiện như nhấp chuột và vẽ lại cho đến khi cửa sổ đóng lại. Đặt cấu trúc trước nó và phản hồi đầu vào của người dùng bằng lệnh gọi lại thay vì vòng lặp chặn bàn phím.",
      "`root` là cửa sổ chính. Khi tạo nhãn, bạn chỉ ra nó thuộc cửa sổ nào rồi dùng `grid()` để đặt vào một ô. Tạo các thành phần giao diện trước khi gọi `mainloop()`. Sau đó, Tkinter chờ thao tác và gọi hàm xử lý tương ứng, chẳng hạn khi người dùng bấm nút.",
    ],
    [
      "**Thử cục bộ:** Thay đổi tiêu đề cửa sổ. Thêm nhãn thứ hai vào hàng 1. Nếu nhãn không xuất hiện, hãy kiểm tra xem vị trí gốc và lưới của nó có chính xác không.",
      "**Thử trên máy:** Đổi tiêu đề cửa sổ rồi thêm một nhãn ở hàng 1. Nếu không thấy nhãn, kiểm tra cửa sổ chứa nhãn và vị trí đã đặt bằng `grid()`.",
    ],
  ],
  "python-finance-tkinter-desktop-capstone": [
    [
      "## Xây dựng một ứng dụng nhỏ theo từng giai đoạn",
      "## Dự án: Tính số dư tiết kiệm cuối kỳ",
    ],
    [
      "Thiết kế một máy tính tiết kiệm trên máy tính để bàn chấp nhận tiền gốc, lãi suất hàng năm tính bằng phần trăm và số năm không âm. Hiển thị số dư cuối kỳ. Dự án khóa học này là một dự án đơn giản không có phí, thuế hoặc gửi tiền định kỳ. Nêu rõ những giả định đó bên cạnh báo cáo.",
      "Viết ứng dụng nhận ba đầu vào: tiền gốc, lãi suất mỗi năm (%) và số năm (số nguyên không âm). Hiển thị số dư cuối kỳ. Giả sử lãi nhập gốc cuối mỗi năm, không có phí, thuế hay khoản nộp thêm. Ghi rõ các giả định này trong báo cáo.",
    ],
    [
      "1. Triển khai máy tính dưới dạng hàm thuần túy và kiểm tra nó mà không cần Tkinter. Chọn cách trình bày số thập phân nhất quán cho đơn vị tiền tệ và chỉ định cách bạn làm tròn những gì mọi người nhìn thấy.",
      "1. Viết và kiểm thử hàm tính số dư trước, chưa cần mở Tkinter. Chỉ làm tròn khi hiển thị và ghi rõ quy tắc làm tròn.",
    ],
    [
      "2. Viết một trình phân tích cú pháp nhỏ xác thực các giá trị trống, không phải số và nằm ngoài phạm vi. Từ chối các giá trị không xác định một cách rõ ràng trước khi thực hiện phép tính. Chọn giới hạn hợp lý cho bài tập này.",
      "2. Viết hàm kiểm tra dữ liệu nhập. Báo lỗi rõ ràng nếu ô trống, không phải số hoặc vượt giới hạn đã nêu; sau đó mới tính số dư.",
    ],
    [
      "3. Thêm ba trường nhập có gắn nhãn và nút Tính toán. Yêu cầu lệnh gọi lại đọc mọi trường, gọi phép tính và đặt kết quả hoặc thông báo lỗi.",
      "3. Tạo ba ô nhập có nhãn và nút **Tính toán**. Khi bấm nút, hàm xử lý đọc cả ba ô rồi hiển thị kết quả hoặc thông báo lỗi.",
    ],
    [
      "- Tiền gốc trống, tỷ lệ không phải số hoặc năm phân số: xác nhận hữu ích; cửa sổ vẫn mở.",
      "- Bỏ trống tiền gốc, gõ chữ vào ô lãi suất hoặc nhập 2,5 năm: ứng dụng giải thích lỗi và giữ cửa sổ mở.",
    ],
    [
      "- Chức năng tài chính có thể chạy từ bảng điều khiển mà không cần tạo cửa sổ.",
      "- Chạy được hàm tính số dư từ dòng lệnh mà không cần mở giao diện.",
    ],
  ],
};

export function reviseBeginnerVietnamese(id: string, content: string | null) {
  if (!content || !Object.hasOwn(lessonEdits, id)) return content;
  return lessonEdits[id]!.reduce(
    (body, [before, after]) => body.replace(before, after),
    content,
  );
}
