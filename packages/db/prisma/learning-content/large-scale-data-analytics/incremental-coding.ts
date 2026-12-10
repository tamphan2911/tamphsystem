const tests = [
  {
    batches: [
      [
        "A",
        [
          ["01", 0],
          ["1", null],
        ],
      ],
      [
        "A",
        [
          ["01", 0],
          ["1", null],
        ],
      ],
      [
        "B",
        [
          ["1", null],
          ["2", 8],
        ],
      ],
    ],
    expectedOutput:
      "A:COMMIT:2,0\nA:SKIP\nB:COMMIT:1,1\nBATCHES:A,B\nEVENTS:01,1,2",
  },
  {
    batches: [
      ["A", [["x", 2]]],
      [
        "B",
        [
          ["y", 3],
          ["x", 9],
        ],
      ],
      [
        "B",
        [
          ["y", 3],
          ["x", 2],
        ],
      ],
    ],
    expectedOutput:
      "A:COMMIT:1,0\nB:CONFLICT\nB:COMMIT:1,1\nBATCHES:A,B\nEVENTS:x,y",
  },
  {
    batches: [
      [
        "W",
        [
          ["x", 1],
          ["y", 2],
        ],
      ],
      [
        "W",
        [
          ["y", 2],
          ["x", 1],
        ],
      ],
      [
        "Z",
        [
          ["k", 3],
          ["k", 4],
        ],
      ],
    ],
    expectedOutput:
      "W:COMMIT:2,0\nW:CHANGED\nZ:CONFLICT\nBATCHES:W\nEVENTS:x,y",
  },
  {
    batches: [
      ["Q", [["b", null]]],
      ["R", [["b", 0]]],
      [
        "R",
        [
          ["b", null],
          ["b", null],
          ["a", 0],
        ],
      ],
      ["A", []],
      ["A", []],
    ],
    expectedOutput:
      "Q:COMMIT:1,0\nR:CONFLICT\nR:COMMIT:1,2\nA:COMMIT:0,0\nA:SKIP\nBATCHES:A,Q,R\nEVENTS:a,b",
  },
  { batches: [], expectedOutput: "BATCHES:NONE\nEVENTS:NONE" },
] as const;

export const incrementalCoding = {
  key: "code-commit-complete-batches",
  type: "EXERCISE_CODING" as const,
  title: "Simulate an atomic write for each batch",
  titleVi: "Mô phỏng ghi trọn vẹn từng lô dữ liệu",
  codingLanguage: "python" as const,
  estimatedMinutes: 35,
  content: `## Task

Read a JSON array of batches in arrival order. Each batch is [batch ID, rows]; each row is [event ID, minutes]. IDs are nonempty strings and minutes are a non-negative integer or null. This simulation compares batch contents as ordered lists; it does not hash bytes or use a database. The result must still act as if each batch is committed atomically.

1. For a previously committed ID, print \`ID:SKIP\` if its rows match the stored list in order, or \`ID:CHANGED\` otherwise. Do not change state in either case.
2. For a new batch, apply the rows to a temporary copy. A new event counts as inserted; an event already present with the same minutes counts as replay. If any event with the same ID disagrees, including null compared to zero, print \`ID:CONFLICT\` and discard the whole temporary copy. Do not save the batch ID. Check duplicates within the same batch as well as across batches.
3. On success, commit the staged events and save the batch. Print \`ID:COMMIT:inserted,replayed\`. A successful empty batch is allowed.
4. After all input, print \`BATCHES:\` and \`EVENTS:\` followed by comma-separated sorted string IDs, or \`NONE\` for an empty list.

With no manual input, the sample commits batch A with one event, fails a batch B whose first temporary write is followed by a conflict, then successfully retries B with corrected input. Use standard Python in the editor.`,
  contentVi: `## Bài cần làm

Đọc mảng JSON gồm các lô theo thứ tự nhận. Mỗi lô có dạng [mã lô, các dòng]; mỗi dòng là [mã sự kiện, số phút]. Mã là chuỗi không rỗng; số phút là số nguyên không âm hoặc null. Bài mô phỏng so nội dung lô dưới dạng danh sách có thứ tự, không tính dấu vân tay và không dùng cơ sở dữ liệu. Kết quả vẫn phải giống cách ghi trọn vẹn từng lô.

1. Nếu mã lô đã được ghi thành công, in \`ID:SKIP\` khi các dòng khớp cả nội dung lẫn thứ tự, hoặc \`ID:CHANGED\` nếu khác. Cả hai trường hợp đều giữ nguyên dữ liệu.
2. Với lô mới, áp dụng từng dòng lên bản tạm. Sự kiện mới tính là ghi mới; mã đã có và trùng số phút tính là gửi lặp. Nếu cùng mã nhưng số phút khác, kể cả null so với 0, in \`ID:CONFLICT\` rồi bỏ toàn bộ bản tạm và không lưu mã lô. Kiểm tra mã lặp cả trong cùng lô lẫn giữa các lô.
3. Nếu thành công, ghi các sự kiện từ bản tạm và lưu lô. In \`ID:COMMIT:inserted,replayed\`. Lô rỗng vẫn có thể ghi thành công.
4. Cuối cùng in \`BATCHES:\` và \`EVENTS:\`, sau dấu hai chấm là các mã chuỗi đã sắp xếp, ngăn bằng dấu phẩy; in \`NONE\` nếu không có mã nào.

Khi không nhập tay, mẫu ghi thành công lô A với một sự kiện. Lô B ghi tạm một dòng rồi gặp mâu thuẫn nên thất bại. Bản B đã sửa được gửi lại và ghi thành công. Dùng Python có sẵn trong trình soạn thảo.`,
  initialCode: `import json
import sys

source = sys.stdin.read().strip()
batches = json.loads(source) if source else [
    ["A", [["1", 5]]],
    ["B", [["2", 0], ["1", 9]]],
    ["B", [["2", 0], ["1", 5]]],
]
# Stage one batch at a time. Only replace saved state after all rows agree.`,
  completionTests: tests.map(({ batches, expectedOutput }) => ({
    input: JSON.stringify(batches) + "\n",
    expectedOutput,
  })),
};
