import { crowdLesson, crowdPractice, t } from "./model";

export const reviewPolicyCostsFile = crowdPractice + "/review-policy-costs.csv";

export const readingOutcomesBudgetWorkshop = crowdLesson({
  key: "test-a-contact-budget-on-a-later-credit-cohort",
  title: t(
    "Choose on validation, then check the contact budget on a later cohort",
    "Chọn quy tắc trên nhóm đánh giá, rồi kiểm tra ngân sách ở nhóm về sau",
  ),
  concept: t(
    "A projected benefit may look good when selecting a policy and disappear on a later evaluation. Keep the candidate policies, assumptions and selection rule fixed. A negative result under the selected rule is evidence to investigate, not a reason to choose again from the same test.",
    "Lợi ích tính theo kịch bản có thể tốt ở nhóm chọn quy tắc rồi biến mất khi kiểm tra nhóm về sau. Giữ cố định các phương án, giả định và cách chọn. Kết quả âm trên nhóm kiểm tra là điều cần tìm hiểu, không phải lý do chọn lại dựa trên chính nhóm đó.",
  ),
  method: t(
    "Open the [review policy costs CSV](" +
      reviewPolicyCostsFile +
      "). Rows compare the same eligible loans within each cohort, so never sum both policy rows as different loans. All outcomes are known at a common due-date horizon; no contact was delivered as part of these data. Assume 110 thousand VND benefit for each properly targeted contact, zero for all other contacts, and the listed cost on every flag. Each eligible flagged loan consumes one slot. Before examining test results, choose the highest validation scenario value among feasible policies and a no-contact option worth zero. Keep the benefit assumption fixed for the primary test.",
    "Mở [CSV chi phí các quy tắc liên hệ](" +
      reviewPolicyCostsFile +
      "). Trong cùng một nhóm, các dòng so trên đúng một tập khoản đủ điều kiện, không cộng thành hai tập khoản vay khác nhau. Kết quả đã xác minh ở cùng hạn; chưa có liên hệ nào thực sự được thực hiện trong dữ liệu. Giả định mỗi lượt liên hệ đúng người mang lại 110 nghìn đồng, các lượt khác không có lợi ích, và mọi lượt báo đều tốn chi phí ghi trong tệp. Mỗi khoản được báo chiếm một suất. Trước khi xem kết quả nhóm kiểm tra, chọn giá trị kịch bản cao nhất trên nhóm chọn quy tắc trong các phương án vừa năng lực và phương án không liên hệ có giá trị 0. Giữ nguyên giả định lợi ích cho lần kiểm tra chính.",
  ),
  worked: t(
    "Columns A–H are cohort, policy, eligible loans, verified late, flagged, flagged and late, cost per contact, and contact capacity. In I2 enter =F2/E2 for precision; J2 =F2/D2 for recall; K2 =E2*G2 for total cost; L2 =110*F2-K2 for net scenario value, in thousand VND. Both policies fit capacity. On validation, baseline has 13/24 precision, 13/24 recall, cost 960 and net 470. New_score has 18/36 precision, 18/24 recall, cost 1,440 and net 540. Choose new_score, not simply the higher precision. On test, it gives 15/36 precision, 15/24 recall and net 210. Baseline's test net is 360, a comparison to report, not a rule to substitute retrospectively.",
    "Cột A–H là nhóm, quy tắc, số khoản đủ điều kiện, số xác minh trả trễ, số báo, số báo đúng khoản trễ, chi phí mỗi lượt và số suất. Ở I2 nhập =F2/E2 để tính tỷ lệ đúng trong số báo; J2 =F2/D2 để tính tỷ lệ phát hiện; K2 =E2*G2 là tổng chi; L2 =110*F2-K2 là giá trị ròng theo kịch bản, đơn vị nghìn đồng. Cả hai vừa năng lực. Trên nhóm chọn, baseline có hai tỷ lệ đều 13/24, chi 960 và còn 470. New_score có tỷ lệ đúng 18/36, phát hiện 18/24, chi 1.440 và còn 540. Chọn new_score, không chọn chỉ theo tỷ lệ báo đúng. Trên nhóm kiểm tra, nó cho tỷ lệ đúng 15/36, phát hiện 15/24 và còn 210. Baseline còn 360 trên nhóm kiểm tra: báo để đối chiếu, không dùng để đổi quyết định đã chốt từ trước.",
  ),
  variationTitle: t(
    "Find how much benefit would be needed on the test cohort",
    "Tính lợi ích cần có trên nhóm kiểm tra để bù phần chi thêm",
  ),
  variation: t(
    "New_score adds three correctly targeted contacts on test relative to baseline, but costs 480 thousand more. In this comparison it only exceeds baseline if benefit per correct contact is above 160 thousand. A new benefit assumption is a sensitivity case, not an estimate learned from the data.",
    "Trên nhóm kiểm tra, new_score liên hệ đúng thêm ba người so với baseline nhưng tốn thêm 480 nghìn. Trong phép so này, nó chỉ hơn baseline nếu lợi ích mỗi lần đúng trên 160 nghìn. Đổi giả định lợi ích là thử độ nhạy, không phải ước lượng từ dữ liệu.",
  ),
  practice: [
    t(
      "On a copy use 150 thousand as the benefit and keep all else unchanged. Report both test net values. Separately reduce contact capacity to 30: can you compute the new_score value under a 30-person cap using only the aggregated CSV?",
      "Trên bản sao dùng lợi ích 150 nghìn, giữ nguyên các dữ kiện khác. Báo hai giá trị ròng trên nhóm kiểm tra. Xét riêng khi chỉ liên hệ được 30 người: với CSV tổng hợp, có tính được giá trị new_score sau khi giới hạn 30 không?",
    ),
    t(
      "Baseline yields 840 thousand and new_score yields 810 thousand. The net ranking is the same as at 110. With 30 slots new_score as written is infeasible, and this table cannot tell how many late outcomes were among its first 30. You need the ordered case roster.",
      "Baseline còn 840 nghìn, new_score còn 810 nghìn. Thứ tự ròng vẫn như khi dùng 110. Nếu chỉ có 30 suất, new_score như đã định không khả thi; bảng tổng hợp không cho biết số khoản trễ trong 30 hồ sơ đầu. Cần danh sách hồ sơ có thứ tự.",
    ),
  ],
  check: [
    t(
      "How should you describe new_score's 210 thousand test result at the fixed assumption?",
      "Nên mô tả 210 nghìn của new_score trên nhóm kiểm tra theo giả định đã chốt thế nào?",
    ),
    t(
      "A scenario value under an assumed benefit, not evidence of realized savings.",
      "Giá trị theo kịch bản giả định lợi ích, chưa phải tiền thực tế tiết kiệm.",
    ),
    t(
      "Confirmed profit from contacts made during the test.",
      "Lợi nhuận xác nhận từ các lượt đã liên hệ trong kiểm tra.",
    ),
    t(
      "Evidence that all flagged borrowers were late.",
      "Bằng chứng mọi người được báo đều trả trễ.",
    ),
  ],
  minutes: 48,
  workshop: true,
});
