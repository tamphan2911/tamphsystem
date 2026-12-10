const cases = [
  {
    batches: [
      [
        "N",
        3,
        [
          [2, 1],
          [4, 1],
        ],
      ],
      [
        "N",
        4,
        [
          [22, 1],
          [16, 1],
          [18, 1],
          [20, 1],
        ],
      ],
      ["E", 2, []],
      ["S", 2, [[0, 2]]],
      ["S", 2, [[12, 2]]],
    ],
    output: "E:0/2,NA,NA\nN:6/7,17.0,21.0\nS:4/4,6.0,12.0",
  },
  {
    batches: [
      [
        "WEST",
        4,
        [
          [10, 1],
          [0, 1],
        ],
      ],
      [
        "WEST",
        5,
        [
          [10, 3],
          [0, 2],
        ],
      ],
      ["CENTRAL", 1, [[7, 1]]],
    ],
    output: "CENTRAL:1/1,7.0,7.0\nWEST:7/9,10.0,10.0",
  },
  {
    batches: [
      [
        "Q",
        3,
        [
          [10, 1],
          [0, 2],
        ],
      ],
      ["Q", 0, []],
      [
        "T",
        4,
        [
          [5, 2],
          [30, 1],
          [5, 1],
        ],
      ],
    ],
    output: "Q:3/3,0.0,8.0\nT:4/4,5.0,22.5",
  },
  {
    batches: [
      [
        "H",
        600000000,
        [
          [0, 250000000],
          [90, 250000000],
        ],
      ],
      [
        "H",
        500000000,
        [
          [0, 250000000],
          [90, 250000000],
        ],
      ],
    ],
    output: "H:1000000000/1100000000,45.0,90.0",
  },
  {
    batches: [
      ["EMPTY", 0, []],
      ["UNKNOWN", 1, []],
      ["ZERO", 4, [[0, 3]]],
    ],
    output: "EMPTY:0/0,NA,NA\nUNKNOWN:0/1,NA,NA\nZERO:3/4,0.0,0.0",
  },
] as const;

export const percentileFrequencyCoding = {
  key: "code-merge-exact-duration-frequencies",
  type: "EXERCISE_CODING" as const,
  title: "Recover pooled percentiles from frequencies",
  titleVi: "Viết mã tính phân vị chung từ bảng tần số",
  codingLanguage: "python" as const,
  estimatedMinutes: 38,
  content: `## Task

Read one JSON object with \`batches\`, a list of [hub, total dispatches, duration frequencies]. Each frequency entry is [whole elapsed minutes, count]; minutes are nonnegative and counts positive. Entries need not be sorted, and the same minute can recur within or across batches. Dispatches are disjoint across batches. Each batch's total is at least the sum of its frequencies. A measurement of zero is real; unknown durations have no frequency entry. A hub can have a batch with no dispatches.

1. For each hub, add dispatch totals and combine frequencies by exact minute. The measured count \`n\` is the sum of merged frequencies.
2. Compute p50 and p90 for the pooled measured durations. For a percentile probability p, use zero-based position (n - 1) × p in the conceptual sorted list. Interpolate between the values on either side if the index is fractional. Find those ranks using cumulative frequencies: do not allocate one item per observation, because a count can be hundreds of millions. For n = 0, both percentiles are \`NA\`.
3. Print one line per hub sorted by name: \`HUB:measured/total,p50,p90\`. Print each defined percentile to one decimal place with a period. For no batches, print nothing.

With no manual input, expect \`NORTH:4/5,11.0,19.4\` and \`SOUTH:0/2,NA,NA\`. Use standard Python; no downloads are needed.`,
  contentVi: `## Bài cần làm

Đọc một đối tượng JSON có \`batches\`, gồm các dòng [điểm, tổng số vận đơn, bảng tần số thời gian]. Mỗi dòng tần số gồm [số phút thực tế, số lần xuất hiện]; số phút là số nguyên không âm, số lần xuất hiện là số nguyên dương. Các dòng không nhất thiết đã sắp, và cùng số phút có thể lặp trong một lô hoặc giữa các lô. Các lô không trùng vận đơn. Tổng đơn của mỗi lô không nhỏ hơn tổng tần số. Số phút bằng 0 vẫn là số đo; đơn thiếu số đo không xuất hiện trong bảng tần số. Một điểm có thể có lô rỗng.

1. Với mỗi điểm, cộng tổng đơn và cộng tần số của đúng từng số phút. Số có số đo \`n\` bằng tổng tần số sau khi gộp.
2. Tính p50 và p90 trên toàn bộ số đo đã gộp. Với xác suất p, vị trí trong danh sách tưởng tượng đã sắp là (n - 1) × p, đánh số từ 0. Nếu vị trí lẻ, nội suy giữa hai giá trị kề vị trí đó. Tìm hạng bằng tần số tích lũy: không tạo một phần tử cho mỗi số đo vì tần số có thể lên tới hàng trăm triệu. Nếu n bằng 0, ghi cả hai phân vị là \`NA\`.
3. In một dòng mỗi điểm, sắp theo tên: \`HUB:measured/total,p50,p90\`. Phân vị tính được phải in một chữ số thập phân với dấu chấm. Nếu không có lô, không in gì.

Khi không nhập tay, kết quả gồm \`NORTH:4/5,11.0,19.4\` và \`SOUTH:0/2,NA,NA\`. Dùng Python có sẵn trong trình soạn thảo, không cần tải tệp.`,
  initialCode: `import json
import sys

raw = sys.stdin.read().strip()
data = json.loads(raw) if raw else {
    "batches": [
        ["NORTH", 3, [[2, 1], [4, 1]]],
        ["NORTH", 2, [[20, 1], [18, 1]]],
        ["SOUTH", 2, []],
    ],
}
# Merge frequencies, then walk cumulative counts to find the requested ranks.`,
  completionTests: cases.map(({ output, ...input }) => ({
    input: JSON.stringify(input) + "\n",
    expectedOutput: output,
  })),
};
