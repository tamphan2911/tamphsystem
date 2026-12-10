const sample = {
  head: [7, "close", 15],
  requests: [
    [7, "amended", 17],
    [7, "late-job", 16],
    [8, "late-job", 16],
    [7, "amended", 17],
  ],
};

export const reportHeadCoding = {
  key: "code-report-head-with-generation-and-source-revision",
  type: "EXERCISE_CODING" as const,
  title: "Process competing report publication requests",
  titleVi: "Xử lý các yêu cầu công bố báo cáo cạnh tranh",
  estimatedMinutes: 31,
  codingLanguage: "python" as const,
  content: `## Task

Read JSON with a head [generation, version, source revision] and a list of requests [expected generation, version, source revision]. Generations and source revisions are nonnegative integers. Labels are simple strings. Assume each request points to a complete immutable build, uniquely identified by the pair (version, source revision). Your program simulates the queue in input order; it does not need a database or concurrent processes.

Process each request using the current head. In this order, decide:

1. If its version and revision are both current, return \`already-current\`.
2. Otherwise, if its expected generation differs from the current generation, return \`stale-head\`.
3. Otherwise, if its source revision is not strictly newer, return \`old-evidence\`.
4. Otherwise, set the new version and revision, increment the generation by one, and return \`published\`.

Only a publication changes the head. After each request print \`result:gGEN:VERSION:rREV\` using the head after that request. For no requests print \`no-requests:gGEN:VERSION:rREV\` once. With the sample the first two lines are \`published:g8:amended:r17\` and \`stale-head:g8:amended:r17\`.`,
  contentVi: `## Bài cần làm

Đọc JSON có head [số thế hệ, mã phiên bản, số bản sửa của nguồn] và danh sách requests [thế hệ dự kiến, mã phiên bản, số bản sửa của nguồn]. Thế hệ và số bản sửa là số nguyên không âm; mã phiên bản là chuỗi đơn giản. Giả sử mỗi yêu cầu trỏ tới một bản dựng hoàn chỉnh, không bị sửa, xác định bằng cặp (mã phiên bản, số bản sửa). Chương trình mô phỏng hàng đợi theo thứ tự đầu vào, không cần cơ sở dữ liệu hay tiến trình đồng thời.

Xét từng yêu cầu trên con trỏ hiện hành, theo thứ tự:

1. Nếu cả mã phiên bản lẫn số bản sửa đều trùng bản hiện hành, trả \`already-current\`.
2. Nếu không, khi thế hệ dự kiến khác thế hệ hiện hành, trả \`stale-head\`.
3. Nếu không, khi số bản sửa không lớn hơn bản hiện hành, trả \`old-evidence\`.
4. Các trường hợp còn lại: cập nhật mã phiên bản và số bản sửa, tăng thế hệ thêm một rồi trả \`published\`.

Chỉ bước công bố mới đổi con trỏ. Sau mỗi yêu cầu, in \`kết_quả:gGEN:VERSION:rREV\` với giá trị con trỏ sau khi xét. Nếu không có yêu cầu, in một dòng \`no-requests:gGEN:VERSION:rREV\`. Hai dòng đầu của dữ liệu mẫu là \`published:g8:amended:r17\` và \`stale-head:g8:amended:r17\`.`,
  initialCode: `import json
import sys

raw = sys.stdin.read().strip()
data = json.loads(raw or '${JSON.stringify(sample)}')
# Compare each request with the head left by the previous request.`,
  completionTests: [
    {
      ...sample,
      expectedOutput:
        "published:g8:amended:r17\nstale-head:g8:amended:r17\nold-evidence:g8:amended:r17\nalready-current:g8:amended:r17",
    },
    {
      head: [0, "baseline", 0],
      requests: [
        [0, "other", 0],
        [0, "baseline", 3],
        [1, "z", 9],
        [2, "baseline", 3],
      ],
      expectedOutput:
        "old-evidence:g0:baseline:r0\npublished:g1:baseline:r3\npublished:g2:z:r9\nold-evidence:g2:z:r9",
    },
    {
      head: [12, "e", 3],
      requests: [
        [11, "x", 20],
        [12, "x", 20],
        [12, "x", 20],
        [12, "e", 3],
      ],
      expectedOutput:
        "stale-head:g12:e:r3\npublished:g13:x:r20\nalready-current:g13:x:r20\nstale-head:g13:x:r20",
    },
    {
      head: [4, "quiet", 1],
      requests: [],
      expectedOutput: "no-requests:g4:quiet:r1",
    },
    {
      head: [3, "zz", 8],
      requests: [
        [4, "zz", 8],
        [3, "aa", 9],
        [3, "bb", 10],
        [4, "bb", 10],
      ],
      expectedOutput:
        "already-current:g3:zz:r8\npublished:g4:aa:r9\nstale-head:g4:aa:r9\npublished:g5:bb:r10",
    },
  ].map(({ expectedOutput, ...input }) => ({
    input: JSON.stringify(input),
    expectedOutput,
  })),
};
