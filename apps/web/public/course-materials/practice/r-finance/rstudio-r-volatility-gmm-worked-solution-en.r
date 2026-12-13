# Trace a fixed-weight fit under reweighting

# The settings below are for the independent case. Compare matching output lines with the starter and explain what changed in the units stated in the lesson.

# 1. Form moment residuals g(θ) = mean(Z × (y−Xθ)) with an intercept in X and Z. There are three moments for two parameters.
# 2. With a fixed diagonal weight matrix W, minimize g′Wg using the linear normal equations. Require rank two of M = Z′X/n. A zero weight deliberately excludes the second instrument in the criterion.
# 3. Compare the fitted slope to ordinary least squares (OLS), which minimizes squared outcome residuals rather than moment discrepancies.

d <- read.csv("riverbank-volatility.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

n <- 140
weight_z2 <- 5

z <- d[seq_len(n), ]
X <- cbind(1, z$x)
Z <- cbind(1, z$z1, z$z2)
M <- crossprod(Z, X) / n
W <- diag(c(1, 1, weight_z2))
m <- drop(crossprod(Z, z$y) / n)
stopifnot(qr(M)$rank == 2)
theta <- drop(solve(t(M) %*% W %*% M, t(M) %*% W %*% m))
g <- m - drop(M %*% theta)
show("GMM intercept / slope; OLS slope", c(theta, coef(lm(y ~ x, z))[["x"]]))
show("Residual moments: constant / z1 / z2", g)
show("Weighted criterion", drop(t(g) %*% W %*% g))

# The fitted residual moment for z2 becomes more expensive. Use the reported moments rather than ranking raw objectives calculated with different W.
