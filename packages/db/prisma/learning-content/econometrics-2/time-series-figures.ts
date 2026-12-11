import { p, value, type ReadingFigure } from "../lesson-figures/model";
import { timeSeriesFigureId, timeSeriesKey } from "./time-series-data";

export const econometricsTimeSeriesFigures = {
  [timeSeriesFigureId]: {
    kind: "matrix",
    target: { id: `${timeSeriesKey}-textbook-forecast-evaluation-v1` },
    title: p("Move the forecast origin forward one period at a time", "Dời mốc dự báo từng kỳ một"),
    caption: p(
      "For an 81st-month forecast, train on outcomes through month 80 and carry in the signal released in month 80. You may use the 81st outcome only after it is observed to score that forecast and to build the next forecast. The final column is unavailable at the origin.",
      "Khi dự báo tháng 81, khớp trên kết quả đến hết tháng 80 và dùng tín hiệu đã công bố trong tháng 80. Chỉ dùng kết quả tháng 81 sau khi đã quan sát để chấm dự báo đó và xây dựng dự báo tiếp theo. Cột cuối chưa có tại thời điểm dự báo.",
    ),
    corner: p("Forecast origin", "Mốc dự báo"),
    columns: [p("History used", "Lịch sử dùng để khớp"), p("Target month", "Tháng dự báo"), p("Later months", "Các tháng sau")],
    rows: [80, 81, 82].map((origin) => ({
      label: value(String(origin)),
      cells: [value(`1–${origin}`), value(String(origin + 1)), p("Not used", "Không dùng")],
    })),
    highlightColumn: 1,
  },
} satisfies Record<string, ReadingFigure>;
