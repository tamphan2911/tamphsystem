import { check } from "../r-returns-examples";
import { stats, work as w, type AppliedSection } from "./model";

const split = (cut: number, end: number) => `cut <- ${cut}\nend <- ${end}`;
const origin = (row: number, cut: number) => `origin <- ${row}\ncut <- ${cut}`;
const validation = (cut: number, middle: number) =>
  `cut <- ${cut}\nmiddle <- ${middle}`;
const data = `d$date <- as.Date(d$date)
stopifnot(!anyNA(d$date), !anyDuplicated(d$date))
d <- d[order(d$date), ]
stopifnot(all(diff(d$date) == 7))
z <- head(d, -1)
z$target <- tail(d$balance_bn, -1)
z$target_date <- tail(d$date, -1)
z$gain <- z$target - z$balance_bn
z$origin <- seq_len(nrow(z))`;
const fitting = `training <- z[z$origin < cut, ]
known <- complete.cases(training[c("balance_bn", "spread_bp", "flow_bn", "campaign", "target")])
training <- training[known, ]
simple <- lm(target ~ balance_bn, training)
multi <- lm(target ~ balance_bn + spread_bp + flow_bn + campaign, training)
stopifnot(multi$rank == 5)
mae <- function(e) mean(abs(e))
rmse <- function(e) sqrt(mean(e^2))`;

export const prediction: AppliedSection = {
  key: "r-ml",
  file: "riverbank-prediction.csv",
  fields: [
    "148 consecutive synthetic weeks with labels in date. balance_bn is the observed weekly treasury balance in billion VND, spread_bp the benchmark spread in basis points, flow_bn the net flow in billion VND, and campaign a 0/1 known program indicator. These features are assumed available after that weekly close. NA marks unavailable flows; next week's target is built from the next balance, never used as an input at the current origin.",
    "148 tuần giả lập liên tiếp với nhãn date. balance_bn là số dư ngân quỹ theo tuần (tỷ đồng), spread_bp là chênh lãi suất chuẩn theo điểm cơ bản, flow_bn là dòng tiền ròng theo tỷ đồng, campaign là chỉ báo chương trình 0/1 đã biết. Các đầu vào giả định có sau mốc đóng tuần. NA là thiếu dòng tiền; nhãn tuần sau lấy từ số dư tuần sau, không đưa vào đầu vào tại mốc hiện tại.",
  ],
  brief: [
    "Build a one-week-ahead treasury forecast with supervised learning. Define an auditable target, compare a one-predictor baseline to a multiple-predictor regression on identical rows, and review missing features and drift. The task is prediction, not a causal estimate of the program's effect.",
    "Xây dựng dự báo ngân quỹ trước một tuần bằng học giám sát. Định nhãn kiểm được, so hồi quy một và nhiều biến trên đúng cùng dòng, xem thiếu đầu vào và trôi. Mục tiêu là dự báo, không phải ước tác động nhân quả của chương trình.",
  ],
  recipes: {
    targets: {
      concept: [
        "Supervised prediction learns from rows with observed outcomes. For a forecast made after week t closes, the feature row is the information known at t and target is the balance observed at t+1. The target can be constructed retrospectively for fitting or scoring, but is forbidden as a feature at t. The last row of the observed series has no next-week label.",
        "Dự báo giám sát học từ các dòng có kết quả quan sát. Nếu dự báo sau khi đóng tuần t, dòng đầu vào là thông tin biết ở t, nhãn là số dư quan sát t+1. Có thể lập nhãn hồi cứu để khớp hoặc chấm, nhưng không được đưa vào đầu vào t. Dòng cuối chuỗi không có nhãn tuần sau.",
      ],
      method: [
        "1. Parse and sort the dates. Check every consecutive label is seven days apart so a one-row shift actually means one week.\n2. Pair each row t's features with row t+1's balance and target date. Store the current and target dates separately.\n3. Use only training labels already observed by the cutoff. If the latest available week is cut, permissible training pairs have origin < cut; the forecast issued at cut targets the next week.",
        "1. Đọc và sắp ngày. Kiểm hai nhãn liền kề cách đúng bảy ngày để dịch một dòng nghĩa là một tuần.\n2. Ghép đầu vào dòng t với số dư và ngày đích ở t+1. Lưu riêng ngày gốc và ngày đích.\n3. Chỉ huấn luyện với nhãn đã quan sát tới mốc cắt. Nếu tuần cuối đã biết là cut thì cặp huấn luyện có gốc < cut; dự báo phát hành tại cut nhắm tuần sau.",
      ],
      read: [
        "The training count is the number of labeled pairs before any complete-feature filtering. Even a labeled evaluation row can have an unavailable flow input.",
        "Số cặp huấn luyện là số cặp có nhãn trước lọc biến đủ. Một dòng đánh giá có nhãn vẫn có thể thiếu dòng tiền.",
      ],
      limits: [
        "A future timestamp, revised month-end total or tomorrow's close can leak outcome information even if it correlates strongly. In real data, check availability timestamps of source revisions, not just observation date.",
        "Dấu thời gian tương lai, số tổng cuối kỳ sửa sau hoặc giá đóng ngày mai đều có thể rò nhãn dù tương quan cao. Với dữ liệu thật, kiểm lúc bản sửa có sẵn, không chỉ ngày quan sát.",
      ],
      source: [
        "Forecasting: Time series cross-validation",
        "https://otexts.com/fpp3/toolbox.html#sec-tscv",
      ],
      code: `${data}
stopifnot(origin >= 1, origin <= nrow(z))
j <- z[origin, ]
show("Origin / target date", format(c(j$date, j$target_date)))
show("Current / next balance / change (bn VND)", c(j$balance_bn, j$target, j$gain))
show("Complete flow at origin", if (is.na(j$flow_bn)) "no" else "yes")
show("Training pairs available by cutoff / evaluation pairs", c(sum(z$origin < cut), sum(z$origin >= cut)))`,
    },
    "simple-fit": {
      concept: [
        "Ordinary least squares (OLS) picks an intercept and slope to minimize squared training residuals. A residual is observed minus fitted on training; a forecast error uses an outcome not used in estimation. Regress the next balance on the current balance. The last observed level is a meaningful naïve benchmark, not an estimate fitted to the holdout.",
        "Bình phương tối thiểu (OLS) chọn hệ số chặn và góc để giảm tổng bình phương phần dư huấn luyện. Phần dư là thực tế trừ giá trị khớp nội mẫu; sai số thử dùng kết quả không dùng lúc ước lượng. Hồi quy số dư tới theo số dư hiện tại. Mức cuối đã biết là chuẩn ngây thơ có ý nghĩa, không phải ước từ mẫu kiểm tra.",
      ],
      method: [
        "1. Fit only origins whose target was known by cut. Set evaluation origins from cut through end; every row's outcome is the next week.\n2. Predict without updating the fit or using future target values. Compute mean absolute error (MAE), and training/test root mean squared error (RMSE) as sqrt(mean(error²)). Use actual−forecast with both models.\n3. Count cases outside the training input range. A linear point forecast remains computable there, but extrapolation is not validated by algebra.",
        "1. Chỉ khớp mốc gốc có nhãn biết tới cut. Đánh giá từ gốc cut đến end; kết quả mỗi dòng là tuần kế.\n2. Dự báo không cập nhật mô hình hay dùng giá trị đích tương lai. Tính sai số tuyệt đối trung bình (MAE) và căn sai số bình phương trung bình (RMSE) nội/ngoại mẫu bằng căn trung bình bình phương sai số. Hai mô hình đều lấy thực tế trừ dự báo.\n3. Đếm trường hợp ngoài miền đầu vào huấn luyện. Tuyến tính vẫn tính được nhưng phép đại số không xác thực ngoại suy.",
      ],
      read: [
        "Errors are measured in billion VND. The train RMSE and test RMSE are not estimates on the same dates or from the same information sets. The second test result is last-level error on the same targets.",
        "Sai số theo tỷ đồng. RMSE huấn luyện và kiểm tra không cùng ngày hoặc cùng tập thông tin. Số kiểm tra thứ hai là lỗi chuẩn mức cuối trên đúng ngày đích.",
      ],
      limits: [
        "Good in-sample fit is not evidence of extrapolation or causality. If the evaluation period is used to choose or calibrate a model, keep a later untouched period.",
        "Độ khớp nội mẫu tốt không chứng minh ngoại suy hay nhân quả. Nếu dùng đoạn đánh giá để chọn hoặc hiệu chỉnh, giữ đoạn sau chưa xem.",
      ],
      source: stats("lm", "R stats: Fitting linear models"),
      code: `${data}
training <- z[z$origin < cut, ]
test <- z[z$origin >= cut & z$origin <= end, ]
fit <- lm(target ~ balance_bn, training)
est <- predict(fit, newdata = test)
rmse <- function(e) sqrt(mean(e^2))
base <- test$target - test$balance_bn
err <- test$target - est
show("Intercept / slope", coef(fit))
show("Training RMSE; test model / naive RMSE", c(rmse(residuals(fit)), rmse(err), rmse(base)))
show("Test model / naive MAE", c(mean(abs(err)), mean(abs(base))))
show("Out-of-range inputs", sum(test$balance_bn < min(training$balance_bn) | test$balance_bn > max(training$balance_bn)))`,
    },
    predictors: {
      concept: [
        "Adding timely predictors can reduce avoidable forecast error, but increases data requirements and risk of overfitting. A fair comparison holds targets and fitting rows constant when comparing model specifications. Missing-feature handling is a separate operational policy, not a reason to silently drop difficult dates from the dashboard.",
        "Thêm biến dự báo đúng lúc có thể giảm lỗi nhưng tăng nhu cầu dữ liệu và rủi ro quá khớp. So sánh công bằng giữ cùng đích và dòng khớp khi so đặc tả. Xử lý biến thiếu là chính sách vận hành riêng, không phải lý do âm thầm bỏ ngày khó khỏi báo cáo.",
      ],
      method: [
        "1. Restrict both fits to the same complete training rows. Estimate the simple model and the model with balance, spread, flow, and program indicator.\n2. For both models score the exact same complete holdout rows and report coverage out of all eligible targets.\n3. For an operational comparison, fall back to the simple fit on missing-feature rows, then score the complete deployment rule on all targets. Do not re-fit within the holdout.",
        "1. Hạn chế hai khớp trên cùng dòng huấn luyện đủ biến. Ước mô hình đơn và mô hình dùng số dư, chênh lãi, dòng tiền và chỉ báo chương trình.\n2. Chấm cả hai trên đúng cùng dòng kiểm tra đủ biến và báo độ phủ trên mọi đích đủ điều kiện.\n3. Khi so vận hành, quay về mô hình đơn nếu thiếu biến rồi chấm toàn bộ quy tắc trên mọi đích. Không khớp lại trong đoạn giữ lại.",
      ],
      read: [
        "Matched MAEs describe the shared rows. Fallback MAE includes both present and missing features, and should be compared against simple-model MAE on the same full target set.",
        "MAE ghép chỉ mô tả dòng chung. MAE có dự phòng bao gồm đủ và thiếu biến, cần so với MAE mô hình đơn trên cùng tập đích đầy đủ.",
      ],
      limits: [
        "Missingness may concentrate in difficult weeks. Complete-case scores alone can flatter a model. In extensions using categorical predictors, reserve a policy for unseen levels before deploying.",
        "Thiếu biến có thể tập trung vào tuần khó. Chỉ chấm dòng đủ biến có thể làm mô hình trông tốt hơn. Nếu dùng biến phân loại, cần chính sách cho mức chưa gặp trước triển khai.",
      ],
      source: stats("predict.lm", "R stats: Predicting on a new data frame"),
      code: `${data}
${fitting}
test <- z[z$origin >= cut & z$origin <= end, ]
eligible <- complete.cases(test[c("balance_bn", "spread_bp", "flow_bn", "campaign")])
base <- predict(simple, newdata = test)
enriched <- predict(multi, newdata = test[eligible, ])
fallback <- base
fallback[eligible] <- enriched
show("All / matched targets", c(nrow(test), sum(eligible)))
show("Matched simple / multi MAE", c(mae(test$target[eligible] - base[eligible]), mae(test$target[eligible] - enriched)))
show("All-target simple / fallback MAE", c(mae(test$target - base), mae(test$target - fallback)))`,
    },
    validation: {
      concept: [
        "A chronological validation interval can help compare methods; a final holdout stays separate from those decisions. Drift can mean that the inputs, the target distribution or the relationship between them changes. A period with repeated positive errors (actual−forecast) may flag underprediction, not prove which cause produced it.",
        "Đoạn xác thực theo thời gian giúp so phương pháp; mẫu kiểm tra cuối phải tách khỏi quyết định đó. Trôi có thể là thay đổi đầu vào, phân phối nhãn hoặc quan hệ giữa chúng. Kỳ nhiều sai số dương (thực tế−dự báo) có thể báo dự báo thấp, không chứng minh nguyên nhân.",
      ],
      method: [
        "1. Freeze both fits using labels known before evaluation begins. Score an early validation block and a later test block without refitting. For missing features use the same fixed fallback rule.\n2. Compute signed bias and RMSE by target period. Compare multiple predictors with fallback against last observed balance on exactly the same dates.\n3. Plot signed errors in order. Use the period split and missing feature coverage to investigate drift. If you change the model after examining the final period, reserve new future data.",
        "1. Khóa hai mô hình từ nhãn đã biết trước đánh giá. Chấm đoạn xác thực sớm và đoạn kiểm tra sau không khớp lại. Thiếu biến dùng cùng quy tắc dự phòng cố định.\n2. Tính sai lệch có dấu và RMSE theo kỳ đích. So mô hình nhiều biến có dự phòng với số dư cuối quan sát trên đúng ngày.\n3. Vẽ sai số có dấu theo thứ tự. Dùng phần chia và độ phủ biến để điều tra trôi. Nếu sửa sau khi thấy đoạn cuối, dành dữ liệu tương lai mới.",
      ],
      read: [
        "Positive mean error means underprediction. The same RMSE can hide offsetting errors, so inspect both signed error and dispersion. Fallback rows remain in the denominator.",
        "Trung bình lỗi dương nghĩa là dự báo thấp. Cùng RMSE có thể che sai số triệt nhau, nên đọc cả lỗi có dấu và độ phân tán. Dòng dự phòng vẫn nằm trong mẫu số.",
      ],
      limits: [
        "Periods chosen after observing a break are useful diagnostics but do not give a fresh unbiased estimate. A program indicator in a forecast model is not a causal coefficient.",
        "Đoạn chọn sau khi thấy gãy có ích chẩn đoán nhưng không cho ước lượng mới không chệch. Chỉ báo chương trình trong mô hình dự báo không phải hệ số nhân quả.",
      ],
      source: [
        "Forecasting: Chronological evaluation and test sets",
        "https://otexts.com/fpp3/toolbox.html#sec-tscv",
      ],
      code: `${data}
${fitting}
test <- z[z$origin >= cut, ]
ok <- complete.cases(test[c("balance_bn", "spread_bp", "flow_bn", "campaign")])
pred <- predict(simple, newdata = test)
pred[ok] <- predict(multi, newdata = test[ok, ])
error <- test$target - pred
base <- test$target - test$balance_bn
group <- ifelse(test$origin < middle, "validation", "final")
for (label in c("validation", "final")) {
  j <- group == label
  show(paste(label, "count / complete"), c(sum(j), sum(ok[j])))
  show(paste(label, "bias / model RMSE / naive RMSE"), c(mean(error[j]), rmse(error[j]), rmse(base[j])))
}`,
    },
  },
  lessons: {
    brief: w(
      "targets",
      ["Prediction audit brief", "Yêu cầu rà soát dự báo"],
      origin(84, 100),
      origin(100, 100),
      [
        "Write the target date before opening the feature table.",
        "Ghi ngày đích trước khi xem bảng biến.",
      ],
      [
        "At the cutoff row, the next target belongs to evaluation, not training. Training labels are defined by availability.",
        "Tại dòng mốc cắt, nhãn tuần sau thuộc đánh giá, không thuộc huấn luyện. Nhãn huấn luyện theo lúc có thông tin.",
      ],
    ),
    "targets-concept": w(
      "targets",
      [
        "Align a weekly target with its feature date",
        "Căn nhãn tuần với ngày biến đầu vào",
      ],
      origin(2, 90),
      origin(3, 90),
      [
        "The current balance becomes the previous example's target when moving forward one row.",
        "Số dư hiện tại trở thành nhãn ví dụ trước khi tiến một dòng.",
      ],
      [
        "The later feature row starts at the preceding target date. That value was unavailable at the original origin.",
        "Dòng biến sau bắt đầu tại ngày đích trước. Giá trị đó chưa có tại gốc ban đầu.",
      ],
    ),
    "targets-worked": w(
      "targets",
      [
        "Audit the last admissible training label",
        "Đối soát nhãn huấn luyện cuối hợp lệ",
      ],
      origin(95, 96),
      origin(96, 96),
      [
        "The cut is the last observed balance, not the last training feature row.",
        "Mốc cắt là số dư quan sát cuối, không phải dòng biến huấn luyện cuối.",
      ],
      [
        "Origin 95 can use its already observed week-96 label for training. Origin 96 has a week-97 label and belongs to out-of-sample prediction.",
        "Gốc 95 dùng nhãn tuần 96 đã quan sát để học. Gốc 96 có nhãn tuần 97 nên thuộc dự báo ngoài mẫu.",
      ],
    ),
    "targets-practice": w(
      "targets",
      [
        "Document why a labeled row may lack a feature",
        "Ghi lý do dòng có nhãn vẫn thiếu biến",
      ],
      origin(8, 90),
      origin(9, 90),
      [
        "Label eligibility and predictor availability must be recorded separately.",
        "Điều kiện có nhãn và độ sẵn có của biến phải ghi riêng.",
      ],
      [
        "Flow is absent on row 9. The future balance can be scored eventually, but strict multi-feature prediction requires fallback that week.",
        "Dòng 9 thiếu dòng tiền. Về sau vẫn chấm được số dư, nhưng dự báo đa biến nghiêm cần dự phòng tuần đó.",
      ],
    ),
    video: w(
      "simple-fit",
      [
        "Video companion: Check one-predictor forecast errors",
        "Bài kèm video: Kiểm sai số dự báo một biến",
      ],
      split(88, 111),
      split(88, 130),
      [
        "The linked video is in English. Reproduce the independent cash-balance example below to practice the same evaluation concepts.",
        "Video liên kết nói tiếng Anh. Tái lập ví dụ số dư độc lập dưới đây để luyện các khái niệm đánh giá.",
      ],
      [
        "The fit stays fixed while score dates change. Explain error units and why one favorable period is insufficient.",
        "Mô hình cố định còn ngày chấm đổi. Giải thích đơn vị sai số và vì sao một đoạn thuận lợi chưa đủ.",
      ],
    ),
    reading: w(
      "simple-fit",
      ["Read RMSE in the units of the target", "Đọc RMSE theo đơn vị nhãn"],
      split(96, 116),
      split(96, 144),
      [
        "RMSE penalizes larger misses more than MAE but stays in the balance's original units.",
        "RMSE phạt lỗi lớn mạnh hơn MAE nhưng vẫn cùng đơn vị số dư.",
      ],
      [
        "Longer scoring does not revise the model. A wider RMSE–MAE gap can point to larger isolated misses; inspect the individual errors.",
        "Chấm dài hơn không đổi mô hình. RMSE chênh MAE xa có thể do lỗi lớn riêng lẻ; xem từng sai số.",
      ],
    ),
    lab: w(
      "simple-fit",
      [
        "Lab: Compare average error with squared loss",
        "Thực hành: So lỗi tuyệt đối với lỗi bình phương",
      ],
      split(90, 108),
      split(90, 139),
      [
        "The calculator shows how a large error affects RMSE in million VND. The script extends the comparison to ordered synthetic outcomes measured in billion VND; compare the logic, not unconverted numbers.",
        "Công cụ cho thấy lỗi lớn ảnh hưởng RMSE theo triệu đồng. Mã mở rộng sang kết quả giả lập có thứ tự tính theo tỷ đồng; so logic, không so trực tiếp số chưa đổi đơn vị.",
      ],
      [
        "Compare both MAE and RMSE with the last-level baseline. Report the eval dates; neither metric uses arbitrary units.",
        "So cả MAE lẫn RMSE với chuẩn mức cuối. Báo kỳ đánh giá; hai thước đo dùng đúng đơn vị kết quả.",
      ],
    ),
    "simple-fit-concept": w(
      "simple-fit",
      [
        "Fit and score a one-input linear forecast",
        "Khớp và chấm dự báo tuyến tính một biến",
      ],
      split(85, 110),
      split(100, 125),
      [
        "Keep the evaluation strictly later than each chosen training cutoff.",
        "Giữ đánh giá nghiêm ngặt sau mỗi mốc cắt.",
      ],
      [
        "Model coefficients and target dates both change between these runs. Compare model and benchmark within each run before commenting about drift.",
        "Hệ số và ngày đích đều đổi giữa hai lượt. So mô hình với chuẩn trong từng lượt trước khi bàn trôi.",
      ],
    ),
    "simple-fit-worked": w(
      "simple-fit",
      [
        "Separate training residuals from later errors",
        "Tách phần dư huấn luyện khỏi sai số kỳ sau",
      ],
      split(110, 121),
      split(110, 147),
      [
        "Read residual RMSE once from the training fit and test errors from predictions.",
        "Đọc RMSE phần dư từ mô hình học và sai số kiểm từ dự báo.",
      ],
      [
        "Training RMSE must stay fixed. The test set extends into later conditions, whose errors are not stable by assumption.",
        "RMSE huấn luyện phải giữ nguyên. Mẫu kiểm mở sang điều kiện sau, không mặc định sai số ổn định.",
      ],
    ),
    "simple-fit-practice": w(
      "simple-fit",
      [
        "Flag input values beyond the training range",
        "Gắn cờ giá trị ngoài miền huấn luyện",
      ],
      split(72, 100),
      split(72, 147),
      [
        "A valid numeric prediction is not the same as supported interpolation.",
        "Dự báo có số hợp lệ không giống nội suy có căn cứ.",
      ],
      [
        "As the window extends, out-of-range counts cannot fall. A large miss on extrapolation should be tracked without removing that row from the score.",
        "Kéo dài kỳ thì số ngoài miền không thể giảm. Ghi lỗi lớn do ngoại suy nhưng không xóa dòng khỏi điểm.",
      ],
    ),
    "predictors-concept": w(
      "predictors",
      [
        "Keep the comparison rows identical",
        "Giữ nguyên các dòng khi so mô hình",
      ],
      split(92, 117),
      split(92, 132),
      [
        "The richer model needs flow while the simple model doesn't.",
        "Mô hình nhiều biến cần dòng tiền còn mô hình đơn không cần.",
      ],
      [
        "Matched scores can differ from operational scores. Report coverage to reveal how many dates the enriched forecast actually exists.",
        "Điểm trên dòng ghép có thể khác điểm vận hành. Báo độ phủ để biết có bao nhiêu ngày dự báo tăng cường tồn tại.",
      ],
    ),
    "predictors-worked": w(
      "predictors",
      [
        "Evaluate an explicit missing-flow fallback",
        "Đánh giá phương án dự phòng khi thiếu dòng tiền",
      ],
      split(100, 124),
      split(100, 147),
      [
        "Use the simpler estimate if one required predictor has not arrived.",
        "Dùng dự báo đơn nếu biến bắt buộc chưa có.",
      ],
      [
        "The fallback uses both models yet produces one forecast per eligible date. This is the real deployment quantity, separate from a best-case comparison on complete rows.",
        "Phương án dùng cả hai mô hình nhưng cho một dự báo mỗi ngày đích. Đây là đại lượng vận hành, khác so trường hợp thuận lợi đủ biến.",
      ],
    ),
    "predictors-practice": w(
      "predictors",
      [
        "Compare extra features before and after the reporting change",
        "So biến thêm trước và sau thay đổi báo cáo",
      ],
      split(92, 110),
      split(113, 147),
      [
        "Treat the second run as a separate cohort with its own cutoff.",
        "Coi lượt hai là nhóm khác với mốc cắt riêng.",
      ],
      [
        "A difference across cohorts mixes model estimation and environment. Separate it from the matched model contrast within either cohort.",
        "Khác biệt giữa nhóm trộn ước lượng với môi trường. Tách khỏi phép so mô hình trên dòng chung trong từng nhóm.",
      ],
    ),
    practice: w(
      "validation",
      [
        "Freeze a validation plan before scoring",
        "Chốt kế hoạch xác thực trước khi chấm",
      ],
      validation(88, 110),
      validation(88, 118),
      [
        "Move the validation–test boundary to see why selecting it afterward matters.",
        "Dịch ranh xác thực–kiểm tra để thấy tác hại của chọn sau.",
      ],
      [
        "Both fitted models are unchanged. The labels now group different targets, so comparing final scores between runs is not independent confirmation.",
        "Hai mô hình đã khớp không đổi. Nhãn nhóm gom khác ngày, nên so điểm cuối giữa hai lượt không là kiểm độc lập.",
      ],
    ),
    "r-trace": w(
      "targets",
      [
        "Trace target construction and the cutoff inequality",
        "Theo vết ghép nhãn và bất đẳng thức mốc cắt",
      ],
      origin(110, 111),
      origin(111, 111),
      [
        "The inequality for train is strict on origins because the target is one week later.",
        "Bất đẳng thức huấn luyện nghiêm theo gốc vì nhãn muộn một tuần.",
      ],
      [
        "Write out both dates to make clear which label was actually known. Using the cutoff's next value while fitting would leak.",
        "Viết hai ngày để rõ nhãn nào thực sự đã biết. Dùng số sau mốc cắt để khớp gây rò.",
      ],
    ),
    "r-code": w(
      "simple-fit",
      [
        "Code a native-unit forecast error score",
        "Viết điểm sai số theo đúng đơn vị",
      ],
      split(94, 114),
      split(94, 136),
      [
        "Keep error sign before squaring and distinguish it from absolute loss.",
        "Giữ dấu trước bình phương và phân biệt với mất mát tuyệt đối.",
      ],
      [
        "An average signed error near zero can hide opposing mistakes. RMSE remains nonnegative and gives extra influence to large misses.",
        "Lỗi trung bình có dấu gần 0 có thể che sai lệch trái dấu. RMSE không âm và nhấn lỗi lớn.",
      ],
    ),
    "validation-concept": w(
      "validation",
      [
        "Monitor bias and dispersion in chronological groups",
        "Theo dõi sai lệch và phân tán theo nhóm thời gian",
      ],
      validation(91, 113),
      validation(91, 120),
      [
        "A shift in sign over time is visible in a signed-error plot.",
        "Đổi dấu theo thời gian thấy trên đồ thị sai số có dấu.",
      ],
      [
        "A change in reporting period can alter aggregate bias. Show counts and fallback coverage with every score.",
        "Đổi kỳ báo cáo có thể đổi sai lệch tổng. Luôn báo số đếm và độ phủ dự phòng cùng điểm.",
      ],
    ),
    "validation-worked": w(
      "validation",
      [
        "Diagnose a persistent underprediction episode",
        "Chẩn đoán giai đoạn dự báo thấp dai dẳng",
      ],
      validation(86, 112),
      validation(86, 117),
      [
        "The synthetic balance process rises in the late weeks; actual minus predicted helps identify the direction.",
        "Quá trình số dư giả lập tăng ở tuần cuối; thực tế trừ dự báo chỉ hướng.",
      ],
      [
        "Compare bias and RMSE: persistent positive errors suggest a level shift worth investigating. A high RMSE alone does not identify its sign.",
        "So sai lệch và RMSE: lỗi dương dai dẳng gợi ý đổi mức cần điều tra. RMSE cao không cho biết dấu.",
      ],
    ),
    "validation-practice": w(
      "validation",
      [
        "Distinguish an updated fit from an independent test",
        "Phân biệt mô hình cập nhật và lần kiểm độc lập",
      ],
      validation(94, 126),
      validation(108, 126),
      [
        "More recent training information can alter forecast errors; the final dates are held fixed here.",
        "Thông tin huấn luyện gần đây hơn có thể đổi lỗi; ở đây giữ ngày kiểm tra cuối.",
      ],
      [
        "Do not choose between these two fits by final results and still claim an unbiased score. Use earlier validation, then reserve a fresh holdout.",
        "Không chọn giữa hai khớp bằng kết quả cuối rồi vẫn gọi điểm không chệch. Dùng xác thực sớm rồi giữ mẫu mới.",
      ],
    ),
    "decision-memo": w(
      "validation",
      [
        "Write a forecast deployment and fallback note",
        "Viết ghi chú triển khai và dự phòng dự báo",
      ],
      validation(96, 114),
      validation(96, 124),
      [
        "Include prediction origin, fallback, coverage, aligned baseline, signed bias and a plan for drift.",
        "Nêu mốc dự báo, dự phòng, độ phủ, chuẩn căn ngày, sai lệch có dấu và phương án khi trôi.",
      ],
      [
        "If an updated process or new feature is adopted, evaluate on later untouched weeks. The course example is predictive, not an estimate of program impact.",
        "Nếu áp quy trình cập nhật hay biến mới, đánh giá trên tuần chưa dùng. Ví dụ để dự báo, không ước tác động chương trình.",
      ],
    ),
  },
  check: check(
    [
      "Print root mean squared error over the aligned targets, in billion VND.",
      "In căn sai số bình phương trung bình trên đích đã căn, theo tỷ đồng.",
    ],
    "actual <- c(60, 64, 65, 66)\npred <- c(59, 66, 66, 64)",
    'cat(round(answer, 4), "\\n")',
    "1.5811",
    "sqrt(mean((actual - pred)^2))",
  ),
  figure: {
    lesson: "validation-worked",
    description: [
      "The model's mean underprediction rises from 0.5876 billion VND in validation to 4.1202 billion VND in the final block. Compare the signed errors against the horizontal zero line.",
      "Mức dự báo thấp trung bình tăng từ 0,5876 tỷ đồng trong xác thực lên 4,1202 tỷ đồng ở kỳ cuối. Đối chiếu lỗi có dấu với đường ngang 0.",
    ],
    code: `plot(test$target_date, error, type = "b", pch = 16, col = "#306582",
     ylab = "Forecast error (billion VND)", xlab = "Target week",
     main = "Positive errors indicate underprediction")
abline(h = 0, col = "gray50", lty = 2)
abline(v = test$target_date[which(group == "final")[1]], col = "#a6462c", lty = 3, lwd = 2)
legend("topleft", "Final test begins", col = "#a6462c", lty = 3, bty = "n")`,
  },
};
