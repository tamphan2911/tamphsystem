import { check } from "../r-returns-examples";
import { stats, work as w, type AppliedSection } from "./model";

const regime = (cut: number, train: number) =>
  `cut <- ${cut}\ntrain <- ${train}`;
const weights = (a: number, p: number, reverse = false) =>
  `weight_a <- ${a}\np <- ${p}\nreverse <- ${reverse ? "TRUE" : "FALSE"}`;
const gmm = (n: number, z: number) => `n <- ${n}\nweight_z2 <- ${z}`;
const garch = (a: number, b: number, last: number) =>
  `alpha <- ${a}\nbeta <- ${b}\nlast <- ${last}`;

export const volatility: AppliedSection = {
  key: "r-volatility",
  file: "riverbank-volatility.csv",
  fields: [
    "160 ordered synthetic sessions. shock_pct is asset A's one-day innovation in percentage points, assumed to have zero conditional mean. second_pct is asset B's same-day return; stress_idx is a close-of-day score on an arbitrary scale. z1 and z2 are simulated instruments for x and y in a separate estimation exercise, not market predictors.",
    "160 phiên giả lập theo thứ tự. shock_pct là nhiễu một ngày của A theo điểm phần trăm, giả định kỳ vọng có điều kiện bằng 0. second_pct là lợi suất B cùng ngày; stress_idx là điểm cuối ngày theo thang quy ước. z1 và z2 là công cụ giả lập cho x và y trong bài ước lượng riêng, không phải biến dự báo thị trường.",
  ],
  brief: [
    "Compare regime-based risk and conditional variance with assumptions stated upfront. Reconcile portfolio loss using common scenarios, and use a separate simulated identification exercise to learn how weighting changes a generalized method of moments fit.",
    "So rủi ro theo chế độ và phương sai có điều kiện với giả định ghi trước. Đối chiếu tổn thất danh mục từ kịch bản chung và dùng bài nhận dạng giả lập riêng để học cách trọng số ảnh hưởng ước lượng mô men tổng quát.",
  ],
  recipes: {
    regimes: {
      concept: [
        "A threshold regime model assigns each target observation to a state using an observable score and a cutoff. A high-stress label is a rule, not proof of an unobserved economic regime. To make a variance forecast for day t, use the stress score at t−1, not the close at t. Under a zero conditional mean, mean squared innovations estimate conditional second moments.",
        "Mô hình ngưỡng gán mỗi quan sát đích vào chế độ từ điểm quan sát được và ngưỡng. Nhãn căng thẳng là quy tắc, không chứng minh trạng thái kinh tế ẩn. Dự báo phương sai ngày t dùng điểm t−1, không lấy cuối ngày t. Với kỳ vọng có điều kiện bằng 0, trung bình bình phương nhiễu ước mô men bậc hai có điều kiện.",
      ],
      method: [
        "1. Shift the close-of-day score back one row in the feature table so each target sees only yesterday's score. Omit the first target because its lag is unavailable.\n2. Split by row date. Estimate a mean square for each state on training and require at least 10 training rows in each. Compute a pooled mean square as a benchmark.\n3. Forecast test mean squares from the fixed training estimates, and compare mean absolute error relative to the realized squared shock on the same test dates.",
        "1. Dịch điểm cuối ngày sang cột trễ một kỳ để đích chỉ biết điểm hôm trước. Bỏ đích đầu vì chưa có độ trễ.\n2. Chia theo ngày. Ước bình phương trung bình từng chế độ trên huấn luyện, yêu cầu ít nhất 10 dòng mỗi nhóm và tính chuẩn gộp.\n3. Dự báo bình phương trên mẫu sau bằng số ước lượng cố định; so sai số tuyệt đối trung bình với bình phương nhiễu thực tế trên cùng ngày.",
      ],
      read: [
        "Low and high refer to lagged scores, not realized losses. Variances and their prediction errors have squared percentage-point units; they are not standard deviations.",
        "Thấp và cao chỉ điểm trễ, không phải lỗ thực tế. Phương sai và sai số dự báo có đơn vị điểm phần trăm bình phương, không phải độ lệch chuẩn.",
      ],
      limits: [
        "A threshold tuned on test outcomes leaks information. The squared outcome is itself noisy; performance on a few high-stress days is unstable. A valid evaluation requires prespecified thresholds or a training-only search.",
        "Ngưỡng tinh chỉnh từ kết quả mẫu sau gây rò rỉ. Bình phương kết quả cũng nhiễu; hiệu quả ở vài ngày căng thẳng khó ổn định. Cần ngưỡng chốt trước hoặc chỉ tìm trên huấn luyện.",
      ],
      source: [
        "Forecasting: Time-ordered validation",
        "https://otexts.com/fpp3/toolbox.html#sec-tscv",
      ],
      code: `lag_score <- c(NA, head(d$stress_idx, -1))
state <- lag_score > cut
y <- d$shock_pct^2
learn <- seq.int(2, train)
test <- seq.int(train + 1, nrow(d))
n <- table(factor(state[learn], levels = c(FALSE, TRUE)))
stopifnot(all(n >= 10))
h <- tapply(y[learn], state[learn], mean)
pred <- ifelse(state[test], h[["TRUE"]], h[["FALSE"]])
show("Training low / high counts", as.numeric(n))
show("Low / high / pooled estimated variance", c(h, mean(y[learn])))
show("Regime / pooled test MAE", c(mean(abs(y[test] - pred)), mean(abs(y[test] - mean(y[learn])))))`,
    },
    "portfolio-var": {
      concept: [
        "Portfolio VaR is a quantile of aggregate loss, not an average of marginal quantiles. A fully invested two-asset portfolio with weight w in A has return w·A + (1−w)·B in each aligned scenario. A covariance changes the dispersion of the aggregate. Even if the marginal return vectors are unchanged, a different pairing can move the quantile.",
        "VaR danh mục là phân vị của lỗ tổng hợp, không phải trung bình các phân vị riêng. Danh mục hai tài sản với trọng số w ở A có lợi suất w·A + (1−w)·B trong mỗi kịch bản đồng bộ. Hiệp phương sai đổi phân tán tổng. Ngay cả khi hai vectơ riêng không đổi, ghép khác có thể đổi phân vị.",
      ],
      method: [
        "1. Form weighted losses before applying the type-1 empirical quantile. Check the portfolio SD against the square root of w² Var(A) + (1−w)² Var(B) + 2w(1−w) Cov(A,B).\n2. Compute weighted marginal VaRs separately only as a contrast.\n3. As a counterfactual, reverse the order of asset B. This keeps its observed histogram the same and destroys the date pairing. Do not use the reversed pairing as a historical forecast.",
        "1. Lập lỗ có trọng số rồi lấy phân vị thực nghiệm kiểu 1. Đối chiếu độ lệch chuẩn bằng căn của w² Var(A) + (1−w)² Var(B) + 2w(1−w) Cov(A,B).\n2. Tính VaR riêng có trọng số chỉ để đối chiếu.\n3. Đảo thứ tự B như kịch bản phản thực. Histogram B không đổi, nhưng mất ghép cùng ngày. Không dùng ghép đảo làm dự báo lịch sử.",
      ],
      read: [
        "Report asset correlation as contextual evidence, SD in daily percentage points, and historical VaR as a percent loss. Weighting marginal quantiles does not identify the aggregate quantile.",
        "Báo tương quan làm bối cảnh, độ lệch chuẩn theo điểm phần trăm mỗi ngày và VaR lịch sử dưới dạng tỷ lệ lỗ. Tính trọng số các phân vị riêng không xác định phân vị tổng.",
      ],
      limits: [
        "Observed dependence can change in stress and correlation is not a full description of joint tails. The reversal is a demonstration, not an estimate of stressed diversification.",
        "Phụ thuộc quan sát có thể đổi khi căng thẳng và tương quan không mô tả hết đuôi chung. Đảo thứ tự minh họa, không ước mức đa dạng hóa lúc sốc.",
      ],
      source: stats("quantile", "R stats: Quantiles of common-scenario losses"),
      code: `a <- d$shock_pct
b <- if (reverse) rev(d$second_pct) else d$second_pct
v <- c(weight_a, 1 - weight_a)
returns <- cbind(a, b)
port <- drop(returns %*% v)
q <- function(x) as.numeric(quantile(-x, p, type = 1))
show("A-B correlation", cor(a, b))
show("Direct / covariance portfolio SD (pp)", c(sd(port), sqrt(drop(t(v) %*% cov(returns) %*% v))))
show("Portfolio VaR / weighted marginal VaR (%)", c(q(port), sum(v * c(q(a), q(b)))))`,
    },
    gmm: {
      concept: [
        "Generalized method of moments (GMM) estimates parameters from restrictions on population averages. Here the model is y = a + b x + u and the proposed instruments 1, z1 and z2 should have zero expected product with u. This simulation gives identifying variation and exogenous instruments by design. A strong sample relationship to x alone would not prove validity in real data.",
        "Phương pháp mô men tổng quát (GMM) ước tham số từ ràng buộc về trung bình tổng thể. Mô hình y = a + bx + u, với công cụ 1, z1 và z2 cần có tích kỳ vọng với u bằng 0. Mô phỏng có biến thiên nhận dạng và công cụ ngoại sinh theo thiết kế. Tương quan mạnh với x trong mẫu thật không tự chứng minh công cụ hợp lệ.",
      ],
      method: [
        "1. Form moment residuals g(θ) = mean(Z × (y−Xθ)) with an intercept in X and Z. There are three moments for two parameters.\n2. With a fixed diagonal weight matrix W, minimize g′Wg using the linear normal equations. Require rank two of M = Z′X/n. A zero weight deliberately excludes the second instrument in the criterion.\n3. Compare the fitted slope to ordinary least squares (OLS), which minimizes squared outcome residuals rather than moment discrepancies.",
        "1. Lập phần dư mô men g(θ) = mean(Z × (y−Xθ)) với hệ số chặn trong X và Z. Có ba mô men cho hai tham số.\n2. Với ma trận trọng số chéo W cố định, tối thiểu g′Wg bằng phương trình chuẩn tuyến tính. M = Z′X/n cần hạng hai. Trọng số 0 cố ý bỏ công cụ thứ hai khỏi tiêu chí.\n3. So độ dốc với bình phương tối thiểu (OLS); OLS giảm bình phương sai số kết quả chứ không tối thiểu sai lệch mô men.",
      ],
      read: [
        "The three residual moments use the fitted GMM parameters. A nonzero unused moment may persist. The objective values from different weights are not directly comparable evidence of model quality.",
        "Ba mô men phần dư dùng tham số GMM đã ước. Mô men không dùng có thể khác 0. Giá trị hàm mục tiêu dưới trọng số khác không so trực tiếp như bằng chứng chất lượng.",
      ],
      limits: [
        "This is an illustrative fixed-weight fit, not an efficient two-step GMM estimator or a test of instrument validity. Real inference needs justified instruments, a dependence-appropriate moment covariance and weak-identification checks.",
        "Đây là ước lượng minh họa trọng số cố định, không phải GMM hai bước hiệu quả hay kiểm hợp lệ công cụ. Suy diễn thật cần công cụ có lý do, hiệp phương sai mô men phù hợp phụ thuộc và kiểm nhận dạng yếu.",
      ],
      source: [
        "Lars Peter Hansen: Large Sample Properties of GMM Estimators",
        "https://doi.org/10.2307/1912775",
      ],
      code: `z <- d[seq_len(n), ]
X <- cbind(1, z$x)
Z <- cbind(1, z$z1, z$z2)
M <- crossprod(Z, X) / n
W <- diag(c(1, 1, weight_z2))
m <- drop(crossprod(Z, z$y) / n)
stopifnot(qr(M)$rank == 2)
theta <- drop(solve(t(M) %*% W %*% M, t(M) %*% W %*% m))
g <- m - drop(M %*% theta)
show("GMM intercept / slope; OLS slope", c(theta, coef(lm(y ~ x, z))[["x"]]))
show("Residual moments: constant / z1 / z2", g)
show("Weighted criterion", drop(t(g) %*% W %*% g))`,
    },
    "variance-update": {
      concept: [
        "A GARCH(1,1) update forecasts one-period conditional variance: hₜ₊₁ = ω + αeₜ² + βhₜ. GARCH stands for generalized autoregressive conditional heteroskedasticity. ω has variance units, α is the immediate shock weight, β is variance persistence. Under nonnegative coefficients, positive ω, standardized shocks and α+β<1, the finite unconditional variance is ω/(1−α−β).",
        "Cập nhật GARCH(1,1) dự báo phương sai có điều kiện một kỳ: hₜ₊₁ = ω + αeₜ² + βhₜ. GARCH là mô hình phương sai có điều kiện thay đổi tự hồi quy tổng quát. ω có đơn vị phương sai, α là trọng số sốc, β là độ dai dẳng. Với hệ số không âm, ω dương, nhiễu chuẩn hóa và α+β<1, phương sai vô điều kiện hữu hạn là ω/(1−α−β).",
      ],
      method: [
        "1. Fix ω = 0.2 squared percentage points and validate α, β and their sum. Use the implied long-run variance only as an explicit initialization choice.\n2. Recursively update with the previous day's squared innovation. Array index t is the variance forecast for day t; the last element forecasts the day after the final observed shock.\n3. Square root converts a variance to volatility. Compare the levels for different coefficients while holding the data fixed. These coefficients are provided, not fitted.",
        "1. Cố định ω = 0,2 điểm phần trăm bình phương và kiểm α, β cùng tổng. Dùng phương sai dài hạn hàm ý chỉ như lựa chọn khởi tạo tường minh.\n2. Cập nhật đệ quy từ nhiễu bình phương ngày trước. Chỉ số t là dự báo phương sai ngày t; phần tử cuối dự báo ngày sau sốc cuối đã quan sát.\n3. Lấy căn để đổi sang độ biến động. So khi giữ dữ liệu và đổi hệ số. Đây là tham số cho sẵn, không phải ước lượng.",
      ],
      read: [
        "The previous shock is signed before squaring. Next-day variance is in squared points; next-day volatility is in points. Changing the sum changes both the long-run anchor and often the path.",
        "Sốc trước còn dấu trước khi bình phương. Phương sai ngày tới theo điểm bình phương, biến động ngày tới theo điểm. Đổi tổng có thể đổi cả mốc dài hạn lẫn đường đi.",
      ],
      limits: [
        "When α+β reaches 1, this finite long-run formula is not valid. A positive variance update is not sufficient evidence of stationarity or acceptable forecast quality. Check standardized shocks and later predictive behavior after fitting real parameters.",
        "Khi α+β đạt 1, công thức dài hạn hữu hạn không còn hợp lệ. Cập nhật phương sai dương không chứng minh dừng hay chất lượng dự báo. Sau khi ước lượng tham số thật, kiểm nhiễu chuẩn hóa và dự báo kỳ sau.",
      ],
      source: [
        "Bollerslev: Generalized Autoregressive Conditional Heteroskedasticity",
        "https://doi.org/10.1016/0304-4076(86)90063-1",
      ],
      code: `omega <- 0.2
stopifnot(omega > 0, alpha >= 0, beta >= 0, alpha + beta < 1)
e <- d$shock_pct[seq_len(last)]
long_run <- omega / (1 - alpha - beta)
h <- c(long_run, rep(NA_real_, last))
for (j in seq_along(e)) h[j + 1] <- omega + alpha * e[j]^2 + beta * h[j]
show("Long-run / prior / next variance", c(long_run, tail(h, 2)))
show("Final innovation / next volatility (pp)", c(tail(e, 1), sqrt(tail(h, 1))))`,
    },
  },
  lessons: {
    brief: w(
      "regimes",
      ["Advanced model brief", "Yêu cầu mô hình nâng cao"],
      regime(1.25, 100),
      regime(1.45, 100),
      [
        "Decide when a regime model adds information available at forecast time.",
        "Xét khi nào chế độ dùng thông tin có sẵn tại lúc dự báo.",
      ],
      [
        "A higher cutoff relabels some prior days; a new model cannot be picked solely by the test MAE shown here.",
        "Ngưỡng cao đổi nhãn vài ngày; không chọn mô hình mới chỉ bằng MAE mẫu sau ở đây.",
      ],
    ),
    "regimes-concept": w(
      "regimes",
      [
        "Assign regimes using yesterday's information",
        "Gán chế độ bằng thông tin hôm trước",
      ],
      regime(1.25, 105),
      regime(1.55, 105),
      [
        "Use information observable before the target shock.",
        "Dùng thông tin quan sát trước cú sốc đích.",
      ],
      [
        "Changing the threshold leaves the pooled fit unchanged; it only moves rows between the two state estimates.",
        "Đổi ngưỡng không đổi chuẩn gộp; chỉ chuyển dòng giữa hai ước lượng chế độ.",
      ],
    ),
    "regimes-worked": w(
      "regimes",
      [
        "Audit regime counts before interpreting variance",
        "Rà số dòng từng chế độ trước diễn giải",
      ],
      regime(1.35, 100),
      regime(1.7, 100),
      [
        "Do not trust a large variance estimated from too few dates.",
        "Không tin phương sai lớn ước từ quá ít ngày.",
      ],
      [
        "Report both training counts. A larger high-state estimate can reflect fewer and more extreme data points.",
        "Báo hai số đếm huấn luyện. Ước lượng chế độ cao lớn hơn có thể do ít điểm và cực đoan hơn.",
      ],
    ),
    "regimes-practice": w(
      "regimes",
      [
        "Compare pooled and threshold models on later dates",
        "So chuẩn gộp và mô hình ngưỡng trên ngày sau",
      ],
      regime(1.25, 96),
      regime(1.25, 112),
      [
        "A different split changes the information set and which dates are being scored.",
        "Đổi mốc chia làm đổi thông tin và ngày được chấm.",
      ],
      [
        "Only compare regime versus pooled within the same run. Differences between runs may be due to the tested period, not improvement.",
        "Chỉ so ngưỡng với chuẩn gộp trong cùng lượt. Khác giữa lượt có thể do đoạn chấm, không phải cải thiện.",
      ],
    ),
    reading: w(
      "variance-update",
      [
        "Follow one conditional variance update",
        "Theo một bước cập nhật phương sai điều kiện",
      ],
      garch(0.15, 0.75, 90),
      garch(0.25, 0.65, 90),
      [
        "Move weight from history to the freshest shock while keeping coefficient sum fixed.",
        "Chuyển trọng số từ lịch sử sang sốc mới nhất nhưng giữ tổng.",
      ],
      [
        "The long-run anchor matches. The current forecast can still differ because the same shock sequence receives different weights.",
        "Mốc dài hạn giữ nguyên. Dự báo hiện thời vẫn có thể khác vì cùng chuỗi sốc nhận trọng số khác.",
      ],
    ),
    lab: w(
      "variance-update",
      [
        "Lab: Hold the shock fixed and change persistence",
        "Thực hành: Giữ sốc và đổi dai dẳng",
      ],
      garch(0.12, 0.74, 112),
      garch(0.12, 0.83, 112),
      [
        "The calculator isolates one update; the script extends the rule to the complete history.",
        "Công cụ cô lập một bước; mã áp quy tắc cho toàn lịch sử.",
      ],
      [
        "Higher β gives a higher long-run anchor and more influence to earlier variance. It is not a larger coefficient on the current squared shock.",
        "β cao tăng mốc dài hạn và ảnh hưởng phương sai trước, không phải tăng hệ số sốc hiện tại.",
      ],
    ),
    "portfolio-var-concept": w(
      "portfolio-var",
      [
        "Compute aggregate loss before the quantile",
        "Tính lỗ tổng hợp trước phân vị",
      ],
      weights(0.6, 0.95),
      weights(0.25, 0.95),
      [
        "Hold the same common scenarios while changing allocation.",
        "Giữ các kịch bản chung khi đổi phân bổ.",
      ],
      [
        "Correlation stays the same because the inputs do not change. Portfolio SD and quantile respond to the new weights.",
        "Tương quan giữ nguyên vì đầu vào không đổi. Độ lệch chuẩn và phân vị danh mục phản ứng với trọng số mới.",
      ],
    ),
    "portfolio-var-worked": w(
      "portfolio-var",
      [
        "Isolate the effect of dependence with unchanged marginal returns",
        "Cô lập ảnh hưởng phụ thuộc khi lợi suất riêng không đổi",
      ],
      weights(0.5, 0.95),
      weights(0.5, 0.95, true),
      [
        "Compare date-matched returns with reordered B as an artificial counterfactual.",
        "So lợi suất ghép theo ngày với B đảo thứ tự như đối chứng giả lập.",
      ],
      [
        "Weighted marginal VaR stays fixed, but covariance and potentially aggregate tail loss change. Reversed dates are not a realizable backtest.",
        "VaR riêng có trọng số giữ nguyên, nhưng hiệp phương sai và có thể đuôi lỗ tổng thay đổi. Đảo ngày không phải kiểm định thực thi được.",
      ],
    ),
    "portfolio-var-practice": w(
      "portfolio-var",
      [
        "Check the direction of tail sensitivity to confidence",
        "Kiểm hướng thay đổi rủi ro đuôi theo mức tin cậy",
      ],
      weights(0.7, 0.9),
      weights(0.7, 0.975),
      ["Use one loss vector and two ranks.", "Dùng một vectơ lỗ và hai hạng."],
      [
        "SD does not depend on p; the empirical loss quantile cannot become smaller when p increases.",
        "Độ lệch chuẩn không phụ thuộc p; phân vị lỗ thực nghiệm không thể giảm khi p tăng.",
      ],
    ),
    "gmm-concept": w(
      "gmm",
      [
        "Distinguish moment restrictions from least squares",
        "Phân biệt ràng buộc mô men với bình phương tối thiểu",
      ],
      gmm(120, 0),
      gmm(120, 1),
      [
        "A single instrument plus a constant identifies two parameters when the model has rank two.",
        "Một công cụ cùng hằng số nhận dạng hai tham số nếu mô hình hạng hai.",
      ],
      [
        "Turning on the third moment generally moves the slope and leaves nonzero average moments as a weighted compromise.",
        "Đưa mô men ba vào thường làm đổi độ dốc và có mô men trung bình khác 0 do thỏa hiệp trọng số.",
      ],
    ),
    "gmm-worked": w(
      "gmm",
      [
        "Trace a fixed-weight fit under reweighting",
        "Theo vết ước lượng trọng số cố định khi đổi trọng số",
      ],
      gmm(140, 1),
      gmm(140, 5),
      [
        "Give the z2 moment stronger influence without changing the data.",
        "Cho mô men z2 ảnh hưởng lớn hơn mà không đổi dữ liệu.",
      ],
      [
        "The fitted residual moment for z2 becomes more expensive. Use the reported moments rather than ranking raw objectives calculated with different W.",
        "Mô men phần dư z2 bị phạt nặng hơn. Đọc mô men đã in, không xếp hàm mục tiêu thô từ W khác nhau.",
      ],
    ),
    "gmm-practice": w(
      "gmm",
      [
        "Check finite-sample instability of instrument estimates",
        "Kiểm độ bất ổn hữu hạn mẫu của ước lượng công cụ",
      ],
      gmm(60, 1),
      gmm(160, 1),
      [
        "Compare parameters estimated on the short and full simulated samples.",
        "So tham số trên mẫu ngắn và mẫu giả lập đầy đủ.",
      ],
      [
        "Only the sample size changed here. Moving closer to the simulated slope 1.25 in one run does not prove new instruments valid.",
        "Ở đây chỉ đổi cỡ mẫu. Một lượt gần độ dốc giả lập 1,25 hơn không chứng minh công cụ mới hợp lệ.",
      ],
    ),
    practice: w(
      "portfolio-var",
      [
        "Reconcile the portfolio covariance calculation",
        "Đối chiếu phép tính hiệp phương sai danh mục",
      ],
      weights(0.4, 0.95),
      weights(0.9, 0.95),
      [
        "Verify the direct SD against the quadratic form after changing a weight.",
        "Đối chiếu độ lệch chuẩn trực tiếp với dạng toàn phương sau đổi trọng số.",
      ],
      [
        "Both SDs still match. Magnitudes may rise with concentration even though the individual asset SDs do not change.",
        "Hai độ lệch chuẩn vẫn khớp. Độ lớn có thể tăng khi tập trung dù biến động từng tài sản không đổi.",
      ],
    ),
    "r-trace": w(
      "variance-update",
      [
        "Trace forecast indexes rather than using today's shock early",
        "Theo vết chỉ mục dự báo để không dùng sốc quá sớm",
      ],
      garch(0.16, 0.72, 109),
      garch(0.16, 0.72, 110),
      [
        "Adding the next observed shock enables a later forecast, not a better forecast for the preceding day.",
        "Thêm sốc quan sát mới cho dự báo mốc sau, không cải thiện hồi cứu dự báo mốc trước.",
      ],
      [
        "The old next forecast becomes the new prior variance. This is an alignment invariant useful for testing a recursion.",
        "Dự báo tiếp theo cũ thành phương sai trước mới. Đây là điều kiện bất biến để kiểm đệ quy.",
      ],
    ),
    "r-code": w(
      "variance-update",
      [
        "Implement a guarded next-variance update",
        "Viết cập nhật phương sai có bước kiểm",
      ],
      garch(0.17, 0.72, 126),
      garch(0.19, 0.76, 126),
      [
        "Validate the coefficient sum before computing the initialization.",
        "Kiểm tổng hệ số trước khi khởi tạo.",
      ],
      [
        "The higher sum shrinks the denominator of long-run variance, not the horizon. Verify that both cases stay below one before running.",
        "Tổng cao hơn làm mẫu số phương sai dài hạn nhỏ hơn, không đổi kỳ hạn. Kiểm cả hai dưới một trước chạy.",
      ],
    ),
    "variance-update-concept": w(
      "variance-update",
      [
        "Separate shock weight, persistence and units",
        "Tách trọng số sốc, dai dẳng và đơn vị",
      ],
      garch(0.1, 0.8, 125),
      garch(0.2, 0.7, 125),
      [
        "The same persistence sum does not imply the same path.",
        "Cùng tổng dai dẳng không có nghĩa đường giống nhau.",
      ],
      [
        "The variance anchor stays the same, while the forecast follows a different balance of shock and historical variance.",
        "Mốc phương sai không đổi, nhưng dự báo dùng cân đối khác giữa sốc và phương sai lịch sử.",
      ],
    ),
    "variance-update-worked": w(
      "variance-update",
      [
        "Read a conditional variance path after large shocks",
        "Đọc đường phương sai điều kiện sau sốc lớn",
      ],
      garch(0.14, 0.76, 145),
      garch(0.14, 0.76, 160),
      [
        "Plot values at their forecast day, with the final h corresponding to the day after the last input.",
        "Vẽ giá trị tại ngày dự báo, h cuối ứng với ngày sau đầu vào cuối.",
      ],
      [
        "The anchor does not change. Forecasts vary across ends as observed shocks enter and older effects decay.",
        "Mốc không đổi. Dự báo đổi theo ngày cuối khi sốc mới vào và ảnh hưởng cũ giảm.",
      ],
    ),
    "variance-update-practice": w(
      "variance-update",
      [
        "Stress-test an almost persistent specification",
        "Thử độ nhạy đặc tả gần tích hợp",
      ],
      garch(0.1, 0.85, 135),
      garch(0.1, 0.89, 135),
      [
        "The second parameter set is near the admissible boundary.",
        "Bộ tham số thứ hai gần ranh giới chấp nhận.",
      ],
      [
        "The long-run variance rises sharply as the denominator nears zero. This is sensitivity to a parameter restriction, not evidence of a permanent shock.",
        "Phương sai dài hạn tăng mạnh khi mẫu số gần 0. Đây là độ nhạy với ràng buộc tham số, không chứng minh cú sốc vĩnh viễn.",
      ],
    ),
    "decision-memo": w(
      "regimes",
      [
        "Document the scope of a stress-regime recommendation",
        "Ghi phạm vi khuyến nghị về chế độ căng thẳng",
      ],
      regime(1.25, 102),
      regime(1.5, 102),
      [
        "Recommend either pilot or further data collection. Specify lag, sample and benchmark, and a new untouched period.",
        "Khuyến nghị thử nghiệm hoặc thu thêm dữ liệu. Ghi độ trễ, mẫu, chuẩn và kỳ mới chưa xem.",
      ],
      [
        "Use the sensitivity table to explain the decision. Do not claim a model has been validated on the same period used to choose its threshold.",
        "Dùng bảng độ nhạy để giải thích quyết định. Không nói đã kiểm định mô hình trên chính kỳ dùng chọn ngưỡng.",
      ],
    ),
  },
  check: check(
    [
      "Print the updated conditional variance, not its square root.",
      "In phương sai điều kiện cập nhật, không lấy căn.",
    ],
    "omega <- .25\nalpha <- .18\nbeta <- .7\ne <- -3\nh <- 4",
    'cat(round(answer, 4), "\\n")',
    "4.67",
    "omega + alpha * e^2 + beta * h",
  ),
  figure: {
    lesson: "variance-update-worked",
    description: [
      "A one-day-ahead variance forecast path; the orange line marks the model's long-run anchor.",
      "Đường dự báo phương sai trước một phiên; đường cam đánh dấu mốc dài hạn của mô hình.",
    ],
    code: `plot(seq_along(h), h, type = "l", lwd = 2, col = "#306582",
     main = "Conditional variance after observed shocks",
     xlab = "Forecast session", ylab = "Variance (squared percentage points)")
abline(h = long_run, col = "#a6462c", lty = 2)`,
  },
};
