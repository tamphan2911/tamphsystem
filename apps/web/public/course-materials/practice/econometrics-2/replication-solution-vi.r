# Kiểm tra ô nào thay đổi khi đưa N1 vào. Luồng thủ công giúp nhận biết khả năng lan tỏa, không dùng để hiệu chỉnh trực tiếp kết quả giao đúng hẹn.
# 1. Kiểm tra kỳ triển khai, thời điểm chịu lan tỏa và đối chứng đủ điều kiện
# 2. Ước lượng sáu chênh lệch và gộp cùng hai nhóm ở mỗi mốc
# 3. Chạy lại khi đưa đối chứng bị lan tỏa vào và khi không còn đối chứng sạch
file <- "dispatch-replication-panel.csv"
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
sessionInfo()
