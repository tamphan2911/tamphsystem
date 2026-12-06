import type { Section } from "./types";

export const analysis = {
  key: "analysis",
  title: ["Analyze and interpret data", "Phân tích và diễn giải dữ liệu"],
  lessons: [
    [
      "data-audit",
      [
        "Clean one row at a time without losing provenance",
        "Làm sạch từng dòng mà không mất xuất xứ",
      ],
      [
        "Define the grain first: one row per borrower, loan, or borrower-month? Check keys, dates, duplicate rules, missingness, and units before calculating. Duplicate rows may be valid repeated events. Store transformations in a reproducible log and use row counts to audit merges and exclusions.",
        "Xác định cấp độ trước: một dòng mỗi người vay, khoản vay hay người vay–tháng? Kiểm tra khóa, ngày, quy tắc trùng, thiếu và đơn vị trước khi tính. Dòng giống có thể là sự kiện lặp hợp lệ. Lưu biến đổi trong nhật ký tái lập và dùng số dòng kiểm tra ghép cùng loại mẫu.",
      ],
      [
        "A loan-level table has one row per loan; a payments table has many rows per loan. Joining directly can duplicate loan balances. Aggregate needed payments to the loan level first or keep event-level analysis with an explicitly different denominator.",
        "Bảng khoản vay có một dòng mỗi khoản; bảng thanh toán có nhiều dòng mỗi khoản. Ghép trực tiếp có thể lặp dư nợ. Tổng hợp khoản thanh toán cần dùng về cấp khoản vay trước hoặc giữ phân tích sự kiện với mẫu số khác được nêu rõ.",
      ],
      [
        "What should you confirm before joining the tables?",
        "Cần xác nhận điều gì trước khi ghép bảng?",
      ],
      [
        [
          "The grain and uniqueness of keys on both sides",
          "Cấp độ và tính duy nhất của khóa hai phía",
        ],
        [
          "Only that both filenames start with loan",
          "Chỉ tên hai tệp đều bắt đầu bằng loan",
        ],
        ["That there are no dates", "Rằng không có ngày"],
      ],
    ],
    [
      "summarize",
      [
        "Summarize distributions, not just the mean",
        "Tóm tắt phân phối, không chỉ trung bình",
      ],
      [
        "Study valid count, missing count, center, spread, and extreme values. Means respond strongly to extreme observations; medians resist them. Compare within the right grouping and track which observations are unweighted. A change in sample composition can change a pooled statistic without changing any subgroup.",
        "Xét số hợp lệ, số thiếu, vị trí trung tâm, phân tán và ngoại lệ. Trung bình nhạy với giá trị cực đoan; trung vị ít nhạy hơn. So trong nhóm phù hợp và theo dõi quan sát được tính không trọng số. Thành phần mẫu đổi có thể đổi thống kê gộp dù từng nhóm không đổi.",
      ],
      [
        "For balances 2, 3, 4, 5 and 86 million VND, mean is 20 but median is 4. Report valid n = 5 and inspect whether 86 is data error or a genuine large account; do not silently remove it. Show a histogram or quantiles before characterizing a typical account.",
        "Với số dư 2, 3, 4, 5 và 86 triệu đồng, trung bình 20 nhưng trung vị 4. Báo n hợp lệ = 5 và kiểm tra 86 là lỗi hay tài khoản lớn thật; không tự ý xóa. Trình bày biểu đồ hay phân vị trước khi mô tả tài khoản điển hình.",
      ],
      [
        "Which statistic is less sensitive to the large balance?",
        "Chỉ tiêu nào ít nhạy hơn với số dư lớn?",
      ],
      [
        ["Median", "Trung vị"],
        ["Mean", "Trung bình"],
        ["Total", "Tổng"],
      ],
    ],
    [
      "crosstab",
      [
        "Use the right denominator in cross-tabs",
        "Chọn đúng mẫu số trong bảng chéo",
      ],
      [
        "A cross-tab groups observations by two categories. Compare row percentages when exposure defines rows and you want the outcome rate within each group. Keep counts alongside percentages, avoid instability in very small cells, and check whether group composition drives pooled comparisons.",
        "Bảng chéo nhóm quan sát theo hai biến phân loại. So tỷ lệ theo hàng khi nhóm phơi nhiễm nằm trên hàng và bạn cần tỷ lệ kết quả trong từng nhóm. Giữ số đếm bên cạnh tỷ lệ, cảnh giác ô quá nhỏ và kiểm tra thành phần nhóm có kéo so sánh gộp không.",
      ],
      [
        "In one sample, 30 of 100 reminder recipients and 20 of 50 nonrecipients repay early. Recipients have more early repayments by count, but 30% versus 40% is the relevant within-group comparison. The absolute gap is −10 percentage points; relative to 40%, it is −25%.",
        "Trong mẫu, 30/100 người nhận nhắc và 20/50 người không nhận trả sớm. Nhóm nhận có số người trả sớm cao hơn nhưng tỷ lệ trong nhóm là 30% so với 40%. Chênh lệch là −10 điểm phần trăm, không phải −10%.",
      ],
      [
        "What is the early repayment rate among nonrecipients?",
        "Tỷ lệ trả sớm trong nhóm không nhận nhắc là bao nhiêu?",
      ],
      [
        ["40%", "40%"],
        ["20%", "20%"],
        ["50%", "50%"],
      ],
    ],
    [
      "simple-regression",
      [
        "Read a simple regression as a model, not a guarantee",
        "Đọc hồi quy đơn như mô hình, không phải bảo đảm",
      ],
      [
        "In Y = α + βX + ε, the fitted intercept is the predicted Y when X = 0, if that value is meaningful. The slope is the predicted change for one unit of X. Residuals are observed minus fitted. Inspect the scatter plot for curvature, gaps, and leverage; an association is not a causal estimate by default.",
        "Trong Y = α + βX + ε, hệ số chặn ước tính là Y dự báo khi X = 0 nếu có ý nghĩa. Độ dốc là thay đổi dự báo cho một đơn vị X. Phần dư bằng quan sát trừ dự báo. Xem đồ thị phân tán tìm độ cong, khoảng trống và điểm đòn bẩy; liên hệ không mặc nhiên là nhân quả.",
      ],
      [
        "A fitted balance model is 2 + 0.5 × months (million VND). At six months the fitted value is 5 million. An observed balance of 6.2 million has a residual of +1.2 million. The slope does not say a forced extra month of membership causes more savings.",
        "Mô hình số dư ước tính là 2 + 0,5 × số tháng (triệu đồng). Tại sáu tháng dự báo 5 triệu. Số dư quan sát 6,2 triệu có phần dư +1,2 triệu. Độ dốc không nói buộc thêm một tháng thành viên sẽ gây tăng tiết kiệm.",
      ],
      [
        "What is the residual at six months for an observed 6.2?",
        "Phần dư tại sáu tháng khi quan sát 6,2 là bao nhiêu?",
      ],
      [
        ["+1.2 million", "+1,2 triệu"],
        ["−1.2 million", "−1,2 triệu"],
        ["5 million", "5 triệu"],
      ],
    ],
    [
      "controls",
      [
        "Multiple regression and dummy variables",
        "Hồi quy đa biến và biến giả",
      ],
      [
        "A coefficient in a multiple regression is conditional on included regressors and model form. A dummy coefficient compares a category coded 1 with the reference coded 0. With a full set of mutually exclusive categories, omit one when including an intercept. Do not add a control measured after treatment without considering whether it is a mediator.",
        "Hệ số hồi quy đa biến là liên hệ có điều kiện trên các biến có mặt và dạng mô hình. Hệ số biến giả so nhóm mã 1 với nhóm tham chiếu mã 0. Với các nhóm loại trừ nhau đầy đủ, phải bỏ một nhóm khi có hệ số chặn. Không thêm kiểm soát đo sau can thiệp mà không xét đó có phải biến trung gian không.",
      ],
      [
        "For loan rate = 7 + 1.2 × unsecured + 0.03 × termMonths, the fitted unsecured-minus-secured gap is 1.2 percentage points at equal term. If commercial risk is unmeasured and related to both security and rate, the 1.2 is not a causal fee premium.",
        "Với lãi suất vay = 7 + 1,2 × không_bảo_đảm + 0,03 × kỳ_hạn_tháng, chênh lệch dự báo không bảo đảm trừ có bảo đảm là 1,2 điểm phần trăm cùng kỳ hạn. Nếu rủi ro không đo liên quan cả bảo đảm lẫn lãi suất, 1,2 chưa phải phần bù nhân quả.",
      ],
      [
        "When unsecured = 0, which category is the reference?",
        "Khi không_bảo_đảm = 0, nhóm nào là tham chiếu?",
      ],
      [
        ["Secured loans", "Khoản vay có bảo đảm"],
        ["Unsecured loans", "Khoản vay không bảo đảm"],
        ["The longest loan term", "Kỳ hạn dài nhất"],
      ],
    ],
    [
      "uncertainty",
      [
        "Interpret uncertainty and practical importance",
        "Diễn giải bất định và ý nghĩa thực tiễn",
      ],
      [
        "A p-value is calculated under the null and modeling assumptions; it is not the probability that the null is true. A confidence interval summarizes uncertainty in the estimate under the procedure. Discuss units, effect size, plausible ranges, sample structure, and robustness. Related observations can invalidate independence assumptions and require suitable clustered or other standard errors.",
        "Giá trị p tính dưới giả thuyết không và giả định mô hình, không phải xác suất giả thuyết không đúng. Khoảng tin cậy tóm tắt bất định của ước tính theo thủ tục. Bàn đơn vị, độ lớn, miền hợp lý, cấu trúc mẫu và độ vững. Quan sát liên hệ có thể vi phạm độc lập và cần sai số chuẩn cụm hoặc cách khác phù hợp.",
      ],
      [
        "A program raises usage by an estimated 0.3 points with interval [0.1, 0.5] points. Even a precise positive effect may fail a business threshold of 2 points. Compare with a wide interval [−3, +4]; it is compatible with several practically different outcomes, not proof of zero.",
        "Chương trình làm mức dùng tăng ước tính 0,3 điểm với khoảng [0,1; 0,5] điểm. Ngay cả tác động dương chính xác có thể không đạt ngưỡng kinh doanh 2 điểm. So với khoảng rộng [−3; +4], nhiều kết quả thực tiễn khác nhau còn phù hợp; đó không phải chứng minh bằng không.",
      ],
      [
        "The interval includes zero and also large effects. What is the defensible conclusion?",
        "Khoảng chứa 0 và cả tác động lớn. Kết luận có cơ sở là gì?",
      ],
      [
        [
          "The estimate is imprecise for this decision",
          "Ước tính chưa đủ chính xác cho quyết định này",
        ],
        ["The effect is exactly zero", "Tác động đúng bằng không"],
        [
          "The probability the null is true is 95%",
          "Xác suất giả thuyết không đúng là 95%",
        ],
      ],
    ],
  ],
} satisfies Section;

export const writing = {
  key: "writing",
  title: [
    "Write and defend a research report",
    "Viết và bảo vệ báo cáo nghiên cứu",
  ],
  lessons: [
    [
      "architecture",
      [
        "Make the report answer one question",
        "Viết báo cáo trả lời một câu hỏi",
      ],
      [
        "The introduction promises an answerable question and states why it matters. The literature motivates the gap. Methods say how evidence was produced; results say what was found; discussion interprets and bounds the claim. Follow local thesis instructions for order and formatting, but keep the chain of evidence visible even when headings differ.",
        "Mở đầu đặt câu hỏi có thể trả lời và nêu ý nghĩa. Tổng quan giải thích khoảng trống. Phương pháp nói bằng chứng được tạo thế nào; kết quả nêu điều tìm thấy; thảo luận diễn giải và giới hạn. Theo quy định khóa luận về bố cục, nhưng giữ chuỗi bằng chứng rõ dù tiêu đề mục khác.",
      ],
      [
        "A wallet report finds assisted onboarding aligns with higher usage in one sample. Its abstract names the site, period, outcome, and design, then gives the estimate and key limitation. It does not claim 'digital finance is universally beneficial'.",
        "Báo cáo ví thấy hỗ trợ nhập môn đi cùng mức dùng cao hơn trong một mẫu. Tóm tắt nêu địa điểm, thời gian, kết quả, thiết kế, rồi ước tính cùng giới hạn chính. Không khẳng định 'tài chính số có lợi ở mọi nơi'.",
      ],
      [
        "Where should a reader find the sample eligibility rules?",
        "Người đọc nên tìm tiêu chí vào mẫu ở phần nào?",
      ],
      [
        ["Methods", "Phương pháp"],
        ["Acknowledgments", "Lời cảm ơn"],
        ["The title only", "Chỉ tiêu đề"],
      ],
    ],
    [
      "results",
      [
        "Write results with units and denominators",
        "Viết kết quả có đơn vị và mẫu số",
      ],
      [
        "Give the comparison, size, uncertainty, and sample before interpreting. In a figure or table state units, valid n, and treatment of missing observations. Do not convert a percent difference into percentage points. Separating result from interpretation helps readers see where evidence stops.",
        "Nêu phép so sánh, độ lớn, bất định và mẫu trước diễn giải. Trong hình/bảng ghi đơn vị, n hợp lệ và xử lý thiếu. Không đổi phần trăm tương đối thành điểm phần trăm. Tách kết quả và diễn giải giúp người đọc thấy ranh giới bằng chứng.",
      ],
      [
        "Instead of 'profits increased 3%' write 'mean return on assets rose from 1.0% to 1.3%, a difference of 0.3 percentage points among the 22 matched banks.' If year two has fewer banks, show a paired comparison or state the composition difference.",
        "Thay 'lợi nhuận tăng 3%' bằng 'tỷ suất sinh lời trên tài sản trung bình từ 1,0% lên 1,3%, chênh 0,3 điểm phần trăm trong 22 ngân hàng ghép cặp.' Nếu năm hai ít ngân hàng hơn, so cặp hoặc ghi rõ chênh thành phần mẫu.",
      ],
      [
        "What is the absolute difference between 1.0% and 1.3%?",
        "Chênh lệch tuyệt đối giữa 1,0% và 1,3% là gì?",
      ],
      [
        ["0.3 percentage points", "0,3 điểm phần trăm"],
        ["3 percentage points", "3 điểm phần trăm"],
        ["30 percentage points", "30 điểm phần trăm"],
      ],
    ],
    [
      "integrity",
      [
        "Cite claims, paraphrase, and document limits",
        "Dẫn nguồn luận điểm, diễn giải và ghi giới hạn",
      ],
      [
        "Cite the source that actually supports a specific claim; read the cited passage and avoid reporting a secondary citation as if you read the original. Paraphrasing requires your own phrasing and structure plus attribution. Preserve appropriate caveats; distinguish undisclosed use of data or generated text from transparent assistance allowed by your institution.",
        "Dẫn nguồn thực sự hỗ trợ luận điểm cụ thể; đọc đoạn được dẫn và không trình bày trích dẫn gián tiếp như đã đọc nguyên bản. Diễn giải cần câu chữ, cấu trúc của mình và ghi nguồn. Giữ điều kiện giới hạn; phân biệt dùng dữ liệu hoặc văn bản tạo tự động không công khai với hỗ trợ minh bạch được cơ sở cho phép.",
      ],
      [
        "An abstract says a model was tested only on one country's listed banks. A literature sentence claiming effects on all Southeast Asian lenders is not supported, even with a correct citation. Scope the statement to the sample and include the design limitation.",
        "Tóm tắt nói mô hình chỉ kiểm tra ngân hàng niêm yết một nước. Câu tổng quan khẳng định tác động trên mọi bên cho vay Đông Nam Á không có căn cứ dù trích dẫn đúng. Thu hẹp phát biểu theo mẫu và nêu giới hạn thiết kế.",
      ],
      [
        "What should you do before citing a tool-generated summary?",
        "Cần làm gì trước khi dẫn tóm tắt do công cụ tạo?",
      ],
      [
        [
          "Read the primary source and verify that it supports your statement",
          "Đọc nguồn gốc và kiểm tra có hỗ trợ phát biểu",
        ],
        [
          "Copy the summary as your result",
          "Chép tóm tắt thành kết quả của mình",
        ],
        [
          "Invent a page number for precision",
          "Tự đặt số trang cho có vẻ chính xác",
        ],
      ],
    ],
    [
      "defense",
      [
        "Defend a conclusion by testing alternatives",
        "Bảo vệ kết luận bằng kiểm tra giải thích khác",
      ],
      [
        "A defense is not a performance of certainty. State your strongest evidence, one alternative explanation, and a practical test or data collection step to distinguish them. Keep analysis decisions, exclusions, and software versions in an appendix. A limitation is useful when it explains what could bias the estimate and in which direction if known.",
        "Bảo vệ không phải trình diễn sự chắc chắn. Nêu bằng chứng mạnh nhất, một giải thích thay thế và phép thử hay bước thu dữ liệu để phân biệt. Lưu quyết định phân tích, loại mẫu, phiên bản phần mềm ở phụ lục. Giới hạn hữu ích khi giải thích điều có thể làm lệch ước tính và chiều lệch nếu biết.",
      ],
      [
        "If large banks both adopt digital tools and have better collateral data, maturity of the bank could explain part of a digital-tool association. Show estimates within size bands and explain which remaining differences your evidence cannot rule out. Do not promise a robustness check resolves unmeasured bias.",
        "Nếu ngân hàng lớn vừa dùng công cụ số vừa có dữ liệu tài sản bảo đảm tốt, mức phát triển của ngân hàng có thể giải thích một phần liên hệ với công cụ số. Trình bày trong nhóm quy mô và nêu khác biệt còn lại chưa loại được. Không nói kiểm tra độ vững giải quyết mọi lệch không đo được.",
      ],
      ["What makes a limitation useful?", "Điều gì làm giới hạn có ích?"],
      [
        [
          "It names a possible bias and its implication for the conclusion",
          "Nêu nguồn lệch và hệ quả với kết luận",
        ],
        ["It states there were no limitations", "Nói rằng không có giới hạn"],
        [
          "It lists a problem without any link to the claim",
          "Kể vấn đề không liên hệ luận điểm",
        ],
      ],
    ],
  ],
} satisfies Section;
