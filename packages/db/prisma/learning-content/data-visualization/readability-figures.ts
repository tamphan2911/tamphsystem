import { p, panel, value, type ReadingFigure } from "../lesson-figures/model";
import {
  overlapFigureId,
  practiceWaits,
  readabilityKey,
  stackWaits,
} from "./readability-data";

const names = [p("Desk", "Tại quầy"), p("Online", "Trực tuyến")];
export const readabilityFigures = {
  [overlapFigureId]: {
    kind: "plots",
    target: { id: `${readabilityKey}-textbook-overlap-and-color-v1` },
    title: p(
      "All 15 observations are visible without shifting wait times",
      "Thấy đủ 15 quan sát mà không làm lệch thời gian chờ",
    ),
    caption: p(
      "This calibration sample measures minutes to first response. Points at the same recorded minute are stacked within each channel. The vertical position counts points at that minute; it is not a second measurement. The desk has three requests at 5 minutes. Online has one at 5 and three at 10. The panels, point shapes and counts can be read without distinguishing the colors.",
      "Mẫu luyện tập đo số phút đến phản hồi đầu tiên. Trong từng kênh, các lượt có cùng số phút được xếp chồng. Vị trí theo chiều dọc dùng để đếm điểm tại mỗi mốc, không phải số đo thứ hai. Tại quầy có ba lượt ở 5 phút. Trực tuyến có một lượt ở 5 phút và ba lượt ở 10 phút. Có thể đọc theo tên ô, hình dạng điểm và số đếm mà không cần phân biệt màu.",
    ),
    panels: Object.values(practiceWaits).map((values, tone) =>
      panel(
        [
          p("Recorded wait (minutes)", "Thời gian chờ đã ghi (phút)"),
          p("Stack position", "Vị trí trong chồng điểm"),
        ],
        { points: stackWaits(values).map((at) => ({ at, tone })) },
        {
          xDomain: [2, 23],
          yDomain: [0, 4],
          xTicks: [5, 10, 15, 20].map((x) => [x, value(String(x))]),
          yTicks: [1, 2, 3].map((y) => [y, value(String(y))]),
        },
        names[tone],
        "scatter",
      ),
    ),
  },
} satisfies Record<string, ReadingFigure>;
