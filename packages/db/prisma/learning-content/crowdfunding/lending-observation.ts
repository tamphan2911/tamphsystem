import { crowdLesson, t } from "./model";

export const readingLendingObservation = crowdLesson({
  key: "measure-default-with-comparable-loan-age-and-weights",
  title: t(
    "A young loan cohort can look safer just because it is young",
    "Nhóm khoản vay mới có thể trông an toàn hơn chỉ vì chưa đủ thời gian",
  ),
  concept: t(
    "Comparing loan performance needs a common age and a defined outcome. A report that counts defaults to date for loans at different ages mixes opportunity to observe a default with risk. Separately report the share of loans in default and the share of initial principal in defaulted loans.",
    "So kết quả khoản vay phải dùng cùng thời gian theo dõi từ lúc cấp vốn và cùng định nghĩa kết quả. Báo số vỡ nợ đến hiện tại trên các nhóm có tuổi khác nhau sẽ lẫn thời gian có thể quan sát với rủi ro. Báo riêng tỷ lệ khoản vỡ nợ và tỷ trọng vốn gốc ban đầu thuộc các khoản đó.",
  ),
  method: t(
    "Two groups each started with 50 loans and 500 million VND total principal. Define the event as default under the fictional agreement, measured within six months of origination. Group A has been observed for six months and has 5 defaults on loans originally totaling 90 million. Group B has had only three months and has 2 defaults on loans originally totaling 70 million. All outcomes to date are recorded.",
    "Hai nhóm đều có 50 khoản lúc đầu và tổng gốc 500 triệu đồng. Sự kiện cần đo là vỡ nợ theo hợp đồng giả định trong sáu tháng từ lúc giải ngân. Nhóm A đã theo dõi sáu tháng, có 5 khoản vỡ nợ, tổng gốc ban đầu của các khoản đó là 90 triệu. Nhóm B mới theo dõi ba tháng, có 2 khoản vỡ nợ trên tổng gốc ban đầu 70 triệu. Đã ghi đủ kết quả tới mốc hiện tại.",
  ),
  worked: t(
    "A's six-month default share is 5 / 50 = 10%; the principal share exposed in its defaulted loans was 90 / 500 = 18%. B has 2 / 50 = 4% so far, and 70 / 500 = 14% of initial principal in defaulted loans so far. Do not compare 10% directly with 4% as six-month risk. Likewise, neither 18% nor 14% is known loss on principal: some money may be recovered.",
    "Tỷ lệ vỡ nợ sáu tháng của A là 5 / 50 = 10%; các khoản vỡ nợ chiếm 90 / 500 = 18% gốc ban đầu. B đến nay là 2 / 50 = 4%, và các khoản vỡ nợ chiếm 70 / 500 = 14% gốc ban đầu. Không so ngay 10% với 4% như hai tỷ lệ rủi ro sáu tháng. Tương tự, cả 18% lẫn 14% chưa phải tỷ lệ mất gốc đã biết vì có thể còn thu hồi.",
  ),
  variationTitle: t(
    "Wait for maturity or compare on a common early window",
    "Chờ đủ mốc hoặc so ở cùng mốc đầu kỳ",
  ),
  variation: t(
    "If both groups have three-month snapshots and A had just one default by then, their observed three-month rates are 2% and 4%. This reverses the ordering of the mismatched snapshot comparison. It does not establish which has more six-month defaults.",
    "Nếu cả hai có bản ghi tại mốc ba tháng và khi đó A chỉ vỡ nợ một khoản, tỷ lệ đã thấy ở ba tháng là 2% và 4%. Thứ tự đảo so với khi dùng hai mốc lệch nhau. Điều này chưa cho biết nhóm nào vỡ nợ nhiều hơn ở sáu tháng.",
  ),
  practice: [
    t(
      "B reaches six months with 4 total defaults, representing 120 million in original principal. Compare both groups' two six-month shares and explain why they disagree on ordering.",
      "B đủ sáu tháng với tổng 4 khoản vỡ nợ, gốc ban đầu 120 triệu. So hai tỷ lệ sáu tháng của mỗi nhóm và giải thích vì sao hai chỉ tiêu xếp thứ tự khác nhau.",
    ),
    t(
      "A has more defaults by count (10% versus B's 8%). B has more of its initial principal in defaulted loans (24% versus A's 18%); B's affected loans are larger on average. Still check actual recoveries to measure losses.",
      "Tính theo số khoản, A vỡ nợ nhiều hơn (10% so với 8%). Tính theo tỷ trọng vốn gốc ban đầu thuộc khoản vỡ nợ, B cao hơn (24% so với 18%): khoản gặp vấn đề ở B bình quân lớn hơn. Vẫn phải xem thu hồi thực tế để đo tiền mất.",
    ),
  ],
  check: [
    t(
      "Which comparison uses a consistent time horizon?",
      "Phép so nào dùng cùng thời gian theo dõi?",
    ),
    t(
      "Default within three months of origination for both groups.",
      "Vỡ nợ trong ba tháng từ lúc giải ngân cho cả hai nhóm.",
    ),
    t(
      "Defaults to date at different loan ages.",
      "Số vỡ nợ đến nay khi tuổi khoản vay khác nhau.",
    ),
    t(
      "A six-month default count and an account balance today.",
      "Số khoản vỡ nợ sáu tháng với số dư tài khoản hôm nay.",
    ),
  ],
  minutes: 36,
});
