import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";

export type Judgment = readonly [
  term: Bilingual,
  evidence: Bilingual,
  response: Bilingual,
  trap: Bilingual,
];

export const judgments = {
  foundations: [
    [
      ["Descriptive objective", "Mục tiêu mô tả"],
      [
        "A bank wants the fraction of its borrowers who repaid on time last quarter.",
        "Ngân hàng muốn tỷ lệ người vay trả đúng hạn quý trước.",
      ],
      [
        "Describe the outcome among eligible observations.",
        "Mô tả kết quả trong quan sát đủ điều kiện.",
      ],
      [
        "Call the observed fraction a causal effect.",
        "Gọi tỷ lệ quan sát là tác động nhân quả.",
      ],
    ],
    [
      ["Prediction", "Dự báo"],
      [
        "A model flags accounts likely to miss a payment next month.",
        "Mô hình đánh dấu tài khoản có thể chậm trả tháng sau.",
      ],
      [
        "Validate on a later period that was not used for fitting.",
        "Kiểm định trên kỳ sau không dùng khớp mô hình.",
      ],
      [
        "Report only performance on the training sample.",
        "Chỉ báo cáo hiệu năng trên mẫu huấn luyện.",
      ],
    ],
    [
      ["Counterfactual", "Phản thực"],
      [
        "A lender asks whether offering a reminder changes behavior.",
        "Bên cho vay hỏi việc mời nhận lời nhắc làm đổi hành vi không.",
      ],
      [
        "Define what comparable observations without the offer would represent.",
        "Định nghĩa quan sát so sánh không có lời mời đại diện cho điều gì.",
      ],
      [
        "Treat all before-after variation as the offer's effect.",
        "Coi mọi chênh trước–sau là tác động của lời mời.",
      ],
    ],
    [
      ["Consent", "Đồng thuận"],
      [
        "A student proposes new interviews on sensitive money experiences.",
        "Sinh viên đề xuất phỏng vấn mới về trải nghiệm tiền bạc nhạy cảm.",
      ],
      [
        "Obtain the required approval and explain voluntary participation before recording.",
        "Xin phê duyệt cần thiết và giải thích tham gia tự nguyện trước ghi âm.",
      ],
      [
        "Record first and obtain permission only if asked.",
        "Ghi âm trước và chỉ xin phép nếu bị hỏi.",
      ],
    ],
    [
      ["Data minimization", "Tối thiểu hóa dữ liệu"],
      [
        "A simple adoption survey does not require identity or account numbers.",
        "Khảo sát chấp nhận đơn giản không cần danh tính hay số tài khoản.",
      ],
      [
        "Collect only the approved fields needed for the question.",
        "Chỉ thu trường được phép và cần cho câu hỏi.",
      ],
      [
        "Collect actual account numbers just in case.",
        "Thu số tài khoản thật để phòng lúc cần.",
      ],
    ],
    [
      ["Transparent revision", "Sửa đổi minh bạch"],
      [
        "After seeing results, a researcher changes an eligibility threshold.",
        "Sau khi xem kết quả, nhà nghiên cứu đổi ngưỡng đủ điều kiện.",
      ],
      [
        "Document the change and compare the results under both thresholds.",
        "Ghi thay đổi và so kết quả theo cả hai ngưỡng.",
      ],
      [
        "Erase the initial threshold from the record.",
        "Xóa ngưỡng ban đầu khỏi hồ sơ.",
      ],
    ],
  ],
  design: [
    [
      ["Unit of analysis", "Đơn vị phân tích"],
      [
        "The proposed dataset has several transactions per borrower, but the question concerns borrower-month behavior.",
        "Dữ liệu có nhiều giao dịch mỗi người vay nhưng câu hỏi về hành vi người vay–tháng.",
      ],
      [
        "Specify borrower-month as the analysis unit and define aggregation.",
        "Nêu người vay–tháng là đơn vị và định nghĩa cách tổng hợp.",
      ],
      [
        "Treat transactions and borrower-months as interchangeable.",
        "Coi giao dịch và người vay–tháng thay thế được.",
      ],
    ],
    [
      ["Feasible question", "Câu hỏi khả thi"],
      [
        "A one-semester project has access only to public filings from a few listed banks.",
        "Dự án một học kỳ chỉ có báo cáo công khai của vài ngân hàng niêm yết.",
      ],
      [
        "Narrow the question and population to evidence actually available.",
        "Thu hẹp câu hỏi và tổng thể theo bằng chứng có được.",
      ],
      [
        "Promise an estimate about all private consumers.",
        "Hứa ước tính cho mọi khách hàng cá nhân.",
      ],
    ],
    [
      ["Operational definition", "Định nghĩa thao tác"],
      [
        "The proposal uses the word 'adoption' without saying what is recorded.",
        "Đề cương dùng từ 'chấp nhận' mà không nói ghi nhận gì.",
      ],
      [
        "Define an eligible recorded action and its measurement window.",
        "Định nghĩa hành động đủ điều kiện và cửa sổ đo.",
      ],
      [
        "Use a catchy title instead of defining the outcome.",
        "Dùng tiêu đề hấp dẫn thay định nghĩa kết quả.",
      ],
    ],
    [
      ["Mechanism", "Cơ chế"],
      [
        "Two theories predict higher uptake: easier enrollment and greater trust.",
        "Hai lý thuyết dự đoán chấp nhận tăng: đăng ký dễ hơn và tin cậy hơn.",
      ],
      [
        "Identify additional evidence that can distinguish the explanations.",
        "Nêu bằng chứng bổ sung phân biệt hai giải thích.",
      ],
      [
        "Declare the more popular explanation proven by uptake alone.",
        "Tuyên bố giải thích phổ biến hơn được chứng minh chỉ từ chấp nhận.",
      ],
    ],
    [
      ["Evidence synthesis", "Tổng hợp bằng chứng"],
      [
        "Two relevant papers appear to disagree but use different uptake measures.",
        "Hai bài có vẻ trái nhau nhưng đo chấp nhận khác.",
      ],
      [
        "Compare outcome definitions, population and study design before interpreting.",
        "So định nghĩa kết quả, tổng thể và thiết kế rồi diễn giải.",
      ],
      [
        "Average their conclusions without checking the measures.",
        "Lấy trung bình kết luận mà không kiểm thước đo.",
      ],
    ],
    [
      ["Selection bias", "Lệch tự chọn"],
      [
        "Users voluntarily opt into a financial app and already differ from nonusers.",
        "Người dùng tự chọn dùng ứng dụng và đã khác nhóm không dùng.",
      ],
      [
        "Recognize selection; strengthen the comparison or restrict the claim.",
        "Nhận ra tự chọn; cải thiện so sánh hoặc thu hẹp phát biểu.",
      ],
      [
        "Assume the groups were randomly assigned.",
        "Giả định hai nhóm được phân ngẫu nhiên.",
      ],
    ],
  ],
  search: [
    [
      ["Synonym block", "Khối từ đồng nghĩa"],
      [
        "Relevant sources spell the same concept 'e-wallet', 'mobile wallet', or another equivalent.",
        "Các nguồn viết cùng khái niệm 'e-wallet', 'mobile wallet' hay biến thể tương đương.",
      ],
      [
        "Broaden the concept in a supported advanced query using OR between synonyms.",
        "Mở rộng khái niệm trong tìm nâng cao bằng OR giữa các từ.",
      ],
      [
        "Require every synonym in every article.",
        "Buộc mỗi bài có đủ tất cả từ đồng nghĩa.",
      ],
    ],
    [
      ["Forward citation search", "Lần trích dẫn xuôi"],
      [
        "You have one known article and want later research that cites it.",
        "Có một bài đã biết và muốn tìm nghiên cứu sau trích dẫn.",
      ],
      [
        "Use a cited-by list and check the relevant citing records.",
        "Dùng mục được trích dẫn bởi rồi kiểm tra bài trích liên quan.",
      ],
      [
        "Use only references cited by the original paper.",
        "Chỉ dùng tài liệu mà bài gốc trích dẫn.",
      ],
    ],
    [
      ["Supplementary index", "Chỉ mục bổ sung"],
      [
        "One broad search returned few local-language or economics working papers.",
        "Tìm rộng một nơi cho ít bài tiếng Việt hoặc bản thảo kinh tế.",
      ],
      [
        "Add a discipline or local-language search in an appropriate index.",
        "Tìm bổ sung theo ngành hoặc tiếng Việt trong chỉ mục phù hợp.",
      ],
      [
        "Declare that there is no relevant research.",
        "Kết luận không có nghiên cứu liên quan.",
      ],
    ],
    [
      ["Version reconciliation", "Đối chiếu phiên bản"],
      [
        "Two hits have similar titles: a working paper and a later journal article.",
        "Hai kết quả gần tên: bản thảo và bài tạp chí sau đó.",
      ],
      [
        "Check authors, identifiers, methods and results before linking the versions.",
        "Kiểm tác giả, mã, phương pháp và kết quả trước khi nối phiên bản.",
      ],
      [
        "Count both as independent studies without comparison.",
        "Đếm cả hai là nghiên cứu độc lập mà không đối chiếu.",
      ],
    ],
    [
      ["Discovery log", "Nhật ký tìm"],
      [
        "Another student needs to repeat your database search next week.",
        "Sinh viên khác muốn lặp tìm cơ sở tuần sau.",
      ],
      [
        "Record exact query, engine, fields, filters, date and export criteria.",
        "Ghi nguyên truy vấn, công cụ, trường, bộ lọc, ngày và tiêu chí xuất.",
      ],
      [
        "Record only three titles you happened to remember.",
        "Chỉ ghi ba tiêu đề bạn nhớ.",
      ],
    ],
    [
      ["Eligibility screening", "Sàng lọc đủ điều kiện"],
      [
        "A paper mentions wallets but its outcome is retailer server downtime, outside your adoption criteria.",
        "Một bài nhắc đến ví nhưng kết quả là lỗi máy chủ bán lẻ, ngoài tiêu chí chấp nhận.",
      ],
      [
        "Exclude it under the documented outcome rule and retain the reason.",
        "Loại theo tiêu chí kết quả đã ghi và lưu lý do.",
      ],
      [
        "Include it because any keyword match qualifies.",
        "Tính vào vì mọi bài trùng từ khóa đều đủ.",
      ],
    ],
  ],
  endnote: [
    [
      ["Library storage", "Lưu thư viện"],
      [
        "A desktop .enl is about to be moved but its accompanying .Data folder would be left behind.",
        "Sắp chuyển .enl desktop nhưng thư mục .Data kèm theo bị bỏ lại.",
      ],
      [
        "Move the matching library files together or use a tested compressed copy.",
        "Chuyển các tệp thư viện cùng nhau hoặc dùng bản nén đã thử.",
      ],
      [
        "Move only the .enl and assume all attachments follow.",
        "Chỉ chuyển .enl và nghĩ mọi tệp đi theo.",
      ],
    ],
    [
      ["RIS import", "Nhập RIS"],
      [
        "A database export contains RIS records for articles and reports.",
        "Tệp xuất cơ sở chứa RIS cho bài tạp chí và báo cáo.",
      ],
      [
        "Use the correct RIS filter and verify record types and metadata afterward.",
        "Dùng đúng bộ lọc RIS rồi kiểm loại và siêu dữ liệu.",
      ],
      [
        "Treat every imported item as a journal article.",
        "Coi mọi mục nhập là bài tạp chí.",
      ],
    ],
    [
      ["Duplicate review", "Rà bản trùng"],
      [
        "Two records describe the same article; one has accurate pages and the other a useful note.",
        "Hai mục mô tả cùng bài; một có trang đúng, một có ghi chú hữu ích.",
      ],
      [
        "Verify identity and preserve the note when retaining the accurate record.",
        "Xác minh trùng và giữ ghi chú khi chọn bản có trường đúng.",
      ],
      [
        "Delete the more complete record without checking.",
        "Xóa bản đầy đủ hơn mà không kiểm.",
      ],
    ],
    [
      ["Word field editing", "Sửa trường Word"],
      [
        "The citation in Word should add a page locator; it is linked to EndNote.",
        "Trích dẫn Word còn liên kết với EndNote và cần thêm số trang.",
      ],
      [
        "Use the citation-management command to add the locator.",
        "Dùng lệnh quản lý trích dẫn thêm vị trí trang.",
      ],
      [
        "Overwrite the rendered citation by typing inside the field.",
        "Gõ đè chữ đang hiển thị trong trường.",
      ],
    ],
    [
      ["Metadata correction", "Sửa siêu dữ liệu"],
      [
        "An author is misspelled in the bibliography and in the underlying library record.",
        "Tên tác giả sai trong thư mục và bản ghi thư viện gốc.",
      ],
      [
        "Correct the library record and update the generated bibliography.",
        "Sửa bản ghi thư viện và cập nhật thư mục tự sinh.",
      ],
      [
        "Delete the Word bibliography and type a separate list.",
        "Xóa thư mục Word rồi gõ một danh sách khác.",
      ],
    ],
    [
      ["Submission copy", "Bản nộp"],
      [
        "A journal requests a plain-text Word file but revisions are expected.",
        "Tạp chí yêu cầu tệp Word thuần văn bản nhưng sẽ còn sửa.",
      ],
      [
        "Flatten only a separate copy and keep the original field-linked master.",
        "Chỉ làm phẳng bản sao và giữ bản chính còn trường.",
      ],
      [
        "Remove fields from the only master document.",
        "Xóa trường khỏi bản chính duy nhất.",
      ],
    ],
  ],
  measurement: [
    [
      ["Nominal scale", "Thang định danh"],
      [
        "A bank code uses numbers with no relation to size or rank.",
        "Mã ngân hàng dùng số không liên quan quy mô hay thứ hạng.",
      ],
      [
        "Treat the code as a label and summarize meaningful category counts.",
        "Xem mã là nhãn rồi tóm tắt số lượng nhóm có ý nghĩa.",
      ],
      [
        "Average the code values to estimate a typical bank.",
        "Lấy trung bình mã để ước tính ngân hàng điển hình.",
      ],
    ],
    [
      ["Ordinal scale", "Thang thứ bậc"],
      [
        "One survey question has five ordered levels of agreement.",
        "Một câu khảo sát có năm mức đồng ý có thứ tự.",
      ],
      [
        "Recognize the order without assuming known equal gaps.",
        "Thừa nhận thứ tự nhưng không giả định khoảng cách bằng nhau đã biết.",
      ],
      [
        "Treat scores as money and assert level four is twice level two.",
        "Xem như tiền và khẳng định mức bốn gấp đôi mức hai.",
      ],
    ],
    [
      ["Construct validity", "Độ giá trị khái niệm"],
      [
        "Your system counts opens accurately but you claim actual transactions.",
        "Hệ thống đếm mở ứng dụng chính xác nhưng bạn muốn nói giao dịch thật.",
      ],
      [
        "Use or validate a transaction measure appropriate to the claim.",
        "Dùng hoặc kiểm định thước đo giao dịch hợp luận điểm.",
      ],
      [
        "Keep opens as proof that transactions occurred.",
        "Dùng số mở để chứng minh đã giao dịch.",
      ],
    ],
    [
      ["Coverage bias", "Lệch bao phủ"],
      [
        "Former users are entirely absent from a survey recruitment channel.",
        "Người dùng cũ hoàn toàn vắng trong kênh tuyển khảo sát.",
      ],
      [
        "Change the sampling frame or limit the population claim.",
        "Đổi khung mẫu hoặc giới hạn tổng thể suy luận.",
      ],
      [
        "Add more respondents from the same channel and ignore the exclusion.",
        "Thêm người từ cùng kênh rồi bỏ qua phần bị loại.",
      ],
    ],
    [
      ["Source normalization", "Chuẩn hóa nguồn"],
      [
        "One public filing labels assets in billions and another in millions of VND.",
        "Một báo cáo ghi tài sản theo tỷ, báo cáo kia theo triệu VND.",
      ],
      [
        "Record original units and convert explicitly before comparison.",
        "Ghi đơn vị gốc và đổi rõ ràng trước so sánh.",
      ],
      [
        "Compare the raw amounts as if their labels matched.",
        "So số gốc như thể đơn vị giống nhau.",
      ],
    ],
    [
      ["Missing values", "Giá trị thiếu"],
      [
        "A dataset uses blank for unreported balances and zero for confirmed zero balances.",
        "Dữ liệu dùng ô trống cho số dư không báo cáo và 0 cho số dư xác nhận bằng 0.",
      ],
      [
        "Preserve distinct codes and report valid denominators.",
        "Giữ mã phân biệt và báo mẫu số hợp lệ.",
      ],
      [
        "Convert all blanks to zero automatically.",
        "Tự đổi mọi ô trống thành 0.",
      ],
    ],
  ],
  methods: [
    [
      ["Exploratory observation", "Quan sát khám phá"],
      [
        "Few mechanisms are known for why users abandon mobile onboarding.",
        "Còn ít điều biết về vì sao người dùng bỏ nhập môn di động.",
      ],
      [
        "Observe the process and ask open questions about the last attempt.",
        "Quan sát quá trình và hỏi mở về lần thử cuối.",
      ],
      [
        "Conclude the mechanism from signup counts alone.",
        "Kết luận cơ chế chỉ từ số đăng ký.",
      ],
    ],
    [
      ["Non-leading interview", "Phỏng vấn không dẫn dắt"],
      [
        "An interviewer assumes fees are the problem and wants to test that idea.",
        "Người phỏng vấn giả định phí là vấn đề và muốn thử giả thuyết.",
      ],
      [
        "Ask for a concrete experience without embedding the explanation.",
        "Hỏi về trải nghiệm cụ thể mà không gài giải thích.",
      ],
      [
        "Ask participants to agree that fees always made them quit.",
        "Yêu cầu người tham gia đồng ý rằng phí luôn khiến họ bỏ.",
      ],
    ],
    [
      ["Sensitive topic", "Chủ đề nhạy cảm"],
      [
        "Borrowers may be uncomfortable discussing arrears in front of peers.",
        "Người vay có thể ngại nói chậm trả trước người khác.",
      ],
      [
        "Consider private approved interviews with confidentiality safeguards.",
        "Cân nhắc phỏng vấn riêng được phép và có bảo mật.",
      ],
      [
        "Require public disclosure of each loan in a group meeting.",
        "Bắt công khai từng khoản trong cuộc họp nhóm.",
      ],
    ],
    [
      ["Codebook", "Sổ mã"],
      [
        "Two coders disagree about passages on high fees versus unclear disclosure.",
        "Hai người mã hóa bất đồng về phí cao với công bố không rõ.",
      ],
      [
        "Define inclusion criteria for both codes and reconcile with examples.",
        "Định nghĩa tiêu chí hai mã rồi đối chiếu bằng ví dụ.",
      ],
      [
        "Merge all codes without documenting the distinction.",
        "Gộp hết mã mà không ghi sự khác nhau.",
      ],
    ],
    [
      ["Negative case", "Trường hợp ngoại lệ"],
      [
        "An interview contradicts the proposed single-cause theme.",
        "Một cuộc phỏng vấn trái với chủ đề chỉ có một nguyên nhân.",
      ],
      [
        "Compare it to other cases and refine where the theme applies.",
        "So với ca khác và làm rõ phạm vi chủ đề.",
      ],
      ["Drop it because it is inconvenient.", "Bỏ vì không thuận tiện."],
    ],
    [
      ["Mixed-method integration", "Tích hợp phương pháp"],
      [
        "Interviews and a survey use different meanings of trust.",
        "Phỏng vấn và khảo sát dùng nghĩa tin cậy khác nhau.",
      ],
      [
        "Compare the dimensions and refine measures before interpreting disagreement.",
        "So các chiều cạnh và chỉnh thước đo trước khi giải thích bất đồng.",
      ],
      [
        "Average the interview narrative and survey number as one estimate.",
        "Lấy trung bình lời kể và con số thành một ước tính.",
      ],
    ],
  ],
  analysis: [
    [
      ["Join grain", "Cấp độ ghép"],
      [
        "One row per loan on one side; many payments per loan on the other.",
        "Một dòng mỗi khoản vay một phía; nhiều thanh toán mỗi khoản ở phía kia.",
      ],
      [
        "Aggregate or explicitly change the analysis unit and audit the row counts.",
        "Tổng hợp hoặc đổi rõ đơn vị phân tích và kiểm số dòng.",
      ],
      [
        "Sum balance after the join with no duplication check.",
        "Cộng dư nợ sau khi ghép mà không kiểm trùng.",
      ],
    ],
    [
      ["Skew and outliers", "Lệch và ngoại lệ"],
      [
        "A few very large balances pull the mean far above the median.",
        "Một vài số dư rất lớn kéo trung bình cao hơn trung vị nhiều.",
      ],
      [
        "Examine the distribution and verify large values before making exclusions.",
        "Xem phân phối và xác minh số lớn trước khi loại.",
      ],
      [
        "Remove the largest observations automatically.",
        "Tự loại quan sát lớn nhất.",
      ],
    ],
    [
      ["Cross-tab denominator", "Mẫu số bảng chéo"],
      [
        "Two groups have different sizes and you compare rates of early repayment.",
        "Hai nhóm khác quy mô và bạn so tỷ lệ trả sớm.",
      ],
      [
        "Divide each group's early repayments by that group's valid size.",
        "Chia số trả sớm của mỗi nhóm cho quy mô hợp lệ nhóm đó.",
      ],
      [
        "Compare outcome counts alone as if sample sizes were equal.",
        "Chỉ so số đếm như thể cỡ mẫu bằng nhau.",
      ],
    ],
    [
      ["Residual", "Phần dư"],
      [
        "An observed balance differs from its fitted regression value.",
        "Số dư quan sát khác giá trị hồi quy dự báo.",
      ],
      [
        "Subtract the fitted value from the observed value.",
        "Lấy giá trị quan sát trừ dự báo.",
      ],
      [
        "Set the residual equal to the fitted value itself.",
        "Đặt phần dư bằng chính giá trị dự báo.",
      ],
    ],
    [
      ["Dummy reference", "Tham chiếu biến giả"],
      [
        "A model with an intercept uses indicators for mutually exclusive branch types.",
        "Mô hình có hệ số chặn dùng chỉ báo loại chi nhánh loại trừ nhau.",
      ],
      [
        "Omit one category and identify it as the reference.",
        "Bỏ một nhóm và gọi rõ là tham chiếu.",
      ],
      [
        "Use every category indicator with the intercept regardless of collinearity.",
        "Dùng đủ chỉ báo với hệ số chặn bất kể cộng tuyến.",
      ],
    ],
    [
      ["Uncertainty", "Bất định"],
      [
        "A wide confidence interval spans losses, zero, and useful gains.",
        "Khoảng tin cậy rộng chứa lỗ, không và lợi ích đáng kể.",
      ],
      [
        "Report the imprecision without claiming the effect is zero.",
        "Báo thiếu chính xác thay vì kết luận tác động bằng không.",
      ],
      [
        "Interpret a nonsignificant test as proof of no effect.",
        "Coi kiểm định không ý nghĩa là chứng minh không tác động.",
      ],
    ],
  ],
  journals: [
    [
      ["Title identity", "Định danh tạp chí"],
      [
        "A UEL issue predates a journal rename and later print ISSN change.",
        "Một số UEL phát hành trước đổi tên và đổi p-ISSN.",
      ],
      [
        "Record the title and identifier printed on the issue and verify the official history.",
        "Ghi tên và mã in trên số rồi xác minh lịch sử chính thức.",
      ],
      [
        "Rewrite every old citation with the newest ISSN as if it were printed then.",
        "Viết lại mọi dẫn cũ bằng ISSN mới như thể đã in lúc đó.",
      ],
    ],
    [
      ["SSCI coverage", "Bao phủ SSCI"],
      [
        "A journal shows a JIF badge but does not state which Core Collection index it occupies.",
        "Tạp chí hiện logo JIF nhưng không nêu thuộc chỉ mục Core Collection nào.",
      ],
      [
        "Verify its precise Web of Science index in the Master Journal List.",
        "Tra chỉ mục Web of Science cụ thể trong Master Journal List.",
      ],
      ["Assume that a JIF proves SSCI.", "Giả định có JIF là thuộc SSCI."],
    ],
    [
      ["Scopus years", "Năm bao phủ Scopus"],
      [
        "A source stopped forward coverage before the year of your article.",
        "Nguồn dừng bao phủ bài mới trước năm của bài đang xét.",
      ],
      [
        "Verify the source years and the individual article rather than assume coverage.",
        "Xác minh năm nguồn và bài riêng thay vì mặc định bao phủ.",
      ],
      [
        "Assume prior coverage guarantees future indexing.",
        "Cho rằng bao phủ cũ bảo đảm lập chỉ mục tương lai.",
      ],
    ],
    [
      ["Metric context", "Bối cảnh chỉ số"],
      [
        "One profile says Q1 and another Q2 without agreeing on category or metric year.",
        "Một hồ sơ ghi Q1, hồ sơ kia Q2 khác phân ngành hoặc năm chỉ số.",
      ],
      [
        "Compare the system, metric, year, and category explicitly.",
        "So rõ hệ thống, chỉ số, năm và phân ngành.",
      ],
      [
        "Choose the higher quartile without reporting the source.",
        "Chọn hạng cao hơn mà không ghi nguồn.",
      ],
    ],
    [
      ["Vietnamese scoring", "Tính điểm tại Việt Nam"],
      [
        "A university requires a particular discipline's applicable local journal rule.",
        "Trường yêu cầu quy định tạp chí trong nước theo một ngành cụ thể.",
      ],
      [
        "Check the relevant dated official document, title/ISSN and article scope.",
        "Tra văn bản chính thức đúng ngày, tên/ISSN và phạm vi bài.",
      ],
      [
        "Translate Q1 into a fixed local point award.",
        "Đổi Q1 thành một mức điểm trong nước cố định.",
      ],
    ],
    [
      ["Submission legitimacy", "Tính chính danh nơi nhận bài"],
      [
        "An unsolicited message guarantees acceptance and links an unfamiliar submission domain.",
        "Thư không yêu cầu hứa chắc nhận và dẫn miền nộp lạ.",
      ],
      [
        "Confirm identity, editorial policies, fees, and submission route independently.",
        "Xác minh độc lập định danh, biên tập, phí và đường nộp.",
      ],
      [
        "Trust the email because it uses a famous journal acronym.",
        "Tin thư vì dùng viết tắt tạp chí nổi tiếng.",
      ],
    ],
  ],
  writing: [
    [
      ["Methods transparency", "Minh bạch phương pháp"],
      [
        "Readers cannot reproduce the sampling or cleaning from a draft.",
        "Người đọc không thể tái lập lấy mẫu hay làm sạch từ bản thảo.",
      ],
      [
        "Report window, eligibility, transformations, and data sources in methods or appendix.",
        "Báo thời gian, tiêu chí, biến đổi và nguồn trong phương pháp hoặc phụ lục.",
      ],
      [
        "Keep methods at one vague sentence to save space.",
        "Giữ phương pháp chỉ một câu mơ hồ để tiết kiệm chỗ.",
      ],
    ],
    [
      ["Evidence scope", "Phạm vi bằng chứng"],
      [
        "A cited study is limited to listed banks in one market.",
        "Bài được dẫn chỉ xét ngân hàng niêm yết ở một thị trường.",
      ],
      [
        "State the result within that study's sample and design.",
        "Nêu kết quả trong mẫu và thiết kế của nghiên cứu đó.",
      ],
      [
        "Generalize to every bank in the region without qualification.",
        "Suy rộng cho mọi ngân hàng trong khu vực không điều kiện.",
      ],
    ],
    [
      ["Quantitative reporting", "Báo kết quả số"],
      [
        "A table compares returns but omits units and valid observation counts.",
        "Bảng so lợi suất nhưng không ghi đơn vị và số quan sát hợp lệ.",
      ],
      [
        "Add explicit units, denominators, and meaningful comparison labels.",
        "Bổ sung đơn vị, mẫu số và nhãn so sánh rõ.",
      ],
      ["Just increase the table's font size.", "Chỉ tăng cỡ chữ bảng."],
    ],
    [
      ["Citation integrity", "Liêm chính dẫn nguồn"],
      [
        "A source summary generated by a tool suggests a claim but gives no verified passage.",
        "Tóm tắt do công cụ tạo gợi luận điểm nhưng không có đoạn xác minh.",
      ],
      [
        "Read the primary source and check the actual supporting evidence.",
        "Đọc nguồn gốc và kiểm bằng chứng hỗ trợ thật.",
      ],
      [
        "Cite the tool output as proof the paper says it.",
        "Dẫn kết quả công cụ làm chứng bài gốc nói vậy.",
      ],
    ],
    [
      ["Alternative explanation", "Giải thích thay thế"],
      [
        "Larger banks both adopt a product and have different baseline risk.",
        "Ngân hàng lớn vừa áp dụng sản phẩm vừa có rủi ro nền khác.",
      ],
      [
        "Explain how baseline risk could bias the estimate and propose a check.",
        "Giải thích rủi ro nền có thể làm lệch và đề xuất kiểm tra.",
      ],
      [
        "Ignore alternative explanations because the association is convenient.",
        "Bỏ giải thích khác vì liên hệ thuận tiện.",
      ],
    ],
    [
      ["Conclusion limits", "Giới hạn kết luận"],
      [
        "An estimate from a convenience survey is presented as a universal causal law.",
        "Ước tính từ khảo sát thuận tiện được trình bày như quy luật nhân quả chung.",
      ],
      [
        "Separate observed association from claims requiring a different design.",
        "Tách liên hệ quan sát khỏi phát biểu cần thiết kế khác.",
      ],
      [
        "Keep the universal language and add more citations only.",
        "Giữ khẳng định phổ quát và chỉ thêm trích dẫn.",
      ],
    ],
  ],
} satisfies Record<string, Judgment[]>;
