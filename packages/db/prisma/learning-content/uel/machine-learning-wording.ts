const replacements = [
  [
    "Trên lứa mô phỏng sau, so tỷ lệ phân đúng và Brier. Lặp khi tỷ lệ nền đổi, giải thích vì sao xếp hạng và lỗi xác suất khác.",
    "Trên nhóm hồ sơ mô phỏng phát sinh sau, hãy so tỷ lệ phân loại đúng và điểm Brier. Thử lại khi tỷ lệ trả chậm thay đổi. Giải thích vì sao hai thước đo có thể xếp mô hình theo thứ tự khác nhau.",
  ],
  [
    "So chuẩn tiên nghiệm lớp và mô hình khớp",
    "So sánh mô hình chuẩn theo tỷ lệ lớp với mô hình đã huấn luyện",
  ],
  [
    "Khái quát hóa là hiệu quả trên ca phù hợp chưa gặp. Phương pháp dựa mô hình khớp tham số; dựa thể hiện dùng ví dụ lưu trực tiếp khi dự báo.",
    "Khả năng khái quát hóa cho biết mô hình hoạt động ra sao trên dữ liệu mới cùng bài toán. Hồi quy ước lượng tham số khi huấn luyện; phương pháp láng giềng giữ lại các ví dụ để so sánh lúc dự báo.",
  ],
  [
    "Độ hỗn tạp Gini bằng một trừ tổng bình phương tỷ trọng lớp. Chia giảm hỗn tạp nếu trung bình có trọng số nút con thấp hơn nút cha.",
    "Chỉ số Gini bằng 1 trừ tổng bình phương tỷ lệ của từng lớp. Một điểm chia giúp tách nhãn rõ hơn nếu Gini trung bình có trọng số của các nút con thấp hơn Gini của nút cha.",
  ],
  [
    "Dự báo ngoài túi OOB của dòng dùng các cây có mẫu bootstrap không chứa dòng đó. Đây là ước lượng lỗi nội bộ.",
    "Dự báo ngoài mẫu bootstrap (OOB) của một hồ sơ chỉ dùng các cây không học từ hồ sơ đó. Sai số OOB là một ước lượng nội bộ, không thay thế kiểm tra trên nhóm hồ sơ mới.",
  ],
  [
    "Dòng có thể ngoài túi cho cây còn dòng khác cùng khách giúp khớp cây đó. Không kiểm được khách mới.",
    "Một dòng có thể nằm ngoài mẫu của cây, nhưng cây vẫn có thể đã học từ dòng khác của cùng khách hàng. Khi đó, kết quả OOB không cho biết mô hình làm việc ra sao với khách hàng hoàn toàn mới.",
  ],
  [
    "Rừng vẫn có thể khớp dữ liệu rò hoặc mẫu không đại diện.",
    "Rừng vẫn có thể học từ thông tin bị rò rỉ hoặc từ một mẫu không đại diện.",
  ],
  ["Độ hỗn tạp Gini", "Mức độ lẫn nhãn theo chỉ số Gini"],
  ["độ hỗn tạp", "mức độ lẫn nhãn"],
  ["ngoài túi", "ngoài mẫu bootstrap"],
  ["tập giữ lại", "tập kiểm tra"],
  ["hạ gradient", "hạ dốc (gradient descent)"],
  ["Hạ gradient", "Hạ dốc (gradient descent)"],
] as const;

export function naturalMachineLearningVietnamese(text: string | null) {
  if (!text) return text;
  return text
    .split(/(\x60{3,}[^\n]*\n[\s\S]*?^\x60{3,}[^\n]*)/gm)
    .map((part, index) =>
      index % 2
        ? part
        : replacements.reduce(
            (body, [from, to]) => body.replaceAll(from, () => to),
            part,
          ),
    )
    .join("");
}
