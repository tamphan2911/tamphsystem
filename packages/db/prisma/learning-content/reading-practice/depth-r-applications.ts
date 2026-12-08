import { deepen as d, p, type ReadingExpansion } from "../reading-depth";

export const rApplicationsDepth = {
  "r-derivatives-futures": d(
    p(
      "A hedge combines an existing exposure with a position intended to offset a price move. Futures notional describes the scale of the exposure; the margin posted to maintain the contract is not the notional or the maximum loss.",
      "Phòng hộ kết hợp mức phơi nhiễm sẵn có với vị thế nhằm bù trừ một biến động giá. Giá trị danh nghĩa hợp đồng tương lai mô tả quy mô phơi nhiễm; ký quỹ duy trì hợp đồng không phải giá trị danh nghĩa hay mức lỗ tối đa.",
    ),
    p(
      "Identify which direction hurts the underlying position, then choose the offsetting direction in futures. Translate the futures price change into money using contract multiplier and count. Evaluate the change from both legs together.",
      "Xác định chiều biến động gây thiệt hại cho vị thế gốc rồi chọn chiều bù trừ trên hợp đồng tương lai. Đổi thay đổi giá hợp đồng thành tiền bằng hệ số nhân và số hợp đồng. Đánh giá thay đổi của cả hai vế.",
    ),
    p(
      "A producer expects to sell 200 units. It shorts four futures with multiplier 50 at 102 thousand VND per unit. Notional is 4 × 50 × 102 = 20,400 thousand VND. If futures fall to 94, the short gains 4 × 50 × (102 − 94) = 1,600 thousand. If cash price also falls by 8, lower sale proceeds offset the futures gain.",
      "Nhà sản xuất sẽ bán 200 đơn vị. Họ bán bốn hợp đồng tương lai có hệ số nhân 50 với giá 102 nghìn đồng mỗi đơn vị. Giá trị danh nghĩa là 4 × 50 × 102 = 20.400 nghìn đồng. Nếu giá hợp đồng giảm còn 94, vị thế bán lãi 4 × 50 × (102 − 94) = 1.600 nghìn. Nếu giá giao ngay cũng giảm 8, số thu bán hàng giảm đúng bằng khoản lãi hợp đồng.",
    ),
    p(
      "If the cash price falls 10 while futures fall only 8, the net effect is −2 per unit. This mismatch is an example of basis risk, even when units are fully matched.",
      "Nếu giá giao ngay giảm 10 nhưng giá hợp đồng chỉ giảm 8, tác động ròng là −2 mỗi đơn vị. Đây là ví dụ rủi ro cơ sở, ngay cả khi số lượng được khớp hoàn toàn.",
    ),
    p(
      "A buyer needs 120 units and buys three futures on 40 units each. Cash price rises by 6 thousand VND per unit and futures rise by 5. What is the remaining increase in cost?",
      "Người mua cần 120 đơn vị và mua ba hợp đồng, mỗi hợp đồng 40 đơn vị. Giá giao ngay tăng 6 nghìn đồng mỗi đơn vị, giá hợp đồng tăng 5. Chi phí ròng còn tăng bao nhiêu?",
    ),
    p(
      "The cash bill rises by 120 × 6 = 720 thousand VND. The long futures gain 3 × 40 × 5 = 600 thousand. Net cost rises by 120 thousand, or 1 thousand per unit, before fees.",
      "Chi phí mua tăng 120 × 6 = 720 nghìn đồng. Vị thế mua hợp đồng lãi 3 × 40 × 5 = 600 nghìn. Chi phí ròng tăng 120 nghìn, tức 1 nghìn mỗi đơn vị, trước phí.",
    ),
  ),
  "r-derivatives-payoff": d(
    p(
      "Payoff is the value delivered by an option at expiry. Profit also accounts for the premium paid to acquire it. An option may have a positive payoff yet lose money after the premium.",
      "Giá trị nhận khi đáo hạn là số tiền quyền chọn mang lại tại thời điểm đó. Lãi lỗ còn tính phí đã trả để mua quyền. Quyền chọn có thể tạo khoản nhận dương nhưng vẫn lỗ sau phí.",
    ),
    p(
      "For a long call, use the positive part of spot minus strike; for a long put, reverse the difference. In this example compare undiscounted cash amounts per unit, subtract the premium once, and multiply by contract size only at the end.",
      "Với vị thế mua quyền chọn mua, lấy phần dương của giá giao ngay trừ giá thực hiện; với quyền chọn bán, đảo hiệu số. Trong ví dụ này, so dòng tiền mỗi đơn vị chưa chiết khấu, trừ phí một lần rồi mới nhân quy mô hợp đồng.",
    ),
    p(
      "A put has strike 100 and premium 4 per unit. Subtract the spot from 100 and floor at zero to find payoff; then subtract 4 to find profit.\n\n| Expiry spot | Payoff | Profit |\n| ---: | ---: | ---: |\n| 103 | 0 | −4 |\n| 98 | 2 | −2 |\n| 90 | 10 | +6 |\n\nAt 98 the holder exercises but still loses money. To find break-even, set payoff equal to the premium: 100 − spot = 4. That gives spot 96, below the strike.",
      "Quyền chọn bán có giá thực hiện 100 và phí 4 mỗi đơn vị. Lấy 100 trừ giá giao ngay và đặt sàn 0 để tính khoản nhận; sau đó trừ 4 để tính lãi lỗ.\n\n| Giá đáo hạn | Khoản nhận | Lãi/lỗ |\n| ---: | ---: | ---: |\n| 103 | 0 | −4 |\n| 98 | 2 | −2 |\n| 90 | 10 | +6 |\n\nỞ mức 98, người mua thực hiện quyền nhưng vẫn lỗ. Muốn tìm điểm hòa vốn, cho khoản nhận bằng phí: 100 − giá giao ngay = 4. Suy ra giá hòa vốn là 96, dưới giá thực hiện.",
    ),
    p(
      "A larger premium lowers the put buyer's break-even spot. It does not alter the payoff curve defined by the strike; it moves the profit curve down.",
      "Phí cao hơn làm giá hòa vốn của người mua quyền chọn bán thấp hơn. Phí không đổi đường giá trị nhận theo giá thực hiện; nó dịch đường lãi lỗ xuống.",
    ),
    p(
      "A call with strike 70 costs 3 per unit. At expiry spot is 72. Find payoff, profit, and the break-even level, ignoring financing and fees.",
      "Quyền chọn mua có giá thực hiện 70 và phí 3 mỗi đơn vị. Khi đáo hạn giá giao ngay là 72. Tính khoản nhận, lãi lỗ và mức hòa vốn, bỏ qua chi phí tài trợ và phí khác.",
    ),
    p(
      "Payoff is max(72 − 70, 0) = 2. Profit is 2 − 3 = −1 although exercise has positive value. Break-even is 70 + 3 = 73.",
      "Khoản nhận là max(72 − 70, 0) = 2. Lãi lỗ là 2 − 3 = −1 dù thực hiện quyền có giá trị dương. Hòa vốn tại 70 + 3 = 73.",
    ),
  ),
  "r-derivatives-valuation": d(
    p(
      "An option sensitivity, or Greek, summarizes how the model price moves when an input changes near the current values. Delta is sensitivity to spot; gamma is sensitivity of delta to spot. These are local measures, not exact large-shock forecasts.",
      "Độ nhạy quyền chọn, còn gọi là Greek, tóm tắt giá theo mô hình đổi thế nào khi một đầu vào biến động nhỏ quanh mức hiện tại. Delta là độ nhạy theo giá giao ngay; gamma là độ nhạy của delta theo giá giao ngay. Đây là đại lượng cục bộ, không phải dự báo chính xác cho cú sốc lớn.",
    ),
    p(
      "Fix strike, time, volatility, rate, and other assumptions for a one-input comparison. Multiply delta by the signed spot move for a first-order approximation. Use a full model recalculation for larger moves or changing inputs.",
      "Giữ giá thực hiện, thời gian, độ biến động, lãi suất và giả định khác không đổi khi so một đầu vào. Nhân delta với thay đổi giá giao ngay có dấu để xấp xỉ bậc nhất. Tính lại đầy đủ nếu biến động lớn hoặc nhiều đầu vào đổi.",
    ),
    p(
      "Consider a European call priced at 5.00 per unit with model delta 0.55 and gamma 0.04 per unit of spot. For a +1 spot change, delta alone adds 0.55. A second-order correction adds 0.5 × 0.04 × 1² = 0.02, giving an approximate price of 5.57, holding other inputs fixed.",
      "Xét quyền chọn mua kiểu châu Âu giá 5,00 mỗi đơn vị, có delta 0,55 và gamma 0,04 trên mỗi đơn vị giá giao ngay. Nếu giá giao ngay tăng 1, riêng delta làm giá tăng 0,55. Hiệu chỉnh bậc hai cộng 0,5 × 0,04 × 1² = 0,02, cho giá xấp xỉ 5,57 khi giữ các đầu vào khác không đổi.",
    ),
    p(
      "If volatility changes at the same time, a delta approximation misses that effect. The direction and size of the pricing error are not determined by delta alone.",
      "Nếu độ biến động đồng thời thay đổi, xấp xỉ delta bỏ sót tác động đó. Riêng delta không xác định được chiều và độ lớn sai lệch định giá.",
    ),
    p(
      "A European put model returns price 4.00, delta −0.30, and gamma 0.02. For a spot fall of 2, compute the delta-only price and the price with a gamma correction.",
      "Mô hình quyền chọn bán châu Âu cho giá 4,00, delta −0,30 và gamma 0,02. Khi giá giao ngay giảm 2, tính giá xấp xỉ theo delta và giá có hiệu chỉnh gamma.",
    ),
    p(
      "Delta adds (−0.30) × (−2) = 0.60, giving 4.60. Gamma adds 0.5 × 0.02 × (−2)² = 0.04, giving 4.64. These are conditional approximations, not observed prices.",
      "Delta cộng (−0,30) × (−2) = 0,60, cho giá 4,60. Gamma cộng 0,5 × 0,02 × (−2)² = 0,04, cho giá 4,64. Đây là xấp xỉ theo giả định, không phải giá quan sát.",
    ),
  ),
  "r-derivatives-monte": d(
    p(
      "Monte Carlo pricing estimates a discounted expectation by simulating payoffs under a specified pricing distribution. The simulated fraction of positive payoffs is a different quantity from the estimated option value.",
      "Định giá Monte Carlo ước lượng kỳ vọng chiết khấu bằng cách mô phỏng khoản nhận theo phân phối định giá đã chọn. Tỷ lệ khoản nhận dương trong mô phỏng khác với giá quyền chọn ước lượng.",
    ),
    p(
      "Use risk-neutral dynamics for a pricing example and define the maturity and discount factor. Evaluate the payoff separately in each path before averaging. Save the seed and report simulation uncertainty when moving beyond a hand example.",
      "Trong ví dụ định giá, dùng động học trung lập rủi ro và xác định kỳ hạn, hệ số chiết khấu. Tính giá trị nhận riêng cho từng đường rồi mới lấy trung bình. Lưu hạt giống và báo cáo sai số mô phỏng khi vượt phạm vi tính tay.",
    ),
    p(
      "At strike 100, four equally weighted simulated terminal prices are 82, 99, 106, and 115. The call payoffs are 0, 0, 6, and 15. The mean is 21 / 4 = 5.25; multiplying by the illustrative discount factor 0.96 gives 5.04. Applying the payoff to the average spot instead would incorrectly give only 0.50 before discounting.",
      "Với giá thực hiện 100, bốn giá cuối kỳ mô phỏng có cùng trọng số là 82, 99, 106 và 115. Quyền chọn mua cho khoản nhận 0, 0, 6 và 15. Trung bình là 21 / 4 = 5,25; nhân hệ số chiết khấu minh họa 0,96 được 5,04. Nếu lấy giá trung bình rồi mới áp công thức khoản nhận, sai kết quả thành chỉ 0,50 trước chiết khấu.",
    ),
    p(
      "Adding more independent paths can reduce sampling error, but it cannot fix a poorly calibrated pricing model. A larger run is a precision improvement, not a model validation.",
      "Thêm đường mô phỏng độc lập có thể giảm sai số lấy mẫu nhưng không sửa được mô hình định giá kém hiệu chỉnh. Chạy nhiều hơn cải thiện độ chính xác mô phỏng, không xác nhận mô hình đúng.",
    ),
    p(
      "Use the same four terminal prices and discount factor for a put at strike 100. Compute the mean payoff and discounted estimate.",
      "Dùng bốn giá cuối kỳ và hệ số chiết khấu trên cho quyền chọn bán giá thực hiện 100. Tính khoản nhận trung bình và giá ước lượng sau chiết khấu.",
    ),
    p(
      "Payoffs are 18, 1, 0, and 0. Their average is 19 / 4 = 4.75, so 0.96 × 4.75 = 4.56. Four paths explain the operation but are too few to claim precise pricing.",
      "Các khoản nhận là 18, 1, 0 và 0. Trung bình 19 / 4 = 4,75, nên 0,96 × 4,75 = 4,56. Bốn đường minh họa phép tính nhưng quá ít để tuyên bố định giá chính xác.",
    ),
  ),
  "r-indicators-signals": d(
    p(
      "An indicator is a summary of observed data. A signal pairs it with a decision rule and timing. Chart evidence from a handful of successful examples does not establish that the rule will outperform after costs.",
      "Chỉ báo tóm tắt dữ liệu quan sát. Tín hiệu kết hợp chỉ báo với quy tắc ra quyết định và thời điểm áp dụng. Vài ví dụ thành công trên đồ thị không chứng minh quy tắc vượt chuẩn sau chi phí.",
    ),
    p(
      "Write a rule using only data available at the decision time. Specify when a hypothetical trade executes, which benchmark to compare against, and how transaction costs and periods with no signal are treated.",
      "Viết quy tắc chỉ dùng dữ liệu có sẵn khi quyết định. Nêu rõ thời điểm giao dịch giả định, chuẩn so sánh, cách tính phí giao dịch và cách xử lý các kỳ không có tín hiệu.",
    ),
    p(
      "A rule triggers when the last close is strictly above the mean of the last three closes, including that close. With closes 98, 101, and 104, the mean is 101, so the signal is on at the third close. If trading begins at the next open 105 and exits at 107, the gross return is (107 − 105) / 105 ≈ 1.90%, not (107 − 104) / 104.",
      "Quy tắc bật khi giá đóng cửa mới nhất lớn hơn trung bình ba phiên, kể cả phiên đó. Với 98, 101 và 104, trung bình là 101 nên tín hiệu bật tại giá đóng cửa thứ ba. Nếu mua ở giá mở cửa kế 105 và bán 107, lợi suất gộp là (107 − 105) / 105 ≈ 1,90%, không phải (107 − 104) / 104.",
    ),
    p(
      "If the next open gaps to 108 instead and the exit remains 107, the same signal loses about 0.93% before costs. Signal formation and execution are separate steps.",
      "Nếu giá mở cửa kế nhảy lên 108 nhưng giá thoát vẫn là 107, tín hiệu không đổi nhưng lỗ khoảng 0,93% trước chi phí. Tạo tín hiệu và khớp lệnh là hai bước riêng.",
    ),
    p(
      "Closes of 99, 105, and 102 produce what signal under the same strict rule? Would changing the rule to include equality be harmless?",
      "Các giá đóng cửa 99, 105 và 102 tạo tín hiệu nào theo cùng quy tắc nghiêm ngặt? Đổi quy tắc để tính cả khi bằng ngưỡng có vô hại không?",
    ),
    p(
      "Mean is 306 / 3 = 102, so the signal remains off under strict ‘above’. Including equality turns it on. Declare that boundary before evaluating results; otherwise it can become a hidden tuning choice.",
      "Trung bình là 306 / 3 = 102, nên với điều kiện “lớn hơn”, tín hiệu tắt. Tính cả bằng ngưỡng sẽ bật tín hiệu. Quy định trước điểm biên để tránh tinh chỉnh ngầm sau khi xem kết quả.",
    ),
  ),
  "r-indicators-average": d(
    p(
      "A simple moving average (SMA) spreads weight equally within its window. An exponential moving average (EMA) combines the latest value with its previous smoothed estimate. Both describe past observations and can lag a turning point.",
      "Trung bình trượt đơn (SMA) chia đều trọng số trong cửa sổ. Trung bình trượt hàm mũ (EMA) kết hợp giá trị mới nhất với ước lượng đã làm trơn kỳ trước. Cả hai mô tả dữ liệu quá khứ và có thể phản ứng chậm khi đảo chiều.",
    ),
    p(
      "For an SMA, define the window and minimum observations. For an EMA, define the initial value and smoothing weight α: the new average is α times the new observation plus (1 − α) times the previous average.",
      "Với SMA, quy định độ dài cửa sổ và số quan sát tối thiểu. Với EMA, quy định giá trị khởi tạo và trọng số α: mức mới bằng α nhân quan sát mới cộng (1 − α) nhân mức trước.",
    ),
    p(
      "For closes 100, 104, and 110, the three-period SMA at the last close is 314 / 3 ≈ 104.67. Starting an EMA at 100 with α = 0.5 gives 102 after the second close and 106 after the third. The EMA in this calculation reacts more to the latest rise.",
      "Với giá đóng cửa 100, 104 và 110, SMA ba kỳ tại điểm cuối là 314 / 3 ≈ 104,67. Khởi tạo EMA ở 100 với α = 0,5 cho 102 sau phiên hai và 106 sau phiên ba. EMA trong phép tính này phản ứng mạnh hơn với mức tăng mới nhất.",
    ),
    p(
      "Reducing α to 0.25 gives 101 after 104 and 103.25 after 110. Less weight on the newest observation smooths noise more but also dampens a genuine new move.",
      "Giảm α còn 0,25 cho 101 sau mức 104 và 103,25 sau 110. Giảm trọng số quan sát mới làm mượt nhiễu hơn nhưng cũng làm yếu phản ứng với biến động thực.",
    ),
    p(
      "The next close is 98. Update the three-period SMA and the original EMA with α = 0.5.",
      "Giá đóng cửa tiếp theo là 98. Cập nhật SMA ba kỳ và EMA ban đầu với α = 0,5.",
    ),
    p(
      "The SMA drops 100 and uses (104 + 110 + 98) / 3 = 104. The EMA updates from 106 to 0.5 × 98 + 0.5 × 106 = 102. They differ because their weight and memory rules differ.",
      "SMA bỏ 100 và dùng (104 + 110 + 98) / 3 = 104. EMA đổi từ 106 thành 0,5 × 98 + 0,5 × 106 = 102. Hai kết quả khác nhau vì quy tắc trọng số và ghi nhớ khác nhau.",
    ),
  ),
  "r-indicators-oscillators": d(
    p(
      "The Relative Strength Index (RSI) measures the balance of smoothed gains and losses on a 0–100 scale. Moving Average Convergence Divergence (MACD) compares two exponential averages of the same price in its price units. Their numerical scales are not interchangeable.",
      "Chỉ số sức mạnh tương đối (RSI) đo tương quan giữa mức tăng và giảm đã làm trơn trên thang 0–100. Đường hội tụ phân kỳ trung bình trượt (MACD) so hai EMA của cùng chuỗi giá theo đơn vị giá. Không thể dùng hai thang số thay thế nhau.",
    ),
    p(
      "For the first RSI window, express each loss as a positive magnitude and include zero on days without a loss. Compute RS = average gain / average loss and RSI = 100 − 100 / (1 + RS). Document later smoothing and zero-loss treatment.",
      "Ở cửa sổ RSI đầu tiên, biểu diễn mức giảm bằng độ lớn dương và dùng 0 cho ngày không giảm. Tính RS = tăng trung bình / giảm trung bình và RSI = 100 − 100 / (1 + RS). Ghi quy tắc làm trơn kỳ sau và cách xử lý khi giảm trung bình bằng 0.",
    ),
    p(
      "For a short teaching window, three moves are +3, −1, +3. Average gain is (3 + 0 + 3) / 3 = 2; average loss is (0 + 1 + 0) / 3 = 1/3. RS = 6, so RSI ≈ 85.71. Separately, fast and slow EMA values of 103 and 101 give a MACD line value of 2 price units, not 2 on the RSI scale.",
      "Trong cửa sổ minh họa ngắn, ba biến động là +3, −1, +3. Tăng trung bình là (3 + 0 + 3) / 3 = 2; giảm trung bình là (0 + 1 + 0) / 3 = 1/3. RS = 6, nên RSI ≈ 85,71. Riêng EMA nhanh 103 và chậm 101 cho đường MACD bằng 2 đơn vị giá, không phải điểm 2 trên thang RSI.",
    ),
    p(
      "Two implementations can disagree near the beginning if they use different seeds or warm-up lengths. A high RSI itself does not tell you whether the trend will continue or reverse.",
      "Hai cách triển khai có thể khác nhau đầu chuỗi nếu khởi tạo khác hoặc số điểm khởi động khác. Chỉ số RSI cao không tự cho biết xu hướng sẽ tiếp tục hay đảo chiều.",
    ),
    p(
      "For initial moves of +2, −2, and 0, calculate the initial RSI with the averaging rule above. Why does the zero day still belong in the averaging window?",
      "Với các thay đổi ban đầu +2, −2 và 0, tính RSI khởi tạo theo quy tắc trên. Vì sao ngày không đổi vẫn thuộc cửa sổ?",
    ),
    p(
      "Both averages equal 2 / 3, so RS = 1 and RSI = 50. The window is made of three consecutive changes; zero movement is observed information, not a missing record.",
      "Hai trung bình đều bằng 2 / 3, nên RS = 1 và RSI = 50. Cửa sổ gồm ba thay đổi liên tiếp; biến động bằng 0 là thông tin quan sát được, không phải dữ liệu thiếu.",
    ),
  ),
  "r-indicators-bands": d(
    p(
      "Bollinger Bands show a moving center and a range that widens as recent dispersion rises. A price outside the range may motivate a hypothesis, but the bands are not a forecast interval with guaranteed coverage.",
      "Dải Bollinger biểu diễn đường trung tâm di động và khoảng mở rộng khi độ phân tán gần đây tăng. Giá ngoài dải có thể gợi ý giả thuyết, nhưng dải không phải khoảng dự báo có mức bao phủ bảo đảm.",
    ),
    p(
      "Choose trailing window length, standard deviation convention, and multiplier before testing. For a test against bands available before a new close, calculate them from preceding closes only and compare the new observation afterward.",
      "Chọn độ dài cửa sổ, quy ước độ lệch chuẩn và hệ số nhân trước khi kiểm tra. Nếu so giá đóng cửa mới với dải có sẵn trước phiên, chỉ tính dải từ các giá đã biết rồi mới đối chiếu quan sát mới.",
    ),
    p(
      "Three previous closes are 98, 100, and 102. Mean is 100; sample variance is (4 + 0 + 4) / (3 − 1) = 4, so standard deviation is 2. At two standard deviations the bands are 96 and 104. A new close of 105 exceeds the previous upper band by 1 unit.",
      "Ba giá đóng cửa trước là 98, 100 và 102. Trung bình bằng 100; phương sai mẫu là (4 + 0 + 4) / (3 − 1) = 4, nên độ lệch chuẩn bằng 2. Với hệ số hai, dải là 96 và 104. Giá mới 105 cao hơn dải trên trước đó 1 đơn vị.",
    ),
    p(
      "If the latest close is included before classifying the breach, both center and width can move. That is a different signal definition. Choose the convention and compare it against new periods without retuning.",
      "Nếu đưa giá mới vào trước khi phân loại vượt dải, cả tâm và độ rộng đều có thể dịch chuyển. Đó là định nghĩa tín hiệu khác. Chọn quy ước trước và đánh giá kỳ mới mà không tinh chỉnh lại.",
    ),
    p(
      "Compare a new close of 97 to the original window under multipliers 2 and 1.5. Use a strict inequality to define a breach.",
      "So giá mới 97 với cửa sổ gốc dưới hệ số 2 và 1,5. Dùng bất đẳng thức nghiêm ngặt để định nghĩa vượt dải.",
    ),
    p(
      "With multiplier 2 the lower band is 96, so 97 is inside. With 1.5 the lower band is 100 − 1.5 × 2 = 97, exactly on the boundary and still not a strict breach. Report the comparison rule with the multiplier.",
      "Với hệ số 2, dải dưới là 96 nên 97 nằm trong. Với 1,5, dải dưới là 100 − 1,5 × 2 = 97: đúng biên, vẫn không vượt theo điều kiện nghiêm ngặt. Báo cáo quy tắc so sánh cùng hệ số.",
    ),
  ),
  "r-ml-targets": d(
    p(
      "A target is the quantity the learner should predict. Define its horizon, units, and observation time before creating predictors. The distinction between outcome time and decision time prevents future data from appearing in training inputs.",
      "Biến mục tiêu là đại lượng mô hình cần dự báo. Xác định kỳ hạn, đơn vị và thời điểm quan sát trước khi tạo biến giải thích. Phân biệt thời điểm kết quả với thời điểm ra quyết định để tránh dùng dữ liệu tương lai làm đầu vào.",
    ),
    p(
      "For a one-day close-to-close return, make one row per prediction date t. Compute the target from the close at t + 1 and the close at t. Only predictors available when making the decision at t can enter that row.",
      "Với lợi suất từ giá đóng cửa đến giá đóng cửa phiên sau, tạo một dòng cho mỗi ngày dự báo t. Tính mục tiêu từ giá phiên t + 1 và t. Chỉ đưa vào dòng đó các biến đã biết khi quyết định ở t.",
    ),
    p(
      "Closes over three dates are 50, 52, and 51. Row 1 target is 52 / 50 − 1 = 4%; row 2 target is 51 / 52 − 1 ≈ −1.92%. Row 3 has no target until the next close arrives. It can be eligible for live prediction but not as a labeled historical training example yet.",
      "Giá đóng cửa ba ngày lần lượt là 50, 52 và 51. Mục tiêu dòng 1 là 52 / 50 − 1 = 4%; dòng 2 là 51 / 52 − 1 ≈ −1,92%. Dòng 3 chưa có nhãn cho đến giá đóng cửa kế tiếp. Dòng này có thể dùng dự báo trực tiếp nhưng chưa thể làm mẫu huấn luyện đã có nhãn.",
    ),
    p(
      "If predicting a trade at the next open rather than a close-to-close return, define the target to match that trade. The apparent accuracy of one horizon does not validate it for the other.",
      "Nếu dự báo giao dịch tại giá mở cửa tiếp theo thay vì lợi suất đóng cửa tới đóng cửa, hãy định nghĩa mục tiêu khớp với giao dịch. Độ chính xác trên một kỳ hạn không xác thực kỳ hạn khác.",
    ),
    p(
      "Can you use next-day realized volume to predict next-day return with a decision at today's close? Suggest an available alternative.",
      "Có thể dùng khối lượng thực hiện ngày mai để dự báo lợi suất ngày mai khi quyết định vào giá đóng cửa hôm nay không? Gợi ý một đầu vào đã có sẵn.",
    ),
    p(
      "No. Tomorrow's realized volume arrives after the decision. Use today's finalized volume if already published, or a trailing average ending at the latest confirmed session. Record when the value becomes available.",
      "Không. Khối lượng ngày mai chỉ có sau khi quyết định. Dùng khối lượng hôm nay nếu đã công bố, hoặc trung bình trượt đến phiên được xác nhận gần nhất. Ghi thời điểm biến sẵn có.",
    ),
  ),
  "r-ml-predictors": d(
    p(
      "Extra predictors add information only if they are available on time and improve generalization. A baseline is a simple forecast evaluated on the same rows and metric as the fitted model.",
      "Biến giải thích bổ sung chỉ có ích nếu có đúng thời điểm và giúp mô hình tổng quát tốt hơn. Mô hình chuẩn là dự báo đơn giản được đánh giá trên cùng dòng và cùng thước đo với mô hình cần so.",
    ),
    p(
      "Pick the baseline before looking at the held-out results. Compare prediction errors on the same dates. For mean absolute error (MAE), take absolute errors before averaging so over- and underestimates cannot cancel.",
      "Chọn dự báo chuẩn trước khi xem kết quả giữ lại. So sai số trên cùng ngày. Với sai số tuyệt đối trung bình (MAE), lấy trị tuyệt đối trước khi tính trung bình để dự báo cao và thấp không triệt tiêu.",
    ),
    p(
      "Actual returns on three held-out dates are 1%, −2%, and 3%. A zero baseline has absolute errors 1, 2, and 3 points, MAE 2. A model predicts 0%, −1%, and 5%, giving absolute errors 1, 1, and 2, MAE 4 / 3 ≈ 1.33 points. The reduction is about 0.67 points on these dates only.",
      "Lợi suất thực trên ba ngày giữ lại là 1%, −2% và 3%. Dự báo chuẩn bằng 0 có sai số tuyệt đối 1, 2 và 3 điểm, MAE bằng 2. Mô hình dự báo 0%, −1% và 5%, cho sai số 1, 1 và 2; MAE 4 / 3 ≈ 1,33 điểm. Mức giảm khoảng 0,67 điểm chỉ áp dụng cho các ngày này.",
    ),
    p(
      "If adding a predictor excludes dates with difficult market moves, an improved MAE may reflect the easier sample. Report coverage and compare both forecasts on the common dates.",
      "Nếu biến mới làm mất các ngày thị trường khó dự báo, MAE tốt hơn có thể do mẫu dễ hơn. Báo cáo độ bao phủ và so các dự báo trên những ngày chung.",
    ),
    p(
      "For actual returns of −1% and 2%, compare a zero baseline with model forecasts of −2% and 0%. Which has lower MAE?",
      "Với lợi suất thực −1% và 2%, so dự báo chuẩn bằng 0 với mô hình dự báo −2% và 0%. Cách nào có MAE thấp hơn?",
    ),
    p(
      "Baseline errors are 1 and 2 points, averaging 1.5. Model errors are also 1 and 2 points, averaging 1.5. The added complexity does not improve this metric on these two dates.",
      "Sai số chuẩn là 1 và 2 điểm, trung bình 1,5. Sai số mô hình cũng là 1 và 2 điểm, trung bình 1,5. Độ phức tạp tăng không cải thiện thước đo trên hai ngày này.",
    ),
  ),
  "r-ml-validation": d(
    p(
      "Time-based validation estimates performance on data that arrive after training. Drift can change inputs, outcomes, or the relation between them. A change in error is a reason to investigate, not automatic proof that one specific kind of drift occurred.",
      "Đánh giá theo thời gian ước lượng hiệu năng trên dữ liệu đến sau giai đoạn huấn luyện. Sự dịch chuyển có thể xảy ra ở đầu vào, kết quả hoặc quan hệ giữa hai bên. Sai số thay đổi là lý do điều tra, chưa tự chứng minh một dạng dịch chuyển cụ thể.",
    ),
    p(
      "Keep training, tuning, and final holdout in chronological order. Fit scaling and imputation on training only. When labels span multiple periods, leave a gap or filter labels overlapping the next evaluation segment.",
      "Giữ tập huấn luyện, tinh chỉnh và kiểm tra cuối theo đúng thứ tự thời gian. Chỉ ước lượng chuẩn hóa và điền khuyết trên tập huấn luyện. Nếu nhãn kéo dài nhiều kỳ, chừa khoảng cách hoặc bỏ nhãn chồng lấn đoạn đánh giá tiếp theo.",
    ),
    p(
      "Train on January–June, tune on July, and test on August. If the model's MAE rises from 1.0 points in July to 1.8 in August while its baseline rises from 1.3 to 2.2, both forecasts struggled more. The model still leads the baseline in August by 0.4 points. Inspect August conditions before deciding whether to retrain.",
      "Huấn luyện tháng 1–6, tinh chỉnh tháng 7 và kiểm tra tháng 8. Nếu MAE mô hình tăng từ 1,0 điểm tháng 7 lên 1,8 tháng 8, còn chuẩn tăng từ 1,3 lên 2,2, cả hai dự báo đều khó hơn. Mô hình vẫn hơn chuẩn 0,4 điểm ở tháng 8. Kiểm tra điều kiện tháng 8 trước khi quyết định huấn luyện lại.",
    ),
    p(
      "If you retune repeatedly against August results, August has become a tuning set. A subsequent genuinely unused period is needed for a new final evaluation.",
      "Nếu tinh chỉnh nhiều lần theo kết quả tháng 8, tháng 8 đã thành tập tinh chỉnh. Cần một kỳ sau chưa từng dùng để đánh giá cuối mới.",
    ),
    p(
      "The target is the return over the next five trading sessions. Why can the last few training rows near the first validation date be unsuitable even if their feature dates are earlier?",
      "Biến mục tiêu là lợi suất năm phiên tiếp theo. Vì sao vài dòng huấn luyện cuối gần ngày đầu tập đánh giá có thể không phù hợp dù ngày của biến đầu vào sớm hơn?",
    ),
    p(
      "Their labels may depend on prices in the validation period that were not available when the model was fitted. Drop or gap any rows whose label horizon crosses the cutoff. Check the end date of each label, not only its feature date.",
      "Nhãn của chúng có thể phụ thuộc giá trong kỳ đánh giá, chưa có khi ước lượng mô hình. Bỏ hoặc chừa khoảng đối với các dòng có kỳ nhãn vượt mốc. Kiểm tra ngày kết thúc nhãn, không chỉ ngày biến đầu vào.",
    ),
  ),
} satisfies Record<string, ReadingExpansion>;
