import { p } from "../textbook-path/model";

export const investmentFoundations = {
  mandate: p(
    "A mandate translates preferences into decisions a manager is permitted to take. Separate **objective** (the outcome owed to the investor), **beliefs** (why an approach might work), **constraints** (what is not permitted), and **delegation** (who can act). A return target alone defines none of the others. Stating a benchmark defines a comparison, not a minimum return.",
    "Bản nhiệm vụ đầu tư chuyển mong muốn của chủ vốn thành phạm vi quyết định mà người quản lý được phép thực hiện. Tách **mục tiêu** (kết quả cần đạt), **quan điểm đầu tư** (vì sao một cách làm có thể hiệu quả), **ràng buộc** (điều không được vi phạm) và **phân quyền** (ai được quyết định). Chỉ nêu tỷ suất mục tiêu không đủ. Chỉ số chuẩn dùng để so sánh chứ không phải mức sinh lời tối thiểu.",
  ),
  objectives: p(
    "Set the numeraire, horizon and loss measure before budgeting risk. A nominal VND target, a real spending target and a target relative to liabilities are different objectives. Standard deviation treats large gains and losses symmetrically; a shortfall measure asks about missing a specified amount or date. Specify whether hard limits apply to a scenario loss or to an estimated probability of that loss.",
    "Chốt đồng tiền báo cáo, kỳ đánh giá và thước đo tổn thất trước khi phân bổ rủi ro. Mục tiêu danh nghĩa bằng VND, sức mua thực và khả năng trang trải nghĩa vụ là ba mục tiêu khác nhau. Độ lệch chuẩn đối xử như nhau với biến động tăng và giảm; chỉ tiêu thiếu hụt xem có thiếu tiền so với số cần chi hoặc ngày đến hạn không. Nêu rõ giới hạn áp dụng cho khoản lỗ trong một kịch bản hay xác suất ước tính xảy ra khoản lỗ đó.",
  ),
  constraints: p(
    "Test feasibility before comparing utility. Write liquidity as dated cash available net of commitments, concentration as a weight limit, and investment eligibility as a set of allowed assets. A high forecast cannot cure an infeasible position. A restriction that binds at the optimum is not necessarily the one that matters most in stress: repeat the feasibility test with changed prices or settlement dates.",
    "Kiểm tra danh mục có khả thi trước khi so mức độ hấp dẫn. Biểu diễn thanh khoản bằng tiền có thể dùng theo ngày sau khi trừ nghĩa vụ, giới hạn tập trung bằng mức trần tỷ trọng và phạm vi đầu tư bằng danh sách tài sản được phép. Tỷ suất dự báo cao không bù được vi phạm. Ràng buộc đang chạm ngưỡng ở phương án tối ưu chưa chắc là ràng buộc quan trọng nhất khi thị trường căng thẳng.",
  ),
  benchmark: p(
    "Distinguish an **objective benchmark** for funding success, a **policy reference** representing strategic exposures, and an **implementation benchmark** for a particular mandate. One index cannot necessarily serve all three. Before comparing, align opportunity set, calendar, currency, rebalancing convention and price versus total returns. Fix the comparison in advance; replacing it after observing performance changes the question.",
    "Phân biệt **chuẩn mục tiêu** để đo khả năng đáp ứng nghĩa vụ, **chuẩn chính sách** đại diện cho cơ cấu đầu tư chiến lược và **chuẩn thực thi** cho một nhiệm vụ cụ thể. Một chỉ số không nhất thiết làm được cả ba việc. Trước khi so sánh, thống nhất phạm vi tài sản, lịch, đồng tiền, cách tái cân bằng và tỷ suất giá hay toàn phần. Chốt chuẩn trước khi thấy kết quả.",
  ),
  governance: p(
    "Write policy as an operating specification: owner, threshold, observation frequency, authorized response, escalation and review date. Distinguish a policy change from an exception with a expiry date. If actual weights drift after a market move, the immediate question is whether to apply an existing rule, not whether to rewrite the investment objective.",
    "Viết chính sách sao cho áp dụng được: người phụ trách, ngưỡng, tần suất đo, quyết định được phép, cấp cần báo cáo và ngày rà soát. Tách thay đổi chính sách khỏi ngoại lệ có ngày hết hiệu lực. Khi thị trường làm tỷ trọng lệch, việc trước tiên là xem quy tắc hiện hành yêu cầu gì, không phải viết lại mục tiêu.",
  ),
  "holding-return": p(
    "**Price return** divides the price change by starting price; **holding-period total return** also counts distributions over the same interval. A provider's adjusted close may proxy a reinvested series, but is not an executable quote. Do not add cash dividends again to a return that already embeds them. Comparing real purchasing power requires dividing the nominal growth factor by the inflation factor over the same dates.",
    "**Tỷ suất theo giá** lấy chênh lệch giá chia giá đầu kỳ; **tỷ suất toàn phần trong kỳ nắm giữ** tính thêm khoản phân phối trong kỳ. Giá điều chỉnh của nhà cung cấp có thể đại diện cho chuỗi tái đầu tư, nhưng không phải giá khớp lệnh. Không cộng thêm cổ tức nếu tỷ suất đã phản ánh khoản đó. Muốn so sức mua, chia hệ số tăng danh nghĩa cho hệ số tăng mức giá trong cùng kỳ.",
  ),
  "compound-return": p(
    "Use arithmetic mean for the average one-period outcome and geometric mean for the constant rate that reaches observed final wealth. For returns +20% and −20%, wealth is 1.20 × 0.80 = 0.96, not 1.00. Report −4% cumulatively or about −2.02% per period. Scaling daily volatility by √252 is conditional on the dependence structure and variance being sufficiently stable; it is not part of compounding.",
    "Dùng trung bình cộng để mô tả kết quả bình quân một kỳ, trung bình nhân để tìm mức sinh lời đều tạo ra đúng tài sản cuối kỳ. Với +20% rồi −20%, tài sản còn 1,20 × 0,80 = 0,96, không phải 1,00. Lỗ lũy kế 4%, tương đương khoảng 2,02% mỗi kỳ. Khi quy đổi độ biến động ngày bằng √252, cần xét sự phụ thuộc qua thời gian và độ ổn định của phương sai; đó không phải quy tắc ghép tỷ suất.",
  ),
  distribution: p(
    "A historical return distribution samples what happened. A scenario distribution is an explicit model: states must be mutually exclusive and exhaustive, weights nonnegative and summing to one. Distinguish conditional expectations under a scenario from estimates using time-series observations. A single period with weak liquidity can fatten the lower tail without moving average return much.",
    "Phân phối lịch sử mô tả số liệu đã quan sát. Phân phối theo kịch bản là mô hình do người phân tích đặt: các trạng thái không chồng lấn, không bỏ sót, xác suất không âm và cộng bằng một. Tách kỳ vọng có điều kiện trong từng kịch bản khỏi ước lượng từ chuỗi thời gian. Một đợt thiếu thanh khoản có thể làm tăng rủi ro lỗ lớn dù tỷ suất trung bình ít thay đổi.",
  ),
  "capital-allocation": p(
    "With fraction y in a fixed risky sleeve and the rest in deterministic cash, expected return is r_f + y(μ−r_f) and volatility is |y|σ. For 0 ≤ y ≤ 1 the slope in risk–return space is the risky sleeve's Sharpe ratio. A different borrowing rate produces a kink beyond y = 1. Cash needed for obligations is a constraint; cash held because of risk aversion is a choice.",
    "Nếu đầu tư tỷ lệ y vào một danh mục rủi ro cố định và phần còn lại vào tiền có lãi suất chắc chắn, kỳ vọng là r_f + y(μ−r_f), độ biến động là |y|σ. Khi 0 ≤ y ≤ 1, độ dốc trên đồ thị là hệ số Sharpe của danh mục rủi ro. Nếu lãi vay khác lãi tiền gửi, đường gãy tại y = 1. Giữ tiền để trả nghĩa vụ là ràng buộc; giữ tiền vì ngại rủi ro là lựa chọn.",
  ),
  "risk-aversion": p(
    "For the mean–variance objective U = E[R] − A Var(R)/2, the unconstrained risky fraction is (μ−r_f)/(Aσ²) when A > 0 and σ > 0. Check the derivative and then the allowed interval. Doubling A halves the interior allocation, but not necessarily the feasible choice when a cap binds. Utility here is a ranking model, not VND and not a universal description of tail aversion.",
    "Với hàm U = E[R] − A Var(R)/2, tỷ trọng rủi ro khi chưa xét ràng buộc là (μ−r_f)/(Aσ²) nếu A > 0 và σ > 0. Dùng đạo hàm để tìm nghiệm, sau đó kiểm tra miền được phép. Gấp đôi A làm nghiệm nội bộ giảm một nửa nhưng không nhất thiết làm tỷ trọng thực tế giảm một nửa khi bị chặn bởi mức trần. U dùng để xếp hạng phương án, không có đơn vị đồng và không mô tả mọi dạng ngại tổn thất lớn.",
  ),
  "shared-risk": p(
    "The portfolio can diversify exposures, not labels. Holding three stocks from different industries can still load on the same broad market, rates or currency shock. The number of positions summarizes neither the strength of co-movement nor the days on which it matters. Estimate normal covariance, then separately test a rise in common exposure under stress.",
    "Danh mục phân tán nguồn chịu rủi ro, không chỉ phân tán tên mã. Ba cổ phiếu khác ngành vẫn có thể cùng nhạy với thị trường, lãi suất hoặc tỷ giá. Số mã không cho biết mức đồng biến hay những phiên mà đồng biến gây tổn thất lớn. Ước tính hiệp phương sai trong điều kiện thông thường rồi thử riêng kịch bản các khoản cùng giảm mạnh hơn.",
  ),
  covariance: p(
    "Compute sample covariance from paired, centered returns, not from price levels that can trend together. Read the diagonal of Σ as individual variances and the off-diagonal as cross-asset covariances. Pairwise deletion can create entries estimated over different samples and a matrix that is not positive semidefinite. For the lab, use one common date intersection and compare CORREL with COVARIANCE.S/(STDEV.S × STDEV.S).",
    "Tính hiệp phương sai mẫu từ các cặp tỷ suất đã trừ trung bình, không dùng mức giá có thể cùng tăng theo thời gian. Đường chéo của Σ chứa phương sai từng mã, ngoài đường chéo là hiệp phương sai từng cặp. Bỏ ngày thiếu riêng theo từng cặp dễ làm các ô dựa trên mẫu khác nhau và ma trận không còn nửa xác định dương. Trong bài thực hành, dùng một tập ngày chung rồi kiểm tra CORREL với COVARIANCE.S/(STDEV.S × STDEV.S).",
  ),
  "feasible-mixes": p(
    "Use the budget equation first: the two long-only weights are w and 1−w, with 0 ≤ w ≤ 1. Weighted expected returns are linear, but risk includes a cross-product. With σ_A = 20%, σ_B = 10%, equal weights and zero correlation, volatility is √(0.25×0.20² + 0.25×0.10²) ≈ 11.18%, not 15%. Setting correlation to +1 brings it to 15%.",
    "Bắt đầu từ điều kiện dùng hết vốn: nếu không bán khống, hai tỷ trọng là w và 1−w với 0 ≤ w ≤ 1. Kỳ vọng tỷ suất là tổng có trọng số, còn rủi ro có thêm tích chéo. Với σ_A = 20%, σ_B = 10%, chia vốn đều và tương quan bằng 0, độ biến động khoảng 11,18%, không phải 15%. Đổi tương quan lên +1 thì độ biến động mới bằng 15%.",
  ),
  "efficient-frontier": p(
    "Build the **feasible set** from every allowable weight combination. A point is dominated if an alternative has at least as much expected return and no more volatility, with one strict improvement. In two assets the raw minimum-variance weight on A is (σ_B²−c)/(σ_A²+σ_B²−2c), with c the covariance. Clamp it to the permitted interval, and if the denominator is zero compare the endpoint outcomes. The maximum-Sharpe point answers a different question; a plotted grid approximates that point, not an exact continuous optimizer.",
    "Tập **danh mục khả thi** gồm mọi tổ hợp tỷ trọng được phép. Một danh mục kém hơn nếu có phương án khác cho tỷ suất kỳ vọng không thấp hơn và độ biến động không cao hơn, đồng thời tốt hơn hẳn ở một tiêu chí. Với hai tài sản, tỷ trọng A có phương sai thấp nhất khi chưa giới hạn là (σ_B²−c)/(σ_A²+σ_B²−2c), với c là hiệp phương sai. Nếu cần, đưa tỷ trọng về khoảng được phép; nếu mẫu số bằng 0, so các điểm biên. Điểm Sharpe cao nhất trả lời câu hỏi khác và dò trên lưới chỉ cho nghiệm gần đúng.",
  ),
  "assumption-stress": p(
    "An optimizer faithfully exploits noise in the inputs. Compare weights under modest changes in expected returns and correlations before selecting a solution. Weight caps control concentration; shrinkage instead changes the covariance estimate by pulling it toward a simpler target. Equal weight is a useful reference because it does not require an estimate of expected returns. Never use test observations to choose the winning rule.",
    "Bộ tối ưu có thể tận dụng cả nhiễu trong đầu vào. Trước khi chọn phương án, thử đổi nhẹ kỳ vọng tỷ suất và tương quan rồi so tỷ trọng. Giới hạn tỷ trọng giảm tập trung; phương pháp co rút lại điều chỉnh ước lượng ma trận hiệp phương sai về một cấu trúc đơn giản hơn. Chia đều vốn là mốc so sánh hữu ích vì không cần dự báo tỷ suất. Không dùng các phiên kiểm tra để chọn quy tắc thắng.",
  ),
  "single-index-model": p(
    "The fitted line explains co-movement, not fair value. Regress the security's return on a matched market return, with an intercept. β = Cov(R_i,R_M)/Var(R_M) with consistent sample conventions and nonzero market variance. Identical betas do not imply identical total volatility: the residuals can differ. Report sample dates, frequency, proxy, slope and uncertainty together.",
    "Đường hồi quy mô tả mức đồng biến, không cho biết giá hợp lý. Hồi quy tỷ suất cổ phiếu theo tỷ suất thị trường cùng ngày, có hệ số chặn. β = Cov(R_i,R_M)/Var(R_M) khi dùng cùng quy ước mẫu và phương sai thị trường khác 0. Hai cổ phiếu cùng beta có thể khác độ biến động vì phần dư khác nhau. Khi báo cáo, ghi cả kỳ mẫu, tần suất, chỉ số đại diện, hệ số dốc và độ bất định.",
  ),
  "capm-and-pricing": p(
    "The security market line prices **systematic** risk in equilibrium: E[R_i] = r_f + β_i(E[R_M]−r_f). Its horizontal axis is beta, unlike the capital allocation line's volatility axis. Expected market premium is an input, not the most recent realized index return. A historical regression intercept is not a directly observed departure from equilibrium; benchmark, costs and estimation uncertainty matter.",
    "Đường thị trường chứng khoán định giá rủi ro **hệ thống** ở trạng thái cân bằng: E[R_i] = r_f + β_i(E[R_M]−r_f). Trục ngang là beta, khác với trục độ biến động của đường phân bổ vốn. Phần bù rủi ro thị trường kỳ vọng là đầu vào, không phải tỷ suất chỉ số vừa quan sát. Hệ số chặn hồi quy quá khứ không trực tiếp chứng minh cổ phiếu lệch giá cân bằng; phải xét chuẩn so sánh, chi phí và sai số ước lượng.",
  ),
  "factor-loadings": p(
    "Distinguish a **factor realization** on a specific date, a **loading** that measures sensitivity, and a **factor premium** expected over an investment horizon. A realized contribution is loading × factor realization under a specified regression convention. Correlated regressors can make separate loadings imprecise even if the combined prediction fits. Economic rationale and a comparable proxy matter more than a convenient factor label.",
    "Phân biệt **giá trị nhân tố quan sát** ở một ngày, **hệ số nhạy** của danh mục và **phần bù nhân tố kỳ vọng** trong kỳ đầu tư. Theo một quy ước hồi quy cụ thể, đóng góp đã quan sát bằng hệ số nhạy nhân giá trị nhân tố. Các biến giải thích tương quan mạnh có thể làm ước lượng từng hệ số thiếu chính xác dù mô hình khớp khá tốt. Cần giải thích cơ chế kinh tế và chọn biến đại diện thích hợp, không chỉ đặt tên.",
  ),
  "tracking-error": p(
    "Create the active series d_t = R_{p,t} − R_{b,t} before computing its sample standard deviation. Active risk is not portfolio volatility minus benchmark volatility. If the same constant is added to the portfolio return every period, active mean rises but tracking error does not. Ex ante risk uses exposures and a risk model; ex post tracking error uses realized, matched differences.",
    "Lập chuỗi chênh lệch d_t = R_{p,t} − R_{b,t} trước khi tính độ lệch chuẩn mẫu. Rủi ro chủ động không phải độ biến động danh mục trừ độ biến động chuẩn. Cộng cùng một hằng số vào tỷ suất danh mục ở mọi kỳ làm tỷ suất vượt chuẩn bình quân tăng nhưng không đổi tracking error. Đo trước dùng độ nhạy và mô hình rủi ro; đo sau dùng các chênh lệch quan sát cùng kỳ.",
  ),
  "appraising-alpha": p(
    "Alpha is model- and period-specific. An omitted factor can move the intercept; one exceptional month can move both slope and mean. Distinguish the point estimate from a confidence interval and check subperiod stability. A positive net active return, a fitted positive alpha and evidence that skill will persist are three different claims.",
    "Alpha phụ thuộc mô hình và giai đoạn. Bỏ sót nhân tố có thể làm hệ số chặn đổi; một tháng đặc biệt có thể làm đổi cả hệ số dốc lẫn trung bình. Tách ước lượng điểm khỏi khoảng tin cậy và kiểm tra độ ổn định theo từng giai đoạn. Vượt chuẩn sau phí, alpha ước tính dương và năng lực có thể lặp lại là ba nhận định khác nhau.",
  ),
} as const;
