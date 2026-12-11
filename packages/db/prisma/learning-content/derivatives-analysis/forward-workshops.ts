import { p } from "../textbook-path/model";

export const forwardWorkshop = p(
  `## Trace the dividend, delivery and replacement cash flows

On 1 March, a fictional share's reference spot is **100 thousand VND per share**. A dividend of **3 thousand VND per share** will be paid on 1 June to the spot holder (assume no tax or risk to receipt). A physically delivered forward matures on 1 September. From 1 March, the discount factor to 1 June is **0.98**, and to 1 September it is **0.96**. Initially assume one funding curve, divisible trades and no fees or credit risk. Quote all answers in thousand VND per share.

| Item at 1 March | Bid (you sell) | Ask (you buy) |
| --- | ---: | ---: |
| Tradable spot | 99.70 | 100.30 |
| Tradable September forward | 101.40 | 101.80 |

1. Start with the reference spot as though it were tradable at 100. Construct a loan schedule that buys one share, uses the dividend to repay the first loan, and carries the rest of the cost to September. What is the fair September delivery price?
2. An outstanding long requires **97** in September. Value it today at the reference prices by offsetting with a hypothetical fair short. What locked difference could the desk actually arrange at the quoted bid? Explain why the two results are different and whether the old contract legally disappears.
3. Using the bid and ask quotes, calculate both carry thresholds, assuming any short seller must reimburse the dividend on 1 June and can invest or borrow at the stated factors. Do either of the paired trades produce a positive September amount? Recheck if the forward bid alone rises to **101.50**. Assume concurrent execution and no further costs just for this calculation.

::reading-answer
The dividend finances **3×0.98=2.94** today; borrow that amount until June and the remaining **97.06** until September. The dividend pays the June debt of 3. In September the remaining debt is **97.06/0.96≈101.1042**. A matched short at that price would fund repayment when the owned share is delivered.

For the old long, the hypothetical offset locks **101.1042−97≈4.1042** in September, worth **3.94** today. At the quoted bid, offsetting locks **4.40** at maturity, worth **4.224** today before any close-out costs. The fair mark used reference inputs, whereas the quoted bid is an executable replacement quote under the question's assumptions. The new contract offsets economics, but both original delivery obligations still exist unless the parties can net or close them.

| Trade | Calculation at September (thousand VND/share) | Net |
| --- | --- | ---: |
| Buy spot at ask, finance net of dividend, sell forward | 101.40−(100.30−2.94)/0.96 | −0.0167 |
| Sell borrowed share at bid, reserve dividend reimbursement, buy forward | (99.70−2.94)/0.96−101.80 | −1.0083 |
| First strategy, forward bid now 101.50 | 101.50−(100.30−2.94)/0.96 | +0.0833 |

The carry cost is about **101.4167** and the reverse-carry proceeds are about **100.7917**. The theoretical cash-and-carry gain at the reference price does not survive the quoted costs. With the changed bid there is a small positive amount in the exercise only: additional costs or inability to trade at the quoted size can erase it.
::end-reading-answer`,
  `## Đối chiếu tiền cổ tức, tiền giao nhận và hợp đồng đối ứng

Ngày 1/3, giá giao ngay tham chiếu của một cổ phiếu giả định là **100 nghìn đồng/cổ phiếu**. Người giữ cổ phiếu nhận **3 nghìn đồng/cổ phiếu** cổ tức ngày 1/6 (giả sử nhận chắc chắn, không có thuế). Hợp đồng kỳ hạn giao cổ phiếu thật ngày 1/9. Tính từ ngày 1/3, hệ số chiết khấu đến 1/6 là **0,98** và đến 1/9 là **0,96**. Ban đầu giả sử dùng chung một đường lãi suất, có thể chia nhỏ giao dịch, không có phí hay rủi ro tín dụng. Ghi kết quả theo nghìn đồng/cổ phiếu.

| Báo giá ngày 1/3 | Giá bạn bán được | Giá bạn mua được |
| --- | ---: | ---: |
| Cổ phiếu giao ngay | 99,70 | 100,30 |
| Hợp đồng giao ngày 1/9 | 101,40 | 101,80 |

1. Trước hết coi mức 100 là giá giao dịch được. Lập hai khoản vay để mua một cổ phiếu: dùng cổ tức trả khoản đến hạn tháng 6, giữ phần nợ còn lại đến tháng 9. Từ đó tìm giá giao tháng 9 hợp lý.
2. Một hợp đồng mua đang giữ yêu cầu trả **97** vào tháng 9. Tính giá trị hiện tại theo giá tham chiếu bằng cách ghép với hợp đồng bán mới theo giá hợp lý. Nếu bán theo báo giá thực tế trong bảng, khóa được khoản chênh bao nhiêu? Vì sao hai kết quả khác nhau? Hợp đồng cũ có tự hết hiệu lực không?
3. Dùng các giá giao dịch được để tính hai ngưỡng mua giữ và bán khống. Giả sử bên bán khống phải trả lại cổ tức ngày 1/6 và có thể gửi hoặc vay theo hệ số đã cho. Có chiều nào còn lãi vào tháng 9 không? Tính lại nếu chỉ giá bạn bán kỳ hạn tăng lên **101,50**. Riêng câu này giả sử vào được các lệnh đồng thời, không phát sinh phí khác.

::reading-answer
Cổ tức tài trợ được **3×0,98=2,94** tại ngày 1/3. Vay số đó đến tháng 6 và vay **97,06** còn lại đến tháng 9. Dùng cổ tức trả đúng 3 vào tháng 6. Tháng 9, khoản nợ còn lại là **97,06/0,96≈101,1042**. Khi giao cổ phiếu, bán kỳ hạn theo giá đó sẽ thu vừa đủ tiền trả nợ.

Với hợp đồng mua cũ, nếu bán đối ứng theo giá hợp lý thì khóa **101,1042−97≈4,1042** tại tháng 9, bằng **3,94** hôm nay. Nếu dùng giá thực sự bán được, khóa **4,40** lúc đáo hạn, bằng **4,224** hôm nay trước chi phí tất toán. Một mức tính theo giả định tham chiếu, mức còn lại dựa trên giá giao dịch được trong đề. Hợp đồng mới bù dòng tiền và tài sản nhưng không tự xóa nghĩa vụ; phải kiểm tra có được bù trừ hay tất toán theo thỏa thuận không.

| Phương án | Phép tính vào tháng 9 (nghìn đồng/cổ phiếu) | Ròng |
| --- | --- | ---: |
| Mua giao ngay, vay sau khi tính cổ tức, bán kỳ hạn | 101,40−(100,30−2,94)/0,96 | −0,0167 |
| Bán cổ phiếu đi mượn, dành tiền trả cổ tức, mua kỳ hạn | (99,70−2,94)/0,96−101,80 | −1,0083 |
| Phương án đầu, nếu giá bán được tăng lên 101,50 | 101,50−(100,30−2,94)/0,96 | +0,0833 |

Chi phí mua và giữ là khoảng **101,4167**; số thu từ chiều bán khống tích lũy đến hạn là khoảng **100,7917**. Chênh lệch dương thấy ở mức tham chiếu không còn sau khi dùng giá giao dịch. Khi giá thay đổi, lãi dương rất nhỏ và chỉ đúng theo giả định của đề: thêm chi phí hoặc không khớp đủ số lượng là có thể hết lãi.
::end-reading-answer`,
);

export const currencyPractice = p(
  `## Audit a currency quote before committing to a hedge

An importer must pay **80,000 USD in exactly one year**. The interbank-style reference spot in this fictional exercise is **25,000 VND per USD**. Use annual effective reference rates of **7% in VND** and **3% in USD** to compute a model mark. Separately use the executable company rates below for the same one-year horizon. Ignore taxes and collateral for this exercise; assume ability to trade both currencies in the required size and no upfront forward payment.

| Executable rate | Bid or deposit | Ask or borrowing |
| --- | ---: | ---: |
| Spot (VND/USD) | 24,970 | 25,030 |
| One-year forward (VND/USD) | 26,120 | 26,200 |
| VND rate | 6.5% | 7.4% |
| USD rate | 2.7% | 3.4% |

1. Compute the reference delivery price two ways: use the ratio of discount factors and show the VND loan that funds a USD deposit maturing at exactly 1 USD. Explain why the result is not a prediction of next year's spot.
2. A separate older long for 80,000 USD at **25,500 VND/USD** also has exactly one year left and the same settlement terms. Find its present value at reference rates. Then say which side of the company forward quote the importer must use to buy USD on a **new** hedge and what VND payment it locks.
3. For each of the two funding directions, show the maturity threshold per USD, the loan, deposit and conversion cash flows that give it and the exact quote to compare. Does the **26,120 bid** prove an arbitrage because it is above the reference? Keep intermediate precision until the final result.

::reading-answer
At reference rates, buy **1/1.03 USD** today; at 25,000 the purchase costs **25,000/1.03 VND**. A one-year VND loan of that amount requires repayment **25,000×1.07/1.03≈25,970.87 VND**. A USD deposit matures at 1 USD. The same answer follows from **S×D_USD/D_VND**, with D_USD=1/1.03 and D_VND=1/1.07. The number is a covered funding comparison, not a forecast.

The old long's mark is **80,000×(25,000/1.03−25,500/1.07)≈35,205,517 VND**. That positive mark is not money for today's bills. If the importer needs a new long it buys USD at the forward **ask of 26,200** and locks **2,096,000,000 VND** payable in one year for 80,000 USD. If the old long already covers the same invoice, adding this new hedge would double the amount covered.

To deliver 1 USD via deposits, buy 1/1.027 USD at **spot ask 25,030** and borrow VND at 7.4%. The loan repayment is **25,030×1.074/1.027≈26,175.48 VND**, greater than the **26,120 bid** you would receive by selling forward. In reverse, borrow **1/1.034 USD**, sell it at **spot bid 24,970** and invest the VND at 6.5%. The deposit returns **24,970×1.065/1.034≈25,718.62 VND**, less than the **26,200 ask** you would have to pay to buy the USD needed for repayment. Neither covered trade earns a positive amount. Compare the quoted sides with these thresholds, not just with the reference mark.
::end-reading-answer`,
  `## Kiểm tra báo giá ngoại tệ trước khi quyết định phòng hộ

Doanh nghiệp nhập khẩu phải trả **80.000 USD đúng một năm nữa**. Tỷ giá giao ngay tham chiếu giả định là **25.000 đồng/USD**. Để tính giá theo mô hình, dùng lãi suất hiệu dụng một năm **7% với VND**, **3% với USD**. Khi kiểm tra giao dịch thật trong bài, dùng bảng báo giá doanh nghiệp có thể giao dịch được cùng kỳ một năm. Giả sử mua bán được đủ số lượng, không có thuế, ký quỹ hay tiền trả trước khi ký hợp đồng kỳ hạn.

| Mức giao dịch được | Giá bạn bán hoặc lãi tiền gửi | Giá bạn mua hoặc lãi đi vay |
| --- | ---: | ---: |
| Giao ngay (đồng/USD) | 24.970 | 25.030 |
| Kỳ hạn một năm (đồng/USD) | 26.120 | 26.200 |
| Lãi suất VND | 6,5% | 7,4% |
| Lãi suất USD | 2,7% | 3,4% |

1. Tính giá giao tham chiếu hai cách: lấy tỷ số hai hệ số chiết khấu; rồi lập khoản vay VND để gửi số USD vừa đủ nhận đúng 1 USD sau một năm. Vì sao kết quả không dự báo tỷ giá năm sau?
2. Một hợp đồng mua cũ riêng biệt cho 80.000 USD theo giá **25.500 đồng/USD** cũng còn đúng một năm với điều khoản thanh toán tương ứng. Tính giá trị hiện tại theo số tham chiếu. Nếu doanh nghiệp cần mở **một hợp đồng mới** để mua USD thì dùng cột giá nào, khóa số tiền trả bằng đồng là bao nhiêu?
3. Với mỗi chiều tài trợ, ghi ngưỡng đáo hạn trên một USD, các dòng tiền vay, gửi và đổi tiền tạo ra ngưỡng đó, và mức báo giá phải so. **Giá có thể bán 26.120** cao hơn mức tham chiếu có chứng minh lãi chắc không? Chỉ làm tròn ở bước cuối.

::reading-answer
Theo số tham chiếu, hôm nay mua **1/1,03 USD**. Tại tỷ giá 25.000, khoản mua tốn **25.000/1,03 đồng**. Vay đúng số đồng đó một năm thì phải trả **25.000×1,07/1,03≈25.970,87 đồng**. Khoản gửi USD đáo hạn thành đúng 1 USD. Dùng **S×D_USD/D_VND** với D_USD=1/1,03 và D_VND=1/1,07 cũng ra kết quả này. Đây là cách so chi phí tài trợ khi khóa tỷ giá, không phải dự báo.

Giá trị vị thế mua cũ là **80.000×(25.000/1,03−25.500/1,07)≈35.205.517 đồng**. Khoản giá trị dương không phải tiền sẵn để trả hóa đơn hôm nay. Nếu cần mua qua hợp đồng mới, doanh nghiệp dùng **giá mua được 26.200** và khóa **2.096.000.000 đồng** phải trả sau một năm để nhận 80.000 USD. Nếu hợp đồng cũ đã đủ để trả đúng hóa đơn này, mở thêm hợp đồng mới sẽ phòng hộ gấp đôi.

Để có 1 USD đem giao, mua 1/1,027 USD theo **giá bạn mua 25.030**, vay VND với lãi 7,4%. Khoản vay phải trả **25.030×1,074/1,027≈26.175,48 đồng**, cao hơn **giá bạn bán kỳ hạn 26.120**. Theo chiều ngược, vay **1/1,034 USD**, bán theo **giá bạn bán 24.970** rồi gửi đồng với lãi 6,5%. Khoản gửi thu **24.970×1,065/1,034≈25.718,62 đồng**, thấp hơn **giá bạn mua kỳ hạn 26.200** để có USD trả nợ. Không chiều nào cho khoản thu ròng dương. Phải so đúng cột báo giá với ngưỡng tương ứng, không chỉ so với giá tham chiếu.
::end-reading-answer`,
);
