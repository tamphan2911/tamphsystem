import { node, p, type ReadingFigure } from "../lesson-figures/model";

export const crowdfundingFigures = {
  "crowd-funding-transaction-flow": {
    kind: "flow",
    target: { id: "crowdfunding-and-crowd-markets-platforms-and-matching-introduction" },
    inline: true,
    title: p("One transaction through four platform records", "Một giao dịch qua bốn loại hồ sơ của nền tảng"),
    caption: p("These stages refer to one order. Count distinct orders rather than payment attempts and match each payout to its settled source funds.", "Bốn bước theo dõi cùng một đơn. Đếm đơn riêng biệt, không đếm số lần thử thanh toán, và đối chiếu khoản chi trả với tiền đã về."),
    steps: [
      node(p("Eligible match", "Ghép đủ điều kiện"), p("Compatible parties and available capacity", "Hai bên phù hợp, còn khả năng phục vụ")),
      node(p("Payment accepted", "Thanh toán được chấp nhận"), p("Order confirmed; settlement may still be pending", "Đơn đã xác nhận, tiền có thể chưa về")),
      node(p("Settlement", "Tiền về"), p("Reconcile the settled amount and any reserve", "Đối soát số thực về và khoản bị giữ lại")),
      node(p("Payout", "Chi trả"), p("Release authorized funds and record transfer", "Chi số tiền đã duyệt và ghi nhận chuyển khoản")),
    ],
  },
} satisfies Readonly<Record<string, ReadingFigure>>;
