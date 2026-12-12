import { t } from "./model";
import type { PracticeRevision } from "./practice-revision";

export const outcomesClarity: readonly PracticeRevision[] = [
  {
    key: "compare-cash-per-assigned-campaign-with-cash-per-success",
    before: t(
      "Another pilot has 40 successes from 50 assigned and collects 600. Its comparison has 30 successes from 50 assigned and collects 540. Which group has the higher success-only average? Which has higher cash per assigned campaign?",
      "Một đợt thử khác có 40 chiến dịch đạt trong 50 và thu 600. Nhóm đối chiếu có 30 đạt trong 50 và thu 540. Nhóm nào có bình quân cao hơn nếu chỉ tính chiến dịch đạt? Nhóm nào cao hơn nếu tính mọi chiến dịch được phân?",
    ),
    after: t(
      "The pilot and comparison groups each have 50 campaigns. In the pilot, 40 reach the funding target and collect 600 million VND in total. In the comparison group, 30 reach the target and collect 540 million VND. Campaigns that miss the target collect nothing in this example. For each group calculate cash per funded campaign and cash per campaign assigned, including the campaigns that collect nothing. Which group leads on each measure?",
      "Nhóm thí điểm và nhóm đối chiếu đều có 50 chiến dịch. Nhóm thí điểm có 40 chiến dịch đạt mục tiêu và thu tổng cộng 600 triệu đồng. Nhóm đối chiếu có 30 chiến dịch đạt và thu 540 triệu đồng. Trong bài này, chiến dịch không đạt thì không thu tiền. Với mỗi nhóm, tính tiền thu bình quân trên chiến dịch đạt mục tiêu, rồi tính lại trên toàn bộ chiến dịch được phân vào nhóm, kể cả chiến dịch không thu được đồng nào. Nhóm nào cao hơn theo từng cách tính?",
    ),
  },
  {
    key: "align-delivery-cohorts-by-time-at-risk",
    before: t(
      "Another group has 28 funded, 21 already through day 60, and 16 deliveries by day 60 among those 21. State the observed rate, coverage, and what to do with the other seven.",
      "Một nhóm khác có 28 chiến dịch huy động đủ, 21 đã tới ngày 60 và 16 trong 21 giao trong 60 ngày. Nêu tỷ lệ quan sát, độ bao phủ và cách xử lý bảy chiến dịch kia.",
    ),
    after: t(
      "A group contains 28 funded campaigns. At the reporting cutoff, 21 have been followed for at least 60 days since funding; 16 of those 21 delivered within 60 days. Calculate the 60-day delivery rate among campaigns followed for the full window. Then calculate what share of all 28 campaigns has been followed long enough to enter that rate. How should the report show the remaining seven?",
      "Có 28 chiến dịch đã huy động đủ vốn. Tại lúc chốt báo cáo, 21 chiến dịch đã được theo dõi ít nhất 60 ngày kể từ khi huy động đủ; trong 21 chiến dịch đó có 16 giao trong vòng 60 ngày. Tính tỷ lệ giao trong 60 ngày trên số chiến dịch được theo dõi đủ kỳ. Sau đó tính tỷ lệ đã được theo dõi đủ kỳ trên cả 28 chiến dịch. Báo cáo nên ghi thế nào về bảy chiến dịch còn lại?",
    ),
  },
  {
    key: "interpret-a-campaign-slope-with-and-without-a-baseline",
    before: t(
      "Within two pre-existing size groups, assisted/unassisted outcomes are 12/10 and 32/30 million. Assistance groups are 75% and 25% large, respectively. Find the raw gap and each within-group gap.",
      "Trong hai nhóm quy mô có sẵn, kết quả có/không hỗ trợ lần lượt là 12/10 và 32/30 triệu. Nhóm được hỗ trợ có 75% dự án lớn; nhóm không hỗ trợ có 25%. Tính chênh lệch thô và chênh lệch trong từng nhóm.",
    ),
    after: t(
      "Classify projects as small or large before they receive any assistance. Among small projects, the mean collected is 12 million VND with assistance and 10 million without. Among large projects, the means are 32 million with assistance and 30 million without. Large projects make up 75% of the assisted group but only 25% of the unassisted group. Calculate the overall mean for each assistance group and their difference. Then compare assisted and unassisted means separately within each size group.",
      "Phân loại dự án nhỏ hay lớn trước khi có hỗ trợ. Trong nhóm dự án nhỏ, số thu bình quân là 12 triệu đồng nếu có hỗ trợ và 10 triệu nếu không. Với dự án lớn, hai số tương ứng là 32 triệu và 30 triệu. Dự án lớn chiếm 75% nhóm có hỗ trợ nhưng chỉ chiếm 25% nhóm không hỗ trợ. Tính số thu bình quân chung của hai nhóm có và không hỗ trợ, rồi lấy chênh lệch. Sau đó so lại hai mức bình quân riêng trong nhóm dự án nhỏ và trong nhóm dự án lớn.",
    ),
    answer: {
      before: t(
        "The group means are 27 and 15, so the raw gap is 12. Each within-group gap is 2. Neither comparison alone proves the effect of assistance.",
        "Trung bình hai nhóm là 27 và 15 nên chênh thô là 12 triệu. Trong từng nhóm quy mô, chênh lệch là 2 triệu. Chỉ hai phép so đó vẫn chưa chứng minh tác động của hỗ trợ.",
      ),
      after: t(
        "In millions of VND, the assisted mean is 0.25 × 12 + 0.75 × 32 = 27. The unassisted mean is 0.75 × 10 + 0.25 × 30 = 15. The overall gap is 12. Within small projects it is 12 − 10 = 2; within large projects it is 32 − 30 = 2. The assisted group contains more large projects, which collect more in both groups. This explains the difference between the summaries; neither comparison alone identifies a causal effect.",
        "Đơn vị: triệu đồng. Số thu bình quân của nhóm có hỗ trợ là 0,25 × 12 + 0,75 × 32 = 27. Nhóm không hỗ trợ có bình quân 0,75 × 10 + 0,25 × 30 = 15. Chênh lệch chung là 12 triệu. Nếu chỉ xét dự án nhỏ thì chênh 12 − 10 = 2 triệu; nếu chỉ xét dự án lớn thì chênh 32 − 30 = 2 triệu. Nhóm có hỗ trợ có nhiều dự án lớn hơn, mà dự án lớn thu nhiều hơn ở cả hai nhóm. Điều đó giải thích vì sao hai cách tính cho kết quả khác nhau, chưa chứng minh hỗ trợ làm tăng số tiền thu.",
      ),
    },
  },
  {
    key: "compare-the-typical-district-with-the-typical-platform-campaign",
    before: t(
      "Two new districts deliver on time for 9 of 10 and 30 of 50 campaigns. Calculate both rates. Which rate applies to the 60 actual campaigns?",
      "Hai khu mới giao đúng hạn cho 9 trên 10 và 30 trên 50 chiến dịch. Tính hai tỷ lệ. Tỷ lệ nào mô tả đúng 60 chiến dịch thực tế?",
    ),
    after: t(
      "District A has 9 on-time deliveries among 10 campaigns. District B has 30 among 50. First calculate the two district rates and average them with equal weight. Then pool the counts and calculate one rate across all 60 campaigns. Which result answers, 'What share of the 60 campaigns delivered on time?'",
      "Địa bàn A có 9 trên 10 chiến dịch giao đúng hạn. Địa bàn B có 30 trên 50. Trước hết tính tỷ lệ của từng địa bàn rồi lấy trung bình, mỗi nơi có trọng số như nhau. Sau đó cộng số chiến dịch đúng hạn và tổng số chiến dịch để tính tỷ lệ chung trên 60 chiến dịch. Kết quả nào trả lời câu hỏi: 'Trong 60 chiến dịch, bao nhiêu phần trăm giao đúng hạn?'",
    ),
  },
  {
    key: "transport-a-review-rule-when-the-late-payment-rate-changes",
    before: t(
      "For a cohort of 200 with 60 late loans, use the same rates. Count correct flags, false flags and the precision. Can a team with 55 contacts use all those flags?",
      "Nhóm 200 khoản có 60 khoản trễ, dùng hai tỷ lệ cũ. Tính số báo đúng, báo nhầm và tỷ lệ đúng trong số báo. Nhóm chỉ liên hệ được 55 người có xử lý hết không?",
    ),
    after: t(
      "Among 200 loans, 60 are paid late and 140 are paid on time. Suppose the rule flags 75% of the late loans and wrongly flags 10% of the on-time loans. Calculate the number of correct and false flags, then the percentage of all flags that are correct. If the team can follow up on at most 55 flagged loans, can it follow up on every flag?",
      "Trong 200 khoản vay có 60 khoản trả trễ và 140 khoản đúng hạn. Giả sử quy tắc phát hiện 75% số khoản trả trễ, đồng thời báo nhầm 10% số khoản đúng hạn. Tính số cảnh báo đúng và số cảnh báo nhầm, rồi tính tỷ lệ đúng trên toàn bộ cảnh báo. Nếu nhóm chỉ xử lý được tối đa 55 khoản bị cảnh báo, họ có thể xử lý hết không?",
    ),
  },
  {
    key: "assess-a-rollout-when-outcomes-are-not-fully-verified",
    before: t(
      "Use the original CSV. Pool counts before computing each arm's overall bounds. Find the overall and first-time contrast bounds and assess both preset thresholds. Use F to compare the earlier rates within each organizer category. In your recommendation state what checking that earlier record does and does not tell you.",
      "Dùng CSV gốc. Cộng số đếm trước rồi mới tính cận cho từng nhóm. Tính khoảng chênh lệch toàn bộ và riêng nhóm lần đầu, rồi đối chiếu với hai ngưỡng đặt trước. Dùng F so tỷ lệ ở kỳ trước trong từng loại đơn vị tổ chức. Trong đề xuất, nêu rõ kiểm tra kỳ trước cho biết và không cho biết điều gì.",
    ),
    after: t(
      "Use the original CSV, before resolving any unknown outcomes. First pool counts within each arm: sum campaigns, verified on-time deliveries and unknown outcomes separately for the pilot and comparison. Calculate the smallest and largest possible pilot-minus-comparison rate difference, overall and for first-time organizers only. Compare the lower bounds with the preset floors: +4 percentage points overall and zero for first-time organizers. Then divide column F by C in each row to compare earlier rates within each organizer category. Recommend whether to expand, and explain why the earlier rates cannot by themselves prove a causal effect.",
      "Dùng tệp CSV gốc, trước khi xác minh thêm các kết quả chưa rõ. Trong từng nhóm thí điểm và đối chiếu, cộng riêng số chiến dịch, số đã xác nhận giao đúng hạn và số chưa rõ. Tính chênh lệch nhỏ nhất và lớn nhất có thể của tỷ lệ thí điểm trừ tỷ lệ đối chiếu, cả tính chung và tính riêng cho đơn vị tổ chức lần đầu. So cận dưới với hai mức đặt trước: ít nhất 4 điểm phần trăm khi tính chung và ít nhất 0 điểm ở nhóm lần đầu. Sau đó lấy cột F chia cột C ở từng dòng để so tỷ lệ kỳ trước trong từng loại đơn vị tổ chức. Đề xuất có nên mở rộng không và giải thích vì sao tỷ lệ kỳ trước chưa đủ để kết luận nhân quả.",
    ),
  },
];
