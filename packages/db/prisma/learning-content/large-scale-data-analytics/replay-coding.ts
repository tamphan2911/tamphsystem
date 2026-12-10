const checks = [
  {
    hours: [
      ["01", "001", "N", "delivered", 2],
      ["02", "002", "N", "in_transit", null],
      ["03", "003", "N", "delivered", 0],
    ],
    minutes: [
      ["01", "001", "N", "delivered", 120],
      ["02", "002", "N", "in_transit", null],
      ["03", "003", "N", "delivered", 0],
    ],
    expectedOutput:
      "accepted:3\nreplay_rows:3\nconflict_keys:0\nconflict_rows:0\nrejected:0\n01:120\n02:NA\n03:0",
  },
  {
    hours: [
      ["C", "1", "X", "delivered", 2],
      ["C", "1", "X", "delivered", 2],
      ["D", "2", "X", "delivered", null],
      ["E", "3", "X", "in_transit", null],
    ],
    minutes: [
      ["C", "1", "X", "delivered", 2],
      ["E", "3", "X", "in_transit", 0],
    ],
    expectedOutput:
      "accepted:0\nreplay_rows:0\nconflict_keys:2\nconflict_rows:5\nrejected:1",
  },
  {
    hours: [
      ["01", "A", "C", "delivered", 3],
      ["1", "A", "C", "delivered", 3],
      [null, "Y", "C", "in_transit", null],
      ["4", "Z", "C", "in_transit", -1],
    ],
    minutes: [
      ["01", "A", "D", "delivered", 180],
      ["5", "B", "E", "other", 5],
      ["6", "P", "E", "delivered", null],
    ],
    expectedOutput:
      "accepted:1\nreplay_rows:0\nconflict_keys:1\nconflict_rows:2\nrejected:4\n1:180",
  },
  {
    hours: [
      ["R", "001", "E", "delivered", 2],
      ["A", "1", "E", "delivered", 1],
    ],
    minutes: [
      ["R", "1", "E", "delivered", 120],
      ["A", "1", "E", "unknown", 60],
      ["A", "1", "E", "delivered", 60],
      ["B", "X", "N", "delivered", 0],
    ],
    expectedOutput:
      "accepted:2\nreplay_rows:1\nconflict_keys:1\nconflict_rows:2\nrejected:1\nA:60\nB:0",
  },
  {
    hours: [],
    minutes: [],
    expectedOutput:
      "accepted:0\nreplay_rows:0\nconflict_keys:0\nconflict_rows:0\nrejected:0",
  },
] as const;

export const replayCoding = {
  key: "code-normalize-and-reconcile-batches",
  type: "EXERCISE_CODING" as const,
  title: "Reconcile changing units and repeated events",
  titleVi: "Viết mã đối chiếu sự kiện khi đổi đơn vị và gửi lặp",
  estimatedMinutes: 37,
  codingLanguage: "python" as const,
  content: `## Task

Read a JSON object with two arrays, \`hours\` and \`minutes\`. Each row has [event ID, shipment ID, hub, status, duration]. The duration is an integer or null, in the unit named by its array. IDs and codes are strings or null. Convert hours to minutes without changing a null to zero.

1. Reject a row with a null ID or hub, a status other than delivered or in_transit, a negative duration, or a delivered status without duration. An in-transit event may have a null duration. A measured zero is valid.
2. Group only valid rows by event ID and compare the normalized payload: shipment ID, hub, status and minutes. For one distinct payload, accept it once and count the extra rows as replay. If payloads differ, count one conflict key and put every valid row for that key in the conflict row count. Count no replay for a conflicting key, even if some copies agree.
3. Print these five lines in order: \`accepted:N\`, \`replay_rows:N\`, \`conflict_keys:N\`, \`conflict_rows:N\`, \`rejected:N\`. Then print each accepted event as \`ID:minutes\` in string ID order, with \`NA\` when minutes are absent. Print the five count lines even for empty input arrays.

Run without manual input for a sample: the same event appears at two hours and at 120 minutes. Expect one accepted event, one replay, zero conflicts/rejections, and \`001:120\`. Use standard Python in the editor.`,
  contentVi: `## Bài cần làm

Đọc một đối tượng JSON có hai mảng \`hours\` và \`minutes\`. Mỗi dòng có [mã sự kiện, mã đơn, điểm, trạng thái, thời lượng]. Thời lượng là số nguyên hoặc null, theo đơn vị của mảng. Mã và điểm là chuỗi hoặc null. Đổi giờ sang phút, không thay null bằng 0.

1. Loại dòng nếu thiếu mã hoặc điểm, trạng thái khác delivered và in_transit, số giờ/phút âm, hoặc đã giao mà chưa có thời lượng. Đơn đang đi được phép thiếu thời lượng. Số đo 0 hợp lệ.
2. Chỉ nhóm dòng hợp lệ theo mã sự kiện rồi so nội dung đã chuẩn hóa: mã đơn, điểm, trạng thái và số phút. Nếu toàn bộ nội dung trùng nhau, nhận một bản và đếm các dòng còn lại là bản gửi lặp. Nếu nội dung khác nhau, đếm một mã mâu thuẫn và đưa tất cả dòng hợp lệ của mã đó vào tổng số dòng mâu thuẫn. Với mã mâu thuẫn, không đếm bản gửi lặp dù vài dòng giống nhau.
3. In năm dòng theo thứ tự: \`accepted:N\`, \`replay_rows:N\`, \`conflict_keys:N\`, \`conflict_rows:N\`, \`rejected:N\`. Sau đó in sự kiện đã nhận dạng \`ID:minutes\`, sắp theo chuỗi của mã và dùng \`NA\` nếu thiếu số phút. Hai mảng rỗng vẫn in đủ năm dòng đếm.

Chạy mà không nhập tay để thử một sự kiện xuất hiện ở 2 giờ và 120 phút. Kết quả có một sự kiện được nhận, một bản gửi lặp, không có mâu thuẫn hay dòng bị loại, rồi đến \`001:120\`. Dùng Python có sẵn trong trình soạn thảo.`,
  initialCode: `import json
import sys

source = sys.stdin.read().strip()
data = json.loads(source) if source else {
    "hours": [["001", "A", "EAST", "delivered", 2]],
    "minutes": [["001", "A", "EAST", "delivered", 120]],
}
# Convert units, validate rows, then reconcile event keys.`,
  completionTests: checks.map(({ hours, minutes, expectedOutput }) => ({
    input: JSON.stringify({ hours, minutes }) + "\n",
    expectedOutput,
  })),
};
