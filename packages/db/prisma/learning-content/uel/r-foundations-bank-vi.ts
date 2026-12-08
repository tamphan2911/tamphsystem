// Localized assessment wording keyed by the stable topic and field names.
export const foundationsTopicsVi = {
  objects: {
    title: "Phép gán và so sánh",
    definition:
      "Dùng <- để gán giá trị cho một tên. Dùng == để kiểm tra hai giá trị có bằng nhau không.",
    mechanism:
      "Ghi rõ đơn vị tiền, dùng ngoặc để xác định thứ tự tính và chạy mã trong một phiên R mới để kiểm tra.",
    boundary: "Để dùng lãi suất 6% trong phép nhân, nhập 6 / 100 hoặc 0.06.",
    transfer:
      "Đoạn mã tính số dư dùng biến fee, nhưng mức phí mới chỉ được nhập ở cửa sổ lệnh hôm qua.",
    decision:
      "Gán giá trị cho fee ngay trong đoạn mã, trước khi dùng. Sau đó chạy lại từ đầu trong một phiên R mới.",
    distractor: "Giữ phiên R cũ và dựa vào mức phí còn lưu từ hôm qua.",
    evidence:
      "In các giá trị đầu vào và chạy lại một ví dụ nhỏ để đối chiếu kết quả.",
    resolution:
      "Đưa mức phí vào mã và in các giá trị dùng để tính. Nếu chạy lại với cùng số liệu, bạn phải nhận được cùng kết quả.",
  },
  import: {
    title: "Đọc tệp CSV",
    definition:
      "Khi đọc CSV, R chuyển văn bản trong từng cột thành kiểu dữ liệu phù hợp và nhận diện các giá trị thiếu.",
    mechanism:
      "Dùng names(), dim() và str() để kiểm tra tên cột, kích thước bảng và kiểu dữ liệu. Giữ mã tài khoản ở kiểu ký tự.",
    boundary:
      "Dấu phân cách hàng nghìn hoặc dấu phẩy thập phân có thể khiến R đọc cột số dư thành văn bản.",
    transfer:
      "Sau khi đọc CSV, mã 0012 hiển thị thành 12 và cột số dư lại có kiểu ký tự.",
    decision:
      "Khai báo mã tài khoản là kiểu ký tự. Đọc lại cột số dư theo quy ước số của tệp rồi kiểm tra kết quả.",
    distractor:
      "Đổi tất cả các cột sang kiểu số và xóa các dòng có giá trị trở thành NA.",
    evidence:
      "Đối chiếu số dòng và tổng các số dư với nguồn. Kiểm tra mã 0012 vẫn có đủ bốn chữ số.",
    resolution:
      "Đọc lại tệp với kiểu dữ liệu phù hợp, rồi dùng mã gốc và tổng các số dư đã biết để đối chiếu.",
  },
  probability: {
    title: "Xác suất tích lũy và phân vị",
    definition:
      "Xác suất tích lũy cho biết khả năng một giá trị không vượt ngưỡng. Phân vị là ngưỡng ứng với một xác suất tích lũy đã cho.",
    mechanism:
      "Với phân phối chuẩn, dnorm() tính mật độ, pnorm() tính xác suất tích lũy, qnorm() tìm phân vị và rnorm() sinh số ngẫu nhiên.",
    boundary:
      "Với phân phối liên tục, mật độ tại một điểm không phải xác suất tại điểm đó. Dữ liệu thực tế có thể có nhiều giá trị cực đoan hơn mô hình chuẩn.",
    transfer:
      "Riverbank cần tìm ngưỡng tăng trưởng tiền gửi mà theo mô hình chuẩn, xác suất không vượt ngưỡng là 5%.",
    decision:
      "Dùng qnorm() với xác suất 0,05 cùng trung bình và độ lệch chuẩn của mô hình.",
    distractor:
      "Dùng dnorm(0.05) rồi lấy mật độ thu được làm ngưỡng tăng trưởng.",
    evidence:
      "Đưa ngưỡng chưa làm tròn vào pnorm() với cùng tham số. Kết quả phải bằng 0,05.",
    resolution:
      "Dùng qnorm() để tìm ngưỡng, rồi dùng pnorm() xác nhận xác suất tích lũy theo cùng mô hình.",
  },
  "first-plots": {
    title: "Biểu đồ theo ngày và giá trị thiếu",
    definition:
      "Bảng số liệu, thống kê tóm tắt và biểu đồ giúp phát hiện vấn đề trước khi phân tích sâu hơn.",
    mechanism:
      "Dùng summary() để xem các thống kê tóm tắt và is.na() để tìm giá trị thiếu. Ghi đơn vị và nêu rõ mỗi điểm trên biểu đồ đại diện cho điều gì.",
    boundary:
      "Bỏ qua NA mà không báo số ngày có dữ liệu có thể làm người đọc hiểu sai mức bình quân. Sắp sai thứ tự ngày cũng có thể tạo ra xu hướng giả.",
    transfer:
      "Bảng tiền gửi có số liệu thứ Hai và thứ Tư, nhưng chưa có số liệu thứ Ba. Bạn cần vẽ biểu đồ cho cả ba ngày.",
    decision: "Sắp dữ liệu theo ngày và để trống thứ Ba trên biểu đồ.",
    distractor: "Tự điền 0 cho thứ Ba rồi nối đường qua cả ba điểm.",
    evidence:
      "Kiểm tra số ngày có số liệu. Ghi ngày trên trục ngang và tiền gửi theo nghìn đồng trên trục dọc.",
    resolution:
      "Sắp ngày cùng số tiền, giữ NA cho thứ Ba và ghi rõ thống kê tóm tắt chỉ dựa trên hai ngày có dữ liệu.",
  },
} as const;
