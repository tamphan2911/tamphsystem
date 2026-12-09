const checks = [
  {
    rows: ["0,A,3,2,1", "1,A,4,3,2", "0,B,2,0,0", "3,A,1,1,1"],
    expectedOutput: "loads:5,4,0,1\nlargest:0\nA:8,6,4\nB:2,0,0",
  },
  {
    rows: ["3,W,3,0,0", "2,E,3,3,3", "2,W,1,1,0", "3,E,1,0,0"],
    expectedOutput: "loads:0,0,4,4\nlargest:2\nE:4,3,3\nW:4,1,0",
  },
  {
    rows: ["1,X,8,5,4", "1,Y,12,5,1", "0,X,2,0,0", "2,X,4,3,0", "3,Y,6,0,0"],
    expectedOutput: "loads:2,20,4,6\nlargest:1\nX:14,8,4\nY:18,5,1",
  },
  {
    rows: ["3,EAST,9,0,0", "3,NORTH,11,7,5", "3,SOUTH,13,13,12"],
    expectedOutput:
      "loads:0,0,0,33\nlargest:3\nEAST:9,0,0\nNORTH:11,7,5\nSOUTH:13,13,12",
  },
  { rows: [], expectedOutput: "loads:0,0,0,0\nlargest:0" },
] as const;

const header = "partition,hub,orders,measured,on_time";
const sample = [header, "0,NORTH,3,3,2", "3,NORTH,6,1,1", "3,SOUTH,2,0,0"].join(
  "\n",
);

export const skewCoding = {
  key: "code-partition-load-and-merge",
  type: "EXERCISE_CODING" as const,
  title: "Audit partition loads and merge hub counters",
  titleVi: "Kiểm tra tải từng phân vùng và gộp số đếm theo điểm",
  codingLanguage: "python" as const,
  estimatedMinutes: 29,
  content: `## Task

Read CSV rows of the form \`partition,hub,orders,measured,on_time\`. This export has four partition IDs, 0–3, and at most one row per partition and hub. Every row is a partial count, not an individual order. The integers satisfy \`0 <= on_time <= measured <= orders\`; some partitions may have no rows.

1. Add the order counts in each partition. Print \`loads:\` followed by four comma-separated totals in partition ID order, including zeros.
2. Print \`largest:\` followed by the ID of the highest-load partition. When tied, choose the smallest ID, including when all four loads are zero.
3. Merge the three shipment counts by hub. For each hub in alphabetical order, print \`HUB:orders,measured,on_time\`. If there are no rows, print just the first two lines.

The sample input has three NORTH orders in partition 0; partition 3 has six NORTH and two SOUTH orders. The first lines should be \`loads:3,0,0,8\` and \`largest:3\`. NORTH's output is \`NORTH:9,4,3\`. Use standard Python in the editor. Do not average percentages.`,
  contentVi: `## Bài cần làm

Đọc CSV có dạng \`partition,hub,orders,measured,on_time\`. Bản xuất dùng bốn mã phân vùng 0–3 và có tối đa một dòng cho mỗi cặp phân vùng và điểm trung chuyển. Mỗi dòng là số đếm tạm, không phải một đơn. Các số nguyên thỏa \`0 <= on_time <= measured <= orders\`; một số phân vùng có thể không có dòng.

1. Cộng tổng số đơn trong từng phân vùng. In \`loads:\` rồi đến bốn tổng ngăn bằng dấu phẩy, theo thứ tự mã phân vùng, kể cả các số 0.
2. In \`largest:\` rồi đến mã phân vùng có nhiều đơn nhất. Nếu bằng nhau, lấy mã nhỏ nhất, kể cả khi cả bốn đều bằng 0.
3. Gộp ba số đếm theo điểm. In từng điểm theo thứ tự chữ cái, dạng \`HUB:orders,measured,on_time\`. Nếu không có dòng dữ liệu, chỉ in hai dòng đầu.

Mẫu có ba đơn NORTH ở phân vùng 0; phân vùng 3 có sáu đơn NORTH và hai đơn SOUTH. Hai dòng đầu đúng là \`loads:3,0,0,8\` và \`largest:3\`. NORTH in \`NORTH:9,4,3\`. Dùng Python có sẵn trong trình soạn thảo. Không lấy trung bình các tỷ lệ.`,
  initialCode: `import csv
import sys
from io import StringIO

sample = """${sample}"""
source = sys.stdin.read()
records = csv.DictReader(StringIO(source if source.strip() else sample))
# Keep one set of totals by partition and a separate set by hub.`,
  completionTests: checks.map(({ rows, expectedOutput }) => ({
    input: [header, ...rows].join("\n") + "\n",
    expectedOutput,
  })),
};
