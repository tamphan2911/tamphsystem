const terms = [
  ["chỉ số giảm phát GDP", "chỉ số điều chỉnh GDP"],
  ["Chỉ số giảm phát GDP", "Chỉ số điều chỉnh GDP"],
  ["giảm phát GDP", "chỉ số điều chỉnh GDP"],
  ["chi mua tự định", "chi mua không phụ thuộc vào thu nhập"],
  ["Chi mua tự định", "Chi mua không phụ thuộc vào thu nhập"],
  ["chi tiêu tự định", "chi tiêu không phụ thuộc vào thu nhập"],
  ["Chi tiêu tự định", "Chi tiêu không phụ thuộc vào thu nhập"],
  ["sản lượng thực được cầu", "lượng sản phẩm người mua muốn mua"],
  [
    "sản lượng được cung ứng ứng với",
    "lượng sản phẩm doanh nghiệp muốn cung ứng ở",
  ],
  [
    "tỷ lệ dân số trong độ tuổi xét",
    "tỷ lệ dân số trong độ tuổi lao động được khảo sát",
  ],
  ["Chênh lệch suy thoái", "Khoảng thiếu hụt sản lượng"],
  ["giao điểm Keynes", "đồ thị giao điểm Keynes"],
  ["tăng cung thực", "tăng cung tiền thực"],
  ["Tăng cung thực", "Tăng cung tiền thực"],
  ["khớp cả hai mẫu", "giải thích được cả hai diễn biến"],
  [
    "Thiếu chúng, nhiều dịch chuyển",
    "Nếu thiếu các dữ liệu này, nhiều dịch chuyển",
  ],
  ["chênh lệch có dấu", "khoảng cách, ghi dấu dương hoặc âm"],
  [
    "Chênh lệch sản lượng có dấu (% tiềm năng)",
    "Khoảng cách sản lượng tính theo phần trăm sản lượng tiềm năng (ghi dấu dương hoặc âm)",
  ],
  ["Giá trị tiền cơ sở", "Lượng tiền cơ sở"],
  ["giảm cùng lượng", "giảm cùng một mức"],
  [
    "thu nhập sơ cấp ròng từ nước ngoài",
    "thu nhập sơ cấp nhận từ nước ngoài sau khi trừ khoản chi trả ra nước ngoài",
  ],
] as const;

export function macroVietnamese(text: string) {
  return text
    .split(/(\[[^\]]*\]\([^)]+\)|^`{3}[\s\S]*?^`{3}|^::.*$)/gm)
    .map((part, i) =>
      i % 2
        ? part
        : terms.reduce((body, [old, next]) => body.replaceAll(old, next), part),
    )
    .join("");
}
