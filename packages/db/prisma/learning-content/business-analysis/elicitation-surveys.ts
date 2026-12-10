import { baLesson, baPractice, chapter, reading, t } from "./model";

export const elicitationSurveys = [
  baLesson({
    key: "design-a-neutral-question-that-measures-one-thing",
    title: t(
      "Write survey questions that support a specific decision",
      "Viết câu hỏi khảo sát phục vụ đúng quyết định cần ra",
    ),
    minutes: 29,
    concept: t(
      "A questionnaire collects comparable answers, not direct observations of behavior. A leading question suggests an answer. A double-barreled item puts two ideas into one response; someone may judge them differently. Question wording, answer options and the time window all affect what the answer can mean.",
      "Bảng hỏi giúp thu câu trả lời có thể so sánh, chứ không trực tiếp quan sát hành vi. Câu dẫn dắt gợi sẵn đáp án. Câu hỏi kép gộp hai chuyện vào một câu trả lời, dù người dùng có thể đánh giá hai chuyện khác nhau. Cách hỏi, các lựa chọn và khoảng thời gian đều quyết định câu trả lời nói được điều gì.",
    ),
    method: t(
      "Start with the decision and specify the respondent's relevant experience. Ask one question per idea, in concrete neutral language, with a reference period. Give non-overlapping options, including not applicable when genuine. Ask a few participants to restate what each draft question means before distributing it.",
      "Bắt đầu từ quyết định cần ra, rồi xác định người trả lời phải có trải nghiệm nào. Mỗi câu chỉ hỏi một chuyện, dùng từ cụ thể, trung lập và có mốc thời gian. Các lựa chọn không được chồng lên nhau; thêm ‘không áp dụng’ khi thật sự có trường hợp đó. Trước khi phát bảng hỏi, mời vài người diễn đạt lại họ hiểu từng câu thế nào.",
    ),
    reading: reading(
      "Pew Research Center: Question wording",
      "https://www.pewresearch.org/writing-survey-questions/#question-wording",
      t(
        "Find the guidance on asking one thing at a time and comparing answer categories.",
        "Tìm hướng dẫn về cách mỗi câu chỉ hỏi một chuyện và cách đặt các lựa chọn.",
      ),
    ),
    worked: t(
      "River wants to decide whether to revise notice wording or delivery. Do not ask ‘Was our quick and helpful notice satisfactory?’. Ask ‘For the most recent claim you submitted in the past 30 days, did you receive a notice?’ (yes, no, not sure, no claim in that period). If yes, ask ‘After reading the notice, did you know what to do next?’ (yes, no, not sure). Recipients who understood a late notice and nonrecipients now have different records.",
      "River cần quyết sửa câu chữ hay sửa cách gửi. Đừng hỏi ‘Bạn có hài lòng với thông báo nhanh và hữu ích của chúng tôi không?’. Hãy hỏi ‘Với hồ sơ gần nhất bạn nộp trong 30 ngày qua, bạn có nhận được thông báo không?’ (có, không, không chắc, không nộp trong kỳ này). Nếu có, hỏi ‘Sau khi đọc, bạn có biết mình cần làm gì tiếp không?’ (có, không, không chắc). Người nhận muộn nhưng hiểu đúng và người không nhận sẽ không bị gộp thành một nhóm.",
    ),
    variation: t(
      "If a team also needs delivery time, ask about the elapsed period separately or use trustworthy timestamps. Avoid options such as ‘0 to 2 days’ and ‘2 to 5 days’: someone at exactly two days fits both.",
      "Nếu còn cần biết gửi chậm bao lâu, hỏi thời gian riêng hoặc dùng mốc giờ đáng tin. Tránh hai lựa chọn ‘0 đến 2 ngày’ và ‘2 đến 5 ngày’: đúng hai ngày sẽ lọt vào cả hai.",
    ),
    practice: [
      t(
        "Rewrite ‘Did the clear form and friendly staff make submission easy?’ so a negative answer can be traced to something actionable.",
        "Viết lại câu ‘Biểu mẫu rõ và nhân viên thân thiện có giúp bạn nộp dễ dàng không?’ sao cho câu trả lời không đạt chỉ ra được điều cần sửa.",
      ),
      t(
        "Ask separately about difficulty completing the form and the outcome of any contact with staff, referring to the same recent claim. Skip the staff question for people who did not contact staff.",
        "Hỏi riêng mức khó khi điền biểu mẫu và kết quả khi liên hệ nhân viên, dựa vào cùng hồ sơ gần đây. Bỏ qua câu về nhân viên với người không cần liên hệ.",
      ),
    ],
    check: [
      t(
        "What is the main problem with one rating for speed and clarity?",
        "Vì sao không nên dùng một điểm chung cho tốc độ và độ dễ hiểu?",
      ),
      t(
        "A single rating cannot show which of the two needs improvement.",
        "Một điểm không chỉ ra được phần nào trong hai phần cần sửa.",
      ),
      t(
        "A short question always produces too few responses.",
        "Câu ngắn luôn nhận được quá ít phản hồi.",
      ),
      t(
        "Two response categories must always overlap.",
        "Hai nhóm trả lời bắt buộc phải chồng lên nhau.",
      ),
    ],
  }),
  baLesson({
    key: "separate-sampling-coverage-from-the-response-rate",
    title: t(
      "Tell who could respond from who chose to respond",
      "Phân biệt ai có cơ hội trả lời với ai đã trả lời",
    ),
    minutes: 30,
    concept: t(
      "The target population is the group a decision concerns. A sampling frame is the practical list or mechanism through which members can be contacted. Undercoverage occurs when the frame misses part of the target. Nonresponse occurs after people in the planned sample have the opportunity to respond. A high reply rate cannot fix a group left off the invitation list.",
      "Tổng thể mục tiêu là nhóm mà quyết định sẽ tác động. Khung lấy mẫu là danh sách hoặc cách thực tế để tiếp cận người trong nhóm đó. Thiếu bao phủ xảy ra khi khung bỏ sót một phần tổng thể. Không phản hồi xảy ra sau khi người được chọn đã có cơ hội trả lời. Tỷ lệ trả lời cao không bù được cho nhóm không hề được mời.",
    ),
    method: t(
      "Write the eligibility rule. For this simple outreach exercise, separately report eligible people recorded, people invited and survey replies. Record what cannot be enumerated. Compare replies across known groups, and follow up the groups omitted or rarely reached. Do not present an opt-in sample as a representative estimate.",
      "Viết rõ ai đủ điều kiện. Trong bài tiếp cận đơn giản này, báo riêng số người đủ điều kiện đã biết, số được mời và số phản hồi. Ghi cả nhóm chưa thống kê được. So phản hồi theo nhóm đã biết và tìm cách tiếp cận nhóm bị sót hoặc ít trả lời. Không lấy nhóm tự nguyện làm mẫu đại diện mặc định.",
    ),
    reading: chapter(
      5,
      "Quantitative approaches",
      t(
        "Identify the decision this count supports and the limit of your contact list.",
        "Xác định số đếm hỗ trợ quyết định nào và danh sách liên hệ còn thiếu ai.",
      ),
      [
        32,
        "Prepare for Elicitation",
        t(
          "Note why the participant plan is part of preparation.",
          "Chú ý vì sao phải xác định người tham gia ngay trong kế hoạch chuẩn bị.",
        ),
      ],
    ),
    worked: t(
      "For the week, River knows of 70 online and 30 counter claimants. Thirty-five of 50 invited online claimants reply. None of the 30 counter users were invited. The online invitation reply rate is 35/50 = 70%; overall invitation reach is 50/100 = 50%. Nobody from the counter described their experience. The result does not justify redesigning the counter without gathering separate evidence there.",
      "Trong tuần, River biết có 70 người nộp trực tuyến và 30 người nộp tại quầy. Mời 50 người nộp trực tuyến, nhận 35 phản hồi. Không mời ai trong 30 người tại quầy. Tỷ lệ phản hồi của nhóm được mời trực tuyến là 35/50 = 70%; tỷ lệ tiếp cận chung bằng lời mời là 50/100 = 50%. Chưa ai ở quầy mô tả trải nghiệm của họ. Chưa đủ căn cứ để đổi cách phục vụ tại quầy nếu không thu thêm thông tin từ đó.",
    ),
    variation: t(
      "If people who abandoned the form never entered the system, neither the contact list nor the 100 known claimants represent that group. Use an approved recruitment route or state the gap rather than treating all dropouts as satisfied.",
      "Nếu người bỏ dở chưa từng vào danh sách của hệ thống, cả danh sách liên hệ lẫn 100 người đã biết đều không bao quát nhóm đó. Dùng cách mời đã được phép hoặc nêu rõ chỗ thiếu; không mặc định người bỏ dở đều hài lòng.",
    ),
    practice: [
      t(
        "A service invites 40 of 80 known weekday users and 10 of 20 weekend users; 24 and 2 reply. Calculate invitation reach and the separate invitation reply rates.",
        "Một dịch vụ mời 40 trong 80 người dùng ngày thường và 10 trong 20 người cuối tuần; nhận tương ứng 24 và 2 phản hồi. Tính tỷ lệ được mời và tỷ lệ phản hồi riêng.",
      ),
      t(
        "Invitation reach is 50% for each group. Reply rates are 24/40 = 60% weekday and 2/10 = 20% weekend. Similar invitation reach did not produce similar outcome coverage.",
        "Cả hai nhóm đều mời được 50%. Tỷ lệ phản hồi là 24/40 = 60% ngày thường và 2/10 = 20% cuối tuần. Mời theo tỷ lệ bằng nhau không bảo đảm thu được kết quả đồng đều.",
      ),
    ],
    check: [
      t(
        "No weekend users are on the contact list. What is the primary problem?",
        "Danh sách liên hệ không có người dùng cuối tuần. Vấn đề chính là gì?",
      ),
      t(
        "Undercoverage of the target population.",
        "Danh sách không bao phủ hết tổng thể mục tiêu.",
      ),
      t(
        "Weekend users chose not to respond to an invitation.",
        "Người dùng cuối tuần đã chọn không trả lời lời mời.",
      ),
      t("The weekday form was too short.", "Biểu mẫu ngày thường quá ngắn."),
    ],
  }),
  baLesson({
    key: "audit-recruitment-and-valid-answers-by-channel",
    title: t(
      "Workshop: Reconcile survey reach and valid answers",
      "Thực hành: Đối chiếu số người tiếp cận và số câu trả lời dùng được",
    ),
    minutes: 38,
    workshop: true,
    concept: t(
      "Participation and a usable answer are separate outcomes. A reply can leave the relevant question blank. For this training survey, report simple invitation reach, reply rates and item-specific denominators; these are descriptive ratios for known records, not a general survey response standard or a causal estimate.",
      "Tham gia khảo sát và có câu trả lời dùng được là hai kết quả khác nhau. Người gửi lại phiếu vẫn có thể bỏ trống câu đang xét. Với bài tập này, báo tỷ lệ được mời, tỷ lệ phản hồi và mẫu số của từng câu. Đây là tỷ lệ mô tả trên danh sách đã biết, không phải chuẩn tính chung cho mọi cuộc khảo sát hay ước lượng tác động.",
    ),
    method: t(
      "Open [the outreach register](" +
        baPractice +
        "/elicitation-survey-reach.csv). One row represents one channel and shift. Compare invited with known eligible. Compare replies with invited. Compare unclear with valid clarity answers (not with all replies). The column unclear is a subset of valid_clarity; a zero denominator means not measurable, not zero. No completed-case contact identifies people who abandoned the form before obtaining an ID.",
      "Mở [bảng theo dõi mời khảo sát](" +
        baPractice +
        "/elicitation-survey-reach.csv). Mỗi dòng là một kênh và ca. So số được mời với số đủ điều kiện đã biết; so số phản hồi với số được mời; so số trả lời ‘không rõ’ với số có câu trả lời hợp lệ về độ rõ, không chia cho toàn bộ phản hồi. Cột unclear nằm trong valid_clarity. Mẫu số bằng 0 nghĩa là không đo được, không phải tỷ lệ bằng 0. Danh sách hồ sơ đã nộp không nhận diện được người bỏ dở trước khi có mã.",
    ),
    worked: t(
      "Across the four rows there are 100 known eligible users, 50 invitations, 31 replies, and 26 valid clarity answers. Therefore reach is 50/100, reply is 31/50, and 8/26 answered that the notice was unclear. Counter received 6 replies to 10 invitations; of 5 valid clarity answers, 2 report unclear. There were no counter-evening invitations. Do not report zero problems for that cell or treat the overall 8/26 as a population estimate.",
      "Bốn dòng có 100 người đủ điều kiện đã biết, 50 lời mời, 31 phản hồi và 26 câu trả lời hợp lệ về độ rõ. Vậy tỷ lệ được mời là 50/100, tỷ lệ phản hồi 31/50, và có 8/26 người trả lời thấy thông báo chưa rõ. Tại quầy có 6 phản hồi trên 10 lời mời; hai trong năm câu hợp lệ báo chưa rõ. Ca tối tại quầy không mời ai. Không ghi ca đó không có vấn đề và không lấy 8/26 làm tỷ lệ của toàn bộ người dùng.",
    ),
    variation: t(
      "Matching invitation reach between channels would not automatically remove nonresponse or missing answers. Check each stage and describe which groups need follow-up.",
      "Mời được hai kênh với tỷ lệ bằng nhau chưa giải quyết được việc không trả lời hay bỏ trống câu hỏi. Kiểm từng bước và ghi nhóm nào cần hỏi tiếp.",
    ),
    practice: [
      t(
        "Add 6 invitations to the counter evening row, with 2 replies, 1 valid clarity answer and 1 unclear. Calculate revised overall reach, reply rate and unclear rate among valid answers. Does the change locate people who abandoned the form?",
        "Thêm cho ca tối tại quầy 6 lời mời, 2 phản hồi, 1 câu hợp lệ về độ rõ và câu đó báo chưa rõ. Tính lại tỷ lệ được mời, tỷ lệ phản hồi và tỷ lệ chưa rõ trong câu hợp lệ. Thay đổi này có tìm được người bỏ dở không?",
      ),
      t(
        "Reach is 56/100 = 56%; reply is 33/56, about 58.9%; unclear is 9/27, about 33.3%. The follow-up still covers known claimants only, so people who abandoned before getting an ID are not represented.",
        "Tỷ lệ được mời 56/100 = 56%; phản hồi 33/56, khoảng 58,9%; chưa rõ 9/27, khoảng 33,3%. Hỏi thêm vẫn chỉ trong danh sách người nộp đã biết, chưa có nhóm bỏ dở trước khi nhận mã.",
      ),
    ],
    check: [
      t(
        "How should the original counter-evening clarity result be reported?",
        "Báo kết quả độ rõ của ca tối tại quầy trong bảng gốc thế nào?",
      ),
      t(
        "Not measurable; there were no valid answers.",
        "Không đo được vì không có câu trả lời hợp lệ.",
      ),
      t(
        "Zero percent unclear because nobody complained.",
        "Không phần trăm chưa rõ vì không ai phàn nàn.",
      ),
      t(
        "The same result as the weekday counter.",
        "Bằng với kết quả quầy ban ngày.",
      ),
    ],
  }),
];
