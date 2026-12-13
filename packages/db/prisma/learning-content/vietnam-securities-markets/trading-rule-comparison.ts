import { p } from "../textbook-path/model";
import { vietnamMarketSources as s } from "./reference";

export const listedTradingAppendix =
  "https://stream.vnx.vn/VNX/Legal/20260318161451415VNX.-PL-Quy-che-niem-yet_QD22.pdf#page=49";
export const upcomTradingRules =
  "https://stream.vnx.vn/VNX/Legal/20260324164637497VNX.-Quy-che-CK-CNY_QD23....pdf";
export const hgiFirstTradingNotice =
  "https://owa.hnx.vn/ftp/PORTALNEW/HEADER_IMAGES/20261103/4814-tb_0001.pdf#page=1";
const hgiCloseReport =
  "https://thuonghieucongluan.com.vn/chung-khoan-phien-chieu-9-11-thi-truong-suy-yeu-nhom-co-phieu-chung-khoan-giam-manh-a341274.html";

export const stockVenueReading = p(
  `- HOSE/HNX trading sessions and limits: VNX Decision 22/QĐ-HĐTV, 16 March 2026, Appendix III. [Source](${listedTradingAppendix})\n- UPCoM sessions, lots and price bands: VNX Decision 23/QĐ-HĐTV, 18 March 2026, Articles 12 and 17–22. [Source](${upcomTradingRules})`,
  `- Giờ và biên độ trên HOSE/HNX: Quyết định 22/QĐ-HĐTV của VNX ngày 16/03/2026, Phụ lục III. [Source](${listedTradingAppendix})\n- Giờ, lô và biên độ trên UPCoM: Quyết định 23/QĐ-HĐTV của VNX ngày 18/03/2026, Điều 12 và 17–22. [Source](${upcomTradingRules})`,
);

type Bilingual = ReturnType<typeof p>;
type MarketRow = [Bilingual, string, string, string];
const rows: MarketRow[] = [
  [p("09:00–09:15", "09:00–09:15"), "LO, ATO", "LO, MTL, MOK, MAK", "LO"],
  [
    p("Morning, 09:15–11:30", "Buổi sáng, 09:15–11:30"),
    "LO, MTL",
    "LO, MTL, MOK, MAK",
    "LO",
  ],
  [
    p("Afternoon, 13:00–14:30", "Buổi chiều, 13:00–14:30"),
    "LO, MTL",
    "LO, MTL, MOK, MAK",
    "LO",
  ],
  [p("14:30–14:45", "14:30–14:45"), "LO, ATC", "LO, ATC", "LO"],
  [p("14:45–15:00", "14:45–15:00"), "—", "PLO", "LO"],
  [
    p("Round lot / odd lot", "Lô chẵn / lô lẻ"),
    "100 / 1–99",
    "100 / 1–99",
    "100 / 1–99",
  ],
  [p("Normal price band", "Biên độ ngày thường"), "±7%", "±10%", "±15%"],
  [p("First trading day", "Ngày đầu giao dịch"), "±20%", "±30%", "±40%"],
];

function comparisonTable(lang: 0 | 1) {
  return [
    `| ${lang ? "Khớp lệnh cổ phiếu" : "Stock order matching"} | HOSE | HNX | UPCoM |`,
    "| --- | --- | --- | --- |",
    ...rows.map(
      ([label, ...cells]) => "| " + [label[lang], ...cells].join(" | ") + " |",
    ),
  ].join("\n");
}

export const stockVenueRules = p(
  [
    "## Compare HOSE, HNX and UPCoM",
    "This is a **13 December 2026** snapshot for ordinary shares with normal trading status, not ETFs, warrants, bonds or derivatives. Times are Vietnam time (UTC+7), Monday–Friday excluding market holidays. All three stop matching at lunch (11:30–13:00). The order types shown are for **round-lot matching**; odd lots use separate order books and may face additional restrictions. The first-day row applies to newly listed or newly registered shares, not automatically to a ticker transferred under a special venue notice.",
    comparisonTable(0),
    "**Auction or continuous?** HOSE starts with an opening auction (09:00–09:15). HNX and UPCoM start with continuous matching at 09:00. HOSE and HNX hold a closing auction at 14:30–14:45. HNX then accepts round-lot PLO orders: an after-hours auction at 14:45–14:55 and continuous matching at 14:55–15:00, at the last regular round-lot match price when that price exists. UPCoM remains continuous through 15:00; it has no closing auction or PLO.",
    "**Read the order code.** LO caps what a buyer pays or sets the minimum a seller accepts. ATO and ATC seek the relevant auction price; a fill is not guaranteed. MTL takes available opposing orders and converts any remainder after a fill into a limit order under the tick rule. MOK must fill in full immediately or cancel; MAK can fill partly and cancels what is left. PLO is a separate HNX after-hours instruction, not an ATC order left on the book.",
    "**Put-through trading is separate.** Negotiated trades generally operate 09:00–11:30 and 13:00–15:00 across the three markets, subject to each venue’s conditions. A dash for HOSE after 14:45 means no further order matching, not that put-through trading has closed.",
    "**Check the tick as well as the band.** On HOSE, the stock tick is 10 VND below 10,000, 50 VND from 10,000 to below 50,000, and 100 VND from 50,000. HNX and UPCoM use 100 VND for stock order matching. The normal reference is the latest applicable closing price for HOSE and HNX, but the previous eligible session’s volume-weighted average of round-lot continuous matches for UPCoM. Apply the band around that reference, then round the raw ceiling down and the raw floor up to valid ticks. Use the exchange-published values for special cases such as adjusted reference prices, trading resumptions, or a calculated limit equal to the reference.",
    `**HNX transition.** VNX announced 23 December 2026 as the planned last trading day for HNX-listed shares, a transfer pause on 24–25 December, and the first planned HOSE session on 28 December. The HNX column is the pre-transfer listed-share board. UPCoM is not part of this transfer. Verify the new venue and its notice for any transferred ticker. [Source](${s.equityTransfer})`,
    `**Official rules:** VNX Decision 22/QĐ-HĐTV (16 March 2026), Articles 19 and 29–32 and Appendix III for HOSE/HNX. [Main decision](${s.trading}) · [Appendix III](${listedTradingAppendix}). VNX Decision 23/QĐ-HĐTV (18 March 2026), Articles 12 and 17–22 for UPCoM. [Source](${upcomTradingRules})`,
  ].join("\n\n"),
  [
    "## So sánh giao dịch trên HOSE, HNX và UPCoM",
    "Bảng đối chiếu quy định tại ngày **13/12/2026**, áp dụng cho cổ phiếu phổ thông đang giao dịch bình thường, không áp dụng cho ETF, chứng quyền, trái phiếu hay phái sinh. Giờ Việt Nam (UTC+7), từ thứ Hai đến thứ Sáu, trừ ngày nghỉ của thị trường. Cả ba nghỉ trưa 11:30–13:00. Các loại lệnh trong bảng dành cho **khớp lệnh lô chẵn**; lô lẻ dùng sổ lệnh riêng và có thể chịu thêm hạn chế. Dòng ngày đầu áp dụng cho cổ phiếu mới niêm yết hoặc mới đăng ký giao dịch; mã chuyển sàn theo thông báo riêng không mặc nhiên dùng biên độ này.",
    comparisonTable(1),
    "**Khi nào khớp định kỳ, khi nào khớp liên tục?** HOSE mở cửa bằng một đợt khớp định kỳ (09:00–09:15). HNX và UPCoM khớp liên tục ngay từ 09:00. HOSE và HNX có phiên định kỳ đóng cửa 14:30–14:45. Sau đó HNX nhận lệnh PLO lô chẵn: khớp định kỳ 14:45–14:55 rồi khớp liên tục 14:55–15:00, tại giá khớp lô chẵn cuối cùng của phiên chính nếu có giá này. UPCoM tiếp tục khớp liên tục đến 15:00, không có phiên định kỳ đóng cửa hay PLO.",
    "**Đọc mã lệnh.** LO là lệnh giới hạn: giá mua không cao hơn mức đặt, giá bán không thấp hơn mức đặt. ATO và ATC dùng để tìm cơ hội khớp tại giá mở cửa và giá đóng cửa tương ứng, không bảo đảm khớp. MTL khớp với lệnh đối ứng đang có; nếu đã khớp một phần, phần dư chuyển thành LO theo quy định về bước giá. MOK phải khớp toàn bộ ngay, nếu không thì hủy cả lệnh. MAK có thể khớp một phần rồi hủy phần dư. PLO là lệnh riêng của phiên sau giờ trên HNX, không phải phần lệnh ATC còn chờ.",
    "**Giao dịch thỏa thuận là cơ chế riêng.** Khung giờ thông thường ở cả ba thị trường là 09:00–11:30 và 13:00–15:00, tùy điều kiện của từng thị trường. Dấu gạch ở cột HOSE sau 14:45 nghĩa là đã ngừng khớp lệnh, không có nghĩa đã hết giờ thỏa thuận.",
    "**Kiểm tra cả bước giá lẫn biên độ.** Bước giá khớp lệnh cổ phiếu HOSE là 10 đồng khi giá dưới 10.000 đồng, 50 đồng từ 10.000 đến dưới 50.000 đồng, và 100 đồng từ 50.000 đồng trở lên. HNX và UPCoM dùng bước 100 đồng. Trong ngày thông thường, giá tham chiếu trên HOSE và HNX dựa vào giá đóng cửa gần nhất theo quy chế; UPCoM dùng bình quân theo khối lượng của các giao dịch khớp lệnh liên tục lô chẵn trong ngày giao dịch gần nhất. Tính trần và sàn theo biên độ rồi làm tròn trần xuống, sàn lên theo bước giá. Dùng giá sở công bố khi có ngoại lệ như điều chỉnh tham chiếu, giao dịch trở lại hoặc khi tính ra giá trần hay giá sàn bằng giá tham chiếu.",
    `**Mốc chuyển cổ phiếu niêm yết từ HNX sang HOSE.** Theo kế hoạch VNX công bố, phiên cuối trên HNX là 23/12/2026, tạm ngừng để chuyển đổi ngày 24–25/12, và giao dịch lần đầu tại HOSE dự kiến ngày 28/12. Cột HNX mô tả bảng cổ phiếu niêm yết trước khi chuyển. UPCoM không nằm trong đợt này. Với mã chuyển sàn, kiểm tra nơi giao dịch và thông báo áp dụng cho mã đó. [Source](${s.equityTransfer})`,
    `**Quy chế chính thức:** Quyết định 22/QĐ-HĐTV của VNX (16/03/2026), Điều 19, 29–32 và Phụ lục III cho HOSE/HNX. [Quyết định](${s.trading}) · [Phụ lục III](${listedTradingAppendix}). Quyết định 23/QĐ-HĐTV của VNX (18/03/2026), Điều 12 và 17–22 cho UPCoM. [Source](${upcomTradingRules})`,
  ].join("\n\n"),
);

export const hgiSession = {
  reference: 60_600,
  closing: 63_800,
  tick: 100,
  band: 40,
  buyQuantity: 200,
  buyLimit: 63_800,
} as const;
const { reference, closing, tick, band, buyQuantity, buyLimit } = hgiSession;
const rawCeiling = (reference * (100 + band)) / 100;
const rawFloor = (reference * (100 - band)) / 100;
export const hgiFirstDay = {
  rawCeiling,
  rawFloor,
  ceiling: Math.floor(rawCeiling / tick) * tick,
  floor: Math.ceil(rawFloor / tick) * tick,
  move: ((closing - reference) / reference) * 100,
  grossLimit: buyQuantity * buyLimit,
};

function workedExample(lang: 0 | 1) {
  const number = Intl.NumberFormat(lang ? "vi-VN" : "en-US");
  const v = (amount: number) => number.format(amount);
  const percent = Intl.NumberFormat(lang ? "vi-VN" : "en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(hgiFirstDay.move);
  const { ceiling, floor, grossLimit } = hgiFirstDay;
  return (
    lang
      ? [
          "## Ví dụ thực tế: HGI trong ngày đầu giao dịch trên UPCoM",
          `**Dữ liệu ngày 09/11/2026.** Thông báo 4814/TB-SGDHN ngày 02/11/2026 của HNX ghi giá tham chiếu phiên đầu của cổ phiếu HGI là **${v(reference)} đồng/cổ phiếu**. Giá đóng cửa được tường thuật là **${v(closing)} đồng/cổ phiếu**. Đây là dữ liệu của phiên thật; các lệnh ở bước 3 là giả định để kiểm tra quy chế. [Thông báo HNX](${hgiFirstTradingNotice}) · [Bản tin cuối phiên](${hgiCloseReport})`,
          `1. **Chọn biên độ.** HGI giao dịch lần đầu trên UPCoM, nên dùng ±${band}%, không dùng ±15% của phiên thường. Trần chưa làm tròn: ${v(reference)} × 1,40 = ${v(rawCeiling)} đồng. Sàn chưa làm tròn: ${v(reference)} × 0,60 = ${v(rawFloor)} đồng.`,
          `2. **Đưa về bước giá.** UPCoM dùng bước ${v(tick)} đồng: làm tròn trần xuống **${v(ceiling)} đồng**, làm tròn sàn lên **${v(floor)} đồng**. Không làm tròn về mức gần nhất vì có thể đưa giá ra ngoài biên độ.`,
          `3. **Kiểm tra lệnh lúc 14:50.** UPCoM vẫn khớp liên tục, nên dùng LO, không dùng ATC hay PLO. Lệnh mua ${buyQuantity} cổ phiếu giá ${v(buyLimit)} đồng đúng lô, bước giá và biên độ. Nếu khớp đủ, tổng tiền mua không quá **${v(grossLimit)} đồng** trước phí. Giá ${v(buyLimit + 50)} đồng nằm trong biên độ nhưng sai bước giá; giá ${v(ceiling + 100)} đồng đúng bước giá nhưng vượt trần. Lệnh hợp lệ về các mặt này vẫn cần lệnh bán đối ứng và phải chờ theo ưu tiên giá–thời gian.`,
          `4. **Đọc kết quả thực tế.** Giá đóng cửa cao hơn tham chiếu khoảng **${percent}%**. Giá đóng cửa không chứng minh một lệnh giả định đã khớp lúc 14:50, và cũng không phải căn cứ mặc định để lấy giá tham chiếu hôm sau của UPCoM. Nếu lệnh giả định có khớp trong phiên thứ Hai 09/11, chu kỳ T+2 thông thường đưa ngày thanh toán sang thứ Tư 11/11. [Quy trình VSDC](${s.vsdc})`,
          "## Tự kiểm tra",
          "Lúc 14:50, vì sao không thể dùng cùng một lệnh LO lô chẵn để khớp ngay trên cả ba thị trường? Giả sử mã ở mỗi thị trường đều đang giao dịch bình thường.",
          "::reading-answer",
          "HOSE đã kết thúc khớp lệnh. HNX đang ở đợt khớp định kỳ sau giờ, nhận PLO cho mã đủ điều kiện và không nhận LO có giá như trong phiên liên tục. UPCoM vẫn khớp liên tục và nhận LO, nhưng phải có lệnh đối ứng phù hợp mới khớp.",
          "::end-reading-answer",
        ]
      : [
          "## Real example: HGI’s first trading day on UPCoM",
          `**9 November 2026 session data.** HNX Notice 4814/TB-SGDHN, dated 2 November 2026, set HGI’s first-day reference at **VND ${v(reference)} per share**. The reported close was **VND ${v(closing)} per share**. These are observations from a real session; the orders in step 3 are hypothetical. [HNX notice](${hgiFirstTradingNotice}) · [Closing report](${hgiCloseReport})`,
          `1. **Select the band.** This was HGI’s first UPCoM trading day, so use ±${band}%, not the ordinary ±15%. Raw ceiling: ${v(reference)} × 1.40 = ${v(rawCeiling)} VND. Raw floor: ${v(reference)} × 0.60 = ${v(rawFloor)} VND.`,
          `2. **Apply the tick.** UPCoM uses a VND ${v(tick)} tick. Round the ceiling down to **VND ${v(ceiling)}** and the floor up to **VND ${v(floor)}**. Rounding to the nearest tick could move the price outside the band.`,
          `3. **Check an order at 14:50.** UPCoM is still matching continuously, so use LO, not ATC or PLO. A buy LO for ${buyQuantity} shares at VND ${v(buyLimit)} meets the lot, tick, and band checks. If fully filled, the gross cost is at most **VND ${v(grossLimit)}**, before fees. VND ${v(buyLimit + 50)} is inside the band but off tick; VND ${v(ceiling + 100)} is on tick but above the ceiling. Even a valid order needs an opposing seller and remains subject to price–time priority.`,
          `4. **Interpret the real close.** The close was about **${percent}%** above the reference. It does not prove a particular order would have filled at 14:50, and it is not automatically the next UPCoM reference price. If the hypothetical trade had executed on Monday 9 November, ordinary T+2 puts settlement on Wednesday 11 November. [VSDC procedure](${s.vsdc})`,
          "## Check your understanding",
          "At 14:50, why would the same round-lot LO not be eligible for immediate matching on all three markets? Assume each stock is in normal trading status.",
          "::reading-answer",
          "HOSE order matching has ended. HNX is in its after-hours auction, which uses PLO for eligible stocks, not a regular priced LO. UPCoM still accepts LO in continuous matching, but an order fills only if it can match an opposing order.",
          "::end-reading-answer",
        ]
  ).join("\n\n");
}

export const hgiWorkedExample = p(workedExample(0), workedExample(1));
