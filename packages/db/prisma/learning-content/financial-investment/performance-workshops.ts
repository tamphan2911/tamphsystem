import { p } from "../textbook-path/model";

export const flowWorkshop = p(
  `## Explain two returns from one account

The account is measured over two equal-length periods. All values are in **million VND**; no external flow occurs except the deposit at the midpoint. Values include any trading costs already incurred. First ignore the separate management fee. In the final task, pay that fee out of the account at the end, after the last valuation shown.

| Observation | Portfolio value or flow (million VND) |
| --- | ---: |
| Start, immediately after initial funding | 1,000 |
| Midpoint, immediately before new deposit | 1,100 |
| Midpoint deposit | +500 |
| Midpoint, immediately after deposit | 1,600 |
| End, before separate management fee | 1,520 |
| Management fee deducted at end for net reporting | 8 |

1. Calculate both subperiod returns and link them into a time-weighted return (TWR) for the whole period. Explain why the change from 1,000 to 1,520 is not a 52% investment return.
2. Use the investor's signed cash flows to find the per-interval IRR and whole-period money-weighted return (MWR). A spreadsheet IRR uses the three equally spaced values; without a spreadsheet, multiply the present-value equation by the squared growth factor and solve the quadratic. Also estimate the whole-period return with Modified Dietz, weighting the midpoint deposit by one-half. Why do TWR and MWR differ?
3. Deduct 8 from the ending value and recompute TWR and MWR. A matched total-return policy index has a **4.20% TWR** over this same window and no management fee. Compare the portfolio before and after the specified fee, and state which return you would use to describe the investor's own experience.

::reading-answer
The first interval earns +10% (1,100/1,000−1); the second earns −5% (1,520/1,600−1). The deposit increases the amount invested, not performance. The linked TWR is 1.10×0.95−1 = **4.50%**.

The investor flows are −1,000, −500 and +1,520. For an interval growth factor z, solve 1,000z²+500z−1,520=0 and keep the positive growth factor. The interval IRR is **0.7975%** and whole-period MWR is z²−1 = **1.6013%**. Modified Dietz gives (1,520−1,000−500)/(1,000+0.5×500) = **1.60%**. Its closeness here is not a general accuracy guarantee. More money was exposed during the losing interval, so the investor's MWR is lower than TWR despite both being positive.

| Whole-period comparison | Before specified fee | After specified fee |
| --- | ---: | ---: |
| Ending value (million VND) | 1,520 | 1,512 |
| TWR | 4.50% | 3.95% |
| MWR | 1.6013% | 0.9605% |
| TWR minus 4.20% index | +0.30 points | −0.25 points |

Use 1,512 in the second interval and as the last IRR flow. The fee reduces TWR by 0.55 percentage points in this example, not simply 8/1,000, because it occurs at the end after the deposit. The net MWR answers what the investor's own capital earned. The matched TWR gap answers how the portfolio fared against the index. Report that the index has no management fee and do not subtract its TWR directly from investor MWR.
::end-reading-answer`,
  `## Vì sao cùng một tài khoản có hai tỷ suất?

Tài khoản được theo dõi qua hai khoảng thời gian dài bằng nhau. Mọi giá trị tính bằng **triệu đồng**. Chỉ có một dòng tiền bên ngoài là khoản nộp giữa kỳ. Số trong bảng đã phản ánh chi phí giao dịch nếu có. Ban đầu chưa tính khoản phí quản lý riêng. Ở yêu cầu cuối, trừ khoản phí đó ngay lúc kết thúc, sau giá trị cuối ghi trong bảng.

| Mốc quan sát | Giá trị danh mục hoặc dòng tiền (triệu đồng) |
| --- | ---: |
| Đầu kỳ, ngay sau khi góp vốn ban đầu | 1.000 |
| Giữa kỳ, ngay trước khi nộp thêm | 1.100 |
| Khoản tiền nộp giữa kỳ | +500 |
| Giữa kỳ, ngay sau khi nộp thêm | 1.600 |
| Cuối kỳ, trước phí quản lý riêng | 1.520 |
| Phí quản lý trừ cuối kỳ để báo số sau phí | 8 |

1. Tính tỷ suất của mỗi khoảng rồi ghép thành tỷ suất theo thời gian (TWR) cho cả kỳ. Giải thích vì sao danh mục từ 1.000 lên 1.520 không có nghĩa là đầu tư sinh lời 52%.
2. Ghi dòng tiền theo dấu nhìn từ nhà đầu tư, rồi tính tỷ suất hoàn vốn nội bộ mỗi khoảng (IRR) và tỷ suất theo dòng tiền (MWR) cho cả kỳ. Nếu dùng bảng tính, đưa ba giá trị cách đều vào hàm IRR. Nếu tính tay, nhân phương trình hiện giá với bình phương hệ số tăng trưởng để được phương trình bậc hai. Tính thêm xấp xỉ Modified Dietz cho cả kỳ, với trọng số một nửa cho khoản nộp giữa kỳ. Vì sao TWR và MWR khác nhau?
3. Trừ 8 khỏi giá trị cuối và tính lại TWR, MWR. Chỉ số chính sách cùng kỳ, cùng cách tính thu nhập, có **TWR 4,20%** và không chịu phí quản lý. So kết quả trước và sau phí với chỉ số, rồi nêu tỷ suất nào phản ánh trải nghiệm của chính nhà đầu tư.

::reading-answer
Khoảng đầu tăng 10% (1.100/1.000−1); khoảng sau giảm 5% (1.520/1.600−1). Khoản nộp chỉ làm nhiều vốn được đầu tư hơn, không phải tiền lãi. TWR ghép kỳ là 1,10×0,95−1 = **4,50%**.

Dòng tiền theo góc nhìn nhà đầu tư là −1.000, −500 và +1.520. Gọi z là hệ số tăng trưởng một khoảng. Giải 1.000z²+500z−1.520=0 và lấy hệ số tăng trưởng dương. IRR mỗi khoảng là **0,7975%**, nên MWR cả kỳ bằng z²−1 = **1,6013%**. Modified Dietz cho (1.520−1.000−500)/(1.000+0,5×500) = **1,60%**. Hai kết quả gần nhau trong ví dụ này không bảo đảm luôn gần nhau. Nhà đầu tư có nhiều vốn hơn đúng lúc danh mục giảm, nên MWR thấp hơn TWR dù cả hai đều dương.

| So sánh cho cả kỳ | Trước khoản phí nêu trên | Sau khoản phí nêu trên |
| --- | ---: | ---: |
| Giá trị cuối kỳ (triệu đồng) | 1.520 | 1.512 |
| TWR | 4,50% | 3,95% |
| MWR | 1,6013% | 0,9605% |
| TWR trừ chỉ số 4,20% | +0,30 điểm | −0,25 điểm |

Dùng 1.512 làm giá trị cuối của khoảng thứ hai và dòng tiền cuối trong IRR. Phí làm TWR giảm 0,55 điểm phần trăm trong ví dụ này, không phải lấy 8/1.000, vì phí phát sinh cuối kỳ sau khoản nộp. MWR sau phí cho biết số vốn của nhà đầu tư thực tế sinh lời ra sao. Chênh lệch TWR cho biết danh mục đứng đâu so với chỉ số. Ghi rõ chỉ số không chịu phí quản lý và không lấy MWR nhà đầu tư trừ thẳng TWR của chỉ số.
::end-reading-answer`,
);

export const attributionPractice = p(
  `## Reconcile a one-quarter gap before telling the story

A separately managed VND portfolio and its pre-agreed policy benchmark begin a quarter with the weights below. No cash, external flows or interim rebalancing occur. Both sets of sleeve returns are total returns on the same dates in VND, including trading effects where applicable. Actual sleeve returns exclude a one-time management fee of **0.20% of opening portfolio value**, charged at quarter-end; the benchmark pays no such fee.

| Sleeve | Actual opening weight | Policy opening weight | Actual total return | Benchmark sleeve total return |
| --- | ---: | ---: | ---: | ---: |
| Stocks | 65% | 55% | 10% | 8% |
| Bonds | 35% | 45% | 1% | 2% |

1. Compute both sleeves' contributions to actual return, both total returns and the arithmetic active return before the management fee.
2. Using one-period Brinson–Fachler with a separate interaction term, build a two-row table for allocation, selection and interaction. Verify that the total agrees with the active return. Explain why the bond sleeve can have a positive contribution, positive allocation effect and negative selection effect at the same time.
3. Reconcile after the management fee. Would you say that the manager reliably adds value? Give two checks you would perform before reaching that conclusion, and say why you cannot sum these effects with the next quarter's without a linking method.

::reading-answer
The stock and bond contributions to actual return are **6.50** and **0.35 percentage points**. They add to **6.85%**. The benchmark contributions are 55%×8% = 4.40 points and 45%×2% = 0.90 points, for **5.30%**. Gross active return is **+1.55 percentage points**.

| Effect (percentage points) | Allocation | Selection | Interaction | Total |
| --- | ---: | ---: | ---: | ---: |
| Stocks | +0.27 | +1.10 | +0.20 | +1.57 |
| Bonds | +0.33 | −0.45 | +0.10 | −0.02 |
| Total | +0.60 | +0.65 | +0.30 | +1.55 |

For bonds, allocation is (0.35−0.45)×(0.02−0.053)=+0.33 points: the portfolio underweights a sleeve with a below-total-benchmark return. Selection is 0.45×(0.01−0.02)=−0.45 points: actual bonds earned less than their bond benchmark. They still make a positive absolute contribution because their actual return is +1%.

The fee is **−0.20 points** on opening value, giving a **6.65%** net portfolio return and **+1.35 points** net active return. It belongs in a separate reconciliation line, not in selection. One quarter does not tell us whether performance persists. Check benchmark fit and examine out-of-sample or other periods after fees with matched risk and valuation methods. Each quarter starts from a different base; raw arithmetic effects will not generally sum to the difference between two independently compounded return paths. Use an explicitly documented linking method or keep quarterly effects separate.
::end-reading-answer`,
  `## Đối chiếu chênh lệch một quý trước khi giải thích kết quả

Một danh mục bằng đồng Việt Nam và chuẩn chính sách đã thống nhất từ trước có tỷ trọng đầu quý như bảng dưới. Không giữ tiền mặt, không có tiền vào ra và không tái cân bằng giữa kỳ. Tỷ suất từng nhóm là tỷ suất toàn phần theo đồng Việt Nam, cùng kỳ đo và đã tính tác động giao dịch nếu có. Tỷ suất các nhóm thực tế chưa trừ phí quản lý trả một lần vào cuối quý, bằng **0,20% giá trị danh mục đầu kỳ**. Chuẩn không chịu khoản phí này.

| Nhóm tài sản | Tỷ trọng thực tế đầu kỳ | Tỷ trọng chuẩn đầu kỳ | Tỷ suất toàn phần thực tế | Tỷ suất toàn phần chuẩn của nhóm |
| --- | ---: | ---: | ---: | ---: |
| Cổ phiếu | 65% | 55% | 10% | 8% |
| Trái phiếu | 35% | 45% | 1% | 2% |

1. Tính đóng góp của từng nhóm vào tỷ suất danh mục thực tế, tỷ suất của cả danh mục lẫn chuẩn, và chênh lệch số học so với chuẩn trước phí quản lý.
2. Dùng Brinson–Fachler cho một kỳ, có cột tương tác riêng. Lập bảng hai hàng để tính phân bổ, lựa chọn và tương tác. Kiểm tra tổng đúng bằng chênh lệch so với chuẩn. Giải thích vì sao nhóm trái phiếu vừa đóng góp dương, vừa có hiệu ứng phân bổ dương nhưng hiệu ứng lựa chọn âm.
3. Đối chiếu lại sau phí. Có thể kết luận người quản lý thường xuyên tạo thêm giá trị không? Nêu hai việc nên kiểm tra trước khi kết luận, rồi giải thích vì sao không thể cộng thẳng những hiệu ứng này với quý tiếp theo nếu không có cách liên kết kỳ.

::reading-answer
Cổ phiếu và trái phiếu lần lượt đóng góp **6,50** và **0,35 điểm phần trăm** vào danh mục. Tổng tỷ suất là **6,85%**. Trong chuẩn, đóng góp là 55%×8% = 4,40 điểm và 45%×2% = 0,90 điểm, cộng thành **5,30%**. Chênh lệch trước phí là **+1,55 điểm phần trăm**.

| Hiệu ứng (điểm phần trăm) | Phân bổ | Lựa chọn | Tương tác | Tổng |
| --- | ---: | ---: | ---: | ---: |
| Cổ phiếu | +0,27 | +1,10 | +0,20 | +1,57 |
| Trái phiếu | +0,33 | −0,45 | +0,10 | −0,02 |
| Tổng cộng | +0,60 | +0,65 | +0,30 | +1,55 |

Phân bổ trái phiếu là (0,35−0,45)×(0,02−0,053)=+0,33 điểm: danh mục nắm tỷ trọng thấp hơn chuẩn ở nhóm có tỷ suất chuẩn thấp hơn toàn chuẩn. Lựa chọn bằng 0,45×(0,01−0,02)=−0,45 điểm: trái phiếu thực tế kém chuẩn của nhóm. Tuy vậy, nhóm này vẫn đóng góp dương cho danh mục vì tỷ suất thực tế là +1%.

Phí tương ứng **−0,20 điểm** trên giá trị đầu kỳ. Tỷ suất ròng còn **6,65%** và chênh lệch ròng so với chuẩn là **+1,35 điểm**. Ghi phí thành dòng đối chiếu riêng, không gán vào lựa chọn. Một quý chưa đủ nói kết quả lặp lại. Hãy xem chuẩn có phù hợp và đối chiếu kết quả sau phí ở giai đoạn khác với cách đo rủi ro, định giá nhất quán. Mỗi quý bắt đầu từ một giá trị khác; các hiệu ứng số học cộng thẳng thường không bằng chênh lệch giữa hai chuỗi tỷ suất ghép kỳ. Cần công bố cách liên kết hoặc trình bày riêng từng quý.
::end-reading-answer`,
);
