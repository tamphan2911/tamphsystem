# Explain why matching units does not eliminate basis risk

# Keep the CSV filename unchanged in your R working directory (getwd()). Run the starter once, then edit only the settings to match the independent case.

# 1. Identify both futures settlements and contract multiplier for the same contract. Compute the signed change and the resulting settlement cash flow.
# 2. For a stylized physical hedge, pair the hypothetical spot move from spot to expiry_spot with the two selected futures marks. Compute physical P&L = held units × spot move, then add futures P&L.
# 3. Use consistent signs and distinguish cash P&L from a return on posted margin, which is not computed here.

d <- read.csv("riverbank-derivatives.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

case_id <- "D04"
contracts <- -4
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
