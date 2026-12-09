import { rExample } from "./r-foundations-format";
import type { Text } from "./types";

export const seriesFiles = {
  calendar: "riverbank-series-calendar.csv",
  quotes: "riverbank-series-quotes.csv",
  balances: "riverbank-series-balances.csv",
} as const;

type FileKey = keyof typeof seriesFiles;
const practice = "/course-materials/practice/r-finance";
const fileDetails: Record<FileKey, Text> = {
  calendar: [
    "`date` (YYYY-MM-DD) lists the eight scheduled sessions in the synthetic extract, not every calendar date.",
    "`date` (YYYY-MM-DD) liệt kê tám phiên dự kiến trong dữ liệu giả lập, không phải mọi ngày lịch.",
  ],
  quotes: [
    "`date` is the session date, `revision` is the integer version of its close (higher is newer), and `price_kvnd` is the synthetic closing price in thousand VND per unit. The file is unsorted; April 16 has two revisions and April 15 has no quote.",
    "`date` là ngày phiên, `revision` là số nguyên chỉ phiên bản giá đóng cửa (số lớn hơn là bản mới hơn), và `price_kvnd` là giá đóng cửa giả lập theo nghìn đồng mỗi đơn vị. Tệp chưa sắp xếp; 16/4 có hai phiên bản, còn 15/4 không có giá.",
  ],
  balances: [
    "`month` (YYYY-MM) identifies each month-end observation; the script uses its first calendar day as a label. `balance_bn_vnd` is a synthetic closing treasury balance in billion VND. The CSV has 72 consecutive months from January 2019 through December 2024, with no gaps. It was generated from persistent noisy monthly changes, not real client data.",
    "`month` (YYYY-MM) định danh quan sát cuối tháng; mã dùng ngày đầu tháng làm nhãn. `balance_bn_vnd` là số dư ngân quỹ cuối tháng giả lập theo tỷ đồng. Tệp có 72 tháng liên tục từ tháng 1/2019 đến tháng 12/2024, không thiếu kỳ. Số liệu tạo từ biến động tháng có tính dai dẳng và nhiễu, không phải dữ liệu khách hàng thật.",
  ],
};

export function seriesDownload(key: FileKey, lang: 0 | 1) {
  const name = seriesFiles[key];
  return `[${lang ? "Tải tệp" : "Download"} \`${name}\`](${practice}/${name}): ${fileDetails[key][lang]}`;
}

export function seriesDownloads(keys: readonly FileKey[], lang: 0 | 1) {
  return [
    ...keys.map((key) => `- ${seriesDownload(key, lang)}`),
    "",
    lang
      ? "Đặt các tệp vào thư mục làm việc của R (gõ `getwd()` để kiểm tra) và giữ nguyên tên. Chạy toàn bộ mã bằng R cơ bản trên máy. Ô kiểm tra nhanh trên web đã có dữ liệu riêng, không cần tải tệp lên."
      : "Put the files in R's working directory (check with `getwd()`) and keep their filenames. Run the full script in base R on your computer. The browser quick check has its own inputs and needs no upload.",
  ].join("\n");
}

const trading = ["calendar", "quotes"] as const;
const monthly = ["balances"] as const;
const tradeLoad = `cal <- read.csv("${seriesFiles.calendar}")
q <- read.csv("${seriesFiles.quotes}")
cal$date <- as.Date(cal$date)
q$date <- as.Date(q$date)
stopifnot(!anyNA(cal$date), !anyDuplicated(cal$date), !anyNA(q),
          all(q$date %in% cal$date), all(q$price_kvnd > 0),
          all(q$revision > 0 & q$revision == floor(q$revision)),
          !anyDuplicated(q[c("date", "revision")]))
cal <- cal[order(cal$date), , drop = FALSE]
q <- q[order(q$date, -q$revision), ]
latest <- q[!duplicated(q$date), ]
p <- latest$price_kvnd[match(cal$date, latest$date)]`;

const monthLoad = `d <- read.csv("${seriesFiles.balances}")
date <- as.Date(paste0(d$month, "-01"))
stopifnot(!anyNA(date), !anyDuplicated(date))
i <- order(date)
date <- date[i]
y <- d$balance_bn_vnd[i]
stopifnot(all(is.finite(y) & y > 0),
          identical(date, seq(min(date), max(date), by = "month")))`;

const cutoff = `train <- y[date <= as.Date("2023-12-01")]
change <- diff(train)`;
const arFit = `pairs <- data.frame(now = change[-1], previous = change[-length(change)])
fit <- lm(now ~ previous, data = pairs)`;
const rolling = `origins <- which(date >= as.Date("2023-12-01") & seq_along(y) < length(y))
pred <- t(vapply(origins, function(k) {
  history <- y[seq_len(k)]
  fit <- arima(history, order = c(1, 1, 0), method = "ML")
  c(naive = tail(history, 1),
    drift = tail(history, 1) + mean(diff(history)),
    arima = as.numeric(predict(fit, n.ahead = 1)$pred))
}, numeric(3)))
actual <- y[origins + 1]
error <- actual - pred
mae <- colMeans(abs(error))
rmse <- sqrt(colMeans(error^2))`;

export const seriesExamples = {
  calendar: {
    files: trading,
    figure: "calendar-gap",
    code: `${tradeLoad}
plot(seq_along(p), p, type = "b", pch = 19, lwd = 2,
     col = "#226488", xaxt = "n", xlab = "Scheduled trading session (April 2026)",
     ylab = "Close (thousand VND)", main = "Keep the missing session visible")
axis(1, at = seq_along(p), labels = format(cal$date, "%d"))
abline(v = which(is.na(p)), lty = 2, col = "#a6462c")
cat("Scheduled / raw / aligned observed:", nrow(cal), nrow(q), sum(!is.na(p)), "\\n")
cat("Missing:", format(cal$date[is.na(p)]), "\\n")
cat("Apr 16 close / revision:", p[cal$date == "2026-04-16"],
    latest$revision[latest$date == "2026-04-16"], "\\n")`,
    output:
      "Scheduled / raw / aligned observed: 8 8 7\nMissing: 2026-04-15\nApr 16 close / revision: 104 2",
  },
  revisions: {
    files: trading,
    code: `${tradeLoad}
versions <- q[q$date == as.Date("2026-04-16"), ]
stopifnot(nrow(versions) >= 2)
cat("Revision order:", versions$revision, "\\n")
cat("Superseded / accepted:", versions$price_kvnd[c(2, 1)], "\\n")
cat("Accepted minus superseded:", versions$price_kvnd[1] - versions$price_kvnd[2], "\\n")`,
    output:
      "Revision order: 2 1\nSuperseded / accepted: 103.5 104\nAccepted minus superseded: 0.5",
  },
  returns: {
    files: trading,
    code: `${tradeLoad}
previous <- c(NA_real_, head(p, -1))
ret <- 100 * (p / previous - 1)
cat("Returns, Apr 14 / 15 / 16 / 20:",
    round(ret[match(as.Date(c("2026-04-14", "2026-04-15", "2026-04-16", "2026-04-20")),
                    cal$date)], 4), "\\n")
cat("Defined one-session returns:", sum(!is.na(ret)), "\\n")
cat("Apr 14 to 16 endpoint return:", round(100 * (104 / 102 - 1), 4), "\\n")`,
    output:
      "Returns, Apr 14 / 15 / 16 / 20: 2 NA NA 1.9417\nDefined one-session returns: 5\nApr 14 to 16 endpoint return: 1.9608",
  },
  lags: {
    files: monthly,
    code: `${monthLoad}
change <- c(NA_real_, diff(y))
lag_change <- c(NA_real_, head(change, -1))
z <- data.frame(month = format(date, "%Y-%m"), change, lag_change)
print(head(z, 4), row.names = FALSE, digits = 6)
cat("Usable response/lag pairs:", sum(complete.cases(z)), "\\n")`,
    output:
      "month change lag_change\n 2019-01     NA         NA\n 2019-02 -0.888         NA\n 2019-03 -1.155     -0.888\n 2019-04 -2.076     -1.155\nUsable response/lag pairs: 70",
  },
  orientation: {
    files: monthly,
    code: `${monthLoad}
cat("First three balances:", head(y, 3), "\\n")
cat("First two monthly changes:", round(diff(head(y, 3)), 3), "\\n")`,
    output:
      "First three balances: 85 84.112 82.957\nFirst two monthly changes: -0.888 -1.155",
  },
  differences: {
    files: monthly,
    figure: "balances-and-changes",
    code: `${monthLoad}
change <- diff(y)
old <- par(mfrow = c(2, 1), mar = c(3.3, 4.7, 2.2, 1.0), las = 1)
plot(date, y, type = "l", col = "#226488", lwd = 2, xlab = "",
     ylab = "Billion VND", main = "Treasury balance")
plot(date[-1], change, type = "l", col = "#226488", lwd = 2, xlab = "",
     ylab = "Billion VND / month", main = "First differences")
abline(h = 0, col = "#a6462c", lty = 2)
par(old)
cat("Level, first / last:", y[1], tail(y, 1), "\\n")
cat("Mean change, first / last 24:", round(mean(head(change, 24)), 3),
    round(mean(tail(change, 24)), 3), "\\n")
cat("SD of change, first / last 24:", round(sd(head(change, 24)), 3),
    round(sd(tail(change, 24)), 3), "\\n")`,
    output:
      "Level, first / last: 85 86.862\nMean change, first / last 24: -0.318 0.837\nSD of change, first / last 24: 1.375 1.686",
  },
  growth: {
    files: monthly,
    code: `${monthLoad}
k <- match(as.Date("2019-02-01"), date)
previous <- y[k - 1]
current <- y[k]
simple <- 100 * (current / previous - 1)
log_growth <- 100 * (log(current) - log(previous))
cat("Previous / current:", previous, current, "\\n")
cat("Absolute / simple pct / log pct:",
    round(c(current - previous, simple, log_growth), 5), "\\n")
cat("Simple pct recovered:", round(100 * expm1(log_growth / 100), 5), "\\n")`,
    output:
      "Previous / current: 85 84.112\nAbsolute / simple pct / log pct: -0.888 -1.04471 -1.0502\nSimple pct recovered: -1.04471",
  },
  shift: {
    files: monthly,
    code: `${monthLoad}
k <- match(as.Date("2022-01-01"), date)
policy <- 8 * (date >= date[k])
reported <- y + policy
before <- diff(y)[k - 1]
after <- diff(reported)[k - 1]
cat("December / January base:", y[k - 1], y[k], "\\n")
cat("January change without / with policy:", round(c(before, after), 3), "\\n")
cat("February change without / with policy:",
    round(c(diff(y)[k], diff(reported)[k]), 3), "\\n")`,
    output:
      "December / January base: 73.581 75.941\nJanuary change without / with policy: 2.36 10.36\nFebruary change without / with policy: 4.203 4.203",
  },
  acf: {
    files: monthly,
    code: `${monthLoad}
${cutoff}
r <- acf(change, lag.max = 6, plot = FALSE)
cat("Observations:", length(change), "\\n")
cat("ACF at lags 1, 2, 6:", round(as.numeric(r$acf)[c(2, 3, 7)], 3), "\\n")
cat("White-noise reference bound:", round(1.96 / sqrt(length(change)), 3), "\\n")`,
    output:
      "Observations: 59\nACF at lags 1, 2, 6: 0.741 0.453 -0.121\nWhite-noise reference bound: 0.255",
  },
  residual: {
    files: monthly,
    figure: "residual-acf",
    code: `${monthLoad}
${cutoff}
fit <- arima(change, order = c(1, 0, 0), method = "ML")
e <- as.numeric(residuals(fit))
old <- par(mfrow = c(1, 2), mar = c(4.1, 4.2, 2.9, 1), las = 1)
acf(change, lag.max = 8, ylim = c(-0.45, 1.04), lwd = 2, main = "Monthly changes")
acf(e, lag.max = 8, ylim = c(-0.45, 1.04), lwd = 2, main = "AR(1) residuals")
par(old)
rho1 <- function(x) as.numeric(acf(x, lag.max = 1, plot = FALSE)$acf)[2]
cat("Lag 1, changes / residuals:", round(c(rho1(change), rho1(e)), 3), "\\n")
cat("AR coefficient:", round(coef(fit)[["ar1"]], 3), "\\n")`,
    output: "Lag 1, changes / residuals: 0.741 0.141\nAR coefficient: 0.76",
  },
  ljung: {
    files: monthly,
    code: `${monthLoad}
${cutoff}
fit <- arima(change, order = c(1, 0, 0), method = "ML")
raw <- Box.test(change, lag = 6, type = "Ljung-Box")
after <- Box.test(residuals(fit), lag = 6, type = "Ljung-Box", fitdf = 1)
cat("Raw Q / df:", round(raw$statistic, 3), raw$parameter, "\\n")
cat("Residual Q / df / p:", round(after$statistic, 3), after$parameter,
    round(after$p.value, 3), "\\n")`,
    output: "Raw Q / df: 53.619 6\nResidual Q / df / p: 4.413 5 0.492",
  },
  ar: {
    files: monthly,
    code: `${monthLoad}
${cutoff}
${arFit}
phi <- coef(fit)[["previous"]]
stopifnot(abs(phi) < 1)
mu <- coef(fit)[["(Intercept)"]] / (1 - phi)
prev <- tail(change, 1)
forecast <- mu + phi * (prev - mu)
cat("Pairs / intercept / phi / mean:", nrow(pairs),
    round(c(coef(fit)[[1]], phi, mu), 3), "\\n")
cat("Previous change / forecast change / forecast level:",
    round(c(prev, forecast, tail(train, 1) + forecast), 3), "\\n")`,
    output:
      "Pairs / intercept / phi / mean: 58 0.001 0.772 0.004\nPrevious change / forecast change / forecast level: 2.458 1.898 74.901",
  },
  trace: {
    files: monthly,
    code: `${monthLoad}
${cutoff}
${arFit}
row <- data.frame(previous = tail(change, 1))
next_change <- unname(predict(fit, newdata = row))
cat("Training ends:", as.character(tail(date[seq_along(train)], 1)), "\\n")
cat("New row previous:", row$previous, "\\n")
cat("Next change / next level:", round(c(next_change, tail(train, 1) + next_change), 3), "\\n")`,
    output:
      "Training ends: 2023-12-01\nNew row previous: 2.458\nNext change / next level: 1.898 74.901",
  },
  arima: {
    files: monthly,
    code: `${monthLoad}
${cutoff}
fit <- arima(train, order = c(1, 1, 0), method = "ML")
rw <- arima(train, order = c(0, 1, 0), method = "ML")
fc <- predict(fit, n.ahead = 3)
cat("Last observed level / change:", tail(train, 1), tail(change, 1), "\\n")
cat("Random walk, horizons 1 to 3:", as.numeric(predict(rw, n.ahead = 3)$pred), "\\n")
cat("ARIMA levels:", round(as.numeric(fc$pred), 3), "\\n")
cat("ARIMA standard errors:", round(as.numeric(fc$se), 3), "\\n")`,
    output:
      "Last observed level / change: 73.003 2.458\nRandom walk, horizons 1 to 3: 73.003 73.003 73.003\nARIMA levels: 74.876 76.303 77.39\nARIMA standard errors: 1.136 2.302 3.519",
  },
  ma: {
    files: monthly,
    code: `${monthLoad}
${cutoff}
fit <- arima(change, order = c(0, 0, 1), method = "ML")
theta <- coef(fit)[["ma1"]]
mu <- coef(fit)[["intercept"]]
e <- as.numeric(tail(residuals(fit), 1))
fc <- as.numeric(predict(fit, n.ahead = 2)$pred)
cat("Mean / MA coefficient / last innovation:", round(c(mu, theta, e), 3), "\\n")
cat("Hand one-step / model one-step / model two-step:", round(c(mu + theta * e, fc), 3), "\\n")
cat("Trailing three-change average:", round(mean(tail(change, 3)), 3), "\\n")`,
    output:
      "Mean / MA coefficient / last innovation: -0.202 0.606 0.828\nHand one-step / model one-step / model two-step: 0.3 0.3 -0.202\nTrailing three-change average: 2.695",
  },
  horizon: {
    files: monthly,
    code: `${monthLoad}
${cutoff}
fit <- arima(train, order = c(1, 1, 0), method = "ML")
future <- y[(length(train) + 1):length(y)]
pred <- as.numeric(predict(fit, n.ahead = length(future))$pred)
cat("Fixed-origin forecast, Jan / Dec:", round(pred[c(1, length(pred))], 3), "\\n")
cat("Fixed-origin error, Jan / Dec:", round((future - pred)[c(1, length(pred))], 3), "\\n")`,
    output:
      "Fixed-origin forecast, Jan / Dec: 74.876 80.568\nFixed-origin error, Jan / Dec: 0.555 6.294",
  },
  rolling: {
    files: monthly,
    figure: "forecast-errors",
    code: `${monthLoad}
${rolling}
target <- date[origins + 1]
matplot(target, abs(error), type = "b", lty = c(1, 2, 3), pch = c(16, 17, 15),
        col = c("#226488", "#333333", "#a6462c"), lwd = 2, xaxt = "n",
        xlab = "2024 target month", ylab = "Absolute error (billion VND)",
        main = "Same origin and target for each model")
axis.Date(1, target, at = target[c(1, 4, 7, 10, 12)], format = "%b")
legend("topright", c("Last level", "Drift", "ARIMA(1,1,0)"), bty = "n",
       lty = c(1, 2, 3), pch = c(16, 17, 15), col = c("#226488", "#333333", "#a6462c"))
cat("Origins:", length(origins), "\\n")
cat("MAE, naive / drift / ARIMA:", round(mae, 3), "\\n")
cat("RMSE, naive / drift / ARIMA:", round(rmse, 3), "\\n")`,
    output:
      "Origins: 12\nMAE, naive / drift / ARIMA: 1.315 1.369 0.782\nRMSE, naive / drift / ARIMA: 1.588 1.663 1.167",
  },
  extremes: {
    files: monthly,
    code: `${monthLoad}
${rolling}
i <- which.max(abs(error[, "arima"]))
cat("Largest ARIMA error month:", format(date[origins[i] + 1], "%Y-%m"), "\\n")
cat("Actual and forecast:", round(c(actual[i], pred[i, "arima"]), 3), "\\n")
cat("Signed errors that month:", round(error[i, ], 3), "\\n")
cat("ARIMA wins vs naive:", sum(abs(error[, "arima"]) < abs(error[, "naive"])), "\\n")`,
    output:
      "Largest ARIMA error month: 2024-06\nActual and forecast: 78.984 75.986\nSigned errors that month: 2.907 3.046 2.998\nARIMA wins vs naive: 7",
  },
} as const;

export type SeriesExample = keyof typeof seriesExamples;

export function seriesExample(key: SeriesExample) {
  const { code, output } = seriesExamples[key];
  return rExample(code, output);
}
