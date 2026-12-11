import { p } from "../textbook-path/model";

export const pricingWorkshop = p(
  `## Price a European call, check parity, then invert a quote

A fictional non-dividend-paying stock and a matched European call and put have **S=100** and **K=100 thousand VND per share**. Remaining time is **0.50 years**. Use a **4% annual continuously compounded** discount rate and **20% annual volatility** for the base model. Assume frictionless reference pricing. All quotes and model values are per underlying share.

1. Compute d₁, d₂, the discount factor, call price and put price. You can use N(d₁)=**0.58399799**, N(d₂)=**0.52818599** after calculating both inputs. Obtain the put from parity, then check that the call is inside its no-arbitrage range.
2. At the same timestamp, the call trades at a bid of **8.00** and an ask of **8.02**. Use the trial prices below to bracket bid and ask implied volatilities separately. These trials use exactly the same stock, strike, expiry and rate. Report an interval containing the whole bid-to-ask IV range; do not claim the endpoints are exact.
3. Another screen shows an ask of **1.70** for what appears to be the same call. Is a positive IV possible under the same assumptions? Give two concrete data checks before making that conclusion about a real quote.

| Annual volatility trial | Model call (thousand VND/share) |
| --- | ---: |
| 20.00% | 6.627078 |
| 24.97% | 7.999704 |
| 24.98% | 8.002468 |
| 25.00% | 8.007997 |
| 25.04% | 8.019054 |
| 25.05% | 8.021818 |
| 30.00% | 9.390440 |

::reading-answer
With τ=0.50, the standardized values are **d₁=0.21213203** and **d₂=0.07071068**. The strike discount factor is **0.98019867**. Using C=S N(d₁)−Ke^(−rτ)N(d₂) gives a call of **6.627078**. The put is C−100+100e^(−0.02)=**4.646945**. The difference C−P matches S−Ke^(−rτ), about **1.980133**. The call is between the approximate lower bound 1.980133 and the upper bound 100.

Because model price rises with σ, the bid IV lies between **24.97% and 24.98%**, and the ask IV between **25.04% and 25.05%**. The interval **24.97% to 25.05%** contains the entire bid-to-ask range. The model volatility of 20% is below both quote-implied estimates; this does not establish a future volatility outcome, or a trade recommendation. A midpoint IV alone would hide the quote spread.

At **1.70** the price is below the assumed no-dividend European lower bound, so no positive IV fits. Confirm that the stock and option quotes share a timestamp and that strike, multiplier, settlement and exercise style are matched. Also check any dividend or special adjustment and whether this is an executable price rather than a stale observation.
::end-reading-answer`,
  `## Định giá quyền mua châu Âu, kiểm tra ngang giá rồi giải ngược từ báo giá

Cổ phiếu giả định không cổ tức và cặp quyền mua, quyền bán kiểu châu Âu cùng điều khoản có **S=100**, **K=100 nghìn đồng/cổ phiếu**. Thời gian còn **0,50 năm**. Mô hình cơ sở dùng **lãi suất năm ghép liên tục 4%** và **độ biến động năm 20%**. Giả sử điều kiện định giá tham chiếu không có ma sát. Mọi báo giá và giá mô hình đều tính trên mỗi cổ phiếu cơ sở.

1. Tính d₁, d₂, hệ số chiết khấu, giá quyền mua và quyền bán. Sau khi tính hai đầu vào có thể dùng N(d₁)=**0,58399799**, N(d₂)=**0,52818599**. Suy giá quyền bán từ ngang giá, rồi kiểm tra giá quyền mua nằm trong cận.
2. Cùng thời điểm, quyền mua có giá bạn bán được **8,00**, giá bạn mua được **8,02**. Dùng các giá thử bên dưới để tìm khoảng biến động hàm ý riêng cho từng phía. Các mức thử giữ nguyên giá cổ phiếu, giá thực hiện, thời hạn và lãi suất. Báo một khoảng chứa toàn bộ vùng biến động suy ra từ giá mua đến giá bán; không coi các đầu mút là nghiệm chính xác.
3. Một màn hình khác báo giá bạn mua được **1,70** cho quyền trông có vẻ giống hệt. Theo cùng giả định, có tồn tại biến động hàm ý dương không? Nêu hai việc cụ thể cần kiểm tra dữ liệu trước khi kết luận với báo giá thật.

| Độ biến động năm thử | Giá quyền mua mô hình (nghìn đồng/cổ phiếu) |
| --- | ---: |
| 20,00% | 6,627078 |
| 24,97% | 7,999704 |
| 24,98% | 8,002468 |
| 25,00% | 8,007997 |
| 25,04% | 8,019054 |
| 25,05% | 8,021818 |
| 30,00% | 9,390440 |

::reading-answer
Với τ=0,50, tính được **d₁=0,21213203**, **d₂=0,07071068** và hệ số chiết khấu giá thực hiện **0,98019867**. Dùng C=S N(d₁)−Ke^(−rτ)N(d₂) ra giá quyền mua **6,627078**. Giá quyền bán là C−100+100e^(−0,02)=**4,646945**. Chênh C−P bằng S−Ke^(−rτ), khoảng **1,980133**. Giá quyền mua nằm giữa cận dưới khoảng 1,980133 và cận trên 100.

Vì giá mô hình tăng theo σ, biến động hàm ý phía bạn bán được nằm giữa **24,97% và 24,98%**. Phía bạn mua được nằm giữa **25,04% và 25,05%**. Khoảng **24,97% đến 25,05%** chứa toàn bộ vùng suy ra từ hai báo giá. Mức cơ sở 20% thấp hơn cả hai mức báo giá hàm ý, nhưng không chứng minh độ biến động sau này sẽ ra sao hay nên đặt lệnh. Tính theo giá giữa sẽ che mất chênh lệch hai phía.

Mức **1,70** thấp hơn cận dưới của quyền châu Âu không cổ tức theo giả định, nên không có nghiệm biến động hàm ý dương. Xác nhận thời điểm giá cổ phiếu và quyền chọn khớp; kiểm tra giá thực hiện, số đơn vị hợp đồng, cách thanh toán và kiểu thực hiện. Cũng cần xem cổ tức hay điều chỉnh đặc biệt và báo giá có còn giao dịch được không.
::end-reading-answer`,
);

export const repricingPractice = p(
  `## Explain a small move and a stress move

Use a fictional European call on a non-dividend-paying stock. Initially **S=K=100 thousand VND**, **τ=0.50 years**, **r=4% continuous**, and **σ=20%**. Use Actual/365 elapsed time. The base model price is **6.627078**. Keep r and K fixed. In each scenario start from the original base, not from the previous row. The column values for the normal CDF and strike discount factor are rounded only for hand calculation.

| Input | A: smaller move | B: large move |
| --- | ---: | ---: |
| Spot | 102 | 112 |
| Annual volatility | 21% | 30% |
| Elapsed calendar days | 5 | 15 |
| N(d₁) | 0.63355146 | 0.77324667 |
| N(d₂) | 0.57723704 | 0.70758881 |
| e^(−rτ) | 0.98073592 | 0.98181128 |

At the base, use Δ=**0.58399799**, Γ=**0.02758185** per price unit, vega=**27.58185317** per **1.00** of decimal annual volatility, and θ=**−7.58727946** per **elapsed year**. All option values and changes are per underlying share.

1. Compute remaining time in each scenario. Use the table to reprice the call and report its exact model change to four decimals.
2. For each scenario compute the four contributions ΔΔS, ½Γ(ΔS)², vega·Δσ and θh using base Greeks. State the units of Δσ and h. Sum the contributions and subtract the estimate from the full model change. Which residual is larger in magnitude, and why is it not necessarily a trading loss?
3. A desk writes **four contracts of 50 shares each** at the base. What initial whole number of shares most closely offsets its delta? After scenario B, estimate the delta hedge that would neutralize the position using the new N(d₁), and the change in shares from the initial rounded hedge. Which risks remain even after adjusting?

::reading-answer
Remaining time is 0.50−5/365=**0.48630137 years** in A and 0.50−15/365=**0.45890411 years** in B. Using S N(d₁)−100e^(−rτ)N(d₂), call prices are **8.0105** and **17.1318**. Changes from the original option value are **+1.3835** and **+10.5047** thousand VND per share.

Use volatility increments **0.01** and **0.10** in decimal annual volatility, with elapsed years **5/365** and **15/365**. Contributions are shown before position scaling; sums and residuals use unrounded intermediates.

| Contribution | A | B |
| --- | ---: | ---: |
| Delta | +1.1680 | +7.0080 |
| Gamma | +0.0552 | +1.9859 |
| Vega | +0.2758 | +2.7582 |
| Theta | −0.1039 | −0.3118 |
| Local estimate | +1.3950 | +11.4402 |
| Full change minus estimate | −0.0116 | −0.9356 |

The large move has the greater residual: the derivatives were measured at the original point and the local approximation omits interaction and higher-order terms. Its error is a difference between two model calculations, not evidence of a realized cash loss.

The position initially has −4×50×0.58399799≈−116.80 share equivalents. Buy **117 shares** to offset as closely as possible. Under B, delta exposure becomes about −154.65 shares; holding **155 shares** would offset it to the nearest whole share, so buy **38 more shares** from the original 117. The short option position still has negative gamma and vega; time effects, rounding, execution spreads, the cost or feasibility of buying the shares, and jumps between rebalances remain relevant.
::end-reading-answer`,
  `## Phân tích một biến động nhỏ và một kịch bản căng thẳng

Dùng quyền mua châu Âu trên cổ phiếu giả định không cổ tức. Ban đầu **S=K=100 nghìn đồng**, **τ=0,50 năm**, **r=4% ghép liên tục**, **σ=20%**. Đếm thời gian đã qua theo Actual/365. Giá mô hình ban đầu **6,627078**. Giữ r và K cố định. Mỗi kịch bản đều xuất phát từ số gốc, không nối tiếp dòng trước. Hàm tích lũy chuẩn và hệ số chiết khấu trong bảng được làm tròn để tính tay.

| Đầu vào | A: biến động nhỏ hơn | B: biến động lớn |
| --- | ---: | ---: |
| Giá cổ phiếu | 102 | 112 |
| Biến động năm | 21% | 30% |
| Ngày lịch đã qua | 5 | 15 |
| N(d₁) | 0,63355146 | 0,77324667 |
| N(d₂) | 0,57723704 | 0,70758881 |
| e^(−rτ) | 0,98073592 | 0,98181128 |

Tại mức gốc, dùng Δ=**0,58399799**, Γ=**0,02758185** trên mỗi đơn vị giá, vega=**27,58185317** trên mỗi **1,00** biến động năm dạng thập phân, và θ=**−7,58727946** trên mỗi **năm đã trôi qua**. Giá quyền và mức thay đổi đều tính trên mỗi cổ phiếu cơ sở.

1. Tính thời gian còn lại trong mỗi kịch bản. Dùng bảng để tính lại giá quyền mua và báo mức đổi theo mô hình, làm tròn bốn chữ số thập phân.
2. Tính bốn phần đóng góp ΔΔS, ½Γ(ΔS)², vega·Δσ và θh cho từng kịch bản, dùng độ nhạy gốc. Ghi đơn vị Δσ và h. Cộng bốn phần rồi lấy mức đổi khi tính lại giá trừ tổng ước lượng. Kịch bản nào có phần dư lớn hơn về độ lớn, và vì sao đó chưa chắc là lỗ giao dịch?
3. Bàn giao dịch bán **bốn hợp đồng**, mỗi hợp đồng **50 cổ phiếu**, ở mức gốc. Cần nắm giữ bao nhiêu cổ phiếu nguyên để bù delta sát nhất? Sau kịch bản B, dùng N(d₁) mới để tính lượng cổ phiếu bù delta và số phải đổi so với lần làm tròn ban đầu. Điều chỉnh xong vẫn còn rủi ro gì?

::reading-answer
Thời gian còn lại là 0,50−5/365=**0,48630137 năm** ở A và 0,50−15/365=**0,45890411 năm** ở B. Dùng S N(d₁)−100e^(−rτ)N(d₂) được giá quyền **8,0105** và **17,1318**. Mức tăng so với gốc lần lượt **+1,3835** và **+10,5047** nghìn đồng/cổ phiếu.

Tăng biến động **0,01** và **0,10** theo thập phân năm; thời gian đã qua **5/365** và **15/365** năm. Các phần đóng góp chưa nhân số lượng vị thế. Khi tính tổng và phần dư, dùng số chưa làm tròn ở từng bước.

| Đóng góp | A | B |
| --- | ---: | ---: |
| Delta | +1,1680 | +7,0080 |
| Gamma | +0,0552 | +1,9859 |
| Vega | +0,2758 | +2,7582 |
| Theta | −0,1039 | −0,3118 |
| Ước lượng cục bộ | +1,3950 | +11,4402 |
| Tính lại trừ ước lượng | −0,0116 | −0,9356 |

Kịch bản lớn có phần dư lớn hơn: độ nhạy đo tại điểm gốc, công thức gần đúng bỏ tương tác và các số hạng bậc cao. Sai số này là chênh lệch giữa hai phép tính mô hình, không chứng minh đã mất tiền.

Delta ban đầu là −4×50×0,58399799≈−116,80 cổ phiếu tương đương. Mua **117 cổ phiếu** để bù gần nhất. Ở B, delta vế quyền khoảng −154,65 cổ phiếu; nắm **155 cổ phiếu** là số nguyên gần nhất, nên phải mua **thêm 38 cổ phiếu** so với 117. Vị thế quyền bán ra vẫn gamma âm và vega âm; còn ảnh hưởng thời gian, sai lệch do làm tròn, chênh giá giao dịch, chi phí hoặc khả năng mua cổ phiếu, và giá nhảy giữa hai lần điều chỉnh.
::end-reading-answer`,
);
