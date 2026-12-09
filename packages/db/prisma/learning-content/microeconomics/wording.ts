const revisions = [
  ["Tư duy ở biên", "Cân nhắc lợi ích và chi phí của phần tăng thêm"],
  ["Đọc đánh đổi từ một biểu sản xuất", "Đọc mức đánh đổi từ bảng sản lượng"],
  ["doanh thu tổng", "tổng doanh thu"],
  ["Doanh thu tổng", "Tổng doanh thu"],
  ["doanh thu biên", "doanh thu cận biên"],
  ["Doanh thu biên", "Doanh thu cận biên"],
  ["chi phí biên", "chi phí cận biên"],
  ["Chi phí biên", "Chi phí cận biên"],
  ["thỏa dụng biên", "thỏa dụng cận biên"],
  ["Thỏa dụng biên", "Thỏa dụng cận biên"],
  ["sản phẩm biên", "sản phẩm cận biên"],
  ["Sản phẩm biên", "Sản phẩm cận biên"],
  ["doanh thu sản phẩm cận biên", "doanh thu tăng thêm từ một đơn vị đầu vào"],
  ["trên mỗi đồng", "trên mỗi đơn vị tiền chi ra"],
  ["hàng thay thế gần", "sản phẩm có thể thay thế dễ dàng"],
  ["tập khả thi", "tập hợp các phương án có thể chọn"],
  ["Tập khả thi", "Tập hợp các phương án có thể chọn"],
  ["giỏ khả thi", "giỏ hàng mua được"],
  [
    "nghiệm nội biên trơn",
    "điểm tiếp xúc nằm trong miền có lượng dương của cả hai hàng",
  ],
  ["lượng vận hành ứng viên", "mức sản lượng cần đem ra so sánh"],
  ["tại lượng đã chọn", "tại sản lượng đã chọn"],
  ["lượng hiệu quả", "sản lượng đạt hiệu quả"],
  ["trần giá có ràng buộc", "giá trần thấp hơn giá cân bằng"],
  [
    "cú sốc lao động và sàn lương ràng buộc",
    "thay đổi trên thị trường lao động và mức lương tối thiểu có tác động",
  ],
  ["bao nhiêu đơn vị tiền", "bao nhiêu tiền"],
  ["Giữ giá cố định, thu nhập tăng", "Khi giá không đổi, thu nhập tăng"],
  ["Hãy kiểm tra tính khả thi", "Hãy kiểm tra phương án nào thực hiện được"],
  ["Đọc trên cầu", "Đọc trên đường cầu"],
  ["đọc giá trên cầu", "đọc giá trên đường cầu"],
  ["đọc P trên cầu", "thay sản lượng vào đường cầu để tìm P"],
  ["tại lượng", "tại sản lượng"],
  ["Chỉ một tỷ lệ phần trăm lớn", "Chỉ một tỷ lệ phần trăm cao"],
] as const;

export function microVietnamese(text: string) {
  return text
    .split(/(\[[^\]]*\]\([^)]+\))/g)
    .map((part, i) =>
      i % 2
        ? part
        : revisions.reduce(
            (body, [before, after]) => body.replaceAll(before, after),
            part,
          ),
    )
    .join("");
}
