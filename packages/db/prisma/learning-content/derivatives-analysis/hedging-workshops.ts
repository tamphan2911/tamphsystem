import { p } from "../textbook-path/model";

export const basisWorkshop = p(
  `## Compare net sale prices, not stand-alone futures P&L

A grower expects to sell **120 tonnes** of a fictional crop on 30 September at the local cash quote. The 28 June quote of the chosen futures is **19.20 million VND per tonne**. One contract covers **10 tonnes**. Compare no hedge, a short of 8 contracts and a short of 12. On 30 September, close futures at the quoted price before any physical delivery notice and sell the crop separately. The round-trip fee is **0.12 million VND per contract**. For this exercise assume sufficient margin funding and ignore interest and bid–ask costs beyond that stated fee.

| Close scenario | Local spot (million VND/t) | Futures (million VND/t) |
| --- | ---: | ---: |
| Lower prices | 16.90 | 17.50 |
| Higher prices | 20.10 | 20.65 |

1. Compute the closing basis in each scenario using spot minus futures. Explain why the two prices differ even though both refer to the same broad crop.
2. For each strategy compute physical receipts, signed futures P&L, the fee, combined receipts and effective price per tonne. Verify the one-for-one result by adding closing basis to the entry futures price and subtracting fees per physical tonne.
3. Which strategy reduces the difference between scenario receipts most? Does this make the one-for-one hedge a guaranteed price or the best policy under every funding condition? Explain why the futures loss in the high-price scenario is not by itself a bad result.

::reading-answer
Closing basis is **−0.60** or **−0.55 million VND/t**. A local sale can differ in grade, location or timing from the exchange reference. In this exercise we observe the basis; we do not infer which particular cause produced it.

| Scenario | Short contracts | Physical receipts | Futures P&L | Fees | Net receipts (million VND) | Effective price (million VND/t) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Lower | 0 | 2,028.00 | 0.00 | 0.00 | 2,028.00 | 16.900 |
| Lower | 8 | 2,028.00 | +136.00 | 0.96 | 2,163.04 | 18.025 |
| Lower | 12 | 2,028.00 | +204.00 | 1.44 | 2,230.56 | 18.588 |
| Higher | 0 | 2,412.00 | 0.00 | 0.00 | 2,412.00 | 20.100 |
| Higher | 8 | 2,412.00 | −116.00 | 0.96 | 2,295.04 | 19.125 |
| Higher | 12 | 2,412.00 | −174.00 | 1.44 | 2,236.56 | 18.638 |

Short futures P&L is contracts × 10 × (19.20 − closing futures). For 12 contracts the before-fee effective prices are 19.20−0.60=18.60 and 19.20−0.55=18.65. Each price falls by 1.44/120=0.012 after fees. The scenario receipts gap shrinks from **384.00** with no hedge to **132.00** with eight contracts and **6.00 million VND** with twelve. The remaining difference on twelve comes from basis. Higher physical receipts offset much of the futures loss in the higher scenario. This does not prove the hedge is best for all paths, quantities or margin capacity, and two scenarios do not estimate a variance.
::end-reading-answer`,
  `## So giá thực nhận, không xét riêng lãi lỗ hợp đồng tương lai

Một nhà sản xuất dự kiến bán **120 tấn** nông sản giả định ngày 30/9 theo giá tại địa phương. Giá hợp đồng tương lai được chọn ngày 28/6 là **19,20 triệu đồng/tấn**. Mỗi hợp đồng ứng với **10 tấn**. So ba phương án: không phòng hộ, bán 8 hợp đồng và bán 12 hợp đồng. Ngày 30/9, đóng vị thế ở giá tương lai trong bảng trước khi phải thông báo giao nhận; bán hàng thật riêng. **Phí cho cả lượt mở và đóng là 0,12 triệu đồng mỗi hợp đồng.** Giả sử đủ tiền ký quỹ, không tính lãi vốn và chênh lệch mua bán ngoài khoản phí đã nêu.

| Kịch bản khi đóng | Giá giao ngay địa phương (triệu đồng/tấn) | Giá tương lai (triệu đồng/tấn) |
| --- | ---: | ---: |
| Giá thấp hơn | 16,90 | 17,50 |
| Giá cao hơn | 20,10 | 20,65 |

1. Tính chênh lệch cơ sở lúc đóng theo giá giao ngay trừ giá tương lai. Giải thích vì sao hai mức giá có thể khác dù cùng nói đến một loại nông sản.
2. Với mỗi phương án, tính tiền bán hàng thật, lãi lỗ có dấu từ hợp đồng, phí, tổng tiền ròng và giá thực nhận mỗi tấn. Kiểm lại phương án một đổi một bằng cách lấy giá tương lai khi mở cộng chênh lệch lúc đóng rồi trừ phí trên mỗi tấn hàng thật.
3. Phương án nào thu hẹp chênh lệch tiền thu giữa hai kịch bản nhiều nhất? Kết quả đó có bảo đảm giá hay chứng minh phương án tốt nhất với mọi nguồn tiền ký quỹ không? Vì sao lỗ hợp đồng trong kịch bản giá cao chưa phải kết quả xấu?

::reading-answer
Chênh lệch lúc đóng bằng **−0,60** hoặc **−0,55 triệu đồng/tấn**. Giá bán địa phương có thể khác mức sở giao dịch dùng do phẩm cấp, địa điểm hoặc thời điểm. Trong đề ta quan sát được chênh lệch; không đủ thông tin để quy nó về một nguyên nhân cụ thể.

| Kịch bản | Số hợp đồng bán | Thu bán hàng thật | Lãi lỗ tương lai | Phí | Thu ròng (triệu đồng) | Giá thực nhận (triệu đồng/tấn) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Thấp | 0 | 2.028,00 | 0,00 | 0,00 | 2.028,00 | 16,900 |
| Thấp | 8 | 2.028,00 | +136,00 | 0,96 | 2.163,04 | 18,025 |
| Thấp | 12 | 2.028,00 | +204,00 | 1,44 | 2.230,56 | 18,588 |
| Cao | 0 | 2.412,00 | 0,00 | 0,00 | 2.412,00 | 20,100 |
| Cao | 8 | 2.412,00 | −116,00 | 0,96 | 2.295,04 | 19,125 |
| Cao | 12 | 2.412,00 | −174,00 | 1,44 | 2.236,56 | 18,638 |

Lãi lỗ vị thế bán bằng số hợp đồng × 10 × (19,20 − giá tương lai lúc đóng). Với 12 hợp đồng, giá thực nhận trước phí là 19,20−0,60=18,60 và 19,20−0,55=18,65. Phí làm giảm mỗi giá 1,44/120=0,012. Chênh lệch tiền thu giữa hai kịch bản giảm từ **384,00** khi không phòng hộ xuống **132,00** với 8 hợp đồng và **6,00 triệu đồng** với 12 hợp đồng. Phần chênh còn lại của 12 hợp đồng đến từ giá cơ sở. Khi giá cao, tiền bán hàng thật cao hơn và bù được phần lớn lỗ tương lai. Kết quả này không chứng minh phòng hộ tốt nhất với mọi diễn biến, sản lượng hay khả năng ký quỹ. Hai kịch bản cũng chưa đủ để ước lượng phương sai.
::end-reading-answer`,
);

export const sizingPractice = p(
  `## Size a cross hedge with a finite cash budget

A second producer expects to sell **125 tonnes** one month from now. Its own crop has no matching futures contract. A related product trades in contracts of **10 tonnes**, quoted in the same VND per tonne units. The estimated standard deviations of one-month absolute price changes are **1.80** for spot and **1.50 million VND/t** for futures, with correlation **0.65**. Assume the estimates apply at the decision date. No overhedge is authorized: futures tonnes cannot exceed expected physical tonnes.

| Funding condition | Amount or timing |
| --- | --- |
| Available unrestricted cash for both postings | 170 million VND |
| Initial margin that remains tied up | 12 million VND per contract |
| Separate variation settlement in stress | Futures rise 0.60 million VND/t before physical proceeds arrive |

The desk must maintain the initial posting and pay the stress variation amount by the same-day deadline. There are no other cash sources, fees or interest in this test. Treat this as a scenario limit, not a forecast of the largest possible call.

1. Compute h* and the theoretical short contract count. Compare the unhedged volatility of the change in total receipts with the modeled amounts using 9 and 10 contracts. Use σ²=σS²+h²σF²−2hρσSσF per tonne, with h equal to futures tonnes divided by physical tonnes. Report the total standard deviation in million VND.
2. Compute cash needed for each size, including both initial and variation payments. Find the best feasible integer under the given variance model. Explain why money from the later crop sale does not remove the cash constraint.
3. Suppose correlation falls to **0.35** with the same standard deviations and cash conditions. Recompute the theoretical and feasible integer sizes and compare the predicted benefit of keeping 9 with resizing. State what additional evidence you would want before changing a live hedge.

::reading-answer
At correlation 0.65, h* = 0.65×1.80/1.50 = **0.78**, giving **9.75 short contracts** before the whole-contract and cash tests. The adverse rise costs 0.60×10 = **6 million VND per contract**, on top of 12 tied up as margin. The cash limit is floor(170/18)=9 contracts, stricter than the 12-contract limit from expected physical tonnes.

| Candidate | Total standard deviation at ρ=0.65 (million VND) | Total cash required (million VND) |
| --- | ---: | ---: |
| 0 contracts | 225.00 | 0 |
| 9 short contracts | 171.35 | 162 |
| 10 short contracts | 171.03 | 180 |

The variance curve is convex and declines up to 9.75, so **nine** is the lowest-variance feasible integer. Ten has slightly lower modeled volatility but needs 10 million more than available. Nine uses 162 million, leaving 8 million unused under this scenario. The crop money arrives after the funding deadline.

At ρ=0.35, h*=0.42 and N*=5.25, so the best feasible integer becomes **five short contracts**. Five uses 90 million and gives modeled volatility **210.80 million**; six gives 211.07, while keeping nine gives 218.15. The unhedged level remains 225.00. A smaller estimate after the correlation change does not itself authorize new trading: check aligned dates and grades, more observations, actual contract liquidity, transaction costs and the policy for adjusting an existing hedge.
::end-reading-answer`,
  `## Chọn quy mô phòng hộ chéo khi nguồn tiền có hạn

Một nhà sản xuất khác dự kiến bán **125 tấn** sau một tháng. Nông sản này không có hợp đồng tương lai đúng loại, nhưng mặt hàng liên quan có hợp đồng **10 tấn**, cũng yết bằng đồng mỗi tấn. Độ lệch chuẩn ước tính của thay đổi giá tuyệt đối trong một tháng là **1,80 triệu đồng/tấn** với giao ngay và **1,50 triệu đồng/tấn** với tương lai; tương quan **0,65**. Giả sử ước lượng dùng được tại ngày quyết định. Chính sách không cho phòng hộ vượt mức: số tấn qua hợp đồng không được lớn hơn số tấn hàng thật dự kiến.

| Điều kiện về tiền | Số tiền hoặc thời điểm |
| --- | --- |
| Tiền tự do dùng cho cả hai khoản nộp | 170 triệu đồng |
| Ký quỹ ban đầu chưa được rút | 12 triệu đồng mỗi hợp đồng |
| Thanh toán biến đổi riêng trong căng thẳng | Giá tương lai tăng 0,60 triệu đồng/tấn trước khi thu được tiền bán hàng |

Phải duy trì khoản ký quỹ ban đầu và nộp phần lỗ theo giá trong ngày. Bài này không có nguồn tiền, phí hay lãi vốn nào khác. Đây là điều kiện dưới một kịch bản, không phải dự báo mức gọi ký quỹ cao nhất có thể.

1. Tính h* và số hợp đồng bán theo lý thuyết. So độ lệch chuẩn của biến động tổng tiền thu khi không phòng hộ với khi bán 9 và 10 hợp đồng. Dùng σ²=σS²+h²σF²−2hρσSσF cho mỗi tấn, trong đó h bằng số tấn qua hợp đồng chia số tấn hàng thật. Báo độ lệch chuẩn của tổng tiền theo triệu đồng.
2. Tính tiền cần cho từng phương án, gồm ký quỹ ban đầu và khoản phải nộp do giá đổi. Tìm số nguyên tốt nhất trong các phương án khả thi theo mô hình phương sai. Vì sao tiền bán hàng về sau không giải quyết được giới hạn tiền hiện tại?
3. Giả sử tương quan giảm còn **0,35**, còn các độ lệch chuẩn và điều kiện tiền giữ nguyên. Tính lại số lý thuyết và số nguyên khả thi tốt nhất. So mức giảm rủi ro ước tính nếu giữ 9 với nếu đổi quy mô. Nêu thêm bằng chứng cần có trước khi điều chỉnh một vị thế thực tế.

::reading-answer
Khi tương quan 0,65, h* = 0,65×1,80/1,50 = **0,78**, tức **9,75 hợp đồng bán** theo lý thuyết, trước khi xét số nguyên và tiền. Giá tăng gây lỗ 0,60×10 = **6 triệu đồng mỗi hợp đồng**, ngoài 12 triệu đã ký quỹ. Giới hạn tiền là phần nguyên của 170/18, tức 9 hợp đồng, chặt hơn giới hạn 12 hợp đồng do số tấn hàng thật.

| Phương án | Độ lệch chuẩn tổng tiền tại ρ=0,65 (triệu đồng) | Tổng tiền cần (triệu đồng) |
| --- | ---: | ---: |
| 0 hợp đồng | 225,00 | 0 |
| Bán 9 hợp đồng | 171,35 | 162 |
| Bán 10 hợp đồng | 171,03 | 180 |

Hàm phương sai lồi và giảm cho đến 9,75, nên **9 hợp đồng** có phương sai thấp nhất trong các số nguyên đủ điều kiện. Bán 10 có độ lệch chuẩn ước tính thấp hơn chút ít nhưng thiếu 10 triệu tiền. Bán 9 cần 162 triệu, còn dư 8 triệu theo kịch bản. Tiền bán nông sản chỉ về sau hạn nộp.

Khi ρ=0,35, h*=0,42 và N*=5,25, nên phương án nguyên khả thi tốt nhất là **bán 5 hợp đồng**. Bán 5 cần 90 triệu, độ lệch chuẩn ước tính **210,80 triệu đồng**; bán 6 cho 211,07, còn giữ 9 cho 218,15. Không phòng hộ vẫn là 225,00. Tỷ lệ ước tính giảm chưa đủ để đặt lệnh: kiểm tra ngày và phẩm cấp có khớp, thêm quan sát, thanh khoản thật, chi phí giao dịch và quy định điều chỉnh phòng hộ.
::end-reading-answer`,
);
