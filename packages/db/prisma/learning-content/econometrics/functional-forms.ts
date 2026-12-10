import { independentPractice, readingSection } from "../reading-structure";
import { check, theory } from "../textbook-path/basic-data-statistics";
import {
  lessonRows,
  p,
  textbookMap,
  type TextbookSection,
} from "../textbook-path/model";

const open = "https://www.econometrics-with-r.org/";
const logs = ["Hanck et al. §8.2", open + "8.2-nfoasiv.html"] as const;
const indicators = ["Hanck et al. §5.3", open + "5.3-rwxiabv.html"] as const;
const interactions = [
  "Hanck et al. §8.3",
  open + "8.3-interactions-between-independent-variables.html",
] as const;

export const functionalForms: TextbookSection = {
  moduleId: "econometrics-forms",
  introKey: "introduction",
  coreKeys: [],
  bookRange: p(
    "Wooldridge, *Introductory Econometrics*, 8e, Chs. 6–7. Open companion: Hanck et al. §§5.3, 8.2–8.3.",
    "Wooldridge, *Introductory Econometrics*, ấn bản 8, chương 6–7. Giáo trình bổ trợ mở: Hanck và cộng sự, mục 5.3, 8.2–8.3.",
  ),
  map: p(
    "Start by reading the scales of the outcome and inputs. Compare logarithmic specifications, then distinguish exponentiated log predictions from mean predictions. Next learn indicator coding and how an interaction changes a contrast. Use the lab to verify those interpretations by predicting on the same rows under two reference groups.",
    "Bắt đầu bằng việc xác định thang đo của kết quả và đầu vào. So sánh các dạng mô hình logarit, rồi phân biệt giá trị chuyển từ log về thang gốc với dự báo trung bình cộng. Tiếp theo học cách mã hóa nhóm và cách biến tương tác làm thay đổi phép so sánh. Trong bài thực hành, kiểm chứng cách diễn giải bằng cách dự đoán trên cùng dữ liệu với hai nhóm chuẩn khác nhau.",
  ),
  concepts: [
    theory(
      "levels-logs-and-elasticity",
      "introduction",
      p(
        "From units to percentages: read both axes",
        "Từ đơn vị gốc đến phần trăm: đọc thang đo của cả hai biến",
      ),
      logs,
      p(
        "Compare how logging X, Y, or both changes the meaning of a slope.",
        "So sánh cách đọc hệ số khi lấy log của X, Y hoặc cả hai.",
      ),
      [
        "Levels and logs of inputs",
        "Đầu vào theo mức gốc hoặc theo logarit",
        "In a level–level model, the slope is the fitted change in Y per one unit of X. In a level–log model, it is the change in fitted Y per one unit of log X. For a proportional change g in X, the exact model difference is β × log(1 + g) in Y units. For 1% growth in X, this is approximately β/100 units of Y.",
        "Khi cả hai biến ở thang gốc, hệ số góc cho biết Y dự đoán chênh bao nhiêu khi X tăng một đơn vị. Nếu chỉ lấy log của X, hệ số đo mức đổi của Y dự đoán khi log X tăng một đơn vị. Nếu X tăng theo tỷ lệ g, chênh lệch chính xác trong mô hình là β × log(1 + g), tính theo đơn vị Y. Khi X tăng 1%, mức đổi này xấp xỉ β/100 đơn vị Y.",
      ],
      [
        "Logging the outcome",
        "Lấy logarit của biến kết quả",
        "In a log–level model, one extra unit of X changes fitted log Y by β. The exact percentage change in the exponentiated fitted value is 100 × (exp(β) − 1), not exactly 100β except in the limit of a small change. With both variables logged, β is the elasticity on that exponentiated scale. A finite proportional change g in X gives 100 × ((1 + g)^β − 1) percent.",
        "Khi chỉ lấy log của Y, X tăng một đơn vị làm log Y dự đoán đổi β. Sau khi lấy hàm mũ đưa về thang gốc, tỷ lệ phần trăm thay đổi chính xác là 100 × (exp(β) − 1), còn 100β là xấp xỉ khi mức đổi nhỏ. Nếu lấy log cả hai biến, β là độ co giãn trên thang đã chuyển về. Khi X đổi theo tỷ lệ g, mức đổi hữu hạn là 100 × ((1 + g)^β − 1) phần trăm.",
      ],
      [
        "Check the domain first",
        "Kiểm tra miền giá trị trước",
        "The natural logarithm requires a positive argument. A zero in sales is a valid business outcome but has no finite log. Dropping those observations changes the sample, and adding a constant changes the transformation and the interpretation. Decide how to handle zeros based on the research question and document what was done.",
        "Logarit tự nhiên chỉ xác định khi đối số dương. Doanh số bằng 0 có thể là kết quả thực tế hợp lệ nhưng không có giá trị log hữu hạn. Bỏ những dòng đó làm đổi mẫu; cộng một hằng số làm đổi phép biến đổi và ý nghĩa của hệ số. Hãy chọn cách xử lý số 0 theo câu hỏi nghiên cứu và ghi rõ đã làm gì.",
      ],
    ),
    theory(
      "retransformation-and-mean-target",
      "introduction",
      p(
        "Log predictions and the arithmetic mean",
        "Dự đoán theo logarit và trung bình cộng",
      ),
      logs,
      p(
        "Separate the scale of the fitted value from the original outcome scale.",
        "Phân biệt thang của giá trị dự đoán với thang đo gốc của kết quả.",
      ),
      [
        "What exponentiating the fit returns",
        "Lấy hàm mũ của dự đoán cho đại lượng nào?",
        "If the model estimates the conditional mean of log Y, exponentiating that mean gives the conditional geometric mean of positive Y. It does not generally give the conditional arithmetic mean, because exponentiation is nonlinear. For an individual prediction, the relevant target may instead be a median or a specified quantile; state the target.",
        "Nếu mô hình ước lượng trung bình có điều kiện của log Y, lấy hàm mũ của giá trị đó cho trung bình nhân có điều kiện của Y dương. Kết quả nói chung không phải trung bình cộng có điều kiện vì hàm mũ là phi tuyến. Với dự đoán từng quan sát, đại lượng cần xét có thể là trung vị hoặc một phân vị xác định; hãy nêu rõ mục tiêu.",
      ],
      [
        "Why the mean requires more information",
        "Vì sao dự báo trung bình cộng cần thêm thông tin?",
        "Write log Y = m(X) + u. Then E(Y | X) = exp(m(X)) × E(exp(u) | X). Variation in u matters even if its conditional mean is zero. If the error distribution changes with X, the last factor can also change, so a single multiplier need not work for every group.",
        "Viết log Y = m(X) + u. Khi đó E(Y | X) = exp(m(X)) × E(exp(u) | X). Độ phân tán của u vẫn ảnh hưởng dù trung bình có điều kiện của u bằng 0. Nếu phân phối sai số thay đổi theo X, thừa số cuối cũng có thể đổi, nên một hệ số nhân chung chưa chắc phù hợp với mọi nhóm.",
      ],
      [
        "Evaluate on the scale of the decision",
        "Đánh giá theo đúng đơn vị dùng để ra quyết định",
        "A fit on log turnover may be useful for multiplicative differences. A budget that requires expected turnover in money units instead needs an appropriate original-scale mean prediction. Compare candidates on the same held-out stores and the same target units, not by ranking log-scale R-squared against level-scale R-squared.",
        "Mô hình theo log doanh thu có thể hữu ích khi xét tỷ lệ giữa các mức. Nhưng nếu lập ngân sách cần doanh thu kỳ vọng bằng tiền, phải dự báo trung bình cộng phù hợp trên thang gốc. So các mô hình trên cùng nhóm cửa hàng để riêng và cùng đơn vị dự đoán, không xếp hạng bằng cách so R bình phương giữa thang log và thang gốc.",
      ],
    ),
    theory(
      "indicators-and-reference-groups",
      "introduction",
      p("Indicators and reference groups", "Biến chỉ báo và nhóm chuẩn"),
      indicators,
      p(
        "Identify which group is zero and which comparison a coefficient represents.",
        "Xác định nhóm nhận giá trị 0 và phép so sánh mà hệ số biểu diễn.",
      ),
      [
        "A group indicator is a comparison, not an amount",
        "Biến chỉ báo dùng để so nhóm, không đo mức độ",
        "An indicator D takes one for group membership and zero otherwise. In a model with an intercept and D, the intercept is the baseline for D = 0. The coefficient on D is the fitted difference between D = 1 and D = 0. With other controls and no interactions, the comparison holds those controls fixed.",
        "Biến chỉ báo D nhận 1 khi quan sát thuộc nhóm và 0 nếu không thuộc. Trong mô hình có hệ số chặn và D, hệ số chặn là mức chuẩn khi D = 0. Hệ số của D là chênh lệch dự đoán giữa nhóm D = 1 và nhóm D = 0. Khi có biến kiểm soát nhưng không có tương tác, phép so sánh giữ nguyên các biến kiểm soát.",
      ],
      [
        "One reference for several categories",
        "Chọn một nhóm chuẩn khi biến có nhiều nhóm",
        "For K mutually exclusive exhaustive categories and an intercept, use K − 1 indicators and leave one category as the reference. All K indicators add to one on every row and duplicate the intercept's information. Do not simply encode unordered groups as 1, 2, 3: that imposes an ordering and equal numerical steps.",
        "Với K nhóm không trùng nhau và bao quát mọi quan sát, nếu mô hình có hệ số chặn thì dùng K − 1 biến chỉ báo và chừa một nhóm làm chuẩn. Nếu dùng đủ K biến, tổng của chúng luôn bằng 1 trên mỗi dòng, trùng thông tin với hệ số chặn. Không nên mã hóa nhóm không có thứ tự thành 1, 2, 3 vì cách đó áp thứ tự và khoảng cách số bằng nhau giữa các nhóm.",
      ],
      [
        "Changing the reference changes the comparison",
        "Đổi nhóm chuẩn làm đổi phép so sánh",
        "Releveling a factor changes the intercept and the meaning of displayed contrasts, not the model's fitted values when the same full model and sample are used. To compare two non-reference groups, compute their fitted difference or specify a contrast; do not read a coefficient for a different pair.",
        "Đổi nhóm chuẩn của biến phân loại làm đổi hệ số chặn và ý nghĩa của các chênh lệch trong bảng, chứ không làm đổi giá trị dự đoán khi dùng cùng mô hình đầy đủ và cùng mẫu. Muốn so hai nhóm đều không phải nhóm chuẩn, hãy tính chênh lệch dự đoán hoặc đặt phép so sánh trực tiếp, không đọc hệ số của một cặp khác.",
      ],
    ),
    theory(
      "interaction-changes-slope-and-gap",
      "introduction",
      p(
        "Interactions: read two slopes and a conditional gap",
        "Tương tác: đọc hai hệ số góc và chênh lệch theo điều kiện",
      ),
      interactions,
      p(
        "Substitute the group values before interpreting the interaction.",
        "Thay giá trị của từng nhóm vào biểu thức trước khi diễn giải hệ số tương tác.",
      ),
      [
        "Write the two fitted equations",
        "Viết hai phương trình dự đoán",
        "In a model a + bX + cD + dXD, group zero has intercept a and slope b. Group one has intercept a + c and slope b + d. Thus d is the difference in slopes, not the entire slope for group one. The group difference at X = x is c + dx, not a universal c.",
        "Trong mô hình a + bX + cD + dXD, nhóm 0 có hệ số chặn a và hệ số góc b. Nhóm 1 có hệ số chặn a + c và hệ số góc b + d. Vì vậy, d là chênh lệch giữa hai hệ số góc, không phải toàn bộ hệ số góc của nhóm 1. Chênh lệch nhóm tại X = x là c + dx, không phải lúc nào cũng bằng c.",
      ],
      [
        "Move the zero to a meaningful place",
        "Đặt mốc 0 ở một điểm có ý nghĩa",
        "If zero is outside the usable range, center the continuous variable at a meaningful value. When X is log(area/100), X = 0 at 100 square meters and the indicator coefficient is the group contrast there on the log-outcome scale. Centering shifts some coefficients without changing predicted outcomes or the difference between group slopes.",
        "Nếu giá trị 0 nằm ngoài phạm vi cần xét, hãy đổi mốc của biến liên tục về một giá trị có ý nghĩa. Khi X là log(diện tích/100), X = 0 tại 100 m² và hệ số chỉ báo là chênh lệch giữa nhóm tại đó trên thang log của Y. Đổi mốc làm đổi một số hệ số nhưng không đổi dự đoán hay chênh lệch giữa hai hệ số góc.",
      ],
      [
        "Use predictions to check the reading",
        "Dùng giá trị dự đoán để kiểm cách đọc hệ số",
        "Calculate group predictions at the same two supported X values. A within-group change measures that group's slope for a fixed increment; subtract the changes to isolate the interaction on the model scale. If the outcome is logged, convert log comparisons to ratios only after choosing the group and the X values.",
        "Tính dự đoán của các nhóm tại cùng hai giá trị X nằm trong phạm vi dữ liệu. Mức thay đổi trong từng nhóm phản ánh hệ số góc của nhóm đó ứng với cùng mức đổi X. Lấy hai mức thay đổi trừ nhau để tách phần tương tác trên thang của mô hình. Nếu Y ở thang log, hãy chọn nhóm và các mức X trước khi đổi chênh lệch log thành tỷ số.",
      ],
    ),
  ],
  review: [
    check(
      "In a level–log model, X doubles. Is the exact fitted change β or β × log(2), and what are the units?",
      "Trong mô hình Y theo thang gốc và X theo log, X tăng gấp đôi. Y dự đoán đổi chính xác β hay β × log(2), và theo đơn vị nào?",
      "The change is β × log(2) in the original units of Y. A doubling changes log X by log(2), not one.",
      "Y đổi β × log(2) theo đơn vị gốc của Y. X tăng gấp đôi làm log X tăng log(2), không phải 1.",
    ),
    check(
      "Why is exp(fitted log Y) not generally a prediction of the arithmetic mean of Y?",
      "Vì sao exp(log Y dự đoán) nói chung không dự đoán trung bình cộng của Y?",
      "Exponentiation is nonlinear. The conditional arithmetic mean also depends on the conditional mean of the exponentiated log error.",
      "Hàm mũ phi tuyến. Trung bình cộng có điều kiện còn phụ thuộc vào trung bình có điều kiện của hàm mũ sai số trên thang log.",
    ),
    check(
      "A factor has rural, suburban and urban levels. With an intercept and urban as reference, how is a rural–suburban difference read?",
      "Biến phân loại có ba nhóm nông thôn, ngoại ô và đô thị. Khi có hệ số chặn và đô thị là nhóm chuẩn, đọc chênh lệch nông thôn–ngoại ô thế nào?",
      "Compare the two fitted values holding other inputs fixed or subtract the suburban coefficient from the rural coefficient when there is no interaction.",
      "So hai giá trị dự đoán khi giữ các đầu vào khác không đổi. Nếu không có tương tác, lấy hệ số nhóm nông thôn trừ hệ số nhóm ngoại ô.",
    ),
    check(
      "In 12 + 2X + 4D − XD, what are group one's slope and its gap from group zero at X = 3?",
      "Trong 12 + 2X + 4D − XD, hệ số góc của nhóm 1 là bao nhiêu? Tại X = 3, nhóm 1 cao hơn nhóm 0 bao nhiêu?",
      "Group one has slope 2 − 1 = 1. Its gap at X = 3 is 4 − 3 = 1 outcome unit.",
      "Nhóm 1 có hệ số góc 2 − 1 = 1. Tại X = 3, chênh lệch là 4 − 3 = 1 đơn vị Y.",
    ),
    check(
      "After changing a factor's reference group, should a correctly refitted full model predict different values for the same inputs?",
      "Sau khi đổi nhóm chuẩn của biến phân loại, mô hình đầy đủ ước lượng đúng có cho dự đoán khác với cùng các đầu vào không?",
      "No. If the sample and model space are unchanged, the coefficients describe different comparisons but reconstruct the same predictions.",
      "Không. Nếu giữ nguyên mẫu và tập các mô hình có thể ước lượng, các hệ số đổi cách diễn giải nhưng vẫn tạo cùng giá trị dự đoán.",
    ),
  ],
  reviewLinks: [
    [
      "Hanck et al. §5.7: binary predictor practice",
      open + "5.7-exercises-5.html",
    ],
    [
      "Hanck et al. §8.5: nonlinear terms and interactions",
      open + "8.5-exercises-8.html",
    ],
  ],
  practiceSource: p(
    "Choose the binary-predictor, logarithm, and interaction exercises from the linked pages; other sections on those pages go beyond this chapter. The LMS lab uses original synthetic data and does not require any companion datasets.",
    "Chọn các bài về biến chỉ báo, logarit và tương tác ở các trang được dẫn; những bài khác trên các trang đó có thể nằm ngoài chương này. Bài thực hành LMS dùng dữ liệu giả lập tự tạo, không cần tải dữ liệu của giáo trình bổ trợ.",
  ),
};

export function functionalFormsRows() {
  const { texts, review } = lessonRows(functionalForms);
  const lab = (lang: 0 | 1) =>
    [
      readingSection(
        p(
          "Fit the log model and read its comparisons",
          "Ước lượng mô hình log và đọc các phép so sánh",
        ),
        lang
          ? "Mở [mã R có chú thích tiếng Việt](/course-materials/practice/econometrics/functional-forms-vi.r) trong RStudio và chạy cả tệp. Không cần cài gói. Bảng giả lập có loại cửa hàng (standard hoặc compact), diện tích theo m² và doanh thu theo triệu đồng/tuần. Mô hình dùng log(diện tích/100), nên tại 100 m² biến này bằng 0. Với standard làm nhóm chuẩn, hệ số log diện tích là 0,4, hệ số compact là 0,15 và hệ số tương tác là 0,3."
          : "Open [the annotated R script](/course-materials/practice/econometrics/functional-forms.r) in RStudio and run the whole file. No packages are required. The fictional rows record store format (standard or compact), area in square meters, and turnover in million VND per week. The model uses log(area/100), which is zero at 100 m². With standard as the reference, the log-area slope is 0.4, the compact indicator coefficient is 0.15 and the interaction coefficient is 0.3.",
        lang,
      ),
      independentPractice(
        [
          p(
            "Relevel to compact, then use code to verify that fitted values are unchanged. Use make_contrasts() to compare the two formats at 120 m² and their separate changes when area increases by 25% from 120 m². Report exact geometric-scale changes rather than using elasticity times 25 as if it were exact.",
            "Đổi nhóm chuẩn sang compact, rồi dùng mã để kiểm các giá trị dự đoán không đổi. Dùng make_contrasts() để so hai loại cửa hàng tại 120 m² và so thay đổi riêng của từng loại khi diện tích tăng 25% từ 120 m². Báo mức đổi chính xác trên thang trung bình nhân; không lấy độ co giãn nhân 25 rồi coi đó là kết quả chính xác.",
          ),
          p(
            "Run `other <- fit_forms(shops, reference = 'compact')` and compare `fitted(model)` with `fitted(other)` using `all.equal()`. The compact slope is now 0.7, and the standard interaction is −0.3. With `make_contrasts(other, area = 120, growth = 0.25)`, the compact–standard gap at 120 m² is about 22.72%. From 120 to 150 m², fitted turnover on the geometric scale rises about 9.34% for standard and 16.91% for compact. The exercise does not estimate arithmetic mean turnover or a causal size effect.",
            "Chạy `other <- fit_forms(shops, reference = 'compact')` rồi dùng `all.equal()` để so `fitted(model)` với `fitted(other)`. Hệ số góc của compact giờ là 0,7 và hệ số tương tác của standard là −0,3. Với `make_contrasts(other, area = 120, growth = 0.25)`, chênh lệch compact so với standard tại 120 m² khoảng 22,72%. Khi tăng diện tích từ 120 lên 150 m², doanh thu dự đoán trên thang trung bình nhân tăng khoảng 9,34% với standard và 16,91% với compact. Bài này không ước lượng doanh thu trung bình cộng hay tác động nhân quả của diện tích.",
          ),
        ],
        lang,
      ),
    ].join("\n\n");
  return {
    introduction: {
      key: functionalForms.introKey,
      type: "LESSON_INTRODUCTION" as const,
      title: "Functional forms and qualitative information",
      titleVi: "Dạng hàm và biến phân loại",
      content: textbookMap(functionalForms, 0),
      contentVi: textbookMap(functionalForms, 1),
      estimatedMinutes: 5,
    },
    readings: texts.map(({ after: _, ...row }) => ({
      ...row,
      type: "LESSON_TEXT" as const,
    })),
    lab: {
      key: "functional-forms-r-lab",
      type: "LESSON_WORKSHOP" as const,
      title: "R lab: Verify group differences and elasticities",
      titleVi: "Thực hành R: đối chiếu chênh lệch nhóm và độ co giãn",
      content: lab(0),
      contentVi: lab(1),
      estimatedMinutes: 24,
    },
    practice: { ...review, type: "LESSON_EXPLORATION" as const },
  };
}
