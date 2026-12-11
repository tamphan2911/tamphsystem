import { p } from "../textbook-path/model";
import { investmentPairedReturnsCsv as csv } from "./textbook";

export const covarianceWorkshop = p(
  `## Use paired monthly observations

Two fictional VND funds have the monthly total returns below. Work as of **30 April 2025**. These four observations are for learning how to estimate co-movement, not for forecasting annual risk. A 60% A / 40% B comparison resets weights at the start of each month, with no fees or outside flows. You can use the table or [download the same data as CSV](${csv}); the CSV records returns as decimals, so 0.05 means 5%.

| Month | Fund A | Fund B |
| --- | ---: | ---: |
| Jan 2025 | −4% | 5% |
| Feb 2025 | 0% | 1% |
| Mar 2025 | 4% | 3% |
| Apr 2025 | 8% | −1% |

1. Compute each sample mean. Subtract the corresponding mean from each monthly return, multiply the two deviations **in the same row**, then divide the sum by 3 to obtain sample covariance. Calculate the two sample variances and the correlation.
2. Calculate the four monthly returns of the 60/40 portfolio and their sample standard deviation. Independently calculate that standard deviation using the weights, variances and covariance. Keep figures monthly.
3. Keeping the original variances and weights, change the modeled correlation to zero. Does the portfolio become safer than in the sample? Explain why changing the covariance does not change the weighted sample mean if the individual means are held fixed.

::reading-answer
Both means are **2%**. In decimal returns the deviation products are −0.0018, 0.0002, 0.0002, and −0.0018. The sum is −0.0032, so covariance is **−0.00106667**. A and B variances are 0.00266667 and 0.00066667; their volatilities are **5.16%** and **2.58%**, respectively. Dividing covariance by the product of the two standard deviations gives correlation **−0.80**.

| Month | 60/40 portfolio |
| --- | ---: |
| Jan | −0.40% |
| Feb | 0.40% |
| Mar | 3.60% |
| Apr | 4.40% |

The portfolio mean is **2.00%**. Both methods give sample variance 0.00055467 and monthly volatility **2.36%**. Zero modeled correlation removes the negative cross term and raises volatility to **3.27%**. The portfolio mean depends on the individual means and weights, not the covariance. Four paired returns do not establish a stable correlation, and a positive closing balance does not rule out a loss in any month.
::end-reading-answer`,
  `## Dùng tỷ suất của hai quỹ trong cùng tháng

Hai quỹ giả định bằng đồng Việt Nam có tỷ suất sinh lời toàn phần từng tháng như bảng dưới. Ngày chốt số liệu là **30/4/2025**. Bốn tháng này dùng để học cách đo mức đồng biến, không dùng để dự báo rủi ro năm. Danh mục so sánh đưa tỷ trọng về 60% A và 40% B đầu mỗi tháng, không có phí hay dòng tiền ngoài. Dùng bảng hoặc [tải cùng bộ số liệu dưới dạng CSV](${csv}). Trong tệp, tỷ suất ghi bằng số thập phân, chẳng hạn 0,05 tương ứng 5%.

| Tháng | Quỹ A | Quỹ B |
| --- | ---: | ---: |
| 1/2025 | −4% | 5% |
| 2/2025 | 0% | 1% |
| 3/2025 | 4% | 3% |
| 4/2025 | 8% | −1% |

1. Tính trung bình mẫu của mỗi quỹ. Lấy tỷ suất từng tháng trừ trung bình của quỹ tương ứng. Nhân hai độ lệch **trong cùng hàng**, cộng lại rồi chia cho 3 để tính hiệp phương sai mẫu. Tính tiếp hai phương sai mẫu và hệ số tương quan.
2. Tính tỷ suất của danh mục 60/40 trong bốn tháng và độ lệch chuẩn mẫu. Kiểm tra kết quả bằng cách tính lại từ tỷ trọng, hai phương sai và hiệp phương sai. Giữ nguyên đơn vị theo tháng.
3. Giữ nguyên hai phương sai và tỷ trọng, nhưng giả sử tương quan bằng 0. Danh mục có ít biến động hơn kết quả mẫu không? Vì sao thay hiệp phương sai không làm đổi trung bình danh mục khi hai mức trung bình riêng không đổi?

::reading-answer
Cả hai trung bình bằng **2%**. Khi dùng số thập phân, tích các độ lệch lần lượt là −0,0018; 0,0002; 0,0002 và −0,0018. Tổng là −0,0032 nên hiệp phương sai bằng **−0,00106667**. Phương sai của A và B là 0,00266667 và 0,00066667, tương ứng độ biến động **5,16%** và **2,58%**. Chia hiệp phương sai cho tích hai độ lệch chuẩn được tương quan **−0,80**.

| Tháng | Danh mục 60/40 |
| --- | ---: |
| 1 | −0,40% |
| 2 | 0,40% |
| 3 | 3,60% |
| 4 | 4,40% |

Trung bình của danh mục bằng **2,00%**. Cả hai cách cho phương sai mẫu 0,00055467 và độ biến động tháng **2,36%**. Nếu giả sử tương quan bằng 0, số hạng chéo âm biến mất và độ biến động tăng lên **3,27%**. Trung bình danh mục chỉ phụ thuộc vào tỷ trọng và trung bình riêng. Bốn cặp tỷ suất chưa đủ để kết luận tương quan ổn định; giá trị cuối kỳ dương cũng không loại trừ lỗ trong một tháng bất kỳ.
::end-reading-answer`,
);

export const frontierPractice = p(
  `## Rebuild the frontier under a change in correlation

A fictional education fund allocates its **risky sleeve only** between Growth and Bonds. The cash reserve is outside this sleeve. Weights are nonnegative and sum to one. All numbers are one-year VND forecasts before costs, not extrapolations from the earlier monthly sample. Ignore all fees and transfers.

| Sleeve asset | Expected return | Volatility |
| --- | ---: | ---: |
| Growth | 10% | 18% |
| Bonds | 5% | 10% |

Base correlation is **0.10**. In a correlation stress it rises to **0.80**; nothing else changes. The committee wants **at least 7%** expected return and **at most 11%** modeled volatility in the risky sleeve.

1. In both cases compute covariance and the unconstrained minimum-variance Growth weight. Restrict it to the long-only interval. Show volatility for 0%, 40%, 50% and 100% Growth and for the constrained minimum. Plot expected return vertically versus volatility horizontally if using a spreadsheet.
2. In the base case, does the minimum-variance portfolio meet the return target? Why is the 100% Bonds point dominated? Find the lowest-volatility choice meeting the return target and test the risk limit.
3. Under stress, is any long-only weight able to meet both requirements? Explain using how portfolio variance behaves for weights at or above the required Growth share. Do not relax a constraint silently.

::reading-answer
Covariance moves from **0.0018** to **0.0144**. In the base case, (0.10² − 0.0018)/(0.18² + 0.10² − 2 × 0.0018) gives **21.13% Growth**. Under stress the unconstrained weight is **−32.35%**, so the long-only minimum is **0%**.

| Growth weight | Expected return | Base volatility | Stress volatility |
| --- | ---: | ---: | ---: |
| 0% | 5.00% | 10.00% | 10.00% |
| 21.13% (base minimum) | 6.06% | 9.09% | 11.17% |
| 40% | 7.00% | 9.82% | 12.53% |
| 50% | 7.50% | 10.72% | 13.34% |
| 100% | 10.00% | 18.00% | 18.00% |

The base minimum has higher expected return and lower volatility than 100% Bonds, but is below the 7% target. The target requires at least **40% Growth**. Variance rises on that part of the base curve, so 40% is the lowest-risk base choice that meets the target and sits below 11%.

In the stress case variance rises throughout the long-only interval, so 40% has the lowest stress volatility among the choices that reach 7%. Its **12.53%** exceeds the limit. No allowed mix reaches both thresholds. Report the conflict and present alternatives for approval; do not claim a third mix is feasible without checking its inputs and mandate.
::end-reading-answer`,
  `## Lập lại đường biên khi tương quan thay đổi

Một quỹ giáo dục giả định chỉ phân bổ **phần danh mục rủi ro** giữa nhóm Tăng trưởng và nhóm Trái phiếu. Tiền dự trữ nằm ngoài phần này. Tỷ trọng của mỗi nhóm không âm, tổng bằng một. Các số liệu là dự báo một năm tính bằng đồng Việt Nam trước chi phí, không suy từ mẫu tháng ở bài trước. Bỏ qua phí và dòng tiền chuyển vào, ra.

| Nhóm tài sản | Tỷ suất kỳ vọng | Độ biến động |
| --- | ---: | ---: |
| Tăng trưởng | 10% | 18% |
| Trái phiếu | 5% | 10% |

Tương quan cơ sở là **0,10**. Trong kịch bản xấu, tương quan tăng lên **0,80**, các dữ kiện khác giữ nguyên. Hội đồng yêu cầu phần danh mục rủi ro có tỷ suất kỳ vọng **ít nhất 7%** và độ biến động theo mô hình **không quá 11%**.

1. Ở mỗi kịch bản, tính hiệp phương sai và tỷ trọng Tăng trưởng làm phương sai thấp nhất khi chưa xét ràng buộc. Sau đó tìm nghiệm trong đoạn từ 0% đến 100%. Tính độ biến động tại các tỷ trọng Tăng trưởng 0%, 40%, 50%, 100% và tại nghiệm trong đoạn. Nếu dùng bảng tính, có thể vẽ tỷ suất kỳ vọng theo trục dọc và độ biến động theo trục ngang.
2. Ở kịch bản cơ sở, danh mục có phương sai thấp nhất đạt mục tiêu tỷ suất chưa? Vì sao phương án chỉ nắm Trái phiếu kém hơn danh mục đó? Tìm phương án ít biến động nhất trong số các phương án đạt mục tiêu, rồi kiểm tra giới hạn rủi ro.
3. Trong kịch bản xấu, có tỷ trọng nào đạt cả hai yêu cầu mà không bán khống không? Giải thích bằng cách xét phương sai ở các tỷ trọng Tăng trưởng từ mức tối thiểu để đạt mục tiêu trở lên. Không tự ý nới giới hạn.

::reading-answer
Hiệp phương sai tăng từ **0,0018** lên **0,0144**. Ở kịch bản cơ sở, (0,10² − 0,0018)/(0,18² + 0,10² − 2 × 0,0018) cho **21,13% Tăng trưởng**. Trong kịch bản xấu, nghiệm chưa xét giới hạn là **−32,35%**. Vì không được bán khống, nghiệm khả thi cho độ biến động thấp nhất là **0%**.

| Tỷ trọng Tăng trưởng | Tỷ suất kỳ vọng | Độ biến động cơ sở | Độ biến động khi tương quan tăng |
| --- | ---: | ---: | ---: |
| 0% | 5,00% | 10,00% | 10,00% |
| 21,13% (nghiệm cơ sở) | 6,06% | 9,09% | 11,17% |
| 40% | 7,00% | 9,82% | 12,53% |
| 50% | 7,50% | 10,72% | 13,34% |
| 100% | 10,00% | 18,00% | 18,00% |

Nghiệm cơ sở có tỷ suất kỳ vọng cao hơn và độ biến động thấp hơn phương án chỉ nắm Trái phiếu, nhưng chưa đạt 7%. Muốn đạt 7% phải giữ ít nhất **40% Tăng trưởng**. Phương sai tăng trên đoạn từ đó trở lên, nên 40% là tỷ trọng ít rủi ro nhất trong số phương án đạt mục tiêu ở kịch bản cơ sở và vẫn dưới 11%.

Trong kịch bản xấu, phương sai tăng trên cả đoạn tỷ trọng được phép. Do đó 40% vẫn có độ biến động thấp nhất trong số phương án đạt 7%, nhưng mức **12,53%** vượt giới hạn. Không có phương án được phép nào đáp ứng cả hai yêu cầu. Báo rõ xung đột và trình phương án khác để được phê duyệt; không khẳng định một danh mục thứ ba khả thi khi chưa kiểm tra dữ kiện và nhiệm vụ đầu tư.
::end-reading-answer`,
);
