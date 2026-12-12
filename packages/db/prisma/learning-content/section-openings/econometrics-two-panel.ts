import { conceptOpening as lesson, source, term as t } from "./notes";

const ref = (chapter: string, slug: string) =>
  source(
    `Cunningham, Causal Inference: The Remix, ${chapter}`,
    `https://mixtape.scunning.com/${slug}`,
  );
export const econometricsTwoPanelOpenings = {
  "causal-panel-data": lesson(
    t(
      "Causal panel designs and fixed effects",
      "Thiết kế nhân quả với dữ liệu bảng và tác động cố định",
    ),
    t(
      "Explain which unobserved differences fixed effects remove and which they leave behind.",
      "Giải thích khác biệt không quan sát nào bị loại và khác biệt nào vẫn còn khi dùng tác động cố định.",
    ),
    [
      [
        t("Within-unit comparisons", "So trong cùng đơn vị"),
        t(
          "Removing each unit's average eliminates its additive time-invariant effect. Period effects remove additive shifts common to all units at a date. The treatment coefficient then uses remaining deviations, not all variation in the raw table. A predictor that never changes within a unit supplies no variation for a unit fixed-effects slope.",
          "Trừ trung bình của từng đơn vị giúp loại phần ảnh hưởng cộng thêm không đổi theo thời gian. Hiệu ứng kỳ loại thay đổi chung dạng cộng ở cùng thời điểm. Hệ số can thiệp dùng phần biến thiên còn lại, không dùng mọi chênh lệch trong bảng gốc. Biến không đổi trong đơn vị không góp biến thiên cho hệ số tác động cố định đơn vị.",
        ),
        t(
          "Ask what variation survives absorption.",
          "Hỏi phần biến thiên nào còn sau khi loại hiệu ứng.",
        ),
      ],
      [
        t(
          "The remaining identification assumption",
          "Giả định nhận dạng còn lại",
        ),
        t(
          "Fixed effects do not eliminate a unit-specific shock that changes treatment and outcome at the same time. Reverse causation, anticipation and spillovers may also compromise the comparison. In a causal interpretation, state why treatment changes are unrelated to relevant remaining shocks. Inference must account for dependence within the repeated units or assignment groups.",
          "Tác động cố định không loại cú sốc riêng của một đơn vị làm can thiệp và kết quả đổi cùng lúc. Nhân quả ngược, phản ứng trước can thiệp và tác động lan tỏa cũng có thể làm sai phép so. Muốn diễn giải nhân quả phải giải thích vì sao thay đổi can thiệp không liên quan đến cú sốc còn lại. Suy diễn cần tính sự phụ thuộc trong các đơn vị lặp hoặc nhóm được phân can thiệp.",
        ),
        t(
          "Time-varying confounding needs a separate argument.",
          "Nhiễu thay đổi theo thời gian cần lập luận riêng.",
        ),
      ],
    ],
    t(
      "Store effects remove stable location differences and month effects remove a common holiday shift. A campaign launched only when a particular store faces a local competitor still mixes treatment with a local shock.",
      "Hiệu ứng cửa hàng loại khác biệt địa điểm ổn định, hiệu ứng tháng loại biến động ngày lễ chung. Nếu chỉ mở chiến dịch lúc một cửa hàng gặp đối thủ mới ở khu vực, can thiệp vẫn lẫn với cú sốc địa phương.",
    ),
    [
      t(
        "Can store and month effects remove a different shock at each store in each month?",
        "Hiệu ứng cửa hàng và tháng có loại được cú sốc khác nhau cho từng cửa hàng mỗi tháng không?",
      ),
      t(
        "No. Such shocks are neither constant within a store nor common across stores at a date.",
        "Không. Cú sốc đó vừa không cố định trong cửa hàng vừa không chung cho các cửa hàng ở cùng thời điểm.",
      ),
    ],
    t(
      "Build the within comparison before judging threats to identification and choosing inference.",
      "Dựng phép so trong đơn vị trước khi đánh giá nguy cơ nhận dạng và chọn cách suy diễn.",
    ),
    ref("Chapter 8", "08-panel_data"),
  ),
  "difference-in-differences": lesson(
    t(
      "Difference-in-differences: trends and a counterfactual",
      "Sai biệt kép: xu hướng và kết quả phản thực",
    ),
    t(
      "Explain the four-cell contrast and distinguish parallel trends from equal levels.",
      "Giải thích phép so bốn ô và phân biệt xu hướng song song với mức bằng nhau.",
    ),
    [
      [
        t(
          "Two changes, not two levels",
          "Hai mức thay đổi, không phải hai mức kết quả",
        ),
        t(
          "Difference-in-differences subtracts the comparison group's pre-to-post change from the treated group's change. Its identifying assumption is that without treatment the treated group's mean would have changed like the comparison group's mean. Baseline outcome levels can differ; their untreated changes are what must be comparable.",
          "Sai biệt kép lấy thay đổi trước–sau của nhóm can thiệp trừ thay đổi trước–sau của nhóm so sánh. Giả định nhận dạng là nếu không có can thiệp, trung bình nhóm can thiệp sẽ đổi giống nhóm đối chiếu. Hai mức ban đầu có thể khác; các mức thay đổi khi không can thiệp mới cần so được.",
        ),
        t(
          "Parallel untreated trends are not equal initial levels.",
          "Xu hướng song song khi không can thiệp không đòi hỏi cùng mức ban đầu.",
        ),
      ],
      [
        t(
          "Anticipation, shocks, and pre-trends",
          "Phản ứng trước, cú sốc và xu hướng trước can thiệp",
        ),
        t(
          "A group reacting before the recorded start date makes the pre period partly treated. A group-specific concurrent event can violate parallel trends. Similar pre-trends support the design but do not prove the unobserved post-treatment counterfactual. Define who is compared, when outcomes are measured, and which interventions may overlap.",
          "Nếu nhóm phản ứng trước ngày bắt đầu ghi nhận, kỳ trước có thể đã chịu can thiệp một phần. Sự kiện cùng lúc chỉ xảy ra ở một nhóm có thể phá giả định song song. Xu hướng trước giống nhau hỗ trợ thiết kế nhưng không chứng minh được kết quả phản thực sau can thiệp. Nêu rõ so ai, đo khi nào và chương trình nào có thể chồng lên nhau.",
        ),
        t(
          "Investigate timing and competing events before interpreting the estimate.",
          "Kiểm tra thời điểm và sự kiện khác trước khi diễn giải ước lượng.",
        ),
      ],
    ],
    t(
      "Treated mean goes from 40 to 52, comparison from 50 to 55. The contrast is (52 − 40) − (55 − 50) = 7. The comparison trajectory implies a counterfactual treated mean of 45 under parallel trends.",
      "Trung bình nhóm can thiệp từ 40 lên 52, nhóm đối chiếu từ 50 lên 55. Sai biệt kép là (52 − 40) − (55 − 50) = 7. Theo giả định song song, trung bình phản thực của nhóm can thiệp là 45.",
    ),
    [
      t(
        "If both groups start at the same level, are parallel trends guaranteed?",
        "Nếu hai nhóm cùng mức ban đầu, có bảo đảm xu hướng song song không?",
      ),
      t(
        "No. Equal levels do not determine how the groups would have changed without treatment.",
        "Không. Mức bằng nhau không xác định hai nhóm sẽ biến động thế nào nếu không can thiệp.",
      ),
    ],
    t(
      "Compute the four means, define the comparison group, then assess timing and the plausibility of parallel trends.",
      "Tính bốn trung bình, xác định nhóm đối chiếu, rồi đánh giá thời điểm và tính hợp lý của xu hướng song song.",
    ),
    ref("Chapter 9", "09-difference_in_differences"),
  ),
  "staggered-adoption": lesson(
    t(
      "Staggered adoption and event-time comparisons",
      "Can thiệp lệch thời điểm và so theo thời gian sự kiện",
    ),
    t(
      "Find valid controls for each cohort and date before aggregating effects.",
      "Tìm nhóm đối chiếu hợp lệ cho từng đợt và từng kỳ trước khi gộp tác động.",
    ),
    [
      [
        t(
          "Calendar time and event time",
          "Thời gian lịch và thời gian sự kiện",
        ),
        t(
          "An adoption cohort is a set of units first treated in the same period. Event time counts periods relative to its adoption date. A calendar month can therefore be pre-treatment for one cohort and post-treatment for another. Cohort-time effects target particular comparisons and can differ by cohort or exposure duration.",
          "Một đợt can thiệp gồm các đơn vị được can thiệp lần đầu cùng kỳ. Thời gian sự kiện đếm số kỳ trước hoặc sau mốc của đợt đó. Cùng tháng lịch có thể trước can thiệp với nhóm này nhưng sau can thiệp với nhóm khác. Tác động theo đợt và kỳ là các phép so riêng, có thể khác giữa đợt hoặc theo thời lượng tiếp xúc.",
        ),
        t(
          "Track cohort, calendar date, and exposure duration separately.",
          "Theo dõi riêng đợt, thời điểm lịch và thời lượng tiếp xúc.",
        ),
      ],
      [
        t(
          "Do not treat already exposed groups as untouched",
          "Không coi nhóm đã tiếp xúc là chưa can thiệp",
        ),
        t(
          "Under staggered adoption a simple two-way fixed-effects coefficient can use already-treated groups as controls and mix dynamic effects. A comparison using never-treated or eligible not-yet-treated units avoids that particular issue but still needs parallel trends and no anticipation. When the comparison pool disappears, not all event times are supported. Report weights and supported cohorts rather than hiding them in a single average.",
          "Khi thời điểm áp dụng khác nhau, hệ số tác động cố định hai chiều đơn giản có thể dùng nhóm đã can thiệp làm đối chiếu và trộn hiệu ứng theo thời gian. Dùng nhóm không bao giờ hoặc chưa được can thiệp còn đủ điều kiện tránh lỗi đó, nhưng vẫn cần xu hướng song song và không phản ứng sớm. Khi không còn nhóm đối chứng, không phải mốc sự kiện nào cũng ước lượng được. Hãy báo trọng số và đợt được dữ liệu hỗ trợ thay vì giấu trong một trung bình chung.",
        ),
        t(
          "Check comparison eligibility at each date.",
          "Kiểm tra tính hợp lệ của nhóm đối chiếu ở mỗi kỳ.",
        ),
      ],
    ],
    t(
      "Cohort A adopts in 2024, B in 2025. B can be a candidate control for A in 2024 if there is no anticipation. In 2025 B is treated too; without another control it cannot represent untreated outcomes then.",
      "Nhóm A áp dụng năm 2024, B năm 2025. B có thể làm đối chiếu cho A năm 2024 nếu không phản ứng sớm. Sang 2025 B cũng được can thiệp; nếu không có nhóm khác, B không còn đại diện kết quả chưa can thiệp.",
    ),
    [
      t(
        "Why can the composition of an event-study average change at long horizons?",
        "Vì sao thành phần trung bình theo thời gian sự kiện có thể đổi ở các mốc xa?",
      ),
      t(
        "Later adopters may not have enough follow-up or valid controls; earlier cohorts can dominate the supported observations.",
        "Nhóm áp dụng muộn có thể thiếu kỳ theo dõi hoặc nhóm đối chiếu hợp lệ, khiến các đợt sớm chiếm phần lớn quan sát còn lại.",
      ),
    ],
    t(
      "Build the cohort calendar, select valid controls, and inspect support before constructing the event study.",
      "Lập lịch các đợt, chọn nhóm đối chiếu hợp lệ và kiểm tra vùng có dữ liệu trước khi dựng nghiên cứu sự kiện.",
    ),
    ref("Chapter 10", "10-complex_diff_in_diff"),
  ),
  "synthetic-control": lesson(
    t(
      "Synthetic control: donor pools, prefit, and gaps",
      "Đối chứng tổng hợp: nhóm đối chiếu, độ khớp trước và chênh lệch",
    ),
    t(
      "Explain how donor weights create a comparison trajectory and what prefit does not prove.",
      "Giải thích trọng số tạo quỹ đạo đối chiếu ra sao và độ khớp trước chưa chứng minh được gì.",
    ),
    [
      [
        t("Build a synthetic comparison", "Dựng đối chứng tổng hợp"),
        t(
          "Classical synthetic control uses a weighted average of eligible comparison units to approximate a treated unit's pre-intervention outcomes and predictors. The usual weights are nonnegative and sum to one. Donors should be plausibly unaffected by the intervention and spillovers. If no weighted combination remotely matches the target before treatment, post-treatment gaps are hard to interpret.",
          "Đối chứng tổng hợp cổ điển lấy trung bình có trọng số của các đơn vị đối chiếu phù hợp để xấp xỉ kết quả và biến dự báo trước can thiệp của đơn vị được can thiệp. Trọng số thường không âm và cộng bằng 1. Các đơn vị đối chiếu cần không chịu can thiệp hay tác động lan tỏa. Nếu không tổ hợp nào khớp tương đối với đích trước can thiệp, chênh lệch sau đó khó diễn giải.",
        ),
        t(
          "Define donors before looking at post-treatment gaps.",
          "Xác định nhóm đối chiếu trước khi xem chênh lệch sau can thiệp.",
        ),
      ],
      [
        t(
          "Read gaps with diagnostics",
          "Đọc chênh lệch cùng kết quả chẩn đoán",
        ),
        t(
          "The gap is observed treated outcome minus synthetic outcome. Good prefit supports comparison but does not rule out a concurrent local shock. Placebos compare the size of gaps for other units or dates; leave-one-out checks reveal dependence on a donor. These diagnostics must account for differing prefit quality and the limited donor pool.",
          "Chênh lệch là kết quả quan sát của đơn vị được can thiệp trừ kết quả tổng hợp. Khớp trước tốt hỗ trợ phép so nhưng không loại cú sốc riêng cùng thời điểm. Kiểm tra giả dược so chênh lệch ở đơn vị hay ngày khác; bỏ lần lượt từng đối chứng cho thấy kết quả có phụ thuộc một đơn vị không. Khi đọc cần xét độ khớp trước khác nhau và số đơn vị đối chiếu hạn chế.",
        ),
        t(
          "Good prefit helps; it is not proof of causality.",
          "Độ khớp trước tốt hỗ trợ, không chứng minh nhân quả.",
        ),
      ],
    ],
    t(
      "Two donors have an outcome of 40 and 60 after treatment. With preselected weights 0.75 and 0.25, the synthetic value is 45. If the treated unit records 51, the gap is 6; interpretation still depends on the donor and timing assumptions.",
      "Hai đơn vị đối chiếu có kết quả 40 và 60 sau can thiệp. Với trọng số chọn trước 0,75 và 0,25, giá trị tổng hợp là 45. Nếu đơn vị can thiệp đạt 51, chênh lệch là 6; diễn giải còn tùy giả định về nhóm đối chiếu và thời điểm.",
    ),
    [
      t(
        "What if a highly weighted donor also changes its policy at the intervention date?",
        "Nếu đơn vị đối chiếu có trọng số lớn cũng đổi chính sách đúng ngày can thiệp thì sao?",
      ),
      t(
        "The synthetic series may no longer represent the untreated path. Reassess eligibility and show sensitivity.",
        "Chuỗi tổng hợp có thể không còn đại diện quá trình chưa can thiệp. Cần xét lại tính hợp lệ và trình bày độ nhạy.",
      ),
    ],
    t(
      "Choose the donor pool, fit pre-period values, then inspect gaps and placebo comparisons.",
      "Chọn nhóm đối chiếu, khớp giai đoạn trước, rồi xem chênh lệch và kiểm tra giả dược.",
    ),
    ref("Chapter 11", "11-synthetic_control"),
  ),
  "applied-time-series": lesson(
    t(
      "Applied time series: forecasting and dynamic effects",
      "Chuỗi thời gian ứng dụng: dự báo và tác động động",
    ),
    t(
      "Distinguish a forecast using past information from a causal claim about a shock.",
      "Phân biệt dự báo dựa vào thông tin quá khứ với kết luận nhân quả về cú sốc.",
    ),
    [
      [
        t(
          "Forecast origins and usable predictors",
          "Mốc dự báo và biến có thể dùng",
        ),
        t(
          "An autoregression uses past outcomes; an autoregressive distributed lag adds current or lagged inputs where they are available and appropriate. Specify the origin and horizon before selecting variables. Current indicators can be unusable if published later than the outcome. Compare forecast errors against a naive benchmark at rolling origins that mimic real use.",
          "Mô hình tự hồi quy dùng kết quả quá khứ; mô hình độ trễ phân phối có tự hồi quy thêm đầu vào hiện tại hoặc trễ nếu phù hợp và có sẵn. Xác định mốc và tầm dự báo trước khi chọn biến. Chỉ tiêu cùng kỳ có thể không dùng được nếu công bố muộn hơn kết quả. So sai số với mốc đơn giản tại các mốc cuốn chiếu giống tình huống thật.",
        ),
        t(
          "A predictor must exist at the forecast origin.",
          "Biến dự báo phải có sẵn vào thời điểm lập dự báo.",
        ),
      ],
      [
        t(
          "Dynamic coefficients need identification",
          "Hệ số động cần nhận dạng",
        ),
        t(
          "A lagged association can reflect persistence, a common shock, or a true feedback mechanism. A dynamic causal effect requires a credible source of unexpected variation and a clear comparison. Check stability and breaks; past forecast accuracy does not establish a causal intervention effect or guarantee future accuracy after a regime change.",
          "Liên hệ có độ trễ có thể do tính dai dẳng, cú sốc chung hoặc cơ chế phản hồi thật. Tác động động theo nghĩa nhân quả cần nguồn biến thiên bất ngờ đáng tin và phép so rõ. Kiểm tra ổn định và điểm gãy; dự báo tốt trong quá khứ không chứng minh hiệu ứng can thiệp hay bảo đảm sẽ tiếp tục đúng khi chế độ đổi.",
        ),
        t(
          "Predictive timing is not causal identification.",
          "Trình tự dự báo không đồng nghĩa nhận dạng nhân quả.",
        ),
      ],
    ],
    t(
      "To forecast April sales on March 31, March sales can enter only if already observed by then; an April index released in May cannot. A model fit with that index overstates available information.",
      "Để dự báo doanh số tháng Tư vào ngày 31/3, chỉ dùng doanh số tháng Ba nếu đã có lúc đó; chỉ số tháng Tư công bố tháng Năm không thể dùng. Khớp mô hình bằng chỉ số đó sẽ đánh giá quá cao thông tin thực có.",
    ),
    [
      t(
        "If an extra predictor improves rolling forecast accuracy, does changing that predictor necessarily change the outcome?",
        "Nếu thêm biến giúp dự báo cuốn chiếu tốt hơn, tác động vào biến đó có nhất thiết làm kết quả đổi không?",
      ),
      t(
        "No. It can be a leading indicator without causing the outcome. A causal claim needs separate identifying evidence.",
        "Không. Biến có thể chỉ báo sớm nhưng không gây ra kết quả. Kết luận nhân quả cần bằng chứng nhận dạng riêng.",
      ),
    ],
    t(
      "Establish release timing, compare benchmark forecasts, then examine dynamics and causal limitations.",
      "Xác định lịch công bố, so với dự báo mốc, rồi xét động lực và giới hạn nhân quả.",
    ),
    source(
      "Hanck et al., Introduction to Econometrics with R, Chapters 14–15",
      "https://www.econometrics-with-r.org/",
    ),
  ),
};
