import type { Section } from "./types";

export const foundations = {
  key: "foundations",
  title: [
    "Thinking like a finance researcher",
    "Tư duy như nhà nghiên cứu tài chính",
  ],
  lessons: [
    [
      "knowledge",
      ["What counts as evidence?", "Điều gì được xem là bằng chứng?"],
      [
        "Research is a transparent process for answering a question with evidence, not a collection of confident opinions. An observation is what you recorded; an inference is what you conclude from it. A research claim should state which observations support it, what assumptions connect the two, and what new evidence might change your conclusion.",
        "Nghiên cứu là quy trình minh bạch để trả lời câu hỏi bằng bằng chứng, không phải tập hợp ý kiến nói với sự tự tin. Quan sát là điều đã ghi nhận; suy luận là kết luận rút ra. Luận điểm cần nêu quan sát hỗ trợ, giả định nối quan sát với kết luận và bằng chứng mới nào có thể đổi kết luận.",
      ],
      [
        "A log shows more transactions after an e-wallet promotion. That establishes a before–after pattern in the observed records. It does not show that the promotion caused the increase: salary dates, a holiday, or onboarding of new merchants may also have changed.",
        "Nhật ký cho thấy giao dịch nhiều hơn sau khuyến mại ví điện tử. Điều đó xác lập mẫu trước–sau trong dữ liệu đã thấy. Nó không chứng minh khuyến mại gây tăng: ngày nhận lương, ngày lễ hoặc thêm điểm chấp nhận ví có thể đồng thời thay đổi.",
      ],
      ["Which is directly observed?", "Điều nào được quan sát trực tiếp?"],
      [
        [
          "Recorded transactions rose after the promotion",
          "Giao dịch ghi nhận tăng sau khuyến mại",
        ],
        [
          "The promotion caused the entire rise",
          "Khuyến mại gây toàn bộ mức tăng",
        ],
        [
          "Every customer now prefers the wallet",
          "Mọi khách hàng thích ví hơn",
        ],
      ],
    ],
    [
      "types",
      ["Describe, predict, or explain", "Mô tả, dự báo hay giải thích"],
      [
        "A descriptive study estimates what happened or how common something is. Prediction aims to generalize to new cases, judged on held-out data. Causal explanation asks what would change under a specified intervention. These aims can use similar data or models but demand different evidence. Strong prediction does not automatically identify a causal mechanism.",
        "Nghiên cứu mô tả ước tính điều đã xảy ra hoặc mức phổ biến. Dự báo nhằm khái quát sang trường hợp mới, đánh giá trên dữ liệu giữ lại. Giải thích nhân quả hỏi điều gì sẽ đổi khi có một can thiệp cụ thể. Các mục tiêu có thể dùng dữ liệu hay mô hình giống nhau nhưng cần bằng chứng khác nhau. Dự báo tốt không tự nhận diện cơ chế nhân quả.",
      ],
      [
        "Estimating the share of missed payments is description. Predicting next month's arrears is prediction. Asking whether an SMS reminder reduces arrears is a causal question; a credible randomized offer or another defensible comparison is needed.",
        "Ước tính tỷ lệ chậm trả là mô tả. Dự báo chậm trả tháng sau là dự báo. Hỏi tin nhắn nhắc hạn có làm giảm chậm trả không là câu hỏi nhân quả; cần phân bổ ngẫu nhiên đáng tin cậy hoặc phép so sánh có cơ sở khác.",
      ],
      [
        "Which question has a causal objective?",
        "Câu nào có mục tiêu nhân quả?",
      ],
      [
        [
          "Would offering a reminder change arrears?",
          "Gửi nhắc hạn có làm đổi tỷ lệ chậm trả không?",
        ],
        [
          "What share missed last month?",
          "Bao nhiêu phần trăm chậm trả tháng trước?",
        ],
        [
          "Which borrower is likely to miss next month?",
          "Ai có thể chậm trả tháng sau?",
        ],
      ],
    ],
    [
      "workflow",
      [
        "A research plan is a chain of decisions",
        "Kế hoạch nghiên cứu là chuỗi quyết định",
      ],
      [
        "Start with a phenomenon, define a question, read prior work, select a design, operationalize measures, obtain authorized evidence, analyze, and report. Iteration is normal, but mark which decisions were planned and which followed seeing results. A reproducible explanation names dates, units, transformations, software, and decision criteria.",
        "Bắt đầu từ hiện tượng, xác định câu hỏi, đọc nghiên cứu trước, chọn thiết kế, thao tác hóa đo lường, thu thập bằng chứng được phép, phân tích và báo cáo. Quay lại các bước là bình thường nhưng cần phân biệt quyết định dự kiến và quyết định sau khi thấy kết quả. Mô tả tái lập được ghi rõ thời gian, đơn vị, biến đổi, phần mềm và tiêu chí.",
      ],
      [
        "A student studying ATM access logs why rural branches were excluded before inspecting outcomes. When later changing the distance threshold, they document the reason and show results using both thresholds. The reader can distinguish an original design decision from a sensitivity check.",
        "Sinh viên nghiên cứu tiếp cận ATM ghi lý do loại chi nhánh nông thôn trước khi xem kết quả. Nếu sau đó đổi ngưỡng khoảng cách, sinh viên giải thích và trình bày kết quả ở cả hai ngưỡng. Người đọc phân biệt được quyết định thiết kế ban đầu với kiểm tra độ nhạy.",
      ],
      [
        "What makes the new calculation a useful sensitivity check?",
        "Điều gì làm phép tính mới trở thành kiểm tra độ nhạy hữu ích?",
      ],
      [
        [
          "Report results at both thresholds and why they were used",
          "Báo cáo kết quả ở hai ngưỡng và lý do chọn",
        ],
        ["Hide the original threshold", "Ẩn ngưỡng ban đầu"],
        ["Keep the most flattering result only", "Chỉ giữ kết quả đẹp nhất"],
      ],
    ],
    [
      "ethics",
      [
        "Consent, confidentiality, and evidence integrity",
        "Đồng thuận, bảo mật và liêm chính dữ liệu",
      ],
      [
        "Do not collect identifiable financial information merely because it is interesting. Confirm authorization and institutional ethics requirements, obtain informed consent where required, and minimize data collected. A pseudonymous ID is not anonymity if records can be linked back. Separate the key, restrict access, set retention, and avoid identifying subjects in reports.",
        "Không thu thông tin tài chính định danh chỉ vì thấy thú vị. Xác nhận thẩm quyền và yêu cầu đạo đức của cơ sở, xin đồng thuận có hiểu biết khi cần, và chỉ thu tối thiểu. Mã giả danh không phải ẩn danh nếu vẫn liên kết ngược được. Tách khóa, hạn chế truy cập, đặt thời hạn lưu và tránh nhận diện người tham gia trong báo cáo.",
      ],
      [
        "To test a lending-literacy questionnaire, use synthetic responses first. For a real survey, record broad income bands only if needed and do not request account numbers. Keep consent records out of the dataset shared with classmates. Report incompatible observations rather than removing them without an explicit rule.",
        "Để thử bảng hỏi hiểu biết vay vốn, trước hết dùng câu trả lời giả định. Với khảo sát thật, chỉ thu nhóm thu nhập rộng nếu cần và không hỏi số tài khoản. Không đưa hồ sơ đồng thuận vào bộ dữ liệu chia sẻ với lớp. Báo cáo quan sát không phù hợp thay vì xóa không có quy tắc công khai.",
      ],
      [
        "A classmate wants the original customer names to check a table. What is the first response?",
        "Bạn học muốn tên khách hàng gốc để kiểm tra bảng. Phản ứng đầu tiên là gì?",
      ],
      [
        [
          "Do not share names; verify using approved de-identified evidence",
          "Không chia sẻ tên; kiểm chứng bằng dữ liệu đã khử định danh được phép",
        ],
        ["Email the names without asking", "Gửi email tên ngay"],
        [
          "Rename the column and share everything",
          "Đổi tên cột rồi chia sẻ tất cả",
        ],
      ],
    ],
  ],
} satisfies Section;

export const design = {
  key: "design",
  title: [
    "Research questions, theory, and design",
    "Câu hỏi, lý thuyết và thiết kế nghiên cứu",
  ],
  lessons: [
    [
      "scope",
      [
        "Turn a broad topic into an answerable question",
        "Thu hẹp đề tài thành câu hỏi trả lời được",
      ],
      [
        "Name the population, unit, time window, comparison, and outcome before choosing a method. 'FinTech and banks' describes a setting, not a question. Feasibility belongs in design: a narrow question with obtainable evidence is better than an ambitious one with no observations.",
        "Nêu tổng thể, đơn vị, thời gian, phép so sánh và kết quả trước khi chọn phương pháp. 'FinTech và ngân hàng' chỉ là lĩnh vực chứ chưa phải câu hỏi. Tính khả thi thuộc thiết kế: câu hỏi hẹp có bằng chứng thu được tốt hơn câu hỏi lớn không có quan sát.",
      ],
      [
        "Replace 'Are apps good?' with 'Among students with smartphones at UEL who opened a wallet account this semester, how does the 30-day usage rate differ by exposure to onboarding support?' This is an association question unless the exposure was assigned credibly.",
        "Thay 'Ứng dụng có tốt không?' bằng 'Trong số sinh viên UEL có điện thoại thông minh và mở ví trong học kỳ này, tỷ lệ dùng trong 30 ngày khác ra sao theo việc có được hỗ trợ nhập môn?' Đây là câu hỏi liên hệ trừ khi việc nhận hỗ trợ được phân bổ đáng tin cậy.",
      ],
      [
        "What is the outcome in the revised question?",
        "Biến kết quả trong câu hỏi đã sửa là gì?",
      ],
      [
        ["Use within 30 days", "Sử dụng trong 30 ngày"],
        ["Smartphone ownership", "Sở hữu điện thoại thông minh"],
        ["Onboarding support", "Hỗ trợ nhập môn"],
      ],
    ],
    [
      "mechanism",
      [
        "Connect a mechanism to a testable expectation",
        "Nối cơ chế với kỳ vọng kiểm chứng được",
      ],
      [
        "Theory explains a mechanism; a hypothesis states an observable implication. Different mechanisms can predict the same pattern, so ask what observation would help distinguish them. An operational definition tells you how to measure the concept in this study. A plausible story alone does not replace a comparison or an identification assumption.",
        "Lý thuyết giải thích cơ chế; giả thuyết nêu hệ quả quan sát được. Nhiều cơ chế có thể dự đoán cùng mẫu nên cần hỏi quan sát nào giúp phân biệt. Định nghĩa thao tác nêu cách đo khái niệm trong nghiên cứu. Câu chuyện hợp lý không thay thế phép so sánh hay giả định nhận diện.",
      ],
      [
        "A budgeting prompt could improve savings through attention or by increasing confidence. Measure whether users open the budget page and whether confidence changes. If both rise, the study still cannot attribute impact to one mechanism without stronger evidence.",
        "Lời nhắc lập ngân sách có thể tăng tiết kiệm qua sự chú ý hoặc tự tin. Đo việc mở trang ngân sách và thay đổi tự tin. Nếu cả hai tăng, chưa thể quy tác động cho một cơ chế nếu thiếu bằng chứng mạnh hơn.",
      ],
      [
        "Which statement is a measurable hypothesis?",
        "Phát biểu nào là giả thuyết đo được?",
      ],
      [
        [
          "Prompt recipients open the budget page more often within 14 days",
          "Nhóm nhận nhắc mở trang ngân sách thường xuyên hơn trong 14 ngày",
        ],
        ["Attention is generally interesting", "Sự chú ý nói chung thú vị"],
        ["Apps will change everything", "Ứng dụng sẽ thay đổi mọi thứ"],
      ],
    ],
    [
      "literature",
      [
        "Synthesize literature, do not list papers",
        "Tổng hợp tài liệu thay vì liệt kê bài",
      ],
      [
        "A literature review compares explanations, measures, samples, and designs across papers. A useful gap is a consequential uncertainty, not simply a topic with no identical title. Use an evidence matrix with question, setting, sample, method, findings, limitations, and relevance. Organize the review around disagreements and what your design can adjudicate.",
        "Tổng quan so sánh giải thích, thước đo, mẫu và thiết kế giữa các bài. Khoảng trống hữu ích là một bất định có hệ quả, không chỉ là chưa có tiêu đề giống hệt. Lập ma trận gồm câu hỏi, bối cảnh, mẫu, phương pháp, phát hiện, giới hạn và liên quan. Tổ chức tổng quan theo bất đồng và điều thiết kế của bạn có thể phân định.",
      ],
      [
        "Two papers report opposite links between digital banking and inclusion. One counts active users in cities; the other asks rural households whether they ever registered. The outcomes and populations differ. A synthesis explains why those findings need not contradict each other and proposes a harmonized definition.",
        "Hai bài nêu liên hệ trái chiều giữa ngân hàng số và bao trùm. Một bài đếm người dùng hoạt động ở đô thị; bài kia hỏi hộ nông thôn từng đăng ký chưa. Kết quả và tổng thể khác nhau. Tổng hợp giải thích vì sao hai kết quả chưa chắc mâu thuẫn và đề xuất định nghĩa thống nhất.",
      ],
      [
        "What should you compare first when results appear inconsistent?",
        "Khi kết quả có vẻ trái nhau, cần so điều gì trước?",
      ],
      [
        [
          "Definitions of outcomes, populations, and designs",
          "Định nghĩa kết quả, tổng thể và thiết kế",
        ],
        ["Only citation counts", "Chỉ số lượt trích dẫn"],
        ["Only the authors' institutions", "Chỉ cơ quan tác giả"],
      ],
    ],
    [
      "comparison",
      [
        "Choose a comparison that can answer the question",
        "Chọn phép so sánh trả lời được câu hỏi",
      ],
      [
        "The counterfactual is what would have happened to the same units without the exposure. It is unobserved. A credible design tries to approximate it, for example by random assignment, credible variation in timing, or careful comparison with pretrends and documented conditions. Control variables alone do not verify comparability.",
        "Phản thực là điều sẽ xảy ra với cùng đơn vị nếu không có tác động. Không quan sát được nó. Thiết kế tốt tìm cách xấp xỉ, ví dụ phân bổ ngẫu nhiên, biến thiên thời điểm đáng tin cậy hoặc so sánh cẩn thận xu hướng trước can thiệp và điều kiện đã ghi. Có biến kiểm soát không tự chứng minh nhóm so sánh được.",
      ],
      [
        "Comparing voluntary users with nonusers mixes the app with self-selection. Randomize invitations and compare everyone by assigned invitation, even those who never install. That estimates the effect of being offered access in the study population, not the effect of actual app use for everyone.",
        "So người tự chọn dùng với người không dùng trộn tác động ứng dụng với tự lựa chọn. Phân ngẫu nhiên lời mời và so theo nhóm được chỉ định, kể cả người không cài. Điều này ước tính tác động của được mời trong tổng thể nghiên cứu, không phải tác động dùng thực tế cho mọi người.",
      ],
      [
        "Which estimand matches comparing by assigned invitation?",
        "Đại lượng cần ước lượng nào phù hợp khi so theo lời mời được chỉ định?",
      ],
      [
        ["Effect of being offered access", "Tác động được mời tiếp cận"],
        ["Effect of usage on everyone", "Tác động sử dụng trên mọi người"],
        ["No estimand can be defined", "Không thể định nghĩa đại lượng"],
      ],
    ],
  ],
} satisfies Section;

export const measurement = {
  key: "measurement",
  title: [
    "Measurement, sampling, and data collection",
    "Đo lường, lấy mẫu và thu thập dữ liệu",
  ],
  lessons: [
    [
      "levels",
      ["Pick the right level of measurement", "Chọn đúng thang đo"],
      [
        "Nominal variables are categories without inherent order. Ordinal values can be ranked but gaps are not guaranteed equal. Interval scales have meaningful differences but no meaningful absolute zero; ratio scales also support ratios. A database's numeric encoding does not change what the categories mean.",
        "Biến định danh là nhóm không có thứ tự tự nhiên. Giá trị thứ bậc sắp xếp được nhưng khoảng cách chưa chắc bằng nhau. Thang khoảng có chênh lệch có nghĩa nhưng không có gốc không tuyệt đối; thang tỷ lệ còn cho phép so tỷ số. Mã số trong cơ sở dữ liệu không đổi ý nghĩa nhóm.",
      ],
      [
        "Bank types coded 1, 2, and 3 are nominal: their mean is meaningless. A single satisfaction item from 'strongly disagree' to 'strongly agree' is ordinal. Account maturity in months is ratio; 24 months is twice 12 months.",
        "Loại ngân hàng mã 1, 2, 3 là định danh, lấy trung bình vô nghĩa. Một câu hài lòng từ 'rất không đồng ý' đến 'rất đồng ý' là thứ bậc. Kỳ hạn theo tháng là tỷ lệ; 24 tháng gấp đôi 12 tháng.",
      ],
      ["Which example is ordinarily ordinal?", "Ví dụ nào thường là thứ bậc?"],
      [
        ["A single five-level agreement item", "Một câu mức độ đồng ý năm bậc"],
        ["Bank branch identifier", "Mã chi nhánh"],
        ["Loan maturity in months", "Kỳ hạn vay theo tháng"],
      ],
    ],
    [
      "validity",
      ["Reliability is not validity", "Độ tin cậy không phải độ giá trị"],
      [
        "Reliability is consistency under appropriate repeated measurements. Validity asks whether a measure supports the interpretation you want. A proxy can be reliable and still miss the construct. Pilot ambiguous items, document the reference period, and test whether the measure works similarly across relevant groups.",
        "Độ tin cậy là mức nhất quán qua đo lặp thích hợp. Độ giá trị hỏi thước đo có hỗ trợ cách diễn giải mong muốn không. Biến đại diện có thể nhất quán nhưng lệch khái niệm. Thử trước câu mơ hồ, ghi thời gian tham chiếu và kiểm tra thước đo có hoạt động tương tự giữa các nhóm không.",
      ],
      [
        "An app records opens precisely, but students may open and immediately close without conducting a transaction. App opens are valid for a narrow engagement metric, not necessarily transaction adoption. Define adoption as at least one completed eligible transaction within 30 days and document what 'eligible' excludes.",
        "Ứng dụng ghi lần mở chính xác, nhưng sinh viên có thể mở rồi tắt mà không giao dịch. Lần mở phù hợp làm chỉ số tương tác hẹp, chưa chắc đo chấp nhận giao dịch. Định nghĩa chấp nhận là có ít nhất một giao dịch đủ điều kiện hoàn tất trong 30 ngày và nêu điều kiện loại trừ.",
      ],
      [
        "Precise app-open data prove which claim?",
        "Dữ liệu mở ứng dụng chính xác hỗ trợ phát biểu nào?",
      ],
      [
        [
          "How often the app was opened in observed logs",
          "Tần suất mở ứng dụng trong nhật ký quan sát",
        ],
        [
          "Every open was a completed transaction",
          "Mỗi lần mở là một giao dịch hoàn tất",
        ],
        [
          "All users had equal access",
          "Mọi người dùng có khả năng tiếp cận như nhau",
        ],
      ],
    ],
    [
      "sampling",
      [
        "Separate the target population from the sample",
        "Tách tổng thể mục tiêu khỏi mẫu",
      ],
      [
        "The population is whom the claim concerns. The sampling frame is the accessible list or mechanism for reaching units. Probability sampling gives known inclusion chances under its design; a convenience sample rarely supports precise population claims. Even a random draw can suffer nonresponse or coverage bias.",
        "Tổng thể là đối tượng luận điểm hướng đến. Khung mẫu là danh sách hay cơ chế tiếp cận được. Lấy mẫu xác suất có xác suất được chọn biết trước theo thiết kế; mẫu thuận tiện hiếm khi cho suy luận tổng thể chính xác. Ngay cả rút ngẫu nhiên cũng có thể lệch do không phản hồi hoặc thiếu bao phủ.",
      ],
      [
        "An online wallet satisfaction survey posted in a fan group may miss people who stopped using the app. Increasing replies from 100 to 1,000 reduces noise in that respondent group but does not repair missing former users. A stratified sample of current and former users could help if authorized.",
        "Khảo sát hài lòng ví đăng trong nhóm người hâm mộ có thể bỏ người đã ngừng dùng. Tăng phản hồi từ 100 lên 1.000 giảm nhiễu trong nhóm trả lời nhưng không bù người dùng cũ bị thiếu. Nếu được phép, mẫu phân tầng người hiện dùng và đã ngừng có thể tốt hơn.",
      ],
      [
        "Which limitation is not fixed by more replies from the same fan group?",
        "Tăng phản hồi từ cùng nhóm người hâm mộ không sửa giới hạn nào?",
      ],
      [
        ["Former users are not reached", "Không tiếp cận người dùng cũ"],
        ["The number of responses stays at 100", "Số trả lời vẫn 100"],
        ["No subgroup can be tabulated", "Không thể lập bảng nhóm nào"],
      ],
    ],
    [
      "sources",
      [
        "Build a codebook before cleaning",
        "Lập từ điển dữ liệu trước khi làm sạch",
      ],
      [
        "Primary data are collected for your study; secondary data come from existing sources. Record provenance, permission, observation unit, dates, currency, units, missing codes, and transformations. Keep raw data read-only and create a documented analysis copy. Distinguish true zero from missing and not applicable.",
        "Dữ liệu sơ cấp thu cho nghiên cứu của bạn; thứ cấp đến từ nguồn có sẵn. Ghi xuất xứ, quyền dùng, đơn vị quan sát, thời gian, tiền tệ, đơn vị đo, mã thiếu và biến đổi. Giữ dữ liệu gốc chỉ đọc và tạo bản phân tích có nhật ký. Tách số không thật khỏi thiếu và không áp dụng.",
      ],
      [
        "Bank financial statements may report figures in million or billion VND, with fiscal-year definitions. Do not merge blindly by bank name and year. Normalize units and identifiers first, note restatements, and record which source version produced the table.",
        "Báo cáo tài chính có thể dùng triệu hoặc tỷ đồng và quy ước năm tài khóa. Không ghép tùy tiện bằng tên ngân hàng và năm. Chuẩn hóa đơn vị và mã trước, chú thích điều chỉnh hồi tố và ghi phiên bản nguồn dùng tạo bảng.",
      ],
      [
        "A blank loan amount means not recorded. How should you encode it?",
        "Ô số tiền vay trống nghĩa là chưa ghi. Mã thế nào?",
      ],
      [
        ["As missing, not as zero", "Là thiếu, không phải không"],
        ["As zero so totals are easier", "Là không để dễ cộng"],
        ["As the next row's amount", "Là số của dòng kế tiếp"],
      ],
    ],
  ],
} satisfies Section;

export const methods = {
  key: "methods",
  title: [
    "Qualitative, quantitative, and mixed methods",
    "Phương pháp định tính, định lượng và hỗn hợp",
  ],
  lessons: [
    [
      "method-choice",
      ["Question first, method second", "Chọn câu hỏi trước, phương pháp sau"],
      [
        "Qualitative inquiry can reveal mechanisms, meanings, and processes; quantitative inquiry can estimate distributions, relationships, and specified effects. Neither is defined by whether software is used. Select a method because its evidence can answer the question, then state what it cannot establish.",
        "Định tính có thể khám phá cơ chế, ý nghĩa và quá trình; định lượng có thể ước tính phân phối, liên hệ và tác động đã định nghĩa. Không phương pháp nào được định nghĩa bằng việc có dùng phần mềm hay không. Chọn cách vì bằng chứng trả lời được câu hỏi rồi nêu giới hạn.",
      ],
      [
        "To understand why mobile banking onboarding fails, observe navigation and interview users. To estimate how often each obstacle occurs, survey a defined sample using items informed by those interviews. To show a redesigned screen caused a change, use a design that supports a causal comparison.",
        "Muốn hiểu vì sao mở tài khoản số thất bại, quan sát thao tác và phỏng vấn. Muốn ước tính từng trở ngại phổ biến ra sao, khảo sát mẫu xác định bằng câu hỏi từ phỏng vấn. Muốn chứng minh màn hình mới gây thay đổi, dùng thiết kế hỗ trợ so sánh nhân quả.",
      ],
      [
        "For an early exploratory question about why users stop, which is useful?",
        "Với câu hỏi khám phá ban đầu vì sao người dùng bỏ, cách nào hữu ích?",
      ],
      [
        [
          "Think-aloud observation and interviews",
          "Quan sát vừa thao tác vừa nói và phỏng vấn",
        ],
        [
          "Infer reasons from total signups alone",
          "Suy lý do chỉ từ tổng đăng ký",
        ],
        [
          "Rank the banks and infer reasons",
          "Xếp hạng ngân hàng rồi suy nguyên nhân",
        ],
      ],
    ],
    [
      "qual-design",
      [
        "Interviews, focus groups, and case studies",
        "Phỏng vấn, thảo luận nhóm và nghiên cứu tình huống",
      ],
      [
        "Semi-structured interviews use shared prompts and room for follow-up. Focus groups show how views interact, but dominant voices and privacy problems can distort evidence. Case studies combine evidence within a bounded case such as one bank's migration. Select cases for informative contrasts and report recruitment and setting.",
        "Phỏng vấn bán cấu trúc có câu hỏi chung và phần hỏi sâu linh hoạt. Thảo luận nhóm cho thấy ý kiến tương tác nhưng người áp đảo và bảo mật có thể làm lệch. Nghiên cứu tình huống kết hợp bằng chứng trong một ca có ranh giới, như một ngân hàng chuyển hệ thống. Chọn ca có tương phản hữu ích và báo cáo tuyển người cùng bối cảnh.",
      ],
      [
        "Ask 'Walk me through the last transfer you abandoned' instead of 'Wouldn't you agree the interface is confusing?' For sensitive arrears experiences, a private interview may fit better than a group. Record participant permission and distinguish their report from your interpretation.",
        "Hỏi 'Hãy kể lần chuyển tiền gần nhất bạn đã bỏ dở' thay vì 'Bạn có đồng ý giao diện khó hiểu không?' Với trải nghiệm chậm trả nhạy cảm, phỏng vấn riêng có thể phù hợp hơn nhóm. Ghi đồng thuận và phân biệt lời kể khỏi diễn giải.",
      ],
      ["Which is less leading?", "Câu nào ít dẫn dắt hơn?"],
      [
        [
          "Tell me what happened before you stopped",
          "Hãy kể điều xảy ra trước khi bạn dừng",
        ],
        [
          "Why did the confusing app make you quit?",
          "Vì sao ứng dụng khó hiểu khiến bạn bỏ?",
        ],
        [
          "Everyone dislikes it; do you too?",
          "Ai cũng ghét; bạn cũng vậy chứ?",
        ],
      ],
    ],
    [
      "coding",
      ["From notes to codes and themes", "Từ ghi chép đến mã và chủ đề"],
      [
        "A code labels an excerpt with a defined meaning; a theme summarizes a pattern relevant to the question. Build a codebook with criteria and examples, compare cases including negative instances, and retain analytic memos. More excerpts with a code do not automatically establish prevalence in the population.",
        "Mã gắn nhãn đoạn dữ liệu theo ý nghĩa xác định; chủ đề tóm tắt mẫu liên quan câu hỏi. Lập sổ mã với tiêu chí và ví dụ, so ca kể cả ngoại lệ và lưu ghi chú phân tích. Nhiều trích đoạn mang mã không tự chứng minh mức phổ biến trong tổng thể.",
      ],
      [
        "'The transfer fee was too high' fits price barrier; 'I did not know the fee until the last step' fits transparency concern. An excerpt can contain both. Keep them distinct to see whether policy should change price, disclosure, or both.",
        "'Phí chuyển quá cao' hợp rào cản giá; 'Tôi không biết phí đến bước cuối' hợp vấn đề minh bạch. Cùng đoạn có thể có cả hai. Tách mã để xem nên đổi giá, công bố phí hay cả hai.",
      ],
      [
        "Which code best fits 'I saw the charge only after confirming'?",
        "Mã nào hợp nhất với 'Tôi chỉ thấy phí sau khi xác nhận'?",
      ],
      [
        ["Transparency concern", "Vấn đề minh bạch"],
        ["High price necessarily", "Chắc chắn giá cao"],
        ["No experience with transfers", "Không từng chuyển tiền"],
      ],
    ],
    [
      "mixing",
      [
        "Integrate evidence rather than stapling results together",
        "Tích hợp bằng chứng thay vì ghép cơ học",
      ],
      [
        "An exploratory sequential study uses qualitative findings to develop quantitative measures. An explanatory sequential study follows a quantitative result with targeted qualitative investigation. In a convergent design, compare streams deliberately. Agreement can strengthen an interpretation; disagreement can reveal measurement, sampling, or timing differences.",
        "Thiết kế tuần tự khám phá dùng phát hiện định tính để phát triển thước đo định lượng. Tuần tự giải thích theo sau kết quả định lượng bằng nghiên cứu định tính có chủ đích. Thiết kế hội tụ chủ động so hai luồng. Nhất trí có thể củng cố diễn giải; bất đồng có thể lộ khác biệt đo lường, lấy mẫu hoặc thời gian.",
      ],
      [
        "A survey reports trust is high; interviews reveal people trust transaction execution but distrust long-term data use. The streams are not necessarily contradictory. Split the construct and retest the measurement rather than discard the interviews.",
        "Khảo sát nói tin cậy cao; phỏng vấn cho thấy người dùng tin thực hiện giao dịch nhưng không tin việc dùng dữ liệu lâu dài. Hai luồng chưa chắc mâu thuẫn. Tách khái niệm và kiểm tra lại đo lường thay vì bỏ phỏng vấn.",
      ],
      [
        "What is an example of exploratory sequential design?",
        "Ví dụ nào là tuần tự khám phá?",
      ],
      [
        [
          "Use interviews to develop a later questionnaire",
          "Dùng phỏng vấn xây bảng hỏi sau",
        ],
        ["Ignore findings from interviews", "Bỏ phát hiện phỏng vấn"],
        [
          "Run two studies with no plan to connect findings",
          "Làm hai nghiên cứu không có kế hoạch nối kết",
        ],
      ],
    ],
  ],
} satisfies Section;
