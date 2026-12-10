import { fintechLesson, source, sources, t } from "./model";

export const discoveryRecords = [
  fintechLesson({
    key: "record-observations-without-promoting-them-to-findings",
    title: t(
      "Keep facts, interpretations, and decisions in separate columns",
      "Tách điều quan sát, cách hiểu và quyết định thành ba cột",
    ),
    concept: t(
      "A field note records what someone said, did, or showed. An interpretation proposes what it means. A decision specifies what the team will do next. When these are mixed, a reasonable guess can later look like a verified fact. A source reference should point to evidence that the reviewer is allowed to inspect.",
      "Ghi chép khảo sát lưu điều người tham gia nói, làm hoặc cho xem. Diễn giải nêu cách hiểu từ thông tin đó. Quyết định ghi nhóm sẽ làm gì tiếp. Gộp ba việc lại dễ khiến một phỏng đoán về sau trông như sự thật đã kiểm. Mã nguồn chứng từ nên trỏ tới tài liệu mà người rà được phép xem.",
    ),
    method: t(
      "Keep a case ID, date, role, observation type and permitted source. Write the observation without a conclusion; add a separate interpretation with an alternative explanation. Name the observation that would tell the two explanations apart. Do not store raw contact details in a shared synthesis sheet.",
      "Ghi mã ca, ngày, vai trò người tham gia, loại quan sát và nguồn được phép dùng. Viết điều quan sát trước, chưa kết luận; ghi cách hiểu ở cột khác và thêm một cách giải thích thay thế. Nêu cần quan sát gì để phân biệt hai cách hiểu. Không đưa thông tin liên hệ gốc vào bảng tổng hợp dùng chung.",
    ),
    worked: t(
      "A cashier shows a dated list of two unmatched deposits and says the bank was late. The list verifies two unmatched entries on that date; it does not verify cause. One explanation is delayed settlement. Another is an export missing references. Compare permitted bank dates and provider references before proposing a faster bank connector.",
      "Thu ngân cho xem danh sách có ngày, gồm hai khoản tiền vào chưa ghép, rồi nói ngân hàng chuyển chậm. Danh sách xác nhận có hai dòng chưa ghép trong ngày đó, chưa xác định nguyên nhân. Có thể tiền về chậm, cũng có thể bảng xuất thiếu mã. Hãy kiểm ngày ghi có và mã từ nguồn được phép dùng trước khi đề xuất đổi bộ kết nối ngân hàng.",
    ),
    variation: t(
      "A statement remembered without a date can still suggest a follow-up. Label it as reported and do not count it as another documented event. If two employees discuss the same deposit, the event count remains one unless their references show otherwise.",
      "Lời kể không nhớ ngày vẫn có thể gợi việc cần kiểm. Ghi là lời kể, không đếm thêm thành một sự kiện có chứng từ. Nếu hai nhân viên nói cùng một khoản tiền về, chỉ tính một sự kiện trừ khi mã cho thấy đó là hai khoản khác nhau.",
    ),
    practice: [
      t(
        "An owner says they spent 'an hour every night' correcting the report. The supplied worksheet shows a single dated correction of 18 minutes. Write an observation, an interpretation with an alternative, and the next evidence to collect.",
        "Chủ quầy nói ‘tối nào cũng mất một tiếng’ sửa báo cáo. Bảng làm việc họ cung cấp chỉ ghi một lần sửa có ngày, kéo dài 18 phút. Viết một quan sát, một cách hiểu kèm khả năng khác, và chứng từ cần thu tiếp.",
      ),
      t(
        "Observation: one worksheet records a dated 18-minute correction; nightly effort is self-reported. Possible interpretation: corrections recur; alternatively, the one logged issue was unusual. Ask for a short pre-agreed diary across several eligible evenings, including days with no correction.",
        "Quan sát: bảng ghi một lần sửa 18 phút có ngày; thời gian mỗi tối là lời kể. Có thể lỗi lặp lại, nhưng cũng có thể lần ghi được là bất thường. Thống nhất ghi nhật ký trong vài buổi tối đủ điều kiện, kể cả ngày không phải sửa.",
      ),
    ],
    reading: source(
      sources.interview,
      "Running Lean, chapter 8: Understand Your Customers Better Than They Do",
      t(
        "Look for questions about what happened rather than requests to endorse an idea.",
        "Tìm cách hỏi về việc đã xảy ra thay vì nhờ khách tán thành một ý tưởng.",
      ),
    ),
    check: [
      t(
        "Two employees report the same dated mismatch. The record has the same reference. How many observed events should the researcher count?",
        "Hai nhân viên kể cùng một khoản lệch có ngày. Hồ sơ trùng mã tham chiếu. Người khảo sát đếm mấy sự kiện?",
      ),
      t(
        "One event with two accounts, assuming the evidence confirms the match.",
        "Một sự kiện có hai lời kể nếu chứng từ xác nhận cùng khoản.",
      ),
      t(
        "Two events because two people spoke.",
        "Hai sự kiện vì có hai người nói.",
      ),
      t(
        "None, because only management reports count.",
        "Không có, vì chỉ lời quản lý mới được tính.",
      ),
    ],
    explanation: t(
      "The count refers to occurrences, not the number of people describing them.",
      "Chỉ số đếm số lần xảy ra, không đếm số người kể lại.",
    ),
    minutes: 22,
  }),
  fintechLesson({
    key: "test-whether-two-reviewers-interpret-the-evidence-consistently",
    title: t(
      "Check whether two reviewers classify the same notes alike",
      "Kiểm hai người có phân loại ghi chép giống nhau không",
    ),
    concept: t(
      "A codebook gives each category a definition, examples and an edge case. Agreement measures consistency between reviewers, not whether either is right. 'Unresolved' is a useful outcome when the observation does not meet a definition; agreement built by guessing does not improve evidence.",
      "Bảng quy ước phân loại nêu định nghĩa, ví dụ và trường hợp dễ nhầm của từng nhóm. Tỷ lệ trùng cho biết hai người làm nhất quán đến đâu, không chứng minh họ phân loại đúng. ‘Chưa đủ căn cứ’ là kết quả hợp lệ khi ghi chép chưa thỏa định nghĩa; đoán cho trùng không làm chứng từ tốt lên.",
    ),
    method: t(
      "Choose a small common set and have both reviewers code it independently. Divide the number of exact agreements by the number both reviewed. Inspect why labels differ, clarify the definition, and repeat on a fresh set. Keep the original disagreement and the resolved rule change visible.",
      "Chọn một bộ nhỏ và cho hai người phân loại độc lập. Lấy số ca trùng hoàn toàn chia số cả hai đã rà. Xem lý do lệch, làm rõ định nghĩa rồi thử lại với bộ mới. Lưu lần bất đồng đầu và thay đổi quy ước đã thống nhất.",
    ),
    worked: t(
      "Two reviewers initially agree on 8 of 12 notes: 66.7%. Three disagreements are reports of late payouts with no bank date; a fourth concerns whether a repeated statement came from the same event. The team defines 'verified late' as a matched bank posting after the agreed deadline, and keeps unverified reports separate. A new test, not a relabeling after discussion, estimates consistency under the revised rule.",
      "Hai người ban đầu trùng 8 trên 12 ghi chép: 66,7%. Ba chỗ lệch là lời kể tiền về muộn nhưng không có ngày ngân hàng; chỗ còn lại chưa rõ hai lời kể có cùng sự kiện không. Nhóm quy định ‘đã xác minh về muộn’ là ghi có khớp sau hạn đã thống nhất, và tách lời kể chưa kiểm. Muốn đo nhất quán theo quy ước mới, thử bộ khác, không lấy tỷ lệ sau khi cùng sửa bộ cũ.",
    ),
    variation: t(
      "If almost all notes are 'unknown,' agreement can be high while the informative classes still have poor agreement. Report the disagreement types and counts before claiming the codebook works.",
      "Nếu gần như mọi ghi chép đều ‘chưa rõ’, tỷ lệ trùng có thể cao trong khi các nhóm có thông tin vẫn hay bị phân khác nhau. Hãy báo loại và số lần bất đồng trước khi kết luận bảng quy ước dùng tốt.",
    ),
    practice: [
      t(
        "Reviewers agree on 14 of 20 notes and differ on six. Five disagreements concern support completing the task for a participant. After clarifying the rules, they agree on 17 of 20 fresh notes. Report the two rates and the improvement in percentage points. Define an edge case for independent use.",
        "Hai người trùng 14 trong 20 ghi chép, lệch sáu. Năm chỗ lệch liên quan nhân viên làm hộ người tham gia. Làm rõ cách phân loại xong, họ trùng 17 trong 20 ca mới. Báo hai tỷ lệ, mức tăng theo điểm phần trăm và một trường hợp dễ nhầm khi ghi ‘tự làm’.",
      ),
      t(
        "Agreement increases from 70% to 85%, a gain of 15 percentage points on a fresh set. Example: staff reading the prompt aloud without touching the controls may be allowed if that is the test protocol; staff choosing the match on behalf of the user is assisted work. The agreement results do not establish truth on any single note.",
        "Tỷ lệ trùng tăng từ 70% lên 85%, thêm 15 điểm phần trăm trên bộ mới. Ví dụ: nếu quy trình cho phép, nhân viên đọc yêu cầu mà không chạm điều khiển vẫn tính là khách tự thao tác; nhân viên chọn dòng khớp thay khách thì là làm có trợ giúp. Tỷ lệ trùng không xác nhận từng ghi chép đúng sự thật.",
      ),
    ],
    check: [
      t(
        "After discussing every disagreement, two reviewers agree on all old labels. What is needed to test consistency under the revised codebook?",
        "Sau khi bàn hết các chỗ lệch, hai người thống nhất mọi nhãn cũ. Cần làm gì để kiểm tính nhất quán theo quy ước mới?",
      ),
      t(
        "Have them independently label a fresh shared sample.",
        "Cho họ phân loại độc lập trên cùng một mẫu mới.",
      ),
      t(
        "Report that uncertainty has been eliminated because they now agree.",
        "Kết luận không còn bất định vì hai người đã nhất trí.",
      ),
      t(
        "Use one reviewer's labels twice and compare the copies.",
        "Dùng nhãn một người hai lần rồi so hai bản.",
      ),
    ],
    explanation: t(
      "Consensus fixes a specific discrepancy; an independent repeat checks that the revised rules can be applied consistently.",
      "Thống nhất giúp xử lý chỗ lệch cụ thể; làm độc lập lần nữa mới kiểm được quy ước đã sửa dùng nhất quán hay chưa.",
    ),
    minutes: 23,
  }),
  fintechLesson({
    key: "seek-disconfirming-evidence-before-growing-the-interview-sample",
    title: t(
      "Interview people who could disprove the hypothesis",
      "Phỏng vấn cả người có thể bác bỏ giả thuyết",
    ),
    concept: t(
      "Confirmation bias is the tendency to seek or interpret evidence in favor of a preferred explanation. A negative case is an eligible observation that does not fit a proposed pattern. It is not a bad respondent. Looking for negative cases gives the team a chance to narrow a claim before it commits to a product.",
      "Thiên lệch xác nhận là xu hướng tìm hoặc đọc bằng chứng theo cách có lợi cho điều mình muốn tin. Ca trái với giả thuyết là quan sát đủ điều kiện nhưng không đi theo mẫu ta dự đoán. Đó không phải người trả lời ‘không tốt’. Tìm các ca này giúp nhóm thu hẹp nhận định trước khi quyết làm sản phẩm.",
    ),
    method: t(
      "State in advance what finding would cause you to narrow or change the claim. Recruit eligible users who stopped, declined or solved the issue another way. Ask for the same dated task and evidence as with enthusiasts. Record findings separately for different workflows; do not average contradictory cases into a broad claim.",
      "Nêu trước kết quả nào sẽ khiến nhóm thu hẹp hoặc đổi giả thuyết. Tuyển người đủ điều kiện từng bỏ, từ chối hoặc xử lý theo cách khác. Hỏi về cùng công việc có ngày và cùng loại chứng từ như với người thích sản phẩm. Ghi riêng kết quả của những cách làm khác nhau; không gộp ca trái nhau thành nhận định chung.",
    ),
    worked: t(
      "The team claims every stall using two payment providers struggles to close the daily ledger. Six stalls recruited at a demo report difficulty. Three eligible stalls recruited through another route show a dated daily close with a common reference; they finish on time without difficult manual work. The broad claim fails. A narrower next hypothesis is that mismatches arise when providers do not share a reference, which can be tested across both routes.",
      "Nhóm cho rằng quầy dùng hai bên thanh toán đều khó chốt sổ ngày. Sáu quầy tuyển ở buổi trình diễn nói có khó khăn. Ba quầy đủ điều kiện tuyển qua nguồn khác cho xem sổ chốt có ngày dùng chung mã tham chiếu; họ xong đúng giờ, không phải đối chiếu tay phức tạp. Nhận định bao quát không đứng vững. Có thể thử giả thuyết hẹp hơn: dễ bị lệch khi hai bên không dùng chung mã, rồi kiểm qua cả hai nguồn tuyển.",
    ),
    variation: t(
      "A declining participant may still have the problem but not the authority or time to test. Record why they declined when known; a refusal is not proof the problem does not exist.",
      "Người từ chối vẫn có thể gặp vấn đề nhưng không có quyền hoặc thời gian thử. Nếu biết lý do, hãy ghi lại. Từ chối chưa chứng minh vấn đề không tồn tại.",
    ),
    practice: [
      t(
        "The team says every branch needs a new matcher because five voluntary interviewees dislike month-end close. Two similar branches chose not to trial it. Design two neutral questions for those branches and one observation that would narrow the claim.",
        "Nhóm nói mọi chi nhánh cần bộ đối soát mới vì năm người tự nguyện phỏng vấn không thích việc chốt tháng. Hai chi nhánh tương tự không tham gia thử. Soạn hai câu hỏi trung tính cho họ và nêu một quan sát đủ để thu hẹp nhận định.",
      ),
      t(
        "Ask: 'Walk me through your last month-end close' and 'What made you decide not to test this workflow?' If an allowed dated record shows one branch completing correctly under its time limit with the existing tool, that is evidence against the universal need. Check other branches with the same process before choosing a narrower segment.",
        "Hỏi ‘Anh/chị có thể kể từng bước của lần chốt tháng gần nhất không?’ và ‘Vì sao chi nhánh không thử cách làm này?’. Nếu hồ sơ có ngày được phép xem cho thấy một chi nhánh chốt đúng, kịp giờ bằng công cụ cũ, đó là bằng chứng chống lại chữ ‘mọi’. Kiểm các chi nhánh cùng quy trình trước khi chọn nhóm hẹp hơn.",
      ),
    ],
    check: [
      t(
        "An eligible shop completes the task well with its current method. How should the interview log treat it?",
        "Một quầy đủ điều kiện làm tốt bằng cách hiện tại. Sổ phỏng vấn nên ghi thế nào?",
      ),
      t(
        "Keep it as a counterexample and investigate why its workflow differs.",
        "Giữ làm ca trái giả thuyết và kiểm vì sao cách làm khác.",
      ),
      t(
        "Delete it because successful users are inconvenient for the pitch.",
        "Xóa vì người làm tốt gây bất tiện khi gọi vốn.",
      ),
      t(
        "Treat it as a subscription commitment to the new product.",
        "Tính là đã cam kết mua thuê bao sản phẩm mới.",
      ),
    ],
    explanation: t(
      "An eligible counterexample tests the boundaries of a claim. It helps refine the next test without overstating the data.",
      "Ca trái giả thuyết trong đúng nhóm giúp kiểm nhận định đúng tới đâu và thiết kế lần thử tiếp theo sát dữ liệu hơn.",
    ),
    minutes: 23,
  }),
];
