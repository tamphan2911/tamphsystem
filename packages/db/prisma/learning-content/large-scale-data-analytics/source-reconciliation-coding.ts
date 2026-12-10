const cases = [
  {
    dispatch: [
      ["0001", "N", 8],
      ["1", "N", 5],
      ["0002", "E", 5],
      ["0003", "N", 7],
      ["0004", "E", 3],
    ],
    gate: [
      ["0001", 0],
      ["1", 6],
      ["0002", null],
      ["008", null],
      ["0004", 3],
    ],
    proof: [
      ["0001", 0],
      ["1", 9],
      ["0002", 5],
      ["008", 2],
      ["0004", null],
    ],
    output: "E:2,0,0,1,1,0,NA\nN:3,1,1,0,0,1,1/1",
  },
  {
    dispatch: [
      ["02", "S", 5],
      ["01", "S", 5],
      ["03", "S", 5],
      ["04", "S", 5],
    ],
    gate: [
      ["02", 6],
      ["01", 5],
      ["03", 8],
      ["04", null],
    ],
    proof: [
      ["04", null],
      ["03", 8],
      ["01", 5],
      ["02", 6],
    ],
    output: "S:4,3,0,0,0,1,1/3",
  },
  {
    dispatch: [
      ["2", "A", 6],
      ["3", "B", 0],
      ["4", "A", 6],
      ["5", "B", 8],
    ],
    gate: [
      ["2", 5],
      ["3", 0],
      ["5", 9],
      ["9", 0],
    ],
    proof: [
      ["3", null],
      ["4", 6],
      ["5", 9],
      ["9", 0],
    ],
    output: "A:2,0,0,1,1,0,NA\nB:2,1,0,1,0,0,0/1",
  },
  {
    dispatch: [
      ["0", "C", 1],
      ["00", "C", 2],
      ["000", "B", 4],
    ],
    gate: [
      ["0", 0],
      ["00", 2],
      ["000", 5],
    ],
    proof: [
      ["0", null],
      ["00", 2],
      ["000", 6],
    ],
    output: "B:1,0,1,0,0,0,NA\nC:2,1,0,1,0,0,1/1",
  },
  {
    dispatch: [],
    gate: [["9", 1]],
    proof: [["9", 1]],
    output: "NO DISPATCHES",
  },
] as const;

export const sourceReconciliationCoding = {
  key: "code-agreement-and-coverage-by-hub",
  type: "EXERCISE_CODING" as const,
  title: "Write a report that keeps agreement and coverage separate",
  titleVi: "Viết báo cáo tách kết quả khớp khỏi mức độ có số đo",
  codingLanguage: "python" as const,
  estimatedMinutes: 34,
  content: `## Task

Read one JSON object. \`dispatch\` holds rows [shipment ID, hub, promised minutes]. \`gate\` and \`proof\` hold [shipment ID, elapsed minutes or null]. IDs are unique nonempty strings within each list. Time values are whole nonnegative minutes. Use the dispatch list as the population; ignore IDs that appear only in a measurement source.

For each dispatch, classify its durations, not the presence of source rows: **agree** if both durations are known and equal; **conflict** if both are known but differ; **gate only** or **proof only** if only that source has a duration; **no measurement** otherwise. A value of 0 is known, and conflicting late durations remain a conflict. A verified dispatch is an agreement. Only verified dispatches can be counted as verified on time, including those at exactly the promised duration.

Print alphabetically by hub. Format each line as \`HUB:total,agree,conflict,gate_only,proof_only,no_measurement,on_time/agree\`. Print the last field as an unreduced count fraction, or \`NA\` if nothing agrees. If the dispatch list is empty, print only \`NO DISPATCHES\`.

With no manual input the starter provides three WEST orders: an agreed zero, a conflict and an order with no measurement. Expected output: \`WEST:3,1,1,0,0,1,1/1\`. Use standard Python; no download is needed.`,
  contentVi: `## Bài cần làm

Đọc một đối tượng JSON. Mỗi dòng \`dispatch\` gồm [mã vận đơn, điểm, số phút cam kết]. Mỗi dòng \`gate\` hoặc \`proof\` gồm [mã vận đơn, số phút thực tế hoặc null]. Trong mỗi danh sách, mã là chuỗi không rỗng và không trùng. Các số phút là số nguyên không âm. Tính trên các đơn trong danh sách điều phối; bỏ qua mã chỉ xuất hiện ở nguồn đo.

Xếp từng đơn theo **số phút**, không theo việc nguồn có dòng hay không: **khớp** nếu hai nguồn có số đo bằng nhau; **mâu thuẫn** nếu có hai số đo khác nhau; **chỉ cổng** hoặc **chỉ xác nhận** nếu chỉ nguồn đó có số đo; **không có số đo** trong trường hợp còn lại. Số 0 là số đo hợp lệ. Hai số phút khác nhau vẫn là mâu thuẫn dù cả hai đều trễ. Chỉ đơn có hai số đo khớp mới được xác nhận; trong nhóm đó, đơn đúng hẹn nếu số phút không vượt cam kết.

In theo thứ tự mã điểm. Mỗi dòng có dạng \`HUB:total,agree,conflict,gate_only,proof_only,no_measurement,on_time/agree\`. Giữ nguyên tử và mẫu của trường cuối, không rút gọn; ghi \`NA\` nếu không có đơn nào khớp. Nếu danh sách điều phối rỗng, chỉ in \`NO DISPATCHES\`.

Khi không nhập tay, mã khởi đầu cho ba đơn WEST: một đơn có hai số đo bằng 0, một đơn có số đo mâu thuẫn và một đơn không có số đo. Kết quả: \`WEST:3,1,1,0,0,1,1/1\`. Dùng Python có sẵn trong trình soạn thảo, không cần tải tệp.`,
  initialCode: `import json
import sys

raw = sys.stdin.read().strip()
data = json.loads(raw) if raw else {
    "dispatch": [["0001", "WEST", 6], ["1", "WEST", 6], ["2", "WEST", 6]],
    "gate": [["0001", 0], ["1", 10], ["2", None]],
    "proof": [["0001", 0], ["1", 11]],
}
# Build one lookup per source. Classify only shipments in the dispatch list.`,
  completionTests: cases.map(({ output, ...data }) => ({
    input: JSON.stringify(data) + "\n",
    expectedOutput: output,
  })),
};
