import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";

export const macroTwoFeedback: Readonly<Record<string, Bilingual>> = {
  "labor-wage-setting": [
    "The wage is 0.3 higher at the same employment level, so the whole wage-setting curve shifts up. Moving along the old curve would require a change in employment. The 0.3 is a wage difference, not a count of workers.",
    "Ở cùng một mức việc làm, mức lương cần trả cao hơn 0,3 nên cả đường định lương dịch lên. Muốn di chuyển dọc đường cũ thì số người có việc phải thay đổi. Con số 0,3 là chênh lệch về lương, không phải số lao động.",
  ],
  "labor-price-setting": [
    "The markup is the difference between price and cost divided by cost: (100 − 80)/80 = 25%. Dividing the same difference by the selling price gives a 20% margin, not the markup on cost.",
    "Tỷ lệ cộng trên chi phí là (100 − 80)/80 = 25%. Nếu chia cùng khoản chênh lệch cho giá bán thì được biên lợi nhuận 20%, không phải tỷ lệ cộng trên chi phí.",
  ],
  "labor-wage-price-lab": [
    "At a 50% markup the price-setting wage is 9/1.50 = 6. Setting 3 + 0.06N = 6 gives 50 employed. The old result of 70 used a 25% markup; changing the markup does not shift the wage-setting curve.",
    "Với tỷ lệ cộng giá 50%, lương theo đường định giá là 9/1,50 = 6. Giải 3 + 0,06N = 6 được 50 người có việc. Kết quả 70 ứng với mức cộng giá 25%; thay đổi tỷ lệ cộng giá không làm dịch đường định lương.",
  ],
  "labor-wage-bill-case": [
    "The real wage bill is real wage times employment. In the example, the wage rises from 7.20 to 7.68 but employment falls from 70 to 58. The total falls from 504 to 445.44 because the loss of jobs outweighs the wage increase.",
    "Quỹ lương thực bằng lương thực mỗi người nhân với số người có việc. Trong ví dụ, lương tăng từ 7,20 lên 7,68 nhưng số người có việc giảm từ 70 xuống 58. Quỹ lương giảm từ 504 xuống 445,44 vì phần mất do giảm việc làm lớn hơn phần tăng do lương cao hơn.",
  ],
  "demand-income-news": [
    "Today's income is the same. A lasting raise also raises expected income next period, giving the household more resources to spread over both periods. Neither today's price level nor the borrowing rate was changed.",
    "Thu nhập hôm nay bằng nhau. Tăng lương lâu dài còn làm tăng thu nhập dự kiến kỳ sau, nên hộ có thêm nguồn lực để phân bổ cho cả hai kỳ. Ví dụ không thay đổi mức giá hôm nay hay lãi suất vay.",
  ],
  "demand-borrowing-lab": [
    "The first-period income is 30 and desired spending is 60, so the household needs to borrow only 30. With a limit of 40 it can reach that choice without using the last 10 of available credit.",
    "Thu nhập kỳ này là 30, còn mức chi mong muốn là 60, nên hộ chỉ cần vay 30. Hạn mức 40 đủ cho phương án đó; hộ không cần dùng 10 còn lại.",
  ],
  "demand-investment-hurdle": [
    "Better expected sales increase the projects' expected receipts. At the same interest rate, more projects may now have a positive net present value. That changes the schedule itself rather than moving along it due to a rate change.",
    "Doanh số dự kiến cao hơn làm tăng dòng tiền thu về từ dự án. Ở cùng mức lãi suất, có thể có thêm dự án đạt giá trị hiện tại ròng dương. Đây là dịch chuyển của đường đầu tư, không phải di chuyển dọc đường do lãi suất đổi.",
  ],
  "demand-household-brief": [
    "The capped household could not bring enough future income forward to reach its preferred spending before the transfer. The extra 12 relaxes its current spending constraint directly. The uncapped household can spread the gain across periods; the transfer costs the same in both cases.",
    "Trước khi nhận trợ cấp, hộ bị giới hạn vay không thể ứng trước đủ thu nhập kỳ sau để chi như mong muốn. Khoản 12 làm hộ có thêm tiền chi ngay kỳ này. Hộ không bị giới hạn có thể chia phần thu nhập tăng thêm cho cả hai kỳ; chi phí trợ cấp như nhau.",
  ],
  "inflation-phillips-decomposition": [
    "Expected inflation adds directly to inflation at each output gap in this example. A one-point increase in expectations shifts the curve up one point. Moving along it would require a change in the output gap, which is held fixed.",
    "Trong mô hình này, lạm phát kỳ vọng được cộng trực tiếp vào lạm phát tại mỗi mức chênh lệch sản lượng. Kỳ vọng tăng một điểm phần trăm làm cả đường dịch lên một điểm. Muốn di chuyển dọc đường thì chênh lệch sản lượng phải đổi.",
  ],
  "inflation-expectations-after-shock": [
    "The cost shock and output gap no longer add to inflation, but the model carries part of the previous overshoot into expectations. A larger ρ carries over more of that miss, so inflation can remain above 2% without a fresh shock.",
    "Cú sốc chi phí đã qua và chênh lệch sản lượng bằng 0, nhưng lạm phát kỳ trước vượt mục tiêu vẫn làm kỳ vọng tăng. ρ càng lớn thì kỳ vọng càng chịu ảnh hưởng của lần vượt đó. Vì vậy, lạm phát vẫn có thể trên 2% mà không cần cú sốc mới.",
  ],
  "inflation-monetary-response-lag": [
    "The response uses the previous quarter's inflation, which was at target, so there is no policy-induced gap in quarter 1. The current cost shock still raises inflation to 5%. The stronger response applies only after the rule observes the miss.",
    "Quy tắc dùng lạm phát quý trước. Quý trước đúng mục tiêu nên chính sách chưa tạo ra chênh lệch sản lượng trong quý 1. Cú sốc chi phí hiện tại vẫn đẩy lạm phát lên 5%; phản ứng mạnh hơn chỉ xuất hiện khi quy tắc ghi nhận lần vượt mục tiêu.",
  ],
  "inflation-inflation-brief": [
    "The same total can come from different combinations of demand pressure, costs and expectations. Compare those three inputs separately before diagnosing either case. A shared 3% reading does not identify the source or imply the same policy response.",
    "Cùng một mức lạm phát có thể do những kết hợp khác nhau giữa sức ép cầu, chi phí và kỳ vọng. Hãy đối chiếu riêng ba thành phần trước khi giải thích từng trường hợp. Con số 3% không cho biết nguyên nhân, cũng không hàm ý phải dùng cùng chính sách.",
  ],
  "fiscal-automatic-stabilizers": [
    "Payrolls shrink, so the same tax rules apply to a smaller base and collect less. That automatic budget response needs no new decision to change tax law. It is not a change in debt interest.",
    "Quỹ lương giảm làm cơ sở tính thuế thu hẹp. Luật giữ nguyên mà thu thuế vẫn giảm, nên đây là phản ứng tự động của ngân sách, không phải quyết định sửa luật hay thay đổi chi trả lãi.",
  ],
  "fiscal-timing-and-multiplier": [
    "A purchase supports activity when it generates demand, not merely when it is approved. Compare delivery and the output gap period by period. Two plans can have the same total spending but arrive at different stages of a downturn or recovery.",
    "Mua sắm chỉ tác động đến hoạt động kinh tế khi khoản mua thực sự tạo cầu, không phải ngay khi được phê duyệt. Cần đối chiếu tiến độ thực hiện với chênh lệch sản lượng từng kỳ. Tổng tiền như nhau vẫn có thể đi vào nền kinh tế ở hai giai đoạn khác nhau.",
  ],
  "fiscal-debt-ratio-reconciliation": [
    "Interest grows the inherited debt in the numerator while nominal GDP growth changes the denominator, giving (1 + i)/(1 + g). The primary balance excludes interest, so putting the effective rate there would mix distinct parts of the calculation.",
    "Lãi làm tăng phần nợ chuyển từ kỳ trước ở tử số; tăng trưởng GDP danh nghĩa làm đổi mẫu số. Vì vậy, lãi suất hiệu dụng i nằm trong hệ số (1 + i)/(1 + g). Cán cân sơ cấp không tính chi lãi nên không đưa i vào phần đó.",
  ],
  "fiscal-debt-scenarios-brief": [
    "A better primary balance lowers the ratio if other factors are unchanged. That advantage can be lost with higher interest, weaker nominal GDP growth or other debt-raising flows. Compare the complete ratios, not just primary balances or the nominal amounts of debt.",
    "Nếu các yếu tố khác không đổi, cán cân sơ cấp tốt hơn làm tỷ lệ nợ thấp hơn. Lợi thế đó có thể mất đi nếu lãi cao hơn, GDP danh nghĩa tăng chậm hơn hoặc các khoản điều chỉnh khác làm tăng nợ. Cần so tỷ lệ nợ sau khi tính đủ các thành phần.",
  ],
  "banking-payments-and-reserves": [
    "One bank debits the payer's deposit and sends reserves; the other receives reserves and credits the recipient's deposit. The gains and losses cancel across the two banks. The transfer redistributes existing balances without creating a new deposit for the system.",
    "Ngân hàng bên trả trừ tiền gửi của khách và chuyển dự trữ; ngân hàng bên nhận nhận dự trữ và ghi tăng tiền gửi cho người thụ hưởng. Khoản tăng ở một bên bù khoản giảm ở bên kia. Giao dịch chỉ chuyển số dư hiện có giữa hai ngân hàng.",
  ],
  "banking-loan-deposit-settlement": [
    "At origination the bank records a loan asset and an equal deposit liability. The reserve transfer is a separate settlement entry if the borrower later pays an account at another bank. The new loan is not immediate equity.",
    "Khi giải ngân vào tài khoản, ngân hàng ghi tăng tài sản cho vay và tăng nợ tiền gửi cùng một số tiền. Chuyển dự trữ là bút toán thanh toán riêng nếu sau đó khách trả tiền sang ngân hàng khác. Khoản vay mới không phải vốn chủ sở hữu.",
  ],
  "banking-liquidity-capital": [
    "A central-bank loan adds reserves as an asset and matching borrowing as a liability. Equity is unchanged on impact. A shareholder cash contribution instead adds equity, while a loan loss reduces it, all else equal.",
    "Vay ngân hàng trung ương làm tăng tài sản dự trữ và tăng nợ vay đúng bằng số tiền đó. Vốn chủ sở hữu chưa thay đổi. Cổ đông góp thêm tiền mới làm tăng vốn chủ; khoản lỗ cho vay làm vốn chủ giảm nếu các yếu tố khác không đổi.",
  ],
  "banking-banking-ledger-brief": [
    "Writing down the loan reduces the value of an asset without an offsetting fall in liabilities, so equity falls in this worksheet. A transfer or a principal repayment at carrying value instead has an offsetting balance-sheet entry.",
    "Ghi giảm giá trị khoản cho vay làm tài sản giảm mà nợ phải trả không giảm tương ứng, nên vốn chủ giảm. Chuyển tiền hay trả nợ gốc theo giá trị sổ sách có bút toán đối ứng nên không làm vốn chủ giảm theo cách đó.",
  ],
  "open-economy-exchange-rate-quote": [
    "The quote is units of domestic currency per US dollar. Going from 25 to 27 makes a dollar more expensive in dong, so the dong buys less foreign currency. The direction would look reversed if the quote were inverted.",
    "Ở đây tỷ giá cho biết cần bao nhiêu nội tệ để mua một USD. Tăng từ 25 lên 27 nghĩa là phải trả nhiều đồng hơn cho cùng một USD: đồng Việt Nam mất giá. Nếu đảo cách yết thì chiều biến động của con số cũng đảo.",
  ],
  "open-economy-comparing-currency-returns": [
    "Today's spot rate is known when the investor buys the foreign currency. Without a hedge, the domestic-currency proceeds depend on the rate at maturity, even if the foreign-currency interest payment is known.",
    "Khi mua ngoại tệ ban đầu, nhà đầu tư đã biết tỷ giá giao ngay hôm nay. Nếu không phòng ngừa tỷ giá, số tiền thu về sau khi đổi sang nội tệ vẫn phụ thuộc tỷ giá ngày đáo hạn, kể cả khi khoản lãi bằng ngoại tệ đã biết.",
  ],
  "open-economy-float-or-defend": [
    "A credible peg sets expected depreciation to zero. With mobile capital and no risk premium, the benchmark equates domestic and foreign interest rates, so the domestic rate is 4.5%. Zero expected depreciation does not mean zero interest.",
    "Khi cam kết neo đáng tin, mức mất giá kỳ vọng bằng 0. Nếu vốn dễ dịch chuyển và không có phần bù rủi ro, mô hình cho lãi suất trong nước bằng 4,5% của nước ngoài. Mất giá kỳ vọng bằng 0 không có nghĩa lãi suất bằng 0.",
  ],
  "open-economy-reserves-scenario-brief": [
    "After the full planned sale, reserves would be below the stated floor, so the worksheet cannot satisfy both conditions at once. That exposes a trade-off. It does not predict an exact exchange rate or rule out the domestic cost of defending the peg.",
    "Nếu bán đủ như dự kiến, dự trữ còn lại sẽ thấp hơn mức sàn. Bảng tính cho thấy không thể giữ cả hai điều kiện cùng lúc. Bảng không dự báo tỷ giá cụ thể, cũng không cho phép kết luận bảo vệ tỷ giá neo không gây chi phí trong nước.",
  ],
  "crisis-collateral-and-haircut": [
    "A 35% haircut leaves 65% of eligible market value available to back the loan: 100 × (1 − 0.35) = 65. The old cap of 80 used the 20% haircut. The asset's market value itself did not change here.",
    "Khấu trừ 35% thì chỉ còn 65% giá trị tài sản đủ điều kiện để tính hạn mức: 100 × (1 − 0,35) = 65. Hạn mức cũ là 80 khi khấu trừ 20%. Giá thị trường của tài sản trong ví dụ vẫn là 100.",
  ],
  "crisis-fire-sale-feedback": [
    "If the lower sale price represents the market, the firm may have to mark down the securities it still holds. A lower asset value reduces equity if liabilities are unchanged. This valuation loss does not by itself remove cash from the firm.",
    "Nếu mức giá bán thấp phản ánh giá thị trường, doanh nghiệp có thể phải ghi giảm giá trị chứng khoán còn nắm giữ. Tài sản giảm mà nợ không đổi thì vốn chủ giảm. Đây là lỗ do định giá lại, không phải khoản tiền mặt đã chi.",
  ],
  "crisis-crisis-financing-and-capital": [
    "New cash from shareholders increases assets without adding a liability, so it increases equity. A new loan increases cash and debt together. Renewing the same loan principal changes its timing, not the balance of equity on impact.",
    "Cổ đông góp thêm tiền làm tài sản tăng mà không phát sinh nợ, nên vốn chủ tăng. Vay mới làm tiền và nợ cùng tăng. Gia hạn cùng số tiền gốc chỉ thay đổi thời điểm đáo hạn, không làm vốn chủ tăng ngay.",
  ],
  "crisis-counterparty-crisis-brief": [
    "When repayment equals the carrying value released, the lender swaps one asset for another: cash rises and the loan asset falls by the same amount. Equity is unchanged from that entry. Receiving a different amount would require examining the valuation and any gain or loss.",
    "Nếu số tiền nhận đúng bằng phần giá trị sổ sách được ghi giảm, ngân hàng chỉ đổi một tài sản lấy một tài sản khác: tiền tăng, khoản cho vay giảm cùng số tiền. Vốn chủ không đổi. Nếu hai số khác nhau, cần xem lại định giá và khoản lãi hoặc lỗ.",
  ],
  "growth-growth-accounting": [
    "Subtract the two measured contributions from output growth: 5 − 0.4 × 6 − 0.6 × 2 = 1.4 log points. The 3 log points are growth in output per hour, which also reflects more capital per hour; 5 is total output growth.",
    "Lấy tăng trưởng sản lượng trừ phần đóng góp của vốn và giờ lao động: 5 − 0,4 × 6 − 0,6 × 2 = 1,4 điểm log. Mức 3 điểm là tăng trưởng sản lượng mỗi giờ, còn chịu ảnh hưởng của vốn trên mỗi giờ. Mức 5 điểm là tăng trưởng tổng sản lượng.",
  ],
  "growth-capital-replacement": [
    "Gross investment adds exactly as much capital as depreciation removes in the stated exercise. Net investment is zero; with the number of workers held fixed, capital per worker stays the same.",
    "Trong bài này, đầu tư gộp bù đúng phần vốn hao mòn nên đầu tư ròng bằng 0. Số lao động không đổi, vì vậy vốn trên một lao động giữ nguyên.",
  ],
  "growth-steady-state-level-growth": [
    "Higher saving raises investment and can sustain a higher capital and output level. During the transition output can grow, but with productivity and labor fixed, growth returns to zero at the new steady state.",
    "Tiết kiệm cao hơn làm đầu tư tăng và có thể duy trì mức vốn, mức sản lượng cao hơn. Sản lượng có thể tăng trong giai đoạn chuyển tiếp, nhưng với năng suất và lao động không đổi, tăng trưởng trở về 0 ở trạng thái dừng mới.",
  ],
  "growth-conditional-convergence-brief": [
    "Holding saving, depreciation and productivity constant gives the two paths the same benchmark destination; different starting capital then isolates the catch-up comparison. Different fundamentals can give different destinations, and one observation cannot show convergence.",
    "Giữ cùng tỷ lệ tiết kiệm, khấu hao và năng suất thì hai nền kinh tế có cùng mức đích trong mô hình. Cho vốn ban đầu khác nhau giúp thấy quá trình thu hẹp khoảng cách. Nếu các điều kiện nền tảng khác nhau thì mức đích có thể khác; số liệu một kỳ chưa thể cho thấy hội tụ.",
  ],
};
