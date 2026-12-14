import { independentPractice } from "../reading-structure";
import { p } from "../textbook-path/model";
import { dataVisualizationId, visualBook } from "./model";
import { panel, value, type ReadingFigure } from "../lesson-figures/model";

const name = "readability-textbook-evidence-and-handoff-v1";
const handoff = visualBook.url + "telling-a-story.html";
const points = [
  [1, 72],
  [2, 76],
  [3, 82],
] as const;

export const visualizationDepth = {
  [name]: {
    after: p(
      "## Turn a visible pattern into a checkable claim\n\nA decision-focused chart needs a claim, evidence and a boundary. The claim states the outcome, the population and the time window. Evidence includes the measure's units, what counts in its denominator, and whether a comparison uses the same definitions. The boundary says what the evidence cannot establish. In a handoff, all three should survive even when someone receives the exported figure without your slide or notebook. [Source](" +
        handoff +
        ") · Wilke, Chapter 29.\n\n::reading-figure viz-handoff-matched-rate\n\nThe figure uses a synthetic example of on-time invoice payments. The month-1 rate is 72/100 = 72%; month 3 is 82/100 = 82%. The change is 10 percentage points, not a 10% relative increase. A suitable title is “Recorded on-time payment rate rose from 72% to 82% between months 1 and 3.” It does not claim that a new payment process caused the rise. Mark the population and excluded rows in the caption. Attach the monthly aggregate and keep the code and version used to make the figure.",
      "## Từ xu hướng nhìn thấy đến nhận định có thể kiểm tra\n\nMột biểu đồ dùng để ra quyết định cần nêu nhận định, bằng chứng và giới hạn. Nhận định chỉ rõ kết quả đang nói đến, nhóm được đo và khoảng thời gian. Bằng chứng gồm đơn vị, cách lập mẫu số và việc hai kỳ có dùng cùng định nghĩa hay không. Giới hạn nói điều mà dữ liệu chưa chứng minh. Khi bàn giao, cả ba thông tin phải còn rõ ngay cả khi người nhận chỉ có tệp hình, không có bản trình chiếu hay notebook. [Source](" +
        handoff +
        ") · Wilke, chương 29.\n\n::reading-figure viz-handoff-matched-rate\n\nHình dùng số liệu giả lập về thanh toán hóa đơn đúng hạn. Tháng 1 có 72/100 = 72%; tháng 3 có 82/100 = 82%. Tỷ lệ tăng 10 điểm phần trăm, không phải tăng tương đối 10%. Có thể đặt tiêu đề “Tỷ lệ hóa đơn được ghi nhận thanh toán đúng hạn tăng từ 72% lên 82% trong ba tháng”. Đừng nói quy trình thanh toán mới làm tỷ lệ tăng nếu chưa có thiết kế để kiểm tra tác động. Ghi nhóm được đo và các dòng bị loại trong chú thích; kèm bảng tổng hợp tháng, mã nguồn và phiên bản tạo hình.",
    ),
    practice: [
      p(
        "A reviewer finds 20 additional invoices with unknown payment status in month 3. Write a caption that keeps the observed-case rate and its denominator clear. If all 20 were late, what would the rate across all 120 invoices be? Explain which claim the chart can still support.",
        "Người rà soát phát hiện tháng 3 còn 20 hóa đơn chưa biết trạng thái thanh toán. Viết chú thích làm rõ tỷ lệ và mẫu số trên các hóa đơn có trạng thái. Nếu cả 20 đều trả muộn, tỷ lệ trên đủ 120 hóa đơn là bao nhiêu? Biểu đồ vẫn hỗ trợ được nhận định nào?",
      ),
      p(
        "Caption: “Month 3: 82 of 100 invoices with known status were paid on time; 20 additional invoices have unknown status and are excluded.” If all 20 were late, the all-invoice rate would be 82/120, about 68.3%. The chart still describes the observed cases, but it no longer warrants an all-invoice improvement claim without checking the missing outcomes.",
        "Chú thích: “Tháng 3: 82 trong 100 hóa đơn biết trạng thái được trả đúng hạn; 20 hóa đơn chưa biết trạng thái không nằm trong mẫu số”. Nếu cả 20 trả muộn, tỷ lệ là 82/120, khoảng 68,3%. Hình vẫn mô tả được các hóa đơn đã biết trạng thái, nhưng chưa thể nói tỷ lệ của toàn bộ hóa đơn tăng nếu chưa kiểm tra phần thiếu.",
      ),
    ] satisfies Parameters<typeof independentPractice>[0],
  },
};

export const handoffFigures = {
  "viz-handoff-matched-rate": {
    kind: "plots",
    inline: true,
    target: { id: dataVisualizationId + "-" + name },
    title: p(
      "Observed on-time invoice payments",
      "Hóa đơn ghi nhận được thanh toán đúng hạn",
    ),
    caption: p(
      "Synthetic data. There are 100 invoices with a recorded outcome each month. The rate is descriptive; no causal comparison was made.",
      "Số liệu giả lập. Mỗi tháng có 100 hóa đơn biết kết quả. Tỷ lệ dùng để mô tả, không dùng để kết luận nhân quả.",
    ),
    panels: [
      panel(
        [
          p("Month", "Tháng"),
          p("On-time payment (%)", "Thanh toán đúng hạn (%)"),
        ],
        {
          lines: [{ points, tone: 0 }],
          points: points.map((at) => ({ at, tone: 0 })),
        },
        {
          xDomain: [0.8, 3.2],
          yDomain: [0, 100],
          xTicks: [1, 2, 3].map((x) => [x, value(String(x))]),
          yTicks: [0, 25, 50, 75, 100].map((y) => [y, value(String(y))]),
        },
        undefined,
        "time-series",
      ),
    ],
  },
} satisfies Record<string, ReadingFigure>;
