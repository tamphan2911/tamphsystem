import { dataModule, p, source, topic, worksheet } from "./basic-data-kit";

const overview = dataModule(
  "overview",
  [
    topic(
      "decision-types",
      p("Four levels of analysis", "Bốn cấp phân tích"),
      p(
        "Descriptive analysis asks what happened. Diagnostic analysis investigates explanations. Predictive analysis forecasts what may happen. Prescriptive analysis compares actions under stated objectives and constraints.",
        "Phân tích mô tả hỏi điều gì đã xảy ra. Phân tích chẩn đoán tìm lời giải thích. Phân tích dự đoán dự báo điều có thể xảy ra. Phân tích đề xuất so sánh hành động dưới mục tiêu và ràng buộc đã nêu.",
      ),
      p(
        "Write the decision owner, target population, period and decision first. Use a table for description, comparisons to investigate a mechanism, a held-out period for a forecast, and a cost or capacity model to evaluate an action.",
        "Viết người ra quyết định, tổng thể đích, thời kỳ và quyết định trước. Dùng bảng để mô tả, so sánh để tìm hiểu cơ chế, kỳ giữ lại để kiểm tra dự báo và mô hình chi phí hay năng lực để đánh giá hành động.",
      ),
      p(
        "A service desk's wait increased from 8 to 12 minutes. That is a description. Comparing waits at the same arrival rate under different staffing investigates a cause. Forecast next Monday separately, then check whether an extra shift is affordable.",
        "Thời gian chờ tại quầy tăng từ 8 lên 12 phút. Đó là mô tả. So sánh thời gian chờ ở cùng tốc độ khách đến nhưng khác số nhân viên để tìm nguyên nhân. Dự báo riêng cho thứ Hai tới rồi kiểm tra có đủ ngân sách thêm ca không.",
      ),
      p(
        "When the mix of requests changes, a longer aggregate wait may not mean each request type became slower. Compare like request types before naming a cause.",
        "Khi cơ cấu yêu cầu đổi, thời gian chờ chung tăng không nghĩa là từng loại yêu cầu chậm hơn. So sánh trong cùng loại trước khi nêu nguyên nhân.",
      ),
      p(
        "A store asks whether to open one more checkout lane during lunch.",
        "Cửa hàng hỏi có nên mở thêm một quầy thanh toán vào buổi trưa.",
      ),
      p(
        "Compare feasible staffing options under service and cost constraints.",
        "So sánh các phương án nhân sự khả thi theo giới hạn chất lượng dịch vụ và chi phí.",
      ),
      p(
        "Treat the last observed queue length as the recommended number of lanes.",
        "Dùng độ dài hàng đợi lần trước làm số quầy đề xuất.",
      ),
      p(
        "Estimate avoided wait minutes and labor cost for each option on comparable lunch periods. If arrival patterns differ, rerun the comparison within arrival bands.",
        "Ước lượng phút chờ tránh được và chi phí lao động cho từng phương án trong các buổi trưa tương đương. Nếu mẫu khách đến khác nhau, so lại trong từng khoảng lưu lượng.",
      ),
    ),
    topic(
      "unit-of-analysis",
      p("Population, rows and keys", "Tổng thể, dòng và khóa"),
      p(
        "The target population is the set you want to describe. Row grain specifies what one record represents; a key identifies a record at that grain. A customer and a transaction are different units.",
        "Tổng thể đích là tập bạn muốn mô tả. Cấp độ dữ liệu cho biết mỗi dòng biểu diễn gì; khóa nhận diện bản ghi ở cấp đó. Khách hàng và giao dịch là hai đơn vị khác nhau.",
      ),
      p(
        "Label the unit before counting, then check key uniqueness. For customer outcomes, group transactions by customer before calculating the rate. Check how the table handles corrections and canceled entries.",
        "Ghi rõ đơn vị trước khi đếm, rồi kiểm tra khóa có duy nhất không. Với kết quả theo khách hàng, gom giao dịch theo khách trước khi tính tỷ lệ. Kiểm tra bản ghi điều chỉnh và giao dịch đã hủy.",
      ),
      p(
        "A ledger has 12 transactions from 8 people. Three transactions are late, but two belong to one person. Transaction lateness is 3/12 = 25%; the share of affected customers is 2/8 = 25% here by coincidence.",
        "Sổ có 12 giao dịch của 8 người. Ba giao dịch bị trễ nhưng hai giao dịch thuộc cùng một người. Tỷ lệ giao dịch trễ là 3/12 = 25%; tỷ lệ khách bị ảnh hưởng là 2/8 = 25% chỉ do trùng hợp.",
      ),
      p(
        "A repeated customer identifier is valid in a transaction table. An exact repeated transaction identifier needs a reason, such as a documented version field.",
        "Mã khách lặp trong bảng giao dịch là hợp lệ. Mã giao dịch lặp hệt cần có lý do, chẳng hạn trường phiên bản được ghi rõ.",
      ),
      p(
        "Twenty distinct orders came from 12 customers. Four late orders belong to one customer.",
        "Có 20 đơn riêng biệt của 12 khách. Bốn đơn trễ đều thuộc một khách.",
      ),
      p(
        "Report order lateness and customer impact separately.",
        "Báo cáo tỷ lệ đơn trễ và mức ảnh hưởng theo khách riêng.",
      ),
      p(
        "Divide the count of late orders by the number of customers.",
        "Chia số đơn trễ cho số khách.",
      ),
      p(
        "The rates are 4/20 = 20% of orders and 1/12 ≈ 8.33% of customers. Validate both denominators against unique keys before using either rate.",
        "Hai tỷ lệ là 4/20 = 20% số đơn và 1/12 ≈ 8,33% số khách. Đối chiếu từng mẫu số với khóa duy nhất trước khi dùng.",
      ),
    ),
    topic(
      "describe-distribution",
      p(
        "Center, spread and unusual values",
        "Trung tâm, độ phân tán và giá trị bất thường",
      ),
      p(
        "A typical value describes the center of a distribution, while spread describes variation across records. A mean uses every magnitude; a median divides ordered data into two halves.",
        "Giá trị điển hình mô tả trung tâm phân phối, còn độ phân tán mô tả khác biệt giữa các bản ghi. Trung bình dùng độ lớn của mọi giá trị; trung vị chia dữ liệu đã sắp thứ tự làm hai nửa.",
      ),
      p(
        "Inspect points or a histogram before choosing summaries. For skewed data, report the median with a percentile range. For totals, the mean per unit is useful because multiplying by the count recovers the sum.",
        "Xem biểu đồ điểm hoặc tần suất trước khi chọn thống kê. Với dữ liệu lệch, báo cáo trung vị và khoảng phân vị. Khi cần tổng, trung bình mỗi đơn vị hữu ích vì nhân với số lượng cho lại tổng.",
      ),
      p(
        "Waits of 4, 5, 6, 7 and 28 minutes have median 6 and mean 50/5 = 10 minutes. Four users waited 7 minutes or less; the mean is larger because of one long wait.",
        "Thời gian chờ 4, 5, 6, 7 và 28 phút có trung vị 6 và trung bình 50/5 = 10 phút. Bốn người chờ không quá 7 phút; trung bình lớn hơn do một lượt chờ lâu.",
      ),
      p(
        "Do not delete a long wait simply because it is extreme. If logs show an incorrect clock, correct it with an audit note; if it reflects real service, preserve it.",
        "Không xóa lượt chờ lâu chỉ vì nó cực trị. Nếu nhật ký cho thấy đồng hồ sai, sửa và lưu vết; nếu đó là trải nghiệm thật, giữ lại.",
      ),
      p(
        "New waits are 3, 4, 5, 6 and 32 minutes; you need a typical wait and a warning for rare long waits.",
        "Số phút chờ mới là 3, 4, 5, 6 và 32; bạn cần mô tả lượt điển hình và cảnh báo lượt rất lâu.",
      ),
      p(
        "Report the median together with evidence about the tail.",
        "Báo cáo trung vị cùng thông tin về đuôi phân phối.",
      ),
      p(
        "Delete 32 minutes and report the resulting mean as the typical wait for all customers.",
        "Xóa 32 phút rồi báo cáo trung bình mới là thời gian điển hình của mọi khách.",
      ),
      p(
        "The median is 5 minutes and the maximum is 32. Verify the 32-minute record against the event log; if valid, show it rather than hiding it.",
        "Trung vị là 5 phút và giá trị lớn nhất là 32. Đối chiếu lượt 32 phút với nhật ký; nếu đúng, trình bày chứ không che đi.",
      ),
    ),
    topic(
      "ethics-workflow",
      p(
        "An auditable and proportionate workflow",
        "Quy trình có thể kiểm tra và dữ liệu vừa đủ",
      ),
      p(
        "An auditable analysis records the data version, exclusions, transformations and decisions. Data minimization keeps only fields required for a specified task; it is not just removing a name column.",
        "Phân tích có thể kiểm tra ghi phiên bản dữ liệu, tiêu chí loại, các phép biến đổi và quyết định. Tối thiểu hóa dữ liệu chỉ giữ trường cần cho mục tiêu cụ thể, không chỉ bỏ cột tên.",
      ),
      p(
        "Separate raw data, transformations and outputs. Record who can view each layer. For small or identifiable subgroups, use broader categories or keep results restricted and document the trade-off.",
        "Tách dữ liệu gốc, các phép biến đổi và kết quả. Ghi rõ ai được xem từng lớp. Với nhóm nhỏ dễ nhận diện, gộp nhóm hoặc hạn chế công bố và ghi rõ đánh đổi.",
      ),
      p(
        "For a weekly response-time report, aggregate by team and week. Save the definition of a completed ticket and the extraction timestamp. Do not export full message text merely to count replies.",
        "Với báo cáo thời gian phản hồi hàng tuần, tổng hợp theo đội và tuần. Lưu định nghĩa yêu cầu đã xử lý và thời điểm trích xuất. Không xuất nội dung tin nhắn chỉ để đếm phản hồi.",
      ),
      p(
        "Changing filters halfway through a comparison breaks comparability. Restate both periods under the same definition or report a documented break.",
        "Đổi bộ lọc giữa hai kỳ làm mất khả năng so sánh. Tính lại cả hai kỳ cùng định nghĩa hoặc báo rõ điểm gãy.",
      ),
      p(
        "A dashboard user asks for full names and phone numbers to investigate response-time trends.",
        "Người xem bảng điều khiển yêu cầu tên đầy đủ và số điện thoại để xem xu hướng phản hồi.",
      ),
      p(
        "Use aggregate time measures, and separate authorized record-level investigation.",
        "Dùng chỉ số thời gian tổng hợp và tách việc điều tra từng bản ghi cho người được phép.",
      ),
      p(
        "Publish contact details because staff can already access them in the source system.",
        "Công bố thông tin liên hệ vì nhân viên đã xem được trong hệ thống gốc.",
      ),
      p(
        "Check whether team and week answer the question. Only add an identifier if it supports a documented task that cannot be done safely with a less granular field.",
        "Kiểm tra xem đội và tuần đã trả lời được câu hỏi chưa. Chỉ thêm mã nhận dạng nếu phục vụ nhiệm vụ đã ghi rõ mà trường ít chi tiết hơn không đáp ứng được.",
      ),
    ),
  ],
  [
    p(
      "A campus office wants to report appointment coverage without disclosing identities.",
      "Văn phòng trường muốn báo tỷ lệ lịch hẹn đủ dữ liệu mà không lộ danh tính.",
    ),
    p(
      "Define an eligible appointment, produce a rate, then give one follow-up check on the unobserved cases.",
      "Định nghĩa lịch hẹn đủ điều kiện, tính tỷ lệ rồi nêu một bước kiểm tra các trường hợp chưa quan sát.",
    ),
    p(
      "Reconcile eligible, measured and excluded counts before presenting the rate. An exclusion log should account for every removed row.",
      "Đối soát số đủ điều kiện, có số đo và bị loại trước khi báo tỷ lệ. Nhật ký loại cần giải trình từng dòng đã loại.",
    ),
  ],
  {
    name: p(
      "Coverage among eligible records",
      "Độ bao phủ trong số bản ghi đủ điều kiện",
    ),
    definition: p(
      "Coverage measures how much of the intended population has a usable measurement. Rows outside scope belong in neither the measured count nor its denominator.",
      "Độ bao phủ cho biết bao nhiêu phần trong tổng thể cần xét có số đo dùng được. Dòng ngoài phạm vi không thuộc số có số đo hay mẫu số.",
    ),
    labels: [
      p("Usable records", "Dòng dùng được"),
      p("Eligible but missing", "Đủ điều kiện nhưng thiếu"),
      p("Out of scope", "Ngoài phạm vi"),
      p("Coverage (%)", "Độ bao phủ (%)"),
    ],
    rule: p(
      "Divide usable records by usable plus eligible-but-missing records, then multiply by 100. Do not divide by the count of all imported rows.",
      "Chia số dòng dùng được cho tổng dòng dùng được và dòng đủ điều kiện nhưng thiếu, rồi nhân 100. Không chia cho tất cả dòng đã nhập.",
    ),
    interpretation: p(
      "The reference has 42 usable out of 50 eligible, or 84%. Coverage alone does not say whether missing records are systematically different.",
      "Trường hợp chuẩn có 42 dòng dùng được trong 50 dòng đủ điều kiện, tức 84%. Độ bao phủ không cho biết các dòng thiếu có khác một cách hệ thống hay không.",
    ),
    examples: [
      [42, 8, 10],
      [42, 18, 10],
      [33, 11, 4],
    ],
    calculate: (valid, missing) => (100 * valid) / (valid + missing),
    samples: (i) => [30 + (i % 57), 3 + (i % 37), 2 + (i % 19)],
  },
  {
    structuredReadings: true,
    video: {
      title: p(
        "Watch: From a problem to a data mining workflow",
        "Video: Từ vấn đề đến quy trình khai thác dữ liệu",
      ),
      credit: "University of Waikato, WekaMOOC",
      id: "1Hg2JD2DYsI",
      minutes: 12,
      focus: p(
        "Identify one decision you must make before choosing a model and one check to perform after training.",
        "Xác định một quyết định trước khi chọn mô hình và một phép kiểm tra sau huấn luyện.",
      ),
      summary: p(
        "Start from the question and inspect the records. Prepare them for the method, then evaluate on data that did not decide model settings. Write down what conditions support using the result.",
        "Bắt đầu từ câu hỏi và kiểm tra bản ghi. Chuẩn bị dữ liệu theo phương pháp, rồi đánh giá trên dữ liệu không dùng để chọn cấu hình. Ghi rõ điều kiện để sử dụng kết quả.",
      ),
    },
    workshops: [
      worksheet(
        "grain-audit",
        p("Audit a report before release", "Rà soát báo cáo trước khi công bố"),
        p(
          "The reporting file has 90 rows: 10 canceled bookings, 20 bookings with a missing wait and 60 observed waits. Draw a three-row reconciliation table. Calculate coverage and explain why it is not the on-time rate.",
          "Tệp báo cáo có 90 dòng: 10 lịch hủy, 20 lịch thiếu thời gian chờ và 60 lịch có số đo. Lập bảng đối soát ba dòng. Tính độ bao phủ và giải thích vì sao nó không phải tỷ lệ đúng giờ.",
        ),
        p(
          "Exclude canceled bookings by definition. The eligible count is 20 + 60 = 80; coverage is 60/80 = 75%. On-time performance would additionally require a time threshold and the recorded wait for each measured booking.",
          "Loại lịch hủy theo định nghĩa. Có 20 + 60 = 80 lịch đủ điều kiện; độ bao phủ là 60/80 = 75%. Đánh giá đúng giờ còn cần ngưỡng thời gian và số phút chờ thực của từng lịch có số đo.",
        ),
        p(
          "Next week has 30 observed waits and 10 missing waits among eligible bookings. What is coverage?",
          "Tuần sau có 30 số đo và 10 số đo thiếu trong số lịch đủ điều kiện. Độ bao phủ là bao nhiêu?",
        ),
        p("75%", "75%"),
        [p("30%", "30%"), p("100%", "100%")],
      ),
    ],
  },
);

const probability = dataModule(
  "probability",
  [
    topic(
      "conditional-probability",
      p(
        "Events and conditional probability",
        "Biến cố và xác suất có điều kiện",
      ),
      p(
        "An event is a set of outcomes. Conditional probability shrinks the reference set to cases where the condition holds. Probability of A given B is not generally probability of B given A.",
        "Biến cố là một tập kết quả. Xác suất có điều kiện thu hẹp tập tham chiếu còn các trường hợp thỏa điều kiện. Xác suất A khi biết B không đồng nhất với xác suất B khi biết A.",
      ),
      p(
        "Make a two-way table. For probability of rejection given missing paperwork, divide the joint count by the missing-paperwork total. Reverse the denominator only when the question reverses.",
        "Lập bảng hai chiều. Với xác suất bị từ chối khi thiếu giấy tờ, chia số trường hợp cả hai biến cố xảy ra cho tổng số hồ sơ thiếu giấy. Chỉ đảo mẫu số khi câu hỏi đảo điều kiện.",
      ),
      p(
        "Among 40 applications without a document, 12 are rejected. If 30 applications are rejected overall, the conditional rejection rate is 12/40 = 30% and the share without a document among rejections is 12/30 = 40%.",
        "Trong 40 hồ sơ thiếu giấy có 12 hồ sơ bị từ chối. Nếu tổng số bị từ chối là 30, tỷ lệ từ chối trong nhóm thiếu giấy là 12/40 = 30%; tỷ lệ thiếu giấy trong nhóm bị từ chối là 12/30 = 40%.",
      ),
      p(
        "If the condition has no observed cases, the empirical conditional rate is undefined. Do not write zero where the denominator is zero.",
        "Nếu không có quan sát thỏa điều kiện thì tỷ lệ có điều kiện thực nghiệm không xác định. Không viết 0 khi mẫu số bằng 0.",
      ),
      p(
        "There are 60 online orders and 120 orders total. Nine online orders are late; 15 orders are late overall. Find the lateness rate for online orders.",
        "Có 60 đơn trực tuyến trong tổng 120 đơn. Chín đơn trực tuyến giao trễ; tổng cộng có 15 đơn trễ. Tìm tỷ lệ trễ của đơn trực tuyến.",
      ),
      p(
        "Use all 60 online orders as the denominator.",
        "Dùng toàn bộ 60 đơn trực tuyến làm mẫu số.",
      ),
      p(
        "Use all 15 late orders as the denominator.",
        "Dùng toàn bộ 15 đơn trễ làm mẫu số.",
      ),
      p(
        "The rate is 9/60 = 15%. The quantity 9/15 = 60% answers a different question, the online share among late orders.",
        "Tỷ lệ là 9/60 = 15%. Số 9/15 = 60% trả lời câu hỏi khác, tỷ trọng trực tuyến trong số đơn trễ.",
      ),
    ),
    topic(
      "random-variables",
      p("Random variables and distributions", "Biến ngẫu nhiên và phân phối"),
      p(
        "A random variable maps an outcome to a number. Discrete variables have countable support. For a continuous measurement, probabilities are areas over intervals, not the height of a density curve at one point.",
        "Biến ngẫu nhiên ánh xạ kết quả thành một số. Biến rời rạc có tập giá trị đếm được. Với phép đo liên tục, xác suất là diện tích trên một khoảng, không phải chiều cao đường mật độ tại một điểm.",
      ),
      p(
        "Label the unit and support first. Use a probability table for counts such as tickets per hour, and intervals for a continuous measurement such as time until a reply.",
        "Ghi đơn vị và tập giá trị trước. Dùng bảng xác suất cho số đếm như số yêu cầu mỗi giờ, dùng khoảng cho thời gian liên tục như thời gian chờ phản hồi.",
      ),
      p(
        "Suppose one in four hours has 0 tickets, half have 1, and one in four has 2. The expected count is 0×0.25 + 1×0.50 + 2×0.25 = 1 ticket per hour. Individual hours still vary.",
        "Giả sử một phần tư số giờ có 0 yêu cầu, một nửa có 1 và một phần tư có 2. Kỳ vọng là 0×0,25 + 1×0,50 + 2×0,25 = 1 yêu cầu mỗi giờ. Từng giờ vẫn khác nhau.",
      ),
      p(
        "A measured time rounded to a whole minute looks discrete on disk, but the underlying time can still lie anywhere within that rounding interval.",
        "Thời gian làm tròn đến phút nguyên trông rời rạc trong tệp, nhưng thời gian thực vẫn có thể nằm ở bất kỳ vị trí nào trong khoảng làm tròn.",
      ),
      p(
        "A histogram has bins of widths 2 and 5 minutes. You want to compare the chance of falling into each.",
        "Biểu đồ tần suất có hai khoảng rộng 2 và 5 phút. Bạn muốn so sánh xác suất rơi vào từng khoảng.",
      ),
      p(
        "Compare area, or counts divided by the total when raw counts are available.",
        "So sánh diện tích, hoặc chia số quan sát từng khoảng cho tổng nếu có số đếm gốc.",
      ),
      p(
        "Compare only the heights of the two density bars.",
        "Chỉ so chiều cao của hai cột mật độ.",
      ),
      p(
        "For density 0.10 per minute in both bins, the shares are 0.20 and 0.50 respectively. Equal heights do not imply equal probability for unequal widths.",
        "Nếu mật độ hai khoảng cùng là 0,10 mỗi phút, tỷ trọng lần lượt là 0,20 và 0,50. Chiều cao bằng nhau không đồng nghĩa xác suất bằng nhau khi độ rộng khác nhau.",
      ),
    ),
    topic(
      "sampling-design",
      p("Sampling and selection bias", "Chọn mẫu và sai lệch chọn mẫu"),
      p(
        "A sampling frame lists units eligible for selection. Random sampling uses a known selection rule; a larger convenience sample can still represent the wrong population.",
        "Khung mẫu liệt kê các đơn vị có thể chọn. Chọn mẫu ngẫu nhiên dùng quy tắc chọn đã biết; mẫu thuận tiện dù lớn vẫn có thể đại diện sai tổng thể.",
      ),
      p(
        "Define who can be reached, randomize within that frame, log nonresponse, and compare respondent composition with the frame. When sampling separately by groups, track selection proportions for each group.",
        "Xác định ai có thể tiếp cận, chọn ngẫu nhiên trong khung, ghi nhận không phản hồi và so cơ cấu người trả lời với khung. Khi lấy mẫu theo nhóm, theo dõi tỷ lệ chọn từng nhóm.",
      ),
      p(
        "An in-app poll draws 600 responses from active users, while 100 sampled accounts include inactive users. The 600 answers may precisely describe active responders but do not fix missing inactive users.",
        "Khảo sát trong ứng dụng nhận 600 phản hồi từ người hoạt động, trong khi mẫu 100 tài khoản có cả người ít dùng. 600 phản hồi có thể mô tả chính xác người trả lời đang hoạt động nhưng không bù được nhóm vắng mặt.",
      ),
      p(
        "Randomly drawing invitations does not guarantee random response. If nonresponse relates to satisfaction, assess it before generalizing.",
        "Gửi lời mời ngẫu nhiên không bảo đảm phản hồi ngẫu nhiên. Nếu việc không trả lời liên quan đến hài lòng, kiểm tra trước khi suy rộng.",
      ),
      p(
        "A bank wants satisfaction estimates for app users and branch-only users.",
        "Ngân hàng muốn ước lượng mức hài lòng của người dùng ứng dụng và người chỉ dùng chi nhánh.",
      ),
      p(
        "Sample both groups from an appropriate roster and compare response coverage by group.",
        "Lấy mẫu cả hai nhóm từ danh sách phù hợp và so độ bao phủ phản hồi theo nhóm.",
      ),
      p(
        "Double the number of app invites but exclude branch users.",
        "Tăng gấp đôi lời mời trên ứng dụng nhưng loại người dùng chi nhánh.",
      ),
      p(
        "Compare invitations and completions by group. If the branch-only group rarely responds, report the gap and check a second authorized contact mode before combining estimates.",
        "So số lời mời và số phản hồi hoàn tất theo nhóm. Nếu nhóm chỉ dùng chi nhánh ít trả lời, báo rõ khoảng trống và thử thêm kênh liên hệ được phép trước khi gộp.",
      ),
    ),
    topic(
      "binomial-assumptions",
      p(
        "Binomial trials and their assumptions",
        "Phép thử nhị thức và các giả định",
      ),
      p(
        "A binomial count totals successes in a fixed number of independent trials with a common probability of success. The definition of success comes from the study, not from a value judgment.",
        "Số đếm nhị thức cộng số lần thành công trong một số phép thử độc lập cố định có cùng xác suất thành công. Tên gọi thành công theo định nghĩa nghiên cứu, không phải đánh giá tốt xấu.",
      ),
      p(
        "State n and p, then count arrangements for exactly k successes. Multiply the number of arrangements by p to the power k and (1 − p) to the power n − k.",
        "Nêu n và p, rồi đếm cách sắp xếp đúng k lần thành công. Nhân số cách với p mũ k và (1 − p) mũ n − k.",
      ),
      p(
        "With three independent inspections and a 0.10 defect chance each, exactly one defect has probability 3×0.10×0.90² = 0.243. The factor 3 is needed because a defect may appear in any of three positions.",
        "Với ba lần kiểm tra độc lập, mỗi lần có xác suất lỗi 0,10, xác suất đúng một lỗi là 3×0,10×0,90² = 0,243. Hệ số 3 vì lỗi có thể ở bất kỳ vị trí nào trong ba vị trí.",
      ),
      p(
        "Items from the same damaged lot may share a risk. Positive dependence can make multiple defects more likely than the independent model suggests.",
        "Sản phẩm cùng một lô hư có thể chung rủi ro. Sự phụ thuộc dương có thể làm nhiều lỗi cùng xuất hiện thường hơn dự báo độc lập.",
      ),
      p(
        "Each of two independent shipments has 20% chance of arriving late. Find the chance of at least one late shipment.",
        "Mỗi chuyến trong hai chuyến độc lập có xác suất trễ 20%. Tìm xác suất có ít nhất một chuyến trễ.",
      ),
      p(
        "Subtract the probability of neither being late from one.",
        "Lấy một trừ xác suất cả hai đều không trễ.",
      ),
      p(
        "Add the two 20% risks without subtracting their overlap.",
        "Cộng hai xác suất 20% mà không trừ phần trùng.",
      ),
      p(
        "Neither is late with probability 0.8×0.8 = 0.64; at least one is late with probability 0.36. This uses the independence assumption.",
        "Xác suất không chuyến nào trễ là 0,8×0,8 = 0,64; xác suất ít nhất một chuyến trễ là 0,36. Phép tính dùng giả định độc lập.",
      ),
    ),
  ],
  [
    p(
      "A service team compares the budget exposure of minor and major interruptions.",
      "Đội dịch vụ so mức chi phí dự kiến của sự cố nhẹ và nặng.",
    ),
    p(
      "Specify mutually exclusive outcomes, assign probabilities and costs, and calculate expected cost per interruption.",
      "Xác định các kết quả loại trừ nhau, gán xác suất và chi phí rồi tính chi phí kỳ vọng mỗi sự cố.",
    ),
    p(
      "Probabilities must add to one. Show the two conditional costs and identify that the mean is not a worst-case budget.",
      "Tổng xác suất phải bằng một. Ghi hai mức chi phí có điều kiện và phân biệt kỳ vọng với ngân sách tình huống xấu nhất.",
    ),
  ],
  {
    name: p(
      "Expected cost under two outcomes",
      "Chi phí kỳ vọng với hai kết quả",
    ),
    definition: p(
      "Expected cost is the probability-weighted mean across all outcomes. Costs are thousands of VND per event; the state probabilities specify how often each outcome occurs in the scenario.",
      "Chi phí kỳ vọng là trung bình có trọng số xác suất qua các kết quả. Chi phí tính theo nghìn đồng mỗi sự cố; xác suất cho biết tần suất mỗi kết quả trong tình huống.",
    ),
    labels: [
      p("Major chance (%)", "Xác suất nặng (%)"),
      p("Minor cost (thousand VND)", "Chi phí nhẹ (nghìn đồng)"),
      p("Major cost (thousand VND)", "Chi phí nặng (nghìn đồng)"),
      p("Expected cost (thousand VND)", "Chi phí kỳ vọng (nghìn đồng)"),
    ],
    rule: p(
      "Multiply major cost by the major probability and minor cost by one minus that probability. Add the contributions in the same units.",
      "Nhân chi phí nặng với xác suất nặng, nhân chi phí nhẹ với một trừ xác suất đó. Cộng các phần đóng góp cùng đơn vị.",
    ),
    interpretation: p(
      "A 20% major chance with costs 40 and 140 gives 0.8×40 + 0.2×140 = 60 thousand VND. Individual events still cost 40 or 140.",
      "Xác suất nặng 20% với chi phí 40 và 140 cho 0,8×40 + 0,2×140 = 60 nghìn đồng. Từng sự cố vẫn tốn 40 hoặc 140.",
    ),
    examples: [
      [20, 40, 140],
      [35, 40, 140],
      [10, 25, 200],
    ],
    calculate: (chance, minor, major) =>
      minor + (chance / 100) * (major - minor),
    samples: (i) => [5 + (i % 63), 24 + (i % 31), 104 + (i % 83)],
  },
  {
    structuredReadings: true,
    reading: source(
      "3-introduction",
      p(
        "Read probability as a model of uncertainty before working conditional rates.",
        "Đọc xác suất như mô hình bất định trước khi tính tỷ lệ có điều kiện.",
      ),
    ),
    workshops: [
      worksheet(
        "conditional-table",
        p("Work a two-way table", "Thực hành bảng hai chiều"),
        p(
          "Of 80 scheduled calls, 50 were in the morning. Twelve calls were unanswered, including five in the morning. Build the 2×2 counts and compare the unanswered share by shift. Explain why the larger morning volume does not settle the result.",
          "Trong 80 cuộc gọi theo lịch có 50 cuộc buổi sáng. Có 12 cuộc không bắt máy, trong đó 5 cuộc buổi sáng. Lập bảng 2×2 và so tỷ lệ không bắt máy hai ca. Giải thích vì sao lượng gọi buổi sáng lớn hơn chưa quyết định kết quả.",
        ),
        p(
          "Morning: 5 unanswered and 45 answered. Later: 7 unanswered and 23 answered. Rates are 5/50 = 10% and 7/30 ≈ 23.33%. These describe the sample, not the causal effect of the shift.",
          "Buổi sáng: 5 không bắt máy và 45 bắt máy. Ca sau: 7 không bắt máy và 23 bắt máy. Tỷ lệ là 5/50 = 10% và 7/30 ≈ 23,33%. Đây là mô tả mẫu, không phải tác động nhân quả của ca.",
        ),
        p(
          "If there are 50 morning calls with 10 unanswered next week, what share of those morning calls is unanswered?",
          "Nếu tuần tới có 50 cuộc buổi sáng và 10 cuộc không bắt máy, tỷ lệ không bắt máy buổi sáng là bao nhiêu?",
        ),
        p("20%", "20%"),
        [p("10%", "10%"), p("50%", "50%")],
      ),
    ],
  },
);

const inference = dataModule(
  "inference",
  [
    topic(
      "standard-error",
      p(
        "From an estimate to its standard error",
        "Từ ước lượng đến sai số chuẩn",
      ),
      p(
        "A point estimate is one number from a sample, such as its mean. A standard deviation describes variation among individual observations; a standard error describes how much the estimate would vary across new samples.",
        "Ước lượng điểm là một số tính từ mẫu, như trung bình mẫu. Độ lệch chuẩn mô tả biến động từng quan sát; sai số chuẩn mô tả ước lượng có thể đổi bao nhiêu giữa các mẫu mới.",
      ),
      p(
        "For independent observations under the usual sample mean model, estimate the standard error by dividing the sample standard deviation by the square root of sample size. Keep the original measurement unit.",
        "Với các quan sát độc lập trong mô hình trung bình mẫu thông thường, ước lượng sai số chuẩn bằng độ lệch chuẩn mẫu chia căn bậc hai cỡ mẫu. Giữ nguyên đơn vị đo.",
      ),
      p(
        "A sample of 25 calls has a standard deviation of 10 minutes. The mean's estimated standard error is 10/√25 = 2 minutes; this does not mean callers' waits typically vary by only 2 minutes.",
        "Mẫu 25 cuộc gọi có độ lệch chuẩn 10 phút. Sai số chuẩn ước lượng của trung bình là 10/√25 = 2 phút; không có nghĩa thời gian chờ từng khách thường chỉ lệch 2 phút.",
      ),
      p(
        "If several tickets come from the same customer and their waits move together, treating tickets as independent can understate uncertainty.",
        "Nếu nhiều yêu cầu từ cùng một khách có thời gian chờ biến động cùng nhau, coi chúng độc lập có thể đánh giá thấp bất định.",
      ),
      p(
        "An independent sample grows from 25 to 100 observations and its standard deviation stays at 10 minutes.",
        "Mẫu độc lập tăng từ 25 lên 100 quan sát và độ lệch chuẩn vẫn là 10 phút.",
      ),
      p(
        "Recalculate with the square root of the new sample size.",
        "Tính lại với căn bậc hai của cỡ mẫu mới.",
      ),
      p(
        "Divide the old standard error by four because sample size quadrupled.",
        "Chia sai số chuẩn cũ cho bốn vì cỡ mẫu tăng gấp bốn.",
      ),
      p(
        "The standard error falls from 2 to 1 minute. Quadrupling independent sample size halves the standard error when spread stays fixed.",
        "Sai số chuẩn giảm từ 2 xuống 1 phút. Tăng gấp bốn cỡ mẫu độc lập làm sai số chuẩn giảm một nửa khi độ phân tán giữ nguyên.",
      ),
    ),
    topic(
      "confidence-interval",
      p("Confidence intervals and coverage", "Khoảng tin cậy và độ bao phủ"),
      p(
        "A confidence interval is constructed by a repeatable rule. A 95% procedure covers the fixed population parameter in about 95% of repeated samples when its assumptions hold.",
        "Khoảng tin cậy được dựng theo quy tắc có thể lặp lại. Quy trình 95% bao phủ tham số tổng thể cố định trong khoảng 95% mẫu lặp khi các giả định đúng.",
      ),
      p(
        "For a normal population with known standard deviation, a two-sided 95% interval for the mean is estimate ± 1.96 standard errors. With unknown standard deviation and a small normal sample use the Student t critical value.",
        "Với tổng thể chuẩn và độ lệch chuẩn đã biết, khoảng 95% hai phía cho trung bình là ước lượng ± 1,96 sai số chuẩn. Nếu chưa biết độ lệch chuẩn và mẫu chuẩn nhỏ, dùng giá trị tới hạn Student t.",
      ),
      p(
        "With mean 20 and standard error 2 minutes under the known-variance model, the margin is 3.92 minutes and the endpoints are 16.08 and 23.92. Values outside the interval are inconsistent with this rule at the corresponding level.",
        "Với trung bình 20 và sai số chuẩn 2 phút theo mô hình đã biết phương sai, biên sai số là 3,92 phút, hai đầu mút là 16,08 và 23,92. Giá trị ngoài khoảng không phù hợp với quy tắc ở mức tương ứng.",
      ),
      p(
        "Confidence intervals can be narrow around a biased estimate. A narrow interval does not repair an uncovered population group or a systematically faulty measurement.",
        "Khoảng tin cậy có thể hẹp quanh ước lượng chệch. Khoảng hẹp không bù được nhóm tổng thể bị bỏ sót hoặc số đo sai có hệ thống.",
      ),
      p(
        "At the same estimate and standard error, the manager asks for a 99% interval instead of 95%.",
        "Với cùng ước lượng và sai số chuẩn, quản lý muốn khoảng 99% thay cho 95%.",
      ),
      p(
        "Use a larger critical multiplier, widening the interval.",
        "Dùng hệ số tới hạn lớn hơn để mở rộng khoảng.",
      ),
      p(
        "Keep the old endpoints and change only the label.",
        "Giữ đầu mút cũ và chỉ đổi nhãn.",
      ),
      p(
        "For the known-variance model the multiplier increases to about 2.576. At standard error 2, the margin grows from 3.92 to about 5.152 minutes.",
        "Trong mô hình đã biết phương sai, hệ số tăng đến khoảng 2,576. Với sai số chuẩn 2, biên tăng từ 3,92 lên khoảng 5,152 phút.",
      ),
    ),
    topic(
      "hypothesis-testing",
      p("Hypotheses and test decisions", "Giả thuyết và quyết định kiểm định"),
      p(
        "A null hypothesis states a reference claim. A p-value measures how often a statistic at least as extreme would arise under the null model and study assumptions. It does not measure the probability the null is true.",
        "Giả thuyết không nêu mệnh đề tham chiếu. Giá trị p đo tần suất thống kê cực đoan ít nhất như quan sát nếu mô hình không và giả định nghiên cứu đúng. Đây không phải xác suất giả thuyết không đúng.",
      ),
      p(
        "Choose the question, alternative direction and significance level before looking at outcomes. Pick a test valid for the sampling design. Report the effect estimate and interval alongside the decision.",
        "Chọn câu hỏi, hướng đối thuyết và mức ý nghĩa trước khi xem kết quả. Chọn phép kiểm định phù hợp thiết kế mẫu. Báo ước lượng hiệu ứng và khoảng cùng quyết định.",
      ),
      p(
        "A two-sided test of no mean change yields p = 0.03. At a planned 5% level reject the null; at 1% do not reject. The same evidence can lead to different decisions under different planned cutoffs.",
        "Kiểm định hai phía về không đổi trung bình cho p = 0,03. Ở mức 5% đã định, bác bỏ giả thuyết không; ở mức 1% không bác bỏ. Cùng bằng chứng có thể cho quyết định khác tùy ngưỡng đã định.",
      ),
      p(
        "Changing a two-sided test to one-sided after seeing the sign invalidates its planned error claim. Investigate the pattern in a separate, clearly labeled analysis.",
        "Đổi kiểm định hai phía thành một phía sau khi thấy dấu làm mất diễn giải sai lầm đã định. Khảo sát mẫu hình trong phân tích riêng ghi rõ tính thăm dò.",
      ),
      p(
        "The planned threshold is 0.05 and the test yields p = 0.12. A colleague wants to state that the two means are identical.",
        "Ngưỡng đã định là 0,05 và kiểm định cho p = 0,12. Đồng nghiệp muốn kết luận hai trung bình bằng nhau.",
      ),
      p(
        "Do not reject the null; report uncertainty without claiming equality.",
        "Không bác bỏ giả thuyết không; báo độ bất định mà không khẳng định bằng nhau.",
      ),
      p(
        "Accept exact equality because the test was not significant.",
        "Chấp nhận hai trung bình bằng nhau chính xác vì kiểm định không có ý nghĩa.",
      ),
      p(
        "Inspect the interval. If it still allows material differences, the study is inconclusive about their absence. A claim of practical equivalence needs a margin defined in advance.",
        "Xem khoảng ước lượng. Nếu vẫn chứa chênh lệch đáng kể, nghiên cứu chưa kết luận được là không có khác biệt. Kết luận tương đương thực tế cần biên xác định trước.",
      ),
    ),
    topic(
      "errors-and-effect",
      p(
        "Error rates and practical importance",
        "Sai lầm kiểm định và ý nghĩa thực tế",
      ),
      p(
        "A Type I error rejects a true null. A Type II error fails to reject a false null under a specified alternative. Power is the probability of rejecting at that alternative, not a single property of a dataset.",
        "Sai lầm loại I là bác bỏ giả thuyết không đúng. Sai lầm loại II là không bác bỏ giả thuyết không sai tại một đối thuyết cụ thể. Lực kiểm định là xác suất bác bỏ tại đối thuyết đó, không phải một hằng số của tệp dữ liệu.",
      ),
      p(
        "Name the smallest change that would alter a decision. Choose an error tolerance and compare the effect interval with that practical threshold rather than reading significance alone.",
        "Nêu mức đổi nhỏ nhất có thể làm đổi quyết định. Chọn mức sai lầm chấp nhận được và so khoảng hiệu ứng với ngưỡng thực tế, thay vì chỉ đọc ý nghĩa thống kê.",
      ),
      p(
        "A change shortens wait by 0.2 minutes with interval 0.1–0.3 minutes. If the investment needs at least 1 minute saved, this evidence supports some improvement but not enough to justify investment on time savings.",
        "Thay đổi rút ngắn thời gian chờ 0,2 phút, khoảng 0,1–0,3 phút. Nếu đầu tư cần tiết kiệm ít nhất 1 phút, bằng chứng cho thấy có cải thiện nhưng chưa đủ để đầu tư vì lý do thời gian.",
      ),
      p(
        "A wide interval spanning harmful and beneficial effects cannot settle a rollout decision. Plan more informative measurements or a cautious pilot.",
        "Khoảng rộng chứa cả hiệu ứng có hại và có lợi không đủ quyết định triển khai. Lên kế hoạch đo tốt hơn hoặc thí điểm thận trọng.",
      ),
      p(
        "An intervention costs enough that it requires saving 2 minutes per case; the effect interval is 0.8 to 1.2 minutes.",
        "Can thiệp có chi phí đòi hỏi tiết kiệm 2 phút mỗi trường hợp; khoảng hiệu ứng là 0,8 đến 1,2 phút.",
      ),
      p(
        "Distinguish evidence of any benefit from evidence of sufficient benefit.",
        "Tách bằng chứng có lợi ích khỏi bằng chứng đủ lợi ích.",
      ),
      p(
        "Roll out automatically because the effect interval excludes zero.",
        "Triển khai tự động vì khoảng hiệu ứng không chứa 0.",
      ),
      p(
        "Under the interval assumptions the estimated effect is positive but below 2 minutes. Check whether there are other measured benefits before revisiting the threshold or rollout.",
        "Theo các giả định của khoảng, hiệu ứng ước lượng dương nhưng dưới 2 phút. Kiểm tra có lợi ích nào khác đã đo trước khi xem lại ngưỡng hay triển khai.",
      ),
    ),
  ],
  [
    p(
      "A help desk estimates mean response time from independent samples before making a staffing decision.",
      "Bộ phận hỗ trợ ước lượng thời gian phản hồi trung bình từ mẫu độc lập trước khi quyết định nhân sự.",
    ),
    p(
      "Compute a confidence margin, report its unit, and distinguish precision from a guarantee for each ticket.",
      "Tính biên tin cậy, ghi đơn vị và phân biệt độ chính xác với bảo đảm cho từng yêu cầu.",
    ),
    p(
      "Show the planned multiplier and standard error. Discuss the independence assumption and any groups absent from the sampling frame.",
      "Trình bày hệ số đã định và sai số chuẩn. Thảo luận giả định độc lập và nhóm nào vắng trong khung mẫu.",
    ),
  ],
  {
    name: p(
      "Sample size and interval width",
      "Cỡ mẫu và độ rộng khoảng tin cậy",
    ),
    definition: p(
      "The half-width of an interval for a mean is the margin from its center to either endpoint. Here use a normal-model multiplier with population spread treated as known.",
      "Nửa độ rộng khoảng ước lượng trung bình là biên từ tâm đến mỗi đầu mút. Ở đây dùng hệ số mô hình chuẩn và coi đã biết độ phân tán tổng thể.",
    ),
    labels: [
      p("Known spread (minutes)", "Độ lệch chuẩn đã biết (phút)"),
      p("Independent observations", "Số quan sát độc lập"),
      p("Critical multiplier", "Hệ số tới hạn"),
      p("Margin (minutes)", "Biên sai số (phút)"),
    ],
    rule: p(
      "Divide spread by the square root of sample size to get standard error, then multiply by the critical multiplier. Full interval width is twice this margin.",
      "Chia độ lệch chuẩn cho căn bậc hai cỡ mẫu để có sai số chuẩn, rồi nhân hệ số tới hạn. Độ rộng cả khoảng gấp đôi biên này.",
    ),
    interpretation: p(
      "With spread 10, 25 observations and multiplier 1.96, the margin is 3.92 minutes. Changing sample size changes precision, not the observed mean supplied to the interval.",
      "Với độ lệch chuẩn 10, 25 quan sát và hệ số 1,96, biên là 3,92 phút. Đổi cỡ mẫu làm đổi độ chính xác, không đổi trung bình đã cung cấp cho khoảng.",
    ),
    examples: [
      [10, 25, 1.96],
      [10, 100, 1.96],
      [12, 64, 2.576],
    ],
    calculate: (sd, n, multiplier) => (multiplier * sd) / Math.sqrt(n),
    samples: (i) => [8 + (i % 23), 36 + (i % 95), [1.645, 1.96, 2.576][i % 3]!],
    visual: (studio) => ({
      kind: "interval",
      title: p(
        "Same estimate, different precision",
        "Cùng ước lượng, khác độ chính xác",
      ),
      purpose: p(
        "Each case holds the estimated mean at 20 minutes. Compare the interval endpoints after changing the sample size or the confidence multiplier.",
        "Mỗi trường hợp giữ trung bình ước lượng ở 20 phút. So đầu mút khoảng sau khi đổi cỡ mẫu hoặc hệ số tin cậy.",
      ),
      axes: [
        p("Population mean (minutes)", "Trung bình tổng thể (phút)"),
        p("Interval", "Khoảng"),
      ],
      xDomain: [15, 25],
      yDomain: [-1, 1],
      yTicks: [[0, p("Interval", "Khoảng")]],
      frames: studio.examples.map(([, inputs]) => {
        const margin = studio.calculate(...inputs);
        const ends = [
          [20 - margin, 0],
          [20 + margin, 0],
        ] as const;
        return {
          lines: [{ points: ends, tone: 0 }],
          points: [
            ...ends.map((at) => ({ at, tone: 0 })),
            { at: [20, 0], tone: 1 },
          ],
        };
      }),
    }),
  },
  {
    structuredReadings: true,
    reading: source(
      "8-introduction",
      p(
        "Compare a point estimate with its margin and the interval endpoints.",
        "So sánh ước lượng điểm với biên và hai đầu mút.",
      ),
    ),
    workshops: [
      worksheet(
        "confidence-worksheet",
        p("Build and interpret an interval", "Dựng và diễn giải một khoảng"),
        p(
          "The mean wait is 18 minutes for 64 independent cases. Assume a known population standard deviation of 8 minutes. Calculate the standard error, 95% margin and endpoints. A team claims its population mean is 21 minutes. Is that claim compatible with the interval?",
          "Trung bình chờ là 18 phút với 64 trường hợp độc lập. Giả sử đã biết độ lệch chuẩn tổng thể là 8 phút. Tính sai số chuẩn, biên 95% và hai đầu mút. Đội nói trung bình tổng thể của họ là 21 phút. Mệnh đề có phù hợp với khoảng không?",
        ),
        p(
          "Standard error = 8/8 = 1 minute. Margin = 1.96 minutes, so the interval is [16.04, 19.96]. The value 21 lies outside under these assumptions; this does not say that all individual waits are below 21.",
          "Sai số chuẩn = 8/8 = 1 phút. Biên = 1,96 phút, nên khoảng là [16,04; 19,96]. Giá trị 21 ở ngoài theo các giả định này; không có nghĩa mọi lượt chờ đều dưới 21.",
        ),
        p(
          "With 256 independent cases and the same known spread and mean, what is the 95% margin?",
          "Với 256 trường hợp độc lập, cùng độ lệch chuẩn đã biết và cùng trung bình, biên 95% là bao nhiêu?",
        ),
        p("0.98 minutes", "0,98 phút"),
        [p("1.96 minutes", "1,96 phút"), p("0.49 minutes", "0,49 phút")],
      ),
    ],
  },
);

const regression = dataModule(
  "regression",
  [
    topic(
      "line-slope",
      p(
        "Simple regression: fit and units",
        "Hồi quy đơn: đường khớp và đơn vị",
      ),
      p(
        "Simple linear regression models the expected response with a line. Ordinary least squares minimizes the sum of squared vertical deviations from that line. A population relationship is unknown; a fitted line estimates it from a sample.",
        "Hồi quy tuyến tính đơn mô hình hóa đáp ứng kỳ vọng bằng đường thẳng. Bình phương tối thiểu thông thường tối thiểu hóa tổng bình phương lệch dọc khỏi đường. Quan hệ tổng thể chưa biết; đường khớp ước lượng từ mẫu.",
      ),
      p(
        "Plot the observed pairs, label predictor and response, and check whether a line is plausible. Express slope in response units per predictor unit. The intercept is the prediction when the predictor is zero.",
        "Vẽ các cặp quan sát, ghi biến giải thích và biến đáp ứng rồi xem đường thẳng có hợp lý không. Ghi hệ số góc theo đơn vị đáp ứng trên một đơn vị giải thích. Hệ số chặn là dự báo khi biến giải thích bằng 0.",
      ),
      p(
        "For fitted time = 12 + 0.4 × distance, with minutes and kilometers, another kilometer corresponds to 0.4 additional predicted minutes. A 20 km trip has predicted time 20 minutes.",
        "Với thời gian khớp = 12 + 0,4 × quãng đường, đơn vị phút và kilômét, thêm 1 km tương ứng tăng dự báo 0,4 phút. Chuyến 20 km có thời gian dự báo 20 phút.",
      ),
      p(
        "The predicted 12 minutes at zero distance may be outside the observed route range. Do not give a literal interpretation to a point the data do not support.",
        "Dự báo 12 phút ở quãng đường 0 có thể nằm ngoài khoảng chuyến đã quan sát. Không diễn giải thực tế điểm mà dữ liệu không hỗ trợ.",
      ),
      p(
        "The same fitted model applies to measured trips of 5 to 30 km. Compare predicted time for 10 and 15 km.",
        "Cùng mô hình khớp áp dụng cho các chuyến đã đo từ 5 đến 30 km. So thời gian dự báo cho 10 và 15 km.",
      ),
      p(
        "Multiply the 5 km difference by the slope.",
        "Nhân chênh 5 km với hệ số góc.",
      ),
      p(
        "Add the intercept to the difference again.",
        "Cộng hệ số chặn vào chênh lệch một lần nữa.",
      ),
      p(
        "Predictions are 16 and 18 minutes, a difference of 2 minutes. The intercept is present in both and cancels.",
        "Hai dự báo là 16 và 18 phút, chênh 2 phút. Hệ số chặn có ở cả hai nên triệt tiêu.",
      ),
    ),
    topic(
      "residual-diagnostics",
      p(
        "Residuals, outliers and model checks",
        "Phần dư, điểm bất thường và kiểm tra mô hình",
      ),
      p(
        "A residual is observed minus fitted. Positive means the model underpredicted the observation; negative means it overpredicted. An influential point changes the fitted model noticeably when removed.",
        "Phần dư bằng quan sát trừ giá trị khớp. Dương nghĩa là dự báo thấp hơn quan sát; âm nghĩa là dự báo cao hơn. Điểm ảnh hưởng làm đường khớp đổi đáng kể khi bỏ nó.",
      ),
      p(
        "Plot residuals against fitted values and note scale, shape and unusual points. A curve suggests missed structure; a widening fan suggests the variability changes across predictions.",
        "Vẽ phần dư theo giá trị khớp và xem độ phân tán, hình dạng và điểm lạ. Đường cong gợi ý bỏ sót cấu trúc; dạng loa rộng dần gợi ý biến động thay đổi theo dự báo.",
      ),
      p(
        "If a trip takes 29 minutes and the model predicts 23, residual = +6 minutes. A large residual warrants checking the route event, not automatic deletion.",
        "Nếu chuyến đi mất 29 phút và mô hình dự báo 23, phần dư = +6 phút. Phần dư lớn cần kiểm tra sự kiện của chuyến đi, không tự động xóa.",
      ),
      p(
        "A small residual at an extreme predictor value can coexist with high influence: the point may have pulled the line toward itself.",
        "Phần dư nhỏ tại giá trị biến giải thích cực trị vẫn có thể đi cùng ảnh hưởng lớn: điểm đó có thể đã kéo đường khớp về phía mình.",
      ),
      p(
        "At long distances, residuals consistently become positive even for verified records.",
        "Ở quãng đường xa, phần dư dương một cách hệ thống dù bản ghi đã được xác minh.",
      ),
      p(
        "Investigate whether the functional form misses a long-distance effect.",
        "Kiểm tra dạng hàm có bỏ sót hiệu ứng ở quãng xa hay không.",
      ),
      p(
        "Conclude the residuals are proof of data entry errors.",
        "Kết luận phần dư chứng minh có lỗi nhập dữ liệu.",
      ),
      p(
        "A consistent positive pattern means underprediction in that range. Compare a prespecified alternative on later or held-out routes before selecting it.",
        "Mẫu dương nhất quán nghĩa là dự báo thiếu ở khoảng đó. So phương án thay thế xác định trước trên tuyến về sau hoặc tập giữ lại rồi mới chọn.",
      ),
    ),
    topic(
      "partial-effect",
      p(
        "Multiple predictors and held-fixed comparisons",
        "Nhiều biến giải thích và so sánh giữ cố định",
      ),
      p(
        "Multiple regression uses several predictors. Its slope for one predictor is a conditional comparison that holds the included others fixed. It does not hold omitted variables fixed and is not automatically causal.",
        "Hồi quy bội dùng nhiều biến giải thích. Hệ số góc của một biến là so sánh có điều kiện giữ các biến đã đưa vào khác cố định. Nó không giữ cố định biến bị bỏ và không mặc nhiên là nhân quả.",
      ),
      p(
        "Name the baseline for indicators and the unit for every coefficient. Compare rows that differ in just one characteristic if the data actually have such comparisons.",
        "Ghi nhóm mốc của biến chỉ báo và đơn vị từng hệ số. So các dòng chỉ khác một đặc trưng nếu dữ liệu thực sự có so sánh đó.",
      ),
      p(
        "Predicted time is 10 + 0.5 × km + 8 × rush_hour, with rush_hour equal to 1 or 0. At 10 km, predictions are 15 minutes outside rush hour and 23 minutes during it.",
        "Dự báo thời gian là 10 + 0,5 × km + 8 × giờ_cao_điểm, với chỉ báo 1 hoặc 0. Tại 10 km, dự báo 15 phút ngoài giờ cao điểm và 23 phút trong giờ cao điểm.",
      ),
      p(
        "If long trips happen only in rush hour in your sample, the data do not support a reliable like-distance comparison at those distances.",
        "Nếu mẫu chỉ có chuyến xa vào giờ cao điểm, dữ liệu không hỗ trợ so đáng tin ở cùng quãng đường đối với nhóm xa.",
      ),
      p(
        "Using the fitted formula, compare two rush-hour trips at 10 km and 12 km.",
        "Dùng công thức trên, so hai chuyến đều giờ cao điểm ở 10 km và 12 km.",
      ),
      p(
        "Hold the rush-hour indicator fixed and apply the distance coefficient.",
        "Giữ chỉ báo giờ cao điểm cố định và áp dụng hệ số quãng đường.",
      ),
      p(
        "Add the 8-minute rush-hour effect to the difference.",
        "Cộng hiệu ứng giờ cao điểm 8 phút vào chênh lệch.",
      ),
      p(
        "The change is 0.5 × 2 = 1 minute. The identical rush-hour term cancels; it does not explain the difference between these trips.",
        "Chênh lệch là 0,5 × 2 = 1 phút. Hệ số giờ cao điểm giống nhau nên triệt tiêu; nó không giải thích chênh lệch hai chuyến.",
      ),
    ),
    topic(
      "validation-baseline",
      p(
        "Forecast evaluation and baseline models",
        "Đánh giá dự báo và mô hình mốc",
      ),
      p(
        "Training fit and out-of-sample accuracy answer different questions. A baseline is a simple forecast, such as the training mean, evaluated on the same held-out records and metric as the fitted model.",
        "Độ khớp huấn luyện và độ chính xác ngoài mẫu trả lời hai câu hỏi khác nhau. Mô hình mốc là dự báo đơn giản như trung bình tập huấn luyện, đánh giá cùng bản ghi giữ lại và chỉ số như mô hình khớp.",
      ),
      p(
        "Separate later data before fitting when predicting the future. Calculate mean absolute error (MAE) as average absolute observed-minus-predicted differences. Apply the same exclusion and scoring rules to both models.",
        "Tách dữ liệu về sau trước khi khớp nếu dự báo tương lai. Tính sai số tuyệt đối trung bình (MAE) là trung bình độ lớn quan sát trừ dự báo. Dùng cùng quy tắc loại và chấm cho hai mô hình.",
      ),
      p(
        "Holdout forecasts miss by −2, +4 and +3 minutes. Absolute errors are 2, 4 and 3, so MAE = 9/3 = 3 minutes. A baseline with MAE 4 has larger misses on this set.",
        "Dự báo trên tập giữ lại lệch −2, +4 và +3 phút. Sai số tuyệt đối là 2, 4 và 3, nên MAE = 9/3 = 3 phút. Mô hình mốc MAE 4 lệch lớn hơn trên tập này.",
      ),
      p(
        "Repeated tuning on the same holdout turns it into a validation set. Reserve another untouched test period to report final accuracy.",
        "Tinh chỉnh nhiều lần trên tập giữ lại biến nó thành tập xác thực. Giữ một kỳ kiểm tra chưa dùng để báo độ chính xác cuối.",
      ),
      p(
        "A regression beats the baseline on training but has holdout MAE 7 against the baseline's 5.",
        "Hồi quy tốt hơn mô hình mốc khi huấn luyện nhưng MAE trên tập giữ lại là 7 so với 5 của mốc.",
      ),
      p(
        "Use the baseline as the stronger predictor on this held-out metric, pending further validation.",
        "Xem mô hình mốc dự báo tốt hơn theo chỉ số giữ lại này, chờ kiểm chứng thêm.",
      ),
      p(
        "Choose the regression because it had the smallest training error.",
        "Chọn hồi quy vì nó có sai số huấn luyện nhỏ nhất.",
      ),
      p(
        "Repeat the comparison on a fresh, relevant period and inspect error by trip type. A small training error cannot establish better performance on new data.",
        "So lại trên kỳ mới phù hợp và xem sai số theo loại chuyến. Sai số huấn luyện nhỏ không chứng minh được hiệu quả tốt hơn trên dữ liệu mới.",
      ),
    ),
  ],
  [
    p(
      "A dispatcher predicts duration from distance but needs to explain which routes are consistently underpredicted.",
      "Điều phối viên dự báo thời gian từ quãng đường nhưng cần giải thích tuyến nào thường bị dự báo thiếu.",
    ),
    p(
      "Compute predicted and observed travel time differences with the sign retained.",
      "Tính chênh thời gian thực và dự báo có giữ dấu.",
    ),
    p(
      "Show the fitted equation, measured travel time, and residual. Flag situations outside the training distance range separately.",
      "Ghi phương trình khớp, thời gian đo và phần dư. Đánh dấu riêng tình huống ngoài khoảng quãng đường huấn luyện.",
    ),
  ],
  {
    name: p(
      "Trace a fitted line and residual",
      "Theo dõi đường khớp và phần dư",
    ),
    definition: p(
      "A fitted line converts a predictor into a prediction. A residual compares that number to the observed outcome on the same row.",
      "Đường khớp chuyển biến giải thích thành dự báo. Phần dư so số đó với kết quả quan sát ở cùng dòng.",
    ),
    labels: [
      p("Distance (km)", "Quãng đường (km)"),
      p("Slope (minutes/km)", "Hệ số góc (phút/km)"),
      p("Observed duration (minutes)", "Thời gian đo (phút)"),
      p("Residual (minutes)", "Phần dư (phút)"),
    ],
    rule: p(
      "For this illustration the fixed intercept is 12 minutes. Predict 12 + slope × distance, then subtract the prediction from the observed duration.",
      "Trong minh họa này hệ số chặn cố định là 12 phút. Dự báo 12 + hệ số góc × quãng đường, rồi lấy thời gian quan sát trừ dự báo.",
    ),
    interpretation: p(
      "A 20 km route at slope 0.4 is predicted at 20 minutes. An observed duration of 23 minutes gives residual +3, so the fitted line underpredicts here.",
      "Tuyến 20 km với hệ số góc 0,4 có dự báo 20 phút. Thời gian đo 23 phút cho phần dư +3, nên đường khớp dự báo thấp ở đây.",
    ),
    examples: [
      [20, 0.4, 23],
      [20, 0.4, 18],
      [15, 0.6, 27],
    ],
    calculate: (km, slope, observed) => observed - (12 + slope * km),
    samples: (i) => [5 + (i % 37), (3 + (i % 18)) / 10, 16 + (i % 53)],
  },
  {
    structuredReadings: true,
    reading: source(
      "12-introduction",
      p(
        "Review why regression preserves the distinction between explanatory and response variables.",
        "Ôn vì sao hồi quy phân biệt biến giải thích và biến đáp ứng.",
      ),
    ),
    workshops: [
      worksheet(
        "residual-sheet",
        p(
          "Build a residual column in a spreadsheet",
          "Lập cột phần dư trong bảng tính",
        ),
        p(
          "Enter distances (5, 10, 15, 20) and observed durations (13, 18, 18, 25). In the next column apply predicted duration = 12 + 0.4 × distance. Subtract the prediction from each actual, then calculate mean absolute error without rounding early.",
          "Nhập quãng đường (5, 10, 15, 20) và thời gian đo (13, 18, 18, 25). Ở cột kế áp dụng dự báo = 12 + 0,4 × quãng đường. Lấy thực tế trừ dự báo từng dòng rồi tính sai số tuyệt đối trung bình, không làm tròn sớm.",
        ),
        p(
          "Predictions: 14, 16, 18, 20 minutes. Residuals: −1, +2, 0, +5 minutes. Mean absolute error is (1 + 2 + 0 + 5)/4 = 2 minutes. The fourth record has the largest underprediction.",
          "Dự báo: 14, 16, 18, 20 phút. Phần dư: −1, +2, 0, +5 phút. Sai số tuyệt đối trung bình là (1 + 2 + 0 + 5)/4 = 2 phút. Dòng thứ tư bị dự báo thiếu nhiều nhất.",
        ),
        p(
          "The observation in the fourth row is corrected to 21 minutes. What is the new mean absolute error?",
          "Thời gian quan sát dòng thứ tư được sửa thành 21 phút. Sai số tuyệt đối trung bình mới là bao nhiêu?",
        ),
        p("1 minute", "1 phút"),
        [p("2 minutes", "2 phút"), p("0.5 minutes", "0,5 phút")],
      ),
    ],
  },
);

export const dataStatistics = [
  overview,
  probability,
  inference,
  regression,
] as const;
