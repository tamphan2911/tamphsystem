import { baLesson, chapter, t } from "./model";

export const prototypeProtocol = [
  baLesson({
    key: "capture-prototype-versions-and-comparable-trial-conditions",
    title: t(
      "Make a prototype result reproducible",
      "Ghi thử mẫu sao cho người khác có thể kiểm lại",
    ),
    minutes: 27,
    concept: t(
      "A trial protocol records the prototype version, task, initial state, conditions and outcome. Without it, improvement may be attributed to a design change that was never isolated. A build label is useful, but a build alone does not capture differences in examples or assistance.",
      "Biên bản thử mẫu ghi phiên bản, nhiệm vụ, trạng thái ban đầu, điều kiện và kết quả. Thiếu những chi tiết đó, nhóm có thể quy mức cải thiện cho một thay đổi thiết kế chưa từng được thử riêng. Có mã phiên bản vẫn chưa đủ nếu không ghi đề bài hay cách hỗ trợ có gì khác.",
    ),
    method: t(
      "Save the exact prompt and starting state for each run. Identify the one change the current comparison is meant to isolate, and list anything else that differs. If a difference cannot be held fixed, record it as a limitation or plan a separate comparison.",
      "Lưu đúng đề và trạng thái đầu của từng lượt. Chỉ rõ thay đổi nào cần đánh giá riêng và liệt kê những điều khác cũng đã đổi. Điều nào không giữ giống nhau được thì nêu là giới hạn hoặc lên một lượt so riêng.",
    ),
    reading: chapter(
      5,
      "Prototyping",
      t(
        "Compare what the prototype is supposed to reveal with what must be recorded to interpret its result.",
        "So điều muốn biết từ mẫu thử với thông tin phải ghi để hiểu đúng kết quả.",
      ),
      [
        33,
        "Conduct Elicitation",
        t(
          "Identify how the evidence collection method changes what must be captured.",
          "Xem cách thu thông tin quyết định ta cần ghi lại những gì.",
        ),
      ],
    ),
    worked: t(
      "Trial R11 recorded notice A3, a fictional claim with missing proof, and the instruction 'Find what you need to do next'. Trial R12 used A4, preselected the missing-proof tab and gave an example aloud. R12 was 20 seconds faster. This is not a clean comparison of A4 wording. Re-run both versions with the same initial view and unassisted prompt before attributing the difference.",
      "Lượt R11 dùng thông báo A3, hồ sơ giả lập thiếu chứng từ và đề ‘Hãy tìm xem bạn cần làm gì tiếp’. R12 dùng A4 nhưng mở sẵn thẻ thiếu chứng từ và đọc ví dụ cho người thử. R12 nhanh hơn 20 giây. Chưa thể quy mức nhanh hơn cho câu chữ A4. Hãy thử lại hai bản với cùng màn hình ban đầu, cùng đề và không gợi ý.",
    ),
    variation: t(
      "When updating a trial while it is still running, keep the version boundary. An analyst can summarize a sequence of iterations, but should not average results across conditions as if they were one trial.",
      "Nếu sửa cách thử khi đợt thử chưa xong, giữ rõ mốc đổi phiên bản. Có thể tổng kết các vòng thử, nhưng không lấy trung bình của những điều kiện khác nhau rồi gọi là một phép thử đồng nhất.",
    ),
    practice: [
      t(
        "Two teams used the same build, but one offered a link to the right tab immediately and the other waited. What fields would let you reanalyze the runs?",
        "Hai nhóm dùng cùng bản mẫu, nhưng nhóm một đưa ngay liên kết đến đúng thẻ, nhóm kia để người dùng tự tìm. Cần trường nào để phân tích lại?",
      ),
      t(
        "Record the initial screen, neutral task text, whether help was provided, when it was given, and the outcome before and after help. Compare unassisted trials separately.",
        "Ghi màn hình lúc bắt đầu, câu giao việc trung lập, có giúp không, giúp lúc nào và kết quả trước sau khi giúp. So riêng những lượt không trợ giúp.",
      ),
    ],
    check: [
      t(
        "What establishes that two trial results differ only in the wording being tested?",
        "Điều gì giúp khẳng định hai lượt chỉ khác phần câu chữ cần kiểm?",
      ),
      t(
        "A recorded common task, state, timing and assistance rule, with wording as the only planned change.",
        "Cùng đề, trạng thái, cách đo giờ và quy tắc hỗ trợ; chỉ câu chữ được thay theo kế hoạch.",
      ),
      t(
        "Participants used the same room.",
        "Người tham gia ngồi cùng một phòng.",
      ),
      t(
        "The faster trial has the latest build number.",
        "Lượt nhanh hơn dùng bản có số phiên bản mới nhất.",
      ),
    ],
  }),
  baLesson({
    key: "separate-think-aloud-evidence-from-timing-evidence",
    title: t(
      "Choose between listening to reasoning and measuring time",
      "Chọn lúc nghe người dùng nghĩ và lúc đo thời gian",
    ),
    minutes: 27,
    concept: t(
      "Think-aloud asks participants to describe what they are attending to or expecting as they work. It is useful for discovering interpretation problems. Speaking and facilitator probes can change how long the task takes. A quiet timed run and a think-aloud run answer different questions even if they use the same task.",
      "Thử vừa làm vừa nói yêu cầu người dùng diễn tả họ đang chú ý đến gì hoặc mong đợi điều gì. Cách này giúp phát hiện chỗ hiểu sai. Nhưng việc nói và câu hỏi xen vào có thể thay đổi thời gian làm. Một lượt làm im lặng để đo giờ và một lượt vừa làm vừa nói trả lời hai câu khác nhau dù cùng đề.",
    ),
    method: t(
      "Decide whether the result must explain reasoning or estimate task time. For interpretation, use neutral prompts such as 'What are you expecting now?' and label facilitator interventions. For time comparison, use a fixed start and stop and consistent silence or the same agreed protocol. Keep the outcomes separate in the report.",
      "Xác định cần hiểu cách người dùng nghĩ hay cần đo thời gian. Muốn hiểu cách suy nghĩ, hỏi trung lập như ‘Lúc này bạn nghĩ sẽ xảy ra gì?’ và đánh dấu lúc người hướng dẫn xen vào. Muốn so thời gian, dùng cùng mốc đầu cuối và cùng quy tắc im lặng hoặc cùng cách thử đã chốt. Báo hai kết quả riêng.",
    ),
    worked: t(
      "During a River think-aloud run, a claimant stops for 25 seconds to explain that ‘held’ might mean ‘rejected’. The run lasts 72 seconds. Another participant completes a quiet run in 48 seconds. The interpretation is useful evidence for revising the label. The 24-second difference is not clean evidence of a speed difference.",
      "Trong lượt vừa làm vừa nói ở River, một người dừng 25 giây giải thích họ có thể hiểu ‘tạm giữ’ là ‘bị từ chối’. Lượt đó dài 72 giây. Một người khác thử im lặng và xong sau 48 giây. Lời giải thích là căn cứ hữu ích để sửa nhãn. Chênh 24 giây chưa chứng minh mẫu này nhanh hơn mẫu kia.",
    ),
    variation: t(
      "A debrief after a quiet task preserves the timing measurement but relies more on recall. Use the recording or task checkpoints to prompt specific moments without telling the participant what they were supposed to think.",
      "Hỏi sau một lượt im lặng giúp giữ phép đo giờ, nhưng người dùng phải nhớ lại. Có thể dựa vào bản ghi hoặc các mốc thao tác để hỏi về từng lúc mà không gợi họ đáng lẽ phải nghĩ gì.",
    ),
    practice: [
      t(
        "You need to know why some users hesitate and whether the revised view changes completion time. Design two comparable observations.",
        "Cần biết vì sao một số người chần chừ và liệu màn hình sửa có làm đổi thời gian hoàn tất không. Hãy thiết kế hai phép quan sát.",
      ),
      t(
        "Use think-aloud or a neutral debrief to investigate the hesitation. Compare completion time with quiet runs under a common task, clock and help rule. Analyze the reasoning and timing separately.",
        "Dùng vừa làm vừa nói hoặc hỏi trung lập sau lượt để tìm nguyên nhân chần chừ. Muốn so thời gian, dùng các lượt im lặng cùng đề, cùng mốc giờ và cùng quy tắc giúp. Phân tích phần suy nghĩ và đo giờ riêng.",
      ),
    ],
    check: [
      t(
        "Which conclusion can a documented think-aloud run support most directly?",
        "Lượt vừa làm vừa nói được ghi đầy đủ hỗ trợ trực tiếp kết luận nào?",
      ),
      t(
        "Which wording users misunderstood during the task.",
        "Người dùng hiểu sai câu chữ nào khi làm.",
      ),
      t(
        "Exactly how much faster the screen is for all users.",
        "Màn hình nhanh hơn chính xác bao nhiêu với mọi người.",
      ),
      t(
        "Which notice reached the most people in production.",
        "Thông báo thật nào đã đến nhiều người nhất.",
      ),
    ],
  }),
  baLesson({
    key: "separate-visible-service-from-backstage-evidence",
    title: t(
      "Prototype the handoff behind a visible message",
      "Thử cả bước bàn giao đằng sau thông báo người dùng thấy",
    ),
    minutes: 30,
    concept: t(
      "A service blueprint separates what users see from internal actions, supporting systems and evidence. A visible confirmation and the internal handoff that justifies it are different events. A screen prototype can test meaning; an operational walk-through can expose whether someone actually receives the work it promises.",
      "Bản mô tả dịch vụ tách phần người dùng thấy khỏi bước nội bộ, hệ thống hỗ trợ và bằng chứng. Câu xác nhận hiển thị và sự kiện bàn giao làm căn cứ cho câu đó là hai việc khác nhau. Mẫu màn hình kiểm được cách hiểu; diễn thử quy trình giúp biết đã có ai thật sự nhận việc hay chưa.",
    ),
    method: t(
      "Choose one user-visible promise. For each step write the user action, visible message, backstage owner and observable evidence on one row. Add an interruption at the handoff. Ask what can truthfully be said when the evidence of delivery or ownership is missing.",
      "Chọn một lời hứa người dùng nhìn thấy. Mỗi bước ghi cùng một dòng: người dùng làm gì, thấy câu gì, ai phụ trách phía sau và bằng chứng nào chứng minh. Thêm một lần gián đoạn ở lúc chuyển việc. Xem có thể thông báo gì cho đúng khi chưa có chứng cứ người nhận đã tiếp quản.",
    ),
    worked: t(
      "| User sees | Backstage event | Evidence needed |\n| --- | --- | --- |\n| Form saved | Intake stores a draft | Draft ID |\n| Claim received | Intake accepts the submitted case | Receipt event with claim ID |\n| Under review | Review accepts assignment | Reviewer assignment record |\n\nIn the rehearsal, the receipt exists but review has not accepted the case. The portal may say ‘received’, not ‘under review’. A clearer badge is not a substitute for a reliable acceptance event.",
      "| Người dùng thấy | Việc diễn ra phía sau | Bằng chứng cần |\n| --- | --- | --- |\n| Đã lưu mẫu | Tiếp nhận lưu nháp | Mã bản nháp |\n| Đã nhận hồ sơ | Tiếp nhận xác nhận lượt nộp | Bản ghi tiếp nhận có mã hồ sơ |\n| Đang xét | Nhóm xét nhận phân công | Bản ghi giao người xét |\n\nLúc diễn thử đã có bằng chứng tiếp nhận, nhưng nhóm xét chưa nhận việc. Cổng có thể báo ‘đã nhận’, chưa được ghi ‘đang xét’. Nhãn dễ hiểu hơn không thay được bản ghi nhận bàn giao đáng tin.",
    ),
    variation: t(
      "If a release step can send a notice before delivery is confirmed, keep ‘queued’, ‘sent’ and ‘delivered’ separate where the distinction matters to users. Build the wording from what the service can actually prove.",
      "Nếu gửi báo mà chưa biết đã giao đến chưa, hãy tách ‘đã vào hàng’, ‘đã gửi’ và ‘đã đến’ ở nơi người dùng cần phân biệt. Chọn câu chữ dựa trên điều dịch vụ thật sự kiểm chứng được.",
    ),
    practice: [
      t(
        "A pickup page says ‘ready for collection’ when someone prints a label. Define the backstage evidence that would justify the message and what the user should see until it exists.",
        "Trang nhận đồ báo ‘đã sẵn sàng’ ngay khi in nhãn. Cần bằng chứng nội bộ nào để câu báo đúng, và trước đó nên hiện gì?",
      ),
      t(
        "Require a verified placement at the pickup point linked to the order. Until then show an accurate intermediate state, such as being prepared, rather than implying the item is waiting at the counter.",
        "Cần xác nhận kiện đã được đặt đúng điểm lấy, nối được với mã đơn. Trước đó hiện trạng thái trung gian đúng thực tế, như ‘đang chuẩn bị’, chưa nói đồ đã nằm ở quầy.",
      ),
    ],
    check: [
      t(
        "Which evidence supports showing ‘under review’?",
        "Bằng chứng nào đủ để hiện ‘đang xét’?",
      ),
      t(
        "The receiving role accepted the assignment under the agreed definition.",
        "Bên xét đã nhận việc theo định nghĩa đã chốt.",
      ),
      t("The intake page loaded quickly.", "Trang tiếp nhận tải nhanh."),
      t("A claimant opened the draft.", "Người nộp đã mở nháp."),
    ],
  }),
];
