import { p } from "../textbook-path/model";

export const swapCashWorkshop = p(
  `## Reconcile a floating loan and a pay-fixed swap

On 1 January, a borrower has a 100 billion VND loan costing the same quarterly term index as its swap plus **1.20 percentage points**. Its outstanding swap receives that index and pays **6.10%** fixed on the same **100 billion VND**. Both use a year fraction of **0.25** in each row, with payment on the dates below. The first term rate is already fixed. Interest is contractually netted inside the swap, but the loan is a separate payment. Ignore credit, fees and collateral in the PV model. Amounts below should be reported in **million VND** unless they are rates.

| Cash payment | Floating rate at base | Base discount factor | Floating rate after shock | Shock discount factor |
| --- | ---: | ---: | ---: | ---: |
| 1 Apr | 5.00% locked | 0.991 | 5.00% locked | 0.991 |
| 1 Jul | 5.70% projected | 0.981 | 6.80% projected | 0.974 |
| 1 Oct | 6.90% projected | 0.968 | 8.00% projected | 0.953 |
| 1 Jan next year | 7.40% projected | 0.952 | 8.50% projected | 0.930 |

The shock is applied now; the loan and swap terms do not change. Keeping the first discount factor unchanged is an explicit simplification.

1. In the base scenario write the fixed payment, floating receipt, signed swap net and discounted net for each date. Add the loan interest on 1 April: what combined amount leaves the borrower, and what annualized rate does it represent? Do not include any loan principal in the interest calculation.
2. Compute the fixed rate that makes a matching remaining schedule worth zero, using exactly the same first reset. Compute the old payer's base mark as discounted net cash and verify it using the fixed-rate difference.
3. Repeat the mark and zero-value fixed rate under the shock. Under both scenarios the borrower can allocate **250 million VND** separately to the swap's 1 April cutoff. Does the positive mark finance that cutoff? Explain why applying the projected July rate to April would be wrong.

::reading-answer
Each fixed payment is **1,525 million VND**, since 100,000×0.25×6.10%=1,525. The base replacement ledger from the fixed payer's viewpoint is:

| Date | Floating receipt | Fixed payment | Net receipt | PV of net (million VND) |
| --- | ---: | ---: | ---: | ---: |
| 1 Apr | 1,250 | 1,525 | −275 | −272.525 |
| 1 Jul | 1,425 | 1,525 | −100 | −98.100 |
| 1 Oct | 1,725 | 1,525 | +200 | +193.600 |
| 1 Jan | 1,850 | 1,525 | +325 | +309.400 |

On 1 April the loan charges **1,550 million** (100,000×0.25×6.20%). The swap also needs **275 million**; the total paid is **1,825 million**, or a **7.30%** annualized rate: 6.10% fixed plus 1.20 percentage points of loan spread. The swap does not cancel the loan or its spread.

Base annuity factor is **0.973**, and projected floating PV per unit of notional is **0.06067675**. The zero-value fixed rate is about **6.23605%**. The old swap is worth **132.375 million VND** today; multiplying 100,000×0.973×(0.062360483…−0.061) gives the same result as summing the last column.

Under the shock, the remaining signed cash amounts are **−275, +175, +475, +600** million. The new annuity factor is **0.962**, floating PV per unit is **0.067768**, and the matching par rate is **7.04449%**. The old mark is **908.600 million VND**. April remains a payment of 275, so there is a **25 million VND shortfall** at that cutoff without another verified source. The April 5.00% reset is already binding; July's projected rate applies to a different period and is not a substitute. Neither model mark is cash in the payment account.
::end-reading-answer`,
  `## Đối chiếu khoản vay thả nổi và hoán đổi trả cố định

Ngày 1/1, doanh nghiệp có khoản vay **100 tỷ đồng**, trả lãi bằng đúng chỉ số kỳ hạn theo quý của hợp đồng hoán đổi cộng **1,20 điểm phần trăm**. Hợp đồng đang giữ nhận lãi theo chỉ số đó và trả **6,10%** cố định trên cùng **100 tỷ đồng**. Hai hợp đồng dùng phần năm **0,25** cho từng kỳ và cùng lịch trả dưới đây. Lãi kỳ đầu đã chốt. Hai vế hoán đổi được thanh toán ròng theo hợp đồng; tiền vay là lệnh chi riêng. Khi tính hiện giá, bỏ qua tín dụng, phí và tài sản bảo đảm. Ghi số tiền theo **triệu đồng** và lãi suất theo phần trăm.

| Ngày trả | Lãi thả nổi cơ sở | Hệ số cơ sở | Lãi thả nổi sau cú sốc | Hệ số sau cú sốc |
| --- | ---: | ---: | ---: | ---: |
| 1/4 | 5,00% đã chốt | 0,991 | 5,00% đã chốt | 0,991 |
| 1/7 | 5,70% dự tính | 0,981 | 6,80% dự tính | 0,974 |
| 1/10 | 6,90% dự tính | 0,968 | 8,00% dự tính | 0,953 |
| 1/1 năm sau | 7,40% dự tính | 0,952 | 8,50% dự tính | 0,930 |

Cú sốc xảy ra tại ngày định giá; điều khoản vay và hoán đổi không đổi. Đề giữ nguyên hệ số chiết khấu kỳ đầu để đơn giản hóa.

1. Ở kịch bản cơ sở, lập bảng lãi cố định phải trả, lãi thả nổi được nhận, tiền ròng hoán đổi có dấu và hiện giá khoản ròng cho từng ngày. Tính thêm lãi vay ngày 1/4: tổng chi bao nhiêu và tương ứng lãi suất năm bao nhiêu? Không đưa gốc vay vào phép tính lãi.
2. Tìm lãi cố định làm giá trị bằng không cho đúng lịch còn lại, giữ cách tính lãi kỳ đầu đã chốt. Tính giá trị của hợp đồng đang giữ bằng cách cộng hiện giá dòng tiền ròng, rồi kiểm lại qua chênh giữa hai lãi suất cố định.
3. Tính lại cả hai kết quả sau cú sốc. Doanh nghiệp có **250 triệu đồng** dùng riêng cho hạn thanh toán hoán đổi ngày 1/4 trong cả hai kịch bản. Giá trị hợp đồng dương có giúp trả kịp không? Vì sao không được lấy lãi dự tính tháng 7 áp vào tháng 4?

::reading-answer
Mỗi kỳ trả cố định **1.525 triệu đồng**, vì 100.000×0,25×6,10%=1.525. Theo góc nhìn bên trả cố định, bảng cơ sở là:

| Ngày | Lãi thả nổi thu vào | Lãi cố định trả | Thu ròng | Hiện giá ròng (triệu đồng) |
| --- | ---: | ---: | ---: | ---: |
| 1/4 | 1.250 | 1.525 | −275 | −272,525 |
| 1/7 | 1.425 | 1.525 | −100 | −98,100 |
| 1/10 | 1.725 | 1.525 | +200 | +193,600 |
| 1/1 | 1.850 | 1.525 | +325 | +309,400 |

Ngày 1/4 tiền lãi vay là **1.550 triệu đồng** (100.000×0,25×6,20%). Hợp đồng hoán đổi còn phải trả **275 triệu**, tổng chi **1.825 triệu**, tương ứng **7,30%** một năm: 6,10% cố định cộng 1,20 điểm phần trăm của khoản vay. Hoán đổi không xóa khoản vay hay biên độ vay.

Ở kịch bản cơ sở, hệ số hiện giá vế cố định bằng **0,973**, hiện giá lãi thả nổi mỗi đơn vị danh nghĩa bằng **0,06067675**. Lãi cố định làm giá trị bằng không khoảng **6,23605%**. Hợp đồng cũ có giá trị **132,375 triệu đồng** hôm nay. Tính 100.000×0,973×(0,062360483…−0,061) cũng bằng tổng cột cuối.

Sau cú sốc, tiền ròng từng kỳ là **−275, +175, +475, +600** triệu. Hệ số vế cố định thành **0,962**, hiện giá lãi thả nổi mỗi đơn vị bằng **0,067768**, mức lãi cố định ngang giá là **7,04449%**. Hợp đồng cũ có giá trị **908,600 triệu đồng**. Đến tháng 4 vẫn phải trả 275 triệu, nên **thiếu 25 triệu đồng** trước hạn nếu chưa có nguồn khác được xác nhận. Lãi 5,00% của tháng 4 đã chốt vào hợp đồng; mức dự tính tháng 7 thuộc kỳ khác. Giá trị dương theo mô hình không phải tiền trong tài khoản thanh toán.
::end-reading-answer`,
);

export const currencySwapPractice = p(
  `## Value two currencies, then fund the actual payments

You hold a fixed-for-fixed swap from the side that **receives USD and pays VND** after inception. Both principal amounts were exchanged at inception, which has already settled. There are two half-year periods left. The contract specifies annual fixed rates **4.00% on 1,000,000 USD** received and **7.00% on 25 billion VND** paid. Each coupon uses an accrual fraction of **0.50**. Exchange both principals back with the last coupons, receiving USD and paying VND. Valuation date spot is **25,600 VND/USD**. Treat the provided factors as mutually consistent under this illustration's valuation assumptions; ignore fees and credit adjustments in the mark.

| Time to payment | USD discount factor | VND discount factor |
| --- | ---: | ---: |
| 6 months | 0.982 | 0.973 |
| 12 months | 0.958 | 0.941 |

1. Write the two future cash flows in **each currency**. Calculate the present value of each leg in its own currency and the net model mark in **million VND**. Revalue at **24,500 VND/USD** with both discount curves held fixed as a sensitivity test. At what spot would this frozen-factor mark be zero?
2. At the final date you have **25,500 million VND** in confirmed cash. The VND payment is due at **10:00**, and USD from the swap is not available until **16:00**. How short are you at 10:00? Can the positive mark or later USD pay that bill without another arrangement?
3. An existing USD loan needs **1,015,000 USD** at **12:00** that same day: 1,000,000 principal and 15,000 interest. Before the swap receipt you have **995,000 USD** available. Find the noon shortage and the remaining USD after receiving the swap and repaying any bridge principal, ignoring bridge fees. Explain why matching principal amounts alone does not make this a complete funding hedge.

::reading-answer
At six months, receive **20,000 USD** and pay **875 million VND**. At twelve months, receive **1,020,000 USD** and pay **25,875 million VND**. Do not add the already-settled initial exchanges or treat the two currencies as one payment.

USD PV is 20,000×0.982+1,020,000×0.958=**996,800 USD**. VND PV is 875×0.973+25,875×0.941=**25,199.75 million VND**. At 25,600, the USD leg is worth 25,518.08 million VND, so the net mark is **+318.33 million VND**. At 24,500 it is **−778.15 million VND**. Break-even with these factors frozen is **25,280.65 VND/USD**; this is a sensitivity result, not a conversion rate guaranteed by the contract.

At 10:00, 25,875−25,500=**375 million VND** is missing. USD received at 16:00 cannot fund 10:00 without verified credit or a change to the settlement arrangement. At noon, 1,015,000−995,000=**20,000 USD** is missing. If the desk draws exactly that USD bridge and repays its principal after the swap receipt, it has **1,000,000 USD** left from that receipt before fees. Verify both funding limits and times separately. There is a **5,000 USD coupon mismatch** between the last contractual swap receipt and the loan's final total due, and matching principal does not fix the different payment hours.
::end-reading-answer`,
  `## Định giá từng đồng tiền rồi kiểm tra nguồn thanh toán

Xét hoán đổi cố định hai vế từ phía **nhận USD, trả VND** sau khi hợp đồng bắt đầu. Hai khoản gốc đã đổi ở đầu kỳ và đã thanh toán xong. Hợp đồng còn hai kỳ nửa năm. Lãi cố định năm là **4,00% trên 1.000.000 USD** được nhận và **7,00% trên 25 tỷ đồng** phải trả. Mỗi kỳ dùng phần năm **0,50**. Đến kỳ cuối, nhận lại gốc USD và trả lại gốc VND cùng tiền lãi. Tỷ giá ngày định giá là **25.600 đồng/USD**. Giả sử các hệ số phù hợp với nhau theo mô hình trong bài; không tính phí hay điều chỉnh tín dụng vào hiện giá.

| Thời gian tới ngày trả | Hệ số USD | Hệ số VND |
| --- | ---: | ---: |
| 6 tháng | 0,982 | 0,973 |
| 12 tháng | 0,958 | 0,941 |

1. Ghi hai khoản tương lai cho **mỗi đồng tiền**. Tính hiện giá từng vế theo đồng tiền của chính vế đó, rồi tính giá trị ròng theo **triệu đồng**. Để thử độ nhạy, tính lại với tỷ giá **24.500 đồng/USD**, giữ nguyên cả hai đường chiết khấu. Giữ các hệ số như vậy thì tỷ giá nào làm giá trị bằng không?
2. Ngày cuối, doanh nghiệp có **25.500 triệu đồng** đã xác nhận. VND phải trả lúc **10:00**, còn USD từ hoán đổi chỉ nhận được lúc **16:00**. Lúc 10:00 thiếu bao nhiêu? Có thể dùng hiện giá dương hoặc USD về chiều để trả đúng hạn mà không cần thu xếp thêm không?
3. Khoản vay USD đang có phải trả **1.015.000 USD** lúc **12:00** cùng ngày, gồm 1.000.000 gốc và 15.000 lãi. Trước khi USD từ hoán đổi về, doanh nghiệp có **995.000 USD**. Tính số thiếu lúc trưa và số USD còn lại sau khi nhận tiền hoán đổi và trả gốc khoản vay cầu nối, bỏ qua phí cầu nối. Vì sao khớp gốc chưa bảo đảm phòng hộ đủ về nguồn tiền?

::reading-answer
Sau sáu tháng, nhận **20.000 USD**, trả **875 triệu đồng**. Sau mười hai tháng, nhận **1.020.000 USD**, trả **25.875 triệu đồng**. Không cộng lại lượt đổi đã xong ở đầu kỳ; không gộp hai đồng tiền thành một lệnh thanh toán.

Hiện giá vế USD là 20.000×0,982+1.020.000×0,958=**996.800 USD**. Hiện giá vế VND là 875×0,973+25.875×0,941=**25.199,75 triệu đồng**. Tại tỷ giá 25.600, vế USD tương đương 25.518,08 triệu đồng, nên giá trị ròng là **+318,33 triệu đồng**. Tại 24.500, giá trị là **−778,15 triệu đồng**. Giữ nguyên hệ số thì tỷ giá hòa vốn là **25.280,65 đồng/USD**. Đây chỉ là độ nhạy, không phải tỷ giá được bảo đảm khi chuyển đổi.

Lúc 10:00, thiếu 25.875−25.500=**375 triệu đồng**. USD nhận lúc 16:00 không thể dùng trước 10:00 nếu không có tín dụng đã xác nhận hoặc thay đổi thỏa thuận thanh toán. Lúc trưa thiếu 1.015.000−995.000=**20.000 USD**. Nếu vay cầu nối đúng số này và trả gốc sau khi nhận tiền hoán đổi, còn **1.000.000 USD** từ khoản nhận đó trước phí. Kiểm tra riêng hạn mức và giờ chót của từng đồng tiền. Lãi USD nhận qua hoán đổi kỳ cuối cao hơn tiền lãi vay **5.000 USD**; hai khoản gốc bằng nhau nhưng giờ thanh toán khác nhau.
::end-reading-answer`,
);
