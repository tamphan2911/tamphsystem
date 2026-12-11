import { composeAssessment } from "../assessment-banks";
import { item, pairs } from "../econometrics/exam-design";
import { analyticsPool, both, one, type Text } from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { didKey } from "./did-data";

const cases = [
  item("A pilot group started with higher sales; the two groups are expected to gain the same amount absent the pilot.|Nhóm thí điểm có doanh số ban đầu cao hơn; nếu không thí điểm, hai nhóm được kỳ vọng tăng cùng mức.",
    "Different starting levels are compatible with equal untreated changes.|Mức ban đầu khác nhau vẫn có thể đi cùng mức thay đổi không can thiệp bằng nhau.",
    "Use changes on the same scale and explain why the untreated changes should be similar.|So mức thay đổi trên cùng thang đo và giải thích vì sao hai mức thay đổi khi không can thiệp có thể giống nhau.",
    "Parallel trends require equal starting sales.|Xu hướng song song đòi doanh số ban đầu bằng nhau.",
    "Use only the follow-up gap and ignore the starting difference.|Chỉ dùng chênh lệch kỳ sau và bỏ qua khoảng cách ban đầu."),
  item("Demand rose everywhere after a new delivery route opened at only some branches.|Nhu cầu tăng ở mọi nơi sau khi một số chi nhánh mở tuyến giao mới.",
    "A simple before–after comparison at the treated branches includes the common increase.|So trước–sau đơn thuần tại các chi nhánh mở tuyến sẽ lẫn phần tăng chung.",
    "Construct the treated counterfactual using the comparison group's change if the identifying assumptions are defensible.|Dùng mức thay đổi nhóm so sánh để dựng kết quả phản thực cho nhóm triển khai nếu có căn cứ bảo vệ các giả định.",
    "Any change at the treated branches after opening is the effect of the route.|Mọi thay đổi sau khi mở ở các chi nhánh này đều là tác động của tuyến mới.",
    "Subtract the untreated group's baseline level from the treated group's follow-up and call that DiD.|Lấy kết quả sau của nhóm mở tuyến trừ mức ban đầu của đối chứng rồi gọi là sai biệt kép."),
  item("A program is announced in March, changes scheduling in April, and begins formally in May.|Chương trình được công bố tháng 3, làm đổi lịch làm việc tháng 4 và bắt đầu chính thức tháng 5.",
    "April is not an unaffected baseline just because the legal start is in May.|Tháng 4 không phải mốc chưa chịu tác động chỉ vì tháng 5 mới bắt đầu chính thức.",
    "Verify an earlier unaffected reference using the timeline and report the prelaunch response.|Dùng trình tự sự kiện để kiểm tra kỳ mốc sớm hơn chưa chịu tác động và báo phản ứng trước triển khai.",
    "The formal date guarantees there was no effect in April.|Ngày chính thức bảo đảm tháng 4 chưa có tác động.",
    "Keep April as a clean reference and omit the scheduling change from the report.|Giữ tháng 4 làm mốc không ảnh hưởng rồi bỏ thông tin đổi lịch khỏi báo cáo."),
  item("A comparison center began using the same software before the period for which its trend is needed.|Một trung tâm đối chứng đã dùng cùng phần mềm trước kỳ cần lấy xu hướng đối chiếu.",
    "The center's change can include its own treatment response.|Mức thay đổi của trung tâm có thể đã gồm phản ứng với phần mềm.",
    "Find units that remain unaffected for the whole comparison window, or report missing support.|Tìm đơn vị chưa bị ảnh hưởng trong cả cửa sổ so sánh, hoặc báo không đủ đối chứng.",
    "One earlier treatment date makes that center a cleaner untreated comparison.|Nhận can thiệp sớm hơn làm trung tâm phù hợp hơn để làm đối chứng chưa nhận.",
    "Treat that comparison center as never treated because it is not in the target group.|Coi trung tâm đó chưa bao giờ nhận vì nó không thuộc nhóm đích."),
  item("A supplier outage hit rollout centers only, starting the same week the policy began, with no earlier signs.|Sự cố nhà cung cấp chỉ ảnh hưởng nhóm triển khai, bắt đầu đúng tuần áp dụng chính sách và không có dấu hiệu trước đó.",
    "An apparently flat pretrend does not rule out this differential post-period shock.|Xu hướng trước can thiệp trông phẳng không loại được cú sốc riêng ở kỳ sau.",
    "Investigate the outage and qualify or replace the untreated comparison before claiming a policy effect.|Tìm hiểu sự cố, nêu giới hạn hoặc đổi đối chứng trước khi kết luận về chính sách.",
    "Matching pretrends proves the outage cannot bias DiD.|Xu hướng trước giống nhau chứng minh sự cố không thể làm sai biệt kép bị chệch.",
    "Hide simultaneous changes once an event study shows near-zero leads.|Bỏ thông tin thay đổi đồng thời khi các hệ số trước sự kiện gần 0."),
  item("A product type the software does not handle shows a treated-group discontinuity at launch.|Một loại hàng phần mềm không xử lý lại có bước nhảy ở nhóm triển khai đúng lúc áp dụng.",
    "The negative-control outcome flags a plausible concurrent threat but does not quantify the main outcome's bias by itself.|Kết quả đối chứng báo nguy cơ đồng thời có cơ sở, nhưng riêng nó chưa đo được mức chệch của kết quả chính.",
    "Check how the suspected shock affects each outcome before using the evidence to change the design.|Kiểm tra cú sốc nghi ngờ ảnh hưởng từng kết quả thế nào trước khi dựa vào đó để đổi thiết kế.",
    "The placebo contrast must equal the bias in the software-handled outcome.|Chênh lệch giả dược nhất thiết bằng độ chệch ở kết quả do phần mềm xử lý.",
    "Automatically subtract the placebo coefficient from the main estimate.|Tự động lấy ước lượng chính trừ hệ số giả dược."),
  item("An event-time plot labels the omitted reference period as zero.|Đồ thị theo thời điểm sự kiện biểu diễn kỳ mốc bị bỏ bằng 0.",
    "The omitted value is a normalization, not a separately estimated effect.|Giá trị bị bỏ là quy ước làm mốc, không phải một tác động ước lượng riêng.",
    "Name the reference period and explain whether it plausibly predates any response.|Ghi rõ kỳ mốc và giải thích vì sao kỳ đó có thể còn trước mọi phản ứng.",
    "A plotted zero proves the effect at that date is exactly zero.|Điểm bằng 0 trên đồ thị chứng minh tác động tại kỳ đó đúng bằng 0.",
    "Give the omitted period its own precisely estimated zero effect in the results table.|Ghi kỳ mốc bị bỏ như một tác động bằng 0 được ước lượng chính xác trong bảng kết quả."),
  item("An analyst sees no significant leads in a sample with only two pre weeks and a few centers.|Người phân tích không thấy hệ số trước sự kiện nào có ý nghĩa trong mẫu chỉ có hai tuần trước và vài trung tâm.",
    "The pattern may reflect limited power rather than evidence of no meaningful pre-gap change.|Kết quả có thể do lực kiểm định thấp chứ chưa đủ bằng chứng rằng chênh lệch trước đó không đổi đáng kể.",
    "Inspect uncertainty, the institutional timing and rival explanations rather than claiming the assumption was proved.|Xem độ bất định, thời điểm thực tế và cách giải thích khác thay vì nói giả định đã được chứng minh.",
    "Every nonsignificant lead is known to be zero in the population.|Mọi hệ số trước can thiệp không có ý nghĩa đều chắc chắn bằng 0 trong tổng thể.",
    "Choose the specification only to maximize the pretrend p-value.|Chọn đặc tả chỉ để giá trị p của kiểm định xu hướng trước lớn nhất."),
  item("A transit policy is assigned at city level; the dataset contains thousands of station-days from six cities.|Chính sách giao thông được phân bổ theo thành phố; dữ liệu có hàng nghìn dòng trạm–ngày thuộc sáu thành phố.",
    "Thousands of rows do not create thousands of independent city policy assignments.|Hàng nghìn dòng không tạo ra hàng nghìn lượt phân bổ chính sách độc lập theo thành phố.",
    "Account for dependence at the assignment level and disclose the small number of independent clusters.|Xử lý phụ thuộc ở cấp phân bổ và báo rõ số cụm độc lập ít.",
    "A large number of station-days makes clustering irrelevant.|Có nhiều dòng trạm–ngày thì không cần xét cụm.",
    "Cluster at the station level while ignoring shared changes across stations in the same city.|Tính cụm theo trạm nhưng bỏ qua thay đổi chung giữa các trạm trong cùng thành phố."),
  item("Stores enter a pilot after an unusually bad sales week; controls were not chosen after a similar dip.|Cửa hàng vào thí điểm ngay sau tuần bán kém bất thường; đối chứng không được chọn sau đợt tụt tương tự.",
    "A rebound could produce different untreated changes even if the pilot does nothing.|Doanh số tự phục hồi có thể tạo mức thay đổi không can thiệp khác nhau dù thí điểm không có tác dụng.",
    "Examine the assignment rule, a longer outcome history and comparisons with comparable pre-selection dynamics.|Xem quy tắc phân bổ, chuỗi kết quả dài hơn và nhóm có diễn biến trước khi được chọn tương tự.",
    "Unit effects automatically remove a temporary pre-selection dip.|Hiệu ứng đơn vị tự động loại một đợt tụt tạm thời trước khi tuyển chọn.",
    "Use that unusually weak week as proof that any later rebound was caused by the program.|Dùng tuần yếu bất thường để khẳng định mọi phục hồi sau đó do chương trình gây ra."),
] as const;

const ask = (s: Text, en: string, vi: string) => p(`${s[0]} ${en}`, `${s[1]} ${vi}`);
const code = "\n\n\x60\x60\x60r\nmodel <- lm(parcels ~ rollout * after, data = selected)\n\x60\x60\x60";
export const didPool = analyticsPool(didKey, {
  easy: [
    { key: "interpret", cases: cases.map(([s, fact, , wrong, action]) => one(ask(s, "Which statement is correct?", "Nhận định nào đúng?"), fact, wrong, action, p("A statistically significant interaction establishes all causal assumptions.", "Hệ số tương tác có ý nghĩa thống kê chứng minh mọi giả định nhân quả."))) },
    { key: "next-check", cases: cases.map(([s, , next, wrong, action]) => one(ask(s, "What should the analyst do?", "Người phân tích nên làm gì?"), next, action, wrong, p("Omit the reference and choice of comparison group from the report.", "Không báo kỳ mốc và cách chọn nhóm so sánh."))) },
  ],
  medium: [
    { key: "audit", cases: cases.flatMap(([s, fact, next, wrong, action]) => [
      both(ask(s, "Select a supported conclusion and an appropriate action.", "Chọn kết luận có căn cứ và cách xử lý phù hợp."), fact, next, wrong, action),
      both(ask(s, "Select two statements or actions to reject.", "Chọn hai nhận định hoặc cách làm cần bác bỏ."), wrong, action, fact, next),
    ]) },
    { key: "read-interaction-r", cases: [both(
      p("Both indicators are coded 0/1. Which two statements about this model are correct?" + code, "Cả hai chỉ báo được mã hóa 0/1. Hai nhận định nào về mô hình này đúng?" + code),
      p("Read rollout:after as the difference-in-differences estimate.", "Đọc rollout:after là hệ số sai biệt kép."),
      p("Read after as the comparison group's change.", "Đọc after là mức thay đổi của nhóm so sánh."),
      p("Read rollout as the post-period treatment effect.", "Đọc rollout là tác động can thiệp tại kỳ sau."),
      p("The interaction tests whether counterfactual parallel trends hold.", "Hệ số tương tác kiểm tra giả định xu hướng song song của kết quả phản thực."),
    )] },
  ],
  hard: [{ key: "audit-two-designs", cases: cases.flatMap(([a, , next, , reject], i) => cases.slice(i + 1).map(([b, , follow, , other]) => both(
    p(`Study A: ${a[0]} Study B: ${b[0]} Choose a suitable response for each.`, `Nghiên cứu A: ${a[1]} Nghiên cứu B: ${b[1]} Chọn cách xử lý phù hợp cho mỗi nghiên cứu.`), next, follow, reject, other,
  ))) }],
  match: pairs([
    ["Parallel trends|Xu hướng song song", "Equal untreated changes between the groups|Mức thay đổi khi không can thiệp bằng nhau giữa hai nhóm"],
    ["No anticipation|Không có phản ứng sớm", "Impending policy has not affected the reference outcome|Chính sách sắp thực hiện chưa làm đổi kết quả ở kỳ mốc"],
    ["Group-by-post interaction|Tương tác nhóm × kỳ sau", "Subtracts the comparison change from the treated change|Lấy mức thay đổi nhóm can thiệp trừ mức thay đổi nhóm so sánh"],
    ["Reference normalization|Quy ước tại kỳ mốc", "Sets the gap relative to itself to zero|Đặt chênh lệch so với chính nó bằng 0"],
    ["Negative-control outcome|Kết quả đối chứng âm", "Should not respond to treatment but may reveal a concurrent threat|Không nên phản ứng với can thiệp nhưng có thể phát hiện nguy cơ đồng thời"],
    ["Post-period ATT|ATT kỳ sau", "Effect in the rollout group at the target follow-up period|Tác động trên nhóm triển khai tại kỳ sau cần đánh giá"],
  ]),
  diagnose: cases.slice(4).map(([s, , next]) => [s, next]),
});

export const didReview = () => composeAssessment(`${didKey}-review`, [didPool], "SECTION_REVIEW");
