import {
  lessonRows,
  p,
  textbookMap,
  type Concept,
  type TextbookSection,
} from "../textbook-path/model";
import {
  covarianceWorkshop,
  frontierPractice,
} from "./diversification-workshops";
import {
  investmentDiversificationId,
  investmentDiversificationReadings as r,
} from "./textbook";

const introKey = "introduction";
const concept = (
  key: string,
  title: Concept["title"],
  passage: Concept["passage"],
  focus: Concept["focus"],
  theory: Concept["theory"],
): Concept => ({
  key,
  after: introKey,
  title,
  passage,
  focus,
  theory,
  passageHeading: p("Assigned reading", "Tài liệu đọc"),
});

const section: TextbookSection = {
  moduleId: investmentDiversificationId,
  introKey,
  coreKeys: [],
  bookRange: p(
    "Bodie, Kane, and Marcus, Investments, 11th ed., §§7.1–7.4: diversification (p. 194), two risky assets (p. 195), asset allocation (p. 203), and the Markowitz model (p. 208). Apply the model to matched-period returns and to a long-only risky sleeve. The course supplies all practice data separately.",
    "Bodie, Kane và Marcus, Investments, ấn bản 11, mục 7.1–7.4: đa dạng hóa (tr. 194), hai tài sản rủi ro (tr. 195), phân bổ tài sản (tr. 203) và mô hình Markowitz (tr. 208). Áp dụng mô hình cho chuỗi tỷ suất cùng kỳ và danh mục rủi ro không bán khống. Khóa học cung cấp riêng toàn bộ số liệu thực hành.",
  ),
  map: p(
    "Unit 2 fixed the risky sleeve before choosing its share of total wealth. This unit builds the sleeve itself. After explaining shared exposure and covariance, construct feasible mixes and find where the minimum-variance and efficient choices differ. Then retest with a different correlation assumption. Basic variance and return compounding are assumed.",
    "Chương 2 coi phần tài sản rủi ro là đã cho rồi mới chọn tỷ trọng của nó trong tổng vốn. Chương này đi vào cách xây dựng phần đó. Sau khi nắm rủi ro chung và hiệp phương sai, hãy lập các danh mục khả thi, phân biệt nghiệm phương sai thấp nhất với các điểm hiệu quả, rồi thử đổi giả định tương quan. Nên ôn phương sai và cách ghép tỷ suất qua các kỳ.",
  ),
  concepts: [
    concept(
      "shared-risk",
      p("Diversification and shared exposure", "Đa dạng hóa và rủi ro chung"),
      r.diversification,
      p(
        "In the diversification discussion, distinguish holding more securities from holding securities driven by different risks. Treat the historical examples as illustrations, not a recommendation.",
        "Trong phần đa dạng hóa, phân biệt nắm nhiều mã với nắm các mã chịu tác động của những rủi ro khác nhau. Dữ liệu quá khứ trong bài đọc chỉ để minh họa.",
      ),
      [
        [
          p(
            "The number of positions is not the same as diversification",
            "Nhiều khoản nắm giữ chưa chắc đã đa dạng",
          ),
          p(
            "Diversification spreads exposure across assets so one event need not move every holding in the same direction. A firm-specific event affects a particular issuer or small group. A common shock, such as a broad change in financing conditions, can affect many holdings together. Many companies with similar clients, borrowing terms, or currencies can leave a portfolio concentrated even when no single holding is large. Adding names does not erase a shared factor.",
            "Đa dạng hóa là phân tán vốn sao cho một biến cố không nhất thiết kéo mọi khoản đầu tư theo cùng hướng. Sự kiện riêng của doanh nghiệp chủ yếu ảnh hưởng một bên phát hành hoặc một nhóm nhỏ. Cú sốc chung, chẳng hạn điều kiện vay vốn thắt chặt trên diện rộng, có thể ảnh hưởng đồng thời nhiều khoản. Nắm nhiều doanh nghiệp có cùng nhóm khách hàng, điều kiện vay hoặc đồng tiền vẫn có thể tập trung rủi ro dù từng khoản không lớn.",
          ),
        ],
        [
          p(
            "An equal-weight example exposes the remaining risk",
            "Một ví dụ tỷ trọng bằng nhau cho thấy phần rủi ro còn lại",
          ),
          p(
            "Suppose n equally weighted assets have identical variance σ² and identical pairwise correlation ρ in a valid model. Their portfolio variance is σ²[ρ+(1−ρ)/n]. The diagonal terms decline with n, while for a fixed positive ρ the shared component remains. This special formula does not apply unchanged to arbitrary weights or unequal covariances. Check exposures and loss scenarios as well as the count.",
            "Giả sử n tài sản có tỷ trọng bằng nhau, cùng phương sai σ² và mọi cặp có cùng tương quan ρ trong một mô hình hợp lệ. Phương sai danh mục bằng σ²[ρ+(1−ρ)/n]. Phần rủi ro riêng giảm khi n tăng, nhưng với ρ dương cố định vẫn còn phần rủi ro chung. Công thức riêng này không dùng nguyên vẹn khi tỷ trọng hoặc các hiệp phương sai khác nhau. Ngoài việc đếm số mã, hãy kiểm tra nguồn rủi ro và các kịch bản lỗ.",
          ),
        ],
      ],
    ),
    concept(
      "covariance",
      p(
        "Covariance, correlation and matched data",
        "Hiệp phương sai, tương quan và dữ liệu cùng kỳ",
      ),
      r.covariance,
      p(
        "Use the public introduction to separate return weights across assets from covariance between asset returns. The calculations below give the required formulas without sign-in.",
        "Đọc phần giới thiệu công khai để phân biệt tỷ trọng vốn giữa các tài sản với hiệp phương sai giữa các tỷ suất. Công thức cần dùng nằm trong bài này, không cần đăng nhập để xem.",
      ),
      [
        [
          p(
            "Center and pair first",
            "Trừ trung bình và ghép đúng kỳ trước khi tính",
          ),
          p(
            "Covariance is the average product of two deviations from their respective means, with the weighting convention stated. It is positive when the series tend to be above or below their means together. For n historical pairs, the sample estimate is Σ[(A_t−mean_A)(B_t−mean_B)]/(n−1). For a specified joint distribution, weight each product by the joint state probability, with no n−1 adjustment. Use the same dates, currency, frequency and total-return basis. Independently sorting each series destroys the original pairs.",
            "Hiệp phương sai đo bình quân tích hai độ lệch so với trung bình riêng của từng chuỗi, theo cách đặt trọng số đã nêu. Nó dương khi hai chuỗi thường cùng cao hơn hoặc cùng thấp hơn trung bình. Với n cặp quan sát lịch sử, ước tính mẫu bằng Σ[(A_t−trung bình A)(B_t−trung bình B)]/(n−1). Nếu đề cho toàn bộ phân phối chung, nhân tích độ lệch với xác suất từng tình huống rồi cộng, không chia cho n−1. Dùng cùng ngày, đồng tiền, tần suất và cách tính tỷ suất toàn phần. Không được sắp xếp hai chuỗi riêng vì sẽ mất cặp quan sát gốc.",
          ),
        ],
        [
          p(
            "Normalize covariance to compare association",
            "Chuẩn hóa để đọc mức độ đồng biến",
          ),
          p(
            "Correlation is covariance divided by the product of both positive standard deviations. It is dimensionless and between −1 and +1. Covariance is in squared return units, so a decimal covariance cannot be combined with volatilities entered as whole percentage numbers. Zero correlation means no linear association under the chosen distribution or sample, not independence. If either variance is zero, correlation is undefined; the deterministic series still contributes zero covariance.",
            "Hệ số tương quan bằng hiệp phương sai chia cho tích hai độ lệch chuẩn dương. Hệ số này không có đơn vị và nằm từ −1 đến +1. Đơn vị của hiệp phương sai là bình phương đơn vị tỷ suất, nên không được ghép hiệp phương sai tính từ số thập phân với độ biến động nhập theo số phần trăm nguyên. Tương quan bằng 0 chỉ nói không thấy liên hệ tuyến tính trong phân phối hoặc mẫu đang xét, không có nghĩa độc lập. Nếu một phương sai bằng 0 thì tương quan không xác định; chuỗi có tỷ suất cố định vẫn cho hiệp phương sai bằng 0.",
          ),
        ],
      ],
    ),
    concept(
      "feasible-mixes",
      p(
        "Risk and return of a two-asset mix",
        "Rủi ro và tỷ suất của danh mục hai tài sản",
      ),
      r.feasible,
      p(
        "Find the lecture segment on calculating mean and variance from the portfolio-theory page. Reconcile the weight on the covariance term with the formula here.",
        "Trong trang Portfolio Theory, tìm đoạn giảng về tính kỳ vọng và phương sai. Đối chiếu hệ số của số hạng hiệp phương sai với công thức trong bài.",
      ),
      [
        [
          p(
            "Weights affect the mean and variance differently",
            "Tỷ trọng ảnh hưởng khác nhau đến kỳ vọng và phương sai",
          ),
          p(
            "For a fully invested two-asset portfolio with weight w in A, the expected return is wμ_A+(1−w)μ_B. Its variance is w²σ_A²+(1−w)²σ_B²+2w(1−w)c, where c=ρσ_Aσ_B. The cross term appears twice because A with B and B with A are the same pair in the covariance matrix. Take the square root to report volatility. Do not use wσ_A+(1−w)σ_B except when the assumptions imply that special result, such as perfect positive correlation and nonnegative weights.",
            "Với danh mục đầu tư hết vốn vào hai tài sản, tỷ trọng A là w, kỳ vọng danh mục bằng wμ_A+(1−w)μ_B. Phương sai bằng w²σ_A²+(1−w)²σ_B²+2w(1−w)c, trong đó c=ρσ_Aσ_B. Số hạng chéo có hệ số 2 vì ma trận hiệp phương sai chứa cả cặp A với B và B với A. Lấy căn bậc hai để có độ biến động. Không lấy bình quân độ biến động theo tỷ trọng trừ trường hợp đặc biệt, chẳng hạn tương quan dương hoàn hảo và các tỷ trọng không âm.",
          ),
        ],
        [
          p(
            "A feasible set comes from allowed weights",
            "Tập phương án khả thi hình thành từ các tỷ trọng được phép",
          ),
          p(
            "The feasible set contains all return-risk pairs produced by allowed holdings. In a long-only, two-asset sleeve, w lies from 0 to 1. A cap or minimum narrows this interval. At fixed nonnegative interior weights, increasing correlation raises modeled variance but does not change the expected return. At either single-asset endpoint, there is no cross term. At correlation −1, an appropriate offsetting pair can produce zero modeled variance, but neither real-world correlation nor matching exposures is guaranteed to persist.",
            "Tập khả thi gồm mọi cặp tỷ suất và rủi ro tạo được từ các khoản đầu tư được phép. Với hai tài sản không bán khống, w nằm từ 0 đến 1; giới hạn tối thiểu hay tối đa có thể thu hẹp đoạn này. Khi giữ nguyên hai tỷ trọng dương, tương quan tăng làm phương sai tăng nhưng không đổi kỳ vọng. Nếu chỉ giữ một tài sản, số hạng chéo bằng 0. Khi tương quan bằng −1, có thể chọn hai tỷ trọng bù nhau để phương sai mô hình bằng 0, nhưng không có bảo đảm rằng tương quan và mức độ bù trừ sẽ giữ nguyên ngoài thực tế.",
          ),
        ],
      ],
    ),
    concept(
      "efficient-frontier",
      p(
        "Minimum variance and the efficient frontier",
        "Phương sai tối thiểu và đường biên hiệu quả",
      ),
      r.frontier,
      p(
        "Read the public learning outcomes and summary on the minimum-variance and efficient frontiers. Restate why an efficient choice need not have the lowest volatility of all choices.",
        "Đọc mục tiêu và tóm tắt công khai về đường biên phương sai tối thiểu và đường biên hiệu quả. Giải thích vì sao một điểm hiệu quả không nhất thiết có độ biến động thấp nhất trong cả tập.",
      ),
      [
        [
          p(
            "Find the global minimum under the allowed bounds",
            "Tìm điểm có phương sai thấp nhất trong giới hạn",
          ),
          p(
            "The global minimum-variance (GMV) portfolio minimizes variance among permitted choices regardless of its expected return. For two assets and a strictly convex variance curve, the unrestricted weight in A is (σ_B²−c)/(σ_A²+σ_B²−2c). The denominator is Var(A−B). If it is positive, minimize over any single allowed interval by using the unrestricted result when it lies inside, otherwise its nearer endpoint. If the denominator is zero in a valid covariance model, the risky returns differ only by a constant and the portfolio variance is unchanged by the weights; then use other objectives to choose.",
            "Danh mục phương sai tối thiểu toàn cục (GMV) có phương sai thấp nhất trong các phương án được phép, chưa đặt mục tiêu sinh lời. Với hai tài sản và đường phương sai lồi nghiêm ngặt, nghiệm không giới hạn của tỷ trọng A bằng (σ_B²−c)/(σ_A²+σ_B²−2c). Mẫu số là Var(A−B). Khi mẫu dương, nếu nghiệm nằm trong đoạn cho phép thì dùng nó; nếu nằm ngoài thì lấy đầu mút gần nhất. Nếu mẫu bằng 0 trong một mô hình hiệp phương sai hợp lệ, tỷ suất hai tài sản chỉ khác nhau một hằng số và phương sai không đổi theo tỷ trọng. Lúc đó phải dùng mục tiêu khác để chọn.",
          ),
        ],
        [
          p(
            "Dominance determines the efficient choices",
            "So phương án nào trội hơn để tìm điểm hiệu quả",
          ),
          p(
            "A portfolio is dominated if another permitted portfolio has no higher volatility and no lower expected return, with at least one strict improvement. The efficient frontier is the collection of undominated points in this mean-variance model. With a positive difference in expected returns, raising the higher-return asset from the constrained GMV toward its maximum weight raises expected return and, when the curve is strictly convex, raises risk. Choices on the other side of the GMV have lower return and no risk advantage. A target return adds a second constraint; the GMV need not meet it.",
            "Một danh mục bị lấn át nếu có phương án khác không biến động hơn và không có kỳ vọng thấp hơn, đồng thời tốt hơn hẳn ít nhất một mặt. Đường biên hiệu quả gồm các điểm không bị lấn át theo hai tiêu chí này. Nếu hai mức kỳ vọng khác nhau, tăng tỷ trọng tài sản sinh lời cao hơn từ nghiệm GMV đến mức tối đa sẽ tăng kỳ vọng và, khi đường phương sai lồi nghiêm ngặt, tăng rủi ro. Ở phía còn lại của GMV, tỷ suất thấp hơn mà không có lợi thế về rủi ro. Yêu cầu sinh lời tối thiểu là ràng buộc bổ sung; nghiệm GMV có thể không đạt.",
          ),
        ],
      ],
    ),
    concept(
      "assumption-stress",
      p(
        "Stress the assumptions before using the frontier",
        "Thử thay giả định trước khi dùng đường biên",
      ),
      r.stress,
      p(
        "Read the public discussion of formal allocation and policy ranges. Name a real constraint that is not represented by an unconstrained optimizer.",
        "Đọc phần công khai về quy trình phân bổ và biên độ tỷ trọng. Nêu một ràng buộc thực tế mà nghiệm tối ưu không giới hạn bỏ qua.",
      ),
      [
        [
          p(
            "A frontier is conditional on the inputs",
            "Đường biên chỉ đúng theo bộ giả định đang dùng",
          ),
          p(
            "Forecast means, variances and correlations are uncertain. Small samples, mismatched dates, stale valuations and regime changes can make a precise-looking optimum unreliable. Increase correlation or change expected returns in separate scenarios and record which choices cease to meet the mandate. With more than two assets, pairwise correlations must also jointly define a valid covariance matrix; checking each pair stays between −1 and +1 is not sufficient.",
            "Kỳ vọng, phương sai và tương quan dự báo đều bất định. Mẫu nhỏ, lệch ngày, giá định giá cập nhật chậm hoặc điều kiện thị trường thay đổi có thể khiến một nghiệm trông rất chính xác lại không đáng tin. Thử tăng tương quan hoặc thay kỳ vọng ở các kịch bản riêng, rồi ghi phương án nào không còn đạt yêu cầu. Khi có nhiều hơn hai tài sản, cả nhóm hệ số phải tạo thành ma trận hiệp phương sai hợp lệ; kiểm tra từng cặp nằm từ −1 đến +1 vẫn chưa đủ.",
          ),
        ],
        [
          p(
            "Report infeasibility explicitly",
            "Nói rõ khi không có phương án khả thi",
          ),
          p(
            "A mix can be efficient on paper and still unacceptable because of spending dates, transaction costs, limits on positions, or a stress threshold. If no allowed mix meets all limits, do not recommend the least-bad point as if it passed. Explain which requirements conflict and which assumptions drive that conflict. Discuss authorization before changing eligible assets or objectives. Keep the original comparison and the alternative assumptions visible.",
            "Một danh mục có thể hiệu quả trên giấy nhưng vẫn không phù hợp vì hạn chi tiền, phí giao dịch, giới hạn vị thế hoặc ngưỡng rủi ro khi thị trường xấu. Nếu không danh mục nào đạt đủ yêu cầu, đừng chọn phương án ít bất lợi nhất rồi báo coi như đã đạt. Nêu rõ yêu cầu nào xung đột và giả định nào gây ra xung đột. Cần đúng thẩm quyền trước khi sửa mục tiêu hoặc danh sách tài sản được phép. Giữ lại kết quả của cả bộ giả định gốc và bộ thay thế để đối chiếu.",
          ),
        ],
      ],
    ),
  ],
  review: [
    [
      p(
        "Do twenty bank stocks automatically diversify funding-rate exposure?",
        "Nắm hai mươi cổ phiếu ngân hàng có tự động phân tán rủi ro lãi suất huy động không?",
      ),
      p(
        "No. They can share the same driver even when issuer-specific events differ.",
        "Không. Chúng có thể cùng chịu tác động từ một nguồn, dù từng ngân hàng còn có rủi ro riêng.",
      ),
    ],
    [
      p(
        "Correlation is 0.25 and monthly volatilities are 8% and 4%. Find decimal monthly covariance.",
        "Tương quan bằng 0,25; độ biến động tháng lần lượt là 8% và 4%. Tính hiệp phương sai tháng bằng số thập phân.",
      ),
      p(
        "0.25 × 0.08 × 0.04 = 0.0008. Do not combine decimal variance with whole-percent units.",
        "0,25 × 0,08 × 0,04 = 0,0008. Không ghép phương sai thập phân với đơn vị phần trăm nguyên.",
      ),
    ],
    [
      p(
        "Why pair March returns with March returns before estimating covariance?",
        "Vì sao phải ghép tỷ suất tháng 3 với tỷ suất tháng 3 trước khi tính hiệp phương sai?",
      ),
      p(
        "Covariance relates the deviations that occurred together. Sorting or mixing dates independently changes these products.",
        "Hiệp phương sai đo quan hệ giữa các độ lệch xuất hiện cùng lúc. Xếp hạng hoặc trộn mốc thời gian riêng cho từng chuỗi sẽ làm sai các tích đó.",
      ),
    ],
    [
      p(
        "With nonnegative weights, what happens to expected return if only correlation rises?",
        "Nếu các tỷ trọng không âm và chỉ có tương quan tăng thì kỳ vọng danh mục thay đổi thế nào?",
      ),
      p(
        "It stays fixed. With both weights positive and nonzero volatilities, the positive change in the cross term increases variance.",
        "Không đổi. Nếu cả hai tỷ trọng và độ biến động đều dương thì số hạng chéo tăng, làm phương sai tăng.",
      ),
    ],
    [
      p(
        "A has an expected return of 6% at 8% volatility; B has 6% at 9%. Which is dominated if both are allowed?",
        "A kỳ vọng sinh lời 6% ở độ biến động 8%; B cũng kỳ vọng 6% nhưng biến động 9%. Nếu đều được phép, phương án nào bị lấn át?",
      ),
      p(
        "B, because A gives the same expected return at lower modeled risk.",
        "B, vì A có cùng kỳ vọng nhưng ít biến động hơn theo mô hình.",
      ),
    ],
    [
      p(
        "What if the unrestricted Growth weight is −15% in a long-only minimum-variance problem?",
        "Nghiệm tỷ trọng Tăng trưởng không giới hạn là −15%. Nếu cấm bán khống thì chọn thế nào để phương sai nhỏ nhất?",
      ),
      p(
        "With a strictly convex two-asset variance curve, choose the 0% endpoint. A negative option is infeasible.",
        "Với đường phương sai lồi nghiêm ngặt của hai tài sản, chọn đầu mút 0%. Tỷ trọng âm không được phép.",
      ),
    ],
    [
      p(
        "Can a minimum-variance mix below a mandatory return target be approved merely because it is efficient?",
        "Danh mục có phương sai nhỏ nhất nhưng không đạt mục tiêu sinh lời bắt buộc có được duyệt chỉ vì nằm trên biên hiệu quả không?",
      ),
      p(
        "No. First restrict the choices to those meeting the target, then assess risk. If none pass all limits, document that result.",
        "Không. Trước hết chỉ xét các phương án đạt mục tiêu rồi đánh giá rủi ro. Nếu không phương án nào đạt đủ các giới hạn, phải ghi rõ kết quả đó.",
      ),
    ],
  ],
  reviewLinks: [],
  practiceSource: p(
    "The original checks above and the independent frontier workshop cover Chapter 7 reasoning. If you have the textbook, follow those with its problems on two risky assets and portfolio selection.",
    "Các câu trên và bài tự luyện đường biên dùng kiến thức chương 7. Nếu có giáo trình, làm tiếp bài cuối chương về hai tài sản rủi ro và cách chọn danh mục.",
  ),
};

const { texts, review } = lessonRows(section);
const title = p(
  "Diversification, covariance and the efficient frontier",
  "Đa dạng hóa, hiệp phương sai và đường biên hiệu quả",
);
export const investmentDiversification = {
  id: investmentDiversificationId,
  title: title[0],
  titleVi: title[1],
  lessons: [
    {
      key: introKey,
      title: title[0],
      titleVi: title[1],
      content: textbookMap(section, 0),
      contentVi: textbookMap(section, 1),
      estimatedMinutes: 8,
      type: "LESSON_INTRODUCTION" as const,
    },
    ...texts.map(({ after: _, ...lesson }) => ({
      ...lesson,
      type: "LESSON_TEXT" as const,
    })),
    {
      key: "covariance-workshop",
      title: "Workshop: Estimate co-movement from paired returns",
      titleVi: "Ví dụ có hướng dẫn: Đo mức đồng biến từ tỷ suất cùng tháng",
      content: covarianceWorkshop[0],
      contentVi: covarianceWorkshop[1],
      estimatedMinutes: 27,
      type: "LESSON_WORKSHOP" as const,
    },
    {
      key: "frontier-practice",
      title:
        "Independent practice: Rebuild the frontier after a correlation shock",
      titleVi: "Tự luyện: Lập lại đường biên khi tương quan tăng",
      content: frontierPractice[0],
      contentVi: frontierPractice[1],
      estimatedMinutes: 32,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
