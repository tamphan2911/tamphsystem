import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";

export const macroFeedback: Readonly<Record<string, Bilingual>> = {
  "overview-potential": [
    "Subtract potential from actual output and divide by potential: (950 − 1,000)/1,000 = −5%. The level shortfall is 50; the gap is that shortfall expressed as a share of potential with a negative sign.",
    "Lấy sản lượng thực tế trừ sản lượng tiềm năng rồi chia cho tiềm năng: (950 − 1.000)/1.000 = −5%. Mức thiếu hụt là 50 đơn vị; chênh lệch có dấu là −5%.",
  ],
  "overview-aggregate-curves": [
    "Higher autonomous spending changes demand at the same price level, so it shifts AD. A price-level change by itself changes the quantity demanded along the existing curve.",
    "Chi tiêu tự định tăng làm tổng cầu cao hơn ngay tại cùng một mức giá, nên đường AD dịch chuyển. Chỉ đổi mức giá thì di chuyển dọc đường AD hiện có.",
  ],
  "overview-diagnose-quarter": [
    "B has lower output and lower prices, consistent with AD shifting left along unchanged upward-sloping short-run supply. A combines lower output with higher prices, which instead fits a supply contraction under the one-shift assumption.",
    "Ở B, sản lượng và mức giá cùng giảm, phù hợp với AD dịch trái trên đường tổng cung ngắn hạn dốc lên và không đổi. Ở A, sản lượng giảm nhưng giá tăng; nếu chỉ một đường dịch, đó là dấu hiệu thu hẹp tổng cung.",
  ],
  "overview-study-studios-v1-macro-gap-reading": [
    "Current output is 40 below potential, so the gap is −40/1,000 = −4%. Previous output of 930 helps measure growth, but is not part of the current gap.",
    "Sản lượng kỳ này thấp hơn tiềm năng 40 đơn vị nên chênh lệch là −40/1.000 = −4%. Sản lượng kỳ trước là 930 dùng để tính tăng trưởng, không dùng để tính chênh lệch kỳ này.",
  ],
  "overview-study-studios-v1-macro-gap-lab": [
    "At potential, the gap is zero. Recovering below potential still gives −4%. Zero is higher even though the label 'recovering' may describe positive growth.",
    "Ở mức tiềm năng, chênh lệch bằng 0. Trường hợp đang phục hồi nhưng chưa đạt tiềm năng vẫn có chênh lệch −4%. Số 0 cao hơn −4%; phục hồi không có nghĩa đã đạt tiềm năng.",
  ],
  "overview-study-studios-v1-macro-gap-practice": [
    "The check uses the original potential of 1,200, so (1,230 − 1,200)/1,200 = +2.5%. Using 1,260 would be the separate revised scenario.",
    "Câu này dùng ước tính tiềm năng ban đầu 1.200: (1.230 − 1.200)/1.200 = +2,5%. Mức 1.260 thuộc tình huống điều chỉnh riêng.",
  ],
  "overview-lab-ad-as": [
    "Demand shifts right and the new crossing lies higher on the unchanged upward-sloping SRAS curve. Output and the price level both rise in the graph; it does not show an increase in potential output.",
    "Tổng cầu dịch phải, đưa giao điểm lên cao hơn trên đường tổng cung ngắn hạn dốc lên. Đồ thị cho thấy sản lượng và mức giá cùng tăng, không cho thấy sản lượng tiềm năng tăng.",
  ],
  "overview-study-studios-v1-macro-stocks-reading": [
    "Add the new 80 of borrowing and subtract the 45 of principal repaid: 500 + 80 − 45 = 535. Gross borrowing is 80, but the net increase in debt is 35.",
    "Cộng 80 vay mới rồi trừ 45 trả gốc: 500 + 80 − 45 = 535. Dòng vay mới là 80, nhưng nợ chỉ tăng ròng 35.",
  ],
  "overview-study-studios-v1-macro-stocks-lab": [
    "Refinancing replaces 80 of repaid principal with 80 of new borrowing, leaving 500 outstanding. With only 45 repaid, the other case closes at 535. Equal gross borrowing does not imply equal closing debt.",
    "Vay mới 80 để thay khoản gốc trả 80 nên nợ cuối kỳ vẫn là 500. Trường hợp kia chỉ trả gốc 45 nên cuối kỳ còn 535. Vay mới bằng nhau không có nghĩa dư nợ cuối kỳ bằng nhau.",
  ],
  "overview-study-studios-v1-macro-stocks-practice": [
    "The original close is 640 + 50 − 85 = 605. It uses principal flows only. The later currency valuation adds 18 in a separate comparison.",
    "Dư nợ ban đầu tính theo dòng gốc là 640 + 50 − 85 = 605. Khoản 18 do định giá lại vì tỷ giá thuộc phép so tiếp theo, không tính trong câu này.",
  ],
  "overview-lab-supply-shock": [
    "An adverse cost shock shifts short-run supply up and left. On the unchanged demand curve, prices rise and real output falls. A demand expansion would instead raise both in this model.",
    "Cú sốc làm chi phí tăng đẩy tổng cung ngắn hạn lên trên và sang trái. Trên đường tổng cầu không đổi, giá tăng còn sản lượng thực giảm. Nếu tổng cầu tăng, hai đại lượng lại cùng tăng trong mô hình này.",
  ],
  "overview-quarterly-policy-case-v1": [
    "Falling real GDP and a falling price level fit a leftward AD shift with unchanged SRAS. A supply contraction would raise the price level while lowering real GDP. This comparison assumes that only one curve moved.",
    "GDP thực và mức giá cùng giảm phù hợp với AD dịch trái khi SRAS không đổi. Nếu tổng cung thu hẹp thì GDP thực giảm nhưng mức giá tăng. Kết luận dựa trên giả thiết chỉ một đường dịch chuyển.",
  ],
  "overview-potential-revision": [
    "Actual GDP is 980 in both bulletins for the same quarter. Only the estimated benchmark falls from 1,000 to 975, changing the gap from negative to positive without a measured production increase.",
    "Cả hai bản tin đều ghi GDP thực tế của cùng một quý là 980. Chỉ mức tiềm năng ước tính giảm từ 1.000 xuống 975, làm chênh lệch đổi dấu mà sản lượng đo được không tăng.",
  ],
  "measurement-gdp": [
    "Count final bread sales of 90, or add the mill's 30 and the bakery's 60 of value added. Counting both flour sales and the full bread value would count the flour twice.",
    "Có thể tính 90 từ bánh mì bán cuối cùng, hoặc cộng 30 giá trị tăng thêm của bên xay bột với 60 của tiệm bánh. Cộng cả giá bột và toàn bộ giá bánh sẽ tính bột hai lần.",
  ],
  "measurement-accounts": [
    "GNI follows primary income received by residents. Start with domestic production and add residents' primary income from abroad minus primary income paid to nonresidents. Imports are not this income adjustment.",
    "GNI theo dõi thu nhập sơ cấp của người cư trú. Từ GDP, cộng thu nhập sơ cấp người cư trú nhận từ nước ngoài, trừ thu nhập sơ cấp trả cho người không cư trú. Nhập khẩu không phải khoản điều chỉnh thu nhập này.",
  ],
  "measurement-jobs": [
    "Someone who stops actively looking leaves both the unemployment count and the labor force. The unemployment rate can therefore fall even with unchanged employment. Compare participation and employment before calling it job creation.",
    "Khi một người ngừng chủ động tìm việc, họ không còn được tính vào số người thất nghiệp hay lực lượng lao động. Tỷ lệ thất nghiệp vì vậy có thể giảm dù số người có việc không đổi. Cần xem thêm tỷ lệ tham gia và số người có việc.",
  ],
  "measurement-prices": [
    "The index rises five points, but inflation divides that change by the starting index: (130 − 125)/125 = 4%. The index level of 130 is not the inflation rate.",
    "Chỉ số tăng 5 điểm, nhưng để tính lạm phát phải chia mức tăng cho chỉ số đầu kỳ: (130 − 125)/125 = 4%. Mức chỉ số 130 không phải tỷ lệ lạm phát.",
  ],
  "measurement-basket-audit": [
    "Basket A costs 250 at base prices and 280 at current prices. Its index is 112 and inflation is (280 − 250)/250 = 12%. Basket B is a different set of quantities and gives 15%.",
    "Giỏ A tốn 250 theo giá gốc và 280 theo giá hiện tại. Chỉ số là 112, còn lạm phát bằng (280 − 250)/250 = 12%. Giỏ B có lượng mua khác nên cho 15%.",
  ],
  "measurement-study-studios-v1-macro-deflate-reading": [
    "The current price index represents 1.10 times the base level. Divide current-price output by 1.10 to get 1,200 at base prices.",
    "Chỉ số giá hiện tại bằng 1,10 lần mức gốc. Chia giá trị sản lượng theo giá hiện hành cho 1,10 để được 1.200 theo giá gốc.",
  ],
  "measurement-study-studios-v1-macro-deflate-lab": [
    "The numerator stays at 1,320 but the price factor rises from 1.10 to 1.20. Base-price output drops from 1,200 to 1,100. Equal nominal totals can represent different real quantities.",
    "Giá trị danh nghĩa vẫn là 1.320 nhưng hệ số giá tăng từ 1,10 lên 1,20. Sản lượng theo giá gốc giảm từ 1.200 xuống 1.100. Cùng giá trị danh nghĩa vẫn có thể ứng với lượng sản xuất khác nhau.",
  ],
  "measurement-study-studios-v1-macro-deflate-practice": [
    "Divide 960 by the index relative to its base, 120/100. Real output is 800. Do not subtract the index number directly from nominal output.",
    "Chia 960 cho tỷ số giữa chỉ số hiện tại và chỉ số gốc, tức 120/100. Sản lượng thực là 800. Không lấy 960 trừ trực tiếp 120.",
  ],
  "measurement-lab-deflator": [
    "At 60 units, nominal GDP is 150 and real GDP is 120. The deflator is 150/120 × 100 = 125. The production quantity has not changed.",
    "Ở mức 60 đơn vị, GDP danh nghĩa là 150 còn GDP thực là 120. Chỉ số giảm phát GDP bằng 150/120 × 100 = 125. Lượng sản xuất không đổi.",
  ],
  "measurement-study-studios-v1-macro-participation-reading": [
    "There are 10 job seekers in a labor force of 90 + 10 = 100, so unemployment is 10%. The 20 people outside the labor force do not enter its denominator.",
    "Có 10 người tìm việc trong lực lượng lao động 90 + 10 = 100 người, nên tỷ lệ thất nghiệp là 10%. Không đưa 20 người ngoài lực lượng lao động vào mẫu số.",
  ],
  "measurement-study-studios-v1-macro-participation-lab": [
    "After two people stop searching, there are eight unemployed out of 98 in the labor force. The rate falls from 10% to about 8.16% with employment still at 90.",
    "Hai người ngừng tìm việc nên còn tám người thất nghiệp trong lực lượng lao động 98 người. Tỷ lệ giảm từ 10% xuống khoảng 8,16%, dù số người có việc vẫn là 90.",
  ],
  "measurement-study-studios-v1-macro-participation-practice": [
    "Use only the employed plus active job seekers: 6/(114 + 6) = 5%. Dividing by 150 would use the population, not the labor force.",
    "Chỉ cộng số người có việc và người đang tìm việc: 6/(114 + 6) = 5%. Chia cho 150 là dùng dân số trong mẫu, không phải lực lượng lao động.",
  ],
  "measurement-quarterly-policy-case-v1": [
    "Value both years at the same prices. Year 0 gives 100 × 20 + 50 × 40 = 4,000. Year 1 gives 110 × 20 + 55 × 40 = 4,400, or 10% more real output. The higher current-year prices do not enter.",
    "Dùng cùng một bộ giá cho cả hai năm. Năm 0 có 100 × 20 + 50 × 40 = 4.000. Năm 1 có 110 × 20 + 55 × 40 = 4.400, tức sản lượng thực tăng 10%. Không dùng mức giá cao hơn của năm 1.",
  ],
  "measurement-national-ledger": [
    "The expenditure total is 450 + 130 + 150 + 90 − 110 = 710. The 25 inventory addition is already included in investment. Transfers and share purchases do not buy current output.",
    "GDP tính theo chi tiêu bằng 450 + 130 + 150 + 90 − 110 = 710. Phần tăng tồn kho 25 đã nằm trong đầu tư. Chuyển giao và mua cổ phần không phải mua sản lượng mới.",
  ],
  "overview-guided-calculation-a": [
    "Convert real to nominal GDP using the price factor 114/100. That gives 217 × 1.14 = 247.38 billion VND. Potential output is needed for the gap, not for this conversion.",
    "Đổi GDP thực sang danh nghĩa bằng hệ số giá 114/100. Kết quả là 217 × 1,14 = 247,38 tỷ đồng. Sản lượng tiềm năng dùng để tính chênh lệch sản lượng, không dùng trong phép đổi này.",
  ],
  "overview-guided-calculation-b": [
    "The AD intercept rises to 215. Equate 215 − Y and 53 + Y: 2Y = 162, so Y = 81. The intercept change raises equilibrium output by only 13 because both schedules slope.",
    "Tung độ gốc của AD tăng lên 215. Cho 215 − Y bằng 53 + Y được 2Y = 162, tức Y = 81. Sản lượng cân bằng chỉ tăng 13 vì cả hai đường đều có độ dốc.",
  ],
  "measurement-guided-calculation-a": [
    "GDP is 240 + 70 + 95 + 60 − 77 = 388. Subtract depreciation of 20 to get net domestic product of 368. Net primary income from abroad is for the national income measure, not net domestic product.",
    "GDP bằng 240 + 70 + 95 + 60 − 77 = 388. Trừ khấu hao 20 được sản phẩm trong nước ròng 368. Thu nhập sơ cấp ròng từ nước ngoài dùng cho chỉ tiêu thu nhập quốc dân, không dùng ở đây.",
  ],
  "measurement-guided-calculation-b": [
    "Real GDP is 478.38/1.34 = 357. Relative to potential of 385, the gap is about −7.27%. The stated rule gives an unemployment gap of about +3.64 points, so measured unemployment is estimated at 7.64%.",
    "GDP thực bằng 478,38/1,34 = 357. So với mức tiềm năng 385, chênh lệch khoảng −7,27%. Theo quy tắc đề bài, thất nghiệp cao hơn mức tự nhiên khoảng 3,64 điểm phần trăm, nên ước tính là 7,64%.",
  ],
  "expenditure-guided-calculation-a": [
    "The new investment level is 74. At equilibrium Y = 72 + 0.75Y + 74, so 0.25Y = 146 and Y = 584. The assumption of fixed prices is what lets planned demand determine output here.",
    "Đầu tư mới là 74. Tại cân bằng, Y = 72 + 0,75Y + 74 nên 0,25Y = 146, tức Y = 584. Mô hình giữ giá cố định nên tổng chi tiêu dự kiến quyết định sản lượng.",
  ],
  "expenditure-guided-calculation-b": [
    "Autonomous consumption falls to 100. New output is (100 + 65)/(1 − 0.8) = 825. With investment still 65, consumption is the remaining 760.",
    "Tiêu dùng tự định giảm còn 100. Sản lượng cân bằng mới bằng (100 + 65)/(1 − 0,8) = 825. Đầu tư vẫn là 65 nên tiêu dùng bằng phần còn lại, tức 760.",
  ],
  "fiscal-guided-calculation-a": [
    "Output begins at 114/(1 − 0.75) = 456, leaving an 88 shortfall. In this fixed-price model a one-unit tax cut raises output by 0.75/(1 − 0.75) = 3; divide 88 by 3 for a cut of 29.33 billion VND.",
    "Sản lượng ban đầu bằng 114/(1 − 0,75) = 456, thiếu 88 so với tiềm năng. Với giá cố định, giảm thuế một đơn vị làm sản lượng tăng 0,75/(1 − 0,75) = 3. Lấy 88 chia 3 được mức giảm thuế 29,33 tỷ đồng.",
  ],
  "fiscal-guided-calculation-b": [
    "Solve Y = 122 + 0.5Y for 244. At that output, imports are 31 + 0.15 × 244 = 67.6. Subtract that from exports of 102 to obtain net exports of 34.4.",
    "Giải Y = 122 + 0,5Y được 244. Ở mức sản lượng này, nhập khẩu bằng 31 + 0,15 × 244 = 67,6. Lấy xuất khẩu 102 trừ nhập khẩu được xuất khẩu ròng 34,4.",
  ],
  "money-guided-calculation-a": [
    "Use the second scenario's injection and reserve ratio: 112/0.25 = 448. This is an upper bound under full redeposit and no other constraints, not a forecast for actual bank lending.",
    "Dùng lượng dự trữ bơm thêm và tỷ lệ dự trữ ở trường hợp thứ hai: 112/0,25 = 448. Đây là giới hạn trên nếu tiền được gửi lại đầy đủ và không có ràng buộc khác, không phải dự báo cho vay thực tế.",
  ],
  "money-guided-calculation-b": [
    "Real balances increase to 128. Equate that supply to 216 − 10i. The resulting rate is (216 − 128)/10 = 8.8%, given fixed prices and income.",
    "Cung tiền thực tăng lên 128. Cho 128 bằng cầu tiền 216 − 10i, được lãi suất (216 − 128)/10 = 8,8% khi giá và thu nhập không đổi.",
  ],
  "islm-guided-calculation-a": [
    "The new IS intercept is 384. Equating 384 − 20i to 114 + 20i gives i = 6.75; substitute in LM to get Y = 249.",
    "Tung độ gốc mới của IS là 384. Cho 384 − 20i bằng 114 + 20i được i = 6,75; thế vào LM cho Y = 249.",
  ],
  "islm-guided-calculation-b": [
    "The original rate is (302 − 113)/30 = 6.3. The package keeps that rate fixed while the IS intercept rises to 406. New output is 406 − 10 × 6.3 = 343.",
    "Lãi suất ban đầu bằng (302 − 113)/30 = 6,3. Gói chính sách giữ nguyên lãi suất này, còn tung độ gốc của IS tăng lên 406. Sản lượng mới là 406 − 10 × 6,3 = 343.",
  ],
  "inflation-guided-calculation-a": [
    "The unemployment gap subtracts from expected inflation, while the positive cost shock adds to it. Substitute the exact fractions before rounding: 3 + 15/20 − 0.5 × (6 + 15/18 − 5) + 1 + 15/32 ≈ 4.30%.",
    "Thất nghiệp cao hơn mức tự nhiên làm giảm lạm phát so với kỳ vọng, còn cú sốc chi phí làm tăng. Thế đủ các phân số rồi mới làm tròn: 3 + 15/20 − 0,5 × (6 + 15/18 − 5) + 1 + 15/32 ≈ 4,30%.",
  ],
  "inflation-guided-calculation-b": [
    "After 33 people stop searching, 31 are still unemployed and the labor force is 552 + 31 = 583. The rate is 31/583 ≈ 5.32%. No one gained a job in this example.",
    "Sau khi 33 người ngừng tìm việc, còn 31 người thất nghiệp và lực lượng lao động là 552 + 31 = 583. Tỷ lệ bằng 31/583 ≈ 5,32%. Không ai có thêm việc làm trong ví dụ này.",
  ],
  "open-guided-calculation-a": [
    "The new exchange rate is 25.8 thousand VND/USD. Multiply the USD invoice by that rate: 76 × 25.8 = 1,960.8 thousand VND. Revenue less this component cost is 3,080 − 1,960.8 = 1,119.2.",
    "Tỷ giá mới là 25,8 nghìn đồng/USD. Quy đổi hóa đơn: 76 × 25,8 = 1.960,8 nghìn đồng. Doanh thu trừ chi phí linh kiện còn 3.080 − 1.960,8 = 1.119,2 nghìn đồng.",
  ],
  "open-guided-calculation-b": [
    "The current account is 255 − 223 − 58 + 34 = 8. Adding financial inflows gives 47, so reserve financing is −47 under the sign convention in the question.",
    "Cán cân vãng lai bằng 255 − 223 − 58 + 34 = 8. Cộng dòng vốn tài chính ròng vào 39 được 47. Theo quy ước dấu trong đề, tài trợ bằng dự trữ là −47.",
  ],
};
