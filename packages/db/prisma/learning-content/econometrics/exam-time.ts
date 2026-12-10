import { item, pairs, type ExamSection } from "./exam-design";

export const timeExam = {
  "econometrics-time": {
    cases: [
      item(
        "A monthly file has January and March observations but no February observation.|Tệp tháng có tháng 1 và tháng 3 nhưng thiếu tháng 2.",
        "January is not the one-month lag of March.|Tháng 1 không phải độ trễ một tháng của tháng 3.",
        "Join the March row to its exact previous calendar month and leave the lag missing.|Ghép dòng tháng 3 với đúng tháng liền trước và để trống độ trễ vì không có tháng 2.",
        "The previous row is always the previous month.|Dòng trước luôn là tháng trước.",
        "Fill February with zero without verifying the underlying activity.|Điền 0 cho tháng 2 mà không xác minh hoạt động thực tế.",
      ),
      item(
        "Storage capacity is measured at midnight on the final day of each quarter.|Công suất kho được đo vào cuối ngày cuối cùng của mỗi quý.",
        "The recorded measure is a point-in-time stock, not a quarterly flow.|Đây là đại lượng tại một thời điểm, không phải lượng phát sinh trong quý.",
        "Use the fourth-quarter closing measure for an end-of-year comparison.|Dùng số cuối quý IV khi cần so giá trị cuối năm.",
        "Summing closing capacities yields the annual capacity at year end.|Cộng công suất cuối các quý sẽ cho công suất tại cuối năm.",
        "Convert closing stocks into annual flows by changing their display labels.|Đổi nhãn là đủ để chuyển số cuối kỳ thành lượng phát sinh hằng năm.",
      ),
      item(
        "Package counts peak every December, and the analyst wants to compare Decembers across years.|Số kiện hàng đạt đỉnh vào mỗi tháng 12; nhà phân tích muốn so các tháng 12 qua các năm.",
        "A twelve-month comparison aligns the calendar month.|So cách nhau 12 tháng sẽ đối chiếu cùng tháng trong năm.",
        "Use a keyed December-to-December comparison and note any exceptional disruptions.|Ghép đúng tháng 12 với tháng 12 năm trước và lưu ý gián đoạn bất thường.",
        "November is always the best benchmark for isolating annual growth in December.|Tháng 11 luôn là mốc tốt nhất để tách tăng trưởng hằng năm của tháng 12.",
        "Remove seasonal variation by deleting all December observations.|Xóa mọi quan sát tháng 12 để loại biến động mùa vụ.",
      ),
      item(
        "Two unrelated cumulative indexes both trend up. Their levels regression has a high R².|Hai chỉ số tích lũy không liên quan đều tăng theo thời gian. Hồi quy ở dạng mức có R² cao.",
        "Shared persistence can create a spurious fit.|Tính dai dẳng ở cả hai chuỗi có thể tạo ra hồi quy giả.",
        "Examine the time plots and whether levels, detrended values or differences answer the question.|Xem đồ thị theo thời gian và cân nhắc dạng mức, bỏ xu thế hay lấy sai phân mới trả lời đúng câu hỏi.",
        "High fit establishes a stable economic linkage between the indexes.|Độ khớp cao xác nhận quan hệ kinh tế ổn định giữa hai chỉ số.",
        "Choose the model only by the significance stars in the levels output.|Chọn mô hình chỉ theo dấu sao ý nghĩa thống kê trong hồi quy dạng mức.",
      ),
      item(
        "The sample has persistent month-to-month residuals after the intended lag model was fit.|Phần dư còn dai dẳng từ tháng này sang tháng khác sau khi ước lượng mô hình trễ đã định.",
        "Independent-error inference may be unreliable.|Suy diễn giả định sai số độc lập có thể không đáng tin.",
        "Check remaining dynamics and whether HAC inference is appropriate for the series.|Kiểm tra động học còn sót và xem suy diễn HAC có phù hợp với chuỗi không.",
        "Serial persistence must be ordinary cross-sectional heteroskedasticity only.|Tính dai dẳng theo thời gian nhất định chỉ là phương sai thay đổi kiểu cắt ngang.",
        "Shuffle the calendar to make the correlation vanish.|Xáo trộn thứ tự thời gian để tương quan biến mất.",
      ),
      item(
        "A store closes once for repairs and its sales drop in that month only.|Cửa hàng đóng một lần để sửa chữa và doanh thu chỉ giảm đúng tháng đó.",
        "A one-off interruption is not automatically a recurring seasonal effect.|Gián đoạn một lần không tự động là hiệu ứng mùa vụ lặp lại.",
        "Document the closure month and assess sensitivity to a one-time indicator.|Ghi nhận tháng đóng cửa và kiểm tra độ nhạy với biến giả sự kiện một lần.",
        "The drop implies sales must fall in that calendar month every year.|Mức giảm cho thấy doanh thu phải giảm đúng tháng đó ở mọi năm.",
        "Set a permanent yearly seasonal effect using only that month.|Đặt hiệu ứng mùa vụ cố định qua các năm chỉ dựa vào đúng tháng có sự kiện.",
      ),
      item(
        "A June forecast uses a final official series revised in September.|Dự báo tháng 6 dùng chuỗi chính thức đã được điều chỉnh lại vào tháng 9.",
        "The backtest may depend on information unavailable in June.|Kiểm tra hồi cứu có thể dùng thông tin chưa có vào tháng 6.",
        "Rebuild features using the data release available on the forecast date.|Tạo lại biến đầu vào từ bản số liệu đã công bố vào thời điểm dự báo.",
        "Final adjusted data must match what a forecaster saw at the time.|Dữ liệu điều chỉnh cuối cùng phải trùng dữ liệu người dự báo thấy lúc đó.",
        "Add more later revisions to make the original backtest more realistic.|Thêm nhiều bản điều chỉnh về sau để phép kiểm tra cũ sát thực hơn.",
      ),
      item(
        "A table sorted alphabetically by month name places April just before August.|Tệp xếp tên tháng theo thứ tự chữ cái nên tháng 4 đứng ngay trước tháng 8.",
        "Alphabetical adjacency does not represent consecutive time periods.|Đứng cạnh nhau theo tên tháng không có nghĩa hai kỳ liên tiếp.",
        "Parse a real year-month key before sorting or creating lags.|Tạo khóa năm-tháng thực trước khi sắp xếp hoặc tạo giá trị trễ.",
        "Any deterministic sorting rule preserves the interpretation of lagged effects.|Cách sắp xếp nào cho kết quả cố định cũng giữ được ý nghĩa của tác động trễ.",
        "Use alphabetical row order directly for lagged variables.|Dùng nguyên thứ tự chữ cái của các dòng để tạo biến trễ.",
      ),
      item(
        "The fitted coefficient on last month's advertising remains positive, but managers often spend more ahead of anticipated sales peaks.|Hệ số quảng cáo tháng trước vẫn dương, nhưng quản lý thường tăng chi khi dự kiến sắp vào đỉnh bán hàng.",
        "A lagged association alone does not rule out anticipation.|Chỉ có quan hệ trễ chưa loại trừ hành vi chi trước khi doanh thu tăng.",
        "Examine the decision timing and expected demand before making a causal claim.|Tìm hiểu thời điểm quyết định và dự báo cầu trước khi kết luận nhân quả.",
        "Placing advertising at t−1 rules out any response to anticipated sales at t.|Đưa quảng cáo về t−1 sẽ loại trừ mọi phản ứng với doanh số dự kiến tại t.",
        "Treat the lag sign as proof of an advertising intervention effect.|Coi dấu hệ số trễ là bằng chứng về tác động can thiệp quảng cáo.",
      ),
      item(
        "A forecasting comparison uses a random split of a short series that includes a clear upward trend.|So dự báo trên một chuỗi ngắn có xu thế tăng rõ nhưng dữ liệu được chia ngẫu nhiên.",
        "The comparison may not represent performance on later unseen periods.|Kết quả có thể không phản ánh khả năng dự báo giai đoạn muộn hơn chưa quan sát.",
        "Fit on earlier observations and hold out later periods for evaluation.|Ước lượng bằng quan sát trước và giữ lại các kỳ sau để đánh giá.",
        "Random splitting always reproduces the information available to a real-time forecaster.|Chia ngẫu nhiên luôn tái hiện đúng thông tin có lúc dự báo thực tế.",
        "Tune on the later holdout and report the same data as untouched evaluation.|Tinh chỉnh theo kỳ giữ lại rồi vẫn gọi đó là tập đánh giá chưa dùng.",
      ),
    ],
    match: pairs([
      [
        "Use the prior calendar quarter's value|Dùng giá trị đúng quý liền trước",
        "A calendar-aligned lag|Giá trị trễ khớp theo lịch",
      ],
      [
        "Stable mean and variance with covariance depending only on the lag|Trung bình và phương sai ổn định, hiệp phương sai chỉ phụ thuộc độ trễ",
        "Weak stationarity|Tính dừng yếu",
      ],
      [
        "Subtract the immediately previous valid calendar period|Trừ giá trị đúng kỳ lịch liền trước nếu có dữ liệu",
        "First difference|Sai phân bậc nhất",
      ],
      [
        "Repeat strong demand at the same point each year|Cầu cao lặp lại vào cùng thời điểm mỗi năm",
        "Seasonality|Tính mùa vụ",
      ],
      [
        "Adjacent fitted errors move together over time|Các phần dư liền kỳ biến động cùng chiều theo thời gian",
        "Serial correlation|Tương quan chuỗi",
      ],
      [
        "Evaluate held-out periods after the training cutoff|Đánh giá các kỳ giữ lại sau mốc huấn luyện",
        "Chronological validation|Đánh giá theo thứ tự thời gian",
      ],
    ]),
    diagnose: pairs([
      [
        "The month index skips one period.|Chỉ số tháng bỏ qua một kỳ.",
        "Confirm calendar gaps before using previous-row values as lags.|Xác minh tháng bị thiếu trước khi dùng dòng trên làm giá trị trễ.",
      ],
      [
        "Two long trending series fit impressively in levels.|Hai chuỗi dài cùng có xu thế cho kết quả khớp rất cao ở dạng mức.",
        "Examine whether a common trend explains the fit and compare a meaningful transformed specification.|Kiểm tra độ khớp có do xu thế chung và so một đặc tả biến đổi có ý nghĩa.",
      ],
      [
        "Adjacent residuals from the fitted series move together.|Phần dư ở các kỳ liền nhau trong chuỗi có xu hướng tăng giảm cùng nhau.",
        "Investigate serial dependence and reassess standard errors.|Kiểm tra sự phụ thuộc theo thời gian và xem lại sai số chuẩn.",
      ],
      [
        "Later revisions were used for features from earlier forecast dates.|Bản điều chỉnh về sau được dùng cho biến đầu vào của các dự báo trước đó.",
        "Recreate the vintage of information available when each forecast was made.|Khôi phục bộ số liệu đã có vào lúc lập từng dự báo.",
      ],
      [
        "There are two incompatible observations with the same calendar key.|Hai giá trị không khớp cùng mang một khóa thời gian.",
        "Resolve the duplicate records before calculating period changes.|Xử lý khóa trùng trước khi tính thay đổi theo kỳ.",
      ],
      [
        "Opening and closing values were both summed when reporting annual inventory.|Tồn kho đầu và cuối kỳ đều được cộng để báo số tồn trong năm.",
        "Report the stock at the specified date and sum only properly defined flows.|Báo số tồn tại ngày chỉ định và chỉ cộng các lượng phát sinh đã định nghĩa đúng.",
      ],
    ]),
  },
} satisfies Record<string, ExamSection>;
