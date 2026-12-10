import { t } from "./model";
import { reference, transfer } from "./transfer";

export const evidenceTransfer = [
  transfer({
    key: "interpret-a-campaign-slope-with-and-without-a-baseline",
    title: t(
      "Separate a fitted association from a policy effect",
      "Tách mối liên hệ ước lượng khỏi tác động của chính sách",
    ),
    minutes: 27,
    concept: t(
      "A regression slope measures how the predicted outcome changes with an input, holding specified other inputs fixed in the model. The slope can support a prediction without identifying a cause. An omitted variable matters when it moves with the input and affects the outcome. Adding a pre-decision baseline can improve a comparison but cannot guarantee that all confounding is gone.",
      "Hệ số hồi quy đo mức dự báo kết quả thay đổi theo một biến, khi giữ cố định các biến khác có trong mô hình. Hệ số có thể hữu ích để dự báo mà chưa chỉ ra nguyên nhân. Một yếu tố bị bỏ sót đáng lo khi vừa liên quan đến biến đang xét vừa ảnh hưởng kết quả. Thêm mức ban đầu trước khi can thiệp có thể giúp so công bằng hơn, nhưng không bảo đảm đã loại hết yếu tố gây nhiễu.",
    ),
    method: t(
      "Compare raw group means, then compare outcomes at the same measured baseline. Label the units and distinguish an explanatory fit from causal evidence. For prediction, evaluate on held-out campaigns; for policy, look for comparable assignment or a credible counterfactual.",
      "So trung bình thô trước, rồi so kết quả ở cùng mức ban đầu. Ghi rõ đơn vị và tách mô hình mô tả khỏi bằng chứng nhân quả. Muốn dự báo, kiểm tra trên các chiến dịch chưa dùng để ước lượng; muốn đánh giá chính sách, tìm cách phân nhóm so sánh được hoặc căn cứ hợp lý cho điều sẽ xảy ra nếu không áp dụng.",
    ),
    assignedReading: reference(
      "https://www.itl.nist.gov/div898/handbook/eda/section3/eda33q.htm",
      "NIST, Scatter Plot, §1.3.3.26",
      t(
        "Read the association discussion and identify why a plot alone cannot establish a cause.",
        "Đọc phần về mối liên hệ giữa hai biến và nêu vì sao chỉ biểu đồ chưa chứng minh được nguyên nhân.",
      ),
    ),
    worked: t(
      "Funding is measured in million VND per campaign. At low initial reach, campaigns with/without calls average 18/16; at high reach they average 46/44. A call group with 80% high reach averages 40.4; a no-call group with 20% high reach averages 21.6. The raw 18.8 gap falls to 2 within each measured reach group. Even that 2 may reflect other differences.",
      "Đo số tiền huy động bằng triệu đồng trên mỗi chiến dịch. Ở nhóm tiếp cận ban đầu thấp, có/không gọi điện thu bình quân 18/16; ở nhóm cao là 46/44. Nếu nhóm gọi có 80% chiến dịch tiếp cận cao thì bình quân là 40,4; nhóm không gọi chỉ có 20% nên bình quân 21,6. Chênh lệch thô 18,8 còn 2 khi so trong từng mức tiếp cận. Số 2 vẫn có thể do những khác biệt khác.",
    ),
    variationTitle: t(
      "Avoid controlling for an outcome of the policy",
      "Không dùng kết quả do chính sách tạo ra làm mức ban đầu",
    ),
    variation: t(
      "If reach is measured only after calling, some of it may be a consequence of the call. Adjusting for it changes what is being measured and may mask a channel of the policy. Use a reach snapshot taken before assignment for the comparison described here.",
      "Nếu chỉ đo độ tiếp cận sau khi gọi, một phần có thể do chính cuộc gọi làm tăng. Giữ cố định số đó có thể che mất một kênh tác động và làm đổi câu hỏi đang trả lời. Phép so trong bài dùng số đo chụp trước khi phân nhóm.",
    ),
    practice: [
      t(
        "Within two pre-existing size groups, assisted/unassisted outcomes are 12/10 and 32/30 million. Assistance groups are 75% and 25% large, respectively. Find the raw gap and each within-group gap.",
        "Trong hai nhóm quy mô có sẵn, kết quả có/không hỗ trợ lần lượt là 12/10 và 32/30 triệu. Nhóm được hỗ trợ có 75% dự án lớn; nhóm không hỗ trợ có 25%. Tính chênh lệch thô và chênh lệch trong từng nhóm.",
      ),
      t(
        "The group means are 27 and 15, so the raw gap is 12. Each within-group gap is 2. Neither comparison alone proves the effect of assistance.",
        "Trung bình hai nhóm là 27 và 15 nên chênh thô là 12 triệu. Trong từng nhóm quy mô, chênh lệch là 2 triệu. Chỉ hai phép so đó vẫn chưa chứng minh tác động của hỗ trợ.",
      ),
    ],
    check: [
      t(
        "A raw funding gap of 14 million falls to 1 million after comparison at a common pre-launch audience size. What is supported?",
        "Chênh lệch huy động thô 14 triệu giảm còn 1 triệu khi so chiến dịch có cùng quy mô người xem trước khi mở. Có thể kết luận gì?",
      ),
      t(
        "The measured audience mix matters; the remaining gap does not establish a causal effect.",
        "Thành phần theo quy mô người xem có ảnh hưởng đến phép so; chênh lệch còn lại chưa chứng minh nhân quả.",
      ),
      t(
        "The policy certainly adds 14 million per campaign.",
        "Chính sách chắc chắn làm tăng 14 triệu mỗi chiến dịch.",
      ),
      t(
        "Adjusting for one variable rules out all other differences.",
        "Đã điều chỉnh một biến thì loại được mọi khác biệt khác.",
      ),
    ],
  }),
  transfer({
    key: "compare-weighted-network-degree-with-unique-reach",
    title: t(
      "Separate unique reach from repeat and weighted connections",
      "Tách số người kết nối khỏi số lượt và giá trị giao dịch",
    ),
    minutes: 24,
    concept: t(
      "In a bipartite network, links join different kinds of nodes, such as people and projects. Unweighted degree counts distinct neighbors; weighted degree adds the strength of each edge. Weight can mean transaction count or amount, so the units must be declared. A large total from a few people is not broad reach.",
      "Trong mạng hai phía, liên kết nối hai loại nút khác nhau, chẳng hạn người góp và dự án. Bậc không trọng số đếm bao nhiêu nút khác nhau nối với một nút; bậc có trọng số cộng độ lớn của từng liên kết. Trọng số có thể là số giao dịch hoặc số tiền, nên phải ghi rõ đơn vị. Tổng cao nhờ vài người không đồng nghĩa tiếp cận rộng.",
    ),
    method: t(
      "Keep only settled events using stable reference IDs. Sum multiple distinct events belonging to the same person-project pair before calculating the weighted degree. Count unique people separately; after projection onto projects, an edge means shared people, not a direct transfer between projects.",
      "Chỉ giữ giao dịch đã hoàn tất, nhận diện theo mã giao dịch ổn định. Gộp các giao dịch khác nhau của cùng cặp người góp–dự án trước khi cộng trọng số. Đếm người riêng; nếu chiếu mạng về phía dự án, một cạnh biểu thị có người góp chung chứ không phải hai dự án chuyển tiền cho nhau.",
    ),
    worked: t(
      "Campaign A receives 4 and 6 million VND from the same person and 2 from another. A duplicate copy of the 6 has the same reference. A has two unique neighbors and weighted degree 12 million, not 18. Campaign B receives 3 million from each of four people: same weighted degree, broader reach.",
      "Chiến dịch A nhận 4 rồi 6 triệu đồng từ cùng một người, và 2 triệu từ người khác. Bản ghi sao chép của khoản 6 có cùng mã giao dịch. A kết nối hai người, tổng trọng số 12 triệu chứ không phải 18. Chiến dịch B nhận 3 triệu từ mỗi người trong bốn người: tổng bằng nhau nhưng số người góp rộng hơn.",
    ),
    variationTitle: t(
      "A shared account is not proof of a shared person",
      "Cùng dấu vết tài khoản chưa chắc là cùng một người",
    ),
    variation: t(
      "If some accounts cannot be linked to reliable identities, report observed account reach and the rule used. Do not silently merge identities or infer that users without a trackable account did not contribute.",
      "Nếu một số tài khoản không gắn được với danh tính đáng tin, hãy báo theo số tài khoản quan sát được và ghi quy tắc đếm. Không tự gộp danh tính hoặc suy ra người không có tài khoản theo dõi được không đóng góp.",
    ),
    practice: [
      t(
        "Two verified people contribute 5 and 3 million. The first later contributes another 2 million. A duplicate copy of that event is also present. Report unique degree, amount-weighted degree, and distinct event count.",
        "Hai người đã xác minh góp 5 và 3 triệu. Người đầu góp thêm 2 triệu; giao dịch 2 triệu lại có một bản sao. Báo số người kết nối, tổng tiền làm trọng số và số giao dịch khác nhau.",
      ),
      t(
        "Degree 2, weighted degree 10 million VND, three distinct events. The duplicate changes none of these.",
        "Có 2 người, trọng số 10 triệu đồng và 3 giao dịch khác nhau. Dòng sao chép không làm đổi số nào.",
      ),
    ],
    check: [
      t(
        "A project receives 10 million from one person and 4 million each from two others. What are unique degree and amount-weighted degree?",
        "Một dự án nhận 10 triệu từ một người và 4 triệu mỗi người từ hai người khác. Số người kết nối và tổng tiền làm trọng số là bao nhiêu?",
      ),
      t("3 people / 18 million.", "3 người / 18 triệu."),
      t("18 people / 3 million.", "18 người / 3 triệu."),
      t("3 people / 10 million.", "3 người / 10 triệu."),
    ],
  }),
  transfer({
    key: "test-a-policy-with-a-placebo-date-and-a-second-cohort",
    title: t(
      "Check a rollout at a date when it could not have acted",
      "Kiểm tra ở mốc mà chính sách chưa thể tác động",
    ),
    minutes: 27,
    concept: t(
      "A placebo timing check applies the same comparison to a period before the policy began. A sizeable estimated effect at an impossible date suggests the design is capturing another difference. A near-zero placebo is reassuring but does not prove the design is unbiased; it cannot rule out a new shock at rollout.",
      "Phép kiểm mốc giả dùng cùng cách so cho giai đoạn chính sách chưa bắt đầu. Nếu vẫn thấy tác động lớn ở thời điểm chính sách chưa thể ảnh hưởng, phép so có thể đang bắt nhầm khác biệt khác. Kết quả gần 0 là dấu hiệu thuận lợi, nhưng chưa chứng minh phép so không lệch và không loại được cú sốc mới đúng lúc áp dụng.",
    ),
    method: t(
      "Use outcome rates with the same eligibility definition and observation horizon in both groups. Subtract the before-to-after change in the comparison group from the change in the rollout group. Repeat on an earlier pair of dates with the same rules. Interpret both contrasts before making a claim.",
      "Dùng tỷ lệ có cùng quy tắc chọn đối tượng và cùng thời gian theo dõi cho hai nhóm. Lấy mức thay đổi trước–sau của nhóm triển khai trừ mức thay đổi của nhóm đối chứng. Lặp lại ở một cặp mốc sớm hơn với cùng quy tắc. Đọc cả hai kết quả trước khi kết luận.",
    ),
    worked: t(
      "The treated district rises from 30% to 39% after launch, and comparison from 22% to 25%: a 6-point contrast. In the last two pre-launch periods treated rose 24% to 30%, comparison 21% to 22%: a 5-point placebo contrast. The earlier divergence weakens the claim that the observed 6 points are due to the policy.",
      "Sau triển khai, tỷ lệ ở địa bàn áp dụng tăng từ 30% lên 39%, nhóm đối chứng từ 22% lên 25%: phần chênh thay đổi là 6 điểm phần trăm. Giữa hai kỳ trước triển khai, nhóm áp dụng tăng 24% lên 30%, nhóm đối chứng 21% lên 22%: phép kiểm mốc giả đã cho 5 điểm. Việc hai nhóm tách nhau từ trước làm yếu kết luận rằng 6 điểm là nhờ chính sách.",
    ),
    variationTitle: t(
      "A flat placebo does not excuse changing coverage",
      "Mốc giả gần 0 không bù được việc đổi độ bao phủ",
    ),
    variation: t(
      "If the placebo contrast is zero but the platform begins counting a new outcome source only in the rollout district, the measured outcome changed at the same time as the policy. Align sources or report the comparison as inconclusive.",
      "Nếu mốc giả cho kết quả 0 nhưng chỉ địa bàn triển khai bắt đầu lấy thêm nguồn ghi nhận kết quả, chỉ tiêu đo đã đổi cùng lúc với chính sách. Cần dùng nguồn tương đương, nếu không thì chưa thể kết luận từ phép so.",
    ),
    practice: [
      t(
        "The rollout contrast is +7 points. Before rollout, the treatment district rose 4 points and the comparison fell 1 point. Compute the placebo result and state one next check.",
        "Phép so sau triển khai cho +7 điểm. Trước triển khai, địa bàn được chọn tăng 4 điểm còn nhóm đối chứng giảm 1 điểm. Tính kết quả mốc giả và nêu một bước kiểm tra tiếp.",
      ),
      t(
        "Placebo is +5 points. Check earlier trends, cohort mix and any district-specific events; seek a better comparison before attributing +7 to the change.",
        "Mốc giả cho +5 điểm. Kiểm tra xu hướng trước đó, thành phần nhóm và sự kiện riêng ở từng địa bàn; cần phép so tốt hơn trước khi quy +7 điểm cho chính sách.",
      ),
    ],
    check: [
      t(
        "A comparison finds +6 points at rollout and +5 points at a date when no district had the policy. What should the analyst do?",
        "Phép so cho +6 điểm lúc triển khai và +5 điểm ở thời điểm chưa địa bàn nào áp dụng. Người phân tích nên làm gì?",
      ),
      t(
        "Investigate pre-existing differences before attributing the +6 points to the policy.",
        "Kiểm tra khác biệt có sẵn trước khi quy +6 điểm cho chính sách.",
      ),
      t(
        "Treat the +6 as proven because it exceeds the placebo.",
        "Coi +6 đã được chứng minh vì lớn hơn kết quả mốc giả.",
      ),
      t(
        "Subtract 5 from 6 and report an exact causal effect of one point.",
        "Lấy 6 trừ 5 rồi báo tác động nhân quả chính xác 1 điểm.",
      ),
    ],
  }),
];
