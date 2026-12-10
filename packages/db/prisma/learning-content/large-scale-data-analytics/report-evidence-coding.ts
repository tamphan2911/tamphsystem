const sample = {
  reference: [
    ["01", "ON"],
    ["1", "UNKNOWN"],
    ["X", "LATE"],
  ],
  report: [
    ["01", "LATE"],
    ["1", "UNKNOWN"],
    ["Q", "ON"],
  ],
};

export const reportEvidenceCoding = {
  key: "code-independent-report-evidence-differences",
  type: "EXERCISE_CODING" as const,
  title: "Reconcile the report against an independent answer set",
  titleVi: "Đối chiếu báo cáo với tập kết quả lập độc lập",
  estimatedMinutes: 32,
  codingLanguage: "python" as const,
  content: `## Task

Read a JSON object with lists \`reference\` and \`report\`. Each row is [shipment ID, state]. Keep each ID as given, including leading zeros. States are ON, LATE and UNKNOWN. The two lists are meant to cover the same validation scope, but either may contain extra or missing IDs.

Scan for duplicates in both lists before comparing. If either list has a duplicate ID, print only \`INVALID:reference\` or \`INVALID:report\`; report the reference first if both are invalid. Otherwise, for each ID whose state or presence differs, print \`id:expected->actual\`. Use ABSENT for an ID that is not in a list. Sort by the original ID strings, not numeric value. If nothing differs, including when both lists are empty, print \`MATCH\`. The sample gives:

\`\`\`text
01:ON->LATE
Q:ABSENT->ON
X:LATE->ABSENT
\`\`\``,
  contentVi: `## Bài cần làm

Đọc JSON có hai danh sách \`reference\` và \`report\`. Mỗi dòng gồm [mã vận đơn, trạng thái]. Giữ nguyên mã, kể cả các số 0 ở đầu. Trạng thái là ON (đúng hẹn), LATE (trễ) hoặc UNKNOWN (chưa rõ). Hai danh sách lẽ ra cùng phạm vi kiểm tra, nhưng có thể thừa hoặc thiếu mã.

Kiểm tra mã trùng trong cả hai danh sách trước khi đối chiếu. Nếu có mã trùng, chỉ in \`INVALID:reference\` hoặc \`INVALID:report\`; nếu cả hai sai thì báo reference trước. Nếu không trùng, với mỗi mã khác trạng thái hoặc chỉ có ở một bên, in \`mã:dự_kiến->thực_tế\`. Dùng ABSENT khi mã không có trong danh sách. Sắp theo chuỗi mã ban đầu, không theo giá trị số. Nếu không có gì khác, kể cả khi cả hai danh sách rỗng, in \`MATCH\`. Kết quả mẫu:

\`\`\`text
01:ON->LATE
Q:ABSENT->ON
X:LATE->ABSENT
\`\`\``,
  initialCode: `import json
import sys

raw = sys.stdin.read().strip()
data = json.loads(raw or '${JSON.stringify(sample)}')
# Validate each list before building any output.`,
  completionTests: [
    {
      ...sample,
      expectedOutput: "01:ON->LATE\nQ:ABSENT->ON\nX:LATE->ABSENT",
    },
    {
      reference: [
        ["010", "UNKNOWN"],
        ["1", "ON"],
        ["001", "LATE"],
        ["099", "UNKNOWN"],
      ],
      report: [
        ["01", "LATE"],
        ["010", "ON"],
        ["001", "LATE"],
      ],
      expectedOutput:
        "01:ABSENT->LATE\n010:UNKNOWN->ON\n099:UNKNOWN->ABSENT\n1:ON->ABSENT",
    },
    {
      reference: [
        ["B", "ON"],
        ["A", "UNKNOWN"],
      ],
      report: [
        ["A", "UNKNOWN"],
        ["B", "ON"],
      ],
      expectedOutput: "MATCH",
    },
    {
      reference: [
        ["K", "ON"],
        ["K", "ON"],
      ],
      report: [
        ["K", "LATE"],
        ["K", "LATE"],
      ],
      expectedOutput: "INVALID:reference",
    },
    {
      reference: [],
      report: [
        ["U", "UNKNOWN"],
        ["U", "ON"],
      ],
      expectedOutput: "INVALID:report",
    },
  ].map(({ expectedOutput, ...input }) => ({
    input: JSON.stringify(input),
    expectedOutput,
  })),
};
