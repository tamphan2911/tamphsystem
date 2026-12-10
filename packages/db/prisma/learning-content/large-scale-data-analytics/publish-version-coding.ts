const cases = [
  {
    required: ["counts", "notes"],
    commits: ["v1", "v2", "v3"],
    manifests: {
      v1: { counts: "a", notes: "b" },
      v2: { counts: "c", notes: "d" },
      v3: { counts: "x", notes: "y" },
    },
    observed: [
      ["v2", "counts", "c"],
      ["v1", "notes", "b"],
      ["v3", "notes", "wrong"],
      ["v1", "counts", "a"],
      ["v3", "counts", "x"],
      ["v2", "notes2", "d"],
    ],
    output: "VISIBLE:v1\nSKIPPED:v3,v2",
  },
  {
    required: ["counts", "notes"],
    commits: ["v9", "v10", "v2", "v1"],
    manifests: {
      v9: { counts: "x", notes: "y" },
      v10: { counts: "x", notes: "y", extra: "z" },
      v2: { counts: "a", notes: "b" },
      v1: { counts: "a", notes: "b" },
    },
    observed: [
      ["v10", "counts", "x"],
      ["v10", "notes", "y"],
      ["v10", "extra", "z"],
      ["v2", "counts", "a"],
      ["v2", "notes", "b"],
      ["v2", "notes", "b"],
      ["v9", "counts", "x"],
      ["v9", "notes", "y"],
    ],
    output: "VISIBLE:v9\nSKIPPED:v1,v2,v10",
  },
  {
    required: ["summary"],
    commits: ["r0", "r1"],
    manifests: { r1: { summary: "id" }, r2: { summary: "id" } },
    observed: [
      ["r1", "summary", "id"],
      ["r1", "unexpected", "x"],
      ["r2", "summary", "id"],
    ],
    output: "VISIBLE:NONE\nSKIPPED:r1,r0",
  },
  {
    required: ["data", "meta", "stats"],
    commits: ["t2", "t1"],
    manifests: {
      t1: { data: "d", meta: "m", stats: "s" },
      t2: { data: "d0", meta: "m0", stats: "s0" },
    },
    observed: [
      ["t1", "data", "d"],
      ["t1", "meta", "m"],
      ["t1", "stats", "s"],
      ["t2", "data", "d0"],
      ["t2", "meta", "m0"],
      ["t2", "stats", "s0"],
    ],
    output: "VISIBLE:t1\nSKIPPED:NONE",
  },
  {
    required: ["counts"],
    commits: [],
    manifests: { staged: { counts: "abc" } },
    observed: [["staged", "counts", "abc"]],
    output: "VISIBLE:NONE\nSKIPPED:NONE",
  },
] as const;

export const publishVersionCoding = {
  key: "code-select-verified-report-version",
  type: "EXERCISE_CODING" as const,
  title: "Select the newest verified committed report",
  titleVi: "Viết mã chọn báo cáo đã công bố và đối chiếu được",
  codingLanguage: "python" as const,
  estimatedMinutes: 36,
  content: `## Task

Read a JSON object describing stored report versions. \`required\` lists the distinct names of all required files. \`commits\` lists unique version IDs from oldest to newest; it is the order of publication, not lexical or numeric order. \`manifests\` maps version IDs to expected checksums by filename. \`observed\` lists [version ID, filename, checksum] in any order. Checksums in this problem are opaque strings. A staged, uncommitted version can appear in the last two fields, but is not eligible. Version IDs do not contain commas or equal "NONE".

Starting from the newest committed version, check each candidate until one passes. To pass, it needs a manifest with exactly the required filenames and exactly one observation for each of those files, with the expected checksum, for that same version. A duplicate observation is invalid even if both checksums agree; an extra observed file is also invalid. Never combine observations from different versions.

Print \`VISIBLE:VERSION\` or \`VISIBLE:NONE\` if no version passes. Then print \`SKIPPED:IDS\` listing only the committed versions you rejected before choosing, newest first and comma-separated. If you rejected none, print \`SKIPPED:NONE\`. Use standard Python; no downloads are needed.

With no input, expect \`VISIBLE:v1\` and \`SKIPPED:v2\` on separate lines.`,
  contentVi: `## Bài cần làm

Đọc đối tượng JSON mô tả các phiên bản báo cáo đã lưu. \`required\` liệt kê các tên tệp bắt buộc, không trùng. \`commits\` liệt kê mã phiên bản duy nhất từ cũ đến mới; dùng thứ tự công bố này chứ không sắp theo tên hay con số trong mã. \`manifests\` ánh xạ mã phiên bản đến giá trị kiểm tra dự kiến của từng tệp. \`observed\` gồm [mã phiên bản, tên tệp, giá trị kiểm tra] theo thứ tự bất kỳ. Coi giá trị kiểm tra là chuỗi dùng để so bằng nhau. Bản đã ghi nhưng chưa công bố có thể xuất hiện trong hai trường cuối, nhưng không được chọn. Mã phiên bản không có dấu phẩy và không phải "NONE".

Xét từ bản đã công bố mới nhất, dừng ở bản đầu tiên đạt. Một bản đạt khi có danh mục gồm đúng tập tên tệp bắt buộc; từng tệp phải có đúng một dòng kiểm tra thuộc cùng phiên bản và giá trị phải khớp. Hai dòng trùng cho cùng tệp vẫn không hợp lệ dù giá trị giống nhau; có thêm tệp ngoài danh mục cũng không hợp lệ. Không trộn tệp của các phiên bản.

In \`VISIBLE:VERSION\` hoặc \`VISIBLE:NONE\` nếu không bản nào đạt. Sau đó in \`SKIPPED:IDS\`, chỉ liệt kê các bản đã công bố nhưng bị loại trước khi chọn, từ mới đến cũ và cách nhau bằng dấu phẩy. Nếu không loại bản nào, in \`SKIPPED:NONE\`. Dùng Python có sẵn trong trình soạn thảo; không cần tải tệp.

Khi không nhập tay, kết quả gồm hai dòng \`VISIBLE:v1\` và \`SKIPPED:v2\`.`,
  initialCode: `import json
import sys

raw = sys.stdin.read().strip()
data = json.loads(raw) if raw else {
    "required": ["counts", "notes"],
    "commits": ["v1", "v2"],
    "manifests": {"v1": {"counts": "a", "notes": "b"}, "v2": {"counts": "c", "notes": "d"}},
    "observed": [["v1", "counts", "a"], ["v2", "counts", "c"], ["v1", "notes", "b"]],
}
# Group observations by version, retaining duplicate evidence before validating.`,
  completionTests: cases.map(({ output, ...input }) => ({
    input: JSON.stringify(input) + "\n",
    expectedOutput: output,
  })),
};
