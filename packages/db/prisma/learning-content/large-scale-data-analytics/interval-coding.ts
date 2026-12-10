const sample = [
  ["N", 0, 6],
  ["N", 2, 4],
  ["N", 6, 10],
  ["S", 5, 7],
];

export const intervalCoding = {
  key: "code-merged-shift-interruptions",
  type: "EXERCISE_CODING" as const,
  title: "Compute distinct interruption minutes by hub",
  titleVi: "Tính số phút gián đoạn không trùng theo điểm",
  estimatedMinutes: 32,
  codingLanguage: "python" as const,
  content: `## Task

Read a JSON list of [hub, start, end] records from one shift. Hub is a nonempty string. Start and end are nonnegative integers with start < end. The source can be unordered and can repeat an identical report. Each interval covers start but not end.

For each hub, merge overlapping and touching intervals. Print \`hub:start-end\` for each merged interval, then \`hub:total=minutes\`. End is still excluded. Sort hubs by string ID and intervals by start. Total is the sum of the merged lengths, not the number of source rows. If there are no records print \`NO INTERRUPTIONS\`.

Use standard Python. Some ranges are very long; sort and merge the intervals instead of building a set of individual minutes. With no manual input, the sample prints \`N:0-10\`, \`N:total=10\`, \`S:5-7\`, and \`S:total=2\`, one line each.`,
  contentVi: `## Bài cần làm

Đọc danh sách JSON gồm các dòng [mã điểm, phút bắt đầu, phút kết thúc] của cùng một ca. Mã điểm là chuỗi không rỗng. Hai mốc là số nguyên không âm, mốc đầu nhỏ hơn mốc cuối. Dữ liệu có thể chưa sắp xếp và có thể lặp đúng một dòng báo cáo. Mỗi khoảng tính phút đầu, không tính phút kết thúc.

Trong từng điểm, gộp các khoảng chồng lên nhau hoặc liền nhau. In \`điểm:đầu-cuối\` cho từng khoảng sau khi gộp, rồi in \`điểm:total=số_phút\`. Phút cuối vẫn không tính. Sắp các điểm theo mã dạng chuỗi, các khoảng theo mốc đầu. Tổng là tổng thời lượng các khoảng đã gộp, không phải số dòng đầu vào. Nếu không có dòng nào, in \`NO INTERRUPTIONS\`.

Dùng Python có sẵn. Có những khoảng rất dài; hãy sắp rồi gộp các khoảng thay vì tạo tập chứa từng phút. Nếu không nhập dữ liệu, ví dụ in lần lượt \`N:0-10\`, \`N:total=10\`, \`S:5-7\`, \`S:total=2\`, mỗi kết quả một dòng.`,
  initialCode: `import json
import sys

source = sys.stdin.read().strip()
reports = json.loads(source or '${JSON.stringify(sample)}')
# Group by hub. Extend a merged interval only when its current end can reach the next start.`,
  completionTests: [
    {
      rows: [
        ["S", 2, 5],
        ["N", 8, 11],
        ["N", 3, 5],
        ["N", 0, 10],
        ["N", 0, 10],
        ["S", 5, 8],
        ["N", 12, 13],
      ],
      expectedOutput: "N:0-11\nN:12-13\nN:total=12\nS:2-8\nS:total=6",
    },
    {
      rows: [
        ["A", 1, 4000000000000],
        ["A", 8, 9],
        ["A", 3999999999999, 4000000000001],
      ],
      expectedOutput: "A:1-4000000000001\nA:total=4000000000000",
    },
    {
      rows: [
        ["1", 2, 5],
        ["001", 2, 5],
        ["01", 0, 1],
        ["001", 5, 8],
      ],
      expectedOutput:
        "001:2-8\n001:total=6\n01:0-1\n01:total=1\n1:2-5\n1:total=3",
    },
    {
      rows: [
        ["Q", 0, 1],
        ["Q", 2, 3],
        ["Q", 2, 3],
        ["Q", 10, 11],
      ],
      expectedOutput: "Q:0-1\nQ:2-3\nQ:10-11\nQ:total=3",
    },
    { rows: [], expectedOutput: "NO INTERRUPTIONS" },
  ].map(({ rows, expectedOutput }) => ({
    input: JSON.stringify(rows),
    expectedOutput,
  })),
};
