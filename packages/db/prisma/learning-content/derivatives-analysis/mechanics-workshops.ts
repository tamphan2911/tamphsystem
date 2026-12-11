import { p } from "../textbook-path/model";

export const forwardWorkshop = p(
  `## Match the forward to part of the invoice

On day D a fictional Vietnamese importer agrees to buy USD 100,000 forward at 25,050 VND per USD for delivery on day D+30 at 09:00. The company owes a supplier USD 150,000 at 12:00 that same day. It buys any uncovered dollars at 09:00 spot. The forward has no initial cash payment in this exercise. Assume both sides perform and ignore fees, interest and credit losses.

| Final scenario | Spot at 09:00 (VND per USD) |
| --- | ---: |
| Stronger USD | 25,500 |
| Weaker USD | 24,500 |

1. Identify the importer's forward side and USD amount still exposed. For each spot, compute the VND needed if the entire invoice were bought at spot and if the partial physical forward is used. Label all cash amounts in million VND.
2. Compute the long forward's terminal economic advantage versus spot on the covered amount. Cross-check the combined VND cost by subtracting that advantage from the unhedged cost. Explain why the advantage is not a second cheque in the physical delivery case.
3. In a separate variation, the contract pays the net VND difference at 15:00 and never delivers USD. With the supplier deadline unchanged, how many USD must Treasury arrange by noon? State whether it can use the afternoon settlement as noon funding.

::reading-answer
The firm is long USD 100,000 forward, leaving USD 50,000 exposed. Physical delivery uses **2,505 million VND** and supplies USD 100,000. The rest is bought in the spot market.

| Spot (VND/USD) | All at spot (million VND) | Uncovered spot purchase | Total with physical forward | Long advantage versus spot |
| --- | ---: | ---: | ---: | ---: |
| 25,500 | 3,825 | 1,275 | 3,780 | +45 |
| 24,500 | 3,675 | 1,225 | 3,730 | −55 |

The effective cost difference is Q×(S−K) on the covered USD 100,000. For example, 3,675−(−55)=3,730: the forward is unfavorable versus cheap spot, but it protected the covered portion in the other scenario. The physical cash outlay already embodies the agreed rate. Adding the payoff again would double count. With net settlement only, Treasury must separately arrange **USD 150,000 by noon**. The net amount at 15:00 might affect overall economics but cannot fund the earlier invoice without a different verified cash source.
::end-reading-answer`,
  `## Ghép hợp đồng kỳ hạn với phần hóa đơn cần phòng hộ

Ngày D, một nhà nhập khẩu giả định ở Việt Nam ký mua kỳ hạn 100.000 USD theo tỷ giá 25.050 đồng/USD, giao lúc 9 giờ ngày D+30. Công ty phải trả nhà cung cấp 150.000 USD lúc 12 giờ cùng ngày. Phần USD chưa được phòng hộ sẽ mua theo tỷ giá giao ngay lúc 9 giờ. Trong bài này không trả tiền khi ký. Giả sử hai bên thực hiện đúng hợp đồng; không tính phí, lãi vốn hay lỗ do bên kia không thực hiện.

| Kịch bản cuối kỳ | Tỷ giá giao ngay lúc 9 giờ (đồng/USD) |
| --- | ---: |
| USD tăng giá | 25.500 |
| USD giảm giá | 24.500 |

1. Xác định nhà nhập khẩu đứng ở bên nào của hợp đồng và còn bao nhiêu USD chịu tỷ giá. Với mỗi kịch bản, tính số đồng cần nếu mua cả hóa đơn giao ngay và nếu dùng kỳ hạn giao ngoại tệ cho một phần. Ghi rõ các khoản tiền theo triệu đồng.
2. Tính phần lợi hoặc bất lợi của bên mua kỳ hạn so với mua giao ngay cho số USD đã phòng hộ. Đối chiếu tổng chi bằng cách lấy chi phí không phòng hộ trừ phần lợi này. Vì sao khi nhận ngoại tệ thật không được tính phần lợi thành khoản thu riêng nữa?
3. Xét tình huống khác: hợp đồng chỉ trả hoặc thu chênh lệch bằng đồng lúc 15 giờ, không giao USD. Hạn trả cho nhà cung cấp không đổi. Ngân quỹ phải thu xếp bao nhiêu USD trước 12 giờ? Có dùng được khoản chênh lệch buổi chiều làm nguồn trả lúc giữa trưa không?

::reading-answer
Doanh nghiệp mua kỳ hạn 100.000 USD, còn 50.000 USD chịu tỷ giá. Khi giao ngoại tệ thật, doanh nghiệp trả **2.505 triệu đồng** và nhận 100.000 USD. Phần còn thiếu mua giao ngay.

| Tỷ giá (đồng/USD) | Mua toàn bộ giao ngay (triệu đồng) | Mua giao ngay phần chưa phòng hộ | Tổng chi có kỳ hạn giao USD | Phần lợi của bên mua so với giao ngay |
| --- | ---: | ---: | ---: | ---: |
| 25.500 | 3.825 | 1.275 | 3.780 | +45 |
| 24.500 | 3.675 | 1.225 | 3.730 | −55 |

Phần chênh bằng Q×(S−K) trên 100.000 USD đã phòng hộ. Chẳng hạn 3.675−(−55)=3.730: kỳ hạn bất lợi khi giao ngay rẻ, nhưng bảo vệ phần đã khóa giá trong kịch bản còn lại. Khoản chi để nhận USD đã theo tỷ giá hợp đồng. Tính thêm phần chênh riêng sẽ ghi trùng. Nếu chỉ thanh toán chênh lệch, ngân quỹ phải mua hoặc thu xếp riêng **150.000 USD trước 12 giờ**. Khoản thu hoặc chi lúc 15 giờ làm đổi tổng chi phí, nhưng không thể dùng để trả hóa đơn trước đó nếu chưa có nguồn tiền khác đã xác nhận.
::end-reading-answer`,
);

export const marginPractice = p(
  `## Same exit quote, different funding deadlines

Open **two long** fictional cash-settled index futures at **1,240.0 points**. One contract pays **100,000 VND per point**, and the tick is **0.5 point**. The account posts **12 million VND initial margin for both contracts together**, with maintenance of **9 million VND**. If the balance after marking is strictly below maintenance, the broker requires a top-up to 12 by 10:00 the next business day. Retain credits until exit. The position is scheduled to close at the day 3 settlement price in each path. After the initial posting, just **4 million VND** of free cash is available to fund any additional call. No interest, charges or other withdrawals.

| Mark | Path A | Path B |
| --- | ---: | ---: |
| Entry | 1,240.0 | 1,240.0 |
| Day 1 settlement | 1,225.0 | 1,236.0 |
| Day 2 settlement | 1,219.5 | 1,240.0 |
| Day 3 settlement and planned exit | 1,248.0 | 1,248.0 |

1. Find quoted notional at entry, tick value for both contracts and each day's signed P&L. For both paths show the margin balance before any top-up, required transfer and post-transfer balance, assuming the call can be met for the purpose of the ledger.
2. Compare cumulative P&L and margin released on the planned exit. Reconcile margin released minus all cash postings to cumulative P&L. Which path is financeable with 4 million of extra free cash? At which cutoff does the other need more, and how much is missing?
3. For a separate contingency, assume the broker instead closes the unfunded A position at its day 2 settlement price before the day 3 rally, with no extra fees or price movement. What is realized P&L? Explain what the terminal-only calculation misses.

::reading-answer
Two-contract quoted notional is **248 million VND**. One tick for the pair is **100,000 VND**, and one point is 200,000 VND. Compute each mark change relative to the previous mark, not entry every day.

| Path and day (million VND) | Daily P&L | Margin before top-up | Required top-up | Balance after top-up if paid |
| --- | ---: | ---: | ---: | ---: |
| A day 1 | −3.0 | 9.0 | 0 | 9.0 |
| A day 2 | −1.1 | 7.9 | 4.1 | 12.0 |
| A day 3 | +5.7 | 17.7 | 0 | 17.7 |
| B day 1 | −0.8 | 11.2 | 0 | 11.2 |
| B day 2 | +0.8 | 12.0 | 0 | 12.0 |
| B day 3 | +1.6 | 13.6 | 0 | 13.6 |

Exactly 9 on A day 1 does not trigger a call. Day 2 triggers a **4.1 million VND** call due 10:00 on day 3, leaving a **0.1 million VND funding gap**. B is financeable without more cash. If A were funded, released margin of 17.7 minus 12 and 4.1 gives **+1.6 million VND**. For B, 13.6 minus 12 gives the same +1.6, matching two contracts × 100,000 × 8 points. Margin posted is not a trading expense. If A closes instead at 1,219.5, realized P&L is **−4.1 million VND**. The rally was not available at the call deadline and cannot be used to justify treating A as funded.
::end-reading-answer`,
  `## Cùng giá đóng vị thế nhưng nhu cầu tiền trong kỳ khác nhau

Mở **hai vị thế mua** hợp đồng tương lai chỉ số giả định, thanh toán bằng tiền, tại **1.240,0 điểm**. Một hợp đồng có hệ số **100.000 đồng mỗi điểm** và bước giá **0,5 điểm**. Ký quỹ ban đầu **12 triệu đồng cho cả hai hợp đồng**, mức duy trì **9 triệu đồng**. Nếu số dư sau khi ghi lãi lỗ thấp hơn mức duy trì, bên môi giới yêu cầu nộp đủ lên 12 trước 10 giờ ngày làm việc kế tiếp. Không rút lãi trước khi đóng vị thế. Dự định đóng ở giá thanh toán ngày 3. Sau khi nộp ký quỹ ban đầu, chỉ còn **4 triệu đồng** tiền tự do để nộp thêm. Không tính lãi vốn, phí hay khoản rút khác.

| Mốc giá | Đường giá A | Đường giá B |
| --- | ---: | ---: |
| Giá vào | 1.240,0 | 1.240,0 |
| Giá thanh toán ngày 1 | 1.225,0 | 1.236,0 |
| Giá thanh toán ngày 2 | 1.219,5 | 1.240,0 |
| Giá thanh toán ngày 3, dự kiến đóng | 1.248,0 | 1.248,0 |

1. Tính quy mô danh nghĩa lúc mở, giá trị một bước cho cả hai hợp đồng và lãi lỗ có dấu mỗi ngày. Với mỗi đường giá, lập số dư trước khi nộp thêm, số phải nộp, và số dư sau khi nộp, giả sử thu xếp được tiền để hoàn tất cột sổ.
2. So lãi lỗ lũy kế và tiền ký quỹ được trả lại khi đóng đúng dự kiến. Lấy tiền trả lại trừ tất cả khoản đã nộp để đối chiếu lãi lỗ. Đường giá nào đủ nguồn với 4 triệu tiền tự do? Đường còn lại thiếu bao nhiêu và tại hạn nào?
3. Xét phương án dự phòng: nếu không có tiền nộp thêm, giả sử bên môi giới đóng A ở đúng giá thanh toán ngày 2 trước nhịp tăng ngày 3, không phát sinh phí hay trượt giá. Lãi lỗ thực hiện là bao nhiêu? Phép tính chỉ dùng giá cuối bỏ sót điều gì?

::reading-answer
Quy mô danh nghĩa hai hợp đồng là **248 triệu đồng**. Một bước giá cho cả hai là **100.000 đồng**, còn một điểm bằng 200.000 đồng. Mỗi ngày lấy giá mới trừ giá thanh toán trước đó; không lấy giá vào để tính lại mỗi ngày.

| Đường giá và ngày (triệu đồng) | Lãi lỗ ngày | Số dư trước khi nộp | Số phải nộp | Số dư sau khi nộp đủ |
| --- | ---: | ---: | ---: | ---: |
| A ngày 1 | −3,0 | 9,0 | 0 | 9,0 |
| A ngày 2 | −1,1 | 7,9 | 4,1 | 12,0 |
| A ngày 3 | +5,7 | 17,7 | 0 | 17,7 |
| B ngày 1 | −0,8 | 11,2 | 0 | 11,2 |
| B ngày 2 | +0,8 | 12,0 | 0 | 12,0 |
| B ngày 3 | +1,6 | 13,6 | 0 | 13,6 |

A ngày 1 đúng 9 nên chưa phải nộp. Ngày 2 phát sinh yêu cầu nộp **4,1 triệu đồng** trước 10 giờ ngày 3, **thiếu nguồn 0,1 triệu đồng**. B không cần tiền thêm. Nếu A nộp được, số nhận lại 17,7 trừ 12 và 4,1 sẽ còn **lãi 1,6 triệu đồng**. B lấy 13,6 trừ 12 cũng lãi 1,6, đúng bằng hai hợp đồng × 100.000 đồng × 8 điểm. Tiền nộp ký quỹ không phải chi phí giao dịch. Nếu A đóng ở 1.219,5 thì **lỗ thực hiện 4,1 triệu đồng**. Nhịp tăng ngày 3 chưa xảy ra lúc đến hạn nộp, không thể coi đó là nguồn của A.
::end-reading-answer`,
);
