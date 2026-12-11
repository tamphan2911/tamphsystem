import { p } from "../textbook-path/model";

export const parityWorkshop = p(
  `## Are two equal terminal portfolios quoted at different executable prices?

All prices are fictional and in **thousand VND per share**. The share pays no dividend before expiry. The European call and put have the same **strike of 100**, expiry date, cash-settlement reference and underlying. Closing or valuing the share at expiry uses that same reference without an additional spread. A bond paying 100 at expiry costs **96** now, and you may borrow 96 now with repayment of 100 at expiry. Assume short sales, stock and options transactions, and required funding are all available at the same time; no fees, extra collateral or default costs.

| Instrument | Bid: you sell | Ask: you buy |
| --- | ---: | ---: |
| Stock | 99.80 | 100.20 |
| Call | 8.95 | 9.20 |
| Put | 4.30 | 4.55 |

1. Compare terminal values of **stock + put** and **call + bond** at share settlement prices of 80, 100 and 125. Then show why the two values match at any price.
2. Compute the net cash today of buying stock and put while selling the call and borrowing. Compute the reverse trade as well, including the actual bid or ask for each order. For the trade that is positive today, list the four terminal cash amounts at 80 and 125 to check that there is no remaining price exposure in this exercise.
3. Suppose only the call bid falls to **8.65**, leaving the call ask and all other quotes unchanged. Is there still an executable gain? Compare that answer with the gap at midpoints; list two practical checks you would make before claiming a real gain.

::reading-answer
At 80, the share plus put pays 80+20=100 and the call plus bond pays 0+100=100. At 100 both pay 100. At 125 the share plus put pays 125+0=125 and the call plus bond pays 25+100=125. Algebraically both are max(S_T,100).

Buying the share and put costs **104.75**. Selling the call and borrowing raises 8.95+96=**104.95**, so cash today is **+0.20**. The reverse trade sells share and put for 99.80+4.30=104.10 and buys the call and bond for 9.20+96=105.20, so its initial cash is **−1.10**.

| Share settlement | Owned share proceeds | Long put | Short call | Repay loan | Net expiry cash |
| --- | ---: | ---: | ---: | ---: | ---: |
| 80 | +80 | +20 | 0 | −100 | 0 |
| 125 | +125 | 0 | −25 | −100 | 0 |

With the call bid at 8.65 the first trade raises 104.65 and still costs 104.75, so cash is **−0.10**. The reverse direction is unchanged. Yet the call/bond midpoint is 8.925+96=104.925 and the share/put midpoint is 100+4.425=104.425: the midpoint gap remains **0.50**. Neither executable direction earns a gain. Check binding loan/reinvestment prices and available sizes, including borrowing for the reverse stock trade, as well as fees, collateral and exact settlement compatibility.
::end-reading-answer`,
  `## Hai danh mục cùng giá trị cuối kỳ có giao dịch được ở mức giá khác nhau không?

Mọi giá đều giả định, tính theo **nghìn đồng/cổ phiếu**. Cổ phiếu không trả cổ tức trước hạn. Hai quyền kiểu châu Âu cùng **giá thực hiện 100**, ngày hết hạn, tài sản cơ sở và mức tham chiếu thanh toán tiền. Khi bán hay định giá cổ phiếu vào ngày hết hạn, dùng đúng mức tham chiếu đó và không phát sinh chênh mua bán thêm. Trái phiếu trả 100 lúc hết hạn có giá **96** hôm nay; cũng có thể vay 96 hôm nay rồi trả 100 lúc đó. Giả sử có thể thực hiện đồng thời các lệnh, kể cả bán khống; không phí, không cần tài sản bảo đảm bổ sung và không có rủi ro vỡ nợ.

| Công cụ | Giá bạn bán được | Giá bạn mua được |
| --- | ---: | ---: |
| Cổ phiếu | 99,80 | 100,20 |
| Quyền chọn mua | 8,95 | 9,20 |
| Quyền chọn bán | 4,30 | 4,55 |

1. So giá trị lúc hết hạn của **cổ phiếu + quyền bán** và **quyền mua + trái phiếu** khi giá tham chiếu là 80, 100 và 125. Giải thích vì sao hai danh mục bằng nhau ở mọi giá.
2. Tính tiền ròng hôm nay nếu mua cổ phiếu, mua quyền bán, bán quyền mua và vay vốn. Tính cả chiều ngược lại, dùng đúng giá mua hay bán của từng lệnh. Với chiều thu tiền dương ngay, ghi đủ bốn khoản lúc hết hạn ở giá 80 và 125 để kiểm tra không còn rủi ro theo giá trong bài.
3. Giả sử chỉ giá bạn bán được của quyền mua giảm còn **8,65**, giữ nguyên giá bạn mua được và các giá khác. Còn chiều nào lãi theo giá giao dịch được không? So với chênh lệch ở giá giữa, rồi nêu hai điều cần xác minh trước khi kết luận thực tế có lãi.

::reading-answer
Ở giá 80, cổ phiếu cộng quyền bán cho 80+20=100; quyền mua cộng trái phiếu cho 0+100=100. Ở giá 100 cả hai bằng 100. Ở giá 125, danh mục thứ nhất cho 125+0=125; danh mục thứ hai cho 25+100=125. Cả hai đều bằng max(S_T,100).

Mua cổ phiếu và quyền bán tốn **104,75**. Bán quyền mua và đi vay thu 8,95+96=**104,95**, nên ròng hôm nay **+0,20**. Chiều ngược lại bán cổ phiếu và quyền bán thu 99,80+4,30=104,10; mua quyền mua và trái phiếu tốn 9,20+96=105,20; ròng ban đầu **−1,10**.

| Giá tham chiếu | Tiền từ cổ phiếu giữ | Quyền bán đã mua | Quyền mua đã bán | Trả khoản vay | Ròng cuối kỳ |
| --- | ---: | ---: | ---: | ---: | ---: |
| 80 | +80 | +20 | 0 | −100 | 0 |
| 125 | +125 | 0 | −25 | −100 | 0 |

Khi giá bán được của quyền mua còn 8,65, chiều đầu thu 104,65 nhưng vẫn tốn 104,75, tức ròng **−0,10**. Chiều ngược lại không đổi. Dù vậy, quyền mua cộng trái phiếu tính theo giá giữa là 8,925+96=104,925; cổ phiếu cộng quyền bán là 100+4,425=104,425. Chênh theo giá giữa vẫn **0,50** nhưng không chiều nào thu ròng dương. Cần kiểm tra lãi vay hoặc gửi thực hiện được, khối lượng khớp và khả năng mượn cổ phiếu cho chiều ngược lại, cũng như phí, tài sản bảo đảm và các điều khoản thanh toán.
::end-reading-answer`,
);

export const payoffPractice = p(
  `## Separate payoff, profit and the shape of a combined position

A share costs **100 thousand VND**. A matched European call and put with strike **100** cost **6** and **4 thousand VND per share**, respectively. A hypothetical contract represents **50 shares**. Use expiry reference prices **80, 100, 103, 108 and 125**. Ignore financing, dividends and fees in the main comparison, and assume the same settlement reference for all positions. Table entries should be **thousand VND per share** unless the question asks for a contract total.

1. For each reference price, give signed payoff and nominal profit for **long and short calls**, and **long and short puts**. Which long is in the money at 103, and does it make a profit? Find both long break-even prices.
2. Compute the total gain or loss for **two long call contracts at 125**, using the correct multiplier. If the entry premium had to be financed, with discount factor **0.96** to expiry, what is the long call's financed break-even? Use the new factor only in this part.
3. Compare buying the share with (a) a protective put and (b) a covered call. Find each portfolio's terminal value and nominal profit at 80 and 125. Which has a floor on terminal value and which gives up gains above the strike? Why is the floor not the same as a guaranteed nonnegative profit?

::reading-answer
For each cell, the first number is **payoff**; the second is **profit**.

| Expiry price | Long call | Short call | Long put | Short put |
| --- | ---: | ---: | ---: | ---: |
| 80 | 0 / −6 | 0 / +6 | +20 / +16 | −20 / −16 |
| 100 | 0 / −6 | 0 / +6 | 0 / −4 | 0 / +4 |
| 103 | +3 / −3 | −3 / +3 | 0 / −4 | 0 / +4 |
| 108 | +8 / +2 | −8 / −2 | 0 / −4 | 0 / +4 |
| 125 | +25 / +19 | −25 / −19 | 0 / −4 | 0 / +4 |

At 103 the call is in the money but its buyer loses 3 after premium. Break-evens are **106** for the call and **96** for the put. Two long call contracts at 125 gain **1,900 thousand VND** (19×50×2). Financing carries premium 6 to 6/0.96=6.25 at expiry, so the call's financed break-even rises to **106.25**.

| Price | Stock value / profit | Protective put value / profit | Covered call value / profit |
| --- | ---: | ---: | ---: |
| 80 | 80 / −20 | 100 / −4 | 80 / −14 |
| 125 | 125 / +25 | 125 / +21 | 100 / +6 |

The protective put floors terminal value at 100, but the initial cost was 104. The covered call caps terminal value at 100. Initial net cash out was 94, and the 6 premium cushions but does not eliminate a fall. These are expiry comparisons with equal position sizes, not promises about marks before expiry.
::end-reading-answer`,
  `## Tách dòng tiền đáo hạn, lãi lỗ và kết quả của danh mục ghép

Một cổ phiếu có giá **100 nghìn đồng**. Quyền chọn mua và bán kiểu châu Âu cùng giá thực hiện **100** có phí lần lượt **6** và **4 nghìn đồng/cổ phiếu**. Mỗi hợp đồng giả định ứng với **50 cổ phiếu**. Xét các giá tham chiếu khi hết hạn **80, 100, 103, 108 và 125**. Trong phần so chính, bỏ qua lãi vốn, cổ tức và phí giao dịch; dùng cùng giá tham chiếu cho mọi vị thế. Ghi bảng theo **nghìn đồng/cổ phiếu** trừ câu hỏi tổng tiền cho hợp đồng.

1. Với từng giá tham chiếu, tính dòng tiền đáo hạn có dấu và lãi lỗ danh nghĩa cho bốn vị thế: **mua và bán quyền chọn mua**, **mua và bán quyền chọn bán**. Ở giá 103, quyền mua vào nào có lợi khi thực hiện? Sau phí quyền có lãi không? Tìm điểm hòa vốn cho bên mua từng loại quyền.
2. Tính tổng lãi hoặc lỗ của **hai hợp đồng mua quyền chọn mua khi giá là 125**, dùng đúng số cổ phiếu mỗi hợp đồng. Nếu phải vay tiền trả phí quyền, với hệ số chiết khấu đến hết hạn **0,96**, giá hòa vốn của vị thế mua quyền chọn mua là bao nhiêu? Chỉ dùng hệ số này trong phần có tính lãi vốn.
3. So việc giữ cổ phiếu đơn lẻ với (a) mua thêm quyền bán để bảo vệ và (b) bán quyền mua trên đúng lượng cổ phiếu đang giữ. Tính giá trị cuối kỳ và lãi lỗ danh nghĩa mỗi danh mục ở 80 và 125. Phương án nào có sàn giá trị? Phương án nào nhường phần tăng trên giá thực hiện? Vì sao có sàn chưa chắc không lỗ?

::reading-answer
Mỗi ô ghi **dòng tiền đáo hạn / lãi lỗ sau phí quyền**.

| Giá hết hạn | Mua quyền mua | Bán quyền mua | Mua quyền bán | Bán quyền bán |
| --- | ---: | ---: | ---: | ---: |
| 80 | 0 / −6 | 0 / +6 | +20 / +16 | −20 / −16 |
| 100 | 0 / −6 | 0 / +6 | 0 / −4 | 0 / +4 |
| 103 | +3 / −3 | −3 / +3 | 0 / −4 | 0 / +4 |
| 108 | +8 / +2 | −8 / −2 | 0 / −4 | 0 / +4 |
| 125 | +25 / +19 | −25 / −19 | 0 / −4 | 0 / +4 |

Ở 103, quyền chọn mua có lợi khi thực hiện nhưng người mua lỗ 3 sau phí. Hòa vốn **106** với quyền mua và **96** với quyền bán. Hai hợp đồng mua quyền chọn mua ở 125 lãi **1.900 nghìn đồng** (19×50×2). Nếu tính vốn vay, phí 6 tăng thành 6/0,96=6,25 tại ngày hết hạn, nên hòa vốn tăng lên **106,25**.

| Giá | Chỉ giữ cổ phiếu: giá trị / lãi lỗ | Mua quyền bán bảo vệ: giá trị / lãi lỗ | Bán quyền mua có cổ phiếu: giá trị / lãi lỗ |
| --- | ---: | ---: | ---: |
| 80 | 80 / −20 | 100 / −4 | 80 / −14 |
| 125 | 125 / +25 | 125 / +21 | 100 / +6 |

Mua quyền bán giữ giá trị cuối kỳ không thấp hơn 100, nhưng ban đầu chi 104. Bán quyền mua chặn giá trị cuối kỳ ở 100. Ban đầu chi ròng 94; phí thu 6 chỉ bù một phần nếu cổ phiếu giảm. Đây là so sánh đúng ngày hết hạn, các vị thế khớp lượng, không phải cam kết về giá trị trước hạn.
::end-reading-answer`,
);
