import { fintechLesson, source, sources, t } from "./model";

export const canvasExperimentDesign = [
  fintechLesson({
    key: "attribute-channel-cost-to-distinct-verified-buyers",
    title: t(
      "Measure channels on verified buyers, not repeated invitations",
      "Đo từng kênh bằng người mua đã xác minh, không đếm trùng lời mời",
    ),
    concept: t(
      "A channel connects a defined customer group with an offer. Attribution allocates an observed outcome according to a stated tracking rule; it does not prove what caused the sale. A shop can appear in several channels. Counting it as a new buyer in every channel exaggerates total adoption and understates cost per buyer.",
      "Kênh đưa đề nghị đến một nhóm khách đã xác định. Quy tắc ghi nhận phân bổ kết quả quan sát cho từng kênh theo cách đã nêu, không chứng minh kênh đó gây ra giao dịch. Một quầy có thể xuất hiện ở nhiều kênh. Tính quầy đó là người mua mới ở mọi kênh sẽ thổi phồng số khách và làm thấp chi phí trên một người mua.",
    ),
    method: t(
      "Join outreach and verified purchase records using a permitted stable buyer ID. Keep separate first contact and later contact fields. Choose and state one rule, such as crediting earliest recorded contact. Divide each channel's relevant cost by buyers allocated under that rule. If no buyers are attributed, report no measurable cost per buyer, not zero cost.",
      "Ghép hồ sơ tiếp cận với lượt mua đã xác minh bằng mã người mua ổn định được phép dùng. Ghi riêng lần gặp đầu và các lần sau. Chọn và nêu quy tắc, chẳng hạn tính cho kênh có lần liên hệ được ghi sớm nhất. Lấy chi phí liên quan của kênh chia số người mua được tính theo quy tắc đó. Nếu không có ai, báo chưa tính được chi phí mỗi người mua, không ghi bằng 0.",
    ),
    worked: t(
      "A directory costs 600,000 VND and an adviser costs 450,000. Each touches four verified buyers, with two in both lists. Two overlapped buyers first met the product through the directory. The roster has six distinct buyers; under the first-contact rule, allocate four to the directory and two to the adviser. Costs are 150,000 and 225,000 per attributed buyer. The rule does not show what would happen without one channel.",
      "Danh mục ứng dụng tốn 600.000 đồng và kênh tư vấn tốn 450.000. Mỗi kênh từng tiếp cận bốn người mua, trùng hai người. Hai người trùng đều biết đến sản phẩm qua danh mục trước. Có sáu người mua khác nhau; theo quy tắc liên hệ đầu, tính bốn cho danh mục và hai cho tư vấn. Chi phí lần lượt 150.000 và 225.000 trên mỗi người được tính. Quy tắc chưa cho biết kết quả nếu bỏ một kênh.",
    ),
    variation: t(
      "If the earliest touch cannot be reconstructed, keep those buyers unattributed or report the range under competing assumptions. Do not guess the missing channel to make the report tidy.",
      "Nếu không dựng lại được lần tiếp xúc đầu, để các khách đó chưa phân kênh hoặc báo khoảng kết quả theo các giả định khác nhau. Không gán đại cho bảng đẹp.",
    ),
    practice: [
      t(
        "A co-op costs 480,000 VND and a workshop costs 360,000. They each touch four verified buyers; two are in both lists, with one first reached by each channel. Calculate the distinct total and cost per attributed buyer under first contact. State one limitation.",
        "Kênh hợp tác xã tốn 480.000 đồng, hội thảo tốn 360.000. Mỗi bên tiếp cận bốn người mua đã xác minh; trùng hai người, mỗi kênh tiếp cận trước một người trong số trùng. Tính tổng người mua khác nhau và chi phí mỗi người được ghi nhận theo lần đầu. Nêu một hạn chế.",
      ),
      t(
        "There are 4 + 4 − 2 = 6 distinct buyers, three allocated to each. Costs are 160,000 and 120,000 VND per attributed buyer. A first-contact rule describes this log; it does not measure the incremental sales caused by either channel.",
        "Có 4 + 4 − 2 = 6 người mua khác nhau, mỗi kênh được tính ba. Chi phí mỗi người lần lượt 160.000 và 120.000 đồng. Quy tắc lần đầu chỉ mô tả nhật ký này, chưa đo doanh số tăng thêm do mỗi kênh tạo ra.",
      ),
    ],
    check: [
      t(
        "One shop pays once after seeing offers in two channels. How should the total customer count treat it?",
        "Một quầy trả một lần sau khi xem đề nghị ở hai kênh. Tổng khách mua tính thế nào?",
      ),
      t(
        "Count one distinct buyer, then assign or report channel overlap separately.",
        "Tính một người mua, rồi phân bổ hoặc ghi riêng phần trùng kênh.",
      ),
      t(
        "Count two buyers because the contact events are different.",
        "Tính hai người mua vì hai lần tiếp xúc khác nhau.",
      ),
      t(
        "Count it as a renewal in the second channel.",
        "Tính là một lần gia hạn ở kênh thứ hai.",
      ),
    ],
    explanation: t(
      "Duplicate contacts can help explain the journey, but they do not create another purchase or buyer.",
      "Tiếp xúc nhiều lần giúp hiểu đường đi của khách, không làm phát sinh thêm giao dịch hay người mua.",
    ),
    minutes: 24,
  }),
  fintechLesson({
    key: "choose-a-performance-metric-and-an-independent-guardrail",
    title: t(
      "Improve the target without harming a separate requirement",
      "Cải thiện chỉ số chính mà không làm hỏng điều kiện khác",
    ),
    concept: t(
      "A primary metric measures the intended benefit. A guardrail measures an unacceptable side effect. These should not be averaged unless a decision explicitly allows a tradeoff. A finance workflow can get faster by skipping checks, so speed and verified accuracy need separate evidence.",
      "Chỉ số chính đo lợi ích muốn đạt. Chỉ số giới hạn đo tác dụng phụ không thể chấp nhận. Không lấy trung bình hai số nếu quy tắc không cho đánh đổi. Công việc tài chính có thể nhanh hơn do bỏ bước kiểm, nên tốc độ và độ đúng đã xác minh cần bằng chứng riêng.",
    ),
    method: t(
      "Write the eligible base, event, cutoff and exact comparisons before the trial. Choose a primary threshold and a guardrail that protects the actual result. Apply each to raw counts or unrounded rates. If one fails, record the failure and propose a test addressing it; do not lower the threshold after seeing results.",
      "Ghi mẫu số đủ điều kiện, sự kiện, giờ chốt và cách so ngưỡng trước khi thử. Chọn ngưỡng chính và giới hạn để bảo vệ kết quả thật. So từng điều kiện trên số đếm hoặc tỷ lệ chưa làm tròn. Nếu trượt, ghi rõ trượt gì và thử cách khắc phục; đừng hạ ngưỡng sau khi thấy số.",
    ),
    worked: t(
      "Old and new workflows each use 50 equivalent synthetic statements. The new workflow reduces median time from 16 to 11 minutes, exceeding a required three-minute improvement. But two balances are incorrectly accepted against a maximum of one. Keep the speed result and mark the pilot not ready. Do not average a strong time improvement with two false accepts.",
      "Cách cũ và mới mỗi bên dùng 50 bảng kê giả tương đương. Cách mới giảm trung vị từ 16 còn 11 phút, vượt mức yêu cầu giảm ba phút. Tuy nhiên chấp nhận nhầm hai số dư, quá giới hạn một. Giữ kết quả giảm thời gian nhưng ghi chưa sẵn sàng. Không lấy phần nhanh hơn để bù hai lượt xác nhận nhầm.",
    ),
    variation: t(
      "If the test finds no errors in a very small sample, report the observed count and sample size. It does not prove that the process has no errors in production.",
      "Nếu mẫu rất nhỏ không thấy lỗi, báo số đã quan sát và cỡ mẫu. Điều đó chưa chứng minh quy trình ngoài thực tế không có lỗi.",
    ),
    practice: [
      t(
        "The test requires at least 80% independently correct, fewer than three false flags, and no false acceptance on any critical case. A new workflow records 21/25 independently correct, two false flags and one critical false acceptance. Decide which tests pass and name the first change to validate.",
        "Đợt thử cần ít nhất 80% tự làm đúng, dưới ba cảnh báo sai và không xác nhận nhầm ca trọng yếu nào. Cách mới có 21/25 tự làm đúng, hai cảnh báo sai và một ca trọng yếu bị xác nhận nhầm. Nêu điều kiện nào đạt và việc đầu tiên nên sửa rồi kiểm.",
      ),
      t(
        "Completion is 84%, so it passes. Two false flags is below three. The critical acceptance guardrail fails and blocks advancement. Reproduce the error with synthetic records, revise its check, and rerun the critical cases plus the completion and false-flag measures.",
        "Hoàn tất 84% nên đạt. Hai cảnh báo sai dưới ba. Ca trọng yếu bị xác nhận nhầm làm trượt điều kiện bắt buộc và chặn bước sau. Dựng lại lỗi bằng hồ sơ giả, sửa bước kiểm rồi thử lại các ca trọng yếu cùng tỷ lệ hoàn tất và số cảnh báo sai.",
      ),
    ],
    check: [
      t(
        "Overall task completion meets the gate, but a critical accuracy guardrail fails. Is this a pass?",
        "Tỷ lệ làm xong đạt ngưỡng, nhưng điều kiện độ đúng ở ca trọng yếu trượt. Có được coi là đạt không?",
      ),
      t(
        "No; report completion and repair the independent guardrail failure.",
        "Không; báo tỷ lệ hoàn tất và xử lý riêng vi phạm điều kiện độ đúng.",
      ),
      t(
        "Yes; higher completion overrides every guardrail.",
        "Có; tỷ lệ xong cao sẽ bù mọi điều kiện khác.",
      ),
      t(
        "Yes; delete the critical case from the denominator.",
        "Có; bỏ ca trọng yếu ra khỏi mẫu số.",
      ),
    ],
    explanation: t(
      "The rule protects two different outcomes. Meeting one does not make a failed requirement optional.",
      "Quy tắc bảo vệ hai kết quả khác nhau. Đạt một mục không biến mục trượt thành tùy chọn.",
    ),
    minutes: 24,
  }),
  fintechLesson({
    key: "pre-register-experiment-cutoffs-and-stop-conditions",
    title: t(
      "Write the experiment decision rules before seeing the data",
      "Ghi quy tắc quyết định trước khi nhìn số liệu thử",
    ),
    concept: t(
      "A pre-specified plan states who counts, what is measured, when it stops and what action follows. Repeatedly checking a growing sample and stopping as soon as a favorable number appears can make a shaky result look strong. Immediate safety, accuracy or authorization stops are different: they protect participants or records and should be specified up front.",
      "Kế hoạch đặt trước nêu ai được tính, đo gì, dừng khi nào và sau đó làm gì. Cứ xem mẫu đang tăng và dừng ngay lúc số trông đẹp có thể làm kết quả thiếu chắc chắn trông đáng tin. Quy tắc dừng ngay vì an toàn, sai lệch hoặc quyền dùng hồ sơ là việc khác: để bảo vệ người thử hoặc dữ liệu và phải ghi trước.",
    ),
    method: t(
      "Fix a size or time window, define a valid event and an eligible unit, and set thresholds and guardrails. Keep daily observations for operations without quietly changing the final definition. Record early stops, exclusions and missing cases with reasons. If a rule is changed, treat the next run as a new test.",
      "Chốt cỡ mẫu hoặc kỳ, định nghĩa sự kiện hợp lệ và đơn vị đủ điều kiện, rồi đặt ngưỡng chính và giới hạn. Có thể xem số mỗi ngày để vận hành nhưng không lặng lẽ đổi định nghĩa cuối. Ghi dừng sớm, trường hợp loại và dữ liệu thiếu kèm lý do. Đổi quy tắc thì coi lần sau là phép thử mới.",
    ),
    worked: t(
      "A 20-case trial needs at least 14 independent correct completions and no critical mismatch. By case 10 there are eight successes. The team cannot declare an 80% pass while the protocol requires 20. It can, however, stop and record a guardrail failure immediately if a critical mismatch is verified before the end.",
      "Đợt 20 ca cần ít nhất 14 lượt tự làm đúng và không lệch ca trọng yếu. Đến ca 10 có tám lượt đạt. Chưa thể tuyên bố đạt 80% khi kế hoạch yêu cầu 20 ca. Nhưng nếu xác minh lệch ca trọng yếu trước khi hết, được dừng ngay và ghi vi phạm giới hạn.",
    ),
    variation: t(
      "If recruitment ends below target, report it as incomplete and state which comparisons remain supported. Do not backfill the roster with convenient cases that did not meet the eligibility rule.",
      "Nếu kết thúc tuyển mà chưa đủ số, ghi thử chưa hoàn chỉnh và nêu còn so được điều gì. Không bổ sung cho đủ bằng ca thuận tiện nhưng sai điều kiện.",
    ),
    practice: [
      t(
        "The protocol needs 18 eligible attempts, at least 12 verified successes, and zero unauthorized use of records. At attempt 12 there are ten successes and no violation. Later, a verified unauthorized use occurs. State what to do at each point and what belongs in the final note.",
        "Kế hoạch cần 18 lượt đủ điều kiện, ít nhất 12 lượt xác minh đạt và không dùng hồ sơ trái quyền. Đến lượt 12 có mười lượt đạt, chưa vi phạm. Sau đó phát hiện đã dùng hồ sơ không đúng quyền. Nêu xử lý ở mỗi mốc và nội dung ghi cuối kỳ.",
      ),
      t(
        "At attempt 12 continue under the original plan without declaring success. At the verified unauthorized event, stop the affected activity under the agreed control and follow the reporting procedure. Preserve the observed counts and the reason for the early stop; do not present the run as a completed 18-case success.",
        "Ở lượt 12 tiếp tục theo kế hoạch cũ, chưa tuyên bố đạt. Khi xác minh dùng sai quyền, dừng việc bị ảnh hưởng theo quy tắc đã đặt và thực hiện quy trình báo cáo. Lưu số đã quan sát và lý do dừng sớm; không nói đã hoàn tất 18 ca đạt.",
      ),
    ],
    reading: source(
      sources.validation,
      "Running Lean, chapter 6: validation cycles",
      t(
        "Compare setting a learning target with reporting only activities completed.",
        "Phân biệt đặt mục tiêu cần học với chỉ báo công việc đã làm xong.",
      ),
    ),
    check: [
      t(
        "Halfway through a fixed-length trial, the observed rate is above target and no stop rule has fired. What should the result be called?",
        "Nửa chừng đợt thử đã ấn định số lượt, tỷ lệ đang trên ngưỡng và chưa có điều kiện dừng. Nên gọi kết quả là gì?",
      ),
      t(
        "An interim observation, not the planned final decision.",
        "Quan sát giữa kỳ, chưa phải quyết định cuối theo kế hoạch.",
      ),
      t(
        "A completed pass because the latest rate is positive.",
        "Đạt hoàn toàn vì tỷ lệ mới nhất đang tốt.",
      ),
      t(
        "A guarantee the rest of the trial will pass.",
        "Bảo đảm phần còn lại sẽ đạt.",
      ),
    ],
    explanation: t(
      "The plan determines when the metric supports the decision; monitoring progress does not replace that cutoff.",
      "Kế hoạch xác định lúc nào đủ căn cứ ra quyết định; nhìn tiến độ không thay mốc chốt đó.",
    ),
    minutes: 24,
  }),
];
