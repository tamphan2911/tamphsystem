import { p } from "../textbook-path/model";
import { investmentFactorReturnsCsv as csv } from "./textbook";

export const factorBetaWorkshop = p(
  `## Two portfolios with the same market beta

Work as of **30 June 2025**. All six rows are fictional monthly VND total returns on the same gross basis. Cash is a simplifying reference rate of 0.2% each month. Market is the explanatory index. Policy is a separate investment benchmark; do not use it in place of the market for these regressions. Use the table or [download these returns as CSV](${csv}), where 0.002 means 0.2%.

| Month | Cash | Market | Policy | Actual |
| --- | ---: | ---: | ---: | ---: |
| Jan | 0.2% | −3.8% | −2.9% | −2.3% |
| Feb | 0.2% | 2.2% | 1.9% | 1.5% |
| Mar | 0.2% | 6.2% | 5.1% | 5.7% |
| Apr | 0.2% | −1.8% | −1.3% | −1.5% |
| May | 0.2% | 4.2% | 3.5% | 3.3% |
| Jun | 0.2% | 0.2% | 0.3% | −0.1% |

1. Subtract cash from the market, policy and actual return in each row. Estimate the beta and intercept of policy and actual excess returns on market excess returns, using an intercept in both fits. A spreadsheet may use slope and intercept functions; or use matched covariance divided by market variance, then the difference of means.
2. Separately subtract the policy **total** return from the actual total return, row by row. Compute the arithmetic average active return, its sample standard deviation and monthly information ratio. Do not annualize six observations.
3. Would matching beta and mean active return establish that actual tracks the benchmark? What evidence would you need before making a claim about manager skill?

::reading-answer
Market excess returns are −4%, 2%, 6%, −2%, 4% and 0%, with a mean of 1%. Both policy and actual excess returns average 0.90%. In decimal units sample market variance is 0.0014 and both sample covariances with the market are 0.00112. Thus both betas are **0.80** and both fitted intercepts are **0.10 percentage points per month**: 0.90 − 0.80 × 1.00.

| Month | Active return (percentage points) |
| --- | ---: |
| Jan | +0.60 |
| Feb | −0.40 |
| Mar | +0.60 |
| Apr | −0.20 |
| May | −0.20 |
| Jun | −0.40 |

Mean active return is **0.00** and monthly tracking error is √(1.12/5) = **0.4733%**. The numerator 1.12 uses percentage-point deviations squared; for decimal units it is 0.000112. Monthly information ratio is **0**. Actual returns contain deviations the single market factor does not explain. This is not perfect tracking and the positive regression intercepts do not establish skill: even the policy has that intercept. Check a longer, independently defined sample, fees, exposures, and the uncertainty of the estimates.
::end-reading-answer`,
  `## Cùng beta thị trường nhưng không bám chuẩn như nhau

Ngày chốt là **30/6/2025**. Sáu hàng là tỷ suất sinh lời toàn phần giả định theo tháng, tính bằng đồng Việt Nam và cùng cơ sở trước phí. Dùng 0,2% mỗi tháng làm tỷ suất tham chiếu của phần tiền. Thị trường là chỉ số giải thích trong hồi quy; Chuẩn chính sách là danh mục chuẩn riêng dùng để so kết quả, không thay cho chỉ số thị trường khi tính beta. Dùng bảng hoặc [tải tệp CSV cùng bộ số liệu](${csv}); 0,002 tương ứng 0,2%.

| Tháng | Tiền | Thị trường | Chuẩn chính sách | Danh mục thực tế |
| --- | ---: | ---: | ---: | ---: |
| 1 | 0,2% | −3,8% | −2,9% | −2,3% |
| 2 | 0,2% | 2,2% | 1,9% | 1,5% |
| 3 | 0,2% | 6,2% | 5,1% | 5,7% |
| 4 | 0,2% | −1,8% | −1,3% | −1,5% |
| 5 | 0,2% | 4,2% | 3,5% | 3,3% |
| 6 | 0,2% | 0,2% | 0,3% | −0,1% |

1. Lấy tỷ suất thị trường, chuẩn và thực tế trừ tỷ suất phần tiền theo từng tháng. Hồi quy riêng tỷ suất vượt tiền của chuẩn và thực tế theo tỷ suất thị trường vượt tiền. Tính beta và hệ số chặn trong cả hai hồi quy. Có thể dùng hàm độ dốc và hệ số chặn trong bảng tính, hoặc lấy hiệp phương sai chia phương sai thị trường rồi đối chiếu trung bình.
2. Tính riêng tỷ suất toàn phần của danh mục thực tế trừ tỷ suất toàn phần của chuẩn từng tháng. Tính bình quân số học, độ lệch chuẩn mẫu của các chênh lệch và tỷ số thông tin theo tháng. Không quy đổi sáu quan sát này thành năm.
3. Cùng beta và chênh lệch trung bình có chứng minh danh mục bám chuẩn không? Muốn nhận xét năng lực người quản lý còn cần dữ kiện gì?

::reading-answer
Tỷ suất thị trường vượt tiền là −4%, 2%, 6%, −2%, 4% và 0%, trung bình bằng 1%. Cả chuẩn và danh mục thực tế đều sinh lời vượt tiền trung bình 0,90%. Khi tính bằng số thập phân, phương sai mẫu của thị trường là 0,0014 và cả hai hiệp phương sai với thị trường là 0,00112. Hai beta đều bằng **0,80**; hai hệ số chặn đều bằng **0,10 điểm phần trăm mỗi tháng**: 0,90 − 0,80 × 1,00.

| Tháng | Chênh lệch thực tế so với chuẩn (điểm phần trăm) |
| --- | ---: |
| 1 | +0,60 |
| 2 | −0,40 |
| 3 | +0,60 |
| 4 | −0,20 |
| 5 | −0,20 |
| 6 | −0,40 |

Chênh lệch bình quân bằng **0,00**. Độ lệch chuẩn của chênh lệch so với chuẩn (tracking error) theo tháng bằng √(1,12/5) = **0,4733%**. Số 1,12 là tổng bình phương độ lệch theo điểm phần trăm; nếu nhập tỷ suất dạng thập phân thì tổng là 0,000112. Tỷ số thông tin theo tháng bằng **0**. Danh mục thực tế còn biến động mà một nhân tố thị trường không giải thích được. Hai danh mục không bám nhau hoàn toàn và hệ số chặn dương không chứng minh năng lực, vì chuẩn cũng có cùng hệ số chặn. Cần mẫu dài hơn chọn theo quy tắc từ trước, phí, mức tiếp xúc với các nhân tố và độ bất định của ước tính.
::end-reading-answer`,
);

export const factorStressPractice = p(
  `## Explain a benchmark-relative loss under two factor shocks

Compare fixed starting weights, with no fees or trades during the stress window. All assets and returns are fictional. Market shock is **−8%**; a positive USD/VND factor means the dollar strengthens against VND and its shock is **+6%**. Factor sensitivities are estimated responses with all other model factors held constant. Use only the two factor contributions: hold intercepts and residuals at zero for this comparison. The shocks are assumptions, not predictions.

| Sleeve | Actual weight | Policy weight | Market beta | USD/VND loading |
| --- | ---: | ---: | ---: | ---: |
| Domestic growth | 40% | 30% | 1.35 | 0.20 |
| Exporters | 35% | 40% | 0.85 | 0.65 |
| Defensive | 25% | 30% | 0.45 | −0.15 |

1. Compute both portfolio loading pairs and the active exposures (actual minus policy). Explain why a beta or a currency loading is not the capital weight in that asset.
2. Compute the modeled market, currency and total shock effects for both portfolios. Reconcile the active result using the differences in loadings. The fund may lag policy by **no more than 0.50 percentage points** in this specified shock. Does the actual mix pass?
3. Move 5 percentage points of weight from Domestic growth to Defensive. Check the new active result against the unchanged policy. Give two reasons this exercise is not by itself a recommendation to trade.

::reading-answer
| Portfolio | Market beta | USD/VND loading | Market effect | Currency effect | Total shock effect |
| --- | ---: | ---: | ---: | ---: | ---: |
| Actual | 0.950 | 0.2700 | −7.60% | +1.62% | −5.98% |
| Policy | 0.880 | 0.2750 | −7.04% | +1.65% | −5.39% |
| Revised | 0.905 | 0.2525 | −7.24% | +1.515% | −5.725% |

Active exposures for the original mix are +0.070 market and −0.0050 USD/VND. Their contributions are −0.56 and −0.03 percentage points, totaling **−0.59 points**. The original mix therefore breaches the limit by 0.09 points. The revised mix has an active effect of **−0.335 points** and passes this one test. These loadings measure sensitivity, not the percent of capital held in a currency or stock index.

Costs, cash and other mandate constraints were not modeled. Loadings can change, the shocks have no assigned probabilities, and omitted risks or residuals can matter. Report the improvement under these assumptions without claiming a better expected return or universal risk reduction.
::end-reading-answer`,
  `## Giải thích vì sao danh mục kém chuẩn khi hai nhân tố cùng biến động

Dùng tỷ trọng đầu kỳ cố định, không tính phí hoặc giao dịch trong kịch bản. Mọi tài sản và tỷ suất đều là giả định. Nhân tố thị trường giảm **8%**. Nhân tố USD/VND dương nghĩa là USD lên giá so với VND; trong kịch bản này nhân tố tăng **6%**. Hệ số cho biết tài sản nhạy thế nào với một nhân tố khi giữ các nhân tố khác không đổi. Chỉ tính hai phần tác động này; đặt hệ số chặn và phần dư bằng 0 khi so sánh. Đây không phải dự báo.

| Nhóm tài sản | Tỷ trọng thực tế | Tỷ trọng chuẩn | Beta thị trường | Hệ số USD/VND |
| --- | ---: | ---: | ---: | ---: |
| Tăng trưởng nội địa | 40% | 30% | 1,35 | 0,20 |
| Doanh nghiệp xuất khẩu | 35% | 40% | 0,85 | 0,65 |
| Phòng thủ | 25% | 30% | 0,45 | −0,15 |

1. Tính hai hệ số của từng danh mục và chênh lệch mức tiếp xúc (lấy thực tế trừ chuẩn). Giải thích vì sao beta hoặc hệ số tỷ giá không phải tỷ trọng vốn đầu tư vào tài sản đó.
2. Tính riêng tác động thị trường, tỷ giá và tổng tác động của từng danh mục. Kiểm lại kết quả so với chuẩn bằng các chênh lệch hệ số. Quỹ được phép thấp hơn chuẩn **không quá 0,50 điểm phần trăm** trong kịch bản đã nêu. Danh mục thực tế có đạt không?
3. Giảm Tăng trưởng nội địa 5 điểm phần trăm và tăng Phòng thủ đúng lượng đó. So kết quả mới với chuẩn không đổi. Nêu hai lý do chưa thể chỉ dựa vào bài tính này để đề xuất giao dịch.

::reading-answer
| Danh mục | Beta thị trường | Hệ số USD/VND | Tác động thị trường | Tác động tỷ giá | Tổng tác động |
| --- | ---: | ---: | ---: | ---: | ---: |
| Thực tế | 0,950 | 0,2700 | −7,60% | +1,62% | −5,98% |
| Chuẩn | 0,880 | 0,2750 | −7,04% | +1,65% | −5,39% |
| Sau điều chỉnh | 0,905 | 0,2525 | −7,24% | +1,515% | −5,725% |

Chênh lệch hệ số ban đầu so với chuẩn là +0,070 với thị trường và −0,0050 với USD/VND, tương ứng −0,56 và −0,03 điểm phần trăm, cộng lại **−0,59 điểm phần trăm**. Như vậy danh mục ban đầu vượt mức lỗ tương đối cho phép 0,09 điểm. Phương án điều chỉnh thấp hơn chuẩn **0,335 điểm phần trăm**, đạt phép kiểm này. Các hệ số đo độ nhạy, không cho biết bao nhiêu phần trăm vốn đang nằm trong một đồng tiền hay chỉ số.

Bài tính chưa xét chi phí, tiền phải giữ hay các ràng buộc khác. Hệ số có thể đổi, đề không gán xác suất cho cú sốc, và những rủi ro ngoài mô hình vẫn có thể quan trọng. Chỉ ghi rằng phương án mới đỡ bất lợi trong giả định này, không suy ra kỳ vọng tốt hơn hoặc giảm rủi ro trong mọi tình huống.
::end-reading-answer`,
);
