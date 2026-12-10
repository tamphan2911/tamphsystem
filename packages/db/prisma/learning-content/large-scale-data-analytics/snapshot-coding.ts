const sample = {
  before: [
    ["04", 4, null],
    ["01", 6, 0],
    ["02", 14, null],
  ],
  after: [
    ["07", 8, null],
    ["02", 14, null],
    ["01", 6, null],
  ],
};

export const snapshotCoding = {
  key: "code-a-dock-extract-diff",
  type: "EXERCISE_CODING" as const,
  title: "Code an audit of corrected extracts",
  titleVi: "Viết chương trình đối chiếu hai bản xuất",
  estimatedMinutes: 28,
  codingLanguage: "python" as const,
  content: `## Task

Read a JSON object with two lists, before and after. Each row is [ID, capacity, occupied]. The last two fields are integers or null; non-null IDs are nonempty strings. Read IDs as strings, so "001" and "1" are different. This exercise compares recorded values, not whether an occupancy value is plausible. Use standard Python in the editor.

1. Validate both lists before printing anything. If a list contains a duplicate or null ID, print only \`INVALID IDS\`. Identical rows with the same ID still count as a duplicate within that list.
2. For every ID in either list, print \`ID:added\` if the ID is only in after, \`ID:removed\` if only in before, and otherwise \`ID:unchanged\` if both fields are equal or \`ID:changed\` if at least one differs. Two nulls in the same field are equal for this audit; null and zero are not. Sort the lines in ordinary string order by ID.
3. If both lists are empty, print \`NO SLOTS\`.

With no manual input, Run code should print four lines in this order: \`01:changed\`, \`02:unchanged\`, \`04:removed\`, \`07:added\`.`,
  contentVi: `## Bài cần làm

Đọc một đối tượng JSON gồm hai danh sách before (bản cũ) và after (bản mới). Mỗi dòng gồm [mã, sức chứa, số chỗ đang dùng]. Hai trường cuối là số nguyên hoặc null; mã nếu có là chuỗi không rỗng. Giữ mã ở dạng chuỗi để không gộp "001" với "1". Bài này so sánh nội dung ghi nhận, không đánh giá số chỗ đang dùng có hợp lý hay không. Dùng Python có sẵn trong trình soạn thảo.

1. Kiểm tra cả hai danh sách trước khi in kết quả. Nếu danh sách nào có mã trùng hoặc mã null, chỉ in \`INVALID IDS\`. Hai dòng giống hệt nhau vẫn là trùng nếu có cùng mã trong một danh sách.
2. Với mỗi mã xuất hiện ở ít nhất một bản, in \`mã:added\` nếu chỉ có ở bản mới, \`mã:removed\` nếu chỉ có ở bản cũ. Nếu mã có ở cả hai bản, in \`mã:unchanged\` khi cả hai trường đều giữ nguyên hoặc \`mã:changed\` khi ít nhất một trường đổi. Hai giá trị null ở cùng một trường được coi là bằng nhau; null khác 0. Sắp xếp các dòng theo mã dưới dạng chuỗi.
3. Nếu cả hai danh sách đều rỗng, in \`NO SLOTS\`.

Không cần nhập dữ liệu để thử: nút Chạy mã với dữ liệu mẫu phải in bốn dòng theo thứ tự \`01:changed\`, \`02:unchanged\`, \`04:removed\`, \`07:added\`.`,
  initialCode: `import json
import sys

source = sys.stdin.read().strip()
data = json.loads(source or '${JSON.stringify(sample)}')
# Validate the keys in both extracts, then classify each ID.`,
  completionTests: [
    {
      before: [
        ["001", null, null],
        ["08", 4, null],
        ["1", 0, 0],
      ],
      after: [
        ["01", null, null],
        ["1", 0, null],
        ["08", 4, null],
      ],
      expectedOutput: "001:removed\n01:added\n08:unchanged\n1:changed",
    },
    {
      before: [
        ["Z-9", null, 1],
        ["A-1", 2, 1],
        ["B-4", 0, 0],
      ],
      after: [
        ["A-1", 3, 1],
        ["Z-9", 1, 1],
        ["B-4", 0, 0],
      ],
      expectedOutput: "A-1:changed\nB-4:unchanged\nZ-9:changed",
    },
    {
      before: [["M", 2, 1]],
      after: [
        ["M", 2, 1],
        ["M", 2, 1],
      ],
      expectedOutput: "INVALID IDS",
    },
    {
      before: [
        ["T", 1, 1],
        [null, null, null],
      ],
      after: [],
      expectedOutput: "INVALID IDS",
    },
    { before: [], after: [], expectedOutput: "NO SLOTS" },
  ].map(({ before, after, expectedOutput }) => ({
    input: JSON.stringify({ before, after }),
    expectedOutput,
  })),
};
