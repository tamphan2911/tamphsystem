import { composeAssessment } from "../assessment-banks";
import { item, pairs } from "../econometrics/exam-design";
import { analyticsPool, both, one, type Text } from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { discontinuityKey } from "./discontinuity-data";

const cases = [
  item(
    "A score of at least 60 guarantees an offer, but some eligible applicants reject it.|Từ 60 điểm trở lên chắc chắn được mời tham gia, nhưng một số người đủ điều kiện từ chối.",
    "The offer can be sharp while actual participation is fuzzy.|Lời mời có thể theo ngưỡng cứng, còn việc tham gia thực tế theo ngưỡng mềm.",
    "Plot actual participation rates on both sides before interpreting the outcome jump.|Vẽ tỷ lệ tham gia thực tế ở hai phía trước khi diễn giải bước nhảy kết quả.",
    "The offer rule guarantees that everyone above 60 participates.|Quy tắc gửi lời mời bảo đảm ai trên 60 cũng tham gia.",
    "Call the outcome jump the participation effect without inspecting uptake.|Gọi bước nhảy kết quả là tác động của việc tham gia mà không xem tỷ lệ thực nhận.",
  ),
  item(
    "The separate follow-up outcome curves rise with the score and have different slopes.|Hai đường kết quả sau can thiệp đều tăng theo điểm nhưng có độ dốc khác nhau.",
    "Continuity concerns whether each potential-outcome mean jumps, not whether an observed slope is zero.|Liên tục xét từng trung bình tiềm năng có nhảy hay không, không xét độ dốc quan sát có bằng 0 hay không.",
    "Compare the fitted limits at the cutoff and justify continuity of both potential-outcome means there.|So hai giới hạn dự đoán tại ngưỡng và giải thích vì sao từng trung bình tiềm năng liên tục ở đó.",
    "Different fitted slopes necessarily invalidate a discontinuity design.|Hai độ dốc khác nhau tất yếu làm thiết kế gián đoạn mất hiệu lực.",
    "Require both observed curves to be horizontal before computing the jump.|Đòi hai đường quan sát nằm ngang rồi mới tính bước nhảy.",
  ),
  item(
    "A program was evaluated around a score of 75; managers want an effect for scores below 30.|Một chương trình được đánh giá quanh ngưỡng 75; quản lý muốn biết tác động với điểm dưới 30.",
    "A threshold effect does not identify the effect far from the threshold.|Tác động tại ngưỡng không nhận diện được tác động ở xa ngưỡng.",
    "Report the local target and require new evidence or assumptions for low scores.|Báo đích tại ngưỡng và yêu cầu bằng chứng hoặc giả định mới cho nhóm điểm thấp.",
    "The estimate targets the entire population because the program uses one rule.|Ước lượng nhắm tới cả tổng thể vì chương trình dùng chung một quy tắc.",
    "Apply the estimate below 30 without an argument about extrapolation.|Dùng kết quả cho nhóm dưới 30 mà không giải thích cơ sở ngoại suy.",
  ),
  item(
    "A raw gap is large; orders also rise with the score on both sides of eligibility.|Chênh lệch gộp lớn; số đơn cũng tăng theo điểm ở cả hai phía ngưỡng đủ điều kiện.",
    "The raw gap combines a possible jump with differences in where the two groups lie on the score scale.|Chênh lệch gộp trộn bước nhảy có thể có với việc hai nhóm nằm ở các vùng điểm khác nhau.",
    "Compare separate fitted limits at the same cutoff instead of widely separated group means.|So giới hạn dự đoán của hai phía tại cùng ngưỡng thay cho trung bình của hai nhóm điểm cách xa nhau.",
    "Increasing outcomes on both sides forces the raw gap to equal the local effect.|Kết quả tăng ở hai phía buộc chênh lệch gộp bằng tác động tại ngưỡng.",
    "Report the treated-minus-control mean over the whole sample as the cutoff jump.|Báo trung bình nhóm nhận trừ đối chứng toàn mẫu như bước nhảy tại ngưỡng.",
  ),
  item(
    "An analyst widens the bandwidth from two to ten points in data with visible curvature.|Người phân tích mở cửa sổ từ hai lên mười điểm dù đường kết quả cong rõ.",
    "A wider window can add observations while increasing bias in the local linear fit.|Cửa sổ rộng có thể thêm quan sát đồng thời tăng độ chệch của hồi quy tuyến tính cục bộ.",
    "Report sensitivity over defensible bandwidths with counts and a rationale for the main fit.|Báo độ nhạy với các cửa sổ có căn cứ, kèm số quan sát và lý do chọn đặc tả chính.",
    "More observations mechanically remove the curvature bias.|Nhiều quan sát hơn tự động loại độ chệch do đường cong.",
    "Select a window solely for the smallest p-value.|Chọn cửa sổ chỉ vì p nhỏ nhất.",
  ),
  item(
    "Thousands of records lie above the cutoff, but the closest left-side score is far away.|Có hàng nghìn hồ sơ trên ngưỡng, nhưng mức điểm gần nhất bên trái vẫn ở xa.",
    "A large total sample does not replace observations near the threshold on both sides.|Mẫu tổng lớn không thay được dữ liệu sát ngưỡng ở cả hai phía.",
    "Report the support gap and distinguish how much inference relies on extrapolation.|Nêu đoạn thiếu dữ liệu và chỉ rõ phần nào của kết luận dựa vào ngoại suy.",
    "A narrower bandwidth automatically creates the missing left-side comparison.|Thu hẹp cửa sổ tự động tạo được dữ liệu bên trái còn thiếu.",
    "Hide the left-side score support because the right side is precise.|Không báo dữ liệu bên trái vì ước lượng bên phải chính xác.",
  ),
  item(
    "Scores bunch just above a threshold, but the form also rounds scores to whole numbers.|Điểm tập trung ngay trên ngưỡng, nhưng biểu mẫu cũng làm tròn điểm thành số nguyên.",
    "Bunching can reflect sorting or the recording process; the counts alone do not decide which.|Điểm dồn có thể do đối tượng tìm cách vượt ngưỡng hoặc do cách ghi; chỉ đếm không phân biệt được.",
    "Inspect unrounded scores and the assignment process before interpreting a density test.|Kiểm tra điểm chưa làm tròn và quy trình phân bổ trước khi diễn giải kiểm định mật độ.",
    "A spike at a round number establishes that applicants manipulated their true scores.|Điểm tập trung ở số tròn đủ chứng minh người nộp đã sửa điểm thật.",
    "Apply a smooth-score diagnostic without checking whether the score is discrete.|Dùng phép kiểm tra cho điểm liên tục mà không xem thang điểm có rời rạc không.",
  ),
  item(
    "Average pre-program sales differ abruptly at an eligibility cutoff.|Doanh số trung bình trước chương trình thay đổi đột ngột ở ngưỡng đủ điều kiện.",
    "A pre-program discontinuity warns that the comparison groups may differ before treatment.|Bước nhảy trước chương trình cảnh báo hai nhóm có thể đã khác nhau trước khi nhận.",
    "Investigate how eligible units are selected and report the warning even if the outcome estimate is significant.|Tìm hiểu cách chọn đối tượng đủ điều kiện và báo dấu hiệu cảnh báo dù kết quả có ý nghĩa thống kê.",
    "The later program caused the pre-program gap.|Chương trình diễn ra sau gây ra chênh lệch trước chương trình.",
    "Add the variable mechanically and declare continuity proven.|Cứ thêm biến vào rồi coi như đã chứng minh tính liên tục.",
  ),
  item(
    "An agency grants credit and fee relief at the same score; prior outcomes look smooth.|Cơ quan cấp tín dụng và miễn phí tại cùng một mức điểm; kết quả trước đó trông liên tục.",
    "The cutoff alone does not separate credit from fee relief.|Chỉ dùng ngưỡng không tách được tác động tín dụng khỏi tác động miễn phí.",
    "Document both rules and avoid attributing the observed jump to credit alone.|Ghi rõ hai quy tắc và không quy bước nhảy quan sát cho riêng tín dụng.",
    "Smooth baseline outcomes prove that only the credit policy matters.|Kết quả trước đó liên tục chứng minh chỉ chính sách tín dụng có tác động.",
    "Treat a passing baseline check as a way to hold fee relief fixed.|Coi việc qua kiểm tra biến nền là cách giữ miễn phí không đổi.",
  ),
  item(
    "A local linear analysis has a narrow conventional interval, although neighboring specifications suggest meaningful curvature.|Hồi quy tuyến tính cục bộ cho khoảng tin cậy thông thường hẹp, nhưng các đặc tả gần đó cho thấy đường cong đáng kể.",
    "A narrow conventional interval can still have poor coverage if smoothing bias is meaningful.|Khoảng thông thường dù hẹp vẫn có thể bao phủ sai nếu độ chệch làm trơn đáng kể.",
    "Use inference that handles boundary bias and report bandwidth, polynomial order and counts.|Dùng cách suy luận xử lý độ chệch tại biên và ghi cửa sổ, bậc đa thức cùng số quan sát.",
    "A small standard error proves the estimate has negligible bias.|Sai số chuẩn nhỏ chứng minh độ chệch không đáng kể.",
    "Choose the narrowest conventional interval and omit estimation choices.|Chọn khoảng thông thường hẹp nhất rồi bỏ qua cách ước lượng.",
  ),
] as const;

const ask = (s: Text, en: string, vi: string) => p(`${s[0]} ${en}`, `${s[1]} ${vi}`);
const code = "\n\n\x60\x60\x60r\nlm(orders ~ grant + score, data = around_cutoff)\n\x60\x60\x60";
export const discontinuityPool = analyticsPool(discontinuityKey, {
  easy: [
    { key: "interpret", cases: cases.map(([s, fact, , wrong, action]) => one(ask(s, "Which statement is correct?", "Nhận định nào đúng?"), fact, wrong, action, p("Any discontinuity establishes the intended causal effect.", "Hễ có bước nhảy là xác định được tác động nhân quả cần tìm."))) },
    { key: "next-check", cases: cases.map(([s, , check, wrong, action]) => one(ask(s, "What should the analyst do?", "Người phân tích nên làm gì?"), check, action, wrong, p("Report only the p-value and omit the design.", "Chỉ báo giá trị p và bỏ phần thiết kế."))) },
  ],
  medium: [
    { key: "audit", cases: cases.flatMap(([s, fact, check, wrong, action]) => [
      both(ask(s, "Select a supported conclusion and an appropriate check.", "Chọn kết luận có căn cứ và cách kiểm tra phù hợp."), fact, check, wrong, action),
      both(ask(s, "Select two statements or actions to reject.", "Chọn hai nhận định hoặc cách làm cần bác bỏ."), wrong, action, fact, check),
    ]) },
    { key: "local-fit-r", cases: [both(
      p("The grant cutoff is 50. Which two changes let the model compare limits at 50 while allowing different slopes?" + code, "Ngưỡng tài trợ là 50. Hai thay đổi nào giúp mô hình so giới hạn tại 50 và cho phép hai độ dốc khác nhau?" + code),
      p("Set x to score minus 50.", "Đặt x bằng điểm trừ 50."),
      p("Fit orders ~ grant * x inside the window.", "Khớp orders ~ grant * x trong cửa sổ."),
      p("Replace score with its raw square and omit the interaction.", "Thay điểm bằng bình phương điểm gốc và bỏ tương tác."),
      p("Drop grant and extrapolate one common line.", "Bỏ biến grant rồi kéo dài một đường chung."),
    )] },
  ],
  hard: [{ key: "audit-two-designs", cases: cases.flatMap(([a, , check, , wrong], i) => cases.slice(i + 1).map(([b, , next, , other]) => both(
    p(`Study A: ${a[0]} Study B: ${b[0]} Choose a defensible action for each.`, `Nghiên cứu A: ${a[1]} Nghiên cứu B: ${b[1]} Chọn một cách xử lý có căn cứ cho mỗi nghiên cứu.`), check, next, wrong, other,
  ))) }],
  match: pairs([
    ["Running variable|Biến phân bổ", "Score on which the rule operates|Điểm mà quy tắc sử dụng"],
    ["Bandwidth|Độ rộng cửa sổ", "Maximum distance from the cutoff used to fit the estimate|Khoảng cách tối đa tới ngưỡng được dùng để khớp"],
    ["Right-minus-left limit|Giới hạn phải trừ giới hạn trái", "Estimated jump at the threshold|Bước nhảy ước lượng tại ngưỡng"],
    ["Receipt first stage|Bước kiểm tra xác suất thực nhận", "Change in the probability of receipt at the cutoff|Thay đổi xác suất thực nhận tại ngưỡng"],
    ["Baseline discontinuity|Bước nhảy của biến nền", "Possible change in composition before intervention|Thành phần có thể khác nhau từ trước can thiệp"],
    ["Triangular kernel|Hàm trọng số tam giác", "Gives greater weight to scores closer to the cutoff|Ưu tiên điểm sát ngưỡng hơn"],
  ]),
  diagnose: cases.slice(4).map(([s, , check]) => [s, check]),
});

export const discontinuityReview = () =>
  composeAssessment(`${discontinuityKey}-review`, [discontinuityPool], "SECTION_REVIEW");
