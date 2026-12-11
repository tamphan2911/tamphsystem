import { p, type ReadingFigure } from "../lesson-figures/model";
import { graphsKey, pathFigureId } from "./graphs-data";

const D = p("Offer assigned", "Được cấp mã");
const Y = p("Orders", "Số đơn");

export const graphFigures = {
  [pathFigureId]: {
    kind: "dag",
    target: { id: `${graphsKey}-textbook-path-roles-v1` },
    title: p(
      "Three graph roles, three adjustment decisions",
      "Ba vai trò trong đồ thị, ba cách điều chỉnh",
    ),
    caption: p(
      "X opens a noncausal route between D and Y; comparing within X blocks that route. M transmits part of the effect, so conditioning on M removes that part. C is a common effect. Conditioning on C can open the path from D through U to Y.",
      "X tạo đường liên hệ không nhân quả giữa D và Y; so trong từng mức X sẽ chặn đường đó. M truyền một phần tác động, nên giữ M cố định sẽ bỏ phần tác động qua M. C là kết quả chung. Điều kiện hóa theo C có thể mở đường từ D qua U đến Y.",
    ),
    panels: [
      {
        label: p(
          "Confounder (common cause)",
          "Biến gây nhiễu (nguyên nhân chung)",
        ),
        nodes: [
          { id: "D", at: [32, 111], label: D },
          {
            id: "X",
            at: [105, 30],
            label: p("Baseline demand", "Nhu cầu ban đầu"),
          },
          { id: "Y", at: [178, 111], label: Y },
        ],
        edges: [
          ["X", "D"],
          ["X", "Y"],
          ["D", "Y"],
        ],
      },
      {
        label: p(
          "Mediator (transmission path)",
          "Biến trung gian (đường truyền tác động)",
        ),
        nodes: [
          { id: "D", at: [32, 111], label: D },
          {
            id: "M",
            at: [105, 30],
            label: p("Promotion visits", "Lượt ghé do khuyến mãi"),
          },
          { id: "Y", at: [178, 111], label: Y },
        ],
        edges: [
          ["D", "M"],
          ["M", "Y"],
          ["D", "Y"],
        ],
      },
      {
        label: p("Collider (common effect)", "Biến hội tụ (kết quả chung)"),
        nodes: [
          { id: "D", at: [32, 109], label: D },
          {
            id: "C",
            at: [32, 32],
            label: p("Review signal", "Tín hiệu rà soát"),
          },
          {
            id: "U",
            at: [178, 32],
            label: p("Latent shop quality", "Chất lượng chưa quan sát"),
          },
          { id: "Y", at: [178, 109], label: Y },
        ],
        edges: [
          ["D", "C"],
          ["U", "C"],
          ["U", "Y"],
          ["D", "Y"],
        ],
      },
    ],
  },
} satisfies Record<string, ReadingFigure>;
