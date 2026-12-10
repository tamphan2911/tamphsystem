import { baLesson, chapter, t } from "./model";

export const elicitationObservation = [
  baLesson({
    key: "observe-work-with-a-consistent-event-protocol",
    title: t(
      "Observe actual work without confusing the sample with the process",
      "Quan sát công việc thật mà không lấy vài ca đại diện cả quy trình",
    ),
    minutes: 25,
    concept: t(
      "Observation records what people actually do in a defined situation. It can uncover waiting, handoffs and workarounds that accounts omit. A small observation does not establish prevalence. People may act differently while watched, and sampled channels or shifts may differ.",
      "Quan sát ghi việc người ta thực sự làm trong tình huống xác định. Có thể thấy lúc chờ, chuyển việc và cách xoay xở mà lời kể bỏ qua. Vài ca chưa nói hiện tượng phổ biến đến đâu. Có người làm khác khi biết có người xem, và ca hay kênh được chọn có thể khác nhau.",
    ),
    method: t(
      "Obtain permission, define start/end events, and record role, channel, clock, observed action and interpretation in separate fields. Compare regular and exception cases without capturing unnecessary personal information. Check older records or a second window before claiming a rate.",
      "Xin phép, thống nhất mốc đầu/cuối, rồi ghi riêng vai trò, kênh, giờ, việc thấy và cách hiểu. So ca thường với ngoại lệ mà không thu thông tin cá nhân không cần thiết. Đối chiếu sổ kỳ trước hoặc buổi quan sát khác trước khi kết luận tỷ lệ.",
    ),
    worked: t(
      "Three counter observations show paper printed before the electronic claim is logged. At 10:04 one clerk prints; at 10:14 the entry is recorded; at 10:19 Review acknowledges. Record these as three events. ‘The printed receipt starts the service clock’ remains an interpretation until confirmed against the rule. Compare evening cases before saying the pattern applies to every shift.",
      "Ba lượt ở quầy thấy in phiếu trước khi ghi hồ sơ điện tử. Một lượt in 10:04, ghi sổ 10:14 và nhóm xét xác nhận 10:19. Ghi thành ba mốc. ‘Phiếu in là lúc bắt đầu tính hạn’ vẫn là cách hiểu đến khi đối chiếu quy định. Xem cả ca tối trước khi nói mọi ca đều như nhau.",
    ),
    variation: t(
      "If someone demonstrates an ideal flow using a model case, label it a walkthrough, not measured operational time.",
      "Nếu nhân viên diễn lại luồng chuẩn bằng hồ sơ mẫu, ghi là diễn giải thao tác, không phải đo thời gian hoạt động thật.",
    ),
    practice: [
      t(
        "Two observed web cases needed no follow-up; three phone cases did. State a conclusion and next sample.",
        "Hai hồ sơ web quan sát không phải hỏi lại; ba ca điện thoại phải hỏi. Nêu kết luận và mẫu cần xem thêm.",
      ),
      t(
        "In these five observations only phone cases needed follow-up. Sample both channels over comparable periods and distinguish case complexity from channel before estimating a service-wide difference.",
        "Trong năm lượt đã xem, chỉ ca điện thoại cần hỏi lại. Lấy thêm cả hai kênh ở thời điểm tương đương và tách độ khó hồ sơ khỏi kênh trước khi tính chênh toàn dịch vụ.",
      ),
    ],
    check: [
      t(
        "Can one walkthrough estimate daily waiting time?",
        "Diễn giải một ca mẫu có đủ ước thời gian chờ hằng ngày không?",
      ),
      t(
        "No; collect comparable actual events over an appropriate window.",
        "Không; thu mốc hoạt động thật có thể so trong khoảng phù hợp.",
      ),
      t(
        "Yes if the demonstration used the approved procedure.",
        "Có nếu diễn theo quy trình đã duyệt.",
      ),
      t(
        "Yes if the analyst's stopwatch was precise.",
        "Có nếu đồng hồ bấm giờ chính xác.",
      ),
    ],
  }),
  baLesson({
    key: "reconcile-policy-documents-with-operational-records",
    title: t(
      "Use document analysis to separate prescribed and actual work",
      "Phân tích tài liệu để tách quy định và thao tác thực tế",
    ),
    minutes: 29,
    concept: t(
      "A policy describes what should happen; a completed record provides limited evidence of what did happen. Drafts, archived versions and automatic fields differ in reliability. Document absence is not automatically evidence that an action did not occur.",
      "Quy định nói nên làm gì; bản ghi đã điền chỉ cho biết một phần việc đã xảy ra. Nháp, bản lưu cũ và trường tự điền không đáng tin như nhau. Không thấy bản ghi chưa đủ kết luận việc không diễn ra.",
    ),
    method: t(
      "Record date, effective version, owner, intended use and coverage. Extract what each source supports. Compare identifiers and event definitions across records. Flag missing or contradictory values and identify who can supply corroboration.",
      "Ghi ngày, bản hiệu lực, nơi quản lý, mục đích và phạm vi nguồn. Rút đúng điều nguồn hỗ trợ. So mã và định nghĩa mốc giữa các sổ. Đánh dấu giá trị thiếu hay trái nhau và tìm ai có căn cứ để đối chiếu.",
    ),
    reading: chapter(
      5,
      "Background research",
      t(
        "Classify each artifact below before drawing a conclusion.",
        "Xếp loại từng tài liệu bên dưới trước khi kết luận.",
      ),
      [
        34,
        "Confirm Elicitation Results",
        t(
          "Choose a cross-check for the contradictory evidence.",
          "Chọn phép đối chiếu để làm rõ bằng chứng trái nhau.",
        ),
      ],
    ),
    worked: t(
      "An approved procedure requires a decline reason. Nine sample notices have it; the tenth export is blank. Before saying the reviewer failed, inspect the original decision log for the claim and its export mapping. If the original has the reason, the gap is in transmission; if both are blank, confirm the intended treatment with the responsible role.",
      "Quy trình yêu cầu ghi lý do từ chối. Chín thông báo mẫu có nội dung, bản xuất thứ mười trống. Trước khi nói người xét bỏ bước, xem sổ quyết định gốc của đúng hồ sơ và cách ghép trường khi xuất. Sổ gốc có lý do thì thiếu ở khâu chuyển; cả hai trống thì hỏi đúng người phụ trách về cách xử lý.",
    ),
    variation: t(
      "If the case predates the version that introduced the field, check the rule effective at that time.",
      "Nếu hồ sơ có trước bản thêm trường, đối chiếu quy định có hiệu lực vào lúc đó.",
    ),
    practice: [
      t(
        "A training guide says second approval is optional; the signed current rule requires it above a threshold. What do you retain and verify?",
        "Hướng dẫn tập huấn ghi duyệt lần hai tùy chọn; quy tắc đã ký bắt buộc từ một ngưỡng. Giữ và kiểm những gì?",
      ),
      t(
        "Keep both versions and record a contradiction. Confirm the signed rule covers the release and sample cases around the threshold. Ask the training owner to align the guide.",
        "Giữ hai bản và ghi mâu thuẫn. Kiểm văn bản ký áp dụng cho bản đang xét và lấy mẫu sát ngưỡng. Đề nghị người phụ trách tập huấn sửa hướng dẫn.",
      ),
    ],
    check: [
      t(
        "Does a field in a new template prove old records used it?",
        "Mẫu mới có một trường. Có chứng minh bản ghi cũ dùng trường đó không?",
      ),
      t(
        "No; identify the effective version and inspect actual records.",
        "Không; xác định phiên bản áp dụng rồi xem bản ghi thật.",
      ),
      t("Yes; existence establishes use.", "Có; có trường nghĩa là đã dùng."),
      t(
        "Yes if several staff know the template.",
        "Có nếu nhiều nhân viên biết mẫu.",
      ),
    ],
  }),
  baLesson({
    key: "elicitate-an-interface-contract-from-real-boundaries",
    title: t(
      "Analyse what crosses an interface and how receipt is confirmed",
      "Phân tích thông tin đi qua điểm kết nối và cách xác nhận đã nhận",
    ),
    minutes: 27,
    concept: t(
      "An interface is a boundary where a person, team or system exchanges information with another. Interface analysis establishes meaning, timing, ownership, validation and failure handling. Matching names do not guarantee matching semantics or accepted delivery.",
      "Điểm kết nối là ranh giới một người, nhóm hoặc hệ thống trao đổi thông tin với bên khác. Phân tích kết nối làm rõ ý nghĩa, mốc giờ, trách nhiệm, điều kiện kiểm và xử lý khi hỏng. Tên giống nhau chưa bảo đảm cùng nghĩa hay bên nhận đã chấp nhận.",
    ),
    method: t(
      "Use an approved sample on both sides. Record identifiers, required fields, units, acknowledgements and the failure owner. Walk through valid, incomplete and repeated exchanges. Compare the stated contract with observed traces, using non-sensitive samples.",
      "Dùng mẫu được phép ở cả hai phía. Ghi mã, trường bắt buộc, đơn vị, xác nhận và ai xử lý khi hỏng. Thử lượt hợp lệ, lượt thiếu và lượt lặp. So điều khoản kết nối với mốc quan sát được trên mẫu không nhạy cảm.",
    ),
    worked: t(
      "Intake and Finance both use `approved_date`. Intake means when the reviewer decided; Finance means when the payment instruction was accepted. Preserve both events under distinct names, link them to the same claim ID and have each role check a delayed-acceptance example. The receipt should distinguish rejected from accepted rows.",
      "Tiếp nhận và tài chính cùng dùng `approved_date`. Tiếp nhận hiểu là lúc người xét quyết; tài chính hiểu là lúc lệnh chi được nhận. Giữ hai mốc ở hai trường khác tên, nối cùng mã hồ sơ và nhờ mỗi vai trò kiểm ví dụ nhận chậm. Xác nhận phải tách dòng bị từ chối và dòng đã nhận.",
    ),
    variation: t(
      "For a manual spreadsheet handoff, acceptance can be a reviewer mark in a controlled register. An API is not required.",
      "Nếu bàn giao thủ công qua bảng tính, có thể ghi xác nhận của người nhận trong sổ phân quyền. Không nhất thiết dùng API.",
    ),
    practice: [
      t(
        "One file has amount in VND and the receiver reads it as thousands of VND. Give a contract clause and a test.",
        "Tệp ghi số tiền theo đồng, bên nhận lại hiểu là nghìn đồng. Viết một điều khoản kết nối và ca kiểm.",
      ),
      t(
        "State the unit explicitly. Send a sample amount of 25,000 VND and verify it still means 25,000 VND on receipt, not 25 million. Name who rejects an unclear unit.",
        "Ghi đơn vị rõ. Gửi mẫu 25.000 đồng rồi kiểm bên nhận vẫn hiểu 25.000 đồng, không phải 25 triệu. Ghi ai từ chối khi đơn vị chưa rõ.",
      ),
    ],
    check: [
      t(
        "Two connected files use an identical field name. What still needs verification?",
        "Hai tệp trao đổi có trường trùng tên. Còn cần kiểm gì?",
      ),
      t(
        "Meaning, units, timing and receiver confirmation.",
        "Ý nghĩa, đơn vị, mốc giờ và cách bên nhận xác nhận.",
      ),
      t(
        "Nothing, because the spelling matches.",
        "Không cần gì vì viết giống nhau.",
      ),
      t("Only the fonts in the export.", "Chỉ kiểu chữ của tệp xuất."),
    ],
  }),
];
