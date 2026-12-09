import { check } from "../r-returns-examples";
import { stats, work as w, type AppliedSection } from "./model";

const allocation = (a: number, b: number, end: number) =>
  `a <- ${a}\nb <- ${b}\nend <- ${end}`;
const frontier = (cap: number, target: number, end: number) =>
  `cap <- ${cap}\ntarget <- ${target}\nend <- ${end}`;
const tangency = (rf: number, cap: number, end: number) =>
  `rf <- ${rf}\ncap <- ${cap}\nend <- ${end}`;
const states = (start: number, n: number) => `start <- ${start}\nspan <- ${n}`;
const data = `stopifnot(!anyDuplicated(d$date))
d <- d[order(d$date), ]
R <- as.matrix(d[c("a_pct", "b_pct", "c_pct")])
stopifnot(all(is.finite(R)))`;
const grid = `W <- as.matrix(expand.grid(A = (0:20) / 20, B = (0:20) / 20))
W <- cbind(W, C = round(1 - rowSums(W), 8))
W <- W[apply(W, 1, function(w) all(w >= 0 & w <= cap + 1e-8)), , drop = FALSE]
stopifnot(nrow(W) > 0)
mu <- colMeans(R[seq_len(end), ])
S <- cov(R[seq_len(end), ])
m <- drop(W %*% mu)
s <- sqrt(rowSums((W %*% S) * W))`;

export const portfolios: AppliedSection = {
  key: "r-portfolios",
  file: "riverbank-portfolios.csv",
  fields: [
    "96 synthetic aligned months. a_pct, b_pct and c_pct are asset simple returns in percent, not prices. rf_pct is the reference monthly cash rate. All sample strategies are educational; transaction costs and taxes are not included unless stated.",
    "96 tháng giả lập đã căn. a_pct, b_pct, c_pct là lợi suất đơn tài sản theo phần trăm, không phải giá. rf_pct là tỷ lệ tiền mặt tham chiếu theo tháng. Mọi chiến lược chỉ để học; không tính phí giao dịch và thuế trừ khi nêu.",
  ],
  brief: [
    "A portfolio committee needs three tangible alternatives: lower variance, a return target within weight constraints, and a plan that avoids a large shortfall in selected stress scenarios. Estimate inputs together on matched dates and compare model sensitivities without calling a sample winner optimal forever.",
    "Hội đồng cần ba lựa chọn rõ: phương sai thấp, mục tiêu lợi suất trong ràng buộc trọng số và phương án tránh hụt lớn ở kịch bản sốc. Ước lượng trên cùng ngày rồi kiểm độ nhạy thay vì gọi phương án thắng mẫu là tối ưu mãi.",
  ],
  recipes: {
    covariance: {
      concept: [
        "Covariance measures how two centered return series move together; units here are squared percentage points. A covariance matrix puts variances on the diagonal. For weight vector w and sample covariance matrix Σ, portfolio variance is w′Σw. Off-diagonal terms count both A-B and B-A; omitting them erases diversification or common risk.",
        "Hiệp phương sai đo hai chuỗi lợi suất sau định tâm cùng biến động ra sao; đơn vị là điểm phần trăm bình phương. Ma trận hiệp phương sai đặt phương sai trên đường chéo. Với trọng số w và ma trận mẫu Σ, phương sai danh mục là w′Σw. Ngoài đường chéo có cả A-B và B-A; bỏ chúng sẽ mất đa dạng hóa hoặc rủi ro chung.",
      ],
      method: [
        "1. Align all three returns by month before taking means or covariances. Choose weights A and B and assign the remainder to C. Verify long-only weights are nonnegative and sum to one.\n2. Compute the covariance matrix on the chosen window. Calculate variance by the quadratic form and independently by `var(R %*% w)`.\n3. Compare the diagonal-only expression with total variance; the difference is the net covariance contribution. Take square root before reporting volatility.",
        "1. Căn ba lợi suất theo tháng trước khi lấy trung bình hay hiệp phương sai. Chọn trọng số A và B rồi giao phần còn lại cho C. Kiểm trọng số không bán khống không âm và tổng bằng một.\n2. Tính ma trận trên kỳ chọn. Tính phương sai theo dạng toàn phương và độc lập bằng `var(R %*% w)`.\n3. So cách chỉ lấy đường chéo với phương sai tổng; hiệu là đóng góp hiệp phương sai ròng. Lấy căn trước khi báo biến động.",
      ],
      read: [
        "The two total variances should agree. The diagonal-only number may be greater or smaller; it is a hypothetical independence-based calculation holding each marginal variance fixed.",
        "Hai phương sai tổng phải khớp. Số chỉ đường chéo có thể cao hoặc thấp hơn; đó là tính giả định độc lập, giữ phương sai riêng.",
      ],
      limits: [
        "Pairwise deletion can combine covariances estimated from incompatible samples. A covariance estimate is not a guarantee that correlations will stay fixed in stress.",
        "Xóa theo cặp có thể ghép hiệp phương sai từ mẫu không đồng nhất. Hiệp phương sai ước lượng không bảo đảm tương quan giữ nguyên khi sốc.",
      ],
      source: stats("cor", "R stats: Variance, covariance, and correlation"),
      code: `${data}
w <- c(a, b, 1 - a - b)
stopifnot(all(w >= -1e-10), abs(sum(w) - 1) < 1e-10)
X <- R[seq_len(end), ]
S <- cov(X)
v <- drop(t(w) %*% S %*% w)
show("Weights A / B / C", w)
show("Matrix / direct / diagonal-only variance", c(v, var(drop(X %*% w)), sum(w^2 * diag(S))))
show("Expected monthly return / SD (pp)", c(sum(colMeans(X) * w), sqrt(v)))`,
    },
    frontier: {
      concept: [
        "A portfolio is dominated if another feasible one offers at least as much expected return with no greater volatility, improving one of them. An efficient frontier is the set of undominated choices. This example searches a transparent 5-percentage-point weight grid and reports a constrained minimum-risk target solution. It approximates, rather than solves, the continuous problem.",
        "Danh mục bị lấn át nếu có phương án khả thi lợi suất kỳ vọng không thấp hơn và biến động không cao hơn, trong đó ít nhất một mặt tốt hơn. Biên hiệu quả là tập không bị lấn át. Ví dụ dò lưới trọng số mỗi 5 điểm phần trăm và báo phương án rủi ro thấp đạt mục tiêu có ràng buộc. Đây là xấp xỉ, không phải nghiệm liên tục.",
      ],
      method: [
        "1. Enumerate nonnegative A and B weights, make C the remainder and require every weight ≤ cap.\n2. Estimate μ and Σ from the first end months; map each feasible weight to sample mean w′μ and SD sqrt(w′Σw).\n3. Find both the global minimum SD on the grid and the minimum SD among portfolios with mean ≥ target. If there is no grid point at the target, print infeasibility instead of silently accepting less return.",
        "1. Liệt kê trọng số A, B không âm, cho C là phần dư và yêu cầu mọi trọng số ≤ cap.\n2. Ước μ và Σ từ end tháng đầu; ghép trọng số khả thi với trung bình w′μ và độ lệch chuẩn căn(w′Σw).\n3. Tìm cả phương án độ lệch chuẩn thấp nhất trên lưới và thấp nhất trong số đạt trung bình ≥ target. Nếu không có, báo bất khả thi thay vì âm thầm nhận lợi suất thấp hơn.",
      ],
      read: [
        "A target portfolio can coincide with the minimum-risk portfolio if the target is slack. Highest grid mean bounds feasible return in this approximation; grid spacing and the cap are part of the setup.",
        "Danh mục mục tiêu có thể trùng danh mục ít rủi ro nhất nếu mục tiêu lỏng. Trung bình cao nhất là cận lợi suất khả thi của xấp xỉ này; bước lưới và trần là một phần thiết lập.",
      ],
      limits: [
        "The estimated frontier is conditional on noisy historical means and covariance. Tighter constraints can protect against concentration but cannot magically improve the true opportunity set. Report the grid approximation and compare on later data.",
        "Biên ước lượng phụ thuộc trung bình và hiệp phương sai lịch sử có nhiễu. Ràng buộc chặt giúp tránh tập trung nhưng không tự cải thiện tập cơ hội thật. Báo xấp xỉ lưới và so trên dữ liệu sau.",
      ],
      source: stats("cor", "R stats: Covariance for mean–variance analysis"),
      code: `${data}
${grid}
j <- which.min(s)
valid <- which(m >= target)
show("Feasible weights / target-eligible weights", c(nrow(W), length(valid)))
show("Global minimum SD / highest mean (pp)", c(s[j], max(m)))
if (length(valid)) {
  k <- valid[which.min(s[valid])]
  show("Target weights A / B / C", W[k, ])
  show("Target portfolio mean / SD (pp)", c(m[k], s[k]))
} else show("Target", "infeasible on this grid")`,
    },
    tangency: {
      concept: [
        "The monthly Sharpe ratio is (expected monthly return − monthly cash return) divided by monthly standard deviation. It is unitless when quantities have matching horizons and percent scales. The best ratio is conditional on the feasible set and estimated inputs. In an unrestricted model with suitable positive normalization, the candidate risky weights are proportional to Σ⁻¹(μ−rf).",
        "Tỷ số Sharpe tháng là (lợi suất kỳ vọng tháng − tiền mặt tháng) chia độ lệch chuẩn tháng. Tỷ số không đơn vị nếu cùng kỳ và thang phần trăm. Tỷ số tốt nhất phụ thuộc tập khả thi và đầu vào ước lượng. Trong mô hình không ràng buộc với chuẩn hóa dương phù hợp, trọng số rủi ro ứng viên tỷ lệ Σ⁻¹(μ−rf).",
      ],
      method: [
        "1. Use the same feasible grid, monthly mean and covariance. Reject a near-zero volatility before dividing. Use rf in monthly percentage points; 0.16 means 0.16%, not 16%.\n2. Maximize the ratio on the grid. Separately solve the unrestricted linear system and normalize if the sum is positive. Compare constraints and ratios.\n3. Re-estimate carefully when the sample changes. A difference in apparently optimal weights can be caused by small mean errors, even with a stable covariance matrix.",
        "1. Dùng cùng lưới khả thi, trung bình và hiệp phương sai tháng. Loại biến động gần 0 trước chia. rf theo điểm phần trăm tháng; 0,16 là 0,16%, không phải 16%.\n2. Tối đa tỷ số trên lưới. Giải riêng hệ tuyến tính không ràng buộc rồi chuẩn hóa nếu tổng dương. So ràng buộc và tỷ số.\n3. Ước lại cẩn thận khi đổi mẫu. Sai số trung bình nhỏ có thể đổi trọng số tối ưu biểu kiến dù ma trận hiệp phương sai ổn định.",
      ],
      read: [
        "The best grid point is feasible for the requested cap. A negative or above-cap unrestricted weight makes that comparison diagnostic rather than implementable under these rules.",
        "Điểm lưới tốt nhất thỏa trần. Trọng số không ràng buộc âm hoặc vượt trần chỉ dùng chẩn đoán, không thể triển khai theo quy tắc.",
      ],
      limits: [
        "The analytical normalization is not attempted if its denominator is nonpositive or covariance ill-conditioned. Higher ex-post Sharpe does not establish superior future returns, and the sample exercise excludes turnover.",
        "Không chuẩn hóa giải tích nếu mẫu số không dương hoặc hiệp phương sai điều kiện kém. Sharpe quá khứ cao không chứng minh tương lai hơn; bài mẫu không tính vòng quay.",
      ],
      source: stats("cor", "R stats: Common-sample covariance"),
      code: `${data}
${grid}
stopifnot(all(s > 1e-8))
ratios <- (m - rf) / s
j <- which.max(ratios)
show("Grid weights A / B / C", W[j, ])
show("Grid mean / SD / Sharpe", c(m[j], s[j], ratios[j]))
x <- if (rcond(S) > 1e-8) drop(solve(S, mu - rf)) else rep(NA_real_, 3)
if (all(is.finite(x)) && sum(x) > 1e-8) {
  v <- x / sum(x)
  show("Unrestricted weights A / B / C", v)
  show("Unrestricted weight cap violations", sum(v < 0 | v > cap))
} else show("Unrestricted candidate", "not applicable")`,
    },
    regret: {
      concept: [
        "Regret in a scenario is the best feasible candidate payoff in that same scenario minus the chosen candidate's payoff. Minimax regret chooses the candidate whose worst such shortfall is smallest. It is different from choosing the highest average payoff or the least negative worst payoff; the comparator changes by scenario.",
        "Tiếc nuối trong một kịch bản là kết quả ứng viên khả thi tốt nhất cùng kịch bản trừ kết quả ứng viên đang xét. Minimax chọn ứng viên có hụt tệ nhất nhỏ nhất. Khác với chọn trung bình cao nhất hay kết quả xấu nhất ít âm nhất; mốc so thay đổi theo kịch bản.",
      ],
      method: [
        "1. Define three adjacent scenario blocks of equal length and three fixed feasible portfolios. Treat each block's arithmetic mean monthly return as its scenario payoff, not its compounded performance.\n2. Compute the matrix with rows as scenarios and columns as alternatives. Find the maximum within each row, then subtract each candidate from that row's best.\n3. Compare column maxima of those nonnegative shortfalls, retaining the exact scenario dates and alternatives in the report.",
        "1. Định ba đoạn kịch bản kế nhau cùng độ dài và ba danh mục khả thi cố định. Kết quả kịch bản là trung bình số học lợi suất tháng của đoạn, không phải lợi suất lũy kế.\n2. Lập ma trận dòng kịch bản, cột phương án. Tìm lớn nhất từng dòng rồi lấy mức tốt nhất trừ kết quả từng ứng viên.\n3. So cực đại theo cột của các mức hụt không âm; báo đúng ngày và tập phương án.",
      ],
      read: [
        "The worst regrets are in monthly percentage points relative to a feasible comparator in each scenario. A candidate can have small regret even when all candidates have negative absolute returns.",
        "Tiếc nuối tệ nhất theo điểm phần trăm tháng so với ứng viên khả thi trong từng kịch bản. Một danh mục có thể ít tiếc nuối dù mọi ứng viên đều có lợi suất âm.",
      ],
      limits: [
        "Changing block dates, length or feasible alternatives can change the ranking. The scenarios are not assigned probabilities and the metric does not predict investment performance.",
        "Đổi ngày, độ dài đoạn hay tập phương án có thể đổi thứ hạng. Không gán xác suất kịch bản và thước đo không dự báo hiệu quả đầu tư.",
      ],
      source: stats("cor", "R stats: Consistent sampling of return inputs"),
      code: `${data}
W <- rbind(balanced = c(.34, .33, .33), defensive = c(.15, .65, .20),
           growth = c(.65, .10, .25))
pay <- t(vapply(0:2, function(j) {
  i <- seq.int(start + j * span, start + (j + 1) * span - 1)
  stopifnot(max(i) <= nrow(R))
  drop(W %*% colMeans(R[i, ]))
}, numeric(3)))
best <- apply(pay, 1, max)
gap <- best - pay
worst <- apply(gap, 2, max)
show("Scenario best payoffs (pp)", best)
show("Worst regret: balanced / defensive / growth (pp)", worst)
show("Minimax candidate", rownames(W)[which.min(worst)])`,
    },
  },
  lessons: {
    brief: w(
      "covariance",
      ["Portfolio committee brief", "Yêu cầu hội đồng danh mục"],
      allocation(0.5, 0.2, 60),
      allocation(0.2, 0.5, 60),
      [
        "Compare portfolios on the same return panel.",
        "So danh mục trên cùng bảng lợi suất.",
      ],
      [
        "Weighting the second asset more can alter covariance contributions and expected mean. Reconcile both variance calculations.",
        "Tăng trọng số tài sản thứ hai có thể đổi hiệp phương sai và trung bình kỳ vọng. Đối chiếu hai cách tính phương sai.",
      ],
    ),
    "covariance-concept": w(
      "covariance",
      [
        "Compute risk using a covariance matrix",
        "Tính rủi ro bằng ma trận hiệp phương sai",
      ],
      allocation(0.4, 0.4, 72),
      allocation(0.65, 0.15, 72),
      [
        "A fully invested position can be diversified without having equal weights.",
        "Danh mục đầu tư hết vốn có thể đa dạng hóa mà không cần chia đều.",
      ],
      [
        "Compare the diagonal-only difference on the same sample. Its sign reflects the weighted cross terms.",
        "So hiệu với cách chỉ đường chéo trên cùng mẫu. Dấu phản ánh các thành phần chéo có trọng số.",
      ],
    ),
    "covariance-worked": w(
      "covariance",
      [
        "Reconcile direct and matrix variance",
        "Đối chiếu phương sai trực tiếp và ma trận",
      ],
      allocation(0.25, 0.55, 64),
      allocation(0.25, 0.55, 96),
      [
        "Extend rather than randomly resample the history.",
        "Mở rộng lịch sử chứ không lấy lại mẫu ngẫu nhiên.",
      ],
      [
        "Same weights do not imply same variance on a different time window. Direct and matrix estimates still match within each run.",
        "Cùng trọng số không cho cùng phương sai ở kỳ khác. Hai cách tính vẫn khớp trong từng lượt.",
      ],
    ),
    "covariance-practice": w(
      "covariance",
      ["Measure a concentration change", "Đo ảnh hưởng tăng tập trung"],
      allocation(0.3, 0.3, 70),
      allocation(0.85, 0.1, 70),
      [
        "Keep all three columns aligned while changing the weight of A.",
        "Giữ ba cột căn tháng khi đổi tỷ trọng A.",
      ],
      [
        "A concentrated allocation gives less influence to B and C's cross terms. Read volatility in monthly points, not variance units.",
        "Phân bổ tập trung giảm ảnh hưởng thành phần chéo của B, C. Đọc biến động theo điểm tháng, không phải phương sai.",
      ],
    ),
    reading: w(
      "tangency",
      [
        "Interpret return in excess of a matching cash rate",
        "Đọc lợi suất vượt tiền mặt cùng kỳ",
      ],
      tangency(0.16, 0.8, 64),
      tangency(0.28, 0.8, 64),
      [
        "Compare operations mandates with two monthly cash assumptions.",
        "So nhiệm vụ với hai giả định tiền mặt tháng.",
      ],
      [
        "A higher cash rate changes the numerator of every candidate ratio. It does not change the return vector or covariance.",
        "Lãi tiền mặt cao đổi tử số mọi ứng viên; không đổi vectơ lợi suất hay hiệp phương sai.",
      ],
    ),
    lab: w(
      "tangency",
      [
        "Lab: Compare choices under a concentration cap",
        "Thực hành: So lựa chọn dưới trần tập trung",
      ],
      tangency(0.16, 0.8, 64),
      tangency(0.16, 0.45, 64),
      [
        "The calculator isolates portfolio variance. The grid takes its square root and uses the resulting volatility as the denominator of the excess-return ratio.",
        "Công cụ cô lập phương sai danh mục. Lưới lấy căn rồi dùng độ biến động đó làm mẫu số tỷ số lợi suất vượt trội.",
      ],
      [
        "A tighter cap removes grid points. It cannot improve the highest sample ratio on the remaining subset.",
        "Trần chặt bỏ điểm khỏi lưới. Nó không thể tăng tỷ số mẫu tối đa trong tập con.",
      ],
    ),
    "frontier-concept": w(
      "frontier",
      ["Read the constrained opportunity set", "Đọc tập cơ hội có ràng buộc"],
      frontier(0.75, 0.65, 64),
      frontier(0.45, 0.65, 64),
      [
        "Compare feasible points in a mean-versus-volatility diagram.",
        "So điểm khả thi trên đồ thị trung bình–biến động.",
      ],
      [
        "The tighter cap cuts off concentrated allocations. The exact tradeoff depends on the retained means and volatilities.",
        "Trần chặt cắt lựa chọn tập trung. Đánh đổi cụ thể phụ thuộc các trung bình và độ biến động còn lại.",
      ],
    ),
    "frontier-worked": w(
      "frontier",
      [
        "Find a lowest-risk point that reaches a return target",
        "Tìm điểm ít rủi ro nhất đạt mục tiêu lợi suất",
      ],
      frontier(0.75, 0.4, 64),
      frontier(0.75, 0.65, 64),
      [
        "A target is a lower bound, not necessarily the selected mean.",
        "Mục tiêu là cận dưới, không nhất thiết là trung bình được chọn.",
      ],
      [
        "A higher target cannot reduce the minimum risk among target-eligible points. If the grid is infeasible, report that directly.",
        "Mục tiêu cao không thể giảm rủi ro tối thiểu trong số điểm đạt. Nếu lưới không có nghiệm, báo rõ.",
      ],
    ),
    "frontier-practice": w(
      "frontier",
      [
        "Reject an infeasible return demand",
        "Bác mục tiêu lợi suất bất khả thi",
      ],
      frontier(0.6, 0.45, 72),
      frontier(0.6, 5, 72),
      [
        "The analyst is asked for 5% monthly mean with tight allocation restrictions.",
        "Chuyên viên được yêu cầu trung bình tháng 5% với hạn chế phân bổ chặt.",
      ],
      [
        "If the target exceeds the maximum feasible sample mean, there is no grid solution. Do not loosen constraints without disclosing it.",
        "Nếu mục tiêu cao hơn trung bình khả thi cực đại thì không có nghiệm trên lưới. Không nới ràng buộc mà không nói.",
      ],
    ),
    "tangency-concept": w(
      "tangency",
      [
        "Optimize the monthly risk-adjusted ratio",
        "Tối ưu tỷ số điều chỉnh rủi ro theo tháng",
      ],
      tangency(0.16, 0.65, 64),
      tangency(0.21, 0.65, 64),
      [
        "Hold the same opportunity set; change only the risk-free convention.",
        "Giữ tập cơ hội; chỉ đổi tỷ lệ phi rủi ro.",
      ],
      [
        "Any change in best weights comes from candidate ratios responding differently when a higher cash rate is subtracted.",
        "Trọng số tốt nhất có thể đổi vì các tỷ số phản ứng khác nhau khi trừ lãi tiền cao hơn.",
      ],
    ),
    "tangency-worked": w(
      "tangency",
      [
        "Assess feasibility of an unrestricted solution",
        "Kiểm tính khả thi của nghiệm không ràng buộc",
      ],
      tangency(0.16, 0.85, 64),
      tangency(0.16, 0.55, 64),
      [
        "A computed weight vector can violate a constraint even when it sums to one.",
        "Vectơ trọng số tính ra có thể vi phạm dù tổng bằng một.",
      ],
      [
        "The unrestricted candidate itself ignores the cap. Only the counted violations, and the best grid weights, react to the cap.",
        "Ứng viên không ràng buộc không dùng trần. Chỉ số vi phạm và nghiệm lưới phản ứng với trần.",
      ],
    ),
    "tangency-practice": w(
      "tangency",
      [
        "Measure sensitivity to estimated means",
        "Đo độ nhạy với trung bình ước lượng",
      ],
      tangency(0.16, 0.75, 52),
      tangency(0.16, 0.75, 80),
      [
        "The longer history changes both inputs and may alter the best observed mix.",
        "Lịch sử dài hơn đổi cả hai đầu vào và có thể đổi phân bổ tốt nhất.",
      ],
      [
        "Compare the weights and their measured ratios, but do not score one fit against another's training covariance as if it were held-out evidence.",
        "So trọng số và tỷ số đo được nhưng không dùng hiệp phương sai huấn luyện của cách kia như bằng chứng ngoài mẫu.",
      ],
    ),
    practice: w(
      "regret",
      [
        "Choose explicit scenarios and payoff units",
        "Chọn kịch bản và đơn vị kết quả rõ ràng",
      ],
      states(12, 12),
      states(36, 12),
      [
        "Use three distinct blocks to represent differing realized conditions.",
        "Dùng ba đoạn riêng cho điều kiện thực hiện khác nhau.",
      ],
      [
        "The best possible payoff can differ by state. If the minimax winner changes, describe which scenario definition changed.",
        "Mức tốt nhất có thể khác theo trạng thái. Nếu phương án minimax đổi, ghi rõ định nghĩa kịch bản nào đổi.",
      ],
    ),
    "r-trace": w(
      "covariance",
      [
        "Trace matrix dimensions and variance units",
        "Theo vết kích thước ma trận và đơn vị phương sai",
      ],
      allocation(0.45, 0.35, 56),
      allocation(0.35, 0.45, 56),
      [
        "Return panel rows are months, columns are assets; multiplying by w produces one return per month.",
        "Bảng lợi suất có dòng là tháng, cột là tài sản; nhân w ra một lợi suất mỗi tháng.",
      ],
      [
        "Swapping weights changes the portfolio vector but not the covariance input. The scalar quadratic form remains in squared units.",
        "Hoán đổi trọng số đổi vectơ danh mục nhưng không đổi ma trận đầu vào. Dạng toàn phương vô hướng vẫn ở đơn vị bình phương.",
      ],
    ),
    "r-code": w(
      "covariance",
      [
        "Code a portfolio risk calculation with a cross term",
        "Viết phép tính rủi ro danh mục có thành phần chéo",
      ],
      allocation(0.5, 0.5, 64),
      allocation(0.8, 0.2, 64),
      [
        "Two nonzero weights still require their covariance term.",
        "Hai trọng số khác 0 vẫn cần thành phần hiệp phương sai.",
      ],
      [
        "A third asset with zero weight contributes nothing, but the A-B cross term can remain material.",
        "Tài sản ba trọng số 0 không đóng góp, nhưng thành phần A-B vẫn có thể đáng kể.",
      ],
    ),
    "regret-concept": w(
      "regret",
      [
        "Calculate shortfall from each scenario's feasible best",
        "Tính hụt so với mức tốt nhất từng kịch bản",
      ],
      states(1, 20),
      states(25, 20),
      [
        "Compare to the scenario best, not a single all-period winner.",
        "So với mức tốt nhất theo kịch bản, không so một ứng viên thắng toàn kỳ.",
      ],
      [
        "A portfolio need not win any scenario to minimize maximum regret. Check the largest shortfall for each column.",
        "Danh mục không cần thắng kịch bản nào để có tiếc nuối cực đại nhỏ nhất. Kiểm mức hụt lớn nhất từng cột.",
      ],
    ),
    "regret-worked": w(
      "regret",
      [
        "Judge whether one stress block drives the choice",
        "Xem một đoạn sốc có chi phối lựa chọn không",
      ],
      states(55, 14),
      states(55, 9),
      [
        "Shortening blocks changes how much each extreme month contributes.",
        "Rút ngắn đoạn đổi mức đóng góp của tháng cực đoan.",
      ],
      [
        "The ranking is conditional on the scenario design. A different ranking is a prompt to report the tradeoff and investigate data coverage.",
        "Thứ hạng phụ thuộc thiết kế kịch bản. Nếu đổi hạng, trình bày đánh đổi và kiểm độ phủ.",
      ],
    ),
    "regret-practice": w(
      "regret",
      [
        "Compare choices without inventing scenario probabilities",
        "So lựa chọn không tự đặt xác suất kịch bản",
      ],
      states(10, 8),
      states(70, 8),
      [
        "Assume no credible probability for the three selected blocks.",
        "Giả sử không có xác suất đáng tin cho ba đoạn.",
      ],
      [
        "Minimax does not average the payoffs as if equally likely. It summarizes the largest opportunity loss in exactly the listed states.",
        "Minimax không lấy trung bình như thể xác suất bằng nhau. Nó tóm tắt hụt cơ hội lớn nhất trong đúng các trạng thái xét.",
      ],
    ),
    "decision-memo": w(
      "frontier",
      [
        "Recommend a constrained shortlist, not a universal optimum",
        "Khuyến nghị danh sách rút gọn thay vì tối ưu chung",
      ],
      frontier(0.7, 0.55, 64),
      frontier(0.5, 0.55, 80),
      [
        "Write a memo describing target feasibility, estimation dates and a later robustness check.",
        "Viết ghi chú về khả thi mục tiêu, ngày ước lượng và kiểm vững kỳ sau.",
      ],
      [
        "Two assumptions changed here: cap and training length. Isolate one at a time before attributing the difference, then use a fresh period to evaluate.",
        "Hai giả định đổi: trần và độ dài huấn luyện. Cô lập từng điều trước khi quy nguyên nhân, rồi đánh giá trên kỳ mới.",
      ],
    ),
  },
  check: check(
    [
      "Compute variance including both covariance terms for these two weights.",
      "Tính phương sai gồm cả hai thành phần chéo với hai trọng số.",
    ],
    "w <- c(.6, .4)\nS <- matrix(c(4, 1, 1, 9), 2)",
    'cat(round(answer, 4), "\\n")',
    "3.36",
    "drop(t(w) %*% S %*% w)",
  ),
  figure: {
    lesson: "frontier-concept",
    description: [
      "Feasible grid allocations in mean–volatility space. The horizontal line is the required return; the marked leftmost eligible point is the grid choice.",
      "Các phân bổ khả thi trong không gian trung bình–biến động. Đường ngang là lợi suất yêu cầu; điểm đánh dấu xa trái trong nhóm đủ điều kiện là lựa chọn lưới.",
    ],
    code: `plot(s, m, pch = 19, col = "#306582", xlab = "Monthly SD (%)",
     ylab = "Mean monthly return (%)", main = "Feasible portfolios under a weight cap")
abline(h = target, col = "#a6462c", lty = 2)
if (length(valid)) points(s[k], m[k], pch = 1, cex = 1.7, lwd = 2, col = "#a6462c")`,
  },
};
