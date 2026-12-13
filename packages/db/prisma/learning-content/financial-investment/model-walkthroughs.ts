import { p } from "../textbook-path/model";

export const investmentWalkthroughs: Readonly<
  Record<string, readonly [ReturnType<typeof p>, ReturnType<typeof p>]>
> = {
  objectives: [
    p(
      "Write the decision as an optimization problem",
      "Viết yêu cầu thành bài toán lựa chọn",
    ),
    p(
      "Let weights w describe how wealth is invested. A possible objective is to minimize expected shortfall against a real funding floor, rather than maximize nominal return. Constraints can require Σwᵢ = 1, wᵢ ≥ 0, a 40% issuer cap and enough cash at each dated liability. Changing the objective changes how feasible portfolios are ranked. Changing a constraint changes what can be included at all. Changing a benchmark only changes the comparator unless the mandate explicitly imposes a benchmark-relative limit. These are three different modifications.\n\n**Boundary:** An analyst may relax a limit only with authority. If no allocation meets the requirements, report which ones conflict and quantify the smallest material change instead of labelling the highest-return portfolio feasible.",
      "Gọi w là bộ tỷ trọng phân bổ vốn. Một mục tiêu có thể là giảm thiếu hụt kỳ vọng so với mức tài trợ thực tối thiểu, thay vì tối đa hóa tỷ suất danh nghĩa. Ràng buộc có thể gồm Σwᵢ = 1, wᵢ ≥ 0, một bên phát hành tối đa 40% và đủ tiền ở từng ngày đến hạn. Đổi mục tiêu làm đổi cách xếp hạng các danh mục khả thi. Đổi ràng buộc làm đổi nhóm danh mục được phép. Đổi chuẩn chỉ thay cách so sánh, trừ khi nhiệm vụ có giới hạn đặt theo chuẩn. Ba thay đổi này không giống nhau.\n\n**Giới hạn:** Chỉ được nới giới hạn khi đúng thẩm quyền. Nếu không có danh mục nào đạt yêu cầu, hãy chỉ ra các điều kiện mâu thuẫn và định lượng thay đổi nhỏ nhất có ý nghĩa, thay vì gọi danh mục sinh lời cao nhất là khả thi.",
    ),
  ],
  "risk-aversion": [
    p(
      "Derive the allocation and check the boundary",
      "Tìm tỷ trọng rồi kiểm tra điểm biên",
    ),
    p(
      "Insert E[R] = r_f + y(μ−r_f) and Var(R) = y²σ² into utility. The marginal change is μ−r_f−Ayσ²: expected compensation for another unit of risky exposure minus the extra variance penalty. With annual μ = 9%, r_f = 3%, σ = 20%, A = 3, the raw optimum is 0.06/(3×0.04) = 50%. If the mandate requires at least 60% cash, the maximum risky weight is 40%; the constrained optimum is exactly 40%. Test the sign of the derivative at the boundary instead of rounding an infeasible result.\n\nCash has a deterministic payoff in the model. A long bond or a foreign-currency deposit can have uncertain VND liquidation value, so neither automatically represents the r_f asset for a short funding horizon.",
      "Thay E[R] = r_f + y(μ−r_f) và Var(R) = y²σ² vào hàm hữu dụng. Thay đổi cận biên là μ−r_f−Ayσ²: phần bù kỳ vọng khi tăng tài sản rủi ro trừ phần phạt vì phương sai tăng. Với μ = 9%, r_f = 3%, σ = 20% theo năm và A = 3, nghiệm chưa ràng buộc là 0,06/(3×0,04) = 50%. Nếu phải giữ ít nhất 60% tiền, tỷ trọng rủi ro tối đa là 40%; nghiệm có ràng buộc là 40%. Xem dấu đạo hàm tại điểm biên thay vì làm tròn một nghiệm không khả thi.\n\nTiền trong mô hình có khoản thu chắc chắn. Trái phiếu dài hạn hoặc tiền gửi ngoại tệ có thể không bán hoặc quy đổi được theo giá VND biết trước, nên không mặc nhiên đại diện cho r_f khi kỳ chi trả ngắn.",
    ),
  ],
  "efficient-frontier": [
    p(
      "Choose the optimization criterion explicitly",
      "Chọn rõ tiêu chí tối ưu",
    ),
    p(
      "For N assets use expected return wᵀμ and variance wᵀΣw. A constrained frontier fixes a sequence of minimum returns and minimizes variance for each target, subject to the same budget and caps. The resulting points are comparable only when they use the same frequency, return definition and constraints. The global minimum-variance portfolio drops the return target. The tangency portfolio instead maximizes (wᵀμ−r_f)/√(wᵀΣw); it is the risky sleeve that generates the steepest feasible capital allocation line under the stated cash-rate assumption.\n\n**Check:** If adequate cash is mandatory, first establish the feasible risky weight relative to total wealth. Do not interpret the 28% FPT weight in the two-stock illustration as 28% of the whole fund. If the sleeve is 40% of total wealth, it translates to 0.28×0.40 = 11.2% of the total.",
      "Với N tài sản, kỳ vọng là wᵀμ và phương sai là wᵀΣw. Để dựng đường biên có ràng buộc, chọn một dãy mức tỷ suất tối thiểu rồi tìm phương sai thấp nhất cho từng mục tiêu, giữ nguyên điều kiện vốn và mức trần. Chỉ so các điểm khi cùng tần suất, cùng định nghĩa tỷ suất và cùng ràng buộc. Danh mục phương sai nhỏ nhất toàn cục bỏ mức tỷ suất mục tiêu. Danh mục tiếp tuyến lại tối đa hóa (wᵀμ−r_f)/√(wᵀΣw), tức tạo đường phân bổ vốn dốc nhất trong các phương án theo giả định lãi suất tiền đã cho.\n\n**Tự kiểm:** Nếu phải giữ đủ tiền, xác định trước nhóm tài sản rủi ro chiếm bao nhiêu tổng vốn. Tỷ trọng FPT 28% trong nhóm hai cổ phiếu không phải 28% vốn cả quỹ. Nếu nhóm rủi ro chiếm 40%, tỷ trọng FPT trên toàn quỹ chỉ là 0,28×0,40 = 11,2%.",
    ),
  ],
  "capm-and-pricing": [
    p(
      "From a slope estimate to a required return",
      "Từ hệ số hồi quy đến tỷ suất yêu cầu",
    ),
    p(
      "First estimate beta using matched daily observations. Next choose a risk-free rate and a forward-looking market premium in the same currency and at the same annual horizon. Beta is dimensionless: a beta of 1.04 applied to assumed annual r_f = 3% and premium = 6% gives a CAPM expected return of 9.24%. No annualization of beta is needed, but a beta estimated at another frequency can differ. The short Vietnam sample is useful to demonstrate the estimator; the 3% and 6% inputs are scenarios, not estimates derived from it.\n\n**Countercheck:** If the market rises 5% in a month, CAPM does not promise the stock will gain 9.24% or even move by exactly beta times 5%. That month has an intercept and a residual in the empirical return model; CAPM gives a conditional model-based required rate under its pricing assumptions.",
      "Trước hết ước lượng beta từ tỷ suất ngày ghép đúng. Sau đó chọn lãi suất phi rủi ro và phần bù thị trường hướng về tương lai, cùng đồng tiền và cùng kỳ hạn năm. Beta không có đơn vị: beta 1,04 nhân phần bù 6% rồi cộng r_f = 3% cho tỷ suất theo CAPM là 9,24%/năm. Không quy đổi beta bằng hệ số năm, nhưng ước lượng ở tần suất khác có thể cho beta khác. Mẫu Việt Nam ngắn chỉ để học cách ước lượng beta; 3% và 6% là giả định, không suy ra từ mẫu.\n\n**Đối chiếu:** Nếu thị trường tăng 5% trong một tháng, CAPM không hứa cổ phiếu tăng 9,24% hay đúng beta nhân 5%. Hồi quy thực nghiệm còn hệ số chặn và phần dư của tháng đó; CAPM cho tỷ suất theo giả định định giá.",
    ),
  ],
  "portfolio-duration": [
    p(
      "Reprice first, then compare the approximation",
      "Định giá lại rồi mới so với xấp xỉ",
    ),
    p(
      "Suppose an illustrative 100-face bond pays coupons of 5 each year and repays principal in year two. At 5% yield, the present values are 5/1.05 = 4.7619 and 105/(1.05²) = 95.2381, for price 100. Macaulay duration is (1×4.7619+2×95.2381)/100 ≈ 1.9524 years. With annual compounding, modified duration divides this by 1.05, giving 1.8594. A 100-basis-point rise implies a first-order price of 98.14. Exact repricing at 6% gives 98.17. Compare both figures before using duration for larger shocks.\n\nAt portfolio level, a VND 60m holding with duration 2 and a VND 40m holding with duration 7 produce weighted duration 4. For a common +1 percentage point shock, the first-order loss is about VND 4m. If only the second holding's curve node moves, the same model gives about VND 2.8m.",
      "Giả sử trái phiếu minh họa mệnh giá 100 trả lãi 5 mỗi năm, trả gốc cuối năm hai. Ở lợi suất 5%, hai giá trị hiện tại là 5/1,05 = 4,7619 và 105/(1,05²) = 95,2381; giá bằng 100. Duration Macaulay là (1×4,7619+2×95,2381)/100 ≈ 1,9524 năm. Nếu ghép lãi theo năm, duration điều chỉnh bằng kết quả chia 1,05, tức 1,8594. Khi lợi suất tăng 100 điểm cơ bản, xấp xỉ bậc nhất cho giá 98,14. Định giá lại đúng ở 6% cho 98,17. So hai kết quả trước khi áp dụng cho cú sốc lớn hơn.\n\nỞ cấp danh mục, 60 triệu đồng có duration 2 và 40 triệu đồng có duration 7 cho duration bình quân 4. Nếu cả hai lợi suất tăng 1 điểm phần trăm, lỗ xấp xỉ 4 triệu đồng. Nếu chỉ nút liên quan đến khoản thứ hai dịch chuyển, cùng mô hình cho mức lỗ khoảng 2,8 triệu đồng.",
    ),
  ],
  "bands-and-resets": [
    p(
      "Convert an alert into a funded order",
      "Từ cảnh báo đến lệnh có đủ tiền",
    ),
    p(
      "Distinguish three clocks: which close establishes the breach, when the manager decides, and when execution or settlement can occur. A backtest may not let the same final close both reveal the trigger and guarantee execution at that price. First calculate post-flow wealth and reserve fees. Then compute target holdings, compare with current values and check which sells fund which buys. A band breach is a rule input; it does not set the size or timing of the resulting order.\n\nCompare the full reset with a smaller order back to the boundary under the same cost assumptions. The first restores more of the strategic exposure. The latter can reduce immediate turnover but may be followed by a second alert if prices keep moving.",
      "Tách ba thời điểm: lúc biết giá đóng cửa gây vượt ngưỡng, lúc quyết định và lúc thực hiện hoặc thanh toán được. Khi kiểm định, không được vừa dùng giá đóng cửa cuối cùng để phát hiện tín hiệu vừa mặc định lệnh khớp ở chính giá đó. Trước hết tính tài sản sau dòng tiền và giữ lại phần phí. Sau đó tính giá trị mục tiêu, so với vị thế hiện tại và kiểm tra lệnh bán nào tài trợ lệnh mua nào. Vượt biên chỉ là đầu vào của quy tắc, chưa xác định quy mô hoặc thời điểm đặt lệnh.\n\nHãy so phương án về đúng mục tiêu với lệnh nhỏ hơn đưa tỷ trọng về mép biên dưới cùng giả định phí. Phương án đầu khôi phục nhiều hơn cơ cấu chiến lược. Phương án sau có thể giảm mua bán trước mắt nhưng dễ phát thêm cảnh báo nếu giá tiếp tục đi cùng hướng.",
    ),
  ],
  "brinson-fachler": [
    p(
      "Reconcile a two-sleeve period by hand",
      "Đối chiếu một kỳ có hai nhóm tài sản",
    ),
    p(
      "Use benchmark weights 50%/50% and returns 8%/2%, so R_B = 5%. Use portfolio weights 60%/40% and returns 9%/1%, so R_P = 5.8%. In the first sleeve, allocation is 0.10×(8%−5%) = +0.30 percentage points, selection is 0.50×(9%−8%) = +0.50 points and interaction is 0.10×(9%−8%) = +0.10 points. The second sleeve's effects are +0.30, −0.50 and +0.10 points. Totals are +0.60, 0.00 and +0.20 points, which reconcile to the observed +0.80 point gap.\n\nInterpret the neutral selection total alongside its offsetting positive and negative sleeve effects. For multi-period results, choose a stated linking method; a later withdrawal or market move can change weights as well as compounding.",
      "Chuẩn có tỷ trọng 50%/50% và tỷ suất 8%/2% nên R_B = 5%. Danh mục có tỷ trọng 60%/40% và tỷ suất 9%/1% nên R_P = 5,8%. Ở nhóm thứ nhất, phân bổ là 0,10×(8%−5%) = +0,30 điểm phần trăm, lựa chọn là 0,50×(9%−8%) = +0,50 điểm và tương tác là 0,10×(9%−8%) = +0,10 điểm. Nhóm thứ hai lần lượt là +0,30; −0,50 và +0,10 điểm. Tổng ba hiệu ứng là +0,60; 0,00 và +0,20 điểm, đúng với chênh lệch quan sát +0,80 điểm.\n\nLựa chọn bằng 0 ở cấp danh mục nhưng hai nhóm có tác động trái dấu và triệt tiêu. Khi xét nhiều kỳ, phải nêu phương pháp ghép; rút vốn hoặc biến động giá kỳ sau có thể làm đổi cả tỷ trọng lẫn cách ghép tăng trưởng.",
    ),
  ],
  "model-and-data-risk": [
    p(
      "Trace the risk budget back to the holdings",
      "Truy ngược ngân sách rủi ro về từng vị thế",
    ),
    p(
      "In a covariance model with σ_p = √(wᵀΣw) > 0, marginal volatility contribution is (Σw)ᵢ/σ_p. Multiplying by wᵢ gives each holding's component contribution; their sum is portfolio volatility. A 30% capital weight need not contribute 30% of risk. A hedge can have a negative component even though its own variance is positive.\n\nAn independent review checks the covariance date, whether any pair uses a different sample, and whether all contributions sum within rounding tolerance. Then stress the covariance or use a loss scenario. A covariance-based budget does not tell you how much cash can settle tomorrow or what the worst tail loss will be.",
      "Trong mô hình hiệp phương sai với σ_p = √(wᵀΣw) > 0, đóng góp cận biên vào độ biến động là (Σw)ᵢ/σ_p. Nhân với wᵢ cho phần rủi ro của từng vị thế; cộng lại phải bằng độ biến động danh mục. Tỷ trọng vốn 30% không nhất thiết tạo 30% rủi ro. Vị thế phòng hộ có thể đóng góp âm dù phương sai riêng dương.\n\nKiểm tra độc lập phải xem ngày của ma trận, các cặp có dùng khác tập ngày không và tổng đóng góp có khớp trong sai số làm tròn không. Sau đó thử ma trận bất lợi hơn hoặc lập kịch bản lỗ. Ngân sách dựa trên hiệp phương sai không cho biết tiền sẽ về bao nhiêu vào ngày mai hay tổn thất lớn nhất ở đuôi phân phối.",
    ),
  ],
};
