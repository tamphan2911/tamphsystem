import { composeAssessment } from "../assessment-banks";
import { item, pairs } from "../econometrics/exam-design";
import { analyticsPool, both, one, type Text } from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { causalPanelKey } from "./panel-data";

const cases = [
  item("A survey samples different households each month and retains no household IDs.|Một khảo sát lấy mẫu các hộ khác nhau mỗi tháng và không giữ mã hộ.",
    "The data are repeated cross-sections, not a panel of households.|Đây là các mẫu chéo lặp lại, không phải dữ liệu bảng theo hộ.",
    "Define the repeated unit before claiming a within-household comparison.|Xác định đơn vị được theo dõi trước khi nói đang so sánh trong cùng hộ.",
    "Adding a month column gives unit-level panel data.|Thêm cột tháng là có dữ liệu bảng theo đơn vị.",
    "Treat the first household in each survey as the same household.|Coi hộ đứng đầu mỗi đợt khảo sát là cùng một hộ."),
  item("Hotels with permanently larger kitchens also schedule more breakfast staff.|Khách sạn có bếp lớn hơn cố định cũng xếp nhiều nhân viên làm bữa sáng hơn.",
    "A pooled slope can mix the staffing effect with stable kitchen capacity.|Hệ số gộp có thể trộn tác động nhân công với công suất bếp cố định.",
    "Use within-hotel comparisons and still check what changes over time.|So sánh trong cùng khách sạn, đồng thời kiểm tra các yếu tố đổi theo thời gian.",
    "Pooling automatically gives the same slope as absorbing hotel indicators.|Gộp dữ liệu tự động cho hệ số như khi thêm biến giả khách sạn.",
    "After adding hotel effects, claim all possible kitchen changes were removed.|Sau khi thêm hiệu ứng khách sạn, khẳng định mọi thay đổi về bếp đều biến mất."),
  item("School attendance and support staffing both rise every test week; the pattern is shared across schools.|Đi học và nhân công hỗ trợ đều tăng trong tuần kiểm tra, giống nhau giữa các trường.",
    "School effects by themselves do not absorb the shared week change.|Chỉ có hiệu ứng trường thì không hấp thụ thay đổi chung theo tuần.",
    "Use week effects to remove a common additive week change, then check whether staffing still varies.|Dùng hiệu ứng tuần để loại phần thay đổi cộng chung, rồi xem còn biến động nhân công không.",
    "Subtracting school means automatically removes every week shock.|Trừ trung bình theo trường tự động loại mọi cú sốc theo tuần.",
    "Treat school and week indicators as interchangeable.|Coi biến giả trường và biến giả tuần thay thế được nhau."),
  item("The only wage change is a common raise for every site on the same date.|Tiền công chỉ đổi một lần khi mọi địa điểm cùng được tăng vào một ngày.",
    "With date effects, this common wage change has no separate identifying variation.|Khi có hiệu ứng ngày, đợt tăng lương chung không còn biến động riêng để nhận diện.",
    "State that the wage slope cannot be isolated using that variation in the model.|Nêu rằng mô hình không tách được hệ số tiền công từ biến động đó.",
    "An omitted wage coefficient proves wages have no effect.|Hệ số tiền công bị bỏ chứng minh tiền công không có tác động.",
    "Add more outlets with the same common raise and expect that alone to identify the slope.|Thêm nhiều điểm bán có cùng đợt tăng lương rồi cho rằng chỉ vậy đã nhận diện được hệ số."),
  item("One factory has two unexplained rows for the same site and week.|Một nhà máy có hai dòng chưa rõ lý do cho cùng địa điểm và tuần.",
    "The planned key is not unique, so the unit or merge needs an audit.|Khóa dự kiến không duy nhất, nên cần kiểm tra đơn vị hoặc phép ghép dữ liệu.",
    "Check whether the source has shift-level records or a many-to-many join before aggregating.|Kiểm tra dữ liệu gốc có ghi theo ca hay phép ghép nhiều–nhiều trước khi gộp.",
    "Repeated rows prove there are exactly two independent factories.|Dòng lặp chứng minh có đúng hai nhà máy độc lập.",
    "Delete a duplicate arbitrarily without determining what the rows represent.|Tự ý xóa một dòng trùng mà không xác định hai dòng mô tả gì."),
  item("A shop leaves the data halfway through; an analyst subtracts both group means once and adds the overall mean.|Một cửa hàng rời mẫu giữa chừng; người phân tích trừ một lần trung bình theo cửa hàng và kỳ rồi cộng trung bình chung.",
    "The balanced-panel shortcut need not equal projection on both indicator sets here.|Cách tính nhanh cho bảng cân bằng có thể khác phép chiếu lên cả hai bộ biến giả ở đây.",
    "Use the dummy regressions on identical observed rows and describe who left the sample.|Dùng hồi quy biến giả trên cùng các dòng quan sát và mô tả đối tượng rời mẫu.",
    "Any panel with repeated rows is balanced even if sites exit at different times.|Hễ có dòng lặp theo đơn vị thì bảng cân bằng dù địa điểm rời mẫu khác kỳ.",
    "Fill the missing outcome with zero solely to make the panel balanced.|Điền 0 vào kết quả bị thiếu chỉ để làm bảng cân bằng."),
  item("An unexpected demand shock this week leads managers to add staff next week.|Cú sốc nhu cầu bất ngờ tuần này khiến quản lý bổ sung người tuần sau.",
    "Tomorrow's decision can be correlated with today's error, violating strict exogeneity.|Quyết định kỳ sau có thể tương quan với sai số kỳ này, vi phạm ngoại sinh nghiêm ngặt.",
    "Inspect the staffing decision sequence and consider a design that addresses feedback.|Xem trình tự quyết định bố trí người và cân nhắc thiết kế xử lý phản hồi.",
    "Strict exogeneity requires independence only from the current regressor.|Ngoại sinh nghiêm ngặt chỉ xét quan hệ với biến giải thích cùng kỳ.",
    "Ignore feedback because the staffing panel has warehouse effects.|Bỏ phản hồi vì mô hình đã có hiệu ứng kho."),
  item("A warehouse-only promotion raises orders and extra hours in one period.|Khuyến mãi riêng tại một kho làm tăng số đơn và giờ bổ sung trong một kỳ.",
    "This is a unit-specific time-varying confounder, not an additive unit or period effect.|Đây là biến nhiễu đổi theo kỳ riêng của đơn vị, không phải hiệu ứng cộng theo đơn vị hay thời gian.",
    "Defend a pre-staffing adjustment or a different design before claiming causality.|Giải thích cách điều chỉnh trước bố trí nhân công hoặc chọn thiết kế khác trước khi kết luận nhân quả.",
    "Time effects absorb the promotion even though it affects just one warehouse.|Hiệu ứng thời gian hấp thụ khuyến mãi dù chỉ một kho chịu tác động.",
    "Control for every outcome of staffing as a substitute for a design argument.|Kiểm soát mọi kết quả do nhân công tạo ra để thay cho lập luận về thiết kế."),
  item("There are hundreds of student-month records, but funding changes at the level of six districts.|Có hàng trăm dòng học sinh–tháng, nhưng kinh phí thay đổi ở cấp sáu quận.",
    "The count of student-month records does not imply hundreds of independent funding changes.|Số dòng học sinh–tháng không có nghĩa có hàng trăm thay đổi kinh phí độc lập.",
    "Address dependence at the assignment level and disclose the few-cluster limitation.|Xử lý sự phụ thuộc ở cấp phân bổ và nêu hạn chế do ít cụm.",
    "District effects automatically make the remaining scores independent.|Hiệu ứng quận tự động khiến điểm số còn lại độc lập.",
    "Treat each student-month as an independent funding assignment.|Coi mỗi dòng học sinh–tháng là một lượt phân bổ kinh phí độc lập."),
  item("Warehouses have different technology and roll out a policy in different weeks; the analyst reports one fixed-effects slope.|Các kho có công nghệ khác nhau và áp dụng chính sách ở các tuần khác nhau; người phân tích báo một hệ số hiệu ứng cố định.",
    "One regression slope does not automatically target a population-average policy effect.|Một hệ số hồi quy không tự động đo tác động chính sách trung bình trong tổng thể.",
    "Define the target and examine timing and effect heterogeneity before interpreting the coefficient.|Xác định đích, kiểm tra thời điểm áp dụng và sự khác nhau về tác động trước khi diễn giải hệ số.",
    "Unit and week effects guarantee the coefficient averages all causal effects equally.|Hiệu ứng theo đơn vị và tuần bảo đảm hệ số lấy trung bình đều mọi tác động nhân quả.",
    "Report a single ATE without describing timing or treatment variation.|Báo một ATE mà không mô tả thời điểm hay biến động can thiệp."),
] as const;

const ask = (s: Text, en: string, vi: string) => p(`${s[0]} ${en}`, `${s[1]} ${vi}`);
const code = "\n\n\x60\x60\x60r\nlm(orders ~ extra_hours + factor(warehouse) + period, data = panel)\n\x60\x60\x60";
export const panelPool = analyticsPool(causalPanelKey, {
  easy: [
    { key: "interpret", cases: cases.map(([s, fact, , wrong, action]) => one(ask(s, "Which statement is correct?", "Nhận định nào đúng?"), fact, wrong, action, p("The panel structure alone establishes that staffing is randomly assigned.", "Chỉ cần có cấu trúc bảng là xác định được giờ nhân công phân bổ ngẫu nhiên."))) },
    { key: "next-check", cases: cases.map(([s, , next, wrong, action]) => one(ask(s, "What should the analyst do?", "Người phân tích nên làm gì?"), next, action, wrong, p("Omit the time and unit definitions from the report.", "Bỏ định nghĩa kỳ và đơn vị khỏi báo cáo."))) },
  ],
  medium: [
    { key: "audit", cases: cases.flatMap(([s, fact, next, wrong, action]) => [
      both(ask(s, "Select a supported conclusion and a suitable response.", "Chọn kết luận có căn cứ và cách xử lý phù hợp."), fact, next, wrong, action),
      both(ask(s, "Select two statements or actions to reject.", "Chọn hai nhận định hoặc cách làm cần bác bỏ."), wrong, action, fact, next),
    ]) },
    { key: "repair-time-r", cases: [both(
      p("Period is a numeric week index. Which edits yield warehouse and unrestricted week fixed effects?" + code, "Period là chỉ số tuần dạng số. Sửa thế nào để có hiệu ứng kho và hiệu ứng riêng cho mọi tuần?" + code),
      p("Keep factor(warehouse).", "Giữ factor(warehouse)."),
      p("Use factor(period) in place of the numeric period term.", "Dùng factor(period) thay cho biến period dạng số."),
      p("Replace warehouse identifiers with their numeric ordering.", "Thay mã kho bằng thứ tự số của chúng."),
      p("Square period and assume that fits any common sequence.", "Bình phương period rồi coi mô hình khớp được mọi chuỗi biến động chung."),
    )] },
  ],
  hard: [{ key: "audit-two-designs", cases: cases.flatMap(([a, , next, , reject], i) => cases.slice(i + 1).map(([b, , follow, , other]) => both(
    p(`Study A: ${a[0]} Study B: ${b[0]} Choose a suitable response for each.`, `Nghiên cứu A: ${a[1]} Nghiên cứu B: ${b[1]} Chọn cách xử lý phù hợp cho mỗi nghiên cứu.`), next, follow, reject, other,
  ))) }],
  match: pairs([
    ["Unit-time key|Khóa đơn vị–kỳ", "Identifies one observation in the intended panel|Nhận diện một quan sát trong dữ liệu bảng dự kiến"],
    ["Unit effect|Hiệu ứng đơn vị", "Absorbs a stable additive difference between units|Hấp thụ chênh lệch cộng cố định giữa các đơn vị"],
    ["Period effect|Hiệu ứng kỳ", "Absorbs an additive change shared in that period|Hấp thụ thay đổi cộng chung trong kỳ đó"],
    ["Strict exogeneity|Ngoại sinh nghiêm ngặt", "Concerns the error at a date conditional on the full regressor history|Xét sai số tại một kỳ với điều kiện biết cả chuỗi biến giải thích"],
    ["Collinearity after adjustment|Cộng tuyến sau điều chỉnh", "No residual variation to identify a separate coefficient|Không còn biến động phần dư để nhận diện hệ số riêng"],
    ["Clustering|Phân cụm", "Accounts for permitted dependence within groups for inference|Xử lý sự phụ thuộc có thể có trong cùng nhóm khi suy luận"],
  ]),
  diagnose: cases.slice(4).map(([s, , next]) => [s, next]),
});

export const panelReview = () => composeAssessment(`${causalPanelKey}-review`, [panelPool], "SECTION_REVIEW");
