import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, courseFiles, outputFence, pythonFence } from "./contract";

export const cohortAuditCode = `import csv
from collections import Counter
from fractions import Fraction

with open("followup-cohort-audit.csv", newline="", encoding="utf-8-sig") as source:
    raw = list(csv.DictReader(source))

settings = {"minimum": 20, "threshold_pct": 20, "capacity": 2,
            "coverage_floor": Fraction(4, 5), "recall_floor": Fraction(2, 3),
            "precision_floor": Fraction(2, 3)}
counts, weekly, keys = Counter(), Counter(), set()
for row in raw:
    week, total, incomplete = (int(row[k]) for k in ("week", "shipments", "incomplete"))
    label = row["incident"]
    key = (week, row["hub"])
    if key in keys or week < 1 or not key[1] or not 0 <= incomplete <= total or label not in ("0", "1", ""):
        raise ValueError("invalid or duplicate hub-week")
    keys.add(key)
    weekly.setdefault(week, 0)
    counts["all"] += 1
    if total < settings["minimum"]:
        counts["low_support"] += 1
        continue
    counts["eligible"] += 1
    alert = 100 * incomplete >= settings["threshold_pct"] * total
    weekly[week] += alert
    if label == "":
        counts["pending"] += 1
        counts["pending_alert"] += alert
    else:
        states = {(True, "1"): "tp", (True, "0"): "fp", (False, "1"): "fn", (False, "0"): "tn"}
        counts[states[alert, label]] += 1

tp, fp, fn, tn = (counts[k] for k in ("tp", "fp", "fn", "tn"))
assert counts["all"] == tp + fp + fn + tn + counts["pending"] + counts["low_support"]
assert sum(weekly.values()) == tp + fp + counts["pending_alert"]
print(f"scored:TP={tp},FP={fp},FN={fn},TN={tn};pending={counts['pending']},low_support={counts['low_support']}")
for week, alerts in sorted(weekly.items()):
    print(f"week{week}:alerts={alerts},above_capacity={max(0, alerts-settings['capacity'])}")

def passes(name, n, d):
    enough = d > 0 and Fraction(n, d) >= settings[name + "_floor"]
    print(f"{name}:{n}/{d},gate={'pass' if enough else 'hold'}")
    return enough

coverage = passes("coverage", counts["eligible"], counts["all"])
recall = passes("recall", tp, tp + fn)
precision = passes("precision", tp, tp + fp)
capacity = bool(weekly) and max(weekly.values()) <= settings["capacity"]
print(f"capacity:gate={'pass' if capacity else 'hold'}")
print(f"expansion:{'eligible_for_review' if all((coverage, recall, precision, capacity)) else 'hold'}")`;

export const cohortAuditOutput = `scored:TP=3,FP=2,FN=1,TN=2;pending=2,low_support=2
week1:alerts=3,above_capacity=1
week2:alerts=2,above_capacity=0
week3:alerts=0,above_capacity=0
week4:alerts=1,above_capacity=0
coverage:10/12,gate=pass
recall:3/4,gate=pass
precision:3/5,gate=hold
capacity:gate=hold
expansion:hold`;

export const readingIndependentCohort = note(
  "evaluate-expansion-on-an-independent-alert-cohort",
  b(
    "Test rollout gates on an independent follow-up cohort",
    "Kiểm tra điều kiện mở rộng trên một đợt dữ liệu độc lập",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A rollout decision needs both evidence of detection and a staffed review process. This synthetic four-week cohort is separate from the threshold-tuning sample and uses three hubs. A row is one hub-week, incident labels are established independently, and a blank label remains pending. Evaluate the chosen alert rule without changing it to fit these results.",
          "Quyết định mở rộng cần cả bằng chứng phát hiện sự cố lẫn đủ người kiểm tra cảnh báo. Đợt dữ liệu giả lập bốn tuần này độc lập với mẫu chọn ngưỡng và gồm ba điểm. Mỗi dòng là một tuần của một điểm; nhãn sự cố được xác minh riêng, nhãn trống vẫn đang chờ. Đánh giá quy tắc đã chọn mà không đổi nó theo kết quả của đợt này.",
        )[lang],
        method: b(
          `Put [followup-cohort-audit.csv](${courseFiles}/followup-cohort-audit.csv) beside the script and run with standard Python. Freeze the rule: eligible at 20 shipments or more, alert on at least 20% incomplete. The teaching contract requires coverage of at least 4/5, recall and precision each at least 2/3 on their adjudicated denominators, and no week with more than two new alerts across hubs. These planning gates are predeclared assumptions, not universal recommendations or confidence bounds. Count pending labels and low-support weeks separately. Passing all gates only sends the decision to a reviewer.`,
          `Đặt [followup-cohort-audit.csv](${courseFiles}/followup-cohort-audit.csv) cạnh mã rồi chạy bằng Python. Giữ quy tắc: từ 20 đơn trở lên mới đủ điều kiện, từ 20% thiếu cặp quét trở lên thì báo. Bài quy định độ bao phủ ít nhất 4/5, tỷ lệ phát hiện và tỷ lệ cảnh báo đúng mỗi chỉ tiêu ít nhất 2/3 trên mẫu số đã xác minh tương ứng, và không tuần nào có quá hai cảnh báo mới tính chung các điểm. Đây là điều kiện lập kế hoạch đặt trước cho ví dụ, không phải khuyến nghị chung hoặc cận tin cậy. Báo riêng tuần chờ nhãn và tuần ít đơn. Đạt mọi điều kiện cũng chỉ đủ để chuyển người phụ trách xem xét.`,
        )[lang],
        worked: [
          b(
            "The rule covers ten of twelve weeks across hubs and detects three of four adjudicated eligible incidents. It is right for three of five adjudicated alerts, below the 2/3 requirement. The sixth alert is pending and still consumes review capacity. In week 1, three alerts arrive across the hubs and the shared desk can review two. Both precision and peak capacity hold expansion, even though observed recall passes.",
            "Quy tắc đủ điều kiện ở mười trong mười hai dòng điểm-tuần và phát hiện ba trong bốn sự cố đủ điều kiện đã xác minh. Có ba cảnh báo đúng trong năm cảnh báo đã xác minh, thấp hơn 2/3. Cảnh báo thứ sáu chưa có nhãn nhưng vẫn phát sinh việc kiểm tra. Tuần 1 có ba cảnh báo từ các điểm, trong khi nhóm kiểm tra chung chỉ xử lý được hai. Cả tỷ lệ cảnh báo đúng lẫn công suất tuần cao điểm đều chưa đạt điều kiện mở rộng, dù tỷ lệ phát hiện quan sát đã đạt.",
          )[lang],
          pythonFence(cohortAuditCode),
          outputFence(cohortAuditOutput),
        ].join("\n\n"),
        variationHeading: b(
          "A later label can change evaluation, not historical work",
          "Nhãn xác minh sau có thể đổi đánh giá, không đổi việc đã phát sinh",
        ),
        variation: b(
          "If a pending alert is later verified as an incident, give the metrics a new as-of date. Keep the original cohort, alert flags and review load. Verify where investigative labels come from; adjudicating only alerts can hide missed incidents. If a new threshold is proposed on the basis of this audit, evaluate it on another independent cohort.",
          "Nếu cảnh báo đang chờ sau đó được xác minh là sự cố, ghi mốc cập nhật mới cho các chỉ tiêu. Giữ nguyên nhóm đơn, cờ cảnh báo và khối lượng kiểm tra đã phát sinh. Kiểm tra nguồn nhãn: chỉ xác minh các tuần có cảnh báo có thể che mất sự cố bị bỏ sót. Nếu dựa vào đợt này để đề xuất ngưỡng mới, hãy đánh giá ngưỡng đó trên một đợt độc lập khác.",
        )[lang],
        practice: [
          b(
            "Set N's week 4 incident label to 1 and rerun. Does the gated outcome change?",
            "Đổi nhãn sự cố của N tuần 4 thành 1 rồi chạy lại. Kết luận theo các điều kiện có đổi không?",
          ),
          b(
            "Precision becomes 4/6, which passes at equality, and recall becomes 4/5. Peak workload is unchanged, so expansion stays on hold.",
            "Tỷ lệ cảnh báo đúng thành 4/6, vừa bằng ngưỡng nên đạt; tỷ lệ phát hiện thành 4/5. Khối lượng tuần cao điểm không đổi nên vẫn tạm dừng mở rộng.",
          ),
        ],
        further: b(
          "[Source](https://scikit-learn.org/stable/modules/classification_threshold.html): choosing thresholds for actions. Explain why this follow-up reviews a frozen rule rather than choosing a better threshold from the new labels.",
          "[Source](https://scikit-learn.org/stable/modules/classification_threshold.html): cách chọn ngưỡng để ra quyết định (tiếng Anh). Giải thích vì sao ở đây đánh giá quy tắc đã chốt thay vì dùng nhãn mới để chọn lại ngưỡng.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "Accuracy gates pass after a pending label resolves, but peak review demand still exceeds capacity. What does the predeclared rule say?",
    "Các điều kiện về độ chính xác đạt sau khi có nhãn, nhưng việc kiểm tra trong tuần cao điểm vẫn vượt công suất. Quy tắc đặt trước yêu cầu gì?",
  ),
  [
    b(
      "Keep expansion on hold because the capacity gate remains unmet.",
      "Tiếp tục tạm dừng mở rộng vì chưa đạt điều kiện công suất.",
    ),
    b(
      "Expand automatically because the two scored rates pass.",
      "Tự động mở rộng vì hai tỷ lệ đã đạt.",
    ),
    b(
      "Erase last week's alert count so capacity passes as well.",
      "Xóa số cảnh báo tuần trước để công suất cũng đạt.",
    ),
  ],
  { correct: 0, minutes: 39 },
);
