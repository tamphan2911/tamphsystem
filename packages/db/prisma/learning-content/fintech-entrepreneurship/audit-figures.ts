import { p, panel, value, type ReadingFigure } from "../lesson-figures/model";

const target = (id: string) => ({ id: `fintech-entrepreneurship-${id}` });

export const fintechAuditFigures = {
  "fintech-audit-cash-floor": {
    kind: "plots", inline: true, target: target("economics-build-a-dated-cash-plan"),
    title: p("The first breach matters, even when cash recovers", "Cần phát hiện lần xuống dưới ngưỡng đầu tiên, dù tiền sau đó phục hồi"),
    caption: p("Month-end cash falls to VND 2m, or VND 1m below the reserve line, then recovers to VND 4m after collection. Points are reporting-date observations, not daily balances.", "Tiền cuối tháng 1 còn 2 triệu đồng, thấp hơn mức dự phòng 1 triệu. Sau khi thu tiền, số dư cuối tháng 2 lên 4 triệu. Các điểm thể hiện số dư tại ngày báo cáo, không phải số dư từng ngày."),
    panels: [panel([p("Reporting date", "Thời điểm báo cáo"), p("Cash (VND million)", "Tiền (triệu đồng)")], {
      lines: [{ points: [[0, 3], [2, 3]], tone: 1, dashed: true }],
      points: [{ at: [0, 18], tone: 0 }, { at: [1, 2], tone: 0 }, { at: [2, 4], tone: 0 }],
    }, { xDomain: [-0.15, 2.15], yDomain: [0, 20], xTicks: [[0, p("Start", "Đầu kỳ")], [1, p("Month 1", "Tháng 1")], [2, p("Month 2", "Tháng 2")]], yTicks: [0, 3, 10, 18].map((n) => [n, value(String(n))] as const) }, undefined, "scatter")],
  },
  "fintech-audit-equity-table": {
    kind: "matrix", inline: true, target: target("funding-price-a-new-equity-round"),
    title: p("Ownership before and after a primary issue", "Tỷ lệ sở hữu trước và sau khi phát hành thêm"),
    caption: p("Founders retain 80% together; each old stake is multiplied by 0.8. This compares ownership, not voting agreements or exit payouts.", "Hai nhà sáng lập còn tổng cộng 80%; tỷ lệ cũ của mỗi người được nhân với 0,8. Bảng so sánh tỷ lệ sở hữu, không thể hiện thỏa thuận biểu quyết hoặc quyền nhận tiền khi thoái vốn."),
    corner: p("Holder", "Người nắm giữ"), columns: [p("Before", "Trước"), p("After", "Sau"), p("Change (pp)", "Chênh lệch (điểm %)" )],
    rows: [
      { label: p("Founder A", "Nhà sáng lập A"), cells: [value("60%"), value("48%"), value("−12")] },
      { label: p("Founder B", "Nhà sáng lập B"), cells: [value("40%"), value("32%"), value("−8")] },
      { label: p("New investor", "Nhà đầu tư mới"), cells: [value("0%"), value("20%"), value("+20")] },
      { label: p("Total", "Tổng"), cells: [value("100%"), value("100%"), value("0")], tone: "result" },
    ], highlightColumn: 1,
  },
  "fintech-audit-transition": {
    kind: "matrix", inline: true, target: target("risk-measure-loan-status-movement-with-a-fixed-starting-group"),
    title: p("Follow the original five late loans", "Theo dõi năm khoản vay chậm ngay từ đầu"),
    caption: p("Use the row total of five as the denominator. Only the two verified current accounts count as cures; the unresolved observation is still part of the cohort.", "Dùng tổng hàng là năm làm mẫu số. Chỉ hai khoản đã xác minh hết chậm được tính là thoát quá hạn; khoản chưa rõ vẫn thuộc nhóm ban đầu."),
    corner: p("Day 30 state", "Trạng thái ngày 30"), columns: [p("Current on day 60", "Hết chậm ngày 60"), p("Still late", "Vẫn chậm"), p("Unknown", "Chưa rõ"), p("Total", "Tổng")],
    rows: [{ label: p("Late", "Chậm"), cells: [value("2"), value("2"), value("1"), value("5")] }], highlightColumn: 3,
  },
} as const satisfies Record<string, ReadingFigure>;
