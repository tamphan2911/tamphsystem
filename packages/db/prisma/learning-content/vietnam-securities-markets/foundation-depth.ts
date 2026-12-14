import { independentPractice } from "../reading-structure";
import { p } from "../textbook-path/model";
import { marketPdf, vietnamMarketSources } from "./reference";

type Pair = ReturnType<typeof p>;
type Addition = {
  after: Pair;
  practice?: Parameters<typeof independentPractice>[0];
};

export const marketRoadmaps = {
  foundations: p(
    "First trace the provider of funds and the holder of the claim. Next separate issuance from resale by identifying who receives the cash. Read the history timeline last: classify each milestone by market access, new products or infrastructure. In the workshop draw the two cash flows separately; do not add resale proceeds to funds raised.",
    "Trước hết xác định ai cấp vốn và ai nắm quyền đối với dòng tiền. Sau đó phân biệt phát hành và mua bán lại bằng cách tìm người nhận tiền. Đọc dòng thời gian sau cùng: mỗi mốc làm thay đổi khả năng tham gia, sản phẩm hay hạ tầng? Trong bài thực hành, vẽ riêng hai dòng tiền; không cộng tiền mua bán lại vào vốn huy động.",
  ),
  exchanges: p(
    "Start with the institution map. For each body, record whether it supervises, operates a venue, routes orders, or handles post-trade records. Then compare listing and registration for trading, and trace an investor query to the correct notice. The broker's own confirmation and a venue-wide announcement answer different questions.",
    "Bắt đầu từ sơ đồ tổ chức. Với từng đơn vị, ghi rõ họ giám sát, vận hành thị trường, chuyển lệnh hay xử lý sau giao dịch. Sau đó so sánh niêm yết với đăng ký giao dịch và tìm đúng nơi công bố cho từng câu hỏi. Xác nhận của công ty chứng khoán và thông báo chung của sở không trả lời cùng một câu hỏi.",
  ),
  scale: p(
    "Learn the difference between a value measured at a date and transactions accumulated over a period. Use the end-2025 OECD snapshot to compare company count and value, then use quotes and depth to judge a particular order. Finish with index weights; an index can move quite differently from the typical listed stock.",
    "Phân biệt giá trị đo tại một thời điểm với số giao dịch tích lũy trong một kỳ. Dùng số liệu OECD cuối 2025 để so số doanh nghiệp và vốn hóa, rồi dùng giá chào và khối lượng chờ để xét một lệnh cụ thể. Học trọng số chỉ số sau cùng: chỉ số có thể biến động khác hẳn cổ phiếu điển hình.",
  ),
  issuance: p(
    "Distinguish a decision to offer securities from a decision to admit them to trading and from a later disclosure. Sort the evidence by issuer, event, publication date and applicable date. Before calculating an entitlement, establish the event terms and the relevant cut-off from the notices, not from the day you happened to read them.",
    "Phân biệt quyết định chào bán, quyết định đưa chứng khoán vào giao dịch và công bố phát sinh sau đó. Sắp hồ sơ theo tổ chức phát hành, sự kiện, ngày công bố và ngày áp dụng. Trước khi tính quyền, lấy điều khoản và mốc xác định từ thông báo, không lấy ngày tình cờ đọc được tin.",
  ),
  trading: p(
    "Start with venue, instrument and session phase. Read the dated rule comparison before predicting what an order can do. Then use the order book to identify eligible prices and fills, and carry the confirmed trade to the post-trade lesson. In the workshop reconcile matched quantity, cancelled quantity and quantity still resting; settlement does not happen at the moment of matching.",
    "Bắt đầu bằng nơi giao dịch, loại chứng khoán và đợt giao dịch. Đọc bảng quy chế có ghi ngày trước khi dự đoán lệnh. Sau đó dùng sổ lệnh để xác định giá và khối lượng khớp, rồi theo giao dịch đã khớp sang bài xử lý sau giao dịch. Khi làm bài, đối chiếu lượng đã khớp, đã hủy và còn chờ; khớp lệnh chưa phải thanh toán.",
  ),
  regulation: p(
    "For any claim about what is allowed, identify the rule's issuer, the effective date, the product and the investor class. Compare a binding rule with the venue procedure that implements it. Then apply that sequence to the conduct and access cases. Treat a dated classroom scenario as evidence about that date, not permission to place an order today.",
    "Với mỗi câu hỏi về điều được phép, xác định cơ quan ban hành, ngày hiệu lực, loại sản phẩm và nhóm nhà đầu tư. Phân biệt quy định bắt buộc với thủ tục vận hành để thực hiện quy định đó. Dùng trình tự này khi học về hành vi giao dịch và điều kiện tham gia. Một tình huống có ghi ngày không phải căn cứ để đặt lệnh hôm nay.",
  ),
  products: p(
    "Classify the claim before looking at its quoted price. For a bond, trace promised payments and credit risk; for a fund, compare the traded unit with its underlying portfolio; for futures, distinguish margin from the contract's full exposure. The workshop asks for a separate evidence source and access requirement for each instrument.",
    "Xác định quyền của người nắm giữ trước khi xem giá. Với trái phiếu, theo dòng tiền cam kết và rủi ro tín dụng; với quỹ, so chứng chỉ giao dịch với danh mục bên dưới; với hợp đồng tương lai, phân biệt ký quỹ với quy mô vị thế. Trong bài thực hành, tìm riêng nguồn đối chiếu và điều kiện tham gia của từng công cụ.",
  ),
} satisfies Record<string, Pair>;

export const marketDepth = {
  "foundations-primary-secondary": {
    after: p(
      "## Follow the money, then classify the transaction\n\nA security may be newly created or already outstanding. An offering can combine the two, and the fact that both legs appear in one prospectus does not make both proceeds issuer funding. Gross funding is measured before issue expenses; it should not be replaced by the trading value after admission.\n\n| Leg | Shares at VND 18,000 | Who receives the proceeds? | Effect on outstanding shares |\n| --- | ---: | --- | --- |\n| Company creates new shares | 600,000 | Company: VND 10.8bn before expenses | Increases by 600,000 |\n| Founder sells shares already held | 200,000 | Founder: VND 3.6bn before expenses | No increase |\n\nIn this hypothetical mixed offering the sale value is VND 14.4bn, but only VND 10.8bn is capital raised by the issuer. A later price of VND 20,000 changes what another investor might pay, not the earlier cash receipts.\n\n[Read OECD pp. 13–14 (English PDF)](" +
        marketPdf("foundations") +
        ") for how tradable claims help fund firms. Compare the cash flows above with the basic market distinction in [Source](https://openstax.org/books/principles-finance-2e/pages/1-5-markets-and-participants).",
      "## Theo dòng tiền rồi mới phân loại\n\nChứng khoán có thể mới được phát hành hoặc đã lưu hành. Một đợt chào bán có thể gồm cả hai; cùng xuất hiện trong một bản cáo bạch không có nghĩa công ty nhận toàn bộ tiền. Vốn huy động gộp tính trước chi phí phát hành, không lấy giá trị giao dịch sau khi đưa chứng khoán vào thị trường để thay thế.\n\n| Phần chào bán | Số cổ phiếu, giá 18.000 đồng | Ai nhận tiền? | Số cổ phiếu đang lưu hành |\n| --- | ---: | --- | --- |\n| Công ty phát hành mới | 600.000 | Công ty: 10,8 tỷ đồng trước chi phí | Tăng 600.000 |\n| Nhà sáng lập bán cổ phiếu đang nắm | 200.000 | Nhà sáng lập: 3,6 tỷ đồng trước chi phí | Không tăng |\n\nTrong ví dụ giả định, tổng giá trị chào bán là 14,4 tỷ đồng, nhưng công ty chỉ huy động 10,8 tỷ. Nếu giá sau đó lên 20.000 đồng, người mua tiếp theo có thể trả giá khác; khoản đã thu trước đó không đổi.\n\n[Đọc OECD tr. 13–14 (PDF tiếng Anh)](" +
        marketPdf("foundations") +
        ") về cách chứng khoán giúp doanh nghiệp huy động vốn. Đối chiếu hai dòng tiền trên với cách phân loại cơ bản ở [Source](https://openstax.org/books/principles-finance-2e/pages/1-5-markets-and-participants).",
    ),
    practice: [
      p(
        "An offering at VND 25,000 consists of 400,000 newly issued shares and 100,000 shares sold by an existing investor. Later, 10,000 of the shares trade at VND 28,000. Ignore costs. Report the issuer's gross proceeds, the original investor's proceeds from the offering, and the value of the later trade.",
        "Một đợt chào bán giá 25.000 đồng gồm 400.000 cổ phiếu phát hành thêm và 100.000 cổ phiếu của nhà đầu tư cũ. Sau đó 10.000 cổ phiếu được mua bán lại với giá 28.000 đồng. Bỏ qua chi phí. Tính số tiền công ty huy động, số tiền nhà đầu tư cũ thu trong đợt chào bán và giá trị giao dịch sau đó.",
      ),
      p(
        "The issuer receives VND 10bn and the selling investor receives VND 2.5bn at the offering. The later trade is worth VND 280m, paid by the buyer to the later seller. It neither funds the issuer again nor increases shares outstanding.",
        "Công ty nhận 10 tỷ đồng, nhà đầu tư bán cổ phiếu nhận 2,5 tỷ từ đợt chào bán. Giao dịch sau trị giá 280 triệu đồng, người mua trả cho người bán lúc đó. Công ty không nhận thêm vốn và số cổ phiếu lưu hành không tăng.",
      ),
    ],
  },
  "scale-capitalization": {
    after: p(
      "## Compare counts and values at the same date\n\nCapitalization is a stock measured at a date: multiply the price by the number of shares outstanding for each included firm, then add across the stated population. Trading value is a flow over a period. If no new shares are issued, a price change can raise capitalization even while the company receives no cash.\n\n| Venue | Companies | Median capitalization per company (USD million) |\n| --- | ---: | ---: |\n| HOSE | 401 | 60 |\n| HNX | 302 | 9 |\n| UPCoM | 851 | 5 |\n\n**Read the comparison:** UPCoM has the most companies in the end-2025 OECD sample, but the smallest typical company by this measure. A median is not a total, nor can you recover the total by multiplying the company count by the median. The OECD figures are a dated snapshot, not current counts or examples of liquidity. [Download the source excerpt (English PDF)](" +
        marketPdf("scale") +
        ") · [Source](" +
        vietnamMarketSources.oecd +
        "), figure 1.13.",
      "## So số lượng và giá trị tại cùng thời điểm\n\nVốn hóa là giá trị tại một ngày: lấy thị giá nhân số cổ phiếu đang lưu hành của từng công ty, rồi cộng trong phạm vi đã chọn. Giá trị giao dịch là số tiền cộng dồn trong một kỳ. Nếu không phát hành thêm, giá tăng vẫn có thể làm vốn hóa tăng dù công ty không thu thêm đồng nào.\n\n| Nơi giao dịch | Số công ty | Vốn hóa trung vị mỗi công ty (triệu USD) |\n| --- | ---: | ---: |\n| HOSE | 401 | 60 |\n| HNX | 302 | 9 |\n| UPCoM | 851 | 5 |\n\n**Đọc bảng:** UPCoM có nhiều công ty nhất trong số liệu OECD cuối 2025, nhưng quy mô công ty điển hình theo chỉ tiêu này nhỏ nhất. Trung vị không phải tổng; không thể nhân số công ty với trung vị để tìm tổng vốn hóa. Đây là số liệu tại một thời điểm, không phải số cập nhật hôm nay hay thước đo thanh khoản. [Tải phần trích (PDF tiếng Anh)](" +
        marketPdf("scale") +
        ") · [Source](" +
        vietnamMarketSources.oecd +
        "), hình 1.13.",
    ),
    practice: [
      p(
        "A company has 80 million shares outstanding. Its closing price goes from VND 20,000 to VND 22,000. Report the change in market cap and explain why it is neither cash raised nor daily trading value.",
        "Công ty có 80 triệu cổ phiếu lưu hành. Giá đóng cửa tăng từ 20.000 lên 22.000 đồng. Tính mức thay đổi vốn hóa và giải thích vì sao đó không phải tiền huy động hoặc giá trị giao dịch trong ngày.",
      ),
      p(
        "Capitalization rises from VND 1,600bn to VND 1,760bn, an increase of VND 160bn. This reprices all outstanding shares; it is not proceeds from new shares. Trading value would require the quantity and price of each executed trade.",
        "Vốn hóa tăng từ 1.600 lên 1.760 tỷ đồng, tức tăng 160 tỷ. Phép tính định giá lại toàn bộ cổ phiếu lưu hành, không phải thu từ cổ phiếu mới. Muốn tính giá trị giao dịch phải có giá và lượng của các giao dịch đã khớp.",
      ),
    ],
  },
  "scale-liquidity": {
    after: p(
      "## Spread, depth and the price of a larger order\n\nThe bid is the best currently displayed buying price; the ask is the best currently displayed selling price. Their difference is the quoted spread. Depth tells you how much is displayed at each price. A narrow spread only describes the first available prices: if the best ask has little quantity, a larger buy can reach the next ask. A high historical turnover ratio does not guarantee deep quotes now.\n\n| Ask price (VND/share) | Displayed shares | Shares taken by an immediate buy of 500 | Value (VND) |\n| ---: | ---: | ---: | ---: |\n| 20,100 | 200 | 200 | 4,020,000 |\n| 20,200 | 400 | 300 | 6,060,000 |\n\nAssume an unchanged hypothetical book, a best bid of VND 20,000, and a buy instruction that allows both prices. The quoted spread is VND 100, but the size-weighted execution price is VND 10,080,000 / 500 = VND 20,160. A last trade at VND 20,100 would not predict this larger fill. Use the later order-book lab for venue rules; the table isolates depth, not order eligibility.",
      "## Chênh lệch giá chào, độ sâu và chi phí của lệnh lớn\n\nGiá mua tốt nhất là mức mua cao nhất đang hiển thị; giá bán tốt nhất là mức bán thấp nhất đang hiển thị. Hiệu hai giá là chênh lệch giá chào mua–bán. Độ sâu cho biết mỗi mức giá có bao nhiêu cổ phiếu đang chờ. Chênh lệch nhỏ chỉ mô tả hai mức giá đứng đầu: nếu lượng chờ bán ở mức thấp nhất ít, lệnh mua lớn có thể phải khớp ở mức tiếp theo. Tỷ lệ giao dịch cao của kỳ trước không bảo đảm sổ lệnh hiện tại dày.\n\n| Giá chào bán (đồng/cổ phiếu) | Lượng chờ bán | Lượng khớp khi mua ngay 500 cổ phiếu | Thành tiền (đồng) |\n| ---: | ---: | ---: | ---: |\n| 20.100 | 200 | 200 | 4.020.000 |\n| 20.200 | 400 | 300 | 6.060.000 |\n\nGiả sử sổ lệnh minh họa không thay đổi, giá mua tốt nhất là 20.000 đồng và lệnh mua chấp nhận cả hai mức bán. Chênh lệch giá chào là 100 đồng, nhưng giá khớp bình quân theo lượng là 10.080.000 / 500 = 20.160 đồng. Giá khớp gần nhất ở 20.100 đồng không cho biết kết quả của lệnh lớn. Bảng chỉ minh họa độ sâu; quy chế và điều kiện lệnh học ở phần sổ lệnh.",
    ),
    practice: [
      p(
        "Using the same unchanged book, buy 300 shares with a price limit of VND 20,100. How many shares can fill immediately? Explain why the outcome differs from the 500-share worked example.",
        "Giữ nguyên sổ lệnh trên, đặt mua 300 cổ phiếu với giới hạn 20.100 đồng. Bao nhiêu cổ phiếu có thể khớp ngay? Giải thích vì sao kết quả khác ví dụ mua 500 cổ phiếu.",
      ),
      p(
        "Only 200 shares can fill, all at VND 20,100. The next 400 shares are quoted at VND 20,200, above the limit. The unfilled 100 shares are not an immediate purchase; check the specified order rules to decide whether they rest or are cancelled.",
        "Chỉ 200 cổ phiếu có thể khớp, đều giá 20.100 đồng. Lượng 400 ở mức 20.200 cao hơn giá giới hạn. 100 cổ phiếu còn lại chưa mua được ngay; xem quy chế của loại lệnh để biết phần đó chờ hay bị hủy.",
      ),
    ],
  },
  "scale-index": {
    after: p(
      "## Why the index can rise while most stocks fall\n\nAn index tracks a defined basket using a stated weighting and calculation method. Its level is in points, not VND. A capitalization-weighted index gives larger companies more influence. Some index families adjust weights for investable float or impose caps; do not infer the weighting rule from the name of the index. The contribution calculation below uses opening weights, simple one-period returns, and no constituent or divisor changes. It is illustrative, not a formula for a particular Vietnam index.\n\n| Stock | Opening weight | Price return | Contribution |\n| --- | ---: | ---: | ---: |\n| A | 60% | +4% | +2.4 points of percentage return |\n| B | 25% | −2% | −0.5 |\n| C | 15% | −2% | −0.3 |\n\nSum the contributions: the weighted basket rises 1.6% even though two out of three shares fall. An equally weighted basket of these three has a return of 0%. The index, the equal-weight average and the fraction of stocks rising describe different things.\n\n[Read OECD pp. 24–27 (English PDF)](" +
        marketPdf("scale") +
        ") for the concentration and market composition behind such comparisons.",
      "## Vì sao chỉ số tăng trong khi phần lớn cổ phiếu giảm?\n\nChỉ số theo dõi một rổ xác định, với cách tính và trọng số đã công bố. Mức chỉ số tính bằng điểm, không phải đồng. Chỉ số theo vốn hóa chịu ảnh hưởng nhiều hơn từ công ty lớn. Một số bộ chỉ số điều chỉnh theo lượng cổ phiếu tự do chuyển nhượng hoặc khống chế tỷ trọng; không suy ra quy tắc chỉ từ tên. Phép tính dưới đây dùng trọng số đầu kỳ, tỷ suất sinh lời một kỳ và giả định không đổi thành phần hay số chia. Đây không phải công thức tính một chỉ số Việt Nam cụ thể.\n\n| Cổ phiếu | Trọng số đầu kỳ | Mức đổi giá | Đóng góp (điểm phần trăm) |\n| --- | ---: | ---: | ---: |\n| A | 60% | +4% | +2,4 |\n| B | 25% | −2% | −0,5 |\n| C | 15% | −2% | −0,3 |\n\nCộng các phần đóng góp: rổ tăng 1,6% dù hai trong ba cổ phiếu giảm. Nếu chia đều trọng số, rổ không đổi. Mức thay đổi của chỉ số, trung bình chia đều và tỷ lệ cổ phiếu tăng giá là ba thông tin khác nhau.\n\n[Đọc OECD tr. 24–27 (PDF tiếng Anh)](" +
        marketPdf("scale") +
        ") để đối chiếu mức độ tập trung và cơ cấu thị trường.",
    ),
    practice: [
      p(
        "Hold weights fixed. Change A's return to +1% while B and C still fall 2%. Find the basket return and compare it with the proportion of stocks falling.",
        "Giữ nguyên trọng số. Cho A tăng 1% còn B và C vẫn giảm 2%. Tính mức đổi của rổ và so với tỷ lệ cổ phiếu giảm.",
      ),
      p(
        "Contributions are +0.6, −0.5 and −0.3 percentage points, so the basket falls 0.2%. Two thirds of stocks still fall. Breadth did not change; the largest stock's contribution did.",
        "Đóng góp lần lượt +0,6, −0,5 và −0,3 điểm phần trăm nên rổ giảm 0,2%. Hai phần ba số cổ phiếu vẫn giảm. Độ rộng không đổi; phần đóng góp của cổ phiếu có tỷ trọng lớn nhất đã thay đổi.",
      ),
    ],
  },
  "trading-post-trade": {
    after: p(
      "## Match, clear, settle: different evidence at each step\n\nMatching fixes the executed quantity and price. Clearing determines the obligations that arise from executions under the applicable arrangements. Settlement is completion of the securities and cash transfers. A confirmation of execution is not the same as a confirmation that securities are available to move. Use the broker's account record and the applicable VSDC procedure to resolve the second question.\n\n| Stage | Evidence a learner should look for | What it does not establish |\n| --- | --- | --- |\n| Match | Execution ID, time, price and quantity | That cash and securities have settled |\n| Clear | Securities and cash obligations for members | That the client's position is unrestricted |\n| Settle | Completed transfer records | That the remainder of the order executed |\n\nSuppose 400 shares execute at VND 25,000 on a 600-share order, excluding fees. The execution corresponds to VND 10m in purchase value. The remaining 200 shares do not create a purchase obligation unless they later execute. After the match, check the broker for the order remainder and the post-trade record separately. [Source](" +
        vietnamMarketSources.vsdc +
        ") · Use the procedure applicable to the instrument and transaction date.",
      "## Khớp lệnh, bù trừ, thanh toán: mỗi bước cần một chứng từ khác\n\nKhớp lệnh xác lập giá và khối lượng đã giao dịch. Bù trừ xác định nghĩa vụ phát sinh từ giao dịch theo cơ chế áp dụng. Thanh toán hoàn tất việc chuyển tiền và chứng khoán. Xác nhận khớp lệnh không đồng nghĩa chứng khoán đã sẵn sàng để chuyển tiếp. Muốn biết việc đó, cần xem hồ sơ tài khoản ở công ty chứng khoán và quy trình VSDC áp dụng.\n\n| Bước | Bằng chứng cần xem | Chưa thể kết luận |\n| --- | --- | --- |\n| Khớp | Mã giao dịch, thời gian, giá, số lượng | Tiền và chứng khoán đã thanh toán |\n| Bù trừ | Nghĩa vụ tiền và chứng khoán của thành viên | Tài khoản khách không còn hạn chế |\n| Thanh toán | Hồ sơ xác nhận chuyển giao hoàn tất | Phần còn lại của lệnh đã khớp |\n\nGiả sử lệnh mua 600 cổ phiếu khớp 400 cổ phiếu ở giá 25.000 đồng, bỏ qua phí. Giá trị đã khớp là 10 triệu đồng. Phần 200 chưa khớp không phát sinh nghĩa vụ mua, trừ khi khớp tiếp. Hãy xem riêng trạng thái phần lệnh còn lại và hồ sơ sau giao dịch. [Source](" +
        vietnamMarketSources.vsdc +
        ") · Tra quy trình đúng loại chứng khoán và ngày giao dịch.",
    ),
    practice: [
      p(
        "The broker shows one execution and then cancels the remainder. Which quantities should the student record for order status and for the resulting purchase obligation?",
        "Công ty chứng khoán ghi nhận một lần khớp rồi hủy phần còn lại. Ghi khối lượng nào vào trạng thái lệnh, khối lượng nào vào nghĩa vụ mua?",
      ),
      p(
        "Record 400 executed, 200 cancelled, zero still resting. The resulting purchase obligation concerns 400 shares and VND 10m before fees. Cancellation of the remainder did not undo the matched trade.",
        "Ghi 400 đã khớp, 200 đã hủy, không còn chờ. Nghĩa vụ mua phát sinh cho 400 cổ phiếu và 10 triệu đồng trước phí. Hủy phần còn lại không hủy giao dịch đã khớp.",
      ),
    ],
  },
} satisfies Record<string, Addition>;
