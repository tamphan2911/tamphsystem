# R cho tài chính. Chạy trong RStudio.
# Giữ mã dưới dạng ký tự. Có một số dư thiếu; số 0 đã xác nhận vẫn là dữ liệu nhưng không làm tăng tổng.

# 1. Dữ liệu gốc của bài thực hành
raw <- "account_id,balance\n0012,104\n0045,0\n0007,250\n0030,NA"

# 2. Phép tính và kết quả
ledger <- read.csv(text = raw, colClasses = c(account_id="character", balance="numeric"), na.strings="NA")
cat(sum(is.na(ledger$balance)), sum(ledger$balance, na.rm=TRUE), "\n")
# Kết quả dự kiến: 1 354
