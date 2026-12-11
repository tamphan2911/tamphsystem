import { check, theory } from "../textbook-path/basic-data-statistics";
import { p, type Passage } from "../textbook-path/model";
import { graphsChapter, graphsKey, pathFigureId } from "./graphs-data";
import { advancedEconometricsUnit, econometricsTwoMaterials } from "./model";

const passage = (label: string, anchor: string): Passage => [
  `Cunningham, Ch. 4: ${label}`,
  `${graphsChapter}#${anchor}`,
];
const title = p(
  "Causal graphs and adjustment",
  "Đồ thị nhân quả và chọn biến điều chỉnh",
);

function workshop(lang: 0 | 1) {
  const locale = lang ? "vi" : "en";
  return [
    p(
      "## Audit three regression specifications\n\nUse the same synthetic design grid to generate three separate examples of a shop promotion. Do not put all the variables into one model. The assignments and outcome equations are known because these are simulations. In all three cases the target is the total effect of offering a promotion on next-week orders.",
      "## Kiểm tra ba cách lập mô hình hồi quy\n\nDùng cùng lưới dữ liệu mô phỏng để tạo ba ví dụ riêng về cấp mã khuyến mãi. Không gộp mọi biến vào một mô hình. Ta biết quy tắc cấp mã và phương trình kết quả vì đây là mô phỏng. Trong cả ba ví dụ, đại lượng đích là tác động tổng của việc cấp mã lên số đơn trong tuần sau.",
    )[lang],
    p(
      `Put the [design grid CSV](${econometricsTwoMaterials}/shop-graph-design.csv) next to the [R starter](${econometricsTwoMaterials}/causal-graphs-starter-${locale}.r). Open the script in RStudio and choose Session → Set Working Directory → To Source File Location. Use base R only. The file gives baseline demand X, an assignment ticket, simulated quality U, and two independent shocks. U is visible so you can audit the mechanism; treat it as unobserved when estimating the effect in the collider example.`,
      `Đặt [CSV lưới mô phỏng](${econometricsTwoMaterials}/shop-graph-design.csv) cạnh [tệp R khởi đầu](${econometricsTwoMaterials}/causal-graphs-starter-${locale}.r). Mở mã trong RStudio và chọn Session → Set Working Directory → To Source File Location. Chỉ cần R cơ bản. Tệp có nhu cầu ban đầu X, số vé dùng để phân bổ, chất lượng mô phỏng U và hai thành phần ngẫu nhiên độc lập. Ta thấy U để kiểm tra cơ chế; khi ước lượng tác động trong ví dụ hội tụ, hãy coi U là không quan sát được.`,
    )[lang],
    p(
      "1. Fit Y ~ D and Y ~ D + X in the confounding design. Check that both offer statuses occur in each demand group. Explain how the coefficient changes when you block the backdoor path.\n2. Fit Y ~ D and Y ~ D + M in the mediator design. Derive the total effect by substitution and explain what the coefficient holding visits fixed leaves out.\n3. Fit Y ~ D and Y ~ D + C in the collider design. Check that assignment and quality are independent in the grid. Then regress U on D and C to see the conditional association created by controlling for C.\n4. Increase the noise weight in C from 1 to 2 on a copy, rerun the comparisons, and explain why movement of the adjusted result does not justify controlling for C.",
      "1. Chạy Y ~ D và Y ~ D + X trong ví dụ có nhiễu. Kiểm tra mỗi nhóm nhu cầu có cả cửa hàng được cấp và không được cấp mã. Giải thích hệ số đổi thế nào khi chặn đường cửa sau.\n2. Chạy Y ~ D và Y ~ D + M trong ví dụ trung gian. Thay phương trình M vào phương trình kết quả để tìm tác động tổng, rồi nêu phần tác động bị bỏ khi giữ lượt ghé cố định.\n3. Chạy Y ~ D và Y ~ D + C trong ví dụ hội tụ. Kiểm tra phân bổ và chất lượng độc lập trong lưới, rồi hồi quy U theo D và C để thấy liên hệ xuất hiện khi giữ C cố định.\n4. Tăng trọng số của nhiễu trong C từ 1 lên 2 trên bản sao, chạy lại và giải thích vì sao hệ số thay đổi không làm cho việc điều chỉnh theo C trở nên hợp lý.",
    )[lang],
    "::reading-answer",
    p(
      `[Worked R script](${econometricsTwoMaterials}/causal-graphs-solution-${locale}.r). With confounding, the D coefficient falls from 4 to the true total effect of 2 after adjusting for X. In the mediator design, D adds two visits and each visit adds two orders: the total is 1 + 2×2 = 5, but holding visits fixed leaves 1. In the collider design, controlling for C changes the unadjusted 2 to −1. The conditional D–U coefficient is −0.5, which enters the order equation with coefficient 6. Doubling noise weakens that association to −0.2 and moves the adjusted estimate to 0.8; the total effect and unadjusted result stay 2. These results are exact for the constructed grid, not evidence about real shops.`,
      `[Tệp R lời giải](${econometricsTwoMaterials}/causal-graphs-solution-${locale}.r). Trong ví dụ có nhiễu, hệ số D giảm từ 4 về tác động tổng đúng là 2 khi điều chỉnh theo X. Với biến trung gian, D làm tăng hai lượt ghé và mỗi lượt làm tăng hai đơn: tác động tổng là 1 + 2×2 = 5; giữ lượt ghé cố định chỉ còn 1. Trong ví dụ hội tụ, giữ C cố định làm hệ số từ 2 thành −1. Hệ số liên hệ giữa D và U khi giữ C cố định là −0,5; còn hệ số U trong phương trình số đơn là 6. Nhân đôi nhiễu làm liên hệ đó yếu đi, còn −0,2; hệ số điều chỉnh thành 0,8, dù tác động tổng và hệ số chưa điều chỉnh vẫn là 2. Các số này đúng do cách dựng lưới, không phải bằng chứng về cửa hàng thật.`,
    )[lang],
    "::end-reading-answer",
  ].join("\n\n");
}

export const graphsUnit = advancedEconometricsUnit(
  {
    moduleId: graphsKey,
    introKey: "introduction",
    coreKeys: [],
    bookRange: p(
      "Cunningham, Chapter 4, §§4.1–4.3: notation, backdoor adjustment and collider bias.",
      "Cunningham, chương 4, mục 4.1–4.3: ký hiệu, điều chỉnh qua đường cửa sau và sai lệch do biến hội tụ.",
    ),
    map: p(
      "Define arrows as assumptions about interventions. Trace open paths before picking controls, and compare estimators for designs with known effects.",
      "Hiểu mũi tên là giả định về tác động của can thiệp. Xét đường nào đang mở trước khi chọn biến kiểm soát, rồi so các cách ước lượng trong những thiết kế đã biết tác động.",
    ),
    concepts: [
      theory(
        "graph-notation",
        "introduction",
        p(
          "Read the graph as a set of assumptions",
          "Đọc đồ thị như một tập giả định",
        ),
        passage("DAG notation", "introduction-to-dag-notation"),
        p(
          "Separate arrows from empirical correlations and distinguish directed paths from backdoor paths.",
          "Phân biệt mũi tên với tương quan trong dữ liệu, và đường có hướng với đường cửa sau.",
        ),
        [
          "Nodes, arrows, and time",
          "Đỉnh, mũi tên và thời gian",
          "A directed acyclic graph (DAG) draws variables as nodes and assumed direct causal relations as arrows. If X points to Y, the model allows intervention on X to alter Y without passing through another displayed intermediate. No route following arrows can return to its starting node. Represent feedback over time with separately dated nodes, such as this period's credit limit and next period's spending. Absence of an arrow is an assumption, not a statistical test result.",
          "Đồ thị có hướng không chu trình (DAG) dùng đỉnh để biểu diễn biến và mũi tên để biểu diễn quan hệ nhân quả trực tiếp được giả định. X chỉ sang Y nghĩa là mô hình cho phép can thiệp vào X làm đổi Y mà không qua đỉnh trung gian khác có trên hình. Không thể đi xuôi mũi tên rồi quay về điểm đầu. Để diễn tả tác động qua lại theo thời gian, hãy tách đỉnh theo kỳ, như hạn mức tín dụng kỳ này và chi tiêu kỳ sau. Việc không vẽ mũi tên cũng là giả định, không phải kết quả kiểm định.",
        ],
        [
          "Paths can be traced against an arrow",
          "Có thể lần theo đường nối ngược chiều mũi tên",
          "A path is a sequence of adjacent nodes; an arrow need not point in the direction you trace the path. A directed path from treatment to outcome can transmit a causal effect. A backdoor path starts with an arrow pointing into the treatment. A common cause can connect treatment and outcome even if there is no causal effect. Draw plausible unmeasured causes rather than silently assuming them away.",
          "Đường nối là dãy đỉnh kề nhau; mũi tên không nhất thiết cùng chiều khi lần theo. Đường hướng từ can thiệp đến kết quả có thể truyền tác động. Đường cửa sau bắt đầu bằng mũi tên chĩa vào biến can thiệp. Nguyên nhân chung có thể làm can thiệp và kết quả liên hệ dù không có tác động. Hãy vẽ các nguyên nhân chưa đo có căn cứ, thay vì ngầm giả định chúng không tồn tại.",
        ],
      ),
      theory(
        "path-roles",
        "graph-notation",
        p(
          "Distinguish common causes, mediators, and colliders",
          "Phân biệt nguyên nhân chung, trung gian và biến hội tụ",
        ),
        passage("simple paths", "introducing-and-analyzing-a-simple-dag"),
        p(
          "Classify a middle node by the directions of the arrows on the path being traced.",
          "Phân loại đỉnh giữa theo chiều mũi tên trên chính đường đang xét.",
        ),
        [
          "Fork, chain, and collider",
          "Đường rẽ, đường truyền và đường hội tụ",
          "In D ← X → Y, the arrows diverge from X, a common cause. In D → M → Y, M lies on a directed causal path. A collider is a node where two arrows point into it on a path, for example C in D → C ← U → Y. Collider status is path-specific. Choosing a sample by C, comparing within C, or conditioning on a descendant of C can open a path that would otherwise be closed.",
          "Trong D ← X → Y, hai mũi tên đi ra từ X, là nguyên nhân chung. Trong D → M → Y, M là biến trung gian trên đường nhân quả. Biến hội tụ là đỉnh mà hai mũi tên cùng chĩa vào trên một đường, chẳng hạn C trong D → C ← U → Y. Một biến có phải điểm hội tụ hay không còn tùy đường đang xét. Chọn mẫu theo C, so trong cùng mức C hoặc điều kiện hóa theo một biến ở sau C có thể mở đường vốn đóng.",
        ],
        [
          "What conditioning does",
          "Điều kiện hóa tác động lên đường nối thế nào?",
          `Conditioning on a noncollider blocks a path at that node. Conditioning on a collider or its descendant can activate that portion of a path; another node may still block the path. These rules apply to an assumed graph, not to which variable has the strongest observed correlation.\n\n::reading-figure ${pathFigureId}`,
          `Điều kiện hóa theo đỉnh không hội tụ sẽ chặn đường tại đỉnh đó. Điều kiện hóa theo điểm hội tụ hoặc biến ở sau nó có thể làm phần đường này mở; một đỉnh khác vẫn có thể chặn cả đường. Quy tắc áp dụng cho đồ thị giả định, không dựa trên biến nào có tương quan quan sát lớn nhất.\n\n::reading-figure ${pathFigureId}`,
        ],
      ),
      theory(
        "backdoor-adjustment",
        "path-roles",
        p(
          "Choose an adjustment set for a total effect",
          "Chọn tập biến điều chỉnh để ước lượng tác động tổng",
        ),
        passage("backdoor criterion", "backdoor-criterion"),
        p(
          "Identify all open backdoor paths and explain why blocking one may be insufficient.",
          "Tìm mọi đường cửa sau đang mở và giải thích vì sao chặn một đường có thể chưa đủ.",
        ),
        [
          "Blocking all backdoors is a design claim",
          "Chặn mọi đường cửa sau là một lập luận về thiết kế",
          "In ordinary backdoor adjustment, use a set that blocks all paths entering treatment through an incoming arrow and contains no descendants of treatment. In the single-common-cause graph, X suffices. If an unmeasured common cause leaves an open path, adding other predictors can leave the target unidentified. There can be several valid sets, and a bigger set is not inherently better. A variable measured before treatment can still be a collider.",
          "Với điều chỉnh theo tiêu chuẩn cửa sau thông thường, dùng tập biến chặn mọi đường đi vào biến can thiệp bằng mũi tên chĩa vào nó, và không chứa biến nằm sau can thiệp. Trong hình chỉ có một nguyên nhân chung, X là đủ. Nếu nguyên nhân chung chưa đo tạo đường mở, thêm biến dự đoán khác vẫn có thể không nhận diện được tác động. Có thể có nhiều tập hợp lệ và nhiều biến hơn không mặc nhiên tốt hơn. Một biến đo trước can thiệp vẫn có thể là điểm hội tụ.",
        ],
        [
          "Identification is not an estimation guarantee",
          "Nhận diện không bảo đảm ước lượng tốt",
          "When adjustment is justified, compare treatment and control at each relevant covariate value and average the contrasts over the target population. This relies on consistency and sufficient overlap: both treatment states must be possible wherever the target has support. Regression may approximate the adjusted comparison, but it does not verify the graph, ensure overlap, or prevent extrapolation when a cell is empty.",
          "Khi có căn cứ để điều chỉnh, so can thiệp với đối chứng tại từng mức biến cần kiểm soát rồi lấy trung bình chênh lệch trên tổng thể đích. Cách này cần giả định nhất quán và vùng chồng lấp đủ: ở các mức đặc trưng thuộc tổng thể đích, cả hai trạng thái đều phải có khả năng xuất hiện. Hồi quy có thể xấp xỉ phép so đã điều chỉnh nhưng không xác minh đồ thị, bảo đảm vùng chồng lấp hay ngăn ngoại suy ở nhóm thiếu dữ liệu.",
        ],
      ),
      theory(
        "bad-controls",
        "backdoor-adjustment",
        p(
          "Recognize when a control changes the question or adds bias",
          "Nhận ra khi biến kiểm soát đổi câu hỏi hoặc tạo sai lệch",
        ),
        passage("collider bias", "collider-bias"),
        p(
          "Explain why a sample restriction and a regression control can both condition on a common effect.",
          "Giải thích vì sao giới hạn mẫu và đưa biến vào hồi quy đều có thể là điều kiện hóa theo kết quả chung.",
        ),
        [
          "Holding an intermediate fixed is not a total effect",
          "Giữ trung gian cố định không cho tác động tổng",
          "A total effect includes effects transmitted through intermediates. Holding a mediator fixed removes the pathway through it. In the lab's additive model with no unmeasured mediator–outcome confounding and no interaction, the adjusted coefficient equals a controlled direct effect. In general, adjusting for a mediator need not identify any direct effect; assumptions about intervening on the mediator and confounding still matter.",
          "Tác động tổng gồm cả đường truyền qua trung gian. Giữ trung gian cố định làm mất phần tác động qua biến đó. Trong mô hình cộng của bài lab, không có nhiễu chưa đo giữa trung gian và kết quả và không có tương tác, nên hệ số điều chỉnh bằng tác động trực tiếp có kiểm soát. Nhìn chung, điều chỉnh theo trung gian chưa chắc nhận diện được tác động trực tiếp; vẫn phải xem giả định về can thiệp vào trung gian và về nhiễu.",
        ],
        [
          "Selection can create a relationship",
          "Chọn nhóm có thể tạo liên hệ vốn không có",
          "Suppose D is independent of quality U, and both affect a review signal. Within a fixed signal, a larger contribution from D can correspond to a smaller contribution from U. If U also causes orders, controlling for the signal introduces a noncausal D–Y path. A changed coefficient alone does not tell you whether adjustment removed or introduced bias. Audit the graph and the sample definition first.",
          "Giả sử D độc lập với chất lượng U và cả hai ảnh hưởng tín hiệu rà soát. Trong cùng một mức tín hiệu, phần đóng góp lớn hơn từ D có thể đi kèm phần đóng góp nhỏ hơn từ U. Nếu U cũng làm đổi số đơn, giữ tín hiệu cố định tạo đường không nhân quả từ D đến kết quả. Chỉ nhìn hệ số thay đổi không biết đã giảm hay mới tạo sai lệch. Hãy kiểm tra đồ thị và cách chọn mẫu trước.",
        ],
      ),
    ],
    review: [
      check(
        "What does a missing arrow claim?",
        "Không vẽ một mũi tên thì hàm ý gì?",
        "It assumes there is no direct effect along that edge in the proposed graph, not that a regression test proved zero.",
        "Nó thể hiện giả định không có tác động trực tiếp theo cạnh đó, không phải hồi quy đã chứng minh tác động bằng 0.",
      ),
      check(
        "Why adjust for X in D ← X → Y when estimating a total effect?",
        "Vì sao có thể điều chỉnh X trong D ← X → Y khi ước lượng tác động tổng?",
        "X blocks a backdoor path without blocking a directed effect in this graph.",
        "X chặn một đường cửa sau mà không chặn đường tác động có hướng trong hình này.",
      ),
      check(
        "Can selection on a collider's descendant open a noncausal path?",
        "Chọn mẫu theo một biến ở sau điểm hội tụ có thể mở đường không nhân quả không?",
        "Yes, if there is no other node blocking the path.",
        "Có, nếu không có đỉnh khác trên đường chặn lại.",
      ),
      check(
        "Can you estimate a within-group mean contrast if one group never receives treatment?",
        "Có thể so trung bình trong một nhóm nếu nhóm đó không bao giờ nhận can thiệp không?",
        "No observed contrast is available for that group; model extrapolation requires additional assumptions.",
        "Không có phép so trực tiếp trong nhóm đó; ngoại suy bằng mô hình cần thêm giả định.",
      ),
    ],
    reviewLinks: [
      passage("blocking paths", "blocking"),
      passage("collider bias", "collider-bias"),
    ],
    practiceSource: p(
      "Name the target and trace each path before writing a regression formula.",
      "Nêu đại lượng đích và lần theo từng đường trước khi viết công thức hồi quy.",
    ),
  },
  title,
  [
    p(
      "Trace directed and backdoor paths and identify conditioning choices.",
      "Lần theo đường có hướng và đường cửa sau để chọn cách điều kiện hóa.",
    ),
    p(
      "Distinguish confounding, mediation, and selection on a common effect.",
      "Phân biệt nhiễu, tác động qua trung gian và chọn mẫu theo kết quả chung.",
    ),
    p(
      "Use R to compare estimators under known data-generating designs.",
      "Dùng R so các cách ước lượng trong các thiết kế đã biết cơ chế tạo dữ liệu.",
    ),
  ],
  {
    key: "compare-three-adjustments",
    title: p(
      "Audit three adjustments in R",
      "Kiểm tra ba cách điều chỉnh bằng R",
    ),
    body: p(workshop(0), workshop(1)),
    minutes: 50,
  },
);
