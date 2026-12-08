import { deepen as d, p, type ReadingExpansion } from "../reading-depth";

export const rFoundationsDepth = {
  "r-basics-objects": d(
    p(
      "A name makes an assumption visible. In a savings calculation, keep the opening balance, rate, and fee separate so someone can audit them without decoding a single arithmetic expression.",
      "Tên biến làm rõ giả định. Khi tính tiền tiết kiệm, hãy tách số dư đầu kỳ, lãi suất và phí để người khác kiểm tra từng đầu vào mà không phải tách một biểu thức dài.",
    ),
    p(
      "Run assignments from top to bottom. R calculates the right-hand side using the current values, then stores the resulting value on the left. Changing a source variable later does not automatically recalculate derived objects.",
      "Chạy các phép gán từ trên xuống. R tính vế phải theo giá trị hiện tại rồi lưu kết quả vào tên ở vế trái. Thay đổi biến đầu vào sau đó không tự cập nhật các đối tượng đã tính.",
    ),
    p(
      "Start with 240 thousand VND and a rate quoted as 7.5%. Store the rate as 7.5 / 100 = 0.075. Interest is 240 × 0.075 = 18 thousand VND; gross balance is 240 + 18 = 258. Comparing the gross balance with 250 answers a separate yes/no question; it does not change the balance.",
      "Bắt đầu với 240 nghìn đồng và lãi suất niêm yết 7,5%. Lưu lãi suất dưới dạng 7,5 / 100 = 0,075. Tiền lãi là 240 × 0,075 = 18 nghìn đồng; số dư trước phí là 240 + 18 = 258. So sánh số dư này với 250 chỉ trả lời câu hỏi đúng/sai, không làm đổi số dư.",
    ),
    p(
      "If you correct the rate to 5%, rerun both the interest and gross-balance assignments: interest becomes 12 and gross becomes 252. Printing the old gross variable alone can still show 258.",
      "Nếu sửa lãi suất thành 5%, hãy chạy lại cả phép tính lãi và số dư: lãi còn 12, số dư là 252. Chỉ in biến số dư cũ vẫn có thể cho 258.",
    ),
    p(
      "A principal of 320 thousand VND earns 2.5% before a fee of 3 thousand VND. Which three inputs would you store, and what are the interest and net balance?",
      "Khoản gốc 320 nghìn đồng sinh lãi 2,5%, sau đó trừ phí 3 nghìn đồng. Bạn sẽ lưu ba đầu vào nào? Tiền lãi và số dư ròng là bao nhiêu?",
    ),
    p(
      "Store 320, the decimal rate 0.025, and the fee 3, with the two cash amounts in thousand VND. Interest is 320 × 0.025 = 8; gross is 328; net is 328 − 3 = 325 thousand VND.",
      "Lưu 320, lãi suất dạng thập phân 0,025 và phí 3; hai khoản tiền đều tính bằng nghìn đồng. Tiền lãi bằng 320 × 0,025 = 8; số dư trước phí là 328; số dư ròng là 328 − 3 = 325 nghìn đồng.",
    ),
  ),
  "r-basics-import": d(
    p(
      "Importing turns a text file into typed columns. An identifier is a label even if every character is a digit; a blank amount means unknown unless the source explicitly defines it as zero.",
      "Nhập dữ liệu chuyển tệp văn bản thành các cột có kiểu cụ thể. Mã định danh vẫn là nhãn dù toàn chữ số; ô số tiền trống có nghĩa là chưa biết, trừ khi nguồn quy định rõ đó là số 0.",
    ),
    p(
      "Before computing totals, write down the date format, decimal separator, amount units, and unique key. Declare identifiers as character columns and parse dates using their stated format. Compare row counts and missing values with the source after import.",
      "Trước khi tính tổng, hãy ghi rõ định dạng ngày, dấu thập phân, đơn vị tiền và khóa duy nhất. Khai báo mã là cột ký tự và chuyển đổi ngày theo định dạng nguồn. Sau khi nhập, đối chiếu số dòng và số ô thiếu với tệp gốc.",
    ),
    p(
      "An export contains accounts `0007`, `0042`, and `0105` with amounts 12.50, blank, and 7.25 million VND. Keep all three labels. The observed subtotal is 12.50 + 7.25 = 19.75 million VND; coverage is 2 of 3 rows. The subtotal is not a reconciled total for the three accounts.",
      "Tệp có ba tài khoản `0007`, `0042` và `0105`, với số tiền lần lượt là 12,50; trống; và 7,25 triệu đồng. Giữ nguyên cả ba mã. Tổng số tiền quan sát được là 12,50 + 7,25 = 19,75 triệu đồng, với 2 trong 3 dòng có dữ liệu. Đây chưa phải tổng đã đối soát của ba tài khoản.",
    ),
    p(
      "If `0042` is confirmed to have no balance, a recorded zero is appropriate. The subtotal stays the same but coverage moves to 3 of 3. Replacing a blank with zero without confirmation hides the difference.",
      "Nếu xác nhận tài khoản `0042` không có số dư, ghi số 0 là đúng. Tổng không đổi, nhưng đã đủ dữ liệu cho 3 trên 3 dòng. Tự điền số 0 khi chưa xác minh sẽ che mất khác biệt này.",
    ),
    p(
      "The file documentation says dates are day/month/year. How should you interpret `03/04/2025` and the identifier `0009`? What two post-import checks would catch common errors?",
      "Tài liệu của tệp quy định ngày/tháng/năm. Bạn đọc `03/04/2025` và mã `0009` như thế nào? Nêu hai kiểm tra sau khi nhập để phát hiện lỗi thường gặp.",
    ),
    p(
      "Read 3 April 2025 and preserve the literal identifier `0009`. Inspect a parsed date against the source, preferably with a day above 12 as a second check, and compare the imported key and its length with the original.",
      "Đọc là ngày 3 tháng 4 năm 2025 và giữ nguyên mã `0009`. Đối chiếu ngày sau khi chuyển đổi với nguồn, tốt nhất kiểm tra thêm ngày lớn hơn 12, rồi so mã đã nhập và độ dài của mã với bản gốc.",
    ),
  ),
  "r-basics-probability": d(
    p(
      "A cumulative probability asks how often an outcome is at or below a threshold. A quantile reverses the question: given a probability level, locate a value in the distribution. A continuous model and a short observed sample answer these questions differently.",
      "Xác suất tích lũy hỏi một kết quả nằm tại hoặc dưới ngưỡng với tần suất bao nhiêu. Phân vị hỏi ngược lại: với một mức xác suất, giá trị tương ứng nằm ở đâu trong phân phối? Mô hình liên tục và mẫu quan sát ngắn trả lời theo cách khác nhau.",
    ),
    p(
      "For an empirical proportion, count qualifying observations and divide by the sample size. For R's default sample quantile (type 7), sort the sample, calculate position 1 + (n − 1)p, then interpolate if the position falls between ranks. [Source](https://stat.ethz.ch/R-manual/R-devel/library/stats/html/quantile.html)",
      "Để tính tỷ lệ thực nghiệm, đếm quan sát thỏa điều kiện rồi chia cho cỡ mẫu. Với phân vị mẫu mặc định của R (loại 7), sắp xếp mẫu, tính vị trí 1 + (n − 1)p rồi nội suy nếu vị trí nằm giữa hai hạng. [Source](https://stat.ethz.ch/R-manual/R-devel/library/stats/html/quantile.html)",
    ),
    p(
      "Five ordered daily returns are −4%, −2%, 0%, 1%, and 3%. Two returns are at or below −1%, so the observed share is 2 / 5 = 40%. The 25th percentile sits at position 1 + 4 × 0.25 = 2, so it is −2%, not −1%. The two results answer different questions.",
      "Năm lợi suất ngày theo thứ tự tăng dần là −4%, −2%, 0%, 1% và 3%. Hai quan sát không lớn hơn −1%, nên tỷ lệ thực nghiệm là 2 / 5 = 40%. Phân vị 25% ở vị trí 1 + 4 × 0,25 = 2, nên bằng −2%, không phải −1%. Hai kết quả trả lời hai câu hỏi khác nhau.",
    ),
    p(
      "At probability 0.125, position 1.5 falls halfway between −4% and −2%. The interpolated result is −3%, even though no daily return in this sample equals −3%.",
      "Với xác suất 0,125, vị trí 1,5 nằm giữa −4% và −2%. Kết quả nội suy là −3%, dù không có quan sát ngày nào bằng −3%.",
    ),
    p(
      "Using the same five returns, compute the default 62.5th percentile and the observed proportion strictly greater than 0%.",
      "Dùng lại năm lợi suất trên, tính phân vị 62,5% mặc định và tỷ lệ quan sát lớn hơn 0%.",
    ),
    p(
      "Position 1 + 4 × 0.625 = 3.5, halfway between 0% and 1%, gives 0.5%. Only 1% and 3% are strictly positive, so the proportion is 2 / 5 = 40%; the zero is excluded.",
      "Vị trí 1 + 4 × 0,625 = 3,5, nằm giữa 0% và 1%, cho kết quả 0,5%. Chỉ 1% và 3% là dương, nên tỷ lệ bằng 2 / 5 = 40%; không tính quan sát bằng 0.",
    ),
  ),
  "r-basics-first-plots": d(
    p(
      "A summary collapses the data; a time plot preserves the order. Use both when checking a series, because a single bad tick can appear as two large moves in opposite directions.",
      "Thống kê tóm tắt rút gọn dữ liệu; đồ thị thời gian giữ thứ tự quan sát. Nên dùng cả hai khi kiểm tra chuỗi, vì một mức giá sai có thể tạo hai biến động lớn ngược chiều.",
    ),
    p(
      "Sort by date, count observations and missing values, then compare the minimum, median, and maximum. In a time plot, inspect the dates around unusual points before deciding whether to correct, retain, or flag them.",
      "Sắp xếp theo ngày, đếm quan sát và giá trị thiếu, rồi so sánh giá trị nhỏ nhất, trung vị và lớn nhất. Trên đồ thị thời gian, kiểm tra các ngày liền kề điểm bất thường trước khi sửa, giữ hoặc gắn cờ.",
    ),
    p(
      "Four consecutive closes are 100, 102, 1,020, and 104. The middle two sorted values are 102 and 104, so the median is 103 while the maximum is 1,020. On the time plot the point spikes and immediately reverses. Confirm the third close with the source; if it is actually 102, changing that one entry makes the maximum 104.",
      "Bốn giá đóng cửa liên tiếp là 100, 102, 1.020 và 104. Hai giá trị giữa sau khi sắp xếp là 102 và 104, nên trung vị là 103 trong khi giá lớn nhất là 1.020. Trên đồ thị, giá tăng vọt rồi đảo chiều ngay. Hãy xác minh giá thứ ba với nguồn; nếu thực tế là 102, sửa riêng dòng đó sẽ đưa giá lớn nhất về 104.",
    ),
    p(
      "A confirmed event can be genuine. If the source corroborates the price, keep it and annotate what happened. Automatically trimming the maximum would erase a potentially important event.",
      "Biến động đã xác minh có thể là sự kiện thật. Nếu nguồn xác nhận mức giá, giữ quan sát và chú thích sự kiện. Tự động loại giá cao nhất có thể làm mất thông tin quan trọng.",
    ),
    p(
      "Volumes are 80, 85, 0, and 88 thousand shares. What should you verify before calling the zero an unusually quiet session?",
      "Khối lượng lần lượt là 80, 85, 0 và 88 nghìn cổ phiếu. Cần xác minh gì trước khi gọi điểm 0 là một phiên giao dịch trầm lắng?",
    ),
    p(
      "Check the trading calendar and source status. Zero on an open day may be valid; a closed day should be identified as such, and a failed data fetch is missing, not zero. Mark the date on the plot and retain the evidence for your classification.",
      "Kiểm tra lịch giao dịch và trạng thái nguồn. Số 0 vào ngày mở cửa có thể hợp lệ; ngày nghỉ phải được ghi rõ, còn lỗi lấy dữ liệu là giá trị thiếu, không phải 0. Đánh dấu ngày trên đồ thị và lưu căn cứ phân loại.",
    ),
  ),
  "r-structures-containers": d(
    p(
      "Choose a structure by asking what identifies an observation. A vector has one index; a matrix has two, such as date and asset. An array adds another dimension, such as a simulated state. These numeric containers usually share a common element type.",
      "Chọn cấu trúc bằng cách xác định chỉ số dùng để nhận diện một quan sát. Vector có một chiều; ma trận có hai chiều, chẳng hạn ngày và tài sản. Mảng thêm chiều khác, ví dụ trạng thái mô phỏng. Các phần tử trong những cấu trúc số này thường có cùng kiểu.",
    ),
    p(
      "Label rows and columns before aggregating. With days as rows and assets as columns, column averages describe assets and row averages describe days. A transpose swaps the meaning, not just the display.",
      "Đặt tên dòng và cột trước khi tổng hợp. Khi dòng là ngày và cột là tài sản, trung bình cột mô tả từng tài sản, còn trung bình dòng mô tả từng ngày. Chuyển vị làm đổi ý nghĩa, không chỉ đổi cách trình bày.",
    ),
    p(
      "On day 1 assets A and B return 2% and −1%; on day 2 they return 4% and 3%. Average down each column: A earns (2 + 4) / 2 = 3% on average and B earns (−1 + 3) / 2 = 1%. Average across day 1 instead: (2 − 1) / 2 = 0.5%, the return of an equal-weight allocation for that day.",
      "Ngày 1, tài sản A và B có lợi suất 2% và −1%; ngày 2 là 4% và 3%. Tính theo cột: trung bình của A là (2 + 4) / 2 = 3%, còn B là (−1 + 3) / 2 = 1%. Tính theo dòng ngày 1 cho (2 − 1) / 2 = 0,5%, tức lợi suất của danh mục chia đều vốn trong ngày đó.",
    ),
    p(
      "Adding a text asset name as a cell can coerce numeric values to text in an R matrix. Prefer column names as metadata; use a data frame when fields genuinely have mixed types.",
      "Thêm tên tài sản dưới dạng ô văn bản có thể khiến R ép các số trong ma trận thành ký tự. Nên để tên dưới dạng nhãn cột; dùng khung dữ liệu khi các trường thực sự khác kiểu.",
    ),
    p(
      "Add day 3 with A returning −3% and B returning 1%. Compute the day-3 equal-weight return and the new mean return of B.",
      "Thêm ngày 3 với lợi suất A là −3% và B là 1%. Tính lợi suất danh mục chia đều vốn ngày 3 và trung bình mới của B.",
    ),
    p(
      "Across the row: (−3 + 1) / 2 = −1%. Down B's column: (−1 + 3 + 1) / 3 = 1%. The equal numbers in magnitude measure different things and have opposite signs.",
      "Theo dòng: (−3 + 1) / 2 = −1%. Theo cột B: (−1 + 3 + 1) / 3 = 1%. Hai kết quả có độ lớn bằng nhau nhưng khác dấu và đo hai đại lượng khác nhau.",
    ),
  ),
  "r-structures-different-types": d(
    p(
      "A data frame holds observations in rows and variables in columns, allowing dates, labels, and numbers to keep different types. A factor represents categories; its integer codes are not the values of financial observations.",
      "Khung dữ liệu lưu quan sát theo dòng và biến theo cột, cho phép ngày, nhãn và số giữ các kiểu riêng. Factor biểu diễn nhóm; mã số nguyên nội bộ không phải giá trị của quan sát tài chính.",
    ),
    p(
      "State the grain, or what one row represents, before joining. For prices, the key might be ticker plus date. For a one-row-per-ticker lookup, check that the lookup key is unique, then compare output row counts and unmatched keys.",
      "Xác định mỗi dòng biểu diễn gì trước khi nối bảng. Với bảng giá, khóa có thể là mã cổ phiếu và ngày. Nếu bảng tra cứu có một dòng cho mỗi mã, kiểm tra khóa duy nhất rồi đối chiếu số dòng đầu ra và các khóa không khớp.",
    ),
    p(
      "A price table has two dates for AAA and one for BBB. A sector lookup accidentally lists AAA twice and BBB once. Joining on ticker yields 2 × 2 = 4 AAA rows and 1 BBB row instead of 3 rows in total. Fix the mapping before calculating sector averages; otherwise AAA receives too much weight.",
      "Bảng giá có hai ngày cho AAA và một ngày cho BBB. Bảng ngành vô tình ghi AAA hai lần và BBB một lần. Nối theo mã tạo 2 × 2 = 4 dòng AAA và 1 dòng BBB, thay vì tổng cộng 3 dòng. Sửa bảng ánh xạ trước khi tính trung bình ngành, nếu không AAA sẽ có trọng số quá lớn.",
    ),
    p(
      "If AAA legitimately changed sector, deleting one row arbitrarily is also wrong. Use the effective dates to select the appropriate sector for each price observation.",
      "Nếu AAA thực sự đổi ngành, xóa tùy ý một dòng cũng sai. Dùng thời điểm hiệu lực để gắn ngành phù hợp cho từng quan sát giá.",
    ),
    p(
      "CCC appears once in the price table but is absent from the sector lookup. How do an inner join and a left join handle it? Which reveals the missing mapping?",
      "CCC xuất hiện một lần trong bảng giá nhưng không có trong bảng ngành. Phép nối trong và phép nối trái xử lý dòng đó ra sao? Phép nào giúp thấy khóa chưa được ánh xạ?",
    ),
    p(
      "An inner join drops the CCC row. A left join from prices retains it with a missing sector. Audit the unmatched key explicitly before deciding whether CCC should enter any sector-level summary.",
      "Phép nối trong bỏ dòng CCC. Phép nối trái từ bảng giá giữ dòng đó và để ngành bị thiếu. Kiểm tra rõ mã chưa khớp trước khi quyết định có đưa CCC vào thống kê theo ngành hay không.",
    ),
  ),
  "r-structures-returns": d(
    p(
      "A simple return is a proportional change from one valuation date to the next. Compounding multiplies wealth factors because each new return applies to the current balance, not the original balance.",
      "Lợi suất đơn là mức thay đổi tương đối giữa hai ngày định giá. Khi tính lũy kế, ta nhân các hệ số tăng trưởng vì lợi suất mỗi kỳ tác động lên số dư hiện tại, không phải số dư ban đầu.",
    ),
    p(
      "Sort observations within each asset and choose prices consistent with the study's treatment of distributions and splits. Divide the later price by the earlier price and subtract one. Keep the first return missing when the earlier price is unknown, and label horizons that span missing dates.",
      "Sắp xếp quan sát theo thời gian trong từng tài sản và chọn loại giá phù hợp với cách nghiên cứu xử lý cổ tức, chia tách. Lấy giá sau chia giá trước rồi trừ 1. Giữ lợi suất đầu tiên là thiếu nếu không biết giá trước đó và ghi rõ kỳ tính bao trùm các ngày thiếu.",
    ),
    p(
      "Three comparable closes are 80, 100, and 90. The first move is 100 / 80 − 1 = 25%; the second is 90 / 100 − 1 = −10%. Multiply 1.25 × 0.90 = 1.125, so the total gain is 12.5%, which agrees with 90 / 80 − 1. Adding 25% and −10% would give the wrong answer.",
      "Ba giá đóng cửa có thể so sánh là 80, 100 và 90. Kỳ đầu: 100 / 80 − 1 = 25%; kỳ sau: 90 / 100 − 1 = −10%. Nhân 1,25 × 0,90 = 1,125 nên lợi suất lũy kế là 12,5%, khớp với 90 / 80 − 1. Cộng 25% với −10% sẽ cho kết quả sai.",
    ),
    p(
      "If only 80 and 90 are observed, the endpoint change is still 12.5%, but the two individual moves are unknown. Do not fabricate two daily returns or silently count that span as one day.",
      "Nếu chỉ quan sát 80 và 90, mức tăng giữa hai đầu kỳ vẫn là 12,5%, nhưng không biết hai biến động thành phần. Không tự tạo hai lợi suất ngày hoặc ngầm coi cả khoảng là một ngày.",
    ),
    p(
      "A price goes from 50 to 40 and then back to 50. Calculate both returns and the compounded result.",
      "Giá giảm từ 50 xuống 40 rồi trở về 50. Tính hai lợi suất và kết quả lũy kế.",
    ),
    p(
      "The decline is 40 / 50 − 1 = −20%; the recovery is 50 / 40 − 1 = 25%. The product 0.80 × 1.25 = 1 gives a zero total return. The recovery needs a larger percentage because its base is smaller.",
      "Mức giảm là 40 / 50 − 1 = −20%; mức hồi phục là 50 / 40 − 1 = 25%. Tích 0,80 × 1,25 = 1 cho lợi suất lũy kế bằng 0. Tỷ lệ hồi phục phải lớn hơn vì tính trên nền giá thấp hơn.",
    ),
  ),
  "r-structures-simulation": d(
    p(
      "A simulated path is a sequence of outcomes generated under an explicit model. One path illustrates how the model behaves; many paths let you estimate quantities such as the proportion finishing below the starting value.",
      "Đường mô phỏng là chuỗi kết quả sinh theo một mô hình đã nêu. Một đường giúp hình dung cơ chế; nhiều đường cho phép ước lượng đại lượng như tỷ lệ giá trị cuối kỳ thấp hơn vốn ban đầu.",
    ),
    p(
      "Specify the distribution, dependence between periods, starting level, and time step. Record the seed to reproduce draws. Apply each draw to the current balance and summarize the terminal outcomes across paths, not across arbitrary points in one path.",
      "Nêu rõ phân phối, mức phụ thuộc giữa các kỳ, giá trị ban đầu và bước thời gian. Ghi hạt giống để tái lập các lần rút. Áp từng biến động lên số dư hiện tại và tổng hợp giá trị cuối kỳ giữa các đường, không gộp tùy ý các điểm trong một đường.",
    ),
    p(
      "Suppose one path draws +5% and then −4% from a balance of 200. Step 1 produces 200 × 1.05 = 210; step 2 gives 210 × 0.96 = 201.60. If the same path starts at 100, its terminal balance is 100.80. Both finish up 0.8%; doubling initial capital doubles the money gain, not the percent gain.",
      "Giả sử một đường rút được +5% rồi −4% từ vốn 200. Bước 1 cho 200 × 1,05 = 210; bước 2 cho 210 × 0,96 = 201,60. Nếu cũng đường đó bắt đầu từ 100, giá trị cuối kỳ là 100,80. Cả hai tăng 0,8%; gấp đôi vốn làm gấp đôi tiền lãi, không làm gấp đôi tỷ suất.",
    ),
    p(
      "A different seed changes the sample paths without changing the assumed distribution. Conversely, adding persistence between shocks changes the model itself even if the seed stays fixed.",
      "Đổi hạt giống làm đổi các đường mẫu nhưng không đổi phân phối giả định. Ngược lại, thêm sự phụ thuộc giữa các cú sốc làm đổi chính mô hình dù giữ nguyên hạt giống.",
    ),
    p(
      "Of six paths starting at 100, terminal values are 92, 98, 100, 104, 111, and 120. Estimate the chance of ending strictly below 100 and explain one limitation.",
      "Sáu đường bắt đầu tại 100 có giá trị cuối kỳ 92, 98, 100, 104, 111 và 120. Ước lượng xác suất kết thúc dưới 100 và nêu một giới hạn.",
    ),
    p(
      "Two out of six paths satisfy the condition, so the estimate is about 33.3%. A terminal value of 100 is not a loss. Six paths give a coarse estimate, and the result describes the assumed simulation, not a verified real-world probability.",
      "Hai trong sáu đường thỏa điều kiện, nên ước lượng khoảng 33,3%. Kết thúc tại 100 không phải lỗ. Sáu đường cho ước lượng thô, và kết quả mô tả mô hình giả định chứ chưa phải xác suất thực tế đã kiểm chứng.",
    ),
  ),
  "r-charts-hist": d(
    p(
      "A histogram groups numerical observations into intervals. Its tail is useful for finding unusually large losses, but bar heights can look different when the interval boundaries move.",
      "Histogram nhóm các quan sát số vào các khoảng. Phần đuôi giúp nhận biết khoản lỗ bất thường, nhưng chiều cao cột có thể đổi khi dịch ranh giới các khoảng.",
    ),
    p(
      "Label the horizontal axis in percent returns and specify whether the vertical axis shows counts, shares, or density. For cross-sample comparison, use common breaks and normalize unequal sample sizes.",
      "Ghi trục ngang theo lợi suất phần trăm và nói rõ trục đứng là số đếm, tỷ lệ hay mật độ. Khi so sánh các mẫu, dùng cùng ranh giới khoảng và chuẩn hóa nếu cỡ mẫu khác nhau.",
    ),
    p(
      "Consider returns of −4%, −2%, −1%, 0%, 1%, and 3%. With bins [−5%, −2%), [−2%, 1%), and [1%, 4%), the counts are 1, 3, and 2. The result at exactly −2% goes in the middle bin by convention. If your risk question is losses of at least 2%, count −4% and −2% directly: 2 / 6 = 33.3%.",
      "Xét các lợi suất −4%, −2%, −1%, 0%, 1% và 3%. Với các khoảng [−5%, −2%), [−2%, 1%) và [1%, 4%), số đếm lần lượt là 1, 3 và 2. Giá trị đúng −2% thuộc khoảng giữa theo quy ước. Nếu cần tỷ lệ phiên lỗ ít nhất 2%, đếm trực tiếp −4% và −2%: 2 / 6 = 33,3%.",
    ),
    p(
      "Merging bins can make the lower tail less visible without changing the observed losses. Report a threshold count alongside the plot when that threshold drives the decision.",
      "Gộp các khoảng có thể làm phần đuôi trái khó thấy hơn dù các khoản lỗ không đổi. Nếu quyết định dựa vào ngưỡng, hãy báo cáo số quan sát vượt ngưỡng cùng đồ thị.",
    ),
    p(
      "Fund A has 4 losses below −3% in 40 days. Fund B has 6 in 120 days. Which has the higher observed tail frequency?",
      "Quỹ A có 4 phiên dưới −3% trong 40 ngày. Quỹ B có 6 phiên như vậy trong 120 ngày. Quỹ nào có tần suất ở đuôi trái cao hơn?",
    ),
    p(
      "A: 4 / 40 = 10%. B: 6 / 120 = 5%. B has more tail observations in absolute count but a lower observed frequency. Use comparable windows before assuming this difference persists.",
      "A: 4 / 40 = 10%. B: 6 / 120 = 5%. B có nhiều phiên ở đuôi hơn về số đếm nhưng tần suất thấp hơn. Dùng các cửa sổ có thể so sánh trước khi kết luận chênh lệch sẽ duy trì.",
    ),
  ),
  "r-charts-paths": d(
    p(
      "Rebasing asks how two series have grown from a common reference point. It removes the visual distraction of different price levels, but it does not remove differences in currency, calendar, or dividend treatment.",
      "Quy về gốc chung giúp so sánh mức tăng của hai chuỗi từ một mốc. Phép này loại ảnh hưởng trực quan của mức giá ban đầu khác nhau nhưng không loại khác biệt về tiền tệ, lịch giao dịch hay cách xử lý cổ tức.",
    ),
    p(
      "Pick the first reliable date common to both series. Divide each later quote by its own base-date quote and multiply by 100. Label the chart with the base date and describe whether the source measures price or total return.",
      "Chọn ngày đáng tin cậy đầu tiên có dữ liệu cho cả hai chuỗi. Chia mỗi mức giá sau đó cho giá gốc của chính chuỗi rồi nhân 100. Ghi ngày gốc và cho biết dữ liệu phản ánh giá hay lợi suất tổng.",
    ),
    p(
      "A rises from 40 to 46 while B rises from 200 to 216. Rebased A ends at 100 × 46 / 40 = 115; B ends at 100 × 216 / 200 = 108. B gained more price units (16 versus 6), but A gained 7 percentage points more from the common start.",
      "A tăng từ 40 lên 46 còn B từ 200 lên 216. Chỉ số cuối kỳ của A là 100 × 46 / 40 = 115; của B là 100 × 216 / 200 = 108. B tăng nhiều đơn vị giá hơn (16 so với 6), nhưng tỷ lệ tăng của A cao hơn 7 điểm phần trăm từ mốc chung.",
    ),
    p(
      "Choosing a new base date changes the horizon. If both stood at 44 and 220 at that later start, A's final index becomes about 104.55 and B's about 98.18. Neither chart is incorrect, but the comparisons answer different questions.",
      "Đổi ngày gốc làm đổi kỳ so sánh. Nếu tại mốc sau đó giá là 44 và 220, chỉ số cuối của A khoảng 104,55 còn B khoảng 98,18. Cả hai đồ thị có thể đúng nhưng trả lời hai câu hỏi khác nhau.",
    ),
    p(
      "A price series begins at 60 and ends at 57. Another begins at 15 and ends at 15.60. Rebase both and explain the difference in performance.",
      "Chuỗi giá thứ nhất bắt đầu tại 60, kết thúc tại 57. Chuỗi thứ hai bắt đầu tại 15, kết thúc tại 15,60. Quy về gốc 100 và giải thích chênh lệch kết quả.",
    ),
    p(
      "The endpoints are 100 × 57 / 60 = 95 and 100 × 15.60 / 15 = 104. The second series outperformed by 4% − (−5%) = 9 percentage points over this window; this is not a forecast.",
      "Hai điểm cuối là 100 × 57 / 60 = 95 và 100 × 15,60 / 15 = 104. Chuỗi thứ hai cao hơn 4% − (−5%) = 9 điểm phần trăm trong kỳ này; đây không phải dự báo.",
    ),
  ),
  "r-charts-scatter": d(
    p(
      "Each scatter point represents two measurements from the same observation, such as a market and stock return on one date. Correlation measures linear association on a unitless scale; fitted slope measures the change in y per unit of x.",
      "Mỗi điểm phân tán biểu diễn hai phép đo của cùng một quan sát, chẳng hạn lợi suất thị trường và cổ phiếu trong một ngày. Tương quan đo mức liên hệ tuyến tính không có đơn vị; hệ số góc đo mức thay đổi y trên mỗi đơn vị x.",
    ),
    p(
      "Align the date pairs, label both axes, and look for influential observations before fitting. Check whether an apparent relationship relies on one extreme day or holds across the cloud of points.",
      "Ghép theo ngày, ghi nhãn hai trục và tìm điểm có ảnh hưởng mạnh trước khi ước lượng. Kiểm tra mối liên hệ có phụ thuộc một ngày cực đoan hay hiện diện trong cả cụm điểm.",
    ),
    p(
      "Three aligned pairs in percentage points are (−1, −2), (0, 0), and (1, 2). The slope is [2 − (−2)] / [1 − (−1)] = 2 and the points lie on an increasing line, so correlation is +1. Quoting stock returns as decimals makes the slope 0.02 decimal per market percentage point, but correlation remains +1.",
      "Ba cặp đã ghép, tính theo điểm phần trăm, là (−1, −2), (0, 0) và (1, 2). Hệ số góc bằng [2 − (−2)] / [1 − (−1)] = 2; các điểm nằm trên đường thẳng đồng biến, nên tương quan bằng +1. Khi biểu diễn lợi suất cổ phiếu dạng thập phân, hệ số góc thành 0,02 trên mỗi điểm phần trăm thị trường nhưng tương quan vẫn là +1.",
    ),
    p(
      "One distant market observation can pull the fitted slope strongly. Compare results with and without it as a sensitivity check, then investigate its provenance before considering exclusion.",
      "Một điểm thị trường nằm xa cụm có thể kéo lệch mạnh hệ số góc. So sánh kết quả có và không có điểm đó để kiểm tra độ nhạy, rồi xác minh nguồn trước khi cân nhắc loại bỏ.",
    ),
    p(
      "Suppose all paired observations lie on y = 3 − 0.5x, with x varying. What are the slope, intercept, and correlation? Does this prove causality?",
      "Giả sử mọi cặp quan sát nằm trên y = 3 − 0,5x và x có thay đổi. Hệ số góc, hệ số chặn và tương quan là bao nhiêu? Có chứng minh được nhân quả không?",
    ),
    p(
      "Slope is −0.5 and intercept is 3. Correlation is −1 because the line is perfectly decreasing across varying observations. This pattern alone does not identify a causal mechanism.",
      "Hệ số góc là −0,5, hệ số chặn là 3. Tương quan bằng −1 vì các điểm biến thiên nằm đúng trên đường nghịch biến. Mẫu hình này không đủ để xác định cơ chế nhân quả.",
    ),
  ),
  "r-charts-comparisons": d(
    p(
      "A grouped comparison chart should make the comparison denominator clear. Counts answer a workload question, but rates answer a frequency question when the groups have different sizes.",
      "Biểu đồ so sánh theo nhóm phải làm rõ mẫu số. Số đếm trả lời câu hỏi về khối lượng; tỷ lệ trả lời câu hỏi về tần suất khi các nhóm có quy mô khác nhau.",
    ),
    p(
      "Use a common baseline and scale for bar lengths, sort intentionally, and label series directly where possible. Provide numerator and denominator in text so readers can verify the rate without relying on color or hover.",
      "Dùng cùng đường gốc và thang đo cho chiều dài cột, sắp xếp có chủ đích và ghi nhãn trực tiếp khi được. Cung cấp cả tử số và mẫu số bằng chữ để người đọc kiểm tra tỷ lệ mà không phụ thuộc vào màu hay rê chuột.",
    ),
    p(
      "A processing desk reports 8 exceptions in 80 trades; B reports 12 in 200. A count chart puts B first. A rate chart instead shows A at 10% and B at 6%, a 4-percentage-point gap. For error frequency, label each bar with its percentage and its pair of counts (8 / 80, 12 / 200).",
      "Bộ phận A có 8 ngoại lệ trên 80 giao dịch; B có 12 trên 200. Biểu đồ số đếm đưa B lên đầu. Biểu đồ tỷ lệ lại cho A 10% và B 6%, chênh 4 điểm phần trăm. Nếu mục tiêu là tần suất lỗi, ghi mỗi cột cả tỷ lệ và cặp số (8 / 80, 12 / 200).",
    ),
    p(
      "Starting a bar chart at 5% makes 10% appear five times as long as 6%, even though their ratio is about 1.67. A dot plot with a clearly labeled restricted scale is a better choice when the comparison is about small differences.",
      "Bắt đầu biểu đồ cột từ 5% khiến cột 10% trông dài gấp năm cột 6%, dù tỷ số chỉ khoảng 1,67. Nếu cần nhấn mạnh chênh lệch nhỏ, biểu đồ điểm với thang giới hạn ghi rõ ràng phù hợp hơn.",
    ),
    p(
      "C has 1 exception in 10 trades; D has 10 in 100. What should same-scale rate bars show, and what should the annotations add?",
      "C có 1 ngoại lệ trên 10 giao dịch; D có 10 trên 100. Hai cột tỷ lệ trên cùng thang đo nên thể hiện gì và chú thích cần bổ sung gì?",
    ),
    p(
      "Both bars should reach 10%. Annotate 1 / 10 and 10 / 100. The point estimates agree, but a single added exception would move C's estimate much more, so avoid implying equal precision.",
      "Cả hai cột đạt 10%. Chú thích 1 / 10 và 10 / 100. Ước lượng điểm bằng nhau nhưng thêm một ngoại lệ sẽ làm tỷ lệ của C biến động mạnh hơn, nên không ngụ ý độ chính xác giống nhau.",
    ),
  ),
  "r-series-time-index": d(
    p(
      "A time index tells you what each observation is adjacent to. For market data, the calendar grid and the trading-session grid differ: weekends may be expected gaps, whereas a missing quote on a scheduled session needs explanation.",
      "Chỉ mục thời gian cho biết quan sát nào liền kề nhau. Với dữ liệu thị trường, lịch thường và lịch phiên khác nhau: cuối tuần có thể là khoảng trống dự kiến, còn thiếu giá vào ngày có phiên cần được giải thích.",
    ),
    p(
      "Check that timestamps are unique within each asset, sort them, and join to the intended calendar. Document the maximum permissible gap for a return. Carrying a price forward manufactures a zero move unless that convention is justified by the study.",
      "Kiểm tra thời điểm duy nhất trong từng tài sản, sắp xếp và ghép với lịch đã chọn. Ghi khoảng cách tối đa chấp nhận được khi tính lợi suất. Điền giá cũ sang ngày sau sẽ tạo biến động bằng 0 nếu không có quy ước nghiên cứu phù hợp.",
    ),
    p(
      "Monday closes at 100, Tuesday is scheduled but missing, and Wednesday closes at 104. The observed endpoint return is 104 / 100 − 1 = 4% across two scheduled intervals. You cannot tell whether Tuesday lost or gained value. Record that gap and exclude the endpoint return from a one-session series unless you can restore Tuesday's quote.",
      "Thứ Hai đóng cửa 100, thứ Ba có phiên nhưng thiếu giá và thứ Tư đóng cửa 104. Lợi suất quan sát giữa hai đầu kỳ là 104 / 100 − 1 = 4% qua hai khoảng phiên. Không thể biết thứ Ba tăng hay giảm. Ghi nhận khoảng thiếu và không đưa lợi suất đó vào chuỗi một phiên nếu chưa bổ sung giá thứ Ba.",
    ),
    p(
      "Friday to Monday may be one adjacent trading-session interval if no session was scheduled in between. It is still a three-day calendar span, so report the frequency your model uses.",
      "Thứ Sáu đến thứ Hai có thể là hai phiên giao dịch liền nhau nếu không có phiên xen giữa. Tuy vậy, khoảng cách lịch vẫn là ba ngày, nên cần ghi rõ tần suất dùng trong mô hình.",
    ),
    p(
      "The source has two closes for the same asset and date: 215 and 219. Is averaging them a safe default? What do you check?",
      "Nguồn có hai giá đóng cửa cho cùng tài sản và ngày: 215 và 219. Lấy trung bình có phải mặc định an toàn không? Bạn kiểm tra gì?",
    ),
    p(
      "No. Inspect provider, timestamp, currency, and price definition to identify the official comparable close. Record the deduplication rule; if the conflict cannot be resolved, flag the date rather than inventing a 217 close.",
      "Không. Kiểm tra nhà cung cấp, thời điểm, tiền tệ và định nghĩa giá để xác định mức đóng cửa chính thức, có thể so sánh. Ghi quy tắc xử lý trùng; nếu chưa giải quyết được, gắn cờ ngày đó thay vì tạo giá 217.",
    ),
  ),
  "r-series-stationarity": d(
    p(
      "Weak stationarity means the mean and variance are stable over time and the covariance between observations depends on their lag, not on the calendar date. A price trend is a reason to investigate the assumption, not a test in itself.",
      "Tính dừng yếu nghĩa là kỳ vọng và phương sai ổn định theo thời gian, còn hiệp phương sai giữa hai quan sát chỉ phụ thuộc độ trễ, không phụ thuộc ngày. Xu hướng giá là dấu hiệu nên kiểm tra giả định, không tự nó là một phép kiểm định.",
    ),
    p(
      "Compare the level plot with the first-difference plot. A first difference subtracts the preceding level and leaves one fewer observation. Use a return rather than an absolute difference when a proportional change is the object of study. [Source](https://otexts.com/fpp3/stationarity.html)",
      "So sánh đồ thị mức với đồ thị sai phân bậc nhất. Sai phân trừ mức liền trước và làm mất một quan sát. Dùng lợi suất thay cho sai phân tuyệt đối nếu nghiên cứu mức thay đổi tỷ lệ. [Source](https://otexts.com/fpp3/stationarity.html)",
    ),
    p(
      "Inventories of 100, 103, 106, and 109 rise by 3 each period. The differences are 3, 3, and 3: the upward level trend becomes a constant growth amount in this example. A longer series is needed to judge real variability or determine whether the pattern remains stable.",
      "Lượng tồn kho 100, 103, 106 và 109 tăng 3 đơn vị mỗi kỳ. Các sai phân là 3, 3 và 3: xu hướng tăng của chuỗi mức trở thành mức tăng tuyệt đối không đổi trong ví dụ. Cần chuỗi dài hơn để đánh giá biến động thực hoặc xem mẫu hình có ổn định không.",
    ),
    p(
      "If differences before a policy change cluster around 3 but afterward around 9, a shift remains after differencing. Check the break and regime-specific behavior before fitting one constant-mean model.",
      "Nếu sai phân trước thay đổi chính sách quanh 3 nhưng sau đó quanh 9, chuỗi sai phân vẫn có điểm gãy. Kiểm tra thời điểm gãy và đặc điểm từng giai đoạn trước khi dùng một mô hình trung bình cố định.",
    ),
    p(
      "Levels are 50, 52, 55, and 59. Compute first differences. Does their pattern support calling the differences stable based on these four levels alone?",
      "Chuỗi mức là 50, 52, 55 và 59. Tính sai phân bậc nhất. Chỉ từ bốn mức này, có thể gọi sai phân là ổn định không?",
    ),
    p(
      "Differences are 2, 3, and 4. They rise in this short example; this does not establish stationarity or nonstationarity in a real process. Inspect a longer sample and justify the transformation rather than automatically differencing again.",
      "Sai phân là 2, 3 và 4. Chúng tăng trong ví dụ ngắn này; điều đó không đủ để khẳng định quá trình thực có dừng hay không. Xem mẫu dài hơn và giải thích phép biến đổi, không tự động lấy sai phân thêm.",
    ),
  ),
  "r-series-serial": d(
    p(
      "Serial dependence describes how observations are associated across time. At lag one the comparison is with the previous period. Residuals, defined here as actual minus fitted, help reveal whether a model systematically misses a temporal pattern.",
      "Phụ thuộc chuỗi mô tả mức liên hệ giữa các quan sát qua thời gian. Ở độ trễ một, ta so với kỳ ngay trước. Phần dư, ở đây là giá trị thực trừ giá trị phù hợp từ mô hình, giúp phát hiện mẫu hình thời gian còn bỏ sót.",
    ),
    p(
      "Compute fitted residuals in date order and inspect their plot and sample autocorrelation function (ACF). The ACF summarizes how correlation varies with lag. Look separately for clustering in magnitudes: a small residual ACF does not rule out changing volatility.",
      "Tính phần dư theo thứ tự ngày và xem đồ thị cùng hàm tự tương quan mẫu (ACF). ACF tóm tắt tương quan theo độ trễ. Kiểm tra riêng sự tập trung của độ lớn phần dư: ACF phần dư thấp không loại trừ biến động thay đổi.",
    ),
    p(
      "Actual values are 12, 14, 9, and 8. A flat model predicts 11 for each. Residuals are 1, 3, −2, and −3. The first two errors are positive and the last two negative: the model underestimates twice, then overestimates twice. Four values are too few for a firm conclusion, but the sequence illustrates why the mean residual alone is uninformative.",
      "Các giá trị thực là 12, 14, 9 và 8. Mô hình dự đoán 11 ở mọi kỳ. Phần dư là 1, 3, −2 và −3. Hai sai số đầu dương, hai sai số cuối âm: mô hình dự đoán thấp hai lần rồi dự đoán cao hai lần. Bốn quan sát chưa đủ để kết luận, nhưng cho thấy vì sao chỉ nhìn trung bình phần dư là chưa đủ.",
    ),
    p(
      "Shuffling the residuals preserves their average and spread but can destroy their temporal clustering. Keep original order when checking model adequacy.",
      "Xáo trộn các phần dư giữ trung bình và độ phân tán nhưng có thể phá vỡ cụm theo thời gian. Khi kiểm tra mô hình, giữ thứ tự ban đầu.",
    ),
    p(
      "Model residuals alternate +2, −2, +2, −2 for many evenly spaced observations. What would a lag-one plot suggest, despite a mean near zero?",
      "Phần dư mô hình luân phiên +2, −2, +2, −2 qua nhiều quan sát cách đều. Đồ thị độ trễ một gợi ý gì dù trung bình gần 0?",
    ),
    p(
      "Neighboring signs are opposite, implying a strong negative lag-one pattern. The errors cancel in the mean, but the predictable alternation means the model is missing a temporal structure.",
      "Các phần dư liền kề trái dấu, gợi ý mẫu hình âm mạnh ở độ trễ một. Sai số triệt tiêu trong trung bình, nhưng sự luân phiên có thể dự báo cho thấy mô hình bỏ sót cấu trúc thời gian.",
    ),
  ),
  "r-series-arima": d(
    p(
      "An autoregressive term (AR) uses earlier observations; a moving-average term (MA) uses earlier shocks, not a rolling average of prices. In ARIMA, the integrated part indicates how many differences are applied before modeling these relationships.",
      "Thành phần tự hồi quy (AR) dùng các quan sát trước; thành phần trung bình trượt (MA) dùng các cú sốc trước, không phải trung bình trượt của giá. Trong ARIMA, phần tích hợp cho biết số lần lấy sai phân trước khi mô hình hóa các quan hệ này.",
    ),
    p(
      "Read ARIMA(p, d, q) as p autoregressive lags, d differences, and q shock lags for a nonseasonal model. Fit using the historical segment only. Forecast on the modeled scale and add the forecasted change back to the last level when d = 1. [Source](https://otexts.com/fpp3/arima.html)",
      "Đọc ARIMA(p, d, q) là p độ trễ tự hồi quy, d lần sai phân và q độ trễ cú sốc trong mô hình không mùa vụ. Chỉ ước lượng bằng đoạn lịch sử. Dự báo trên thang mô hình rồi cộng mức thay đổi dự báo vào giá trị cuối nếu d = 1. [Source](https://otexts.com/fpp3/arima.html)",
    ),
    p(
      "A level moved from 98 to 102, so its latest first difference is 4. In a simple ARIMA(1, 1, 0) with no constant and an AR coefficient of 0.5 on differences, the next predicted change is 0.5 × 4 = 2. The level forecast is 102 + 2 = 104, not 2.",
      "Chuỗi mức tăng từ 98 lên 102, nên sai phân gần nhất là 4. Trong ARIMA(1, 1, 0) đơn giản không có hằng số, với hệ số AR của sai phân là 0,5, thay đổi dự báo kỳ sau là 0,5 × 4 = 2. Dự báo mức là 102 + 2 = 104, không phải 2.",
    ),
    p(
      "A random walk without drift would forecast the level as 102 instead. Compare both forecasts on several later dates, not on the observations used to select the orders.",
      "Mô hình bước đi ngẫu nhiên không độ trôi sẽ dự báo mức 102. So sánh hai dự báo trên nhiều ngày sau, không dùng chính quan sát đã dùng để chọn bậc mô hình.",
    ),
    p(
      "The last level is 87, the latest change is −6, and the same no-constant model has an AR coefficient of 0.25. Find the next change and level forecasts.",
      "Mức cuối là 87, sai phân mới nhất là −6, và mô hình không hằng số có hệ số AR bằng 0,25. Tính dự báo thay đổi và mức cho kỳ sau.",
    ),
    p(
      "The predicted change is 0.25 × (−6) = −1.5, so the level forecast is 87 − 1.5 = 85.5. In a real forecast, report uncertainty as well as the point estimate.",
      "Thay đổi dự báo là 0,25 × (−6) = −1,5, nên dự báo mức là 87 − 1,5 = 85,5. Khi dự báo thực tế, báo cáo độ bất định cùng với ước lượng điểm.",
    ),
  ),
} satisfies Record<string, ReadingExpansion>;
