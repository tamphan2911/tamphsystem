import { check } from "../r-returns-examples";
import { stats, work, type AppliedSection } from "./model";

const sample = (a: number, b: number) => `first <- ${a}\nlast <- ${b}`;
const model = (a: number, b: number, level: number) =>
  `${sample(a, b)}\nlevel <- ${level}`;
const width = (w: number, last: number) => `width <- ${w}\nlast <- ${last}`;
const data = `stopifnot(!anyDuplicated(d$date))
d <- d[order(d$date), ]
d$fund_excess <- d$fund_pct - d$rf_pct
d$mkt <- d$market_pct - d$rf_pct
keep <- complete.cases(d[c("fund_excess", "mkt", "size_pct", "value_pct")])`;

export const pricing: AppliedSection = {
  key: "r-pricing",
  file: "riverbank-pricing.csv",
  fields: [
    "96 synthetic calendar months. date is a month label; fund_pct and market_pct are monthly simple returns; rf_pct is monthly cash return. size_pct and value_pct are simulated long-minus-short factor returns in percentage points, already excess-style spreads. They are not the published Fama–French factors.",
    "96 tháng giả lập. date là nhãn tháng; fund_pct và market_pct là lợi suất đơn tháng; rf_pct là lợi suất tiền mặt tháng. size_pct và value_pct là lợi suất chênh lệch mua–bán giả lập theo điểm phần trăm, đã là chênh lệch. Không phải dữ liệu nhân tố Fama–French công bố.",
  ],
  brief: [
    "A fund report claims both market sensitivity and persistent outperformance. Reproduce an excess-return regression, add size and value exposures on the same observations, inspect uncertainty, and check whether the exposure holds up in later windows.",
    "Báo cáo quỹ vừa nêu độ nhạy thị trường vừa nói vượt chuẩn bền vững. Tái lập hồi quy lợi suất vượt trội, thêm độ nhạy quy mô và giá trị trên cùng quan sát, xem bất định và kiểm xem độ nhạy có ổn định ở các đoạn sau.",
  ],
  recipes: {
    excess: {
      concept: [
        "Excess return is the fund or market return minus a matching risk-free return, all for the same horizon. In a one-factor regression fund_excess = alpha + beta × market_excess + error, beta is a slope: a one-percentage-point move in benchmark excess return is associated with a fitted move of beta points in the fund. Correlation measures standardized association and need not equal beta.",
        "Lợi suất vượt trội là lợi suất quỹ hoặc thị trường trừ lợi suất phi rủi ro cùng kỳ. Trong hồi quy một nhân tố fund_excess = alpha + beta × market_excess + sai số, beta là độ dốc: thị trường vượt trội tăng một điểm phần trăm đi với quỹ tăng beta điểm trên đường ước lượng. Tương quan đo liên hệ chuẩn hóa, không nhất thiết bằng beta.",
      ],
      method: [
        "1. Check one row per month and sort before slicing. Subtract cash from both gross returns. Do not subtract it again from long-minus-short factor spreads.\n2. Fit `lm(fund_excess ~ mkt)` with an intercept. As a check on the resulting slope compute covariance(fund, market)/variance(market) on exactly the same rows.\n3. Use a forecast slope in the declared units: if the market input goes from 2% to 3%, the fitted excess fund change rises by beta points, not by beta times the level of the fund.",
        "1. Kiểm mỗi tháng một dòng và sắp trước khi cắt đoạn. Trừ tiền mặt khỏi cả hai lợi suất gộp; không trừ lần nữa khỏi chênh lệch nhân tố mua–bán.\n2. Khớp `lm(fund_excess ~ mkt)` có hệ số chặn. Kiểm hệ số góc bằng hiệp phương sai(quỹ, thị trường)/phương sai(thị trường) trên đúng các dòng ấy.\n3. Diễn giải theo đơn vị: nếu thị trường từ 2% lên 3%, lợi suất vượt trội khớp của quỹ tăng beta điểm, không phải beta nhân mức giá quỹ.",
      ],
      read: [
        "The first-row excess returns reconcile the cash subtraction. Regression beta and the covariance ratio should agree. Correlation may differ because it divides by both sample SDs.",
        "Hai lợi suất vượt ở dòng đầu giúp đối chiếu phép trừ tiền mặt. Beta hồi quy và tỷ số hiệp phương sai phải khớp. Tương quan có thể khác vì chia cho cả hai độ lệch chuẩn.",
      ],
      limits: [
        "A monthly slope is not an annual forecast. If given an annual effective cash rate, convert to a matching return convention before subtracting. A fitted association is neither a guarantee nor a causal response.",
        "Hệ số tháng không phải dự báo năm. Nếu cho lãi suất tiền mặt hiệu dụng năm, đổi sang quy ước lợi suất cùng kỳ trước khi trừ. Liên hệ khớp không bảo đảm và không phải tác động nhân quả.",
      ],
      source: stats("lm", "R stats: Linear models and fitted coefficients"),
      code: `${data}
z <- d[seq.int(first, last), ]
stopifnot(all(is.finite(z$fund_excess)), all(is.finite(z$mkt)))
fit <- lm(fund_excess ~ mkt, z)
show("First fund / market excess (%)", c(z$fund_excess[1], z$mkt[1]))
show("Regression beta / covariance beta / correlation",
     c(coef(fit)[["mkt"]], cov(z$fund_excess, z$mkt) / var(z$mkt), cor(z$fund_excess, z$mkt)))`,
    },
    factors: {
      concept: [
        "A multiple-factor regression attributes fitted variation to more than one explanatory variable. Each partial slope compares otherwise identical modeled rows that differ by one unit in that factor. The coefficient on size is not the simple correlation of the fund with size; conditioning on market and value can alter the sign or magnitude.",
        "Hồi quy đa nhân tố quy biến thiên khớp cho nhiều biến giải thích. Mỗi độ dốc riêng phần so hai dòng mô hình giống nhau trừ nhân tố đó đổi một đơn vị. Hệ số quy mô không phải tương quan đơn của quỹ với quy mô; giữ cố định thị trường và giá trị có thể đổi dấu hoặc độ lớn.",
      ],
      method: [
        "1. Construct the monthly fund and market excess returns, and choose complete rows for all candidate inputs once.\n2. Fit the single-factor model and the market/size/value model on the same months. Compare their market slopes and residual SDs.\n3. Check factor co-movement, coefficient uncertainty and economic meaning before interpreting a slope. A smaller in-sample residual SD is not out-of-sample evidence.",
        "1. Tạo lợi suất vượt trội tháng của quỹ và thị trường; chọn một lần các dòng có đủ biến của mọi ứng viên.\n2. Khớp mô hình một nhân tố và mô hình thị trường/quy mô/giá trị trên cùng tháng. So hệ số thị trường và độ lệch chuẩn phần dư.\n3. Kiểm đồng biến giữa nhân tố, bất định hệ số và ý nghĩa kinh tế trước diễn giải. Phần dư nội mẫu nhỏ hơn không phải chứng cứ ngoài mẫu.",
      ],
      read: [
        "The factor coefficients come from the expanded fit, ordered market, size, value. Residual SD here is the sample spread of residuals on the common sample, not the estimated coefficient SE.",
        "Ba hệ số từ mô hình mở rộng theo thứ tự thị trường, quy mô, giá trị. Độ lệch chuẩn phần dư ở đây đo phân tán phần dư trên cùng mẫu, không phải sai số chuẩn của hệ số.",
      ],
      limits: [
        "Nearly duplicate factors can leave fitted values fairly stable but make individual coefficients unreliable. Do not infer that the size premium causes the fund's returns from this regression.",
        "Nhân tố gần trùng có thể giữ dự báo khá ổn định nhưng làm từng hệ số kém tin cậy. Không suy ra nhân tố quy mô gây ra lợi suất quỹ từ hồi quy này.",
      ],
      source: [
        "Kenneth French Data Library: factor definitions and conventions",
        "https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html",
      ],
      code: `${data}
i <- seq.int(first, last)
z <- d[i[keep[i]], ]
one <- lm(fund_excess ~ mkt, z)
many <- lm(fund_excess ~ mkt + size_pct + value_pct, z)
stopifnot(many$rank == 4)
show("Matched months", nrow(z))
show("One-factor beta; market / size / value slopes", c(coef(one)[["mkt"]], coef(many)[-1]))
show("One / multiple residual SD (pp)", c(sd(residuals(one)), sd(residuals(many))))
show("Size-value correlation", cor(z$size_pct, z$value_pct))`,
    },
    alpha: {
      concept: [
        "Alpha is the model intercept: fitted monthly fund excess return when every included factor is zero. Residuals are observed minus fitted excess returns. The standard error (SE) measures estimated sampling uncertainty of a coefficient under chosen assumptions; it is different from the variation of residuals or the width of a future prediction interval.",
        "Alpha là hệ số chặn: lợi suất vượt trội khớp của quỹ theo tháng khi mọi nhân tố bằng 0. Phần dư là vượt trội thực tế trừ giá trị khớp. Sai số chuẩn (SE) đo bất định ước lượng của hệ số theo giả định đã chọn; khác phân tán phần dư và độ rộng khoảng dự báo quan sát tương lai.",
      ],
      method: [
        "1. Fit market, size and value on the chosen dates. Use `summary(fit)$coefficients` to extract the intercept estimate and conventional standard error.\n2. Read the interval from `confint(fit, level = ...)`. It uses the regression's classical inference; its interpretation depends on the specification and error assumptions.\n3. Locate the largest absolute residual but report its signed value and month. A large residual may justify investigation, not automatic deletion.",
        "1. Khớp thị trường, quy mô và giá trị trên các ngày chọn. Dùng `summary(fit)$coefficients` để lấy hệ số chặn và sai số chuẩn thông thường.\n2. Đọc khoảng từ `confint(fit, level = ...)`. Khoảng dùng suy diễn hồi quy cổ điển, phụ thuộc đặc tả và giả định về sai số.\n3. Tìm trị tuyệt đối phần dư lớn nhất nhưng báo giá trị có dấu và tháng. Phần dư lớn là lý do rà soát, không phải tự động loại.",
      ],
      read: [
        "Read alpha in percentage points per month. An interval spanning zero is compatible with a zero intercept under these assumptions. Largest signed residual and alpha answer different questions.",
        "Đọc alpha theo điểm phần trăm mỗi tháng. Khoảng chứa 0 tương thích với hệ số chặn 0 theo các giả định này. Phần dư có dấu lớn nhất và alpha trả lời hai câu hỏi khác nhau.",
      ],
      limits: [
        "A positive alpha from an incomplete factor model can reflect omitted exposure or sample luck. Serially dependent or heteroskedastic errors can invalidate classical SEs, so inspect residuals and choose justified inference before making performance claims.",
        "Alpha dương từ mô hình thiếu nhân tố có thể do độ nhạy bỏ sót hoặc may mắn trong mẫu. Sai số có phụ thuộc trễ hoặc phương sai thay đổi có thể làm SE cổ điển không phù hợp; kiểm phần dư và chọn suy diễn có căn cứ trước khi kết luận hiệu quả.",
      ],
      source: stats(
        "confint",
        "R stats: Confidence intervals for model parameters",
      ),
      code: `${data}
i <- seq.int(first, last)
z <- d[i[keep[i]], ]
fit <- lm(fund_excess ~ mkt + size_pct + value_pct, z)
a <- summary(fit)$coefficients["(Intercept)", ]
e <- residuals(fit)
j <- which.max(abs(e))
show("Alpha / SE (pp)", a[1:2])
show("Lower / upper interval (pp)", confint(fit, level = level)["(Intercept)", ])
show("Largest residual month", z$date[j])
show("Signed residual (pp)", e[j])`,
    },
    windows: {
      concept: [
        "A rolling estimate fits the same model on windows ending at successive dates. The end date is the earliest date at which all observations for that estimate exist, subject to publication delays. The beta series is not a sequence of independent estimates because nearby windows share most observations.",
        "Ước lượng cuốn chiếu khớp cùng mô hình trên các cửa sổ kết thúc lần lượt. Ngày cuối là mốc sớm nhất đủ toàn bộ quan sát, còn tùy trễ công bố. Chuỗi beta không gồm các ước lượng độc lập vì cửa sổ kế nhau dùng chung đa số quan sát.",
      ],
      method: [
        "1. Specify a width and a last available month. For end j, fit on j−width+1 through j. Exclude no observations unless the full-model input is missing, and require the full width here.\n2. End-label each market slope; compare first, last and range with the chosen window length.\n3. Compare shorter and longer windows using the same last month. A shorter one reacts faster but can drift more from random errors.",
        "1. Đặt độ dài và tháng cuối đã có. Với mốc j, khớp từ j−độ rộng+1 đến j. Chỉ loại quan sát thiếu biến của mô hình đầy đủ; ở đây yêu cầu đủ cửa sổ.\n2. Gắn mỗi hệ số thị trường vào tháng kết thúc; so giá trị đầu, cuối và khoảng biến thiên theo độ dài đã chọn.\n3. So cửa sổ ngắn và dài với cùng tháng cuối. Cách ngắn đáp ứng nhanh nhưng dễ dao động hơn vì nhiễu.",
      ],
      read: [
        "The endpoint measures when an estimate could be formed. Coefficient range describes variation in rolling fits, not a confidence interval. All slopes use the same market/size/value specification.",
        "Mốc cuối nói khi nào có thể lập ước lượng. Khoảng hệ số mô tả biến thiên các lần khớp, không phải khoảng tin cậy. Mọi độ dốc dùng cùng đặc tả thị trường/quy mô/giá trị.",
      ],
      limits: [
        "Using middle-month labels and acting on the plotted estimate would use later data. Even an end-labeled beta does not forecast next month's excess return unless the future factor inputs are forecast or known.",
        "Dùng nhãn giữa kỳ để hành động theo hệ số sẽ dùng dữ liệu tương lai. Beta đúng nhãn cuối cũng không tự dự báo lợi suất vượt tháng sau nếu chưa có hay chưa dự báo các nhân tố tương lai.",
      ],
      source: stats(
        "lm",
        "R stats: Refitting linear models on defined samples",
      ),
      code: `${data}
ends <- seq.int(width, last)
betas <- vapply(ends, function(j) {
  i <- seq.int(j - width + 1, j)
  stopifnot(all(keep[i]))
  coef(lm(fund_excess ~ mkt + size_pct + value_pct, d[i, ]))[["mkt"]]
}, numeric(1))
show("First / last window ends", d$date[ends[c(1, length(ends))]])
show("First / last beta", c(betas[1], tail(betas, 1)))
show("Minimum / maximum beta", range(betas))`,
    },
  },
  lessons: {
    brief: work(
      "excess",
      ["Attribution brief", "Yêu cầu phân tích đóng góp"],
      sample(1, 48),
      sample(49, 96),
      [
        "Compare early and later months before using one full-period slope.",
        "So đoạn sớm và muộn trước khi dùng một hệ số cả kỳ.",
      ],
      [
        "Different slopes across windows describe sample instability, not automatically a verified cause.",
        "Hệ số khác nhau mô tả độ bất ổn mẫu, không tự xác định nguyên nhân.",
      ],
    ),
    "excess-concept": work(
      "excess",
      [
        "Align cash, market and fund returns",
        "Căn lợi suất tiền mặt, thị trường và quỹ",
      ],
      sample(1, 48),
      sample(17, 64),
      [
        "Check that the cash convention is monthly before calculating either excess column.",
        "Kiểm quy ước tiền mặt theo tháng trước khi tính hai cột vượt.",
      ],
      [
        "The printed first row changes with the date window; the slope identity still agrees because both estimates use the same rows.",
        "Dòng đầu in ra đổi theo kỳ; đồng nhất thức độ dốc vẫn khớp vì dùng cùng dòng.",
      ],
    ),
    "excess-worked": work(
      "excess",
      [
        "Reconcile beta with covariance and variance",
        "Đối chiếu beta với hiệp phương sai và phương sai",
      ],
      sample(1, 64),
      sample(33, 96),
      [
        "Compare equally long windows with a different composition.",
        "So hai đoạn bằng nhau nhưng thành phần khác nhau.",
      ],
      [
        "The correlation and beta differ because fund and market volatility differ. This is not a rounding error.",
        "Tương quan và beta khác vì biến động quỹ và thị trường khác nhau, không phải lỗi làm tròn.",
      ],
    ),
    "excess-practice": work(
      "excess",
      [
        "Check benchmark sensitivity across early and late samples",
        "Kiểm độ nhạy theo chuẩn trên mẫu sớm và muộn",
      ],
      sample(4, 35),
      sample(65, 96),
      [
        "The sample was built with a lower fund exposure in its later segment.",
        "Mẫu được xây với độ nhạy quỹ thấp hơn ở đoạn sau.",
      ],
      [
        "Compare lower exposure with all other outputs before assuming the fund has no market risk. Both periods contain market variation.",
        "Đối chiếu độ nhạy thấp với số khác trước khi cho rằng quỹ hết rủi ro thị trường. Cả hai đoạn đều còn biến động thị trường.",
      ],
    ),
    video: work(
      "factors",
      [
        "Video companion: Replicate the factor comparison",
        "Bài kèm video: Tái lập phép so nhân tố",
      ],
      sample(1, 60),
      sample(37, 96),
      [
        "The linked video is in English. Use the local dataset below to compare market-only and multi-input regression independently of the video.",
        "Video liên kết nói tiếng Anh. Dùng tệp dưới để so hồi quy chỉ thị trường và đa đầu vào mà không cần xem video.",
      ],
      [
        "Compare size and value slopes on the same rows. Report residual spread separately from the stability of coefficients.",
        "So hệ số quy mô và giá trị trên cùng dòng. Báo phân tán phần dư riêng với tính ổn định hệ số.",
      ],
    ),
    reading: work(
      "excess",
      [
        "Interpret the size of a market exposure",
        "Diễn giải độ lớn độ nhạy thị trường",
      ],
      sample(1, 60),
      sample(67, 96),
      [
        "A stakeholder asks what a one-point move in the benchmark means for the fitted fund return.",
        "Người đọc hỏi chuẩn tăng một điểm có nghĩa gì đối với lợi suất quỹ khớp.",
      ],
      [
        "Translate the later slope into fund percentage points per benchmark point. Use the same cash subtraction; no denominator is a fund price.",
        "Diễn giải hệ số kỳ sau theo điểm quỹ trên một điểm chuẩn. Dùng cùng phép trừ tiền mặt; mẫu số không phải giá quỹ.",
      ],
    ),
    lab: work(
      "factors",
      [
        "Lab: Change exposures while holding the model comparison fair",
        "Thực hành: Đổi đoạn mà vẫn so mô hình công bằng",
      ],
      sample(1, 50),
      sample(47, 96),
      [
        "The calculator isolates the effect of a factor input. In real estimation, first ensure the nested models share the same sample.",
        "Máy tính cô lập tác động của đầu vào nhân tố. Khi ước lượng, trước hết bảo đảm hai mô hình lồng dùng cùng mẫu.",
      ],
      [
        "You can attribute the residual spread difference within each run to the fit specification; comparisons between runs also change the dates.",
        "Trong mỗi lần có thể quy chênh phân tán phần dư cho đặc tả; so giữa các lần còn đổi ngày.",
      ],
    ),
    "factors-concept": work(
      "factors",
      [
        "Distinguish a partial slope from a simple relation",
        "Phân biệt độ dốc riêng phần với liên hệ đơn",
      ],
      sample(1, 64),
      sample(1, 96),
      [
        "Adding size and value changes the meaning of the remaining market coefficient.",
        "Thêm quy mô và giá trị đổi cách hiểu hệ số thị trường còn lại.",
      ],
      [
        "The changed sample can move slopes even with identical controls. Interpret in matched units, never label a sign as a causal effect.",
        "Đổi mẫu có thể đổi độ dốc dù biến kiểm soát giống nhau. Diễn giải theo đơn vị chung, không gọi dấu là nhân quả.",
      ],
    ),
    "factors-worked": work(
      "factors",
      [
        "Audit two models on the exact same observations",
        "Rà soát hai mô hình trên đúng cùng quan sát",
      ],
      sample(12, 54),
      sample(27, 69),
      [
        "The complete-case restriction applies before either model is fitted.",
        "Áp dụng lọc đủ biến trước khi khớp cả hai mô hình.",
      ],
      [
        "Lower residual SD is in-sample evidence. A new-window fit is a sensitivity check, not testing predictions from an earlier fit.",
        "Độ lệch chuẩn phần dư thấp là bằng chứng nội mẫu. Khớp kỳ mới là kiểm độ nhạy, không phải kiểm dự báo của khớp trước.",
      ],
    ),
    "factors-practice": work(
      "factors",
      [
        "Assess correlated factors and exposure stability",
        "Đánh giá nhân tố tương quan và độ ổn định độ nhạy",
      ],
      sample(16, 55),
      sample(56, 95),
      [
        "Size and value can share variation but keep different economic definitions.",
        "Quy mô và giá trị có thể chia biến động nhưng vẫn có định nghĩa kinh tế khác.",
      ],
      [
        "Read factor correlation and partial coefficients side by side. An exposure shift is a hypothesis to check, not automatically a feature-definition error.",
        "Đọc tương quan nhân tố và hệ số riêng phần cạnh nhau. Đổi độ nhạy là giả thuyết cần kiểm, không tự là lỗi định nghĩa biến.",
      ],
    ),
    "alpha-concept": work(
      "alpha",
      [
        "Separate alpha, residuals and uncertainty",
        "Tách alpha, phần dư và bất định",
      ],
      model(1, 64, 0.95),
      model(1, 64, 0.99),
      [
        "Change confidence without refitting the regression.",
        "Đổi mức tin cậy mà không khớp lại hồi quy.",
      ],
      [
        "The interval widens but alpha, SE and residuals stay unchanged. Confidence belongs to the interval procedure, not to the sign of alpha.",
        "Khoảng rộng hơn nhưng alpha, SE và phần dư giữ nguyên. Mức tin cậy thuộc thủ tục lập khoảng, không thuộc dấu alpha.",
      ],
    ),
    "alpha-worked": work(
      "alpha",
      [
        "Read an intercept estimate after a change in exposure",
        "Đọc hệ số chặn sau thay đổi độ nhạy",
      ],
      model(17, 64, 0.95),
      model(49, 96, 0.95),
      [
        "Overlap does not make two interval reports independent.",
        "Hai đoạn chồng nhau không làm hai báo cáo khoảng độc lập.",
      ],
      [
        "Both estimates embed different mixes of regimes. Do not declare a structural break solely because the second point estimate moved.",
        "Hai ước lượng trộn chế độ khác nhau. Không kết luận gãy chỉ vì ước lượng điểm thứ hai dịch.",
      ],
    ),
    "alpha-practice": work(
      "alpha",
      [
        "Write a performance note without claiming fund skill",
        "Viết ghi chú hiệu quả mà không khẳng định kỹ năng",
      ],
      model(24, 73, 0.95),
      model(24, 73, 0.9),
      [
        "State an observed intercept, its uncertainty, and what the residual investigation would check.",
        "Nêu hệ số chặn, bất định và cần xem gì khi điều tra phần dư.",
      ],
      [
        "A narrower interval at 90% is not an improvement in fit; it trades coverage for width.",
        "Khoảng 90% hẹp hơn không làm mô hình khớp tốt hơn; đó là đổi độ phủ lấy độ rộng.",
      ],
    ),
    practice: work(
      "windows",
      [
        "Label rolling estimates by availability",
        "Gắn nhãn ước lượng theo lúc có dữ liệu",
      ],
      width(30, 84),
      width(24, 84),
      [
        "Do not backdate the estimate to the center of the lookback.",
        "Không lùi nhãn ước lượng về giữa cửa sổ.",
      ],
      [
        "The first possible label moves earlier with shorter width. The last label stays unchanged because availability of the final observation did not change.",
        "Nhãn đầu có thể sớm hơn với cửa sổ ngắn. Nhãn cuối không đổi vì lúc có quan sát cuối không đổi.",
      ],
    ),
    "r-trace": work(
      "alpha",
      [
        "Trace the intercept row and largest signed residual",
        "Theo vết dòng hệ số chặn và phần dư có dấu lớn nhất",
      ],
      model(13, 56, 0.9),
      model(29, 72, 0.9),
      [
        "The summary table and residual vector have distinct indexes: parameter name versus month position.",
        "Bảng hệ số và vectơ phần dư có chỉ mục khác nhau: tên tham số và vị trí tháng.",
      ],
      [
        "When the largest residual moves, tie it to the date after filtering rather than to the raw row index.",
        "Khi phần dư lớn nhất đổi, gắn với ngày sau lọc, không lấy vị trí dòng thô.",
      ],
    ),
    "r-code": work(
      "excess",
      [
        "Code exposure in matching return units",
        "Viết độ nhạy bằng đơn vị lợi suất thống nhất",
      ],
      sample(6, 53),
      sample(43, 90),
      [
        "Reproduce the month's cash subtraction before interpreting the slope.",
        "Tái lập trừ tiền mặt cùng tháng trước khi đọc hệ số.",
      ],
      [
        "The two beta calculations continue to match. An independent numerical check catches period-mismatch or accidental use of gross returns.",
        "Hai cách tính beta tiếp tục khớp. Đối chiếu độc lập giúp bắt lệch kỳ hoặc lỡ dùng lợi suất gộp.",
      ],
    ),
    "windows-concept": work(
      "windows",
      [
        "Read a rolling market beta chart",
        "Đọc đồ thị beta thị trường cuốn chiếu",
      ],
      width(36, 96),
      width(18, 96),
      [
        "The curve's horizontal coordinate is the final observed month in each fit.",
        "Trục ngang của đường là tháng quan sát cuối mỗi lần khớp.",
      ],
      [
        "Shorter windows can reveal a turn earlier but tend to be noisier. Adjacent plotted estimates are not independent evidence.",
        "Cửa sổ ngắn có thể thấy đổi hướng sớm nhưng thường nhiễu hơn. Các điểm kề không là bằng chứng độc lập.",
      ],
    ),
    "windows-worked": work(
      "windows",
      [
        "Freeze an exposure before a later prediction date",
        "Khóa độ nhạy trước ngày dự báo sau",
      ],
      width(36, 64),
      width(36, 65),
      [
        "The second fit is available one month later, not at the first origin.",
        "Khớp thứ hai chỉ có sau một tháng, không có tại mốc đầu.",
      ],
      [
        "When you move the final row by one, one observation replaces another. Do not use the updated coefficient retrospectively at the prior origin.",
        "Dịch dòng cuối một bước thay một quan sát. Không dùng hồi cứu hệ số cập nhật tại mốc trước.",
      ],
    ),
    "windows-practice": work(
      "windows",
      [
        "Test exposure sensitivity to lookback length",
        "Kiểm độ nhạy theo độ dài cửa sổ",
      ],
      width(48, 96),
      width(30, 96),
      [
        "Keep the end date and factor specification fixed.",
        "Giữ mốc cuối và đặc tả nhân tố.",
      ],
      [
        "Differences at the end arise from dates used in the fit, not a change in factor definition. Document both choices before deploying a rule.",
        "Khác biệt cuối do ngày dùng khi khớp, không do đổi định nghĩa nhân tố. Ghi cả hai lựa chọn trước áp dụng quy tắc.",
      ],
    ),
    "decision-memo": work(
      "alpha",
      [
        "Write a bounded claim about fund outperformance",
        "Viết kết luận có giới hạn về vượt chuẩn",
      ],
      model(1, 96, 0.95),
      model(65, 96, 0.95),
      [
        "Report monthly units, model controls, interval, sample period and how you would check a shift.",
        "Ghi đơn vị tháng, biến kiểm soát, khoảng, kỳ mẫu và cách kiểm đổi chế độ.",
      ],
      [
        "Compare full-period and recent estimates as two questions. A sign or confidence interval alone cannot establish skill, causality, or future excess returns.",
        "So toàn kỳ với gần đây như hai câu hỏi. Riêng dấu hay khoảng tin cậy không xác lập kỹ năng, nhân quả hay lợi suất vượt tương lai.",
      ],
    ),
  },
  check: check(
    [
      "Print fitted fund excess return using the market excess return, not the gross return.",
      "In lợi suất vượt của quỹ theo lợi suất thị trường vượt trội, không dùng lợi suất gộp.",
    ],
    "alpha <- .12\nbeta <- 1.25\nmarket <- 2.4\nrf <- .4",
    'cat(round(answer, 4), "\\n")',
    "2.62",
    "alpha + beta * (market - rf)",
  ),
  figure: {
    lesson: "windows-concept",
    description: [
      "With 36 months per fit, market beta falls from 1.1004 at the first window end to 0.6408 at the last. The dashed line marks beta = 1, not a confidence limit.",
      "Với 36 tháng mỗi lần khớp, beta thị trường giảm từ 1,1004 ở cuối cửa sổ đầu xuống 0,6408 ở cửa sổ cuối. Đường đứt là mốc beta = 1, không phải cận tin cậy.",
    ],
    code: `plot(as.Date(d$date[ends]), betas, type = "l", lwd = 2, col = "#306582",
     xlab = "Last month available", ylab = "Market slope",
     main = "The estimated exposure depends on the window")
abline(h = 1, col = "#a6462c", lty = 2)`,
  },
};
