import { companionLink } from "../coding-companions";
import { node, p, type ReadingFigure } from "../lesson-figures/model";
import { replicationCapstoneId } from "../econometrics-2/capstone-data";
import { econometricsCapstoneId } from "./capstone";

const plans = [
  {
    id: econometricsCapstoneId,
    plan: { course: "econometrics", stem: "branch-study", base: "r" },
    flag: "/econometrics/branch-study",
    steps: [
      p("Validate branch-year keys and freeze the training sample", "Kiểm tra khóa chi nhánh–năm và cố định mẫu huấn luyện"),
      p("Fit pooled and indicator models on identical rows", "Ước lượng mô hình gộp và mô hình có biến chỉ báo trên cùng các dòng"),
      p("Score the separate 2024 sample and compare probability contrasts", "Đánh giá trên mẫu 2024 riêng rồi so sánh chênh lệch xác suất"),
    ],
    notes: p("The reference compares associations and conditional predictions, not effects of training. Use it to check your own estimates, sample counts, and units.", "Mã tham khảo so sánh mối liên hệ và dự báo có điều kiện, không đo tác động của đào tạo. Dùng để đối chiếu hệ số, số dòng và đơn vị trong bài làm."),
  },
  {
    id: replicationCapstoneId,
    plan: { course: "econometrics-2", stem: "replication", base: "r" },
    flag: "replication-starter-",
    steps: [
      p("Check adoption dates, exposure and eligible controls", "Kiểm tra kỳ triển khai, thời điểm chịu lan tỏa và đối chứng đủ điều kiện"),
      p("Estimate six contrasts and combine the same cohorts at each horizon", "Ước lượng sáu chênh lệch và gộp cùng hai nhóm ở mỗi mốc"),
      p("Rerun with an exposed control and with no clean support", "Chạy lại khi đưa đối chứng bị lan tỏa vào và khi không còn đối chứng sạch"),
    ],
    notes: p("Check which contrasts change when N1 is admitted. Its manual queue is a diagnostic for spillovers, not a correction for the timely outcome.", "Kiểm tra ô nào thay đổi khi đưa N1 vào. Luồng thủ công giúp nhận biết khả năng lan tỏa, không dùng để hiệu chỉnh trực tiếp kết quả giao đúng hẹn."),
  },
] as const;

const figureKey = (id: string) => id + "-structure";
export const econometricsCapstoneFigures = Object.fromEntries(plans.map((item): [string, ReadingFigure] => [
  figureKey(item.id), {
    kind: "flow",
    title: p("Structure of the R analysis", "Cấu trúc mã phân tích trong R"),
    caption: item.notes,
    steps: item.steps.map((step, i) => node([p("Prepare", "Chuẩn bị"), p("Estimate", "Ước lượng"), p("Verify", "Đối chiếu")][i]!, step)),
    inline: true,
    target: { id: item.id },
  },
]));

export function renderEconometricsCapstone(id: string, body: string, lang: 0 | 1) {
  const item = plans.find((project) => project.id === id);
  if (!item || !body.includes(item.flag) || body.includes(item.plan.stem + "-solution-")) return body;
  const reference = companionLink(item.plan, lang, true);
  const content = body.includes("::end-reading-answer")
    ? body.replace("::end-reading-answer", "\n" + reference + "\n\n::end-reading-answer")
    : [body, "::reading-answer", item.notes[lang], reference, "::end-reading-answer"].join("\n\n");
  return "::reading-figure " + figureKey(item.id) + "\n\n" + content;
}

const branchCode = `stopifnot(!anyDuplicated(branch_study[c("branch_id", "year")]))
stopifnot(all(branch_study$target_met %in% 0:1))
print(table(branch_study$year))
print(colSums(is.na(branch_study)))
model_fields <- c("training_hours_staff", "open_hours_week", "completed_week", "target_met")
earlier <- subset(branch_study, year < 2024)
train <- earlier[complete.cases(earlier[model_fields]), ]
print(earlier[!complete.cases(earlier[model_fields]), c("branch_id", "year")])
stopifnot(nrow(train) == 59)

fit_completions <- function(rows) {
  pooled <- lm(completed_week ~ training_hours_staff + open_hours_week, rows)
  fixed <- lm(completed_week ~ training_hours_staff + open_hours_week + factor(branch_id) + factor(year), rows)
  stopifnot(nobs(pooled) == nobs(fixed), nobs(pooled) == nrow(rows))
  list(pooled = pooled, slopes = c(pooled = unname(coef(pooled)["training_hours_staff"]),
                                  indicators = unname(coef(fixed)["training_hours_staff"])))
}
fits <- fit_completions(train)
stopifnot(isTRUE(all.equal(fits$slopes, fit_completions(train[nrow(train):1, ])$slopes)))
revised <- subset(train, !(branch_id == "B07" & year == 2021))
print(rbind(original = fits$slopes, excluding_B07_2021 = fit_completions(revised)$slopes))
stopifnot(nrow(revised) == 58)

past <- earlier[order(earlier$branch_id, -earlier$year), ]
last <- past[!duplicated(past$branch_id) & !is.na(past$completed_week), ]
future <- subset(branch_study, year == 2024)
future <- future[complete.cases(future[model_fields]), ]
baseline <- last$completed_week[match(future$branch_id, last$branch_id)]
forecast <- predict(fits$pooled, newdata = future)
stopifnot(length(baseline) == nrow(future), all(is.finite(c(forecast, baseline))))
mae <- function(x) mean(abs(x - future$completed_week))
print(c(scored = nrow(future), pooled_MAE = mae(forecast), baseline_MAE = mae(baseline)))

predictors <- data.frame(open_hours_week = c(38, 38), training_hours_staff = c(10, 15))
print(sapply(train[names(predictors)], range))
lpm <- lm(target_met ~ open_hours_week + training_hours_staff, train)
logit <- glm(target_met ~ open_hours_week + training_hours_staff, train, family = binomial())
stopifnot(nobs(lpm) == nobs(logit), logit$converged)
lpm_values <- predict(lpm, predictors)
logit_values <- predict(logit, predictors, type = "response")
print(rbind(lpm = c(lpm_values, 100 * diff(lpm_values)), logit = c(logit_values, 100 * diff(logit_values))))
sessionInfo()`;

const replicationCode = `file <- "dispatch-replication-panel.csv"
original_hash <- tools::md5sum(file)
panel <- read.csv(file, stringsAsFactors = FALSE)
stopifnot(!anyDuplicated(panel[c("depot", "period")]), nrow(panel) == 80)
stopifnot(all(vapply(split(panel$period, panel$depot), function(periods)
  identical(sort(periods), 1:10), logical(1))))
stopifnot(all(panel$adoption[panel$depot %in% c("A1", "A2", "A3")] == 4),
          all(panel$adoption[panel$depot %in% c("B1", "B2")] == 7),
          all(panel$adoption[panel$depot %in% c("C1", "C2", "N1")] == 0),
          all(panel$exposed == (panel$depot == "N1" & panel$period >= 7)))
cell <- function(group, horizon, controls, outcome = "timely") {
  dates <- c(group - 1L, group + horizon)
  treated <- unique(panel$depot[panel$adoption == group])
  change <- function(units) {
    if (!length(units)) return(NA_real_)
    group_rows <- panel[panel$depot %in% units & panel$period %in% dates, ]
    stopifnot(nrow(group_rows) == 2L * length(units))
    mean(group_rows[[outcome]][group_rows$period == dates[2]]) -
      mean(group_rows[[outcome]][group_rows$period == dates[1]])
  }
  data.frame(group, period = dates[2], horizon, treated = length(treated),
             controls = length(controls), estimate = change(treated) - change(controls))
}
grid <- expand.grid(group = c(4L, 7L), horizon = 0:2)
table_for <- function(controls) do.call(rbind, lapply(seq_len(nrow(grid)), function(i)
  cell(grid$group[i], grid$horizon[i], controls)))
clean <- table_for(c("C1", "C2"))
contaminated <- table_for(c("C1", "C2", "N1"))
unsupported <- table_for(character(0))
print(clean)
print(contaminated)
print(unsupported)
stopifnot(all(is.na(unsupported$estimate)))

first <- subset(panel, depot %in% c("A1", "A2", "A3", "C1", "C2") & period %in% c(3, 4))
first$group <- as.integer(first$adoption == 4)
first$post <- as.integer(first$period == 4)
estimate <- unname(coef(lm(timely ~ group * post, data = first))["group:post"])
manual <- cell(7L, 0L, c("C1", "C2", "N1"), "manual")
stopifnot(abs(estimate - clean$estimate[1]) < 1e-10, estimate == 2 || abs(estimate - 2) < 1e-10,
          clean$estimate[2] == 4, contaminated$estimate[2] == 5, abs(manual$estimate - 1) < 1e-10)
print(manual)
pooled <- function(x) vapply(split(x, x$horizon), function(y)
  weighted.mean(y$estimate, y$treated), numeric(1))
profiles <- cbind(clean = pooled(clean), with_N1 = pooled(contaminated))
print(profiles)
png("replication-event-profiles.png", width = 900, height = 580)
matplot(0:2, profiles, type = "b", pch = c(16, 17), lty = c(1, 2), col = "black",
        xlab = "Periods since adoption", ylab = "On-time deliveries per depot per day",
        main = "Cohorts 4 and 7, weighted 3:2", ylim = range(c(0, profiles)))
legend("topleft", c("C1 and C2", "C1, C2 and N1"), pch = c(16, 17), lty = c(1, 2))
invisible(dev.off())
stopifnot(identical(original_hash, tools::md5sum(file)))
sessionInfo()`;

export const econometricsReferences = plans.map((item, index) => ({
  ...item,
  program: (lang: 0 | 1) => [
    "# " + item.notes[lang],
    ...item.steps.map((step, i) => "# " + (i + 1) + ". " + step[lang]),
    index === 0
      ? 'source("branch-study' + (lang ? '-vi' : '') + '.r")\n\n' + branchCode
      : replicationCode,
  ].join("\n"),
}));
