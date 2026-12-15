import { node, p, panel, value, type ReadingFigure } from "./lesson-figures/model";
import { legacyScienceIds } from "./data-science-audit-readings";

const visit = p("Visit log", "Nhật ký truy cập");
const active = p("Active users", "Người dùng hoạt động");
export const scienceAuditFigures = {
  "masterclass-profile-pipeline": {
    kind: "flow", inline: true, target: { id: legacyScienceIds.welcome },
    title: p("Profile before computing a statistic", "Khảo sát trước khi tính chỉ tiêu"),
    caption: p("Keep the input evidence and the rules so another analyst can repeat the profile.", "Giữ lại đầu vào và quy tắc để người khác có thể khảo sát lại."),
    steps: [
      node(p("Identify", "Xác định"), p("Name the row unit and check its key.", "Nêu đơn vị của một dòng và kiểm tra khóa.")),
      node(p("Validate", "Kiểm tra"), p("Separate observed zero, missing values and invalid tokens.", "Phân biệt số 0 đã đo, giá trị thiếu và chuỗi sai định dạng.")),
      node(p("Summarize", "Tổng hợp"), p("Report row count, usable count and the statistic.", "Ghi số dòng, số quan sát dùng được và chỉ tiêu.")),
    ],
  },
  "masterclass-numpy-axes": {
    kind: "matrix", inline: true, target: { id: "python-data-science-numpy-guided-trace" },
    title: p("Reducing axis 0 leaves one total per day", "Tổng hợp theo trục 0 cho một tổng mỗi ngày"),
    caption: p("This (2, 3) array holds two branches and three dates. Summing across the branch axis keeps all three date labels.", "Mảng (2, 3) gồm hai chi nhánh và ba ngày. Cộng theo trục chi nhánh vẫn giữ cả ba nhãn ngày."),
    corner: p("Branch / day", "Chi nhánh / ngày"),
    columns: [p("Mon", "Thứ Hai"), p("Tue", "Thứ Ba"), p("Wed", "Thứ Tư")],
    rows: [{ label: p("Branch A", "Nhánh A"), cells: [value("4"), value("1"), value("2")] }, { label: p("Branch B", "Nhánh B"), cells: [value("3"), value("6"), value("5")] }, { label: value("axis=0"), cells: [value("7"), value("7"), value("7")], tone: "result" }],
  },
  "masterclass-pandas-join": {
    kind: "matrix", inline: true, target: { id: "python-data-science-pandas-guided-trace" },
    title: p("A non-unique lookup multiplies a source amount", "Khóa tra cứu bị lặp làm nhân giá trị nguồn"),
    caption: p("One transaction matches two lookup rows. The matched amounts sum to 20 despite the original amount being 10. Check the right-side key before trusting the aggregate.", "Một giao dịch khớp hai dòng tra cứu. Tổng sau ghép là 20 dù số tiền gốc là 10. Kiểm tra khóa phía phải trước khi tin kết quả tổng hợp."),
    corner: p("Matched row", "Dòng khớp"), columns: [p("Source order", "Đơn nguồn"), p("Lookup match", "Dòng tra cứu"), p("Amount", "Số tiền")],
    rows: [{ label: value("1"), cells: [value("A01"), value("R1"), value("10")] }, { label: value("2"), cells: [value("A01"), value("R2"), value("10")] }, { label: p("Total after join", "Tổng sau ghép"), cells: [value("—"), value("—"), value("20")], tone: "result" }],
  },
  "masterclass-audit-denominator": {
    kind: "plots", inline: true, target: { id: "python-data-science-audit-guided-trace" },
    title: p("A rate can rise while the numerator stays flat", "Tỷ lệ có thể tăng dù tử số không đổi"),
    caption: p("Synthetic data. There are 20 successes in each period. The eligible population falls from 100 to 80, moving the rate from 20% to 25%. The two points alone do not identify a cause.", "Dữ liệu giả định: mỗi kỳ có 20 lượt thành công. Số đủ điều kiện giảm từ 100 xuống 80 nên tỷ lệ tăng từ 20% lên 25%. Hai điểm này không cho biết nguyên nhân."),
    panels: [panel([p("Period", "Kỳ"), p("Success rate (%)", "Tỷ lệ thành công (%)")], { lines: [{ points: [[0, 20], [1, 25]], tone: 0 }], points: [{ at: [0, 20], tone: 0 }, { at: [1, 25], tone: 0 }] }, { xTicks: [[0, p("First", "Đầu")], [1, p("Second", "Sau")]], yDomain: [0, 30] }, undefined, "time-series")],
  },
  "masterclass-event-unit": {
    kind: "branches", inline: true, target: { id: "ef0fe0a2-7b2b-4026-b128-89552f55350a-study-studios-v1-ds-event-grain-reading" },
    title: p("The same source can answer questions at two levels", "Một nguồn có thể trả lời câu hỏi ở hai cấp"),
    caption: p("Do not use a count of visits under a numerator that counts users.", "Không lấy số lượt truy cập làm mẫu số khi tử số đếm người dùng."),
    source: node(visit, p("Each row is one event.", "Mỗi dòng là một lượt.")),
    branches: [node(active, p("Deduplicate eligible IDs before reporting a user rate.", "Loại mã đủ điều kiện bị lặp trước khi tính tỷ lệ theo người.")), node(p("Visit activity", "Hoạt động theo lượt"), p("Keep events when reporting total visits.", "Giữ từng sự kiện khi báo tổng lượt."))],
  },
} satisfies Record<string, ReadingFigure>;
