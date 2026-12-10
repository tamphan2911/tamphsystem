import { baLesson, t } from "./model";

export const prototypeComparisons = [
  baLesson({
    key: "balance-test-order-across-two-prototypes",
    title: t(
      "Separate a better design from the effect of practice",
      "Phân biệt thiết kế tốt hơn với việc người thử đã quen thao tác",
    ),
    minutes: 30,
    concept: t(
      "An order effect occurs when a result depends on what a participant tried first. Learning can improve a second attempt; fatigue can make it worse. A counterbalanced comparison uses more than one test order. It can reveal an obvious order effect, but a small test cannot establish a precise population advantage.",
      "Hiệu ứng thứ tự xảy ra khi kết quả phụ thuộc vào việc người tham gia thử gì trước. Quen thao tác có thể làm lượt sau nhanh hơn; mệt lại có thể làm chậm. Khi cân bằng thứ tự, ta cho các nhóm thử theo những trình tự khác nhau. Cách này giúp nhận ra hiệu ứng thứ tự rõ rệt, nhưng đợt thử nhỏ không đủ để ước lượng chính xác mức cải thiện cho mọi người dùng.",
    ),
    method: t(
      "Use a common task goal and equivalent records. Assign comparable participants to A-then-B and B-then-A. Keep assistance rules and timing consistent. Record outcome, order and first exposure separately. Report whether the same design wins in both orders or the second trial simply tends to win.",
      "Giữ mục tiêu giống nhau và dùng hồ sơ tương đương. Chia người có kinh nghiệm tương đương vào hai nhóm: A rồi B, và B rồi A. Giữ cách hỗ trợ và đo giờ nhất quán. Ghi riêng kết quả, thứ tự và lần đầu tiếp xúc. Xem bản nào hơn ở cả hai nhóm hay cứ thử sau là làm tốt hơn.",
    ),
    worked: t(
      "In the River notice trial, group A→B takes a median of 62 seconds on A and 48 on B. Group B→A takes 61 seconds on B and 47 on A. The second attempt is 14 seconds faster in both groups. New users in the first slot differ by only one second (62 vs 61). These six-person groups do not prove the designs equal, but the pattern gives no basis to attribute the whole improvement to B.",
      "Ở đợt thử thông báo River, nhóm A→B có trung vị 62 giây với A và 48 với B. Nhóm B→A có 61 giây với B và 47 với A. Cả hai nhóm đều nhanh hơn 14 giây ở lượt thứ hai. Chỉ xét lần đầu, 62 và 61 chênh một giây. Mỗi nhóm sáu người chưa đủ để kết luận hai mẫu ngang nhau, nhưng cũng không thể quy toàn bộ mức nhanh hơn cho mẫu B.",
    ),
    variation: t(
      "If learning a policy detail in one trial makes the next task trivial, alternating order may not solve the carryover fully. Use independent participants or equivalent but different tasks when first-time comprehension is the decision.",
      "Nếu học được một chi tiết quy định ở lượt đầu khiến lượt sau quá dễ, đổi thứ tự chưa chắc xử lý hết ảnh hưởng. Muốn đo mức hiểu ngay lần đầu, có thể dùng hai nhóm độc lập hoặc giao hai nhiệm vụ khác nhau nhưng tương đương.",
    ),
    practice: [
      t(
        "Group A→B takes 65 seconds on A and 54 on B. Group B→A takes 55 on B and 61 on A. What claim is supported, and which limitation remains?",
        "Nhóm A→B mất 65 giây với A và 54 với B. Nhóm B→A mất 55 với B và 61 với A. Nhận định nào có căn cứ và còn hạn chế gì?",
      ),
      t(
        "B is faster within both observed orders (11 seconds and 6 seconds). That is stronger evidence than a one-order trial. Verify case equivalence, unassisted completion and coverage before claiming the improvement applies to all users.",
        "B nhanh hơn trong cả hai thứ tự đã quan sát, lần lượt 11 và 6 giây. Bằng chứng mạnh hơn thử một thứ tự. Vẫn phải kiểm đề tương đương, khả năng tự làm và các nhóm đã thử trước khi nói mọi người dùng đều nhanh hơn.",
      ),
    ],
    check: [
      t(
        "In both groups the second version tested is faster. What should you check first?",
        "Nhóm nào cũng làm nhanh hơn với bản thử sau. Điều gì cần kiểm trước?",
      ),
      t(
        "Whether practice, rather than a specific design, explains the improvement.",
        "Mức nhanh hơn có phải do quen thao tác, thay vì một mẫu cụ thể không.",
      ),
      t(
        "Whether the designer wants to describe both as successful.",
        "Người thiết kế có muốn gọi cả hai bản là thành công không.",
      ),
      t(
        "Whether the second version had the newest filename.",
        "Tệp của bản thử sau có tên mới nhất không.",
      ),
    ],
  }),
  baLesson({
    key: "separate-repeat-attempts-from-test-participant-coverage",
    title: t(
      "Count attempts and people separately in a prototype test",
      "Đếm riêng số lượt thử và số người tham gia",
    ),
    minutes: 28,
    concept: t(
      "An attempt is one observation of a task; a participant can generate several dependent observations. An attempt-level rate describes sessions, not how likely a new person is to succeed. Repeated attempts may reflect learning, recovery, or simply a participant contributing more rows than others.",
      "Một lượt thử là một lần quan sát người tham gia làm nhiệm vụ. Cùng một người thử nhiều lần thì các lượt có thể ảnh hưởng lẫn nhau. Tỷ lệ theo lượt mô tả những lần thử đó, không phải khả năng thành công của một người mới. Nhiều lượt có thể do đã quen, đã sửa lỗi hoặc vì một người đóng góp nhiều dòng hơn người khác.",
    ),
    method: t(
      "Use a stable participant ID and an attempt sequence. Record success, assistance and valid exposure for each attempt. For first-time usability use one qualifying first attempt per person. For recovery analyze later attempts separately. Preserve unknown outcomes and explain exclusions.",
      "Dùng mã người thử ổn định và đánh số lượt. Mỗi lượt ghi đạt hay không, có trợ giúp không và có đủ điều kiện phân tích không. Nếu hỏi khả năng sử dụng lần đầu, lấy đúng lượt đầu đủ điều kiện của mỗi người. Nếu hỏi khả năng sửa lỗi, phân tích lượt sau riêng. Giữ kết quả chưa rõ và giải thích các lượt bị loại.",
    ),
    worked: t(
      "Three volunteers test the River notice. P1 succeeds on all three attempts, P2 fails first then succeeds twice, and P3 fails on their only attempt. Across seven attempts there are five successes. On first exposure, one of three succeeds. Both calculations are valid, but 5/7 cannot be presented as first-time success and three volunteers do not establish a service-wide rate.",
      "Ba tình nguyện viên thử thông báo River. P1 làm được cả ba lượt; P2 trượt lượt đầu rồi làm được hai lượt sau; P3 trượt ở lượt duy nhất. Tổng cộng năm lượt đạt trên bảy. Xét lần đầu, chỉ một trong ba người làm được. Cả hai phép tính đều đúng, nhưng không được gọi 5/7 là tỷ lệ thành công lần đầu; ba người cũng chưa đại diện cho toàn dịch vụ.",
    ),
    variation: t(
      "If the first observation is lost, do not promote the second attempt to first exposure. Report unknown first outcomes and explain how many people remain available for that specific comparison.",
      "Nếu mất bản ghi đầu, không lấy lượt hai thay làm lần đầu. Báo các kết quả lần đầu chưa rõ và nêu còn bao nhiêu người có thể dùng cho phép so sánh đó.",
    ),
    practice: [
      t(
        "Four people take one first attempt each; three succeed independently. The fourth succeeds only on a second, assisted attempt. Report the unassisted first-time rate and what the fifth row shows.",
        "Bốn người mỗi người có một lượt đầu; ba người tự làm được. Người thứ tư chỉ làm được ở lượt hai sau khi được giúp. Báo tỷ lệ tự làm lần đầu và giải thích dòng thứ năm cho thấy gì.",
      ),
      t(
        "Unassisted first-time success is 3/4 = 75%. The fifth row records assisted recovery for one already-counted participant. It does not change the first-time numerator or denominator.",
        "Tỷ lệ tự làm ở lần đầu là 3/4 = 75%. Dòng thứ năm cho thấy một người đã được đếm có thể làm lại khi được giúp. Không đổi tử số hay mẫu số của tỷ lệ lần đầu.",
      ),
    ],
    check: [
      t(
        "What should the denominator represent when reporting first-time usability?",
        "Khi báo khả năng dùng ngay lần đầu, mẫu số phải đếm gì?",
      ),
      t(
        "Participants with an eligible first exposure, with unknown outcomes disclosed.",
        "Người có lần tiếp xúc đầu đủ điều kiện; phải báo cả kết quả chưa rõ.",
      ),
      t(
        "Every recorded retry across all users.",
        "Mọi lượt thử lại của tất cả người dùng.",
      ),
      t(
        "Only the people who eventually succeeded.",
        "Chỉ người cuối cùng đã làm được.",
      ),
    ],
  }),
  baLesson({
    key: "use-explicit-evidence-gates-to-progress-a-prototype",
    title: t(
      "Decide when a prototype is ready for a more realistic test",
      "Quyết định khi nào mẫu thử đủ căn cứ để thử sát thực tế hơn",
    ),
    minutes: 30,
    concept: t(
      "A prototype gate is a decision about what to test next, not automatic production approval. Higher fidelity costs time and can distract from unresolved workflow questions. Move forward when the current questions have suitable evidence, mandatory constraints hold, and the next fidelity level is necessary to answer a remaining question.",
      "Mốc quyết định của mẫu thử là lúc chốt nên thử bước nào tiếp, không phải tự cho phép phát hành. Mẫu càng giống thật càng tốn công và có thể khiến nhóm bỏ qua câu hỏi về luồng chưa giải được. Chỉ làm mẫu sát thực tế hơn khi đã đủ căn cứ cho câu hỏi hiện tại, không vi phạm điều bắt buộc và câu hỏi còn lại thật sự cần bản sát thực tế hơn.",
    ),
    method: t(
      "Before each trial, name one decision, a threshold and an independent guardrail. Distinguish blockers from ordinary issues. Record how many observed attempts met the condition and who was left out. Choose among revising at the current level, advancing for a specific test, or stopping.",
      "Trước mỗi đợt thử, ghi một quyết định, một ngưỡng và một điều kiện bắt buộc riêng. Tách lỗi phải dừng khỏi lỗi có thể sửa sau. Ghi bao nhiêu lượt đạt và nhóm nào chưa tham gia. Chọn sửa ở mức mẫu hiện tại, nâng mức để thử việc cụ thể hoặc dừng.",
    ),
    worked: t(
      "The paper notice may move to an interactive trial if at least 8 of 10 people recognize the hold reason without prompting and nobody is shown another claimant's details. Nine interpret the notice correctly, but one sample leaks another person's details. The threshold passed and the guardrail failed. Stay at the current stage and correct which data is shown. An interactive keyboard test remains necessary later, but it cannot compensate for the failed data control.",
      "Mẫu giấy chỉ được chuyển sang bản tương tác nếu ít nhất 8 trong 10 người tự hiểu lý do tạm giữ và không ai thấy thông tin của người nộp khác. Chín người hiểu đúng, nhưng một mẫu lộ thông tin người khác. Đạt ngưỡng đọc hiểu nhưng không đạt điều kiện bảo vệ dữ liệu. Giữ ở bước hiện tại và sửa dữ liệu hiển thị. Sau vẫn phải thử bàn phím trên bản tương tác, nhưng việc đó không bù được lỗi lộ dữ liệu.",
    ),
    variation: t(
      "If wording and data both pass but the next decision concerns screen-reader announcements, moving to a working prototype is justified for that test. Do not claim the paper result proves that actual announcement behavior works.",
      "Nếu từ ngữ và dữ liệu đều đạt nhưng cần kiểm trình đọc màn hình có đọc thông báo không, dùng mẫu chạy được là hợp lý. Không lấy kết quả mẫu giấy làm bằng chứng tính năng đọc đã hoạt động.",
    ),
    practice: [
      t(
        "A trial reaches 7 of 8 correct interpretations, exceeding its 6-of-8 target. No guardrail fails. The next uncertainty is duplicate requests when the connection drops. Specify the next prototype and what remains unproven.",
        "Đợt thử có 7 trên 8 người hiểu đúng, vượt mục tiêu 6 trên 8. Không vi phạm điều kiện bắt buộc. Còn chưa rõ có sinh hồ sơ trùng khi mất kết nối không. Nêu mẫu thử tiếp theo và điều chưa được chứng minh.",
      ),
      t(
        "Use a working prototype with a controlled interruption and a retry, recording whether one logical request remains. A passed paper comprehension test did not prove that behavior or authorize production release.",
        "Dùng mẫu chạy được, tạo một lần mất kết nối có kiểm soát rồi gửi lại; kiểm còn đúng một hồ sơ nghiệp vụ không. Mẫu giấy đạt mục tiêu đọc hiểu chưa chứng minh hành vi đó và chưa cho phép phát hành.",
      ),
    ],
    check: [
      t(
        "What justifies advancing the prototype, but not putting it into production?",
        "Điều gì đủ để nâng mức mẫu thử nhưng chưa đủ để đưa vào vận hành?",
      ),
      t(
        "Passing the current gate with a specific unresolved question that needs the next level.",
        "Đạt điều kiện của bước này và còn câu hỏi cụ thể cần mẫu ở mức tiếp theo.",
      ),
      t(
        "The newest design has the best appearance.",
        "Mẫu mới nhất nhìn đẹp nhất.",
      ),
      t(
        "The team spent more time than expected.",
        "Nhóm đã tốn nhiều thời gian hơn dự kiến.",
      ),
    ],
  }),
];
