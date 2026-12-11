import { p, value, type ReadingFigure } from "../lesson-figures/model";
import { overlapFigureId, overlapKey, supportCells } from "./overlap-data";

const rows = (stress: boolean) =>
  ["low", "high"].map((name) => {
    const [control, offered] = supportCells.filter(
      ({ demand }) => demand === name,
    );
    const no = stress && name === "high" ? 0 : control!.count;
    const yes = offered!.count;
    return {
      label:
        name === "low"
          ? p("Low demand", "Nhu cầu thấp")
          : p("High demand", "Nhu cầu cao"),
      cells: [
        value(String(no)),
        value(String(yes)),
        no && yes
          ? p("Both arms", "Có cả hai nhóm")
          : p("No comparison", "Không có nhóm đối chiếu"),
      ],
      ...(!no && { tone: "result" as const }),
    };
  });

export const overlapFigures = {
  [overlapFigureId]: {
    kind: "matrix",
    target: { id: `${overlapKey}-textbook-common-support-v1` },
    title: p(
      "Support depends on whether each group has a comparison",
      "Vùng chồng lấp phụ thuộc vào nhóm đối chiếu",
    ),
    caption: p(
      "The complete teaching dataset has a comparison in both demand groups, but the high-demand group has only two controls. In a stress test, removing those two controls leaves no observed untreated mean for that group. Reweighting cannot reconstruct it. An estimate for low-demand shops no longer describes the full target.",
      "Bộ dữ liệu luyện tập có nhóm đối chiếu ở cả hai mức nhu cầu, nhưng mức nhu cầu cao chỉ có hai cửa hàng đối chứng. Khi bỏ hai cửa hàng đó trong phép thử, không còn trung bình quan sát khi không cấp mã ở nhóm này. Đặt trọng số không thể tạo lại trung bình còn thiếu. Ước lượng cho nhóm nhu cầu thấp không còn mô tả toàn bộ tổng thể đích.",
    ),
    corner: p("Design and demand", "Thiết kế và nhu cầu"),
    columns: [
      p("No offer", "Không cấp"),
      p("Offered", "Được cấp"),
      p("Support", "Chồng lấp"),
    ],
    rows: [...rows(false), ...rows(true)].map((row, i) => ({
      ...row,
      label: p(
        `${i < 2 ? "Original" : "Stress test"}: ${row.label[0]}`,
        `${i < 2 ? "Ban đầu" : "Phép thử"}: ${row.label[1]}`,
      ),
    })),
  },
} satisfies Record<string, ReadingFigure>;
