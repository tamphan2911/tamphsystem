import type { Scenario, Ticket } from "./vietnamOrderBook";

export type Remainder = "rest" | "expire-auction" | "carry-plo";
type Bilingual = readonly [en: string, vi: string];
type Practice = {
  type: "ATO" | "ATC" | "PLO";
  scenario: Scenario;
  ticket: Ticket;
  title: Bilingual;
  setup: Bilingual;
  followUp?: Bilingual;
  answer: { price: number; filled: number; remainder: Remainder };
  reasoning: Bilingual;
};

export const orderBookPractice = [
  {
    type: "ATO",
    scenario: { market: "HOSE", slot: "09:05" },
    ticket: { type: "ATO", side: "buy", quantity: 500 },
    title: ["HOSE opening auction", "Phiên mở cửa HOSE"],
    setup: [
      "You enter a buy ATO for 500 shares. The book has sell LOs for 100 at 24,900, 200 at 25,000 and 100 at 25,200 VND, plus a buy LO for 100 at 25,000 VND. The reference is 25,000 VND.",
      "Bạn đặt lệnh ATO mua 500 cổ phiếu. Sổ lệnh có ba lệnh LO bán: 100 cổ phiếu giá 24.900 đồng, 200 giá 25.000 đồng, 100 giá 25.200 đồng; và một lệnh LO mua 100 cổ phiếu giá 25.000 đồng. Giá tham chiếu là 25.000 đồng.",
    ],
    answer: { price: 25_200, filled: 400, remainder: "expire-auction" },
    reasoning: [
      "At 25,000 VND only 300 shares are offered. At 25,200 VND all 400 are eligible, even though the 25,000 buy LO drops out. All 400 shares of your ATO trade at the same opening price, including the shares offered more cheaply. The unfilled 100 ATO shares expire; they do not become a limit order. The separate 25,000 buy LO can remain for continuous trading.",
      "Ở mức 25.000 đồng chỉ có 300 cổ phiếu được chào bán. Ở mức 25.200 đồng, cả 400 cổ phiếu đủ điều kiện khớp dù lệnh LO mua giá 25.000 đồng không còn đối ứng được. Toàn bộ 400 cổ phiếu của lệnh ATO khớp cùng giá mở cửa 25.200 đồng, kể cả các cổ phiếu được chào bán thấp hơn. Phần ATO còn 100 cổ phiếu hết hiệu lực, không chuyển thành LO. Lệnh LO mua riêng ở 25.000 đồng có thể chuyển sang phiên liên tục.",
    ],
  },
  {
    type: "ATC",
    scenario: { market: "HNX", slot: "14:35", queue: "atc-ceiling" },
    ticket: { type: "ATC", side: "buy", quantity: 300 },
    title: ["HNX closing auction", "Phiên đóng cửa HNX"],
    setup: [
      "On the pre-transfer HNX board, you enter a buy ATC for 300 shares. A buy LO for 100 shares at the 27,500 VND ceiling was entered earlier. The only seller offers 300 shares at that ceiling.",
      "Trên bảng cổ phiếu niêm yết HNX trước đợt chuyển sàn, bạn đặt lệnh ATC mua 300 cổ phiếu. Một lệnh LO mua 100 cổ phiếu tại giá trần 27.500 đồng đã vào trước. Bên bán chỉ có một lệnh chào 300 cổ phiếu đúng giá trần.",
    ],
    answer: { price: 27_500, filled: 200, remainder: "expire-auction" },
    reasoning: [
      "The seller will not accept less than 27,500 VND, so the closing auction matches at that price. The earlier buy LO at the ceiling gets the first 100 shares; ATC does not automatically outrank it. Your order gets the other 200. Its remaining 100 shares expire after the closing auction and are not carried into PLO.",
      "Bên bán không chấp nhận thấp hơn 27.500 đồng, nên phiên đóng cửa khớp tại mức này. Lệnh LO mua giá trần vào trước khớp 100 cổ phiếu đầu tiên; ATC không tự động được ưu tiên hơn lệnh đó. Lệnh của bạn khớp 200 cổ phiếu còn lại, còn 100 cổ phiếu hết hiệu lực sau đợt khớp đóng cửa và không chuyển sang PLO.",
    ],
  },
  {
    type: "PLO",
    scenario: { market: "HNX", slot: "14:50" },
    ticket: { type: "PLO", side: "buy", quantity: 400 },
    title: ["HNX after-hours matching", "Khớp lệnh sau giờ HNX"],
    setup: [
      "On the pre-transfer HNX board, the last regular round-lot trade was 25,000 VND. You place a buy PLO for 400 shares at 14:50. The only sell PLO in the 14:55 batch is for 200 shares.",
      "Trên bảng cổ phiếu niêm yết HNX trước đợt chuyển sàn, giao dịch lô chẵn cuối cùng trong phiên chính khớp ở 25.000 đồng. Lúc 14:50, bạn đặt lệnh PLO mua 400 cổ phiếu. Đợt khớp lúc 14:55 chỉ có một lệnh PLO bán 200 cổ phiếu.",
    ],
    followUp: [
      "Then at 14:57, one new sell PLO for 100 shares arrives. No other orders arrive before 15:00. How many shares still expire at the end? To test it, advance to 14:57, submit the sell PLO for 100 shares, then end the session.",
      "Đến 14:57 có thêm một lệnh PLO bán 100 cổ phiếu. Không có lệnh nào khác đến trước 15:00. Cuối phiên còn bao nhiêu cổ phiếu chưa khớp và hết hiệu lực? Để kiểm tra, chuyển sang 14:57, đặt lệnh PLO bán 100 cổ phiếu rồi kết thúc phiên.",
    ],
    answer: { price: 25_000, filled: 200, remainder: "carry-plo" },
    reasoning: [
      "The last regular round-lot trade fixes the PLO price at 25,000 VND. At 14:55 only 200 shares can match; the other 200 remain eligible for after-hours continuous matching. The new sell order fills another 100 shares at the same price at 14:57. In total, 300 shares trade and the final 100 expire at 15:00. Neither a new auction price nor an overnight order is created.",
      "Giao dịch lô chẵn cuối cùng của phiên chính ấn định giá PLO là 25.000 đồng. Lúc 14:55 chỉ khớp được 200 cổ phiếu; 200 còn lại tiếp tục chờ ở đợt khớp liên tục sau giờ. Lệnh bán mới giúp khớp thêm 100 cổ phiếu tại đúng mức giá đó lúc 14:57. Tổng cộng khớp 300 cổ phiếu, còn 100 hết hiệu lực lúc 15:00. Không xác lập giá mới và không chuyển lệnh sang ngày hôm sau.",
    ],
  },
] as const satisfies readonly Practice[];

export type OrderBookPractice = (typeof orderBookPractice)[number];
