# Explain why matching units does not eliminate basis risk

# The settings below are for the independent case. Compare matching output lines with the starter and explain what changed in the units stated in the lesson.

# 1. Identify both futures settlements and contract multiplier for the same contract. Compute the signed change and the resulting settlement cash flow.
# 2. For a stylized physical hedge, pair the hypothetical spot move from spot to expiry_spot with the two selected futures marks. Compute physical P&L = held units × spot move, then add futures P&L.
# 3. Use consistent signs and distinguish cash P&L from a return on posted margin, which is not computed here.

d <- read.csv("riverbank-derivatives.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

case_id <- "D04"
contracts <- 0
physical <- 100

z <- d[d$case_id == case_id, ]
stopifnot(nrow(z) == 1)
dF <- z$fut_close - z$fut_open
dS <- z$expiry_spot - z$spot
future <- contracts * z$multiplier * dF
cash <- physical * dS
show("Futures / spot price change", c(dF, dS))
show("Futures mark-to-market / physical / net cash", c(future, cash, future + cash))
show("Change in spot-minus-futures basis", dS - dF)

# Removing the futures leg leaves the full physical move. The difference from the hedge is futures cash, not a new quote.
