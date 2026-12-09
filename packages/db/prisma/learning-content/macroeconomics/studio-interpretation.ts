import type { LocalText } from "../microeconomics/types";
import { independentPractice } from "../reading-structure";
import { macroStudios } from "../studios/economics";
import { labData, studioNumber } from "../studios/model";

const p = (en: string, vi: string): LocalText => [en, vi];

type Plan = {
  predict: LocalText;
  work: LocalText;
  task: LocalText;
  answer: LocalText;
  expected: readonly [number, number, number];
};

export const macroStudioPlans = {
  "macro-gap": {
    predict: p(
      "Read the first two cases as comparisons with the same potential GDP of 1,000. In each case, decide separately whether production grew from the preceding period and whether it is above or below potential. Do not subtract previous GDP when measuring the gap.",
      "Hai tình huống đầu dùng cùng một mức GDP tiềm năng là 1.000. Với từng tình huống, hãy trả lời riêng hai câu: sản lượng có tăng so với kỳ trước không, và hiện cao hay thấp hơn tiềm năng? Không lấy GDP kỳ trước để tính khoảng cách sản lượng.",
    ),
    work: p(
      "The first economy grows by (960 − 930)/930 ≈ 3.23%, but produces (960 − 1,000)/1,000 = −4% relative to potential. The second grows by about 4.17% and reaches its benchmark. The growth rate compares two dates. The gap compares actual and estimated potential in one period. Neither establishes the cause of the recovery.",
      "Tình huống đầu có tăng trưởng (960 − 930)/930 ≈ 3,23%, nhưng khoảng cách so với tiềm năng là (960 − 1.000)/1.000 = −4%. Tình huống thứ hai tăng khoảng 4,17% và đạt mức tiềm năng. Tăng trưởng so hai kỳ; khoảng cách so sản lượng thực tế với tiềm năng ước tính trong cùng kỳ. Hai chỉ tiêu chưa cho biết vì sao sản lượng phục hồi.",
    ),
    task: p(
      "In the third case, calculate growth and the original gap. Then revise potential from 1,200 to 1,260 without changing any actual GDP figures. What changes in your description of the economy?",
      "Ở tình huống thứ ba, tính tăng trưởng và khoảng cách ban đầu. Sau đó điều chỉnh tiềm năng từ 1.200 lên 1.260, giữ nguyên số liệu GDP thực tế. Cách mô tả nền kinh tế thay đổi thế nào?",
    ),
    answer: p(
      "Measured growth stays at (1,230 − 1,190)/1,190 ≈ 3.36%. The original gap is +2.5%, but the revised gap is (1,230 − 1,260)/1,260 ≈ −2.38%. Output has grown, but whether it lies above the sustainable benchmark depends on the estimate.",
      "Tăng trưởng vẫn là (1.230 − 1.190)/1.190 ≈ 3,36%. Khoảng cách ban đầu là +2,5%, nhưng theo ước tính mới là (1.230 − 1.260)/1.260 ≈ −2,38%. Sản lượng đã tăng; còn có cao hơn mức bền vững hay không thì phụ thuộc vào cách ước tính tiềm năng.",
    ),
    expected: [-4, 0, 2.5],
  },
  "macro-stocks": {
    predict: p(
      "In both cases, the government starts the year with debt of 500 and borrows 80. Compare gross borrowing and the change in debt when principal repayments are 45 versus 80. Which number measures the amount outstanding at year-end?",
      "Cả hai trường hợp đều có nợ đầu năm 500 và vay mới 80. So sánh khoản vay mới và mức thay đổi nợ khi số gốc trả là 45 hoặc 80. Đại lượng nào cho biết còn nợ bao nhiêu vào cuối năm?",
    ),
    work: p(
      "The first closing balance is 500 + 80 − 45 = 535, a net increase of 35. The second is 500 + 80 − 80 = 500: gross borrowing occurred, but no debt was added on net. Borrowing and repayments are measured throughout the year. Debt is measured at a date, and a rollover still requires access to financing.",
      "Cuối năm thứ nhất còn nợ 500 + 80 − 45 = 535, tăng ròng 35. Trường hợp thứ hai còn nợ 500 + 80 − 80 = 500: có vay mới nhưng nợ không tăng ròng. Vay và trả gốc được cộng trong cả năm, còn dư nợ được đo tại một thời điểm. Đảo nợ vẫn cần tìm được nguồn vay mới.",
    ),
    task: p(
      "Use the third case to compute closing debt. The finance ministry also paid 12 in cash interest from current revenue. Then a currency movement adds 18 to the domestic-currency value of foreign debt. What is the revised closing stock? Which of those last two amounts is a valuation change?",
      "Tính nợ cuối năm ở tình huống thứ ba. Bộ tài chính còn chi 12 tiền lãi từ thu ngân sách. Sau đó tỷ giá làm giá trị khoản nợ ngoại tệ tính bằng nội tệ tăng 18. Dư nợ cuối năm sau điều chỉnh là bao nhiêu? Khoản nào trong hai khoản vừa nêu là thay đổi do định giá?",
    ),
    answer: p(
      "Debt from principal flows is 640 + 50 − 85 = 605. Paying 12 of interest from revenue does not repay or add principal. The valuation increase raises reported debt to 605 + 18 = 623. A stock can change without an equal flow of new borrowing.",
      "Tính theo các khoản vay và trả gốc, nợ còn 640 + 50 − 85 = 605. Chi 12 tiền lãi từ nguồn thu không làm tăng hay giảm nợ gốc. Định giá lại làm nợ ghi nhận lên 605 + 18 = 623. Dư nợ có thể đổi mà không phát sinh khoản vay mới tương ứng.",
    ),
    expected: [535, 500, 605],
  },
  "macro-deflate": {
    predict: p(
      "Both cases report nominal GDP of 1,320 with base index 100. One GDP price index is 110, the other 120. Which case records more output when both are valued at base-period prices? Treat the indices as ratios to 100, not percentages to subtract.",
      "Hai tình huống cùng có GDP danh nghĩa 1.320 và chỉ số kỳ gốc 100. Chỉ số giá GDP lần lượt là 110 và 120. Khi cùng quy về giá kỳ gốc, tình huống nào có sản lượng lớn hơn? Hãy dùng tỷ số so với 100, không lấy phần trăm trừ thẳng vào GDP.",
    ),
    work: p(
      "The first is 1,320/1.10 = 1,200; the second is 1,320/1.20 = 1,100. The same current-price total can reflect a different quantity of output. At these prices a fixed nominal total does not mean output is unchanged. Use the GDP deflator for GDP, not a fixed consumer basket index.",
      "Kết quả lần lượt là 1.320/1,10 = 1.200 và 1.320/1,20 = 1.100. Hai mức giá trị tính theo giá hiện hành bằng nhau vẫn có thể phản ánh lượng sản xuất khác nhau. Không suy ra sản lượng không đổi chỉ vì GDP danh nghĩa giống nhau. Quy đổi GDP bằng chỉ số giá của GDP, không lấy chỉ số của giỏ hàng tiêu dùng thay thế.",
    ),
    task: p(
      "First convert nominal GDP of 960 at index 120. In the next period nominal GDP rises to 1,020 and the index to 127.5, both using base 100. Calculate nominal and real growth. Did the increase in current-price GDP indicate higher production?",
      "Quy đổi GDP danh nghĩa 960 tại chỉ số 120. Kỳ sau GDP danh nghĩa tăng lên 1.020 và chỉ số lên 127,5, vẫn dùng kỳ gốc bằng 100. Tính tăng trưởng danh nghĩa và tăng trưởng thực. GDP tính theo giá hiện hành tăng có đồng nghĩa với sản xuất tăng không?",
    ),
    answer: p(
      "Real GDP was 960/1.20 = 800 and is now 1,020/1.275 = 800. Nominal growth is 60/960 = 6.25%, while real growth is 0%. The GDP price index also grows by 6.25%, fully accounting for the nominal increase in this comparison.",
      "GDP thực kỳ đầu là 960/1,20 = 800; kỳ sau là 1.020/1,275 = 800. GDP danh nghĩa tăng 60/960 = 6,25%, còn GDP thực không tăng. Chỉ số giá GDP cũng tăng 6,25%, giải thích toàn bộ phần tăng danh nghĩa ở đây.",
    ),
    expected: [1200, 1100, 800],
  },
  "macro-participation": {
    predict: p(
      "The two surveys both cover 120 people. In the second case two unemployed participants leave the labor force; nobody gets a job. Predict what happens to unemployment and participation. Write the denominator for each rate before opening a case.",
      "Hai lượt khảo sát đều gồm 120 người. Sang lượt sau, hai người thất nghiệp rời lực lượng lao động nhưng không ai có thêm việc. Hãy dự đoán tỷ lệ thất nghiệp và tỷ lệ tham gia thay đổi ra sao. Viết mẫu số của từng tỷ lệ trước khi mở tình huống.",
    ),
    work: p(
      "Measured unemployment falls from 10/100 = 10% to 8/98 ≈ 8.16%. Participation also falls, from 100/120 ≈ 83.33% to 98/120 ≈ 81.67%. Employment still equals 90. A lower unemployment rate accompanied by lower participation is not, on its own, evidence of job creation.",
      "Tỷ lệ thất nghiệp đo được giảm từ 10/100 = 10% xuống 8/98 ≈ 8,16%. Tỷ lệ tham gia cũng giảm từ 100/120 ≈ 83,33% xuống 98/120 ≈ 81,67%. Số người có việc vẫn là 90. Chỉ dựa vào tỷ lệ thất nghiệp giảm đi kèm tỷ lệ tham gia giảm thì chưa thể kết luận có thêm việc làm.",
    ),
    task: p(
      "In the third survey, calculate unemployment and participation. Then four people who were outside the labor force begin searching and are available for work, but find no job yet. Recompute both rates. What would be misleading about calling the change a loss of jobs?",
      "Ở lượt khảo sát thứ ba, tính tỷ lệ thất nghiệp và tỷ lệ tham gia. Sau đó bốn người ngoài lực lượng lao động bắt đầu tìm việc, sẵn sàng đi làm nhưng chưa tìm được. Tính lại hai tỷ lệ. Vì sao gọi đây là mất việc sẽ gây hiểu lầm?",
    ),
    answer: p(
      "Initially unemployment is 6/120 = 5% and participation is 120/150 = 80%. After entry they are 10/124 ≈ 8.06% and 124/150 ≈ 82.67%. Employment remains 114. The higher unemployment rate reflects more people looking for work, not fewer jobs.",
      "Ban đầu, tỷ lệ thất nghiệp là 6/120 = 5%, tỷ lệ tham gia là 120/150 = 80%. Sau khi bốn người tham gia, hai tỷ lệ là 10/124 ≈ 8,06% và 124/150 ≈ 82,67%. Số người có việc vẫn là 114. Tỷ lệ thất nghiệp tăng vì có thêm người tìm việc, không phải vì việc làm giảm.",
    ),
    expected: [10, 8.1633, 5],
  },
  "macro-inventory": {
    predict: p(
      "Producers make 102 units and intend to add 3 units to stock. Compare final sales of 94 and 106, assuming the planned sales quantities are realized. Predict total stock change and its deviation from the plan. They are two different values.",
      "Doanh nghiệp sản xuất 102 đơn vị và dự kiến tăng tồn kho 3 đơn vị. So sánh hai mức bán 94 và 106, giả sử lượng bán dự kiến đều thực hiện được. Hãy dự đoán tồn kho thực tế thay đổi bao nhiêu và lệch kế hoạch bao nhiêu. Đây là hai con số khác nhau.",
    ),
    work: p(
      "Sales of 94 leave total stock growth of 102 − 94 = 8, five more than planned. Sales of 106 imply a stock reduction of 4, seven below the intended growth of 3. The chart reports +5 and −7, the surprises relative to plan. A negative surprise need not mean inventories actually fell; compare it with planned stockbuilding.",
      "Bán 94 thì tồn kho thực tế tăng 102 − 94 = 8, cao hơn kế hoạch 5. Bán 106 thì phải rút kho 4, thấp hơn mức tăng dự kiến 3 một lượng 7 đơn vị. Đồ thị hiện +5 và −7, tức phần lệch kế hoạch. Phần lệch âm chưa chắc là tồn kho giảm; còn phải xét mức tăng kho đã dự kiến.",
    ),
    task: p(
      "The third case originally balances production of 120, sales of 116, and planned stockbuilding of 4. Now 118 units sell at unchanged production and unchanged plan. Reconcile actual stockbuilding, the surprise, and production. Did the warehouse empty out?",
      "Tình huống thứ ba cân bằng với sản lượng 120, lượng bán 116 và kế hoạch tăng kho 4. Nay bán được 118 trong khi giữ nguyên sản lượng và kế hoạch tăng kho. Tính lượng tăng kho thực tế, phần lệch, rồi đối chiếu với sản lượng. Kho hàng có thực sự giảm không?",
    ),
    answer: p(
      "Actual inventories rise by 120 − 118 = 2. The surprise is 2 − 4 = −2. Sales plus both inventory components reconcile to 118 + 4 − 2 = 120. Physical stocks increased, only less than planned; excess sales relative to plan are not proof that existing stocks shrank.",
      "Tồn kho thực tế tăng 120 − 118 = 2. Phần lệch là 2 − 4 = −2. Cộng lượng bán và hai phần biến động kho được 118 + 4 − 2 = 120, đúng bằng sản lượng. Tồn kho vẫn tăng, chỉ tăng ít hơn kế hoạch; bán vượt dự kiến chưa có nghĩa là lượng hàng trong kho giảm.",
    ),
    expected: [5, -7, 0],
  },
  "macro-leakage": {
    predict: p(
      "Give both economies the same initial spending increase of 40. Before subtracting extra imports, induced spending is 70% of extra income in both. Compare import responses of 10% and 30% of extra income. Which case passes more of a spending round back into domestic output?",
      "Cả hai nền kinh tế đều có khoản chi ban đầu tăng 40. Trước khi trừ nhập khẩu tăng thêm, chi tiêu phát sinh bằng 70% phần thu nhập tăng thêm ở cả hai nơi. So hai mức nhập khẩu tăng bằng 10% và 30% phần thu nhập tăng. Trường hợp nào chuyển được nhiều chi tiêu hơn sang sản lượng trong nước ở vòng sau?",
    ),
    work: p(
      "The two net spending slopes are 0.70 − 0.10 = 0.60 and 0.70 − 0.30 = 0.40. In the next round, 40 therefore generates 24 or 16 of additional domestic spending. The full output responses are 40/(1 − 0.60) = 100 and 40/(1 − 0.40) ≈ 66.67. Prices and rates are held fixed and production can expand.",
      "Độ dốc chi tiêu ròng lần lượt là 0,70 − 0,10 = 0,60 và 0,70 − 0,30 = 0,40. Khoản 40 ở vòng đầu làm chi tiêu trong nước vòng sau tăng 24 hoặc 16. Tác động cuối cùng lên sản lượng là 40/(1 − 0,60) = 100 và 40/(1 − 0,40) ≈ 66,67. Bài giả định giá và lãi suất không đổi, còn sản xuất có thể tăng.",
    ),
    task: p(
      "Start with the third case. Then introduce a tax taking 25% of each extra unit of income, with the 80% spending propensity now applied to extra after-tax income. Keep import leakage at 20% of extra before-tax income and government purchases unchanged. Find the new multiplier and output response to the same initial 24.",
      "Bắt đầu từ tình huống thứ ba. Áp thuế 25% lên phần thu nhập tăng thêm; tỷ lệ chi 80% giờ tính trên phần thu nhập sau thuế tăng thêm. Nhập khẩu tăng vẫn bằng 20% phần thu nhập trước thuế tăng thêm, còn chi mua của chính phủ không đổi. Tính số nhân mới và tác động của cùng khoản chi ban đầu 24.",
    ),
    answer: p(
      "Without the change, 24/(1 − 0.80 + 0.20) = 60. With tax, each extra unit of gross income induces 0.80 × 0.75 − 0.20 = 0.40 of domestic spending. The multiplier becomes 1/0.60 ≈ 1.67 and output rises by 40. Subtracting 25 points directly from 80 points would mix two different denominators.",
      "Khi chưa đổi, sản lượng tăng 24/(1 − 0,80 + 0,20) = 60. Có thuế, mỗi đơn vị thu nhập trước thuế tăng thêm tạo 0,80 × 0,75 − 0,20 = 0,40 đơn vị chi tiêu trong nước. Số nhân còn 1/0,60 ≈ 1,67 và sản lượng tăng 40. Không trừ thẳng 25 điểm khỏi 80 điểm vì hai tỷ lệ không dùng cùng cơ sở tính.",
    ),
    expected: [100, 66.6667, 60],
  },
  "macro-primary": {
    predict: p(
      "Revenue is 125 and noninterest spending is 118 in both cases. Compare net interest of 11 and 5. Predict whether the primary balance or only the overall balance changes, and which balance crosses zero.",
      "Thu ngân sách là 125 và chi chưa kể lãi là 118 trong cả hai tình huống. So hai mức chi lãi ròng 11 và 5. Dự đoán cán cân sơ cấp hay chỉ cán cân tổng thể thay đổi, và cán cân nào đổi dấu.",
    ),
    work: p(
      "The primary surplus is 125 − 118 = 7 in both cases. Net interest of 11 produces an overall deficit of 4; interest of 5 leaves a surplus of 2. A better overall balance here reflects a lower interest bill, not higher receipts or lower noninterest spending. Neither balance is the stock of public debt.",
      "Thặng dư sơ cấp trong cả hai trường hợp là 125 − 118 = 7. Chi lãi ròng 11 làm ngân sách thâm hụt 4; chi lãi 5 thì còn thặng dư 2. Cán cân tổng thể tốt lên do tiền lãi giảm, không phải thu tăng hay chi ngoài lãi giảm. Cả hai cán cân đều không phải số dư nợ công.",
    ),
    task: p(
      "In the third case, calculate the primary and overall balances. Suppose the government raises 10 in extra recurring revenue, with spending and interest unchanged. Which balance turns positive? By how much would revenue have to rise from its original level to balance the overall budget?",
      "Tính cán cân sơ cấp và tổng thể ở tình huống thứ ba. Giả sử thu ngân sách thường xuyên tăng 10 và các khoản chi không đổi. Cán cân nào chuyển sang thặng dư? Phải tăng thu bao nhiêu so với ban đầu để cân bằng cả ngân sách?",
    ),
    answer: p(
      "Initially the primary balance is 140 − 147 = −7 and overall is −16. With higher revenue, primary becomes +3, but overall remains −6. To bring the overall balance to zero from the original case, revenue must rise by 16, to 156. Improving the primary balance does not automatically cover the interest bill.",
      "Ban đầu, cán cân sơ cấp là 140 − 147 = −7, còn cán cân tổng thể là −16. Tăng thu 10 thì sơ cấp thành +3 nhưng tổng thể vẫn là −6. Để cân bằng toàn bộ ngân sách so với tình huống ban đầu, thu phải tăng 16, lên 156. Cải thiện cán cân sơ cấp chưa chắc đủ trả lãi.",
    ),
    expected: [-4, 2, -16],
  },
  "macro-stabilizer": {
    predict: p(
      "Gross income falls from 100 to 80 with and without a 20% proportional tax. With transfers unchanged, compare the change in disposable income. Under the tax, what happens to revenue even though the tax rate is unchanged?",
      "Thu nhập trước thuế giảm từ 100 xuống 80, xét hai trường hợp có và không có thuế suất 20%. Giữ trợ cấp không đổi và so mức giảm thu nhập khả dụng. Khi có thuế, số thu thay đổi thế nào dù thuế suất không đổi?",
    ),
    work: p(
      "With tax, disposable income falls from 80 to 64, a decline of 16. Without it, the decline is 20. Tax collections fall from 20 to 16 under the same rule, cushioning the decline by 4. This does not mean the taxed household has a higher disposable income level than the untaxed household.",
      "Có thuế, thu nhập khả dụng giảm từ 80 xuống 64, tức giảm 16. Không thuế, mức giảm là 20. Số thu tự giảm từ 20 xuống 16 theo cùng quy định, nên thu nhập khả dụng giảm ít hơn 4. Điều này không có nghĩa mức thu nhập sau thuế cao hơn trường hợp không có thuế.",
    ),
    task: p(
      "In the third case, gross income recovers from 210 to 225. Compute disposable income growth in units, not percent. Now an existing benefit rule reduces transfers by 5 as income rises. What is the net gain and how much of the gross gain does the household keep?",
      "Ở tình huống thứ ba, thu nhập trước thuế phục hồi từ 210 lên 225. Tính thu nhập khả dụng tăng bao nhiêu đơn vị, chưa tính phần trăm. Sau đó xét thêm quy định hiện hành: thu nhập tăng làm trợ cấp giảm 5. Thu nhập khả dụng tăng ròng bao nhiêu, và hộ giữ được bao nhiêu phần thu nhập tăng trước thuế?",
    ),
    answer: p(
      "With unchanged benefits, the gain is 15 × 0.80 = 12. With the benefit reduction it is 12 − 5 = 7, or 7/15 ≈ 46.67% of the gross gain. Taxes and benefits together dampen the recovery in take-home income without a new vote. They do not reverse its direction in this example.",
      "Nếu trợ cấp không đổi, thu nhập khả dụng tăng 15 × 0,80 = 12. Trợ cấp giảm thì còn tăng 12 − 5 = 7, tức 7/15 ≈ 46,67% phần tăng trước thuế. Thuế và trợ cấp cùng làm thu nhập thực nhận phục hồi chậm hơn mà không cần quyết định mới. Trong ví dụ này, chúng không làm thu nhập đổi từ tăng sang giảm.",
    ),
    expected: [-16, -20, 12],
  },
  "macro-real-rate": {
    predict: p(
      "A one-period nominal rate stays at 8%. Compare expected inflation of 4% and 10%; past inflation remains 3%. In which case is the expected repayment worth less in goods than the amount borrowed? The contract itself is not repriced.",
      "Lãi suất danh nghĩa một kỳ giữ ở 8%. So hai mức lạm phát kỳ vọng 4% và 10%, trong khi lạm phát kỳ trước vẫn là 3%. Trường hợp nào khoản phải trả dự kiến mua được ít hàng hóa hơn số tiền đã vay? Điều khoản vay không thay đổi.",
    ),
    work: p(
      "The exact expected real rates are 1.08/1.04 − 1 ≈ 3.85% and 1.08/1.10 − 1 ≈ −1.82%. In the second case the price level is expected to grow faster than the repayment amount. The simple subtraction gives 4% and −2%, close but not exact. Neither calculation uses past inflation or predicts what must happen to actual prices.",
      "Lãi suất thực kỳ vọng tính theo công thức chính xác là 1,08/1,04 − 1 ≈ 3,85% và 1,08/1,10 − 1 ≈ −1,82%. Ở trường hợp hai, giá dự kiến tăng nhanh hơn số tiền phải trả. Phép trừ cho 4% và −2%, gần đúng nhưng không bằng kết quả chính xác. Hai cách đều không dùng lạm phát kỳ trước và cũng không khẳng định giá thực tế sẽ diễn biến như vậy.",
    ),
    task: p(
      "At nominal 5% and expected deflation of 2%, find the expected real rate in the third case. If actual inflation instead turns out to be 3%, compute the realized real cost on the same contract. Did the nominal payment change?",
      "Ở tình huống thứ ba, lãi suất danh nghĩa bằng 5%, giá được dự báo giảm 2%. Tính lãi suất thực kỳ vọng. Nếu lạm phát thực tế lại là 3%, tính chi phí thực đã phát sinh trên cùng hợp đồng. Số tiền phải trả có đổi không?",
    ),
    answer: p(
      "The expected result is 1.05/0.98 − 1 ≈ 7.14%. The realized rate is 1.05/1.03 − 1 ≈ 1.94%. The contract still pays 1.05 units of money per unit borrowed. Unexpectedly higher inflation reduces the realized purchasing power of that payment relative to expectations.",
      "Kết quả kỳ vọng là 1,05/0,98 − 1 ≈ 7,14%. Lãi suất thực đã phát sinh là 1,05/1,03 − 1 ≈ 1,94%. Mỗi đơn vị tiền vay vẫn phải trả 1,05 đơn vị tiền. Lạm phát cao hơn dự kiến làm số tiền trả mua được ít hàng hóa hơn so với dự kiến ban đầu.",
    ),
    expected: [3.8462, -1.8182, 7.1429],
  },
  "macro-reserves": {
    predict: p(
      "A bank has 1,200 of reservable deposits and 165 of actual reserves. Compare reserve requirements of 10% and 15%. Forecast whether actual reserves change in the chart and whether the bank meets the higher floor.",
      "Ngân hàng có 1.200 tiền gửi thuộc diện tính dự trữ và thực giữ 165 dự trữ. So mức dự trữ bắt buộc 10% và 15%. Hãy dự đoán trên biểu đồ dự trữ thực có đổi không, và ngân hàng có đáp ứng mức tối thiểu mới không.",
    ),
    work: p(
      "Required reserves rise from 120 to 180. With actual reserves fixed at 165, the excess changes from +45 to −15. The negative result signals a reserve shortfall, not negative reserve holdings. This is a regulatory arithmetic example; excess reserves do not tell us how much the bank will lend.",
      "Dự trữ bắt buộc tăng từ 120 lên 180. Ngân hàng vẫn giữ 165 nên phần chênh lệch từ +45 thành −15. Kết quả âm cho biết dự trữ không đủ mức yêu cầu, chứ không phải ngân hàng thực giữ số dự trữ âm. Đây là phép tính theo quy định giả định, không dự báo ngân hàng sẽ cho vay bao nhiêu.",
    ),
    task: p(
      "Use the third case, then assume a customer transfers 40 to another bank. Settlement lowers both deposits and reserves by 40. At the unchanged 10% floor, compute required reserves and the remaining excess or shortfall. Why does subtracting the full 40 from old excess give the wrong result?",
      "Xét tình huống thứ ba, rồi giả sử khách chuyển 40 sang ngân hàng khác. Sau thanh toán, tiền gửi và dự trữ của ngân hàng cùng giảm 40. Giữ mức bắt buộc 10%. Tính dự trữ bắt buộc và phần còn dư hoặc thiếu. Vì sao trừ thẳng 40 khỏi phần dư cũ là sai?",
    ),
    answer: p(
      "Initially excess is 330 − 300 = 30. Afterwards deposits are 2,960, required reserves are 296, and actual reserves are 290, leaving −6. The outflow reduces actual reserves by 40 but lowers required reserves by 4. The net change in excess is −36, not −40.",
      "Ban đầu dư 330 − 300 = 30. Sau chuyển tiền, tiền gửi còn 2.960, dự trữ bắt buộc là 296, dự trữ thực là 290 nên thiếu 6. Dòng tiền ra làm dự trữ thực giảm 40 nhưng cũng làm mức bắt buộc giảm 4. Phần dự trữ dư vì thế giảm 36, không phải 40.",
    ),
    expected: [45, -15, 30],
  },
  "macro-is-interest": {
    predict: p(
      "The zero-rate benchmark is 780 and the spending contribution is 36 in both cases. Compare rates of 4% and 6%. For each percentage point of interest, this goods-market model subtracts 12 output units. Predict whether you move along IS or shift it.",
      "Mốc sản lượng khi lãi suất bằng 0 là 780 và khoản chi làm sản lượng tăng 36 trong cả hai tình huống. So lãi suất 4% với 6%. Trong mô hình thị trường hàng hóa này, lãi suất tăng một điểm phần trăm làm sản lượng cân bằng giảm 12 đơn vị. Hãy dự đoán đây là di chuyển dọc IS hay dịch chuyển cả đường.",
    ),
    work: p(
      "At 4%, output is 780 + 36 − 48 = 768. At 6%, output is 780 + 36 − 72 = 744. This is a movement along the same IS because the spending term did not change. The rate is supplied from outside the exercise; solving for the rate requires a separate monetary rule or market.",
      "Ở 4%, sản lượng bằng 780 + 36 − 48 = 768. Ở 6%, sản lượng bằng 780 + 36 − 72 = 744. Điểm cân bằng di chuyển dọc cùng một đường IS vì phần chi tiêu giữ nguyên. Lãi suất ở đây là dữ kiện cho trước. Muốn tìm lãi suất, cần thêm quy tắc điều hành hoặc mô hình thị trường tiền tệ.",
    ),
    task: p(
      "First use the third case, where the spending contribution rises to 78 and the rate is 5%. Now find the rate at which this new IS would deliver the first case's output of 768. Explain why the same output does not imply fiscal spending was unchanged.",
      "Tính ở tình huống thứ ba, khi phần đóng góp của chi tiêu tăng lên 78 và lãi suất là 5%. Sau đó tìm lãi suất để đường IS mới cho sản lượng bằng 768 như tình huống đầu. Vì sao sản lượng bằng nhau không có nghĩa phần chi tiêu đã giữ nguyên?",
    ),
    answer: p(
      "The third case gives 780 + 78 − 60 = 798. At output 768, solve 12i = 780 + 78 − 768 = 90, hence i = 7.5%. Higher spending shifts IS, but a higher rate can fully offset its output effect in this model. The equality says nothing by itself about what caused the rate to rise.",
      "Tình huống thứ ba cho 780 + 78 − 60 = 798. Để sản lượng bằng 768, giải 12i = 780 + 78 − 768 = 90, được i = 7,5%. Chi tiêu cao hơn làm IS dịch, nhưng lãi suất cao hơn có thể bù toàn bộ tác động lên sản lượng trong mô hình. Hai mức sản lượng bằng nhau không cho biết vì sao lãi suất tăng.",
    ),
    expected: [768, 744, 798],
  },
  "macro-lm-balance": {
    predict: p(
      "Nominal money is fixed at 720 and people want real balances of 570 at the current rate and output. Compare price indices of 120 and 144, with base 100. Predict whether the price rise creates excess supply or excess demand for real balances.",
      "Lượng tiền danh nghĩa giữ ở 720. Với lãi suất và sản lượng đang xét, người dân muốn giữ số dư tiền thực 570. So chỉ số giá 120 và 144, kỳ gốc bằng 100. Dự đoán mức giá tăng sẽ làm thừa hay thiếu cung tiền thực so với nhu cầu.",
    ),
    work: p(
      "Real supply is 720/1.20 = 600, then 720/1.44 = 500. The excess falls from +30 to −70 even though nominal money is unchanged. The latter means people seek 70 more real balances at this rate. It is a comparison at a given point, not the amount by which the eventual equilibrium interest rate must rise.",
      "Cung tiền thực lần lượt là 720/1,20 = 600 và 720/1,44 = 500. Chênh lệch cung trừ cầu từ +30 xuống −70 dù lượng tiền danh nghĩa không đổi. Kết quả sau cho biết tại lãi suất đang xét, người dân muốn giữ thêm 70 đơn vị tiền thực so với lượng cung. Chưa thể dùng số 70 để suy ra lãi suất cân bằng phải tăng bao nhiêu.",
    ),
    task: p(
      "Start from the third case. Raise the index from 120 to 140 but keep desired real balances at 660. First leave nominal money at 840 and calculate the imbalance. Then find the nominal money supply that would clear the market at the same rate and output.",
      "Bắt đầu từ tình huống thứ ba. Tăng chỉ số giá từ 120 lên 140, giữ cầu tiền thực ở 660. Trước hết giữ lượng tiền danh nghĩa ở 840 và tính phần thừa hoặc thiếu. Tiếp theo tìm lượng tiền danh nghĩa để thị trường cân bằng ngay tại lãi suất và sản lượng đang xét.",
    ),
    answer: p(
      "Originally real supply is 700 and excess is 40. At index 140, 840/1.40 = 600 and excess becomes −60. Nominal money of 660 × 1.40 = 924 restores equality at this point, an increase of 84. That amount holds the rate and output fixed in the calculation; it is not a general policy prescription.",
      "Ban đầu cung tiền thực là 700, thừa 40. Khi chỉ số bằng 140, cung còn 840/1,40 = 600, thiếu 60. Lượng tiền danh nghĩa 660 × 1,40 = 924, tức tăng 84, làm cung bằng cầu tại điểm đang xét. Phép tính giữ lãi suất và sản lượng cố định, không phải khuyến nghị điều hành cho mọi tình huống.",
    ),
    expected: [30, -70, 40],
  },
  "macro-disinflation": {
    predict: p(
      "In the first two cases, prices rise 8% in period one. Then inflation is either +3% or −3%. For each case, predict whether prices fall from period one to period two and whether they finish below the starting index of 100.",
      "Ở hai tình huống đầu, giá cùng tăng 8% trong kỳ một. Sang kỳ hai, lạm phát lần lượt là +3% và −3%. Với từng trường hợp, dự đoán giá có giảm so với kỳ một không, và chỉ số cuối cùng có thấp hơn mốc 100 ban đầu không.",
    ),
    work: p(
      "Both reach 108 after one period. Three percent inflation takes 108 to 111.24. Three percent deflation takes it to 104.76, below 108 but still above 100. The sign of the current inflation rate describes the most recent change, not how far prices stand above the old base.",
      "Sau kỳ một, cả hai đều ở 108. Lạm phát 3% đưa chỉ số lên 111,24. Giảm phát 3% đưa chỉ số xuống 104,76, thấp hơn 108 nhưng vẫn cao hơn 100. Dấu của tỷ lệ lạm phát cho biết giá mới tăng hay giảm so với kỳ liền trước, không cho biết còn cao hơn kỳ gốc bao nhiêu.",
    ),
    task: p(
      "The third case uses +10% then −10%. Compute the ending index. Find the exact second-period rate that would return the index to 100 after the initial 10% increase. Explain why adding the two percentage rates gives a different answer.",
      "Tình huống thứ ba cho giá tăng 10% rồi giảm 10%. Tính chỉ số cuối. Sau mức tăng 10% trong kỳ đầu, kỳ hai phải giảm bao nhiêu phần trăm để chỉ số trở về đúng 100? Vì sao cộng hai tỷ lệ phần trăm lại cho kết quả khác?",
    ),
    answer: p(
      "The original index ends at 100 × 1.10 × 0.90 = 99. To return to 100 from 110, the second rate must be 100/110 − 1 ≈ −9.09%. The increase applies to 100 and the decrease to 110. They are not changes on the same base.",
      "Chỉ số cuối trong tình huống gốc là 100 × 1,10 × 0,90 = 99. Muốn từ 110 về đúng 100, tỷ lệ kỳ hai phải là 100/110 − 1 ≈ −9,09%. Mức tăng tính trên 100, còn mức giảm tính trên 110. Hai tỷ lệ không cùng cơ sở.",
    ),
    expected: [111.24, 104.76, 99],
  },
  "macro-phillips-shock": {
    predict: p(
      "The first two cases share expected inflation of 4% and unemployment two percentage points above its reference rate. Only the cost shock differs, from zero to three points. Predict which term explains higher inflation in the second case and whether unemployment has moved.",
      "Hai tình huống đầu có cùng lạm phát kỳ vọng 4% và thất nghiệp cao hơn mức tham chiếu hai điểm phần trăm. Chỉ phần cú sốc chi phí đổi từ 0 lên 3 điểm. Dự đoán thành phần nào giải thích lạm phát cao hơn ở tình huống hai và thất nghiệp có đổi hay không.",
    ),
    work: p(
      "The unemployment gap subtracts 0.5 × 2 = 1 percentage point in both cases. Without a cost shock the result is 4 − 1 = 3%; with the shock it is 4 − 1 + 3 = 6%. Inflation can rise at unchanged unemployment when supply conditions change. The examples do not show a movement along an unchanged short-run curve.",
      "Khoảng cách thất nghiệp làm lạm phát giảm 0,5 × 2 = 1 điểm phần trăm trong cả hai trường hợp. Không có cú sốc thì kết quả là 4 − 1 = 3%; thêm cú sốc thì là 4 − 1 + 3 = 6%. Điều kiện cung đổi có thể làm lạm phát tăng ngay cả khi thất nghiệp giữ nguyên. Đây không phải di chuyển dọc đường Phillips ngắn hạn cũ.",
    ),
    task: p(
      "In the third case, inflation is 5%. Suppose you observe the same unemployment gap of −2 and actual inflation of 5% in another economy, but its supply shock is unknown. If the shock equals zero, what expected inflation would fit? Can these two observed outcomes identify both the expectation and the shock?",
      "Ở tình huống thứ ba, lạm phát bằng 5%. Tại nền kinh tế khác, bạn cũng quan sát khoảng cách thất nghiệp −2 và lạm phát thực tế 5%, nhưng chưa biết cú sốc cung. Nếu cú sốc bằng 0 thì lạm phát kỳ vọng phải là bao nhiêu? Hai số quan sát có đủ để tách riêng kỳ vọng và cú sốc không?",
    ),
    answer: p(
      "The labor term adds one point. The original case reaches 3 + 1 + 1 = 5%; with no shock, expectations of 4% also fit 4 + 1 + 0 = 5%. The numbers identify only their combined four-point contribution, not each part. A matching expectations survey or evidence on input costs would help distinguish them.",
      "Phần do thất nghiệp thấp hơn mức tham chiếu làm lạm phát tăng một điểm. Tình huống gốc cho 3 + 1 + 1 = 5%; nếu không có cú sốc, kỳ vọng 4% cũng cho 4 + 1 + 0 = 5%. Số liệu chỉ cho biết tổng đóng góp của kỳ vọng và cú sốc là bốn điểm, chưa tách được từng phần. Có thể xem thêm khảo sát kỳ vọng đúng kỳ hoặc dữ liệu chi phí đầu vào.",
    ),
    expected: [3, 6, 5],
  },
  "macro-exchange-quote": {
    predict: p(
      "A buyer owes 20 units of foreign currency. The starting quote is 24 domestic units per foreign unit. Compare a new quote of 26 with one of 22. Before calculating, say which change makes the foreign invoice more expensive in domestic currency.",
      "Người mua phải trả 20 đơn vị ngoại tệ. Tỷ giá ban đầu là 24 đơn vị nội tệ cho một đơn vị ngoại tệ. So tỷ giá mới 26 với 22. Trước khi tính, hãy nói thay đổi nào làm hóa đơn ngoại tệ đắt lên khi quy ra nội tệ.",
    ),
    work: p(
      "The original domestic payment is 20 × 24 = 480. At 26 it is 520, up 40; at 22 it is 440, down 40. A larger domestic-currency-per-foreign-unit quote means the domestic currency depreciates. The amounts assume the invoice itself stays at 20 and there is no hedge or fee.",
      "Khoản phải trả ban đầu là 20 × 24 = 480 đơn vị nội tệ. Ở tỷ giá 26 phải trả 520, tăng 40; ở tỷ giá 22 còn 440, giảm 40. Cần nhiều nội tệ hơn để mua một đơn vị ngoại tệ nghĩa là nội tệ mất giá. Phép tính giữ hóa đơn ở 20 và không tính phòng ngừa tỷ giá hay phí.",
    ),
    task: p(
      "The buyer in the third case still owes 65 foreign units but will receive 50 in the same currency on the same date. Calculate how much the move from 23 to 24 increases the net domestic payment. Would the same offset apply if the receipt were in domestic currency instead?",
      "Ở tình huống thứ ba, người mua vẫn phải trả 65 đơn vị ngoại tệ nhưng sẽ thu 50 đơn vị cùng loại tiền, cùng ngày. Tính khoản phải chi ròng bằng nội tệ tăng bao nhiêu khi tỷ giá từ 23 lên 24. Nếu khoản thu là nội tệ thay vì ngoại tệ, có còn bù được mức biến động như vậy không?",
    ),
    answer: p(
      "The original invoice cost rises by 65 × (24 − 23) = 65 domestic units. With the same-date foreign receipt, the net liability is 15 foreign units, so the domestic cost rises by only 15. A fixed domestic-currency receipt may help pay the bill, but it does not rise with the quote, so it does not offset the 65-unit currency sensitivity.",
      "Hóa đơn gốc tăng 65 × (24 − 23) = 65 đơn vị nội tệ. Nếu có khoản thu ngoại tệ cùng ngày, phần phải trả ròng còn 15 đơn vị ngoại tệ nên chi phí nội tệ chỉ tăng 15. Thu nội tệ cố định có thể giúp trả hóa đơn, nhưng không tăng theo tỷ giá nên không bù phần chi phí biến động 65 đơn vị.",
    ),
    expected: [40, -40, 65],
  },
  "macro-saving-investment": {
    predict: p(
      "Private saving stays at 120 and domestic investment at 105. Compare public saving of +10 with −30. Decide if total national saving covers investment in each case. A negative public saving entry already has its sign.",
      "Tiết kiệm tư nhân giữ ở 120 và đầu tư trong nước ở 105. So hai mức tiết kiệm của khu vực công +10 và −30. Xét xem tiết kiệm quốc gia có đủ trang trải đầu tư không. Mức tiết kiệm công âm đã được ghi dấu, không đổi dấu thêm lần nữa.",
    ),
    work: p(
      "National saving is 130 or 90. Subtracting investment gives a current-account surplus of 25 or a deficit of 15. The 40-point change is an accounting comparison at fixed private saving and investment. It does not prove that changing the government's position would leave private decisions unchanged.",
      "Tiết kiệm quốc gia lần lượt là 130 và 90. Trừ đầu tư, cán cân vãng lai thặng dư 25 hoặc thâm hụt 15. Chênh lệch 40 là kết quả hạch toán khi giữ cố định tiết kiệm tư nhân và đầu tư. Chưa thể suy ra quyết định của khu vực tư nhân sẽ đứng yên nếu chính sách tài khóa thực sự thay đổi.",
    ),
    task: p(
      "In the third case investment rises to 185, against total saving of 170. Starting from those values, suppose public saving increases by 12, private saving falls by 5, and investment does not change. Compute the new current account and tell whether higher public saving alone measures the improvement.",
      "Ở tình huống thứ ba, đầu tư là 185 còn tiết kiệm quốc gia là 170. Từ các mốc đó, giả sử tiết kiệm công tăng 12, tiết kiệm tư nhân giảm 5 và đầu tư giữ nguyên. Tính cán cân vãng lai mới. Chỉ nhìn mức tăng tiết kiệm công có đo đúng mức cải thiện không?",
    ),
    answer: p(
      "The original current account is −15. Total saving increases by only 12 − 5 = 7, to 177. The current account becomes 177 − 185 = −8, an improvement of seven, not twelve. The identity reconciles the balances after the changes; it does not explain why private saving fell.",
      "Cán cân vãng lai ban đầu là −15. Tổng tiết kiệm chỉ tăng 12 − 5 = 7, lên 177. Cán cân mới là 177 − 185 = −8, cải thiện bảy đơn vị chứ không phải mười hai. Đồng nhất thức giúp đối chiếu các khoản sau khi thay đổi, không giải thích nguyên nhân tiết kiệm tư nhân giảm.",
    ),
    expected: [25, -15, -15],
  },
} as const satisfies Record<string, Plan>;

export type MacroStudioKey = keyof typeof macroStudioPlans;
const studios = new Map(
  macroStudios.flat().map((studio) => [studio.id, studio]),
);

export function macroStudioInterpretation(key: MacroStudioKey, lang: 0 | 1) {
  const { predict, work, task, answer } = macroStudioPlans[key];
  const transfer = labData(studios.get(key)!).scenarios[2]!;
  return {
    lab: [
      `## ${lang ? "Dự đoán trước khi so sánh" : "Predict before comparing"}`,
      predict[lang],
      lang
        ? "*Dữ liệu giả định để luyện tập.*"
        : "*Synthetic data for practice.*",
      `::study-lab ${key}`,
      `## ${lang ? "Đọc số liệu và giải thích kết quả" : "Work through the comparison"}`,
      work[lang],
    ].join("\n\n"),
    practice: [
      `## ${transfer.label[lang]}`,
      transfer.inputs
        .map(([label, n]) => `- ${label[lang]}: **${studioNumber(n, lang)}**`)
        .join("\n"),
      independentPractice([task, answer], lang),
      lang
        ? "Câu kiểm tra cuối bài dùng dữ kiện ban đầu, chưa áp dụng giả thiết bổ sung."
        : "The completion check uses the original case, before the extra assumption.",
    ].join("\n\n"),
  };
}
