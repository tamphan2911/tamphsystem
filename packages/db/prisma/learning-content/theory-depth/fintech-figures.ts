import { node, p, type ReadingFigure } from "../lesson-figures/model";

export const fintechFigures = {
  "fintech-credit-workflow": {
    kind: "flow",
    inline: true,
    target: { id: "fintech-entrepreneurship-underwriting-introduction" },
    title: p("A credit decision precedes release of funds", "Phê duyệt tín dụng có trước giải ngân"),
    caption: p("The path can stop at any stage. In particular, an independent approval does not confirm that the conditions for disbursement are met.", "Hồ sơ có thể dừng ở bất kỳ bước nào. Đặc biệt, phê duyệt độc lập không xác nhận đã đạt mọi điều kiện giải ngân."),
    steps: [
      node(p("Define scope", "Xác định phạm vi"), p("Purpose, repayment source and dates", "Mục đích, nguồn trả và ngày đến hạn")),
      node(p("Verify capacity", "Xác minh khả năng trả"), p("Usable cash by due date; exposure under policy", "Tiền có thể dùng theo hạn và mức cấp theo chính sách")),
      node(p("Decide independently", "Quyết định độc lập"), p("Evidence, approval authority and conditions", "Bằng chứng, thẩm quyền, điều kiện")),
      node(p("Confirm release", "Xác nhận giải ngân"), p("Check conditions again and retain the transfer evidence", "Kiểm tra điều kiện lần nữa và lưu bằng chứng chuyển tiền")),
    ],
  },
} satisfies Readonly<Record<string, ReadingFigure>>;
