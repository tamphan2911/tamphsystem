const sample = [
  {
    id: "L8",
    charge: 10,
    weights: [
      ["C", 1],
      ["B", 1],
      ["A", 1],
    ],
  },
];

export const chargeCoding = {
  key: "code-conserved-integer-charge-shares",
  type: "EXERCISE_CODING" as const,
  title: "Write a charge allocator that preserves the total",
  titleVi: "Viết chương trình chia phí không làm lệch tổng",
  estimatedMinutes: 30,
  codingLanguage: "python" as const,
  content: `## Task

Read a JSON list of loads. Each object has id (a unique string), charge (a nonnegative integer in the ledger's smallest unit), and weights (a list of [category ID, nonnegative integer weight] pairs with unique IDs within that load).

1. For each load with a positive sum of weights, compute a whole share and a remainder for each category with integer division of charge × weight by the weight sum.
2. Subtract the sum of the whole shares from the charge. In descending remainder order, with ascending category ID as the tie-break, give the first leftover number of categories one extra unit each. Keep zero-weight categories in the output. Use Python integer arithmetic, not float ratios or round.
3. Print \`load,category:units\` in string order by load, then category. For a load with zero total weight (including an empty list), print just \`load:unallocated,charge\` in place of its category lines. For an empty input list print \`NO LOADS\`.

With no manual input, the sample prints \`L8,A:4\`, \`L8,B:3\`, and \`L8,C:3\` on separate lines.`,
  contentVi: `## Bài cần làm

Đọc một danh sách chuyến dạng JSON. Mỗi chuyến có id (mã chuỗi không trùng), charge (phí là số nguyên không âm theo đơn vị nhỏ nhất của sổ) và weights (danh sách cặp [mã nhóm, trọng số nguyên không âm], không trùng mã nhóm trong một chuyến).

1. Nếu chuyến có tổng trọng số dương, lấy phí nhân trọng số từng nhóm rồi chia nguyên cho tổng trọng số để có phần nguyên và số dư.
2. Lấy phí trừ tổng các phần nguyên để biết còn bao nhiêu đơn vị. Xếp số dư từ lớn xuống nhỏ, nếu bằng nhau xếp mã nhóm từ nhỏ đến lớn. Cấp thêm một đơn vị cho mỗi nhóm đứng đầu cho đến hết phần còn lại. Vẫn in kết quả cho nhóm có trọng số 0. Dùng phép tính số nguyên trong Python, không chia sang số thực hay dùng round.
3. In \`chuyến,nhóm:số_đơn_vị\` theo thứ tự mã chuyến rồi đến mã nhóm, đều dạng chuỗi. Nếu tổng trọng số bằng 0 (kể cả danh sách rỗng), chỉ in \`chuyến:unallocated,phí\` thay các dòng nhóm của chuyến đó. Nếu không có chuyến nào, in \`NO LOADS\`.

Nếu không nhập dữ liệu, ví dụ in lần lượt \`L8,A:4\`, \`L8,B:3\` và \`L8,C:3\`, mỗi kết quả một dòng.`,
  initialCode: `import json
import sys

source = sys.stdin.read().strip()
loads = json.loads(source or '${JSON.stringify(sample)}')
# Use an integer quotient and remainder for each share.`,
  completionTests: [
    {
      loads: [
        {
          id: "01",
          charge: 11,
          weights: [
            ["W", 1],
            ["A", 1],
            ["K", 1],
          ],
        },
        {
          id: "00",
          charge: 8,
          weights: [
            ["Q", 0],
            ["P", 2],
            ["R", 1],
          ],
        },
      ],
      expectedOutput: "00,P:5\n00,Q:0\n00,R:3\n01,A:4\n01,K:4\n01,W:3",
    },
    {
      loads: [
        { id: "X", charge: 9, weights: [] },
        { id: "A", charge: 0, weights: [["T", 0]] },
        {
          id: "B",
          charge: 0,
          weights: [
            ["T", 10],
            ["K", 0],
          ],
        },
      ],
      expectedOutput: "A:unallocated,0\nB,K:0\nB,T:0\nX:unallocated,9",
    },
    {
      loads: [
        {
          id: "H",
          charge: 8125347071883677,
          weights: [
            ["B", 4614227],
            ["C", 4108604],
            ["A", 419611],
          ],
        },
      ],
      expectedOutput:
        "H,A:372929356312043\nH,B:4100895126647410\nH,C:3651522588924224",
    },
    {
      loads: [
        {
          id: "M",
          charge: 2,
          weights: [
            ["001", 2],
            ["9", 2],
            ["5", 3],
          ],
        },
      ],
      expectedOutput: "M,001:1\nM,5:1\nM,9:0",
    },
    { loads: [], expectedOutput: "NO LOADS" },
  ].map(({ loads, expectedOutput }) => ({
    input: JSON.stringify(loads),
    expectedOutput,
  })),
};
