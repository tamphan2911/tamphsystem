# Compare direction balance with range position

# The settings below are for the independent case. Compare matching output lines with the starter and explain what changed in the units stated in the lesson.

# 1. Use k+1 trailing closes to get k signed differences. Gains are max(change,0), losses max(−change,0). Treat a fully flat window as undefined; a no-loss window with gains has RSI 100.
# 2. Separately compute 100 × (last close − min close)/(max close − min close). A zero-range window is undefined.
# 3. Compare on fixed dates and windows before associating the two scales. Same bounds do not mean same information.

d <- read.csv("riverbank-indicators.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

width <- 22
row <- 139

stopifnot(!anyDuplicated(d$date))
d <- d[order(d$date), ]
x <- d$close
stopifnot(all(is.finite(x) & x > 0))
stopifnot(row > width, row <= length(x))
p <- x[seq.int(row - width, row)]
j <- diff(p)
g <- mean(pmax(j, 0))
ell <- mean(pmax(-j, 0))
rsi <- if (g + ell > 0) 100 * g / (g + ell) else NA_real_
range_pos <- if (diff(range(p)) > 0) 100 * (tail(p, 1) - min(p)) / diff(range(p)) else NA_real_
show("Signal date", d$date[row])
show("Mean gain / mean loss magnitude", c(g, ell))
show("Simple-window RSI / close-range position", c(rsi, range_pos))

# The range score depends strongly on the window extremes; RSI depends on all included signed changes. They can move differently.
