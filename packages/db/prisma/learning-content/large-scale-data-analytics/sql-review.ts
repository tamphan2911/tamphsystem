import { b } from "./contract";
import {
  both,
  codePrompt,
  one,
  type Bank,
  type ChoiceFamily,
} from "./review-builder";

const cases = [
  ["ALPHA", "express", 8, 6],
  ["BETA", "standard", 12, 9],
  ["COAST", "express", 24, 19],
  ["DELTA", "standard", 48, 37],
  ["EAST", "express", 18, 15],
] as const;
type Case = (typeof cases)[number];
const family = (
  key: string,
  build: (x: Case) => ReturnType<typeof one>,
): ChoiceFamily => ({ key, cases: cases.map(build) });
const sql = (en: string, vi: string, query: string) =>
  codePrompt(b(en, vi), query, "sql");

export const sqlBank: Bank = {
  easy: [
    family("peak-review-not-average", ([hub]) =>
      one(
        b(
          `The shared desk for ${hub} and its neighbors can accept at most two new reviews per week. The weekly counts are 3, 2, 0, and 1. Does the workload pass?`,
          `Nhóm kiểm tra chung cho ${hub} và các điểm lân cận nhận tối đa hai việc mới mỗi tuần. Số lượt theo tuần là 3, 2, 0 và 1. Khối lượng có đạt điều kiện không?`,
        ),
        b(
          "No. A week has three reviews even though the mean is below two.",
          "Không. Có tuần ba lượt dù trung bình dưới hai.",
        ),
        b(
          "Yes. The mean below two proves every week fits.",
          "Có. Trung bình dưới hai chứng minh tuần nào cũng đủ công suất.",
        ),
        b(
          "Yes. Exclude the busiest week before comparing to capacity.",
          "Có. Bỏ tuần bận nhất trước khi so công suất.",
        ),
        b(
          "No. The four-week total must also be at most two.",
          "Không. Tổng bốn tuần cũng phải không quá hai.",
        ),
      ),
    ),
    family("pending-is-still-work", ([hub]) =>
      one(
        b(
          `An alert at ${hub} gets assigned to an analyst but has no independent incident label yet. Which reported count increases immediately?`,
          `Một cảnh báo ở ${hub} đã giao cho người kiểm tra nhưng chưa có nhãn sự cố độc lập. Số đếm nào tăng ngay?`,
        ),
        b("The review workload count.", "Số lượt phải kiểm tra."),
        b(
          "The confirmed true-positive count.",
          "Số cảnh báo đúng đã xác minh.",
        ),
        b(
          "The confirmed false-positive count.",
          "Số cảnh báo nhầm đã xác minh.",
        ),
        b("The count of low-volume weeks.", "Số tuần ít đơn."),
      ),
    ),
    family("pending-alert-is-not-false", ([hub]) =>
      one(
        b(
          `The frozen rule triggers at ${hub}, but the independent incident label is pending. The week has enough shipments. Where does this alert belong?`,
          `Quy tắc đã chốt phát cảnh báo ở ${hub}, nhưng nguồn độc lập chưa xác minh có sự cố không. Tuần có đủ số đơn. Tính cảnh báo này vào đâu?`,
        ),
        b(
          "Count it as pending and as an alert awaiting adjudication.",
          "Đếm vào nhóm chưa xác minh và nhóm có cảnh báo đang chờ xác minh.",
        ),
        b(
          "Count it as a false positive immediately.",
          "Tính ngay là cảnh báo nhầm.",
        ),
        b(
          "Count it as a true positive because the rule triggered.",
          "Tính là cảnh báo đúng vì quy tắc đã kích hoạt.",
        ),
        b(
          "Remove it from every count, including monitoring coverage.",
          "Bỏ khỏi mọi số đếm, kể cả phần theo dõi độ bao phủ.",
        ),
      ),
    ),
    family("constant-series-is-not-zero-correlation", ([hub]) =>
      one(
        b(
          `At ${hub}, five shipments have measured times but all their distances are identical. What should the Pearson result show?`,
          `Ở ${hub}, năm đơn có thời gian đo được nhưng quãng đường đều giống nhau. Kết quả Pearson nên ghi gì?`,
        ),
        b(
          "NA: the distance has no variation.",
          "NA: quãng đường không thay đổi.",
        ),
        b(
          "Exactly zero: constant distance proves no linear association.",
          "Đúng bằng 0: quãng đường không đổi chứng minh không có liên hệ tuyến tính.",
        ),
        b(
          "Exactly one because the distances match.",
          "Đúng bằng 1 vì các quãng đường bằng nhau.",
        ),
        b(
          "Five because five pairs are measured.",
          "Bằng năm vì có năm cặp đo được.",
        ),
      ),
    ),
    family("fixed-maturity-cohort", ([hub]) =>
      one(
        b(
          `At ${hub}, a shipment departed 45 minutes before export. The report compares fixed-cohort results at ages 30 and 60 minutes. Should this shipment be counted in the comparison?`,
          `Ở ${hub}, một đơn xuất phát 45 phút trước lúc chốt tệp. Báo cáo so cùng một nhóm đơn ở mốc 30 và 60 phút. Có đưa đơn này vào không?`,
        ),
        b(
          "No; it has not had the full 60-minute observation opportunity.",
          "Không; đơn chưa đủ 60 phút theo dõi.",
        ),
        b(
          "Yes at both ages; every manifest shipment already had 60 minutes.",
          "Có ở cả hai mốc; mọi đơn trong danh sách đều đã đủ 60 phút.",
        ),
        b(
          "Yes at age 30 only; changing the cohort does not affect comparability.",
          "Chỉ tính ở mốc 30 phút; đổi nhóm đơn không ảnh hưởng việc so sánh.",
        ),
        b(
          "Only if the confirmation says it was on time.",
          "Chỉ tính nếu xác nhận ghi đơn đúng hẹn.",
        ),
      ),
    ),
    family("scan-panel-denominator", ([hub]) =>
      one(
        b(
          `The event export contains no rows for the night shift at ${hub}, but the manifest contains shipments. How should the coverage panel treat that shift?`,
          `Tệp sự kiện không có dòng của ca đêm ở ${hub}, nhưng danh sách điều phối có vận đơn. Bảng đối chiếu nên ghi ca đó thế nào?`,
        ),
        b(
          "Keep the shift with its manifest total and count all of its shipments under neither stage.",
          "Giữ ca với tổng đơn theo danh sách, xếp tất cả vào nhóm không có lượt quét nào.",
        ),
        b(
          "Drop the shift because it is absent from the export.",
          "Bỏ ca vì không có trong tệp sự kiện.",
        ),
        b(
          "Count every shipment in that shift as delivered late.",
          "Coi mọi đơn của ca đó là giao trễ.",
        ),
        b(
          "Use the day shift's event count as the denominator.",
          "Lấy số dòng quét của ca ngày làm mẫu số.",
        ),
      ),
    ),
    family("detail-versus-hub-parity", ([hub]) =>
      one(
        b(
          `At ${hub}, a mapping error moves one measured shipment to another service. Which check can find this when the hub totals still agree?`,
          `Ở ${hub}, lỗi gán nhãn chuyển một đơn có số đo sang dịch vụ khác. Kiểm tra nào có thể phát hiện lỗi dù tổng theo điểm vẫn khớp?`,
        ),
        b(
          "Compare the rows grouped by hub and service.",
          "Đối chiếu các dòng nhóm theo điểm và dịch vụ.",
        ),
        b(
          "Compare only the grand total for all hubs.",
          "Chỉ đối chiếu tổng chung của tất cả điểm.",
        ),
        b(
          "Sort the same hub subtotals in descending order.",
          "Sắp các dòng tổng theo điểm theo thứ tự giảm dần.",
        ),
        b(
          "Drop the service label before checking detail output.",
          "Bỏ nhãn dịch vụ trước khi kiểm tra bảng chi tiết.",
        ),
      ),
    ),
    family("count", ([hub, service, , elapsed]) =>
      one(
        sql(
          `The ${hub} ${service} group has durations 0, ${elapsed}, and NULL hours. What is measured?`,
          `Nhóm ${hub} ${service} có các thời gian 0, ${elapsed} và NULL giờ. measured bằng bao nhiêu?`,
          `SELECT COUNT(elapsed_hours) AS measured\nFROM shipments WHERE hub = '${hub}' AND service = '${service}'`,
        ),
        b("2 shipments.", "2 vận đơn."),
        b(
          "3 shipments, including the missing duration.",
          "3 vận đơn, tính cả dòng thiếu thời gian.",
        ),
        b(
          "1 shipment, because zero is not counted.",
          "1 vận đơn vì không đếm số 0.",
        ),
        b(
          "0 shipments, because NULL invalidates the aggregate.",
          "0 vận đơn vì NULL làm hỏng phép tổng hợp.",
        ),
      ),
    ),
    family("group", ([hub, service]) =>
      one(
        b(
          `The ${hub} hub reports ${service} separately from its other service. Which SQL grouping returns a row for every observed hub and service combination?`,
          `Điểm ${hub} báo cáo ${service} riêng với dịch vụ còn lại. Cách nhóm SQL nào trả một dòng cho mỗi cặp điểm và dịch vụ có trong dữ liệu?`,
        ),
        b("GROUP BY hub, service.", "GROUP BY hub, service."),
        b("GROUP BY hub only.", "Chỉ GROUP BY hub."),
        b("ORDER BY service only.", "Chỉ ORDER BY service."),
        b("GROUP BY elapsed_hours.", "GROUP BY elapsed_hours."),
      ),
    ),
    family("pairs", ([hub, service, , hours]) =>
      one(
        b(
          `A ${hub} ${service} shipment has ${hours} measured hours but no route distance. Should it enter the paired calculation of hours versus distance?`,
          `Đơn ${hub} ${service} có ${hours} giờ thực tế nhưng không có quãng đường. Có đưa đơn đó vào phép tính theo cặp giờ và quãng đường không?`,
        ),
        b("No; the pair requires both fields.", "Không; cần đủ cả hai trường."),
        b(
          "Yes; use elapsed hours in both columns.",
          "Có; dùng số giờ cho cả hai cột.",
        ),
        b(
          "Yes; a matched shipment ID proves both values are available.",
          "Có; mã đơn khớp chứng minh đủ hai số đo.",
        ),
        b(
          "No; all measured hours must be positive and equal.",
          "Không; mọi số giờ thực tế phải dương và bằng nhau.",
        ),
      ),
    ),
    family("undefined", ([hub, service, , km]) =>
      one(
        b(
          `All paired ${hub} ${service} orders have distance ${km} km, but their times differ. Which label describes Pearson correlation?`,
          `Mọi đơn ${hub} ${service} có đủ hai số đo đều dài ${km} km nhưng thời gian khác nhau. Nên ghi gì cho tương quan Pearson?`,
        ),
        b(
          "Undefined because there is no distance variation.",
          "Không xác định vì quãng đường không thay đổi.",
        ),
        b(
          "Zero, proving no relationship in the population.",
          "Bằng 0, chứng minh tổng thể không có liên hệ.",
        ),
        b(
          "One, because the distances all agree.",
          "Bằng 1 vì các quãng đường giống nhau.",
        ),
        b(
          "Equal to the average elapsed duration.",
          "Bằng thời gian thực tế trung bình.",
        ),
      ),
    ),
  ],
  medium: [
    family("conditional-count", ([hub, , t]) =>
      both(
        sql(
          `At ${hub}, promises are ${t} hours. The data contains a late order and a null duration. Select two true statements.`,
          `Tại ${hub}, mức cam kết là ${t} giờ. Dữ liệu có một đơn trễ và một đơn thiếu số giờ. Chọn hai nhận định đúng.`,
          `SELECT COUNT(CASE WHEN elapsed_hours <= ${t} THEN 1 ELSE 0 END) AS metric\nFROM shipments WHERE hub = '${hub}'`,
        ),
        b(
          "COUNT counts the zero from the ELSE branch.",
          "COUNT đếm cả số 0 từ nhánh ELSE.",
        ),
        b(
          "SUM of the CASE expression counts only rows that satisfy the condition.",
          "SUM trên biểu thức CASE chỉ đếm dòng thỏa điều kiện.",
        ),
        b(
          "The CASE result is null for all late orders.",
          "CASE trả null cho mọi đơn trễ.",
        ),
        b(
          "The query counts only on-time deliveries as written.",
          "Truy vấn hiện tại chỉ đếm đơn đúng hẹn.",
        ),
      ),
    ),
    family("parity", ([hub, service]) =>
      both(
        b(
          `For ${hub} ${service}, SQL and a DataFrame report have the same number of rows but assign different counts to the same fields. Which two requirements make EXCEPT ALL a valid parity test?`,
          `Với ${hub} ${service}, SQL và DataFrame có cùng số dòng nhưng số đếm ở các trường khác nhau. Hai yêu cầu nào giúp EXCEPT ALL đối chiếu đúng?`,
        ),
        b(
          "Select corresponding columns in the same order.",
          "Chọn các cột tương ứng theo cùng thứ tự.",
        ),
        b(
          "Check differences in both directions.",
          "Kiểm tra phần khác nhau theo cả hai chiều.",
        ),
        b("Compare only report row counts.", "Chỉ so số dòng của báo cáo."),
        b(
          "Treat matching first rows as proof that all groups agree.",
          "Coi dòng đầu khớp là bằng chứng mọi nhóm khớp.",
        ),
      ),
    ),
    family("coverage", ([hub, service, , n]) =>
      both(
        b(
          `The ${hub} ${service} report uses three complete pairs out of ${n} orders and gets a positive correlation. Which two statements are appropriate?`,
          `Báo cáo ${hub} ${service} dùng ba cặp đủ dữ liệu trong ${n} đơn và cho hệ số tương quan dương. Hai nhận định nào phù hợp?`,
        ),
        b(
          "Report the complete-pair count separately from all orders.",
          "Báo riêng số cặp đủ dữ liệu và tổng số đơn.",
        ),
        b(
          "Treat the coefficient as descriptive of the measured pairs.",
          "Coi hệ số là mô tả các cặp có số đo.",
        ),
        b(
          "Conclude that longer routes caused all delays.",
          "Kết luận tuyến xa làm mọi đơn giao trễ.",
        ),
        b(
          "Assume the missing orders have identical durations.",
          "Giả định các đơn thiếu dữ liệu có cùng thời gian.",
        ),
      ),
    ),
    family("selection", ([hub, service, , n]) =>
      both(
        b(
          `At ${hub}, only ${n} ${service} shipments have a successful scan. The analyst wants to verify outcomes for orders whether or not scans exist. Which two design choices help?`,
          `Tại ${hub}, chỉ ${n} đơn ${service} có lượt quét thành công. Người phân tích muốn xác minh kết quả dù đơn có lượt quét hay không. Hai lựa chọn nào phù hợp?`,
        ),
        b(
          "Draw a sample from the full dispatch manifest.",
          "Lấy mẫu từ toàn bộ danh sách điều phối.",
        ),
        b(
          "Include unmeasured shipments and verify outcomes from an independent record.",
          "Đưa cả đơn thiếu số đo vào mẫu và xác minh từ nguồn độc lập.",
        ),
        b(
          "Draw only from the table of successful scans.",
          "Chỉ lấy mẫu trong bảng lượt quét thành công.",
        ),
        b(
          "Call every unmeasured order late to avoid sampling.",
          "Coi mọi đơn thiếu số đo là trễ để khỏi lấy mẫu.",
        ),
      ),
    ),
  ],
  hard: [
    family("bounded-independent-decision", ([hub]) =>
      both(
        b(
          `At ${hub}, precision improves after an unresolved alert receives a confirmed incident label. Review demand was already above the predeclared peak capacity in one week. Which two statements belong in the recommendation?`,
          `Ở ${hub}, tỷ lệ cảnh báo đúng tăng sau khi cảnh báo chờ nhãn được xác nhận là sự cố. Khối lượng kiểm tra ở một tuần đã vượt công suất đặt trước. Hai nhận định nào nên có trong đề xuất?`,
        ),
        b(
          "Update the accuracy counts with the new label but keep the historical workload fixed.",
          "Cập nhật số đếm độ chính xác theo nhãn mới nhưng giữ nguyên khối lượng việc đã phát sinh.",
        ),
        b(
          "Keep the original expansion decision on hold until the capacity issue is addressed and checked.",
          "Tiếp tục tạm dừng mở rộng cho đến khi xử lý và kiểm tra được vấn đề công suất.",
        ),
        b(
          "Delete that alert from the earlier workload because it was confirmed.",
          "Xóa cảnh báo khỏi khối lượng việc trước đây vì nay đã xác nhận.",
        ),
        b(
          "Expand automatically whenever an accuracy metric improves.",
          "Tự động mở rộng mỗi khi một chỉ tiêu độ chính xác tăng.",
        ),
      ),
    ),
    family("small-denominator-wilson-interpretation", ([hub]) =>
      both(
        b(
          `At ${hub}, there are no false alarms in the small set of scored non-incident weeks. Which two checks support a defensible summary?`,
          `Ở ${hub}, trong số ít tuần đã chấm và không có sự cố, chưa có cảnh báo nhầm. Hai việc nào giúp tóm tắt đúng bằng chứng?`,
        ),
        b(
          "Report the denominator with the zero count and use an interval appropriate to the binomial assumptions.",
          "Báo mẫu số cùng số đếm bằng 0 và dùng khoảng phù hợp với các giả định nhị thức.",
        ),
        b(
          "Check whether shared outages or selective adjudication undermine those assumptions or the scope of the estimate.",
          "Kiểm tra sự cố chung hoặc việc xác minh có chọn lọc có làm sai giả định hay giới hạn phạm vi ước lượng không.",
        ),
        b(
          "Claim the true rate is zero because no false alarm was observed.",
          "Kết luận tỷ lệ thật bằng 0 vì không quan sát thấy cảnh báo nhầm.",
        ),
        b(
          "Use the number of eligible incident weeks as the false-alarm denominator.",
          "Dùng số tuần có sự cố đủ điều kiện làm mẫu số tỷ lệ báo nhầm.",
        ),
      ),
    ),
    family("keep-time-held-out", ([hub]) =>
      both(
        b(
          `The first few weeks at ${hub} were used to select an alert threshold. On later weeks the alert produced too many false positives. Which two actions preserve the validity of the evaluation?`,
          `Các tuần đầu ở ${hub} được dùng để chọn ngưỡng cảnh báo. Các tuần sau có quá nhiều cảnh báo nhầm. Hai việc nào giúp giữ giá trị của lần đánh giá?`,
        ),
        b(
          "Report the later outcome for the original frozen threshold.",
          "Báo kết quả các tuần sau theo ngưỡng gốc đã chốt.",
        ),
        b(
          "Use a new unseen period to test any threshold tuned after looking at later results.",
          "Dùng giai đoạn chưa xem để kiểm tra ngưỡng mới nếu đã xem kết quả các tuần sau khi điều chỉnh.",
        ),
        b(
          "Retune with the later labels and report the same weeks as unseen.",
          "Chọn lại ngưỡng bằng nhãn các tuần sau rồi báo như chưa từng xem các tuần ấy.",
        ),
        b(
          "Drop all false alarms because the threshold was frozen.",
          "Bỏ mọi cảnh báo nhầm vì ngưỡng đã được chốt.",
        ),
      ),
    ),
    family("influential-pair-response", ([hub]) =>
      both(
        b(
          `At ${hub}, the full correlation is negative and omitting one shipment turns it positive. Which two actions preserve the evidence?`,
          `Ở ${hub}, hệ số tính trên mọi cặp là âm, nhưng bỏ một đơn thì thành dương. Hai cách xử lý nào giữ đúng bằng chứng?`,
        ),
        b(
          "Verify the unusual row against the original measurements and unit definitions.",
          "Đối chiếu dòng bất thường với số đo gốc và đơn vị.",
        ),
        b(
          "Show the full estimate, pair count and a documented sensitivity result.",
          "Báo hệ số đầy đủ, số cặp và kết quả kiểm tra độ nhạy có ghi rõ cách làm.",
        ),
        b(
          "Hide the original estimate because it looks unstable.",
          "Giấu hệ số ban đầu vì trông không ổn định.",
        ),
        b(
          "Take the positive result as proof that the variable causes faster delivery.",
          "Coi kết quả dương là bằng chứng biến đó làm giao nhanh hơn.",
        ),
      ),
    ),
    family("followup-weighting-and-uncertainty", ([hub]) =>
      both(
        b(
          `Investigators at ${hub} randomly sample the same number of shipments from two strata of different sizes. Some sampled outcomes are unresolved. Which two choices preserve the interpretation?`,
          `Nhóm ở ${hub} rút ngẫu nhiên cùng số đơn ở hai tầng có quy mô khác nhau. Một số đơn trong mẫu chưa xác minh được. Hai cách nào giữ đúng ý nghĩa của kết quả?`,
        ),
        b(
          "Use the inverse selection probability from each stratum for a combined point estimate.",
          "Dùng nghịch đảo xác suất được chọn trong từng tầng khi ước lượng chung.",
        ),
        b(
          "Separate uncertainty from unresolved outcomes from uncertainty due to drawing a sample.",
          "Tách phần chưa rõ do thiếu xác minh khỏi độ bất định do rút mẫu.",
        ),
        b(
          "Give every selected shipment the same weight because the strata contribute the same sample size.",
          "Gán mọi đơn được chọn cùng trọng số vì hai tầng rút cùng số đơn.",
        ),
        b(
          "Call the range from unresolved outcomes a confidence interval without estimating sampling uncertainty.",
          "Gọi khoảng do thiếu xác minh là khoảng tin cậy mà không đánh giá độ bất định do rút mẫu.",
        ),
      ),
    ),
    family("paired-capture-checks", ([hub]) =>
      both(
        b(
          `Both capture methods were tried on each shipment at ${hub}. Some trials have no recorded result for one method. Which two choices fit an exact conditional paired comparison?`,
          `Ở ${hub}, mỗi vận đơn được thử với cả hai cách ghi nhận. Một số đơn không có kết quả ở một cách. Hai cách xử lý nào phù hợp với phép kiểm định chính xác theo cặp có điều kiện?`,
        ),
        b(
          "Report incomplete pairs separately instead of treating unknown results as failures.",
          "Báo riêng các cặp thiếu kết quả, không coi chưa biết là thất bại.",
        ),
        b(
          "Under the independent-pair assumption, compare the two discordant directions among complete pairs.",
          "Với giả định các cặp độc lập, so hai chiều bất đồng trong các cặp đủ kết quả.",
        ),
        b(
          "Run a test for two unrelated groups, ignoring which results belong to the same shipment.",
          "Dùng kiểm định cho hai nhóm không liên quan, bỏ qua kết quả thuộc cùng vận đơn.",
        ),
        b(
          "Use only trials where both methods succeed to test the direction of the difference.",
          "Chỉ dùng cặp cả hai cách đều thành công để kiểm định chiều chênh lệch.",
        ),
      ),
    ),
    family("common-mix-missing-service", ([hub]) =>
      both(
        b(
          `At ${hub}, a service carries positive reference weight but has no recorded outcomes. Which two choices keep pooled and common-mix reporting interpretable?`,
          `Ở ${hub}, một dịch vụ có trọng số tham chiếu dương nhưng chưa ghi nhận kết quả nào. Hai cách nào giúp đọc đúng tỷ lệ gộp và tỷ lệ theo cơ cấu chung?`,
        ),
        b(
          "Report the common-mix result as unavailable under the fixed reference.",
          "Ghi tỷ lệ theo cơ cấu chung là chưa xác định theo bộ trọng số đã chọn.",
        ),
        b(
          "Report the pooled rate only among measured orders, with coverage shown separately.",
          "Chỉ tính tỷ lệ gộp trên các đơn có số đo và công bố riêng mức độ có số đo.",
        ),
        b(
          "Impute a zero service rate and describe it as observed.",
          "Gán tỷ lệ 0 cho dịch vụ rồi mô tả như đã quan sát.",
        ),
        b(
          "Drop that service only at this hub and claim a common reference was used.",
          "Bỏ dịch vụ ấy riêng tại điểm này rồi nói rằng đã dùng chung cơ cấu tham chiếu.",
        ),
      ),
    ),
    family("where-before-group", ([hub, service]) =>
      both(
        sql(
          `All ${hub} ${service} durations are null, while other groups are measured. Identify two defects if the report must keep every group and count all shipments.`,
          `Mọi số giờ của ${hub} ${service} đều null, các nhóm khác có số đo. Chỉ ra hai lỗi nếu báo cáo phải giữ mọi nhóm và đếm mọi đơn.`,
          "SELECT hub, service, COUNT(*) AS total\nFROM shipments WHERE elapsed_hours IS NOT NULL\nGROUP BY hub, service",
        ),
        b(
          "The entirely unmeasured group disappears.",
          "Nhóm không có số đo biến mất.",
        ),
        b(
          "For partially measured groups, total excludes missing rows.",
          "Với nhóm có một phần số đo, total bỏ các dòng thiếu.",
        ),
        b(
          "Null duration records appear as zero in the total for their own group.",
          "Các đơn thiếu thời gian vẫn xuất hiện với số đếm 0 theo nhóm.",
        ),
        b(
          "No input rows can be excluded before grouping.",
          "Không thể loại dòng nào trước khi nhóm.",
        ),
      ),
    ),
    family("equal-total", ([hub, service, , n]) =>
      both(
        b(
          `A release moves ${n} ${hub} orders from ${service} to another service label but the company total matches the previous run. What two comparisons find the problem?`,
          `Bản phát hành chuyển ${n} đơn ở ${hub} từ ${service} sang nhãn dịch vụ khác nhưng tổng công ty vẫn khớp lần trước. Hai phép so nào phát hiện lỗi?`,
        ),
        b(
          "Compare results keyed by hub and service rather than only company totals.",
          "So kết quả theo cả điểm và dịch vụ, không chỉ tổng công ty.",
        ),
        b(
          "Inspect raw labels for shipments in the affected service groups.",
          "Kiểm tra nhãn gốc của đơn thuộc các nhóm dịch vụ bị ảnh hưởng.",
        ),
        b(
          "Ignore group-level discrepancies if totals match.",
          "Bỏ qua lệch theo nhóm nếu tổng khớp.",
        ),
        b(
          "Replace both grouped reports with only the total.",
          "Thay hai báo cáo theo nhóm bằng một tổng.",
        ),
      ),
    ),
    family("weak-perfect", ([hub, service, , n]) =>
      both(
        b(
          `At ${hub}, two ${service} orders out of ${n} have both values; their distances and durations each differ, and Pearson r is 1. Which two observations matter for a decision?`,
          `Tại ${hub}, chỉ hai trong ${n} đơn ${service} có đủ hai số đo; quãng đường và thời gian đều khác nhau, hệ số Pearson bằng 1. Hai nhận định nào quan trọng khi ra quyết định?`,
        ),
        b(
          "Two distinct paired points can yield perfect linear correlation.",
          "Hai cặp điểm khác nhau có thể cho tương quan tuyến tính hoàn hảo.",
        ),
        b(
          "The coefficient alone does not justify a claim about the unmeasured orders.",
          "Chỉ hệ số này không đủ kết luận gì về các đơn thiếu số đo.",
        ),
        b(
          "The value proves the linear relationship is stable at every hub.",
          "Giá trị đó chứng minh quan hệ tuyến tính ổn định ở mọi điểm.",
        ),
        b(
          "The sample needs no coverage information because r equals 1.",
          "Không cần ghi độ bao phủ mẫu vì r bằng 1.",
        ),
      ),
    ),
    family("miss-overlap", ([hub, service, , n]) =>
      both(
        sql(
          `The ${hub} ${service} summary includes ${n} shipments. Some have neither a route distance nor a duration. What two interpretations are valid?`,
          `Bảng ${hub} ${service} có ${n} đơn; có đơn thiếu cả quãng đường lẫn thời gian. Hai cách hiểu nào đúng?`,
          "SELECT SUM(CASE WHEN route_km IS NULL THEN 1 ELSE 0 END) AS missing_km,\n       SUM(CASE WHEN elapsed_hours IS NULL THEN 1 ELSE 0 END) AS missing_hours\nFROM joined",
        ),
        b(
          "A shipment can contribute to both missingness counts.",
          "Một đơn có thể được đếm ở cả hai nhóm thiếu dữ liệu.",
        ),
        b(
          "Count rows with either missing field to get one unduplicated count of incomplete pairs.",
          "Đếm dòng thiếu ít nhất một trường để có số cặp thiếu không trùng.",
        ),
        b(
          "Adding these counts always gives the number of distinct incomplete shipments.",
          "Cộng hai số luôn ra số vận đơn thiếu không trùng.",
        ),
        b(
          "Subtracting the two counts always gives complete pairs.",
          "Lấy hiệu hai số luôn ra số cặp đầy đủ.",
        ),
      ),
    ),
  ],
  match: [
    [
      b(
        "COUNT(*) in a manifest-first grouped query",
        "COUNT(*) trong truy vấn nhóm từ danh sách",
      ),
      b(
        "Counts every row present in the group.",
        "Đếm mọi dòng có trong nhóm.",
      ),
    ],
    [
      b("COUNT(elapsed_hours)", "COUNT(elapsed_hours)"),
      b(
        "Counts non-null durations, including zero.",
        "Đếm thời gian không null, kể cả số 0.",
      ),
    ],
    [
      b(
        "A complete distance-time pair",
        "Một cặp quãng đường và thời gian đầy đủ",
      ),
      b(
        "Contains an observed value for each of the two fields.",
        "Có số đo ở cả hai trường.",
      ),
    ],
    [
      b(
        "Two paired rows have the same distance",
        "Hai cặp có cùng quãng đường",
      ),
      b(
        "A correlation calculated on those two rows lacks variation in distance.",
        "Tính tương quan trên hai dòng đó sẽ thiếu biến thiên của quãng đường.",
      ),
    ],
    [
      b(
        "EXCEPT ALL finds a row in one summary",
        "EXCEPT ALL tìm thấy một dòng thừa ở một bảng",
      ),
      b(
        "One summary has a row value or multiplicity the other does not.",
        "Một bảng có giá trị hoặc số lần lặp của dòng khác bảng kia.",
      ),
    ],
    [
      b(
        "Sample from the full manifest",
        "Lấy mẫu từ toàn bộ danh sách điều phối",
      ),
      b(
        "Can include orders without a successful scan.",
        "Có thể gồm cả đơn không có lượt quét thành công.",
      ),
    ],
  ],
  diagnose: [
    [
      b(
        "SQL loses groups with no measured orders.",
        "SQL làm mất các nhóm không có số đo.",
      ),
      b(
        "Keep missing durations in the input and aggregate with separate count expressions.",
        "Giữ dòng thiếu thời gian và dùng biểu thức tổng hợp riêng để đếm.",
      ),
    ],
    [
      b(
        "A conditional COUNT treats late orders as on time.",
        "COUNT có điều kiện đếm cả đơn trễ vào nhóm đúng hẹn.",
      ),
      b(
        "SUM the indicator rather than COUNT a CASE that returns ELSE 0.",
        "Dùng SUM cho cờ đúng hẹn thay vì COUNT một CASE có ELSE 0.",
      ),
    ],
    [
      b(
        "Two APIs yield equal grand totals but different service counts.",
        "Hai API khớp tổng nhưng lệch số đếm theo dịch vụ.",
      ),
      b(
        "Compare rows at the hub-and-service grain.",
        "Đối chiếu từng dòng theo cặp điểm và dịch vụ.",
      ),
    ],
    [
      b(
        "A strong coefficient comes from only two pairs.",
        "Hệ số rất cao tính từ hai cặp.",
      ),
      b(
        "Report sample size and collect broader evidence before interpreting stability.",
        "Báo cỡ mẫu và thu thêm bằng chứng trước khi nhận định hệ số ổn định.",
      ),
    ],
    [
      b(
        "Night scans cover few orders and a comparison uses scan rows alone.",
        "Ca đêm quét được ít đơn nhưng báo cáo chỉ so trên dữ liệu quét.",
      ),
      b(
        "Audit coverage against the manifest, then verify missing outcomes independently.",
        "Đối chiếu mức độ có số đo với danh sách rồi xác minh độc lập các đơn còn thiếu.",
      ),
    ],
    [
      b(
        "Adding two missingness counts double-counts some shipments.",
        "Cộng hai số đếm dữ liệu thiếu làm một số đơn bị đếm hai lần.",
      ),
      b(
        "Count the intersection or use one combined incomplete-pair flag.",
        "Tính số đơn nằm trong cả hai nhóm hoặc dùng một cờ chung cho cặp thiếu.",
      ),
    ],
  ],
};
