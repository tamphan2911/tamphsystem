import type { Section } from "./types";

export const extensionWriting = {
  analysis: [
    [
      "units-table",
      [
        "Clinic: translate a regression coefficient",
        "Thực hành: diễn giải hệ số hồi quy có đơn vị",
      ],
      [
        "In a model of interest rates measured in percent, the dummy for a purchased credit guarantee has coefficient −0.6 and loans in the omitted category have no guarantee. The model compares borrowers at the same observed term and risk group. Write one sentence about the association and a second about what would strengthen a causal claim.",
        "Trong mô hình lãi suất tính theo phần trăm, biến giả mua bảo lãnh có hệ số −0,6 và nhóm bỏ không có bảo lãnh. Mô hình so người vay cùng kỳ hạn và nhóm rủi ro quan sát. Viết một câu về liên hệ và câu thứ hai về cách củng cố nhân quả.",
      ],
      [
        "The fitted rate for guaranteed loans is 0.6 percentage points lower at equal included covariates. It does not say each borrower saves 0.6% of the original rate. Baseline differences or selection could matter. Credible exogenous variation in eligibility, or another appropriate comparison with stated assumptions, would address a different, causal question.",
        "Lãi suất dự báo của vay bảo lãnh thấp hơn 0,6 điểm phần trăm tại cùng biến kiểm soát đã dùng. Không nói mỗi người tiết kiệm 0,6% lãi ban đầu. Khác biệt nền hay tự chọn có thể quan trọng. Biến thiên ngoại sinh đáng tin về đủ điều kiện, hay phép so sánh phù hợp có giả định, trả lời câu hỏi nhân quả khác.",
      ],
      [
        "What unit applies to the dummy coefficient here?",
        "Hệ số biến giả ở đây có đơn vị gì?",
      ],
      [
        ["Percentage points of the interest rate", "Điểm phần trăm lãi suất"],
        [
          "Percent of each borrower's loan principal",
          "Phần trăm gốc vay của mỗi người",
        ],
        ["Months of loan term", "Số tháng kỳ hạn"],
      ],
    ],
    [
      "reproducibility",
      ["Build a reproducible result table", "Lập bảng kết quả có thể tái lập"],
      [
        "A table must allow readers to reconstruct which data and model produced the number. Log the source version, inclusion rules, observation grain, units, and whether standard errors account for grouped observations. Put the sample size and comparison group in a note and separate the main specification from sensitivity checks.",
        "Bảng phải cho người đọc dựng lại dữ liệu và mô hình tạo số. Ghi phiên bản nguồn, điều kiện vào mẫu, đơn vị quan sát, đơn vị đo và sai số chuẩn có xét nhóm không. Đưa cỡ mẫu và nhóm so sánh vào ghi chú, tách đặc tả chính khỏi kiểm độ nhạy.",
      ],
      [
        "Your main model uses 720 borrower-months from 120 borrowers. They do not give 720 independent persons. A sensitivity model loses 36 rows when the income control is added. Compare main and adjusted specifications on a common sample before attributing every coefficient difference to the added covariate.",
        "Mô hình chính dùng 720 người vay–tháng từ 120 người. Không phải 720 người độc lập. Mô hình độ nhạy mất 36 dòng khi thêm thu nhập. So đặc tả chính–điều chỉnh trên mẫu chung trước khi quy mọi chênh hệ số cho biến thêm.",
      ],
      [
        "What diagnostic separates changed samples from changed controls?",
        "Kiểm nào tách khác mẫu khỏi khác biến kiểm soát?",
      ],
      [
        [
          "Refit both models using the same eligible observations",
          "Khớp lại hai mô hình trên cùng quan sát đủ điều kiện",
        ],
        ["Drop the sample sizes from the table", "Bỏ cỡ mẫu khỏi bảng"],
        [
          "Compare the model with the highest fit only",
          "Chỉ so mô hình có độ khớp cao nhất",
        ],
      ],
    ],
    [
      "policy-decision",
      [
        "Workshop: read estimates against a decision threshold",
        "Thực hành: đọc ước tính theo ngưỡng quyết định",
      ],
      [
        "A lender requires an improvement of at least two percentage points in on-time repayment to cover implementation costs. A pilot estimates +1.6 points, with a 95% interval from −0.3 to +3.5, under its stated analysis assumptions. Draft a decision memo using the estimate, interval, threshold, and one limitation.",
        "Bên cho vay cần trả đúng hạn tăng ít nhất hai điểm phần trăm để bù chi phí. Thử nghiệm ước tính +1,6 điểm, khoảng tin cậy 95% từ −0,3 đến +3,5 theo giả định phân tích. Viết ghi nhớ quyết định dùng ước tính, khoảng, ngưỡng và một giới hạn.",
      ],
      [
        "The point estimate is below the threshold, but plausible values include changes above two and lower than zero. The study is not decisive for the cost threshold. Consider the precision of a larger or better-targeted trial and whether the target population differs from the pilot. Do not equate 'not clear' with 'no effect'.",
        "Ước tính điểm dưới ngưỡng nhưng miền hợp lý có thay đổi vượt hai và dưới không. Nghiên cứu chưa quyết định cho ngưỡng chi phí. Cân nhắc độ chính xác của thử nghiệm lớn hơn hay đúng đích hơn và tổng thể có khác mẫu thử không. Không đồng nhất 'chưa rõ' với 'không có tác động'.",
      ],
      [
        "Which recommendation is best supported by this interval?",
        "Khuyến nghị nào được khoảng này hỗ trợ tốt nhất?",
      ],
      [
        [
          "The pilot is inconclusive at the two-point threshold",
          "Thử nghiệm chưa kết luận tại ngưỡng hai điểm",
        ],
        [
          "The program certainly exceeds the threshold",
          "Chương trình chắc chắn vượt ngưỡng",
        ],
        ["The program's effect is exactly zero", "Tác động đúng bằng không"],
      ],
    ],
  ],
  journals: [
    [
      "article-identity",
      [
        "Clinic: reconstruct a journal claim from an issue",
        "Thực hành: dựng lại thông tin tạp chí từ số xuất bản",
      ],
      [
        "A CV claims an article appeared in a journal's new series, but the article PDF bears the former title. Build two evidence rows, one for the issue and one for the present journal website. Each should contain the title as recorded, year, edition, appropriate ISSN, and source URL. Keep the article DOI separate.",
        "CV ghi bài ở tên mới, nhưng PDF bài mang tên cũ. Lập hai dòng bằng chứng: số đã xuất bản và trang tạp chí hiện tại. Mỗi dòng có tên ghi nhận, năm, phiên bản, ISSN phù hợp và URL. Giữ DOI bài riêng.",
      ],
      [
        "Use the UEL title-change case from the section to try this with an archived and a current issue. Cite each item as published. The association between titles is a historical link to document, not a license to assign a new ISSN or current quartile to an old publication. If the issue has no verified coverage result, report “not verified”.",
        "Dùng ca đổi tên UEL trong chương để thử với một số lưu và một số mới. Dẫn từng tài liệu theo khi xuất bản. Liên hệ giữa hai tên là lịch sử cần ghi, không cho phép gán ISSN hay Q hiện tại cho bài cũ. Nếu chưa xác minh bao phủ của số thì ghi “chưa xác minh”.",
      ],
      [
        "Which identifier should be recorded for the old article's journal issue?",
        "Nên ghi mã nào cho số tạp chí có bài cũ?",
      ],
      [
        [
          "The appropriate identifier shown for that edition and date",
          "Mã phù hợp hiển thị cho phiên bản và thời điểm đó",
        ],
        [
          "The latest p-ISSN regardless of the issue",
          "p-ISSN mới nhất bất kể số nào",
        ],
        ["The article DOI in the ISSN field", "DOI của bài trong trường ISSN"],
      ],
    ],
    [
      "quartile-reconcile",
      [
        "Reconcile conflicting journal metric claims",
        "Đối chiếu tuyên bố chỉ số tạp chí khác nhau",
      ],
      [
        "For a fictional journal, one verified report ranks it 24 of 100 in Finance by JIF, and another ranks it 36 of 100 in Economics by a different metric. An undated slide calls it a “Q1 paper”. State which sentences you can reproduce from the two records and which details are missing from the slide.",
        "Với tạp chí giả định, báo cáo xác minh cho hạng 24/100 ngành Tài chính theo JIF, báo cáo khác cho 36/100 ngành Kinh tế theo chỉ số khác. Slide không ngày gọi “bài Q1”. Nêu câu nào tái lập được từ hai hồ sơ và slide thiếu gì.",
      ],
      [
        "You can report the named journal metric by year and category, using the issuer's rules. The JIF rank 24/100 is Q1 in that category under the JCR example. The same journal can have a different category or metric. Do not convert one rank into a claim about the quality of an article or a guaranteed Vietnamese score.",
        "Có thể báo chỉ số tạp chí theo năm và ngành theo quy tắc cơ quan công bố. Hạng JIF 24/100 là Q1 theo ví dụ JCR trong ngành đó. Cùng tạp chí có thể khác ngành hay chỉ số. Không chuyển hạng thành nhận định chất lượng bài hay mức điểm Việt Nam bảo đảm.",
      ],
      [
        "Which is required for a reproducible quartile claim?",
        "Điều gì cần để kiểm lại tuyên bố Q?",
      ],
      [
        [
          "The system, metric, category, and year",
          "Hệ thống, chỉ số, ngành và năm",
        ],
        ["The article's posted comment count", "Số bình luận bài"],
        ["A journal's fee alone", "Chỉ phí tạp chí"],
      ],
    ],
    [
      "submission-fit",
      [
        "Workshop: choose a venue without chasing rank alone",
        "Thực hành: chọn tạp chí mà không chỉ chạy theo hạng",
      ],
      [
        "You are preparing a proposal on customer privacy concerns in licensed digital payments. Compare three candidate journals using named scope, two recent articles with related questions, suitable method, fee and review information, and any evaluation requirement. Include UEL’s journal and at least one economics or banking comparator.",
        "Bạn chuẩn bị đề cương về lo ngại riêng tư trong thanh toán số được cấp phép. So ba tạp chí theo phạm vi, hai bài gần đây có câu hỏi liên quan, phương pháp phù hợp, phí và phản biện, cùng yêu cầu đánh giá nếu có. Gồm tạp chí UEL và ít nhất một đối chiếu kinh tế hoặc ngân hàng.",
      ],
      [
        "A defensible shortlist separates fit from eligibility. The interdisciplinary UEL venue might suit a governance and finance angle, while a banking journal may expect a different methodological contribution. Give an evidence URL and the criterion that might disqualify each option; neither an appealing name nor a rank badge settles fit.",
        "Danh sách có căn cứ tách phù hợp khỏi đủ điều kiện. Tạp chí liên ngành UEL có thể hợp góc quản trị và tài chính, còn tạp chí ngân hàng có thể đòi đóng góp phương pháp khác. Ghi URL chứng cứ và tiêu chí có thể loại mỗi nơi; tên hấp dẫn hay logo xếp hạng không quyết định phù hợp.",
      ],
      [
        "Which entry best justifies scope fit?",
        "Mục nào biện minh độ phù hợp phạm vi tốt nhất?",
      ],
      [
        [
          "A match to stated scope and relevant methods in recent articles",
          "Khớp phạm vi đã nêu và phương pháp gần với bài gần đây",
        ],
        ["Only a country name on a badge", "Chỉ tên quốc gia trên biểu trưng"],
        ["Acceptance promised in an email", "Thư hứa nhận đăng"],
      ],
    ],
  ],
  writing: [
    [
      "abstract-plan",
      [
        "Clinic: write a proposal abstract without invented findings",
        "Thực hành: viết tóm tắt đề cương không bịa kết quả",
      ],
      [
        "A proposal abstract should say what you will study and why, how data and comparisons will be formed, which outcome is primary, and what uncertainty the study can reduce. You can state expectations as hypotheses, but do not present an unrun analysis as a result. Distinguish work already completed from feasibility checks still planned.",
        "Tóm tắt đề cương cần nêu nghiên cứu gì và vì sao, dữ liệu và so sánh tạo ra sao, kết quả chính nào, và giảm bất định gì. Có thể nêu kỳ vọng là giả thuyết, không trình bày phân tích chưa chạy như kết quả. Tách việc đã làm với kiểm khả thi còn dự kiến.",
      ],
      [
        "Instead of 'We show that e-wallet education raises savings by 7%', write 'We will test whether offering a short tutorial changes 30-day savings deposits in the participating sample, using assignment-based comparisons.' If access is not approved yet, say what authorized alternative you can use.",
        "Thay 'Chúng tôi chứng minh giáo dục ví làm tiết kiệm tăng 7%' bằng 'Chúng tôi sẽ kiểm xem mời hướng dẫn ngắn có đổi tiền gửi tiết kiệm trong 30 ngày ở mẫu tham gia, so theo nhóm phân chỉ định không.' Nếu chưa duyệt tiếp cận, nêu phương án được phép thay thế.",
      ],
      [
        "Which sentence belongs in a proposal before observing outcomes?",
        "Câu nào phù hợp đề cương trước khi quan sát kết quả?",
      ],
      [
        [
          "We will estimate the difference using the prespecified comparison",
          "Chúng tôi sẽ ước tính chênh lệch theo phép so đã định trước",
        ],
        [
          "The program has already proved universal impact",
          "Chương trình đã chứng minh tác động phổ quát",
        ],
        [
          "The result is significant because the topic matters",
          "Kết quả ý nghĩa vì chủ đề quan trọng",
        ],
      ],
    ],
    [
      "analysis-plan",
      [
        "Write a feasible timeline and sensitivity plan",
        "Viết lịch khả thi và kế hoạch kiểm độ nhạy",
      ],
      [
        "Separate approvals and collection from analysis and reporting. For each step add a date, owner, deliverable, and a fallback. Name one key threat to inference and an analysis you can run to learn whether the conclusion depends on an assumption. A list of every possible model is not a plan.",
        "Tách duyệt và thu thập khỏi phân tích, báo cáo. Mỗi bước thêm ngày, người phụ trách, đầu ra và phương án dự phòng. Nêu đe dọa chính với suy luận cùng phép phân tích để biết kết luận có phụ thuộc giả định không. Liệt kê mọi mô hình không phải kế hoạch.",
      ],
      [
        "If direct interview approval misses the quarter deadline, limit the proposal to a public-record feasibility study. For an analysis with incomplete data, specify whether to report complete cases and simple bounds. Say how this would alter the strength or scope of your conclusion.",
        "Nếu duyệt phỏng vấn không kịp hạn quý, giới hạn đề cương thành nghiên cứu khả thi bằng hồ sơ công khai. Với dữ liệu thiếu, nêu có báo ca đầy đủ và giới hạn đơn giản không. Nói điều này thay đổi độ mạnh hay phạm vi kết luận thế nào.",
      ],
      [
        "What makes a fallback method credible?",
        "Điều gì làm phương pháp dự phòng có cơ sở?",
      ],
      [
        [
          "It uses approved evidence and narrows the claim accordingly",
          "Dùng bằng chứng được phép và thu hẹp phát biểu tương ứng",
        ],
        [
          "It silently replaces data with invented figures",
          "Âm thầm thay số liệu bằng số dựng",
        ],
        [
          "It promises exactly the same result regardless of design",
          "Hứa kết quả y hệt bất kể thiết kế",
        ],
      ],
    ],
    [
      "submission-check",
      [
        "Workshop: review the complete four-file package",
        "Thực hành: kiểm trọn bộ bốn tệp",
      ],
      [
        "Before submitting, ask a peer to trace one claim in your PDF proposal through the literature review and a search-log entry to its exported RIS record. Then trace one exclusion to its rule. Reopen both PDFs, check text is legible, open the UTF-8 CSV without formulas, and verify that the RIS records match the final citations.",
        "Trước khi nộp, nhờ bạn lần một luận điểm trong PDF đề cương qua tổng quan và một mục nhật ký đến bản ghi RIS xuất. Sau đó lần một bài bị loại về đúng tiêu chí. Mở lại hai PDF, kiểm dễ đọc, mở CSV UTF-8 không công thức và xác minh RIS khớp dẫn cuối.",
      ],
      [
        "Make corrections in the original files, not only the rendered PDFs. Keep a revision note with what changed and why. Use the rubric to check question, synthesis, design, search, and references separately. If the claim cannot be traced back to a supporting source, repair the claim or locate the correct evidence before submission.",
        "Sửa ở tệp gốc chứ không chỉ PDF đã xuất. Giữ ghi chú chỉnh về điều đổi và lý do. Dùng rubric kiểm riêng câu hỏi, tổng hợp, thiết kế, tìm kiếm và tài liệu. Nếu không lần luận điểm về nguồn hỗ trợ được, sửa phát biểu hoặc tìm đúng bằng chứng trước nộp.",
      ],
      [
        "What should you do if one original-paper claim cannot be traced after export?",
        "Cần làm gì nếu sau xuất không lần được một khẳng định về bài gốc?",
      ],
      [
        [
          "Verify the exact source and repair the claim or citation",
          "Xác minh đúng nguồn rồi sửa phát biểu hay trích dẫn",
        ],
        [
          "Leave it because three other claims work",
          "Giữ vì ba luận điểm khác đúng",
        ],
        [
          "Add an unrelated citation to fill the gap",
          "Thêm dẫn nguồn không liên quan để lấp chỗ",
        ],
      ],
    ],
    [
      "feedback-revision",
      [
        "Workshop: revise a proposal after feedback",
        "Thực hành: chỉnh đề cương sau nhận xét",
      ],
      [
        "A reviewer liked your focused question but noted that you infer wallet usage from registrations and did not log exclusions. Prepare a revision log with each comment, your action, and where the change is visible. Make changes to both the method and the source records; save a separate new version of the four-file package.",
        "Người nhận xét đánh giá cao câu hỏi hẹp nhưng lưu ý bạn suy mức dùng ví từ đăng ký và chưa ghi bài bị loại. Lập nhật ký chỉnh với từng nhận xét, việc đã làm và vị trí thay đổi. Sửa cả phương pháp và hồ sơ nguồn; lưu riêng phiên bản mới của bộ bốn tệp.",
      ],
      [
        "Resolve the mismatch in the proposal and review: measure completed use or narrow the claim to registration. Record exclusions under the prespecified criteria and regenerate the bibliography and RIS from the revised evidence. Leave a short limitation for evidence you cannot obtain. Do not substitute a superficial formatting change for a substantive response.",
        "Sửa bất khớp trong đề cương và tổng quan: đo sử dụng hoàn tất hoặc thu hẹp phát biểu về đăng ký. Ghi bài loại theo tiêu chí định trước và tạo lại danh mục, RIS từ chứng cứ đã sửa. Nêu giới hạn ngắn với dữ liệu không lấy được. Không thay góp ý nội dung bằng sửa trình bày.",
      ],
      [
        "What revision addresses the reviewer's main measurement concern?",
        "Chỉnh sửa nào xử lý góp ý đo lường chính?",
      ],
      [
        [
          "Measure completed use, or narrow the claim to registration",
          "Đo sử dụng hoàn tất hoặc thu hẹp phát biểu về đăng ký",
        ],
        [
          "Rename the PDF and leave the claim unchanged",
          "Đổi tên PDF và giữ phát biểu",
        ],
        ["Delete the methodology section", "Xóa phần phương pháp"],
      ],
    ],
  ],
} satisfies Record<string, Section["lessons"]>;
