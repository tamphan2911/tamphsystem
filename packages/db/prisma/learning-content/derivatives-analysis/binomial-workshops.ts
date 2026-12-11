import { p } from "../textbook-path/model";

export const replicationWorkshop = p(
  `## Replicate a call instead of guessing the up probability

A fictional share costs **100 thousand VND** today and pays no dividend. In one model period it will be worth either **120** or **80** thousand VND. A European call with strike **100** expires at that time. The bank account grows by **R=1.05** over the period. Assume both states can occur, the share and the bank account can be traded in fractions without cost, and borrowing and lending use the same rate. Use thousand VND per share unless otherwise indicated.

1. Find the call payoff in each state. Construct a portfolio of Δ shares and a signed bank balance B **today**. Solve for both from the two cash-flow equations, then verify the portfolio pays the call in both states. What price follows?
2. Find the risk-neutral up weight by matching the expected stock growth to R. Discount the weighted call payoff. Why is this number not evidence about the probability that the share actually rises?
3. Change only the bank growth factor to **1.22**. Check the weight and whether no-arbitrage still holds. Show a stock-and-bank position with zero initial net cash and positive terminal cash in both modeled states. Do not clamp the probability.

::reading-answer
At expiry the call pays **20** in the up state and **0** in the down state. Subtract 80Δ+1.05B=0 from 120Δ+1.05B=20 to find **Δ=0.50 share**. The bank leg is **B=−38.095238** today; borrowing that much requires repayment of 40 at expiry. The model value today is 50−38.095238=**11.904762**.

| State | Share leg | Bank leg at expiry | Portfolio cash | Call payoff |
| --- | ---: | ---: | ---: | ---: |
| Up | 60 | −40 | 20 | 20 |
| Down | 40 | −40 | 0 | 0 |

Solve 120q+80(1−q)=105 to obtain **q=0.625**. Discounted option value is 0.625×20/1.05=11.904762. This q reproduces the stock price under a pricing rule; the actual probability was neither supplied nor estimated.

At R=1.22, q=(1.22−0.80)/(1.20−0.80)=**1.05**, not a valid weight. In the frictionless example, short a share today for 100 and deposit that 100. The deposit pays **122** at expiry. Repurchasing the share then costs 120 or 80, leaving **+2 or +42 thousand VND**, with zero initial net cash. The inputs imply arbitrage independently of the option. Check the stock states and funding assumptions rather than replacing q with 1.
::end-reading-answer`,
  `## Tái tạo quyền chọn mua thay vì đoán xác suất giá tăng

Một cổ phiếu giả định có giá **100 nghìn đồng** hôm nay và không trả cổ tức. Sau một kỳ của mô hình, giá là **120** hoặc **80** nghìn đồng. Quyền chọn mua kiểu châu Âu có giá thực hiện **100**, hết hạn cuối kỳ. Tài khoản tiền tăng theo hệ số **R=1,05** trong kỳ. Giả sử cả hai trạng thái có thể xảy ra, mua bán được phần lẻ cổ phiếu, không mất phí và dùng cùng mức lãi cho vay và gửi tiền. Ghi kết quả theo nghìn đồng trên mỗi cổ phiếu, trừ khi câu hỏi ghi khác.

1. Tính tiền nhận từ quyền mua trong hai trạng thái. Lập danh mục gồm Δ cổ phiếu và số dư tiền có dấu B **hôm nay**. Giải hai phương trình dòng tiền, rồi thử lại danh mục ở cả hai trạng thái. Từ đó suy ra giá nào?
2. Tìm trọng số tăng trung lập rủi ro bằng cách cho giá trị kỳ vọng của cổ phiếu tăng đúng hệ số R. Dùng trọng số đó để tính hiện giá tiền quyền mua. Vì sao số này không cho biết xác suất thực tế cổ phiếu tăng?
3. Chỉ đổi hệ số tiền thành **1,22**. Tính lại trọng số và kiểm tra còn thỏa điều kiện không có cơ hội chênh lệch giá không. Nêu một danh mục cổ phiếu và tiền có thu chi ròng ban đầu bằng không, cuối kỳ dương cả hai trạng thái. Không ép trọng số về khoảng từ 0 đến 1.

::reading-answer
Khi hết hạn quyền mua nhận **20** nếu giá tăng và **0** nếu giá giảm. Lấy phương trình 120Δ+1,05B=20 trừ 80Δ+1,05B=0 suy ra **Δ=0,50 cổ phiếu**. Vế tiền hôm nay là **B=−38,095238**; vay số đó thì cuối kỳ trả 40. Giá theo mô hình hôm nay là 50−38,095238=**11,904762**.

| Trạng thái | Giá trị vế cổ phiếu | Vế tiền cuối kỳ | Tổng tiền | Quyền mua trả |
| --- | ---: | ---: | ---: | ---: |
| Tăng | 60 | −40 | 20 | 20 |
| Giảm | 40 | −40 | 0 | 0 |

Giải 120q+80(1−q)=105 được **q=0,625**. Hiện giá quyền mua bằng 0,625×20/1,05=11,904762. Trọng số này giúp quy tắc định giá tái tạo đúng giá cổ phiếu hôm nay; đề không cung cấp hay ước lượng xác suất thực tế.

Khi R=1,22, q=(1,22−0,80)/(1,20−0,80)=**1,05**, không phải trọng số hợp lệ. Trong mô hình không ma sát, mượn một cổ phiếu, bán lấy 100 rồi gửi toàn bộ. Cuối kỳ tiền gửi thành **122**. Mua lại cổ phiếu để trả chỉ tốn 120 hoặc 80, nên còn **+2 hoặc +42 nghìn đồng**, không phải bỏ tiền ròng hôm nay. Dữ liệu đã tạo cơ hội chênh lệch giá dù chưa xét quyền chọn. Kiểm tra giá hai trạng thái và điều kiện vốn, không thay q bằng 1.
::end-reading-answer`,
);

export const stoppingPractice = p(
  `## Compare waiting and early exercise on the same tree

A fictional stock has **S₀=100 thousand VND**, no dividends, and two identical periods remaining. In each period the up multiplier is **1.20**, the down multiplier **0.80** and the bank growth factor **1.05**. Match a European put and an American put with **K=100**, both settling at date 2. In this tree the American exercise opportunity is at dates 0, 1 and 2 only. No additional fees or restrictions. For all calculations use unrounded intermediate results; present numeric money answers to four decimals.

1. List stock prices at dates 1 and 2 and terminal exercise values. Compute q. Work backward to the European put values at both date-1 nodes and date 0.
2. For the American put compare immediate exercise and continuation at both date-1 nodes, then re-evaluate date 0 using the American values at date 1. Where would you exercise on the grid? Compute the early-exercise premium.
3. Match the two date-1 American put values with a portfolio of stock and bank cash at date 0. Report Δ₀. Separately calculate the European put's delta at each date-1 node. Explain why the American writer does not carry a continuing option hedge past a node where the claim settles.

::reading-answer
Date 1 stock prices are **120 and 80**. At date 2 they are **144, 96 and 64**; up–down and down–up share the middle node. Terminal put proceeds are **0, 4 and 36**. The up weight is (1.05−0.80)/(1.20−0.80)=**0.625**.

| Date-1 stock | Immediate exercise | European continuation | American value | American decision |
| --- | ---: | ---: | ---: | --- |
| 120 | 0.0000 | 1.4286 | 1.4286 | Continue |
| 80 | 20.0000 | 15.2381 | 20.0000 | Exercise |

At 120, continuation is [0.625×0+0.375×4]/1.05. At 80, continuation is [0.625×4+0.375×36]/1.05. At date 0, the European price is **6.2925**. The American continuation calculated from 1.428571… and 20 is **7.9932**, greater than immediate exercise of zero, so continue. Early exercise at the date-1 down node adds **1.7007** to today's value.

The American root hedge has Δ₀=(1.428571…−20)/(120−80)=**−0.4643 share**. The date-0 bank amount is [20−80Δ₀]/1.05=**54.4218**. This matches the American value in both next states. For the European option, delta at 120 is (0−4)/(144−96)=**−0.0833** and at 80 it is (4−36)/(96−64)=**−1.0000**. An American exercise at 80 settles the claim at that node, so close or adjust the stock and bank holdings when funding that settlement; do not maintain a hedge as if the option remained outstanding.
::end-reading-answer`,
  `## So việc chờ với thực hiện sớm trên cùng một cây

Một cổ phiếu giả định có **S₀=100 nghìn đồng**, không cổ tức, còn hai kỳ giống nhau. Mỗi kỳ có hệ số tăng **1,20**, hệ số giảm **0,80** và hệ số tăng của tiền **1,05**. Xét quyền chọn bán kiểu châu Âu và kiểu Mỹ cùng **K=100**, hết hạn ngày 2. Trên cây này, quyền kiểu Mỹ chỉ có thể thực hiện ở ngày 0, 1 và 2. Không có phí hay giới hạn bổ sung. Khi tính, giữ số chưa làm tròn; trình bày số tiền theo bốn chữ số thập phân.

1. Ghi giá cổ phiếu ở ngày 1 và 2, rồi ghi khoản nhận nếu thực hiện khi hết hạn. Tính q. Đi ngược cây để tìm giá trị quyền bán kiểu châu Âu ở hai nút ngày 1 và ở ngày 0.
2. Với quyền kiểu Mỹ, so khoản nhận nếu thực hiện ngay với giá trị chờ tại hai nút ngày 1. Sau đó tính lại ngày 0 từ các giá trị kiểu Mỹ ngày 1. Nút nào nên thực hiện trên lưới thời gian này? Quyền được thực hiện sớm làm tăng giá trị bao nhiêu?
3. Lập danh mục cổ phiếu và tiền ở ngày 0 sao cho bằng giá trị quyền kiểu Mỹ ở cả hai nút ngày 1. Báo Δ₀. Tính riêng delta của quyền kiểu châu Âu tại mỗi nút ngày 1. Giải thích vì sao bên bán quyền kiểu Mỹ không tiếp tục giữ nguyên danh mục phòng hộ sau khi quyền đã được thanh toán.

::reading-answer
Giá cổ phiếu ngày 1 là **120 và 80**. Ngày 2 có **144, 96 và 64**; tăng rồi giảm hoặc giảm rồi tăng cùng về nút giữa. Quyền bán nhận **0, 4 và 36** tại cuối kỳ. Trọng số tăng là (1,05−0,80)/(1,20−0,80)=**0,625**.

| Giá ngày 1 | Thực hiện ngay | Giá trị chờ kiểu châu Âu | Giá trị kiểu Mỹ | Quyết định kiểu Mỹ |
| --- | ---: | ---: | ---: | --- |
| 120 | 0,0000 | 1,4286 | 1,4286 | Chờ |
| 80 | 20,0000 | 15,2381 | 20,0000 | Thực hiện |

Ở 120, giá trị chờ bằng [0,625×0+0,375×4]/1,05. Ở 80, giá trị chờ bằng [0,625×4+0,375×36]/1,05. Giá quyền kiểu châu Âu hôm nay là **6,2925**. Với kiểu Mỹ, lấy 1,428571… và 20 để được giá trị chờ **7,9932**, cao hơn khoản thực hiện ngay bằng không, nên chờ ở ngày 0. Quyền thực hiện sớm ở nút giảm ngày 1 làm giá trị ban đầu tăng **1,7007**.

Danh mục ở gốc cho quyền kiểu Mỹ có Δ₀=(1,428571…−20)/(120−80)=**−0,4643 cổ phiếu**. Giữ số chưa làm tròn để tính khoản gửi ngày 0: [20−80Δ₀]/1,05=**54,4218**. Danh mục cho đúng giá trị của quyền kiểu Mỹ ở hai trạng thái tiếp theo. Với kiểu châu Âu, delta ở 120 bằng (0−4)/(144−96)=**−0,0833**, ở 80 bằng (4−36)/(96−64)=**−1,0000**. Nếu quyền kiểu Mỹ được thực hiện ở 80 thì nghĩa vụ được thanh toán ở nút đó. Đóng hoặc điều chỉnh danh mục cổ phiếu và tiền khi thanh toán, không giữ như thể quyền còn tồn tại.
::end-reading-answer`,
);
