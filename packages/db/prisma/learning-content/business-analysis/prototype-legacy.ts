import { baLesson, chapter, t } from "./model";

export const prototypeLegacy = [
  baLesson({
    key: "decide-whether-to-retain-replace-or-retire-a-workaround",
    title: t(
      "Decide whether a legacy workaround should survive",
      "Quyết định có nên giữ cách xử lý tạm của hệ thống cũ",
    ),
    minutes: 30,
    concept: t(
      "A workaround is a way of obtaining an outcome when the standard process does not fit. It can carry valuable local knowledge, compensate for a missing control, or introduce a new risk. Frequency alone neither authorizes a practice nor proves that it should be removed.",
      "Cách xử lý tạm giúp đạt kết quả khi quy trình thông thường không phù hợp. Nó có thể chứa kinh nghiệm hữu ích, bù một bước kiểm còn thiếu hoặc tạo rủi ro mới. Chỉ biết dùng thường xuyên chưa chứng minh cách đó được phép, cũng chưa đủ để bỏ.",
    ),
    method: t(
      "Record the trigger, reason, affected people and result. Compare the practice with the effective business rule. Reproduce a synthetic case with and without the workaround. Decide whether to retain it with explicit controls, replace it with an equivalent approved path, or retire it after solving the underlying need.",
      "Ghi khi nào phải làm tạm, vì sao, ai bị ảnh hưởng và kết quả gì. So với quy tắc đang có hiệu lực. Thử một hồ sơ giả lập khi có và không có bước tạm. Chọn giữ nhưng thêm điều kiện rõ, thay bằng luồng tương đương được duyệt, hoặc bỏ sau khi đã giải quyết nhu cầu gốc.",
    ),
    reading: chapter(
      11,
      "Using models to maintain a solution",
      t(
        "Look for ways to use a model to preserve intent, rather than copy screens.",
        "Tìm cách dùng mô hình để giữ đúng mục đích, không chỉ sao chép màn hình.",
      ),
      [
        38,
        "Maintain Requirements and Designs",
        t(
          "Check which parts of a requirement should remain useful after the change.",
          "Kiểm phần nào của yêu cầu vẫn cần dùng sau thay đổi.",
        ),
      ],
    ),
    worked: t(
      "River staff annotate cases whose proof is pending so the night shift does not accidentally discard them. The local spreadsheet is not approved for personal data, but the continuity need is real. Keep the requirement for a visible pending-proof status and authorized ownership; replace the spreadsheet with an approved record. Rehearse the handover and make sure the old spreadsheet is no longer needed.",
      "Nhân viên River đánh dấu hồ sơ đang chờ chứng từ để ca tối không gạt nhầm. Bảng tính tự lập không được phép chứa thông tin cá nhân, nhưng nhu cầu bàn giao là thật. Giữ yêu cầu phải thấy trạng thái chờ chứng từ và biết ai có quyền xử lý; thay bảng ngoài bằng sổ được phép dùng. Diễn thử bàn giao rồi kiểm không còn phải dựa vào bảng cũ.",
    ),
    variation: t(
      "A workaround used only once may still be essential if it protects users during an outage. Evaluate consequences and authority as well as frequency.",
      "Một cách xử lý tạm mới dùng một lần vẫn có thể cần thiết nếu nó bảo vệ người dùng khi hệ thống gián đoạn. Đánh giá hệ quả và thẩm quyền bên cạnh tần suất.",
    ),
    practice: [
      t(
        "Staff invent a color to mark requests awaiting a callback. The color lacks a text equivalent. What should survive in a replacement service?",
        "Nhân viên tự dùng màu đánh dấu hồ sơ đang chờ gọi lại. Màu không có nhãn chữ. Khi thay dịch vụ, nên giữ điều gì?",
      ),
      t(
        "Keep the need to identify callbacks and their owner. Provide a clear accessible status and an approved tracking rule rather than copying the color as the sole indicator.",
        "Giữ nhu cầu nhận ra hồ sơ chờ gọi và người phụ trách. Dùng trạng thái rõ, tiếp cận được và cách theo dõi đã duyệt; không giữ màu làm dấu hiệu duy nhất.",
      ),
    ],
    check: [
      t(
        "A workaround is common but breaches the allowed data-sharing rule. What is the right next step?",
        "Một cách xử lý tạm dùng thường xuyên nhưng sai quy tắc chia sẻ dữ liệu. Nên làm gì?",
      ),
      t(
        "Find the legitimate need and test a permitted way to meet it.",
        "Xác định nhu cầu chính đáng và thử cách đáp ứng được phép.",
      ),
      t(
        "Copy the workaround because staff rely on it.",
        "Chép nguyên cách làm vì nhân viên đang dùng.",
      ),
      t(
        "Remove it without checking the work it supports.",
        "Bỏ ngay mà không xem nó đang hỗ trợ việc gì.",
      ),
    ],
  }),
  baLesson({
    key: "measure-inter-rater-agreement-on-prototype-observations",
    title: t(
      "Check whether two observers interpret the trial the same way",
      "Kiểm hai người quan sát có chấm lượt thử giống nhau không",
    ),
    minutes: 28,
    concept: t(
      "Inter-rater agreement measures how often separate observers apply a classification identically. It is not the same as accuracy or validity. High agreement can result from calling nearly everything successful, and low agreement may expose an unclear rule rather than poor user performance.",
      "Độ nhất trí giữa người chấm cho biết hai người quan sát xếp kết quả giống nhau bao nhiêu lần. Nó không đồng nghĩa với chấm đúng hay đo đúng điều cần đo. Nhất trí cao có thể do cả hai gọi gần như mọi lượt là đạt; nhất trí thấp có thể do tiêu chí mơ hồ chứ không phải người dùng làm kém.",
    ),
    method: t(
      "Have both observers classify the same valid sample independently, before discussing it. Count matched classifications and divide by jointly classified cases. Inspect which categories disagree and refine definitions and examples. Keep original scores for audit; distinguish them from adjudicated results.",
      "Cho hai người chấm riêng cùng tập lượt hợp lệ, chưa trao đổi trước. Đếm lượt xếp giống rồi chia số lượt cả hai đã chấm. Xem thường bất đồng ở nhóm nào và làm rõ tiêu chí bằng ví dụ. Giữ điểm gốc để đối chiếu; ghi kết quả đã thống nhất sau vào chỗ khác.",
    ),
    worked: t(
      "In 12 trials, the observers agree on seven independent successes and two failures. They disagree on three attempts where the facilitator repeated part of the task. Agreement is 9/12 = 75%. Clarify whether repeating neutral instructions counts as assistance, then score a new sample. Do not present the 75% as the task success rate.",
      "Trong 12 lượt, hai người cùng xếp bảy lượt là tự làm được và hai lượt là không đạt. Họ bất đồng ở ba lượt người hướng dẫn nhắc lại một phần đề. Độ nhất trí là 9/12 = 75%. Chốt nhắc lại câu trung lập có tính là trợ giúp không rồi cho chấm một mẫu khác. Không báo 75% thành tỷ lệ người dùng làm được.",
    ),
    variation: t(
      "If the observers agree on 19 of 20 cases, but the only disagreement concerns unauthorized disclosure, the high average does not settle the decision. Review that case separately.",
      "Nếu hai người giống nhau ở 19 trên 20 lượt nhưng lượt tranh cãi duy nhất liên quan lộ thông tin, tỷ lệ chung cao không đủ để chốt. Phải xem riêng ca đó.",
    ),
    practice: [
      t(
        "Two testers agree on eight of ten ratings. Both disagreements concern whether a hint counts as help. Report agreement and name the next check.",
        "Hai người chấm giống ở tám trong mười lượt. Hai lượt khác nhau đều vì chưa rõ một lần gợi ý có tính là trợ giúp không. Báo độ nhất trí và nêu việc tiếp theo.",
      ),
      t(
        "Agreement is 80%. Write a specific rule with a hint and a neutral restatement example, then compare independent scoring on fresh trials.",
        "Độ nhất trí là 80%. Viết quy tắc cụ thể với ví dụ gợi ý và ví dụ chỉ nhắc lại trung lập, rồi cho chấm riêng các lượt mới.",
      ),
    ],
    check: [
      t(
        "What does 80% observed agreement mean here?",
        "Độ nhất trí quan sát 80% nghĩa là gì trong bài này?",
      ),
      t(
        "Observers assigned the same category in 80% of the cases both rated.",
        "Hai người xếp cùng nhóm ở 80% số lượt cả hai đã chấm.",
      ),
      t(
        "Exactly 80% of participants succeeded.",
        "Chính xác 80% người tham gia làm được.",
      ),
      t(
        "The classification must be correct for every critical case.",
        "Chắc chắn phân loại đúng mọi ca nghiêm trọng.",
      ),
    ],
  }),
  baLesson({
    key: "reconcile-legacy-and-proposed-decisions-in-a-shadow-trial",
    title: t(
      "Compare old and proposed decisions without acting twice",
      "So quyết định cũ và mới mà không xử lý thật hai lần",
    ),
    minutes: 31,
    concept: t(
      "A shadow trial applies a proposed process to comparable cases without letting it take the live action. A paired comparison uses the same case and applicable business conditions on both sides. A difference is not automatically a regression: a proposed rule may intentionally change behavior. Classify differences against the approved expectation rather than making the old service the answer key.",
      "Chạy thử song song là áp quy trình đề xuất cho các hồ sơ so được, nhưng không để quy trình đó thực hiện thao tác thật. So theo cặp nghĩa là hai bên dùng cùng hồ sơ và cùng điều kiện nghiệp vụ liên quan. Hai kết quả khác nhau chưa chắc là lỗi; quy tắc đề xuất có thể chủ đích đổi hành vi. Hãy xếp khác biệt theo kết quả đã chốt, không mặc định bản cũ là đáp án.",
    ),
    method: t(
      "Fix the case identifiers, cutoff and policy versions. Keep the shadow route separate from real notifications and payment. Classify paired outcomes as matching, intentionally different, unexplained, or unknown due to missing observations. Set a rule for whether any unexplained case blocks progression.",
      "Chốt mã hồ sơ, mốc chốt và phiên bản quy định. Tách luồng thử khỏi thông báo và chi trả thật. Xếp từng cặp thành giống nhau, khác có chủ đích, khác chưa giải thích được hoặc chưa đủ quan sát. Chốt trường hợp chưa giải thích nào phải chặn bước tiếp theo.",
    ),
    worked: t(
      "Of 16 River shadow cases, 15 have both results. Twelve match. Two now go to independent review because the approved target deliberately tightened the boundary. One is released instead of held with no approved change in eligibility; it requires investigation. The sixteenth case has no shadow result. Report pairing coverage of 15/16, 12 matches, two expected differences, one unexplained mismatch and one unknown. Do not turn the missing result into a match.",
      "Trong 16 hồ sơ River chạy song song, 15 có kết quả ở cả hai bên. Mười hai khớp. Hai hồ sơ chuyển sang xét độc lập do quy tắc mới đã duyệt cố ý siết ngưỡng. Một hồ sơ được chuyển đi thay vì giữ lại dù không có quyết định đổi điều kiện; phải điều tra. Hồ sơ thứ 16 thiếu kết quả thử. Báo ghép được 15/16, gồm 12 khớp, hai khác đúng theo quy tắc, một khác chưa giải thích; còn một chưa biết. Không tính hồ sơ thiếu là khớp.",
    ),
    variation: t(
      "If the two services use different intake events for the clock, first compute separate measures for each definition and agree which one is authoritative. Record a metric-definition difference rather than calling it a completed behavior change.",
      "Nếu hai dịch vụ lấy mốc bắt đầu khác nhau, tính riêng theo từng định nghĩa rồi chốt mốc nào có thẩm quyền. Ghi đây là khác định nghĩa đo, chưa kết luận nghiệp vụ đã đổi.",
    ),
    practice: [
      t(
        "There are 20 cases: 17 paired, 14 matches, and two paired differences authorized by the new rule. How many unexplained paired results and missing pairs remain?",
        "Có 20 hồ sơ: 17 ghép được, 14 khớp và hai cặp khác đúng theo quy tắc mới. Còn bao nhiêu cặp khác chưa giải thích và bao nhiêu hồ sơ thiếu cặp?",
      ),
      t(
        "There is one unexplained pair (17 − 14 − 2) and three missing pairs (20 − 17). Investigate the unexplained result and recover the missing observations independently.",
        "Còn một cặp khác chưa giải thích (17 − 14 − 2) và ba hồ sơ thiếu cặp (20 − 17). Điều tra kết quả khác và tìm lại các quan sát thiếu thành việc riêng.",
      ),
    ],
    check: [
      t(
        "What should a shadow trial never do without a separate live authorization?",
        "Chạy thử song song không được làm gì khi chưa có quyền vận hành thật riêng?",
      ),
      t(
        "Send real notices or commit payments from the trial route.",
        "Gửi thông báo thật hoặc phát lệnh chi từ luồng thử.",
      ),
      t(
        "Use stable synthetic identifiers to pair results.",
        "Dùng mã giả lập ổn định để ghép kết quả.",
      ),
      t(
        "Record an intentionally different outcome.",
        "Ghi một kết quả khác có chủ đích.",
      ),
    ],
  }),
];
