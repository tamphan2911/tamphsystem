const cases = [
  {
    expected: [
      ["a", 0, "h0"],
      ["b", 1, "h1"],
      ["c", 2, "h2"],
    ],
    receipts: [
      ["b", 1, "h1"],
      ["b", 1, "h1"],
      ["a", 0, "h0"],
      ["d", 2, "h2"],
    ],
    output: "a:OK\nb:OK\nc:MISSING\nd:UNEXPECTED\nverified:2/3\ndecision:HOLD",
  },
  {
    expected: [
      ["01", 1, "right"],
      ["1", 2, "same"],
      ["x", 4, "valid"],
    ],
    receipts: [
      ["1", 2, "wrong"],
      ["01", 1, "right"],
      ["01", 1, "wrong"],
      ["x", 3, "wrong"],
    ],
    output:
      "01:CONFLICT\n1:DIGEST_MISMATCH\nx:COUNT_MISMATCH\nverified:0/3\ndecision:HOLD",
  },
  {
    expected: [
      ["01", 1, "right"],
      ["1", 0, "empty"],
    ],
    receipts: [
      ["01", 1, "right"],
      ["1", 0, "empty"],
      ["01", 1, "right"],
    ],
    output: "01:OK\n1:OK\nverified:2/2\ndecision:PUBLISH",
  },
  {
    expected: [["batch", 2, "same"]],
    receipts: [
      ["batch", 2, "same"],
      ["batch", 3, "same"],
      ["last", 0, "empty"],
      ["last", 0, "wrong"],
    ],
    output: "batch:CONFLICT\nlast:UNEXPECTED\nverified:0/1\ndecision:HOLD",
  },
  {
    expected: [["valid", 0, "empty"]],
    receipts: [
      ["valid", 0, "empty"],
      ["extra", 0, "empty"],
    ],
    output: "extra:UNEXPECTED\nvalid:OK\nverified:1/1\ndecision:HOLD",
  },
] as const;

export const deliveryManifestCoding = {
  key: "code-verify-ingested-files-against-manifest",
  type: "EXERCISE_CODING" as const,
  title: "Audit received files against the expected manifest",
  titleVi: "Viết mã đối chiếu tệp nhận được với bảng kê",
  codingLanguage: "python" as const,
  estimatedMinutes: 37,
  content: `## Task

Read JSON with \`expected\` and \`receipts\`. Each entry in either list is [file ID, number of data rows, digest]. File IDs and digests are nonempty strings with no punctuation. Expected file IDs are unique; receipts can contain retries. Keep IDs as text. Row counts are nonnegative integers, and an empty file with a matching digest is valid. The digests are opaque test strings; no hashing is needed.

For every ID found in either list, print \`ID:STATUS\` in alphabetical order. Use the first applicable status:

1. \`UNEXPECTED\`: ID is not in the expected list.
2. \`MISSING\`: expected ID has no receipts.
3. \`CONFLICT\`: received copies for that ID have more than one distinct (row count, digest) pair.
4. \`COUNT_MISMATCH\`: the received count differs from the manifest.
5. \`DIGEST_MISMATCH\`: the received digest differs from the manifest.
6. \`OK\`: the count and digest match. Byte-identical retries are represented by identical pairs and verify only one expected ID.

Then print \`verified:OK_COUNT/EXPECTED_COUNT\` and print \`decision:PUBLISH\` only if every expected ID is OK and no unexpected IDs exist; else print \`decision:HOLD\`. An intentionally empty manifest with no receipts publishes.

With no input, expect \`main:OK\`, \`verified:1/1\`, and \`decision:PUBLISH\` on separate lines. Use standard Python, no downloads.`,
  contentVi: `## Bài cần làm

Đọc JSON có \`expected\` và \`receipts\`. Mỗi dòng là [mã tệp, số dòng dữ liệu, dấu vân tay]. Mã tệp và dấu vân tay là chuỗi không rỗng, không có dấu câu. Mã dự kiến không trùng; danh sách nhận có thể có bản gửi lặp. Giữ mã dạng chuỗi. Số dòng là số nguyên không âm; tệp rỗng có dấu vân tay khớp vẫn hợp lệ. Dấu vân tay chỉ là chuỗi để so, không cần tính hàm băm.

Với mỗi mã có trong một trong hai danh sách, in \`ID:STATUS\` theo thứ tự chuỗi. Lấy trạng thái đầu tiên thỏa điều kiện:

1. \`UNEXPECTED\`: mã ngoài bảng kê.
2. \`MISSING\`: mã có trong bảng kê nhưng chưa nhận bản nào.
3. \`CONFLICT\`: các bản đã nhận của mã đó có hơn một cặp (số dòng, dấu vân tay) khác nhau.
4. \`COUNT_MISMATCH\`: số dòng nhận được khác bảng kê.
5. \`DIGEST_MISMATCH\`: dấu vân tay nhận được khác bảng kê.
6. \`OK\`: số dòng và dấu vân tay đều khớp. Các cặp giống hệt biểu diễn bản gửi lặp và chỉ xác nhận một mã dự kiến.

Sau đó in \`verified:OK_COUNT/EXPECTED_COUNT\`. Chỉ in \`decision:PUBLISH\` nếu mọi mã dự kiến OK và không có mã ngoài danh sách; nếu không, in \`decision:HOLD\`. Bảng kê chủ đích rỗng và không nhận tệp nào thì được công bố.

Khi không nhập tay, kết quả gồm \`main:OK\`, \`verified:1/1\` và \`decision:PUBLISH\` trên ba dòng. Dùng Python có sẵn, không cần tải tệp.`,
  initialCode: `import json
import sys

raw = sys.stdin.read().strip()
data = json.loads(raw) if raw else {
    "expected": [["main", 1, "abc"]],
    "receipts": [["main", 1, "abc"], ["main", 1, "abc"]],
}
# Group receipts by file ID and retain distinct evidence before applying status priority.`,
  completionTests: cases.map(({ output, ...input }) => ({
    input: JSON.stringify(input) + "\n",
    expectedOutput: output,
  })),
};
