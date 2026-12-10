const cases = [
  {
    start: "2026-01-02",
    end: "2026-01-04",
    baseline: [
      ["01", "2026-01-01", "N", 8],
      ["1", "2026-01-02", "N", 8],
      ["2", "2026-01-03", "S", null],
      ["3", "2026-01-04", "S", 4],
    ],
    candidate: [
      ["3", "2026-01-04", "S", 4],
      ["1", "2026-01-02", "N", 0],
      ["01", "2026-01-01", "N", 8],
      ["2", "2026-01-03", "S", 6],
    ],
    output: "PASS:1,2",
  },
  {
    start: "2026-01-02",
    end: "2026-01-04",
    baseline: [
      ["2", "2026-01-04", "S", 0],
      ["1", "2026-01-02", "N", null],
      ["05", "2026-01-03", "N", 4],
    ],
    candidate: [
      ["2", "2026-01-04", "S", null],
      ["1", "2026-01-02", "S", null],
      ["005", "2026-01-03", "N", 4],
    ],
    output: "FAIL:005,05,1,2",
  },
  {
    start: "2026-01-02",
    end: "2026-01-04",
    baseline: [
      ["2", "2026-01-03", "N", 0],
      ["15", "2026-01-03", "N", 8],
      ["04", "2026-01-01", "S", 1],
      ["04", "2026-01-02", "S", 1],
    ],
    candidate: [
      ["2", "2026-01-03", "N", 0],
      ["2", "2026-01-03", "N", 0],
      ["15", "2026-01-03", "N", 8],
      ["15", "2026-01-03", "N", 8],
    ],
    output: "DUPLICATE:04,15,2",
  },
  {
    start: "2026-01-02",
    end: "2026-01-04",
    baseline: [
      ["01", "2026-01-02", "S", 5],
      ["2", "2026-01-03", "N", null],
      ["03", "2026-01-04", "W", null],
    ],
    candidate: [
      ["01", "2026-01-02", "S", null],
      ["2", "2026-01-03", "N", null],
      ["03", "2026-01-04", "W", null],
    ],
    output: "PASS:01",
  },
  {
    start: "2026-01-02",
    end: "2026-01-04",
    baseline: [
      ["1", "2026-01-02", "N", 0],
      ["9", "2026-01-04", "N", 2],
    ],
    candidate: [
      ["9", "2026-01-04", "N", 2],
      ["1", "2026-01-02", "N", 0],
    ],
    output: "PASS:NONE",
  },
] as const;

export const boundedBackfillCoding = {
  key: "code-check-bounded-backfill-invariants",
  type: "EXERCISE_CODING" as const,
  title: "Audit a backfill before allowing publication",
  titleVi: "Viết mã đối chiếu lần sửa dữ liệu trước khi công bố",
  codingLanguage: "python" as const,
  estimatedMinutes: 38,
  content: `## Task

Read JSON with \`start\`, \`end\`, \`baseline\` and \`candidate\`. Each snapshot contains [shipment ID, dispatch date, hub, measured minutes or null]. IDs are nonempty strings with no commas and are not "NONE". Dates use YYYY-MM-DD and the window includes start but excludes end. Treat zero as measured and null as missing. Row order does not matter.

First check both snapshots for duplicate IDs. If either contains duplicates, print \`DUPLICATE:IDS\` with the union of repeated IDs, sorted as strings, and nothing else.

Otherwise, a candidate may change only the measured minutes of a shipment whose original date is within the window. A new or omitted ID, a changed date or hub, or any change to an out-of-window row is a violation. Print \`FAIL:IDS\` for all violating IDs, sorted and comma-separated. If there are no violations, print \`PASS:IDS\` listing the IDs whose minutes changed. Use \`PASS:NONE\` when nothing changes. Compare the fields themselves, not just totals.

With no input, expect \`PASS:2\`. Use standard Python; no downloads are needed.`,
  contentVi: `## Bài cần làm

Đọc JSON có \`start\`, \`end\`, \`baseline\` và \`candidate\`. Mỗi bản dữ liệu gồm [mã vận đơn, ngày điều phối, điểm, số phút đã đo hoặc null]. Mã là chuỗi không rỗng, không chứa dấu phẩy và không phải "NONE". Ngày dùng dạng YYYY-MM-DD. Khoảng sửa tính ngày start, không tính ngày end. Số 0 là số đo, null là thiếu. Không cần giữ thứ tự dòng.

Trước hết, tìm mã lặp ở từng bản. Nếu bản nào có mã lặp, chỉ in \`DUPLICATE:IDS\` với hợp các mã bị lặp, sắp theo thứ tự chuỗi.

Nếu không trùng, bản ứng viên chỉ được đổi số phút của đơn có ngày gốc trong khoảng. Thêm hoặc bỏ mã, đổi ngày hay điểm, hoặc đổi bất kỳ trường nào của đơn ngoài khoảng đều vi phạm. In \`FAIL:IDS\` cho tất cả mã vi phạm, sắp theo chuỗi và cách nhau bằng dấu phẩy. Nếu không vi phạm, in \`PASS:IDS\` liệt kê mã đổi số phút. Không đổi dòng nào thì in \`PASS:NONE\`. Hãy so từng trường, không chỉ đối chiếu tổng số.

Khi không nhập tay, kết quả là \`PASS:2\`. Dùng Python có sẵn trong trình soạn thảo, không cần tải tệp.`,
  initialCode: `import json
import sys

raw = sys.stdin.read().strip()
data = json.loads(raw) if raw else {
    "start": "2026-01-02", "end": "2026-01-04",
    "baseline": [["02", "2026-01-04", "N", 1], ["2", "2026-01-03", "N", None]],
    "candidate": [["2", "2026-01-03", "N", 0], ["02", "2026-01-04", "N", 1]],
}
# Check key uniqueness before comparing aligned rows and measuring changes.`,
  completionTests: cases.map(({ output, ...input }) => ({
    input: JSON.stringify(input) + "\n",
    expectedOutput: output,
  })),
};
