import { composeAssessment } from "../assessment-banks";
import { item, pairs } from "../econometrics/exam-design";
import {
  analyticsPool,
  both,
  one,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { overlapKey } from "./overlap-data";

const cases = [
  item(
    "An observational evaluation balances measured tenure but never records prior management skill.|Nghiên cứu quan sát cân bằng thâm niên đã đo nhưng không ghi năng lực quản lý trước đó.",
    "Balance on tenure does not establish exchangeability with respect to unmeasured skill.|Cân bằng thâm niên không chứng minh hai nhóm so sánh được về năng lực chưa đo.",
    "Justify the assignment assumptions separately from the balance check.|Giải thích giả định phân bổ riêng với phần kiểm tra cân bằng.",
    "Equal measured tenure proves that no unmeasured confounding remains.|Thâm niên bằng nhau chứng minh không còn nhiễu chưa đo.",
    "Report the diagnostic as proof that assignment was random.|Báo bảng chẩn đoán như bằng chứng việc phân bổ là ngẫu nhiên.",
  ),
  item(
    "The smallest workplaces never receive a new safety service but are in the intended ATE population.|Nơi làm việc nhỏ nhất không bao giờ nhận dịch vụ an toàn mới nhưng thuộc tổng thể đích của ATE.",
    "There is no directly observed treated comparison for that stratum.|Không có nhóm nhận quan sát được để so ở mức đó.",
    "Report the unsupported group and either narrow the target or state an extrapolation assumption.|Nêu nhóm thiếu đối chiếu rồi thu hẹp đích hoặc nói rõ giả định ngoại suy.",
    "A positive predicted score proves there were treated observations in the group.|Điểm xu hướng dự đoán dương chứng minh trong nhóm có quan sát được điều trị.",
    "Insert predicted values and label them observed treated outcomes.|Điền giá trị dự đoán rồi ghi như kết quả nhóm nhận đã quan sát.",
  ),
  item(
    "Only midsize firms receive a grant; comparable untreated midsize firms exist. The target is the ATT.|Chỉ doanh nghiệp vừa nhận tài trợ và có doanh nghiệp vừa không nhận phù hợp. Đại lượng đích là ATT.",
    "The untreated contrast needed for ATT lies where recipients occur.|ATT cần phép so không nhận ở nơi có người nhận.",
    "Compare supported midsize recipients with comparable controls and label the target.|So nhóm nhận quy mô vừa với đối chứng phù hợp và ghi rõ đích.",
    "ATT necessarily requires some recipients in every size stratum of the population.|ATT nhất thiết đòi có người nhận trong mọi nhóm quy mô của tổng thể.",
    "Impute a treated outcome for firms that never receive the grant solely to compute ATT.|Dự đoán kết quả khi nhận cho doanh nghiệp không bao giờ nhận chỉ để tính ATT.",
  ),
  item(
    "Effects differ between new and repeat clients, and repeat clients receive the service more often.|Tác động khác giữa khách mới và khách quay lại; khách quay lại nhận dịch vụ thường hơn.",
    "Recipient and population weights can yield different effects.|Trọng số của nhóm nhận và của tổng thể có thể cho tác động khác nhau.",
    "For the ATE, average each group contrast using its share of the target population.|Để tính ATE, lấy trung bình chênh lệch theo tỷ trọng từng nhóm trong tổng thể đích.",
    "ATE and ATT must match whenever they use the same conditional outcome means.|ATE và ATT phải bằng nhau khi dùng cùng các trung bình có điều kiện.",
    "Use the recipients' group shares and label the result the full-population ATE.|Dùng tỷ trọng nhóm nhận rồi gọi kết quả là ATE toàn tổng thể.",
  ),
  item(
    "Several grant recipients reuse one nearby comparison firm in a matching analysis.|Nhiều doanh nghiệp nhận tài trợ dùng chung một đối chứng gần trong phép ghép.",
    "The repeated comparison rows do not represent independent firms.|Các dòng đối chứng dùng lại không đại diện cho doanh nghiệp độc lập.",
    "Report reuse and choose inference that accounts for the matching design.|Báo mức dùng lại và chọn cách suy luận tính đến thiết kế ghép.",
    "Replacement makes each reused control a newly independent observation.|Ghép có dùng lại biến mỗi bản sao đối chứng thành quan sát độc lập.",
    "Report a naive standard error treating duplicated controls as different firms.|Báo sai số chuẩn ngây thơ bằng cách coi đối chứng lặp là doanh nghiệp khác.",
  ),
  item(
    "A distance rule matches faraway employees because there is no caliper.|Quy tắc khoảng cách ghép lao động rất khác nhau vì không giới hạn khoảng cách tối đa.",
    "Completing all matches does not guarantee comparable counterparts.|Ghép đủ mọi trường hợp không bảo đảm các đối tượng có thể so sánh.",
    "Check scaled distance and balance; disclose exclusions under a justified caliper.|Kiểm tra khoảng cách theo thang chuẩn và cân bằng; báo ca bị loại theo ngưỡng có căn cứ.",
    "Nearest available always means substantively close.|Gần nhất trong dữ liệu luôn có nghĩa là đủ giống về thực chất.",
    "Keep every match regardless of distance and omit diagnostics.|Giữ mọi cặp bất kể khoảng cách rồi bỏ chẩn đoán.",
  ),
  item(
    "A rare type of untreated client receives a weight much larger than the rest.|Một nhóm khách đối chứng hiếm có trọng số lớn hơn nhiều so với các lượt còn lại.",
    "A few cases can dominate the weighted comparison and lower effective sample size.|Vài trường hợp có thể chi phối phép so và làm giảm cỡ mẫu hiệu dụng.",
    "Inspect the weight range, effective sample size and measured balance in both arms.|Kiểm tra khoảng trọng số, cỡ mẫu hiệu dụng và cân bằng biến đã đo ở hai nhánh.",
    "The number of source rows fully determines weighted precision.|Số dòng nguồn quyết định hoàn toàn độ chính xác sau đặt trọng số.",
    "Report only the unweighted sample size and hide extreme weights.|Chỉ báo cỡ mẫu gốc và giấu trọng số cực lớn.",
  ),
  item(
    "A propensity model predicts the offer well but the weighted groups still differ in baseline sales.|Mô hình điểm dự đoán việc cấp mã tốt nhưng hai nhóm có trọng số vẫn khác về doanh số ban đầu.",
    "Predictive accuracy is not the covariate-balance objective.|Độ chính xác dự đoán không phải mục tiêu cân bằng biến nền.",
    "Check the model and supported sample before interpreting the weighted estimate.|Kiểm tra mô hình và mẫu có đối chiếu trước khi diễn giải ước lượng.",
    "A high prediction score guarantees baseline sales balance.|Điểm dự đoán cao bảo đảm cân bằng doanh số ban đầu.",
    "Select the model only by its ability to classify treatment status.|Chọn mô hình chỉ theo khả năng phân loại nhóm nhận.",
  ),
  item(
    "A regression analyst wants predicted contrasts for both offer states across all shops.|Người phân tích hồi quy muốn so dự đoán theo hai trạng thái cấp mã cho toàn bộ cửa hàng.",
    "Prediction averaging should use the same baseline covariates in both scenarios.|Khi lấy trung bình dự đoán, hai phương án phải dùng cùng đặc trưng ban đầu.",
    "Set offer to 1 and 0 for each target row, then average the differences.|Lần lượt đặt cấp mã bằng 1 và 0 cho mỗi dòng đích rồi lấy trung bình chênh lệch.",
    "Comparing predictions on actual recipients and actual controls always standardizes to the same covariates.|So dự đoán trên nhóm nhận thật và đối chứng thật luôn chuẩn hóa về cùng đặc trưng.",
    "Leave assignment as observed and interpret different group predictions as standardized.|Giữ nguyên phân bổ quan sát rồi diễn giải dự đoán khác nhóm như đã chuẩn hóa.",
  ),
  item(
    "Analysts exclude firms with near-zero chances of treatment before estimating an effect.|Nhóm phân tích loại doanh nghiệp có xác suất nhận gần bằng 0 trước khi ước lượng.",
    "The retained sample may represent a different population.|Mẫu giữ lại có thể đại diện cho tổng thể khác.",
    "Report the restriction and identify the population remaining in the calculation.|Báo quy tắc giới hạn và nêu tổng thể còn lại trong phép tính.",
    "Support restrictions never alter the causal estimand.|Giới hạn vùng chồng lấp không bao giờ đổi đại lượng nhân quả.",
    "Describe the result as a full-population effect without reporting removals.|Ghi là tác động toàn tổng thể mà không báo quan sát bị loại.",
  ),
] as const;

const ask = (base: Text, en: string, vi: string) =>
  p(`${base[0]} ${en}`, `${base[1]} ${vi}`);
const code =
  "\n\n\x60\x60\x60r\nw <- ifelse(D == 1, 1/e, 1/(1-e))\n\x60\x60\x60";
const match = pairs([
  [
    "ATE weighting|Trọng số ATE",
    "Recreate the target population in each arm|Tái hiện tổng thể đích trong mỗi nhánh",
  ],
  [
    "ATT weighting|Trọng số ATT",
    "Align controls to the treated population|Đưa đối chứng về phân bố của nhóm nhận",
  ],
  [
    "Overlap|Vùng chồng lấp",
    "The relevant counterfactual arm is available|Có nhánh đối chiếu cần thiết",
  ],
  [
    "Effective sample size|Cỡ mẫu hiệu dụng",
    "Measures concentration of weights within an arm|Phản ánh mức tập trung trọng số trong một nhánh",
  ],
  [
    "Caliper|Ngưỡng khoảng cách ghép",
    "Rejects matches that are too distant|Loại cặp có khoảng cách quá xa",
  ],
  [
    "Outcome standardization|Chuẩn hóa kết quả",
    "Average predictions under both scenarios over one target|Lấy trung bình dự đoán hai phương án trên cùng tổng thể đích",
  ],
]);

export const overlapPool = analyticsPool(overlapKey, {
  easy: [
    {
      key: "interpret",
      cases: cases.map(([s, fact, , wrong, action]) =>
        one(
          ask(s, "Which conclusion is supported?", "Kết luận nào có căn cứ?"),
          fact,
          wrong,
          action,
          p(
            "A statistically significant coefficient verifies the assignment mechanism.",
            "Hệ số có ý nghĩa thống kê xác minh được cơ chế phân bổ.",
          ),
        ),
      ),
    },
    {
      key: "repair",
      cases: cases.map(([s, , check, wrong, action]) =>
        one(
          ask(s, "What should the analyst do?", "Người phân tích nên làm gì?"),
          check,
          action,
          wrong,
          p(
            "Omit the rule defining which observations enter the analysis.",
            "Bỏ quy tắc xác định các quan sát được đưa vào phân tích.",
          ),
        ),
      ),
    },
  ],
  medium: [
    {
      key: "audit",
      cases: cases.flatMap(([s, fact, check, wrong, action]) => [
        both(
          ask(
            s,
            "Select the supported conclusion and appropriate action.",
            "Chọn kết luận có căn cứ và cách xử lý phù hợp.",
          ),
          fact,
          check,
          wrong,
          action,
        ),
        both(
          ask(
            s,
            "Select two statements or actions to reject.",
            "Chọn hai nhận định hoặc cách xử lý cần bác bỏ.",
          ),
          wrong,
          action,
          fact,
          check,
        ),
      ]),
    },
    {
      key: "r-weights",
      cases: [
        both(
          p(
            "The code constructs ATE weights. Which changes must it make to target ATT?" +
              code,
            "Mã đang tạo trọng số ATE. Cần sửa gì để nhắm ATT?" + code,
          ),
          p("Use weight 1 for recipients.", "Dùng trọng số 1 cho nhóm nhận."),
          p(
            "Use e/(1-e) for controls on relevant support.",
            "Dùng e/(1-e) cho đối chứng trong vùng có liên quan.",
          ),
          p("Use 1/(1-e) for recipients.", "Dùng 1/(1-e) cho nhóm nhận."),
          p(
            "Give all controls equal weight regardless of e.",
            "Gán mọi đối chứng cùng trọng số bất kể e.",
          ),
        ),
      ],
    },
  ],
  hard: [
    {
      key: "audit-two-designs",
      cases: cases.flatMap(([a, , check, , wrong], i) =>
        cases
          .slice(i + 1)
          .map(([b, , next, , other]) =>
            both(
              p(
                `Study A: ${a[0]} Study B: ${b[0]} Choose a suitable action for each.`,
                `Nghiên cứu A: ${a[1]} Nghiên cứu B: ${b[1]} Chọn một cách xử lý phù hợp cho mỗi nghiên cứu.`,
              ),
              check,
              next,
              wrong,
              other,
            ),
          ),
      ),
    },
  ],
  match,
  diagnose: cases.slice(1, 7).map(([s, , check]) => [s, check]),
});

export const overlapReview = () =>
  composeAssessment(`${overlapKey}-review`, [overlapPool], "SECTION_REVIEW");
