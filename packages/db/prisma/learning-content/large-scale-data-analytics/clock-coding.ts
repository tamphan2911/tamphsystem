const example = {
  width: 12,
  observations: [
    ["A", 20, 5],
    ["A", 8, 0],
    ["A", 19, null],
    ["B", 18, 9],
  ],
  queries: [
    ["A", 20],
    ["B", 20],
    ["A", 21],
  ],
};

export const clockCoding = {
  key: "code-clock-window-for-queue-checks",
  type: "EXERCISE_CODING" as const,
  title: "Code a fixed-time lookback for queue checks",
  titleVi: "Viết chương trình xem lại số đo trong một khoảng thời gian cố định",
  estimatedMinutes: 28,
  codingLanguage: "python" as const,
  content: `## Task

Read a JSON object with a positive integer width (in minutes), observations in the form [zone, minute, waiting], and queries in the form [zone, minute]. Minutes are nonnegative integers from a single shift. The waiting count is either a nonnegative integer (including zero) or null. Input rows need not be sorted. Two observations at the same minute are separate checks; count them both when they fall within a window.

For each query, use only observations from that zone with minutes from query minute minus width (included) to query minute (excluded). Print \`ZONE,minute:records,measured,sum\` in query input order. Count all included records, count those with non-null waiting, and sum only those counts. Print \`NA\` for the sum when none was measured. With no queries, print \`NO QUERIES\`. Use standard Python in the editor. The exercise uses small inputs; a single scan per query is acceptable. For large data, try sorting once per zone and querying cumulative counts and sums at both boundaries.

With no manual input, the sample prints three lines in order: \`A,20:2,1,0\`, \`B,20:1,1,9\`, \`A,21:2,1,5\`.`,
  contentVi: `## Bài cần làm

Đọc một đối tượng JSON gồm width là số phút nguyên dương, observations là các dòng [khu, phút, số xe chờ] và queries là các dòng [khu, phút cần tra]. Mỗi mốc là phút nguyên không âm tính từ đầu cùng một ca. Số xe chờ là số nguyên không âm (kể cả 0) hoặc null. Dữ liệu đầu vào không nhất thiết đã sắp xếp. Nếu hai dòng cùng phút thì đó là hai lần kiểm tra riêng; tính cả hai nếu thuộc cửa sổ.

Với mỗi yêu cầu, chỉ lấy dữ liệu cùng khu, từ phút cần tra trừ width (có tính mốc đầu) tới trước phút cần tra. In \`KHU,phút:tổng_số_dòng,số_dòng_có_số_đo,tổng_số_xe\` theo đúng thứ tự yêu cầu. Đếm mọi dòng trong cửa sổ, đếm riêng dòng có số đo và chỉ cộng các số đã đo. Nếu không có số đo nào, in \`NA\` ở vị trí tổng. Nếu không có yêu cầu nào, in \`NO QUERIES\`. Dùng Python có sẵn trong trình soạn thảo. Bộ dữ liệu nhỏ nên có thể duyệt một lượt cho mỗi yêu cầu. Với dữ liệu lớn, hãy thử sắp xếp một lần theo từng khu, rồi tra số đếm và tổng lũy kế ở hai mốc.

Nếu không nhập dữ liệu, ví dụ in ba dòng theo thứ tự: \`A,20:2,1,0\`, \`B,20:1,1,9\`, \`A,21:2,1,5\`.`,
  initialCode: `import json
import sys

source = sys.stdin.read().strip()
data = json.loads(source or '${JSON.stringify(example)}')
# For each query, filter by zone and by the two time boundaries.`,
  completionTests: [
    {
      width: 20,
      observations: [
        ["N", 31, 27],
        ["N", 10, 1],
        ["N", 30, 50],
        ["S", 25, 8],
        ["N", 10, 2],
        ["N", 9, 90],
        ["N", 29, null],
      ],
      queries: [
        ["N", 30],
        ["N", 31],
        ["S", 30],
      ],
      expectedOutput: "N,30:3,2,3\nN,31:2,1,50\nS,30:1,1,8",
    },
    {
      width: 6,
      observations: [
        ["Q", 4, null],
        ["Q", 17, 0],
      ],
      queries: [
        ["Q", 6],
        ["Q", 23],
        ["Q", 24],
        ["Z", 6],
      ],
      expectedOutput: "Q,6:1,0,NA\nQ,23:1,1,0\nQ,24:0,0,NA\nZ,6:0,0,NA",
    },
    {
      width: 30,
      observations: [
        ["X", 0, 6],
        ["X", 0, 9],
        ["X", 1, 12],
      ],
      queries: [
        ["X", 0],
        ["X", 2],
        ["X", 1],
      ],
      expectedOutput: "X,0:0,0,NA\nX,2:3,3,27\nX,1:2,2,15",
    },
    {
      width: 1,
      observations: [],
      queries: [
        ["B", 6],
        ["A", 6],
      ],
      expectedOutput: "B,6:0,0,NA\nA,6:0,0,NA",
    },
    {
      width: 16,
      observations: [["B", 7, 4]],
      queries: [],
      expectedOutput: "NO QUERIES",
    },
  ].map(({ expectedOutput, ...input }) => ({
    input: JSON.stringify(input),
    expectedOutput,
  })),
};
