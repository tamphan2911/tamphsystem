const cases = [
  {
    dispatch: [
      ["001", "N", 6],
      ["1", "N", 3],
      ["x", "S", 6],
    ],
    batches: [
      [
        ["001", 0, 8],
        ["1", 0, 3],
      ],
      [
        ["x", 0, 0],
        ["001", 1, 4],
      ],
      [
        ["1", 1, null],
        ["001", 1, 9],
      ],
    ],
    cutoffs: [0, 1, 2, 3],
    output:
      "batches:OK,OK,REJECT\n0,N:2,0,0\n0,S:1,0,0\n1,N:2,2,1\n1,S:1,0,0\n2,N:2,2,2\n2,S:1,1,1\n3,N:2,2,2\n3,S:1,1,1",
  },
  {
    dispatch: [
      ["0", "A", 0],
      ["01", "B", 4],
    ],
    batches: [
      [["0", 0, 0]],
      [
        ["0", 1, null],
        ["0", 2, 0],
      ],
      [["01", 0, 4]],
    ],
    cutoffs: [3, 2, 2, 0],
    output:
      "batches:OK,REJECT,OK\n3,A:1,1,1\n3,B:1,1,1\n2,A:1,1,1\n2,B:1,0,0\n2,A:1,1,1\n2,B:1,0,0\n0,A:1,0,0\n0,B:1,0,0",
  },
  {
    dispatch: [
      ["01", "N", 3],
      ["02", "S", 2],
    ],
    batches: [
      [
        ["01", 0, 1],
        ["outside", 0, 8],
      ],
      [
        ["01", 0, 3],
        ["02", 0, null],
      ],
      [["01", 1, null]],
      [["02", 1, 2]],
    ],
    cutoffs: [1, 2, 3, 4],
    output:
      "batches:REJECT,OK,OK,OK\n1,N:1,0,0\n1,S:1,0,0\n2,N:1,1,1\n2,S:1,0,0\n3,N:1,0,0\n3,S:1,0,0\n4,N:1,0,0\n4,S:1,1,1",
  },
  {
    dispatch: [["8", "X", 2]],
    batches: [[], [["8", 0, 7]], [["8", 2, 0]], [["8", 1, 0]]],
    cutoffs: [1, 2, 3, 4],
    output:
      "batches:OK,OK,REJECT,OK\n1,X:1,0,0\n2,X:1,1,0\n3,X:1,1,0\n4,X:1,1,1",
  },
  {
    dispatch: [],
    batches: [[["missing", 0, 1]], []],
    cutoffs: [0, 1, 2],
    output: "batches:REJECT,OK",
  },
] as const;

export const correctionLedgerCoding = {
  key: "code-replay-validated-revision-history",
  type: "EXERCISE_CODING" as const,
  title: "Write a correction ledger that preserves historical totals",
  titleVi: "Viết sổ bản sửa giữ nguyên số liệu ở mốc cũ",
  codingLanguage: "python" as const,
  estimatedMinutes: 39,
  content: `## Task

Read JSON with \`dispatch\`, \`batches\`, and \`cutoffs\`. A dispatch row is [unique shipment ID string, hub, promised minutes]. A batch contains [shipment ID, expected previous revision, elapsed minutes or null] rows. All supplied numbers are nonnegative integers. An ID starts at revision 0 with no measurement. Preserve leading zeros in IDs. A null correction removes the measurement but still advances the revision. A zero is measured.

Examine batches in input order, starting at batch number 1. Reject a whole batch if any ID is outside the manifest, repeats in that batch, or names a revision other than that ID's current one. Otherwise apply all corrections together and increase each affected ID's revision by one. An empty batch is valid. No revision or measurement can change when a batch is rejected. Print \`batches:OK,REJECT,...\` in input order (print just \`batches:\` if there are no batches).

For each cutoff in the supplied order, report the state after processing up to that batch number, **including rejected positions** in the numbering; cutoff 0 is before any batch. Each cutoff is between 0 and the number of batches. Print \`cutoff,HUB:dispatches,measured,on_time\` for each hub in alphabetical order. A measured duration no greater than that row's promise is on time. No hub lines are needed when the manifest is empty.

Without manual input the starter should print \`batches:OK,OK,REJECT\`, followed by \`1,N:1,1,0\`, \`2,N:1,1,1\` and \`3,N:1,1,1\`. Use standard Python; no SQLite package or files are needed.`,
  contentVi: `## Bài cần làm

Đọc JSON có \`dispatch\`, \`batches\` và \`cutoffs\`. Dòng điều phối có dạng [mã vận đơn dạng chuỗi không trùng, điểm, số phút cam kết]. Mỗi lô có các dòng [mã vận đơn, phiên bản trước dự kiến, số phút thực tế hoặc null]. Mọi số cho sẵn đều là số nguyên không âm. Ban đầu mỗi mã ở phiên bản 0, chưa có số đo. Giữ các số 0 đầu mã. Bản sửa null thu hồi số đo nhưng vẫn tăng phiên bản; số phút 0 là số đo thật.

Xét lô từ đầu vào, đánh số từ 1. Loại cả lô nếu có mã ngoài danh sách, mã lặp trong lô hoặc phiên bản dự kiến không khớp bản hiện hành của mã. Nếu không, áp dụng mọi bản sửa cùng lúc và tăng phiên bản từng mã bị tác động thêm một. Lô rỗng hợp lệ. Lô bị loại không làm đổi số đo hay phiên bản nào. In \`batches:OK,REJECT,...\` theo thứ tự các lô (không có lô thì chỉ in \`batches:\`).

Với mỗi mốc theo thứ tự được cho, báo trạng thái sau khi xét tới số lô đó, **vẫn tính vị trí lô bị loại** khi đánh số. Mốc 0 là trước mọi lô; mỗi mốc từ 0 đến số lô. In \`cutoff,HUB:dispatches,measured,on_time\` cho từng điểm theo thứ tự tên. Đơn có số đo không lớn hơn cam kết của chính đơn đó là đúng hẹn. Danh sách vận đơn rỗng thì không in dòng theo điểm.

Khi không nhập tay, kết quả gồm \`batches:OK,OK,REJECT\`, rồi \`1,N:1,1,0\`, \`2,N:1,1,1\` và \`3,N:1,1,1\`. Dùng Python có sẵn trong trình soạn thảo; không cần gói SQLite hay tệp tải.`,
  initialCode: `import json
import sys

raw = sys.stdin.read().strip()
data = json.loads(raw) if raw else {
    "dispatch": [["01", "N", 6]],
    "batches": [[["01", 0, 9]], [["01", 1, 4]], [["01", 1, 2]]],
    "cutoffs": [1, 2, 3],
}
# Validate whole batches before applying them. Preserve snapshots or revision history.`,
  completionTests: cases.map(({ output, ...input }) => ({
    input: JSON.stringify(input) + "\n",
    expectedOutput: output,
  })),
};
