import { readingBody, type Locale } from "../reading-structure";
import { p } from "../textbook-path/model";

export function bondQuoteWorkshop(lang: Locale) {
  return readingBody(
    {
      concept: p(
        "Keep price sensitivity separate from settlement accounting. On a coupon date just after payment, accrued interest is zero. Between coupon dates, the cash paid includes accrued interest under the issue's stated convention. Prices here are units per 100 of face value, not an amount for the entire issue.",
        "Phân biệt giá đổi theo lợi suất với số tiền thanh toán. Ngay sau khi trả lãi vào ngày định kỳ, lãi dồn tích bằng 0. Giữa hai ngày trả lãi, số tiền thanh toán gồm lãi dồn tích theo quy ước của trái phiếu. Giá trong bài tính trên 100 mệnh giá, không phải số tiền của cả đợt phát hành.",
      )[lang],
      method: p(
        "For semiannual payments, convert an annual nominal yield quoted with semiannual compounding to its half-year rate. Discount each coupon and principal at its own number of periods. For a separate between-coupon quote, add accrued interest using actual days elapsed over actual days in the stated coupon period. Ignore fees and other settlement adjustments.",
        "Với lãi trả nửa năm một lần, đổi lợi suất danh nghĩa năm ghép lãi nửa năm về lợi suất mỗi nửa năm. Chiết khấu từng khoản lãi và gốc theo đúng số kỳ. Với báo giá riêng giữa kỳ, cộng lãi dồn tích theo tỷ lệ số ngày thực tế đã qua trên số ngày thực tế của kỳ trả lãi. Bỏ qua phí và điều chỉnh thanh toán khác.",
      )[lang],
      worked: p(
        `A three-year, noncallable bond has face value 100 and a fixed annual coupon rate of **6%**, paid every six months. At a coupon-date settlement just after the payment, six coupons remain. At an **8% nominal annual yield**, the periodic rate is 4% and each coupon is 3.

| End of half-year | Coupon | Principal | Total |
| --- | ---: | ---: | ---: |
| 1 through 5, each | 3 | 0 | 3 |
| 6 | 3 | 100 | 103 |

Price = 3 × [1 − 1.04⁻⁶] ÷ 0.04 + 100 ÷ 1.04⁶ = **94.76**. The coupon stream is worth 15.73 and principal is worth 79.03. The quote is below par because each coupon is 3, below the 4 per 100 that the current periodic yield requires at par. Annual effective yield is (1.04)² − 1 = **8.16%**.

Separately, a dealer quotes a **clean price of 101.20** between coupons. Of the 182 days in the coupon period, 70 have elapsed. Accrued interest = 3 × 70/182 = 1.153846. The full or dirty price is **102.353846**, or **102.35** per 100 rounded. This is a quote conversion, not the price at the previous 8% yield.`,
        `Trái phiếu ba năm không có quyền mua lại trước hạn, mệnh giá 100 và lãi suất danh nghĩa **6% mỗi năm**, trả mỗi sáu tháng. Thanh toán ngay sau lần trả lãi thì còn sáu kỳ. Với **lợi suất danh nghĩa năm 8%**, lợi suất mỗi kỳ là 4% và lãi mỗi kỳ là 3.

| Cuối kỳ nửa năm | Lãi | Gốc | Tổng tiền |
| --- | ---: | ---: | ---: |
| Kỳ 1 đến 5, mỗi kỳ | 3 | 0 | 3 |
| Kỳ 6 | 3 | 100 | 103 |

Giá = 3 × [1 − 1,04⁻⁶] ÷ 0,04 + 100 ÷ 1,04⁶ = **94,76**. Hiện giá dòng lãi là 15,73, hiện giá gốc là 79,03. Giá thấp hơn mệnh giá vì lãi kỳ là 3, thấp hơn mức 4 trên 100 nếu muốn giao dịch ngang mệnh giá tại lợi suất hiện hành. Lợi suất hiệu dụng năm bằng (1,04)² − 1 = **8,16%**.

Xét riêng một báo giá giữa kỳ có **giá sạch 101,20**. Trong 182 ngày của kỳ trả lãi đã qua 70 ngày. Lãi dồn tích = 3 × 70/182 = 1,153846. Giá đầy đủ hay giá bẩn là **102,353846**, làm tròn **102,35** trên 100. Đây là phép chuyển báo giá, không phải mức giá theo lợi suất 8% của ví dụ trước đó.`,
      )[lang],
      variation: p(
        "For the coupon-date price only, keep the same promised cash and let nominal annual yield rise from 8% to 10%. Periodic yield is 5%, making price **89.85** instead of 94.76. The coupon is still 3. At an annual nominal yield of 6% with the same frequency, price is 100. These comparisons hold timing and credit assumptions fixed.",
        "Chỉ xét giá vào ngày trả lãi: giữ nguyên dòng tiền cam kết, tăng lợi suất danh nghĩa năm từ 8% lên 10%. Lợi suất mỗi kỳ là 5%, giá còn **89,85** thay vì 94,76. Lãi mỗi kỳ vẫn bằng 3. Nếu dùng lợi suất danh nghĩa năm 6% với cùng tần suất, giá bằng 100. Các phép so giữ nguyên thời điểm và giả định tín dụng.",
      )[lang],
      practice: [
        p(
          "A second 100-face bond has two years left and pays a 5% annual coupon semiannually. At a coupon date, price it at nominal annual yields of 6% and 4% (semiannual compounding). In a separate quote between coupons, its clean price is 98.70 and 90 of 180 coupon-period days have elapsed. Find settlement price and explain why this last calculation uses neither of the two yields.",
          "Trái phiếu khác mệnh giá 100, còn hai năm, trả lãi 5% mỗi năm theo kỳ nửa năm. Tại ngày trả lãi, tính giá với lợi suất danh nghĩa năm lần lượt 6% và 4% (ghép lãi nửa năm). Trong báo giá riêng giữa kỳ, giá sạch 98,70 và đã qua 90 trong 180 ngày. Tính giá thanh toán và giải thích vì sao phép tính cuối không dùng hai mức lợi suất trên.",
        ),
        p(
          "Four coupons of 2.50 remain. At periodic rates of 3% and 2%, discount coupons and principal to get **98.14** and **101.90**. The last quote has accrued interest of 2.50 × 90/180 = 1.25, giving **99.95**. The quote already supplies clean price; the added amount is allocated coupon, not a new present-value calculation.",
          "Còn bốn lần trả lãi 2,50. Với lợi suất kỳ 3% và 2%, chiết khấu lãi và gốc được **98,14** và **101,90**. Ở báo giá cuối, lãi dồn tích bằng 2,50 × 90/180 = 1,25, nên thanh toán **99,95**. Giá sạch đã có sẵn; phần cộng thêm là phân bổ lãi trong kỳ, không phải định giá lại dòng tiền.",
        ),
      ],
    },
    lang,
  );
}

export function bondCurveWorkshop(lang: Locale) {
  return readingBody(
    {
      concept: p(
        "Use the same default-risk-free cash flows to distinguish spot discounting, a coupon that sets price at par, and a single yield that summarizes price. Assume annual compounding and settlement on a coupon date immediately after payment.",
        "Dùng cùng dòng tiền không có rủi ro vỡ nợ để phân biệt chiết khấu theo lãi suất giao ngay, lãi định kỳ làm giá ngang mệnh giá và lợi suất duy nhất tóm tắt mức giá. Giả định ghép lãi hằng năm và thanh toán ngay sau ngày trả lãi.",
      )[lang],
      method: p(
        "For each date t use the discount factor dₜ = 1 ÷ (1 + sₜ)ᵗ. For the par coupon, solve 100 = coupon × sum of discount factors + 100 × last discount factor. For the one-year forward rate from year 2 to year 3, use d₂ ÷ d₃ − 1.",
        "Ở mỗi mốc t, dùng hệ số chiết khấu dₜ = 1 ÷ (1 + sₜ)ᵗ. Muốn tìm khoản lãi làm giá bằng mệnh giá, giải 100 = lãi mỗi kỳ × tổng hệ số chiết khấu + 100 × hệ số cuối. Lãi suất kỳ hạn một năm từ năm 2 đến năm 3 bằng d₂ ÷ d₃ − 1.",
      )[lang],
      worked: p(
        `An option-free bond has face value 100 and pays 6 each year for three years. Annual spot rates are 4%, 5% and 6%.

| Year | Cash | Spot rate | Discount factor | Present cash |
| --- | ---: | ---: | ---: | ---: |
| 1 | 6 | 4% | 0.961538 | 5.7692 |
| 2 | 6 | 5% | 0.907029 | 5.4422 |
| 3 | 106 | 6% | 0.839619 | 88.9996 |

Sum without intermediate rounding: **100.2111**. Solve 6/(1+y) + 6/(1+y)² + 106/(1+y)³ = 100.2111 to get a single yield of **5.9212%**. It prices the whole stream but is not the three-year spot rate.

The coupon that prices a new bond at par is 100 × (1 − d₃) ÷ (d₁ + d₂ + d₃) = **5.9221** per 100, or **5.9221%** annually. The year-2-to-year-3 forward is 1.06³ ÷ 1.05² − 1 = **8.0287%**. It is the break-even rate implied today, not a promise that a one-year spot rate observed in two years will equal it.`,
        `Trái phiếu không kèm quyền chọn có mệnh giá 100, trả lãi 6 mỗi năm trong ba năm. Lãi suất giao ngay năm lần lượt là 4%, 5%, 6%.

| Năm | Tiền nhận | Lãi suất giao ngay | Hệ số chiết khấu | Hiện giá |
| --- | ---: | ---: | ---: | ---: |
| 1 | 6 | 4% | 0,961538 | 5,7692 |
| 2 | 6 | 5% | 0,907029 | 5,4422 |
| 3 | 106 | 6% | 0,839619 | 88,9996 |

Cộng trên số chưa làm tròn được **100,2111**. Giải 6/(1+y) + 6/(1+y)² + 106/(1+y)³ = 100,2111 cho lợi suất duy nhất **5,9212%**. Mức này tái tạo giá của cả dòng tiền, nhưng không phải lãi suất giao ngay ba năm.

Khoản lãi để trái phiếu phát hành ngang mệnh giá bằng 100 × (1 − d₃) ÷ (d₁ + d₂ + d₃) = **5,9221** trên 100, tương đương **5,9221%** mỗi năm. Lãi suất kỳ hạn từ năm 2 đến năm 3 bằng 1,06³ ÷ 1,05² − 1 = **8,0287%**. Đây là mức hòa vốn suy ra hôm nay, không cam kết lãi suất giao ngay một năm đo sau hai năm sẽ bằng mức đó.`,
      )[lang],
      variation: p(
        "Keeping the curve, use a 6% discount rate for every date as if the curve were flat. That gives exactly 100, not 100.2111. The early flows should be discounted at 4% and 5%; a maturity-matched single spot rate is not a substitute for cash-flow-date discounting.",
        "Giữ đường cong nhưng thử lấy 6% chiết khấu cả ba mốc như thể đường cong phẳng. Giá ra đúng 100 thay vì 100,2111. Các khoản nhận sớm phải chiết khấu ở 4% và 5%; lấy một lãi suất giao ngay theo kỳ đáo hạn không thay được chiết khấu từng mốc.",
      )[lang],
      practice: [
        p(
          "A second three-year 100-face bond pays 5 annually. Compute price, par yield and the year-2-to-year-3 forward for spot rates of 3%, 4% and 5%. Reprice and recalculate the forward if year-2 and year-3 spots rise to 4.5% and 6% while year 1 stays at 3%. Identify the cash flows whose present values do not change.",
          "Trái phiếu ba năm khác có mệnh giá 100, trả lãi 5 mỗi năm. Tính giá, lợi suất ngang mệnh giá và lãi suất kỳ hạn năm 2 đến năm 3 với lãi suất giao ngay 3%, 4%, 5%. Tính lại giá và lãi suất kỳ hạn khi lãi suất giao ngay năm 2 và 3 tăng lên 4,5% và 6%, còn năm 1 giữ 3%. Xác định khoản tiền nào có hiện giá không đổi.",
        ),
        p(
          "Original price is **100.1801**, par yield **4.9347%**, and forward **7.0289%**. Under the steeper curve, price is **97.5930** and forward **9.0649%**. The year-1 cash is still 5 discounted at 3%, so its present value is unchanged. The later cash flows are unchanged in amount but are discounted more heavily.",
          "Giá ban đầu **100,1801**, lợi suất ngang mệnh giá **4,9347%**, kỳ hạn **7,0289%**. Với đường cong dốc hơn, giá **97,5930** và kỳ hạn **9,0649%**. Khoản 5 ở năm 1 vẫn chiết khấu ở 3%, nên hiện giá không đổi. Tiền nhận các năm sau giữ nguyên về số tiền nhưng bị chiết khấu mạnh hơn.",
        ),
      ],
    },
    lang,
  );
}
