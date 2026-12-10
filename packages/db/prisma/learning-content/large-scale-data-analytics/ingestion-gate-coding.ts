const cases = [
  {
    feeds: [
      ["a", true, 1000],
      ["b", true, 2500],
      ["manual", false, 0],
    ],
    records: [
      ["a", "measured", 30],
      ["a", "unmeasured", 10],
      ["b", "measured", 2],
      ["b", "rejected", 2],
    ],
    overall_limit: 1000,
    output:
      "a:40,40,30,0,OK\nb:4,2,2,2,OVER\nmanual:0,0,0,0,ABSENT\nglobal:2/44,OK\ndecision:HOLD",
  },
  {
    feeds: [
      ["a", true, 2000],
      ["b", true, 0],
    ],
    records: [
      ["a", "rejected", 1],
      ["a", "unmeasured", 4],
      ["b", "measured", 0],
    ],
    overall_limit: 2000,
    output: "a:5,4,0,1,OK\nb:0,0,0,0,MISSING\nglobal:1/5,OK\ndecision:HOLD",
  },
  {
    feeds: [
      ["large", true, 0],
      ["off", false, 5000],
    ],
    records: [
      ["large", "measured", 50],
      ["typo", "measured", 1],
      ["off", "rejected", 0],
    ],
    overall_limit: 500,
    output:
      "large:50,50,50,0,OK\noff:0,0,0,0,ABSENT\nglobal:1/51,OK\ndecision:HOLD",
  },
  {
    feeds: [
      ["beta", false, 2500],
      ["alpha", true, 2500],
    ],
    records: [
      ["alpha", "measured", 2],
      ["alpha", "measured", 1],
      ["alpha", "rejected", 1],
      ["beta", "unmeasured", 3],
      ["beta", "rejected", 1],
      ["unused", "measured", 0],
    ],
    overall_limit: 2500,
    output:
      "alpha:4,3,3,1,OK\nbeta:4,3,0,1,OK\nglobal:2/8,OK\ndecision:PUBLISH",
  },
  {
    feeds: [["fallback", false, 10000]],
    records: [
      ["fallback", "rejected", 1],
      ["fallback", "unmeasured", 2],
    ],
    overall_limit: 3333,
    output: "fallback:3,2,0,1,OK\nglobal:1/3,OVER\ndecision:HOLD",
  },
] as const;

export const ingestionGateCoding = {
  key: "code-verify-ingestion-coverage-and-gates",
  type: "EXERCISE_CODING" as const,
  title: "Write a release gate that checks each source",
  titleVi: "Viết mã xét công bố theo từng nguồn dữ liệu",
  codingLanguage: "python" as const,
  estimatedMinutes: 40,
  content: `## Task

Read JSON with \`feeds\`, \`records\` and \`overall_limit\`. A defined feed has [unique name, required Boolean, rejected-rate limit in basis points]. Each record row is [feed name, category, number of rows] with category measured, unmeasured, or rejected. Counts are nonnegative integers; categories and feeds may appear more than once. Names are simple letters or digits and cannot be "global". A positive count from an unconfigured feed is counted in overall received and overall rejected, and blocks publication. Ignore unconfigured rows of count zero. One hundred basis points is 1%.

Report each configured feed in alphabetical order as \`name:received,accepted,measured,rejected,STATUS\`. Received includes all rows and accepted includes measured and unmeasured. A required feed with zero received is \`MISSING\`; an optional one with zero received is \`ABSENT\`. Otherwise use \`OVER\` if \`rejected * 10000 > received * feed_limit\`, or \`OK\` when at or below the limit.

Then print \`global:rejected/received,STATUS\` using the overall limit, or \`NO_DATA\` as the status when none arrived. Print \`decision:HOLD\` if any positive count comes from an unknown feed, any feed is MISSING or OVER, or global status is not OK. Otherwise print \`decision:PUBLISH\`. Do not round rates.

With no input, expect \`main:4,3,2,1,OK\`, \`global:1/4,OK\` and \`decision:PUBLISH\` on separate lines. Use standard Python; no downloads are needed.`,
  contentVi: `## Bài cần làm

Đọc JSON có \`feeds\`, \`records\` và \`overall_limit\`. Nguồn đã cấu hình gồm [tên duy nhất, cờ bắt buộc Boolean, ngưỡng tỷ lệ loại theo điểm cơ bản]. Mỗi dòng thống kê gồm [tên nguồn, trạng thái, số dòng], với trạng thái measured (có số đo), unmeasured (chưa đo) hoặc rejected (bị loại). Số đếm là số nguyên không âm; cùng nguồn và trạng thái có thể xuất hiện nhiều lần. Tên chỉ có chữ hoặc số và không phải "global". Dòng của nguồn chưa cấu hình có số đếm dương phải tính vào tổng nhận và tổng loại, đồng thời chặn công bố. Bỏ qua dòng nguồn lạ có số đếm 0. Một trăm điểm cơ bản bằng 1%.

In mỗi nguồn đã cấu hình theo thứ tự tên: \`name:received,accepted,measured,rejected,STATUS\`. Tổng nhận gồm mọi dòng, số được nhận hợp lệ gồm dòng có số đo và dòng chưa đo. Nguồn bắt buộc không gửi dòng nào là \`MISSING\`; nguồn tùy chọn không gửi là \`ABSENT\`. Nếu có dữ liệu, ghi \`OVER\` khi \`số bị loại * 10000 > tổng nhận * ngưỡng nguồn\`; dưới hoặc bằng ngưỡng thì ghi \`OK\`.

Sau đó in \`global:rejected/received,STATUS\` theo ngưỡng chung, hoặc ghi trạng thái \`NO_DATA\` nếu không nhận dòng nào. In \`decision:HOLD\` nếu nguồn lạ có dòng, nguồn nào đó MISSING hoặc OVER, hoặc mức chung không OK. Nếu không, in \`decision:PUBLISH\`. Không làm tròn tỷ lệ.

Khi không nhập tay, kết quả gồm \`main:4,3,2,1,OK\`, \`global:1/4,OK\` và \`decision:PUBLISH\` trên ba dòng. Dùng Python có sẵn, không cần tải tệp.`,
  initialCode: `import json
import sys

raw = sys.stdin.read().strip()
data = json.loads(raw) if raw else {
    "feeds": [["main", True, 2500]],
    "records": [["main", "measured", 2], ["main", "unmeasured", 1], ["main", "rejected", 1]],
    "overall_limit": 2500,
}
# Retain all defined feeds, aggregate counts, then test source and global gates.`,
  completionTests: cases.map(({ output, ...input }) => ({
    input: JSON.stringify(input) + "\n",
    expectedOutput: output,
  })),
};
