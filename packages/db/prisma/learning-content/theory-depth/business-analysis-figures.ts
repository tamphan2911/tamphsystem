import { node, p, type ReadingFigure } from "../lesson-figures/model";

export const businessAnalysisFigures = {
  "ba-state-gap": {
    kind: "flow",
    inline: true,
    target: { id: "business-analysis-enterprise-introduction" },
    title: p("Describe the gap before selecting the intervention", "Mô tả khoảng cách trước khi chọn cách can thiệp"),
    caption: p("Illustrative measures for the same eligible cases. The target has two conditions: faster work and continued document checking. Diagnose the gap with process evidence before changing the design.", "Các chỉ tiêu minh họa dùng cho cùng nhóm hồ sơ đủ điều kiện. Đích có hai điều kiện: xử lý nhanh hơn và vẫn kiểm tra chứng từ. Dùng bằng chứng quy trình để tìm nguyên nhân trước khi sửa thiết kế."),
    steps: [
      node(p("Current state", "Hiện trạng"), p("Three-day median response; document checks required", "Trung vị phản hồi ba ngày; phải kiểm tra chứng từ")),
      node(p("Capability gap", "Năng lực còn thiếu"), p("Can verification absorb faster intake without skipping checks?", "Xác minh có xử lý kịp nếu tiếp nhận nhanh hơn mà không bỏ bước kiểm tra?")),
      node(p("Target state", "Trạng thái đích"), p("Two-day median response with the same check requirement", "Trung vị phản hồi hai ngày, giữ yêu cầu kiểm tra")),
    ],
  },
} satisfies Readonly<Record<string, ReadingFigure>>;
