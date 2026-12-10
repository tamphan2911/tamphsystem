import { crowdLesson, t } from "./model";

export const readingOutcomesMissing = crowdLesson({
  key: "bound-repayment-when-outcome-records-are-missing",
  title: t(
    "How much can missing repayment records change the conclusion?",
    "Thiếu hồ sơ trả nợ có thể làm kết luận thay đổi đến đâu?",
  ),
  concept: t(
    "An unknown repayment outcome is not the same as default, and removing it from the analysis can make a cohort look better or worse than it really was. If a due loan can only be on time or not on time, bound the full-cohort rate by counting all missing outcomes first as not on time, then as on time. These are limits consistent with the data, not confidence intervals.",
    "Chưa biết kết quả trả nợ không có nghĩa là vỡ nợ. Bỏ các khoản chưa rõ khỏi phép tính cũng có thể khiến kết quả tốt hoặc xấu hơn thực tế. Với khoản đã đến hạn, nếu chỉ xét trả đúng hạn hay không, hãy tính hai giới hạn: lần đầu coi mọi khoản thiếu kết quả là không đúng hạn, lần sau coi tất cả là đúng hạn. Đây là khoảng các giá trị còn có thể xảy ra theo dữ liệu, không phải khoảng tin cậy.",
  ),
  method: t(
    "Foundry evaluates the final installment for loans due by June 30. A loan counts as on time only if the full installment settled by its original due date. Compare 20 due loans issued through local referrals with 20 due loans from open applications. For each, record whether the transfer timing is verified. Some older provider records are unavailable. Loans whose installments are not due yet are not in either denominator.",
    "Foundry kiểm tra kỳ trả cuối của các khoản vay đến hạn chậm nhất ngày 30/6. Một khoản được tính đúng hạn khi toàn bộ tiền kỳ đó đã thanh toán xong vào ngày đến hạn ban đầu hoặc sớm hơn. So 20 khoản đến hạn từ nguồn giới thiệu tại địa phương với 20 khoản đến hạn từ hồ sơ đăng ký mở. Với từng khoản, ghi có xác minh được thời điểm thanh toán không. Một số chứng từ cũ của bên thanh toán không lấy được. Khoản chưa đến hạn không nằm trong mẫu số của hai nhóm.",
  ),
  worked: t(
    "| Channel | Due | Verified on time | Verified not on time | Unknown |\n| --- | ---: | ---: | ---: | ---: |\n| Referrals | 20 | 12 | 3 | 5 |\n| Open applications | 20 | 14 | 5 | 1 |\n\nObserved-only rates are 12 / 15 = 80% for referrals and 14 / 19 ≈ 73.7% for open applications. Coverage is 15 / 20 = 75% and 19 / 20 = 95%, respectively. For all due loans, the referral rate lies between 12 / 20 and (12 + 5) / 20, or 60% to 85%. The open channel lies between 14 / 20 and (14 + 1) / 20, or 70% to 75%. Either can lead under outcomes consistent with the data: referrals could be at 60% while open is at 70%, or referrals could be at 85% while open is at 70%. An observed-only edge does not establish which cohort performed better overall.",
    "| Nguồn hồ sơ | Đến hạn | Xác minh đúng hạn | Xác minh không đúng hạn | Chưa rõ |\n| --- | ---: | ---: | ---: | ---: |\n| Giới thiệu | 20 | 12 | 3 | 5 |\n| Đăng ký mở | 20 | 14 | 5 | 1 |\n\nNếu chỉ xét khoản có kết quả xác minh, tỷ lệ của nhóm giới thiệu là 12 / 15 = 80%, còn nhóm đăng ký mở là 14 / 19 ≈ 73,7%. Tỷ lệ hồ sơ có kết quả tương ứng là 15 / 20 = 75% và 19 / 20 = 95%. Trên toàn bộ khoản đến hạn, tỷ lệ của nhóm giới thiệu nằm từ 12 / 20 đến (12 + 5) / 20, tức 60% đến 85%. Nhóm đăng ký mở nằm từ 14 / 20 đến (14 + 1) / 20, tức 70% đến 75%. Dữ liệu hiện có cho phép cả hai khả năng: nhóm giới thiệu có thể đạt 60% trong khi nhóm đăng ký mở đạt 70%, hoặc nhóm giới thiệu có thể đạt 85% trong khi nhóm kia đạt 70%. Tỷ lệ cao hơn trên hồ sơ có kết quả chưa cho biết nhóm nào trả đúng hạn nhiều hơn tính trên toàn bộ khoản đến hạn.",
  ),
  variationTitle: t(
    "Recover records before expanding the comparison",
    "Tìm lại chứng từ trước khi mở rộng so sánh",
  ),
  variation: t(
    "An export recovers three unknown referral loans: two on time and one late. There are now 14 verified on time and two unknown, so the bounds narrow to 70%–80%. They still overlap the open-channel bounds. Even complete records would not show the causal effect of being referred: borrowers, loan products, or amounts could differ between channels.",
    "Từ một bản sao kê, tìm lại ba khoản chưa rõ của nhóm giới thiệu: hai khoản đúng hạn và một khoản trễ. Nay có 14 khoản xác minh đúng hạn và hai khoản chưa rõ, nên khoảng thu hẹp còn 70%–80%. Khoảng này vẫn giao với khoảng của nhóm đăng ký mở. Ngay cả khi đã có đủ chứng từ, cũng chưa thể nói việc được giới thiệu làm thay đổi khả năng trả đúng hạn: người vay, sản phẩm hoặc số tiền vay có thể khác giữa hai nhóm.",
  ),
  practice: [
    t(
      "A separate partner reports 30 loans due, with 18 verified on time, 6 not on time, and 6 unknown. Compute its outcome coverage, observed-only rate and bounds. Would a competing channel at an exactly verified 75% necessarily lead?",
      "Một đối tác khác báo 30 khoản đến hạn: 18 khoản xác minh đúng hạn, 6 khoản không đúng hạn và 6 khoản chưa rõ. Tính tỷ lệ có kết quả, tỷ lệ đúng hạn trên hồ sơ đã rõ và hai giới hạn trên cả nhóm. Nếu một nguồn khác có tỷ lệ xác minh đầy đủ là 75%, nguồn đó chắc chắn cao hơn không?",
    ),
    t(
      "Coverage is 24 / 30 = 80%; observed-only on time is 18 / 24 = 75%. The full-cohort rate is between 18 / 30 = 60% and 24 / 30 = 80%. An exactly verified 75% is inside the bounds and could be higher, lower or tied.",
      "Hồ sơ có kết quả chiếm 24 / 30 = 80%; trong số đó có 18 / 24 = 75% trả đúng hạn. Tỷ lệ trên cả nhóm nằm từ 18 / 30 = 60% đến 24 / 30 = 80%. Mức đã xác minh 75% của nguồn kia nằm trong khoảng: có thể cao hơn, thấp hơn hoặc bằng.",
    ),
  ],
  check: [
    t(
      "Why report outcome coverage by channel?",
      "Vì sao cần báo riêng tỷ lệ hồ sơ có kết quả theo từng nguồn?",
    ),
    t(
      "The share of records with a known outcome can differ, affecting the interpretation of observed-only rates.",
      "Tỷ lệ hồ sơ đã biết kết quả có thể khác nhau, làm thay đổi cách hiểu tỷ lệ tính trên hồ sơ đã rõ.",
    ),
    t(
      "It automatically makes the comparison causal.",
      "Làm vậy tự động cho phép kết luận nhân quả.",
    ),
    t(
      "It turns every unknown result into a verified default.",
      "Làm vậy biến mọi khoản chưa rõ thành khoản đã xác minh vỡ nợ.",
    ),
  ],
  minutes: 36,
});
