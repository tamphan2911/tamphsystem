import { securitiesAnalysisId } from "./textbook";

export const securitiesCapstoneId = `${securitiesAnalysisId}-capstone`;

export const securitiesCapstone = {
  id: securitiesCapstoneId,
  type: "PROJECT" as const,
  title: "Capstone: Value a security and defend your conclusion",
  titleVi: "Bài tổng hợp: Định giá chứng khoán và bảo vệ kết luận",
  estimatedMinutes: 120,
  content: `## Decision file: Binh Minh Cold Storage

You are preparing a research memo at the close on **10 March 2025**. The issuer and all figures are fictional. The committee wants to know whether either the common shares or the two-year senior unsecured bond deserves further research at the quoted price. Choose **one** as the subject of your memo, but include the equity, bond and liquidity schedules so the committee can see how claims on the same issuer differ. No real security, trade or external data is needed.

| Ref. | Available on | Evidence |
| --- | --- | --- |
| F1 | 25 February | Annual filing: cash excluded from operating value, 100; 100 million common shares; no preferred stock or other claims to deduct. |
| F2 | 25 February | Reported EBITDA 325 includes 25 of nonrecurring insurance income from a closed claim. Normal operations do not rely on the insurance receipt. Latest EBIT is 240. |
| Q1 | 10 March | Closing common quote: 22.00 thousand VND per share. Today is a bond coupon date just after payment; the bond's full quote is 99.40 per 100 face. |
| Q2 | 10 March | Annual effective government spot rates: year 1, 5%; year 2, 6%. For this exercise add 1.20 percentage points to each spot in the base case and 3.20 points in the credit stress, holding the government curve fixed. |
| Q3 | 10 March | Comparable-company median EV/normalized EBITDA is 8.0×. The peer group has longer-term customer contracts than Binh Minh; the figure provides a cross-check, not a target. |
| Q4 | 10 March | Estimate of the market value of all interest-bearing debt: 600. |
| L1 | 25 February | Cash available for first-year debt service: 200, after operations and committed investment. Cash interest 40 and principal 135 are paid at year-end. Minimum cash immediately after payment is 20. |
| L2 | 12 March | A new letter says part of the principal may be deferred. The letter was not public as of the decision date. |

Unless otherwise stated, company money is in **billions of VND**. Price the bond per 100 face. The cash available in L1 is an all-in cash forecast: do not add the 100 of excess cash from the valuation bridge again. Assume amounts not shown do not change. These are instructional assumptions, not trading advice.

## Analysis assumptions

- Equity: end-of-year FCFF 210 in year 1 and 234 in year 2. In the first stable year (year 3), operating profit after tax is 360. Stable growth is 3%; the marginal return on new operating capital is 12%. Estimate year-3 FCFF after the reinvestment needed to support growth. Base WACC is 12%; test 13% separately with the same future cash flows and growth. Ignore transaction costs. Divide equity in billions of VND by shares in millions to obtain thousands of VND per share.
- Bond: coupon 7 per 100 at each year-end; principal 100 with the year-2 coupon. Discount each dated payment using that year's effective spot rate plus the stated spread. This is a model price conditional on cash flows, not a prediction of collections after default. Compare it with the full quote in Q1.
- Liquidity: in a separate timing stress, 35 of forecast receipts arrive only in year 2, after the year-1 payment. Keep cash interest and principal unchanged in this test. Do not put an unconfirmed credit line or the 12 March letter into the year-1 cash schedule.

## Build the schedules, then write the memo

1. Label the source and availability date for each used input and exclude any unavailable information. Explain why the senior unsecured bond has a claim ahead of common equity but no pledged asset in this case.
2. Value the common shares using FCFF. Show stable reinvestment, year-3 FCFF, year-2 terminal value, the share of operating value from the terminal value, the bridge to common equity and the result under higher WACC. Cross-check with Q3 using normalized EBITDA. Explain why the median is not proof of fair value and why the method spread should not be averaged away.
3. Price the bond under both spread assumptions and compare each estimate to the full quote. Show the two dated cash flows and discount factors. Explain why the difference is a spread sensitivity, not a government-rate shock or a measured default probability.
4. Reconcile cash after debt service in the base and collection stress. Report any shortfall for paying on time and any larger shortfall for also retaining the reserve. Contrast these results with reported EBIT/interest coverage. State what evidence you would ask for next and at what point your view of the chosen security would change.

::reading-answer
Open only after building the schedules. Three intermediate checks: normalized EBITDA is **300 billion VND**; the stable period reinvestment rate is **25%**; the bond's year-2 contractual cash is **107 per 100 face**. If your result differs, recheck the insurance gain, the return on *new* capital, or the coupon due at maturity. These do not give the security prices or your recommendation.
::end-reading-answer

## Submit

Submit two PDFs: a **security research memo** (up to two pages) and an **evidence and valuation appendix**. The memo states the chosen security, quote, date, conclusion and two observable conditions that would change it. The appendix shows the dated evidence log, units, formulas, results and checks. You can use a spreadsheet or write the calculation steps. An instructor assesses evidence and claim rights, reproducible equity calculations, bond pricing, payment risk, and whether the conclusion follows from the evidence.`,
  contentVi: `## Hồ sơ phân tích: Kho lạnh Bình Minh

Bạn lập báo cáo sau khi thị trường đóng cửa ngày **10/3/2025**. Doanh nghiệp và toàn bộ số liệu dưới đây đều giả định. Hội đồng muốn biết ở mức giá đang giao dịch, cổ phiếu thường hay trái phiếu hai năm không có tài sản bảo đảm đáng được nghiên cứu tiếp. Chọn **một chứng khoán** làm trọng tâm báo cáo, nhưng vẫn nộp bảng tính cổ phiếu, trái phiếu và dòng tiền trả nợ để làm rõ sự khác nhau về quyền của hai bên. Không cần tìm dữ liệu ngoài đề hay giao dịch thật.

| Mã | Có thể dùng từ ngày | Dữ kiện |
| --- | --- | --- |
| F1 | 25/2 | Báo cáo năm: 100 tiền không tính vào giá trị hoạt động, 100 triệu cổ phiếu thường; không có cổ phần ưu đãi hay khoản phải trừ khác. |
| F2 | 25/2 | EBITDA báo cáo là 325, gồm 25 tiền bồi thường bảo hiểm từ một hồ sơ đã giải quyết xong. Khoản này không lặp lại trong hoạt động bình thường. EBIT gần nhất là 240. |
| Q1 | 10/3 | Giá đóng cửa cổ phiếu thường là 22,00 nghìn đồng/cổ phiếu. Hôm nay vừa trả coupon; giá thanh toán của trái phiếu là 99,40 trên mệnh giá 100. |
| Q2 | 10/3 | Lãi suất giao ngay hiệu dụng năm của trái phiếu Chính phủ: 5% kỳ hạn một năm, 6% kỳ hạn hai năm. Trong bài này, cộng 1,20 điểm phần trăm vào mỗi lãi suất ở kịch bản cơ sở; cộng 3,20 điểm trong kịch bản tín dụng xấu. Giữ nguyên đường cong lãi suất Chính phủ. |
| Q3 | 10/3 | Trung vị EV/EBITDA chuẩn hóa của nhóm so sánh là 8,0 lần. Nhóm này có hợp đồng với khách hàng dài hơn Bình Minh. Chỉ dùng số liệu để đối chiếu. |
| Q4 | 10/3 | Giá trị thị trường ước tính của toàn bộ nợ chịu lãi: 600. |
| L1 | 25/2 | Tiền có thể dùng để trả nợ trong năm 1 là 200, sau khi trừ chi hoạt động và đầu tư đã cam kết. Cuối năm phải trả 40 tiền lãi và 135 tiền gốc. Ngay sau khi trả nợ, công ty cần giữ tối thiểu 20 tiền mặt. |
| L2 | 12/3 | Một thư mới cho biết có thể lùi hạn trả một phần gốc. Thư chưa được công bố tại ngày lập báo cáo. |

Trừ khi ghi chú khác, tiền của doanh nghiệp tính bằng **tỷ đồng**. Giá trái phiếu tính trên mệnh giá 100. L1 đã tổng hợp toàn bộ tiền có thể dùng để trả nợ. Không cộng lại 100 tiền ngoài hoạt động ở bảng định giá. Các khoản đề không nói đến được giữ nguyên. Số liệu chỉ dùng để học, không dùng để khuyến nghị giao dịch.

## Giả định phân tích

- Cổ phiếu: FCFF cuối năm 1 là 210, cuối năm 2 là 234. Lợi nhuận hoạt động sau thuế năm 3, năm đầu của giai đoạn ổn định, là 360. Tăng trưởng dài hạn 3%; tỷ suất sinh lời trên phần vốn hoạt động đầu tư thêm là 12%. Hãy trừ phần tái đầu tư cần thiết để tìm FCFF năm 3. WACC cơ sở là 12%; thử riêng mức 13% và giữ nguyên dòng tiền, tốc độ tăng trưởng. Bỏ qua chi phí giao dịch. Lấy giá trị vốn cổ phần tính bằng tỷ đồng chia cho số cổ phiếu tính bằng triệu để ra giá theo nghìn đồng/cổ phiếu.
- Trái phiếu: nhận 7 tiền coupon trên mệnh giá 100 vào cuối mỗi năm, cộng 100 tiền gốc cuối năm 2. Chiết khấu từng khoản bằng lãi suất giao ngay hiệu dụng đúng kỳ hạn cộng chênh lệch lợi suất theo đề. Đây là giá theo mô hình nếu nhận đủ dòng tiền đã định, không phải dự báo số tiền thu hồi khi vỡ nợ. So với giá thanh toán ở Q1.
- Thanh khoản: trong tình huống thu chậm riêng, 35 tiền dự kiến thu năm 1 chuyển sang năm 2, sau mốc đến hạn. Giữ nguyên nợ gốc và lãi phải trả. Không tính hạn mức vay chưa được xác nhận hay thư ngày 12/3 vào lịch tiền năm 1.

## Lập bảng tính trước, viết báo cáo sau

1. Ghi rõ nguồn và ngày có thể sử dụng từng số liệu. Loại thông tin chưa có tại ngày chốt. Giải thích vì sao trái phiếu được ưu tiên hơn cổ phiếu thường khi phân chia tài sản nhưng không có tài sản riêng thế chấp.
2. Định giá cổ phiếu theo FCFF. Tính phần tái đầu tư, FCFF năm 3, giá trị cuối năm 2 của giai đoạn ổn định, tỷ trọng của khoản này trong giá trị hoạt động sau chiết khấu, giá trị mỗi cổ phiếu và kết quả khi WACC tăng. Đối chiếu với Q3 sau khi chuẩn hóa EBITDA. Giải thích vì sao trung vị không chứng minh giá trị hợp lý và vì sao không nên lấy trung bình để bỏ qua chênh lệch giữa hai phương pháp.
3. Định giá trái phiếu theo hai giả định chênh lệch lợi suất và so với giá thanh toán. Ghi đủ hai dòng tiền và hệ số chiết khấu. Giải thích đây là phép thử chênh lệch lợi suất tín dụng, không phải cú sốc lãi suất Chính phủ hay phép đo xác suất vỡ nợ.
4. Tính tiền còn lại sau trả nợ trong kịch bản cơ sở và thu chậm. Nếu thiếu, tách số tiền thiếu để trả đúng hạn khỏi số tiền cần thêm để vừa trả nợ vừa giữ dự trữ. So sánh với hệ số EBIT/lãi vay. Nêu bằng chứng cần xác minh thêm và điều kiện khiến bạn thay đổi nhận định về chứng khoán đã chọn.

::reading-answer
Chỉ mở sau khi tự lập bảng. Ba mốc đối chiếu: EBITDA chuẩn hóa **300 tỷ đồng**; tỷ lệ tái đầu tư trong giai đoạn ổn định **25%**; dòng tiền trái phiếu cuối năm 2 **107 trên mệnh giá 100**. Nếu lệch, kiểm tra khoản bồi thường bảo hiểm, tỷ suất sinh lời trên vốn đầu tư *thêm*, hoặc coupon đúng ngày đáo hạn. Các mốc này chưa cho biết mức giá hay kết luận.
::end-reading-answer

## Nộp bài

Nộp hai tệp PDF: **báo cáo phân tích chứng khoán** (tối đa hai trang) và **phụ lục dữ liệu và định giá**. Báo cáo ghi chứng khoán đã chọn, giá quan sát, ngày chốt, kết luận và hai điều kiện cụ thể khiến bạn đổi nhận định. Phụ lục ghi nguồn và ngày công bố, đơn vị, công thức, kết quả và bước kiểm tra. Có thể dùng bảng tính hoặc ghi từng bước. Giảng viên chấm cách dùng chứng cứ, quyền của người nắm giữ, khả năng kiểm tra lại định giá cổ phiếu và trái phiếu, rủi ro trả nợ và mức độ thuyết phục của kết luận.`,
};
