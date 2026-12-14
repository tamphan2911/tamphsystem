import { p } from "../textbook-path/model";
import { securitiesAmendment } from "./reference";
import {
  lesson,
  sources,
  workshop,
  type MarketAddition,
} from "./review-lesson";

export const tradingWorkshopsReview = {
  "trading-order-book": workshop(
    p(
      "Validate an instruction before estimating its fill",
      "Kiểm lệnh hợp lệ trước khi ước lượng lượng khớp",
    ),
    p(
      "An order can be valid and still execute nothing. Read the venue, product, session phase and trading date first; only then check order type, lot, tick and price band using the table above. After those checks, examine the opposite side of the book. The HGI notice supplies historical quotation parameters, while the worked orders above are invented. Keep those categories separate when recording results.\n\n| Gate | Record | What a pass does not guarantee |\n| --- | --- | --- |\n| Phase and permitted order type | Venue and session time | Presence of an opposing order |\n| Lot, tick and band | Quantity and allowed price | A fill at the limit price |\n| Matching | Available quantity and priority | Settlement or a fill of the remainder |",
      "Lệnh hợp lệ vẫn có thể không khớp. Trước hết đọc nơi giao dịch, sản phẩm, đợt và ngày; sau đó đối chiếu loại lệnh, lô, bước giá và biên giá theo bảng trên. Qua các bước này rồi mới xem bên đối ứng của sổ. Thông báo HGI cho các thông số lịch sử, còn lệnh ở ví dụ trên là giả định. Khi ghi kết quả, tách rõ hai loại dữ liệu.\n\n| Bước kiểm | Ghi lại | Qua bước này vẫn chưa bảo đảm |\n| --- | --- | --- |\n| Đợt và loại lệnh | Nơi giao dịch, giờ đặt | Có lệnh đối ứng |\n| Lô, bước giá, biên | Khối lượng và mức giá hợp lệ | Khớp đúng giá giới hạn |\n| Khớp lệnh | Lượng đối ứng và ưu tiên | Đã thanh toán hoặc khớp nốt phần còn lại |",
    ),
    p(
      "Use the same first-day HGI snapshot and a valid 300-share buy LO. At entry the entire ask book is above its limit. May a seller's newly arriving eligible quote create a fill later in continuous trading, and what must be checked before counting 300 as executed?",
      "Dùng tình huống HGI ngày đầu và một lệnh LO mua 300 cổ phiếu đã hợp lệ. Khi đặt, các giá chào bán đều cao hơn giới hạn. Nếu sau đó có lệnh bán đối ứng đủ điều kiện trong đợt liên tục, lệnh mua có thể khớp không? Cần xem gì trước khi ghi nhận đã khớp 300?",
    ),
    p(
      "Initially zero fills. A later eligible sell can match if the buy order still rests, subject to the priority and quantity then available. Count only confirmed executions and check the remaining order balance. The buy limit is a maximum, not a guaranteed price or quantity.",
      "Ban đầu khớp 0. Lệnh bán đến sau có thể khớp nếu lệnh mua còn hiệu lực trong sổ, tùy thứ tự ưu tiên và lượng ở thời điểm đó. Chỉ cộng giao dịch đã được xác nhận và xem lượng còn lại. Giá giới hạn là tối đa, không bảo đảm giá hay khối lượng khớp.",
    ),
  ),
  "trading-priority": lesson({
    title: p(
      "Reconcile the state after each match",
      "Đối chiếu trạng thái sau mỗi lần khớp",
    ),
    theory: p(
      "In continuous matching, sort the opposite book by the best price first, then arrival time at that price. For a buy LO, stop when the next ask is above its limit or there is no remaining buy quantity. Keep three separate quantities: executed, still resting and cancelled. At a given instant these add back to the accepted order size. In an auction the first question is which price the applicable auction selects; do not re-use the continuous trade prices. In a PLO example the applicable period and fixed price matter before allocation. Use the simulator above to see each mechanism on its own terms.",
      "Khi khớp liên tục, xếp bên đối ứng theo giá tốt nhất rồi theo thời điểm vào sổ tại cùng giá. Với LO mua, dừng khi giá bán tiếp theo cao hơn giới hạn hoặc lệnh mua đã hết lượng. Tách ba số: đã khớp, còn chờ và đã hủy. Tại một thời điểm, ba số cộng lại bằng lượng lệnh được nhận. Trong đợt định kỳ, phải xác định giá theo quy tắc chọn giá của đợt trước; không dùng giá khớp liên tục. Với PLO, kiểm đợt áp dụng và giá cố định trước khi xét phân bổ. Dùng mô phỏng trên để xem riêng từng cơ chế.",
    ),
    table: [
      [
        p("Ask", "Lệnh bán"),
        p("Available", "Lượng chờ"),
        p("Fill of 250 buy LO at 21,000", "Khớp với LO mua 250 giá 21.000"),
      ],
      [
        p("Earlier 20,900", "20.900 vào trước"),
        p("100", "100"),
        p("100", "100"),
      ],
      [p("Later 20,900", "20.900 vào sau"), p("200", "200"), p("150", "150")],
      [p("21,100", "21.100"), p("100", "100"), p("0", "0")],
    ],
    example: p(
      "The 250-share LO fully executes at 20,900, gross VND 5,225,000. The later sell leaves 50, and the ask at 21,100 is untouched. Assume these teaching quantities are permitted order quantities in the scenario; the trace is about allocation, not checking lot admissibility.",
      "LO 250 cổ phiếu khớp hết ở 20.900, tổng 5.225.000 đồng. Lệnh bán vào sau còn 50, lệnh giá 21.100 chưa khớp. Giả định lượng của ví dụ hợp lệ; bảng nhằm minh họa phân bổ chứ không kiểm lô.",
    ),
    task: p(
      "Instead submit a buy for 400 at the same 21,000 limit. Find executed quantity, gross value and remainder immediately after matching. What must change before more execution is possible?",
      "Thay bằng lệnh mua 400, vẫn giới hạn 21.000. Tính lượng khớp, giá trị và phần còn lại ngay sau khớp. Cần thay đổi gì để khớp thêm?",
    ),
    answer: p(
      "300 execute at 20,900 for VND 6,270,000. The remaining 100 cannot match at 21,100. If the order still rests, a compatible sale at or below 21,000 can match later, subject to priority.",
      "Khớp 300 ở 20.900, tổng 6.270.000 đồng. Còn 100 không thể khớp ở giá 21.100. Nếu lệnh còn chờ, một lệnh bán phù hợp không vượt 21.000 có thể khớp sau, tùy ưu tiên.",
    ),
    references: [sources.venue],
  }),
  "foundations-application": workshop(
    p(
      "Variation: issuer and original investor in the same offer",
      "Bài mở rộng: công ty và cổ đông cùng bán trong một đợt",
    ),
    p(
      "In a mixed offer, reconcile the allocation separately from the total proceeds. Ignoring fees, price multiplied by all shares tells you what purchasers paid; only new shares change the issuer's outstanding count. Use the stated owner of each block to allocate cash.",
      "Trong đợt bán hỗn hợp, đối chiếu từng phần riêng với tổng số tiền. Bỏ phí, lấy giá nhân toàn bộ số cổ phiếu ra tiền người mua trả; chỉ cổ phiếu mới làm đổi số đang lưu hành. Phân bổ tiền theo người bán của từng phần.",
    ),
    p(
      "At VND 15,000, a company issues 60,000 shares and a shareholder sells 40,000 existing shares. A month later a buyer pays VND 16,000 for 5,000 existing shares. Report gross receipts and the change in shares outstanding.",
      "Ở giá 15.000 đồng, công ty phát hành 60.000 cổ phiếu và cổ đông bán 40.000 cổ phiếu đang nắm. Một tháng sau, người mua trả 16.000 đồng mỗi cổ phiếu cho 5.000 cổ phiếu cũ. Tính số tiền theo người nhận và mức tăng số cổ phiếu lưu hành.",
    ),
    p(
      "The company receives VND 900m, the original selling shareholder VND 600m, and the later seller VND 80m. Outstanding shares rise by 60,000, not 100,000 or 105,000.",
      "Công ty nhận 900 triệu, cổ đông bán trong đợt nhận 600 triệu, người bán ở giao dịch sau nhận 80 triệu đồng. Số cổ phiếu lưu hành tăng 60.000, không phải 100.000 hay 105.000.",
    ),
  ),
  "exchanges-application": workshop(
    p(
      "Variation: reconcile an order and a venue notice",
      "Bài mở rộng: đối chiếu lệnh với thông báo của sở",
    ),
    p(
      "Separate account facts from market-wide events. In this fictional document pack the broker confirms an executed order at 09:44. An exchange notice for the same instrument says trading is suspended from 10:15; a later message shows the unexecuted remainder cancelled at 10:15.",
      "Tách dữ liệu tài khoản khỏi sự kiện toàn thị trường. Trong bộ hồ sơ giả định, công ty chứng khoán xác nhận lệnh đã khớp lúc 09:44. Thông báo của sở ghi mã tạm ngừng từ 10:15; thông báo sau cho thấy phần chưa khớp bị hủy lúc 10:15.",
    ),
    p(
      "Which document supports an executed trade, which supports the market-wide suspension, and which shows the remainder was cancelled? Can the suspension alone show settlement?",
      "Tài liệu nào xác nhận giao dịch đã khớp, tài liệu nào xác nhận ngừng chung, tài liệu nào xác nhận hủy phần còn lại? Việc tạm ngừng có đủ chứng minh đã thanh toán không?",
    ),
    p(
      "Use the 09:44 broker execution, the exchange notice, and the later account message respectively. None alone verifies settlement; check the dated post-trade record. The 10:15 events do not by themselves undo the 09:44 execution.",
      "Lần lượt dùng xác nhận khớp 09:44, thông báo của sở và thông báo sau trong tài khoản. Không tài liệu nào tự xác nhận đã thanh toán; xem hồ sơ sau giao dịch có ngày. Các sự kiện 10:15 không tự hủy giao dịch khớp 09:44.",
    ),
  ),
  "scale-application": workshop(
    p(
      "Variation: compare market size, trading and breadth",
      "Bài mở rộng: so quy mô, giao dịch và độ rộng",
    ),
    p(
      "Use the same dates for valuations and the same period for all traded values. In a two-stock teaching basket, X has 20m shares and goes from VND 10,000 to VND 11,000; Y has 5m shares and goes from VND 20,000 to VND 19,000. On day two only 1,000 X and 500 Y trade, at their closing prices.",
      "Dùng cùng ngày cho vốn hóa và cùng kỳ cho giá trị giao dịch. Trong rổ giả định hai mã, X có 20 triệu cổ phiếu, giá từ 10.000 lên 11.000 đồng; Y có 5 triệu, giá từ 20.000 xuống 19.000 đồng. Ngày hai chỉ 1.000 cổ phiếu X và 500 cổ phiếu Y giao dịch, ở giá đóng cửa.",
    ),
    p(
      "Compute the basket's change in cap, second-day trading value and the share of names that advanced. Explain why these measures give different impressions.",
      "Tính thay đổi vốn hóa rổ, giá trị giao dịch ngày hai và tỷ lệ mã tăng. Giải thích vì sao ba chỉ tiêu cho cảm nhận khác nhau.",
    ),
    p(
      "Cap totals are VND 300bn and VND 315bn, so the change is +VND 15bn. Trades total VND 11m + VND 9.5m = VND 20.5m. One of two names rose. The larger stock drove the capitalization gain even though gains were not broad across this basket.",
      "Vốn hóa từ 300 lên 315 tỷ đồng, tăng 15 tỷ. Giá trị giao dịch 11 triệu + 9,5 triệu = 20,5 triệu. Một trong hai mã tăng. Mã lớn kéo vốn hóa lên dù không phải đa số mã đều tăng.",
    ),
  ),
  "issuance-application": workshop(
    p(
      "Variation: verify an account against a public notice",
      "Bài mở rộng: đối chiếu tài khoản với công bố",
    ),
    p(
      "Use the ACB12501 notice already linked above. For this exercise the broker's official entitlement statement confirms four bonds on the relevant record. The gross schedule and the statement are distinct pieces of evidence.",
      "Dùng thông báo ACB12501 đã dẫn. Trong bài tập, hồ sơ quyền chính thức tại công ty chứng khoán xác nhận bốn trái phiếu theo danh sách. Lịch chi trả gộp và hồ sơ tài khoản là hai bằng chứng riêng.",
    ),
    p(
      "Find the gross payment expected for that account, list the date you would use to query its payment history, and identify one thing you would not infer without the statement.",
      "Tính tiền gộp dự kiến, nêu ngày dùng khi tra lịch sử nhận tiền, và chỉ ra điều không thể suy nếu không có hồ sơ tài khoản.",
    ),
    p(
      "Expected gross cash is VND 224m, scheduled for 26 March 2026. The public notice alone does not establish that the account has four eligible bonds, nor when the individual transfer actually posted.",
      "Tiền gộp dự kiến 224 triệu đồng, theo lịch ngày 26/3/2026. Thông báo công khai riêng lẻ không chứng minh tài khoản có bốn trái phiếu đủ điều kiện hay lúc tiền thực tế được ghi có.",
    ),
  ),
  "trading-application": workshop(
    p(
      "Variation: reconcile partial fill and a holiday",
      "Bài mở rộng: đối chiếu khớp một phần và ngày nghỉ",
    ),
    p(
      "Use the same price levels as above. An accepted buy LO for 200 at 25,000 arrives on Thursday. Assume Friday is an exchange holiday, Monday and Tuesday are open business days, and this illustrative trade follows standard stock T+2.",
      "Dùng các mức giá phía trên. LO mua 200 giá 25.000 được nhận vào thứ Năm. Giả định thứ Sáu thị trường nghỉ, thứ Hai và thứ Ba là ngày làm việc, và giao dịch minh họa áp dụng T+2 cổ phiếu chuẩn.",
    ),
    p(
      "Allocate executions to the two eligible sell orders, compute gross consideration, and give the settlement day under this calendar.",
      "Phân bổ lượng khớp vào hai lệnh bán đủ điều kiện, tính tổng tiền và xác định ngày thanh toán theo lịch.",
    ),
    p(
      "The first sell fills 100; the second fills 100 and leaves 100 in that seller's order. The buyer's 200 are fully matched for VND 4,980,000. Monday is T+1 and Tuesday is T+2 because Friday is excluded.",
      "Lệnh bán trước khớp 100; lệnh sau khớp 100 và còn 100 của bên bán. Bên mua khớp hết 200 với 4.980.000 đồng. Thứ Hai là T+1, thứ Ba là T+2 vì không đếm thứ Sáu.",
    ),
  ),
  "regulation-application": workshop(
    p(
      "Variation: compare a rule in force with a future effective date",
      "Bài mở rộng: so quy định đang áp dụng với ngày hiệu lực trong tương lai",
    ),
    p(
      "The [official December announcement](" +
        securitiesAmendment +
        ") identifies Law 26/2026/QH16 and 1 March 2027 as its effective date. Treat a proposed trade dated 20 February 2027 and one dated 2 March as two separate files.",
      "[Thông tin chính thức tháng 12](" +
        securitiesAmendment +
        ") ghi Luật 26/2026/QH16 và ngày hiệu lực 01/03/2027. Xem lệnh dự kiến ngày 20/02/2027 và ngày 02/03 là hai hồ sơ riêng.",
    ),
    p(
      "What changes in your reading plan? Can you conclude the order is eligible on either day based only on the announcement?",
      "Kế hoạch tra cứu đổi thế nào? Chỉ có thông báo này có kết luận lệnh đủ điều kiện ở một trong hai ngày được không?",
    ),
    p(
      "For the February trade, read the law and operational instruments applicable then; the new act is not yet in force. For March include the new act and transitional provisions and confirm implementing rules. Neither date nor the announcement alone establishes product eligibility.",
      "Với lệnh tháng 2, đọc luật và quy định vận hành đang áp dụng; luật mới chưa hiệu lực. Tháng 3 phải đọc thêm luật mới, chuyển tiếp và quy định thực hiện. Một ngày trên lịch và thông báo không đủ kết luận điều kiện của một sản phẩm.",
    ),
  ),
  "products-application": workshop(
    p(
      "Variation: distinguish three kinds of cash",
      "Bài mở rộng: phân biệt ba loại dòng tiền",
    ),
    p(
      "In a synthetic comparison, an ETF holder pays VND 2.02m for 100 units with NAV of VND 20,000 per unit. A bond pays a coupon of VND 5m. A separate one-contract future is marked five index points against a long position at VND 100,000 per point. Ignore fees and tax.",
      "Trong phép so giả định, nhà đầu tư ETF trả 2,02 triệu cho 100 chứng chỉ, NAV 20.000 đồng/chứng chỉ. Trái phiếu trả lãi 5 triệu. Một vị thế mua hợp đồng tương lai riêng bị biến động bất lợi năm điểm, hệ số 100.000 đồng/điểm. Bỏ thuế và phí.",
    ),
    p(
      "Calculate or classify the three quantities. Which item is a payment under bond terms and which amount depends on the daily futures mark?",
      "Tính hoặc phân loại ba khoản. Khoản nào được trả theo điều khoản trái phiếu và khoản nào phụ thuộc mức đánh giá lại hợp đồng trong ngày?",
    ),
    p(
      "The ETF trade costs VND 2.02m, VND 20,000 above aggregate NAV. VND 5m is coupon cash under the bond terms. The futures mark produces a VND 500,000 loss for the long. The market price, contractual payment and mark-to-market cash effect must not be added as one measure of yield.",
      "Lệnh ETF tốn 2,02 triệu, cao hơn tổng NAV 20.000 đồng. 5 triệu là lãi theo điều khoản trái phiếu. Đánh giá lại hợp đồng làm vị thế mua lỗ 500.000 đồng. Không cộng thị giá, tiền trả theo hợp đồng và lãi lỗ đánh giá lại làm một thước đo lợi suất.",
    ),
  ),
} satisfies Record<string, MarketAddition>;
