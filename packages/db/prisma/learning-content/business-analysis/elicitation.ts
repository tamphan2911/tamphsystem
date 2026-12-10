import { baIntroduction, baLesson, chapter, t } from "./model";
import { elicitationObservation } from "./elicitation-observation";
import { elicitationGroups } from "./elicitation-groups";
import { elicitationConfirmation } from "./elicitation-confirmation";
import { elicitationSurveys } from "./elicitation-surveys";
import { elicitationPractice } from "./elicitation-practice";

export const businessElicitation = {
  key: "elicitation",
  title: t(
    "Elicitation and evidence",
    "Khai thác yêu cầu và kiểm chứng thông tin",
  ),
  lessons: [
    baIntroduction(
      t(
        "Which evidence answers the stakeholder's question?",
        "Cần bằng chứng nào để trả lời đúng câu hỏi?",
      ),
      [
        t(
          "Select a technique for actual behavior, past rules or opinions.",
          "Chọn cách tìm hiểu hành vi thực tế, quy tắc cũ hoặc ý kiến.",
        ),
        t(
          "Use interviews, observation, workshops and group discussions for different purposes.",
          "Dùng phỏng vấn, quan sát, buổi làm việc và thảo luận nhóm đúng mục đích.",
        ),
        t(
          "Read records and interfaces; confirm results and preserve disagreements.",
          "Đọc tài liệu và điểm kết nối; xác nhận kết quả, lưu cả chỗ bất đồng.",
        ),
        t(
          "Check questionnaire wording, coverage, and the origin of corroborating evidence.",
          "Rà cách hỏi, nhóm khảo sát có thể tiếp cận và nguồn gốc của bằng chứng đối chiếu.",
        ),
      ],
      t(
        "At River, staff say they cannot see reasons for rejected receipts. The published process says staff send reasons. Neither statement establishes what happens on a named claim.",
        "Ở River, nhân viên nói không xem được lý do từ chối chứng từ. Quy trình công bố nói có gửi lý do. Hai câu ấy chưa cho biết một hồ sơ cụ thể đã xảy ra thế nào.",
      ),
      t(
        "Prepare an elicitation plan, use more than one type of evidence, and revise claims that remain unsupported. Keep observations separate from authorizations.",
        "Lập kế hoạch thu thông tin, dùng hơn một loại bằng chứng và sửa nhận định chưa đủ căn cứ. Tách điều quan sát được khỏi việc được phép làm.",
      ),
    ),
    baLesson({
      key: "select-an-elicitation-method-for-the-evidence-needed",
      title: t(
        "Choose an elicitation technique for the question",
        "Chọn cách khai thác phù hợp với câu hỏi",
      ),
      minutes: 25,
      concept: t(
        "Elicitation is the disciplined gathering and testing of information needed to understand a change. A technique may reveal stated policy, observed behavior, records of past events or people's preferences. None establishes every type of fact. Asking users to name a preferred product is not the same as understanding the need.",
        "Khai thác yêu cầu là thu thập và kiểm thông tin có chủ đích để hiểu thay đổi. Một cách có thể làm rõ quy định được nêu, thao tác quan sát được, bản ghi sự kiện trước đây hoặc điều mọi người ưa thích. Không có cách nào chứng minh được cả bốn. Hỏi thích công cụ nào không đồng nghĩa đã hiểu nhu cầu.",
      ),
      method: t(
        "Write what you need to know and which evidence would support or contradict it. Choose a primary technique and a second, independent check when results matter. Decide who is in the sample, what cannot be accessed, and how to confirm the interpretation before converting it into a requirement.",
        "Viết điều cần biết và bằng chứng nào ủng hộ hoặc bác bỏ. Chọn cách chính và một cách đối chứng độc lập nếu kết quả quan trọng. Xác định chọn ai vào mẫu, không được truy cập gì và sẽ xác nhận cách hiểu ra sao trước khi chuyển thành yêu cầu.",
      ),
      reading: chapter(
        5,
        "Applicability of investigation techniques",
        t(
          "Match the method to the information type in the example.",
          "Ghép cách tìm hiểu với loại thông tin trong ví dụ.",
        ),
        [
          32,
          "Prepare for Elicitation",
          t(
            "Separate activity preparation from confirmation of results.",
            "Phân biệt chuẩn bị hoạt động với xác nhận kết quả sau đó.",
          ),
        ],
      ),
      worked: t(
        "The question ‘What reasons may staff disclose?’ calls for the approved procedure and the policy owner. ‘Do users actually receive a reason?’ calls for a sample of outputs with a matching delivery record. ‘Which wording do they understand?’ calls for a usability conversation or scenario. The records cannot decide what policy should be; the conversation cannot establish past delivery by itself.",
        "Câu ‘Nhân viên được nêu lý do nào?’ cần quy trình đã duyệt và người phụ trách chính sách. ‘Người nộp thực tế có nhận lý do không?’ cần mẫu thông báo ghép với bằng chứng đã gửi đến. ‘Người nhận hiểu câu chữ nào?’ cần thử tình huống hoặc trao đổi về cách dùng. Tệp ghi nhận không tự quyết quy định nên thế nào; lời trao đổi riêng không chứng minh đã gửi trước đây.",
      ),
      variation: t(
        "Where direct observation would expose sensitive information, use an authorised redacted trace or a simulated example and label what it cannot establish. Do not substitute a broad opinion survey and label it operational evidence.",
        "Nếu quan sát trực tiếp làm lộ thông tin nhạy cảm, dùng bản ghi đã bỏ nhận dạng được phép hoặc ca giả định; ghi rõ điều chưa thể xác nhận. Đừng dùng khảo sát ý kiến chung rồi gọi đó là bằng chứng việc đang làm.",
      ),
      practice: [
        t(
          "You need to know why callbacks rose and whether night applicants received a receipt. Choose evidence for both.",
          "Em cần biết vì sao cuộc gọi lại tăng và người nộp ban tối có nhận xác nhận không. Chọn bằng chứng cho cả hai.",
        ),
        t(
          "Interview or observe night operators about the reason and compare with retry and callback logs. Sample night submissions and reconcile each with delivery records to check receipt coverage. Do not treat the suspected reason as proven until the evidence agrees.",
          "Hỏi hoặc quan sát người trực tối để tìm lý do, rồi đối chiếu sổ gửi lại và cuộc gọi. Lấy mẫu hồ sơ nộp tối, ghép từng hồ sơ với bằng chứng giao thông báo. Chưa coi lý do dự đoán là đã chứng minh nếu các nguồn chưa nhất quán.",
        ),
      ],
      check: [
        t(
          "Which is the best first source for what an approved policy allows?",
          "Muốn biết quy định đã duyệt cho phép gì, trước hết xem ở đâu?",
        ),
        t(
          "The current authorized policy and its owner.",
          "Văn bản đang hiệu lực và người phụ trách chính sách.",
        ),
        t(
          "A list of common workarounds only.",
          "Chỉ danh sách các cách lách thao tác thường dùng.",
        ),
        t(
          "A vote on the preferred software.",
          "Phiếu chọn phần mềm được ưa thích.",
        ),
      ],
    }),
    baLesson({
      key: "interview-with-neutral-prompts-and-example-probes",
      title: t(
        "Interview without putting the preferred answer in the question",
        "Phỏng vấn mà không gợi sẵn câu trả lời",
      ),
      minutes: 26,
      concept: t(
        "An interview can uncover motivations, interpretations and concrete events. A leading question embeds a conclusion, so the answer may simply reflect the framing. An open prompt lets a stakeholder explain; a targeted probe asks for evidence or a counterexample. Silence or agreement after a suggestion is not independent confirmation.",
        "Phỏng vấn giúp hiểu lý do, cách hiểu và việc đã xảy ra. Câu hỏi dẫn dắt cài sẵn kết luận khiến người trả lời có thể nói theo cách đặt vấn đề. Câu mở cho họ kể; câu hỏi tiếp theo nhắm vào bằng chứng hoặc trường hợp ngược lại. Im lặng hay đồng ý sau khi mình gợi ý không phải xác nhận độc lập.",
      ),
      method: t(
        "Start with the most recent relevant event; ask the person to walk you through it. Probe the transition point, what evidence was visible, and a case where it differed. Separate verbatim meaning from your interpretation and ask for confirmation without forcing agreement.",
        "Bắt đầu từ lần gần nhất có liên quan; mời người được hỏi kể từng bước. Hỏi thêm mốc chuyển, bằng chứng họ nhìn thấy và một ca diễn ra khác. Phân biệt điều họ nói với cách em hiểu, rồi cho xác nhận mà không ép đồng ý.",
      ),
      worked: t(
        "Instead of ‘The inbox is too slow, isn't it?’, ask ‘Take the last complete claim. What did you do after accepting it?’. They report forwarding to Review and waiting until the Friday batch. Ask for the submission and receipt timestamps and ask about a claim that bypassed the batch. The evidence may support a release-rule hypothesis, not a diagnosis of slow email.",
        "Thay vì hỏi ‘Hộp thư chậm quá phải không?’, hỏi ‘Với hồ sơ đầy đủ gần nhất, sau khi nhận chị làm gì tiếp?’. Họ kể đã chuyển nhóm xét và chờ đợt thứ Sáu. Hỏi hai mốc gửi, nhận và một hồ sơ không phải đợi đợt. Bằng chứng có thể gợi rằng lịch chuyển là nguyên nhân, chưa cho thấy email chạy chậm.",
      ),
      variation: t(
        "When several roles share a meeting, first capture individual recollections on a disputed issue. Power differences can silence contrary evidence; record the split accounts and follow up separately.",
        "Nếu nhiều vai trò cùng họp, với việc còn tranh cãi nên lấy lời kể riêng trước. Chênh lệch vị trí có thể làm người có ý khác ngại nói; ghi các lời kể khác nhau và xác minh riêng.",
      ),
      practice: [
        t(
          "Rewrite 'Wouldn't a mobile approval fix the backlog?' as a neutral question plus one follow-up.",
          "Đổi câu ‘Duyệt trên điện thoại chẳng phải sẽ hết tồn sao?’ thành câu trung lập và một câu hỏi tiếp.",
        ),
        t(
          "Ask ‘Tell me what happened to the last claim that stayed open past the deadline.’ Then ask which step held it, how the owner knew, and whether a similar on-time claim followed a different route.",
          "Hỏi ‘Anh/chị kể lại hồ sơ gần nhất còn mở quá hạn được không?’. Sau đó hỏi mắc ở bước nào, người phụ trách biết bằng cách nào, và ca tương tự đúng hạn đi theo tuyến khác không.",
        ),
      ],
      check: [
        t(
          "Which prompt is least likely to lead the interviewee?",
          "Câu nào ít gợi sẵn câu trả lời nhất?",
        ),
        t(
          "Walk me through the last time you tried to send a decision.",
          "Kể lại lần gần nhất anh/chị gửi quyết định, từ đầu đến cuối.",
        ),
        t(
          "You would agree the portal caused every delay, right?",
          "Anh/chị đồng ý cổng thông tin làm trễ tất cả, đúng không?",
        ),
        t(
          "Which of these two replacement products should we buy?",
          "Trong hai phần mềm thay thế nên mua cái nào?",
        ),
      ],
    }),
    ...elicitationObservation,
    ...elicitationGroups,
    ...elicitationSurveys,
    ...elicitationPractice,
    ...elicitationConfirmation,
  ],
} as const;
