import { mkdirSync, writeFileSync } from "node:fs";
import { staggeredCsv, staggeredRows } from "../packages/db/prisma/learning-content/econometrics-2/staggered-data";
import { econometricsTwoMaterials } from "../packages/db/prisma/learning-content/econometrics-2/model";

const root = new URL(`../apps/web/public${econometricsTwoMaterials}/`, import.meta.url);
mkdirSync(root, { recursive: true });
writeFileSync(new URL(staggeredCsv, root), [Object.keys(staggeredRows[0]!).join(","), ...staggeredRows.map((row) => Object.values(row).join(",")), ""].join("\n"));

for (const locale of ["en", "vi"] as const) {
  const t = (en: string, vi: string) => (locale === "vi" ? vi : en);
  for (const solution of [false, true]) {
    const code = `# ${t("Staggered adoption: routing system rollouts", "Triển khai lệch thời điểm: hệ thống định tuyến")}
# ${t("Base R. Set the working directory to the folder with the CSV and script.", "Chỉ cần R cơ bản. Đặt thư mục làm việc là nơi chứa CSV và tệp mã.")}

# ---- 1. ${t("Benchmark TWFE and audit its treatment-effect weights", "Tính hệ số hai chiều và kiểm tra trọng số tác động")} ----
data <- read.csv("${staggeredCsv}")
near <- function(a,b) isTRUE(all.equal(as.numeric(a), as.numeric(b), tolerance = 1e-8))
check_design <- function(data) {
  stopifnot(nrow(data) > 0, !anyNA(data), !anyDuplicated(data[c("depot", "period")]),
            all(with(data, table(depot, period)) == 1L), all(data$adoption %in% c(0L, unique(data$period))),
            all(tapply(data$adoption, data$depot, function(x) length(unique(x))) == 1L),
            all(data$treated == as.integer(data$adoption > 0 & data$period >= data$adoption)))
}
check_design(data)
stopifnot(nrow(data) == 70L, length(unique(data$depot)) == 10L)
twfe <- unname(coef(lm(on_time ~ treated + factor(depot) + factor(period), data))["treated"])
residual_d <- residuals(lm(treated ~ factor(depot) + factor(period), data))
stopifnot(sum(residual_d^2) > 0, near(twfe, sum(residual_d * data$on_time)/sum(residual_d^2)))
treated <- subset(transform(data, weight = residual_d/sum(residual_d^2)), treated == 1)
weights <- aggregate(weight ~ adoption + period, treated, sum)
negative <- weights[weights$weight < -1e-10, ]
stopifnot(near(twfe, 131/92), near(sum(weights$weight), 1),
          identical(negative$adoption, c(2L,2L)), identical(negative$period, c(6L,7L)))
print(weights)
print(c(static_TWFE = twfe))

# ---- 2. ${t("Estimate each cell without using already-treated controls", "Ước lượng từng ô mà không dùng nhóm đã nhận làm đối chứng")} ----
changes <- function(data, before, after) {
  select <- function(k) subset(data, period == k, select = c("depot", "adoption", "on_time"))
  d <- merge(select(before), select(after), by = c("depot", "adoption"), suffixes = c("_before", "_after"))
  transform(d, change = on_time_after - on_time_before)
}
cell_effects <- function(data, rule = c("available", "never")) {
  rule <- match.arg(rule)
  check_design(data)
  groups <- sort(unique(data$adoption[data$adoption > 0]))
  periods <- sort(unique(data$period))
  stopifnot(length(groups) > 0, all((groups - 1L) %in% periods))
  do.call(rbind, lapply(groups, function(g) do.call(rbind, lapply(periods[periods >= g], function(t) {
    d <- changes(data, g - 1L, t)
    target <- d$adoption == g
    # ${solution ? t("A later adopter must still be untreated at the follow-up date.", "Nhóm muộn phải còn chưa can thiệp ở kỳ đánh giá.") : t("TODO 1: Check later adopters at the follow-up, not just the baseline.", "VIỆC 1: Kiểm tra nhóm muộn ở kỳ đánh giá, không chỉ ở kỳ mốc.")}
    controls <- d$adoption == 0 | (rule == "available" & d$adoption > ${solution ? "t" : "g"})
    # ${solution ? t("Leave unsupported estimates missing, not zero.", "Để thiếu ước lượng không có đối chứng, không điền 0.") : t("TODO 2: Return a missing estimate when nobody is eligible as a control.", "VIỆC 2: Trả về giá trị thiếu nếu không còn đối chứng đủ điều kiện.")}
    effect <- if (any(controls)) mean(d$change[target]) - mean(d$change[controls]) else ${solution ? "NA_real_" : "0"}
    data.frame(adoption = g, period = t, horizon = t-g, att = effect,
               n_treated = sum(target), n_control = sum(controls),
               controls = paste(sort(unique(d$adoption[controls])), collapse = ","))
  }))))
}
cells <- cell_effects(data)
no_never <- cell_effects(subset(data, adoption > 0))
never_only <- cell_effects(data, "never")
stopifnot(near(cells$att, c(2,3,7,10,13,16,1,3,4,5,5,5)), near(never_only$att, cells$att),
          all(never_only$n_control == 2), all(is.na(no_never$att) == (no_never$period >= 6)),
          all(no_never$n_control[no_never$period >= 6] == 0))
decomposition <- merge(weights, cells, by = c("adoption", "period"))
stopifnot(nrow(decomposition) == nrow(cells), near(with(decomposition, sum(weight * att)), twfe))
print(cells)
print(no_never)

# ---- 3. ${t("Choose a target before aggregating", "Chọn đại lượng đích trước khi gộp")} ----
event_profile <- function(cells, horizons, common_cohorts = FALSE) {
  cells <- cells[!is.na(cells$att) & cells$horizon %in% horizons, ]
  if (common_cohorts) {
    coverage <- tapply(cells$horizon, cells$adoption, function(e) length(unique(e)))
    keep <- as.integer(names(coverage)[coverage == length(unique(horizons))])
    cells <- cells[cells$adoption %in% keep, ]
  }
  do.call(rbind, lapply(horizons, function(e) {
    d <- cells[cells$horizon == e, ]
    # ${solution ? t("Weight by the number of treated depots in each cell.", "Dùng số điểm đã nhận can thiệp trong từng ô làm trọng số.") : t("TODO 3: Average across depots, not across equally weighted cohorts.", "VIỆC 3: Lấy trung bình theo điểm giao nhận, không chia đều cho các nhóm.")}
    estimate <- if (nrow(d)) ${solution ? "weighted.mean(d$att, d$n_treated)" : "mean(d$att)"} else NA_real_
    data.frame(horizon = e, att = estimate, depots = sum(d$n_treated), cohorts = paste(d$adoption, collapse = ","))
  }))
}
profile <- event_profile(cells, 0:5)
common <- event_profile(cells, 0:3, common_cohorts = TRUE)
unsupported <- event_profile(no_never, 0:5)
overall <- with(cells, weighted.mean(att, n_treated))
stopifnot(near(profile$att, c(2.25,3.5,5,20/3,13,16)), identical(profile$depots, c(8L,8L,6L,6L,2L,2L)),
          near(common$att, c(4/3,3,5,20/3)), all(common$cohorts == "2,4"), near(overall, 87/16),
          all(is.na(unsupported$att[5:6])), all(unsupported$depots[5:6] == 0))
print(profile)
print(common)
print(unsupported)
print(c(treated_depot_period_average = overall))

# ---- 4. ${t("Demonstrate the incorrect already-treated comparison", "Minh họa phép so sai với nhóm đã nhận")} ----
d <- changes(data, 3L, 4L)
contaminated <- with(d, mean(change[adoption == 4]) - mean(change[adoption == 2]))
valid <- subset(cells, adoption == 4 & period == 4)$att
stopifnot(near(c(valid, contaminated), c(1,-3)))
print(c(valid_controls = valid, already_treated_control = contaminated))

# ${t("Optional: fit an additive untreated-outcome model on only unaffected rows.", "Mở rộng: khớp mô hình cộng cho kết quả không can thiệp chỉ trên dòng chưa chịu tác động.")}
impute_untreated <- function(data) {
  unaffected <- subset(data, treated == 0)
  fit <- lm(on_time ~ factor(depot) + factor(period), unaffected)
  target <- subset(data, treated == 1)
  supported <- with(target, depot %in% unaffected$depot & period %in% unaffected$period)
  target$effect <- NA_real_
  if (any(supported)) target$effect[supported] <- target$on_time[supported] - predict(fit, newdata = target[supported, ])
  target[c("depot", "adoption", "period", "effect")]
}
imputed <- impute_untreated(data)
imputed_cells <- merge(cells, aggregate(effect ~ adoption + period, imputed, mean), by = c("adoption", "period"))
imputed_truncated <- impute_untreated(subset(data, adoption > 0))
stopifnot(nrow(imputed_cells) == nrow(cells), near(imputed_cells$effect, imputed_cells$att),
          all(is.na(imputed_truncated$effect) == (imputed_truncated$period >= 6)))
print(imputed_cells[c("adoption", "period", "att", "effect")])
cat("${t("Report support and who is averaged. These examples demonstrate point estimation, not empirical inference.", "Báo đối chứng và các nhóm được gộp. Ví dụ chỉ minh họa ước lượng điểm, không suy luận thực nghiệm.")}\n")
`;
    writeFileSync(new URL(`staggered-${solution ? "solution" : "starter"}-${locale}.r`, root), code);
  }
}
