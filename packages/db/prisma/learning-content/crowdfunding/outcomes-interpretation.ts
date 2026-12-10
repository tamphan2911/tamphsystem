import { crowdLesson, t } from "./model";

export const readingDistrictWeights = crowdLesson({
  key: "compare-the-typical-district-with-the-typical-platform-campaign",
  title: t(
    "Choose whether a district or a campaign gets equal weight",
    "Chọn cách tính: mỗi khu hay mỗi chiến dịch có trọng số như nhau",
  ),
  concept: t(
    "A typical district and a typical campaign are different targets. If a large district behaves differently from a small one, the average of district rates need not match the rate across all campaigns. Neither is a mistake if it answers the question stated in advance.",
    "Kết quả bình quân theo khu và theo chiến dịch trả lời hai câu hỏi khác nhau. Nếu khu lớn khác khu nhỏ, trung bình các tỷ lệ theo khu chưa chắc bằng tỷ lệ trên toàn bộ chiến dịch. Cả hai cách đều có thể đúng nếu khớp câu hỏi đã xác định từ đầu.",
  ),
  method: t(
    "Use the same follow-up and measure in every district. For a comparison where each district counts equally, compute each rate and average the rates. For the proportion of all observed campaigns that met the outcome, sum successes and divide by all campaigns. When comparing a district-randomized pilot, account for the district being the assignment unit when quantifying uncertainty.",
    "Dùng cùng thời gian theo dõi và tiêu chí đạt ở mọi khu. Nếu mỗi khu có trọng số ngang nhau, tính từng tỷ lệ rồi lấy trung bình. Nếu cần tỷ lệ đạt trong toàn bộ chiến dịch đã quan sát, cộng số ca đạt rồi chia tổng chiến dịch. Với thử nghiệm phân ngẫu nhiên theo khu, khi đo độ bất định phải tính đến việc khu là đơn vị được phân nhóm.",
  ),
  worked: t(
    "Foundry observes 18 successes out of 20 campaigns in a small district and 40 out of 80 in a larger one. An equally weighted district average is (90% + 50%)/2 = 70%. For all observed campaigns, the rate is (18 + 40)/(20 + 80) = 58%. The latter gives the large district four times as much weight. A story about what a typical district saw must not silently quote 58%, and a staffing estimate for the 100 campaigns must not use 70 successes.",
    "Foundry ghi nhận 18 trên 20 chiến dịch đạt ở khu nhỏ và 40 trên 80 ở khu lớn. Nếu hai khu có trọng số như nhau, trung bình là (90% + 50%)/2 = 70%. Tính trên toàn bộ chiến dịch thì tỷ lệ là (18 + 40)/(20 + 80) = 58%. Cách sau cho khu lớn trọng số gấp bốn. Khi mô tả kết quả bình quân theo khu, không dùng 58% mà không nói rõ. Khi tính việc cần xử lý cho 100 chiến dịch, cũng không dùng 70 ca đạt.",
  ),
  variationTitle: t(
    "A different platform mix changes the pooled rate",
    "Cơ cấu chiến dịch đổi làm tỷ lệ gộp đổi",
  ),
  variation: t(
    "In a later period, each district has 50 campaigns and its original rate is unchanged: 45 and 25 successes. The equal-district average stays 70%; the pooled rate rises to 70% because the mix changed. Check the distribution before calling it improved operation.",
    "Ở kỳ sau, mỗi khu có 50 chiến dịch và tỷ lệ riêng giữ nguyên: hai khu đạt 45 và 25 ca. Trung bình theo khu vẫn 70%; tỷ lệ gộp tăng lên 70% do cơ cấu đổi. Kiểm tra số chiến dịch từng khu trước khi kết luận vận hành tốt hơn.",
  ),
  practice: [
    t(
      "Two new districts deliver on time for 9 of 10 and 30 of 50 campaigns. Calculate both rates. Which rate applies to the 60 actual campaigns?",
      "Hai khu mới giao đúng hạn cho 9 trên 10 và 30 trên 50 chiến dịch. Tính hai tỷ lệ. Tỷ lệ nào mô tả đúng 60 chiến dịch thực tế?",
    ),
    t(
      "The equal-district average is (90% + 60%)/2 = 75%. Across actual campaigns it is 39/60 = 65%, appropriate for describing the observed 60.",
      "Trung bình ngang nhau theo khu là (90% + 60%)/2 = 75%. Tính trên chiến dịch thực tế là 39/60 = 65%, đúng với nhóm 60 đang mô tả.",
    ),
  ],
  check: [
    t(
      "When do the two summaries necessarily coincide?",
      "Khi nào hai cách tính chắc chắn cho cùng kết quả?",
    ),
    t(
      "When every district contributes the same number of campaigns.",
      "Khi mọi khu đều có cùng số chiến dịch.",
    ),
    t(
      "Whenever the district names are absent from the dashboard.",
      "Khi bảng theo dõi không hiện tên các khu.",
    ),
    t(
      "Whenever a larger district has more successes in total.",
      "Khi khu lớn hơn có tổng số chiến dịch đạt cao hơn.",
    ),
  ],
  minutes: 28,
});

export const readingMetricUncertainty = crowdLesson({
  key: "compare-an-estimated-uptick-with-its-sampling-uncertainty",
  title: t(
    "Distinguish a promising estimate from a precise result",
    "Phân biệt tín hiệu tích cực với ước lượng đủ chính xác",
  ),
  concept: t(
    "A difference of ten percentage points can be informative but imprecise. Check uncertainty relative to zero and to the minimum gain that would justify changing the workflow. Raw percentages alone do not show how much evidence a trial supplied.",
    "Chênh mười điểm phần trăm có thể đáng chú ý nhưng chưa đủ chính xác. Hãy so khoảng bất định với mức không khác biệt và với mức tăng tối thiểu để đáng đổi quy trình. Chỉ nhìn tỷ lệ không cho biết thử nghiệm đem lại bằng chứng mạnh đến đâu.",
  ),
  method: t(
    "For this classroom example only, use independent binary outcomes, complete follow-up and large enough counts in both arms. For proportions p and q with sample sizes n and m, compute standard error as the square root of p(1-p)/n + q(1-q)/m. The rough 95% interval uses difference ± 1.96 standard errors. Do not use this formula unchanged for related campaigns or a clustered trial.",
    "Trong ví dụ này, giả sử kết quả đạt hay không đạt độc lập, theo dõi đầy đủ và cả hai nhóm có đủ số ca đạt lẫn không đạt. Với tỷ lệ p, q và cỡ mẫu n, m, lấy căn bậc hai của p(1-p)/n + q(1-q)/m để tính sai số chuẩn. Khoảng tin cậy xấp xỉ 95% bằng chênh lệch cộng trừ 1,96 lần sai số chuẩn. Không bê nguyên công thức sang mẫu có chiến dịch liên quan hoặc thử nghiệm phân theo cụm.",
  ),
  worked: t(
    "Of 200 campaigns assigned to the new workflow, 116 collect on time (58%); 96 of 200 assigned to the old workflow do so (48%). The difference is 10 points. The standard error is about 4.97 points, giving a rough interval from 0.3 to 19.7 points. This barely excludes zero under the stated model and still contains gains smaller than a required five points. It is not enough to say the gain is at least five.",
    "Trong 200 chiến dịch dùng quy trình mới, 116 thu tiền đúng hạn (58%); quy trình cũ có 96 trên 200 (48%). Chênh 10 điểm. Sai số chuẩn khoảng 4,97 điểm, cho khoảng xấp xỉ từ 0,3 đến 19,7 điểm. Theo mô hình đã nêu, khoảng vừa đủ không chứa 0 nhưng vẫn chứa mức tăng nhỏ hơn yêu cầu năm điểm. Chưa đủ căn cứ nói chắc tăng ít nhất năm điểm.",
  ),
  variationTitle: t(
    "Identical rates can be more informative with more observations",
    "Tỷ lệ giữ nguyên nhưng nhiều quan sát có thể cho kết quả rõ hơn",
  ),
  variation: t(
    "With 800 independent campaigns per arm and the same proportions, the standard error halves to about 2.48 points. The interval is now roughly 5.1 to 14.9 points. Four times as many independent observations do not cut the standard error by four.",
    "Nếu mỗi nhóm có 800 chiến dịch độc lập và giữ cùng tỷ lệ, sai số chuẩn giảm một nửa, còn khoảng 2,48 điểm. Khoảng mới khoảng 5,1 đến 14,9 điểm. Số quan sát độc lập tăng gấp bốn không làm sai số chuẩn giảm còn một phần tư.",
  ),
  practice: [
    t(
      "In another comparison, 65 of 100 pilot campaigns and 60 of 100 comparison campaigns collect on time. Approximate the standard error and interval using the lesson formula. What does the lower endpoint tell the operations team?",
      "Ở phép so khác, nhóm thử có 65 trên 100 thu đúng hạn, nhóm đối chiếu 60 trên 100. Dùng công thức trong bài để tính gần đúng sai số chuẩn và khoảng tin cậy. Cận dưới nói gì với nhóm vận hành?",
    ),
    t(
      "The difference is five points, standard error about 6.84 points, and interval about -8.4 to 18.4 points. Under the example's assumptions, the estimate remains compatible with a small decline as well as a gain. It does not prove zero effect.",
      "Chênh năm điểm, sai số chuẩn khoảng 6,84 điểm, khoảng xấp xỉ -8,4 đến 18,4 điểm. Theo giả định của bài, số liệu còn phù hợp cả với khả năng giảm nhẹ lẫn tăng. Không thể kết luận tác động bằng 0.",
    ),
  ],
  check: [
    t(
      "What does an interval containing zero establish?",
      "Khoảng có chứa 0 chứng minh điều gì?",
    ),
    t(
      "The data do not rule out no change under the stated method; other effects may also be compatible.",
      "Theo phương pháp đã nêu, dữ liệu chưa loại được khả năng không đổi; các mức tác động khác cũng có thể phù hợp.",
    ),
    t("The true effect is exactly zero.", "Tác động thật đúng bằng 0."),
    t(
      "The probability the study was randomized is zero.",
      "Xác suất nghiên cứu được chia ngẫu nhiên bằng 0.",
    ),
  ],
  minutes: 32,
});

export const readingPreExposureCheck = crowdLesson({
  key: "test-whether-a-pilot-appears-to-change-facts-fixed-before-launch",
  title: t(
    "Check a result the pilot could not have changed",
    "Kiểm tra một kết quả chương trình không thể làm thay đổi",
  ),
  concept: t(
    "A pilot cannot change a fact already fixed before it began. If the analysis shows a difference there, investigate selection, linkage or recording. The check can reveal a problem; passing it does not prove the main comparison is unbiased.",
    "Chương trình thử không thể làm đổi một sự kiện đã xác định trước khi bắt đầu. Nếu phân tích lại báo khác biệt trên sự kiện đó, cần kiểm tra cách chọn nhóm, nối dữ liệu hoặc ghi nhận. Phép kiểm có thể phát hiện vấn đề; vượt qua chưa chứng minh phép so chính không chệch.",
  ),
  method: t(
    "Freeze original assignments and use one outcome observed before the new process. For this exercise use whether a workshop's previous invoice was paid on time, verified before the trial. Compute the pre-pilot rates in both groups before examining the new invoice results. Do not use a pre-pilot database field that a later import can overwrite without trace.",
    "Giữ nguyên phân nhóm ban đầu và chọn một kết quả có từ trước quy trình mới. Bài dùng việc hóa đơn trước của xưởng có trả đúng hạn hay không, đã xác minh trước khi thử. Tính tỷ lệ trước thử ở cả hai nhóm rồi mới xem hóa đơn mới. Không dùng trường dữ liệu cũ nếu lần nhập sau có thể ghi đè mà không lưu dấu.",
  ),
  worked: t(
    "An analyst reports the new procedure leads by 14 points on the latest invoices: 68 of 100 in the pilot compared with 54 of 100 in comparison. But prior invoices, fixed before assignment, show 70 of 100 versus 58 of 100, already a 12-point gap. The new procedure could not have caused that earlier gap. It may arise from chance, non-comparable selection or a bad join. Investigate before reporting 14 as the procedure's effect; do not mechanically subtract 12 without a justified design.",
    "Phân tích báo quy trình mới hơn 14 điểm ở hóa đơn gần nhất: nhóm thử đạt 68 trên 100, nhóm đối chiếu 54 trên 100. Nhưng hóa đơn trước, có kết quả trước khi phân nhóm, đã chênh 12 điểm: 70 so với 58 trên 100. Quy trình mới không thể gây ra chênh lệch trước đó. Có thể do tình cờ, do cách chọn hai nhóm khác nhau, hoặc do nối sai dữ liệu. Kiểm tra trước khi gọi 14 điểm là tác động; cũng không máy móc trừ 12 nếu thiết kế chưa có căn cứ cho phép.",
  ),
  variationTitle: t(
    "A zero difference is one check, not a certification",
    "Không thấy chênh lệch cũng chỉ là một bước kiểm tra",
  ),
  variation: t(
    "Suppose both groups instead show 62% on the earlier invoices. That removes this particular warning. Still check assignments, attrition, common follow-up and whether the same rules were used to record the latest results.",
    "Giả sử hóa đơn cũ ở cả hai nhóm đều đạt 62%. Dấu hiệu cảnh báo này không còn. Vẫn phải kiểm tra phân nhóm, hồ sơ mất theo dõi, hạn quan sát và quy tắc ghi kết quả mới có giống nhau không.",
  ),
  practice: [
    t(
      "A dashboard claims the pilot changed the proportion of invoices paid before June by seven points, but the pilot starts in July. What can you conclude, and what record should you check first?",
      "Bảng theo dõi nói chương trình thử làm tỷ lệ hóa đơn đã trả trước tháng 6 thay đổi bảy điểm, nhưng đến tháng 7 mới triển khai. Có thể kết luận gì và nên xem hồ sơ nào trước?",
    ),
    t(
      "The trial did not cause earlier payments. Verify invoice event dates and join keys against the frozen assignment list and the source register. The cause of the seven-point discrepancy is not known from the dashboard.",
      "Thử nghiệm không thể gây ra các khoản trả trước đó. Đối chiếu ngày thanh toán và mã dùng để nối dữ liệu với danh sách phân nhóm đã chốt và sổ gốc. Chỉ nhìn bảng theo dõi chưa biết vì sao lệch bảy điểm.",
    ),
  ],
  check: [
    t(
      "Does equal prior performance establish that later differences are causal?",
      "Kết quả trước đó ngang nhau có đủ để kết luận chênh lệch sau là do chương trình không?",
    ),
    t(
      "No. It is only one diagnostic; the design and later measurement still matter.",
      "Không. Đó chỉ là một phép kiểm; vẫn phải xem thiết kế và cách đo kết quả về sau.",
    ),
    t(
      "Yes, even if cases were moved between groups after assignment.",
      "Có, kể cả khi hồ sơ bị chuyển nhóm sau khi phân.",
    ),
    t(
      "Yes, even if one arm is followed much longer.",
      "Có, kể cả khi một nhóm được theo dõi lâu hơn hẳn.",
    ),
  ],
  minutes: 26,
});

export const readingNetworkBeforeLaunch = crowdLesson({
  key: "freeze-network-connections-before-testing-a-campaign-signal",
  title: t(
    "Build the backer network from links available before launch",
    "Dựng mạng người góp từ liên kết có trước lúc mở chiến dịch",
  ),
  concept: t(
    "A historical network built from the full dataset can contain future relationships. If those links include money collected during the same campaign you are predicting, network measures can partly encode the very outcome they claim to predict.",
    "Dựng mạng từ toàn bộ dữ liệu quá khứ có thể đưa vào cả quan hệ chỉ xuất hiện sau thời điểm cần dự báo. Nếu liên kết chứa tiền góp trong chính chiến dịch đang dự báo, chỉ số mạng có thể mang sẵn một phần kết quả mà mô hình được giao dự báo.",
  ),
  method: t(
    "At launch, build signals with confirmed links between distinct backers and an organizer's previous eligible campaigns. Count only contributions settled before that launch. Keep classifications that use the current campaign for the after-close report instead. Distinguish no visible contribution from missing coverage.",
    "Khi mở chiến dịch, chỉ dùng liên kết đã xác minh giữa từng người góp và các chiến dịch cũ đủ điều kiện của bên tổ chức. Chỉ tính khoản đã thanh toán trước lúc mở. Những cách phân loại cần dữ liệu của chiến dịch hiện tại để lại cho báo cáo sau khi đóng. Phân biệt không có khoản góp quan sát được với nguồn bị thiếu dữ liệu.",
  ),
  worked: t(
    "Two past campaigns show verified backer sets {A, B, C} and {B, D} before the new launch. The organizer has four distinct historical backers and one person, B, who backed both. The current campaign eventually attracts {B, E, F}. It has one returning backer and two not seen in the earlier covered data. A full-data join would report six distinct backers and treat B as present on three campaigns, but E, F and B's third link were unavailable at launch. Use four and one historical repeat for the launch-time analysis.",
    "Hai chiến dịch cũ có tập người góp đã xác minh là {A, B, C} và {B, D} trước lần mở mới. Bên tổ chức có bốn người góp khác nhau trong lịch sử và một người, B, góp cả hai đợt. Về sau chiến dịch hiện tại thu hút {B, E, F}. Có một người từng góp và hai người chưa từng thấy trong dữ liệu cũ có thể quan sát. Nếu nối toàn bộ dữ liệu sẽ thấy sáu người khác nhau và B góp ba chiến dịch, nhưng lúc mở chưa biết E, F hay liên kết thứ ba của B. Phân tích tại lúc mở phải dùng bốn người cũ và một người từng góp lặp lại.",
  ),
  variationTitle: t(
    "Later payment is not an earlier network edge",
    "Thanh toán về sau không tạo liên kết cho thời điểm trước",
  ),
  variation: t(
    "Suppose the older campaign has a pledge from G accepted before launch but settled a day after it. Under the settled-contribution definition, G is not part of the frozen graph. If experimenting with a pledge-based graph, describe and test that different definition throughout, not just for inconvenient cases.",
    "Giả sử chiến dịch cũ có G cam kết trước lúc mở, nhưng tiền chỉ về sau một ngày. Theo định nghĩa dựa trên khoản đã thanh toán, G không nằm trong mạng đã chốt. Nếu muốn thử mạng dựa trên cam kết, hãy mô tả và dùng định nghĩa đó xuyên suốt, không đổi riêng ở ca bất tiện.",
  ),
  practice: [
    t(
      "The two earlier campaigns contain {J, K} and {K, L, M}. After launch, the new campaign contains {J, N}. Count unique and repeated prior backers; then count returning backers for the after-close report.",
      "Hai chiến dịch trước có {J, K} và {K, L, M}. Sau lúc mở, chiến dịch mới có {J, N}. Đếm người góp cũ không trùng và người góp lặp ở các đợt cũ; sau đó đếm người quay lại trong báo cáo cuối đợt mới.",
    ),
    t(
      "At launch there are four prior backers and one historical repeat, K. After close there is one returning backer in the current campaign, J. Do not put that last result in the launch-time model.",
      "Khi mở có bốn người đã góp trước đó và một người từng góp lặp là K. Sau khi đóng, báo một người quay lại ở đợt hiện tại là J. Không đưa kết quả cuối vào mô hình tại lúc mở.",
    ),
  ],
  check: [
    t(
      "Which feature is usable at launch under the exercise rule?",
      "Theo quy tắc bài này, biến nào dùng được ngay lúc mở chiến dịch?",
    ),
    t(
      "The number of distinct backers with confirmed prior contributions before launch.",
      "Số người góp khác nhau đã được xác nhận thanh toán cho đợt cũ trước lúc mở.",
    ),
    t(
      "The number of new backers the campaign eventually attracts.",
      "Số người góp mới mà chiến dịch thu hút được về sau.",
    ),
    t(
      "The number of returning backers who settled on the closing day.",
      "Số người quay lại đã trả tiền vào ngày chiến dịch đóng.",
    ),
  ],
  minutes: 27,
});
