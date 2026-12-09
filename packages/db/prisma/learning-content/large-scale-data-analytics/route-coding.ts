const tests = [
  {
    shipments: [
      ["01", "N", "fast", 3, 0],
      ["1", "N", "slow", 4, null],
      ["02", "N", "none", 4, 7],
      ["3", "S", "fast", 7, 7],
    ],
    routes: [
      ["N", "fast", 85],
      ["N", "slow", null],
      ["S", "fast", 30],
      ["E", "fast", 80],
    ],
    expectedOutput: "N:3,2,1,2,1\nS:1,1,1,1,1",
  },
  {
    shipments: [
      ["1", "S", "express", 8, 8],
      ["2", "S", "standard", 8, 9],
      ["3", "N", "other", 6, null],
    ],
    routes: [
      ["S", "express", 65],
      ["S", "standard", 115],
    ],
    expectedOutput: "N:1,0,0,0,0\nS:2,2,2,2,1",
  },
  {
    shipments: [["1", "A", "express", 12, 10]],
    routes: [
      ["B", "express", 9],
      ["B", "express", 9],
    ],
    expectedOutput: "DUPLICATE ROUTE",
  },
  {
    shipments: [
      ["1", "F", "express", 4, null],
      ["2", "F", "standard", 4, 4],
    ],
    routes: [],
    expectedOutput: "F:2,0,0,1,1",
  },
  { shipments: [], routes: [["X", "fast", 8]], expectedOutput: "NO SHIPMENTS" },
] as const;

export const routeCoding = {
  key: "code-check-route-coverage",
  type: "EXERCISE_CODING" as const,
  title: "Write a join audit for new routes",
  titleVi: "Viết chương trình đối chiếu kết quả nối tuyến",
  codingLanguage: "python" as const,
  estimatedMinutes: 32,
  content: `## Task

Read one JSON object from standard input. Its \`shipments\` array contains rows in the order \`[shipment_id, hub, service, promised_hours, elapsed_hours]\`. Its \`routes\` array contains rows \`[hub, service, route_km]\`. IDs are unique strings. The elapsed duration or distance may be null; all known times use hours and all known distances use kilometers.

1. Index routes by the pair (hub, service). If any pair repeats, even if no shipment uses it, print only \`DUPLICATE ROUTE\`. Do not overwrite the earlier row.
2. Keep every shipment. For each hub count total shipments, shipments whose route exists, shipments with a known distance, shipments with a measured duration, and shipments confirmed on time. A known duration at or below the promise counts as on time. A null distance on an existing route does not undo the match.
3. Sort hubs alphabetically. Print \`HUB:total,matched,known_distance,measured,on_time\`. If the input has no shipments and the route keys are valid, print only \`NO SHIPMENTS\`.

Without manual input, the starter uses one EAST shipment at 8 of 8 hours with a matching route but a blank distance. The output should be \`EAST:1,1,0,1,1\`. The editor uses standard Python, without Spark or an external download.`,
  contentVi: `## Bài cần làm

Đọc một đối tượng JSON từ đầu vào chuẩn. Mảng \`shipments\` chứa các dòng theo thứ tự \`[shipment_id, hub, service, promised_hours, elapsed_hours]\`. Mảng \`routes\` có các dòng \`[hub, service, route_km]\`. Mã vận đơn là chuỗi không trùng. Thời gian thực tế hoặc quãng đường có thể là null. Số đo thời gian tính bằng giờ, quãng đường tính bằng kilômét.

1. Lập bảng tra tuyến theo cặp (điểm trung chuyển, dịch vụ). Nếu bất kỳ cặp nào lặp lại, dù không có vận đơn nào dùng cặp đó, chỉ in \`DUPLICATE ROUTE\`. Không ghi đè dòng trước.
2. Giữ mọi vận đơn. Theo từng điểm, đếm tổng số đơn, số đơn tìm thấy tuyến, số đơn có quãng đường, số đơn có thời gian thực tế và số đơn xác nhận đúng hẹn. Có số đo và không vượt cam kết thì tính là đúng hẹn. Tuyến đã tìm thấy vẫn được tính là khớp dù chưa có quãng đường.
3. Sắp mã điểm theo thứ tự chữ cái. In \`HUB:total,matched,known_distance,measured,on_time\`. Nếu không có vận đơn và khóa bảng tuyến hợp lệ, chỉ in \`NO SHIPMENTS\`.

Nếu không nhập dữ liệu, mã có sẵn dùng một vận đơn EAST đo được 8 giờ, cam kết 8 giờ, tìm thấy tuyến nhưng thiếu quãng đường. Mã đúng in \`EAST:1,1,0,1,1\`. Làm bằng Python có sẵn trong trình soạn thảo, không cần Spark hay tệp tải ngoài.`,
  initialCode: `import json
import sys

raw = sys.stdin.read().strip()
data = json.loads(raw) if raw else {
    "shipments": [["001", "EAST", "express", 8, 8]],
    "routes": [["EAST", "express", None]],
}
# Build a route lookup, then audit all shipments.`,
  completionTests: tests.map(({ shipments, routes, expectedOutput }) => ({
    input: JSON.stringify({ shipments, routes }) + "\n",
    expectedOutput,
  })),
};
