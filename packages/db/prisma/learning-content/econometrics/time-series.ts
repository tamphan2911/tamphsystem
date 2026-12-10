import { independentPractice, readingSection } from "../reading-structure";
import { check, theory } from "../textbook-path/basic-data-statistics";
import {
  lessonRows,
  p,
  textbookMap,
  type TextbookSection,
} from "../textbook-path/model";

const companion = "https://www.econometrics-with-r.org/";
const time = ["Hanck et al. §14.2", companion + "14.2-tsdasc.html"] as const;
const dynamic = [
  "Hanck et al. §14.5",
  companion + "14.5-apatadlm.html",
] as const;
const trends = ["Hanck et al. §14.7", companion + "14.7-nit.html"] as const;
const autocorrelation = [
  "Hanck et al. §15.4",
  companion + "15.4-hac-standard-errors.html",
] as const;

export const timeSeries: TextbookSection = {
  moduleId: "econometrics-time",
  introKey: "introduction",
  coreKeys: [],
  bookRange: p(
    "Wooldridge, *Introductory Econometrics*, 8e, Chs. 10–12. Open companion: Hanck et al. §§14.2, 14.5, 14.7 and 15.4.",
    "Wooldridge, *Introductory Econometrics*, ấn bản 8, chương 10–12. Tài liệu bổ trợ mở: Hanck và cộng sự, mục 14.2, 14.5, 14.7 và 15.4.",
  ),
  map: p(
    "Establish the calendar and what was known at each date. Then interpret time-indexed regressions, distinguish stable behavior from trends and breaks, and check how serial dependence affects inference. Apply these distinctions to an original synthetic dataset.",
    "Xác định lịch quan sát và thông tin có sẵn tại từng thời điểm. Sau đó đọc mô hình hồi quy theo thời gian, phân biệt quy luật ổn định với xu hướng và điểm gãy, rồi xem sự phụ thuộc theo thời gian ảnh hưởng đến suy diễn ra sao. Cuối chương áp dụng các phân biệt trên vào dữ liệu giả lập.",
  ),
  concepts: [
    theory(
      "calendar-and-lag-alignment",
      "introduction",
      p(
        "Calendar keys, lags, and first differences",
        "Mốc thời gian, độ trễ và sai phân bậc nhất",
      ),
      time,
      p(
        "Identify which period supplies a lagged observation and how differencing changes the outcome.",
        "Xác định số liệu trễ thuộc kỳ nào và sai phân thay đổi ý nghĩa của biến kết quả ra sao.",
      ),
      [
        "The index carries information",
        "Mốc thời gian mang thông tin",
        "The time index identifies when a quantity was observed. Record the clock or calendar, its frequency, what the value measures, and when that value would have been known. A daily series indexed by trading sessions differs from a daily calendar series. Weekend gaps are not missing trading sessions.",
        "Mốc thời gian xác định lúc quan sát một đại lượng. Cần ghi loại lịch, tần suất, nội dung của số liệu và thời điểm số liệu sẵn có. Chuỗi theo phiên giao dịch khác chuỗi theo ngày lịch: cuối tuần đóng cửa không phải là phiên giao dịch bị thiếu.",
      ],
      [
        "A lag is not the preceding retained row",
        "Độ trễ không đồng nghĩa với dòng liền trước",
        "The one-period lag of a monthly series at July is the June value. If June is missing, July's one-month lag is missing even if May is the preceding row. Sort by time, verify unique time keys, and align by the chosen calendar before fitting. A training row that accidentally uses a future value can overstate forecast accuracy.",
        "Độ trễ một tháng của chuỗi tháng tại tháng 7 là giá trị tháng 6. Nếu thiếu tháng 6, độ trễ một tháng của tháng 7 vẫn thiếu, kể cả khi dòng liền trước là tháng 5. Sắp xếp theo thời gian, kiểm tra mốc không trùng và ghép theo đúng lịch trước khi ước lượng. Nếu dòng huấn luyện vô tình dùng dữ liệu tương lai, độ chính xác dự báo có thể bị đánh giá quá cao.",
      ],
      [
        "A difference changes the question",
        "Lấy sai phân làm đổi câu hỏi",
        "The first difference at time t is the current level minus its one-period lag. If the series is recorded in orders, the difference is a change in number of orders, not a percentage. Comparing changes asks whether movements coincide from one period to the next; it does not estimate the same quantity as comparing levels.",
        "Sai phân bậc nhất tại kỳ t bằng mức kỳ này trừ mức kỳ trước. Nếu chuỗi đo bằng số đơn hàng, sai phân là số đơn thay đổi, không phải phần trăm. So sai phân là xem hai đại lượng có cùng biến động từ kỳ này sang kỳ khác không; câu hỏi đó khác với so các mức gốc.",
      ],
    ),
    theory(
      "time-series-regression-and-information",
      "introduction",
      p(
        "What a time-series regression compares",
        "Hồi quy chuỗi thời gian đang so sánh điều gì?",
      ),
      dynamic,
      p(
        "Distinguish a lag of the outcome from a lag of a different predictor.",
        "Phân biệt độ trễ của biến kết quả với độ trễ của một biến giải thích khác.",
      ),
      [
        "Static and lagged specifications",
        "Mô hình cùng kỳ và mô hình có độ trễ",
        "In a static regression, Y at time t is compared with inputs at t. A distributed-lag regression can include present and past values of an input; each coefficient describes a comparison conditional on the other included periods. An autoregression instead includes past values of Y. One can combine lagged Y and lagged inputs, but this changes what the coefficients condition on.",
        "Hồi quy cùng kỳ so Y ở kỳ t với đầu vào ở kỳ t. Hồi quy phân phối trễ có thể đưa cả mức hiện tại và các mức quá khứ của một đầu vào vào mô hình; mỗi hệ số mô tả một phép so sánh khi giữ cố định các kỳ còn lại đã đưa vào. Mô hình tự hồi quy dùng quá khứ của chính Y. Có thể kết hợp độ trễ của Y và của đầu vào, nhưng cần đọc lại mỗi hệ số đang giữ những đại lượng nào cố định.",
      ],
      [
        "A predictor can be useful without identifying a cause",
        "Biến dự báo hữu ích chưa chắc xác định được nguyên nhân",
        "An association with a past input does not rule out anticipation, feedback, or a common shock that affects both series. For example, staffing announced earlier may respond to demand managers already expected. Establish an information cutoff for prediction and a substantive identification argument for any causal interpretation.",
        "Liên hệ với đầu vào kỳ trước không loại trừ dự đoán trước, tác động ngược hoặc cú sốc chung ảnh hưởng đến cả hai chuỗi. Ví dụ, kế hoạch nhân sự công bố trước có thể phản ánh mức cầu mà quản lý đã dự đoán. Khi dự báo, hãy xác định mốc chốt thông tin; khi kết luận nhân quả, cần có lập luận dựa vào thiết kế và bối cảnh.",
      ],
      [
        "Respect the order in evaluation",
        "Giữ thứ tự khi đánh giá dự báo",
        "Fit on data available before the evaluation period, and compare forecasts with a simple benchmark using the same forecast horizon. A randomly shuffled split can let training use conditions from after the period being predicted. Check for revisions and publication delays even if model inputs are labeled as past periods.",
        "Ước lượng trên dữ liệu có sẵn trước giai đoạn đánh giá, rồi so dự báo với một mốc đơn giản ở cùng chân trời dự báo. Chia mẫu bằng cách xáo trộn có thể đưa điều kiện xảy ra sau kỳ dự báo vào dữ liệu huấn luyện. Hãy kiểm tra độ trễ công bố và các lần chỉnh sửa số liệu, kể cả khi đầu vào mang nhãn của kỳ trước.",
      ],
    ),
    theory(
      "stationarity-trends-and-breaks",
      "introduction",
      p("Stationarity, trends, and breaks", "Tính dừng, xu hướng và điểm gãy"),
      trends,
      p(
        "Compare a deterministic trend with a stochastic trend and identify what differencing removes.",
        "So sánh xu hướng tất định và xu hướng ngẫu nhiên, rồi xác định điều gì mất đi khi lấy sai phân.",
      ),
      [
        "A stable distributional pattern",
        "Quy luật ổn định theo thời gian",
        "Weak stationarity requires a finite mean and variance that are constant over time and a covariance between observations that depends on their time separation, not their calendar date. A stationary series may still be serially correlated. A series trending upward or changing variance need not meet these conditions.",
        "Tính dừng yếu đòi hỏi trung bình và phương sai hữu hạn, không đổi theo thời gian; hiệp phương sai giữa hai quan sát chỉ phụ thuộc vào khoảng cách giữa hai kỳ, không phụ thuộc hai mốc cụ thể. Chuỗi dừng vẫn có thể có tự tương quan. Chuỗi tăng theo xu hướng hoặc đổi phương sai có thể không thỏa các điều kiện này.",
      ],
      [
        "Distinguish superficially similar trends",
        "Phân biệt các xu hướng nhìn bề ngoài giống nhau",
        "A deterministic trend follows a fixed time path plus disturbances. A random walk instead accumulates new shocks, so the current level carries forward past shocks and its variance can grow with time. Removing a fitted time trend and taking first differences are different operations; what is appropriate depends on the data and purpose.",
        "Xu hướng tất định là một đường đi cố định theo thời gian cộng với sai số. Bước ngẫu nhiên lại tích lũy cú sốc mới, nên mức hiện tại mang theo các cú sốc cũ và phương sai có thể tăng theo thời gian. Loại đường xu hướng đã ước lượng khác với lấy sai phân bậc nhất. Cách phù hợp tùy dữ liệu và mục tiêu.",
      ],
      [
        "Do not assume every sample period is comparable",
        "Không mặc định mọi giai đoạn đều có thể so sánh",
        "A break can change a level, a slope, the variance, or the way a predictor relates to the outcome. Compare dates with changes in policy or measurement. A short sample and an attractive plot alone are not enough to determine whether a trend is deterministic, stochastic, or a sequence of regime changes.",
        "Điểm gãy có thể làm đổi mức, hệ số góc, phương sai hoặc cách đầu vào liên hệ với kết quả. Đối chiếu các mốc với thay đổi chính sách hoặc cách đo. Mẫu ngắn và đồ thị nhìn có vẻ rõ chưa đủ để xác định xu hướng là tất định, ngẫu nhiên hay do nhiều lần đổi chế độ.",
      ],
    ),
    theory(
      "spurious-regression-and-differences",
      "introduction",
      p(
        "Why high fit can be spurious in levels",
        "Vì sao độ khớp cao trong hồi quy theo mức có thể là giả?",
      ),
      trends,
      p(
        "Notice why a high fit between unrelated level series is not by itself evidence of an economic relationship.",
        "Chú ý vì sao độ khớp cao giữa các mức của hai chuỗi chưa chứng minh có mối liên hệ kinh tế.",
      ),
      [
        "Common movement can come from time itself",
        "Hai chuỗi có thể cùng biến động chỉ vì thời gian",
        "Unrelated trending series can produce high sample R-squared in a regression of one level on the other. Independent unit-root processes are another source of spurious regression, where usual reference results can fail. A time plot and economic reasoning can reveal a shared drift or a common break that a fitted slope conceals.",
        "Hai chuỗi không có cơ chế liên hệ vẫn có thể cho R bình phương cao khi hồi quy mức của chuỗi này theo mức chuỗi kia nếu cả hai cùng có xu hướng. Các chuỗi độc lập có nghiệm đơn vị cũng có thể tạo hồi quy giả, khi các kết quả tham chiếu thông thường không còn đúng. Đồ thị theo thời gian và lập luận kinh tế giúp nhìn ra xu hướng chung hay điểm gãy mà hệ số hồi quy dễ che khuất.",
      ],
      [
        "Comparing levels and changes is a diagnostic comparison",
        "So mô hình mức và sai phân để hiểu độ nhạy",
        "A change specification can remove a constant level trend or turn a simple random walk into its increments. But that changes both the units of interpretation over time and, when one differences the outcome, the target being predicted. Do not rank levels and changes by R-squared as if they predicted the same Y.",
        "Mô hình sai phân có thể loại xu hướng tuyến tính có mức tăng cố định hoặc biến bước ngẫu nhiên đơn giản thành chuỗi các mức tăng. Tuy nhiên, cách đọc kết quả theo thời gian thay đổi; khi lấy sai phân Y, mục tiêu dự báo cũng đổi. Không xếp hạng mô hình mức và mô hình sai phân theo R bình phương như thể chúng dự báo cùng một Y.",
      ],
      [
        "A lower association is not proof by itself",
        "Liên hệ yếu đi chưa chứng minh được nguyên nhân",
        "If comovement weakens after differencing, investigate whether shared trends, omitted factors, or the change in target explain it. Some nonstationary series can have a stable long-run relation; that requires additional theory and evidence. For this course, state whether the comparison concerns levels, changes, or time-adjusted levels.",
        "Nếu hai chuỗi ít biến động cùng nhau hơn sau khi lấy sai phân, hãy xem lý do là xu hướng chung, yếu tố bị bỏ sót hay vì đã đổi đối tượng so sánh. Một số chuỗi không dừng vẫn có thể có quan hệ dài hạn ổn định, nhưng cần thêm lý thuyết và bằng chứng. Trong khóa này, hãy nêu rõ đang so mức, sai phân hay mức đã điều chỉnh theo thời gian.",
      ],
    ),
    theory(
      "serial-correlation-and-hac",
      "introduction",
      p(
        "Serial correlation and time-series standard errors",
        "Tự tương quan và sai số chuẩn trong chuỗi thời gian",
      ),
      autocorrelation,
      p(
        "Find why uncertainty must account for cross-period contributions, rather than only each row's squared residual.",
        "Tìm lý do phải tính phần đóng góp giữa các kỳ, không chỉ bình phương phần dư của từng dòng.",
      ),
      [
        "Use the right pairs",
        "Ghép đúng các cặp theo thời gian",
        "Lag-one serial correlation concerns values separated by one period. An adjacent-row residual correlation calculated after dropping missing months can mix one-month and multi-month gaps. A diagnostic based on genuinely adjacent pairs avoids that mix, but a weak sample correlation or an inconclusive plot does not establish independent errors.",
        "Tự tương quan bậc một nói đến các giá trị cách nhau đúng một kỳ. Nếu đã bỏ tháng thiếu rồi lấy tương quan giữa các dòng liền nhau, có thể trộn cặp cách một tháng với cặp cách nhiều tháng. Chỉ dùng cặp đúng khoảng cách giúp tránh nhầm lẫn, nhưng tương quan mẫu yếu hoặc đồ thị chưa rõ không chứng minh sai số độc lập.",
      ],
      [
        "Serial dependence changes uncertainty",
        "Phụ thuộc theo thời gian làm đổi độ bất định",
        "Positive dependence can make many observations carry overlapping information. The usual independent-observation covariance estimates, including HC1 alone, do not account for cross-period dependence. A suitable heteroskedasticity-and-autocorrelation-consistent (HAC) covariance estimate uses lagged contributions with a stated lag rule or bandwidth.",
        "Phụ thuộc dương có thể làm nhiều quan sát mang thông tin trùng lặp. Các cách ước lượng hiệp phương sai giả định quan sát độc lập, kể cả chỉ dùng HC1, không tính đến phụ thuộc giữa các kỳ. Cách ước lượng vững trước phương sai thay đổi và tự tương quan, gọi tắt là HAC, dùng cả phần đóng góp theo độ trễ và cần nêu quy tắc chọn độ trễ hoặc băng thông.",
      ],
      [
        "A covariance correction is not a new model",
        "Đổi cách tính hiệp phương sai không phải đổi mô hình",
        "HAC applied to a fixed OLS fit changes standard errors rather than the fitted coefficients. It does not fix omitted dynamics or endogeneity, and usual large-sample justifications still require suitable conditions. Inspect the time series and the purpose of the regression before choosing a correction or changing the model.",
        "Dùng HAC với cùng kết quả OLS làm đổi sai số chuẩn chứ không đổi hệ số đã ước lượng. HAC không sửa động thái bị bỏ sót hay tính nội sinh; các lập luận mẫu lớn thông thường vẫn có điều kiện. Hãy xem chuỗi thời gian và mục đích hồi quy trước khi chọn cách tính độ bất định hoặc thay mô hình.",
      ],
    ),
  ],
  review: [
    check(
      "The April row is missing. Which value is used as the one-month lag in May?",
      "Thiếu dòng tháng 4. Dùng giá trị nào làm độ trễ một tháng của tháng 5?",
      "The lag is missing. March is two months earlier and cannot substitute for April.",
      "Độ trễ bị thiếu. Tháng 3 cách hai tháng, không thể thay tháng 4.",
    ),
    check(
      "Why could a lagged predictor correlate with future demand without having a causal effect?",
      "Vì sao đầu vào trễ có thể liên hệ với cầu tương lai mà không tạo tác động nhân quả?",
      "It can respond to earlier information about demand or share a common underlying cause. Timing alone does not eliminate those alternatives.",
      "Nó có thể phản ứng với thông tin có trước về cầu hoặc chịu cùng một nguyên nhân nền. Chỉ xét thứ tự thời gian chưa loại trừ các khả năng đó.",
    ),
    check(
      "Can a weakly stationary series exhibit serial correlation?",
      "Chuỗi dừng yếu có thể có tự tương quan không?",
      "Yes. Its covariance can depend on the lag; stationarity does not require the covariance at every nonzero lag to be zero.",
      "Có. Hiệp phương sai có thể phụ thuộc vào độ trễ; tính dừng không yêu cầu hiệp phương sai ở mọi độ trễ khác 0 đều bằng 0.",
    ),
    check(
      "Why can a regression of two trending levels fit well even when neither series generates the other?",
      "Vì sao hồi quy hai chuỗi mức cùng xu hướng có thể khớp tốt dù không chuỗi nào tạo ra chuỗi kia?",
      "The shared time pattern gives the fit similar movement to explain. Inspect the trends and other sources of common movement; high fit alone is not causal evidence.",
      "Xu hướng chung theo thời gian tạo biến động giống nhau cho đường ước lượng. Cần xem xu hướng và các nguyên nhân biến động chung khác; chỉ độ khớp cao không phải bằng chứng nhân quả.",
    ),
    check(
      "Does switching the covariance estimate from independent-observation HC1 to HAC re-estimate a fixed OLS slope?",
      "Đổi từ hiệp phương sai HC1 cho quan sát độc lập sang HAC có ước lượng lại hệ số góc OLS đang giữ nguyên không?",
      "No. HAC changes the uncertainty calculation for the existing estimate. An omitted dynamic relationship would require a model change.",
      "Không. HAC đổi cách tính độ bất định của hệ số đã có. Nếu bỏ sót quan hệ động, cần thay đổi mô hình.",
    ),
  ],
  reviewLinks: [
    [
      "Hanck et al. §14.9: time-series chapter recap",
      companion + "14.9-can-you-beat-the-market-part-ii.html",
    ],
  ],
  practiceSource: p(
    "The original checks above are the self-contained chapter exercise set. Read the companion recap after working through the lag, stationarity, and validation questions; assigned problems from Wooldridge Chs. 10–12 are optional.",
    "Các câu hỏi ở trên tạo thành bộ luyện tập có thể tự làm. Đọc phần tóm tắt của giáo trình bổ trợ sau khi làm các câu về độ trễ, tính dừng và đánh giá dự báo. Bài tập trong chương 10–12 của Wooldridge là phần làm thêm.",
  ),
};

export function timeSeriesRows() {
  const { texts, review } = lessonRows(timeSeries);
  const lab = (lang: 0 | 1) =>
    [
      readingSection(
        p(
          "Align the calendar before fitting",
          "Ghép đúng lịch trước khi ước lượng",
        ),
        lang
          ? "Mở [mã R có chú thích tiếng Việt](/course-materials/practice/econometrics/monthly-lags-vi.r) trong RStudio rồi chạy cả tệp, không cần cài gói. Bảng có 24 tháng, từ 1/2024 đến 12/2025. Số chuyến vận chuyển và số đơn hàng được tạo riêng nhưng cùng có xu hướng tăng theo thời gian. Đọc cột tháng trước, sai phân và các tháng dùng được của hai mô hình. Mô hình theo mức dùng số đơn và số chuyến; mô hình sai phân dùng thay đổi theo tháng của chúng."
          : "Open [the annotated R script](/course-materials/practice/econometrics/monthly-lags.r) in RStudio and run the whole file. No packages are needed. The table covers January 2024 to December 2025. Delivery loads and orders are generated separately but both trend up with time. Read the previous-month key, differences, and usable months for both fits. The levels model uses orders and loads; the changes model uses their month-to-month differences.",
        lang,
      ),
      independentPractice(
        [
          p(
            "Record the number of fitted months and genuinely adjacent residual pairs. Then remove June 2024 from a copy and rerun. Explain the July and August lags, the new pair count, and why contrasting the two fits does not rank predictive quality.",
            "Ghi số tháng dùng để ước lượng và số cặp phần dư thật sự cách nhau một tháng. Sau đó bỏ tháng 6/2024 khỏi một bản sao rồi chạy lại. Giải thích độ trễ của tháng 7 và tháng 8, số cặp mới và vì sao so hai kết quả không xếp hạng được khả năng dự báo.",
          ),
          p(
            "With no gaps, 23 months enter both fits and there are 22 adjacent residual pairs. Run `months <- make_months(); gap <- months[months$month != as.Date('2024-06-01'), ]; compare_series(gap)`. July then has no one-month lag; August still uses July (orders change by 4). This leaves 21 fitted months and 19 adjacent pairs because the used dates have two separate runs. High fit for levels and weak fit for changes illustrate the two trends, not a ranking of predictions for the same outcome. The residual correlation is descriptive, not a formal serial-correlation test.",
            "Khi không thiếu tháng, cả hai mô hình dùng 23 tháng và có 22 cặp phần dư cách một tháng. Chạy `months <- make_months(); gap <- months[months$month != as.Date('2024-06-01'), ]; compare_series(gap)`. Tháng 7 không còn độ trễ một tháng; tháng 8 vẫn lấy tháng 7 làm kỳ trước (số đơn tăng 4). Còn 21 tháng dùng được và 19 cặp liền tháng vì các tháng dùng được tách thành hai đoạn. Độ khớp cao ở mô hình mức và thấp ở mô hình sai phân minh họa hai xu hướng, không xếp hạng dự báo cùng một kết quả. Tương quan phần dư ở đây chỉ để mô tả, không phải kiểm định tự tương quan.",
          ),
        ],
        lang,
      ),
    ].join("\n\n");
  return {
    introduction: {
      key: timeSeries.introKey,
      type: "LESSON_INTRODUCTION" as const,
      title: "Time-series regression: concepts and sequence",
      titleVi: "Hồi quy chuỗi thời gian: nội dung và trình tự học",
      content: textbookMap(timeSeries, 0),
      contentVi: textbookMap(timeSeries, 1),
      estimatedMinutes: 5,
    },
    readings: texts.map(({ after: _, ...row }) => ({
      ...row,
      type: "LESSON_TEXT" as const,
    })),
    lab: {
      key: "monthly-lags-r-lab",
      type: "LESSON_WORKSHOP" as const,
      title: "R lab: Compare months without crossing gaps",
      titleVi:
        "Thực hành R: so sánh các tháng mà không ghép nhầm qua khoảng trống",
      content: lab(0),
      contentVi: lab(1),
      estimatedMinutes: 24,
    },
    practice: { ...review, type: "LESSON_EXPLORATION" as const },
  };
}
