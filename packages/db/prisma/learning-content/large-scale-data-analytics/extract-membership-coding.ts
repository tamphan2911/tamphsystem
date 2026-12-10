const sample = {
  before: [
    ["01", "N"],
    ["1", "N"],
    ["07", "S"],
  ],
  after: [
    ["01", "N"],
    ["1", "S"],
    ["08", "N"],
  ],
};

export const extractMembershipCoding = {
  key: "code-audit-extract-membership-by-hub",
  type: "EXERCISE_CODING" as const,
  title: "Reconcile hub totals across two extracts",
  titleVi: "Đối chiếu tổng số đơn từng điểm giữa hai bản xuất",
  estimatedMinutes: 31,
  codingLanguage: "python" as const,
  content: `## Task

Read a JSON object with before and after arrays. Each row is [shipment ID, hub]. Both fields are nonempty strings. An ID must occur at most once in each extract. Keep IDs as strings: "001" and "1" are different shipments. If either extract has a repeated ID, print only \`INVALID EXTRACT\` before reporting any counts.

For each hub appearing in either extract, count its before and after shipments, additions (IDs only in after), removals (IDs only in before), moves in and moves out (shared IDs with different hubs). A move is not an addition or removal. Print \`hub:before,after,added,removed,in,out\` in string hub order. If both extracts are empty, print \`NO SHIPMENTS\`.

With no manual input the sample prints \`N:2,2,1,0,0,1\` and \`S:1,1,0,1,1,0\` on separate lines. Equal hub totals can hide changes to which IDs are counted.`,
  contentVi: `## Bài cần làm

Đọc một đối tượng JSON có hai danh sách before (bản đầu) và after (bản sửa). Mỗi dòng là [mã đơn, điểm]. Cả hai trường là chuỗi không rỗng. Mỗi mã được xuất hiện tối đa một lần trong từng bản. Giữ mã dạng chuỗi: "001" và "1" là hai đơn khác nhau. Nếu một bản có mã lặp, chỉ in \`INVALID EXTRACT\`, chưa báo số đếm nào.

Với mỗi điểm xuất hiện trong ít nhất một bản, đếm số đơn bản đầu và bản sửa, số thêm (mã chỉ có ở bản sửa), số bỏ (mã chỉ có ở bản đầu), số chuyển vào và số chuyển ra (mã chung nhưng đổi điểm). Chuyển điểm không tính là thêm hay bỏ đơn. In \`điểm:bản_đầu,bản_sửa,thêm,bỏ,vào,ra\` theo mã điểm dạng chuỗi. Nếu cả hai danh sách rỗng, in \`NO SHIPMENTS\`.

Không nhập dữ liệu thì ví dụ in \`N:2,2,1,0,0,1\` và \`S:1,1,0,1,1,0\`, mỗi kết quả một dòng. Tổng bằng nhau vẫn có thể che việc đổi thành phần đơn.`,
  initialCode: `import json
import sys

source = sys.stdin.read().strip()
data = json.loads(source or '${JSON.stringify(sample)}')
# Validate each extract before comparing membership by shipment ID.`,
  completionTests: [
    {
      before: [
        ["001", "Q"],
        ["1", "Q"],
        ["06", "Z"],
        ["09", "Y"],
      ],
      after: [
        ["001", "Q"],
        ["1", "Z"],
        ["08", "Q"],
        ["10", "P"],
      ],
      expectedOutput:
        "P:0,1,1,0,0,0\nQ:2,2,1,0,0,1\nY:1,0,0,1,0,0\nZ:1,1,0,1,1,0",
    },
    {
      before: [
        ["01", "Z"],
        ["02", "A"],
      ],
      after: [
        ["02", "Z"],
        ["01", "A"],
      ],
      expectedOutput: "A:1,1,0,0,1,1\nZ:1,1,0,0,1,1",
    },
    {
      before: [["1", "A"]],
      after: [
        ["1", "A"],
        ["1", "A"],
      ],
      expectedOutput: "INVALID EXTRACT",
    },
    {
      before: [],
      after: [
        ["9", "P"],
        ["11", "S"],
      ],
      expectedOutput: "P:0,1,1,0,0,0\nS:0,1,1,0,0,0",
    },
    { before: [], after: [], expectedOutput: "NO SHIPMENTS" },
  ].map(({ expectedOutput, ...input }) => ({
    input: JSON.stringify(input),
    expectedOutput,
  })),
};
