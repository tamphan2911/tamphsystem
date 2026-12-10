const tests = [
  {
    rows: [
      ["01", "N", 1, 6, 6, 2],
      ["02", "N", 2, 6, 7, 4],
      ["03", "N", 3, 6, null, null],
      ["04", "N", 4, 6, 0, 5],
      ["05", "N", 5, 6, 6, 6],
    ],
    expectedOutput: "01:0,0\n02:1,1\n03:1,1\n04:2,1\n05:2,1",
  },
  {
    rows: [
      ["07", "N", 3, 8, 9, 4],
      ["1", "S", 1, 4, 0, 2],
      ["01", "N", 1, 8, 5, 3],
      ["04", "N", 2, 8, 12, 3],
      ["3", "S", 2, 4, 5, 3],
    ],
    expectedOutput: "01:0,0\n04:0,0\n07:2,1\n1:0,0\n3:1,1",
  },
  {
    rows: [
      ["1", "D", 1, 8, 7, 2],
      ["2", "D", 2, 8, null, null],
      ["3", "D", 3, 8, null, null],
      ["4", "D", 4, 8, null, null],
      ["5", "D", 5, 8, 9, 6],
    ],
    expectedOutput: "1:0,0\n2:1,1\n3:1,1\n4:1,1\n5:0,0",
  },
  {
    rows: [
      ["1", "N", 1, 2, 2, 2],
      ["2", "N", 2, 4, 3, 6],
      ["3", "N", 3, 6, 6, 4],
      ["4", "N", 4, 3, 4, 5],
      ["5", "N", 5, 3, 3, 6],
      ["6", "N", 6, 3, 1, 7],
    ],
    expectedOutput: "1:0,0\n2:1,1\n3:1,1\n4:2,2\n5:2,1\n6:3,2",
  },
  { rows: [], expectedOutput: "NO SHIPMENTS" },
] as const;

export const historyCoding = {
  key: "code-known-history-window",
  type: "EXERCISE_CODING" as const,
  title: "Compute a point-in-time baseline on fresh histories",
  titleVi: "Viết mã tính chỉ tiêu chỉ dùng kết quả đã biết",
  codingLanguage: "python" as const,
  estimatedMinutes: 34,
  content: `## Task

Read a JSON array of rows \`[ID, hub, sequence, promised hours, elapsed hours, known-before sequence]\`. Within each hub the dispatch sequence starts at 1 and is consecutive and unique. Rows may be out of order. IDs are unique strings. An unmeasured order has null elapsed hours and null known-before sequence; measured outcomes have an availability sequence greater than their own dispatch sequence.

1. For every shipment, look at at most the previous three dispatches at its hub. Do not take the current or future dispatch, and do not search farther back to reach three measurements.
2. Count an outcome only if its availability sequence is at or below the current dispatch sequence. A measured zero counts. Count known on time when elapsed is at or below that earlier order's promise, not the current promise.
3. Print \`ID:known,on_time\` in string ID order, including rows with zero known outcomes. Print \`NO SHIPMENTS\` for an empty array.

Run without manual input for a sample of two orders. The first is measured at 4 hours with a 4-hour promise and its result is available at the second dispatch. Expected lines are \`001:0,0\` and \`002:1,1\`.`,
  contentVi: `## Bài cần làm

Đọc mảng JSON có các dòng \`[mã, điểm, thứ tự điều phối, giờ cam kết, giờ thực tế, lượt bắt đầu biết kết quả]\`. Trong mỗi điểm, số thứ tự bắt đầu từ 1, liên tiếp và không trùng. Đầu vào có thể chưa sắp xếp. Mã là chuỗi không trùng. Đơn chưa có số đo có hai trường thời gian thực tế và lượt biết kết quả đều là null. Kết quả đã đo phải có từ một lượt sau lượt điều phối của chính đơn đó.

1. Với mỗi đơn, xét tối đa ba đơn trước tại cùng điểm. Không dùng đơn hiện tại hay đơn sau, cũng không tìm xa hơn để cố đủ ba số đo.
2. Chỉ đếm kết quả nếu lượt bắt đầu biết không lớn hơn lượt điều phối hiện tại. Số giờ bằng 0 vẫn được tính. Xác nhận đúng hẹn khi số giờ thực tế không vượt cam kết của đơn trước, không dùng cam kết của đơn hiện tại.
3. In \`ID:known,on_time\` theo thứ tự chuỗi của mã, kể cả khi chưa biết kết quả nào. Nếu mảng rỗng, in \`NO SHIPMENTS\`.

Chạy mà không nhập tay để thử hai đơn: đơn đầu đo được 4 giờ, cam kết 4 giờ và đã biết kết quả tại lúc điều phối đơn thứ hai. Kết quả gồm \`001:0,0\` và \`002:1,1\`.`,
  initialCode: `import json
import sys

source = sys.stdin.read().strip()
rows = json.loads(source) if source else [
    ["001", "EAST", 1, 4, 4, 2],
    ["002", "EAST", 2, 6, None, None],
]
# Group, order and count only outcomes available at dispatch.`,
  completionTests: tests.map(({ rows, expectedOutput }) => ({
    input: JSON.stringify(rows) + "\n",
    expectedOutput,
  })),
};
