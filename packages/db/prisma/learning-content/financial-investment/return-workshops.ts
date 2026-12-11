import { p } from "../textbook-path/model";

export const returnsWorkshop = p(
  `## Reconcile a two-year investment record

A fictional VND account holds a single fund across both years. Amounts below are **thousand VND per unit**. Distributions occur at each year-end and are reinvested at that closing ex-distribution price with no fees. There are no external additions or withdrawals. Inflation is measured over the same dates.

| Year | Opening price | Closing ex-distribution price | Distribution per unit | Inflation |
| --- | ---: | ---: | ---: | ---: |
| 2024 | 100 | 115 | 5 | 4% |
| 2025 | 115 | 95 | 2.75 | 3% |

1. Calculate price return, income return, and total return for each year. State why reinvestment lets you link the two total-return factors even though the number of units changes.
2. Compute the cumulative nominal return, the arithmetic average and the annual compound rate. Reconcile the two-year ending wealth if the opening investment was 100 million VND. Is the arithmetic average the constant growth rate?
3. Compute the **cumulative real** return using the product of the two inflation factors. Did purchasing power increase? Explain why neither return measure is a forecast.

::reading-answer
| Year | Price return | Income return | Total return |
| --- | ---: | ---: | ---: |
| 2024 | 15.00% | 5.00% | 20.00% |
| 2025 | −17.39% | 2.39% | −15.00% |

Each per-unit total return applies to all units held as the next year starts. The growth factor is 1.20 × 0.85 = **1.02**. This yields a cumulative nominal gain of **2.00%** and ending wealth of **102 million VND**. The arithmetic average is **2.50%**; the annual compound rate is √1.02 − 1 = **1.00%** (rounded).

Compare the wealth factor with the price-level factor 1.04 × 1.03 = 1.0712. Cumulative real return is 1.02/1.0712 − 1 = **−4.78%**. Ending nominal wealth rose but purchasing power fell. These figures describe the recorded period and say nothing by themselves about next year's return.
::end-reading-answer`,
  `## Đối chiếu kết quả đầu tư trong hai năm

Một quỹ giả định bằng đồng Việt Nam theo dõi cùng một loại chứng chỉ quỹ trong hai năm. Bảng ghi số tiền theo **nghìn đồng mỗi chứng chỉ**. Quỹ dùng toàn bộ khoản được chia cuối mỗi năm để mua thêm chứng chỉ ở giá cuối năm sau khi chia, không mất phí. Không có tiền góp hay rút từ bên ngoài. Tỷ lệ lạm phát được đo đúng trong từng năm.

| Năm | Giá đầu kỳ | Giá cuối kỳ sau khi chia | Tiền chia mỗi chứng chỉ | Lạm phát |
| --- | ---: | ---: | ---: | ---: |
| 2024 | 100 | 115 | 5 | 4% |
| 2025 | 115 | 95 | 2,75 | 3% |

1. Tách tỷ suất do giá thay đổi và tỷ suất từ khoản tiền được chia, rồi tính tỷ suất toàn phần từng năm. Vì sao vẫn nhân được hai hệ số tăng trưởng khi số chứng chỉ đã thay đổi?
2. Tính tỷ suất danh nghĩa lũy kế, bình quân số học và tỷ suất tăng trưởng đều mỗi năm. Đối chiếu giá trị cuối kỳ nếu đầu tư 100 triệu đồng lúc đầu. Bình quân số học có phải tỷ suất tăng đều đó không?
3. Nhân hai hệ số lạm phát rồi tính **tỷ suất thực lũy kế**. Sức mua tăng hay giảm? Giải thích vì sao các tỷ suất vừa tính không phải dự báo.

::reading-answer
| Năm | Tỷ suất do giá thay đổi | Tỷ suất từ khoản được chia | Tỷ suất toàn phần |
| --- | ---: | ---: | ---: |
| 2024 | 15,00% | 5,00% | 20,00% |
| 2025 | −17,39% | 2,39% | −15,00% |

Tỷ suất mỗi năm áp dụng cho toàn bộ số chứng chỉ đang nắm giữ ở đầu năm đó. Hệ số tài sản qua hai năm là 1,20 × 0,85 = **1,02**. Tỷ suất danh nghĩa lũy kế là **2,00%**, tương ứng **102 triệu đồng** cuối kỳ. Bình quân số học là **2,50%**, còn tỷ suất tăng trưởng đều mỗi năm là √1,02 − 1, xấp xỉ **1,00%**.

Hệ số tăng của mức giá là 1,04 × 1,03 = 1,0712. Tỷ suất thực lũy kế bằng 1,02/1,0712 − 1 ≈ **−4,78%**. Số tiền tăng nhưng sức mua giảm. Các phép tính mô tả hai năm đã qua, không cho biết riêng năm tới sẽ sinh lời bao nhiêu.
::end-reading-answer`,
);

export const allocationPractice = p(
  `## Choose a risky weight without breaking the mandate

A separate fictional grant fund has **1,000 million VND** and needs at least **350 million VND** in the cash bucket today. There is no borrowing or short selling. Its cash proxy earns **3%** across all modeled one-year states. Treat the risky sleeve as fixed. The return model is separate from the cash test and assumes no external flows or fees.

| State | Assumed probability | Risky sleeve total return |
| --- | ---: | ---: |
| Strong | 25% | 20% |
| Normal | 50% | 8% |
| Weak | 25% | −12% |

Use utility **U = E[r] − A × variance/2**, with returns as decimals and A as a preference parameter. Compare two investors with otherwise identical mandates: P has **A = 4**, Q has **A = 2**. The policy imposes no other limit.

1. Compute the risky sleeve's expected return, variance, volatility and Sharpe ratio at the cash rate. Show the three contributions to variance.
2. Find the maximum eligible risky weight. Calculate each investor's unconstrained weight and the weight they can actually choose. For both chosen weights give the cash amount, expected return and volatility. Explain why Q does not borrow in this case.
3. In an independent sensitivity, change only the probabilities to **20%, 50%, and 30%** respectively. Recalculate the risky sleeve mean and variance and the constrained weights for P and Q. Do not treat either set of probabilities as measured fact.

::reading-answer
Base expected return is **6.00%**. Variance is 0.25 × 0.14² + 0.50 × 0.02² + 0.25 × (−0.18)² = **0.0132** using decimals, so volatility is **11.49%** and Sharpe is about **0.2611**. Cash of 350 implies a maximum risky weight of **65%**.

| Investor | Unconstrained risky weight | Allowed choice | Cash (million VND) | Expected return | Volatility |
| --- | ---: | ---: | ---: | ---: | ---: |
| P | 56.82% | 56.82% | 431.82 | 4.70% | 6.53% |
| Q | 113.64% | 65.00% | 350.00 | 4.95% | 7.47% |

The interior formula is (0.06 − 0.03)/(A × 0.0132). Q's unconstrained result would require borrowing, but even an allocation of 100% breaches the cash rule. The 65% cap is the binding constraint for Q.

With the alternative probabilities, the risky mean is **4.40%**. The weighted second moment is 0.01552; minus 0.044² gives variance **0.013584**. The risky premium falls to 0.014. Chosen risk weights fall to about **25.77%** for P and **51.53%** for Q, neither at the cap. A change in assumptions alters the optimum even with unchanged preferences.
::end-reading-answer`,
  `## Chọn tỷ trọng tài sản rủi ro mà vẫn đủ tiền chi

Một quỹ tài trợ giả định khác có **1.000 triệu đồng**, cần giữ ít nhất **350 triệu đồng** bằng tiền tại ngày quyết định. Không vay và không bán khống. Phần tiền sinh lời **3%** trong mọi tình huống một năm của mô hình. Giữ nguyên thành phần bên trong nhóm tài sản rủi ro. Phép dự báo tỷ suất tách khỏi phép kiểm tiền giữ sẵn, không tính tiền góp, rút và phí.

| Tình huống | Xác suất giả định | Tỷ suất toàn phần của nhóm tài sản rủi ro |
| --- | ---: | ---: |
| Thuận lợi | 25% | 20% |
| Bình thường | 50% | 8% |
| Bất lợi | 25% | −12% |

Dùng điểm đánh giá **U = E[r] − A × phương sai/2**. Nhập tỷ suất ở dạng thập phân; A phản ánh mức ngại rủi ro. Hai nhà đầu tư có cùng ràng buộc, nhưng P có **A = 4**, còn Q có **A = 2**. Chính sách không đặt thêm giới hạn nào khác.

1. Tính tỷ suất kỳ vọng, phương sai, độ biến động và tỷ số Sharpe của nhóm tài sản rủi ro so với phần tiền. Ghi riêng phần đóng góp vào phương sai của từng tình huống.
2. Tìm tỷ trọng rủi ro lớn nhất được phép. Tính tỷ trọng tối ưu nếu bỏ giới hạn và tỷ trọng thực sự có thể chọn cho từng người. Với mỗi tỷ trọng đã chọn, nêu tiền giữ lại, tỷ suất kỳ vọng và độ biến động. Giải thích vì sao Q không được vay.
3. Trong một phép thử riêng, chỉ thay các xác suất lần lượt thành **20%, 50% và 30%**. Tính lại kỳ vọng, phương sai và tỷ trọng rủi ro được chọn của P và Q. Cả hai bộ xác suất đều là giả định, không phải dữ kiện đã đo.

::reading-answer
Tỷ suất kỳ vọng ban đầu là **6,00%**. Phương sai tính từ số thập phân bằng 0,25 × 0,14² + 0,50 × 0,02² + 0,25 × (−0,18)² = **0,0132**. Độ biến động bằng **11,49%**, tỷ số Sharpe khoảng **0,2611**. Phải giữ 350 triệu tiền nên tỷ trọng rủi ro tối đa là **65%**.

| Nhà đầu tư | Tỷ trọng rủi ro nếu không giới hạn | Tỷ trọng chọn | Tiền giữ lại (triệu đồng) | Tỷ suất kỳ vọng | Độ biến động |
| --- | ---: | ---: | ---: | ---: | ---: |
| P | 56,82% | 56,82% | 431,82 | 4,70% | 6,53% |
| Q | 113,64% | 65,00% | 350,00 | 4,95% | 7,47% |

Công thức khi chưa xét giới hạn là (0,06 − 0,03)/(A × 0,0132). Kết quả của Q đòi hỏi đi vay, nhưng ngay cả 100% tài sản rủi ro cũng không chừa đủ tiền. Giới hạn 65% quyết định lựa chọn của Q.

Theo bộ xác suất mới, kỳ vọng của nhóm rủi ro là **4,40%**. Bình quân có trọng số của bình phương tỷ suất là 0,01552; trừ 0,044² được phương sai **0,013584**. Phần bù rủi ro giảm còn 0,014. Tỷ trọng rủi ro giảm còn khoảng **25,77%** ở P và **51,53%** ở Q, không ai chạm mức trần. Chỉ cần đổi giả định, kết quả tối ưu đã thay đổi dù mức ngại rủi ro giữ nguyên.
::end-reading-answer`,
);
