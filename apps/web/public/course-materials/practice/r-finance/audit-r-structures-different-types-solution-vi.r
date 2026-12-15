# R cho tài chính. Chạy trong RStudio.
# Nối trái giữ mọi vị thế. Đếm vị thế chưa xác định nhóm, không bỏ các mã đó.

# 1. Dữ liệu gốc của bài thực hành
positions <- data.frame(id=c("0007","0012","0045","0099"),shares=c(10,15,8,9))
lookup <- data.frame(id=c("0007","0012"),sleeve=c("Equity","Income"))

# 2. Phép tính và kết quả
stopifnot(anyDuplicated(lookup$id) == 0)
report <- merge(positions, lookup, by="id", all.x=TRUE)
cat(nrow(report), sum(is.na(report$sleeve)), "\n")
# Kết quả dự kiến: 4 2
