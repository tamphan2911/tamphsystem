const examples = [
  {
    manifest: [
      ["001", "N", 8],
      ["1", "N", 8],
      ["3", "S", 6],
      ["4", "S", 6],
    ],
    scans: [
      ["001", "N", "delivered", 8],
      ["1", "S", "delivered", 0],
      ["3", "S", "in_transit", null],
      ["9", "E", "delivered", 2],
    ],
    expectedOutput: "N:2,1,1,0,0,0,1\nS:2,0,0,1,1,0,0\nSCAN_ONLY:9",
  },
  {
    manifest: [
      ["07", "D", 10],
      ["08", "D", 10],
      ["11", "D", 5],
      ["12", "D", 5],
      ["13", "D", 5],
    ],
    scans: [
      ["07", "X", "delivered", null],
      ["08", "D", "transferred", 2],
      ["11", "D", "delivered", 6],
      ["12", "D", "in_transit", -1],
      ["13", "D", "delivered", 0],
    ],
    expectedOutput: "D:5,2,1,0,0,3,0\nSCAN_ONLY:NONE",
  },
  {
    manifest: [["1", "D", 10]],
    scans: [
      ["4", "E", "delivered", 9],
      ["4", "W", "delivered", 9],
    ],
    expectedOutput: "DUPLICATE SCAN",
  },
  {
    manifest: [
      ["73", "D", 10],
      ["73", "E", 8],
    ],
    scans: [
      ["1", "E", "delivered", 8],
      ["1", "D", "in_transit", null],
    ],
    expectedOutput: "DUPLICATE MANIFEST",
  },
  {
    manifest: [],
    scans: [
      ["10", "S", "delivered", 4],
      ["02", "W", "delivered", -1],
    ],
    expectedOutput: "SCAN_ONLY:02,10",
  },
] as const;

export const reconcileCoding = {
  key: "code-reconcile-manifest",
  type: "EXERCISE_CODING" as const,
  title: "Reconcile a new manifest against scan data",
  titleVi: "Viết mã đối chiếu danh sách điều phối với dữ liệu quét",
  codingLanguage: "python" as const,
  estimatedMinutes: 35,
  content: `## Task

Read a JSON object with \`manifest\` rows in the order [ID, hub, promised hours] and \`scans\` rows in the order [ID, hub, status, elapsed hours]. IDs and hub codes are nonempty strings. The promise is positive and elapsed hours can be null. If IDs repeat, print only \`DUPLICATE MANIFEST\` or \`DUPLICATE SCAN\`. Check manifest IDs first.

For each shipment in the manifest, count it under its manifest hub. Classify it in this order:

1. No scan for the ID: missing.
2. Status not delivered or in_transit, hours below zero, or delivered with null hours: invalid.
3. Valid scan with a different hub: conflict.
4. In transit with no conflict: pending.
5. Otherwise the delivery is measured; count it as on time too if elapsed hours are at or below the promise.

For each hub in alphabetic order print \`HUB:total,measured,on_time,pending,missing,invalid,conflict\`. Finally print \`SCAN_ONLY:\` followed by all IDs that are in scans but not in the manifest, sorted as strings and separated by commas, or \`NONE\` when there are no such IDs. If the manifest is empty, print only that last line. Do not omit invalid scan-only events from the ID list.

Run without manual input to try one NORTH shipment at exactly 8 hours plus one scan-only ID. The expected lines are \`NORTH:1,1,1,0,0,0,0\` and \`SCAN_ONLY:099\`. Use standard Python in the editor.`,
  contentVi: `## Bài cần làm

Đọc một đối tượng JSON. Mỗi dòng trong \`manifest\` có dạng [mã vận đơn, điểm trung chuyển, số giờ cam kết]; trong \`scans\` là [mã vận đơn, điểm trung chuyển, trạng thái, số giờ thực tế]. Hai mã là chuỗi không rỗng. Số giờ cam kết lớn hơn 0; số giờ thực tế có thể là null. Nếu mã bị lặp, chỉ in \`DUPLICATE MANIFEST\` hoặc \`DUPLICATE SCAN\`. Kiểm tra danh sách điều phối trước.

Đếm mỗi đơn trong danh sách theo điểm trung chuyển trong danh sách. Xét theo thứ tự:

1. Không tìm thấy bản ghi quét theo mã: thiếu bản ghi.
2. Trạng thái khác delivered và in_transit, số giờ âm, hoặc đã giao nhưng số giờ là null: không hợp lệ.
3. Bản ghi hợp lệ nhưng điểm trung chuyển khác: mâu thuẫn.
4. Đang đi và không mâu thuẫn: đang đi.
5. Còn lại là đơn đã giao có số đo; đếm thêm vào nhóm đúng hẹn nếu số giờ thực tế không vượt mức cam kết.

In từng điểm theo thứ tự chữ cái, dạng \`HUB:total,measured,on_time,pending,missing,invalid,conflict\`. Cuối cùng in \`SCAN_ONLY:\` rồi đến tất cả mã chỉ có trong nguồn quét, xếp theo thứ tự chuỗi và ngăn nhau bằng dấu phẩy; nếu không có mã nào thì in \`NONE\` sau dấu hai chấm. Nếu danh sách điều phối rỗng, chỉ in dòng cuối. Không bỏ mã chỉ có ở nguồn quét dù bản ghi đó không hợp lệ.

Chạy mà không nhập dữ liệu để thử một đơn NORTH đến đúng 8 giờ, cùng một mã chỉ có ở nguồn quét. Kết quả gồm hai dòng \`NORTH:1,1,1,0,0,0,0\` và \`SCAN_ONLY:099\`. Dùng Python có sẵn trong trình soạn thảo.`,
  initialCode: `import json
import sys

raw = sys.stdin.read().strip()
data = json.loads(raw) if raw else {
    "manifest": [["001", "NORTH", 8]],
    "scans": [["001", "NORTH", "delivered", 8], ["099", "NORTH", "delivered", 5]],
}
# Validate the keys first, then classify each manifest shipment.`,
  completionTests: examples.map(({ manifest, scans, expectedOutput }) => ({
    input: JSON.stringify({ manifest, scans }) + "\n",
    expectedOutput,
  })),
};
