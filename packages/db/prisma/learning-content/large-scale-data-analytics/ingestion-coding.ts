const samples = [
  {
    rows: [
      { shipment_id: "01", hub: "N", scan: { status: "delivered", hours: 0 } },
      { shipment_id: "1", hub: "N", scan: { status: "in_transit" } },
      { shipment_id: "2", hub: "E", scan: { status: "delivered" } },
      { shipment_id: "3", hub: "E", scan: { status: "delivered", hours: -3 } },
    ],
    output: "accepted:2\nmissing_delivered_hours:1\nnegative_hours:1",
  },
  {
    rows: [
      { hub: "N", scan: { status: "in_transit" } },
      { shipment_id: "1", scan: { status: "delivered", hours: -1 } },
      { shipment_id: "2", hub: "E", scan: { status: "lost", hours: -3 } },
      { shipment_id: "3", hub: "E" },
    ],
    output: "missing_hub:1\nmissing_id:1\nunknown_status:2",
  },
  {
    rows: [
      { shipment_id: "4", hub: "E", scan: { status: "delivered", hours: 12 } },
      { shipment_id: "5", hub: "E", scan: { status: "in_transit", hours: -1 } },
      {
        shipment_id: "6",
        hub: "N",
        scan: { status: "delivered", hours: null },
      },
      { shipment_id: "7", hub: "N", scan: { status: "delivered", hours: 7 } },
      {
        shipment_id: "8",
        hub: "N",
        scan: { status: "in_transit", hours: null },
      },
    ],
    output: "accepted:3\nmissing_delivered_hours:1\nnegative_hours:1",
  },
  {
    rows: [
      { shipment_id: null, hub: null },
      { shipment_id: "1", hub: null, scan: { status: "delivered" } },
      { shipment_id: "2", hub: "S", scan: { hours: -1 } },
      {
        shipment_id: "3",
        hub: "S",
        scan: { status: "delivered", hours: null },
      },
    ],
    output:
      "missing_delivered_hours:1\nmissing_hub:1\nmissing_id:1\nunknown_status:1",
  },
  { rows: [], output: "NO EVENTS" },
] as const;

export const scanCoding = {
  key: "code-scan-reasons",
  type: "EXERCISE_CODING" as const,
  title: "Write the scan acceptance rules",
  titleVi: "Viết quy tắc nhận hoặc loại bản ghi quét",
  estimatedMinutes: 32,
  codingLanguage: "python" as const,
  content: `## Task

Read one JSON object per nonblank line from standard input. Objects may omit \`shipment_id\`, \`hub\`, or the entire \`scan\`. When present, the first two fields are nonempty strings or null. A scan object can contain \`status\` and integer \`hours\`; either may be absent or null. The input has valid JSON, but the records may not be valid business events.

Apply the following checks in order and count each record under its first applicable result:

1. Missing or null shipment ID: \`missing_id\`.
2. Missing or null hub: \`missing_hub\`.
3. Status is neither \`delivered\` nor \`in_transit\`: \`unknown_status\`. A missing scan counts here if the first two fields are valid.
4. Hours are measured and negative: \`negative_hours\`.
5. A delivered shipment has no measured hours: \`missing_delivered_hours\`.
6. Otherwise: \`accepted\`.

Print only the outcomes that occur, sorted by reason, one \`reason:count\` per line. If no events are supplied, print \`NO EVENTS\`. For instance, one delivered shipment with zero hours and one in-transit shipment with no hours both count as accepted. Use the editor; PySpark is not needed for this check.`,
  contentVi: `## Bài cần làm

Đọc một đối tượng JSON trên mỗi dòng không trống từ đầu vào chuẩn. Đối tượng có thể thiếu \`shipment_id\`, \`hub\` hoặc cả \`scan\`. Hai trường đầu, nếu có, là chuỗi không rỗng hoặc null. Đối tượng scan có thể chứa \`status\` và số nguyên \`hours\`; cả hai đều có thể thiếu hoặc null. Cú pháp JSON đúng, nhưng dữ liệu có thể sai quy tắc nghiệp vụ.

Kiểm tra theo thứ tự dưới đây. Đếm mỗi bản ghi đúng một lần theo kết quả đầu tiên phù hợp:

1. Thiếu mã vận đơn hoặc mã là null: \`missing_id\`.
2. Thiếu mã điểm trung chuyển hoặc mã là null: \`missing_hub\`.
3. Trạng thái không phải \`delivered\` hoặc \`in_transit\`: \`unknown_status\`. Nếu hai trường đầu hợp lệ nhưng không có scan thì xếp vào nhóm này.
4. Có số giờ và số giờ âm: \`negative_hours\`.
5. Đơn đã giao nhưng không có số giờ: \`missing_delivered_hours\`.
6. Các trường hợp còn lại: \`accepted\`.

Chỉ in các kết quả có phát sinh, xếp theo mã lý do, mỗi dòng dạng \`reason:count\`. Nếu không có bản ghi, in \`NO EVENTS\`. Ví dụ, đơn đã giao với thời gian bằng 0 và đơn đang đi chưa có số giờ đều được nhận. Làm trong trình soạn thảo; bài kiểm tra này không cần PySpark.`,
  initialCode: `from collections import Counter
import json
import sys

counts = Counter()
for line in sys.stdin:
    if line.strip():
        event = json.loads(line)
        # Assign its first matching reason and update counts.`,
  completionTests: samples.map(({ rows, output }) => ({
    input: rows.map((row) => JSON.stringify(row)).join("\n") + "\n",
    expectedOutput: output,
  })),
};
