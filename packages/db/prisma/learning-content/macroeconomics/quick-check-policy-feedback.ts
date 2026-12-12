import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";

export const macroPolicyFeedback: Readonly<Record<string, Bilingual>> = {
  "expenditure-consumption": [
    "For each extra unit of disposable income, households consume 0.75 and save the rest. MPS = 1 − 0.75 = 0.25.",
    "Với mỗi đơn vị thu nhập khả dụng tăng thêm, hộ chi 0,75 và để dành phần còn lại. MPS bằng 1 − 0,75 = 0,25.",
  ],
  "expenditure-inventories": [
    "Output exceeds planned purchases by 25, so those goods go into inventories unexpectedly. A future production response is separate from this immediate inventory change.",
    "Sản xuất nhiều hơn mức dự kiến mua 25 đơn vị nên hàng chưa bán làm tồn kho tăng ngoài kế hoạch. Doanh nghiệp có thể điều chỉnh sản lượng sau đó.",
  ],
  "expenditure-multiplier": [
    "The simple fixed-price model retains 0.75 of each new round of income in spending. Its full multiplier is 1/(1 − 0.75) = 4, not the first-round propensity 0.75.",
    "Trong mô hình giá cố định, mỗi vòng thu nhập tăng thêm kéo theo chi tiêu bằng 0,75 lần vòng trước. Số nhân của tất cả các vòng là 1/(1 − 0,75) = 4.",
  ],
  "expenditure-thrift": [
    "In this closed economy without government, equilibrium saving equals investment. If planned investment is fixed, a stronger wish to save lowers equilibrium income rather than raising aggregate saving.",
    "Trong nền kinh tế đóng không có chính phủ, tiết kiệm cân bằng bằng đầu tư. Nếu đầu tư dự kiến giữ nguyên, ý định tiết kiệm nhiều hơn làm thu nhập cân bằng giảm chứ không làm tổng tiết kiệm tăng.",
  ],
  "expenditure-inventory-forecast": [
    "At output 360, planned spending is 75 + 0.75 × 360 = 345. The first surprise is a stock increase of 15. The 60 is the distance to the new equilibrium, not the first stock change.",
    "Khi sản xuất 360, chi tiêu dự kiến bằng 75 + 0,75 × 360 = 345. Tồn kho tăng ngoài kế hoạch 15. Số 60 là khoảng cách tới sản lượng cân bằng, không phải phần tồn kho tăng ban đầu.",
  ],
  "expenditure-study-studios-v1-macro-inventory-reading": [
    "Production minus sales is 102 − 94 = 8. The firm already planned to add three, so only five units of accumulation are unexpected.",
    "Sản xuất trừ bán ra là 102 − 94 = 8. Doanh nghiệp đã dự kiến nhập kho ba đơn vị, nên chỉ năm đơn vị tăng ngoài kế hoạch.",
  ],
  "expenditure-study-studios-v1-macro-inventory-lab": [
    "With 106 sold, inventories change by 102 − 106 = −4, seven below the planned +3. The other case's surprise is +5, so −7 is the lower result.",
    "Bán 106 làm tồn kho đổi 102 − 106 = −4, thấp hơn kế hoạch tăng 3 đúng bảy đơn vị. Mức lệch ở trường hợp kia là +5, nên −7 là kết quả thấp hơn.",
  ],
  "expenditure-study-studios-v1-macro-inventory-practice": [
    "Production exceeds sales by four and four were meant to go into stock. The inventory grows by four, but the surprise relative to the plan is zero.",
    "Sản xuất nhiều hơn mức bán bốn đơn vị và kế hoạch cũng để lại bốn đơn vị trong kho. Tồn kho tăng bốn, nhưng không có phần tăng ngoài kế hoạch.",
  ],
  "expenditure-lab-keynesian-cross": [
    "The slope is 0.75, so the multiplier is four. The initial 20 increases equilibrium output by 80 after all rounds; 15 is only the next induced round.",
    "Độ dốc 0,75 cho số nhân bằng 4. Khoản chi ban đầu 20 làm sản lượng cân bằng tăng 80 sau mọi vòng; 15 chỉ là chi tiêu tăng ở vòng kế tiếp.",
  ],
  "expenditure-study-studios-v1-macro-leakage-reading": [
    "The relevant slope is 0.70 − 0.10 = 0.60 after imports. The output response is 40/(1 − 0.60) = 100.",
    "Sau khi trừ phần dành cho nhập khẩu, độ dốc còn 0,70 − 0,10 = 0,60. Sản lượng tăng 40/(1 − 0,60) = 100.",
  ],
  "expenditure-study-studios-v1-macro-leakage-lab": [
    "Greater import leakage lowers the domestic spending slope from 0.60 to 0.40. The same shock of 40 then raises output by about 66.67, less than 100.",
    "Phần chi cho nhập khẩu lớn hơn làm độ dốc chi tiêu nội địa giảm từ 0,60 xuống 0,40. Cùng cú sốc 40, sản lượng chỉ tăng khoảng 66,67 thay vì 100.",
  ],
  "expenditure-study-studios-v1-macro-leakage-practice": [
    "Even with a higher underlying spending propensity, 0.80 − 0.20 still gives a net slope of 0.60. A first-round increase of 24 therefore raises equilibrium output by 60.",
    "Xu hướng chi tiêu ban đầu cao hơn, nhưng trừ nhập khẩu vẫn cho độ dốc 0,80 − 0,20 = 0,60. Khoản chi tăng 24 ở vòng đầu làm sản lượng cân bằng tăng 60.",
  ],
  "expenditure-quarterly-policy-case-v1": [
    "At Y = 280, planned spending is 120 + 0.60 × 280 = 288. The eight units bought beyond current production come from inventory, so stock falls by eight relative to plan.",
    "Khi Y = 280, chi tiêu dự kiến là 120 + 0,60 × 280 = 288. Tám đơn vị mua vượt sản lượng kỳ này phải lấy từ kho, nên tồn kho giảm tám so với kế hoạch.",
  ],
  "expenditure-compare-mpc": [
    "At MPC 0.8, more of each new unit of income is spent. With the same initial shock, the multiplier is five rather than 2.5 at MPC 0.6, so the total output change is larger.",
    "Khi MPC là 0,8, mỗi đơn vị thu nhập tăng thêm tạo nhiều chi tiêu hơn. Cùng cú sốc ban đầu, số nhân bằng 5 thay vì 2,5 ở MPC 0,6 nên sản lượng thay đổi nhiều hơn.",
  ],
  "fiscal-instruments": [
    "A government purchase directly buys newly produced output, so it enters planned spending in the first round. Transfers and tax refunds first change disposable income; households may spend only part.",
    "Chính phủ mua hàng mới sản xuất nên khoản mua đi thẳng vào chi tiêu dự kiến. Trợ cấp và hoàn thuế trước hết làm đổi thu nhập khả dụng; hộ có thể chỉ chi một phần.",
  ],
  "fiscal-stabilizers": [
    "A downturn can shrink the tax base and make more households qualify for existing benefits. Revenue drops and transfers rise under unchanged rules, so the budget balance can worsen without new legislation.",
    "Suy thoái có thể làm cơ sở tính thuế thu hẹp và khiến thêm hộ đủ điều kiện nhận trợ cấp. Luật không đổi nhưng thu giảm, chi chuyển giao tăng, làm cán cân ngân sách xấu đi.",
  ],
  "fiscal-leakages": [
    "The multiplier uses the net spending slope already given as 0.5. Divide one by 1 − 0.5 to get two; do not subtract tax and imports again.",
    "Độ dốc chi tiêu ròng đã cho là 0,5. Lấy 1 chia cho 1 − 0,5 được số nhân 2; không trừ thuế và nhập khẩu lần nữa.",
  ],
  "fiscal-target": [
    "Use ΔY = −1.6 × ΔT. Setting ΔY to +60 gives ΔT = −37.5, a tax cut. A positive tax change would reduce output in this model.",
    "Dùng ΔY = −1,6 × ΔT. Muốn ΔY bằng +60 thì ΔT = −37,5, tức giảm thuế. Tăng thuế sẽ làm sản lượng giảm trong mô hình này.",
  ],
  "fiscal-budget-brief": [
    "The budget moves from +10 to −12, a deterioration of 22. Lower revenue accounts for 15 and higher transfers for seven.",
    "Cán cân từ thặng dư 10 chuyển sang thâm hụt 12, tức xấu đi 22. Thu giảm 15 và chuyển giao tăng 7.",
  ],
  "fiscal-study-studios-v1-macro-primary-reading": [
    "Revenue minus noninterest spending gives a primary surplus of seven. Subtract net interest of 11 to get an overall deficit of four.",
    "Lấy thu trừ chi ngoài lãi được thặng dư sơ cấp 7. Trừ tiếp chi lãi ròng 11, cán cân chung thâm hụt 4.",
  ],
  "fiscal-study-studios-v1-macro-primary-lab": [
    "The primary surplus stays at seven. Lower net interest changes the overall balance from −4 to +2, without changing revenue or noninterest spending.",
    "Thặng dư sơ cấp vẫn là 7. Chi lãi ròng giảm làm cán cân chung từ −4 lên +2 dù thu và chi ngoài lãi không đổi.",
  ],
  "fiscal-study-studios-v1-macro-primary-practice": [
    "The primary balance is 140 − 147 = −7. Net interest of nine increases the overall deficit to 16, so the signed balance is −16.",
    "Cán cân sơ cấp là 140 − 147 = −7. Chi lãi ròng 9 làm thâm hụt chung thành 16; viết theo dấu là −16.",
  ],
  "fiscal-lab-fiscal-cross": [
    "At Y = 400, the equilibrium condition is 400 = 50 + G + 0.65 × 400. The spending required is 90; that is the new level, not an increase of 90.",
    "Tại Y = 400, điều kiện cân bằng là 400 = 50 + G + 0,65 × 400. G cần bằng 90; đây là mức chi mới, không phải tăng thêm 90.",
  ],
  "fiscal-study-studios-v1-macro-stabilizer-reading": [
    "After-tax income falls from 100 × 0.80 = 80 to 80 × 0.80 = 64. The change is −16 because tax falls as income falls.",
    "Thu nhập sau thuế từ 100 × 0,80 = 80 xuống 80 × 0,80 = 64. Mức giảm là 16 vì thu nhập giảm kéo theo số thuế phải nộp giảm.",
  ],
  "fiscal-study-studios-v1-macro-stabilizer-lab": [
    "Without tax, disposable income falls by the full 20. With the proportional tax it falls by 16, so the no-tax case gives the lower signed change, −20 versus −16.",
    "Không có thuế, thu nhập khả dụng giảm đủ 20. Có thuế tỷ lệ, thu nhập khả dụng chỉ giảm 16. Thay đổi có dấu của trường hợp không thuế thấp hơn: −20 so với −16.",
  ],
  "fiscal-study-studios-v1-macro-stabilizer-practice": [
    "Gross income rises by 15. Households retain 80% of each added unit at the same tax rate, so disposable income rises by 12.",
    "Thu nhập trước thuế tăng 15. Thuế suất giữ nguyên nên hộ giữ lại 80% phần tăng, làm thu nhập khả dụng tăng 12.",
  ],
  "fiscal-quarterly-policy-case-v1": [
    "Receipts fell because the taxable base shrank under the same tax schedule. That is an automatic response to weaker activity, not a change in tax rates.",
    "Thu thuế giảm vì cơ sở chịu thuế thu hẹp, còn biểu thuế giữ nguyên. Đây là phản ứng tự động khi kinh tế yếu đi, không phải thay đổi thuế suất.",
  ],
  "fiscal-stabilization-memo": [
    "The bottleneck lowers the purchase multiplier from two to 1.5. Extra purchases of 40 give 1.5 × 40 = 60, short of the required 80.",
    "Tắc nghẽn làm số nhân chi mua giảm từ 2 xuống 1,5. Tăng chi 40 làm sản lượng tăng 1,5 × 40 = 60, chưa đủ bù mức thiếu hụt 80.",
  ],
  "money-definitions": [
    "A commercial bank's balance at the central bank is a reserve and part of the monetary base. Payments over a week are a flow, and share capital is an ownership claim.",
    "Số dư của ngân hàng thương mại tại ngân hàng trung ương là dự trữ, thuộc tiền cơ sở. Giá trị thanh toán trong một tuần là một dòng; vốn cổ phần là quyền sở hữu.",
  ],
  "money-banks": [
    "Booking the loan increases the bank's loan asset and its deposit liability by the same amount. A later payment to a different bank can move reserves, but the initial entry does not.",
    "Khi hạch toán khoản vay, tài sản cho vay và nợ tiền gửi của ngân hàng tăng cùng một số tiền. Dự trữ có thể chuyển khi khách thanh toán sang ngân hàng khác, không phải ngay ở bút toán đầu.",
  ],
  "money-multiplier": [
    "For the stated ratios, M/B = (1 + c)/(c + r) = 1.2/0.3 = 4. The value 10 would use 1/r and ignore the public's currency holdings.",
    "Với các tỷ lệ đã cho, M/B = (1 + c)/(c + r) = 1,2/0,3 = 4. Số 10 là 1/r, bỏ qua tiền mặt công chúng nắm giữ.",
  ],
  "money-transmission": [
    "At fixed output, the money-demand curve is unchanged. More real money supply moves equilibrium to a lower interest rate in this diagram; the diagram is not a rule for every central bank.",
    "Giữ sản lượng cố định thì đường cầu tiền không đổi. Cung tiền thực tăng đưa lãi suất cân bằng xuống thấp hơn trong đồ thị này; đó không phải quy tắc áp dụng cho mọi ngân hàng trung ương.",
  ],
  "money-bank-ledger": [
    "After settlement the supplier holds the additional deposit at Bank B. Bank A loses the borrower's deposit and sends reserves; the system deposit is relocated, not destroyed.",
    "Sau thanh toán, nhà cung cấp giữ khoản tiền gửi tăng thêm tại ngân hàng B. Ngân hàng A trừ tiền gửi của người vay và chuyển dự trữ. Khoản tiền gửi chỉ chuyển nơi ghi nhận, không mất khỏi hệ thống.",
  ],
  "money-study-studios-v1-macro-real-rate-reading": [
    "Divide the nominal repayment factor by expected price growth: 1.08/1.04 − 1 ≈ 3.8462%. Past inflation is not the price change expected during this loan.",
    "Lấy hệ số hoàn trả danh nghĩa chia cho hệ số giá dự kiến: 1,08/1,04 − 1 ≈ 3,8462%. Lạm phát quá khứ không phải mức tăng giá dự kiến trong kỳ vay.",
  ],
  "money-study-studios-v1-macro-real-rate-lab": [
    "The nominal rate remains 8%, while expected inflation rises from 4% to 10%. Dividing by the larger price factor lowers the real rate from about 3.85% to −1.82%.",
    "Lãi suất danh nghĩa vẫn 8%, còn lạm phát kỳ vọng tăng từ 4% lên 10%. Chia cho hệ số giá lớn hơn làm lãi suất thực giảm từ khoảng 3,85% xuống −1,82%.",
  ],
  "money-study-studios-v1-macro-real-rate-practice": [
    "Expected deflation gives a price factor of 0.98. The exact real rate is 1.05/0.98 − 1 ≈ 7.1429%, larger than the nominal rate because purchasing power is expected to rise.",
    "Giảm phát dự kiến cho hệ số giá 0,98. Lãi suất thực chính xác là 1,05/0,98 − 1 ≈ 7,1429%, cao hơn lãi suất danh nghĩa vì sức mua dự kiến tăng.",
  ],
  "money-lab-money-market": [
    "On the demand curve i = 10 − 0.05 × balances. At equilibrium balances equal the real supply of 140, giving i = 3%.",
    "Trên đường cầu, i = 10 − 0,05 × số dư thực. Tại cân bằng, số dư bằng cung 140 nên i = 3%.",
  ],
  "money-study-studios-v1-macro-reserves-reading": [
    "Required reserves are 10% of 1,200, or 120. The actual balance is 165, so excess reserves are 45.",
    "Dự trữ bắt buộc bằng 10% của 1.200, tức 120. Ngân hàng đang giữ 165 nên dự trữ vượt mức là 45.",
  ],
  "money-study-studios-v1-macro-reserves-lab": [
    "At a 15% requirement, required reserves become 180. Actual reserves stay at 165, so the excess falls from +45 to −15. The latter is a shortfall, not negative holdings.",
    "Khi tỷ lệ bắt buộc là 15%, mức phải giữ là 180. Dự trữ thực tế vẫn 165, nên phần vượt mức từ +45 thành −15. Dấu âm nghĩa là thiếu 15 so với yêu cầu, không phải số dư dự trữ âm.",
  ],
  "money-study-studios-v1-macro-reserves-practice": [
    "Ten percent of deposits of 3,000 is 300. Excess reserves are 330 − 300 = 30. The rate applies to deposits, not actual reserves.",
    "Mười phần trăm của tiền gửi 3.000 là 300. Dự trữ vượt mức bằng 330 − 300 = 30. Tỷ lệ áp lên tiền gửi, không áp lên số dự trữ đang có.",
  ],
  "money-quarterly-policy-case-v1": [
    "Bank A sends 20 of its 30 reserves, leaving 10. The new loan created a deposit of 20; settlement moves that deposit to Bank B, so system deposits remain 20 above their initial level.",
    "Ngân hàng A chuyển 20 trong 30 dự trữ nên còn 10. Khoản vay đã tạo thêm tiền gửi 20; thanh toán chuyển khoản tiền gửi đó sang ngân hàng B. Tổng tiền gửi toàn hệ thống vẫn cao hơn ban đầu 20.",
  ],
  "money-policy-rates-case": [
    "The first month's observations show that different borrowers received different changes in financing costs. They do not show universal one-for-one pass-through or rule out later effects.",
    "Số liệu tháng đầu cho thấy chi phí vay thay đổi khác nhau giữa các doanh nghiệp. Chưa thể kết luận mọi lãi suất giảm như nhau, cũng không thể loại trừ tác động ở các tháng sau.",
  ],
};
