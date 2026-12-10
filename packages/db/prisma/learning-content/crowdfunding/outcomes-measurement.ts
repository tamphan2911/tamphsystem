import { crowdLesson, t } from "./model";

export const readingDecisionTimeHistory = crowdLesson({
  key: "rebuild-review-features-using-what-was-known-at-decision-time",
  title: t(
    "Replay a decision without using a later correction",
    "Dựng lại quyết định mà không dùng bản sửa xuất hiện sau đó",
  ),
  concept: t(
    "A record has at least two relevant times: when the event happened and when its information became available. A late import or a corrected amount can make an old backtest look better than the actual decision could have been.",
    "Một bản ghi có ít nhất hai mốc cần xem: lúc sự kiện xảy ra và lúc có thể biết thông tin về sự kiện. Nhập dữ liệu muộn hoặc sửa số tiền về sau có thể làm kết quả kiểm tra quá khứ tốt hơn mức quyết định lúc đó thực sự đạt được.",
  ),
  method: t(
    "At each historical decision, include only events that had both happened and been recorded by that timestamp. If a field was corrected afterward, use the earlier known version to reconstruct the decision. Use the corrected version for a later reconciliation, not to retroactively improve the earlier signal.",
    "Tại mốc ra quyết định trong quá khứ, chỉ lấy sự kiện vừa đã xảy ra vừa đã được ghi nhận trước hoặc đúng mốc đó. Nếu một giá trị được sửa sau, dùng bản đã biết khi ấy để dựng lại quyết định. Bản sửa dùng cho lần đối chiếu sau, không dùng để cải thiện tín hiệu lúc trước.",
  ),
  worked: t(
    "A review runs Monday at 10:00. Payment A happened 09:00 and was recorded 09:05 as 8 million VND. The amount is later corrected to 6, at 11:00. Payment B of 5 occurred at 09:40 but was imported at 10:20. Payment C of 7 took place at 10:08 and was recorded then. At decision time the feature is 8, coming only from A. At noon, a reconciliation of events that occurred by 10:00 reports 6 + 5 = 11. A noon report of all receipts through noon reports 18. These are three different questions.",
    "Đợt rà soát chạy lúc 10:00 thứ Hai. Khoản A phát sinh 09:00, được ghi lúc 09:05 là 8 triệu đồng, rồi sửa còn 6 lúc 11:00. Khoản B là 5, phát sinh 09:40 nhưng đến 10:20 mới nhập. Khoản C là 7, phát sinh và được ghi lúc 10:08. Khi ra quyết định chỉ biết 8 từ A. Đến trưa, đối chiếu riêng các sự kiện xảy ra trước hoặc đúng 10:00 cho kết quả 6 + 5 = 11. Báo cáo mọi khoản đến trưa thì được 18. Ba số trả lời ba câu hỏi khác nhau.",
  ),
  variationTitle: t(
    "A corrected history may not contain enough evidence",
    "Sổ đã sửa có thể không còn đủ dữ liệu để dựng lại quyết định",
  ),
  variation: t(
    "If the system overwrote 8 with 6 and saved no export, mark the historical feature for A as unrecoverable from the currently available table. Do not substitute 6 while claiming that the test uses only contemporaneous information.",
    "Nếu hệ thống ghi đè 8 thành 6 và không còn bản xuất cũ, ghi rõ không thể dựng lại giá trị của A tại mốc quá khứ từ bảng hiện có. Không điền 6 rồi nói bài kiểm tra chỉ dùng dữ liệu đã biết tại thời điểm đó.",
  ),
  practice: [
    t(
      "A report is due Wednesday at 12:00. Two events occurred earlier: X was recorded at 11:50 as 21 and corrected to 18 at 12:10; Y of 5 was recorded at 12:05. Give the feature at noon and the reconciled total at 12:15 for the noon event cutoff.",
      "Báo cáo cần chốt lúc 12:00 thứ Tư. Hai sự kiện đều xảy ra trước đó: X được ghi lúc 11:50 là 21, đến 12:10 sửa còn 18; Y là 5 nhưng 12:05 mới ghi. Tính giá trị biết được lúc 12:00 và tổng đối chiếu lúc 12:15 nếu vẫn giới hạn sự kiện tới 12:00.",
    ),
    t(
      "The decision-time feature is 21. The later reconciliation is 18 + 5 = 23. The 2-unit net difference combines a downward revision of 3 and a late import of 5.",
      "Giá trị tại lúc quyết định là 21. Đối chiếu về sau là 18 + 5 = 23. Chênh ròng 2 do sửa giảm 3 và nhập muộn thêm 5.",
    ),
  ],
  check: [
    t(
      "Does an event time before the decision guarantee the data were usable then?",
      "Sự kiện xảy ra trước lúc quyết định có bảo đảm dữ liệu đã dùng được lúc đó không?",
    ),
    t(
      "No. Check when its recorded value actually became available.",
      "Không. Phải kiểm tra khi nào có thể xem giá trị đã ghi.",
    ),
    t(
      "Yes, because occurrence always precedes recording.",
      "Có, vì sự kiện luôn xảy ra trước khi ghi.",
    ),
    t(
      "Yes, if a later report calls the value final.",
      "Có, nếu báo cáo sau ghi đó là số cuối cùng.",
    ),
  ],
  minutes: 25,
});

export const readingReviewBurden = crowdLesson({
  key: "compare-review-capture-and-unnecessary-contact-by-group",
  title: t(
    "Measure missed cases and unnecessary contact separately",
    "Đo riêng hồ sơ bỏ sót và lượt liên hệ không cần thiết",
  ),
  concept: t(
    "Two groups can have the same overall flag rate while experiencing different review costs. Check who needed review and was missed, and who paid on time but was unnecessarily flagged. The two error rates use different denominators.",
    "Hai nhóm có thể bị cảnh báo với cùng tỷ lệ nhưng chịu gánh nặng khác nhau. Hãy xem ai cần rà soát mà bị bỏ sót, và ai trả đúng hạn nhưng vẫn bị báo. Hai tỷ lệ lỗi dùng hai mẫu số khác nhau.",
  ),
  method: t(
    "Use a held-out cohort with verified, untreated outcomes at the same horizon. For each group report flag rate, recall among late cases, and false-positive rate among on-time cases. List the counts as well as the rates; the exercise does not treat any one metric as proof of fair treatment.",
    "Dùng nhóm kiểm tra riêng có kết quả đã xác minh, chưa áp dụng liên hệ và được theo dõi cùng thời hạn. Với từng nhóm, báo tỷ lệ bị gắn cờ, tỷ lệ phát hiện trong số trả trễ và tỷ lệ báo nhầm trong số trả đúng hạn. Ghi cả số đếm lẫn tỷ lệ; không coi riêng một số nào là bằng chứng quy trình công bằng.",
  ),
  worked: t(
    "Two groups each contain 100 borrowers, of whom 20 are late and 80 on time. Each group has 24 flagged. For previous borrowers, 16 flagged are late and eight on time: recall is 16/20 = 80% and false-positive rate 8/80 = 10%. For new borrowers, eight flagged are late and 16 on time: recall is 40% and false-positive rate 20%. Both flag rates are 24%. A count of how many enter the review queue would hide both differences.",
    "Mỗi nhóm có 100 người vay, trong đó 20 trả trễ và 80 đúng hạn. Cả hai nhóm cùng có 24 người bị báo. Ở nhóm từng vay, có 16 người bị báo thực sự trễ và tám người trả đúng hạn: phát hiện được 16/20 = 80%, báo nhầm 8/80 = 10%. Nhóm vay lần đầu có tám người bị báo thực sự trễ và 16 người đúng hạn: phát hiện được 40%, báo nhầm 20%. Tỷ lệ bị báo ở cả hai nhóm đều là 24%. Chỉ đếm số vào hàng chờ sẽ che cả hai chênh lệch.",
  ),
  variationTitle: t(
    "Report the tradeoff after an explicit rule change",
    "Báo cả hai mặt sau khi đổi quy tắc",
  ),
  variation: t(
    "A different rule for the new group flags 20: 10 late and 10 on time. Recall improves to 50% while the false-positive rate falls to 12.5% on these data. Verify the assumptions and repeat on another later cohort before choosing it. That comparison does not tell how a contact changes repayment.",
    "Quy tắc khác cho nhóm vay lần đầu báo 20 người: 10 trễ, 10 đúng hạn. Trên dữ liệu này, tỷ lệ phát hiện tăng lên 50%, còn tỷ lệ báo nhầm giảm xuống 12,5%. Trước khi chọn, kiểm tra giả định và thử lại trên nhóm về sau khác. Phép so chưa cho biết việc liên hệ có làm thay đổi việc trả nợ hay không.",
  ),
  practice: [
    t(
      "A test group has 15 late outcomes and 45 on time. A rule flags 18, of whom nine paid late. Compute recall, false-positive rate and flag rate.",
      "Nhóm kiểm tra có 15 người trả trễ và 45 người đúng hạn. Quy tắc báo 18 người, trong số đó chín trả trễ. Tính tỷ lệ phát hiện, tỷ lệ báo nhầm và tỷ lệ bị báo.",
    ),
    t(
      "Recall is 9/15 = 60%, false-positive rate is 9/45 = 20%, and flag rate is 18/60 = 30%. Precision is a fourth measure, 9/18 = 50%, not the false-positive rate.",
      "Tỷ lệ phát hiện là 9/15 = 60%, báo nhầm 9/45 = 20% và bị báo 18/60 = 30%. Tỷ lệ báo đúng trong số bị báo là một chỉ tiêu khác: 9/18 = 50%, không phải tỷ lệ báo nhầm.",
    ),
  ],
  check: [
    t(
      "What is the denominator of the false-positive rate when a flag predicts lateness?",
      "Khi cảnh báo dự đoán trả trễ, mẫu số của tỷ lệ báo nhầm là gì?",
    ),
    t(
      "All cases that actually paid on time.",
      "Tất cả trường hợp thực tế trả đúng hạn.",
    ),
    t("All cases that were flagged.", "Tất cả trường hợp bị báo."),
    t("All cases that were late.", "Tất cả trường hợp trả trễ."),
  ],
  minutes: 29,
});

export const readingCampaignDollarOutcome = crowdLesson({
  key: "compare-cash-per-assigned-campaign-with-cash-per-success",
  title: t(
    "Measure cash per campaign, not just per winner",
    "Đo tiền trên mỗi chiến dịch, không chỉ trên chiến dịch đạt",
  ),
  concept: t(
    "A program may change which campaigns reach their goals as well as how much successful campaigns collect. Averaging only winners conditions on an outcome that the program may change. Use all eligible campaigns to answer what the platform collected per campaign offered the policy.",
    "Một chương trình có thể làm đổi cả số chiến dịch đạt mục tiêu lẫn số tiền các chiến dịch đó thu được. Nếu chỉ lấy trung bình nhóm đạt, ta đang chọn nhóm theo chính kết quả chương trình có thể làm thay đổi. Muốn biết thu bao nhiêu trên mỗi chiến dịch được đưa vào chương trình, hãy giữ toàn bộ chiến dịch đủ điều kiện trong mẫu số.",
  ),
  method: t(
    "Keep a common follow-up period and use realized payment amounts. In this all-or-nothing exercise, failed campaigns collect zero. Report funding rate, cash conditional on success and total collected divided by all assigned campaigns. This last result is descriptive unless the study design supports a causal claim.",
    "Dùng cùng thời gian theo dõi và lấy tiền thực thu. Trong bài gọi vốn theo điều kiện đạt mục tiêu mới thu tiền, chiến dịch không đạt thực thu bằng 0. Báo tỷ lệ đạt, tiền bình quân trong số đạt và tổng thu chia cho mọi chiến dịch được phân nhóm. Số cuối vẫn là mô tả nếu thiết kế nghiên cứu chưa cho phép kết luận nhân quả.",
  ),
  worked: t(
    "A pilot includes 100 campaigns. Sixty reach the target and collect 900 million VND in total. A comparison of 100 campaigns has 50 successes and collects 850 million. The pilot collects only 15 million per successful campaign, below the comparison's 17. But it collects 9 million per assigned campaign versus 8.5. Success is also more common, 60% versus 50%. Neither average describes the amount most campaigns receive; inspect the distribution if that matters.",
    "Nhóm thử có 100 chiến dịch, 60 đạt và thu tổng 900 triệu đồng. Nhóm đối chiếu cũng có 100 chiến dịch, 50 đạt và thu 850 triệu. Tính trong số đạt, nhóm thử chỉ thu bình quân 15 triệu, thấp hơn 17 của nhóm đối chiếu. Nhưng tính trên mọi chiến dịch, nhóm thử thu 9 triệu so với 8,5. Tỷ lệ đạt cũng cao hơn, 60% so với 50%. Cả hai số bình quân đều không nói phần lớn chiến dịch nhận được bao nhiêu; nếu cần biết, hãy xem phân bố.",
  ),
  variationTitle: t(
    "Count refunds on the same schedule for both groups",
    "Tính hoàn tiền cùng thời hạn ở hai nhóm",
  ),
  variation: t(
    "If verified refunds through day 30 are 80 for the pilot and 10 for the comparison, the net cash totals become 820 and 840. Net cash per campaign is now 8.2 versus 8.4. Do not combine one arm's gross receipts with the other's receipts after refunds, or infer the cost of providing the program from this cash measure.",
    "Nếu hoàn tiền đã xác minh đến ngày 30 là 80 ở nhóm thử và 10 ở nhóm đối chiếu, số thu sau hoàn còn 820 và 840. Bình quân mỗi chiến dịch còn 8,2 so với 8,4. Không so số thu trước hoàn của một nhóm với số sau hoàn của nhóm kia; cũng không suy ra chi phí chương trình chỉ từ chỉ tiêu tiền thu này.",
  ),
  practice: [
    t(
      "Another pilot has 40 successes from 50 assigned and collects 600. Its comparison has 30 successes from 50 assigned and collects 540. Which group has the higher success-only average? Which has higher cash per assigned campaign?",
      "Một đợt thử khác có 40 chiến dịch đạt trong 50 và thu 600. Nhóm đối chiếu có 30 đạt trong 50 và thu 540. Nhóm nào có bình quân cao hơn nếu chỉ tính chiến dịch đạt? Nhóm nào cao hơn nếu tính mọi chiến dịch được phân?",
    ),
    t(
      "The comparison leads on success-only cash (18 versus 15). The pilot leads on cash per assigned campaign (12 versus 10.8). The totals all use the same currency unit.",
      "Nếu chỉ tính nhóm đạt, nhóm đối chiếu cao hơn (18 so với 15). Nếu tính trên mọi chiến dịch, nhóm thử cao hơn (12 so với 10,8). Tất cả số tiền giữ cùng đơn vị.",
    ),
  ],
  check: [
    t(
      "Which denominator answers collected cash per assigned campaign?",
      "Mẫu số nào dùng để tính thực thu trên mỗi chiến dịch được phân nhóm?",
    ),
    t(
      "Every assigned campaign, including those with zero collections.",
      "Mọi chiến dịch được phân, kể cả không thu được tiền.",
    ),
    t(
      "Only campaigns that reached a funding target.",
      "Chỉ những chiến dịch đạt mục tiêu.",
    ),
    t(
      "The exact number of successful payment attempts.",
      "Số lượt thanh toán thành công.",
    ),
  ],
  minutes: 25,
});
