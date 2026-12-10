const cases = [
  {
    baseline: [8, 6, 4],
    layouts: [
      [
        "raw",
        5,
        [
          [4, 2, 2, 1],
          [1, 6, 4, 3],
        ],
      ],
      [
        "striped",
        4,
        [
          [0, 4, 2, 1],
          [3, 4, 4, 3],
        ],
      ],
      [
        "dropped",
        2,
        [
          [1, 4, 4, 3],
          [0, 4, 2, 0],
        ],
      ],
    ],
    output:
      "raw:2/5,0,0,0,2,6,OK\nstriped:2/4,0,0,4,4,OK\ndropped:2/2,4,4,CHANGED\nleast_peak:striped",
  },
  {
    baseline: [6, 2, 0],
    layouts: [
      [
        "sparse",
        3,
        [
          [1, 3, 1, 0],
          [0, 3, 1, 0],
        ],
      ],
      [
        "firstfull",
        2,
        [
          [1, 3, 1, 0],
          [0, 3, 1, 0],
        ],
      ],
      [
        "laterfull",
        2,
        [
          [1, 3, 0, 0],
          [0, 3, 2, 0],
        ],
      ],
    ],
    output:
      "sparse:2/3,0,3,3,OK\nfirstfull:2/2,3,3,OK\nlaterfull:2/2,3,3,OK\nleast_peak:firstfull",
  },
  {
    baseline: [0, 0, 0],
    layouts: [
      ["eight", 8, []],
      ["one", 1, []],
      ["newrows", 1, [[0, 1, 0, 0]]],
    ],
    output:
      "eight:0/8,0,0,0,0,0,0,0,0,OK\none:0/1,0,OK\nnewrows:1/1,1,CHANGED\nleast_peak:one",
  },
  {
    baseline: [4, 3, 2],
    layouts: [
      ["coverage", 4, [[3, 4, 2, 2]]],
      [
        "deadline",
        2,
        [
          [0, 1, 1, 1],
          [1, 3, 2, 2],
        ],
      ],
    ],
    output:
      "coverage:1/4,0,0,0,4,CHANGED\ndeadline:2/2,1,3,CHANGED\nleast_peak:none",
  },
  {
    baseline: [7, 4, 1],
    layouts: [],
    output: "least_peak:none",
  },
] as const;

export const partitionOccupancyCoding = {
  key: "code-compare-layouts-with-parity-first",
  type: "EXERCISE_CODING" as const,
  title: "Compare partition peaks only after checking the result",
  titleVi: "Viết mã so tải lớn nhất sau khi đối chiếu kết quả",
  codingLanguage: "python" as const,
  estimatedMinutes: 34,
  content: `## Task

Read a JSON object. The \`baseline\` list is [total, measured, on_time]. Each entry in \`layouts\` is [unique name, number of partition slots, observed rows]. Each observed row is [partition ID, total, measured, on_time]. IDs are unique within each layout, starting at zero and below its slot count; only nonempty partitions have rows. Every slot count is positive. Counts are integers with 0 <= on_time <= measured <= total. Layout names have no punctuation and are not "none".

1. For each layout, restore zero loads for slots without a row. Sort loads ascending for display, without sorting the layouts. Sum all three business counts and compare each against the supplied baseline. Mark the layout \`OK\` only if every count matches; otherwise use \`CHANGED\`.
2. Print \`name:occupied/slots,load1,load2,...,status\` for each layout in input order. Occupied means a partition has data, not that it has measurements.
3. Print \`least_peak:NAME\` for an OK layout with the smallest maximum load. Break ties with the smaller slot count, then with the original layout order. Print \`least_peak:none\` if no layout passes. This is a diagnostic based on row counts, not a recommendation about speed.

With no manual input, the starter compares two layouts and should print \`raw:1/3,0,0,4,OK\`, \`spread:2/2,2,2,OK\`, then \`least_peak:spread\`. Use standard Python in the editor; no downloads are needed.`,
  contentVi: `## Bài cần làm

Đọc một đối tượng JSON. Danh sách \`baseline\` gồm [tổng đơn, số có số đo, số đúng hẹn]. Mỗi phần tử của \`layouts\` gồm [tên duy nhất, số phân vùng, các dòng quan sát]. Mỗi dòng quan sát gồm [mã phân vùng, tổng đơn, số có số đo, số đúng hẹn]. Trong một phương án, mã phân vùng không trùng; mã từ 0 đến trước số phân vùng. Chỉ phân vùng có dữ liệu mới có dòng quan sát. Số phân vùng luôn dương. Các số đếm là số nguyên, với 0 <= số đúng hẹn <= số có số đo <= tổng đơn. Tên không chứa dấu câu và không phải "none".

1. Với từng phương án, thêm tải bằng 0 cho phân vùng không có dòng. Sắp tải tăng dần khi in, không đổi thứ tự các phương án. Cộng riêng ba số nghiệp vụ rồi so từng số với kết quả đối chiếu. Chỉ ghi \`OK\` nếu cả ba khớp; nếu không ghi \`CHANGED\`.
2. In \`name:occupied/slots,load1,load2,...,status\` theo thứ tự đầu vào. Phân vùng có dữ liệu là phân vùng có đơn, dù không có đơn nào có số đo.
3. In \`least_peak:NAME\` cho phương án OK có tải lớn nhất nhỏ nhất. Nếu bằng nhau, ưu tiên phương án có ít phân vùng hơn; nếu vẫn bằng, lấy phương án xuất hiện trước. Nếu không phương án nào đạt, in \`least_peak:none\`. Đây là chỉ báo theo số dòng, không phải kết luận về tốc độ.

Khi không nhập tay, mã khởi đầu so hai phương án và in lần lượt \`raw:1/3,0,0,4,OK\`, \`spread:2/2,2,2,OK\`, rồi \`least_peak:spread\`. Dùng Python có sẵn trong trình soạn thảo, không cần tải tệp.`,
  initialCode: `import json
import sys

raw = sys.stdin.read().strip()
data = json.loads(raw) if raw else {
    "baseline": [4, 3, 2],
    "layouts": [
        ["raw", 3, [[2, 4, 3, 2]]],
        ["spread", 2, [[1, 2, 1, 0], [0, 2, 2, 2]]],
    ],
}
# Restore the empty slots, verify the three totals and compare only matching layouts.`,
  completionTests: cases.map(({ output, ...input }) => ({
    input: JSON.stringify(input) + "\n",
    expectedOutput: output,
  })),
};
