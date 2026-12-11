import { check, theory } from "../textbook-path/basic-data-statistics";
import { p, type Passage } from "../textbook-path/model";
import { overlapChapter, overlapFigureId, overlapKey } from "./overlap-data";
import { advancedEconometricsUnit, econometricsTwoMaterials } from "./model";

const passage = (label: string, anchor: string): Passage => [
  `Cunningham, Ch. 5: ${label}`,
  `${overlapChapter}#${anchor}`,
];
const title = p(
  "Unconfoundedness, overlap, and observational adjustment",
  "Giả định không còn nhiễu, vùng chồng lấp và điều chỉnh dữ liệu quan sát",
);

function lab(lang: 0 | 1) {
  const locale = lang ? "vi" : "en";
  return [
    p(
      "## Compare two target populations on the same data\n\nA fictional marketplace offers a promotion preferentially to high-demand shops. One row describes one shop; demand is measured before the offer, and orders are the count in the next week. The constructed example assumes exchangeability within demand groups and heterogeneous effects. Those are teaching assumptions, not claims about a real platform.",
      "## So hai tổng thể đích trên cùng dữ liệu\n\nMột sàn giả lập ưu tiên cấp mã khuyến mãi cho cửa hàng có nhu cầu cao. Mỗi dòng là một cửa hàng; nhu cầu được đo trước khi cấp mã, còn kết quả là số đơn trong tuần sau. Ví dụ giả định các cửa hàng có thể so sánh trong cùng nhóm nhu cầu và tác động khác nhau giữa hai nhóm. Đây là giả định của bài luyện tập, không phải kết luận về một sàn thật.",
    )[lang],
    p(
      `Put the [shop CSV](${econometricsTwoMaterials}/shop-promotion-overlap.csv) beside the [R starter](${econometricsTwoMaterials}/overlap-starter-${locale}.r). Open it in RStudio and choose Session → Set Working Directory → To Source File Location. Use base R. Inspect the group-count table before computing any adjusted coefficient.`,
      `Đặt [CSV cửa hàng](${econometricsTwoMaterials}/shop-promotion-overlap.csv) cạnh [tệp R khởi đầu](${econometricsTwoMaterials}/overlap-starter-${locale}.r). Mở tệp trong RStudio và chọn Session → Set Working Directory → To Source File Location. Chỉ cần R cơ bản. Xem bảng số cửa hàng theo nhóm trước khi tính hệ số đã điều chỉnh.`,
    )[lang],
    p(
      "1. Compute the raw gap and the two within-demand contrasts. Average the contrasts once using all shops' group shares (ATE) and once using recipients' group shares (ATT). Reproduce the ATT by matching each recipient to the mean of all controls in its demand group, allowing controls to be reused.\n2. Estimate the propensity score as the offer share within each demand group. Compute normalized inverse-probability estimates for ATE and ATT. Compare the high-demand shares before and after weighting, and compute effective sample size within each weighted arm. Identify the observations carrying the largest weights.\n3. Fit an outcome model with an offer-by-demand interaction. Predict under each offer status for each row and standardize to the full population or recipients. Compare with the single offer coefficient from the additive model.\n4. Remove the two untreated high-demand shops on a copy. Your routines must refuse the unsupported full-target estimates. Report the low-demand effect with its new target and explain where a regression number would require extrapolation.",
      "1. Tính chênh lệch gộp và hai chênh lệch trong nhóm nhu cầu. Lấy trung bình theo tỷ trọng nhóm trong toàn bộ cửa hàng (ATE), rồi theo tỷ trọng trong nhóm được cấp mã (ATT). Tính lại ATT bằng cách ghép mỗi cửa hàng được cấp với trung bình của mọi đối chứng cùng nhóm nhu cầu; một đối chứng có thể được dùng nhiều lần.\n2. Ước lượng xác suất được cấp mã bằng tỷ lệ nhận mã trong mỗi nhóm nhu cầu. Tính ATE và ATT với trọng số xác suất nghịch đảo, có chuẩn hóa theo nhóm. So tỷ lệ cửa hàng nhu cầu cao trước và sau đặt trọng số, rồi tính cỡ mẫu hiệu dụng trong từng nhánh. Chỉ ra các quan sát có trọng số lớn nhất.\n3. Khớp mô hình kết quả có tương tác giữa việc cấp mã và nhóm nhu cầu. Dự đoán mỗi dòng theo hai trạng thái rồi lấy trung bình trên mọi cửa hàng hoặc chỉ nhóm được cấp. So với hệ số cấp mã duy nhất trong mô hình không có tương tác.\n4. Trên bản sao, bỏ hai cửa hàng nhu cầu cao không nhận mã. Các hàm phải từ chối ước lượng toàn bộ tổng thể đích khi thiếu đối chứng. Báo tác động cho nhóm nhu cầu thấp, ghi rõ đích đã đổi và chỉ ra hồi quy sẽ phải ngoại suy ở đâu.",
    )[lang],
    "::reading-answer",
    p(
      `[Worked R script](${econometricsTwoMaterials}/overlap-solution-${locale}.r). The two observed contrasts are 2 and 8 orders. The raw gap is about 13.02 orders; ATE is 5.00 and ATT is 6.67. The propensity scores are 0.25 and 0.875. In ATE weighting, the two high-demand controls each get weight 8; together they represent half the weighted control population. Its effective sample size drops from 14 to about 6.86. The ATT weighting aligns both arms to the recipients' high-demand share of 14/18. Exact matching and the normalized ATT weights agree here because both reuse all exact-stratum controls. The additive slope is 4.21, not the population-weighted ATE. Removing the high-demand controls leaves both the full ATE and ATT unsupported, while the low-demand contrast remains 2 for a narrower population.`,
      `[Tệp R lời giải](${econometricsTwoMaterials}/overlap-solution-${locale}.r). Hai chênh lệch trong nhóm là 2 và 8 đơn. Chênh lệch gộp khoảng 13,02 đơn; ATE là 5,00 và ATT là 6,67. Xác suất được cấp mã theo hai nhóm là 0,25 và 0,875. Khi đặt trọng số cho ATE, mỗi đối chứng nhu cầu cao có trọng số 8; hai cửa hàng này đại diện cho nửa nhóm đối chứng đã đặt trọng số. Cỡ mẫu hiệu dụng của nhóm đối chứng giảm từ 14 xuống khoảng 6,86. Trọng số ATT đưa tỷ lệ nhu cầu cao của hai nhánh về tỷ lệ 14/18 của nhóm được cấp. Ghép chính xác và trọng số ATT cho cùng kết quả ở đây vì đều dùng lại mọi đối chứng trong nhóm phù hợp. Hệ số không tương tác là 4,21, không phải ATE theo tỷ trọng tổng thể. Khi bỏ đối chứng nhu cầu cao, dữ liệu không còn đủ để ước lượng ATE và ATT toàn bộ, còn chênh lệch ở nhóm nhu cầu thấp vẫn là 2 cho đích hẹp hơn.`,
    )[lang],
    "::end-reading-answer",
  ].join("\n\n");
}

export const overlapUnit = advancedEconometricsUnit(
  {
    moduleId: overlapKey,
    introKey: "introduction",
    coreKeys: [],
    bookRange: p(
      "Cunningham, Chapter 5, §§5.3–5.6 and 5.8–5.9: identification, support, matching, weighting and regression.",
      "Cunningham, chương 5, mục 5.3–5.6 và 5.8–5.9: nhận diện, vùng chồng lấp, ghép cặp, đặt trọng số và hồi quy.",
    ),
    map: p(
      "Use a defensible covariate set and define whose effect you want. Inspect overlap, then compare estimators using the same target and report where the data cannot support it.",
      "Chọn tập biến nền có căn cứ và xác định tác động đối với ai. Kiểm tra vùng chồng lấp, rồi so các cách ước lượng trên cùng tổng thể đích và nói rõ phần dữ liệu không đủ hỗ trợ.",
    ),
    concepts: [
      theory(
        "conditional-exchangeability",
        "introduction",
        p(
          "State the identification assumptions before fitting",
          "Nêu giả định nhận diện trước khi khớp mô hình",
        ),
        passage("identification assumptions", "identification-assumptions"),
        p(
          "Distinguish the assumptions for ATE from the conditions needed to identify the missing untreated mean for ATT.",
          "Phân biệt giả định cho ATE với điều kiện để nhận diện trung bình không can thiệp còn thiếu trong ATT.",
        ),
        [
          "Conditional exchangeability is an assumption",
          "Khả năng so sánh có điều kiện là một giả định",
          "Unconfoundedness means that within the chosen pre-treatment covariates X, assignment is independent of both potential outcomes. Conditional mean exchangeability is sufficient for identifying mean effects. With consistency and overlap, each observed arm's within-X mean can stand in for its potential-outcome mean. Justify X with the assignment process and the causal graph. Balance on X is a diagnostic, not a test that unmeasured confounders are absent.",
          "Giả định không còn nhiễu nói rằng trong từng mức của tập biến trước can thiệp X đã chọn, việc phân bổ độc lập với hai kết quả tiềm năng. Để nhận diện tác động trung bình, có thể dùng giả định yếu hơn về khả năng so sánh trung bình có điều kiện. Nếu có tính nhất quán và chồng lấp, trung bình quan sát của từng nhánh trong cùng X đại diện được cho trung bình tiềm năng tương ứng. Hãy giải thích tập X dựa vào cách phân bổ và đồ thị nhân quả. Cân bằng theo X giúp chẩn đoán, không kiểm định được việc còn biến nhiễu chưa đo hay không.",
        ],
        [
          "The population supplies the weights",
          "Tổng thể đích quyết định trọng số",
          "The ATE averages the conditional effects in the target population. The ATT averages them among recipients. For ATT, their mean treated outcome is already observed; only the untreated counterfactual mean must be recovered. Identification can therefore use conditional mean exchangeability for Y(0), with available controls wherever recipients occur. Do not demand untreated comparisons outside the recipients' support solely to compute ATT.",
          "ATE lấy trung bình các tác động theo nhóm trên tổng thể đích. ATT lấy trung bình trên nhóm đã nhận can thiệp. Với ATT, trung bình khi nhận của nhóm đó đã quan sát được; chỉ còn phải tìm trung bình phản thực nếu họ không nhận. Vì vậy có thể nhận diện bằng giả định so sánh được trung bình Y(0) sau khi điều chỉnh và có đối chứng ở mọi mức X của người nhận. Không cần đòi nhóm đối chứng ở những mức X không có người nhận chỉ để tính ATT.",
        ],
      ),
      theory(
        "common-support",
        "conditional-exchangeability",
        p(
          "Check where comparisons are actually available",
          "Kiểm tra ở đâu có dữ liệu để so sánh",
        ),
        passage("common support", "common-support"),
        p(
          "Read which groups have weak support and which have no comparison at all.",
          "Xem nhóm nào ít dữ liệu đối chiếu và nhóm nào không có đối chiếu.",
        ),
        [
          "Positivity is distinct from a large sample",
          "Điều kiện có cả hai nhánh khác với cỡ mẫu lớn",
          "For an ATE, every target covariate pattern needs a positive probability of either treatment state. In sample data inspect cell counts, propensity overlaps and extreme weights. A structurally unavailable treatment state and a rare observed cell are different; both deserve reporting. Distinguish the population assumption from a finite-sample diagnostic. A fitted probability between zero and one does not create observations in an empty cell.",
          "Để nhận diện ATE, ở mỗi kiểu đặc trưng trong tổng thể đích cần có xác suất dương cho cả hai trạng thái can thiệp. Trong mẫu, kiểm tra số lượt từng ô, vùng giao nhau của xác suất nhận can thiệp và trọng số quá lớn. Một trạng thái không thể xảy ra theo chính sách khác với trạng thái có thể xảy ra nhưng hiếm trong mẫu; cần nêu cả hai. Phân biệt giả định ở tổng thể với chẩn đoán từ mẫu hữu hạn. Xác suất dự đoán nằm giữa 0 và 1 không tạo thêm quan sát vào ô trống.",
        ],
        [
          "Restricting support changes the estimand",
          "Giới hạn vùng so sánh làm đổi tổng thể đích",
          `Trimming or restricting to supported strata can be defensible, but the estimate then describes the retained population. Report who was removed and why, and do not carry the result back to unsupported units without another assumption.\n\n::reading-figure ${overlapFigureId}`,
          `Cắt bớt quan sát hoặc chỉ dùng các nhóm có đối chiếu có thể hợp lý, nhưng kết quả khi đó chỉ mô tả phần được giữ. Hãy báo đã loại ai và vì sao, không áp kết quả ngược lại cho nhóm thiếu đối chiếu nếu không có giả định khác.\n\n::reading-figure ${overlapFigureId}`,
        ],
      ),
      theory(
        "strata-and-matches",
        "common-support",
        p(
          "Build comparisons within strata or matched sets",
          "So sánh trong nhóm đặc trưng hoặc mẫu đã ghép",
        ),
        passage("subclassification and exact matching", "subclassification"),
        p(
          "Link within-stratum comparisons to the population weights, then compare exact and nearest-neighbor matching.",
          "Nối phép so trong nhóm với trọng số tổng thể, rồi đối chiếu ghép chính xác và ghép láng giềng gần nhất.",
        ),
        [
          "Exact strata preserve like-for-like comparisons",
          "Chia nhóm chính xác để so các đối tượng giống nhau về biến nền",
          "Subtract the control mean from the treated mean within each supported X stratum. Weight by all units' shares for ATE or treated shares for ATT. For ATT, matching recipients to the mean of all controls in each exact stratum gives the same estimate as treated-share subclassification. With more covariates, exact cells can become sparse. Do not treat two distant units as equally comparable just to keep all matches.",
          "Trong mỗi nhóm X có đối chiếu, lấy trung bình nhóm nhận trừ trung bình đối chứng. Tính ATE theo tỷ trọng của cả tổng thể, còn ATT theo tỷ trọng trong nhóm nhận. Khi ghép từng người nhận với trung bình của mọi đối chứng trong cùng nhóm X, ATT bằng phép chia nhóm theo tỷ trọng của người nhận. Nhiều biến nền hơn có thể làm các ô chính xác trở nên thưa. Không nên coi hai đối tượng rất khác nhau là tương đương chỉ để giữ đủ cặp.",
        ],
        [
          "Nearest neighbors need design choices and diagnostics",
          "Ghép láng giềng gần nhất cần quy tắc và chẩn đoán",
          "Define a distance on pre-treatment features or propensity scores, use sensible scales, and decide on replacement, tie handling and the maximum accepted distance (caliper). Replacement can retain better matches but concentrate the estimate on a few controls. Report unmatched units, balance after matching and reuse. A standard error that treats every reused match as independent can be inappropriate; use inference compatible with the matching design.",
          "Chọn khoảng cách trên các đặc trưng trước can thiệp hoặc xác suất nhận; đặt thang phù hợp và quyết định có dùng lại đối chứng không, xử lý khoảng cách trùng ra sao và chấp nhận xa đến mức nào (caliper). Dùng lại đối chứng có thể giữ được cặp tốt hơn nhưng làm ước lượng dựa nhiều vào vài người. Hãy báo số đối tượng không ghép được, mức cân bằng sau ghép và mức dùng lại. Coi mọi cặp có đối chứng dùng lại là độc lập có thể cho sai số chuẩn không phù hợp; chọn cách suy luận theo thiết kế ghép.",
        ],
      ),
      theory(
        "propensity-and-weights",
        "strata-and-matches",
        p(
          "Weight toward the right population",
          "Đặt trọng số theo đúng tổng thể đích",
        ),
        passage(
          "propensity scores and inverse probability weighting",
          "estimation-with-inverse-probability-weighting",
        ),
        p(
          "Trace which probability goes in each arm's denominator and what each weighting rule targets.",
          "Kiểm tra dùng xác suất nào ở mẫu số của mỗi nhánh và quy tắc trọng số nhắm đến ai.",
        ),
        [
          "Weights change the covariate distribution",
          "Trọng số làm đổi phân bố biến nền",
          "The propensity score e(X) is Pr(D = 1 | X). With the true score, conditioning on it balances the distribution of measured X in the population; estimated scores need empirical checks. ATE inverse-probability weights are 1/e(X) for recipients and 1/[1−e(X)] for controls. ATT keeps each recipient at weight one and gives each control e(X)/[1−e(X)]. The lab normalizes weights within each arm before taking the weighted mean.",
          "Điểm xu hướng e(X) là Pr(D = 1 | X), xác suất nhận can thiệp theo X. Dùng điểm thật thì khi giữ e(X) cố định, phân bố X đo được cân bằng trong tổng thể; điểm ước lượng cần kiểm tra lại bằng dữ liệu. Trọng số ATE là 1/e(X) cho nhóm nhận và 1/[1−e(X)] cho đối chứng. Với ATT, mỗi người nhận có trọng số 1, còn mỗi đối chứng có e(X)/[1−e(X)]. Bài lab chuẩn hóa trọng số trong từng nhánh trước khi tính trung bình.",
        ],
        [
          "Check balance and how much information remains",
          "Kiểm tra mức cân bằng và lượng thông tin còn lại",
          "Compare covariate distributions or standardized differences before and after weighting, not merely the score model's prediction accuracy. Tiny probabilities can make a few observations dominate. Report weight ranges and effective sample size per arm: (sum w)² / sum(w²). A cap or exclusion rule changes the weighting or target and should be disclosed. A good balance table does not repair unmeasured confounding.",
          "So phân bố biến nền hoặc chênh lệch chuẩn hóa trước và sau đặt trọng số, không chỉ nhìn độ chính xác dự đoán của mô hình điểm. Xác suất rất nhỏ có thể làm vài quan sát chi phối kết quả. Báo khoảng trọng số và cỡ mẫu hiệu dụng trong mỗi nhánh: (tổng w)² / tổng(w²). Chặn trọng số hoặc loại quan sát sẽ đổi cách gán trọng số hay tổng thể đích, nên phải nói rõ. Bảng cân bằng tốt không xử lý được biến nhiễu chưa đo.",
        ],
      ),
      theory(
        "outcome-standardization",
        "propensity-and-weights",
        p(
          "Standardize outcome predictions instead of reading one slope",
          "Chuẩn hóa giá trị dự đoán thay vì chỉ đọc một hệ số",
        ),
        passage("regression adjustment", "regression-adjustment"),
        p(
          "Compare outcome imputation with an additive regression coefficient when effects vary.",
          "So cách dự đoán kết quả theo từng phương án với hệ số hồi quy cộng khi tác động khác nhau.",
        ),
        [
          "Predict both potential-outcome means for the same covariates",
          "Dự đoán trung bình theo hai phương án tại cùng đặc trưng",
          "Fit a defensible model for outcomes given D and X, then predict each target unit twice, once at D = 1 and once at D = 0 with the same X. Average the predicted differences over the target. With discrete strata, an interaction between treatment and stratum can reproduce the separate cell means. A constant-effect regression can use different implicit weights when treatment prevalence differs across strata; do not assume its coefficient is the ATE.",
          "Khớp mô hình kết quả theo D và X, rồi dự đoán hai lần cho mỗi đối tượng thuộc tổng thể đích: một lần với D = 1 và một lần với D = 0, giữ nguyên X. Lấy trung bình các chênh lệch dự đoán trên tổng thể đích. Với các nhóm rời, tương tác giữa can thiệp và nhóm có thể tái hiện trung bình từng ô. Hồi quy giả định tác động không đổi có thể ngầm dùng trọng số khác khi tỷ lệ nhận khác nhau giữa các nhóm; đừng mặc nhiên đọc hệ số đó là ATE.",
        ],
        [
          "Agreement is conditional on the design",
          "Các cách tính nhất trí với nhau vẫn phụ thuộc thiết kế",
          "Matching, weighting, and regression can agree in a simple supported design and disagree under poor overlap or misspecification. Check that they average over the same population and retain the same observations before comparing. Do not interpret agreement as proof of the assignment assumptions. If a needed arm is absent, standardization would have to predict a counterfactual mean without local evidence.",
          "Ghép, đặt trọng số và hồi quy có thể cho cùng kết quả trong thiết kế đơn giản đủ đối chứng, và khác nhau khi ít chồng lấp hoặc mô hình sai. Trước khi so, kiểm tra các cách có lấy trung bình trên cùng tổng thể và giữ cùng quan sát không. Kết quả giống nhau không chứng minh giả định phân bổ đúng. Nếu thiếu một nhánh cần thiết, chuẩn hóa phải dự đoán trung bình phản thực mà không có dữ liệu ngay trong nhóm đó.",
        ],
      ),
    ],
    review: [
      check(
        "Does balance on measured demand show that unmeasured marketing quality cannot confound the comparison?",
        "Cân bằng nhu cầu đã đo có chứng minh chất lượng tiếp thị chưa đo không thể gây nhiễu không?",
        "No. Balance is about measured features; the assignment assumptions need separate justification.",
        "Không. Cân bằng chỉ nói về biến đã đo; phải có căn cứ riêng cho giả định phân bổ.",
      ),
      check(
        "Why does exact matching with replacement not necessarily yield many independent controls?",
        "Vì sao ghép chính xác có dùng lại không nhất thiết tạo nhiều đối chứng độc lập?",
        "One control can represent several recipients. Report reuse and use inference appropriate to those weights.",
        "Một đối chứng có thể đại diện cho nhiều người nhận. Báo mức dùng lại và dùng cách suy luận phù hợp với trọng số.",
      ),
      check(
        "Which population do ATT weights reproduce?",
        "Trọng số ATT tái hiện tổng thể nào?",
        "The distribution of covariates among the treated, not the distribution in the full sample.",
        "Phân bố biến nền của nhóm đã nhận, không phải phân bố của toàn mẫu.",
      ),
      check(
        "A high-demand group lacks controls. Can we still call a low-demand contrast the full ATE?",
        "Nhóm nhu cầu cao thiếu đối chứng. Có thể gọi chênh lệch nhóm nhu cầu thấp là ATE toàn bộ không?",
        "No. It targets low-demand shops. A full-population claim needs more support or additional assumptions.",
        "Không. Đích là cửa hàng nhu cầu thấp. Kết luận cho cả tổng thể cần thêm dữ liệu hỗ trợ hoặc giả định khác.",
      ),
    ],
    reviewLinks: [
      passage("exact matching", "exact-matching"),
      passage(
        "nearest neighbors",
        "minimizing-matching-discrepancies-with-nearest-neighbors",
      ),
    ],
    practiceSource: p(
      "For every comparison, label the covariate set, supported population and estimand.",
      "Với mỗi phép so, ghi tập biến nền, tổng thể có đối chiếu và đại lượng cần ước lượng.",
    ),
  },
  title,
  [
    p(
      "Distinguish consistency, conditional exchangeability and overlap.",
      "Phân biệt tính nhất quán, khả năng so sánh có điều kiện và chồng lấp.",
    ),
    p(
      "Match, weight, and standardize to an explicit ATE or ATT population.",
      "Ghép, đặt trọng số và chuẩn hóa theo tổng thể đích ATE hay ATT rõ ràng.",
    ),
    p(
      "Audit balance and refuse unsupported contrasts in R.",
      "Kiểm tra cân bằng và từ chối phép so thiếu dữ liệu bằng R.",
    ),
  ],
  {
    key: "compare-overlap-adjustments",
    title: p(
      "Compare matching, weighting, and regression in R",
      "So ghép cặp, đặt trọng số và hồi quy trong R",
    ),
    body: p(lab(0), lab(1)),
    minutes: 65,
  },
);
