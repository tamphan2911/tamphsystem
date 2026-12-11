import { p } from "../textbook-path/model";

export const bondCurveWorkshop = p(
  `## Match duration, then test the shape of the curve

A fictional VND bond sleeve has a starting market value of **2,000 million VND**. Its policy benchmark provides reference sensitivities, not a second account. The two key-rate points represent all modeled government-curve risk. Use the first-order approximation only. Hold cash flows and weights fixed; exclude carry, convexity, fees, and any actual default. Treat curve and spread changes as separate shocks.

| Sensitivity (years) | Actual sleeve | Policy |
| --- | ---: | ---: |
| Key-rate duration, 2-year point | 2.7 | 1.2 |
| Key-rate duration, 10-year point | 1.7 | 3.2 |
| Spread duration on total sleeve value | 2.4 | 1.8 |

1. Compute parallel duration and the absolute value sensitivity of the actual sleeve in VND per basis point. Compare both modeled price changes for a **50 bp parallel increase** and no spread change.
2. In a separate stress, the 2-year government yield rises **75 bp**, the 10-year yield rises **25 bp**, and credit spreads widen **80 bp**. Compute the curve and spread contributions for each portfolio. Reconcile the actual sleeve's estimated VND price loss and the difference against policy in percentage points.
3. The maximum allowed lag in this combined stress is **1.00 percentage point**. Identify the breach or cushion. Explain why this result neither follows from parallel duration alone nor establishes the maximum possible loss. State one further check before acting.

::reading-answer
Both parallel durations are **4.4**. The actual sleeve's value sensitivity is 2,000 million × 4.4 × 0.0001 = **0.88 million VND per bp** in magnitude. Under the parallel increase both price changes are **−2.20%**.

| Portfolio | 2-year effect | 10-year effect | Combined curve effect | Spread effect | Total |
| --- | ---: | ---: | ---: | ---: | ---: |
| Actual | −2.025% | −0.425% | −2.45% | −1.92% | −4.37% |
| Policy | −0.90% | −0.80% | −1.70% | −1.44% | −3.14% |

The estimated actual price loss is **87.40 million VND**. The active shock is −0.75 points from the curve and −0.48 points from spread, or **−1.23 percentage points** in total. This exceeds the allowed lag by **0.23 points**. The portfolios have the same parallel sensitivity but load it differently across maturities and also differ in credit exposure. Useful checks include full repricing, whether the quoted spreads represent executable prices, liquidity at the required sale date, and issuer losses not captured by spread duration.
::end-reading-answer`,
  `## Cùng duration nhưng phản ứng khác khi đường cong đổi hình dạng

Một phần danh mục trái phiếu giả định bằng đồng Việt Nam có giá trị thị trường ban đầu **2.000 triệu đồng**. Danh mục chuẩn chỉ cung cấp các hệ số đối chiếu, không phải một tài khoản thứ hai. Hai điểm kỳ hạn trong bảng đại diện cho toàn bộ rủi ro đường cong Chính phủ trong mô hình. Chỉ dùng xấp xỉ bậc nhất. Giữ dòng tiền và tỷ trọng không đổi; không tính thu nhập trong kỳ, độ lồi, phí hay vỡ nợ thực tế. Tách thay đổi đường cong khỏi thay đổi chênh lệch tín dụng.

| Hệ số nhạy cảm (năm) | Danh mục thực tế | Chuẩn chính sách |
| --- | ---: | ---: |
| Duration tại kỳ hạn 2 năm | 2,7 | 1,2 |
| Duration tại kỳ hạn 10 năm | 1,7 | 3,2 |
| Duration theo chênh lệch tín dụng trên toàn danh mục | 2,4 | 1,8 |

1. Tính duration khi đường cong dịch song song và mức thay đổi giá trị tuyệt đối của danh mục thực tế, tính bằng đồng trên mỗi điểm cơ bản. So hai mức thay đổi giá khi cả đường cong **tăng 50 điểm cơ bản**, còn chênh lệch tín dụng không đổi.
2. Trong một kịch bản khác, lãi suất Chính phủ kỳ hạn 2 năm tăng **75 điểm cơ bản**, kỳ hạn 10 năm tăng **25 điểm**, chênh lệch tín dụng tăng **80 điểm cơ bản**. Tính riêng phần tác động từ đường cong và từ chênh lệch tín dụng cho mỗi danh mục. Kiểm lại số tiền lỗ ước tính của danh mục thực tế và mức thấp hơn chuẩn, tính theo điểm phần trăm.
3. Trong kịch bản kết hợp này, danh mục chỉ được thấp hơn chuẩn tối đa **1,00 điểm phần trăm**. Nêu mức vượt giới hạn hoặc phần còn dư. Giải thích vì sao không thể suy kết quả chỉ từ duration song song, và vì sao đây không phải mức lỗ tối đa. Đề xuất một việc cần kiểm tra trước khi quyết định.

::reading-answer
Cả hai có duration song song bằng **4,4**. Độ lớn thay đổi giá trị của danh mục thực tế bằng 2.000 triệu × 4,4 × 0,0001 = **0,88 triệu đồng mỗi điểm cơ bản**. Khi cả đường cong tăng 50 điểm cơ bản, giá của cả hai giảm **2,20%**.

| Danh mục | Tác động kỳ hạn 2 năm | Tác động kỳ hạn 10 năm | Tổng tác động đường cong | Tác động chênh lệch tín dụng | Tổng cộng |
| --- | ---: | ---: | ---: | ---: | ---: |
| Thực tế | −2,025% | −0,425% | −2,45% | −1,92% | −4,37% |
| Chuẩn | −0,90% | −0,80% | −1,70% | −1,44% | −3,14% |

Danh mục thực tế lỗ giá ước tính **87,40 triệu đồng**. So với chuẩn, phần đường cong làm giảm thêm 0,75 điểm, phần chênh lệch tín dụng giảm thêm 0,48 điểm; tổng chênh lệch là **−1,23 điểm phần trăm**. Mức kém chuẩn vượt giới hạn **0,23 điểm**. Hai danh mục nhạy như nhau khi đường cong dịch song song nhưng phân bổ độ nhạy khác nhau giữa kỳ hạn và giữa các mức rủi ro tín dụng. Có thể định giá lại từng trái phiếu, kiểm tra giá có giao dịch được, xem khả năng bán đúng hạn, hoặc kiểm tra lỗ vỡ nợ mà spread duration chưa phản ánh.
::end-reading-answer`,
);

export const currencyHedgePractice = p(
  `## Hedge the initial USD amount, not the unknown profit

A fictional VND account buys an investment worth **USD 100,000** on 30 June at spot **25,000 VND per USD**. It pays no intermediate cash. At 31 December, its USD total return is **+8%**, so its terminal USD value can be found from the beginning balance. Compare an unhedged position with a short USD forward on exactly **USD 100,000**, entered on 30 June at **24,900 VND per USD**, settling on 31 December. There is no upfront payment in this teaching case. Net settlement is economically equivalent to selling the agreed USD amount at the forward and converting the remainder at spot. Ignore margin, default, tax, and fees unless a question specifies a fee.

| Scenario | 31 December spot (VND per USD) |
| --- | ---: |
| USD weakens | 24,000 |
| USD strengthens | 26,000 |

1. Compute the starting VND value and ending USD value. For each scenario compute unhedged VND proceeds and return using both proceeds and the two compounded return factors.
2. Compute the forward gain or loss in VND. Reconcile total hedged proceeds and return. How many USD remain exposed in December? Explain why a 100% hedge of the initial USD value does not cover all end wealth.
3. If a settlement fee of **5 million VND** applies only to the hedge, compute net hedged returns and the ending spot at which the hedge and no hedge produce equal net proceeds. State at least two differences between this payoff calculation and an investment decision.

::reading-answer
The starting value is **2,500 million VND** and ending USD value is **108,000**. The FX effects are −4% and +4%, from dividing end spot by opening spot. The unhedged growth factors are 1.08 × 0.96 and 1.08 × 1.04, not simply 8% minus or plus 4%.

| Ending spot | Unhedged proceeds (million VND) | Unhedged return | Forward gain/loss (million VND) | Hedged proceeds (million VND) | Hedged return | Hedged return after fee |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 24,000 | 2,592 | 3.68% | +90 | 2,682 | 7.28% | 7.08% |
| 26,000 | 2,808 | 12.32% | −110 | 2,698 | 7.92% | 7.72% |

For the short USD forward, payoff is 100,000 × (24,900 − ending spot). Only **USD 8,000** remains to be converted at terminal spot if the forward settles as assumed. The fee reduces each hedged return by 5/2,500 = 0.20 percentage points. The net break-even is **24,850 VND per USD**, where forward proceeds relative to spot exactly equal the fee. Below that spot the hedge increases net final proceeds; above it the hedge reduces them. This is not the probability of gaining from a hedge. The USD investment return is not known at inception, and liquidity, collateral, counterparty, rollover and policy constraints still matter.
::end-reading-answer`,
  `## Phòng hộ số USD ban đầu, không khóa được khoản lãi chưa biết

Ngày 30/6, một tài khoản giả định bằng đồng Việt Nam mua khoản đầu tư trị giá **100.000 USD** theo tỷ giá giao ngay **25.000 đồng/USD**. Không nhận tiền giữa kỳ. Ngày 31/12, tỷ suất toàn phần theo USD là **+8%**. So phương án không phòng hộ với phương án bán kỳ hạn đúng **100.000 USD**, ký ngày 30/6 ở mức **24.900 đồng/USD**, thanh toán ngày 31/12. Giả sử không trả tiền khi ký. Thanh toán chênh lệch cho kết quả tương đương bán lượng USD đã cam kết theo tỷ giá kỳ hạn rồi đổi phần còn dư theo tỷ giá giao ngay. Không tính ký quỹ, vỡ nợ, thuế hoặc phí trừ khi câu hỏi nêu rõ.

| Kịch bản | Tỷ giá giao ngay ngày 31/12 (đồng/USD) |
| --- | ---: |
| USD giảm giá | 24.000 |
| USD tăng giá | 26.000 |

1. Tính giá trị ban đầu bằng đồng Việt Nam và giá trị cuối kỳ bằng USD. Với mỗi tỷ giá cuối kỳ, tính tiền thu và tỷ suất khi không phòng hộ. Kiểm tra tỷ suất bằng cả cách lấy tiền cuối kỳ chia vốn đầu kỳ và cách nhân hai hệ số tăng trưởng.
2. Tính lãi hoặc lỗ trên hợp đồng kỳ hạn bằng đồng Việt Nam. Đối chiếu số tiền thu và tỷ suất sau phòng hộ. Cuối kỳ còn bao nhiêu USD chịu biến động tỷ giá? Giải thích vì sao phòng hộ 100% giá trị USD ban đầu vẫn không khóa hết giá trị cuối kỳ.
3. Nếu chỉ phương án phòng hộ chịu **5 triệu đồng** phí thanh toán, tính tỷ suất ròng và tìm tỷ giá cuối kỳ mà hai phương án cho tiền thu ròng bằng nhau. Nêu ít nhất hai điểm cần xem thêm trước khi dùng bài tính để ra quyết định đầu tư.

::reading-answer
Vốn đầu kỳ là **2.500 triệu đồng** và giá trị cuối kỳ theo USD là **108.000 USD**. Biến động tỷ giá là −4% và +4% do lấy tỷ giá cuối kỳ chia tỷ giá đầu kỳ rồi trừ 1. Hệ số tăng tài sản khi không phòng hộ là 1,08 × 0,96 và 1,08 × 1,04, không chỉ lấy 8% cộng hoặc trừ 4%.

| Tỷ giá cuối kỳ | Thu khi không phòng hộ (triệu đồng) | Tỷ suất không phòng hộ | Lãi/lỗ kỳ hạn (triệu đồng) | Thu sau phòng hộ (triệu đồng) | Tỷ suất sau phòng hộ | Tỷ suất phòng hộ sau phí |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 24.000 | 2.592 | 3,68% | +90 | 2.682 | 7,28% | 7,08% |
| 26.000 | 2.808 | 12,32% | −110 | 2.698 | 7,92% | 7,72% |

Lãi/lỗ của bên bán USD kỳ hạn bằng 100.000 × (24.900 − tỷ giá cuối kỳ). Còn **8.000 USD** phải đổi theo tỷ giá cuối kỳ nếu hợp đồng thanh toán như giả định. Phí làm giảm tỷ suất phòng hộ 5/2.500 = 0,20 điểm phần trăm. Tỷ giá **hòa vốn sau phí là 24.850 đồng/USD**: phần chênh lệch từ hợp đồng vừa đủ bù phí. Dưới mức này phòng hộ làm tăng tiền thu ròng; trên mức này phòng hộ làm giảm tiền thu ròng. Đây không phải xác suất phòng hộ có lãi. Tỷ suất tài sản theo USD chưa biết lúc ký; thanh khoản, tài sản bảo đảm, đối tác, gia hạn hợp đồng và chính sách vẫn cần kiểm tra.
::end-reading-answer`,
);
