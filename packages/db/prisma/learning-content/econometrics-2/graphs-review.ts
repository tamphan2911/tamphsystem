import { composeAssessment } from "../assessment-banks";
import { item, pairs } from "../econometrics/exam-design";
import {
  analyticsPool,
  both,
  one,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { graphsKey } from "./graphs-data";

const cases = [
  item(
    "Route difficulty affects both assignment of a van and delivery time.|Độ khó tuyến đường ảnh hưởng cả việc phân xe lẫn thời gian giao.",
    "Route difficulty is a common cause on a backdoor path.|Độ khó tuyến là nguyên nhân chung trên đường cửa sau.",
    "Compare within difficulty levels if that adjustment blocks all backdoors and overlap holds.|So trong từng mức độ khó nếu cách đó chặn mọi đường cửa sau và có vùng chồng lấp.",
    "Difficulty is a mediator caused by van assignment.|Độ khó là biến trung gian do việc phân xe gây ra.",
    "Ignore difficulty because it is not the outcome.|Bỏ qua độ khó vì đó không phải kết quả.",
  ),
  item(
    "Training changes skills, and skills affect later wages.|Đào tạo làm đổi kỹ năng; kỹ năng ảnh hưởng tiền lương sau đó.",
    "Training can affect wages through skills.|Đào tạo có thể tác động lên lương qua kỹ năng.",
    "Keep the skill pathway in the comparison when targeting the total effect.|Giữ đường qua kỹ năng khi nhắm tác động tổng.",
    "Skill has no role because wages are measured later.|Kỹ năng không có vai trò vì lương được đo sau.",
    "Control for all post-training skills and label the coefficient the total effect.|Kiểm soát mọi kỹ năng sau đào tạo rồi gọi hệ số là tác động tổng.",
  ),
  item(
    "An invitation and existing ability both increase selection into an interview. Ability also affects later earnings.|Lời mời và năng lực đều làm tăng khả năng được phỏng vấn. Năng lực còn ảnh hưởng thu nhập sau đó.",
    "Selection can create an association between invitations and ability.|Giới hạn theo việc được chọn có thể tạo liên hệ giữa lời mời và năng lực.",
    "Check the full assigned sample rather than analyzing only interviewed people without justification.|Kiểm tra toàn bộ mẫu đã phân thay vì chỉ phân tích người được phỏng vấn khi chưa có căn cứ.",
    "The interview indicator is a common cause of invitation and ability.|Biến được phỏng vấn là nguyên nhân chung của lời mời và năng lực.",
    "Assume interview selection cannot disturb comparability when the invitation was randomized.|Coi việc chọn vào phỏng vấn không thể làm mất khả năng so sánh nếu lời mời được bốc thăm.",
  ),
  item(
    "Device quality is an unmeasured cause of both an upgrade and failures.|Chất lượng thiết bị chưa đo ảnh hưởng cả việc nâng cấp lẫn số lần hỏng.",
    "The unmeasured backdoor could leave the total effect unidentified.|Đường cửa sau qua biến chưa đo có thể làm tác động tổng chưa nhận diện được.",
    "Seek a design that addresses the common cause, or report the remaining assumption.|Tìm thiết kế xử lý nguyên nhân chung hoặc nói rõ giả định còn thiếu.",
    "Any strong predictor of failures blocks the path through device quality.|Mọi biến dự đoán số lần hỏng tốt đều chặn đường qua chất lượng.",
    "Add any available predictor and declare causal identification.|Thêm biến dự đoán bất kỳ rồi tuyên bố đã nhận diện tác động.",
  ),
  item(
    "A treatment was never assigned to the smallest firms in the target population.|Các doanh nghiệp nhỏ nhất trong tổng thể đích không bao giờ nhận can thiệp.",
    "The observed within-size contrast is unavailable in that size stratum.|Không có phép so quan sát trong nhóm quy mô đó.",
    "State the overlap issue and any narrower target or extrapolation assumptions.|Nêu vấn đề chồng lấp và tổng thể đích hẹp hơn hoặc giả định ngoại suy.",
    "A model fitted to larger firms fills in an observed comparison for small firms.|Mô hình từ doanh nghiệp lớn cung cấp một phép so đã quan sát cho doanh nghiệp nhỏ.",
    "Claim the full-population estimate required no support outside the observed treatment cells.|Nói ước lượng toàn tổng thể không cần dữ liệu hỗ trợ ngoài các ô đã có can thiệp.",
  ),
  item(
    "A common effect is not directly observed, but its downstream approval flag is used as a filter.|Không quan sát kết quả chung trực tiếp, nhưng dùng cờ phê duyệt nằm sau nó để lọc mẫu.",
    "Conditioning on a collider's descendant can open the collider path.|Điều kiện hóa theo biến ở sau điểm hội tụ có thể mở đường qua nó.",
    "Trace the path after applying the approval filter.|Lần lại đường nối sau khi áp dụng bộ lọc phê duyệt.",
    "The path always stays closed unless the collider itself is observed.|Đường luôn đóng trừ khi quan sát chính biến hội tụ.",
    "Ignore the filter just because it does not explicitly name the collider.|Bỏ qua bộ lọc chỉ vì nó không gọi tên biến hội tụ.",
  ),
  item(
    "Higher credit limits today may affect next month's spending, which may affect future limits.|Hạn mức tín dụng hôm nay có thể ảnh hưởng chi tiêu tháng sau, rồi tác động trở lại hạn mức tương lai.",
    "Feedback can be represented with separately dated nodes.|Có thể biểu diễn tác động qua lại bằng các đỉnh tách theo kỳ.",
    "Draw arrows forward between successive variables and dates.|Vẽ mũi tên đi tới theo biến và kỳ kế tiếp.",
    "A directed cycle is permitted in a DAG if the two variables are strongly related.|DAG có thể có chu trình hướng nếu hai biến liên hệ mạnh.",
    "Put all periods in one variable node and draw a directed loop.|Gộp mọi kỳ vào một đỉnh rồi vẽ vòng có hướng.",
  ),
  item(
    "A pre-treatment score is jointly caused by two independent determinants, one of later treatment and one of the outcome.|Một điểm đo trước can thiệp do hai yếu tố độc lập tạo ra: một yếu tố ảnh hưởng can thiệp sau đó, yếu tố kia ảnh hưởng kết quả.",
    "A variable measured before treatment can still be a collider.|Biến đo trước can thiệp vẫn có thể là điểm hội tụ.",
    "Check the arrows along the path before deciding whether to control for the score.|Kiểm tra mũi tên trên đường trước khi quyết định có kiểm soát điểm đó không.",
    "All variables measured before treatment are safe controls.|Mọi biến đo trước can thiệp đều an toàn để kiểm soát.",
    "Adjust for the score solely because it was recorded first.|Điều chỉnh theo điểm chỉ vì nó được đo trước.",
  ),
  item(
    "A randomized offer leads to a support call. An unobserved concern affects both the call and sales.|Lời mời được bốc thăm làm phát sinh cuộc gọi hỗ trợ. Một mối lo chưa quan sát ảnh hưởng cả cuộc gọi và doanh số.",
    "Controlling for the call can both block mediation and open a collider path.|Giữ cuộc gọi cố định có thể vừa chặn trung gian vừa mở đường qua điểm hội tụ.",
    "Do not treat the call-adjusted coefficient as a direct effect without additional justification.|Không coi hệ số đã điều chỉnh theo cuộc gọi là tác động trực tiếp nếu chưa có căn cứ bổ sung.",
    "Initial randomization alone guarantees identification after conditioning on the call.|Bốc thăm ban đầu đủ bảo đảm nhận diện sau khi giữ cuộc gọi cố định.",
    "Condition on the call and label the result a proven direct effect.|Giữ cuộc gọi cố định rồi ghi kết quả là tác động trực tiếp đã được chứng minh.",
  ),
  item(
    "A regression coefficient changes sharply after one variable is added.|Hệ số hồi quy đổi mạnh sau khi thêm một biến.",
    "The change alone cannot distinguish bias reduction from bias introduction.|Chỉ sự thay đổi không phân biệt được giảm sai lệch với tạo sai lệch.",
    "Use the estimand and causal structure to justify the inclusion.|Dựa vào đại lượng đích và cấu trúc nhân quả để giải thích việc đưa biến vào.",
    "Any noticeable change proves the added variable corrected confounding.|Hệ số đổi rõ chứng minh biến mới đã xử lý nhiễu.",
    "Keep only the model with the larger coefficient regardless of the graph.|Chỉ giữ mô hình có hệ số lớn hơn bất kể đồ thị.",
  ),
] as const;

const ask = (base: Text, en: string, vi: string) =>
  p(`${base[0]} ${en}`, `${base[1]} ${vi}`);
const match = pairs([
  [
    "D ← X → Y|D ← X → Y",
    "Common-cause fork through X|Đường rẽ qua nguyên nhân chung X",
  ],
  [
    "D → M → Y|D → M → Y",
    "Directed transmission through M|Truyền tác động qua trung gian M",
  ],
  [
    "D → C ← U → Y|D → C ← U → Y",
    "Initially closed at C|Ban đầu bị chặn tại C",
  ],
  [
    "Both treatment states occur within a relevant stratum|Có cả hai trạng thái trong nhóm liên quan",
    "Observed support for a within-stratum comparison|Có dữ liệu cho phép so trong nhóm",
  ],
  [
    "No arrow from X to Y in the proposed graph|Không vẽ mũi tên X sang Y",
    "An assumption about the absence of a direct relation|Giả định không có tác động trực tiếp",
  ],
  [
    "Effect with M intervened on and held fixed|Tác động khi can thiệp giữ M cố định",
    "Controlled direct effect target|Đại lượng tác động trực tiếp có kiểm soát",
  ],
]);

export const graphsPool = analyticsPool(graphsKey, {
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
            "The sample size proves the graph structure.",
            "Cỡ mẫu chứng minh được cấu trúc đồ thị.",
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
            "Choose the control by alphabetical order.",
            "Chọn biến kiểm soát theo thứ tự chữ cái.",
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
            "Select the supported conclusion and suitable action.",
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
            "Select the two claims or actions to reject.",
            "Chọn hai nhận định hoặc cách xử lý cần bác bỏ.",
          ),
          wrong,
          action,
          fact,
          check,
        ),
      ]),
    },
  ],
  hard: [
    {
      key: "audit-two",
      cases: cases.flatMap(([a, , check, , wrong], i) =>
        cases
          .slice(i + 1)
          .map(([b, , next, , other]) =>
            both(
              p(
                `Study A: ${a[0]} Study B: ${b[0]} Choose one suitable action for each study.`,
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
  diagnose: cases.slice(0, 6).map(([s, , check]) => [s, check]),
});

export const graphsReview = () =>
  composeAssessment(`${graphsKey}-review`, [graphsPool], "SECTION_REVIEW");
