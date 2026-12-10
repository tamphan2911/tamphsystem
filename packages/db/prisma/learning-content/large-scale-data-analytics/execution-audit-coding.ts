const cases = [
  {
    observations: [
      ["compile", true, 0, null, null],
      ["hub", true, 1, 4, 0],
      ["service", true, 2, 2, 2],
      ["released", false, 1, 0, 4],
    ],
    output:
      "compile:cached,not_run\nhub:cached,cache_only\nservice:cached,mixed\nreleased:uncached,source_only\nfirst_cache_read:hub",
  },
  {
    observations: [
      ["first", true, 1, null, 4],
      ["warm", true, 2, 0, 4],
      ["second", true, 1, 1, 0],
      ["third", true, 1, 0, 0],
    ],
    output:
      "first:cached,unknown\nwarm:cached,source_only\nsecond:cached,cache_only\nthird:cached,no_reads\nfirst_cache_read:second",
  },
  {
    observations: [
      ["z", false, 0, 0, 0],
      ["a", true, 1, 3, 5],
      ["b", true, 1, 1, null],
      ["c", true, 1, 1, 0],
    ],
    output:
      "z:uncached,not_run\na:cached,mixed\nb:cached,unknown\nc:cached,cache_only\nfirst_cache_read:a",
  },
  {
    observations: [
      ["draft", true, 0, null, 0],
      ["one", true, 2, 0, 7],
      ["two", false, 1, null, 2],
      ["three", false, 1, 0, 0],
    ],
    output:
      "draft:cached,not_run\none:cached,source_only\ntwo:uncached,unknown\nthree:uncached,no_reads\nfirst_cache_read:none",
  },
  {
    observations: [],
    output: "first_cache_read:none",
  },
] as const;

export const executionAuditCoding = {
  key: "code-audit-observed-cache-reuse",
  type: "EXERCISE_CODING" as const,
  title: "Audit observed reuse instead of assuming a cache hit",
  titleVi: "Viết mã kiểm tra lượt đọc bộ nhớ đệm thực tế",
  codingLanguage: "python" as const,
  estimatedMinutes: 32,
  content: `## Task

Read one JSON object whose \`observations\` array lists phases in execution order. Each entry is [unique label, cached plan, jobs submitted, cache reads, source reads]. The cached-plan field is Boolean; the other fields are nonnegative integers, except that either read count can be null if missing. Read counts in this exercise are synthetic observations from an instrumented pipeline. They are not supplied by Spark's job tracker in the previous lab. Here cache reads are served by available blocks; source reads touch the original data.

1. Print \`label:cached,status\` if the plan includes a cached scan, or \`label:uncached,status\` otherwise. Report in the supplied order.
2. If no jobs were submitted, use \`not_run\`. Otherwise, if either read count is unknown, use \`unknown\`. For two known counts, use \`mixed\` if both are positive, \`cache_only\` or \`source_only\` if only that count is positive, and \`no_reads\` if both are zero. Do not infer read counts from the plan flag and do not treat zero as missing.
3. Print \`first_cache_read:LABEL\` for the first phase reliably classified as \`cache_only\` or \`mixed\`; print \`first_cache_read:none\` if no phase qualifies. Labels never contain punctuation or equal "none".

With no manual input, expect \`plan:cached,not_run\`, \`warm:cached,source_only\`, \`report:cached,cache_only\`, and \`first_cache_read:report\`, on separate lines. Use standard Python; no Spark installation or download is needed for this exercise.`,
  contentVi: `## Bài cần làm

Đọc một đối tượng JSON có mảng \`observations\` theo thứ tự thực thi. Mỗi dòng gồm [nhãn duy nhất, kế hoạch có đọc bộ nhớ đệm, số công việc được gửi chạy, số lượt đọc từ bộ nhớ đệm, số lượt đọc từ nguồn]. Trường kế hoạch là Boolean. Các trường còn lại là số nguyên không âm, riêng mỗi số lượt đọc có thể là null nếu thiếu. Đây là số đếm mô phỏng từ một quy trình đã gắn bộ đo, không phải số liệu do bộ theo dõi công việc Spark ở bài trước cung cấp. Trong bài này, lượt đọc bộ nhớ đệm dùng khối đang có sẵn; lượt đọc nguồn truy cập dữ liệu gốc.

1. In \`label:cached,status\` nếu kế hoạch có bước đọc bộ nhớ đệm; nếu không, in \`label:uncached,status\`. Giữ nguyên thứ tự đầu vào.
2. Nếu không có công việc nào được gửi chạy, ghi \`not_run\`. Nếu đã gửi chạy nhưng thiếu một trong hai số lượt đọc, ghi \`unknown\`. Khi có đủ hai số: ghi \`mixed\` nếu cả hai lớn hơn 0, \`cache_only\` hoặc \`source_only\` nếu chỉ số tương ứng lớn hơn 0, và \`no_reads\` nếu cả hai bằng 0. Không suy số lượt đọc từ trường kế hoạch và không coi 0 là thiếu.
3. In \`first_cache_read:LABEL\` cho bước đầu tiên xếp được vào \`cache_only\` hoặc \`mixed\`. Nếu không có, in \`first_cache_read:none\`. Nhãn không chứa dấu câu và không phải "none".

Khi không nhập tay, kết quả gồm bốn dòng: \`plan:cached,not_run\`, \`warm:cached,source_only\`, \`report:cached,cache_only\` và \`first_cache_read:report\`. Dùng Python có sẵn trong trình soạn thảo; bài này không cần cài Spark hay tải tệp.`,
  initialCode: `import json
import sys

raw = sys.stdin.read().strip()
data = json.loads(raw) if raw else {
    "observations": [
        ["plan", True, 0, None, None],
        ["warm", True, 1, 0, 4],
        ["report", True, 1, 4, 0],
    ],
}
# Report planned use and verified reads separately.`,
  completionTests: cases.map(({ observations, output }) => ({
    input: JSON.stringify({ observations }) + "\n",
    expectedOutput: output,
  })),
};
