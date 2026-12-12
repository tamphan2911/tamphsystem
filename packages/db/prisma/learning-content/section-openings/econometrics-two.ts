import { conceptOpening as lesson, source, term as t } from "./notes";

const ref = (chapter: string, slug: string) =>
  source(
    `Cunningham, Causal Inference: The Remix, ${chapter}`,
    `https://mixtape.scunning.com/${slug}`,
  );
export const econometricsTwoOpenings = {
  "potential-outcomes-and-randomization": lesson(
    t(
      "Potential outcomes and randomized comparisons",
      "Kết quả tiềm năng và so sánh ngẫu nhiên",
    ),
    t(
      "Define the missing outcome and explain what randomization makes comparable.",
      "Xác định kết quả không quan sát được và giải thích phân nhóm ngẫu nhiên giúp so sánh điều gì.",
    ),
    [
      [
        t("Two potential outcomes", "Hai kết quả tiềm năng"),
        t(
          "For each unit, define the outcome under treatment and under control. Their difference is the individual causal effect, but only one outcome is observed under the realized assignment. The average treatment effect averages across the target population; the effect on the treated averages across the treated group and may differ if effects vary.",
          "Với mỗi đơn vị, xác định kết quả nếu có can thiệp và nếu không can thiệp. Hiệu hai kết quả là tác động cá thể, nhưng ta chỉ quan sát một kết quả theo phân nhóm thực tế. Tác động trung bình tính trên quần thể đích; tác động trung bình trên nhóm được can thiệp chỉ tính nhóm đó và có thể khác khi hiệu ứng không đồng đều.",
        ),
        t(
          "State the target population and the comparison.",
          "Nêu quần thể đích và phép so.",
        ),
      ],
      [
        t(
          "What random assignment balances",
          "Phân nhóm ngẫu nhiên cân bằng gì?",
        ),
        t(
          "Assignment independent of potential outcomes makes groups comparable on average. It does not ensure perfect balance in one draw. Attrition, spillovers and noncompliance can change the estimand or undermine the interpretation. Comparing assigned groups estimates an intention-to-treat effect when the assignment design and follow-up support it.",
          "Phân nhóm độc lập với kết quả tiềm năng giúp hai nhóm có thể so sánh về trung bình. Nó không bảo đảm từng lần chia mẫu đều cân bằng tuyệt đối. Bỏ theo dõi, tác động lan sang nhóm kia và không tuân theo phân nhóm có thể đổi đại lượng đích hoặc làm yếu diễn giải. So theo nhóm được phân cho tác động của việc được chỉ định nếu thiết kế và theo dõi đáp ứng điều kiện.",
        ),
        t(
          "Assignment is not the same as receipt.",
          "Được phân can thiệp khác với thực sự nhận can thiệp.",
        ),
      ],
    ],
    t(
      "If offered training improves mean earnings by 5 compared with no offer, the randomized comparison estimates the effect of the offer. Some people may decline, so the result is not necessarily the effect of completing training.",
      "Nếu nhóm được mời học có thu nhập trung bình cao hơn 5 so với nhóm không được mời, phép so ngẫu nhiên cho tác động của lời mời. Có người từ chối nên chưa chắc đó là tác động của việc học xong.",
    ),
    [
      t(
        "Why not simply compare people who completed training with people who did not?",
        "Vì sao không chỉ so người học xong với người không học xong?",
      ),
      t(
        "Completion is a choice that may depend on motivation, opportunity, or expected gains, breaking the randomized comparison.",
        "Hoàn thành khóa học là lựa chọn có thể phụ thuộc động lực, cơ hội hoặc lợi ích dự kiến, làm mất tính so sánh ngẫu nhiên.",
      ),
    ],
    t(
      "Choose the target, set the potential outcomes, then check the treatment and assignment assumptions.",
      "Chọn đích, xác định kết quả tiềm năng, rồi kiểm tra giả định về can thiệp và phân nhóm.",
    ),
    ref("Chapter 3", "03-potential_outcomes_and_randomization"),
  ),
  "causal-graphs": lesson(
    t(
      "Causal graphs: confounders, mediators, and colliders",
      "Đồ thị nhân quả: biến gây nhiễu, trung gian và điểm hội tụ",
    ),
    t(
      "Use a signed causal question and graph assumptions to decide what to adjust for.",
      "Dựa vào câu hỏi nhân quả và giả định trên đồ thị để chọn biến điều chỉnh.",
    ),
    [
      [
        t("Backdoor paths and confounders", "Đường cửa sau và biến gây nhiễu"),
        t(
          "A directed acyclic graph records assumed causal directions. A common cause of treatment and outcome opens a noncausal association path. An adjustment set for the total effect should block the relevant backdoor paths without blocking causal paths from treatment. A graph makes assumptions visible; it does not verify them from the data alone.",
          "Đồ thị có hướng không chu trình ghi chiều tác động giả định. Nguyên nhân chung của can thiệp và kết quả mở một đường liên hệ không nhân quả. Tập điều chỉnh cho tác động toàn phần cần chặn các đường cửa sau phù hợp mà không chặn đường nhân quả từ can thiệp. Đồ thị làm giả định rõ ràng, không tự kiểm chứng chúng chỉ từ dữ liệu.",
        ),
        t(
          "Adjust for the right common causes, not for every predictor.",
          "Điều chỉnh đúng nguyên nhân chung, không thêm mọi biến dự báo.",
        ),
      ],
      [
        t("Mediators and colliders", "Biến trung gian và điểm hội tụ"),
        t(
          "A mediator carries part of the treatment effect, so controlling for it can remove part of the total effect. A collider is a common consequence of two variables. Conditioning on it, or on some of its descendants, can open a path that was previously closed. Selection into a dataset can act like such conditioning.",
          "Biến trung gian truyền một phần tác động, nên kiểm soát nó có thể loại mất một phần tác động toàn phần. Điểm hội tụ là kết quả chung của hai biến. Điều kiện hóa theo điểm này, hoặc theo một số biến hệ quả của nó, có thể mở đường trước đó đang đóng. Việc chỉ chọn một số người vào dữ liệu cũng có thể tạo ra tình huống này.",
        ),
        t(
          "A common consequence is not a common cause.",
          "Kết quả chung khác với nguyên nhân chung.",
        ),
      ],
    ],
    t(
      "Prior skill can affect both access to training and later earnings, while new skills gained during training mediate the earnings effect. Adjusting for prior skill and adjusting for newly acquired skill answer different questions.",
      "Năng lực ban đầu có thể ảnh hưởng cả khả năng tham gia đào tạo lẫn thu nhập sau này; kỹ năng mới học là biến trung gian. Điều chỉnh năng lực ban đầu và điều chỉnh kỹ năng mới trả lời hai câu hỏi khác nhau.",
    ),
    [
      t(
        "If selection into the observed sample is caused by both treatment and outcome, can restricting to the selected sample introduce an association?",
        "Nếu cả can thiệp lẫn kết quả đều ảnh hưởng việc được chọn vào mẫu, việc chỉ xét người được chọn có thể tạo liên hệ không?",
      ),
      t(
        "Yes. Selection can condition on a collider and open a noncausal path.",
        "Có. Việc chọn mẫu có thể điều kiện hóa tại điểm hội tụ và mở đường liên hệ không nhân quả.",
      ),
    ],
    t(
      "Read graph notation, compare three variable roles, then justify the adjustment set for a total effect.",
      "Đọc ký hiệu đồ thị, so ba vai trò của biến, rồi giải thích tập điều chỉnh cho tác động toàn phần.",
    ),
    ref("Chapter 4", "04-directed_acyclical_graphs"),
  ),
  "unconfoundedness-and-overlap": lesson(
    t(
      "Observational adjustment and overlap",
      "Điều chỉnh dữ liệu quan sát và vùng chồng lấp",
    ),
    t(
      "Check conditional comparability and the availability of a credible counterpart before estimating.",
      "Kiểm tra khả năng so có điều kiện và sự tồn tại của đối tượng đối chiếu trước khi ước lượng.",
    ),
    [
      [
        t("Conditional comparability", "Khả năng so sánh có điều kiện"),
        t(
          "Unconfoundedness assumes that after conditioning on appropriate pre-treatment covariates, treatment assignment is unrelated to potential outcomes. Matching, stratification, weighting and regression operationalize this assumption differently; they do not make it true by fitting a flexible model. Balance in measured variables does not rule out unmeasured confounding.",
          "Giả định không nhiễu có điều kiện nói rằng sau khi giữ cố định các biến trước can thiệp phù hợp, việc nhận can thiệp không còn liên quan đến kết quả tiềm năng. Ghép cặp, phân tầng, gán trọng số và hồi quy áp dụng giả định này theo cách khác nhau; mô hình linh hoạt không tự làm giả định đúng. Cân bằng trên biến đo được không loại trừ nhiễu chưa đo.",
        ),
        t(
          "Use plausible pre-treatment covariates.",
          "Dùng các biến trước can thiệp có lập luận hợp lý.",
        ),
      ],
      [
        t(
          "Overlap and changes to the target",
          "Vùng chồng lấp và thay đổi đại lượng đích",
        ),
        t(
          "Overlap requires both treatment states to be plausible at the covariate values for the target group. When one group is absent, matching lacks partners and inverse probabilities can give huge weight to very few rows. Trimming may improve stability but changes who the estimate represents; describe that group explicitly.",
          "Chồng lấp đòi hỏi cả nhận và không nhận can thiệp đều có khả năng xảy ra tại các giá trị biến của nhóm đích. Nếu một nhóm không có, ghép cặp thiếu đối tượng và nghịch đảo xác suất có thể đặt trọng số rất lớn vào vài dòng. Cắt bớt có thể làm ước lượng ổn định hơn nhưng đổi nhóm mà kết quả đại diện; cần nêu nhóm mới.",
        ),
        t(
          "No overlap means the data lack a direct comparison.",
          "Không chồng lấp nghĩa là dữ liệu thiếu phép so trực tiếp.",
        ),
      ],
    ],
    t(
      "If every high-risk applicant is treated, there are no untreated high-risk outcomes to compare directly. A regression prediction for that group would depend on extrapolating the model.",
      "Nếu hồ sơ rủi ro cao nào cũng được can thiệp, không có kết quả không can thiệp cùng nhóm rủi ro cao để so trực tiếp. Dự báo hồi quy cho nhóm đó phải dựa vào ngoại suy mô hình.",
    ),
    [
      t(
        "After trimming poor overlap, can you still report the effect as applying to all original units?",
        "Sau khi bỏ vùng ít chồng lấp, có thể nói hiệu ứng áp dụng cho toàn bộ đơn vị ban đầu không?",
      ),
      t(
        "Not without additional assumptions. The supported estimate pertains to the retained target.",
        "Không nếu chưa có giả định bổ sung. Ước lượng có dữ liệu hỗ trợ chỉ áp dụng cho nhóm giữ lại.",
      ),
    ],
    t(
      "Set identification assumptions, examine overlap, then compare matching and weighting on the retained target.",
      "Nêu giả định nhận dạng, xem vùng chồng lấp, rồi so ghép cặp và gán trọng số trên nhóm giữ lại.",
    ),
    ref("Chapter 5", "05-causal_cross_sectional_designs"),
  ),
  "regression-discontinuity": lesson(
    t(
      "Regression discontinuity: a local comparison at a cutoff",
      "Hồi quy gián đoạn: phép so cục bộ tại ngưỡng",
    ),
    t(
      "Explain how the cutoff can identify a local effect and what threatens that comparison.",
      "Giải thích cách ngưỡng xác định tác động cục bộ và điều gì đe dọa phép so.",
    ),
    [
      [
        t("The running variable and threshold", "Biến phân loại và ngưỡng"),
        t(
          "In a sharp design, crossing the cutoff changes treatment from zero to one. Compare fitted outcomes approaching the cutoff from each side, not all treated with all untreated. If untreated and treated potential outcome means would vary smoothly around the cutoff without the assignment jump, a discontinuity in observed outcomes identifies a local effect.",
          "Trong thiết kế sắc nét, qua ngưỡng làm trạng thái can thiệp đổi từ 0 sang 1. So kết quả khớp tiến sát ngưỡng từ hai phía, không so toàn bộ nhóm nhận với toàn bộ nhóm không nhận. Nếu trung bình kết quả tiềm năng sẽ biến đổi liên tục quanh ngưỡng khi không có bước nhảy phân nhóm, bước nhảy kết quả quan sát xác định tác động cục bộ.",
        ),
        t(
          "The effect is at the cutoff, not an average for everyone.",
          "Tác động tại ngưỡng, không phải trung bình cho mọi người.",
        ),
      ],
      [
        t(
          "Sorting, other rules, and bandwidth",
          "Thao túng vị trí, quy định đồng thời và độ rộng cửa sổ",
        ),
        t(
          "Precise sorting around the threshold can make sides different independently of treatment. An unrelated rule starting at the same threshold can also create a jump. A narrow bandwidth uses more comparable values but fewer observations. A wider bandwidth gains precision at the risk of stronger functional-form dependence. Report sensitivity without picking a window only because it yields significance.",
          "Khả năng chủ động dịch vị trí qua ngưỡng có thể làm hai phía khác nhau ngay cả khi không can thiệp. Một quy định khác cùng bắt đầu tại ngưỡng cũng có thể tạo bước nhảy. Cửa sổ hẹp dùng điểm gần nhau hơn nhưng ít quan sát. Cửa sổ rộng có thể chính xác hơn nhưng phụ thuộc nhiều hơn vào dạng hàm. Hãy báo độ nhạy, không chọn cửa sổ chỉ vì cho kết quả có ý nghĩa.",
        ),
        t(
          "Check comparability at the threshold and use nearby data.",
          "Kiểm tra khả năng so tại ngưỡng và dùng dữ liệu lân cận.",
        ),
      ],
    ],
    t(
      "A grant begins at a score of 70. Comparing fitted outcomes just below and above 70 targets applicants near 70, not applicants near 30 and 100.",
      "Trợ cấp bắt đầu từ điểm 70. So kết quả khớp ngay dưới và ngay trên 70 cho tác động đối với hồ sơ gần 70, không phải hồ sơ quanh 30 hay 100.",
    ),
    [
      t(
        "What if a second subsidy also starts at 70?",
        "Nếu trợ cấp khác cũng bắt đầu tại 70 thì sao?",
      ),
      t(
        "The discontinuity may combine both changes. The first effect cannot be separated from the second by that cutoff alone.",
        "Bước nhảy có thể gộp cả hai thay đổi. Chỉ dùng ngưỡng đó không tách riêng được tác động thứ nhất.",
      ),
    ],
    t(
      "Define the score and treatment rule, inspect the cutoff, then fit locally and check sensitivity.",
      "Xác định điểm và quy tắc can thiệp, kiểm tra ngưỡng, rồi khớp cục bộ và kiểm tra độ nhạy.",
    ),
    ref("Chapter 6", "06-regression_discontinuity"),
  ),
  "instrumental-variables": lesson(
    t(
      "Instrumental variables: first stage, exclusion, and local effects",
      "Biến công cụ: bước đầu, loại trừ và tác động cục bộ",
    ),
    t(
      "Distinguish a useful instrument's effect on treatment from its assumed exclusion from the outcome.",
      "Phân biệt tác động của công cụ lên can thiệp với giả định công cụ không tác động trực tiếp lên kết quả.",
    ),
    [
      [
        t(
          "The instrument provides a source of variation",
          "Biến công cụ cung cấp nguồn biến thiên",
        ),
        t(
          "An instrument changes treatment take-up in the first stage. To interpret the resulting comparison causally, it must be as-if assigned relative to potential outcomes under the design and affect the outcome only through treatment. A large first stage establishes relevance, not exclusion. A weak first stage makes usual estimates and inference unreliable.",
          "Biến công cụ làm xác suất nhận can thiệp đổi trong bước đầu. Muốn diễn giải nhân quả, công cụ phải có thể xem như được phân độc lập với kết quả tiềm năng theo thiết kế và chỉ ảnh hưởng kết quả qua can thiệp. Bước đầu mạnh cho thấy công cụ có liên quan, không chứng minh điều kiện loại trừ. Bước đầu yếu làm ước lượng và suy diễn thông thường kém tin cậy.",
        ),
        t(
          "Relevance can be estimated; exclusion needs a design argument.",
          "Có thể ước lượng mức liên quan; loại trừ cần lập luận theo thiết kế.",
        ),
      ],
      [
        t(
          "The Wald ratio and who it represents",
          "Tỷ số Wald và nhóm mà nó đại diện",
        ),
        t(
          "For a binary instrument the Wald ratio divides its effect on the outcome by its effect on treatment. With the usual assumptions including monotonicity, it identifies an average effect for compliers, those induced to take treatment by the instrument. Fuzzy discontinuity applies this ratio to the two local jumps rather than whole-sample contrasts.",
          "Với công cụ nhị phân, tỷ số Wald lấy tác động công cụ lên kết quả chia cho tác động lên việc nhận can thiệp. Với các giả định thông thường, gồm tính đơn điệu, tỷ số cho tác động trung bình của nhóm thay đổi quyết định theo công cụ. Thiết kế gián đoạn mờ áp dụng tỷ số cho hai bước nhảy cục bộ thay vì so toàn mẫu.",
        ),
        t(
          "Name the group and the instrument that changes its behavior.",
          "Nêu nhóm và công cụ làm hành vi của nhóm thay đổi.",
        ),
      ],
    ],
    t(
      "An encouragement raises participation by 0.25 and the outcome by 2 units. The Wald ratio is 8 units under the IV assumptions. It need not apply to people who would participate regardless of encouragement.",
      "Khuyến khích làm tỷ lệ tham gia tăng 0,25 và kết quả tăng 2 đơn vị. Tỷ số Wald là 8 đơn vị nếu thỏa giả định. Kết quả không nhất thiết áp dụng cho người luôn tham gia dù có được khuyến khích hay không.",
    ),
    [
      t(
        "What if encouragement changes the outcome even for people who never participate?",
        "Nếu khuyến khích làm kết quả thay đổi ngay cả với người không bao giờ tham gia thì sao?",
      ),
      t(
        "That is a possible direct channel that violates exclusion, so the ratio lacks the stated causal interpretation.",
        "Đó có thể là kênh trực tiếp vi phạm điều kiện loại trừ, nên tỷ số không còn diễn giải nhân quả như trên.",
      ),
    ],
    t(
      "Check the first stage, reduced form and exclusion argument before estimating IV or fuzzy RD.",
      "Kiểm tra bước đầu, dạng rút gọn và lập luận loại trừ trước khi ước lượng IV hay gián đoạn mờ.",
    ),
    ref("Chapter 7", "07-instrumental_variables"),
  ),
};
