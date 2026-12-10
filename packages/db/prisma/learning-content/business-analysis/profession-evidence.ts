import { baLesson, baPractice, chapter, t } from "./model";

export const evidenceLessons = [
  baLesson({
    key: "separate-observed-facts-assumptions-and-open-questions",
    title: t(
      "Keep observations, assumptions and open questions separate",
      "Ghi riêng điều quan sát được, giả định và việc cần xác minh",
    ),
    minutes: 25,
    concept: t(
      "An observation is something recorded under stated conditions; it can still be incomplete. An assumption is a claim you temporarily rely on and could test. An open question is a gap you have not decided how to treat. Keeping three categories prevents a plausible explanation from hardening into a requirement.",
      "Quan sát là điều đã ghi nhận trong điều kiện cụ thể, dù có thể chưa đầy đủ. Giả định là nhận định tạm dùng và có thể kiểm tra. Câu hỏi còn mở là phần chưa biết, chưa chốt cách xử lý. Tách ba loại để một lời giải thích có vẻ hợp lý không vô tình biến thành yêu cầu bắt buộc.",
    ),
    method: t(
      "For each entry, record evidence or source, scope and date. Give consequential assumptions an owner, a check and a date before the decision. Name what would falsify each one. Record what remains unknown instead of making up a value.",
      "Với mỗi dòng, ghi bằng chứng hoặc nguồn, phạm vi và ngày. Nếu giả định có thể làm thay đổi quyết định, giao người kiểm tra, nêu phép kiểm và hạn trước khi quyết. Ghi dấu hiệu nào sẽ bác bỏ giả định. Phần chưa biết phải để mở, không tự điền giá trị.",
    ),
    reading: chapter(
      4,
      "Situation investigation and problem analysis",
      t(
        "Contrast investigating the situation with acting on the first explanation offered.",
        "Phân biệt tìm hiểu tình hình với việc làm ngay theo lời giải thích đầu tiên.",
      ),
      [
        42,
        "Analyze Current State",
        t(
          "Find the confirmed evidence used to describe the current state. Which statement would still need to be tested?",
          "Tìm nguồn bằng chứng đã xác nhận dùng để mô tả hiện trạng. Nhận định nào vẫn cần kiểm tra?",
        ),
      ],
    ),
    worked: t(
      "On Monday at River Campus, the contact log includes 16 receipt inquiries, ten made at the counter. That is an observation about the recorded day. It is an assumption that most callers had received no acknowledgment. Match the ten visits to claim IDs and send times to test it. Whether evening visits were recorded consistently remains an open question for the supervisor.",
      "Thứ Hai tại cơ sở River, sổ ghi 16 lượt hỏi đã nhận hồ sơ chưa, trong đó 10 lượt tại quầy. Đó là quan sát về ngày có ghi sổ. Nhận định phần lớn người hỏi chưa được xác nhận mới là giả định. Để thử, khớp mười lượt đến quầy với mã hồ sơ và giờ gửi xác nhận. Việc ca tối có ghi đầy đủ không vẫn là câu hỏi cần hỏi quản lý.",
    ),
    variation: t(
      "If almost every matched visitor already had a notice, ask what it said and which later event the claimant needed to know. Do not delete the original assumption; mark it not supported for this sample and capture the new question.",
      "Nếu gần như mọi người đã có thông báo, hỏi thông báo ghi gì và họ muốn biết mốc nào tiếp theo. Không xóa giả định ban đầu; đánh dấu mẫu này không ủng hộ giả định, rồi ghi câu hỏi mới.",
    ),
    practice: [
      t(
        "A two-day sample shows 8 incomplete packets among 40 recorded arrivals. Someone says a new form will prevent all missing receipts. Name an observation, an assumption to test, and one unknown.",
        "Mẫu hai ngày có 8 hồ sơ thiếu trong 40 hồ sơ được ghi nhận. Có ý kiến rằng mẫu đơn mới sẽ loại bỏ mọi trường hợp thiếu chứng từ. Nêu một quan sát, một giả định cần thử và một điều còn chưa biết.",
      ),
      t(
        "Observation: 8 of 40 recorded arrivals were incomplete. Assumption: the current form causes missing receipts and clearer guidance prevents omissions; compare with causes and test a new form. Unknown: whether unrecorded arrivals or later weeks show the same pattern.",
        "Quan sát: 8 trong 40 lượt ghi nhận có hồ sơ thiếu. Giả định: cách trình bày mẫu cũ làm thiếu chứng từ và hướng dẫn rõ hơn sẽ hạn chế; cần xem nguyên nhân rồi thử mẫu mới. Chưa biết: lượt chưa được ghi hoặc các tuần sau có lặp lại như vậy không.",
      ),
    ],
    check: [
      t(
        "Which item should be classified as an assumption?",
        "Mục nào cần ghi là giả định?",
      ),
      t(
        "Adding a checklist will halve missing receipts; no test has been run yet.",
        "Thêm danh mục kiểm tra sẽ giảm một nửa số hồ sơ thiếu chứng từ; chưa thử.",
      ),
      t(
        "Eight of forty recorded packets lacked a required document in the sample.",
        "Trong mẫu đã ghi, 8 trong 40 hồ sơ thiếu một chứng từ bắt buộc.",
      ),
      t(
        "Did the register include every evening visit?",
        "Sổ có ghi đủ mọi lượt đến ca tối không?",
      ),
    ],
  }),
  baLesson({
    key: "define-the-baseline-denominator-before-setting-a-target",
    title: t(
      "Choose an outcome, a baseline and a guardrail",
      "Chọn chỉ số kết quả, mức ban đầu và giới hạn bảo vệ",
    ),
    minutes: 28,
    concept: t(
      "A baseline is the reference measurement before a change. A target says what improvement should count. A guardrail is another measure that should not get worse while the target improves. A count shows load; a rate relates an event to its eligible population. Comparing counts or rates without matching eligibility and observation windows can mislead.",
      "Mức ban đầu là số đo dùng làm mốc trước khi thay đổi. Mục tiêu cho biết cải thiện đến đâu thì đạt. Chỉ số bảo vệ theo dõi điều không được xấu đi dù mục tiêu chính tốt lên. Số đếm cho thấy khối lượng, còn tỷ lệ đặt số sự kiện trong nhóm có thể phát sinh sự kiện. So mà không thống nhất đối tượng được tính và thời gian theo dõi có thể dẫn đến kết luận sai.",
    ),
    method: t(
      "For each measure, name the event, eligible case, time window, source and owner. If one case generates several visits, count distinct affected case IDs for an incidence rate. Keep the visit count as a separate workload measure. Add an equity or error guardrail when a change can hide harm.",
      "Với mỗi chỉ số, ghi sự kiện, hồ sơ được tính, khoảng đo, nguồn và người phụ trách. Nếu một hồ sơ có thể phát sinh nhiều lượt hỏi, tỷ lệ hồ sơ bị ảnh hưởng phải đếm mã khác nhau. Số lượt hỏi vẫn hữu ích để đo khối lượng công việc, nhưng ghi riêng. Nếu giải pháp có thể che ảnh hưởng xấu, thêm chỉ số bảo vệ về tiếp cận hoặc sai sót.",
    ),
    worked: t(
      "| Period | Eligible claim IDs | Distinct IDs with a repeat inquiry within 2 working days | Total repeat inquiries |\n| --- | ---: | ---: | ---: |\n| Baseline | 60 | 18 | 26 |\n| Pilot | 80 | 16 | 24 |\n\nIncidence falls from 18/60 = 30% to 16/80 = 20%. Workload falls from 26 to 24 visits. The pilot meets a target of at most 22% if the windows and inclusion are comparable. Do not drop incomplete claims to improve the numerator: monitor the incomplete-forwarding rate as a guardrail.",
      "| Giai đoạn | Số mã hồ sơ thuộc phạm vi | Mã khác nhau có lượt hỏi lại trong 2 ngày làm việc | Tổng lượt hỏi lại |\n| --- | ---: | ---: | ---: |\n| Trước thử | 60 | 18 | 26 |\n| Thử nghiệm | 80 | 16 | 24 |\n\nTỷ lệ hồ sơ có người hỏi lại giảm từ 18/60 = 30% xuống 16/80 = 20%. Khối lượng giảm từ 26 còn 24 lượt. Nếu phạm vi và thời gian theo dõi tương đương, thử nghiệm đạt mục tiêu không quá 22%. Đừng loại hồ sơ thiếu để làm đẹp tử số; theo dõi thêm tỷ lệ hồ sơ thiếu bị chuyển sang xét duyệt.",
    ),
    variation: t(
      "If the pilot logs only online submissions but the baseline covers all channels, report them as different populations. Recalculate on the shared channel or collect the missing channel before attributing improvement to the pilot.",
      "Nếu thử nghiệm chỉ ghi hồ sơ trực tuyến còn số ban đầu gồm mọi kênh, hai nhóm không giống nhau. Tính lại trên kênh chung hoặc thu thêm kênh còn thiếu trước khi quy cải thiện cho thử nghiệm.",
    ),
    practice: [
      t(
        "Of 75 eligible claims, 15 distinct claims generate 23 repeat inquiries. Give the incidence and workload. If a target is below 20% rather than at most 20%, is it met?",
        "Trong 75 hồ sơ thuộc phạm vi, 15 hồ sơ khác nhau phát sinh 23 lượt hỏi lại. Tính tỷ lệ hồ sơ và số lượt. Nếu mục tiêu là dưới 20%, không phải không quá 20%, thì có đạt không?",
      ),
      t(
        "Incidence is 15/75 = 20% and workload is 23 inquiries. Exactly 20% fails a strict below-20% target. Only count claims observed for the full stated duration.",
        "Tỷ lệ là 15/75 = 20%; khối lượng là 23 lượt. Đúng 20% không đạt điều kiện dưới 20%. Chỉ dùng hồ sơ đã theo dõi đủ thời gian quy định.",
      ),
    ],
    check: [
      t(
        "Eight distinct claims create twelve follow-up calls among forty eligible claims. What is affected-claim incidence?",
        "Tám hồ sơ khác nhau tạo 12 cuộc gọi hỏi lại trong 40 hồ sơ thuộc phạm vi. Tỷ lệ hồ sơ bị ảnh hưởng là bao nhiêu?",
      ),
      t("8/40 = 20%.", "8/40 = 20%."),
      t("12/40 = 30%.", "12/40 = 30%."),
      t("8/12 ≈ 67%.", "8/12 ≈ 67%."),
    ],
  }),
  baLesson({
    key: "audit-receipt-evidence-in-a-worksheet",
    title: t(
      "Audit pilot results before recommending expansion",
      "Đối chiếu số liệu thử nghiệm trước khi đề xuất mở rộng",
    ),
    minutes: 34,
    workshop: true,
    concept: t(
      "An eligible cohort and an observation window are separate filters. A case can qualify for the service and still not have been observed long enough to judge its outcome. A percentage with the same number of days in the label can still use different people. Keep a reconciliation from all rows to the denominator so another person can repeat your comparison.",
      "Thuộc phạm vi và theo dõi đủ thời gian là hai điều kiện khác nhau. Hồ sơ có thể đủ điều kiện sử dụng dịch vụ nhưng chưa đủ thời gian để biết kết quả. Hai tỷ lệ cùng ghi số ngày vẫn có thể đếm hai nhóm người khác nhau. Hãy đối chiếu từ toàn bộ dòng đến mẫu số cuối để người khác lặp lại được phép so.",
    ),
    method: t(
      `Open the [synthetic receipt evidence](${baPractice}/receipt-evidence.csv) in a spreadsheet. Each row is one claim. An analysis row must have eligible = 1 and observed_two_workdays = 1. For each cohort report total rows and qualifying rows. Among qualifying rows, count claim IDs with repeat_inquiries > 0, sum the inquiries, and count incomplete_forwarded = 1. Divide both incident counts by qualifying rows; keep the inquiry sum as workload. Use filters or a pivot table, not programming.`,
      `Mở [số liệu tiếp nhận giả định](${baPractice}/receipt-evidence.csv) trong bảng tính. Mỗi dòng là một hồ sơ. Một dòng được đưa vào phân tích nếu eligible = 1 và observed_two_workdays = 1, tức thuộc phạm vi và đã theo dõi đủ hai ngày làm việc. Với mỗi giai đoạn, đếm tổng dòng và số dòng đạt cả hai điều kiện. Trong số đạt, đếm mã có repeat_inquiries > 0, cộng số lượt hỏi, rồi đếm dòng incomplete_forwarded = 1, tức hồ sơ thiếu vẫn bị chuyển đi. Chia hai số hồ sơ gặp vấn đề cho mẫu số đủ điều kiện; giữ tổng lượt hỏi riêng. Dùng bộ lọc hoặc bảng tổng hợp, không cần viết mã.`,
    ),
    worked: t(
      "| Cohort | All rows | Qualifying claims | Claims with repeat inquiries | Total inquiries among qualifying | Incomplete forwarded |\n| --- | ---: | ---: | ---: | ---: | ---: |\n| Baseline | 8 | 6 | 2 | 3 | 1 |\n| Pilot | 10 | 8 | 1 | 2 | 2 |\n\nRepeat-inquiry incidence falls from 2/6 ≈ 33% to 1/8 = 12.5%, but incomplete forwarding rises from 1/6 ≈ 17% to 2/8 = 25%. If the agreed guardrail is no increase, the pilot is not ready to expand. The data show outcomes in this small observed sample, not a causal estimate.",
      "| Giai đoạn | Tổng dòng | Hồ sơ đủ điều kiện phân tích | Hồ sơ bị hỏi lại | Tổng lượt hỏi trong nhóm đủ điều kiện | Hồ sơ thiếu bị chuyển |\n| --- | ---: | ---: | ---: | ---: | ---: |\n| Trước thử | 8 | 6 | 2 | 3 | 1 |\n| Thử nghiệm | 10 | 8 | 1 | 2 | 2 |\n\nTỷ lệ hồ sơ bị hỏi lại giảm từ 2/6 ≈ 33% xuống 1/8 = 12,5%, nhưng tỷ lệ hồ sơ thiếu bị chuyển tăng từ 1/6 ≈ 17% lên 2/8 = 25%. Nếu đã thống nhất tỷ lệ thứ hai không được tăng, chưa nên mở rộng. Số liệu mô tả mẫu quan sát nhỏ, không đo được tác động nhân quả.",
    ),
    variation: t(
      "R017 has an inquiry but has not been observed for two working days. If you include it because its inquiry is known while excluding unresolved cases without inquiries, you compare different rules. After the window closes, update every newly eligible row together and date the revised result.",
      "R017 đã phát sinh lượt hỏi nhưng chưa đủ hai ngày theo dõi. Nếu đưa mã này vào vì biết có người hỏi, trong khi bỏ hồ sơ chưa đủ ngày và chưa bị hỏi, bạn đang áp hai quy tắc khác nhau. Khi hết thời gian theo dõi, cập nhật đồng thời mọi dòng vừa đủ điều kiện rồi ghi ngày của báo cáo mới.",
    ),
    practice: [
      t(
        "On a copy, filter to the counter channel only without changing the eligibility rules. Compute both incidence rates for each cohort. Does the guardrail now support expansion?",
        "Trên bản sao, chỉ giữ hồ sơ tại quầy, không đổi quy tắc chọn. Tính cả hai tỷ lệ cho từng giai đoạn. Chỉ số bảo vệ có cho phép mở rộng không?",
      ),
      t(
        "Baseline counter: three qualifying claims; 1/3 with a repeat inquiry and 1/3 forwarded incomplete. Pilot counter: four qualifying claims; 1/4 repeat and 2/4 forwarded incomplete. The guardrail still fails. Keep the email channel results separate rather than letting their totals hide a counter issue.",
        "Trước thử tại quầy: ba hồ sơ đủ điều kiện, 1/3 bị hỏi lại và 1/3 thiếu vẫn bị chuyển. Khi thử tại quầy: bốn hồ sơ đủ điều kiện, 1/4 bị hỏi lại và 2/4 thiếu vẫn bị chuyển. Vẫn chưa đạt giới hạn bảo vệ. Ghi riêng kênh email, không để số gộp che vấn đề ở quầy.",
      ),
    ],
    check: [
      t(
        "A new sample has 20 in-scope claims. Eighteen complete the observation window. Three of those have a repeat inquiry, and one further inquiry is on a pending claim. What is the fixed-window incidence?",
        "Mẫu mới có 20 hồ sơ thuộc phạm vi, 18 đã theo dõi đủ thời gian. Ba trong 18 bị hỏi lại; một lượt hỏi nữa thuộc hồ sơ chưa đủ thời gian. Tỷ lệ trên nhóm theo dõi đủ là bao nhiêu?",
      ),
      t("3/18 ≈ 16.7%.", "3/18 ≈ 16,7%."),
      t("4/20 = 20%.", "4/20 = 20%."),
      t("4/18 ≈ 22.2%.", "4/18 ≈ 22,2%."),
    ],
  }),
  baLesson({
    key: "brief-a-decision-with-evidence-and-an-alternative",
    title: t(
      "Write a decision brief that separates value, constraints and unknowns",
      "Viết đề xuất nêu rõ giá trị, ràng buộc và điều còn chưa biết",
    ),
    minutes: 33,
    workshop: true,
    concept: t(
      "A decision brief asks an accountable role to decide something specific. It is not a feature list. Show the need, relevant options, which evidence separates them, and what remains uncertain. A pilot is useful when it can test a material assumption at acceptable cost; it is wasteful when its result cannot change the decision.",
      "Bản đề xuất cần yêu cầu người có thẩm quyền quyết một việc cụ thể, không phải liệt kê tính năng. Nêu nhu cầu, các phương án, bằng chứng giúp phân biệt và phần còn chưa chắc. Thử nghiệm đáng làm nếu kiểm được giả định có thể đổi quyết định với chi phí chấp nhận được; nếu kết quả không thể đổi quyết định thì thử cũng không giúp ích.",
    ),
    method: t(
      "Start with the current baseline and one measurable outcome. Compare a no-change option and at least two feasible responses. State the hard constraints before comparing convenience. For a pilot include a stop rule and what would justify expansion. Finish with the exact requested decision, who has authority, and the review date.",
      "Mở đầu bằng mức ban đầu và một kết quả đo được. So giữ nguyên với ít nhất hai cách giải quyết khả thi. Nêu ràng buộc bắt buộc trước khi so sự tiện lợi. Nếu đề xuất thử, ghi điều kiện dừng và bằng chứng cần có để mở rộng. Cuối cùng ghi rõ cần ai duyệt điều gì và ngày xem lại.",
    ),
    worked: t(
      "River Campus records 18 of 60 claims with a repeat inquiry. It must keep a non-phone path, and Finance cannot waive its document check. A text-only phone notification fails the first constraint. Keeping the current process costs nothing now but leaves the need untested. A numbered receipt slip plus an optional emailed copy meets access and could be trialed for two weeks. Ask the process owner to approve the pilot, not procurement. Expand only if repeat inquiries drop to 22% or lower on the same observation window and incomplete claims are no more likely to be forwarded.",
      "Cơ sở River ghi 18 trong 60 hồ sơ có người hỏi lại. Phải có cách nhận thông tin không cần điện thoại; Tài chính không thể bỏ bước kiểm chứng từ. Chỉ nhắn điện thoại không đạt điều kiện đầu. Giữ nguyên không tốn thêm chi phí trước mắt nhưng chưa giải quyết nhu cầu. Phiếu tiếp nhận có mã, kèm bản email nếu muốn, giữ được khả năng tiếp cận và có thể thử hai tuần. Xin người phụ trách quy trình duyệt thử, chưa xin mua hệ thống. Chỉ mở rộng nếu tỷ lệ hỏi lại xuống không quá 22% trong cùng thời gian theo dõi và tỷ lệ chuyển nhầm hồ sơ thiếu không tăng.",
    ),
    variation: t(
      "If the trial reports 15% repeat inquiries but incomplete-forwarding rises from 3% to 9%, do not expand on the first metric alone. Examine which step bypassed the check and retest with the guardrail intact.",
      "Nếu hỏi lại còn 15% nhưng tỷ lệ chuyển hồ sơ thiếu tăng từ 3% lên 9%, không mở rộng chỉ vì chỉ số đầu đẹp hơn. Kiểm tra bước nào đã bỏ qua việc soát rồi thử lại với giới hạn bảo vệ giữ nguyên.",
    ),
    practice: [
      t(
        "A second site wants a two-week pilot. Baseline is 12 repeat-inquiry claims out of 48. Staff can issue a paper slip now; an email service requires an unapproved purchase. The site cannot exclude walk-ins. Write four lines: decision, baseline, measure and stop rule.",
        "Cơ sở thứ hai muốn thử hai tuần. Ban đầu có 12 trong 48 hồ sơ bị hỏi lại. Quầy có thể cấp phiếu ngay; dịch vụ email cần khoản mua chưa duyệt. Không được loại người nộp trực tiếp. Viết bốn dòng: quyết định, mức ban đầu, cách đo và điều kiện dừng.",
      ),
      t(
        "One defensible brief: ask the process owner to approve a paper-slip pilot for all arrivals, not email procurement. Baseline: 25% of eligible claims had a repeat inquiry. Compare distinct claims with an inquiry within two working days using the same eligibility rule. Stop if counter access is reduced or the incomplete-forwarding rate increases.",
        "Một đề xuất hợp lý: xin người phụ trách duyệt thử phiếu cho mọi người nộp, chưa mua dịch vụ email. Mức ban đầu: 25% hồ sơ thuộc phạm vi bị hỏi lại. So tỷ lệ mã có lượt hỏi trong hai ngày làm việc theo cùng quy tắc chọn hồ sơ. Dừng nếu người nộp trực tiếp khó tiếp cận hơn hoặc tỷ lệ chuyển hồ sơ thiếu tăng.",
      ),
    ],
    check: [
      t(
        "A pilot improves the target but violates a mandatory accessibility constraint. What next?",
        "Thử nghiệm đạt mục tiêu chính nhưng vi phạm điều kiện bắt buộc về tiếp cận. Nên làm gì?",
      ),
      t(
        "Do not expand as designed; document the violation, revise the option and test again.",
        "Chưa mở rộng theo cách hiện tại; ghi rõ vi phạm, sửa phương án rồi thử lại.",
      ),
      t(
        "Expand because the primary metric improved.",
        "Mở rộng vì chỉ số chính đã tốt hơn.",
      ),
      t(
        "Remove affected users from the next measurement.",
        "Loại người chịu ảnh hưởng khỏi lần đo sau.",
      ),
    ],
  }),
];
