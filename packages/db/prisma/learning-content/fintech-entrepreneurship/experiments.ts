import { fintechLesson, source, t } from "./model";

export const experiments = [
  fintechLesson({
    key: "measure-repeat-use-on-the-original-roster",
    title: t(
      "Measure repeat use against the original roster",
      "Đo tỷ lệ dùng lại trên danh sách ban đầu",
    ),
    concept: t(
      "Retention measures whether an identified group repeats a defined behavior at a later opportunity. It is not the number of logins in the period and is not the total number of active accounts from all acquisition dates. A fixed roster identifies the original units eligible for repeat use. Separating the behavior from the roster makes changes in reporting visible.",
      "Tỷ lệ duy trì cho biết một nhóm xác định có lặp lại hành vi đã nêu ở lần tiếp theo không. Đây không phải số lượt đăng nhập trong kỳ hay tổng tài khoản hoạt động từ mọi đợt tuyển. Danh sách cố định cho biết ban đầu những quầy nào đủ điều kiện dùng lại. Tách hành vi khỏi danh sách giúp phát hiện thay đổi trong cách báo cáo.",
    ),
    method: t(
      "Freeze the shop IDs after first successful matching, then join second-week events to those IDs only. Count at most one qualifying match per shop. Separate closed shops and missing observation from known nonuse; keep them visible in the report. State whether the metric is a confirmed minimum on the original roster or a ratio among known statuses, and show coverage for either.",
      "Chốt mã quầy sau lần ghép thành công đầu tiên, rồi chỉ nối sự kiện tuần hai với các mã đó. Mỗi quầy chỉ tính một lượt ghép đạt. Tách quầy đã đóng và quầy thiếu dữ liệu khỏi quầy đã xác nhận không dùng; đừng ẩn các nhóm này. Nêu tỷ lệ là mức tối thiểu đã xác nhận trên danh sách gốc hay tỷ lệ trong số đã rõ, và báo kèm độ phủ dữ liệu.",
    ),
    worked: t(
      "In a roster of 20 activated shops, 12 repeat within the next week, four are confirmed not to repeat, and four cannot be observed because an import failed. Confirmed retention is at least 12/20 = 60%; coverage is 16/20 = 80%. Among observed shops it is 12/16 = 75%, which does not establish the full-roster rate. A week-two report with six newly activated stores must not count those six as repeaters.",
      "Danh sách ban đầu có 20 quầy đã ghép thành công. Tuần sau 12 quầy dùng lại, 4 quầy được xác nhận không dùng và 4 quầy chưa quan sát được do nhập tệp lỗi. Tỷ lệ dùng lại xác nhận được ít nhất 12/20 = 60%; độ phủ là 16/20 = 80%. Trong số có dữ liệu, tỷ lệ là 12/16 = 75%, chưa biết tỷ lệ thật của cả danh sách. Nếu tuần hai có thêm 6 quầy mới dùng lần đầu, không tính 6 quầy đó vào số dùng lại.",
    ),
    variation: t(
      "If a shop has no second scheduled close in the window, it may be ineligible under a rule stated before the test. Publishing a version that removes it only after seeing a low score is a different calculation. Reconcile the two denominators instead of silently replacing the original metric.",
      "Nếu một quầy không có lần chốt sổ thứ hai trong kỳ, có thể loại theo quy tắc đã nêu trước. Nếu chỉ thấy kết quả thấp rồi mới bỏ quầy, đó là phép tính khác. Hãy giải thích chênh lệch hai mẫu số, không lặng lẽ thay chỉ số ban đầu.",
    ),
    practice: [
      t(
        "The original cohort contains 24 shops. In week two there are 15 verified matching events from 11 distinct original shops and another six events from six new shops. The remaining original roster has eight confirmed nonusers and five unresolved shops. Give confirmed repeat use and coverage on the original roster. Describe why counting all events is wrong.",
        "Nhóm ban đầu có 24 quầy. Tuần hai ghi 15 lượt ghép đạt từ 11 quầy khác nhau trong nhóm cũ và thêm 6 lượt từ 6 quầy mới. Trong nhóm cũ còn 8 quầy xác nhận không dùng và 5 quầy chưa rõ. Tính tỷ lệ dùng lại đã xác nhận và độ phủ trên danh sách ban đầu. Giải thích vì sao cộng mọi lượt ghép là sai.",
      ),
      t(
        "Confirmed repeat use is 11/24 ≈ 45.8%; coverage is (11 + 8)/24 ≈ 79.2%. More than one event per shop makes the event total larger than the number of repeating shops. The new shops are not members of the original cohort.",
        "Tỷ lệ dùng lại đã xác nhận là 11/24 ≈ 45,8%; độ phủ là (11 + 8)/24 ≈ 79,2%. Một quầy có thể ghép nhiều lần nên số lượt lớn hơn số quầy dùng lại. Quầy mới không thuộc nhóm ban đầu.",
      ),
    ],
    reading: source(
      "https://www.oreilly.com/library/view/running-lean-3rd/9781098108762/ch03.html",
      "Running Lean, chapter 3: Customer Factory",
      t(
        "Find where repeat use belongs in the funnel and why counting newly acquired shops gives another measure.",
        "Xem hành vi dùng lại nằm ở đâu trong phễu và vì sao đếm quầy mới là đo việc khác.",
      ),
    ),
    check: [
      t(
        "Eighteen matching events in week two came from 12 of the original 30 shops. Three newly recruited shops also matched. What is confirmed repeat use on the original roster?",
        "Tuần hai có 18 lượt ghép từ 12 trong 30 quầy ban đầu. Thêm 3 quầy mới cũng ghép được. Tỷ lệ dùng lại đã xác nhận trên danh sách gốc là bao nhiêu?",
      ),
      t("12/30 = 40%.", "12/30 = 40%."),
      t("18/30 = 60%.", "18/30 = 60%."),
      t("15/30 = 50%.", "15/30 = 50%."),
    ],
    explanation: t(
      "Use distinct original shops in the numerator. Repeated events from the same shop do not add shops, and newly recruited shops do not belong to the roster.",
      "Tử số là số quầy khác nhau trong nhóm gốc. Cùng quầy ghép nhiều lượt không làm tăng số quầy, còn quầy mới không thuộc danh sách này.",
    ),
    minutes: 21,
    workshop: true,
  }),
  fintechLesson({
    key: "isolate-the-change-in-an-experiment",
    title: t(
      "Test one change without confusing it with extra support",
      "Thử một thay đổi mà không lẫn với hỗ trợ thêm",
    ),
    concept: t(
      "A comparison tests a causal claim only to the extent the groups would have had similar outcomes without the change. A confounder is another difference that can affect both group assignment and the measured result. In a product pilot, training, sample mix and time of day can change success alongside the interface itself. Random allocation can reduce systematic group differences, but very small groups remain imprecise.",
      "Phép so chỉ giúp kiểm tra nguyên nhân khi nếu không có thay đổi, hai nhóm có khả năng cho kết quả tương tự. Yếu tố gây nhiễu là khác biệt khác có thể ảnh hưởng cả việc ai vào nhóm nào lẫn kết quả đo. Trong đợt thử sản phẩm, hướng dẫn, thành phần nhóm và giờ thực hiện có thể làm tỷ lệ đạt thay đổi cùng giao diện. Chia nhóm ngẫu nhiên giúp giảm chênh lệch có hệ thống, nhưng nhóm rất nhỏ vẫn cho kết quả thiếu chính xác.",
    ),
    method: t(
      "Write the proposed change in one sentence. Hold the task, data, time limit, instructions and support rule fixed wherever possible. Allocate comparable shops without assigning all experts to one design. Use the pre-set outcome as the main comparison, record exceptions, and report uncertainty instead of claiming that a small gap proves superiority.",
      "Viết thay đổi muốn thử trong một câu. Giữ nguyên nhiệm vụ, dữ liệu, thời gian, hướng dẫn và quy tắc hỗ trợ nếu có thể. Chia quầy tương đồng, tránh dồn người có kinh nghiệm vào một thiết kế. So theo chỉ số đã định, ghi trường hợp ngoại lệ và nêu độ chưa chắc chắn thay vì coi chênh nhỏ là bằng chứng vượt trội.",
    ),
    worked: t(
      "Version A has a new exception label and a trainer beside each participant; 8 of 10 finish. Version B has the old label and no trainer; 5 of 10 finish. The gap is 30 percentage points, but it combines the label change with extra support. Repeat with the same support rule and comparable assignment. If the goal instead is to compare the full launch packages, label the conditions as packages and do not credit the label alone.",
      "Bản A có nhãn mới và có người hướng dẫn cạnh từng người; 8/10 làm xong. Bản B dùng nhãn cũ và không có hướng dẫn viên; 5/10 làm xong. Chênh 30 điểm phần trăm nhưng gộp tác động của nhãn và hỗ trợ thêm. Hãy thử lại với cùng quy tắc hỗ trợ và cách chia nhóm tương đồng. Nếu mục tiêu là so hai phương án triển khai trọn gói, hãy ghi đúng là hai gói và không quy chênh lệch riêng cho nhãn.",
    ),
    variation: t(
      "A within-shop comparison can hold experience more constant, but the shop can learn from the first task. Alternate the order or use equivalent data so that the later version does not always gain the practice advantage.",
      "So hai bản tại cùng quầy giúp giữ kinh nghiệm tương đối ổn định, nhưng quầy có thể học từ lần đầu. Đổi thứ tự giữa các quầy hoặc dùng dữ liệu tương đương, để bản chạy sau không luôn được lợi vì người dùng đã luyện.",
    ),
    practice: [
      t(
        "Draft a trial for a new mismatch explanation. Your learner group has 12 independent shops and 12 chain sites. A supervisor offers to coach every chain site. Specify how you would assign versions and handle help so that the explanation, not access to coaching, is the main difference. State a decision rule and a safety outcome.",
        "Soạn phép thử cho lời giải thích mới về khoản không khớp. Nhóm có 12 quầy độc lập và 12 cơ sở chuỗi. Một quản lý đề nghị hướng dẫn toàn bộ cơ sở chuỗi. Nêu cách chia phiên bản và xử lý hỗ trợ để khác biệt chính là lời giải thích chứ không phải người được hướng dẫn. Ghi một quy tắc quyết định và một kết quả an toàn cần theo dõi.",
      ),
      t(
        "Within each segment, assign six to each version at random and keep the same written instructions and no extra coaching in the primary attempt. Record separately any assisted retry. For example, continue testing only if the new version improves first unaided successes while not increasing incorrect confirmations. The small test can inform another trial, not prove the effect for all merchants.",
        "Trong mỗi nhóm, chia ngẫu nhiên sáu cơ sở vào mỗi bản. Dùng cùng hướng dẫn bằng văn bản, không thêm người kèm ở lần đo chính. Lượt thử lại có trợ giúp ghi riêng. Chẳng hạn chỉ thử tiếp nếu bản mới tăng số lượt tự làm đúng ngay lần đầu mà không tăng lượt xác nhận nhầm. Mẫu nhỏ giúp quyết định có nên thử thêm, chưa chứng minh tác động với mọi chủ quầy.",
      ),
    ],
    check: [
      t(
        "The new screen is always tested second by the same staff after they complete the same example on the old screen. What threatens the comparison?",
        "Cùng nhân viên thử màn hình mới luôn ở lượt hai, sau khi đã làm đúng ví dụ đó trên màn hình cũ. Điều gì làm phép so kém tin cậy?",
      ),
      t(
        "Practice on the first run can improve the second result apart from the screen design.",
        "Lần đầu giúp người dùng quen việc, nên lần hai có thể tốt hơn dù thiết kế không tốt hơn.",
      ),
      t(
        "The comparison uses too many different operators.",
        "Phép so có quá nhiều người thao tác khác nhau.",
      ),
      t(
        "The two runs cannot have the same closing task.",
        "Hai lượt không thể dùng cùng công việc chốt sổ.",
      ),
    ],
    explanation: t(
      "The new screen is confounded with run order and prior exposure. Alternate order and use matched but distinct inputs.",
      "Màn hình mới luôn đi kèm với việc chạy sau và đã thấy ví dụ. Đổi thứ tự và dùng các bộ đầu vào khác nhau nhưng tương đương.",
    ),
    minutes: 20,
  }),
];
