import { baLesson, reading, t } from "./model";

export const feasibilityForecasts = [
  baLesson({
    key: "create-weekly-demand-series-before-forecasting",
    title: t(
      "Build a demand series with comparable periods",
      "Lập chuỗi khối lượng hồ sơ theo các kỳ có thể so sánh",
    ),
    minutes: 25,
    concept: t(
      "A time series orders measurements at defined time intervals. A trend is a persistent direction; seasonality is a pattern repeating at a known calendar frequency; an isolated spike need not be either. Snapshot counts and totals counted over a week cannot be put in the same series without relabeling.",
      "Chuỗi thời gian xếp số đo theo các kỳ đã định. Xu hướng là chiều thay đổi kéo dài; tính mùa vụ là biến động lặp theo chu kỳ lịch xác định. Một lần tăng vọt chưa chắc thuộc loại nào. Số tồn tại một thời điểm và tổng hồ sơ nhận trong tuần không phải cùng một đại lượng.",
    ),
    method: t(
      "Keep a calendar row for every expected week and define the measured quantity and time zone. Use zero only when a verified complete period had no arrivals. Mark missing extracts explicitly. Tag holidays and partial weeks. If staffing decisions depend on open-day loads, store the number of open days separately.",
      "Giữ một dòng cho mỗi tuần theo lịch, ghi rõ đang đo gì và múi giờ nào. Chỉ ghi 0 khi đã kiểm đủ dữ liệu trong kỳ và thật sự không có hồ sơ mới. Đánh dấu riêng tuần không có tệp. Ghi chú nghỉ lễ, tuần thiếu ngày. Nếu cần bố trí người theo ngày mở cửa, lưu số ngày mở riêng.",
    ),
    worked: t(
      "| Week | New claims | Open days | Note |\n| --- | ---: | ---: | --- |\n| 1 | 32 | 4 | Holiday |\n| 2 | 40 | 5 | Full |\n| 3 | Missing | 5 | Export unavailable |\n| 4 | 39 | 5 | Full |\n\nWeeks 1 and 2 both have 8 arrivals per open day. No observed weekly rise from 32 to 40 can be attributed to greater intensity without checking composition. Week 3 is unknown, not zero. A chart should show the gap and not silently join 40 to 39 as though all weeks had data.",
      "| Tuần | Hồ sơ mới | Ngày mở cửa | Ghi chú |\n| --- | ---: | ---: | --- |\n| 1 | 32 | 4 | Nghỉ lễ |\n| 2 | 40 | 5 | Đủ tuần |\n| 3 | Thiếu | 5 | Không có tệp xuất |\n| 4 | 39 | 5 | Đủ tuần |\n\nTuần 1 và 2 đều có 8 hồ sơ trên một ngày mở cửa. Tăng từ 32 lên 40 chưa cho thấy ngày nào cũng đông hơn. Tuần 3 chưa biết, không phải bằng 0. Trên biểu đồ, để trống chỗ thiếu; đừng nối 40 thẳng sang 39 như thể tuần nào cũng có số.",
    ),
    variation: t(
      "An annual peak can repeat even as typical weeks are flat. Preserve date labels and compare with the same period last year rather than calling all pre-peak increases a new trend.",
      "Một đợt cao điểm có thể lặp hàng năm dù tuần thường không tăng. Giữ nhãn ngày và đối chiếu cùng kỳ năm trước, đừng gọi mọi lần tăng trước cao điểm là xu hướng mới.",
    ),
    practice: [
      t(
        "The service logged 48 new cases in six open days and 32 in four. The next week's export failed. Report the two comparable rates and say how to show the last week.",
        "Một đợt nhận 48 hồ sơ trong sáu ngày mở; đợt sau nhận 32 trong bốn ngày. Tệp tuần kế bị lỗi. Báo hai tỷ lệ có thể so và cách hiện tuần cuối.",
      ),
      t(
        "Both periods have 8 arrivals per open day. Mark the unavailable week as missing and request the replacement extract; do not record zero.",
        "Cả hai đợt đều 8 hồ sơ một ngày mở. Đánh dấu tuần cuối thiếu và xin tệp thay, không ghi 0.",
      ),
    ],
    check: [
      t(
        "The period's record failed to export. Which spreadsheet value is defensible?",
        "Dữ liệu cả kỳ không xuất được. Nên ghi gì vào bảng?",
      ),
      t(
        "Missing, with the export failure noted.",
        "Thiếu dữ liệu, ghi rõ lỗi xuất tệp.",
      ),
      t("Zero because no record is visible.", "0 vì chưa thấy bản ghi."),
      t(
        "Exactly the average of adjacent weeks and mark it observed.",
        "Lấy trung bình hai tuần bên cạnh và ghi là số quan sát.",
      ),
    ],
  }),
  baLesson({
    key: "forecast-a-recurring-peak-and-check-errors",
    title: t(
      "Compare baseline forecasts on periods they did not see",
      "So các cách dự báo đơn giản trên những kỳ chưa dùng để lập dự báo",
    ),
    minutes: 31,
    concept: t(
      "A last-value forecast uses the most recent amount. A seasonal baseline uses the last observed value from the same phase of a recurring cycle. To check either method, generate predictions using only information available at each forecast date. Mean absolute error (MAE) averages the size of the errors in original units; it does not show whether a method consistently overpredicts.",
      "Dự báo theo kỳ gần nhất lấy số mới nhất đã có. Dự báo theo mùa lấy số quan sát gần nhất của đúng vị trí trong chu kỳ. Để kiểm, mỗi lần dự báo chỉ dùng thông tin đã có lúc đó. Sai số tuyệt đối trung bình (MAE) là độ lệch bình quân tính bằng đơn vị ban đầu; riêng chỉ số này không cho biết thường đoán cao hay thấp.",
    ),
    method: t(
      "Decide whether a recurring peak is plausible from the service calendar. Set a forecast horizon and comparison dates. Write actual minus predicted, take the absolute value, then average those errors on the same dates. Separately check the sign on peak periods before choosing a staffing rule.",
      "Xem lịch hoạt động có lý do để cao điểm lặp lại không. Chọn trước dự báo xa bao lâu và kiểm vào kỳ nào. Lấy thực tế trừ dự báo, lấy trị tuyệt đối rồi bình quân trên cùng các kỳ cho hai cách. Xem riêng dấu sai số ở kỳ cao điểm trước khi bố trí nhân lực.",
    ),
    reading: reading(
      "Hyndman and Athanasopoulos, Forecasting: Principles and Practice, §5.2",
      "https://otexts.com/fpp3/toolbox.html#some-simple-forecasting-methods",
      t(
        "Read the last-value and seasonal baseline definitions. The spreadsheet task does not require running the book's R code.",
        "Đọc hai cách lấy kỳ gần nhất và lấy cùng kỳ. Bài bảng tính không cần chạy mã R trong sách.",
      ),
    ),
    worked: t(
      "The service has one ordinary week followed by a cutoff week in a repeating two-week cycle. Observations in order are 28, 55, 30, 59, 31, 64. Check only weeks 5 and 6. Rolling last-value forecasts are 59 then 31; absolute errors are 28 and 33, MAE 30.5 claims. The same-phase forecasts use weeks 3 and 4: 30 and 59; errors are 1 and 5, MAE 3. This short check supports trying the seasonal baseline. It still underestimates the cutoff week by five claims.",
      "Dịch vụ có một tuần thường rồi một tuần chốt theo chu kỳ. Số quan sát lần lượt là 28, 55, 30, 59, 31, 64. Chỉ kiểm tuần 5 và 6. Dùng kỳ ngay trước cho kết quả 59 rồi 31; sai số tuyệt đối 28 và 33, MAE 30,5 hồ sơ. Dùng cùng vị trí chu kỳ, lấy tuần 3 và 4: dự báo 30 và 59, sai số 1 và 5, MAE 3. Phép kiểm ngắn ủng hộ thử cách theo mùa; dù vậy vẫn đoán thiếu năm hồ sơ vào tuần chốt.",
    ),
    variation: t(
      "If a deadline moved and a cutoff week became an ordinary week, comparing by row position no longer matches the operating calendar. Label the phases and check whether the same-phase rule still has usable historical observations.",
      "Nếu đổi hạn làm tuần chốt trở thành tuần thường, so theo số dòng không còn đúng lịch nghiệp vụ. Gắn nhãn tuần thường, tuần chốt rồi xem cách dùng cùng kỳ còn số liệu lịch sử phù hợp không.",
    ),
    practice: [
      t(
        "Observed claims alternate 22, 47, 24, 54, 25, 57. Compare rolling last-value and same-phase forecasts for periods 5 and 6 using MAE.",
        "Số hồ sơ xen kẽ 22, 47, 24, 54, 25, 57. Tính MAE cho kỳ 5 và 6 theo cách lấy kỳ trước và cách lấy cùng vị trí chu kỳ.",
      ),
      t(
        "Last-value predicts 54 and 25: absolute errors 29 and 32, MAE 30.5. Same-phase predicts 24 and 54: absolute errors 1 and 3, MAE 2. Plan for a positive peak error rather than staffing exactly to the point forecast.",
        "Lấy kỳ trước dự báo 54 và 25: sai số 29 và 32, MAE 30,5. Lấy cùng vị trí dự báo 24 và 54: sai số 1 và 3, MAE 2. Khi bố trí người, dự phòng lượng cao điểm lớn hơn mức dự báo.",
      ),
    ],
    check: [
      t(
        "Which observed amount is allowed when forecasting a future cutoff week?",
        "Khi dự báo một tuần chốt tương lai, được dùng số quan sát nào?",
      ),
      t(
        "The most recent already observed cutoff-week total.",
        "Tổng tuần chốt gần nhất đã quan sát được.",
      ),
      t(
        "The future cutoff week's actual total.",
        "Tổng thực tế của chính tuần chốt tương lai.",
      ),
      t(
        "Only values that happen to match the eventual outcome exactly.",
        "Chỉ những giá trị ngẫu nhiên khớp hẳn kết quả sau này.",
      ),
    ],
  }),
];
