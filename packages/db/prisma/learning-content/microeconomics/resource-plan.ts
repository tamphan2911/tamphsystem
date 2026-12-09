export type MicroFile =
  | "micro-choices"
  | "micro-market"
  | "micro-elasticity"
  | "micro-consumer"
  | "micro-production"
  | "micro-costs"
  | "micro-competition"
  | "micro-monopoly"
  | "micro-oligopoly"
  | "micro-labor"
  | "micro-externalities";

export const microResources: Readonly<Partial<Record<string, MicroFile>>> = {
  "foundations-ppf": "micro-choices",
  "markets-equilibrium": "micro-market",
  "markets-price-elasticity": "micro-elasticity",
  "consumer-optimal-bundle": "micro-consumer",
  "production-productivity": "micro-production",
  "costs-short-run-cost": "micro-costs",
  "competition-shutdown": "micro-competition",
  "monopoly-optimal-price": "micro-monopoly",
  "imperfect-game": "micro-oligopoly",
  "factors-derived-labor": "micro-labor",
  "review-external-cost": "micro-externalities",
};

export const microReadingFocus: Readonly<
  Record<MicroFile, readonly [string, string]>
> = {
  "micro-choices": [
    "Read §2.2 on the frontier; use its slope to explain the opportunity cost of raising one output.",
    "Đọc §2.2 về đường giới hạn sản xuất; dùng độ dốc để giải thích chi phí cơ hội của việc tăng một loại sản lượng.",
  ],
  "micro-market": [
    "In §3.1, find the price where the quantities buyers want and sellers offer are equal.",
    "Trong §3.1, tìm mức giá tại đó lượng người mua muốn mua bằng lượng người bán muốn bán.",
  ],
  "micro-elasticity": [
    "Use the midpoint example in §5.1 to check both denominators.",
    "Đối chiếu hai mẫu số với ví dụ tính theo trung điểm ở §5.1.",
  ],
  "micro-consumer": [
    "In Appendix B, find the best affordable bundle. Compare the tangent case with a boundary choice.",
    "Trong phụ lục B, tìm giỏ hàng tốt nhất có thể mua. Đối chiếu trường hợp tiếp xúc với trường hợp chỉ mua một loại hàng.",
  ],
  "micro-production": [
    "Use the production schedule in §7.2 to distinguish output per worker from output added by the next worker.",
    "Dùng bảng sản lượng ở §7.2 để phân biệt năng suất bình quân với sản lượng tăng thêm khi tuyển người tiếp theo.",
  ],
  "micro-costs": [
    "In §7.3, compare the cost of the next unit with the average cost of all units.",
    "Ở §7.3, so chi phí làm thêm một đơn vị với chi phí bình quân của toàn bộ sản lượng.",
  ],
  "micro-competition": [
    "Go to the shutdown subsection of §8.2 and compare short-run losses with and without production.",
    "Mở mục tạm ngừng sản xuất trong §8.2, so mức lỗ ngắn hạn khi sản xuất với khi ngừng.",
  ],
  "micro-monopoly": [
    "In §9.2, locate the output on the marginal revenue curve and the corresponding price on demand.",
    "Ở §9.2, tìm sản lượng bằng đường doanh thu cận biên rồi đọc giá tương ứng trên đường cầu.",
  ],
  "micro-oligopoly": [
    "In §10.2, compare each player's payoffs while holding the other player's choice fixed.",
    "Ở §10.2, so kết quả của từng bên trong khi giữ nguyên lựa chọn của bên còn lại.",
  ],
  "micro-labor": [
    "In §14.1, trace how extra output and its value determine the most a firm would pay for another hour.",
    "Ở §14.1, xem sản lượng và giá trị tăng thêm quyết định mức doanh nghiệp sẵn sàng trả cho một giờ làm thêm thế nào.",
  ],
  "micro-externalities": [
    "In §12.1, compare private and social marginal cost in the presence of a cost to a third party.",
    "Ở §12.1, so chi phí cận biên của người bán với chi phí cận biên xã hội khi bên thứ ba phải chịu thêm chi phí.",
  ],
};
