import { composeAssessment } from "../assessment-banks";
import { item, pairs } from "../econometrics/exam-design";
import { analyticsPool, both, one, type Text } from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { instrumentsKey } from "./instruments-data";

const cases = [
  item(
    "A randomly mailed training invitation contains advice that can raise sales even without training.|Thư mời tập huấn được gửi ngẫu nhiên nhưng kèm lời khuyên có thể tăng doanh số dù không tập huấn.",
    "Randomization supports independence but does not rule out the direct advice pathway.|Ngẫu nhiên giúp bảo vệ tính độc lập nhưng không loại được đường tác động qua lời khuyên.",
    "Report the assignment effect separately and do not claim the ratio isolates training.|Báo riêng tác động của lời mời và không nói tỷ số tách được tác động tập huấn.",
    "Random invitation guarantees that exclusion holds.|Mời ngẫu nhiên bảo đảm điều kiện loại trừ đúng.",
    "Treat a balanced table of baseline characteristics as proof that the advice cannot affect orders.|Dùng bảng cân bằng đặc trưng ban đầu để khẳng định lời khuyên không thể làm thay đổi số đơn.",
  ),
  item(
    "A randomized text increases take-up of a workshop and also changes average orders.|Tin nhắn được gửi ngẫu nhiên làm tăng tỷ lệ tham dự hội thảo, đồng thời làm thay đổi số đơn trung bình.",
    "The orders contrast is an effect of being assigned the text, not an effect per attendee.|Chênh lệch số đơn đo tác động của việc được gửi tin nhắn, không phải tác động tính trên mỗi người tham dự.",
    "Report the outcome and participation contrasts separately before computing the Wald ratio.|Báo riêng chênh lệch số đơn và tỷ lệ tham dự trước khi tính tỷ số Wald.",
    "The raw orders contrast already gives the effect per attendee regardless of uptake.|Chênh lệch số đơn đã cho tác động trên mỗi người tham dự, bất kể tỷ lệ tham gia.",
    "Compare participants to nonparticipants and call their gap the reduced form.|So người tham gia với người không tham gia rồi gọi chênh lệch đó là dạng rút gọn.",
  ),
  item(
    "An analyst reverses the invitation coding for the outcome contrast but not for the treatment contrast.|Người phân tích đảo mã lời mời khi tính chênh lệch kết quả nhưng không đảo khi tính chênh lệch tham gia.",
    "Reversing only one contrast can reverse the sign of the Wald estimate.|Chỉ đảo một hiệu có thể làm tỷ số Wald đổi dấu.",
    "Use the same order of instrument groups in both differences.|Dùng cùng thứ tự nhóm theo công cụ trong cả hai chênh lệch.",
    "The sign is unaffected no matter which contrast is reversed.|Đảo hiệu nào thì dấu của tỷ số cũng không đổi.",
    "Take the absolute value of the ratio rather than align the coding.|Lấy trị tuyệt đối của tỷ số thay vì thống nhất cách mã hóa.",
  ),
  item(
    "The first stage uses baseline size as a covariate; the second omits it.|Giai đoạn một có biến quy mô ban đầu, còn giai đoạn hai bỏ biến này.",
    "Manual 2SLS includes the same included exogenous controls in both regressions.|Tính 2SLS thủ công dùng cùng các biến kiểm soát ngoại sinh ở hai hồi quy.",
    "Align the controls and analysis sample, then use an IV inference routine for standard errors.|Thống nhất tập biến kiểm soát và mẫu, rồi lấy sai số chuẩn từ cách suy luận IV phù hợp.",
    "After predicting treatment, all first-stage controls become irrelevant to the IV specification.|Khi đã dự đoán việc tham gia thì mọi biến kiểm soát ở giai đoạn một không còn liên quan đến đặc tả IV.",
    "Use the ordinary standard error printed by the regression on fitted treatment as the IV standard error.|Lấy sai số chuẩn thường từ hồi quy trên giá trị tham gia dự đoán làm sai số chuẩn IV.",
  ),
  item(
    "A scholarship reminder barely changes take-up. A small direct reminder effect on outcomes is plausible.|Lời nhắc học bổng hầu như không đổi tỷ lệ nhận. Bản thân lời nhắc có thể làm kết quả thay đổi nhẹ.",
    "A small first stage makes the ratio sensitive to both noise and a direct outcome effect.|Giai đoạn một nhỏ làm tỷ số nhạy với cả sai số lấy mẫu và tác động trực tiếp lên kết quả.",
    "Show the first stage with uncertainty and discuss the direct pathway before claiming a treatment effect.|Báo giai đoạn một cùng độ bất định và thảo luận đường tác động trực tiếp trước khi kết luận về can thiệp.",
    "A small denominator shrinks the effect of any exclusion violation.|Mẫu số nhỏ làm tác hại của vi phạm điều kiện loại trừ giảm đi.",
    "Conclude that a large ratio means the reminder is a strong instrument.|Thấy tỷ số lớn thì kết luận lời nhắc là công cụ mạnh.",
  ),
  item(
    "Invitation rates vary by site, errors may be correlated within site, and the usual first-stage F exceeds 10.|Tỷ lệ được mời khác nhau giữa các địa điểm, sai số trong từng địa điểm có thể tương quan, và F thông thường lớn hơn 10.",
    "The ten-point rule does not settle instrument strength or validity in this design.|Mốc 10 không đủ để kết luận về độ mạnh hay tính hợp lệ của công cụ trong thiết kế này.",
    "Choose strength diagnostics and weak-identification inference appropriate to the assignment and clustering.|Chọn chẩn đoán độ mạnh và cách suy luận khi nhận diện yếu phù hợp với phân bổ và cấu trúc cụm.",
    "Any first-stage F above 10 proves conventional intervals are accurate.|F vượt 10 luôn chứng minh khoảng tin cậy thông thường chính xác.",
    "Ignore site-level dependence solely because the first stage looks significant.|Bỏ tương quan trong địa điểm chỉ vì giai đoạn một có vẻ có ý nghĩa.",
  ),
  item(
    "The assignment indicator records who got an invitation, and a manager wants to label each attendee's compliance type.|Dữ liệu ghi ai được mời và quản lý muốn biết từng người dự thuộc nhóm phản ứng nào.",
    "The observed invitation and attendance do not reveal the same person's unobserved participation decision.|Lời mời và việc dự quan sát được không cho biết người đó sẽ quyết định thế nào trong trạng thái còn lại.",
    "Define types using both potential participation states and distinguish them from observed groups.|Định nghĩa các nhóm theo hai trạng thái tham gia tiềm năng và tách chúng khỏi các nhóm quan sát.",
    "All invited attendees must have been induced to attend by the invitation.|Ai được mời và đã dự thì chắc chắn chỉ dự nhờ lời mời.",
    "Treat the full set of invited attendees as known compliers in the report.|Ghi toàn bộ người được mời đã dự là nhóm chắc chắn tham gia nhờ lời mời.",
  ),
  item(
    "One firm would take training without an invitation, but would decline if invited.|Một doanh nghiệp sẽ tự tập huấn nếu không được mời, nhưng sẽ từ chối khi được mời.",
    "This firm's potential decisions violate monotonicity under the chosen coding.|Hai quyết định tiềm năng của doanh nghiệp này vi phạm tính đơn điệu theo cách mã hóa đã chọn.",
    "Do not interpret the Wald ratio as a simple average for those induced to train without defending monotonicity.|Đừng đọc tỷ số Wald như trung bình đơn giản cho nhóm tham gia nhờ lời mời nếu chưa bảo vệ tính đơn điệu.",
    "The firm is a complier because its decision changes.|Doanh nghiệp thuộc nhóm tham gia nhờ lời mời vì quyết định thay đổi.",
    "Assume a positive average first stage rules out every individual reaction in the opposite direction.|Coi giai đoạn một trung bình dương là đủ để loại mọi phản ứng cá nhân theo chiều ngược lại.",
  ),
  item(
    "Uptake of support rises at a score threshold, and the average outcome also varies smoothly with score away from it.|Tỷ lệ nhận hỗ trợ tăng tại ngưỡng điểm, còn kết quả trung bình cũng biến đổi theo điểm khi ở xa ngưỡng.",
    "The estimand under fuzzy RD concerns compliers at the threshold, not every eligible unit.|Đại lượng đích của thiết kế ngưỡng mềm nói về nhóm đổi quyết định tại ngưỡng, không phải mọi đối tượng đủ điều kiện.",
    "Fit both right-minus-left limits within a compatible local window before taking their ratio.|Khớp cả hai chênh lệch giới hạn phải trừ trái trong cửa sổ cục bộ tương thích rồi mới chia.",
    "Full-sample differences by eligibility must equal differences of limits at the cutoff.|Chênh lệch gộp theo điều kiện nhận phải bằng chênh lệch giới hạn tại ngưỡng.",
    "Divide the raw outcome difference by a local participation jump and interpret the mixed ratio as local.|Chia chênh lệch kết quả gộp cho bước nhảy tham gia cục bộ rồi gọi tỷ số pha trộn là tác động tại ngưỡng.",
  ),
  item(
    "An analyst tests a candidate effect even though the first stage is uncertain.|Người phân tích muốn kiểm tra một giá trị tác động giả định dù giai đoạn một còn bất định.",
    "An Anderson–Rubin test can use the instrument coefficient for the outcome minus candidate effect times treatment.|Kiểm định Anderson–Rubin có thể dùng hệ số của công cụ khi biến phụ thuộc là kết quả trừ tác động giả định nhân với can thiệp.",
    "Invert tests suited to the design and allow the confidence set to be wide or unbounded.|Giữ các giá trị không bị bác bỏ bằng kiểm định phù hợp và chấp nhận tập tin cậy rộng hoặc không bị chặn.",
    "Testing the transformed outcome automatically proves the instrument is exogenous.|Kiểm định trên kết quả đã biến đổi tự động chứng minh công cụ ngoại sinh.",
    "Reject wide confidence sets and keep only intervals centered on the Wald estimate.|Bỏ các tập tin cậy rộng và chỉ giữ khoảng lấy ước lượng Wald làm tâm.",
  ),
] as const;

const ask = (s: Text, en: string, vi: string) => p(`${s[0]} ${en}`, `${s[1]} ${vi}`);
const code = "\n\n\x60\x60\x60r\nfirst <- lm(trained ~ offer + size, data = sample)\nsecond <- lm(orders ~ trained, data = sample)\n\x60\x60\x60";
export const instrumentsPool = analyticsPool(instrumentsKey, {
  easy: [
    { key: "interpret", cases: cases.map(([s, fact, , wrong, action]) => one(ask(s, "Which statement is correct?", "Nhận định nào đúng?"), fact, wrong, action, p("Any significant result proves that both instrument assumptions hold.", "Hễ kết quả có ý nghĩa thì cả hai giả định về công cụ đều đúng."))) },
    { key: "next-check", cases: cases.map(([s, , next, wrong, action]) => one(ask(s, "What should the analyst do?", "Người phân tích nên làm gì?"), next, action, wrong, p("Report the final coefficient without describing the instrument.", "Chỉ báo hệ số cuối mà không mô tả biến công cụ."))) },
  ],
  medium: [
    { key: "audit", cases: cases.flatMap(([s, fact, next, wrong, action]) => [
      both(ask(s, "Select a supported conclusion and an appropriate next step.", "Chọn kết luận có căn cứ và bước tiếp theo phù hợp."), fact, next, wrong, action),
      both(ask(s, "Select two statements or actions to reject.", "Chọn hai nhận định hoặc cách làm cần bác bỏ."), wrong, action, fact, next),
    ]) },
    { key: "repair-2sls-r", cases: [both(
      p("Which two changes reproduce the manual 2SLS point calculation with the specified control? The rows contain no missing values." + code, "Với dữ liệu không thiếu giá trị, hai thay đổi nào giúp tính hệ số điểm 2SLS thủ công theo đúng biến kiểm soát đã chọn?" + code),
      p("Use fitted(first) rather than trained in the second regression.", "Dùng fitted(first) thay trained trong hồi quy thứ hai."),
      p("Include size in the second regression, too.", "Giữ cả size trong hồi quy thứ hai."),
      p("Replace size by offer in the second regression.", "Thay size bằng offer trong hồi quy thứ hai."),
      p("Use the first-stage residual instead of the fitted value in place of trained.", "Dùng phần dư giai đoạn một thay giá trị dự đoán để thế biến trained."),
    )] },
  ],
  hard: [{ key: "audit-two-designs", cases: cases.flatMap(([a, , next, , reject], i) => cases.slice(i + 1).map(([b, , follow, , other]) => both(
    p(`Study A: ${a[0]} Study B: ${b[0]} Choose an appropriate action for each.`, `Nghiên cứu A: ${a[1]} Nghiên cứu B: ${b[1]} Chọn cách xử lý phù hợp cho mỗi nghiên cứu.`), next, follow, reject, other,
  ))) }],
  match: pairs([
    ["First stage|Giai đoạn một", "Difference in take-up by assignment|Chênh lệch tỷ lệ tham gia theo phân bổ"],
    ["Reduced form|Dạng rút gọn", "Difference in outcomes by assignment|Chênh lệch kết quả theo phân bổ"],
    ["Exclusion|Điều kiện loại trừ", "No path from assignment to the outcome except through treatment|Không có đường từ phân bổ tới kết quả ngoài đường qua can thiệp"],
    ["Monotonicity|Tính đơn điệu", "No one responds to the instrument by changing treatment in the opposite direction|Không có đối tượng đổi trạng thái nhận can thiệp theo chiều ngược lại"],
    ["Complier|Người tham gia nhờ công cụ", "Would attend only when encouraged|Chỉ tham gia khi được khuyến khích"],
    ["Weak first stage|Giai đoạn một yếu", "Assignment shifts participation too little for a stable ratio|Phân bổ làm tỷ lệ tham gia đổi quá ít để tỷ số ổn định"],
  ]),
  diagnose: cases.slice(4).map(([s, , next]) => [s, next]),
});

export const instrumentsReview = () => composeAssessment(`${instrumentsKey}-review`, [instrumentsPool], "SECTION_REVIEW");
