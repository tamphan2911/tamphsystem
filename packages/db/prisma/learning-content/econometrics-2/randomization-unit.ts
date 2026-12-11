import { check, theory } from "../textbook-path/basic-data-statistics";
import { p, type Passage } from "../textbook-path/model";
import { counterfactualFigureId, randomizationKey } from "./randomization-data";
import {
  advancedEconometricsUnit,
  econometricsTwoMaterials,
  potentialOutcomesChapter,
} from "./model";

const passage = (name: string, anchor: string): Passage => [
  `Cunningham, Ch. 3: ${name}`,
  `${potentialOutcomesChapter}#${anchor}`,
];
const title = p(
  "Potential outcomes and randomized assignment",
  "Kết quả tiềm năng và phân bổ ngẫu nhiên",
);

function lab(lang: 0 | 1) {
  const locale = lang ? "vi" : "en";
  return [
    p(
      "## Compare two assignment rules for the same shops\n\nA fictional marketplace studies whether offering a fixed promotion code changes the number of online orders over the next week. The eight shops and both potential outcomes are deliberately simulated. In real data a row would give only the realized outcome. The policy contrast is offer versus no offer; no claim about the effect of redemption is being made.",
      "## So sánh hai quy tắc phân bổ cho cùng các cửa hàng\n\nMột sàn giả lập muốn biết cấp một mã khuyến mãi cố định có làm thay đổi số đơn trực tuyến trong tuần kế tiếp không. Tám cửa hàng và cả hai kết quả tiềm năng đều được mô phỏng. Trong dữ liệu thật, mỗi dòng chỉ có kết quả thực tế. Phép so là cấp mã với không cấp mã, không phải tác động của việc khách sử dụng mã.",
    )[lang],
    p(
      `Place [the shop CSV](${econometricsTwoMaterials}/shop-promotion-design.csv) beside the [R starter script](${econometricsTwoMaterials}/randomization-starter-${locale}.r). In RStudio, open the script and set the working directory to its folder with Session → Set Working Directory → To Source File Location. Run the setup block, fill in the two marked functions, then run the verification blocks. Only base R is required.\n\nColumns \`y0\` and \`y1\` are order counts without and with the offer. \`block\` is shop demand measured before the offer. \`volunteer_offer\` assigns the offer to the high-demand shops; \`lottery_offer\` is one possible complete lottery with four shops assigned an offer.`,
      `Đặt [CSV cửa hàng](${econometricsTwoMaterials}/shop-promotion-design.csv) cạnh [tệp R khởi đầu](${econometricsTwoMaterials}/randomization-starter-${locale}.r). Trong RStudio, mở tệp và đặt thư mục làm việc về thư mục chứa mã bằng Session → Set Working Directory → To Source File Location. Chạy khối chuẩn bị, hoàn thành hai hàm đã đánh dấu rồi chạy các khối kiểm tra. Chỉ cần R cơ bản, không phải cài thêm gói.\n\nHai cột \`y0\` và \`y1\` là số đơn khi không cấp và khi cấp mã. \`block\` là nhóm nhu cầu đo trước khi cấp mã. \`volunteer_offer\` cấp mã cho nhóm nhu cầu cao; \`lottery_offer\` là một kết quả có thể có khi bốc ngẫu nhiên bốn cửa hàng để cấp mã.`,
    )[lang],
    p(
      "1. Compute the mean of Y(1) − Y(0) for all eight shops and for shops that would volunteer. Construct the realized outcome under each rule. In the voluntary comparison, reconcile the observed gap to the effect for volunteers and their difference in untreated outcomes.\n2. For the lottery, enumerate the assignments of four offers among eight shops. Holding the observed outcomes fixed under Fisher's sharp null, recompute the treated-minus-control difference and count the results at least as extreme in absolute value as the observed difference. Include ties.\n3. As a separate design check, suppose the protocol instead required two offers per demand group. The realized assignment fits that rule as well, but the set of possible assignments changes. Recompute the exact test using only eligible assignments. Explain why the two tests use different reference distributions, and why the rule must be chosen before looking at the p-values.",
      "1. Tính trung bình Y(1) − Y(0) cho cả tám cửa hàng và riêng nhóm sẽ tự đăng ký. Lập kết quả thực tế theo từng quy tắc. Với phép so theo đăng ký, tách chênh lệch quan sát thành tác động của nhóm đăng ký và chênh lệch kết quả nếu cả hai nhóm đều không được cấp mã.\n2. Với cách bốc thăm, liệt kê các cách chọn bốn trong tám cửa hàng. Theo giả thuyết không có tác động đối với bất kỳ cửa hàng nào của Fisher, giữ nguyên kết quả quan sát và tính lại chênh lệch trung bình cho mỗi cách phân bổ. Đếm kết quả có trị tuyệt đối ít nhất bằng chênh lệch đã quan sát, tính cả trường hợp bằng.\n3. Để so hai thiết kế, giả sử quy trình khác quy định mỗi nhóm nhu cầu phải có đúng hai cửa hàng được cấp mã. Cách phân bổ đã quan sát cũng thỏa điều kiện này, nhưng tập các cách phân bổ có thể xảy ra sẽ khác. Tính lại kiểm định chỉ với các cách hợp lệ. Giải thích vì sao hai phân phối tham chiếu khác nhau và vì sao phải chọn quy tắc trước khi xem giá trị p.",
    )[lang],
    "::reading-answer",
    p(
      `[Worked R script](${econometricsTwoMaterials}/randomization-solution-${locale}.r). The known finite-population ATE is 2 more orders, and the volunteer ATT is 1. The voluntary gap is 9 orders: 1 of effect for volunteers plus an 8-order difference in untreated outcomes. This particular lottery yields 3 orders. Under the sharp null, 26 of the 70 complete assignments have an absolute gap at least 3 (p ≈ 0.371). Under the alternative protocol with two per demand group, 2 of 36 do so (p ≈ 0.056). Neither calculation is a probability that the null is true. Choose the reference distribution by the actual design, not the smaller p-value. The simulation's known effects are not recoverable for each shop in a real trial.`,
      `[Tệp R lời giải](${econometricsTwoMaterials}/randomization-solution-${locale}.r). Tác động trung bình đã biết trên tám cửa hàng (ATE) là tăng 2 đơn. Tác động trung bình với nhóm đăng ký (ATT) là tăng 1 đơn. Chênh lệch quan sát khi tự đăng ký là 9 đơn: 1 đơn do tác động với nhóm đăng ký và 8 đơn do chênh lệch kết quả giữa hai nhóm nếu không cấp mã. Lần bốc thăm đã cho có chênh lệch 3 đơn. Theo giả thuyết không với mọi cửa hàng, 26/70 cách bốc có chênh lệch tuyệt đối ít nhất bằng 3 (p ≈ 0,371). Nếu dùng quy trình hai cửa hàng mỗi nhóm nhu cầu, có 2/36 cách như vậy (p ≈ 0,056). Cả hai giá trị p đều không phải xác suất giả thuyết không đúng. Phải dùng phân phối theo đúng thiết kế, không chọn theo giá trị p nhỏ hơn. Trong thí nghiệm thật, không quan sát được tác động riêng của từng cửa hàng như trong mô phỏng.`,
    )[lang],
    "::end-reading-answer",
  ].join("\n\n");
}

export const randomizationUnit = advancedEconometricsUnit(
  {
    moduleId: randomizationKey,
    introKey: "introduction",
    coreKeys: [],
    bookRange: p(
      "Cunningham, Chapter 3, §§3.1–3.5 and 3.7. Chapter 1 gives the design-based motivation.",
      "Cunningham, chương 3, mục 3.1–3.5 và 3.7. Chương 1 giải thích vì sao cần chú ý thiết kế nghiên cứu.",
    ),
    map: p(
      "Start with the intervention and target population. Define the two potential outcomes and separate the estimand from what the data identify. Study voluntary selection, then derive how the assignment protocol supports a comparison and an exact test.",
      "Bắt đầu từ can thiệp và tổng thể cần nghiên cứu. Xác định hai kết quả tiềm năng và tách đại lượng muốn ước lượng khỏi điều dữ liệu có thể xác định. Xem hệ quả của tự đăng ký, rồi giải thích quy trình phân bổ cho phép so sánh và kiểm định chính xác như thế nào.",
    ),
    concepts: [
      theory(
        "specify-the-causal-question",
        "introduction",
        p(
          "Choose the causal question before the estimator",
          "Xác định câu hỏi nhân quả trước khi chọn cách ước lượng",
        ),
        passage(
          "prediction versus causal inference",
          "traditional-prediction-versus-causal-inference",
        ),
        p(
          "Identify the contrast between predicting an outcome and predicting what would change under an intervention.",
          "Tìm điểm khác nhau giữa dự đoán kết quả và dự đoán kết quả sẽ đổi thế nào nếu can thiệp.",
        ),
        [
          "Specify the intervention, comparison, and follow-up",
          "Xác định can thiệp, phương án đối chiếu và thời gian theo dõi",
          "A causal question compares two specified strategies for the same target units. State who is eligible, what action changes, which alternative is the reference, the outcome and its unit, and when it is measured. Offering access, receiving a service, and using it are different interventions. A credible answer to one question does not automatically answer the others.",
          "Câu hỏi nhân quả so hai phương án được xác định rõ trên cùng các đối tượng cần nghiên cứu. Hãy nêu ai đủ điều kiện, hành động nào thay đổi, phương án nào dùng để đối chiếu, kết quả đo bằng gì và đo khi nào. Được cấp quyền, được cung cấp dịch vụ và thực sự sử dụng là các can thiệp khác nhau. Trả lời tốt một câu hỏi không có nghĩa đã trả lời các câu còn lại.",
        ],
        [
          "Estimand, identification, and estimation",
          "Đại lượng cần ước lượng, nhận diện và ước lượng",
          "An estimand is the quantity the question targets. Identification asks whether the design, observed information and assumptions tie that target to an observable comparison or a known assignment distribution. Estimation applies a rule to the data. A larger sample can make a comparison more precise without fixing a design that targets the wrong quantity. Predictive accuracy alone does not establish identification.",
          "Đại lượng cần ước lượng là đích của câu hỏi. Nhận diện hỏi thiết kế, dữ liệu quan sát và giả định có nối được đại lượng đó với một phép so sánh quan sát được hoặc một quy luật phân bổ đã biết hay không. Ước lượng là áp dụng một quy tắc vào dữ liệu. Mẫu lớn có thể làm phép so chính xác hơn nhưng không sửa được thiết kế đang nhắm sai đại lượng. Dự đoán tốt không đủ để nhận diện tác động.",
        ],
      ),
      theory(
        "potential-outcomes",
        "specify-the-causal-question",
        p(
          "Define potential outcomes, ATE and ATT",
          "Định nghĩa kết quả tiềm năng, ATE và ATT",
        ),
        passage("potential outcomes and average effects", "potential-outcomes"),
        p(
          "Follow the change from individual effects to an average and identify what is never observed jointly.",
          "Theo dõi cách chuyển từ tác động cá thể sang tác động trung bình, và xác định hai đại lượng nào không thể quan sát đồng thời.",
        ),
        [
          "One realized result and one counterfactual",
          "Một kết quả thực tế và một kết quả phản thực",
          `For a binary intervention, Yᵢ(1) and Yᵢ(0) are outcomes for unit i under the two alternatives at the same follow-up point. The individual effect is Yᵢ(1) − Yᵢ(0). If Dᵢ is the implemented assignment, the realized value is Yᵢ = DᵢYᵢ(1) + (1 − Dᵢ)Yᵢ(0) under consistent treatment definitions and no interference. A before value is measured in a different period; it is not automatically the missing Yᵢ(0).\n\n::reading-figure ${counterfactualFigureId}`,
          `Với can thiệp có hai phương án, Yᵢ(1) và Yᵢ(0) là kết quả của đối tượng i theo từng phương án tại cùng mốc theo dõi. Tác động cá thể là Yᵢ(1) − Yᵢ(0). Nếu Dᵢ là phương án đã thực hiện, kết quả quan sát là Yᵢ = DᵢYᵢ(1) + (1 − Dᵢ)Yᵢ(0), khi can thiệp được định nghĩa nhất quán và không ảnh hưởng chéo. Số đo trước can thiệp thuộc kỳ khác; không thể mặc nhiên lấy nó làm Yᵢ(0) còn thiếu.\n\n::reading-figure ${counterfactualFigureId}`,
        ],
        [
          "Whose effects are averaged?",
          "Đang lấy trung bình tác động của ai?",
          "ATE averages individual effects across all target units. ATT averages across the units that actually received treatment under the assignment of interest. These can differ when effects vary and the treated units are not representative. For a fixed study sample the sample ATE is a finite average; carrying it to another population requires support about selection, context and effect variation.",
          "ATE là trung bình tác động cá thể trên mọi đối tượng thuộc tổng thể đích. ATT chỉ lấy trung bình trên nhóm đã nhận can thiệp theo cơ chế phân bổ đang xét. Hai giá trị có thể khác nếu tác động không giống nhau và nhóm nhận can thiệp không đại diện. ATE trong một mẫu cố định là trung bình hữu hạn; muốn áp dụng cho tổng thể khác cần căn cứ về cách chọn đối tượng, bối cảnh và mức khác nhau của tác động.",
        ],
      ),
      theory(
        "selection-and-assumptions",
        "potential-outcomes",
        p(
          "Decompose selection bias and check treatment assumptions",
          "Tách sai lệch do chọn nhóm và kiểm tra giả định can thiệp",
        ),
        passage(
          "causal effects and selection bias",
          "decomposing-a-correlation-into-causal-effects-and-bias",
        ),
        p(
          "Write the observed difference as ATT plus a contrast of untreated potential outcomes.",
          "Viết chênh lệch quan sát dưới dạng ATT cộng chênh lệch của hai nhóm nếu đều không can thiệp.",
        ),
        [
          "What the observed group gap contains",
          "Chênh lệch quan sát gồm những gì?",
          "The observed mean difference is E[Y | D = 1] − E[Y | D = 0]. Add and subtract E[Y(0) | D = 1]. Under consistency, the result is ATT + {E[Y(0) | D = 1] − E[Y(0) | D = 0]}. The term in braces asks whether the groups would differ even without treatment. If volunteers start with higher demand, their larger untreated outcomes can make the raw gap bigger than the effect. The bias term generally contains an unobserved counterfactual; do not estimate it by subtracting an arbitrary baseline from the outcome.",
          "Chênh lệch quan sát là E[Y | D = 1] − E[Y | D = 0]. Cộng rồi trừ E[Y(0) | D = 1]. Theo giả định nhất quán, kết quả bằng ATT + {E[Y(0) | D = 1] − E[Y(0) | D = 0]}. Phần trong ngoặc nhọn hỏi hai nhóm có khác nhau ngay cả khi không can thiệp không. Nếu nhóm đăng ký vốn có nhu cầu cao hơn, chênh lệch quan sát có thể lớn hơn tác động. Thành phần sai lệch thường chứa kết quả phản thực không quan sát được; không thể lấy một số đo gốc bất kỳ trừ đi để tính thành phần đó.",
        ],
        [
          "Well-defined treatment and no interference",
          "Can thiệp rõ ràng và không ảnh hưởng chéo",
          "The stable unit treatment value assumption (SUTVA) rules out outcome-relevant hidden versions of the treatment and interference between units for this simple notation. If shops share a customer pool and offering one shop a promotion diverts another shop's orders, the latter outcome can depend on both assignments. If the protocol offers different promotion values under the same label, define which version or policy is being compared. Randomization does not automatically solve either problem.",
          "Giả định SUTVA cho cách viết đơn giản này loại trừ các phiên bản can thiệp chưa phân biệt nhưng ảnh hưởng đến kết quả, và loại trừ ảnh hưởng chéo giữa các đối tượng. Nếu các cửa hàng chung nhóm khách và mã của một cửa hàng làm khách chuyển đơn từ nơi khác, kết quả ở cửa hàng kia phụ thuộc cả hai cách phân bổ. Nếu cùng nhãn khuyến mãi nhưng giá trị mã khác nhau, cần định nghĩa đang so phiên bản hay chính sách nào. Bốc thăm không tự giải quyết hai vấn đề đó.",
        ],
      ),
      theory(
        "assignment-mechanism",
        "selection-and-assumptions",
        p(
          "Use the assignment protocol to justify the comparison",
          "Dựa vào quy trình phân bổ để giải thích phép so sánh",
        ),
        passage("what randomization balances", "randomization"),
        p(
          "Identify the aspects balanced over possible assignments, not necessarily in any one realized draw.",
          "Xác định đại lượng cân bằng khi xét các lần phân bổ có thể xảy ra, không nhất thiết cân bằng ở lần đã quan sát.",
        ),
        [
          "Complete randomization and blocking",
          "Phân bổ ngẫu nhiên hoàn toàn và phân bổ theo khối",
          "In complete randomization, every assignment of a fixed number of treated units is equally likely. With a fixed sample, each treatment arm is a random subset, giving an unbiased treated-minus-control estimate of the sample ATE over all such assignments. A single draw can still show baseline imbalances. In a blocked experiment, assignment is randomized within pre-specified groups, often to improve precision or ensure representation. Weight block-level effects by block size for the sample ATE; a pooled difference can target a different contrast when treatment fractions vary by block.",
          "Trong phân bổ ngẫu nhiên hoàn toàn, mọi cách chọn một số đối tượng cố định để nhận can thiệp đều có xác suất như nhau. Với mẫu cố định, mỗi nhánh là một tập con ngẫu nhiên; xét qua mọi lần phân bổ, chênh lệch trung bình là ước lượng không chệch của ATE trong mẫu. Một lần bốc vẫn có thể lệch về đặc điểm ban đầu. Khi phân bổ theo khối, bốc thăm riêng trong các nhóm lập từ trước, thường để tăng độ chính xác hoặc bảo đảm mỗi nhóm có đại diện. Để lấy ATE mẫu, gộp tác động trong khối theo trọng số cỡ khối. Nếu tỷ lệ nhận can thiệp khác nhau giữa các khối, phép so gộp trực tiếp có thể nhắm đại lượng khác.",
        ],
        [
          "Assignment is not receipt, and it does not fix attrition",
          "Được phân vào nhóm không đồng nghĩa với thực sự nhận can thiệp",
          "When attendance or take-up differs from assigned status, retain units in their assigned arms to estimate the effect of the offer (intention to treat), provided outcome observation is appropriately handled. Comparing users with nonusers can reintroduce self-selection. Unequal outcome loss can undermine the original comparison if the remaining groups are not comparable. Document attrition by arm, baseline balance and deviations from the protocol; do not redraw until the balance looks attractive.",
          "Nếu mức tham gia thực tế khác phân bổ, vẫn so theo nhóm được phân ban đầu để ước lượng tác động của việc được mời hoặc được cấp (intention to treat), với điều kiện xử lý phù hợp việc thiếu kết quả. So người sử dụng với người không sử dụng có thể đưa sai lệch do tự lựa chọn trở lại. Nếu mất dấu kết quả khác nhau giữa các nhóm, phần còn lại có thể không còn so sánh được. Hãy báo mất dấu theo nhóm, mức cân bằng ban đầu và sai khác so với quy trình; không bốc lại chỉ để bảng cân bằng trông đẹp.",
        ],
      ),
      theory(
        "randomization-inference",
        "assignment-mechanism",
        p(
          "Run an exact Fisher test under the design",
          "Kiểm định Fisher chính xác theo thiết kế",
        ),
        passage("randomization inference", "randomization-inference"),
        p(
          "Trace the steps from the sharp null to the exact two-sided p-value.",
          "Theo dõi từ giả thuyết không với từng đối tượng đến giá trị p hai phía chính xác.",
        ),
        [
          "Why the sharp null makes all assignments computable",
          "Vì sao giả thuyết không với mọi đối tượng cho phép tính mọi phương án?",
          "Fisher's sharp null says Yᵢ(1) = Yᵢ(0) for every unit, not merely that the mean effect is zero. If that null holds, every alternative assignment would produce the same outcome for each unit, though the treated and control means can change as labels move. Hold outcomes fixed; enumerate or sample assignments permitted by the real protocol and recompute a prespecified statistic. When the allowed assignments are equally likely, an exact two-sided p-value for a difference in means is the fraction with absolute statistic at least as large as observed.",
          "Giả thuyết không của Fisher ở đây nói Yᵢ(1) = Yᵢ(0) với từng đối tượng, không chỉ nói trung bình tác động bằng 0. Nếu giả thuyết đúng, mỗi đối tượng có cùng kết quả ở mọi phương án phân bổ, dù trung bình hai nhóm đổi khi chuyển nhãn. Giữ nguyên kết quả; liệt kê hoặc lấy mẫu từ các phương án đúng quy trình rồi tính lại thống kê đã chọn trước. Khi mọi phương án hợp lệ có xác suất bằng nhau, p hai phía chính xác cho chênh lệch trung bình là tỷ lệ phương án có trị tuyệt đối của thống kê ít nhất bằng mức đã quan sát.",
        ],
        [
          "A p-value tests a null under the protocol",
          "Giá trị p đánh giá giả thuyết theo quy trình phân bổ",
          "The same observed statistic can be common under one assignment rule and unusual under another. A small p-value is evidence against the sharp null under the stated design, not a measure of effect size or the probability that the null is true. A large p-value is not proof of no effect. For blocked designs keep each block's assignment count fixed; for cluster randomization reassign clusters rather than individual observations.",
          "Cùng một thống kê quan sát có thể thường gặp theo quy tắc này nhưng hiếm theo quy tắc khác. Giá trị p nhỏ là bằng chứng chống lại giả thuyết không theo thiết kế đã nêu, không đo độ lớn tác động hay xác suất giả thuyết đúng. Giá trị p lớn không chứng minh không có tác động. Với thiết kế theo khối, giữ số được phân trong từng khối; nếu bốc thăm theo cụm, phân lại cả cụm thay vì từng quan sát.",
        ],
      ),
    ],
    review: [
      check(
        "Can the outcome observed last month substitute for this month's untreated potential outcome?",
        "Có thể dùng kết quả quan sát tháng trước thay cho kết quả tiềm năng khi không can thiệp tháng này không?",
        "Not without another assumption about what would change over time. The counterfactual refers to the same unit at the same follow-up point.",
        "Không, trừ khi có thêm giả định về thay đổi theo thời gian. Kết quả phản thực nói về cùng đối tượng ở cùng mốc theo dõi.",
      ),
      check(
        "In a voluntary program, which term distinguishes the observed gap from the ATT?",
        "Với chương trình tự đăng ký, thành phần nào phân biệt chênh lệch quan sát với ATT?",
        "It is the difference between the two groups' mean untreated potential outcomes, not the gap in the observed mixture of outcomes.",
        "Đó là chênh lệch giữa hai nhóm về trung bình kết quả tiềm năng khi không can thiệp, không phải chênh lệch của các kết quả thực tế đã trộn hai phương án.",
      ),
      check(
        "Does a baseline difference in one valid lottery prove the assignment was not random?",
        "Một lần bốc thăm đúng quy trình nhưng có chênh lệch ban đầu có chứng minh phân bổ không ngẫu nhiên không?",
        "No. Balance is a property of the assignment distribution. Inspect the protocol and the magnitude of the imbalance without discarding a valid draw solely for its outcome.",
        "Không. Cân bằng là tính chất khi xét phân phối các lần phân bổ. Kiểm tra quy trình và mức chênh lệch, không loại một lần bốc hợp lệ chỉ vì kết quả bốc.",
      ),
      check(
        "Does a sharp null of no effect for any unit equal a null of zero average effect?",
        "Giả thuyết không có tác động với từng đối tượng có giống giả thuyết trung bình tác động bằng 0 không?",
        "No. Positive and negative effects may cancel to a zero average; the sharp null sets each effect to zero.",
        "Không. Tác động dương và âm có thể triệt tiêu để trung bình bằng 0; giả thuyết sắc đặt từng tác động bằng 0.",
      ),
    ],
    reviewLinks: [
      passage(
        "stable unit treatment value assumption",
        "stable-unit-treatment-value-assumption",
      ),
      passage("randomization inference", "randomization-inference"),
    ],
    practiceSource: p(
      "Check which assumptions concern outcomes and which concern assignment.",
      "Phân biệt giả định về kết quả và giả định về cách phân bổ.",
    ),
  },
  title,
  [
    p(
      "Define a causal estimand, distinguish ATE and ATT, and separate effect from baseline selection.",
      "Xác định đại lượng nhân quả, phân biệt ATE với ATT và tách tác động khỏi sai lệch do chọn nhóm.",
    ),
    p(
      "Explain what a lottery identifies and flag hidden treatment versions, interference, noncompliance and attrition.",
      "Giải thích bốc thăm giúp nhận diện đại lượng nào và nhận ra phiên bản can thiệp khác nhau, ảnh hưởng chéo, không tuân thủ và mất dấu.",
    ),
    p(
      "Run a design-consistent exact test in base R.",
      "Chạy kiểm định chính xác theo đúng thiết kế bằng R cơ bản.",
    ),
  ],
  {
    key: "audit-promotion-assignment",
    title: p(
      "Compare selection and a lottery in R",
      "So sánh tự đăng ký với bốc thăm bằng R",
    ),
    body: p(lab(0), lab(1)),
    minutes: 55,
  },
);
