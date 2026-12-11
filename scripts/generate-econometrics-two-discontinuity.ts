import { mkdirSync, writeFileSync } from "node:fs";
import { grantCsv, grantCutoff, grantRows } from "../packages/db/prisma/learning-content/econometrics-2/discontinuity-data";
import { econometricsTwoMaterials } from "../packages/db/prisma/learning-content/econometrics-2/model";

const root = new URL(`../apps/web/public${econometricsTwoMaterials}/`, import.meta.url);
mkdirSync(root, { recursive: true });
writeFileSync(new URL(grantCsv, root), [
  Object.keys(grantRows[0]!).join(","),
  ...grantRows.map((row) => Object.values(row).join(",")),
  "",
].join("\n"));

for (const locale of ["en", "vi"] as const) {
  const t = (en: string, vi: string) => (locale === "vi" ? vi : en);
  for (const solution of [false, true]) {
    const code = `# ${t("Regression discontinuity at the grant cutoff", "Hồi quy gián đoạn tại ngưỡng cấp tài trợ")}
# ${t("Base R; set the working directory to the folder containing this file and the CSV.", "Chỉ cần R cơ bản; đặt thư mục làm việc là nơi chứa tệp này và CSV.")}

# ---- 1. ${t("Score, rule and support", "Biến điểm, quy tắc và dữ liệu sát ngưỡng")} ----
firms <- read.csv("${grantCsv}")
cutoff <- ${grantCutoff}
stopifnot(nrow(firms) == 160L, !anyNA(firms), !anyDuplicated(firms$firm_id),
          all(firms$grant == as.integer(firms$score >= cutoff)))
# ${solution ? t("Center once so zero represents the cutoff.", "Trừ ngưỡng để điểm 0 biểu diễn đúng ngưỡng.") : t("TODO 1: Center the score so zero represents the cutoff.", "VIỆC 1: Trừ ngưỡng để điểm 0 biểu diễn đúng ngưỡng.")}
firms$x <- ${solution ? "firms$score - cutoff" : "firms$score"}
print(table(firms$score))
nearest <- with(firms, c(left = max(score[grant == 0]), right = min(score[grant == 1])))
stopifnot(all(nearest == c(49.5, 50.5)), all(firms$grant == as.integer(firms$x >= 0)))
near <- function(a,b) isTRUE(all.equal(as.numeric(a), as.numeric(b), tolerance = 1e-8))
side_counts <- function(data, h) as.integer(table(factor(data$grant[abs(data$x) <= h], levels = 0:1)))

# ---- 2. ${t("Estimate both limits at zero", "Ước lượng hai giới hạn tại 0")} ----
fit_rd <- function(data, h, outcome = "orders", quadratic = FALSE) {
  stopifnot(is.finite(h), h > 0, outcome %in% c("orders", "prior_orders"))
  window <- data[abs(data$x) <= h, ]
  unique_scores <- vapply(0:1, function(d) length(unique(window$x[window$grant == d])), 0L)
  if (any(unique_scores < if (quadratic) 3L else 2L)) stop("${t("Too few distinct scores on at least one side.", "Ít mức điểm phân biệt ở ít nhất một phía.")}")
  window$y <- window[[outcome]]
  # ${solution ? t("Allow separate slopes in the linear fit.", "Cho phép đường thẳng mỗi phía có độ dốc riêng.") : t("TODO 2: Allow separate slopes in the linear fit.", "VIỆC 2: Cho phép đường thẳng mỗi phía có độ dốc riêng.")}
  formula <- if (quadratic) y ~ grant * (x + I(x^2)) else ${solution ? "y ~ grant * x" : "y ~ grant + x"}
  model <- lm(formula, data = window)
  right_left <- unname(predict(model, newdata = data.frame(x = c(0,0), grant = 0:1)))
  # ${solution ? t("Subtract the left limit from the right limit.", "Lấy giới hạn bên phải trừ giới hạn bên trái.") : t("TODO 3: Return the signed right-minus-left jump, not the right limit.", "VIỆC 3: Trả về bước nhảy phải trừ trái, không phải giới hạn bên phải.")}
  jump <- ${solution ? "diff(right_left)" : "right_left[2]"}
  list(model = model, jump = jump, limits = right_left, n = side_counts(data,h))
}

raw_gap <- with(firms, mean(orders[grant == 1]) - mean(orders[grant == 0]))
h_values <- c(1.5, 3, 6)
estimates <- t(vapply(h_values, function(h) {
  local <- fit_rd(firms, h)
  curved <- fit_rd(firms, h, quadratic = TRUE)
  c(left_n = local$n[1], right_n = local$n[2], left = local$limits[1],
    right = local$limits[2], jump = local$jump, quadratic = curved$jump)
}, numeric(6)))
print(c(raw_gap = raw_gap))
print(cbind(bandwidth = h_values, estimates))
stopifnot(near(raw_gap, 12.695), all(estimates[,1] == c(12,24,48)), all(estimates[,2] == c(12,24,48)),
          near(estimates[,5], c(44/15, 211/75, 359/150)), near(estimates[,6], rep(3,3)),
          near(estimates[2,3:4], c(1868/75, 27.72)))

plot_rd <- function(data, h, file) {
  model <- fit_rd(data, h)$model
  observed <- aggregate(orders ~ x + grant, data[abs(data$x) <= h, ], mean)
  png(file, width = 940, height = 530)
  on.exit(dev.off())
  color <- c("#155E75", "#A33C19")
  plot(observed$x, observed$orders, pch = 16 + observed$grant, col = color[observed$grant + 1],
       xlab = "${t("Score minus cutoff", "Điểm trừ ngưỡng")}", ylab = "${t("Average orders per week", "Số đơn trung bình mỗi tuần")}",
       ylim = range(observed$orders, predict(model, newdata = data.frame(x = c(0, 0), grant = 0:1))))
  abline(v = 0, lty = 2, col = "#626A73")
  for (d in 0:1) {
    xs <- if (d == 0) c(-h, 0) else c(0, h)
    lines(xs, predict(model, newdata = data.frame(x = xs, grant = d)), col = color[d + 1], lwd = 2)
  }
  legend("topleft", legend = c("${t("Below cutoff", "Dưới ngưỡng")}", "${t("At or above cutoff", "Từ ngưỡng trở lên")}"),
         col = color, pch = 16:17, bty = "n")
}

# ---- 3. ${t("Challenge support near the cutoff", "Kiểm tra dữ liệu thực sự có sát ngưỡng không")} ----
sparse <- subset(firms, !(grant == 0 & x >= -1))
counts <- rbind(original = side_counts(firms, 1), missing_left = side_counts(sparse, 1))
print(counts)
stopifnot(all(counts[1, ] == c(8,8)), all(counts[2, ] == c(0,8)),
          inherits(try(fit_rd(sparse, 1), silent = TRUE), "try-error"))

# ---- 4. ${t("Audit a pre-policy outcome and a concurrent policy", "Kiểm tra kết quả trước can thiệp và chính sách trùng ngưỡng")} ----
baseline_shift <- transform(firms, prior_orders = prior_orders + 2 * grant)
second_policy <- transform(firms, orders = orders + 2 * grant)
diagnostics <- c(original_baseline = fit_rd(firms, 3, "prior_orders")$jump,
                 altered_baseline = fit_rd(baseline_shift, 3, "prior_orders")$jump,
                 simultaneous_policy = fit_rd(second_policy, 3)$jump)
print(diagnostics)
stopifnot(near(diagnostics, c(0,2,361/75)), near(fit_rd(second_policy, 3, "prior_orders")$jump, 0),
          all(side_counts(second_policy, 1) == c(8,8)))
plot_rd(firms, 3, "grant-local-fit-${locale}.png")
`;
    writeFileSync(new URL(`discontinuity-${solution ? "solution" : "starter"}-${locale}.r`, root), code);
  }
}
