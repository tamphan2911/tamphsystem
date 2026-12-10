const cases = [
  {
    groups: [
      ["north", 100, 95, 100, 500],
      ["south", 96, 101, 100, 500],
      ["edge", 500, 525, 200, 500],
      ["east", 0, 0, 1, 500],
    ],
    output: "east:UNKNOWN\nedge:PASS\nnorth:DECISION\nsouth:BOTH",
  },
  {
    groups: [
      ["small", 20, 19, 20, 499],
      ["up", 80, 85, 90, 625],
      ["down", 80, 75, 90, 624],
      ["equal", 300, 300, 300, 0],
    ],
    output: "down:ERROR\nequal:PASS\nsmall:BOTH\nup:PASS",
  },
  {
    groups: [
      ["above", 10000, 10001, 10001, 1],
      ["below", 10000, 9999, 9999, 0],
      ["empty", 0, 4, 2, 0],
    ],
    output: "above:DECISION\nbelow:ERROR\nempty:UNKNOWN",
  },
  {
    groups: [
      ["a", 1000000000, 999999999, 0, 0],
      ["b", 3, 2, 5, 3333],
      ["c", 3, 2, 5, 3334],
    ],
    output: "a:ERROR\nb:ERROR\nc:PASS",
  },
  { groups: [], output: "NO GROUPS" },
] as const;

export const approxAuditCoding = {
  key: "code-audit-error-and-threshold-verdict",
  type: "EXERCISE_CODING" as const,
  title: "Check numerical error and threshold decisions separately",
  titleVi: "Viết mã kiểm tra riêng sai số và kết luận tại ngưỡng",
  codingLanguage: "python" as const,
  estimatedMinutes: 32,
  content: `## Task

Read JSON with a \`groups\` list. Each row is [unique name, exact known-customer count, approximate count, review threshold, maximum tolerated absolute relative error in basis points]. All numbers are nonnegative integers. One basis point is 0.01 percentage point, so 500 basis points means 5%. Names are nonempty and contain no colons.

For a positive exact count, separately test the following:

- Error exceeds tolerance if \`10000 × |estimate - exact| > tolerance_bps × exact\`. Equality is within tolerance. Use the integer comparison, not a rounded percentage.
- The decision changes if one count reaches or exceeds the review threshold and the other does not.

Print \`name:result\` by name. Use \`PASS\` when both checks pass, \`ERROR\` for excessive error alone, \`DECISION\` for a changed decision alone, and \`BOTH\` if both checks fail. A zero exact count is an unverified group for this exercise: print \`UNKNOWN\` even if the estimator returns a positive number. An empty list prints \`NO GROUPS\`.

With no manual input, expect \`city:DECISION\`, \`port:PASS\`, and \`unmeasured:UNKNOWN\` on separate lines. Use standard Python; there is no dataset to download.`,
  contentVi: `## Bài cần làm

Đọc JSON có danh sách \`groups\`. Mỗi dòng gồm [tên duy nhất, số khách đã biết tính chính xác, số khách ước lượng, ngưỡng cần xem lại, sai số tương đối tuyệt đối tối đa tính theo điểm cơ bản]. Mọi số đều là số nguyên không âm. Một điểm cơ bản bằng 0,01 điểm phần trăm; 500 điểm cơ bản tương ứng 5%. Tên không rỗng và không chứa dấu hai chấm.

Nếu số đếm chính xác dương, kiểm tra riêng hai điều:

- Sai số vượt mức nếu \`10000 × |ước lượng - chính xác| > số điểm cơ bản cho phép × số chính xác\`. Bằng mức vẫn được chấp nhận. So số nguyên, không làm tròn tỷ lệ trước khi so.
- Kết luận thay đổi nếu một số đếm bằng hoặc vượt ngưỡng xem lại, còn số kia dưới ngưỡng.

In \`name:result\` theo thứ tự tên. Ghi \`PASS\` nếu cả hai kiểm tra đạt, \`ERROR\` nếu chỉ sai số vượt mức, \`DECISION\` nếu chỉ kết luận đổi, và \`BOTH\` nếu không đạt cả hai. Trong bài này, số chính xác bằng 0 nghĩa là nhóm chưa đủ căn cứ: in \`UNKNOWN\` dù phép ước lượng trả số dương. Danh sách rỗng thì in \`NO GROUPS\`.

Khi không nhập tay, kết quả gồm \`city:DECISION\`, \`port:PASS\` và \`unmeasured:UNKNOWN\` trên ba dòng. Dùng Python có sẵn trong trình soạn thảo, không cần tải tệp.`,
  initialCode: `import json
import sys

raw = sys.stdin.read().strip()
data = json.loads(raw) if raw else {
    "groups": [
        ["unmeasured", 0, 0, 50, 500],
        ["city", 100, 95, 100, 500],
        ["port", 120, 126, 100, 500],
    ],
}
# Compare numerical error and the business decision independently.`,
  completionTests: cases.map(({ output, ...input }) => ({
    input: JSON.stringify(input) + "\n",
    expectedOutput: output,
  })),
};
