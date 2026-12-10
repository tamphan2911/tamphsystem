import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, outputFence, pythonFence } from "./contract";

export const monitoringIntervalsCode = `from math import sqrt

def wilson(success, total):
    if not 0 <= success <= total:
        raise ValueError("invalid binomial counts")
    if total == 0:
        return None
    z = 1.959963984540054
    p = success / total
    scale = 1 + z*z/total
    center = (p + z*z/(2*total)) / scale
    radius = z * sqrt(p*(1-p)/total + z*z/(4*total*total)) / scale
    return max(0, center - radius), min(1, center + radius)

def display(num, den):
    limits = wilson(num, den)
    if limits is None:
        return f"{num}/{den},NA"
    lower, upper = limits
    return f"{num}/{den},{100*num/den:.1f}%,95%=[{100*lower:.1f},{100*upper:.1f}]"

# Hub, true positives, false negatives, false positives, true negatives.
rows = [("N", 4, 1, 0, 8), ("S", 40, 10, 4, 76), ("W", 0, 0, 2, 8)]
for hub, tp, fn, fp, tn in rows:
    print(f"{hub}:recall={display(tp, tp+fn)};false_alarm={display(fp, fp+tn)}")`;

export const monitoringIntervalsOutput = `N:recall=4/5,80.0%,95%=[37.6,96.4];false_alarm=0/8,0.0%,95%=[0.0,32.4]
S:recall=40/50,80.0%,95%=[67.0,88.8];false_alarm=4/80,5.0%,95%=[2.0,12.2]
W:recall=0/0,NA;false_alarm=2/10,20.0%,95%=[5.7,51.0]`;

export const readingMonitoringIntervals = note(
  "show-uncertainty-in-held-out-alert-rates",
  b(
    "Show how uncertain a monitoring rate is",
    "Cho thấy tỷ lệ giám sát còn bất định đến đâu",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "Two hubs both detected 80% of the incidents in their later evaluation period. One detected four out of five; the other detected forty out of fifty. The same point estimate does not carry the same evidence. Likewise, observing zero false alarms does not establish that a rule never fires unnecessarily.",
          "Hai điểm đều phát hiện 80% số sự cố trong giai đoạn đánh giá sau. Một điểm phát hiện bốn trên năm, điểm kia phát hiện bốn mươi trên năm mươi. Ước lượng điểm giống nhau nhưng lượng bằng chứng khác nhau. Tương tự, chưa thấy cảnh báo nhầm không chứng minh quy tắc sẽ không bao giờ báo nhầm.",
        )[lang],
        method: b(
          "Run the built-in Python example. Recall is TP/(TP+FN), a fraction of scored incident weeks. False-alarm rate is FP/(FP+TN), a fraction of scored non-incident weeks, not a fraction of alerts. Compute separate approximate 95% Wilson intervals using each rate's own denominator. The example assumes independent weeks with a common conditional probability within each hub and class. No interval is defined for an empty denominator. Low-volume or pending weeks are outside these scored rates and need their own counts.",
          "Chạy ví dụ có sẵn bằng Python. Tỷ lệ phát hiện là TP/(TP+FN), tính trên các tuần có sự cố đã được chấm. Tỷ lệ báo nhầm là FP/(FP+TN), tính trên các tuần không có sự cố đã được chấm, không chia cho số cảnh báo. Tính khoảng tin cậy Wilson xấp xỉ 95% riêng cho từng tỷ lệ, theo đúng mẫu số. Ví dụ giả định các tuần độc lập và có cùng xác suất có điều kiện trong từng điểm và từng nhóm sự cố. Mẫu số bằng 0 thì không có khoảng. Những tuần ít đơn hoặc chưa xác minh nằm ngoài hai tỷ lệ này và cần báo số đếm riêng.",
        )[lang],
        worked: [
          b(
            "N's recall interval from 4/5 is much wider than S's from 40/50. N's zero out of eight false alarms still allows a substantial rate under the binomial model. W had no scored incidents, so recall is unknown rather than zero. The interval endpoints print in percentage units. Interval overlap alone is not a formal test of a difference between hubs.",
            "Khoảng tỷ lệ phát hiện của N từ 4/5 rộng hơn nhiều so với của S từ 40/50. N không báo nhầm trong tám tuần đã chấm, nhưng mô hình nhị thức vẫn cho phép tỷ lệ thật khá cao. W không có sự cố nào được chấm, nên chưa biết tỷ lệ phát hiện chứ không phải bằng 0. Hai đầu mút được in theo đơn vị phần trăm. Chỉ nhìn hai khoảng có giao nhau hay không chưa phải kiểm định chênh lệch giữa các điểm.",
          )[lang],
          pythonFence(monitoringIntervalsCode),
          outputFence(monitoringIntervalsOutput),
        ].join("\n\n"),
        variationHeading: b(
          "Separate uncertainty from missing adjudication",
          "Tách độ bất định do mẫu nhỏ khỏi thiếu xác minh",
        ),
        variation: b(
          "A Wilson interval addresses finite binomial samples under its assumptions. It does not correct selective review, repeated incidents caused by the same outage, or changing rules. Track these limitations separately. If one outage creates a run of alerts, treat the cluster as a shared source of variation when planning an evaluation, not as several independent confirmations.",
          "Khoảng Wilson phản ánh độ bất định của mẫu nhị thức hữu hạn theo các giả định đã nêu. Nó không sửa được việc chọn lọc tuần để xác minh, các tuần cùng chịu một sự cố, hay việc đổi quy tắc. Ghi riêng các giới hạn này. Nếu một lần mất hệ thống tạo cả chuỗi cảnh báo, thiết kế đánh giá phải xét phần biến động chung, không coi từng cảnh báo là bằng chứng độc lập.",
        )[lang],
        practice: [
          b(
            "Change N's true negatives from eight to eighty, leaving its false-positive count at zero. Rerun and interpret the changed upper endpoint.",
            "Đổi số tuần không có sự cố và không báo ở N từ tám thành tám mươi, giữ số báo nhầm bằng 0 rồi chạy lại. Giải thích vì sao đầu trên thay đổi.",
          ),
          b(
            "The false-alarm point estimate is still 0%, but the upper endpoint drops from 32.4% to 4.6%. More independent non-incident weeks narrow uncertainty; they do not prove the true rate is exactly zero.",
            "Ước lượng báo nhầm vẫn là 0%, nhưng đầu trên giảm từ 32,4% còn 4,6%. Có thêm tuần độc lập không sự cố làm giảm độ bất định; vẫn không chứng minh tỷ lệ thật bằng 0.",
          ),
        ],
        further: b(
          "[Source](https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm): NIST's Wilson interval for proportions. Find what changes when the denominator grows but the observed proportion stays fixed.",
          "[Source](https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm): khoảng Wilson cho tỷ lệ của NIST (tiếng Anh). Xem phần nào của công thức đổi khi mẫu số tăng nhưng tỷ lệ quan sát giữ nguyên.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "A hub has zero false alarms in eight verified non-incident weeks. What should the brief say?",
    "Một điểm không báo nhầm trong tám tuần đã xác minh không có sự cố. Bản tóm tắt nên ghi gì?",
  ),
  [
    b(
      "Report 0/8 with uncertainty; it does not establish a zero underlying rate.",
      "Báo 0/8 kèm độ bất định; chưa thể kết luận tỷ lệ thật bằng 0.",
    ),
    b(
      "The false-alarm probability has been proven to be zero.",
      "Đã chứng minh xác suất báo nhầm bằng 0.",
    ),
    b(
      "Report the denominator as zero because the numerator is zero.",
      "Ghi mẫu số bằng 0 vì tử số bằng 0.",
    ),
  ],
  { correct: 0, minutes: 34 },
);
