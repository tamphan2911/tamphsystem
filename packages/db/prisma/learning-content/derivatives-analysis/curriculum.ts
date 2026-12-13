import { p } from "../textbook-path/model";
import {
  derivativeBinomialId,
  derivativeBsmId,
  derivativeControlsId,
  derivativeOptionsId,
  derivativeSwapsId,
} from "./textbook";

export const derivativesParts = [
  p(
    "Contracts, Vietnam futures and forward pricing",
    "Hợp đồng, thị trường tương lai Việt Nam và định giá kỳ hạn",
  ),
  p(
    "Swaps, options and valuation models",
    "Hoán đổi, quyền chọn và mô hình định giá",
  ),
  p("Hedge performance and controls", "Đánh giá và kiểm soát phòng hộ"),
] as const;
export const derivativePartIndex = (id: string) =>
  id === derivativeControlsId
    ? 2
    : [
          derivativeSwapsId,
          derivativeOptionsId,
          derivativeBinomialId,
          derivativeBsmId,
        ].includes(id)
      ? 1
      : 0;
