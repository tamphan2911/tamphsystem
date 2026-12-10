const sample = {
  detail: [
    ["N", "express", 3, 2, 1],
    ["N", "standard", 4, 0, 0],
  ],
  claimed: [
    ["N", 3, 2, 1],
    ["ALL", 7, 2, 1],
  ],
};

export const reportRollupCoding = {
  key: "code-recompute-and-audit-published-count-rollups",
  type: "EXERCISE_CODING" as const,
  title: "Recompute hub and fleet counts and audit the published report",
  titleVi: "Tính lại số đếm theo điểm và toàn bộ rồi đối chiếu báo cáo",
  estimatedMinutes: 34,
  codingLanguage: "python" as const,
  content: `## Task

Read JSON with \`detail\` rows [hub, service, total, measured, on time] and \`claimed\` rows [hub, total, measured, on time]. Each detail key is unique and no detail hub is named ALL. Each claimed label is unique; ALL may be used for the fleet. Counts are valid whole numbers.

Recompute the counts for each detail hub and for ALL. Include ALL even if there are no details (its counts are then 0,0,0). Compare the recomputed and claimed counts over the union of labels. Print only differences in string order as \`hub:expected=total,measured,on_time;claimed=total,measured,on_time\`, using \`ABSENT\` in place of missing counts. Do not compare rates or silently replace missing rows with zeros. With no differences print \`MATCH\`. The sample prints \`N:expected=7,2,1;claimed=3,2,1\`.`,
  contentVi: `## Bài cần làm

Đọc JSON với các dòng \`detail\` [điểm, dịch vụ, tổng đơn, số có số đo, số đúng hẹn] và \`claimed\` [điểm, tổng đơn, số có số đo, số đúng hẹn]. Mỗi khóa chi tiết không trùng và không có điểm tên ALL. Mỗi nhãn trong claimed không trùng; ALL là dòng toàn bộ. Các số đếm là số nguyên hợp lệ.

Tính lại số đếm cho từng điểm trong chi tiết và dòng ALL. Luôn có ALL, kể cả khi không có chi tiết (lúc đó số đếm là 0,0,0). Đối chiếu trên hợp các nhãn giữa bản tính lại và bản công bố. Chỉ in các dòng lệch, theo thứ tự chuỗi, có dạng \`điểm:expected=tổng,có_số_đo,đúng_hẹn;claimed=tổng,có_số_đo,đúng_hẹn\`; dùng \`ABSENT\` thay cho nhóm không có dòng. Không so tỷ lệ hay tự điền 0 cho dòng thiếu. Nếu không có chênh lệch, in \`MATCH\`. Dữ liệu mẫu in \`N:expected=7,2,1;claimed=3,2,1\`.`,
  initialCode: `import json
import sys

raw = sys.stdin.read().strip()
data = json.loads(raw or '${JSON.stringify(sample)}')
# Sum the three counts separately before comparing keys.`,
  completionTests: [
    {
      ...sample,
      expectedOutput: "N:expected=7,2,1;claimed=3,2,1",
    },
    {
      detail: [
        ["C", "day", 5, 4, 3],
        ["B", "night", 6, 0, 0],
      ],
      claimed: [
        ["C", 5, 4, 3],
        ["A", 0, 0, 0],
        ["ALL", 11, 4, 3],
      ],
      expectedOutput:
        "A:expected=ABSENT;claimed=0,0,0\nB:expected=6,0,0;claimed=ABSENT",
    },
    {
      detail: [],
      claimed: [["ALL", 0, 0, 0]],
      expectedOutput: "MATCH",
    },
    {
      detail: [
        ["N", "day", 7, 2, 1],
        ["S", "day", 8, 4, 1],
      ],
      claimed: [
        ["S", 8, 4, 1],
        ["N", 7, 2, 1],
      ],
      expectedOutput: "ALL:expected=15,6,2;claimed=ABSENT",
    },
    {
      detail: [
        ["X", "a", 7, 6, 4],
        ["X", "b", 5, 3, 1],
        ["Y", "a", 3, 2, 2],
      ],
      claimed: [
        ["X", 12, 9, 6],
        ["Y", 3, 2, 1],
        ["ALL", 15, 11, 7],
      ],
      expectedOutput:
        "X:expected=12,9,5;claimed=12,9,6\nY:expected=3,2,2;claimed=3,2,1",
    },
  ].map(({ expectedOutput, ...input }) => ({
    input: JSON.stringify(input),
    expectedOutput,
  })),
};
