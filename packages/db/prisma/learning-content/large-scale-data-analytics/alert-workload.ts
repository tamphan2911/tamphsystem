import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, courseFiles, outputFence, pythonFence } from "./contract";

export const alertWorkloadCode = `import csv
import sqlite3

with open("hub-alert-workload.csv", newline="", encoding="utf-8-sig") as source:
    data = [(r["hub"], int(r["week"]), int(r["total"]), int(r["incomplete"]),
             int(r["incident"]) if r["incident"] != "" else None) for r in csv.DictReader(source)]

with sqlite3.connect(":memory:") as db:
    db.execute("""CREATE TABLE activity(hub TEXT NOT NULL, week INT NOT NULL, total INT NOT NULL,
                incomplete INT NOT NULL, incident INT,
                PRIMARY KEY (hub, week), CHECK (0 <= incomplete AND incomplete <= total),
                CHECK (incident IS NULL OR incident IN (0, 1)))""")
    db.executemany("INSERT INTO activity VALUES (?, ?, ?, ?, ?)", data)
    minimum, threshold = 20, 20
    result = db.execute("""
        WITH flags AS (
            SELECT hub, incident, CASE WHEN total >= ?
                THEN CASE WHEN 100 * incomplete >= ? * total THEN 1 ELSE 0 END
                ELSE NULL END AS alert
            FROM activity
        )
        SELECT hub, COUNT(*) AS weeks, COUNT(alert) AS eligible,
               COUNT(CASE WHEN alert = 1 THEN 1 END) AS workload,
               COUNT(CASE WHEN alert = 1 AND incident IS NULL THEN 1 END) AS pending_alert,
               COUNT(CASE WHEN alert = 1 AND incident IS NOT NULL THEN 1 END) AS scored_alert,
               COUNT(CASE WHEN alert IS NOT NULL AND incident = 1 THEN 1 END) AS scored_incident,
               COUNT(CASE WHEN alert = 1 AND incident = 1 THEN 1 END) AS tp
        FROM flags GROUP BY hub ORDER BY hub
    """, (minimum, threshold)).fetchall()

def ratio(num, den):
    return f"{num}/{den}" if den else "NA"

def show(name, counts):
    weeks, eligible, workload, pending, scored_alert, scored_incident, hit = counts
    assert workload == pending + scored_alert
    print(f"{name}:coverage={eligible}/{weeks},alerts={workload}/{weeks},"
          f"pending_alerts={pending},precision={ratio(hit, scored_alert)},"
          f"recall={ratio(hit, scored_incident)}")

for hub, *counts in result:
    show(hub, counts)
show("ALL", [sum(column) for column in zip(*(row[1:] for row in result))])`;

export const alertWorkloadOutput = `N:coverage=4/5,alerts=3/5,pending_alerts=1,precision=1/2,recall=1/1
S:coverage=4/4,alerts=1/4,pending_alerts=0,precision=1/1,recall=1/2
W:coverage=2/3,alerts=0/3,pending_alerts=0,precision=NA,recall=NA
ALL:coverage=10/12,alerts=4/12,pending_alerts=1,precision=2/3,recall=2/3`;

export const readingAlertWorkload = note(
  "separate-review-workload-from-alert-accuracy",
  b(
    "Compare alert review workload and detection across hubs",
    "So khối lượng kiểm tra cảnh báo và khả năng phát hiện giữa các điểm",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "An alert needs analyst time as soon as it fires, whether or not it is later confirmed. A dashboard for staffing must count pending alerts as work. A dashboard for detection must use independently adjudicated labels. Dividing both by the same denominator can make either summary misleading.",
          "Cảnh báo làm phát sinh việc kiểm tra ngay khi được phát ra, dù sau đó có xác nhận sự cố hay không. Bảng dùng để bố trí nhân sự phải tính cả cảnh báo đang chờ xác minh. Bảng dùng để đánh giá phát hiện phải dựa trên nhãn độc lập đã xác minh. Nếu dùng chung một mẫu số cho cả hai thì dễ hiểu sai kết quả.",
        )[lang],
        method: b(
          `Place [hub-alert-workload.csv](${courseFiles}/hub-alert-workload.csv) in the working folder and run with Python and SQLite. Each input row is one hub-week. At 20 shipments or more, alert when the incomplete share is at least 20%. The dataset includes pending labels. Report coverage as eligible weeks / all weeks, workload as all alerts / all weeks, precision as confirmed true positives / adjudicated alerts, and recall as true positives / adjudicated eligible incident weeks. For the combined line, sum the counts underlying each metric before dividing.`,
          `Đặt [hub-alert-workload.csv](${courseFiles}/hub-alert-workload.csv) trong thư mục làm việc rồi chạy với Python và SQLite. Mỗi dòng là một tuần của một điểm. Với ít nhất 20 đơn, báo nếu tỷ lệ thiếu cặp quét từ 20% trở lên. Dữ liệu có nhãn chưa xác minh. Báo độ bao phủ bằng số tuần đủ điều kiện chia tổng số tuần; khối lượng kiểm tra bằng mọi cảnh báo chia tổng số tuần; tỷ lệ cảnh báo đúng bằng số báo đúng chia số cảnh báo đã xác minh; tỷ lệ phát hiện bằng số báo đúng chia số tuần đủ điều kiện có sự cố đã xác minh. Khi gộp, cộng từng tử số và mẫu số rồi mới chia.`,
        )[lang],
        worked: [
          b(
            "N sends three alerts over five weeks. Only two are adjudicated, so its precision is one out of two, not one out of three. S sends one alert and detects one of two scored incidents. W has no scored alerts and no eligible incident weeks: both rates are unavailable even though workload is zero. The combined report shows four reviews across twelve weeks and two true positives across three known-label alerts.",
            "N phát ba cảnh báo trong năm tuần. Chỉ hai cảnh báo đã được xác minh nên tỷ lệ cảnh báo đúng là một trên hai, không phải một trên ba. S phát một cảnh báo và phát hiện một trong hai sự cố đã chấm. W không có cảnh báo đã xác minh và không có tuần đủ điều kiện có sự cố, nên cả hai tỷ lệ chưa xác định dù không phát sinh lượt kiểm tra nào. Báo cáo gộp ghi bốn lượt kiểm tra trong mười hai tuần và hai cảnh báo đúng trong ba cảnh báo đã xác minh.",
          )[lang],
          pythonFence(alertWorkloadCode),
          outputFence(alertWorkloadOutput),
        ].join("\n\n"),
        variationHeading: b(
          "State the staffing target before comparing hubs",
          "Nêu rõ mục tiêu bố trí nhân sự trước khi so các điểm",
        ),
        variation: b(
          "A manager who staffs per hub-week can compare alerts divided by all weeks. A manager estimating minutes of work needs review durations too; one alert does not always consume the same effort. This report has no evidence that zero work at W means good detection. Review its eligibility and pending outcomes before comparing rule quality.",
          "Quản lý bố trí người theo tuần có thể so số cảnh báo chia tổng số tuần của từng điểm. Nếu cần dự tính số phút làm việc thì còn phải đo thời gian kiểm tra; không phải cảnh báo nào cũng tốn công như nhau. Không phát sinh việc ở W chưa chứng minh quy tắc phát hiện tốt. Trước khi so chất lượng, hãy kiểm tra các tuần đủ điều kiện và các kết quả còn chờ xác minh.",
        )[lang],
        practice: [
          b(
            "Mark N's week 3 as a confirmed non-incident. Rerun and identify which workload and precision fields change.",
            "Xác minh tuần 3 của N không có sự cố rồi chạy lại. Chỉ tiêu khối lượng kiểm tra và tỷ lệ cảnh báo đúng thay đổi thế nào?",
          ),
          b(
            "N still has three alerts over five weeks. Pending alerts fall from one to zero, N's precision falls from 1/2 to 1/3, and combined precision falls from 2/3 to 2/4.",
            "N vẫn có ba cảnh báo trong năm tuần. Số cảnh báo đang chờ giảm từ một xuống 0, tỷ lệ cảnh báo đúng của N giảm từ 1/2 xuống 1/3, tỷ lệ gộp giảm từ 2/3 xuống 2/4.",
          ),
        ],
        further: b(
          "[Source](https://scikit-learn.org/stable/modules/model_evaluation.html#precision-recall-f-measure-metrics): precision and recall definitions in scikit-learn. Map each denominator to a different operational question.",
          "[Source](https://scikit-learn.org/stable/modules/model_evaluation.html#precision-recall-f-measure-metrics): định nghĩa precision và recall của scikit-learn (tiếng Anh). Ghép từng mẫu số với câu hỏi vận hành mà nó trả lời.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "There are six alerts but only three are adjudicated. How many reviews did the alert queue receive?",
    "Có sáu cảnh báo nhưng mới xác minh ba. Có bao nhiêu cảnh báo đã vào hàng chờ kiểm tra?",
  ),
  [
    b(
      "Six; pending cases still create review work.",
      "Sáu; các ca chưa xác minh vẫn phát sinh việc kiểm tra.",
    ),
    b(
      "Three, because only verified labels can be counted as workload.",
      "Ba, vì chỉ nhãn đã xác minh mới tính vào khối lượng việc.",
    ),
    b(
      "Zero, because the incident count is not stated.",
      "Không, vì chưa biết số sự cố.",
    ),
  ],
  { correct: 0, minutes: 36 },
);
