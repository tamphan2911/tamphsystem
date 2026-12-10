import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, courseFiles, outputFence, pythonFence } from "./contract";

export const alertHoldoutCode = `import csv
from collections import Counter

with open("weekly-alert-audit.csv", newline="", encoding="utf-8-sig") as source:
    rows = [(int(r["week"]), int(r["shipments"]), int(r["incomplete"]), r["adjudicated_incident"])
            for r in csv.DictReader(source)]

def score(rows, threshold, minimum=20):
    result = Counter()
    for _, total, incomplete, label in rows:
        if total < minimum:
            result["low_support"] += 1
            continue
        alert = 100 * incomplete >= threshold * total
        if label == "":
            result["pending"] += 1
            result["pending_alert"] += alert
            continue
        actual = label == "1"
        key = {(True, True): "TP", (True, False): "FP", (False, True): "FN", (False, False): "TN"}
        result[key[alert, actual]] += 1
    return result

def summarize(counts):
    keys = ["TP", "FP", "FN", "TN", "low_support", "pending", "pending_alert"]
    return ",".join(f"{key}={counts[key]}" for key in keys)

early = [r for r in rows if r[0] <= 7]
later = [r for r in rows if r[0] > 7]
candidates = []
for threshold in [10, 20, 30]:
    counts = score(early, threshold)
    cost = counts["FP"] + 3 * counts["FN"]
    candidates.append((cost, -threshold))
    print(f"early,{threshold}%:{summarize(counts)},cost={cost}")
chosen = -min(candidates)[1]
print(f"frozen:{chosen}%")
print(f"later:{summarize(score(later, chosen))}")`;

export const alertHoldoutOutput = `early,10%:TP=2,FP=2,FN=0,TN=1,low_support=1,pending=1,pending_alert=1,cost=2
early,20%:TP=2,FP=1,FN=0,TN=2,low_support=1,pending=1,pending_alert=1,cost=1
early,30%:TP=0,FP=1,FN=2,TN=2,low_support=1,pending=1,pending_alert=1,cost=7
frozen:20%
later:TP=1,FP=1,FN=1,TN=1,low_support=1,pending=1,pending_alert=1`;

export const readingAlertHoldout = note(
  "choose-an-alert-threshold-before-checking-later-weeks",
  b(
    "Choose an alert threshold and test it on later weeks",
    "Chọn ngưỡng cảnh báo rồi kiểm tra trên các tuần sau",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "The operations team considers an alert when many dispatches lack complete scan pairs. Every row is one hub-week from the same hub. The fraction of incomplete pairs is the alert signal, not the incident label. A separate reviewer, using an independent outage register, marks whether a capture incident occurred. A blank label means the week has not yet been adjudicated.",
          "Nhóm vận hành cân nhắc cảnh báo khi nhiều đơn thiếu cặp lượt quét. Mỗi dòng là một tuần của cùng một điểm. Tỷ lệ thiếu cặp là tín hiệu cảnh báo, không phải nhãn sự cố. Người kiểm tra dùng sổ sự cố độc lập để xác định có sự cố ghi nhận hay không. Nhãn trống nghĩa là tuần ấy chưa được xác minh.",
        )[lang],
        method: b(
          `Put [weekly-alert-audit.csv](${courseFiles}/weekly-alert-audit.csv) in the working folder. Run with standard Python. On weeks 1–7, choose from 10%, 20%, and 30%, with equality firing an alert and at least 20 shipments required to score a week. Assume calibration labels were available before tuning. The team predeclares the loss: one unit per false alarm and three per missed incident. For a tie choose the higher threshold. Freeze that decision and evaluate weeks 8–13 once. Count low-support weeks separately; for other weeks with no adjudication, report pending alerts but do not treat them as false positives.`,
          `Đặt [weekly-alert-audit.csv](${courseFiles}/weekly-alert-audit.csv) trong thư mục làm việc và chạy bằng Python. Dùng tuần 1–7 để chọn trong các ngưỡng 10%, 20% và 30%. Chạm ngưỡng thì cảnh báo; mỗi tuần cần ít nhất 20 đơn mới đủ dữ liệu. Giả sử đã có nhãn giai đoạn đầu trước khi chọn ngưỡng. Nhóm quy định trước: cảnh báo nhầm mất một đơn vị, bỏ sót sự cố mất ba. Nếu bằng chi phí thì chọn ngưỡng cao hơn. Giữ nguyên ngưỡng đó để kiểm tra một lần trên tuần 8–13. Đếm riêng tuần ít đơn; các tuần đủ đơn nhưng chưa xác minh vẫn có thể phát cảnh báo, song không được tính là cảnh báo nhầm.`,
        )[lang],
        worked: [
          b(
            "At 20%, early weeks 3 and 4 are correctly flagged, week 5 is a false alarm, and weeks 1 and 2 are correctly quiet. The cost is one, smaller than at 10% or 30%. Later, week 8 is an incident just below the line at 19%, while week 10 triggers exactly at 20%. Week 9 is a false alarm. Week 12 is below the sample minimum even though it is a confirmed incident; report that coverage gap separately.",
            "Ở ngưỡng 20%, tuần 3 và 4 được báo đúng, tuần 5 báo nhầm, còn tuần 1 và 2 không báo là đúng. Chi phí là một, thấp hơn khi dùng 10% hay 30%. Ở giai đoạn sau, tuần 8 có sự cố nhưng chỉ đạt 19% nên không báo; tuần 10 đúng 20% nên có cảnh báo. Tuần 9 báo nhầm. Tuần 12 có sự cố đã xác nhận nhưng ít hơn số đơn yêu cầu, nên cần báo riêng phần thiếu độ bao phủ này.",
          )[lang],
          pythonFence(alertHoldoutCode),
          outputFence(alertHoldoutOutput),
        ].join("\n\n"),
        variationHeading: b(
          "A threshold can look good for different reasons",
          "Ngưỡng có thể cho kết quả tốt vì những lý do khác nhau",
        ),
        variation: b(
          "The later report has one true positive and one missed incident among its two scored incidents. These small counts do not establish a stable detection rate. Review low-support and pending weeks rather than treating the scored set as the whole operation. The alert detects an observation pattern; the independent register, not the signal itself, determines whether it was an incident. If you change the threshold after seeing later results, reserve a fresh validation period.",
          "Giai đoạn sau báo đúng một và bỏ sót một trong hai sự cố đủ điều kiện chấm. Số đếm nhỏ như vậy chưa cho thấy tỷ lệ phát hiện ổn định. Xem thêm các tuần ít đơn và tuần chưa xác minh thay vì coi tập đã chấm là toàn bộ hoạt động. Cảnh báo phát hiện một mẫu thiếu dữ liệu; sổ độc lập mới xác định có sự cố hay không. Nếu đổi ngưỡng sau khi xem kết quả giai đoạn sau, cần dành giai đoạn mới để kiểm tra.",
        )[lang],
        practice: [
          b(
            "Set the minimum to 10 in score and rerun all thresholds as a what-if exercise. What happens to week 12 at the frozen threshold?",
            "Đổi mức tối thiểu trong score thành 10 và chạy lại để thử giả định. Tuần 12 được tính thế nào với ngưỡng đã chọn?",
          ),
          b(
            "The selected threshold is still 20%. Week 12 is now a scored true positive, so later TP rises from one to two. This shows the effect of changing eligibility, not evidence that the original policy performed better.",
            "Ngưỡng được chọn vẫn là 20%. Tuần 12 nay được tính là cảnh báo đúng, nên TP ở giai đoạn sau tăng từ một lên hai. Kết quả cho thấy tác động của việc đổi điều kiện tính, không chứng minh quy tắc ban đầu hoạt động tốt hơn.",
          ),
        ],
        further: b(
          "[Source](https://scikit-learn.org/stable/modules/classification_threshold.html): scikit-learn on choosing a threshold for an action and keeping evaluation data separate. This lab uses a hand-specified signal, not a fitted classifier.",
          "[Source](https://scikit-learn.org/stable/modules/classification_threshold.html): scikit-learn giải thích chọn ngưỡng để ra quyết định và giữ riêng dữ liệu đánh giá (tiếng Anh). Bài này dùng tín hiệu đã quy định, không huấn luyện mô hình phân loại.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "A later week would have been caught at 18% but not at the frozen 20%. Can you lower the threshold and treat the same later weeks as a fresh test?",
    "Một tuần sau sẽ được báo nếu dùng 18%, nhưng không được báo ở ngưỡng 20% đã chốt. Có thể hạ ngưỡng rồi coi chính các tuần đó là lần kiểm tra mới không?",
  ),
  [
    b(
      "No; tuning after inspection requires another unseen evaluation period.",
      "Không; đã xem kết quả để chọn lại ngưỡng thì cần một giai đoạn đánh giá chưa xem.",
    ),
    b(
      "Yes; the data did not change when the threshold changed.",
      "Có; đổi ngưỡng không làm dữ liệu thay đổi.",
    ),
    b(
      "Yes, if the new threshold reduces missed incidents.",
      "Có, nếu ngưỡng mới giảm số sự cố bị bỏ sót.",
    ),
  ],
  { correct: 0, minutes: 38 },
);
