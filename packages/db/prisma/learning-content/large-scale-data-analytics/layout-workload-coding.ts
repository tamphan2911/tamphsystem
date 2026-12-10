const cases = [
  {
    layouts: [
      ["byHub", ["hub"], [["N"], ["S"]]],
      ["byDay", ["day"], [["1"], ["2"], ["3"]]],
      [
        "both",
        ["hub", "day"],
        [
          ["N", "1"],
          ["N", "2"],
          ["S", "1"],
          ["S", "3"],
        ],
      ],
    ],
    queries: [
      [6, { hub: "N" }],
      [1, { day: "2" }],
      [2, { hub: "N", day: "1" }],
    ],
    limit: 3,
    output: "byHub:2,10,OK\nbyDay:3,21,OK\nboth:4,15,OVER\nbest:byHub",
  },
  {
    layouts: [
      ["two", ["hub"], [["N"], ["N"], ["S"]]],
      ["later", ["day"], [["1"]]],
      ["first", ["hub"], [["N"]]],
    ],
    queries: [
      [2, { hub: "N" }],
      [1, { region: "x" }],
    ],
    limit: 3,
    output: "two:3,7,OK\nlater:1,3,OK\nfirst:1,3,OK\nbest:first",
  },
  {
    layouts: [
      ["zoned", ["zone"], [["A"], ["B"]]],
      ["flat", [], [[], []]],
      ["empty", ["zone"], []],
    ],
    queries: [
      [4, { zone: "Z" }],
      [1, {}],
    ],
    limit: 1,
    output: "zoned:2,2,OVER\nflat:2,10,OVER\nempty:0,0,OK\nbest:empty",
  },
  {
    layouts: [["only", ["hub"], [["A"]]]],
    queries: [[3, { hub: "Z", service: "S" }]],
    limit: 0,
    output: "only:1,0,OVER\nbest:none",
  },
  {
    layouts: [
      ["aMany", ["hub"], [["N"], ["S"]]],
      ["zFew", [], [[]]],
    ],
    queries: [],
    limit: 5,
    output: "aMany:2,0,OK\nzFew:1,0,OK\nbest:zFew",
  },
] as const;

export const layoutWorkloadCoding = {
  key: "code-score-layouts-from-a-workload",
  type: "EXERCISE_CODING" as const,
  title: "Choose a layout under a file-count budget",
  titleVi: "Viết mã chọn cách lưu trong giới hạn số tệp",
  codingLanguage: "python" as const,
  estimatedMinutes: 35,
  content: `## Task

Read a JSON object with \`layouts\`, \`queries\`, and a nonnegative integer file limit \`limit\`. Each layout is [unique name, partition keys in order, files]. Each file is a list of string values in key order. Two files may have the same values. Assume the layouts represent the same logical rows; the input describes metadata only. A layout with no keys lists an empty list for each file.

Each query is [frequency, equality filters as an object]. The frequency is a nonnegative integer. A file is a candidate if all its known partition values agree with the filters on their shared keys. A filter on an unlisted key cannot exclude a file. An empty filter includes every file.

Print one line per layout in input order as \`name:files,weighted_candidates,OK\` if its number of files is at or below the limit; print \`OVER\` instead of \`OK\` otherwise. Weighted candidates is the sum of frequency times candidate files across queries. Count separate files separately even when their partition values match. Then print \`best:NAME\` for the eligible layout with the lowest weighted candidates. Break ties using fewer files, then the lexicographically smaller name. If none is eligible, print \`best:none\`. Names do not contain punctuation and cannot be "none". This is not a benchmark or an estimate of bytes.

With no manual input, expect \`hub:2,2,OK\`, \`flat:1,2,OK\`, and \`best:flat\` on separate lines. Use standard Python; no files to download.`,
  contentVi: `## Bài cần làm

Đọc một đối tượng JSON có \`layouts\`, \`queries\` và giới hạn số tệp \`limit\` là số nguyên không âm. Mỗi cách bố trí gồm [tên duy nhất, danh sách khóa phân vùng theo thứ tự, danh sách tệp]. Mỗi tệp là một danh sách giá trị chuỗi theo thứ tự khóa. Hai tệp có thể cùng giá trị phân vùng. Giả sử các cách bố trí chứa cùng tập dòng logic; đầu vào chỉ mô tả thông tin tệp. Với cách không có khóa, mỗi tệp được biểu diễn bằng danh sách rỗng.

Mỗi truy vấn gồm [tần suất, đối tượng chứa các điều kiện bằng]. Tần suất là số nguyên không âm. Một tệp đủ điều kiện nếu mọi giá trị phân vùng đã biết khớp bộ lọc trên các khóa chung. Điều kiện trên cột không có trong danh sách khóa không loại được tệp. Bộ lọc rỗng giữ mọi tệp.

In một dòng cho mỗi cách theo thứ tự đầu vào: \`name:files,weighted_candidates,OK\` nếu số tệp không vượt giới hạn; nếu vượt, thay \`OK\` bằng \`OVER\`. Với mỗi truy vấn, nhân số tệp đủ điều kiện với tần suất, rồi cộng các tích. Vẫn đếm riêng từng tệp dù giá trị phân vùng trùng nhau. Cuối cùng in \`best:NAME\` cho cách hợp lệ có tổng nhỏ nhất. Nếu bằng nhau, chọn cách có ít tệp hơn; nếu vẫn bằng, chọn tên đứng trước theo thứ tự từ điển. Không cách nào hợp lệ thì in \`best:none\`. Tên không chứa dấu câu và không phải "none". Chỉ số này không đo tốc độ hay số byte.

Khi không nhập tay, sẽ in \`hub:2,2,OK\`, \`flat:1,2,OK\` và \`best:flat\` trên ba dòng. Dùng Python có sẵn trong trình soạn thảo, không cần tải tệp.`,
  initialCode: `import json
import sys

raw = sys.stdin.read().strip()
data = json.loads(raw) if raw else {
    "layouts": [["hub", ["hub"], [["N"], ["S"]]], ["flat", [], [[]]]],
    "queries": [[2, {"hub": "N"}]],
    "limit": 2,
}
# Compare eligible files per query before selecting the best budgeted layout.`,
  completionTests: cases.map(({ output, ...input }) => ({
    input: JSON.stringify(input) + "\n",
    expectedOutput: output,
  })),
};
