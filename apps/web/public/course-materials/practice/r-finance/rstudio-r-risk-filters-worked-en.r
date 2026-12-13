# Compare audited volatility before and after the bad row

# Keep the CSV filename unchanged in your R working directory (getwd()). Run the starter once, then edit only the settings to match the independent case.

# 1. Select an ordered, identical window from the raw and confirmed columns. Treat both as simple returns in percent.
# 2. Flag rows where the absolute raw move meets the cutoff and separately count rows corrected by source reconciliation. `sum()` on a logical vector counts TRUE values.
# 3. Compare sample standard deviations on the same dates. The difference is attributable to the values revised here, not to removing observations.

d <- read.csv("riverbank-risk.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

from <- 30
to <- 47
limit <- 2.5

i <- seq.int(from, to)
raw <- d$raw_pct[i]
clean <- d$audit_pct[i]
flag <- abs(raw) >= limit
changed <- raw != clean
show("Sessions / flags / corrected", c(length(i), sum(flag), sum(changed)))
show("Confirmed among flags", sum(flag & !changed))
show("Raw / audited daily SD (pp)", c(sd(raw), sd(clean)))
