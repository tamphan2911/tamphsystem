import { fintechLesson, source, sources, t } from "./model";

export const interviewDesign = [
  fintechLesson({
    key: "reconstruct-the-last-task-before-presenting-the-product",
    title: t(
      "Ask about the last real task before showing a solution",
      "Hỏi về lần làm việc thật gần nhất trước khi giới thiệu giải pháp",
    ),
    concept: t(
      "An interview about a past episode reconstructs a particular event, including what triggered the work, which steps happened and what outcome followed. A leading question suggests its own answer; asking people to predict what they would buy is not the same as observing a purchase. A participant's recollection is useful evidence, but it is not a verified timestamp or payment on its own.",
      "Phỏng vấn theo một lần làm việc cụ thể giúp dựng lại việc đã xảy ra: điều gì làm công việc bắt đầu, họ làm những bước nào và kết quả ra sao. Câu hỏi dẫn dắt gợi sẵn câu trả lời. Hỏi khách nghĩ mình sẽ mua gì không giống quan sát lần mua thật. Lời kể có ích, nhưng một mình lời kể chưa xác minh được giờ hay số tiền đã trả.",
    ),
    method: t(
      "Start with a neutral prompt about the most recent eligible case. Ask what happened right before, what happened next, who acted, how the person knew they were done, and which step they repeated or skipped. Ask for a blank or fictional reconstruction instead of identifiable transaction records. Separate observed evidence, participant estimates and your interpretation in the notes. Show the prototype in a separate part of the session.",
      "Mở đầu bằng câu trung lập về hồ sơ gần nhất đúng phạm vi. Hỏi ngay trước đó xảy ra gì, sau đó làm gì, ai làm, biết đã xong bằng cách nào và bước nào phải làm lại hoặc bỏ qua. Nhờ dựng lại bằng mẫu trống hoặc số giả, không lấy hồ sơ nhận diện giao dịch thật. Trong ghi chép, tách điều nhìn thấy, số khách ước lượng và cách nhóm diễn giải. Để phần giới thiệu nguyên mẫu sang đoạn riêng.",
    ),
    worked: t(
      "Instead of 'Would you pay for a faster reconciliation app?', ask a stall owner to describe the last payout they could not confirm. They recall moving a paper note to the next shift and show how they mark a fictional entry. They estimate it took 20 minutes, but do not have a time record. Record observed notation, reported delay and estimated effort separately. Ask how the next worker knew what to check; do not record that the owner spent 20 measured minutes or agreed to buy.",
      "Thay vì hỏi ‘Anh/chị sẽ trả tiền cho ứng dụng đối soát nhanh hơn chứ?’, nhờ chủ quầy kể khoản tiền về gần nhất họ chưa xác nhận được. Họ kể đã để giấy ghi chú lại cho ca sau và làm mẫu cách đánh dấu một khoản giả. Họ ước mất 20 phút nhưng không có giờ ghi lại. Tách cách đánh dấu đã quan sát, chậm trễ theo lời kể và thời gian ước lượng. Hỏi tiếp người ca sau biết cần kiểm gì; không ghi đã đo được 20 phút hay khách đồng ý mua.",
    ),
    variation: t(
      "If the participant has no recent example, do not supply one that makes your product look needed. Ask when the task last happened, whether someone else handles it, or whether the participant's segment does not encounter it. That negative observation can be as useful as a vivid problem story.",
      "Nếu người tham gia không có ví dụ gần đây, đừng đưa ví dụ thay để làm sản phẩm có vẻ cần thiết. Hỏi việc xảy ra lần cuối khi nào, có ai khác làm không hoặc nhóm khách này vốn không gặp việc đó. Một lần không thấy vấn đề có thể hữu ích ngang một câu chuyện rõ ràng.",
    ),
    practice: [
      t(
        "Rewrite 'Our automatic reminders should solve your late collections, shouldn't they?' as three neutral prompts about the last late collection. The customer says they think it took an hour to chase and shows a blank reminder checklist. State precisely which observations you can record.",
        "Đổi câu ‘Nhắc tự động của bên em sẽ giải quyết khoản thu chậm, đúng không?’ thành ba câu trung lập về khoản thu chậm gần nhất. Khách nói họ nghĩ đã mất một giờ để đòi và cho xem danh sách nhắc việc trống. Nêu chính xác điều gì có thể ghi nhận.",
      ),
      t(
        "Example: 'Tell me about the last receipt that was late.' 'What did you do first, and who acted after you?' 'How did you know the receipt had arrived or needed more follow-up?' Note that a blank checklist exists and was shown, and that one hour is a participant estimate. Neither establishes actual elapsed time, a purchase, or that reminders would fix the cause.",
        "Ví dụ: ‘Anh/chị kể khoản thu về chậm gần nhất được không?’ ‘Anh/chị làm gì trước, rồi ai làm tiếp?’ ‘Làm sao biết tiền đã về hay còn phải theo dõi?’ Ghi đã được xem bảng kiểm trống và một giờ là số khách ước tính. Chưa xác minh thời gian thật, quyết định mua hay khả năng xử lý nguyên nhân bằng lời nhắc.",
      ),
    ],
    reading: source(
      sources.interview,
      "Running Lean, chapter 8: Conducting Interviews",
      t(
        "Match one interview follow-up to the evidence it can and cannot provide.",
        "Ghép một câu hỏi tiếp với điều câu đó có thể và không thể giúp xác minh.",
      ),
    ),
    check: [
      t(
        "During an interview, a user estimates two hours and reconstructs the old process with invented values. Which record is defensible?",
        "Trong phỏng vấn, người dùng ước hai giờ và dựng lại cách làm cũ bằng số giả. Ghi thế nào có căn cứ?",
      ),
      t(
        "Record the reconstructed steps and label two hours as a self-reported estimate.",
        "Ghi các bước dựng lại và đánh dấu hai giờ là ước lượng theo lời người dùng.",
      ),
      t(
        "Record two hours as a time measured on production data.",
        "Ghi hai giờ là thời gian đo trên dữ liệu thật.",
      ),
      t(
        "Count the example as proof the customer bought a new product.",
        "Tính ví dụ là bằng chứng khách đã mua sản phẩm mới.",
      ),
    ],
    explanation: t(
      "The reconstruction shows a sequence. It does not verify the time of the original event or establish willingness to pay.",
      "Dựng lại giúp thấy trình tự. Nó không xác minh thời gian của lần thật hay mức sẵn lòng trả tiền.",
    ),
    minutes: 21,
  }),
  fintechLesson({
    key: "recruit-across-alternatives-not-only-enthusiasts",
    title: t(
      "Choose interviewees who can challenge your starting belief",
      "Chọn người phỏng vấn có thể phản biện giả định ban đầu",
    ),
    concept: t(
      "Purposive sampling recruits people with experience relevant to a question, not a sample designed to estimate the share of an entire market. Selection bias becomes a concern when recruitment makes some outcomes easier to see than others. Nonresponse is another uncertainty: invited people who decline can differ from those who attend. A disconfirming case helps define where a proposed problem does not apply.",
      "Chọn mẫu có chủ đích là mời người có trải nghiệm liên quan tới câu hỏi, không phải lấy mẫu để ước tỷ lệ toàn thị trường. Chệch do cách chọn có thể xảy ra nếu cách mời làm một số kết quả dễ xuất hiện hơn số khác. Người được mời nhưng không tham gia cũng có thể khác người đến. Trường hợp trái giả định giúp xác định vấn đề đề xuất không đúng ở đâu.",
    ),
    method: t(
      "Write the target practice and qualifying event first. Recruit through more than one relevant route, including users who kept their current alternative or stopped trying to change. Track eligible invitations, participation and recent episodes by route. Keep reasons for declining when known, without forcing a response. Use contrasting cases to refine the target and identify a next test; avoid stating a market prevalence from this design.",
      "Ghi trước cách làm đang tìm hiểu và sự kiện đủ điều kiện. Mời qua nhiều kênh liên quan, gồm cả người giữ cách cũ hoặc đã thôi tìm cách mới. Ghi số người đủ điều kiện được mời, số tham gia và tình huống gần đây theo từng kênh. Nếu biết lý do từ chối thì ghi, không ép trả lời. Dùng tình huống đối lập để thu hẹp nhóm đích và chọn phép thử tiếp; đừng từ đó suy tỷ lệ cả thị trường.",
    ),
    worked: t(
      "Ten owners from a fintech discussion group attend; seven describe a recent unresolved payment. A market association recruits eight: only two report that episode, and three describe bank alerts that already solve their need. The contrast suggests checking which current alternatives leave the job unsolved. It does not imply 9/18 of all owners experience the problem; the two routes were purposely selected and their response patterns are not known.",
      "Mười chủ quầy từ nhóm thảo luận fintech tham gia, bảy người kể khoản tiền về gần đây chưa xử lý. Hội chợ mời được tám chủ, chỉ hai người kể tình huống đó; ba người nói thông báo ngân hàng đã đáp ứng nhu cầu. Khác biệt gợi ý nên kiểm cách đang dùng nào còn để sót việc. Không suy 9/18 chủ quầy trên thị trường gặp vấn đề, vì hai kênh được chọn có chủ đích và chưa biết khác biệt về phản hồi.",
    ),
    variation: t(
      "If a newer script asks about disputes rather than unresolved payments, differences could reflect the question. Keep the trigger and interview window comparable when contrasting routes. Document changes before reusing older results.",
      "Nếu kịch bản mới hỏi tranh chấp thay vì tiền về chưa rõ, chênh lệch có thể do đổi câu hỏi. Giữ cùng loại sự kiện và thời gian khi so kênh. Ghi thay đổi trước khi dùng lại kết quả cũ.",
    ),
    practice: [
      t(
        "A co-op invites 18 eligible managers; eight participate and five describe the target episode. A software newsletter invites 12 eligible managers; nine participate and eight describe it. Calculate participation in each route and the share describing the episode among attendees. State one limit and design a follow-up that could reveal which current alternatives already work.",
        "Hợp tác xã mời 18 quản lý đủ điều kiện; tám người tham gia, năm người kể đúng tình huống cần tìm. Bản tin phần mềm mời 12 quản lý đủ điều kiện; chín người tham gia, tám kể tình huống đó. Tính tỷ lệ tham gia từng kênh và tỷ lệ kể đúng tình huống trong số tham gia. Nêu giới hạn và thiết kế một bước tiếp để biết cách cũ nào đã đáp ứng nhu cầu.",
      ),
      t(
        "Participation is 8/18 ≈ 44.4% and 9/12 = 75%. Among participants the episode shares are 5/8 = 62.5% and 8/9 ≈ 88.9%. They describe these participants, not market prevalence or a causal effect of the newsletter. Recruit managers who declined or chose not to switch, without assuming why they did so. Use the same recent event and ask how their existing alternative resolved it.",
        "Tỷ lệ tham gia là 8/18 ≈ 44,4% và 9/12 = 75%. Trong số tham gia, tỷ lệ kể đúng tình huống là 5/8 = 62,5% và 8/9 ≈ 88,9%. Kết quả chỉ mô tả người đã tham gia, không phải tỷ lệ thị trường hay tác động của bản tin. Mời quản lý đã từ chối hoặc giữ cách cũ, không đoán trước lý do. Dùng cùng sự kiện gần đây và hỏi cách hiện tại giúp họ xử lý ra sao.",
      ),
    ],
    reading: source(
      sources.interview,
      "Running Lean, chapter 8: Finding Prospects and Broad-Match Versus Narrow-Match Sprints",
      t(
        "Decide when a broad recruitment route is useful and when a narrower comparison is needed.",
        "Xác định khi nào cần mời rộng để tìm kiểu vấn đề và khi nào cần thu hẹp để so các nhóm tương đương.",
      ),
    ),
    check: [
      t(
        "Most interviewees were referred by the enthusiastic first buyer. What is a strong next step?",
        "Hầu hết người phỏng vấn do khách mua đầu tiên rất hào hứng giới thiệu. Bước tiếp theo nào hữu ích?",
      ),
      t(
        "Recruit relevant people who chose other alternatives or declined, using the same eligibility criteria.",
        "Mời thêm người phù hợp đã chọn cách khác hoặc từ chối, dùng cùng tiêu chí đủ điều kiện.",
      ),
      t(
        "Use the referrals as a random sample of all customers.",
        "Coi người được giới thiệu là mẫu ngẫu nhiên của mọi khách.",
      ),
      t(
        "Ignore all interviews outside the first buyer's network.",
        "Bỏ mọi cuộc phỏng vấn ngoài mạng lưới người mua đầu.",
      ),
    ],
    explanation: t(
      "The original route can surface real problems but has limited coverage. Contrasting cases can show when a problem does not lead to adoption.",
      "Kênh ban đầu có thể tìm thấy vấn đề thật nhưng độ bao quát hạn chế. Trường hợp đối lập giúp thấy lúc nào có vấn đề mà khách vẫn không đổi cách dùng.",
    ),
    minutes: 23,
  }),
];
