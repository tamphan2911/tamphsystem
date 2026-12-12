import { alertGatesCoding } from "./alert-gates-coding";
import { alertScoringCoding } from "./alert-scoring-coding";
import {
  alertWorkloadCoding,
  workloadPlaceholder,
} from "./alert-workload-coding";
import { b } from "./contract";
import { correlationCoding } from "./correlation-coding";
import { followupCoding } from "./followup-coding";
import {
  jsonExample,
  type AnalyticsNotebookGroup,
} from "./notebook-companions";
import { scanPanelCoding, scanPanelPlaceholder } from "./scan-panel-coding";
import { sqlCoding } from "./sql-coding";
import { sqlParityCoding, sqlParityPlaceholder } from "./sql-parity-coding";

export const analyticsExplorationNotebooks: AnalyticsNotebookGroup = {
  moduleKey: "sql-and-exploration",
  filePrefix: "exploration",
  multilineInput: true,
  plans: [
    {
      exercise: sqlCoding,
      sample: jsonExample(
        [
          ["PORT", "fast", 6, 0],
          ["PORT", "fast", 6, 6],
          ["PORT", "fast", 6, 8],
          ["PORT", "fast", 6, null],
          ["PORT", "bulk", 10, null],
          ["YARD", "bulk", 10, 11],
        ],
        "PORT,bulk:1,0,0\nPORT,fast:4,3,2\nYARD,bulk:1,1,0",
      ),
      explanation: b(
        "Count all rows with `COUNT(*)`, measured rows with `COUNT(elapsed_hours)`, and only known on-time rows with a conditional count. Do not filter unmeasured shipments out before grouping.",
        "Dùng `COUNT(*)` để đếm tất cả các dòng, `COUNT(elapsed_hours)` để đếm các dòng có số đo và phép đếm có điều kiện để đếm đơn đúng hẹn. Không bỏ các đơn thiếu số đo trước khi nhóm.",
      ),
      walkthrough: b(
        "PORT fast has four shipments, of which three were measured. Both 0 and 6 hours meet the six-hour promise. PORT bulk has one shipment and no measurements, so its group still appears as 1,0,0.",
        "Dịch vụ fast ở PORT có bốn đơn, ba đơn có số đo. Cả 0 và 6 giờ đều đạt cam kết 6 giờ. Dịch vụ bulk ở PORT có một đơn chưa có số đo, nên nhóm vẫn xuất hiện với kết quả 1,0,0.",
      ),
      sql: {
        placeholder: "SELECT hub, service, 0, 0, 0 FROM shipments WHERE 1 = 0",
        starterOutput: "NO SHIPMENTS",
      },
      program: `SELECT hub, service, COUNT(*), COUNT(elapsed_hours),
               COUNT(CASE WHEN elapsed_hours <= promised_hours THEN 1 END)
        FROM shipments
        GROUP BY hub, service
        ORDER BY hub, service`,
    },
    {
      exercise: sqlParityCoding,
      sample: jsonExample(
        {
          reference: [
            ["PORT", "bulk", 0],
            ["PORT", null, null],
            ["PORT", "fast", 1],
            ["PORT", "fast", 1],
          ],
          candidate: [
            ["PORT", "bulk", 1],
            ["PORT", null, null],
            ["PORT", "fast", 1],
            ["PORT", "fast", 0],
            ["YARD", "local", null],
          ],
        },
        "0,PORT,bulk:1,1,0|1,1,1\n0,PORT,fast:2,2,2|2,2,1\n0,YARD,local:0,0,0|1,0,0\n1,YARD,*:0,0,0|1,0,0",
      ),
      explanation: b(
        "Tag reference and candidate rows, preserve repeated rows with `UNION ALL`, then summarize both sides at each level. Keep the level in the grouping key so a null service is not mistaken for a subtotal.",
        "Gắn nhãn bảng chuẩn hoặc bảng cần kiểm tra cho từng dòng. Dùng `UNION ALL` để giữ dòng lặp, rồi tổng hợp hai phía ở từng cấp. Giữ cấp trong khóa nhóm để không nhầm dịch vụ null với dòng tổng theo điểm.",
      ),
      walkthrough: b(
        "The changes in PORT fast and bulk offset each other, so there is no PORT subtotal difference. YARD exists only in the candidate and appears at both levels. The identical unmeasured PORT row with no service appears on both sides and produces no difference.",
        "Thay đổi ở hai dịch vụ fast và bulk của PORT bù nhau, nên không có sai lệch ở dòng tổng PORT. YARD chỉ có ở bảng cần kiểm tra nên xuất hiện ở cả hai cấp. Dòng PORT thiếu dịch vụ và chưa có số đo giống nhau ở hai bảng nên không hiện trong kết quả.",
      ),
      sql: { placeholder: sqlParityPlaceholder, starterOutput: "MATCH" },
      program: `WITH tagged AS (
            SELECT 'R' AS side, hub, service, on_time FROM reference
            UNION ALL
            SELECT 'C', hub, service, on_time FROM candidate
        ), levels AS (
            SELECT 0 AS level, side, hub, service, on_time FROM tagged
            UNION ALL
            SELECT 1, side, hub, NULL, on_time FROM tagged
        ), totals AS (
            SELECT level, hub, service,
                   COUNT(CASE WHEN side = 'R' THEN 1 END) AS rt,
                   COUNT(CASE WHEN side = 'R' THEN on_time END) AS rm,
                   COUNT(CASE WHEN side = 'R' AND on_time = 1 THEN 1 END) AS ro,
                   COUNT(CASE WHEN side = 'C' THEN 1 END) AS ct,
                   COUNT(CASE WHEN side = 'C' THEN on_time END) AS cm,
                   COUNT(CASE WHEN side = 'C' AND on_time = 1 THEN 1 END) AS co
            FROM levels
            GROUP BY level, hub, service
        )
        SELECT level, hub, service, rt, rm, ro, ct, cm, co
        FROM totals
        WHERE rt <> ct OR rm <> cm OR ro <> co
        ORDER BY level, hub, service`,
    },
    {
      exercise: correlationCoding,
      sample: jsonExample(
        [
          ["fast", 0, 9],
          ["fast", 1, 8],
          ["fast", 2, 7],
          ["fast", null, 6],
          ["bulk", 10, 13],
          ["bulk", 11, 12],
          ["bulk", 12, 11],
          ["remote", 20, null],
        ],
        "bulk:3/3,r=-1.000\nfast:3/4,r=-1.000\nremote:0/1,r=NA\nALL:6/8,r=0.853",
      ),
      explanation: b(
        "Keep incomplete pairs in the coverage denominator. Compute Pearson's r only from complete pairs with enough observations and variation, separately by service and again on the pooled rows.",
        "Giữ các cặp thiếu số đo trong mẫu số của độ bao phủ. Chỉ tính hệ số Pearson từ các cặp đủ số đo, đủ số lượng và có biến thiên. Tính riêng cho từng dịch vụ rồi tính lại trên dữ liệu gộp.",
      ),
      walkthrough: b(
        "Within each measured service, time decreases as distance rises. The two services occupy different distance and time ranges, so pooling changes the sign. The pooled result is not an average of subgroup coefficients and does not establish a causal relationship.",
        "Trong từng dịch vụ có đủ số đo, thời gian giảm khi quãng đường tăng. Hai dịch vụ có mức quãng đường và thời gian khác nhau nên hệ số đổi dấu khi gộp. Hệ số gộp không phải trung bình hệ số từng nhóm và không chứng minh quan hệ nhân quả.",
      ),
      program: `from collections import defaultdict

def report(label, records):
    pairs = [(km, minutes) for km, minutes in records if km is not None and minutes is not None]
    result = "NA"
    if len(pairs) >= 3:
        distances, times = zip(*pairs)
        if len(set(distances)) > 1 and len(set(times)) > 1:
            result = f"{correlation(distances, times):.3f}"
            if result == "-0.000":
                result = "0.000"
    print(f"{label}:{len(pairs)}/{len(records)},r={result}")

by_service = defaultdict(list)
for service, km, minutes in shipments:
    by_service[service].append((km, minutes))
for service, rows in sorted(by_service.items()):
    report(service, rows)
if shipments:
    report("ALL", [(km, minutes) for _, km, minutes in shipments])
else:
    print("NO SHIPMENTS")`,
    },
    {
      exercise: scanPanelCoding,
      sample: jsonExample(
        {
          manifest: [
            ["070", "PORT", "day"],
            ["71", "PORT", "day"],
            ["72", "PORT", "day"],
            ["73", "PORT", "day"],
            ["74", "YARD", "night"],
          ],
          events: [
            ["070", "end"],
            ["070", "start"],
            ["070", "start"],
            ["71", "start"],
            ["72", "end"],
            ["74", "end"],
            ["999", "start"],
          ],
        },
        "PORT,day:4,1,1,1,1\nYARD,night:1,0,0,1,0",
      ),
      explanation: b(
        "Reduce the log to one pair of stage flags per ID before joining it to the manifest. Count the four mutually exclusive flag patterns within each hub and shift.",
        "Gom nhật ký thành hai cờ có lượt đầu và có lượt cuối cho từng mã, rồi mới nối với danh sách điều phối. Đếm bốn kiểu cờ không trùng nhau ở mỗi điểm và ca.",
      ),
      walkthrough: b(
        "PORT day has one shipment in each pattern. The repeated start for `070` does not create another shipment. `73` has no events but stays in the denominator, and `999` is excluded because it is not in the manifest.",
        "Ca ngày ở PORT có đúng một đơn cho mỗi kiểu. Lượt đầu lặp lại của `070` không tạo thêm đơn. `73` không có lượt quét nhưng vẫn thuộc mẫu số; `999` bị bỏ vì không có trong danh sách điều phối.",
      ),
      sql: { placeholder: scanPanelPlaceholder, starterOutput: "NO SHIPMENTS" },
      program: `WITH flags AS (
            SELECT shipment_id,
                   MAX(CASE WHEN stage = 'start' THEN 1 ELSE 0 END) AS started,
                   MAX(CASE WHEN stage = 'end' THEN 1 ELSE 0 END) AS ended
            FROM events GROUP BY shipment_id
        ), cohort AS (
            SELECT m.hub, m.shift, COALESCE(f.started, 0) AS started,
                   COALESCE(f.ended, 0) AS ended
            FROM manifest m LEFT JOIN flags f ON m.shipment_id = f.shipment_id
        )
        SELECT hub, shift, COUNT(*),
               SUM(CASE WHEN started = 1 AND ended = 1 THEN 1 ELSE 0 END),
               SUM(CASE WHEN started = 1 AND ended = 0 THEN 1 ELSE 0 END),
               SUM(CASE WHEN started = 0 AND ended = 1 THEN 1 ELSE 0 END),
               SUM(CASE WHEN started = 0 AND ended = 0 THEN 1 ELSE 0 END)
        FROM cohort GROUP BY hub, shift ORDER BY hub, shift`,
    },
    {
      exercise: followupCoding,
      sample: jsonExample(
        [
          ["dock", 30, 5, 2, 1],
          ["yard", 8, 4, 2, 2],
        ],
        "resolved:14/19\nestimate:8/19..13/19",
      ),
      explanation: b(
        "Multiply sample counts by the stratum's design weight before adding them. Use the full frame size as the denominator for both estimates, not the number with resolved labels.",
        "Nhân số đếm trong mẫu với trọng số lấy mẫu của từng tầng trước khi cộng. Lấy quy mô toàn bộ khung mẫu làm mẫu số cho cả hai ước lượng, không dùng số đơn đã biết kết quả.",
      ),
      walkthrough: b(
        "Dock and yard weights are 6 and 2. The weighted resolved count is 24 + 4 = 28. The weighted on-time count ranges from 12 + 4 = 16 to 18 + 8 = 26. Divide each by 38; these are possible point estimates for this sample, not a confidence interval.",
        "Trọng số của dock và yard lần lượt là 6 và 2. Số đơn đã biết kết quả sau khi áp trọng số là 24 + 4 = 28. Số đơn đúng hẹn sau khi áp trọng số thấp nhất là 12 + 4 = 16 và cao nhất là 18 + 8 = 26. Chia từng số cho 38; đây là khoảng các ước lượng điểm có thể có của mẫu, không phải khoảng tin cậy.",
      ),
      program: `if not rows:
    print("NO FRAME")
else:
    frame = sum(size for _, size, _, _, _ in rows)
    resolved = low = high = Fraction(0)
    for _, size, n, on_time, unresolved in rows:
        weight = Fraction(size, n)
        resolved += weight * (n - unresolved)
        low += weight * on_time
        high += weight * (on_time + unresolved)
    print(f"resolved:{resolved / frame}")
    print(f"estimate:{low / frame}..{high / frame}")`,
    },
    {
      exercise: alertScoringCoding,
      sample: jsonExample(
        {
          threshold_bps: 2500,
          minimum: 24,
          weeks: [
            [24, 6, 1],
            [24, 7, 0],
            [24, 5, 1],
            [30, 0, 0],
            [28, 7, null],
            [28, 6, null],
            [23, 23, 1],
          ],
        },
        "TP=1,FP=1,FN=1,TN=1,low_support=1,pending=2,pending_alert=1",
      ),
      explanation: b(
        "Apply the minimum volume before evaluating the alert. Test the frozen threshold with integer arithmetic. Keep pending outcomes out of the confusion matrix, whether or not they alert.",
        "Kiểm tra số đơn tối thiểu trước khi xét cảnh báo. Dùng số nguyên để so với ngưỡng đã chốt. Không đưa tuần chưa có nhãn vào ma trận phân loại, dù tuần đó có cảnh báo hay không.",
      ),
      walkthrough: b(
        "Six of 24 is exactly 25%, so the first week alerts. The 23-shipment week cannot alert at any rate under this rule. Of the two pending weeks with 28 shipments, only the one with seven incomplete pairs reaches the threshold.",
        "Sáu trên 24 đúng bằng 25% nên tuần đầu phát cảnh báo. Tuần có 23 đơn không đủ điều kiện cảnh báo dù tỷ lệ thiếu là bao nhiêu. Trong hai tuần có 28 đơn chưa có nhãn, chỉ tuần có bảy cặp quét thiếu chạm ngưỡng.",
      ),
      program: `labels = {(True, 1): "TP", (True, 0): "FP", (False, 1): "FN", (False, 0): "TN"}
counts = dict.fromkeys(("TP", "FP", "FN", "TN", "low_support", "pending", "pending_alert"), 0)
for total, incomplete, incident in data["weeks"]:
    if total < data["minimum"]:
        counts["low_support"] += 1
        continue
    alert = incomplete * 10000 >= total * data["threshold_bps"]
    if incident is None:
        counts["pending"] += 1
        counts["pending_alert"] += alert
    else:
        counts[labels[alert, incident]] += 1
print(",".join(f"{label}={count}" for label, count in counts.items()))`,
    },
    {
      exercise: alertWorkloadCoding,
      sample: jsonExample(
        [
          ["PORT", 1, 25, 5, 1],
          ["PORT", 2, 20, 4, null],
          ["PORT", 3, 19, 19, 1],
          ["YARD", 1, 30, 4, 1],
          ["YARD", 2, 35, 7, 0],
        ],
        "PORT:coverage=2/3,alerts=2/3,pending=1,precision=1/1,recall=1/1\nYARD:coverage=2/2,alerts=1/2,pending=0,precision=0/1,recall=0/1\nALL:coverage=4/5,alerts=3/5,pending=1,precision=1/2,recall=1/2",
      ),
      explanation: b(
        "Mark eligible weeks and alerts first, then count at each reporting level. Count pending alerts in workload, but not in precision; count only eligible confirmed incidents for recall.",
        "Đánh dấu tuần đủ điều kiện và tuần có cảnh báo trước, sau đó đếm ở mỗi cấp báo cáo. Cảnh báo chờ nhãn làm tăng khối lượng kiểm tra nhưng không tính vào tỷ lệ cảnh báo đúng. Mẫu số của tỷ lệ phát hiện chỉ gồm các sự cố đã xác minh ở tuần đủ điều kiện.",
      ),
      walkthrough: b(
        "PORT has two alerts but only one adjudicated alert, so its precision is 1/1. Its 19-shipment incident is below the minimum and does not enter recall. Pool counts across both hubs to get precision and recall of 1/2, not an average of hub rates.",
        "PORT có hai cảnh báo nhưng chỉ một cảnh báo đã xác minh nên tỷ lệ cảnh báo đúng là 1/1. Tuần có sự cố nhưng chỉ có 19 đơn không đủ điều kiện và không tính vào tỷ lệ phát hiện. Cộng số đếm của hai điểm để được tỷ lệ cảnh báo đúng và tỷ lệ phát hiện cùng bằng 1/2, không lấy trung bình tỷ lệ từng điểm.",
      ),
      sql: { placeholder: workloadPlaceholder, starterOutput: "NO WEEKS" },
      program: `WITH flags AS (
            SELECT hub, incident,
                   CASE WHEN total >= 20 THEN 1 ELSE 0 END AS eligible,
                   CASE WHEN total >= 20 AND incomplete * 5 >= total THEN 1 ELSE 0 END AS alert
            FROM activity
        ), levels AS (
            SELECT 0 AS level, hub, incident, eligible, alert FROM flags
            UNION ALL
            SELECT 1, 'ALL', incident, eligible, alert FROM flags
        )
        SELECT level, hub, COUNT(*), SUM(eligible), SUM(alert),
               COUNT(CASE WHEN alert = 1 AND incident IS NULL THEN 1 END),
               COUNT(CASE WHEN alert = 1 AND incident IS NOT NULL THEN 1 END),
               COUNT(CASE WHEN eligible = 1 AND incident = 1 THEN 1 END),
               COUNT(CASE WHEN alert = 1 AND incident = 1 THEN 1 END)
        FROM levels GROUP BY level, hub ORDER BY level, hub`,
    },
    {
      exercise: alertGatesCoding,
      sample: jsonExample(
        [
          [3, 25, 5, 1],
          [3, 25, 2, 1],
          [4, 30, 6, 1],
          [4, 20, 4, 0],
          [5, 24, 5, null],
          [5, 19, 19, 1],
        ],
        "coverage:5/6\nrecall:2/3\nprecision:2/3\npeak_alerts:2\ndecision:eligible_for_review",
      ),
      explanation: b(
        "Keep independent counters for known incidents, adjudicated alerts and review workload. Use unreduced fractions for reporting and cross-multiplication for the exact decision.",
        "Đếm riêng sự cố đã xác minh, cảnh báo đã xác minh và khối lượng cần kiểm tra. In phân số chưa rút gọn và nhân chéo để so với ngưỡng chính xác.",
      ),
      walkthrough: b(
        "Five of six hub-weeks qualify. There are two true positives, three known eligible incidents and three adjudicated alerts. The pending alert counts in week 5's workload, not in either score. Both score floors and the week-4 workload cap are met exactly.",
        "Năm trong sáu dòng điểm-tuần đủ điều kiện. Có hai cảnh báo đúng, ba sự cố đủ điều kiện đã xác minh và ba cảnh báo đã xác minh. Cảnh báo chờ nhãn được tính vào khối lượng của tuần 5, không tính vào hai tỷ lệ. Cả hai tỷ lệ vừa đủ đạt ngưỡng; số cảnh báo tuần 4 đúng bằng giới hạn.",
      ),
      program: `from collections import Counter

alerts_by_week = Counter()
eligible = true_positives = incident_count = scored_alert_count = 0
for week, total, incomplete, incident in rows:
    if total < 20:
        continue
    eligible += 1
    alert = incomplete * 5 >= total
    alerts_by_week[week] += alert
    if incident is not None:
        incident_count += incident == 1
        scored_alert_count += alert
        true_positives += alert and incident == 1

def passes(label, n, d, floor_n, floor_d):
    print(f"{label}:{f'{n}/{d}' if d else 'NA'}")
    return d > 0 and n * floor_d >= floor_n * d

checks = [passes("coverage", eligible, len(rows), 4, 5),
          passes("recall", true_positives, incident_count, 2, 3),
          passes("precision", true_positives, scored_alert_count, 2, 3)]
peak = max(alerts_by_week.values(), default=0)
print(f"peak_alerts:{peak}")
print("decision:" + ("eligible_for_review" if all(checks) and peak <= 2 else "hold"))`,
    },
  ],
};
