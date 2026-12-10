const cases = [
  {
    hub: "N",
    minimum: 9,
    files: [
      [
        "d",
        "S",
        [
          [2, 0, 99],
          [2, 2, null],
        ],
      ],
      [
        "a",
        "N",
        [
          [2, 2, null],
          [2, 0, 3],
          [2, 0, 9],
          [2, 0, 15],
        ],
      ],
    ],
    output: "a:2,3\nd:SKIP_FILE\ntotal_candidates:2",
  },
  {
    hub: "X",
    minimum: 0,
    files: [
      ["empty", "X", []],
      [
        "plain",
        null,
        [
          [2, null, null],
          [4, 4, null],
          [3, 0, 0],
          [0, null, null],
        ],
      ],
      ["other", "Y", [[1, 0, 20]]],
    ],
    output: "empty:NONE\nother:SKIP_FILE\nplain:0,2\ntotal_candidates:2",
  },
  {
    hub: "A",
    minimum: 10,
    files: [
      ["sameMax", "A", [[2, 0, 10]]],
      [
        "unknown",
        null,
        [
          [4, 1, null],
          [3, null, 9],
          [3, null, 10],
        ],
      ],
      ["none", "A", [[3, 0, 7]]],
    ],
    output: "none:NONE\nsameMax:0\nunknown:0,2\ntotal_candidates:3",
  },
  {
    hub: "P",
    minimum: 40,
    files: [
      [
        "batch",
        "P",
        [
          [2, 2, null],
          [2, null, null],
          [2, 1, 40],
          [2, 1, 39],
          [1, 0, 41],
        ],
      ],
      ["hidden", "Q", [[2, null, null]]],
    ],
    output: "batch:1,2,4\nhidden:SKIP_FILE\ntotal_candidates:3",
  },
  { hub: "N", minimum: 1, files: [], output: "total_candidates:0" },
] as const;

export const rowGroupPruningCoding = {
  key: "code-plan-safe-parquet-row-group-pruning",
  type: "EXERCISE_CODING" as const,
  title: "Decide which file and row-group candidates to keep",
  titleVi: "Viết mã chọn tệp và nhóm dòng cần xét",
  codingLanguage: "python" as const,
  estimatedMinutes: 35,
  content: `## Task

Read a JSON object with a target \`hub\`, minimum measured minutes \`minimum\`, and \`files\`. Each file is [unique name, hub partition value or null, list of row groups]. Null means that the file's location does not tell you which hub it contains. Each row group is [number of rows, number of null measurements or null when unknown, maximum measured minutes or null when unknown]. The group position starts at 0 within each file. Known statistics are valid; all numeric inputs are nonnegative integers.

Skip a whole file only when its known hub differs from the target. For any other file, keep each group that cannot be proven empty of matches for \`minutes >= minimum\`. Skip a group if it has zero rows, if its known null count equals its row count, or if its known maximum is strictly below the minimum. A missing statistic is not proof. A candidate group may still have no matching row.

In alphabetical filename order, print \`name:SKIP_FILE\` when the directory rules out the file. Otherwise print \`name:GROUPS\`, with retained group positions comma-separated in order, or \`name:NONE\`. Then print \`total_candidates:COUNT\` across files. Names have no punctuation. Use standard Python, not PyArrow, for this metadata exercise.

With no input, expect \`match:1,2\`, \`other:SKIP_FILE\`, and \`total_candidates:2\` on separate lines.`,
  contentVi: `## Bài cần làm

Đọc JSON có điểm cần lọc \`hub\`, số phút nhỏ nhất \`minimum\` và danh sách \`files\`. Mỗi tệp gồm [tên duy nhất, mã điểm theo thư mục hoặc null, danh sách nhóm dòng]. Null ở mã điểm nghĩa là đường dẫn tệp không cho biết dữ liệu thuộc điểm nào. Mỗi nhóm gồm [số dòng, số dòng thiếu số đo hoặc null nếu không biết, số phút đo lớn nhất hoặc null nếu không biết]. Vị trí nhóm đánh số từ 0 trong từng tệp. Các thống kê đã biết là hợp lệ; số đầu vào là số nguyên không âm.

Chỉ loại cả tệp khi biết mã điểm của tệp khác điểm cần lọc. Với tệp còn lại, giữ nhóm nào chưa chứng minh được là không có dòng thỏa \`minutes >= minimum\`. Loại nhóm nếu không có dòng, nếu biết số thiếu bằng tổng dòng, hoặc nếu biết giá trị lớn nhất nhỏ hơn ngưỡng. Thiếu thống kê không phải căn cứ loại. Nhóm được giữ vẫn có thể không chứa dòng thỏa.

Theo thứ tự tên tệp, in \`name:SKIP_FILE\` khi loại theo thư mục. Nếu không, in \`name:GROUPS\` với các vị trí nhóm giữ lại theo thứ tự, cách nhau bằng dấu phẩy, hoặc \`name:NONE\` nếu không còn nhóm nào. Sau cùng in \`total_candidates:COUNT\` là tổng nhóm được giữ. Tên không chứa dấu câu. Dùng Python có sẵn, không cần PyArrow hay tệp tải cho bài siêu dữ liệu này.

Khi không nhập tay, kết quả gồm \`match:1,2\`, \`other:SKIP_FILE\` và \`total_candidates:2\` trên ba dòng.`,
  initialCode: `import json
import sys

raw = sys.stdin.read().strip()
data = json.loads(raw) if raw else {
    "hub": "N",
    "minimum": 8,
    "files": [
        ["other", "S", [[2, 0, 10]]],
        ["match", "N", [[2, 0, 5], [2, 0, 8], [2, None, None]]],
    ],
}
# Prune only when known metadata rules out every row in a group.`,
  completionTests: cases.map(({ output, ...input }) => ({
    input: JSON.stringify(input) + "\n",
    expectedOutput: output,
  })),
};
