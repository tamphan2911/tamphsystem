import { p } from "../textbook-path/model";

export const rebalanceWorkshop = p(
  `## Restore the stock weight without leaving a cash deficit

At the 30 June close a fictional account holds only stocks and bonds. Before 30 June it held 55% stocks on target; no tactical tilt was authorized. Use the marks in the table through completion of the modeled rebalance. Assume sale proceeds can fund the purchase as modeled and that trades can be sized fractionally. Ignore spreads, taxes and other costs; the fee is charged on both gross orders. Compute using full precision.

| Input | Value |
| --- | ---: |
| Stocks (million VND) | 650 |
| Bonds (million VND) | 350 |
| Starting cash and external flows | 0 |
| Strategic stock target | 55% |
| Permitted stock band, endpoints included | 50%–60% |
| Fee per order | 0.25% of gross value |
| Gross two-way trading cap at this review | 12% of pre-trade value |

1. Show the current stock weight, the drift relative to target, and the breach above the upper limit. Write a sentence explaining why this does not require changing the strategic target.
2. Policy permits either a trade to the upper edge or a full reset to target if feasible. In two spreadsheet columns or by hand, calculate the gross stock sale and gross bond purchase for each. Reconcile sale proceeds, purchase spending, total fee, ending asset values, total NAV (net asset value) and ending cash. Check that you reach the intended stock weight.
3. Report gross two-way and half-gross turnover against the same pre-trade NAV. Which option can you approve under the 12% cap? State why the permitted alternative could breach again sooner. Explain what to check if orders cannot be sized fractionally.

::reading-answer
The current stock weight is **65%**: 10 percentage points above target and 5 points above the ceiling. Market-value drift is a reason to restore compliance, not to revise an approved target.

Let S be the gross sale and k = (1−0.0025)/(1+0.0025). The bond purchase B is k×S, because the net proceeds S×(1−0.0025) must equal the all-in purchase B×(1+0.0025). After the sale and purchase, NAV is 1,000−S+B. For the desired stock weight w, solve 650−S = w×(1,000−S+k×S). This gives S=(650−1,000×w)/(1−w×(1−k)).

| Result | To 60% ceiling | To 55% target |
| --- | ---: | ---: |
| Gross stock sale (million VND) | 50.150075 | 100.275069 |
| Gross bond purchase (million VND) | 49.899950 | 99.774944 |
| Net sale cash = all-in purchase spending | 50.024700 | 100.024381 |
| Total fees (million VND) | 0.250125 | 0.500125 |
| Ending stocks (million VND) | 599.849925 | 549.724931 |
| Ending bonds (million VND) | 399.899950 | 449.774944 |
| Ending NAV (million VND) | 999.749875 | 999.499875 |
| Ending cash (million VND) | 0 | 0 |
| Ending stock weight | 60% | 55% |
| Gross two-way traded value / 1,000 | 10.0050% | 20.0050% |
| Half-gross traded value / 1,000 | 5.0025% | 10.0025% |

Both are weight-compliant before rounding; only the **60% reset** meets the gross two-way cap. One cannot use half-gross turnover to certify a two-way cap. The edge leaves essentially no cushion against a further relative gain in stocks. In practice, test executable prices, trade sizes, settlement and a feasible inside-the-band buffer or seek authority if exact sizing is impossible. The table is rounded for display, not for sizing actual orders.
::end-reading-answer`,
  `## Đưa cổ phiếu về trong biên mà không để thiếu tiền

Cuối ngày 30/6, một tài khoản giả định chỉ nắm cổ phiếu và trái phiếu. Trước đó tỷ trọng cổ phiếu đúng mục tiêu 55%, không có điều chỉnh chiến thuật được duyệt. Giữ giá trong bảng không đổi cho đến khi hoàn tất giao dịch trong mô hình. Giả sử tiền bán dùng được để thanh toán lệnh mua và có thể chia nhỏ quy mô lệnh. Bỏ qua chênh lệch giá mua bán, thuế và các chi phí khác; cả lệnh bán lẫn lệnh mua đều tính phí. Dùng số chưa làm tròn khi tính.

| Dữ liệu | Giá trị |
| --- | ---: |
| Cổ phiếu (triệu đồng) | 650 |
| Trái phiếu (triệu đồng) | 350 |
| Tiền mặt đầu kỳ và dòng tiền từ bên ngoài | 0 |
| Tỷ trọng cổ phiếu mục tiêu | 55% |
| Biên cổ phiếu, chấp nhận hai đầu mút | 50%–60% |
| Phí mỗi lệnh | 0,25% giá trị gộp |
| Giới hạn giao dịch hai chiều tại lần rà soát | 12% giá trị trước giao dịch |

1. Tính tỷ trọng cổ phiếu hiện tại, mức lệch khỏi mục tiêu và mức vượt trần. Viết một câu giải thích vì sao chưa cần thay đổi tỷ trọng chiến lược.
2. Nếu làm được, chính sách cho phép đưa về trần hoặc về đúng mục tiêu. Dùng hai cột trong bảng tính hoặc tính tay: tìm giá trị gộp bán cổ phiếu và mua trái phiếu của mỗi phương án. Đối chiếu tiền bán, tổng tiền trả khi mua, tổng phí, giá trị từng nhóm tài sản cuối kỳ, giá trị tài sản ròng (NAV) và tiền mặt còn lại. Kiểm tra đã về đúng tỷ trọng dự kiến chưa.
3. Tính tỷ lệ giao dịch hai chiều và tỷ lệ lấy một nửa giá trị hai chiều, cùng chia cho NAV trước giao dịch. Phương án nào đạt giới hạn 12%? Vì sao phương án được phép có thể sớm vượt biên trở lại? Cần kiểm tra gì nếu không thể chia nhỏ lệnh?

::reading-answer
Tỷ trọng cổ phiếu hiện tại là **65%**, cao hơn mục tiêu 10 điểm phần trăm và vượt trần 5 điểm. Sai lệch tỷ trọng do giá là lý do để đưa danh mục về giới hạn, không phải để sửa mục tiêu đã được phê duyệt.

Gọi S là giá trị gộp bán và k = (1−0,0025)/(1+0,0025). Giá trị gộp mua trái phiếu B bằng k×S vì tiền bán thu ròng S×(1−0,0025) phải bằng tổng tiền trả khi mua B×(1+0,0025). Sau khi bán và mua, NAV là 1.000−S+B. Gọi w là tỷ trọng cổ phiếu cần đạt, giải 650−S = w×(1.000−S+k×S). Suy ra S=(650−1.000×w)/(1−w×(1−k)).

| Kết quả | Về trần 60% | Về mục tiêu 55% |
| --- | ---: | ---: |
| Giá trị gộp bán cổ phiếu (triệu đồng) | 50,150075 | 100,275069 |
| Giá trị gộp mua trái phiếu (triệu đồng) | 49,899950 | 99,774944 |
| Tiền bán thu ròng = tổng tiền trả khi mua | 50,024700 | 100,024381 |
| Tổng phí (triệu đồng) | 0,250125 | 0,500125 |
| Cổ phiếu cuối kỳ (triệu đồng) | 599,849925 | 549,724931 |
| Trái phiếu cuối kỳ (triệu đồng) | 399,899950 | 449,774944 |
| NAV cuối kỳ (triệu đồng) | 999,749875 | 999,499875 |
| Tiền mặt cuối kỳ (triệu đồng) | 0 | 0 |
| Tỷ trọng cổ phiếu cuối kỳ | 60% | 55% |
| Giá trị giao dịch hai chiều / 1.000 | 10,0050% | 20,0050% |
| Một nửa giá trị hai chiều / 1.000 | 5,0025% | 10,0025% |

Tính từ số chưa làm tròn, cả hai đạt yêu cầu về tỷ trọng, nhưng chỉ **đưa về 60%** mới đạt giới hạn giao dịch hai chiều. Không được dùng số đã chia đôi để kiểm tra giới hạn hai chiều. Ở ngay mép, cổ phiếu chỉ cần tăng thêm so với trái phiếu là có thể vượt trần. Trong thực tế, kiểm tra mức giá có thể khớp, bước khối lượng, lịch thanh toán và khả năng đưa tỷ trọng vào sâu hơn trong biên. Nếu không thể chọn quy mô phù hợp, báo người có thẩm quyền. Các số trong bảng đã làm tròn để trình bày, không dùng trực tiếp để đặt lệnh.
::end-reading-answer`,
);

export const flowPractice = p(
  `## Can today's deposit settle the breach? Record a separate trade's shortfall.

A different account holds stocks worth **650 million VND** and bonds worth **350 million VND**, with no cash. There is a stock ceiling of **60% inclusive**. The breach must be cured by 12:00, with no exception in force. At the 09:00 valuation, a **100 million VND** contribution is promised. If it arrives, use it all for bonds including a **0.25%** fee on the gross purchase. Assume unchanged marks and immediate execution and settlement of that purchase; no other costs.

| Contribution scenario | When cash becomes available |
| --- | --- |
| A | 10:00 that day |
| B | 14:00 that day |

1. How much gross bond value does the deposit buy? Compute fee, ending NAV and stock weight. What is the minimum available deposit that would cure the breach via this route? Give a cash identity.
2. For each timing scenario, decide whether you can rely on the transfer to meet the noon deadline. Report what you would do before noon if it will arrive late; do not assume a new deadline.
3. **A separate order, not part of this account:** a manager decides to buy 5,000 shares when the decision price is 40,000 VND per share. Only 4,000 shares execute, averaging 40,200 VND; the mark at the evaluation cutoff is 40,500 VND, with 0.10 million VND in explicit fees. Break the buy shortfall into fill slippage, unfilled opportunity cost and fees. Which of these cash entries would the broker actually charge as a separate fee?

::reading-answer
The gross purchase is **99.7506 million VND**, because it plus its fee must be 100. The fee is **0.2494 million**. NAV after fees is 1,000 + 100 − 0.2494 = **1,099.7506 million**, making the stock weight **59.10%**. For 60%, the bond holding must grow by at least 650/0.60−1,000 = 83.3333… million. Fund that amount plus fee: (650/0.60−1,000)×1.0025 = **83.541666… million VND** (round up to 83,541,667 VND if using whole VND). Ending cash = deposit − gross purchase − fee = 0.

Scenario A can cure by noon once the cash settles and the assumed purchase is completed. Scenario B cannot cure by noon using the transfer. Confirm the late receipt and arrange a permitted trade based on available funds or escalate before noon for an authorized decision; record the 09:00 breach. Do not declare compliance because money is expected later.

| Separate shortfall component | Calculation | Cost (million VND) |
| --- | --- | ---: |
| Fill slippage | 4,000 × (40,200−40,000) | 0.80 |
| Unfilled opportunity cost | 1,000 × (40,500−40,000) | 0.50 |
| Explicit fees | Stated amount | 0.10 |
| Total shortfall | Sum | 1.40 |

Only **0.10 million** is a separately charged fee. Fill slippage measures the difference already reflected in the actual purchase price; the missed shares produce no debit. Do not deduct 1.40 million from the portfolio in the first part or book the slippage twice in the second.
::end-reading-answer`,
  `## Tiền nộp có về kịp để xử lý vượt biên không? Đo thêm chi phí một lệnh riêng.

Một tài khoản khác có **650 triệu đồng** cổ phiếu và **350 triệu đồng** trái phiếu, không giữ tiền mặt. Trần cổ phiếu là **60%, chấp nhận đúng 60%**. Danh mục phải trở lại trong biên chậm nhất lúc 12 giờ, chưa có ngoại lệ. Khi định giá lúc 9 giờ, bên góp vốn báo sẽ nộp **100 triệu đồng**. Nếu tiền về, dùng hết để mua trái phiếu và trả phí **0,25%** trên giá trị gộp mua. Giả sử giá không đổi, lệnh mua khớp và thanh toán ngay, không có phí khác.

| Kịch bản nộp tiền | Khi tiền có thể sử dụng |
| --- | --- |
| A | 10 giờ cùng ngày |
| B | 14 giờ cùng ngày |

1. Tiền nộp mua được bao nhiêu trái phiếu theo giá trị gộp? Tính phí, NAV cuối và tỷ trọng cổ phiếu. Khoản nộp tối thiểu để xử lý vượt biên theo cách này là bao nhiêu? Viết đẳng thức đối chiếu tiền mặt.
2. Với mỗi giờ nhận tiền, cho biết có thể dùng khoản nộp để xử lý kịp trước 12 giờ hay không. Nếu tiền về muộn, trước 12 giờ bạn sẽ làm gì? Không tự dời hạn.
3. **Một lệnh khác, không thuộc tài khoản trên:** người quản lý quyết định mua 5.000 cổ phiếu khi giá 40.000 đồng/cổ phiếu. Lệnh chỉ khớp 4.000 cổ phiếu, giá bình quân 40.200 đồng; giá tại lúc chốt đánh giá là 40.500 đồng. Phí ghi riêng 0,10 triệu đồng. Tính chênh lệch giá phần đã khớp, chi phí cơ hội phần chưa khớp và tổng chi phí thực thi. Trong ba thành phần, khoản nào thực sự bị thu riêng như phí?

::reading-answer
Giá trị gộp mua trái phiếu là **99,7506 triệu đồng**, vì tiền mua cộng phí phải vừa đúng 100. Phí là **0,2494 triệu đồng**. NAV sau phí bằng 1.000 + 100 − 0,2494 = **1.099,7506 triệu đồng**; tỷ trọng cổ phiếu còn **59,10%**. Để về 60%, giá trị trái phiếu cần tăng ít nhất 650/0,60−1.000 = 83,3333… triệu đồng. Cộng phí vào nhu cầu nộp: (650/0,60−1.000)×1,0025 = **83,541666… triệu đồng** (nếu dùng đồng nguyên, làm tròn lên 83.541.667 đồng). Tiền mặt cuối = tiền nộp − giá trị gộp mua − phí = 0.

Kịch bản A có thể xử lý kịp khi tiền đã về và lệnh mua hoàn tất theo giả định. Kịch bản B không thể dựa vào khoản nộp để xử lý trước 12 giờ. Xác nhận việc tiền về muộn rồi bố trí giao dịch được phép bằng nguồn tiền sẵn có, hoặc báo người có thẩm quyền quyết định trước 12 giờ. Ghi nhận lần vượt biên lúc 9 giờ. Không kết luận đã đạt yêu cầu chỉ vì dự kiến sẽ nhận tiền.

| Thành phần chi phí của lệnh riêng | Cách tính | Chi phí (triệu đồng) |
| --- | --- | ---: |
| Chênh lệch giá phần đã khớp | 4.000 × (40.200−40.000) | 0,80 |
| Chi phí cơ hội phần chưa khớp | 1.000 × (40.500−40.000) | 0,50 |
| Phí ghi riêng | Số tiền đề bài cho | 0,10 |
| Tổng chi phí thực thi | Cộng ba phần | 1,40 |

Chỉ **0,10 triệu đồng** bị thu riêng như phí. Chênh lệch phần khớp đã nằm trong giá mua thực tế, còn phần chưa khớp không phát sinh khoản trừ tiền. Không trừ 1,40 triệu khỏi danh mục ở phần đầu, và không tính hai lần chênh lệch giá ở lệnh riêng.
::end-reading-answer`,
);
