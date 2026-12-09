import type { LocalText } from "../microeconomics/types";
import {
  independentPractice,
  type ReadingPractice,
} from "../reading-structure";

const p = (en: string, vi: string): LocalText => [en, vi];

export const macroWorkshopTransfer = {
  "overview-diagnose-quarter": [
    p(
      "A third economy reports the price index at 104 instead of 100 but output still at 100. A newspaper attributes the change entirely to stronger demand. Draw a single demand expansion on upward-sloping short-run supply, then sketch a second shift that could keep output unchanged. What evidence would help test the two-shock explanation?",
      "Nền kinh tế thứ ba ghi nhận chỉ số giá tăng từ 100 lên 104 nhưng sản lượng vẫn ở 100. Báo cho rằng nguyên nhân duy nhất là tổng cầu tăng. Vẽ tổng cầu tăng trên đường tổng cung ngắn hạn dốc lên, rồi vẽ thêm một dịch chuyển có thể giữ sản lượng ở mức cũ. Cần thêm dữ liệu gì để kiểm tra cách giải thích có hai cú sốc?",
    ),
    p(
      "Demand alone would raise output and prices in this model. A simultaneous rise in input costs could shift short-run supply up; output effects would oppose each other and the price effects would reinforce. New sales orders plus evidence of rising freight or energy costs would support both channels. One observation does not identify either effect's size.",
      "Nếu chỉ tổng cầu tăng thì cả giá và sản lượng đều tăng trong mô hình. Nếu giá đầu vào cũng tăng, tổng cung ngắn hạn có thể dịch lên. Hai tác động lên sản lượng có thể triệt tiêu, còn tác động lên giá cùng chiều. Đơn hàng mới tăng đồng thời chi phí vận chuyển hoặc năng lượng tăng là bằng chứng cho hai cơ chế. Một quan sát chưa cho biết tác động riêng lớn đến đâu.",
    ),
  ],
  "overview-potential-revision": [
    p(
      "A reviewer keeps actual output at 980 but gives a plausible range of 970 to 1,010 for potential. Calculate the signed percentage gap at both endpoints using potential as the denominator. Could a policy memo report that the economy is definitely below capacity? Name one additional indicator you would request.",
      "Người thẩm định giữ sản lượng thực tế ở 980 nhưng cho rằng sản lượng tiềm năng có thể nằm trong khoảng 970 đến 1.010. Tính khoảng cách phần trăm tại hai đầu, lấy tiềm năng làm mẫu số. Có thể khẳng định nền kinh tế đang hoạt động dưới công suất hay không? Nêu một chỉ báo cần xem thêm.",
    ),
    p(
      "At 970 the gap is 10/970 ≈ +1.03%; at 1,010 it is −30/1,010 ≈ −2.97%. The sign depends on the estimate. Report the range and check capacity utilization or hours worked before recommending policy based on slack. None of these estimates changes the measured 980.",
      "Nếu tiềm năng là 970, khoảng cách là 10/970 ≈ +1,03%; nếu là 1.010, khoảng cách là −30/1.010 ≈ −2,97%. Dấu thay đổi theo ước tính. Nên báo cáo cả khoảng và xem thêm công suất sử dụng hoặc số giờ làm trước khi đề xuất chính sách dựa trên mức dư thừa công suất. Sản lượng đo được vẫn là 980.",
    ),
  ],
  "measurement-basket-audit": [
    p(
      "A different household's fixed basket contains 4 kg of rice and 8 bus rides. Use the same base and current prices. A classmate says both households must face 12% inflation because they buy the same kinds of items. Calculate the second basket's inflation and show how the base spending weights explain it.",
      "Một hộ khác có giỏ hàng cố định gồm 4 kg gạo và 8 lượt xe buýt. Dùng cùng giá kỳ gốc và kỳ hiện tại. Một bạn cho rằng cả hai hộ đều gặp mức tăng giá 12% vì mua cùng loại hàng. Tính mức tăng giá của giỏ thứ hai và giải thích bằng tỷ trọng chi tiêu kỳ gốc.",
    ),
    p(
      "Base cost is 4 × 20 + 8 × 10 = 160; current cost is 4 × 22 + 8 × 12 = 184. Inflation for this basket is 24/160 = 15%. Bus fares rise 20% and account for half of base spending, compared with one-fifth in the original basket. The rice price rises 10% in both. Different baskets can face different cost increases without any difference in prices.",
      "Chi phí gốc là 4 × 20 + 8 × 10 = 160 nghìn; kỳ này là 4 × 22 + 8 × 12 = 184 nghìn. Giỏ thứ hai tăng giá 24/160 = 15%. Giá vé xe tăng 20% và chiếm một nửa chi tiêu kỳ gốc, so với một phần năm ở giỏ đầu. Giá gạo tăng 10% ở cả hai phép tính. Giá từng món giống nhau nhưng giỏ khác nhau vẫn có thể tăng giá khác nhau.",
    ),
  ],
  "measurement-national-ledger": [
    p(
      "The accountant discovers an additional imported machine worth 40, recorded in none of the original totals, and a domestically provided installation service worth 5, also not recorded. Both are bought by a local firm for use in production. Record the changes to I and M, and reconcile the revised GDP and net exports.",
      "Kế toán phát hiện doanh nghiệp trong nước mua thêm máy nhập khẩu trị giá 40 và thuê lắp đặt trong nước trị giá 5 để dùng cho sản xuất. Cả hai khoản chưa nằm trong bảng gốc. Ghi phần thay đổi của I và M, rồi tính lại GDP và xuất khẩu ròng.",
    ),
    p(
      "Investment rises by 45 to 175, and imports rise by 40 to 150. Revised GDP is 450 + 175 + 150 + 90 − 150 = 715. Net exports fall to 90 − 150 = −60. The machine enters investment but is not domestic production, so the import subtraction offsets it; the domestic installation adds 5.",
      "Đầu tư tăng 45 lên 175; nhập khẩu tăng 40 lên 150. GDP mới bằng 450 + 175 + 150 + 90 − 150 = 715. Xuất khẩu ròng giảm còn 90 − 150 = −60. Máy được tính vào đầu tư nhưng không sản xuất trong nước nên phần nhập khẩu triệt tiêu đúng giá trị máy. Dịch vụ lắp đặt trong nước làm GDP tăng 5.",
    ),
  ],
  "expenditure-inventory-forecast": [
    p(
      "Keep production at 360 initially. A signed order raises autonomous spending from 75 to 90, with the slope unchanged. A manager treats the improvement in sales as evidence the town needs to expand beyond 360. Calculate the new inventory surprise and equilibrium. What would be different if the order had raised autonomous spending only to 85?",
      "Ban đầu vẫn sản xuất 360. Một hợp đồng mới làm khoản chi không phụ thuộc vào thu nhập tăng từ 75 lên 90; độ dốc giữ nguyên. Quản lý cho rằng bán được nhiều hơn là đủ căn cứ để tăng sản lượng vượt 360. Tính biến động tồn kho ngoài dự kiến và mức cân bằng mới. Nếu hợp đồng chỉ nâng khoản chi lên 85 thì khác thế nào?",
    ),
    p(
      "At 90, planned spending at 360 is 360. No unexpected inventories remain; equilibrium is 90/0.25 = 360. At 85, spending is 355, excess inventories rise by 5, and equilibrium is 340. Sales can improve relative to the original 345 while sellers still produce more than buyers plan to purchase.",
      "Khi khoản chi là 90, chi tiêu dự kiến tại 360 bằng đúng 360. Không còn tồn kho ngoài dự kiến; sản lượng cân bằng là 90/0,25 = 360. Nếu khoản chi là 85, người mua dự định chi 355, tồn kho tăng ngoài dự kiến 5 và cân bằng ở 340. Dù bán được nhiều hơn mức 345 ban đầu, lượng làm ra vẫn có thể vượt lượng người mua dự định mua.",
    ),
  ],
  "expenditure-compare-mpc": [
    p(
      "In the economy with MPC 0.8, now let a proportional tax take 25% of each extra unit of gross income. The investment rise is still 12. Compare how much of round one becomes domestic consumption with the original economy whose MPC is 0.6 and which has no proportional tax. Compare the total output responses and state what you hold fixed.",
      "Ở nền kinh tế có khuynh hướng tiêu dùng cận biên 0,8, bổ sung thuế theo tỷ lệ 25% trên mỗi đơn vị thu nhập tăng thêm. Đầu tư vẫn tăng 12. So phần thu nhập vòng đầu chuyển thành tiêu dùng trong nước với nền kinh tế có khuynh hướng 0,6 và không có thuế theo tỷ lệ. So tác động cuối cùng lên sản lượng và nêu những gì giữ nguyên.",
    ),
    p(
      "The effective spending slope becomes 0.8 × 0.75 = 0.6. The next round is therefore 12 × 0.6 = 7.2 in both models, and the total response is 12/(1 − 0.6) = 30. The comparison assumes no imports, no change in government purchases funded by the extra tax, fixed prices, and output able to adjust.",
      "Độ dốc chi tiêu theo thu nhập trước thuế còn 0,8 × 0,75 = 0,6. Vòng kế tiếp ở cả hai nơi là 12 × 0,6 = 7,2; tác động cuối cùng bằng 12/(1 − 0,6) = 30. So sánh này giả định không nhập khẩu, chính phủ không tăng chi mua từ khoản thuế thêm, giá không đổi và sản xuất có thể điều chỉnh.",
    ),
  ],
  "fiscal-budget-brief": [
    p(
      "At year-two output of 725, a new law raises purchases from 138 to 146, while the old tax and transfer rules still give tax revenue 145 and transfers 19. Reconcile the total balance change from year one. How much is mechanical under the old rules and how much follows directly from the new purchase decision at the stated output?",
      "Khi sản lượng năm hai là 725, một luật mới nâng chi mua từ 138 lên 146. Thuế và trợ cấp vẫn theo quy định cũ, lần lượt là 145 và 19. Đối chiếu mức thay đổi cán cân so với năm một. Phần nào phát sinh theo quy định cũ và phần nào đến trực tiếp từ quyết định tăng chi tại sản lượng đã cho?",
    ),
    p(
      "Year one's balance is +10. Applying only old rules to year two gives −12, a deterioration of 22. The law then adds 8 of purchases, taking the balance to −20 and the total deterioration to 30. This is an accounting decomposition at the given output, not an estimate of how much output the law changed.",
      "Cán cân năm một là +10. Nếu chỉ áp dụng quy định cũ cho năm hai, cán cân là −12, xấu đi 22. Luật mới làm chi mua tăng thêm 8, đưa cán cân xuống −20; tổng mức xấu đi là 30. Đây là cách tách các khoản thu chi tại sản lượng đã cho, không phải ước tính luật đã làm sản lượng đổi bao nhiêu.",
    ),
  ],
  "fiscal-stabilization-memo": [
    p(
      "Purchases can rise by at most 24 and lump-sum taxes can fall by at most 16. Try both instruments together under the original multipliers, then under the bottleneck assumption. In a brief memo, say whether using both instruments at their limits is defensible under both scenarios. Treat the effects as additive for this exercise.",
      "Chi mua chỉ có thể tăng tối đa 24 và thuế khoán chỉ có thể giảm tối đa 16. Thử dùng cả hai công cụ theo các số nhân ban đầu, rồi tính lại khi bị nghẽn nguồn cung. Viết một đoạn ngắn: dùng cả hai đến mức tối đa có hợp lý trong cả hai trường hợp không? Trong bài, giả sử có thể cộng riêng tác động của từng công cụ.",
    ),
    p(
      "At the limits, baseline output rises by 2 × 24 + 1.5 × 16 = 72. Under the bottleneck the effect falls to 1.5 × 24 + 1.125 × 16 = 54. Neither closes the shortfall of 80; using the limits does not automatically make the package best. Check delivery capacity and the risk that more demand mainly increases prices before recommending the maximum.",
      "Dùng hết hạn mức, sản lượng tăng 2 × 24 + 1,5 × 16 = 72 theo giả định ban đầu. Khi nguồn cung bị nghẽn, tác động còn 1,5 × 24 + 1,125 × 16 = 54. Cả hai đều chưa bù đủ khoảng thiếu 80; dùng hết hạn mức không mặc nhiên là tốt nhất. Trước khi đề xuất mức tối đa, cần xem khả năng giao hàng và nguy cơ cầu tăng chủ yếu đẩy giá lên.",
    ),
  ],
  "money-bank-ledger": [
    p(
      "After the 50 payment, the business at Bank B sends 20 back to the borrower at Bank A for a separate transaction. The borrower immediately uses that deposit to repay 20 of principal. Relative to the start of the lesson, trace reserves, deposits, and the outstanding loan after the repayment. Which operation actually reduced deposits across the two banks?",
      "Sau khi nhận 50, doanh nghiệp tại Ngân hàng B chuyển lại 20 cho người vay ở Ngân hàng A để thanh toán một giao dịch khác. Người vay dùng ngay số tiền gửi vừa nhận để trả 20 nợ gốc. So với đầu bài, dự trữ, tiền gửi và dư nợ thay đổi ra sao sau khi trả gốc? Giao dịch nào thực sự làm tổng tiền gửi của hai ngân hàng giảm?",
    ),
    p(
      "A's reserves are down 30 after receiving 20 back; B's reserves are up 30. A's deposit is back to baseline and B's deposit is up 30. A's loan asset is up 30, not 50. The transfer only shifted deposits; repayment reduced A's loan and deposit by 20. Combined reserves are unchanged and combined deposits remain up 30.",
      "Dự trữ A giảm ròng 30 sau khi nhận lại 20; dự trữ B tăng 30. Tiền gửi tại A về mức cũ, còn tiền gửi tại B tăng 30. Khoản cho vay của A còn tăng 30, không phải 50. Chuyển tiền chỉ đổi nơi giữ tiền gửi; trả gốc mới làm đồng thời khoản cho vay và tiền gửi tại A giảm 20. Tổng dự trữ không đổi, tổng tiền gửi còn tăng 30.",
    ),
  ],
  "money-policy-rates-case": [
    p(
      "In month two, established firms submit 30 loan applications rather than the usual 40, and lenders still approve three quarters. Riskier firms submit the usual 50 applications, but approvals fall from 30 to 20, even though their quoted rate stays at 14%. Which evidence points to weaker credit demand, and which is consistent with tighter lending standards? Give an alternative explanation for the second result.",
      "Sang tháng hai, doanh nghiệp lâu năm nộp 30 hồ sơ vay thay vì 40 như thường lệ, và ngân hàng vẫn duyệt ba phần tư. Doanh nghiệp rủi ro hơn vẫn nộp 50 hồ sơ, nhưng số hồ sơ được duyệt giảm từ 30 xuống 20 dù lãi suất chào vẫn là 14%. Số liệu nào gợi ý cầu vay yếu đi? Số liệu nào phù hợp với khả năng ngân hàng siết điều kiện vay? Nêu một cách giải thích khác cho kết quả thứ hai.",
    ),
    p(
      "Fewer established-firm applications at a stable approval share are consistent with weaker willingness to borrow. An approval share falling from 60% to 40% at unchanged applications and quoted rates is consistent with tighter non-price terms for riskier firms. But the composition or creditworthiness of applicants may have worsened. Compare like-for-like applicants and changes in collateral requirements before claiming a supply shift.",
      "Hồ sơ của nhóm lâu năm giảm trong khi tỷ lệ duyệt giữ nguyên là dấu hiệu nhu cầu vay yếu đi. Nhóm rủi ro có tỷ lệ duyệt từ 60% xuống 40% dù số hồ sơ và lãi chào không đổi, phù hợp với khả năng bị siết các điều kiện ngoài lãi suất. Tuy vậy, hồ sơ kỳ này có thể đến từ nhóm khách hàng yếu hơn. Hãy so khách hàng tương đương và kiểm tra thay đổi yêu cầu tài sản bảo đảm trước khi kết luận cung tín dụng giảm.",
    ),
  ],
  "islm-policy-coordination": [
    p(
      "Keep the new IS at Y = 340 − 10i. Instead of keeping the original rate, the central bank wants to hold output at 260. What rate is required, and what intercept must LM have if its form remains Y = intercept + 20i? Compare with the fiscal-only result. Which curve changes to deliver the offset?",
      "Giữ IS mới ở Y = 340 − 10i. Thay vì giữ lãi suất ban đầu, ngân hàng trung ương muốn giữ sản lượng ở 260. Cần lãi suất bao nhiêu? Nếu LM vẫn có dạng Y = hệ số chặn + 20i, hệ số chặn phải là bao nhiêu? So với trường hợp chỉ đổi tài khóa. Đường nào đổi để bù tác động tăng chi?",
    ),
    p(
      "On the new IS, 260 = 340 − 10i requires i = 8. LM must have intercept 260 − 20 × 8 = 100, down from 160. With unchanged LM, i would have risen only to 6 and output to 280. The tighter money-market condition shifts LM; the original fiscal change is still in IS, but its output effect is offset in this model.",
      "Trên IS mới, 260 = 340 − 10i đòi hỏi i = 8. Hệ số chặn của LM phải là 260 − 20 × 8 = 100, thấp hơn 160 ban đầu. Nếu LM không đổi, i chỉ lên 6 và sản lượng lên 280. Điều kiện tiền tệ chặt hơn làm LM dịch; tác động tài khóa vẫn nằm trong IS, nhưng ảnh hưởng lên sản lượng được bù lại trong mô hình.",
    ),
  ],
  "islm-model-choice": [
    p(
      "A cabinet wants one model to answer all three questions: whether output recovers after a spending increase, what happens to borrowing rates under fixed real balances, and whether an energy shortage raises the price level. For each question, name the variable that an analyst must not simply assume away. Explain why using all the numbers from one of the three diagrams does not answer all three questions.",
      "Nhóm hoạch định muốn một mô hình trả lời ba câu: sản lượng có hồi phục khi tăng chi không, lãi vay đổi thế nào khi cung tiền thực cố định, và thiếu năng lượng có làm mặt bằng giá tăng không. Với từng câu, chỉ ra biến không thể coi là bất biến. Vì sao lấy mọi số liệu từ một trong ba đồ thị vẫn không đủ trả lời cả ba câu?",
    ),
    p(
      "The expenditure model must let output respond. For the borrowing-rate question, the rate must adjust with output in the model, as in fixed-real-balances IS–LM. The shortage question needs prices to adjust, as in AD–AS. IS–LM fixes the price level in this exercise; a standard AD–AS diagram does not directly solve for the borrowing rate. The diagrams answer different conditional questions, not separate pieces that can be added together without a consistent model.",
      "Mô hình chi tiêu phải cho sản lượng điều chỉnh. Để trả lời về lãi vay, cần cho lãi suất thay đổi cùng sản lượng như trong IS–LM với cung tiền thực cố định. Câu về thiếu năng lượng cần mô hình cho phép giá đổi, như AD–AS. IS–LM trong bài giữ mức giá cố định; AD–AS thông thường không trực tiếp tính lãi vay. Mỗi đồ thị trả lời một câu hỏi dưới giả định riêng, không thể cứ cộng kết quả của chúng nếu chưa có mô hình nhất quán.",
    ),
  ],
  "inflation-inflation-case": [
    p(
      "Suppose the wage rate rose 4% in each of the three years, not just in the last year. Start both indices at 100 and compare cumulative wage growth with cumulative prices. Can the worker regain purchasing power in the last year without fully recovering the starting purchasing power?",
      "Giả sử lương tăng 4% mỗi năm trong cả ba năm, không chỉ năm cuối. Cho chỉ số lương và chỉ số giá cùng bắt đầu ở 100. So mức tăng lương tích lũy với mức tăng giá tích lũy. Sức mua có thể tăng trở lại trong năm cuối mà vẫn chưa về mức ban đầu không?",
    ),
    p(
      "The wage index reaches 100 × 1.04³ ≈ 112.49, below the price index of 116.80. Relative purchasing power is about 112.49/116.80 − 1 = −3.69%. Real wages rise in the final year because 4% exceeds that year's inflation of 3%, but that year's gain does not undo the losses in the first two years.",
      "Chỉ số lương đạt 100 × 1,04³ ≈ 112,49, thấp hơn chỉ số giá 116,80. So với lúc đầu, sức mua thay đổi khoảng 112,49/116,80 − 1 = −3,69%. Lương thực tăng trong năm cuối vì lương danh nghĩa tăng 4%, cao hơn lạm phát 3% của năm đó. Mức tăng này chưa bù hết phần sức mua đã mất trong hai năm trước.",
    ),
  ],
  "inflation-phillips-data-case": [
    p(
      "A household survey puts year-B expected inflation at 5.5%, not 4%. Keep unemployment and the slope as stated. Re-estimate the supply shock in year B. Does the new estimate eliminate the need for a shock in this model? Why might the survey still be imperfect evidence?",
      "Một khảo sát hộ gia đình cho kỳ vọng lạm phát năm B là 5,5%, không phải 4%. Giữ nguyên thất nghiệp và hệ số độ dốc trong bài. Ước tính lại phần cú sốc cung của năm B. Ước tính mới có làm phần cú sốc bằng 0 trong mô hình không? Vì sao khảo sát vẫn có thể chưa phản ánh đúng kỳ vọng dùng trong mô hình?",
    ),
    p(
      "Without a shock, inflation would be 5.5 − 0.5 × (7 − 5) = 4.5%. Actual inflation is 6%, so the residual shock is 1.5 percentage points rather than three. The survey makes a smaller shock consistent with the model. The surveyed group or time horizon may differ from those relevant for wage and price decisions.",
      "Nếu không có cú sốc, lạm phát sẽ là 5,5 − 0,5 × (7 − 5) = 4,5%. Lạm phát thực tế là 6%, nên phần còn lại quy cho cú sốc là 1,5 điểm phần trăm thay vì ba. Số liệu khảo sát phù hợp với một cú sốc nhỏ hơn. Nhưng nhóm được hỏi hoặc khoảng thời gian kỳ vọng có thể khác với nhóm và thời hạn liên quan đến việc định lương, định giá.",
    ),
  ],
  "open-contract-exposure": [
    p(
      "Return to the original invoices. The producer also owes a separate 80 USD installment on the same settlement date. Keep the quote movement and other assumptions. Compute the net dollar position before converting and compare the VND cash-flow effect with the original export-and-input comparison. What changes if that installment is due next quarter at an unknown rate?",
      "Quay lại các hóa đơn ban đầu. Doanh nghiệp còn phải trả một khoản riêng 80 USD cùng ngày thanh toán. Giữ nguyên biến động tỷ giá và các giả định khác. Tính số USD thu hoặc chi ròng trước khi quy đổi, rồi so tác động lên dòng tiền VND với ví dụ chỉ có tiền hàng và nguyên liệu. Nếu khoản 80 USD đến quý sau mới trả theo tỷ giá chưa biết thì sao?",
    ),
    p(
      "Net dollars are 200 − 140 − 80 = −20 USD. A 1,000 VND/USD rise now reduces net VND cash flow by 20,000, rather than adding 60,000. If the installment is at another date, report exposure by date: +60 USD now, −80 USD next quarter. The date-specific rates may move differently, so do not apply today's exchange-rate change to both flows as if they settle together.",
      "Dòng USD ròng là 200 − 140 − 80 = −20 USD. Tỷ giá tăng 1.000 đồng/USD làm dòng tiền VND ròng giảm 20.000 đồng, thay vì tăng 60.000 đồng. Nếu trả khoản 80 USD vào kỳ khác, hãy tách theo ngày: thu ròng 60 USD kỳ này và chi 80 USD quý sau. Hai tỷ giá có thể biến động khác nhau, nên không áp cùng một mức tăng như thể hai dòng tiền trùng ngày.",
    ),
  ],
  "open-policy-regime-brief": [
    p(
      "Country P has 55 million USD in usable reserves at the start of the month. At the peg, private buyers would demand 90 million USD each month and private sellers would supply 70 million. Assume the central bank covers the full excess demand and there are no other reserve flows. How long can it cover the gap without changing policy? What separate question does Country F face under its float?",
      "Đầu tháng, nước P có 55 triệu USD dự trữ có thể sử dụng. Tại tỷ giá neo, mỗi tháng bên mua tư nhân cần 90 triệu USD, bên bán tư nhân cung ứng 70 triệu. Giả sử ngân hàng trung ương bù hết phần thiếu, không có dòng dự trữ nào khác. Có thể bù đủ trong bao nhiêu tháng nếu không đổi chính sách? Nước F có tỷ giá thả nổi phải xét câu hỏi nào khác?",
    ),
    p(
      "The bank sells 20 million USD each month. It can cover two full months, after which 15 million remains and is insufficient for a third. A floating rate can instead move to clear the private market; the question there is how much the currency price moves, which requires demand and supply responses. Neither calculation predicts net exports without information about quantities and timing.",
      "Ngân hàng trung ương phải bán 20 triệu USD mỗi tháng. Đủ cho hai tháng trọn vẹn; còn 15 triệu nên không đủ bù tháng thứ ba. Nếu thả nổi, tỷ giá có thể điều chỉnh để cung và cầu tư nhân cân bằng. Muốn biết tỷ giá đổi bao nhiêu phải biết cung và cầu phản ứng ra sao. Cả hai phép tính đều chưa dự báo được xuất khẩu ròng nếu thiếu thông tin về lượng và thời điểm điều chỉnh.",
    ),
  ],
} satisfies Record<string, ReadingPractice>;

export type MacroWorkshopKey = keyof typeof macroWorkshopTransfer;

export function expandMacroWorkshop(
  key: MacroWorkshopKey,
  original: string,
  lang: 0 | 1,
) {
  const heading = lang
    ? "\n\n## Đối chiếu lập luận\n\n"
    : "\n\n## Compare your reasoning\n\n";
  const [work, answer, ...rest] = original.split(heading);
  if (!work || !answer || rest.length) return;
  return [
    work,
    "::reading-answer",
    answer,
    "::end-reading-answer",
    independentPractice(macroWorkshopTransfer[key], lang),
  ].join("\n\n");
}
