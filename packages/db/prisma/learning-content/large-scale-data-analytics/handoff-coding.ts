const checks = [
  {
    rows: [
      "001,N,express,8,0",
      "1,N,express,8,",
      "02,N,express,8,16",
      "3,S,slow,6,6",
    ],
    expected: "N,express:3,2,1,0\nS,slow:1,1,0,0",
  },
  {
    rows: ["4,W,express,6,", "2,E,slow,9,15", "3,E,slow,9,2", "1,W,express,6,"],
    expected: "E,slow:2,2,1,-1\nW,express:2,0,0,NA",
  },
  {
    rows: [
      "000,S,a,5,9",
      "004,S,a,5,10",
      "009,S,b,8,6",
      "002,N,b,12,12",
      "007,N,a,12,",
    ],
    expected: "N,a:1,0,0,NA\nN,b:1,1,0,0\nS,a:2,2,2,9\nS,b:1,1,0,-2",
  },
  {
    rows: [
      "1,N,fast,7,5",
      "2,N,fast,7,6",
      "3,N,fast,7,7",
      "4,N,slow,7,12",
      "5,A,fast,16,0",
    ],
    expected: "A,fast:1,1,0,-16\nN,fast:3,3,0,-3\nN,slow:1,1,1,5",
  },
  { rows: [], expected: "NO SHIPMENTS" },
] as const;

const sample = [
  "shipment_id,hub,service,promised_hours,elapsed_hours",
  "001,EAST,express,8,10",
  "002,EAST,express,8,6",
  "003,EAST,standard,8,",
].join("\n");

export const handoffCoding = {
  key: "code-service-gap-summary",
  type: "EXERCISE_CODING" as const,
  title: "Write a service summary with signed gaps",
  titleVi: "Viết bảng tổng hợp chênh lệch có dấu theo dịch vụ",
  estimatedMinutes: 28,
  codingLanguage: "python" as const,
  content: `## Task

Read CSV input with shipment_id, hub, service, promised_hours and elapsed_hours. Each row is one shipment, with a unique string ID. The promise is a positive integer. Elapsed hours are either a non-negative integer or blank. The editor uses standard Python, not Spark.

1. Group by hub and service. Count all shipments and those with a measured duration. For a measured shipment, compute the signed gap: elapsed minus promised, in hours.
2. Count a shipment as confirmed late only when its gap is positive. Add the measured gaps without removing negative values. When no duration is measured in a group, print \`NA\` instead of a sum.
3. Sort by hub then service. Print \`HUB,service:total,measured,known_late,gap_sum\`. If the input contains only the header, print \`NO SHIPMENTS\`.

With no manual input, Run code uses two EAST express shipments at 10 and 6 hours and one unmeasured EAST standard shipment, all with 8-hour promises. Your result should be \`EAST,express:2,2,1,0\` and \`EAST,standard:1,0,0,NA\`, one line each.`,
  contentVi: `## Bài cần làm

Đọc CSV gồm shipment_id, hub, service, promised_hours và elapsed_hours. Mỗi dòng là một vận đơn có mã chuỗi không trùng. Số giờ cam kết là số nguyên dương. Thời gian thực tế là số nguyên không âm hoặc ô trống. Dùng Python có sẵn trong trình soạn thảo, không cần Spark.

1. Nhóm theo điểm trung chuyển và dịch vụ. Đếm mọi đơn và đếm riêng các đơn có thời gian thực tế. Với đơn có số đo, lấy thời gian thực tế trừ thời gian cam kết, tính bằng giờ và giữ dấu.
2. Chỉ xác nhận trễ nếu chênh lệch dương. Cộng chênh lệch của các đơn có số đo, không bỏ số âm. Nếu cả nhóm không có số đo, in \`NA\` thay cho tổng.
3. Sắp theo điểm rồi theo dịch vụ. In \`HUB,service:total,measured,known_late,gap_sum\`. Nếu chỉ có dòng tiêu đề, in \`NO SHIPMENTS\`.

Nếu không nhập dữ liệu, nút Chạy mã dùng hai đơn EAST express đo được 10 và 6 giờ, cùng một đơn EAST standard thiếu thời gian. Cả ba cam kết 8 giờ. Kết quả đúng gồm hai dòng \`EAST,express:2,2,1,0\` và \`EAST,standard:1,0,0,NA\`.`,
  initialCode: `import csv
import sys
from io import StringIO

sample = """${sample}"""
source = sys.stdin.read()
rows = csv.DictReader(StringIO(source if source.strip() else sample))
# Count orders and measured durations, then aggregate the signed gaps.`,
  completionTests: checks.map(({ rows, expected }) => ({
    input:
      ["shipment_id,hub,service,promised_hours,elapsed_hours", ...rows].join(
        "\n",
      ) + "\n",
    expectedOutput: expected,
  })),
};
