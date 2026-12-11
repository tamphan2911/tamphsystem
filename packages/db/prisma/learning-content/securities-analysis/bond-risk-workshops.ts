import { readingBody, type Locale } from "../reading-structure";
import { p } from "../textbook-path/model";

export function durationWorkshop(lang: Locale) {
  return readingBody(
    {
      concept: p(
        "Duration and convexity approximate the rate effect on a bond price. Compare them with repricing the original cash schedule, holding payments and settlement date fixed. Here all coupons are annual, yields are effective annual, and prices are quoted per 100 face value just after a coupon date.",
        "Duration và độ lồi giúp ước tính giá trái phiếu đổi theo lợi suất. Hãy đối chiếu với việc tính lại giá từ lịch tiền ban đầu, giữ nguyên dòng tiền và ngày thanh toán. Trong bài, lãi trả mỗi năm, dùng lợi suất hiệu dụng năm và giá tính trên 100 mệnh giá ngay sau lần trả lãi.",
      )[lang],
      method: p(
        "Calculate each present cash flow. Macaulay duration weights dates by their share of total present value. Divide it by (1 + yield) to obtain modified duration on this annual basis. Calculate convexity as the sum of t(t+1) × cash at t ÷ (1+y)^(t+2), then divide by price. For a change Δy in decimals, estimate fractional price change as −modified duration × Δy + 0.5 × convexity × (Δy)².",
        "Tính hiện giá từng khoản. Duration Macaulay lấy thời điểm nhận tiền bình quân với trọng số là tỷ trọng hiện giá. Chia cho (1 + lợi suất) để ra duration điều chỉnh trên cơ sở năm của bài. Độ lồi bằng tổng t(t+1) × tiền kỳ t ÷ (1+y)^(t+2), chia tiếp cho giá. Với Δy ở dạng thập phân, ước tính tỷ lệ đổi giá bằng −duration điều chỉnh × Δy + 0,5 × độ lồi × (Δy)².",
      )[lang],
      worked: p(
        `An option-free two-year bond pays 5 in year 1 and 105 in year 2. The initial yield is 6%.

| Year | Cash | Present value | Year × present value |
| --- | ---: | ---: | ---: |
| 1 | 5 | 4.7170 | 4.7170 |
| 2 | 105 | 93.4496 | 186.8993 |

Price is **98.1666**. Macaulay duration is 191.6163 ÷ 98.1666 = **1.9519 years**. Modified duration is 1.951949 ÷ 1.06 = **1.8415**. Convexity is [(2 × 5)/1.06³ + (6 × 105)/1.06⁴] ÷ 98.1666 = **5.1689**. The approximate price loss for a one-basis-point yield rise is **0.0181 per 100**.

| Yield shock | Duration only | Duration plus convexity | Exact new price |
| --- | ---: | ---: | ---: |
| +150 bp, yield 7.5% | 95.4551 | 95.5121 | **95.5111** |
| −150 bp, yield 4.5% | 100.8782 | 100.9352 | **100.9363** |

For example +150 bp is +0.015. The linear fractional change is −1.8414615 × 0.015; the curvature correction is +0.5 × 5.1689186 × 0.015². Apply both to 98.1666. A yield fall adds more than the matching rise removes, with contractual payments unchanged.`,
        `Trái phiếu hai năm không kèm quyền chọn trả 5 ở năm 1 và 105 ở năm 2. Lợi suất ban đầu 6%.

| Năm | Tiền nhận | Hiện giá | Năm × hiện giá |
| --- | ---: | ---: | ---: |
| 1 | 5 | 4,7170 | 4,7170 |
| 2 | 105 | 93,4496 | 186,8993 |

Giá bằng **98,1666**. Duration Macaulay bằng 191,6163 ÷ 98,1666 = **1,9519 năm**. Duration điều chỉnh bằng 1,951949 ÷ 1,06 = **1,8415**. Độ lồi bằng [(2 × 5)/1,06³ + (6 × 105)/1,06⁴] ÷ 98,1666 = **5,1689**. Nếu lợi suất tăng một điểm cơ bản, giá ước giảm **0,0181 trên 100**.

| Biến động lợi suất | Chỉ dùng duration | Dùng cả độ lồi | Giá tính lại chính xác |
| --- | ---: | ---: | ---: |
| Tăng 150 điểm cơ bản, lên 7,5% | 95,4551 | 95,5121 | **95,5111** |
| Giảm 150 điểm cơ bản, còn 4,5% | 100,8782 | 100,9352 | **100,9363** |

Chẳng hạn tăng 150 điểm cơ bản nghĩa là Δy = 0,015. Phần tuyến tính bằng −1,8414615 × 0,015; phần bù độ lồi bằng +0,5 × 5,1689186 × 0,015². Dùng cả hai trên giá 98,1666. Nếu giữ nguyên tiền theo hợp đồng, mức lợi khi lợi suất giảm lớn hơn mức lỗ khi lợi suất tăng cùng lượng.`,
      )[lang],
      variation: p(
        "Consider instead a benchmark yield increase concentrated at the second maturity date. It does not move the first-year discount factor by the same amount. A single yield duration cannot locate where the curve changed; track each affected point or reprice using the new curve. If the issuer can call early, the actual payments used for repricing may also change.",
        "Nếu lãi suất chuẩn chỉ tăng mạnh quanh kỳ hạn hai năm, hệ số chiết khấu năm 1 không nhất thiết đổi cùng mức. Một duration theo YTM không chỉ ra đoạn đường cong nào đã dịch chuyển; hãy xét từng kỳ hạn bị ảnh hưởng hoặc tính lại giá trên đường cong mới. Nếu bên phát hành có thể mua lại sớm, ngay cả dòng tiền dùng để định giá lại cũng có thể đổi.",
      )[lang],
      practice: [
        p(
          "A four-year bond pays 7 annually, with 107 in year 4. At 6% initial yield, calculate price, modified duration, convexity and approximate PVBP. Reprice at 7.5% and compare the exact price with both estimates. Keep the same settlement date and cash flows.",
          "Trái phiếu bốn năm trả 7 mỗi năm, riêng năm 4 nhận 107. Với lợi suất gốc 6%, tính giá, duration điều chỉnh, độ lồi và mức đổi giá xấp xỉ cho một điểm cơ bản. Tính lại giá ở 7,5%, rồi so với hai cách xấp xỉ. Giữ nguyên ngày thanh toán và dòng tiền.",
        ),
        p(
          "Price is **103.4651**, Macaulay duration 3.6313, modified duration **3.4257**, convexity **15.6227**, and approximate PVBP **0.0354** per 100. At 7.5%, duration alone gives **98.1484**, duration plus convexity **98.3303**, and exact discounting **98.3253**. The longer bond's larger modified duration makes it more rate-sensitive at the initial prices; convexity substantially reduces the error in this example.",
          "Giá bằng **103,4651**, Macaulay 3,6313 năm, duration điều chỉnh **3,4257**, độ lồi **15,6227**, PVBP xấp xỉ **0,0354** trên 100. Với 7,5%, dùng duration cho **98,1484**, cộng độ lồi cho **98,3303**, còn chiết khấu chính xác cho **98,3253**. Trái phiếu dài hơn có duration điều chỉnh lớn hơn nên nhạy với lợi suất hơn ở mức giá ban đầu; độ lồi giảm đáng kể sai số trong ví dụ.",
        ),
      ],
    },
    lang,
  );
}

export function creditComparisonWorkshop(lang: Locale) {
  return readingBody(
    {
      concept: p(
        "Credit analysis asks whether cash is available on the debt's due dates and, separately, what a particular issue might recover in default. Interest coverage is an income measure, not a certificate that all principal or liquidity needs are funded.",
        "Phân tích tín dụng hỏi doanh nghiệp có tiền đúng ngày đến hạn không và, xét riêng, một trái phiếu cụ thể thu hồi được bao nhiêu nếu vỡ nợ. Hệ số trả lãi đo trên lợi nhuận, không xác nhận có đủ tiền trả gốc hoặc duy trì thanh khoản.",
      )[lang],
      method: p(
        "Compare EBIT divided by interest, then build cash before and after required principal. Start with unrestricted cash and cash from operations before interest but after tax. Deduct required maintenance spending, interest and principal. Treat minimum cash as a separate constraint. Financing not yet committed is not reliable cash; a committed line still needs to be drawable under the scenario. Amounts are million VND.",
        "So EBIT chia chi phí lãi vay, rồi lập bảng tiền trước và sau các khoản gốc đến hạn. Xuất phát từ tiền không bị hạn chế và dòng tiền kinh doanh sau thuế nhưng trước lãi vay. Trừ chi bảo trì phải thực hiện, lãi và gốc. Kiểm tra mức tiền tối thiểu riêng. Nguồn vốn chưa cam kết không phải tiền chắc có; hạn mức đã cam kết cũng cần rút được trong kịch bản. Đơn vị triệu đồng.",
      )[lang],
      worked: p(
        `Two fictional issuers have cash available as shown. Assume all modeled cash receipts and maintenance payments occur before year-end debt service. Neither issuer can otherwise borrow in the table. The minimum cash reserve at year-end is 10 each.

| Measure | Issuer A | Issuer B |
| --- | ---: | ---: |
| EBIT / interest | 90 / 20 | 49 / 14 |
| Opening unrestricted cash | 34 | 18 |
| Cash from operations before interest | 72 | 56 |
| Required maintenance spending | (35) | (20) |
| Interest paid | (20) | (14) |
| Principal due | (45) | (24) |
| Base closing cash | **6** | **16** |
| Closing cash if operating cash falls by 25% | **−12** | **2** |

A has stronger interest coverage (4.50× versus 3.50×), yet it falls **4 below the reserve** in the base case. B finishes 6 above the reserve. Under stress A lacks 12 to make the scheduled payments and **22** to meet payments plus reserve, while B can make the payments but is **8** below its reserve. Negative cash in the table means a funding gap, not a feasible end-of-year bank balance.`,
        `Hai doanh nghiệp giả định có dòng tiền như bảng. Giả sử mọi khoản thu và chi bảo trì đã dự báo đều phát sinh trước khi trả nợ cuối năm. Bảng chưa tính vay bổ sung. Mỗi doanh nghiệp cần giữ tiền tối thiểu 10 triệu cuối năm.

| Chỉ tiêu | Doanh nghiệp A | Doanh nghiệp B |
| --- | ---: | ---: |
| EBIT / chi phí lãi vay | 90 / 20 | 49 / 14 |
| Tiền đầu kỳ không bị hạn chế | 34 | 18 |
| Dòng tiền kinh doanh trước lãi | 72 | 56 |
| Chi bảo trì bắt buộc | (35) | (20) |
| Lãi vay đã trả | (20) | (14) |
| Gốc đến hạn | (45) | (24) |
| Tiền cuối kỳ cơ sở | **6** | **16** |
| Tiền cuối kỳ nếu tiền kinh doanh giảm 25% | **−12** | **2** |

A có hệ số trả lãi cao hơn (4,50 lần so với 3,50), nhưng kịch bản cơ sở vẫn **thiếu 4 triệu so với mức dự trữ**. B còn cao hơn mức tối thiểu 6 triệu. Khi bị sốc, A thiếu 12 triệu để trả đủ nợ và thiếu **22 triệu** nếu phải giữ cả dự trữ. B vẫn trả được nợ nhưng **thiếu 8 triệu** so với dự trữ. Số dư âm trong bảng là phần vốn còn thiếu, không phải số dư ngân hàng có thể duy trì cuối năm.`,
      )[lang],
      variation: p(
        "If A has a committed 15 line drawable before payments even under stress, a full draw leaves 3 in the stress case, still 7 below reserve. The line cures the immediate payment gap but changes borrowing and future service. Separately, a bond with a one-year default probability of 3%, exposure 100 and conditional recovery of 40% has a simplified expected loss of 1.80. Another issue from the same borrower could have different recovery because of collateral or priority. Do not infer the expected loss directly from its quoted spread.",
        "Nếu A có hạn mức cam kết 15 triệu rút được trước ngày trả nợ ngay cả khi bị sốc, rút hết sẽ còn 3 triệu, vẫn thiếu 7 triệu so với dự trữ. Hạn mức xử lý thiếu tiền trả ngay nhưng làm tăng vay và nghĩa vụ về sau. Xét riêng trái phiếu có xác suất vỡ nợ một năm 3%, dư nợ chịu rủi ro 100 và tỷ lệ thu hồi nếu vỡ nợ 40%, tổn thất kỳ vọng giản lược là 1,80. Trái phiếu khác của cùng bên vay có thể thu hồi khác vì tài sản bảo đảm hoặc thứ tự ưu tiên. Không lấy chênh lệch lợi suất làm tổn thất kỳ vọng.",
      )[lang],
      practice: [
        p(
          "A third issuer has cash 25, operating cash before interest 63, maintenance spending 23, interest 12 and principal due 45. Minimum year-end cash is 9. Stress reduces operating cash by 14. A committed line of 10 is fully drawable before payments, with no interest due this year. Compute base and stressed cash before drawing, and stressed cash after drawing. What should you verify before relying on the line in an actual credit note?",
          "Doanh nghiệp thứ ba có tiền đầu kỳ 25 triệu, dòng tiền kinh doanh trước lãi 63 triệu, chi bảo trì 23 triệu, lãi vay 12 triệu và gốc đến hạn 45 triệu. Tiền cuối kỳ tối thiểu 9 triệu. Kịch bản xấu làm tiền kinh doanh giảm 14 triệu. Hạn mức cam kết 10 triệu được rút đủ trước ngày trả nợ, chưa trả lãi trong năm. Tính tiền cuối kỳ cơ sở và khi bị sốc trước khi rút, rồi tính lại sau khi rút. Khi viết báo cáo tín dụng thật, cần kiểm tra gì trước khi dựa vào hạn mức?",
        ),
        p(
          "Base closing cash is **8**, one below reserve. Before a draw, stressed closing cash is **−6**. After drawing 10 it is **4**, still five below reserve. Check expiry, available balance, borrowing conditions and covenants at the stressed payment date. Test timing, not just the annual sum, and add later service on the new debt.",
          "Tiền cuối kỳ cơ sở **8 triệu**, thấp hơn dự trữ 1 triệu. Khi bị sốc, trước khi rút hạn mức, số tiền là **−6 triệu**. Rút thêm 10 triệu thì còn **4 triệu**, vẫn thiếu 5 triệu so với dự trữ. Kiểm tra ngày hết hạn, phần hạn mức còn lại, điều kiện rút và cam kết tài chính tại ngày cần trả. Xem ngày thu chi, không chỉ tổng năm, và bổ sung nghĩa vụ trả khoản vay mới về sau.",
        ),
      ],
    },
    lang,
  );
}
