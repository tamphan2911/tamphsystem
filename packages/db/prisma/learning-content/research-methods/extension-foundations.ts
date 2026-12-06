import type { Section } from "./types";

export const extensionFoundations = {
  foundations: [
    [
      "claim-audit",
      [
        "Clinic: label observations, inferences, and unknowns",
        "Thực hành: phân biệt quan sát, suy luận và điều chưa biết",
      ],
      [
        "A campus bank reports a 12% rise in app transfers during a month when it changed the transfer screen, ran a promotion, and closed a branch for repairs. Draft three columns: observed, inferred, unknown. Put each feature of the report in a column before you write a conclusion.",
        "Ngân hàng tại trường báo giao dịch qua ứng dụng tăng 12% trong tháng vừa đổi màn hình chuyển tiền, chạy khuyến mại, vừa đóng chi nhánh để sửa. Lập ba cột: quan sát, suy luận, chưa biết. Xếp từng thông tin trước khi viết kết luận.",
      ],
      [
        "The aggregate change and the timing of recorded changes are observations. The redesigned screen being easier is an inference unless measured; its causal contribution is unknown. Request a comparable branch, daily pre-change patterns, and reasons for channel choice. Retain 'during the change' rather than 'because of the redesign' in the draft.",
        "Thay đổi gộp và thời điểm đã ghi là quan sát. Màn hình mới dễ hơn là suy luận nếu chưa đo; đóng góp nhân quả chưa biết. Xin chi nhánh so sánh, mẫu theo ngày trước đổi và lý do chọn kênh. Viết 'trong thời gian thay đổi' thay vì 'do thiết kế lại'.",
      ],
      [
        "Which sentence is supported without additional evidence?",
        "Câu nào có cơ sở khi chưa có thêm bằng chứng?",
      ],
      [
        [
          "App transfers rose during the month of the changes",
          "Giao dịch qua ứng dụng tăng trong tháng có thay đổi",
        ],
        [
          "The redesign alone caused the increase",
          "Chỉ thiết kế lại đã gây mức tăng",
        ],
        ["The promotion had zero effect", "Khuyến mại không có tác động"],
      ],
    ],
    [
      "decision-log",
      ["Keep an analysis decision log", "Giữ nhật ký quyết định phân tích"],
      [
        "A decision log makes distinctions between a planned analysis, a data-quality repair, an exploratory analysis, and an unplanned but defensible sensitivity test. Each entry has a date, decision or parameter, rationale, affected records, and consequences for interpretation. Logging a change is not the same as pretending the change was prespecified.",
        "Nhật ký quyết định tách phân tích dự kiến, sửa chất lượng dữ liệu, phân tích khám phá và kiểm tra độ nhạy phát sinh nhưng có lý. Mỗi dòng có ngày, quyết định hoặc tham số, lý do, bản ghi bị ảnh hưởng và hệ quả diễn giải. Ghi thay đổi không có nghĩa giả vờ thay đổi đã dự kiến.",
      ],
      [
        "Your plan defines an active wallet as two eligible transfers in 30 days. After noting one-transfer campaigns in the data, you also test a one-transfer definition. Keep the original analysis, label the alternative, report how the sample changes, and state which conclusion depends on the definition.",
        "Kế hoạch định nghĩa ví hoạt động là hai lần chuyển đủ điều kiện trong 30 ngày. Khi thấy chiến dịch một giao dịch, bạn thử thêm ngưỡng một. Giữ phân tích gốc, ghi nhãn thay thế, báo mẫu đổi ra sao và kết luận nào phụ thuộc định nghĩa.",
      ],
      [
        "What belongs in the decision log when the threshold is changed after inspection?",
        "Cần ghi gì khi đổi ngưỡng sau khi xem dữ liệu?",
      ],
      [
        [
          "When it changed, why, and which results differ",
          "Đổi lúc nào, vì sao và kết quả nào khác",
        ],
        ["Only the final threshold", "Chỉ ngưỡng cuối"],
        [
          "Nothing if the new result is more significant",
          "Không gì nếu kết quả mới ý nghĩa hơn",
        ],
      ],
    ],
    [
      "access-ethics",
      [
        "Workshop: design a low-risk data request",
        "Thực hành: thiết kế yêu cầu dữ liệu ít rủi ro",
      ],
      [
        "You want to study payment problems over a semester. An operations team could share counts by week and channel, or an identifiable export with a row per customer. Specify exactly which grain and fields answer your question, a deletion date, and an access owner. List one data element you will not request.",
        "Bạn muốn nghiên cứu lỗi thanh toán trong một học kỳ. Bộ phận vận hành có thể chia số đếm theo tuần và kênh, hoặc tệp định danh từng khách. Nêu cấp độ và trường cần, ngày xóa và người quản quyền. Liệt kê một trường sẽ không yêu cầu.",
      ],
      [
        "For a descriptive channel comparison, request eligible attempts and failures by channel and week. Ask how repeated retries are counted, whether small cells are suppressed, and who can approve access. Customer names and bank account numbers are unnecessary. If a record cannot be shared, write the limitation instead of obtaining it through an informal route.",
        "Để so mô tả kênh, xin số lần thử đủ điều kiện và số lỗi theo kênh, tuần. Hỏi tính lần thử lại thế nào, ô nhỏ có bị ẩn không và ai duyệt quyền. Không cần tên hay số tài khoản. Nếu không được chia bản ghi, viết giới hạn thay vì tìm đường không chính thức.",
      ],
      [
        "Which request matches a descriptive comparison by week and channel?",
        "Yêu cầu nào hợp so sánh mô tả theo tuần và kênh?",
      ],
      [
        [
          "Approved aggregate attempts and failures with units",
          "Số lần thử và lỗi gộp được phê duyệt, có đơn vị",
        ],
        ["Full names of users with one failure", "Tên mọi người có một lỗi"],
        [
          "The full customer database for future use",
          "Cơ sở khách hàng đầy đủ để dùng sau",
        ],
      ],
    ],
  ],
  design: [
    [
      "estimand",
      [
        "Name the quantity your proposal will estimate",
        "Gọi tên đại lượng đề cương sẽ ước tính",
      ],
      [
        "A research question can be converted into an estimand: name who is represented, which two conditions are compared, which outcome, and when. A change in take-up is not the same as a change in results among those already participating. Define whether your comparison is an association or an effect before writing the hypothesis.",
        "Có thể chuyển câu hỏi thành đại lượng cần ước lượng: nêu ai được đại diện, so hai điều kiện nào, kết quả gì, khi nào. Thay đổi tỷ lệ tham gia khác thay đổi kết quả trong số người đã tham gia. Định rõ so liên hệ hay tác động trước khi viết giả thuyết.",
      ],
      [
        "Suppose 100 eligible borrowers are offered a reminder and another 100 are not. If 60 in the offered group repay on time and 54 in the comparison group do, the offer-group difference is +6 percentage points. With random assignment it estimates an effect of the offer under the study conditions; comparing actual reminder readers instead can reintroduce selection.",
        "Giả sử 100 người đủ điều kiện được mời nhận nhắc và 100 người khác không được mời. Nếu 60 trong nhóm mời và 54 trong nhóm so trả đúng, chênh lệch nhóm mời là +6 điểm phần trăm. Khi phân ngẫu nhiên, đây ước tính tác động lời mời trong điều kiện nghiên cứu; so nhóm thực đọc có thể tái đưa lệch tự chọn.",
      ],
      [
        "What is the assignment-based difference?",
        "Chênh lệch theo nhóm được chỉ định là bao nhiêu?",
      ],
      [
        ["+6 percentage points", "+6 điểm phần trăm"],
        ["+60 percentage points", "+60 điểm phần trăm"],
        ["6% of the 60 repayments", "6% của 60 lượt trả"],
      ],
    ],
    [
      "mechanism-map",
      [
        "Workshop: draw a mechanism and an alternative",
        "Thực hành: vẽ cơ chế và giải thích khác",
      ],
      [
        "Draw three boxes for onboarding support, understanding of fees, and wallet usage. Connect a proposed mechanism. Add a fourth box, prior financial experience, and two arrows to variables it might influence. Name an observable pattern that distinguishes help with fees from a general difference in experience.",
        "Vẽ ba ô: hỗ trợ nhập môn, hiểu phí và dùng ví. Nối một cơ chế dự kiến. Thêm ô kinh nghiệm tài chính trước và hai mũi đến biến có thể bị ảnh hưởng. Nêu một mẫu quan sát giúp phân biệt hỗ trợ hiểu phí với khác biệt kinh nghiệm chung.",
      ],
      [
        "One possible chain is support → fee understanding → use. Experience may affect who seeks support and who uses the wallet. Compare responses to a fee-specific question and outcomes by baseline experience. If fee understanding improved after support, do not automatically control it away when the question concerns the total effect.",
        "Một chuỗi là hỗ trợ → hiểu phí → sử dụng. Kinh nghiệm có thể ảnh hưởng ai tìm hỗ trợ và ai dùng ví. So trả lời câu về phí cùng kết quả theo kinh nghiệm nền. Nếu hiểu phí tăng sau hỗ trợ, không tự động kiểm soát bỏ biến đó khi hỏi về tác động tổng.",
      ],
      [
        "Which variable is a proposed mediator, not a baseline confounder, in this diagram?",
        "Biến nào là trung gian dự kiến, không phải nhiễu nền, trong sơ đồ?",
      ],
      [
        ["Fee understanding after onboarding", "Hiểu phí sau nhập môn"],
        ["Prior financial experience", "Kinh nghiệm tài chính trước"],
        [
          "A randomly assigned baseline cohort label",
          "Nhãn nhóm nền được phân ngẫu nhiên",
        ],
      ],
    ],
    [
      "synthesis-grid",
      [
        "Clinic: turn conflicting findings into a research gap",
        "Thực hành: chuyển phát hiện trái chiều thành khoảng trống",
      ],
      [
        "Paper A records monthly digital transactions at large urban banks. Paper B interviews owners of rural microbusinesses who registered for a wallet. Their conclusions about adoption differ. Create a five-column evidence grid: population, outcome, data window, comparison, and limitation. Then propose one common operational definition.",
        "Bài A ghi giao dịch số hàng tháng ở ngân hàng lớn đô thị. Bài B phỏng vấn chủ cơ sở nhỏ nông thôn từng đăng ký ví. Kết luận chấp nhận khác nhau. Lập bảng năm cột: tổng thể, kết quả, thời gian, so sánh và giới hạn. Đề xuất một định nghĩa thao tác chung.",
      ],
      [
        "The data do not compare the same outcome: activity in logs differs from reported registration. A suitable gap is whether wallet registration becomes repeated eligible use in underserved settings. Define repeated use with a reference period and justify how it will be measured. Do not claim the two findings refute one another.",
        "Dữ liệu không so cùng kết quả: hoạt động trong nhật ký khác đăng ký tự báo. Khoảng trống phù hợp là đăng ký có chuyển thành dùng đủ điều kiện lặp lại ở nơi thiếu dịch vụ không. Định nghĩa dùng lặp với kỳ tham chiếu và giải thích cách đo. Không nói hai phát hiện bác bỏ nhau.",
      ],
      [
        "What would be the first repair before combining results?",
        "Sửa gì trước hết khi muốn kết hợp kết quả?",
      ],
      [
        [
          "Harmonize outcome definitions and document populations",
          "Thống nhất định nghĩa kết quả và ghi tổng thể",
        ],
        ["Use the most cited paper only", "Chỉ dùng bài được dẫn nhiều nhất"],
        [
          "Average registration and usage as if both were percentages of the same event",
          "Lấy trung bình đăng ký và dùng như phần trăm cùng sự kiện",
        ],
      ],
    ],
  ],
  search: [
    [
      "known-item",
      [
        "Test your query against a known useful paper",
        "Kiểm truy vấn bằng một bài hữu ích đã biết",
      ],
      [
        "Before running a full search, check whether the query finds a paper you already know fits. If it does not, search the exact title to see whether the source covers it. Then add concept blocks individually to detect a restrictive term, field, or year filter. This is a diagnostic, not proof the result set is exhaustive.",
        "Trước khi tìm đầy đủ, kiểm truy vấn có tìm được bài đã biết đủ tiêu chí không. Nếu không, tìm tiêu đề chính xác để xem nguồn có bao phủ. Sau đó thêm dần khối khái niệm để tìm từ, trường hoặc lọc năm quá chặt. Đây là chẩn đoán, không chứng minh bộ kết quả đầy đủ.",
      ],
      [
        "A relevant title says 'mobile money' but your query allows only 'e-wallet'. If a title search finds it, test whether broadening the technology block repairs the omission. If the database does not cover the title, use a complementary database rather than stretching a query in the wrong index.",
        "Tiêu đề liên quan dùng 'mobile money' còn truy vấn chỉ cho 'e-wallet'. Nếu tìm theo tên thấy bài, thử mở rộng khối công nghệ có sửa bỏ sót không. Nếu cơ sở không bao phủ tên, dùng cơ sở bổ sung thay vì kéo rộng truy vấn sai chỉ mục.",
      ],
      [
        "If the exact-title search succeeds but the concept query fails, what should you check next?",
        "Tìm chính xác thấy bài mà tìm khái niệm không thấy, nên kiểm điều gì?",
      ],
      [
        [
          "Restrictive terms, fields, and filters",
          "Từ, trường và bộ lọc quá chặt",
        ],
        [
          "Whether every source in the world lacks the paper",
          "Có phải mọi nguồn đều thiếu bài",
        ],
        [
          "Whether the DOI is a journal ranking",
          "DOI có phải thứ hạng tạp chí",
        ],
      ],
    ],
    [
      "export-reconcile",
      [
        "Clinic: reconcile record counts and study versions",
        "Thực hành: đối chiếu số bản ghi và phiên bản nghiên cứu",
      ],
      [
        "Database A exports 30 records and B exports 25. Nine have identical DOIs across files; an additional preprint and journal article have different DOIs but describe the same underlying study. Calculate the distinct imported records after DOI deduplication, then the number of candidate studies if the version pair is linked.",
        "Cơ sở A xuất 30 bản, B xuất 25. Có chín DOI trùng giữa hai tệp; thêm một cặp bản thảo và bài tạp chí khác DOI nhưng cùng nghiên cứu. Tính bản ghi riêng sau bỏ trùng DOI, rồi số nghiên cứu ứng viên nếu nối cặp phiên bản.",
      ],
      [
        "Removing nine repeated records gives 46. Linking the verified version pair leaves 45 candidate studies before eligibility screening. Keep an audit line from both identifiers to one study. If the outcomes or samples differ materially, describe the distinction rather than combining blindly.",
        "Bỏ chín bản lặp còn 46. Nối cặp đã xác minh còn 45 nghiên cứu ứng viên trước lọc. Giữ đường kiểm từ hai mã về một nghiên cứu. Nếu kết quả hoặc mẫu khác đáng kể, mô tả khác biệt thay vì gộp mù.",
      ],
      [
        "How many candidate studies remain after identifying the version pair?",
        "Còn bao nhiêu nghiên cứu ứng viên sau khi nhận ra cặp phiên bản?",
      ],
      [
        ["45", "45"],
        ["46", "46"],
        ["55", "55"],
      ],
    ],
    [
      "exclusion-audit",
      [
        "Workshop: screen borderline papers consistently",
        "Thực hành: lọc nhất quán bài sát tiêu chí",
      ],
      [
        "Your written criteria include real wallet use by Vietnamese consumers and original evidence. Classify three files: a review about wallets globally, a Vietnamese study measuring intention only, and a Vietnamese survey reporting at least one completed purchase. Write one exclusion reason for each rejected file and do not change the rule based on results.",
        "Tiêu chí ghi trước gồm dùng ví thật của người tiêu dùng Việt Nam và bằng chứng gốc. Phân ba tệp: tổng quan ví toàn cầu, nghiên cứu Việt Nam chỉ đo ý định, khảo sát Việt Nam báo có ít nhất một lần mua đã hoàn thành. Viết một lý do cho mỗi tệp loại, không sửa tiêu chí theo kết quả.",
      ],
      [
        "The third file is the eligible example. The first does not provide original evidence for the target population. The second does not measure the defined outcome. A scoping review could retain the first as background but not count it as an eligible primary study under these rules.",
        "Tệp ba là ví dụ phù hợp. Tệp một không có bằng chứng gốc cho tổng thể đích. Tệp hai không đo kết quả đã định nghĩa. Tổng quan phạm vi có thể giữ tệp một làm nền nhưng không tính là nghiên cứu gốc đủ điều kiện theo quy tắc này.",
      ],
      [
        "What is the primary exclusion reason for the intention-only Vietnamese study?",
        "Lý do loại chính cho bài Việt Nam chỉ đo ý định là gì?",
      ],
      [
        ["It does not measure completed use", "Không đo sử dụng đã thực hiện"],
        [
          "It has no eligible national setting",
          "Không có bối cảnh quốc gia phù hợp",
        ],
        ["All survey studies must be rejected", "Phải loại mọi khảo sát"],
      ],
    ],
  ],
} satisfies Record<string, Section["lessons"]>;
