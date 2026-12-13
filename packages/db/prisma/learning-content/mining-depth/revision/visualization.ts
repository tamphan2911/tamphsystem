import { t, topic, type Section } from "./types";

export const visualization: Section = {
  key: "visualization",
  question: t(
    "Choose the comparison before drawing the chart",
    "Xác định điều cần so sánh trước khi vẽ biểu đồ",
  ),
  opening: t(
    "A visualization makes a comparison visible by placing values on an axis, varying a length, or mapping values to another visual channel. A chart can make a pattern easier to inspect, but it cannot make incomparable records comparable. Before choosing the design, state the observation unit, time window, and quantity represented. Then choose a geometry that makes the intended comparison direct and include the information a reader needs to check it.",
    "Trực quan hóa giúp người đọc nhìn thấy một phép so sánh bằng vị trí trên trục, độ dài hoặc dấu hiệu thị giác khác. Biểu đồ có thể làm một mẫu dễ nhận ra hơn, nhưng không biến hai tập dữ liệu không tương thích thành hai tập có thể so sánh. Trước khi chọn cách vẽ, hãy nêu đơn vị quan sát, khoảng thời gian và đại lượng cần biểu diễn. Sau đó chọn dạng hình giúp người đọc so trực tiếp, đồng thời cung cấp thông tin để họ tự kiểm tra.",
  ),
  sequence: t(
    "Start with the chart-selection reading. Then examine distributions with histograms, paired numerical observations with scatterplots, and changes in date order with line charts. The last theory session brings these ideas together: a graph must use a defensible encoding and a consistent denominator. The same observation can answer different questions in two views, but only if both views are labelled clearly.",
    "Bắt đầu bằng bài chọn dạng biểu đồ. Sau đó dùng histogram để đọc phân bố, đồ thị phân tán để xem hai biến số đo trên cùng đối tượng, và đường theo thời gian để xem thay đổi theo ngày. Bài lý thuyết cuối kết nối các ý này: cách mã hóa phải phù hợp và mẫu số phải nhất quán. Cùng một quan sát có thể trả lời hai câu hỏi ở hai biểu đồ, miễn là cả hai đều ghi rõ đang biểu diễn gì.",
  ),
  workshop: t(
    "Use the observed bike data to compare distributions under the same bins and to separate the overall association from the pattern beside individual weather groups. In the return-rate workbook, switch to an explicitly simulated set of channel totals to see why workload counts and risk rates can rank the same channels differently.",
    "Dùng số lượt thuê xe thực tế để so phân bố với cùng cách chia khoảng và phân biệt xu hướng chung với mẫu hình trong từng nhóm thời tiết. Trong bảng tính trả hàng, dùng dữ liệu mô phỏng theo kênh để hiểu vì sao số ca cần xử lý và tỷ lệ rủi ro có thể xếp hạng các kênh khác nhau.",
  ),
  review: t(
    "Choose a plot from the question and observation unit, explain the units on each axis, and state how gaps, baselines, grouping and unequal bins affect a conclusion.",
    "Chọn biểu đồ dựa vào câu hỏi và đơn vị quan sát, giải thích đơn vị trên mỗi trục, rồi nêu tác động của khoảng trống, mốc trục, cách chia nhóm và khoảng không cùng độ rộng.",
  ),
  topics: [
    topic(
      "distribution",
      t(
        "The area of a histogram bar has a meaning",
        "Diện tích cột trong histogram có ý nghĩa riêng",
      ),
      t(
        "A histogram groups a numerical variable into intervals along a continuous scale. A bar covers a range, not a nominal category. Its boundaries determine which bin owns a value at an edge, so declare a convention such as including the lower but excluding the upper endpoint. With equal widths, count heights allow a direct comparison within the sample. When widths differ, use density so bar area tracks count or share, depending on the chosen normalization. The density itself is a quantity per unit of the horizontal axis: the share comes from multiplying by width, not from reading height alone.",
        "Histogram gom các giá trị của một biến số vào những khoảng liên tiếp trên cùng thang đo. Mỗi cột phủ một khoảng giá trị, không đại diện cho một nhóm định danh. Cần nêu quy ước ở điểm biên, chẳng hạn lấy đầu dưới và không lấy đầu trên. Nếu các khoảng rộng bằng nhau, có thể so số đếm bằng chiều cao. Nếu độ rộng khác nhau, dùng mật độ để diện tích cột biểu thị số đếm hoặc tỷ trọng, tùy cách chuẩn hóa. Mật độ có đơn vị «trên một đơn vị của trục ngang»; muốn ra tỷ trọng phải nhân chiều cao với độ rộng.",
      ),
      t(
        "When comparing years or groups, keep edges and axes fixed. If sample sizes differ, separate proportions or density from workload counts. Examine whether a conclusion survives another reasonable bin width.",
        "Khi so hai năm hay hai nhóm, giữ nguyên ranh giới các khoảng và thang trục. Nếu cỡ mẫu khác nhau, tách tỷ trọng hoặc mật độ khỏi số lượt cần xử lý. Thử thêm một độ rộng hợp lý để xem kết luận còn giữ được không.",
      ),
      t(
        "A narrower bin can be taller despite containing fewer observations. Wide bins can conceal the very tail that matters to staffing; a threshold count helps verify that tail directly.",
        "Khoảng hẹp có thể cao hơn dù có ít quan sát hơn. Khoảng quá rộng có thể che mất phần đuôi quan trọng đối với bố trí nhân sự; kiểm tra trực tiếp bằng cách đếm số quan sát vượt ngưỡng.",
      ),
    ),
    topic(
      "scatter",
      t(
        "Read paired observations before summarizing association",
        "Đọc từng cặp quan sát trước khi tóm tắt mối liên hệ",
      ),
      t(
        "A scatterplot places two measurements from the same observation on perpendicular axes. Read the direction, shape, spread and dense regions before calculating a coefficient. A point distant on the horizontal axis can strongly affect a fitted line, and overlapping points can hide how many records sit in one location. Pearson correlation summarizes linear association, not curved dependence or causal effect. A pooled relationship also blends variation within groups with differences between their centers; those two sources of association need not agree.",
        "Đồ thị phân tán đặt hai số đo của cùng một quan sát lên hai trục. Hãy xem chiều hướng, dạng quan hệ, độ phân tán và vùng tập trung trước khi tính hệ số. Điểm nằm xa theo chiều ngang có thể kéo mạnh đường hồi quy; nhiều điểm chồng nhau có thể che mất số quan sát thật ở một vị trí. Tương quan Pearson tóm tắt liên hệ tuyến tính chứ không đo mọi quan hệ cong và không chứng minh nhân quả. Khi gộp nhóm, đồ thị kết hợp dao động trong từng nhóm với chênh lệch giữa các nhóm; hai phần này có thể cho kết luận khác nhau.",
      ),
      t(
        "Use the same axis ranges and show group sizes when comparing subplots. Start by describing what each group actually contains instead of treating a small subgroup as equally well measured.",
        "Giữ cùng miền giá trị trên các trục và ghi cỡ mẫu khi so các đồ thị con. Trước khi nhận xét, xem mỗi nhóm có bao nhiêu quan sát và phủ khoảng giá trị nào; không coi nhóm nhỏ có mức bằng chứng như nhóm lớn.",
      ),
      t(
        "A pooled trend is a reason to ask about season, group mix or calendar effects, not evidence that changing an input will change the outcome.",
        "Xu hướng trên dữ liệu gộp là lý do để tìm hiểu mùa vụ, cơ cấu nhóm hoặc lịch hoạt động; nó không chứng minh thay đổi đầu vào sẽ làm kết quả thay đổi.",
      ),
    ),
    topic(
      "time-plots",
      t(
        "Decide which changes a dated chart can support",
        "Xác định biểu đồ theo ngày cho phép kết luận thay đổi gì",
      ),
      t(
        "A time plot represents the order and spacing of observations. Adjacent rows are not necessarily adjacent dates. Align the data to a calendar before plotting; leave missing periods visible and label measured zero separately. Levels, differences and rates answer different questions: a quantity can keep rising while its growth rate falls. When a daily rate has a changing denominator, its variation can reflect both the numerator and the amount of exposure. The overall rate is the total numerator divided by the total eligible denominator; it is not necessarily the average of daily rates.",
        "Biểu đồ thời gian thể hiện cả thứ tự lẫn khoảng cách giữa các quan sát. Hai dòng liền nhau chưa chắc là hai ngày liên tiếp. Đưa dữ liệu về một lịch chung rồi mới vẽ, giữ khoảng trống ở kỳ không có số liệu và ghi rõ nơi đo được số 0. Mức, chênh lệch và tốc độ tăng trả lời các câu hỏi khác nhau: đại lượng có thể vẫn tăng trong khi tốc độ tăng giảm. Khi mẫu số của tỷ lệ theo ngày thay đổi, tỷ lệ biến động có thể do số ca hoặc do số lượt phát sinh cơ hội. Tỷ lệ chung phải lấy tổng tử số chia tổng mẫu số đủ điều kiện, không nhất thiết bằng trung bình các tỷ lệ ngày.",
      ),
      t(
        "Inspect a sudden movement in the raw records, the denominator, and the collection log before explaining it. Use a second aligned panel when counts and rates tell different parts of the story.",
        "Khi thấy biến động đột ngột, kiểm tra bản ghi gốc, mẫu số và nhật ký thu thập trước khi giải thích. Dùng hai biểu đồ cùng trục ngày nếu số đếm và tỷ lệ cung cấp hai phần thông tin khác nhau.",
      ),
      t(
        "A line that crosses an unobserved period shows an assumption about the path, not evidence of what happened. Explicitly label any interpolation.",
        "Đường nối qua kỳ không quan sát thể hiện một giả định về diễn biến, không phải bằng chứng. Nếu nội suy, phải ghi rõ.",
      ),
    ),
    topic(
      "encoding",
      t(
        "Make the visual comparison agree with the measured difference",
        "Để hình ảnh phản ánh đúng mức chênh lệch đo được",
      ),
      t(
        "When the length of a bar represents a level, its starting point is part of the measurement. Truncating the baseline can exaggerate a small difference. A dot plot communicates position instead of bar length and can show fine differences on a clearly labelled local range. Color is better for separating a small number of groups than for implying an unlabelled numerical scale. The underlying statistic also matters: total volume is shaped by both group size and typical values, while a mean does not tell the reader how many observations it represents.",
        "Nếu độ dài cột biểu diễn mức, điểm bắt đầu của cột cũng là một phần của phép đo. Cắt mốc trục có thể phóng đại chênh lệch nhỏ. Biểu đồ chấm dùng vị trí thay cho độ dài, nên có thể làm rõ chênh lệch nhỏ trên một đoạn trục được ghi nhãn đầy đủ. Màu phù hợp để phân biệt vài nhóm, không nên ngầm dùng làm thang số mà không chú giải. Đại lượng thống kê cũng quan trọng: tổng khối lượng phụ thuộc cả cỡ nhóm và mức điển hình, còn trung bình không cho biết có bao nhiêu quan sát đứng sau.",
      ),
      t(
        "Choose the encoding from the claim you need to defend. Attach the unit, denominator, date window and number of eligible records to the same view or caption.",
        "Chọn cách biểu diễn theo kết luận cần bảo vệ. Đặt đơn vị, mẫu số, khoảng thời gian và số bản ghi đủ điều kiện ngay trên hình hoặc trong chú thích.",
      ),
      t(
        "If reordering, rescaling or switching between count and rate changes the apparent winner, explain why. Do not silently substitute one claim for another.",
        "Nếu đổi thứ tự, đổi thang hoặc chuyển từ số đếm sang tỷ lệ làm nhóm dẫn đầu thay đổi, hãy giải thích nguyên nhân thay vì thay kết luận một cách âm thầm.",
      ),
    ),
  ],
};
