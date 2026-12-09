import {
  macroTwoLesson as lesson,
  macroTwoPractice,
  t,
  type MacroTwoModule,
} from "./model";

export const macroTwoFiscal = {
  key: "fiscal",
  title: t(
    "Fiscal policy, debt, and timing",
    "Chính sách tài khóa, nợ công và thời điểm thực hiện",
  ),
  lessons: [
    lesson({
      key: "automatic-stabilizers",
      title: t(
        "A bigger deficit does not by itself show a new stimulus",
        "Thâm hụt tăng chưa chắc do có gói kích cầu mới",
      ),
      minutes: 22,
      concept: t(
        "When employment falls, tax receipts can drop and existing unemployment programs can pay more without any vote to change the law. These responses can cushion household spending. The observed budget then moves even if policymakers have not introduced a new measure. A budget balance is an accounting outcome; identifying the policy stance requires a comparison with the rules that would otherwise apply.",
        "Khi việc làm giảm, thu thuế có thể giảm và các chương trình trợ cấp thất nghiệp hiện hành có thể phải chi thêm mà không cần sửa luật. Những thay đổi này có thể giúp hộ duy trì chi tiêu. Số dư ngân sách vì thế vẫn đổi dù nhà hoạch định chưa đưa ra biện pháp mới. Số dư cho biết kết quả thu chi; muốn biết chính sách đã đổi ra sao, cần so với quy định đáng lẽ vẫn được áp dụng.",
      ),
      method: t(
        "Use primary balance = revenues − non-interest expenditure. Current transfers belong in expenditure but are not government purchases of output. Overall balance = primary balance − interest spending. Positive balances are surpluses; negative balances are deficits. Hold the definition, government coverage, and periods fixed. To separate automatic and discretionary changes, first calculate the downturn outcome under the old rules, then add the new measures and state which feedback you ignore.",
        "Cán cân sơ cấp = tổng thu − chi không kể lãi. Trợ cấp bằng tiền thuộc phần chi nhưng không phải khoản chính phủ mua hàng hóa, dịch vụ. Cán cân tổng thể = cán cân sơ cấp − chi trả lãi. Số dương là thặng dư; số âm là thâm hụt. Hãy giữ cùng cách tính, phạm vi ngân sách và kỳ so sánh. Muốn tách tự động với chủ động, trước hết tính kết quả trong suy thoái theo quy định cũ, sau đó mới cộng biện pháp mới và nêu những phản ứng chưa tính đến.",
      ),
      worked: t(
        "Before a downturn, revenue is 90, purchases are 70, transfers are 15, and interest spending is 6. The primary balance is +5 and the overall balance −1. With old laws still in force, revenues fall to 84 and unemployment transfers rise to 18. The primary balance becomes −4, a deterioration of 9, while the overall balance is −10 if the interest bill is unchanged. The extra outlays in this counterfactual are automatic; the legislature has not added a program.",
        "Trước suy thoái, tổng thu là 90, chi mua hàng hóa và dịch vụ 70, trợ cấp 15 và trả lãi 6. Cán cân sơ cấp bằng +5, cán cân tổng thể bằng −1. Giữ quy định cũ: tổng thu giảm còn 84, trợ cấp thất nghiệp tăng làm tổng trợ cấp lên 18. Cán cân sơ cấp còn −4, xấu đi 9 đơn vị; cán cân tổng thể là −10 nếu chi lãi không đổi. Phần chi thêm trong trường hợp đối chiếu này phát sinh tự động, chưa có chương trình mới do cơ quan lập pháp thông qua.",
      ),
      variationTitle: t(
        "Add a new one-time measure",
        "Thêm một biện pháp mới chỉ áp dụng một lần",
      ),
      variation: t(
        "Suppose lawmakers add a temporary transfer of 4 after the downturn. At the same incomes and interest bill, the primary balance becomes −8 and the overall balance −14. The additional 4 is a discretionary change in this comparison. If the payment raises taxable incomes through later spending rounds, the realized budget response can differ from this immediate arithmetic.",
        "Giả sử cơ quan lập pháp thông qua thêm khoản trợ cấp một lần 4 đơn vị sau suy thoái. Với cùng mức thu nhập và chi lãi, cán cân sơ cấp thành −8, cán cân tổng thể thành −14. Khoản 4 tăng thêm do quyết định chính sách mới. Nếu khoản trợ cấp tạo thêm thu nhập chịu thuế qua các vòng chi tiêu sau, kết quả ngân sách thực tế có thể khác phép tính ban đầu.",
      ),
      practice: [
        t(
          "Use the old rules in the downturn. Interest spending unexpectedly rises by 3, while revenues and all other outlays stay as in the downturn example. Compare the overall and primary balances with that example. Is the difference evidence of a new program?",
          "Giữ quy định cũ trong suy thoái. Chi lãi bất ngờ tăng thêm 3, còn tổng thu và các khoản chi khác không đổi so với ví dụ suy thoái. So hai cán cân với ví dụ đó. Chênh lệch có chứng tỏ đã có chương trình mới không?",
        ),
        t(
          "The primary balance stays −4. The interest bill becomes 9 and the overall balance falls from −10 to −13. The change is in interest spending, not a new program or a change in the primary policy measures. To explain it, investigate the inherited debt and effective borrowing costs.",
          "Cán cân sơ cấp vẫn là −4. Chi lãi lên 9 và cán cân tổng thể giảm từ −10 xuống −13. Phần thay đổi nằm ở chi lãi, không phải một chương trình mới hay biện pháp làm đổi thu chi sơ cấp. Muốn giải thích cần xem số nợ đã có và lãi suất thực trả.",
        ),
      ],
      check: [
        t(
          "Tax receipts fall at unchanged law because payrolls shrink. How should this be classified?",
          "Tiền thuế giảm do quỹ lương giảm, dù luật thuế không đổi. Nên xếp thay đổi này vào đâu?",
        ),
        1,
        t(
          "A discretionary change in the tax law.",
          "Chính phủ chủ động sửa luật thuế.",
        ),
        t(
          "An automatic response to weaker activity.",
          "Phản ứng tự động khi hoạt động kinh tế suy yếu.",
        ),
        t("A change in interest spending.", "Một thay đổi ở chi trả lãi."),
      ],
      reading: {
        path: "05-macroeconomic-policy-06-governments-and-fluctuations.html",
        label: "§5.6, automatic stabilizers",
        task: t(
          "Compare what triggers existing unemployment benefits with what triggers a new fiscal package.",
          "So điều kiện làm phát sinh chi trợ cấp thất nghiệp hiện hành với điều kiện để có một gói tài khóa mới.",
        ),
      },
    }),
    lesson({
      key: "debt-ratio-reconciliation",
      title: t(
        "Reconcile the change in debt relative to GDP",
        "Đối chiếu vì sao tỷ lệ nợ trên GDP thay đổi",
      ),
      minutes: 26,
      concept: t(
        "Debt and the deficit are different quantities. Debt is a stock at a date; a deficit is a flow over time. The debt ratio compares an end-of-year debt stock with that year's GDP. It can fall while the government still owes more in currency units. We use a simple domestic-currency example to see the denominator effect directly.",
        "Nợ và thâm hụt là hai đại lượng khác nhau. Nợ là số dư tại một thời điểm; thâm hụt phát sinh trong một khoảng thời gian. Tỷ lệ nợ trên GDP so số dư nợ cuối năm với GDP của năm đó. Tỷ lệ có thể giảm ngay cả khi số tiền chính phủ nợ tăng. Ví dụ chỉ có nợ bằng nội tệ để dễ thấy vai trò của mẫu số.",
      ),
      method: t(
        "For domestic-currency debt, let i be the effective nominal interest rate and g the nominal GDP growth rate, both in decimals. Let b be the debt ratio, p the primary balance and a other debt-creating flows, all in percentage points of GDP, with p and a using current GDP. Then b(t) = [(1 + i)/(1 + g)] × b(t−1) − p + a. Start from nominal debt plus interest, subtract the primary surplus, add the other flows, then divide by current GDP. The growth-adjusted contribution alone is [(i − g)/(1 + g)] × b(t−1).",
        "Với nợ bằng nội tệ, i là lãi suất danh nghĩa thực trả và g là tốc độ tăng GDP danh nghĩa; cả hai viết dạng thập phân. Gọi b là tỷ lệ nợ, p là cán cân sơ cấp và a là các khoản khác làm tăng nợ. Cả ba viết theo điểm phần trăm GDP; riêng p và a dùng GDP năm hiện tại. Khi đó b(t) = [(1 + i)/(1 + g)] × b(t−1) − p + a. Lấy nợ danh nghĩa đầu năm cộng lãi, trừ thặng dư sơ cấp, cộng các khoản ngoài cán cân rồi chia cho GDP hiện tại. Riêng phần do chênh lệch lãi suất và tăng trưởng là [(i − g)/(1 + g)] × b(t−1).",
      ),
      worked: t(
        "Initial nominal debt is 60 and nominal GDP is 100. With i = 4%, g = 10%, and p = a = 0, debt rises to 62.4 while GDP rises to 110. The debt ratio therefore falls to 56.73%, down about 3.27 percentage points. Substituting an inflation-adjusted growth rate in the denominator while leaving the interest rate nominal would not reproduce the accounts.",
        "Nợ danh nghĩa ban đầu là 60, GDP danh nghĩa là 100. Với i = 4%, g = 10% và p = a = 0, số nợ tăng lên 62,4 còn GDP tăng lên 110. Vì vậy tỷ lệ nợ giảm xuống 56,73%, tức giảm khoảng 3,27 điểm phần trăm. Nếu thay tăng trưởng danh nghĩa bằng tăng trưởng đã loại lạm phát nhưng vẫn dùng lãi suất danh nghĩa, phép tính không còn khớp sổ.",
      ),
      variationTitle: t(
        "Growth slows and the ratio goes the other way",
        "Tăng trưởng chậm lại làm tỷ lệ nợ đổi chiều",
      ),
      variation: t(
        "Keep the same initial debt and GDP and the same rate, but reduce nominal GDP growth to 2%. The inherited debt including interest is still 62.4, now divided by GDP of 102, so the ratio is 61.18% before the primary balance. A surplus of about 1.18% of current GDP is needed to keep the ratio at 60% if a = 0. That is a year-specific accounting threshold, not a universal target or a judgment on solvency.",
        "Giữ số nợ, GDP ban đầu và lãi suất như cũ, nhưng GDP danh nghĩa chỉ tăng 2%. Nợ cũ cộng lãi vẫn là 62,4, nay chia cho GDP bằng 102, nên tỷ lệ trước khi tính cán cân sơ cấp là 61,18%. Nếu a = 0, cần thặng dư khoảng 1,18% GDP năm hiện tại để giữ tỷ lệ nợ ở 60%. Đây là ngưỡng kế toán cho một năm cụ thể, không phải mục tiêu chung hay kết luận về khả năng trả nợ.",
      ),
      practice: [
        t(
          "Take i = 4%, g = 2%, b(t−1) = 60%, and p = 1.5% of GDP. There is also 0.5% of GDP in other net debt-creating flows. Does the ratio fall? How much surplus would keep it unchanged?",
          "Cho i = 4%, g = 2%, b(t−1) = 60% và p = 1,5% GDP. Ngoài ra có các khoản ròng làm tăng nợ bằng 0,5% GDP. Tỷ lệ nợ có giảm không? Thặng dư phải bằng bao nhiêu để giữ tỷ lệ nợ không đổi?",
        ),
        t(
          "The ratio is about 61.176 − 1.5 + 0.5 = 60.176%, up 0.176 point. The stabilizing primary surplus is approximately 61.176 − 60 + 0.5 = 1.676% of GDP. Omitting the other flows would reverse the reported sign of the change.",
          "Tỷ lệ nợ xấp xỉ 61,176 − 1,5 + 0,5 = 60,176%, tăng 0,176 điểm phần trăm. Thặng dư sơ cấp để giữ tỷ lệ nợ là khoảng 61,176 − 60 + 0,5 = 1,676% GDP. Bỏ các khoản ngoài cán cân sẽ làm kết quả đổi dấu.",
        ),
      ],
      check: [
        t(
          "Which term in the simplified formula should use the effective interest rate on outstanding debt?",
          "Trong công thức rút gọn, hạng tử nào dùng lãi suất thực trả trên dư nợ?",
        ),
        2,
        t("The primary surplus p", "Thặng dư sơ cấp p"),
        t("The current GDP growth rate g", "Tốc độ tăng GDP hiện tại g"),
        t(
          "The inherited-debt factor (1 + i)/(1 + g)",
          "Hệ số điều chỉnh nợ cũ (1 + i)/(1 + g)",
        ),
      ],
      reading: {
        url: "https://www.imf.org/-/media/files/publications/tnm/2021/english/tnmea2021005.pdf#page=9",
        label: "IMF Technical Notes 2021/005, §III.A–B",
        task: t(
          "Compare equations (1) and (2). Identify the exchange-rate terms that drop out in an entirely domestic-currency example.",
          "So phương trình (1) và (2). Chỉ ra những hạng tử tỷ giá không còn khi toàn bộ nợ được ghi bằng nội tệ.",
        ),
      },
    }),
    lesson({
      key: "timing-and-multiplier",
      title: t(
        "A fiscal measure can arrive after the downturn",
        "Biện pháp tài khóa có thể đến sau khi suy thoái đã qua",
      ),
      minutes: 24,
      concept: t(
        "Approval is not the date government demand increases. A maintenance purchase may begin quickly, while a large procurement may take a year to deliver anything. Compare actual spending in each period, spare capacity, and the monetary response. The same program can serve a useful long-run purpose even when it misses the recession it was intended to cushion.",
        "Ngày phê duyệt không phải lúc cầu từ chi tiêu công tăng. Một hợp đồng bảo trì có thể triển khai nhanh, còn gói mua sắm lớn có khi mất một năm mới giao hàng. Hãy so thời điểm chi thực tế, năng lực sản xuất còn dư và phản ứng tiền tệ. Một dự án có thể hữu ích về lâu dài dù không kịp hỗ trợ trong đợt suy thoái ban đầu.",
      ),
      method: t(
        "For a simplified same-period comparison, set ΔY = m × ΔG, where both output and purchases use constant prices. Set the period's multiplier as a scenario input, not a fixed property of a program. No later spillovers are included here. To calculate the post-program gap in currency units, add ΔY to actual minus potential output without the program. With transfers, start from actual recipients' spending response rather than substituting the budget amount for ΔG.",
        "Để so ngay trong từng kỳ, đặt ΔY = m × ΔG; sản lượng và chi mua hàng hóa, dịch vụ đều theo giá cố định. Hệ số nhân là giả định cho từng kịch bản chứ không phải đặc điểm cố định của chương trình. Bài này không tính tác động lan sang các kỳ sau. Muốn biết sản lượng còn cách tiềm năng bao nhiêu, cộng ΔY vào chênh lệch khi chưa có chương trình. Với trợ cấp, hãy bắt đầu từ phần người nhận thực sự chi, không dùng ngay ngân sách trợ cấp thay ΔG.",
      ),
      worked: t(
        "Output is 12 units below potential in a downturn. If 6 units of already-planned maintenance can be delivered now and m = 1.5, output rises by 9 and the shortfall shrinks to 3. If the purchases instead arrive in recovery, they leave this downturn unchanged. Suppose output in recovery would already be 2 above potential and m is only 0.5. Purchases then add 3 and the gap becomes +5. The smaller multiplier does not make the timing neutral: it still adds demand when output is above potential.",
        "Trong suy thoái, sản lượng thấp hơn tiềm năng 12 đơn vị. Nếu thực hiện được ngay 6 đơn vị chi bảo trì đã có kế hoạch và m = 1,5, sản lượng tăng 9, độ hụt còn 3. Nếu khoản mua thực hiện khi phục hồi thì không giảm được độ hụt trong suy thoái. Giả sử lúc phục hồi, sản lượng vốn cao hơn tiềm năng 2 đơn vị và m chỉ còn 0,5. Chi thêm làm sản lượng tăng 3, chênh lệch lên +5. Hệ số nhân nhỏ hơn không có nghĩa là thời điểm không còn quan trọng: cầu vẫn được bơm thêm khi sản lượng đã vượt tiềm năng.",
      ),
      variationTitle: t(
        "Split the actual delivery over two periods",
        "Chia phần thực hiện thực tế qua hai kỳ",
      ),
      variation: t(
        "Deliver half now and half in recovery, keeping the same illustrative multipliers. The downturn shortfall is 12 − 1.5 × 3 = 7.5. The recovery gap becomes 2 + 0.5 × 3 = +3.5. This is a scenario comparison, not a rule that projects can always be split; check contractual milestones and whether the central bank would respond.",
        "Thực hiện một nửa trong suy thoái, nửa còn lại khi phục hồi, dùng hệ số nhân giả định như cũ. Độ hụt trong suy thoái là 12 − 1,5 × 3 = 7,5. Chênh lệch khi phục hồi thành 2 + 0,5 × 3 = +3,5. Đây là phép so tình huống, không có nghĩa hợp đồng nào cũng chia được. Cần xem tiến độ ghi trong hợp đồng và liệu ngân hàng trung ương có phản ứng hay không.",
      ),
      practice: [
        t(
          "Under the split plan, suppose the central bank offsets part of the recovery boost and the recovery multiplier is 0.2 instead of 0.5. Compute the new recovery gap. What data would identify whether spending was delivered during the downturn?",
          "Với phương án chia đôi, giả sử ngân hàng trung ương bù bớt tác động khi phục hồi, khiến hệ số nhân kỳ phục hồi là 0,2 thay vì 0,5. Tính lại chênh lệch kỳ phục hồi. Dữ liệu nào cho biết phần chi có thực sự diễn ra trong suy thoái?",
        ),
        t(
          "The gap is 2 + 0.2 × 3 = +2.6. Look for delivery dates, actual work or procurement records, and the timing of payments relative to activity data. Cabinet approval alone does not date the change in demand.",
          "Chênh lệch là 2 + 0,2 × 3 = +2,6. Hãy xem ngày giao hàng, hồ sơ công việc hoặc mua sắm và thời điểm thanh toán so với dữ liệu hoạt động kinh tế. Ngày phê duyệt một mình không xác định được khi nào cầu thay đổi.",
        ),
      ],
      check: [
        t(
          "Which comparison is needed before claiming the same purchase plan stabilizes activity?",
          "Cần so điều gì trước khi kết luận cùng một kế hoạch mua sắm giúp ổn định hoạt động kinh tế?",
        ),
        0,
        t(
          "Compare when demand actually occurs with the output gap in each period.",
          "So thời điểm cầu thực sự phát sinh với chênh lệch sản lượng của từng kỳ.",
        ),
        t(
          "Compare only the approval dates of the projects.",
          "Chỉ so ngày các dự án được phê duyệt.",
        ),
        t(
          "Use the same multiplier in every period because total spending is unchanged.",
          "Dùng cùng hệ số nhân ở mọi kỳ vì tổng chi không đổi.",
        ),
      ],
      reading: {
        path: "05-macroeconomic-policy-07-multiplier-and-fiscal-policy.html",
        label: "§5.7, the size of the multiplier",
        task: t(
          "Identify two reasons why a multiplier estimated in one period may not apply in another.",
          "Nêu hai lý do khiến hệ số nhân ước lượng ở một thời kỳ không nhất thiết dùng được cho thời kỳ khác.",
        ),
      },
    }),
    lesson({
      key: "debt-scenarios-brief",
      title: t(
        "Budget brief: compare three paths for the same debt stock",
        "Bản phân tích ngân sách: so ba lộ trình từ cùng mức nợ ban đầu",
      ),
      minutes: 32,
      workshop: true,
      concept: t(
        "A smaller primary deficit does not guarantee a lower debt ratio if growth drops enough. Conversely, better nominal growth can improve the denominator without any paydown. A budget brief should reconcile the changes before treating a debt path as a reason to adjust policy, and should name the assumption that poses the largest risk.",
        "Thâm hụt sơ cấp thấp hơn chưa chắc làm tỷ lệ nợ giảm nếu tăng trưởng giảm đủ mạnh. Ngược lại, GDP danh nghĩa tăng nhanh hơn có thể cải thiện mẫu số dù không trả bớt nợ gốc. Bản phân tích ngân sách cần đối chiếu các nguyên nhân trước khi dùng đường nợ làm lý do đổi chính sách, đồng thời chỉ rõ giả định nào tạo rủi ro lớn nhất.",
      ),
      method: t(
        `[Download the debt scenario inputs](${macroTwoPractice}/debt-scenarios.csv). Start each path at 60% of GDP. In each year, calculate the growth-adjusted contribution [(i − g)/(1 + g)] × previous ratio, then subtract the primary balance and add other flows. Add the change to the previous ratio and carry it forward without rounding. Rates i and g in the file are decimals. The primary balance and other flows are percentages of current GDP: a negative primary balance adds to debt.`,
        `[Tải dữ liệu các kịch bản nợ](${macroTwoPractice}/debt-scenarios.csv). Mỗi lộ trình bắt đầu với nợ bằng 60% GDP. Với từng năm, tính phần do chênh lệch lãi suất và tăng trưởng [(i − g)/(1 + g)] × tỷ lệ năm trước, rồi trừ cán cân sơ cấp và cộng các khoản khác. Cộng mức thay đổi vào tỷ lệ năm trước và chuyển sang năm sau, chưa làm tròn. i và g trong tệp là số thập phân. Cán cân sơ cấp và các khoản khác tính theo phần trăm GDP hiện tại: cán cân sơ cấp âm làm tăng nợ.`,
      ),
      worked: t(
        "In `baseline`, year 1 has i = 5%, g = 5%, p = −1, and a = 0. The ratio rises to 61%. Year 2 has i = 5%, g = 8%, and p = 0, so the ratio falls to 61 × 1.05/1.08 = 59.31%. In `slow-growth`, the primary balance is better in both years, but g stays low. The ratio is about 62.38% in year 1 and 62.81% in year 2. Growth in the denominator can outweigh the budget improvement in this example. It is not evidence that the budget caused the slowdown.",
        "Trong `baseline`, năm 1 có i = 5%, g = 5%, p = −1 và a = 0. Tỷ lệ nợ lên 61%. Năm 2 có i = 5%, g = 8% và p = 0, nên tỷ lệ giảm còn 61 × 1,05/1,08 = 59,31%. Trong `slow-growth`, cán cân sơ cấp tốt hơn ở cả hai năm nhưng tăng trưởng vẫn thấp. Tỷ lệ nợ năm 1 khoảng 62,38%, năm 2 khoảng 62,81%. Trong ví dụ này, mẫu số tăng chậm có thể lấn át tác dụng của cải thiện ngân sách. Kết quả không chứng tỏ chính sách ngân sách gây ra tăng trưởng chậm.",
      ),
      variationTitle: t(
        "A flow can affect debt without appearing in the primary balance",
        "Một khoản có thể làm tăng nợ mà không nằm trong cán cân sơ cấp",
      ),
      variation: t(
        "Using `other-flows`, keep baseline i, g and p but add a 1.5-point adjustment in year 2. The ratio becomes about 60.81%, rather than 59.31%. This is a stipulated item outside the primary balance under the exercise's accounts. In real accounts verify which classification is in use before labeling an item or counting it again.",
        "Dùng `other-flows`: giữ i, g và p của kịch bản cơ sở nhưng cộng một khoản điều chỉnh 1,5 điểm trong năm 2. Tỷ lệ nợ thành khoảng 60,81% thay vì 59,31%. Bài này quy ước khoản đó nằm ngoài cán cân sơ cấp. Với số liệu thật, phải kiểm tra cách phân loại trước khi gán tên hoặc cộng lại lần nữa.",
      ),
      practice: [
        t(
          "Keep all `slow-growth` inputs except year 2 nominal GDP growth, which improves to 6%. Compute year 2 debt and the primary balance that would keep it equal to year 1. Name one item you would verify before making a recommendation on public borrowing.",
          "Giữ đầu vào `slow-growth` nhưng cho tăng trưởng GDP danh nghĩa năm 2 cải thiện lên 6%. Tính tỷ lệ nợ năm 2 và cán cân sơ cấp cần để tỷ lệ bằng năm 1. Nêu một thông tin cần kiểm tra trước khi đề xuất về vay nợ công.",
        ),
        t(
          "Year 1 is approximately 62.38%. Using the unrounded result, year 2 is about 60.39%. The stabilizing primary balance is about −0.59% of GDP; a small deficit can be compatible with an unchanged ratio under these assumptions. Check the maturity profile and whether projected interest reflects existing debt rather than just this month's new borrowing rate.",
          "Năm 1 xấp xỉ 62,38%. Dùng kết quả chưa làm tròn, năm 2 ra khoảng 60,39%. Cán cân sơ cấp để giữ tỷ lệ nợ là khoảng −0,59% GDP; với các giả định này, thâm hụt nhẹ vẫn có thể đi cùng tỷ lệ nợ không đổi. Hãy xem lịch đáo hạn và kiểm tra dự báo lãi suất có phản ánh dư nợ hiện có hay chỉ lấy lãi suất vay mới trong tháng.",
        ),
      ],
      check: [
        t(
          "What must be true for a better primary balance to lower the ratio relative to another case?",
          "Cần điều kiện gì để cán cân sơ cấp tốt hơn làm tỷ lệ nợ thấp hơn trường hợp đối chiếu?",
        ),
        1,
        t(
          "Nominal debt must already be smaller in currency units.",
          "Số tiền nợ danh nghĩa phải thấp hơn sẵn.",
        ),
        t(
          "The improvement cannot be outweighed by the effect of interest, lower GDP growth or other flows.",
          "Tác động của cải thiện đó không bị lấn át bởi lãi suất, tăng trưởng GDP thấp hơn hoặc các khoản khác.",
        ),
        t(
          "The government's interest bill must be excluded from the debt equation.",
          "Phải bỏ chi lãi khỏi phương trình nợ.",
        ),
      ],
      reading: {
        path: "05-macroeconomic-policy-08-government-austerity.html",
        label: "§5.8, fiscal contraction and activity",
        task: t(
          "Use the mechanism in the text to explain why holding GDP constant during a budget change can mislead. Our scenario varies growth without assuming its cause.",
          "Dựa vào cơ chế trong sách để giải thích vì sao giả định GDP không đổi khi ngân sách thay đổi có thể gây hiểu lầm. Các kịch bản ở đây cho tăng trưởng khác nhau nhưng không gán nguyên nhân.",
        ),
      },
    }),
  ],
} satisfies MacroTwoModule;
