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
  "markets-market-boundary": "micro-market",
  "markets-price-elasticity": "micro-elasticity",
  "consumer-concept-workshop": "micro-consumer",
  "production-technology": "micro-production",
  "costs-short-run-cost": "micro-costs",
  "competition-concept-workshop": "micro-competition",
  "monopoly-optimal-price": "micro-monopoly",
  "imperfect-concept-workshop": "micro-oligopoly",
  "factors-derived-labor": "micro-labor",
  "review-external-cost": "micro-externalities",
};

export const legacyMicroReadingFocus: Readonly<
  Partial<Record<MicroFile, readonly [string, string]>>
> = {
  "micro-market": [
    "In §3.1, find the price where the quantities buyers want and sellers offer are equal.",
    "Trong §3.1, tìm mức giá tại đó lượng người mua muốn mua bằng lượng người bán muốn bán.",
  ],
  "micro-consumer": [
    "In Appendix B, find the best affordable bundle. Compare the tangent case with a boundary choice.",
    "Trong phụ lục B, tìm giỏ hàng tốt nhất có thể mua. Đối chiếu trường hợp tiếp xúc với trường hợp chỉ mua một loại hàng.",
  ],
  "micro-production": [
    "Use the production schedule in §7.2 to distinguish output per worker from output added by the next worker.",
    "Dùng bảng sản lượng ở §7.2 để phân biệt năng suất bình quân với sản lượng tăng thêm khi tuyển người tiếp theo.",
  ],
};

// Earlier provisioning compares persisted lesson bodies against these placements.
export const legacyMicroResources: typeof microResources = {
  ...microResources,
  "markets-market-boundary": undefined,
  "markets-equilibrium": "micro-market",
  "consumer-concept-workshop": undefined,
  "consumer-optimal-bundle": "micro-consumer",
  "production-technology": undefined,
  "production-productivity": "micro-production",
  "competition-concept-workshop": undefined,
  "competition-shutdown": "micro-competition",
  "imperfect-concept-workshop": undefined,
  "imperfect-game": "micro-oligopoly",
};

export const microReadingFocus: Readonly<
  Record<MicroFile, readonly [string, string]>
> = {
  "micro-choices": [
    "Read §2.2 on the frontier; use its slope to explain the opportunity cost of raising one output.",
    "Đọc §2.2 về đường giới hạn sản xuất; dùng độ dốc để giải thích chi phí cơ hội của việc tăng một loại sản lượng.",
  ],
  "micro-market": [
    "In §3.1, compare the demand schedule with its curve and identify a single quantity demanded. Use the start of §3.2 to distinguish an own-price movement from a shift.",
    "Ở mục 3.1, đối chiếu bảng cầu với đường cầu rồi chỉ ra lượng cầu tại một mức giá. Đọc đầu mục 3.2 để phân biệt di chuyển do giá của chính hàng hóa thay đổi với dịch chuyển cả đường cầu.",
  ],
  "micro-elasticity": [
    "Use the midpoint example in §5.1 to check both denominators.",
    "Đối chiếu hai mẫu số với ví dụ tính theo trung điểm ở §5.1.",
  ],
  "micro-consumer": [
    "In Appendix B, read the discussion of income and substitution effects. Find which comparison holds satisfaction fixed and which captures the change in purchasing power.",
    "Trong Phụ lục B, đọc phần hiệu ứng thu nhập và hiệu ứng thay thế. Tìm phép so giữ nguyên mức thỏa dụng và phép so cho thấy sức mua thay đổi.",
  ],
  "micro-production": [
    "Compare §7.2 with §7.4. In the short-run table, identify the input held fixed. In the long-run example, find which decision becomes possible when that input can change.",
    "Đối chiếu mục 7.2 với mục 7.4. Trong bảng ngắn hạn, chỉ ra đầu vào được giữ cố định. Trong ví dụ dài hạn, xem doanh nghiệp có thêm lựa chọn nào khi có thể thay đổi đầu vào đó.",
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
