import { composeAssessment } from "../assessment-banks";
import { item, pairs } from "../econometrics/exam-design";
import { analyticsPool, both, one, type Text } from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { staggeredKey } from "./staggered-data";

const cases = [
  item("A later group is about to adopt, but in the target follow-up it is still untreated and has not responded early.|Nhóm bắt đầu muộn sắp triển khai nhưng tại kỳ đang đánh giá họ chưa nhận và chưa phản ứng sớm.",
    "This group can supply an untreated comparison in that window if its untreated change is comparable.|Nhóm này có thể làm đối chứng trong cửa sổ đó nếu thay đổi không can thiệp của họ so sánh được.",
    "Recheck its eligibility separately in every period used for a contrast.|Kiểm tra lại nhóm có đủ điều kiện làm đối chứng ở từng kỳ của phép so không.",
    "Once eligible at baseline, the group stays an untreated control forever.|Hễ đủ điều kiện lúc đầu thì nhóm mãi là đối chứng chưa can thiệp.",
    "Continue using it as an untreated control after adoption.|Tiếp tục dùng nhóm làm đối chứng chưa nhận sau khi họ đã triển khai."),
  item("The early cohort's policy effect rises while a later cohort starts treatment.|Tác động trong nhóm sớm tăng trong lúc nhóm muộn bắt đầu nhận can thiệp.",
    "Using the early cohort as a control subtracts part of its growing effect from the later contrast.|Dùng nhóm sớm làm đối chứng sẽ trừ cả phần tác động đang tăng của họ khỏi phép so nhóm muộn.",
    "Use a credible never-treated or still-untreated group, or report missing support.|Dùng nhóm chưa bao giờ nhận hoặc vẫn chưa nhận có căn cứ, hoặc báo thiếu đối chứng.",
    "The earlier treatment effect cancels even when it changes between periods.|Tác động của nhóm sớm tự triệt tiêu kể cả khi nó đổi qua hai kỳ.",
    "Choose the already-treated group because its response is easiest to observe.|Chọn nhóm đã nhận vì phản ứng của họ dễ quan sát nhất."),
  item("A treated cohort-period gets a negative residualized-treatment weight in a static fixed-effects regression.|Một ô nhóm–kỳ đã can thiệp nhận trọng số âm từ phần dư can thiệp trong hồi quy hiệu ứng cố định tĩnh.",
    "An effect weight differs from the weights on two-by-two comparisons in the classic Bacon decomposition.|Trọng số tác động khác trọng số của phép so hai nhóm–hai kỳ trong phân rã Bacon cổ điển.",
    "Report the intended causal average separately from the regression benchmark.|Báo riêng trung bình nhân quả cần tìm, không đánh đồng với hệ số hồi quy đối chiếu.",
    "The negative effect weight proves every two-by-two comparison weight is negative.|Trọng số tác động âm chứng minh mọi phép so hai nhóm–hai kỳ đều có trọng số âm.",
    "Report the coefficient as an equal-weight average across treated unit-periods without checking.|Báo hệ số là trung bình đều theo lượt đơn vị–kỳ đã nhận mà không kiểm tra."),
  item("All units have adopted by period 6 and there is no never-treated group.|Đến kỳ 6 tất cả đơn vị đã triển khai và không có nhóm không bao giờ nhận.",
    "The specified untreated comparison is unavailable in period 6.|Không còn đối chứng chưa can thiệp theo quy tắc đã chọn ở kỳ 6.",
    "Mark period-6 cells unsupported unless a separately justified design supplies a comparison.|Ghi các ô kỳ 6 thiếu đối chứng nếu không có thiết kế khác có căn cứ để đối chiếu.",
    "No untreated units means the treatment effect is zero.|Không có đơn vị chưa nhận nghĩa là tác động bằng 0.",
    "Force a later effect by filling unsupported cells with zeros.|Buộc có tác động muộn bằng cách điền 0 vào ô thiếu đối chứng."),
  item("An event profile rises at horizon 4, when only the earliest cohort is still observed.|Đường sự kiện tăng tại mốc 4, khi chỉ còn quan sát được nhóm bắt đầu sớm nhất.",
    "Comparing it with the initial average mixes effect dynamics with changing cohort composition.|So với trung bình lúc đầu sẽ trộn diễn biến tác động với thay đổi thành phần nhóm.",
    "Show contributor counts and also report a common-cohort comparison when meaningful.|Báo số đơn vị đóng góp và thêm phép so giữ nguyên nhóm nếu có ý nghĩa.",
    "Every point on an event-time curve necessarily averages the same cohorts.|Mỗi điểm trên đường sự kiện nhất thiết lấy trung bình trên cùng các nhóm.",
    "Claim the entire increase is duration dependence without checking support.|Quy toàn bộ mức tăng cho thời gian tiếp xúc mà không xem dữ liệu hỗ trợ."),
  item("An analysis can weight cohort-time cells equally or weight by the number of treated locations in each cell.|Có thể chia trọng số đều cho các ô nhóm–kỳ hoặc gộp theo số địa điểm đã can thiệp trong từng ô.",
    "The two weighting schemes target different averages when cell sizes and effects differ.|Khi kích thước ô và tác động khác nhau, hai cách đặt trọng số nhắm hai trung bình khác nhau.",
    "Declare which population or unit-period the overall estimate represents.|Nêu tổng thể hoặc lượt đơn vị–kỳ mà ước lượng chung đại diện.",
    "Changing aggregation weights cannot change the estimand.|Đổi trọng số gộp không bao giờ đổi đại lượng đích.",
    "Choose the weights only after seeing which estimate is larger.|Chỉ chọn trọng số sau khi thấy ước lượng nào lớn hơn."),
  item("Units respond after adoption only, but a conventional event-study lead is nonzero and cohort effects differ.|Các đơn vị chỉ phản ứng sau khi nhận, nhưng hệ số trước sự kiện thông thường khác 0 và tác động khác theo nhóm.",
    "A canonical TWFE lead can reflect effects from other horizons rather than anticipation.|Hệ số trước sự kiện của mô hình hai chiều có thể lẫn tác động ở mốc khác thay vì phản ứng sớm.",
    "Inspect cohort-specific interactions or supported pre-period contrasts before interpreting the lead.|Xem tương tác riêng theo nhóm hoặc phép so đủ đối chứng ở kỳ trước rồi mới đọc hệ số trước sự kiện.",
    "A nonzero lead proves that units knew the policy in advance.|Hệ số trước sự kiện khác 0 chứng minh các đơn vị biết trước chính sách.",
    "Tune the lead window purely to remove every undesirable coefficient.|Chỉnh cửa sổ trước sự kiện chỉ để loại mọi hệ số không mong muốn."),
  item("A model fitted to untreated observations is asked to predict the untreated period effect in a period with no unaffected rows.|Mô hình khớp trên quan sát chưa can thiệp được yêu cầu dự đoán hiệu ứng kỳ không can thiệp ở một kỳ không còn dòng chưa chịu tác động.",
    "An unrestricted untreated period effect is not supported by that sample at that date.|Mẫu không có dữ liệu để nhận diện hiệu ứng kỳ không can thiệp riêng tùy ý tại thời điểm đó.",
    "Disclose the missing support or defend any restriction used for extrapolation.|Báo thiếu dữ liệu hoặc giải thích giả định dùng để ngoại suy.",
    "An additive fit automatically learns arbitrary period effects without any rows from the period.|Mô hình cộng tự học hiệu ứng kỳ tùy ý dù không có dòng nào ở kỳ đó.",
    "Refit on treated outcomes but present those rows as unaffected.|Khớp thêm trên kết quả đã can thiệp nhưng ghi các dòng đó là chưa chịu tác động."),
  item("Two studies use the same treatment but one compares never-treated sites and the other compares not-yet-treated sites.|Hai nghiên cứu xét cùng can thiệp, một dùng điểm không bao giờ nhận còn một dùng điểm chưa nhận tại thời điểm so.",
    "Support and comparison assumptions can differ even when the treatment definition is the same.|Dữ liệu hỗ trợ và giả định đối chiếu có thể khác dù định nghĩa can thiệp giống nhau.",
    "Compare the methods on the same supported cells and document both control rules.|So hai cách trên cùng các ô đủ đối chứng và ghi rõ hai quy tắc chọn đối chứng.",
    "Using either kind of control always yields the same empirical estimate.|Dùng loại đối chứng nào cũng luôn cho cùng ước lượng trong thực tế.",
    "Attribute every difference to software rather than checking support and sample composition.|Quy mọi chênh lệch cho phần mềm thay vì xem dữ liệu và thành phần mẫu."),
  item("A report highlights six separate event-time intervals and claims joint 95 percent coverage for the full path.|Báo cáo đưa sáu khoảng tin cậy riêng theo mốc và tuyên bố bao phủ đồng thời 95 phần trăm cho cả đường.",
    "Separate pointwise intervals are not automatically a simultaneous band.|Các khoảng riêng từng mốc không tự tạo thành dải tin cậy đồng thời.",
    "Use a joint procedure suited to the dependence structure if claiming coverage of the entire profile.|Dùng thủ tục đồng thời phù hợp với phụ thuộc nếu muốn kết luận cho cả đường sự kiện.",
    "Each 95 percent interval guarantees the same coverage for all six points together.|Mỗi khoảng 95 phần trăm bảo đảm cả sáu điểm cùng được bao phủ với mức đó.",
    "Ignore joint uncertainty because all estimates are drawn on one chart.|Bỏ độ bất định đồng thời vì mọi điểm nằm trên cùng đồ thị."),
] as const;

const ask = (s: Text, en: string, vi: string) => p(`${s[0]} ${en}`, `${s[1]} ${vi}`);
const code = "\n\n\x60\x60\x60r\ncontrols <- d$adoption == 0 | d$adoption > t\natt <- mean(d$change[target]) - mean(d$change[controls])\n\x60\x60\x60";
export const staggeredPool = analyticsPool(staggeredKey, {
  easy: [
    { key: "interpret", cases: cases.map(([s, fact, , wrong, action]) => one(ask(s, "Which statement is correct?", "Nhận định nào đúng?"), fact, wrong, action, p("Staggered adoption alone makes the comparison causal.", "Chỉ cần triển khai lệch thời điểm là phép so có ý nghĩa nhân quả."))) },
    { key: "next-check", cases: cases.map(([s, , next, wrong, action]) => one(ask(s, "What should the analyst do?", "Người phân tích nên làm gì?"), next, action, wrong, p("Omit the adoption calendar and support rules from the report.", "Bỏ lịch bắt đầu và quy tắc kiểm tra đối chứng khỏi báo cáo."))) },
  ],
  medium: [
    { key: "audit", cases: cases.flatMap(([s, fact, next, wrong, action]) => [
      both(ask(s, "Select a supported conclusion and a suitable response.", "Chọn kết luận có căn cứ và cách xử lý phù hợp."), fact, next, wrong, action),
      both(ask(s, "Select two statements or actions to reject.", "Chọn hai nhận định hoặc cách làm cần bác bỏ."), wrong, action, fact, next),
    ]) },
    { key: "read-controls-r", cases: [both(
      p("The value 0 means never treated. Which two checks does this R calculation require?" + code, "Giá trị 0 nghĩa là không bao giờ nhận can thiệp. Phép tính R này cần hai kiểm tra nào?" + code),
      p("Verify eligible controls are unaffected at t, including by anticipation.", "Xác minh đối chứng đủ điều kiện chưa chịu tác động ở t, kể cả phản ứng sớm."),
      p("Return an unsupported value if controls is all FALSE.", "Trả về giá trị thiếu đối chứng nếu toàn bộ controls là FALSE."),
      p("Replace t by the target cohort's adoption date for every follow-up.", "Thay t bằng kỳ bắt đầu của nhóm đích ở mọi kỳ đánh giá."),
      p("Set the effect to 0 if the control group is empty.", "Đặt tác động bằng 0 nếu nhóm đối chứng trống."),
    )] },
  ],
  hard: [{ key: "audit-two-designs", cases: cases.flatMap(([a, , next, , reject], i) => cases.slice(i + 1).map(([b, , follow, , other]) => both(
    p(`Study A: ${a[0]} Study B: ${b[0]} Choose a suitable response for each.`, `Nghiên cứu A: ${a[1]} Nghiên cứu B: ${b[1]} Chọn cách xử lý phù hợp cho mỗi nghiên cứu.`), next, follow, reject, other,
  ))) }],
  match: pairs([
    ["Cohort-time ATT|ATT nhóm–kỳ", "Effect in one adoption cohort at a specified follow-up|Tác động của một nhóm bắt đầu tại kỳ đánh giá cụ thể"],
    ["Calendar time|Thời gian lịch", "Same evaluation period across cohorts|Kỳ đánh giá chung giữa các nhóm"],
    ["Event time|Thời gian sự kiện", "Elapsed periods since first adoption|Số kỳ từ lúc bắt đầu nhận"],
    ["Common-cohort profile|Đường giữ cùng nhóm", "Uses the same supported adoption cohorts across selected horizons|Dùng cùng các nhóm đủ đối chứng ở các mốc đã chọn"],
    ["Event-study lead|Hệ số trước sự kiện", "Contrast indexed before first adoption|Chênh lệch được đánh chỉ số trước kỳ bắt đầu"],
    ["Untreated imputation|Dự đoán kết quả không can thiệp", "Predicts a missing counterfactual from a model fitted only to unaffected observations|Dự đoán phản thực còn thiếu từ mô hình chỉ khớp trên quan sát chưa chịu tác động"],
  ]),
  diagnose: cases.slice(4).map(([s, , next]) => [s, next]),
});

export const staggeredReview = () => composeAssessment(`${staggeredKey}-review`, [staggeredPool], "SECTION_REVIEW");
