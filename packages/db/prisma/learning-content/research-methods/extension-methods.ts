import type { Section } from "./types";

export const extensionMethods = {
  endnote: [
    [
      "metadata-check",
      [
        "Clinic: repair four reference fields before citing",
        "Thực hành: sửa bốn trường tài liệu trước khi dẫn",
      ],
      [
        "An imported record has the first two authors reversed, a preprint year used for the journal version, a publisher in the journal field, and an article identifier entered in Pages although your selected style expects an article number. Make a field-by-field audit with the source of each correction.",
        "Bản nhập đảo hai tác giả đầu, dùng năm bản thảo cho bản tạp chí, ghi nhà xuất bản vào tên tạp chí, và nhập mã bài vào Trang dù kiểu đang dùng cần mã bài riêng. Lập bảng kiểm từng trường với nguồn của mỗi lần sửa.",
      ],
      [
        "Open the version you actually cite and verify the published byline, year, journal, and article locator on the publisher page or DOI record. Select the correct reference type. Preview the chosen style, since EndNote formatting may use a different field for electronic identifiers. Do not edit the generated bibliography as the first repair.",
        "Mở đúng phiên bản được dẫn và xác minh danh sách tác giả, năm, tên tạp chí, mã bài trên trang nhà xuất bản hoặc bản ghi DOI. Chọn đúng loại tài liệu. Xem trước kiểu, vì EndNote có thể lấy trường khác cho mã điện tử. Không bắt đầu bằng sửa danh mục tự sinh.",
      ],
      [
        "Which record should govern the author's published order?",
        "Nguồn nào quyết định thứ tự tác giả đã xuất bản?",
      ],
      [
        [
          "The byline of the version actually cited",
          "Danh sách tác giả trên phiên bản thực sự dẫn",
        ],
        [
          "Alphabetical order applied by the student",
          "Thứ tự chữ cái do sinh viên sắp",
        ],
        [
          "The order of appearance in the search tool",
          "Thứ tự xuất hiện trên công cụ tìm",
        ],
      ],
    ],
    [
      "citation-register",
      [
        "Reconcile in-text citations with the exported library",
        "Đối chiếu dẫn trong bài với thư viện xuất",
      ],
      [
        "Your editor needs the citations in the proposal and literature review to map to the RIS export. Build a small check table with the citation as printed, the actual source title or DOI, and whether the source supports the nearby claim. Similar author-year labels can refer to different references. Include only the records actually used unless told otherwise.",
        "Người đọc cần nối dẫn trong đề cương và tổng quan với tệp RIS. Lập bảng nhỏ gồm trích dẫn in ra, tiêu đề/DOI nguồn thật và nguồn có hỗ trợ luận điểm liền kề không. Dẫn tác giả–năm giống nhau có thể là bài khác. Chỉ kèm bản ghi đã dùng trừ khi có yêu cầu khác.",
      ],
      [
        "A line cites Nguyen (2024a) for better repayment and Nguyen (2024b) for improved access. Check which article each citation field uses, not the letter alone. If a style switch changes the lettering, verify that the same sources still support the two claims.",
        "Một dòng dẫn Nguyen (2024a) cho trả nợ tốt hơn và Nguyen (2024b) cho tăng tiếp cận. Kiểm trường dẫn trỏ bài nào, không chỉ chữ cái. Nếu đổi kiểu làm chữ đổi, xác minh nguồn vẫn hỗ trợ đúng hai luận điểm.",
      ],
      [
        "What is the most reliable way to match the citation to the exported reference?",
        "Cách đáng tin nhất để nối dẫn trong bài với bản ghi xuất là gì?",
      ],
      [
        [
          "Verify the linked work by title or DOI and correct version",
          "Xác minh công trình theo tên hoặc DOI và đúng phiên bản",
        ],
        ["Match the letter a or b only", "Chỉ khớp chữ a hay b"],
        [
          "Assume any work by that author supports the claim",
          "Giả định bài nào của tác giả cũng hỗ trợ",
        ],
      ],
    ],
    [
      "ris-rehearsal",
      [
        "Workshop: rehearse the project’s RIS export",
        "Thực hành: thử xuất RIS cho dự án",
      ],
      [
        "Create a group for the sources actually cited in your proposal. Compare it with both bibliographies. Export those selected records as RIS, then import the file into a separate blank practice library using the RIS filter. Check the record count and inspect a journal article, a report, and one entry with a diacritic or corporate author if present.",
        "Tạo nhóm các nguồn thật sự dẫn trong đề cương. So với hai danh mục. Xuất các bản ghi đã chọn dưới dạng RIS rồi nhập vào thư viện thực hành trống bằng bộ lọc RIS. Kiểm số lượng và xem một bài tạp chí, một báo cáo, một mục dấu tiếng Việt hoặc tác giả tổ chức nếu có.",
      ],
      [
        "A successful check preserves identifiers, types, titles, and author order. An RIS export is not a full library backup or a bundle of PDFs. For project submission use the checked RIS file; retain the master Word file and full EndNote backup separately for later revision.",
        "Kiểm thành công giữ mã, loại, tiêu đề và thứ tự tác giả. RIS không phải sao lưu thư viện đầy đủ hay gói PDF. Nộp RIS đã kiểm cho dự án; giữ riêng Word chính và sao lưu EndNote đầy đủ để sửa sau.",
      ],
      [
        "Which file belongs in the project's EndNote slot?",
        "Tệp nào thuộc mục EndNote của dự án?",
      ],
      [
        [
          "The verified RIS export of cited records",
          "Tệp RIS đã kiểm của các bản ghi trích dẫn",
        ],
        ["A screenshot of a bibliography", "Ảnh chụp thư mục"],
        ["The desktop .enl alone", "Chỉ tệp .enl desktop"],
      ],
    ],
  ],
  measurement: [
    [
      "denominator-rules",
      [
        "Clinic: define who is at risk of an event",
        "Thực hành: định nghĩa ai thuộc nhóm có thể xảy ra kết quả",
      ],
      [
        "You are measuring missed repayments by the due date. A portfolio has 150 active borrowers, 100 with payments due this month, and 12 known late payments; payment status is missing for eight of the 100. Name the analysis population and calculate the observed rate with missing outcomes not counted as on time.",
        "Bạn đo chậm trả ở ngày đến hạn. Danh mục có 150 người vay hoạt động, 100 người đến hạn tháng này, 12 đã biết chậm; tám trong 100 thiếu trạng thái. Nêu tổng thể phân tích và tính tỷ lệ quan sát khi không coi thiếu là đúng hạn.",
      ],
      [
        "The at-risk group is 100, not 150. The complete-case rate is 12/92 ≈ 13.04%. Report the eight missing. If all were truly on time, the rate is 12%; if all were late, it is 20%. These are simple bounds under the specified missing classifications.",
        "Nhóm có thể xảy ra kết quả là 100, không phải 150. Tỷ lệ trên ca đủ là 12/92 ≈ 13,04%. Báo tám ca thiếu. Nếu tất cả thật sự đúng hạn, tỷ lệ 12%; nếu tất cả chậm, 20%. Đây là giới hạn đơn giản dưới các cách phân dữ liệu thiếu đã nêu.",
      ],
      [
        "What denominator gives the complete-case rate?",
        "Mẫu số nào cho tỷ lệ trên ca đủ?",
      ],
      [
        ["92", "92"],
        ["100", "100"],
        ["150", "150"],
      ],
    ],
    [
      "pilot-questionnaire",
      [
        "Pilot a measure before collecting the full sample",
        "Thử thước đo trước khi thu mẫu đầy đủ",
      ],
      [
        "Cognitive interviewing tests how a respondent understands a question, recalls events, makes a judgment, and chooses a response. A small pilot can expose different reference periods or hidden assumptions. Record which question you change and whether the revised measure still represents the same construct.",
        "Phỏng vấn nhận thức xem người trả lời hiểu câu thế nào, nhớ sự kiện, đánh giá và chọn đáp án ra sao. Thử nhỏ có thể lộ kỳ tham chiếu khác nhau hoặc giả định ẩn. Ghi đã sửa câu nào và thước đo mới có còn đại diện cùng khái niệm không.",
      ],
      [
        "Replace 'Do you use mobile banking regularly?' with 'In the last 30 days, on how many days did you complete a banking transaction on a phone?' Define that merely checking a balance is excluded if the question is about transactions. Ask two pilot respondents to explain how they counted; do not infer reliability just because all questions received an answer.",
        "Thay 'Bạn có thường xuyên dùng ngân hàng di động không?' bằng 'Trong 30 ngày qua, bao nhiêu ngày bạn hoàn tất giao dịch ngân hàng trên điện thoại?' Nếu hỏi giao dịch thì nói chỉ xem số dư không tính. Hỏi hai người thử giải thích cách đếm; không suy độ tin cậy chỉ vì mọi câu được trả lời.",
      ],
      [
        "What changes most directly reduce ambiguity in the new question?",
        "Thay đổi nào giảm mơ hồ trực tiếp nhất?",
      ],
      [
        [
          "A defined time period and a defined action",
          "Thời gian và hành động được định nghĩa",
        ],
        [
          "Adding more adjectives to 'regularly'",
          "Thêm tính từ cho 'thường xuyên'",
        ],
        ["Removing the instructions for what counts", "Bỏ quy tắc tính cái gì"],
      ],
    ],
    [
      "sample-mix",
      [
        "Workshop: reweight an uneven sample",
        "Thực hành: tính lại trọng số mẫu lệch nhóm",
      ],
      [
        "A sample intentionally oversamples rural households. It has equal urban and rural sample sizes, with reported active use of 80% and 50%, respectively. The target frame is 70% urban and 30% rural. Compare the unweighted overall rate with a rate standardized to target composition.",
        "Mẫu lấy nhiều hộ nông thôn hơn có chủ đích. Cỡ mẫu đô thị và nông thôn ngang nhau, tỷ lệ dùng hoạt động lần lượt 80% và 50%. Khung đích gồm 70% đô thị, 30% nông thôn. So tỷ lệ chung không trọng số với tỷ lệ chuẩn hóa theo cơ cấu đích.",
      ],
      [
        "Unweighted: 0.5×80 + 0.5×50 = 65%. Standardized: 0.7×80 + 0.3×50 = 71%. The adjustment calibrates these group shares; it does not address unequal nonresponse or measurement errors within a group. State why the target composition is justified rather than choosing weights to make the result look better.",
        "Không trọng số: 0,5×80 + 0,5×50 = 65%. Chuẩn hóa: 0,7×80 + 0,3×50 = 71%. Điều chỉnh khớp tỷ phần nhóm nhưng không sửa không phản hồi hay lỗi đo khác nhau trong nhóm. Nêu căn cứ cơ cấu đích thay vì chọn trọng số làm kết quả đẹp.",
      ],
      [
        "What is the standardized rate in that frame?",
        "Tỷ lệ chuẩn hóa trong khung đó bằng bao nhiêu?",
      ],
      [
        ["71%", "71%"],
        ["65%", "65%"],
        ["56%", "56%"],
      ],
    ],
  ],
  methods: [
    [
      "interview-instrument",
      [
        "Clinic: rewrite a leading interview guide",
        "Thực hành: sửa hướng dẫn phỏng vấn dẫn dắt",
      ],
      [
        "Start with a chronological prompt about the last interaction, then ask for concrete steps and observable cues. Separate questions about what a participant did from how they felt. Leave neutral probes ready, including a question about cases that do not fit your expectation.",
        "Bắt đầu kể theo trình tự lần tương tác gần nhất rồi hỏi các bước cụ thể và dấu hiệu quan sát được. Tách câu người tham gia đã làm gì khỏi cảm nhận. Chuẩn bị câu hỏi gợi mở trung lập, kể cả trường hợp không khớp kỳ vọng.",
      ],
      [
        "A leading prompt is 'Did the confusing fee cause you to stop?' Rewrite it as 'What were you trying to do? What was the last screen you saw? At what point, if any, did you notice a fee?' Ask for a successful attempt as a contrast. This sequence supports analysis without forcing the proposed explanation.",
        "Câu dẫn dắt: 'Phí khó hiểu có khiến bạn dừng không?' Sửa thành 'Bạn định làm gì? Màn hình cuối thấy là gì? Nếu thấy phí thì thấy ở bước nào?' Hỏi thêm lần thành công để đối chiếu. Chuỗi này hỗ trợ phân tích mà không ép giải thích.",
      ],
      [
        "Which probe better supports an unbiased answer?",
        "Câu hỏi gợi mở nào hỗ trợ trả lời ít lệch hơn?",
      ],
      [
        [
          "What was the last step you completed?",
          "Bước cuối bạn đã hoàn thành là gì?",
        ],
        [
          "Everyone felt confused there, correct?",
          "Ai cũng bối rối ở đó, đúng không?",
        ],
        ["Was the bad design the only problem?", "Có phải chỉ vì thiết kế tệ?"],
      ],
    ],
    [
      "coding-agreement",
      ["Document disagreement without erasing it", "Ghi bất đồng thay vì xóa"],
      [
        "Create a working codebook with each code's inclusion, exclusion, and example. Double-code a small purposeful sample. When coders disagree, note whether the unit, definition, or interpretation differs; refine the rules and keep the original memos. An agreement percentage is descriptive, not proof that the coding is meaningful.",
        "Lập sổ mã có điều kiện dùng, loại và ví dụ. Hai người mã hóa một mẫu nhỏ có chủ đích. Khi bất đồng, ghi do đơn vị, định nghĩa hay cách hiểu; chỉnh quy tắc và giữ ghi chú cũ. Tỷ lệ đồng ý là mô tả, không chứng minh mã có ý nghĩa.",
      ],
      [
        "In ten excerpts, two coders agree on eight initial labels. They disagree on whether 'I thought it was free until the receipt' is pricing or disclosure. Define the observable line between a cost complaint and surprise about disclosure, then decide whether dual coding is justified instead of forcing one label silently.",
        "Trong mười đoạn, hai người đồng ý tám nhãn đầu. Họ khác nhau về 'Tôi tưởng miễn phí đến khi nhận biên lai': giá hay công bố. Định dấu hiệu phân biệt than phí cao với bất ngờ do công bố, rồi xét có nên gán hai mã thay vì buộc một nhãn âm thầm.",
      ],
      [
        "What is the strongest next action after observing this disagreement?",
        "Việc nào phù hợp nhất sau khi thấy bất đồng?",
      ],
      [
        [
          "Clarify code boundaries and compare example excerpts",
          "Làm rõ ranh giới mã và đối chiếu trích đoạn mẫu",
        ],
        ["Discard every disputed excerpt", "Xóa mọi đoạn bị tranh luận"],
        [
          "Treat the initial label count as population prevalence",
          "Coi số nhãn ban đầu là mức phổ biến tổng thể",
        ],
      ],
    ],
    [
      "joint-display",
      [
        "Workshop: integrate a survey and interviews",
        "Thực hành: tích hợp khảo sát và phỏng vấn",
      ],
      [
        "Survey respondents say they trust the payment app (82% agree), while interviews describe avoiding linking a primary bank account. Build a joint display with survey item, interview observation, convergence or divergence, and a follow-up measure. Separate reasons related to transaction reliability from reasons related to financial privacy.",
        "Khảo sát cho biết tin ứng dụng thanh toán (82% đồng ý), còn phỏng vấn kể tránh liên kết tài khoản chính. Lập bảng tích hợp với câu khảo sát, quan sát phỏng vấn, hội tụ hay khác biệt, và đo tiếp. Tách lý do tin thực hiện giao dịch khỏi riêng tư tài chính.",
      ],
      [
        "The streams may measure trust in different actions, not disagree about the same construct. Add items about execution reliability, permission clarity, and perceived risk of linking. Include follow-up cases with differing behaviors and say whether the revised question is exploratory or asks for a population estimate.",
        "Hai luồng có thể đo tin cậy với hành động khác nhau, không bất đồng về cùng khái niệm. Thêm mục tin thực hiện, rõ quyền truy cập, và rủi ro cảm nhận khi liên kết. Theo dõi các ca hành vi khác và nói câu mới khám phá hay cần ước tính tổng thể.",
      ],
      [
        "What is the most defensible interpretation before collecting new data?",
        "Diễn giải vững nhất trước khi thu thêm dữ liệu là gì?",
      ],
      [
        [
          "The two tools may capture distinct dimensions of trust",
          "Hai công cụ có thể đo hai chiều khác của tin cậy",
        ],
        ["The survey must be fabricated", "Khảo sát chắc chắn bịa"],
        [
          "Every interview contradicts exactly the same survey item",
          "Mọi phỏng vấn đều bác đúng cùng một câu",
        ],
      ],
    ],
  ],
} satisfies Record<string, Section["lessons"]>;
