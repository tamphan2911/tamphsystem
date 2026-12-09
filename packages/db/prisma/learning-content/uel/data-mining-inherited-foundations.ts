import { p, type MiningMiniLab } from "./data-mining-inherited-types";

export const miningFoundations = {
  "workflow-decision": {
    method: p(
      "Start with the action, then name the eligible population, the prediction time, the outcome window, and the capacity. Use a baseline that would actually be available to the team. Accuracy on everyone does not say whether a small review queue was worthwhile.",
      "Bắt đầu từ việc cần làm. Xác định ai đủ điều kiện, thời điểm chấm, khoảng theo dõi kết quả và số hồ sơ xử lý được. Chọn cách đối chứng mà nhóm thật sự có thể dùng. Tỷ lệ đúng trên toàn bộ hồ sơ không cho biết danh sách rà soát ngắn có ích hay không.",
    ),
    inputs: p(
      "A branch scores 100 accounts on Monday. Five miss their first payment within 30 days. Its eight highest scores contain three of those five. Staff can call only eight borrowers.",
      "Chi nhánh chấm 100 tài khoản vào thứ Hai. Trong 30 ngày, có năm tài khoản trễ kỳ trả đầu. Tám điểm cao nhất chứa ba trong năm ca trễ. Nhân viên chỉ gọi được tám người.",
    ),
    walkthrough: p(
      "The always-on-time baseline is right on 95/100 but finds no missed payments. The queue uses 8/8 slots, finds 3/5 late cases, and spends 5 calls on borrowers who pay on time. Label the rates by their denominators: 3/8 is precision and 3/5 is recall. None of this tells the branch whether calling prevents a missed payment.",
      "Luôn đoán đúng hạn thì đúng 95/100 nhưng không phát hiện ca trễ nào. Danh sách dùng hết 8/8 lượt, tìm được 3/5 ca trễ và gọi năm người trả đúng hạn. Ghi rõ mẫu số: precision là 3/8, recall là 3/5. Các số này chưa cho biết cuộc gọi có ngăn được việc trả trễ không.",
    ),
    task: p(
      "Next week 6 of 120 accounts are late. A queue limited to 10 contains four late cases. Make a one-row scorecard with baseline accuracy, workload, precision and recall. Name one piece of later evidence needed before expanding outreach.",
      "Tuần sau có 6 trong 120 tài khoản trả trễ. Danh sách 10 hồ sơ chứa bốn ca trễ. Lập một dòng báo cáo gồm tỷ lệ đúng của đối chứng, số lượt gọi, precision và recall. Nêu một bằng chứng cần thu thập trước khi mở rộng gọi nhắc.",
    ),
    solution: p(
      "114/120=95%; 10 slots; 4/10=40% precision; 4/6≈66.7% recall. A separate comparison with a credible no-call group is needed to estimate whether calls change outcomes.",
      "114/120=95%; dùng 10 lượt; precision 4/10=40%; recall 4/6≈66,7%. Muốn biết cuộc gọi có làm thay đổi kết quả không, cần một phép so sánh riêng với nhóm không gọi phù hợp.",
    ),
  },
  "workflow-evidence": {
    method: p(
      "Keep a discovery log listing the groups and dates examined. Write down one comparison and a decision rule before opening the verification period. Use the same denominator in both periods, and report what happened even if the original pattern disappears.",
      "Ghi lại những nhóm và khoảng thời gian đã xem khi thăm dò. Chốt một phép so sánh và quy tắc ra quyết định trước khi mở dữ liệu kiểm chứng. Dùng cùng một loại mẫu số ở hai kỳ và báo cả khi quy luật ban đầu không lặp lại.",
    ),
    inputs: p(
      "A review of 24 categories found 9/60 cancelled orders in category A versus 12/240 elsewhere in April. Before opening May the team writes: review A only if the rate exceeds the rest by at least 5 percentage points. May counts are 4/80 and 12/300.",
      "Sau khi xem 24 nhóm, đội thấy tháng 4 nhóm A hủy 9/60 đơn, các nhóm còn lại hủy 12/240. Trước khi mở tháng 5, đội chốt chỉ tìm hiểu thêm về A nếu tỷ lệ cao hơn phần còn lại ít nhất 5 điểm phần trăm. Tháng 5 lần lượt là 4/80 và 12/300.",
    ),
    walkthrough: p(
      "April rates are 15% and 5%, a gap of 10 points. May rates are 5% and 4%, a gap of one point. This does not meet the predeclared rule. Keep A in the log; switching to the biggest May gap would start a new discovery, not verify April.",
      "Tháng 4 là 15% và 5%, chênh 10 điểm. Tháng 5 là 5% và 4%, chênh một điểm. Không đạt tiêu chí đã chốt. Vẫn giữ A trong nhật ký; nếu chuyển sang nhóm có chênh lệch lớn nhất tháng 5 thì đó là lần thăm dò mới, không phải kiểm chứng tháng 4.",
    ),
    task: p(
      "Repeat the check with a sealed June report: A has 8/100 cancellations, the rest have 9/300. Keep the original threshold. Write the two rates and the decision; state whether it identifies a cause.",
      "Làm lại trên báo cáo tháng 6 chưa dùng: A hủy 8/100 đơn, các nhóm khác hủy 9/300. Giữ nguyên ngưỡng. Ghi hai tỷ lệ, quyết định và cho biết đã xác định được nguyên nhân chưa.",
    ),
    solution: p(
      "8% versus 3%, exactly 5 percentage points. It meets the rule for review, but seasonal effects or changes in logging may still explain the gap.",
      "8% so với 3%, chênh đúng 5 điểm phần trăm. Đạt tiêu chí xem xét thêm nhưng mùa vụ hoặc thay đổi cách ghi dữ liệu vẫn có thể giải thích chênh lệch.",
    ),
  },
  "workflow-cutoff": {
    method: p(
      "Keep two clocks for each input: when the event happened and when staff could see it. Reconstruct inputs as known at decision time. Keep outcomes separately for evaluation. A timestamp backfilled after the decision cannot make a delayed field available earlier.",
      "Giữ hai mốc cho mỗi thông tin: lúc sự kiện xảy ra và lúc người ra quyết định thấy được. Dựng lại đầu vào theo dữ liệu có lúc ra quyết định. Giữ kết quả riêng để đánh giá. Việc ghi bổ sung ngày cũ không làm cho một trường xuất hiện sớm hơn.",
    ),
    inputs: p(
      "Score an order at 10:00. Its value was entered at 09:48. A carrier event happened at 09:50 but the batch upload released it at 10:15. A refund was requested three days later.",
      "Chấm đơn lúc 10:00. Giá trị đơn được nhập lúc 09:48. Sự kiện vận chuyển xảy ra lúc 09:50 nhưng đợt tải dữ liệu chỉ tới lúc 10:15. Yêu cầu hoàn tiền đến sau ba ngày.",
    ),
    walkthrough: p(
      "Only the order value passes both the event and availability checks. The carrier event happened in time but was not visible. The refund is a later outcome. Publish a column-level table with the event time, availability time, and the reason each field is included or excluded.",
      "Chỉ giá trị đơn đạt cả hai điều kiện thời gian. Sự kiện vận chuyển xảy ra trước mốc nhưng chưa xem được. Hoàn tiền là kết quả đến sau. Lập bảng theo từng cột, gồm giờ sự kiện, giờ có dữ liệu và lý do dùng hay loại.",
    ),
    task: p(
      "A second order is scored at 15:00. Address region was received 14:55; a fraud flag was entered 15:02 but backdated to 14:40; Monday's customer limit was published Monday 08:00. Classify the three fields for Monday at 15:00 and say what you would check for updates.",
      "Đơn thứ hai được chấm lúc 15:00 thứ Hai. Khu vực địa chỉ có từ 14:55; cờ gian lận nhập lúc 15:02 nhưng ghi ngày giờ sự kiện là 14:40; hạn mức khách được công bố lúc 08:00. Xếp ba trường theo khả năng sử dụng và nêu cách kiểm tra các lần cập nhật.",
    ),
    solution: p(
      "Use region and the limit version published by 15:00. Exclude the fraud flag because 15:02 is after the cutoff. Confirm whether later updates overwrite old values; retain the version as of 15:00.",
      "Dùng khu vực và bản hạn mức công bố trước 15:00. Loại cờ gian lận vì 15:02 sau mốc chốt. Kiểm tra cập nhật có ghi đè dữ liệu cũ không; cần giữ bản đã biết lúc 15:00.",
    ),
  },
  "preparation-types": {
    method: p(
      "For every column record its meaning, intended type, valid values, unit and timezone if relevant. Keep both the raw key and any mapped key. Check collisions by counting distinct raw keys per mapped key before joining files.",
      "Với mỗi cột, ghi ý nghĩa, kiểu dữ liệu, giá trị hợp lệ, đơn vị và múi giờ nếu cần. Giữ cả mã gốc và mã sau đối chiếu. Trước khi ghép tệp, đếm số mã gốc khác nhau đổ vào mỗi mã quy đổi.",
    ),
    inputs: p(
      "A branch summary has IDs 0012, 12 and 007, with fees of 0, blank and 5 thousand VND. Its event time is recorded as 09:00 in UTC+7. A second system labels its event times UTC.",
      "Bảng chi nhánh có ba mã 0012, 12 và 007, với phí lần lượt 0, trống và 5 nghìn đồng. Giờ sự kiện được ghi là 09:00 ở UTC+7. Hệ thống thứ hai ghi thời gian theo UTC.",
    ),
    walkthrough: p(
      "Import IDs as text: numeric import collapses 0012 and 12. Fee 0 is measured, but blank is unknown. Convert 09:00 UTC+7 to 02:00 UTC before comparing events. Matching on the text '09:00' would instead compare times seven hours apart.",
      "Nhập mã ở dạng văn bản. Nếu nhập dạng số, 0012 và 12 bị gộp. Phí 0 đã được xác nhận, ô trống là chưa biết. Quy 09:00 UTC+7 thành 02:00 UTC trước khi so. Nếu ghép theo chuỗi '09:00' thì có thể ghép hai mốc lệch bảy giờ.",
    ),
    task: p(
      "Draft a four-column schema entry for a file with station code 003, package weight 1,200 g, and time 23:30 UTC on June 12. Give the weight in kilograms and local date and time in UTC+7; explain which original values to keep.",
      "Viết bảng mô tả kiểu, đơn vị và cách kiểm tra cho mã trạm 003, khối lượng 1.200 g và thời điểm 23:30 UTC ngày 12/6. Đổi khối lượng sang kilôgam và đổi ngày giờ sang UTC+7. Nêu các giá trị gốc cần giữ.",
    ),
    solution: p(
      "003 stays text; 1,200 g becomes 1.2 kg; 23:30 UTC becomes 06:30 on June 13 at UTC+7. Keep raw station, raw weight/unit and timezone alongside the converted values.",
      "003 giữ ở dạng văn bản; 1.200 g bằng 1,2 kg; 23:30 UTC là 06:30 ngày 13/6 ở UTC+7. Giữ mã gốc, số và đơn vị khối lượng gốc, cùng múi giờ bên cạnh giá trị quy đổi.",
    ),
  },
  "preparation-scale": {
    method: p(
      "Standardization measures how many training standard deviations an observation lies above or below the training mean. Min–max scaling instead uses the training endpoints. Neither is a guarantee of a normal distribution. Save the constants and apply them unchanged to later rows.",
      "Chuẩn hóa cho biết một giá trị cách trung bình huấn luyện bao nhiêu độ lệch chuẩn và theo hướng nào. Đổi thang min–max dùng hai đầu mút của tập huấn luyện. Cả hai cách đều không bảo đảm dữ liệu có phân phối chuẩn. Lưu các hằng số và dùng nguyên cho kỳ sau.",
    ),
    inputs: p(
      "Training wait time has mean 20 minutes, sample standard deviation 5, minimum 10, maximum 30. Later waits are 15, 30 and 35 minutes.",
      "Thời gian chờ huấn luyện có trung bình 20 phút, độ lệch chuẩn mẫu 5, nhỏ nhất 10, lớn nhất 30. Các lượt kỳ sau chờ 15, 30 và 35 phút.",
    ),
    walkthrough: p(
      "Put 20, 5, 10 and 30 in fixed cells; compute (wait−20)/5 and (wait−10)/(30−10) in separate columns. The first row becomes −1 and 0.25. The last becomes 3 and 1.25: exceeding the old maximum legitimately puts the result above 1. Clipping is a separate choice that hides how far beyond the old range the input goes.",
      "Đặt 20, 5, 10 và 30 trong các ô cố định; tính (thời gian−20)/5 và (thời gian−10)/(30−10) ở hai cột. Dòng đầu cho −1 và 0,25. Dòng cuối cho 3 và 1,25: vượt cực đại huấn luyện thì kết quả có thể vượt 1. Chặn về 1 là quyết định riêng và sẽ giấu mức độ vượt.",
    ),
    task: p(
      "Calculate both scales for new waits of 10 and 22.5 minutes. In a separate note, specify what to do if all training waits were 20 rather than dividing by zero.",
      "Đổi cả hai thang cho 10 và 22,5 phút. Ghi riêng cách xử lý nếu mọi thời gian chờ huấn luyện đều bằng 20, để không chia cho 0.",
    ),
    solution: p(
      "10 becomes (−2,0); 22.5 becomes (0.5,0.625). A constant training column has zero spread. Flag or omit it under a documented rule rather than inventing a divisor.",
      "10 cho (−2;0); 22,5 cho (0,5;0,625). Cột hằng trên tập huấn luyện có độ phân tán bằng 0. Ghi cờ hoặc loại theo quy tắc đã công bố, không tự đặt mẫu số.",
    ),
  },
  "preparation-ordered-transform": {
    method: p(
      "Sort by the real reporting date first. Report level changes and rates separately. A percentage change needs a nonzero previous value; a trailing average at time t can use t and earlier rows but not tomorrow's values.",
      "Xếp theo đúng ngày báo cáo trước. Tách thay đổi theo số tuyệt đối khỏi tốc độ tăng. Tỷ lệ thay đổi cần giá trị kỳ trước khác 0. Trung bình trượt tại ngày t chỉ được dùng ngày t và trước đó.",
    ),
    inputs: p(
      "Orders for Monday through Thursday are 40, 50, 0 and 30. Wednesday's zero is confirmed because the store closed for planned maintenance.",
      "Số đơn từ thứ Hai đến thứ Năm là 40, 50, 0 và 30. Số 0 ngày thứ Tư đã được xác nhận do cửa hàng đóng bảo trì.",
    ),
    walkthrough: p(
      "Tuesday rises by 10 orders or 25%. Wednesday falls by 50 or 100%. Thursday increases by 30, but its growth rate is undefined because Wednesday is zero. Thursday's trailing three-day average is (50+0+30)/3≈26.67 orders; the closure affects the average even though there is no missing value.",
      "Thứ Ba tăng 10 đơn, tương đương 25%. Thứ Tư giảm 50 đơn, tức giảm 100%. Thứ Năm tăng 30 đơn, nhưng không xác định tỷ lệ tăng vì thứ Tư bằng 0. Trung bình trượt ba ngày vào thứ Năm là (50+0+30)/3≈26,67 đơn; ngày đóng cửa vẫn ảnh hưởng trung bình dù không thiếu số liệu.",
    ),
    task: p(
      "Add Friday with 45 orders. Create columns for change, growth and trailing three-day average. State how the table would differ if Wednesday were unreported instead of verified closed.",
      "Thêm thứ Sáu có 45 đơn. Tạo cột thay đổi, tỷ lệ tăng và trung bình trượt ba ngày. Nêu bảng sẽ khác gì nếu thứ Tư chưa báo số thay vì đã xác nhận đóng cửa.",
    ),
    solution: p(
      "Friday: +15 orders, +50%, (0+30+45)/3=25. If Wednesday is unreported, leave it blank and flag windows containing it or explicitly report an observed-days summary. Do not turn it into zero.",
      "Thứ Sáu: tăng 15 đơn, tăng 50%, trung bình (0+30+45)/3=25. Nếu thứ Tư chưa báo, để trống và đánh dấu các cửa sổ có ngày thiếu hoặc ghi rõ chỉ tính các ngày đã báo. Không tự gán 0.",
    ),
  },
} satisfies Record<string, MiningMiniLab>;
