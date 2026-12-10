import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, outputFence, pythonFence } from "./contract";

export const reportDecisionTableCode = `from fractions import Fraction

# hub, dispatched, confirmed on time, confirmed late
rows = [("PORT", 20, 7, 1), ("HILL", 12, 6, 5), ("LAKE", 8, 0, 0)]

def evidence_table(data):
    for hub, total, timely, late in sorted(data):
        measured = timely + late
        if not 0 <= measured <= total or min(timely, late) < 0:
            raise ValueError("inconsistent counts")
        coverage = str(Fraction(measured, total)) if total else "NA"
        observed = str(Fraction(timely, measured)) if measured else "NA"
        yield hub, f"{measured}/{total}", coverage, f"{timely}/{measured}", observed, str(total - measured)

print("hub | measured/dispatches | coverage | on-time/measured | observed | unresolved")
for line in evidence_table(rows):
    print(" | ".join(line))`;

export const reportDecisionTableOutput = `hub | measured/dispatches | coverage | on-time/measured | observed | unresolved
HILL | 11/12 | 11/12 | 6/11 | 6/11 | 1
LAKE | 0/8 | 0 | 0/0 | NA | 8
PORT | 8/20 | 2/5 | 7/8 | 7/8 | 12`;

export const readingReportDecisionTable = note(
  "build-a-decision-table-with-visible-denominators",
  b(
    "Build a decision table that shows who was measured",
    "Lập bảng ra quyết định có ghi rõ đơn nào được tính",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A high on-time rate with low coverage is not a good reason to rank a hub above one with more complete evidence. Show the number of measured dispatches beside the rate among them. For a small number of hubs, a labeled table often communicates both numbers more clearly than a chart that sorts hubs from best to worst.",
          "Tỷ lệ đúng hẹn cao nhưng ít đơn có số đo không đủ để xếp điểm đó cao hơn nơi có bằng chứng đầy đủ hơn. Hãy ghi số đơn có số đo ngay cạnh tỷ lệ tính trong nhóm đó. Khi chỉ có vài điểm, một bảng ghi nhãn rõ thường dễ đọc hơn biểu đồ xếp từ tốt đến xấu.",
        )[lang],
        method: b(
          "The embedded counts come from one closed dispatch shift. A measured shipment has a verified on-time or late outcome; all others are unresolved. Compute coverage against the dispatch roster and compute observed on-time against measured shipments. Keep the unreduced count pairs so a reader can distinguish 8/20 from 2/5 even though the two fractions agree. NA is a display state, not a number.",
          "Các số đếm trong mã thuộc một ca điều phối đã chốt. Đơn có số đo đã được xác nhận đúng hẹn hoặc trễ; những đơn khác còn chưa rõ. Tính mức độ có số đo trên danh sách điều phối, còn tỷ lệ đúng hẹn quan sát được tính trên nhóm có số đo. Giữ cả cặp số đếm chưa rút gọn để người đọc biết 8/20 là tám trên hai mươi, dù bằng 2/5. NA chỉ trạng thái không tính được tỷ lệ, không phải số.",
        )[lang],
        worked: [
          pythonFence(reportDecisionTableCode),
          outputFence(reportDecisionTableOutput),
          b(
            "PORT's 7/8 comes from only eight of twenty dispatches. At LAKE the coverage is exactly zero but the on-time fraction cannot be computed. HILL has confirmed late evidence for five shipments, one unresolved, and no basis here to attribute any delays to a specific cause. The table describes the shift; it is not a forecast.",
            "Tỷ lệ 7/8 ở PORT chỉ dựa vào tám trong hai mươi đơn. LAKE có mức độ có số đo đúng bằng 0, nhưng không tính được tỷ lệ đúng hẹn. HILL có bằng chứng năm đơn trễ và một đơn chưa rõ, chưa đủ căn cứ quy chậm trễ cho một nguyên nhân cụ thể. Bảng mô tả ca này, không phải dự báo.",
          )[lang],
        ].join("\n\n"),
        variationHeading: b(
          "Separate zero successes from no usable evidence",
          "Tách không có đơn đúng hẹn khỏi không có số đo",
        ),
        variation: b(
          "Confirm two LAKE shipments late without changing the roster. The observed on-time rate becomes a measured zero (0/2); the other six are still unresolved. If an entire hub has no dispatches, both of its rates are undefined; do not turn a zero denominator into a performance result.",
          "Xác nhận hai đơn ở LAKE giao trễ, giữ nguyên danh sách. Tỷ lệ đúng hẹn quan sát được lúc này là 0 trên hai đơn có số đo; sáu đơn khác vẫn chưa rõ. Nếu một điểm không điều phối đơn nào, cả hai tỷ lệ đều không xác định; đừng biến mẫu số bằng 0 thành kết quả hiệu suất.",
        )[lang],
        practice: [
          b(
            'Change LAKE to ("LAKE", 8, 0, 2), then add ("EMPTY", 0, 0, 0). Run it and write a caption that distinguishes the two rows.',
            'Đổi LAKE thành ("LAKE", 8, 0, 2), rồi thêm ("EMPTY", 0, 0, 0). Chạy mã và viết chú thích phân biệt hai dòng.',
          ),
          b(
            "LAKE has 2/8 measured and 0/2 on time. EMPTY has no dispatches, so neither its coverage nor its on-time rate is defined.",
            "LAKE có 2/8 đơn có số đo và 0/2 đơn đúng hẹn. EMPTY không có đơn nào nên không xác định được cả mức độ có số đo lẫn tỷ lệ đúng hẹn.",
          ),
        ],
      },
      lang,
    ),
  ),
  b(
    "Which label makes PORT's 7/8 interpretable?",
    "Nhãn nào giúp đọc đúng tỷ lệ 7/8 ở PORT?",
  ),
  [
    b(
      "On time among measured: 7/8; measured dispatches: 8/20.",
      "Đúng hẹn trong nhóm có số đo: 7/8; có số đo: 8/20 đơn.",
    ),
    b(
      "Fleet-wide service: 87.5%; the rest can be ignored.",
      "Toàn bộ đơn đúng hẹn 87,5%; có thể bỏ qua phần còn lại.",
    ),
    b(
      "Eight of twenty delivered on time.",
      "Tám trong hai mươi đơn giao đúng hẹn.",
    ),
  ],
  { correct: 0, minutes: 34 },
);
