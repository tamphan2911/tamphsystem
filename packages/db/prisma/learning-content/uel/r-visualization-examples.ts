import { rExample } from "./r-foundations-format";
import type { Text } from "./types";

export const vizFiles = {
  returns: "riverbank-viz-returns.csv",
  prices: "riverbank-viz-prices.csv",
  breaches: "riverbank-viz-breaches.csv",
} as const;

const practice = "/course-materials/practice/r-finance";
const details: Record<keyof typeof vizFiles, Text> = {
  returns: [
    "`date` is the trading date (YYYY-MM-DD). `portfolio_pct` and `benchmark_pct` are already in percent, not decimal fractions. The 12 rows are synthetic, same-date observations; `NA` means no observation, not zero.",
    "`date` là ngày giao dịch (YYYY-MM-DD). `portfolio_pct` và `benchmark_pct` đã ở dạng phần trăm, không phải số thập phân. Tệp có 12 dòng giả lập đã ghép theo ngày; `NA` là thiếu quan sát, không phải 0.",
  ],
  prices: [
    "`date` is the trading date; `bond_kvnd` and `equity_kvnd` are synthetic adjusted prices in thousand VND per unit. The rows are intentionally out of order; `NA` is an unobserved price.",
    "`date` là ngày giao dịch; `bond_kvnd` và `equity_kvnd` là giá điều chỉnh giả lập, đơn vị nghìn đồng mỗi đơn vị tài sản. Tệp cố ý chưa xếp theo ngày; `NA` là giá chưa quan sát được.",
  ],
  breaches: [
    "`window` denotes March or April, `desk` is the reporting group, `breaches` counts days that breached a risk limit, and `days` counts eligible monitored days. Each of the four group–window rows is synthetic and counts at most one breach per day.",
    "`window` là tháng 3 hoặc tháng 4, `desk` là nhóm báo cáo, `breaches` đếm ngày vượt hạn mức rủi ro, `days` là số ngày đủ điều kiện theo dõi. Bốn dòng nhóm–tháng đều giả lập và mỗi ngày chỉ được tính vượt hạn mức một lần.",
  ],
};

export function vizDownload(key: keyof typeof vizFiles, lang: 0 | 1) {
  return `[${lang ? "Tải tệp" : "Download"} \`${vizFiles[key]}\`](${practice}/${vizFiles[key]})`;
}

export function vizData(key: keyof typeof vizFiles, lang: 0 | 1) {
  return `${vizDownload(key, lang)}. ${details[key][lang]} ${
    lang
      ? "Đặt tệp vào thư mục làm việc của R (kiểm tra bằng `getwd()`), giữ nguyên tên và chạy toàn bộ đoạn mã trên máy. Ô kiểm tra nhanh bên dưới dùng dữ liệu có sẵn, không cần tải tệp vào trình duyệt."
      : "Put the file in R's working directory (check `getwd()`), keep its filename, and run the full script locally. The quick check below has its own embedded inputs and needs no browser upload."
  }`;
}

const read = (file: keyof typeof vizFiles) =>
  `d <- read.csv("${vizFiles[file]}", na.strings = "NA")`;

const prices = `${read("prices")}
d$date <- as.Date(d$date)
stopifnot(!anyNA(d$date), !anyDuplicated(d$date))
d <- d[order(d$date), ]
price <- as.matrix(d[c("bond_kvnd", "equity_kvnd")])`;

const returns = `${read("returns")}
stopifnot(!anyDuplicated(d$date))
paired <- d[is.finite(d$portfolio_pct) & is.finite(d$benchmark_pct), ]`;

const summary = `${read("breaches")}
d$desk <- factor(d$desk, levels = c("Bond", "Equity"))
d$window <- factor(d$window, levels = c("Mar", "Apr"))
stopifnot(!anyNA(d), !anyDuplicated(d[c("desk", "window")]),
          all(d$days > 0), all(d$breaches >= 0 & d$breaches <= d$days))
d$rate <- 100 * d$breaches / d$days`;

const blue = "#226488";
const burnt = "#a6462c";

export const vizExamples = {
  histogram: {
    file: "returns",
    figure: "histogram",
    code: `${read("returns")}
x <- d$portfolio_pct[is.finite(d$portfolio_pct)]
bins <- seq(-3, 2, by = 1)
h <- hist(x, breaks = bins, right = FALSE, plot = FALSE)
plot(h, freq = TRUE, col = "${blue}", border = "white",
     main = "Portfolio return distribution", xlab = "Daily return (%)",
     ylab = "Observed days", xaxt = "n")
axis(1, at = bins)
abline(v = -1, col = "${burnt}", lty = 2, lwd = 2)
cat("Bin counts:", h$counts, "\\n")
cat("Observed / missing:", length(x), nrow(d) - length(x), "\\n")
cat("At or below -1%:", sum(x <= -1), "of", length(x), "\\n")`,
    output:
      "Bin counts: 1 2 2 4 2\nObserved / missing: 11 1\nAt or below -1%: 3 of 11",
  },
  bins: {
    file: "returns",
    code: `${read("returns")}
x <- d$portfolio_pct[is.finite(d$portfolio_pct)]
fine <- hist(x, breaks = seq(-3, 2, 1), right = FALSE, plot = FALSE)
coarse <- hist(x, breaks = c(-3, -1, 1, 3), right = FALSE, plot = FALSE)
old <- par(mfrow = c(1, 2))
plot(fine, freq = TRUE, ylim = c(0, 6), main = "1 pp bins", xlab = "Return (%)")
plot(coarse, freq = TRUE, ylim = c(0, 6), main = "2 pp bins", xlab = "Return (%)")
par(old)
cat("Fine:", fine$counts, "\\n")
cat("Coarse:", coarse$counts, "\\n")
cat("Threshold count:", sum(x <= -1), "\\n")`,
    output: "Fine: 1 2 2 4 2\nCoarse: 3 6 2\nThreshold count: 3",
  },
  tail: {
    file: "returns",
    code: `${read("returns")}
x <- d$portfolio_pct[is.finite(d$portfolio_pct)]
limits <- c(-1, -2)
hit <- vapply(limits, function(cutoff) sum(x <= cutoff), integer(1))
for (i in seq_along(limits)) {
  cat(limits[i], "%:", hit[i], "of", length(x),
      "=", round(100 * hit[i] / length(x), 2), "%\\n")
}`,
    output: "-1 %: 3 of 11 = 27.27 %\n-2 %: 1 of 11 = 9.09 %",
  },
  path: {
    file: "prices",
    figure: "paths",
    code: `${prices}
stopifnot(all(is.finite(price[1, ]) & price[1, ] > 0))
idx <- 100 * sweep(price, 2, price[1, ], "/")
matplot(d$date, idx, type = "b", pch = c(16, 17), lty = c(1, 2),
        lwd = 2, col = c("${blue}", "${burnt}"), xaxt = "n",
        xlab = "Trading date (April 2026)", ylab = "Index (13 Apr = 100)",
        main = "Same baseline, different paths")
axis.Date(1, d$date, at = d$date[c(1, 3, 5, 7)], format = "%d")
abline(h = 100, col = "gray60", lty = 3)
legend("bottomright", c("Bond", "Equity"), pch = c(16, 17),
       lty = c(1, 2), col = c("${blue}", "${burnt}"), bty = "n")
cat("End indices:", tail(idx, 1), "\\n")
cat("Equity lead (pp):", diff(tail(idx, 1)[1, ]), "\\n")
cat("Missing equity prices:", sum(is.na(idx[, 2])), "\\n")`,
    output:
      "End indices: 102.5 103.5\nEquity lead (pp): 1\nMissing equity prices: 1",
  },
  window: {
    file: "prices",
    code: `${prices}
baseline <- as.Date("2026-04-16")
keep <- d$date >= baseline
p <- price[keep, , drop = FALSE]
stopifnot(d$date[which(keep)[1]] == baseline,
          all(is.finite(p[1, ]) & p[1, ] > 0))
idx <- 100 * sweep(p, 2, p[1, ], "/")
cat("End indices:", round(tail(idx, 1), 4), "\\n")
cat("Equity lead (pp):", round(diff(tail(idx, 1)[1, ]), 4), "\\n")`,
    output: "End indices: 101.4851 106.1538\nEquity lead (pp): 4.6687",
  },
  gap: {
    file: "prices",
    code: `${prices}
i <- match(as.Date("2026-04-15"), d$date)
stopifnot(!is.na(i), i > 1, i < nrow(d))
cat("Equity on preceding, missing, next date:", price[c(i - 1, i, i + 1), 2], "\\n")
cat("Missing one-interval returns:", sum(is.na(price[-1, 2] /
    price[-nrow(price), 2] - 1)), "\\n")`,
    output:
      "Equity on preceding, missing, next date: 84 NA 78\nMissing one-interval returns: 2",
  },
  scatter: {
    file: "returns",
    figure: "scatter",
    code: `${returns}
fit <- lm(portfolio_pct ~ benchmark_pct, data = paired)
plot(paired$benchmark_pct, paired$portfolio_pct, pch = 19,
     col = "${blue}", xlim = c(-1.1, 1.5), ylim = c(-2.6, 1.9),
     xlab = "Benchmark daily return (%)", ylab = "Portfolio daily return (%)",
     main = "11 matched daily returns")
abline(h = 0, v = 0, col = "gray75", lty = 3)
abline(fit, col = "${burnt}", lwd = 2)
i <- match("2026-04-21", paired$date)
text(paired$benchmark_pct[i], paired$portfolio_pct[i], "21 Apr", pos = 4)
cat("Pairs:", nrow(paired), "\\n")
cat("Correlation:", round(cor(paired$benchmark_pct, paired$portfolio_pct), 4), "\\n")
cat("Slope:", round(coef(fit)[[2]], 4), "\\n")`,
    output: "Pairs: 11\nCorrelation: 0.7774\nSlope: 1.2912",
  },
  influence: {
    file: "returns",
    code: `${returns}
measure <- function(z) {
  m <- lm(portfolio_pct ~ benchmark_pct, data = z)
  c(nrow(z), cor(z$benchmark_pct, z$portfolio_pct), coef(m)[[2]])
}
cat("All pairs:", round(measure(paired), 4), "\\n")
cat("Without Apr 21:", round(measure(paired[paired$date != "2026-04-21", ]), 4), "\\n")`,
    output: "All pairs: 11 0.7774 1.2912\nWithout Apr 21: 10 0.9659 1.6358",
  },
  signs: {
    file: "returns",
    code: `${returns}
opposite <- sign(paired$portfolio_pct) * sign(paired$benchmark_pct) < 0
cat("Opposite directions:", sum(opposite), "of", nrow(paired), "\\n")
cat("Dates:", paired$date[opposite], "\\n")`,
    output:
      "Opposite directions: 3 of 11\nDates: 2026-04-14 2026-04-17 2026-04-21",
  },
  groups: {
    file: "breaches",
    figure: "groups",
    code: `${summary}
rates <- xtabs(rate ~ desk + window, data = d)
pos <- barplot(rates, beside = TRUE, col = c("${blue}", "${burnt}"),
               ylim = c(0, 56), ylab = "Breach days / monitored days (%)",
               main = "Two desks, two monitoring windows")
n <- xtabs(days ~ desk + window, data = d)
hits <- xtabs(breaches ~ desk + window, data = d)
text(pos, rates, paste0(as.vector(hits), "/", as.vector(n)), pos = 3)
legend("topright", c("Bond (left)", "Equity (right)"),
       fill = c("${blue}", "${burnt}"), bty = "n")
cat("March rates:", rates[, "Mar"], "\\n")
cat("April rates:", rates[, "Apr"], "\\n")`,
    output: "March rates: 25 40\nApril rates: 30 20",
  },
  pooling: {
    file: "breaches",
    code: `${summary}
totals <- aggregate(cbind(breaches, days) ~ desk, data = d, FUN = sum)
cat("Pooled Bond and Equity:", round(100 * totals$breaches / totals$days, 2), "\\n")
cat("Unweighted Bond and Equity:", tapply(d$rate, d$desk, mean), "\\n")`,
    output:
      "Pooled Bond and Equity: 27.5 28\nUnweighted Bond and Equity: 27.5 30",
  },
} as const;

export type VizExample = keyof typeof vizExamples;

export function vizExample(key: VizExample) {
  const { code, output } = vizExamples[key];
  return rExample(code, output);
}
