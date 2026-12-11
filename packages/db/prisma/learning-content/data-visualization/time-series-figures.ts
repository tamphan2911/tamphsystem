import { p, panel, value, type ReadingFigure } from "../lesson-figures/model";
import {
  contiguousMarks,
  monthlyCounts,
  monthlyCountsId,
  monthlyRollingId,
  monthlyTrendsId,
  months,
  rebase,
  timeSeriesKey,
  trailingMean,
} from "./time-series-data";

const names = [p("Desk", "Tại quầy"), p("Online", "Trực tuyến")];
const xAxis = p("Reporting month, 2025", "Tháng báo cáo, năm 2025");
const count = p("Completed requests (count)", "Số yêu cầu đã xử lý xong");
const index = p("Index (January = 100)", "Chỉ số (tháng 1 = 100)");
const xTicks = months.map(
  (month, i) => [i + 1, value(month.slice(-2))] as const,
);
const baseAxes = { xDomain: [0.7, 9.3] as const, xTicks };
const counts = Object.values(monthlyCounts);
const marks = (
  data: readonly (number | null)[],
  tone: number,
  dashed = false,
) => {
  const segments = contiguousMarks(data);
  return {
    lines: segments
      .filter((points) => points.length > 1)
      .map((points) => ({ points, tone, dashed })),
    points: segments.flat().map((at) => ({ at, tone })),
  };
};

export const timeSeriesFigures = {
  [monthlyCountsId]: {
    kind: "plots",
    target: { id: `${timeSeriesKey}-textbook-calendar-and-gaps-v1` },
    title: p(
      "A zero is visible; a missing report breaks the line",
      "Số 0 có điểm; tháng thiếu báo cáo làm đứt đường",
    ),
    caption: p(
      "The desk recorded zero completed requests in March (03). Online did not report April (04); neither neighboring value establishes its count. Both panels cover January–September and use the same count scale. Lines connect adjacent observed months, not imagined values inside a gap.",
      "Tại quầy ghi nhận 0 yêu cầu xử lý xong vào tháng 3 (03). Kênh trực tuyến thiếu báo cáo tháng 4 (04); không thể suy ra số lượt từ hai tháng kề bên. Hai hình đều từ tháng 1 đến tháng 9 và dùng cùng thang đếm. Đường chỉ nối các tháng liền nhau có quan sát, không điền giá trị vào chỗ thiếu.",
    ),
    panels: counts.map((series, tone) =>
      panel(
        [xAxis, count],
        marks(series, tone),
        {
          ...baseAxes,
          yDomain: [-8, 240],
          yTicks: [0, 60, 120, 180, 240].map((y) => [y, value(String(y))]),
        },
        names[tone],
        "time-series",
      ),
    ),
  },
  [monthlyRollingId]: {
    kind: "plots",
    target: { id: `${timeSeriesKey}-textbook-trailing-window-v1` },
    title: p(
      "Three consecutive calendar months, aligned to the last month",
      "Ba tháng liên tiếp, ghi kết quả tại tháng cuối",
    ),
    caption: p(
      "The online raw series has no April value. The trailing average exists in March (168), cannot be computed in April, May or June, and resumes in July (194). The dashed line shows the average, not a measurement or a forecast. No January or February average is shown because there are fewer than three months in view.",
      "Chuỗi gốc của kênh trực tuyến thiếu tháng 4. Trung bình trượt có giá trị vào tháng 3 (168), không tính được cho tháng 4, 5, 6 và xuất hiện lại vào tháng 7 (194). Đường đứt nét là trung bình, không phải quan sát hay dự báo. Tháng 1 và tháng 2 chưa có trung bình vì chưa đủ ba tháng dữ liệu.",
    ),
    panels: [
      panel(
        [xAxis, count],
        {
          lines: [
            ...marks(monthlyCounts.online, 0).lines,
            ...marks(trailingMean(monthlyCounts.online, 3), 1, true).lines,
          ],
          points: [
            ...marks(monthlyCounts.online, 0).points,
            ...marks(trailingMean(monthlyCounts.online, 3), 1).points,
          ],
        },
        {
          ...baseAxes,
          yDomain: [140, 230],
          legend: [
            p("Observed", "Số quan sát"),
            p("Trailing average", "Trung bình trượt"),
          ],
        },
        undefined,
        "time-series",
      ),
    ],
  },
  [monthlyTrendsId]: {
    kind: "plots",
    target: { id: `${timeSeriesKey}-textbook-facets-and-base-v1` },
    title: p(
      "A common baseline answers a different question",
      "Cùng mốc gốc để trả lời một câu hỏi khác",
    ),
    caption: p(
      "With January set to 100 for each channel, September is 150 at the desk (+50%) and 137.5 online (+37.5%). The desk grew faster relative to January, but online added more completed requests (+60 versus +20). The reference at 100 is each channel's own January level, not equal underlying counts.",
      "Khi đặt tháng 1 bằng 100 cho từng kênh, tháng 9 tại quầy là 150 (+50%), còn trực tuyến là 137,5 (+37,5%). Tại quầy tăng nhanh hơn so với tháng 1 của chính mình, nhưng trực tuyến tăng nhiều lượt hơn (+60 so với +20). Mốc 100 là mức tháng 1 của từng kênh, không có nghĩa số lượt bằng nhau.",
    ),
    panels: counts.map((series, tone) => {
      const indexed = marks(rebase(series, 0), tone);
      return panel(
        [xAxis, index],
        {
          ...indexed,
          lines: [
            {
              points: [
                [1, 100],
                [9, 100],
              ],
              tone: 2,
              dashed: true,
            },
            ...indexed.lines,
          ],
        },
        {
          ...baseAxes,
          yDomain: [-6, 160],
          yTicks: [0, 50, 100, 150].map((y) => [y, value(String(y))]),
        },
        names[tone],
        "time-series",
      );
    }),
  },
} satisfies Record<string, ReadingFigure>;
