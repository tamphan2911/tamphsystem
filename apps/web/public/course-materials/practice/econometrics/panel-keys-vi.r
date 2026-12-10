# Một dòng là một doanh nghiệp trong một năm, không phải một doanh nghiệp.
records <- data.frame(
  firm_id = c("B", "A", "C", "A", "B"),
  year = c(2025L, 2024L, 2024L, 2025L, 2024L),
  output = c(66, 80, 50, 92, 60)
)

compare_years <- function(data, start_year, end_year) {
  if (anyNA(data[c("firm_id", "year")])) stop("Missing firm-year key")
  if (anyDuplicated(data[c("firm_id", "year")])) stop("Duplicate firm-year key")
  start <- data[data$year == start_year, c("firm_id", "output")]
  end <- data[data$year == end_year, c("firm_id", "output")]
  names(start)[2] <- "start_output"
  names(end)[2] <- "end_output"
  comparison <- merge(start, end, by = "firm_id", all = TRUE)
  # Giữ doanh nghiệp thiếu một năm trong bảng; không điền sản lượng bằng 0.
  comparison$change <- comparison$end_output - comparison$start_output
  comparison
}

print(compare_years(records, 2024L, 2025L), row.names = FALSE)
