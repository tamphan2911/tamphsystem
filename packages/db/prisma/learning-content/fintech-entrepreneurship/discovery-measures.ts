import { fintechLesson, source, sources, t } from "./model";

export const discoveryMeasures = [
  fintechLesson({
    key: "measure-problem-frequency-and-rework-on-matching-windows",
    title: t(
      "Measure how often a problem occurs and what it costs",
      "Đo vấn đề xảy ra bao lần và tốn bao nhiêu công",
    ),
    concept: t(
      "Problem frequency tells how often an issue affects an opportunity for work. Burden per opportunity combines frequency and rework. Measure eligible opportunities that had no issue as well as those that did; a log of failures alone cannot provide a frequency. For a comparable period, median time on affected cases and total effort across all opportunities answer different questions.",
      "Tần suất cho biết vấn đề xảy ra bao nhiêu lần trong số lần có thể làm việc đó. Công sửa tính trên mỗi lượt cho thấy ảnh hưởng của cả tần suất lẫn mức tốn công. Cần ghi cả lượt đủ điều kiện không có lỗi; chỉ có sổ lỗi thì không tính được tần suất. Trong cùng kỳ, trung vị thời gian ở ca lỗi và tổng công trên mọi lượt trả lời hai câu hỏi khác nhau.",
    ),
    method: t(
      "Choose one unit such as an eligible closing day and use the same window for each shop. Mark missing days as unknown, not zero. Count days with verified rework, add observed rework minutes, and normalize to eligible observed days before comparing shops. Keep samples with different observation coverage labeled.",
      "Chọn một đơn vị, chẳng hạn một ngày có chốt sổ, và dùng cùng khoảng theo dõi cho các quầy. Ngày thiếu thông tin ghi chưa rõ, không điền 0. Đếm ngày đã xác minh có sửa lại, cộng số phút sửa đo được, rồi chia cho số ngày đủ điều kiện có quan sát trước khi so. Ghi riêng mức độ đầy đủ của dữ liệu mỗi quầy.",
    ),
    worked: t(
      "Two stalls each have ten complete eligible closing days. Stall A has three rework days, requiring 10, 15 and 35 minutes: 30% frequency and 60/10 = 6 minutes per eligible day. B has one incident requiring 45 minutes: 10% and 4.5 per day. B's incident is longer than either median or average at A, yet A spends more time across the period.",
      "Hai quầy đều ghi đủ mười ngày có chốt sổ. A sửa ba ngày, lần lượt 10, 15 và 35 phút: tần suất 30%, bình quân trên mọi ngày là 60/10 = 6 phút. B sửa một lần mất 45 phút: 10% và 4,5 phút mỗi ngày. Lần lỗi của B lâu hơn cả trung vị lẫn trung bình các ca lỗi của A, nhưng A tốn nhiều thời gian hơn trong cả kỳ.",
    ),
    variation: t(
      "If B missed five days of recording, say what is known on observed days and do not assume the weekly burden is half as large. Try a second observation window before choosing a segment on that basis.",
      "Nếu B thiếu ghi chép năm ngày, chỉ báo điều đã biết ở ngày quan sát được; đừng tự cho rằng công cả kỳ giảm một nửa. Theo dõi thêm trước khi chọn nhóm khách dựa vào chênh lệch này.",
    ),
    practice: [
      t(
        "C has 12 eligible observed days and rework of 20, 20 and 32 minutes on three of them. D has 12 complete days and one 54-minute incident. Compare rework frequency and minutes per observed day. For a test that aims to save recurring staff time, which looks more promising and what should still be checked?",
        "C có 12 ngày đủ điều kiện đã quan sát. Ba ngày phải sửa trong 20, 20 và 32 phút. D ghi đủ 12 ngày, có một lần lỗi 54 phút. So tần suất sửa và số phút trên mỗi ngày đã quan sát. Nếu muốn thử cách giảm công lặp lại, quầy nào có vẻ phù hợp hơn và còn cần kiểm điều gì?",
      ),
      t(
        "C: 3/12 = 25%, 72/12 = 6 minutes per day. D: 1/12 ≈ 8.3%, 54/12 = 4.5 minutes per day. C has more recurring burden in this sample; verify another comparable period and whether the proposed workflow addresses the actual rework cause.",
        "C: 3/12 = 25%, 72/12 = 6 phút/ngày. D: 1/12 ≈ 8,3%, 54/12 = 4,5 phút/ngày. Trong mẫu này, C tốn công lặp lại hơn; theo dõi thêm một kỳ so được và kiểm giải pháp có xử lý đúng nguyên nhân phải sửa không.",
      ),
    ],
    check: [
      t(
        "A stall's diary is blank on Wednesday, when a close was expected. Should Wednesday count as a verified day with no rework?",
        "Nhật ký quầy bỏ trống thứ Tư dù dự kiến có chốt sổ. Có được tính đó là ngày đã xác minh không cần sửa không?",
      ),
      t(
        "No; label it missing and report coverage.",
        "Không; ghi thiếu thông tin và báo số ngày đã quan sát.",
      ),
      t(
        "Yes; blank always means zero minutes.",
        "Có; ô trống luôn nghĩa là 0 phút.",
      ),
      t(
        "Yes; include it in the denominator and exclude it from the record.",
        "Có; cộng vào mẫu số rồi bỏ khỏi ghi chép.",
      ),
    ],
    explanation: t(
      "Missing observation and measured absence of an event are different. The numerator and denominator should use the same evidence scope.",
      "Thiếu quan sát khác với đã đo mà không thấy lỗi. Tử số và mẫu số phải cùng phạm vi bằng chứng.",
    ),
    minutes: 25,
  }),
  fintechLesson({
    key: "compare-reliability-and-speed-in-a-prototype-task",
    title: t(
      "A faster prototype still needs to get the answer right",
      "Nguyên mẫu nhanh hơn vẫn phải cho kết quả đúng",
    ),
    concept: t(
      "A prototype represents part of the proposed workflow. A task-based test observes whether a person reaches an independently checked outcome. Time among successful attempts can look better if slower attempts fail. Record completion, accuracy and time separately, and state whether the test was assisted.",
      "Nguyên mẫu mô phỏng một phần quy trình dự kiến. Thử theo nhiệm vụ xem người dùng có tự đi tới kết quả được kiểm không. Nếu lượt chậm thường thất bại, thời gian tính riêng ở lượt thành công có thể trông tốt hơn. Ghi riêng lượt xong, độ đúng và thời gian; nói rõ có người hỗ trợ không.",
    ),
    method: t(
      "Use an equivalent example for each workflow. Specify a start, accepted output, and intervention rule before testing. Check the true matched amounts, report the number of all eligible starters, and compute a median from independently correct completions only. Label that conditional median and show failures alongside it.",
      "Dùng ví dụ tương đương khi thử từng cách. Thống nhất thời điểm bắt đầu, đầu ra được chấp nhận và lúc nhân viên được can thiệp. Kiểm số ghép có đúng không, báo tổng đơn vị đủ điều kiện đã bắt đầu, rồi tính trung vị chỉ ở lượt tự làm đúng. Ghi rõ trung vị này tính trên nhóm nào và báo số thất bại bên cạnh.",
    ),
    worked: t(
      "Eight people start each version. A yields six independently correct outcomes with times 9, 10, 12, 14, 16 and 17 minutes: completion 6/8, median 13. B yields four independently correct outcomes at 5, 7, 8 and 9 minutes: 4/8, median 7.5. B is faster among observed successes but loses two successful completions. A minimum 70% completion rule passes A only.",
      "Mỗi bản có tám người bắt đầu. A có sáu người tự làm đúng, mất 9, 10, 12, 14, 16 và 17 phút: 6/8 hoàn tất, trung vị 13. B có bốn người tự làm đúng, mất 5, 7, 8 và 9 phút: 4/8, trung vị 7,5. B nhanh hơn trong số làm đúng, nhưng ít hơn hai lượt thành công. Nếu yêu cầu tối thiểu 70% hoàn tất, chỉ A đạt.",
    ),
    variation: t(
      "If each person sees both versions, alternate the order where practical to avoid teaching the task in the first round. If inputs differ materially, do not treat the time difference as the prototype's effect.",
      "Nếu mỗi người thử cả hai bản, có thể đổi thứ tự giữa người thử để hạn chế việc học thao tác ở lượt đầu. Nếu đầu vào khác đáng kể, đừng kết luận chênh thời gian là do nguyên mẫu.",
    ),
    practice: [
      t(
        "Of ten people starting A, eight finish correctly without help; median time for those eight is 12 minutes. B has six correct independent completions out of ten, median eight minutes. A pilot requires at least 75% independently correct and a conditional median at most 13 minutes. Apply both gates, then name one refinement for B.",
        "Trong mười người bắt đầu A, tám người tự làm đúng, thời gian trung vị của tám người là 12 phút. B có sáu trên mười người tự làm đúng, trung vị tám phút. Đợt thử cần ít nhất 75% tự làm đúng và trung vị trong số làm đúng không quá 13 phút. Áp cả hai điều kiện rồi nêu một cách sửa B.",
      ),
      t(
        "A passes both (80%, 12 minutes). B passes time only (60%, eight minutes). Inspect the first point where B's four unsuccessful attempts fail, then fix it and repeat with a new group before claiming B is better.",
        "A đạt cả hai (80%, 12 phút). B chỉ đạt thời gian (60%, tám phút). Tìm bước vướng đầu tiên của bốn lượt chưa đạt ở B, sửa rồi thử với nhóm mới trước khi nói B tốt hơn.",
      ),
    ],
    reading: source(
      sources.switchDesign,
      "Running Lean, chapter 9: Design Your Solution to Cause a Switch",
      t(
        "Separate evidence someone can complete the replacement workflow from evidence they would leave the old one.",
        "Tách bằng chứng khách làm được theo cách mới khỏi bằng chứng họ sẵn sàng bỏ cách cũ.",
      ),
    ),
    check: [
      t(
        "A prototype's median falls from 15 to 10 minutes among successful attempts, but fewer people finish. What can the team conclude?",
        "Trung vị ở lượt thành công giảm từ 15 xuống 10 phút nhưng ít người làm xong hơn. Nhóm kết luận được gì?",
      ),
      t(
        "Observed successes were faster; report the separate loss in completion before deciding.",
        "Những lượt thành công quan sát được nhanh hơn; phải báo riêng mức giảm hoàn tất trước khi quyết.",
      ),
      t(
        "Every participant became five minutes faster.",
        "Mỗi người đều nhanh hơn năm phút.",
      ),
      t(
        "Failures can be removed from all reporting because they have no completion time.",
        "Có thể loại mọi lượt thất bại khỏi báo cáo vì không có thời gian hoàn tất.",
      ),
    ],
    explanation: t(
      "The median is conditional on success and cannot describe failed attempts or each person's change.",
      "Trung vị chỉ tính trên lượt thành công, không mô tả lượt thất bại hay thay đổi của từng người.",
    ),
    minutes: 25,
  }),
  fintechLesson({
    key: "show-activation-bounds-when-pilot-outcomes-are-missing",
    title: t(
      "Show how missing outcomes could change a pilot decision",
      "Cho thấy dữ liệu thiếu có thể làm đổi quyết định thử nghiệm",
    ),
    concept: t(
      "Known-case completion is the fraction of recorded outcomes that met the rule. Fixed-roster completion treats the original eligible roster as the base. If some outcomes are missing, bounds show the best and worst possible fixed-roster rates under no other assumptions. They are not a confidence interval and do not correct selection bias.",
      "Tỷ lệ trong số đã rõ lấy số đạt chia số có kết quả. Tỷ lệ theo danh sách gốc dùng toàn bộ nhóm đủ điều kiện làm mẫu số. Nếu có ca chưa rõ, hai cận cho biết tỷ lệ thấp nhất và cao nhất có thể có trên danh sách gốc khi chưa thêm giả định. Đây không phải khoảng tin cậy và không sửa được thiên lệch tuyển mẫu.",
    ),
    method: t(
      "Separate verified success, verified non-success and unknown. Divide verified successes by all eligible cases for the lower bound. For the upper bound, add every unknown to success and divide by the same total. Compare both bounds to the policy threshold and identify what needs verification if the range crosses it.",
      "Tách đạt đã kiểm, không đạt đã kiểm và chưa rõ. Cận dưới bằng số đã kiểm đạt chia toàn bộ ca đủ điều kiện. Cận trên cộng mọi ca chưa rõ vào số đạt rồi chia cùng tổng. So hai cận với ngưỡng và nêu thông tin cần kiểm thêm nếu khoảng này nằm hai bên ngưỡng.",
    ),
    worked: t(
      "A trial enrolls 20 eligible sites. Ten succeed independently, six do not, and four are unresolved. The rate among known results is 10/16 = 62.5%, but full-roster bounds are 10/20 to 14/20, or 50% to 70%. A 60% rule is undecidable from the bounds: two of the four unknown sites need verified success to reach it.",
      "Đợt thử có 20 điểm đủ điều kiện. Mười điểm tự làm đúng, sáu không đạt và bốn chưa rõ. Tỷ lệ trong số đã rõ là 10/16 = 62,5%, nhưng cận toàn nhóm là 10/20 đến 14/20, tức 50% đến 70%. Chưa kết luận đạt 60%: cần xác minh ít nhất hai điểm chưa rõ đã làm đúng mới đủ.",
    ),
    variation: t(
      "A conservative release rule may require the lower bound to pass before moving on, while a research decision can prioritize collecting data. Write the rule before looking at results and avoid claiming all missing sites failed as an observed fact.",
      "Quy tắc triển khai thận trọng có thể yêu cầu cận dưới đạt rồi mới tiếp; còn quyết định nghiên cứu có thể ưu tiên thu thêm dữ liệu. Đặt quy tắc trước khi xem kết quả và đừng nói mọi điểm thiếu đều đã thất bại nếu chưa quan sát.",
    ),
    practice: [
      t(
        "Of 24 enrolled shops, 12 independently complete, eight are confirmed not to meet the rule and four have unknown outcomes. The gate is at least 62.5% of the original roster. Compute known-case rate, both bounds and how many unknown cases would need verified success to meet the gate.",
        "Trong 24 quầy đăng ký, 12 tự hoàn tất, tám đã xác nhận không đạt và bốn chưa rõ. Ngưỡng là ít nhất 62,5% danh sách gốc. Tính tỷ lệ trong số đã rõ, hai cận và số ca chưa rõ cần xác minh đạt để đủ ngưỡng.",
      ),
      t(
        "Known-case is 12/20 = 60%. Bounds are 12/24 to 16/24, from 50% to about 66.7%. At least 15 verified successes are required, so three more among the four unknown would meet the gate. Until evidence arrives, the full-roster gate is not demonstrated.",
        "Tỷ lệ trong số đã rõ là 12/20 = 60%. Cận từ 12/24 đến 16/24, tức 50% đến khoảng 66,7%. Cần ít nhất 15 lượt đã xác minh đạt, nên phải có thêm ba trong bốn lượt chưa rõ. Khi chưa có chứng từ, chưa chứng minh đạt ngưỡng trên danh sách gốc.",
      ),
    ],
    check: [
      t(
        "The observed known-case rate passes, but the lower bound on the original roster does not. Which result answers the conservative fixed-roster gate?",
        "Tỷ lệ trong số đã rõ đạt, nhưng cận dưới trên danh sách gốc chưa đạt. Kết quả nào dùng để xét ngưỡng thận trọng trên danh sách gốc?",
      ),
      t(
        "The lower bound has not demonstrated the gate; resolve more outcomes.",
        "Cận dưới chưa chứng minh đạt; cần xác minh thêm kết quả.",
      ),
      t(
        "The known-case estimate proves the original roster passes.",
        "Tỷ lệ trong số đã rõ chứng minh danh sách gốc đạt.",
      ),
      t(
        "Treat all missing cases as observed successes.",
        "Coi mọi ca thiếu là ca đã quan sát đạt.",
      ),
    ],
    explanation: t(
      "Known cases and the fixed roster answer different questions. With a lower-bound rule, unknown cases cannot establish a pass.",
      "Số đã rõ và danh sách gốc trả lời khác nhau. Theo quy tắc cận dưới, ca chưa rõ không chứng minh được đạt.",
    ),
    minutes: 24,
  }),
];
