import { deepen, p, type ReadingExpansion } from "../reading-depth";

type Pair = ReturnType<typeof p>;

function calculationPair(
  context: Pair,
  steps: Pair,
  worked: Pair,
  comparison: Pair,
  practice: Pair,
  solution: Pair,
  traceContext: Pair,
  traceSteps: Pair,
  traceCheck: Pair,
  tracePractice: Pair,
  traceSolution: Pair,
) {
  return {
    calculation: deepen(context, steps, worked, comparison, practice, solution),
    trace: deepen(
      traceContext,
      traceSteps,
      worked,
      traceCheck,
      tracePractice,
      traceSolution,
    ),
  };
}

export const rCalculationDepth = {
  "r-basics": calculationPair(
    p(
      "A balance reconciles cash movements on one account. Separate the interest earned on the principal from the fee charged at the end; both affect the final balance but have different causes.",
      "Số dư giúp đối soát dòng tiền của một tài khoản. Tách tiền lãi tính trên gốc khỏi phí thu cuối kỳ; hai khoản đều đổi số dư cuối nhưng có nguyên nhân khác nhau.",
    ),
    p(
      "Convert the quoted percent to a decimal. Calculate interest on the opening balance, add it to get gross balance, then deduct the fixed fee in the same currency units.",
      "Đổi phần trăm niêm yết thành số thập phân. Tính lãi trên số dư đầu kỳ, cộng lãi để có số dư trước phí, rồi trừ phí cố định cùng đơn vị tiền.",
    ),
    p(
      "**Reconcile 104:** Interest is 100 × 0.06 = 6 thousand VND. The balance before the fee is 106 thousand; the 2-thousand fee leaves 104 thousand. Net earnings were only 4 thousand even though gross interest was 6 thousand.",
      "**Đối soát số dư 104:** Lãi bằng 100 × 0,06 = 6 nghìn đồng. Số dư trước phí là 106 nghìn; trừ phí 2 nghìn còn 104 nghìn. Lãi ròng chỉ 4 nghìn dù tiền lãi trước phí là 6 nghìn.",
    ),
    p(
      "Increasing the fee by 2 reduces net balance by exactly 2 when the interest basis is unchanged. A fee equal to interest, 6 in this example, would leave no net gain.",
      "Tăng phí 2 làm số dư ròng giảm đúng 2 khi cơ sở tính lãi không đổi. Phí bằng tiền lãi, tức 6 trong ví dụ, sẽ làm khoản tăng ròng bằng 0.",
    ),
    p(
      "For 180 thousand VND at 5% with a 12-thousand end fee, compute the gross and net balances. Is the net capital preserved?",
      "Với 180 nghìn đồng, lãi suất 5% và phí cuối kỳ 12 nghìn, tính số dư trước và sau phí. Vốn có được bảo toàn không?",
    ),
    p(
      "Interest is 180 × 0.05 = 9; gross balance is 189; net is 189 − 12 = 177 thousand VND. The fee is 3 thousand larger than earned interest, so capital falls by that amount.",
      "Lãi là 180 × 0,05 = 9; trước phí là 189; sau phí còn 189 − 12 = 177 nghìn đồng. Phí cao hơn lãi 3 nghìn, nên vốn giảm đúng mức đó.",
    ),
    p(
      "An R calculation can produce a plausible number even when its inputs are in the wrong units. Predict the intermediate interest amount before reading the final console number.",
      "Phép tính R có thể cho số trông hợp lý dù đầu vào sai đơn vị. Hãy dự đoán tiền lãi trung gian trước khi đọc kết quả cuối trên bảng điều khiển.",
    ),
    p(
      "The code maps `a` to money, `b` to a quoted percent, and `c` to money. Parentheses evaluate the growth factor before the fee is subtracted. Assignment stores the value; the last line prints a formatted version.",
      "Mã gán `a` là tiền, `b` là phần trăm niêm yết và `c` là tiền. Ngoặc tính hệ số tăng trưởng trước khi trừ phí. Phép gán lưu giá trị; dòng cuối mới in bản đã định dạng.",
    ),
    p(
      "Changing the fee input from 2 to 4 leaves the entire gross term unchanged at 106. If gross changes as well, check whether subtraction was accidentally moved inside the multiplication.",
      "Đổi phí từ 2 thành 4 giữ nguyên cả biểu thức trước phí là 106. Nếu số dư trước phí cũng đổi, hãy kiểm tra xem phép trừ có bị đặt nhầm vào trong phép nhân hay không.",
    ),
    p(
      "A learner enters `b <- 0.06` but keeps the existing division by 100. With `a <- 100` and `c <- 2`, what result does that produce?",
      "Người học nhập `b <- 0.06` nhưng giữ phép chia 100. Với `a <- 100` và `c <- 2`, kết quả sẽ là bao nhiêu?",
    ),
    p(
      "The rate used becomes 0.0006, the gross balance 100.06, and the answer 98.06. Correct either the input to 6 or the formula to accept a decimal rate, not both.",
      "Lãi suất được dùng thành 0,0006, số dư trước phí 100,06 và kết quả 98,06. Sửa đầu vào thành 6 hoặc đổi công thức để nhận tỷ lệ thập phân, không làm cả hai.",
    ),
  ),
  "r-structures": calculationPair(
    p(
      "Trading-period returns combine by compounding, not by adding. A running balance shows why: a later gain or loss is applied to a base that has already moved.",
      "Lợi suất các kỳ giao dịch kết hợp bằng tính lũy kế, không phải cộng. Theo dõi số dư cho thấy vì sao: lãi lỗ kỳ sau tác động lên vốn đã thay đổi.",
    ),
    p(
      "Use a base of 100 for interpretation. Multiply successively by one plus each decimal return. Subtract 100 from terminal wealth to read the cumulative percentage for that normalized base.",
      "Dùng vốn gốc 100 để dễ diễn giải. Lần lượt nhân với 1 cộng mỗi lợi suất dạng thập phân. Trừ 100 khỏi vốn cuối để đọc lợi suất lũy kế trên cơ sở đã chuẩn hóa.",
    ),
    p(
      "The first gain takes 100 to 105; the second move gives 105 × 0.96 = 100.8; the third gives 100.8 × 1.02 = 102.816. The cumulative return is 2.816%, slightly below the arithmetic sum of rates, 3%.",
      "Kỳ đầu đưa 100 lên 105; kỳ hai cho 105 × 0,96 = 100,8; kỳ ba cho 100,8 × 1,02 = 102,816. Lợi suất lũy kế là 2,816%, thấp hơn tổng số học 3%.",
    ),
    p(
      "Changing the final move to −2% gives 100.8 × 0.98 = 98.784: a loss of 1.216%. The final direction affects the return on all wealth accumulated before that step.",
      "Đổi biến động cuối thành −2% cho 100,8 × 0,98 = 98,784: lỗ 1,216%. Chiều biến động cuối áp lên toàn bộ vốn tích lũy trước bước đó.",
    ),
    p(
      "Start with 250 and apply −10%, +10%, and +2%. Give terminal wealth and the cumulative return, not the sum of rates.",
      "Bắt đầu với 250 rồi áp −10%, +10% và +2%. Tính vốn cuối và lợi suất lũy kế, không dùng tổng số học.",
    ),
    p(
      "Wealth moves 250 → 225 → 247.5 → 252.45. Gain is 2.45 on 250, or 0.98%, not 2%. The 10% recovery applied to a reduced base.",
      "Vốn lần lượt là 250 → 225 → 247,5 → 252,45. Lãi 2,45 trên 250, tương ứng 0,98%, không phải 2%. Mức hồi phục 10% tính trên vốn đã giảm.",
    ),
    p(
      "The trace transforms a vector of percentage returns into wealth factors before reducing the vector to one output. Verify the intermediate vector as well as the final printout.",
      "Đoạn mã đổi một vector lợi suất phần trăm thành các hệ số tăng trưởng rồi rút gọn vector thành một kết quả. Kiểm tra cả vector trung gian lẫn kết quả in.",
    ),
    p(
      "The inner `c(a, b, c)` assembles the three returns, including the value named `c`. Dividing the whole vector by 100 and adding 1 creates factors. `prod()` multiplies them; only afterward does the expression subtract 1 and rescale.",
      "Biểu thức bên trong `c(a, b, c)` gom ba lợi suất, gồm cả giá trị tên `c`. Chia cả vector cho 100 rồi cộng 1 để có các hệ số. `prod()` nhân chúng; sau đó mới trừ 1 và đổi lại thang phần trăm.",
    ),
    p(
      "A zero return should become a factor of 1. Ignoring this conversion would make a zero return collapse a raw product to zero instead of leaving wealth unchanged.",
      "Lợi suất 0 phải thành hệ số 1. Bỏ bước đổi này sẽ khiến tích lợi suất thô bằng 0, thay vì giữ vốn không đổi tại kỳ đó.",
    ),
    p(
      "Trace `a = 20`, `b = -20`, `c = 0`. List the factors, the product, and the displayed return.",
      "Theo vết `a = 20`, `b = -20`, `c = 0`. Liệt kê các hệ số, tích và lợi suất được in.",
    ),
    p(
      "Factors are 1.20, 0.80, and 1.00. Their product is 0.96. Subtract 1 and multiply by 100 to print −4; it means −4%, not a −4-unit price change for arbitrary starting capital.",
      "Các hệ số là 1,20; 0,80; và 1,00. Tích là 0,96. Trừ 1 rồi nhân 100, in −4; đó là −4%, không phải mức giảm 4 đơn vị giá với mọi giá trị vốn đầu.",
    ),
  ),
  "r-charts": calculationPair(
    p(
      "A rebased gap compares two index endpoints on a common base of 100. It tells you the difference in cumulative performance from the start, not how far apart the two ending prices are in relative terms.",
      "Chênh lệch chỉ số quy gốc so hai điểm cuối trên gốc chung 100. Nó cho biết chênh lệch kết quả lũy kế từ đầu kỳ, không phải tỷ lệ chênh giữa hai mức giá cuối kỳ.",
    ),
    p(
      "Construct each index separately by dividing its endpoint by its own initial price and multiplying by 100. Only simplify to a single difference over one denominator when initial prices are identical.",
      "Tính riêng từng chỉ số bằng giá cuối chia giá gốc của chính tài sản rồi nhân 100. Chỉ rút gọn thành một hiệu chia một mẫu số nếu hai giá gốc giống nhau.",
    ),
    p(
      "A ends at 118 on base 100 and B at 107 on base 100. Their rebased endpoints are 118 and 107. A's period gain is 18%, B's 7%, and the gap is +11 index points. It is not 11 / 107 as the comparison denominator is each original investment.",
      "A kết thúc tại 118 từ gốc 100 và B tại 107 từ gốc 100. Điểm cuối chỉ số là 118 và 107. A tăng 18%, B tăng 7%, chênh +11 điểm chỉ số. Không lấy 11 / 107 vì mẫu số so sánh là vốn ban đầu của từng khoản đầu tư.",
    ),
    p(
      "When A moves from 118 to 122 and B stays at 107, the gap increases by 4 on this base. A negative gap would mean B did better, not necessarily that A lost money.",
      "Khi A tăng từ 118 lên 122 và B giữ 107, chênh lệch tăng 4 điểm với gốc này. Chênh lệch âm nghĩa là B tốt hơn, không nhất thiết A bị lỗ.",
    ),
    p(
      "A rises from 50 to 55 and B rises from 80 to 92. Rebase each series, then find the signed gap A minus B.",
      "A tăng từ 50 lên 55 và B tăng từ 80 lên 92. Quy từng chuỗi về gốc 100 rồi tính chênh lệch có dấu A trừ B.",
    ),
    p(
      "A ends at 110 and B at 115, giving −5 index points. The printed shortcut for a shared initial price does not apply because the starting prices are 50 and 80.",
      "A kết thúc tại 110 và B tại 115, cho −5 điểm chỉ số. Công thức rút gọn dùng cùng giá gốc không áp dụng vì hai mức gốc là 50 và 80.",
    ),
    p(
      "The R trace computes a signed gap directly rather than building two output indices. This shortcut is valid only when its denominator is a shared, positive starting price.",
      "Đoạn mã R tính thẳng chênh lệch có dấu thay vì tạo hai chỉ số đầu ra. Cách rút gọn chỉ đúng khi mẫu số là giá gốc chung và dương.",
    ),
    p(
      "Read `a - b` as an ordered difference, then divide by `c` and multiply by 100. Check the sign by comparing a and b first. Store the full result before the final output formatting.",
      "Đọc `a - b` là hiệu có thứ tự, rồi chia cho `c` và nhân 100. Kiểm tra dấu bằng cách so a và b trước. Lưu kết quả đầy đủ trước bước định dạng đầu ra.",
    ),
    p(
      "If the starting price is 80, an ending-price gap of 4 corresponds to 5 index points. A raw price difference and an index gap coincide numerically only for the specific base price of 100.",
      "Nếu giá gốc là 80, chênh giá cuối 4 tương ứng 5 điểm chỉ số. Chênh giá thô và chênh chỉ số chỉ trùng giá trị khi giá gốc đúng 100.",
    ),
    p(
      "Predict the output for `a = 88`, `b = 92`, and `c = 80`. What changes if a and b are swapped?",
      "Dự đoán kết quả với `a = 88`, `b = 92` và `c = 80`. Nếu đổi chỗ a và b thì sao?",
    ),
    p(
      "The code gives 100 × (88 − 92) / 80 = −5. Swapping the ending prices produces +5. The magnitudes match and the ranking reverses.",
      "Mã cho 100 × (88 − 92) / 80 = −5. Đổi hai giá cuối cho +5. Độ lớn giữ nguyên còn thứ hạng đảo chiều.",
    ),
  ),
  "r-series": calculationPair(
    p(
      "Mean reversion in this illustrative autoregression means a deviation from the long-run mean shrinks in the one-step forecast when the coefficient is between zero and one. The formula is conditional on the last known level.",
      "Hồi quy về trung bình trong mô hình minh họa nghĩa là độ lệch khỏi trung bình dài hạn thu hẹp ở dự báo một bước khi hệ số nằm giữa 0 và 1. Công thức dựa trên mức gần nhất đã biết.",
    ),
    p(
      "Subtract the mean from the previous level to get a signed gap. Multiply the gap by the autoregressive coefficient and add the mean back. Keep the level and remaining gap distinct.",
      "Lấy mức trước trừ trung bình để có độ lệch có dấu. Nhân độ lệch với hệ số tự hồi quy rồi cộng lại trung bình. Phân biệt mức dự báo với độ lệch còn lại.",
    ),
    p(
      "The preceding level 110 is 10 above mean 100. The coefficient is 60 / 100 = 0.6, so 6 units of the deviation carry forward and 4 decay. The one-step level forecast is 100 + 6 = 106.",
      "Mức trước 110 cao hơn trung bình 100 đúng 10 đơn vị. Hệ số bằng 60 / 100 = 0,6, nên 6 đơn vị lệch chuyển sang kỳ sau còn 4 mất dần. Dự báo mức một bước là 100 + 6 = 106.",
    ),
    p(
      "At coefficient 0.2 the remaining deviation is 2, giving 102. Lower persistence pulls predictions toward the mean faster under this specification.",
      "Với hệ số 0,2, độ lệch còn 2 và dự báo là 102. Độ dai dẳng thấp hơn kéo dự báo về trung bình nhanh hơn trong đặc tả này.",
    ),
    p(
      "Last level is 76 and mean is 84. With coefficient 0.75, find the next forecast and the forecast two steps ahead if the model stays fixed and future shocks are expected to be zero.",
      "Mức cuối là 76, trung bình là 84. Với hệ số 0,75, tính dự báo kỳ sau và dự báo sau hai bước nếu mô hình không đổi và cú sốc kỳ vọng bằng 0.",
    ),
    p(
      "The first forecast is 84 + 0.75 × (−8) = 78. Using it as the next input gives 84 + 0.75 × (−6) = 79.5. A below-mean level moves up toward the mean.",
      "Dự báo đầu là 84 + 0,75 × (−8) = 78. Dùng nó làm mức kế tiếp cho 84 + 0,75 × (−6) = 79,5. Mức dưới trung bình tiến lên về trung bình.",
    ),
    p(
      "The literal coefficient input is scaled by 100 in this trace. A mistaken coefficient unit can send the prediction far outside the level range, even though the R expression still runs.",
      "Đầu vào hệ số trong đoạn mã được nhân 100 trước khi nhập. Nhầm thang hệ số có thể đẩy dự báo xa khỏi khoảng mức dù biểu thức R vẫn chạy được.",
    ),
    p(
      "In `b + (c / 100) * (a - b)`, `a` is the previous level, `b` is the long-run mean, and `c / 100` is the fraction of the signed gap that persists. Test the gap and its sign before checking the printout.",
      "Trong `b + (c / 100) * (a - b)`, `a` là mức trước, `b` là trung bình dài hạn và `c / 100` là phần độ lệch có dấu còn giữ lại. Kiểm tra hiệu và dấu trước khi đối chiếu kết quả in.",
    ),
    p(
      "For a coefficient in [0, 1], the result should lie between the previous level and the mean. This is a quick check on input order and scaling.",
      "Với hệ số trong [0, 1], kết quả phải nằm giữa mức trước và trung bình. Đây là cách kiểm tra nhanh thứ tự và thang đầu vào.",
    ),
    p(
      "What does the code produce for `a = 90`, `b = 100`, and `c = 25`? What would `c = 0` and `c = 100` produce?",
      "Mã cho gì khi `a = 90`, `b = 100`, `c = 25`? Nếu `c = 0` hoặc `c = 100` thì kết quả là gì?",
    ),
    p(
      "The gap is −10 and the persistent part −2.5, so the output is 97.5. Zero persistence returns 100; full persistence returns 90. These checks distinguish the level forecast from the deviation.",
      "Độ lệch là −10 và phần còn lại −2,5, nên kết quả là 97,5. Hệ số 0 cho 100; hệ số 1 cho 90. Các phép thử phân biệt dự báo mức với độ lệch.",
    ),
  ),
  "r-risk": calculationPair(
    p(
      "Realized variance here records the sum of squared moves over a session. It counts both rising and falling intervals as movement. The answer is a variance in squared percentage points, not a return.",
      "Phương sai thực hiện ở đây ghi tổng bình phương các biến động trong một phiên. Cả khoảng tăng và giảm đều được tính là biến động. Kết quả có đơn vị điểm phần trăm bình phương, không phải lợi suất.",
    ),
    p(
      "Square each intraday return before adding. Do not divide by three or subtract the mean for this statistic. Take a square root to express the associated realized volatility in percentage points.",
      "Bình phương từng lợi suất trong ngày trước khi cộng. Không chia ba hoặc trừ trung bình trong đại lượng này. Lấy căn nếu cần độ biến động thực hiện theo điểm phần trăm.",
    ),
    p(
      "Returns +1, −2, +1 contribute squared terms 1, 4, and 1, totaling 6 squared percentage points. The middle interval contributes 4 / 6 ≈ 67% of the total. The associated volatility is √6 ≈ 2.45 percentage points.",
      "Các lợi suất +1, −2, +1 đóng góp bình phương 1, 4 và 1, tổng 6 điểm phần trăm bình phương. Khoảng giữa đóng góp 4 / 6 ≈ 67% tổng số. Độ biến động tương ứng là √6 ≈ 2,45 điểm phần trăm.",
    ),
    p(
      "Changing the middle return from −2 to −3 increases its contribution from 4 to 9, so total variance rises by 5. The impact of a larger move is quadratic, not linear.",
      "Đổi lợi suất giữa từ −2 thành −3 làm đóng góp tăng từ 4 lên 9, nên tổng phương sai tăng 5. Tác động của độ lớn biến động có dạng bậc hai, không tuyến tính.",
    ),
    p(
      "Two intervals are −1.5% and +0.5%. Calculate realized variance in squared percentage points and its square root.",
      "Hai khoảng có lợi suất −1,5% và +0,5%. Tính phương sai thực hiện theo điểm phần trăm bình phương và căn của nó.",
    ),
    p(
      "The squared terms are 2.25 and 0.25, summing to 2.50 squared percentage points. Volatility is √2.5 ≈ 1.58 percentage points; it is not the absolute value of the net −1% move.",
      "Bình phương lần lượt là 2,25 và 0,25, tổng 2,50 điểm phần trăm bình phương. Độ biến động là √2,5 ≈ 1,58 điểm phần trăm, không phải trị tuyệt đối của mức thay đổi ròng −1%.",
    ),
    p(
      "The trace squares a vector element by element, then sums the resulting vector. Its output is not the same as R's sample variance, because the latter centers around the sample mean and normalizes.",
      "Đoạn mã bình phương từng phần tử của vector rồi cộng vector kết quả. Đầu ra khác phương sai mẫu trong R, vì phương sai mẫu trừ trung bình mẫu và có mẫu số chuẩn hóa.",
    ),
    p(
      "The term `c(a, b, c)^2` first makes a vector and then applies exponent 2 to every component. The expression `sum(c(a, b, c))^2` would square only the sum and answer a different question.",
      "Hạng tử `c(a, b, c)^2` lập vector rồi áp số mũ 2 cho từng phần tử. Viết `sum(c(a, b, c))^2` sẽ chỉ bình phương tổng và trả lời câu hỏi khác.",
    ),
    p(
      "Flipping one return's sign leaves the reported value unchanged if the magnitude is fixed. This is a useful check on where exponentiation happens.",
      "Đảo dấu một lợi suất không đổi kết quả nếu độ lớn giữ nguyên. Đây là phép thử hữu ích để xem phép lũy thừa được đặt đúng chỗ không.",
    ),
    p(
      "Trace `a = -2`, `b = 2`, and `c = 0`. What prints? If the inputs became −0.02, 0.02, and 0, how would the printed variance differ?",
      "Theo vết `a = -2`, `b = 2` và `c = 0`. Mã in gì? Nếu nhập −0,02, 0,02 và 0, phương sai in ra khác ra sao?",
    ),
    p(
      "Original terms 4, 4, and 0 give 8 squared percentage points. Decimal inputs give 0.0008 in squared decimal units. They represent the same volatility when the units are handled correctly.",
      "Các hạng tử gốc 4, 4 và 0 cho 8 điểm phần trăm bình phương. Đầu vào thập phân cho 0,0008 theo đơn vị thập phân bình phương. Khi đổi đúng đơn vị, chúng biểu diễn cùng độ biến động.",
    ),
  ),
  "r-pricing": calculationPair(
    p(
      "This one-factor model decomposes fitted excess return into an intercept and a market contribution. A basis point is one hundredth of a percentage point. Beta scales the market move but is dimensionless when both returns use the same units.",
      "Mô hình một nhân tố tách lợi suất vượt trội phù hợp thành hệ số chặn và đóng góp thị trường. Một điểm cơ bản bằng một phần trăm của một điểm phần trăm. Beta nhân mức biến động thị trường và không có đơn vị nếu hai lợi suất dùng cùng thang.",
    ),
    p(
      "Read the market excess return and intercept in basis points. Convert the displayed beta input to the actual coefficient by dividing by 100, then multiply market excess by beta and add the intercept.",
      "Đọc lợi suất vượt trội thị trường và hệ số chặn theo điểm cơ bản. Chia đầu vào beta cho 100 để có hệ số thật, rồi nhân lợi suất vượt trội thị trường với beta và cộng hệ số chặn.",
    ),
    p(
      "Beta 125 / 100 = 1.25 scales 80 basis points to a 100-point contribution. Plus a 10-basis-point intercept, the fitted excess return is 110 basis points, or 1.10%. An observed return could still be above or below this fit.",
      "Beta 125 / 100 = 1,25 nhân 80 điểm cơ bản thành đóng góp 100 điểm. Cộng hệ số chặn 10 điểm cơ bản, lợi suất vượt trội phù hợp là 110 điểm cơ bản, tức 1,10%. Lợi suất thực vẫn có thể cao hoặc thấp hơn.",
    ),
    p(
      "Lowering beta to 0.8 makes the factor contribution 64 and the fit 74. On a negative market day, a larger positive beta instead makes the contribution more negative.",
      "Giảm beta còn 0,8 làm đóng góp thị trường còn 64, giá trị phù hợp 74. Vào kỳ thị trường âm, beta dương cao hơn lại làm đóng góp âm sâu hơn.",
    ),
    p(
      "Intercept is 15 basis points, market excess −50 basis points, and beta 1.4. Compute the fitted excess return and residual if actual excess is −40 basis points.",
      "Hệ số chặn 15 điểm cơ bản, lợi suất vượt trội thị trường −50 điểm cơ bản và beta 1,4. Tính lợi suất phù hợp và phần dư nếu thực tế −40 điểm cơ bản.",
    ),
    p(
      "The market contribution is −70. Fitted excess is 15 − 70 = −55 basis points. Residual is −40 − (−55) = +15 basis points, meaning actual performance exceeded the fitted value.",
      "Đóng góp thị trường là −70. Giá trị phù hợp bằng 15 − 70 = −55 điểm cơ bản. Phần dư là −40 − (−55) = +15 điểm cơ bản, tức thực tế tốt hơn giá trị phù hợp.",
    ),
    p(
      "This trace uses a scaled beta input, but it does not rescale every quantity. Checking units first prevents mistakes where an intercept or market return is divided by 100 again.",
      "Đoạn mã dùng đầu vào beta đã đổi thang, nhưng không đổi thang mọi đại lượng. Kiểm tra đơn vị trước giúp tránh chia nhầm hệ số chặn hoặc lợi suất thị trường thêm cho 100.",
    ),
    p(
      "In `a + b * c / 100`, multiplication and division form the market contribution before adding `a`. The output unit remains basis points because `c / 100` is the beta coefficient.",
      "Trong `a + b * c / 100`, nhân chia tạo đóng góp thị trường trước khi cộng `a`. Đơn vị đầu ra vẫn là điểm cơ bản vì `c / 100` là hệ số beta.",
    ),
    p(
      "A zero market input should yield the intercept regardless of the beta value. A zero beta should do the same, but for a different reason: market exposure is zero.",
      "Đầu vào thị trường bằng 0 phải cho hệ số chặn dù beta bằng bao nhiêu. Beta bằng 0 cũng cho kết quả đó nhưng lý do là không có độ nhạy thị trường.",
    ),
    p(
      "Predict the output for `a = 8`, `b = 50`, and `c = 120`. Then change only b to −50. What is invariant?",
      "Dự đoán kết quả với `a = 8`, `b = 50`, `c = 120`. Sau đó chỉ đổi b thành −50. Đại lượng nào không đổi?",
    ),
    p(
      "The market term switches from +60 to −60 basis points. Outputs are 68 and −52 basis points. Their midpoint is still 8, the unchanged intercept.",
      "Đóng góp thị trường đổi từ +60 sang −60 điểm cơ bản. Hai kết quả lần lượt 68 và −52 điểm cơ bản. Trung điểm vẫn là 8, tức hệ số chặn không đổi.",
    ),
  ),
  "r-volatility": calculationPair(
    p(
      "A conditional variance update combines a baseline term, new evidence from a squared shock, and a carryover of previous forecast variance. Every term must be measured on the same variance scale.",
      "Bước cập nhật phương sai có điều kiện kết hợp phần nền, thông tin mới từ cú sốc bình phương và phần duy trì của dự báo phương sai cũ. Mọi hạng tử phải cùng thang phương sai.",
    ),
    p(
      "Convert the printed constant input from its scaled representation. Multiply the squared shock by 0.10 and the past variance by 0.80, then sum. Report variance separately from the square root used for volatility.",
      "Đổi hằng số đầu vào từ thang hiển thị. Nhân cú sốc bình phương với 0,10 và phương sai cũ với 0,80 rồi cộng. Báo cáo phương sai riêng với căn dùng làm độ biến động.",
    ),
    p(
      "The constant gives 20 / 100 = 0.20, the squared shock contributes 0.10 × 9 = 0.90, and the carryover is 0.80 × 4 = 3.20. Sum to 4.30 variance units. The shock matters, but inherited variance is the largest component in this example.",
      "Hằng số cho 20 / 100 = 0,20; cú sốc bình phương đóng góp 0,10 × 9 = 0,90; phần duy trì 0,80 × 4 = 3,20. Tổng bằng 4,30 đơn vị phương sai. Cú sốc có tác động, nhưng phương sai kế thừa đóng góp lớn nhất ở ví dụ này.",
    ),
    p(
      "A squared shock of 16 instead of 9 adds (16 − 9) × 0.10 = 0.70 to the variance forecast. Squaring the raw shock erases its sign, so this specification responds symmetrically.",
      "Cú sốc bình phương tăng từ 9 lên 16 làm dự báo phương sai tăng (16 − 9) × 0,10 = 0,70. Bình phương cú sốc gốc làm mất dấu, nên đặc tả này phản ứng đối xứng.",
    ),
    p(
      "Use a constant of 0.25, squared shock of 16, and prior variance of 5. Calculate the variance forecast and the corresponding volatility.",
      "Dùng hằng số 0,25, cú sốc bình phương 16 và phương sai cũ 5. Tính dự báo phương sai và độ biến động tương ứng.",
    ),
    p(
      "Variance is 0.25 + 1.60 + 4.00 = 5.85. Its square root is about 2.419 in return-scale units. Do not report 5.85 itself as a volatility.",
      "Phương sai là 0,25 + 1,60 + 4,00 = 5,85. Lấy căn được khoảng 2,419 theo đơn vị lợi suất gốc. Không báo cáo chính 5,85 là độ biến động.",
    ),
    p(
      "R's scalar arithmetic does not check whether a supplied lag is a shock, a squared shock, or a variance. Validate these meanings before interpreting the console result.",
      "Phép toán vô hướng của R không kiểm tra giá trị trễ nhập vào là cú sốc, bình phương cú sốc hay phương sai. Xác minh ý nghĩa trước khi diễn giải kết quả.",
    ),
    p(
      "The trace scales only `a` by 100. Input `b` already holds a squared shock; do not square it again. Input `c` already holds a conditional variance; do not take its square root before weighting it.",
      "Đoạn mã chỉ chia `a` cho 100. Đầu vào `b` đã là cú sốc bình phương; không bình phương lần nữa. `c` đã là phương sai có điều kiện; không lấy căn trước khi nhân trọng số.",
    ),
    p(
      "With all else held fixed, one extra variance unit in c raises the result by 0.80, while one extra squared-shock unit in b raises it by 0.10. This is a direct check of the coefficients.",
      "Giữ các đầu vào khác, thêm một đơn vị phương sai vào c làm kết quả tăng 0,80; thêm một đơn vị cú sốc bình phương vào b chỉ làm tăng 0,10. Đây là phép kiểm tra trực tiếp hai hệ số.",
    ),
    p(
      "Predict the result for `a = 40`, `b = 0`, and `c = 5`. Then suppose the raw shock is −2 in matching units; what input b and result follow?",
      "Dự đoán kết quả với `a = 40`, `b = 0`, `c = 5`. Nếu cú sốc gốc là −2 theo đơn vị phù hợp, nhập b và thu kết quả nào?",
    ),
    p(
      "The zero-shock result is 0.40 + 0 + 4.00 = 4.40. A raw shock of −2 gives b = 4, not −2 or 16, so the new result is 4.80.",
      "Khi không có cú sốc, kết quả là 0,40 + 0 + 4,00 = 4,40. Cú sốc gốc −2 cho b = 4, không phải −2 hay 16, nên kết quả mới bằng 4,80.",
    ),
  ),
  "r-portfolios": calculationPair(
    p(
      "Covariance measures whether deviations in two assets tend to occur together. In portfolio variance it enters alongside the variance of each asset; diversification therefore depends on co-movement and not only on standalone risk.",
      "Hiệp phương sai đo mức hai tài sản có xu hướng lệch cùng nhau. Trong phương sai danh mục, nó xuất hiện cùng phương sai từng tài sản; vì vậy đa dạng hóa phụ thuộc đồng biến động chứ không chỉ rủi ro riêng.",
    ),
    p(
      "Square each asset weight for its own variance term. In the covariance term multiply both weights and double the result since covariance enters in both cross positions of the symmetric covariance matrix.",
      "Bình phương trọng số từng tài sản cho phần phương sai riêng. Với thành phần hiệp phương sai, nhân hai trọng số và nhân đôi vì hiệp phương sai xuất hiện ở hai vị trí chéo của ma trận đối xứng.",
    ),
    p(
      "Equal weights give a variance contribution of 0.25 × 16 = 4 from A and 0.25 × 25 = 6.25 from B. The covariance adds 2 × 0.5 × 0.5 × 8 = 4. Total is 14.25, implying volatility about 3.775 on the underlying return scale.",
      "Tỷ trọng bằng nhau cho phần phương sai 0,25 × 16 = 4 từ A và 0,25 × 25 = 6,25 từ B. Hiệp phương sai thêm 2 × 0,5 × 0,5 × 8 = 4. Tổng là 14,25, tương ứng độ biến động khoảng 3,775 theo thang lợi suất gốc.",
    ),
    p(
      "With covariance −8, the cross term becomes −4 and total variance 6.25. Standalone variances did not change; the offset came from the pair's dependence.",
      "Với hiệp phương sai −8, thành phần chéo thành −4, tổng phương sai 6,25. Phương sai riêng không đổi; phần bù đến từ quan hệ phụ thuộc giữa hai tài sản.",
    ),
    p(
      "Keep variances 16 and 25 and covariance 8, but use weights 0.75 in A and 0.25 in B. Compute the portfolio variance.",
      "Giữ phương sai 16 và 25, hiệp phương sai 8, nhưng đặt trọng số 0,75 vào A và 0,25 vào B. Tính phương sai danh mục.",
    ),
    p(
      "The terms are 0.75² × 16 = 9, 0.25² × 25 = 1.5625, and 2 × 0.75 × 0.25 × 8 = 3. Their sum is 13.5625. Unequal weights require the full expression rather than dividing the equal-weight numerator by four.",
      "Các hạng tử là 0,75² × 16 = 9; 0,25² × 25 = 1,5625; và 2 × 0,75 × 0,25 × 8 = 3. Tổng bằng 13,5625. Tỷ trọng không đều cần công thức đầy đủ, không chia tử số của trường hợp đều cho bốn.",
    ),
    p(
      "The code is a shortcut for exactly two equal-weight assets. It expects covariance, not correlation, and the console result is a variance.",
      "Mã là công thức rút gọn cho đúng hai tài sản có cùng trọng số. Đầu vào cần hiệp phương sai, không phải tương quan, và đầu ra là phương sai.",
    ),
    p(
      "In `(a + b + 2 * c) / 4`, the numerator sums both variances and two covariance terms. Division by four applies the weight products of 0.25. Compare c to the limit √(a × b) in magnitude to reject impossible inputs.",
      "Trong `(a + b + 2 * c) / 4`, tử số cộng hai phương sai và hai thành phần hiệp phương sai. Chia bốn áp tích trọng số 0,25. So độ lớn c với giới hạn √(a × b) để loại đầu vào bất khả thi.",
    ),
    p(
      "Zero covariance deletes only the cross contribution. If a raw calculation gives negative variance, inspect whether the supplied covariance is compatible with the component variances.",
      "Hiệp phương sai 0 chỉ bỏ phần chéo. Nếu phép tính thô cho phương sai âm, kiểm tra hiệp phương sai nhập vào có tương thích với các phương sai riêng không.",
    ),
    p(
      "Trace `a = 9`, `b = 16`, and `c = 0`. What prints? Is c = −14 compatible with these two variances?",
      "Theo vết `a = 9`, `b = 16`, `c = 0`. Mã in gì? Giá trị c = −14 có tương thích với hai phương sai không?",
    ),
    p(
      "The valid result is 25 / 4 = 6.25. The covariance magnitude cannot exceed √(9 × 16) = 12. A value of −14 is invalid, and the raw shortcut would misleadingly return a negative variance.",
      "Kết quả hợp lệ là 25 / 4 = 6,25. Độ lớn hiệp phương sai không thể vượt √(9 × 16) = 12. Giá trị −14 không hợp lệ và công thức thô sẽ trả phương sai âm gây hiểu nhầm.",
    ),
  ),
  "r-derivatives": calculationPair(
    p(
      "A long call gives the holder upside above its strike at expiry but charges a premium. Treat expiry payoff and profit after premium as separate quantities; the reference exercise ignores financing and other costs.",
      "Vị thế mua quyền chọn mua nhận giá trị khi giá đáo hạn cao hơn giá thực hiện nhưng phải trả phí. Tách giá trị nhận khi đáo hạn và lãi lỗ sau phí; ví dụ bỏ qua chi phí tài trợ và phí khác.",
    ),
    p(
      "Subtract strike from terminal spot. Use zero instead if the difference is negative. Deduct the premium even if the option expires unused, and multiply by the contract size only if asked for total profit.",
      "Lấy giá giao ngay cuối kỳ trừ giá thực hiện. Nếu hiệu âm, thay bằng 0. Vẫn trừ phí khi quyền chọn không thực hiện, rồi chỉ nhân quy mô hợp đồng nếu cần tổng lãi lỗ.",
    ),
    p(
      "At spot 103 and strike 100, exercise value is 3 per unit. Subtract the fee of 5 to obtain a loss of 2 per unit. The option ends in the money, but its profit turns positive only above spot 105 in this example.",
      "Với giá giao ngay 103 và giá thực hiện 100, thực hiện quyền mang lại 3 mỗi đơn vị. Trừ phí 5 còn lỗ 2 mỗi đơn vị. Giá trị nội tại của quyền chọn dương, nhưng lãi sau phí chỉ dương khi giá vượt 105.",
    ),
    p(
      "At spot 111, expiry payoff rises to 11 and profit becomes +6. Below the strike, all terminal spots give payoff zero and the same loss, the premium paid.",
      "Tại giá 111, khoản nhận đáo hạn là 11 và lãi ròng +6. Dưới giá thực hiện, mọi giá cuối kỳ đều cho khoản nhận 0 và cùng mức lỗ là phần phí đã trả.",
    ),
    p(
      "A call has strike 96, premium 3, and terminal spot 99. Find its payoff and profit per unit. Find total profit for 20 units.",
      "Quyền chọn mua có giá thực hiện 96, phí 3 và giá cuối kỳ 99. Tính khoản nhận và lãi lỗ mỗi đơn vị, rồi tính lãi lỗ của 20 đơn vị.",
    ),
    p(
      "Payoff is max(99 − 96, 0) = 3. Profit is 3 − 3 = 0 per unit, hence zero on 20 units. The contract is exercised at a positive payoff even though profit is zero.",
      "Khoản nhận là max(99 − 96, 0) = 3. Lãi lỗ bằng 3 − 3 = 0 mỗi đơn vị, nên 20 đơn vị cũng hòa vốn. Thực hiện quyền mang lại khoản nhận dương dù lãi ròng bằng 0.",
    ),
    p(
      "The key branch in the R trace is the floor at zero for the call payoff. The premium subtraction happens after this floor, so a negative final answer is possible and expected.",
      "Nhánh quan trọng của mã R là đặt sàn 0 cho khoản nhận quyền chọn mua. Trừ phí sau khi áp sàn, nên đáp án cuối âm là khả dĩ và đúng trong một số kịch bản.",
    ),
    p(
      "Evaluate `a - b` first, then `max(..., 0)`, then subtract `c`. The scalar trace evaluates one expiry spot. For a vector of expiry spots an elementwise maximum is needed to keep one payoff per scenario.",
      "Tính `a - b` trước, rồi `max(..., 0)`, rồi trừ `c`. Đoạn mã vô hướng tính một giá đáo hạn. Với vector nhiều giá, cần lấy tối đa theo từng phần tử để giữ một khoản nhận mỗi kịch bản.",
    ),
    p(
      "Testing at the strike and just below it should print the same loss, whereas testing sufficiently above the strike should print a gain. Those boundary cases catch a missing payoff floor or misplaced premium.",
      "Thử đúng tại giá thực hiện và ngay dưới đó phải in cùng mức lỗ; thử cao hơn đủ lớn sẽ in lãi. Các điểm biên giúp phát hiện thiếu sàn hoặc đặt sai phép trừ phí.",
    ),
    p(
      "For b = 100 and c = 5, predict the printed result at a = 95, 100, and 109. Which intermediate distinguishes the first two cases from the last?",
      "Với b = 100 và c = 5, dự đoán kết quả in tại a = 95, 100 và 109. Biến trung gian nào phân biệt hai trường hợp đầu với trường hợp cuối?",
    ),
    p(
      "The spot-minus-strike values are −5, 0, and 9. Flooring gives 0, 0, and 9. Deduct 5 each time to print −5, −5, and 4. The positive floored payoff distinguishes the last case.",
      "Hiệu giá giao ngay trừ giá thực hiện lần lượt −5, 0 và 9; áp sàn cho 0, 0 và 9. Trừ 5 mỗi lần để in −5, −5 và 4. Khoản nhận dương sau áp sàn phân biệt trường hợp cuối.",
    ),
  ),
  "r-indicators": calculationPair(
    p(
      "The exponential update is a weighted average of yesterday's smoothed level and today's quote. A smoothing weight of 20% gives most influence to the previous average, not to the new quote.",
      "Cập nhật hàm mũ là trung bình có trọng số của mức làm trơn trước đó và giá mới. Trọng số cho giá mới 20% nghĩa là mức cũ có ảnh hưởng lớn hơn.",
    ),
    p(
      "Convert the new-price weight to a fraction. Multiply the prior average by the complementary weight and the new quote by its own weight. Add the contributions and check that the result lies between the two original levels.",
      "Đổi trọng số giá mới sang dạng thập phân. Nhân trung bình cũ với trọng số bù và giá mới với trọng số tương ứng. Cộng hai phần rồi kiểm tra kết quả nằm giữa hai mức gốc.",
    ),
    p(
      "Weight 20% is 0.20, so the prior component is 0.80 × 100 = 80 and the new component 0.20 × 110 = 22. The updated average is 102: it moves two units, one fifth of the ten-unit price gap.",
      "Trọng số 20% là 0,20, nên phần mức cũ là 0,80 × 100 = 80 và phần giá mới là 0,20 × 110 = 22. Trung bình mới bằng 102: dịch hai đơn vị, tức một phần năm khoảng chênh 10.",
    ),
    p(
      "At a 60% new-price weight, the same gap moves the average by 6 to 106. A higher weight gives a faster response but is not automatically better for forecasting.",
      "Với trọng số giá mới 60%, cùng khoảng chênh đưa trung bình tăng 6 lên 106. Trọng số cao phản ứng nhanh hơn nhưng chưa chắc dự báo tốt hơn.",
    ),
    p(
      "The previous average is 75, new price 63, and new-price weight 25%. Compute the updated average and the amount of its change.",
      "Trung bình cũ là 75, giá mới 63 và trọng số giá mới 25%. Tính trung bình cập nhật và mức thay đổi.",
    ),
    p(
      "Compute 0.75 × 75 + 0.25 × 63 = 56.25 + 15.75 = 72. The average falls 3, a quarter of the 12-unit price gap.",
      "Tính 0,75 × 75 + 0,25 × 63 = 56,25 + 15,75 = 72. Trung bình giảm 3, bằng một phần tư khoảng chênh 12.",
    ),
    p(
      "The first R line converts the input weight to an alpha coefficient. Testing edge cases helps catch percent-versus-fraction errors and accidental reversal of old and new weights.",
      "Dòng R đầu đổi trọng số nhập thành hệ số alpha. Thử các điểm biên giúp phát hiện lỗi phần trăm so với thập phân và lỗi đảo trọng số cũ, mới.",
    ),
    p(
      "With `alpha <- c / 100`, `1 - alpha` weights the prior average and `alpha` weights the latest quote. The two weights should sum to one. The trace prints the updated level, not the size of its change.",
      "Với `alpha <- c / 100`, `1 - alpha` là trọng số của trung bình cũ, còn `alpha` dành cho giá mới. Tổng hai trọng số phải bằng 1. Mã in mức cập nhật, không phải độ lớn thay đổi.",
    ),
    p(
      "When the two levels match, every valid weight returns that same level. When they differ, c = 0 returns the old level and c = 100 returns the new one.",
      "Khi hai mức bằng nhau, mọi trọng số hợp lệ đều trả về chính mức đó. Khi khác nhau, c = 0 trả mức cũ, c = 100 trả mức mới.",
    ),
    p(
      "Trace prior average 120, new price 100, and c = 30. If the code instead prints 114.0 or 106.0, which output identifies a swapped weighting?",
      "Theo vết trung bình cũ 120, giá mới 100 và c = 30. Nếu mã in 114,0 hoặc 106,0, kết quả nào cho thấy trọng số bị đảo?",
    ),
    p(
      "Correct is 0.70 × 120 + 0.30 × 100 = 84 + 30 = 114. A 106 result uses 0.30 × 120 + 0.70 × 100, so the weights have been swapped.",
      "Đúng là 0,70 × 120 + 0,30 × 100 = 84 + 30 = 114. Kết quả 106 dùng 0,30 × 120 + 0,70 × 100, tức hai trọng số bị đảo.",
    ),
  ),
  "r-ml": calculationPair(
    p(
      "Root mean squared error (RMSE) measures typical error size on the target's scale and gives larger misses more influence than small ones. Positive and negative errors cannot cancel after squaring.",
      "Căn sai số bình phương trung bình (RMSE) đo độ lớn sai số theo thang biến mục tiêu và nhấn mạnh sai số lớn. Sai số dương và âm không triệt tiêu sau khi bình phương.",
    ),
    p(
      "Square each error, average the squared values over the evaluated observations, then take the square root. Compare models on the same dates, targets, and units. Use a separate measure for signed bias.",
      "Bình phương từng sai số, lấy trung bình trên các quan sát đánh giá rồi lấy căn. So các mô hình cùng ngày, biến mục tiêu và đơn vị. Dùng thước đo riêng nếu cần sai lệch có dấu.",
    ),
    p(
      "Errors of 2, −3, and 4 million VND contribute 4, 9, and 16 in squared units. The mean square is 29 / 3 ≈ 9.667; its square root is about 3.1091 million VND. The 4-million error contributes more than half of the total squared error.",
      "Các sai số 2, −3 và 4 triệu đồng đóng góp bình phương 4, 9 và 16. Trung bình bình phương là 29 / 3 ≈ 9,667; lấy căn được khoảng 3,1091 triệu đồng. Sai số 4 triệu chiếm hơn một nửa tổng bình phương.",
    ),
    p(
      "Replacing −3 by −6 quadruples that term from 9 to 36 and raises RMSE to about 4.3205. It would increase mean absolute error by only (6 − 3) / 3 = 1 million in this example.",
      "Đổi −3 thành −6 làm hạng tử đó gấp bốn, từ 9 lên 36, và đưa RMSE lên khoảng 4,3205. Trong ví dụ này, sai số tuyệt đối trung bình chỉ tăng (6 − 3) / 3 = 1 triệu đồng.",
    ),
    p(
      "A model has errors −3, 0, and 3 million VND. Compare signed mean error, MAE, and RMSE. Why do they differ?",
      "Mô hình có sai số −3, 0 và 3 triệu đồng. So trung bình sai số có dấu, MAE và RMSE. Vì sao chúng khác nhau?",
    ),
    p(
      "Mean error is 0; MAE is (3 + 0 + 3) / 3 = 2; RMSE is √((9 + 0 + 9) / 3) = √6 ≈ 2.4495 million. Cancellation hides misses in the signed mean, while RMSE emphasizes the large misses.",
      "Trung bình có dấu bằng 0; MAE là (3 + 0 + 3) / 3 = 2; RMSE là √((9 + 0 + 9) / 3) = √6 ≈ 2,4495 triệu đồng. Sự triệt tiêu che sai số trong trung bình có dấu, còn RMSE nhấn mạnh sai số lớn.",
    ),
    p(
      "The R expression nests three operations: elementwise squares, one arithmetic mean, and one square root. Checking the value after each operation helps locate a disagreement.",
      "Biểu thức R lồng ba thao tác: bình phương từng phần tử, một trung bình số học và một căn bậc hai. Kiểm tra sau mỗi thao tác để tìm bước gây chênh lệch.",
    ),
    p(
      "Read `sqrt(mean(c(a, b, c)^2))` from the inside out. The denominator comes from the count of observations in `mean()`, not sample-variance degrees of freedom. Only the last line rounds the output for display.",
      "Đọc `sqrt(mean(c(a, b, c)^2))` từ trong ra ngoài. Mẫu số là số quan sát trong `mean()`, không phải bậc tự do của phương sai mẫu. Chỉ dòng cuối làm tròn bản hiển thị.",
    ),
    p(
      "An error sign flip leaves every squared term unchanged. Doubling all errors multiplies the mean square by four but only doubles RMSE.",
      "Đảo dấu sai số giữ nguyên mọi bình phương. Nhân đôi toàn bộ sai số làm trung bình bình phương gấp bốn, nhưng RMSE chỉ gấp đôi.",
    ),
    p(
      "Predict the displayed result for errors −4, 0, 0 million VND. Would taking the mean first and then squaring match that output?",
      "Dự đoán giá trị in cho sai số −4, 0, 0 triệu đồng. Tính trung bình trước rồi bình phương có cho cùng kết quả không?",
    ),
    p(
      "Squares are 16, 0, 0. The mean is 16 / 3, so the trace displays about 2.3094 million. The absolute mean error is 4 / 3 ≈ 1.3333, a different statistic that does not penalize dispersion in the same way.",
      "Các bình phương là 16, 0, 0. Trung bình bằng 16 / 3, nên đoạn mã hiển thị khoảng 2,3094 triệu đồng. Trị tuyệt đối của trung bình sai số là 4 / 3 ≈ 1,3333, một đại lượng khác không phản ánh độ phân tán theo cùng cách.",
    ),
  ),
} satisfies Record<
  string,
  { calculation: ReadingExpansion; trace: ReadingExpansion }
>;
