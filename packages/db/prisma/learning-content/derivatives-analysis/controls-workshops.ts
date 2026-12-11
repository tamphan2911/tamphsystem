import { p } from "../textbook-path/model";

export const hedgeLedgerWorkshop = p(
  `## Compare a static hedge with a daily rebalanced hedge

A fictional desk writes **100 underlying units** of a European cash-settled call at date 0. Premium is **6 thousand VND per unit**; strike is **100 thousand VND**. The stock pays no dividend. Use the stock price below for share trades and final cash settlement. Short option proceeds arrive before the stock purchase at date 0. There are no option fees, interest or other collateral calls in this exercise. Stock trading costs **0.05 thousand VND per share bought or sold**. Book all results in thousand VND. One option unit corresponds to one share.

| Date | Stock price | Long-call delta per unit |
| --- | ---: | ---: |
| 0 | 100 | 0.50 |
| 1 | 108 | 0.64 |
| 2 | 94 | 0.42 |
| 3, expiry | 101 | Settle the option; liquidate shares |

1. Compare no stock, a static hedge that holds the opening delta shares until expiry, and a dynamic hedge that follows the stated deltas. List stock shares held over each interval and calculate stock P&L, option P&L, costs and net P&L. Use shares held **before** each price move.
2. Calculate the dynamic hedge's net opening cash draw after premium. That opening draw is separately funded. At date 1, the maximum **additional unrestricted cash** available for buying shares and paying fees is **1,500**. Is the target trade fundable? The desk may buy at most the largest whole share count that fits and can sell down to the target at date 2; assume sale receipts can be used immediately. Compute the marked portfolio delta after the funded date-1 trade and redo the final P&L for that path.
3. Explain why comparing the terminal profit on this one path does not identify the best hedge. What would you report alongside net P&L?

::reading-answer
The option pays 1 at expiry, so the short call earns (6−1)×100=**500**. Static stock holdings are 50 throughout; the static gross stock gain is **50**, fees **5.00**, net total **545.00**. No stock earns only the option result, **500.00**.

| Measure | Planned dynamic | Cash-constrained dynamic |
| --- | ---: | ---: |
| Shares after dates 0, 1, 2 | 50, 64, 42 | 50, 63, 42 |
| Stock P&L on 0→1 | +400 | +400 |
| Stock P&L on 1→2 | −896 | −882 |
| Stock P&L on 2→3 | +294 | +294 |
| Total stock P&L | −202 | −188 |
| Share-trading fees | 6.40 | 6.30 |
| Net P&L including short call | 291.60 | 305.70 |

The opening cash draw is 50×100+50×0.05−600=**4,402.50**. The date-1 target needs 14×108.05=**1,512.70**, so **12.70** is missing. Buying 13 shares uses **1,404.65**, leaves 95.35 in the date-1 budget and brings holdings to 63. With short-call delta −64, the portfolio delta is **−1 share equivalent**. Selling 21 at date 2 brings holdings to 42. The dynamic fee changes because 50+13+21+42=126 shares are traded.

The static hedge earns more on this path because trading decisions interact with the path, the short option's nonlinear payoff and fees. It also leaves residual delta of −14 at date 1 and +8 at date 2; it does not maintain the stated delta target. Compare several paths, realized and residual exposures, turnover, and shortfalls by date. A profitable terminal outcome does not fund an earlier trade.
::end-reading-answer`,
  `## So phòng hộ giữ nguyên với phòng hộ điều chỉnh theo từng ngày

Một bàn giao dịch giả định bán quyền mua kiểu châu Âu, thanh toán tiền, ứng với **100 đơn vị cơ sở** ở ngày 0. Phí thu **6 nghìn đồng mỗi đơn vị**; giá thực hiện **100 nghìn đồng**. Cổ phiếu không trả cổ tức. Dùng giá trong bảng để mua bán cổ phiếu và tính thanh toán khi hết hạn. Phí quyền về trước khi mua cổ phiếu ngày 0. Bài này không có phí giao dịch quyền, lãi vốn hay yêu cầu bổ sung bảo đảm. Mỗi cổ phiếu mua hoặc bán mất **0,05 nghìn đồng**. Ghi toàn bộ số tiền theo nghìn đồng. Mỗi đơn vị quyền ứng với một cổ phiếu.

| Ngày | Giá cổ phiếu | Delta mỗi đơn vị quyền mua |
| --- | ---: | ---: |
| 0 | 100 | 0,50 |
| 1 | 108 | 0,64 |
| 2 | 94 | 0,42 |
| 3, hết hạn | 101 | Thanh toán quyền, bán hết cổ phiếu |

1. So ba cách: không mua cổ phiếu; mua đúng lượng theo delta ban đầu rồi giữ; và điều chỉnh theo delta trong bảng. Ghi lượng giữ trong từng khoảng rồi tính lãi lỗ cổ phiếu, lãi lỗ quyền, phí và lãi lỗ ròng. Dùng lượng đã giữ **trước khi giá đổi**.
2. Tính số tiền ròng cần dùng ngày 0 sau khi thu phí quyền. Khoản mở vị thế đã có nguồn riêng. Đến ngày 1 chỉ có thêm **1.500** tiền tự do để mua cổ phiếu và trả phí. Mua đúng lượng mục tiêu có đủ tiền không? Chỉ được mua số nguyên lớn nhất đủ tiền; ngày 2 có thể bán giảm về lượng mục tiêu và dùng ngay tiền bán. Tính delta danh mục sau giao dịch đủ tiền ngày 1 và tính lại lãi lỗ cuối kỳ.
3. Vì sao chỉ so lợi nhuận cuối kỳ trên một đường giá chưa đủ để chọn cách phòng hộ? Bạn sẽ báo thêm gì bên cạnh lãi lỗ ròng?

::reading-answer
Quyền trả 1 vào cuối kỳ, nên bán quyền thu ròng (6−1)×100=**500**. Phòng hộ giữ nguyên 50 cổ phiếu lãi gộp cổ phiếu **50**, phí **5,00**, cộng cả quyền còn **545,00**. Không mua cổ phiếu thì lãi quyền **500,00**.

| Chỉ tiêu | Điều chỉnh theo mục tiêu | Điều chỉnh theo tiền có thật |
| --- | ---: | ---: |
| Số cổ phiếu sau ngày 0, 1, 2 | 50, 64, 42 | 50, 63, 42 |
| Lãi lỗ cổ phiếu từ 0 đến 1 | +400 | +400 |
| Lãi lỗ cổ phiếu từ 1 đến 2 | −896 | −882 |
| Lãi lỗ cổ phiếu từ 2 đến 3 | +294 | +294 |
| Tổng lãi lỗ cổ phiếu | −202 | −188 |
| Phí mua bán cổ phiếu | 6,40 | 6,30 |
| Lãi lỗ ròng gồm cả quyền đã bán | 291,60 | 305,70 |

Ngày 0 cần 50×100+50×0,05−600=**4.402,50**. Đúng mục tiêu ngày 1 cần 14×108,05=**1.512,70**, tức **thiếu 12,70**. Mua 13 cổ phiếu tốn **1.404,65**, dư 95,35 và đưa lượng giữ lên 63. Delta quyền bán ra là −64, nên delta cả danh mục còn **−1 cổ phiếu tương đương**. Sang ngày 2 bán 21 cổ phiếu để còn 42. Tổng lượng mua bán 50+13+21+42=126 nên phí đổi theo.

Giữ nguyên 50 cổ phiếu cho lãi nhiều hơn trên đường giá này do giá đi theo một thứ tự cụ thể, quyền có dòng tiền phi tuyến và điều chỉnh có phí. Cách đó bỏ lại delta −14 ngày 1 và +8 ngày 2; không giữ đúng mục tiêu bù delta. Cần so nhiều đường giá, độ nhạy còn lại, khối lượng giao dịch và thiếu tiền theo từng ngày. Lãi cuối kỳ không đưa tiền về kịp để mua ở ngày trước.
::end-reading-answer`,
);

export const fundingMemoPractice = p(
  `## Recommend a hedge that survives its cash deadline

A producer will sell **120 tonnes** of a fictional crop at 16:00 on day 2, at spot. It can short futures at **20 million VND per tonne** on day 0 and close at 12:00 on day 2, before the sale. Each contract covers **10 tonnes**. The broker holds **6 million VND of initial margin per contract** from day 0 until 17:00 on day 2. Daily variation margin is credited or paid separately and may be withdrawn when credited. There are no intraday calls in this exercise. The round-trip fee is **0.20 million VND per contract**, payable at close. No interest or other costs. The organization starts with **120 million VND** unrestricted and must keep **10 million VND** liquid outside the broker. No additional verified funding arrives before close.

| Input | Path A | Path B |
| --- | ---: | ---: |
| Day-1 futures mark at 12:00 | 21.00 | 19.50 |
| Day-2 futures close at 12:00 | 18.50 | 18.50 |
| Day-2 cash price at 16:00 | 18.00 | 18.00 |

1. For a full 12-contract hedge, compute the daily variation margin, total futures P&L and final combined sale receipts after fees. Then prepare a cash ladder through day 1: on which path is this candidate feasible with the reserve?
2. Choose the largest position that obeys both the reserve on **both** paths and the 120-tonne exposure limit. Under the base terminal prices, evaluate whether your position meets a minimum sales-receipts target of **2,250 million VND** after trading fees. Test again on a third scenario: use path A futures and timing but the day-2 physical spot is **17.50**. Are the cash and revenue targets jointly feasible at the modeled position size in that scenario?
3. Write a three-line recommendation: funded position limit, remaining revenue risk relative to target, and the evidence or sign-off required before exceeding the limit. Treat the full-hedge numbers on the failing path as counterfactual.

::reading-answer
For 12 shorts, day-1 VM equals 120×(20−21)=**−120** on A, and 120×(20−19.50)=**+60** on B. At close the next VM is **+300** on A or **+120** on B. Total futures gain is 180 on either surviving path. Cash sale proceeds are 2,160; minus fees of 2.40 and plus futures gain yields **2,337.60 million VND**. Initial margin of **72** is not a loss deducted from receipts.

The table shows unrestricted cash for 12 contracts, in million VND.

| Cutoff | Path A | Path B |
| --- | ---: | ---: |
| After initial posting | 48 | 48 |
| After paying or receiving day-1 VM | −72 | 108 |
| Amount above or below reserve of 10 | −82 | +98 |

The reserve test on A is 120−n×(6+10)≥10. The largest funded integer is **6 contracts**, since six leaves 24 before reserve and seven leaves just 8. On B and at close, six also stays above reserve. At the close, each contract contributes 10×(20−18.50)−0.20, or 14.80. Sale proceeds of 2,160 plus six times 14.80 give **2,248.80**, **1.20 below** the target. The weaker basis scenario gives **2,188.80**, **61.20 below** the target despite identical day-1 margin. Reaching the target would require at least 7 contracts in the base and 11 under the weaker basis. Neither fits the funded limit.

Recommendation: authorize **no more than six** under current evidenced cash and acknowledge both revenue shortfalls. Do not treat the cash sale, the eventual VM credit or returned initial margin as money available at day 1. Obtain verified earlier funding or approve a revised instrument or target. A seventh contract needs at least **2** additional million available by the day-1 cutoff; eleven would need **66**. Recheck basis and the changed strategy before approval and identify who can approve a breach or reduction.
::end-reading-answer`,
  `## Đề xuất phòng hộ đủ tiền trả đúng hạn

Nhà sản xuất sẽ bán **120 tấn** nông sản giả định lúc 16:00 ngày 2 theo giá giao ngay. Ngày 0 có thể bán hợp đồng tương lai ở **20 triệu đồng/tấn**, rồi đóng vị thế lúc 12:00 ngày 2 trước khi bán hàng. Mỗi hợp đồng ứng với **10 tấn**. Bên môi giới giữ **6 triệu đồng ký quỹ ban đầu mỗi hợp đồng** từ ngày 0 tới 17:00 ngày 2. Tiền lãi lỗ ký quỹ biến đổi được thu hoặc trả riêng hằng ngày, khoản đã ghi có có thể rút. Bài này không gọi thêm ký quỹ trong ngày. Phí cả lượt mở và đóng là **0,20 triệu đồng mỗi hợp đồng**, trả lúc đóng. Không có lãi vốn hay phí khác. Doanh nghiệp có **120 triệu đồng** tiền tự do và phải duy trì **10 triệu đồng** bên ngoài môi giới. Trước lúc đóng không có nguồn bổ sung nào đã xác nhận.

| Đầu vào | Đường A | Đường B |
| --- | ---: | ---: |
| Giá tương lai lúc 12:00 ngày 1 | 21,00 | 19,50 |
| Giá đóng tương lai lúc 12:00 ngày 2 | 18,50 | 18,50 |
| Giá giao ngay lúc 16:00 ngày 2 | 18,00 | 18,00 |

1. Nếu bán đủ 12 hợp đồng, tính tiền biến đổi từng ngày, tổng lãi lỗ tương lai và tổng tiền bán ròng sau phí. Lập bảng tiền đến hết ngày 1: đường nào đủ tiền và giữ được dự trữ?
2. Chọn số hợp đồng lớn nhất vừa không vượt 120 tấn vừa giữ được dự trữ trên **cả hai** đường. Theo giá cuối kỳ cơ sở, kiểm tra có đạt mục tiêu tiền bán ròng ít nhất **2.250 triệu đồng** không. Thử kịch bản thứ ba: giá tương lai và giờ như đường A, nhưng giá bán hàng thật ngày 2 chỉ **17,50**. Quy mô đủ tiền có đồng thời đạt mục tiêu doanh thu trong kịch bản đó không?
3. Viết ba dòng đề xuất: giới hạn quy mô có đủ tiền, phần doanh thu còn thiếu so với mục tiêu, và bằng chứng hoặc phê duyệt cần có trước khi vượt giới hạn. Với đường không đủ tiền, kết quả 12 hợp đồng chỉ là phép tính giả định nếu vẫn giữ được vị thế.

::reading-answer
Bán 12 hợp đồng thì ngày 1 nhận hoặc nộp tiền biến đổi 120×(20−21)=**−120** ở A và 120×(20−19,50)=**+60** ở B. Lúc đóng nhận tiếp **+300** ở A hoặc **+120** ở B. Nếu giữ được đến lúc đóng, tổng lãi tương lai là 180 cả hai đường. Bán hàng thật thu 2.160; cộng lãi và trừ phí 2,40 còn **2.337,60 triệu đồng**. Khoản ký quỹ ban đầu **72** bị giữ tạm thời, không phải lỗ để trừ khỏi tiền bán.

Bảng ghi tiền tự do khi bán 12 hợp đồng, theo triệu đồng.

| Mốc tiền | Đường A | Đường B |
| --- | ---: | ---: |
| Sau ký quỹ ban đầu | 48 | 48 |
| Sau ký quỹ ngày 1 | −72 | 108 |
| So với dự trữ 10 | −82 | +98 |

Ở A, điều kiện là 120−n×(6+10)≥10. Số nguyên lớn nhất đủ tiền là **6 hợp đồng**: bán sáu còn 24 trước khi trừ dự trữ, bán bảy chỉ còn 8. Ở B và lúc đóng, bán sáu vẫn giữ được dự trữ. Mỗi hợp đồng đóng ở mức đã nêu góp 10×(20−18,50)−0,20, tức 14,80. Tiền bán cơ sở là 2.160; cộng sáu lần 14,80 được **2.248,80**, **thiếu 1,20** so với mục tiêu. Nếu giá cơ sở địa phương yếu hơn, chỉ còn **2.188,80**, **thiếu 61,20** dù yêu cầu tiền ngày 1 không đổi. Phải bán ít nhất 7 hợp đồng để đạt mục tiêu cơ sở, hoặc 11 khi chênh lệch giá yếu hơn. Cả hai đều vượt giới hạn đủ tiền.

Đề xuất: giới hạn **sáu hợp đồng** theo nguồn đã xác minh, ghi rõ hai mức hụt doanh thu. Tiền bán hàng, tiền biến đổi lúc đóng và ký quỹ trả lại đều không dùng kịp cho ngày 1. Cần xác nhận vốn về sớm hơn hoặc xin duyệt thay công cụ hay mục tiêu. Để bán bảy cần thêm ít nhất **2** triệu đồng trước giờ chót ngày 1; bán mười một cần thêm **66** triệu. Kiểm tra lại chênh lệch giá và phương án thay đổi trước khi duyệt; chỉ rõ ai được phê duyệt vượt hạn mức hoặc giảm vị thế.
::end-reading-answer`,
);
