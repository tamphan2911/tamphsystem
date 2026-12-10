# Synthetic branch-year source. This file creates the data but does not fit any models.
make_branch_study <- function() {
  data <- expand.grid(branch_id = sprintf("B%02d", 1:12), year = 2019:2024, KEEP.OUT.ATTRS = FALSE)
  branch <- as.integer(sub("B", "", data$branch_id))
  period <- data$year - 2019L
  ripple <- (3 * branch + 5 * period + branch * period) %% 11L
  data$open_hours_week <- 25 + branch + (branch + period^2) %% 7L
  data$training_hours_staff <- 2 + branch + ripple
  data$completed_week <- 20 + 3.1 * branch + 0.9 * data$training_hours_staff +
    0.6 * data$open_hours_week + 1.8 * period + ((branch * 2 + period * 3) %% 9L) - 4
  data$target_met <- as.integer(((29 * branch + 17 * period + 13 * ripple) %% 97L) / 97 <
    plogis(-2.4 + 0.12 * data$training_hours_staff + 0.02 * data$open_hours_week))
  data$training_hours_staff[data$branch_id == "B04" & data$year == 2022L] <- NA_real_
  data
}

branch_study <- make_branch_study()
