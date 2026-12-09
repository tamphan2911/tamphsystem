import { scannerPattern } from "./raw-text";

const cases = [
  {
    lines: [
      "SCAN id=01 hub=COAST status=DELIVERED hours=0",
      "SCAN id=1 hub=COAST status=IN_TRANSIT hours=NA",
      "SCAN id=3 hub=COAST status=DELIVERED hours=NA",
      "WARN device restarted",
    ],
    expectedOutput: "accepted:2\nmissing_delivery_hours:1\nnot_a_scan:1",
  },
  {
    lines: [
      "SCAN id=5 hub=SOUTH status=UNKNOWN hours=-4",
      "SCAN id=6 hub=SOUTH status=IN_TRANSIT hours=-3",
      "SCAN id=7 hub=SOUTH status=DELIVERED hours=12 extra",
      "SCAN id=8 hub=SOUTH status=DELIVERED hours=clock-error",
    ],
    expectedOutput: "negative_hours:1\nnot_a_scan:2\nunknown_status:1",
  },
  {
    lines: [
      "SCAN id=0001 hub=EAST status=DELIVERED hours=24",
      " SCAN id=2 hub=EAST status=DELIVERED hours=5",
      "SCAN id=3 hub=east status=DELIVERED hours=5",
      "",
      "SCAN id=4 hub=EAST status=IN_TRANSIT hours=0",
    ],
    expectedOutput: "accepted:2\nnot_a_scan:3",
  },
  {
    lines: [
      "SCAN id=900 hub=WEST status=DELIVERED hours=999999",
      "SCAN id=901 hub=WEST status=DELIVERED hours=1000000",
      "SCAN id=902 hub=WEST status=MISSING hours=NA",
    ],
    expectedOutput: "accepted:1\nnot_a_scan:1\nunknown_status:1",
  },
  { lines: [], expectedOutput: "NO LINES" },
] as const;

const sample = [
  "SCAN id=001 hub=NORTH status=DELIVERED hours=0",
  "WARN clock reset",
  "SCAN id=003 hub=NORTH status=DELIVERED hours=NA",
].join("\n");

export const rawTextCoding = {
  key: "code-audit-scanner-text",
  type: "EXERCISE_CODING" as const,
  title: "Audit a new scanner log line by line",
  titleVi: "Viết mã kiểm tra từng dòng nhật ký quét mới",
  codingLanguage: "python" as const,
  estimatedMinutes: 31,
  content: `## Task

The input contains raw console lines followed by \`END\` on a line by itself. The starter separates the log from this end marker and supplies a Python regular expression with four groups: shipment ID, hub, status and hours. It recognizes lines such as \`SCAN id=003 hub=NORTH status=DELIVERED hours=24\`. A missing duration is the literal token \`NA\`. Do not strip whitespace from individual lines: an extra prefix or suffix fails the format. A blank line before the end marker is a line to audit.

Classify every input line with the first matching reason:

1. Whole line fails the supplied format: \`not_a_scan\`.
2. Status is neither \`DELIVERED\` nor \`IN_TRANSIT\`: \`unknown_status\`.
3. Hours are present and negative: \`negative_hours\`.
4. Status is delivered and hours are missing: \`missing_delivery_hours\`.
5. Otherwise: \`accepted\`. A measured zero is valid.

Output nonzero counts only, sorted by reason, one \`reason:count\` per line. Print \`NO LINES\` when the input begins with the end marker. With no manual input, Run code uses a sample with three different outcomes. Use standard Python in the editor; Spark is not needed.`,
  contentVi: `## Bài cần làm

Đầu vào là các dòng nhật ký máy, kết thúc bằng \`END\` trên một dòng riêng. Mã có sẵn tách nhật ký khỏi dấu kết thúc và cung cấp biểu thức mẫu Python với bốn nhóm: mã vận đơn, điểm, trạng thái và số giờ. Mẫu nhận dòng như \`SCAN id=003 hub=NORTH status=DELIVERED hours=24\`. Số giờ thiếu được ghi đúng bằng \`NA\`. Đừng xóa khoảng trắng đầu hoặc cuối từng dòng: thừa chữ hay khoảng trắng làm sai mẫu. Dòng trống nằm trước dấu kết thúc vẫn phải được kiểm tra.

Xếp mỗi dòng theo lý do đầu tiên phù hợp:

1. Cả dòng không đúng mẫu: \`not_a_scan\`.
2. Trạng thái khác \`DELIVERED\` và \`IN_TRANSIT\`: \`unknown_status\`.
3. Có số giờ nhưng giá trị âm: \`negative_hours\`.
4. Đã giao nhưng thiếu số giờ: \`missing_delivery_hours\`.
5. Các trường hợp còn lại: \`accepted\`. Số giờ bằng 0 vẫn hợp lệ.

Chỉ in các nhóm có dòng, theo thứ tự mã lý do, mỗi dòng dạng \`reason:count\`. In \`NO LINES\` nếu dòng đầu tiên là dấu kết thúc. Khi không nhập dữ liệu, nút Chạy mã dùng mẫu có ba kết quả khác nhau. Làm bằng Python có sẵn trong trình soạn thảo, không cần Spark.`,
  initialCode: `import re
import sys
from collections import Counter
from itertools import takewhile

pattern = re.compile(r"${scannerPattern}")
sample = """${sample}"""
source = sys.stdin.read()
lines = takewhile(lambda line: line != "END", (source or sample).splitlines())
# Apply the five rules in order, then print the counts.
# For zero lines print NO LINES.`,
  completionTests: cases.map(({ lines, expectedOutput }) => ({
    input: [...lines, "END"].join("\n") + "\n",
    expectedOutput,
  })),
};
