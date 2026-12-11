import { node, p, type ReadingFigure } from "../lesson-figures/model";
import {
  counterfactualFigureId,
  randomizationKey,
  shopSchedule,
} from "./randomization-data";

const [shop, , y0, y1] = shopSchedule[0];
export const randomizationFigures = {
  [counterfactualFigureId]: {
    kind: "branches",
    target: { id: `${randomizationKey}-textbook-potential-outcomes-v1` },
    title: p(
      "One shop, two well-defined alternatives",
      "Một cửa hàng, hai phương án được xác định rõ",
    ),
    caption: p(
      `In the simulated schedule, the effect for ${shop} is ${y1} − ${y0} = ${y1 - y0} additional orders. Under an actual assignment only one branch would be observed. The other is a counterfactual for the same shop and week, not another shop's result.`,
      `Trong bảng mô phỏng, tác động đối với ${shop} là ${y1} − ${y0} = ${y1 - y0} đơn tăng thêm. Khi thực sự phân bổ, chỉ quan sát một nhánh. Nhánh còn lại là kết quả phản thực của cùng cửa hàng trong cùng tuần, không phải kết quả của cửa hàng khác.`,
    ),
    source: node(
      p(`Shop ${shop}, next week`, `Cửa hàng ${shop}, tuần sau`),
      p("Online order count", "Số đơn hàng trực tuyến"),
    ),
    branches: [
      node(
        p("No promotion", "Không có khuyến mãi"),
        p(`Y(0) = ${y0} orders`, `Y(0) = ${y0} đơn`),
      ),
      node(
        p("Offer the promotion", "Được cấp mã khuyến mãi"),
        p(`Y(1) = ${y1} orders`, `Y(1) = ${y1} đơn`),
      ),
    ],
  },
} satisfies Record<string, ReadingFigure>;
