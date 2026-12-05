import type { PracticeUnit } from "./applied-practice";
import { output, py } from "./python-finance-lessons/shared";

export const dataSciencePractice: readonly PracticeUnit[] = [
  {
    key: "profile",
    title: [
      "profile observations before analysis",
      "khảo sát quan sát trước khi phân tích",
    ],
    context: [
      "A profile tells you which values are present and plausible before you compute a statistic. This dataset uses -1 as a missing marker; zero is a legitimate reading. The examples use standard Python so you can trace the reference calculation without libraries.",
      "Khảo sát dữ liệu giúp bạn biết giá trị nào có mặt và hợp lý trước khi tính thống kê. Bộ dữ liệu này dùng -1 để đánh dấu thiếu; 0 là phép đo hợp lệ. Ví dụ dùng Python chuẩn để bạn theo dõi phép tính mà không cần thư viện.",
    ],
    vars: ["first", "second", "third"],
    cases: (i) => [
      3 * i + 1,
      i % 3 === 0 ? -1 : 4 + i,
      i % 2 === 0 ? 2 + i : -1,
    ],
    boundary: [0, -1, -1],
    stages: [
      {
        code: "readings = [first, second, third]\nprint(readings[0])",
        solve: (a) => a,
        explain: [
          "Index zero selects the first observation, not the smallest reading. This checks that the list preserves the input order.",
          "Chỉ số 0 chọn quan sát đầu tiên chứ không phải giá trị nhỏ nhất. Bước này kiểm tra danh sách có giữ thứ tự đầu vào hay không.",
        ],
      },
      {
        code: "present = [x for x in [first, second, third] if x != -1]\nprint(len(present))",
        solve: (...a) => a.filter((v) => v !== -1).length,
        explain: [
          "Filter out the marker before counting. Do not use a truthiness check because it would drop actual zeros.",
          "Loại giá trị đánh dấu trước khi đếm. Không dùng điều kiện đúng/sai trực tiếp vì sẽ bỏ cả các số 0 hợp lệ.",
        ],
      },
      {
        code: "present = [x for x in [first, second, third] if x != -1]\nprint(max(present) - min(present) if present else 0)",
        solve: (...a) => {
          const v = a.filter((x) => x !== -1);
          return v.length ? Math.max(...v) - Math.min(...v) : 0;
        },
        explain: [
          "The spread is the maximum minus the minimum among observations that actually exist. The empty-data guard returns the agreed sentinel result for this program, not a measured spread.",
          "Khoảng biến thiên là giá trị lớn nhất trừ nhỏ nhất trong các quan sát thực sự có dữ liệu. Khi không có dữ liệu, trả về giá trị quy ước chứ không phải khoảng biến thiên đo được.",
        ],
      },
    ],
    labGoal: [
      "Remove -1 markers and print the spread of the remaining observations. Print 0 if none remain.",
      "Loại các giá trị đánh dấu -1 và in khoảng biến thiên của các quan sát còn lại. In 0 nếu không còn quan sát.",
    ],
    review: [
      "Compare [-1, 0, 7] with [-1, -1, -1]. The first spread is 7; the empty case uses a convention. In real reporting, keep the count beside the spread to distinguish empty from constant data.",
      "So sánh [-1, 0, 7] với [-1, -1, -1]. Khoảng biến thiên đầu tiên là 7; trường hợp rỗng dùng quy ước. Trong báo cáo thực, lưu số quan sát bên cạnh khoảng biến thiên để phân biệt dữ liệu rỗng với dữ liệu không đổi.",
    ],
  },
  {
    key: "numpy",
    title: ["filter observations with a mask", "lọc quan sát bằng mặt nạ"],
    context: [
      "A mask records one yes/no decision per observation. First trace the decision in Python, then compare with NumPy in a local notebook. The lab uses the Python equivalent so you can check your logic right in Learning Hub.",
      "Mặt nạ ghi một quyết định có/không cho mỗi quan sát. Trước hết theo dõi quyết định bằng Python rồi so sánh với NumPy trong notebook cục bộ. Bài thực hành dùng cách viết Python tương đương để kiểm tra trực tiếp trên Learning Hub.",
    ],
    vars: ["first", "second", "threshold"],
    cases: (i) => [
      25 + 3 * i,
      22 + 5 * i,
      i % 3 === 0 ? 25 + 3 * i : i % 3 === 1 ? 30 + 4 * i : 12 + i,
    ],
    boundary: [10, 9, 10],
    stages: [
      {
        code: "print(first - threshold)",
        solve: (a, _, c) => a - c,
        explain: [
          "A zero margin means that the value is exactly on the cutoff. A negative margin means it is below; keep that distinction when building the mask.",
          "Mức chênh bằng 0 nghĩa là giá trị đúng bằng ngưỡng, còn chênh âm nghĩa là thấp hơn. Giữ sự phân biệt này khi tạo mặt nạ.",
        ],
      },
      {
        code: "values = [first, second]\nmask = [x >= threshold for x in values]\nprint(sum(mask))",
        solve: (a, b, c) => Number(a >= c) + Number(b >= c),
        explain: [
          "Build one Boolean per input. In Python the sum of Boolean values counts True entries. Include equality with >=.",
          "Tạo một giá trị Boolean cho mỗi đầu vào. Trong Python, tổng các giá trị Boolean là số phần tử True. Dùng >= để giữ trường hợp bằng ngưỡng.",
        ],
      },
      {
        code: "values = [first, second, first + second]\nmask = [threshold <= x <= threshold + 20 for x in values]\nprint(sum(x for x, keep in zip(values, mask) if keep))",
        solve: (a, b, c) =>
          [a, b, a + b]
            .filter((x) => c <= x && x <= c + 20)
            .reduce((n, x) => n + x, 0),
        explain: [
          "Add an upper bound and a derived observation. Zip preserves the pairing between values and mask positions. You are summing accepted values now, not counting them.",
          "Thêm cận trên và một quan sát dẫn xuất. Zip giữ từng giá trị đi cùng đúng vị trí trong mặt nạ. Lần này tính tổng giá trị được chọn, không đếm số lượng.",
        ],
      },
    ],
    labGoal: [
      "From first, second, and their sum, keep observations in the inclusive band from threshold to threshold + 20. Print the total of the kept observations.",
      "Trong ba giá trị first, second và tổng của chúng, giữ các quan sát trong khoảng từ threshold đến threshold + 20, kể cả hai cận. In tổng các quan sát giữ lại.",
    ],
    review: [
      "Check the values exactly at both cutoffs, as well as one outside. Counting the selection and summing it answer different questions; verify both before interpreting the result.",
      "Kiểm tra giá trị đúng bằng mỗi cận và một giá trị ở ngoài khoảng. Đếm và tính tổng phần được chọn trả lời hai câu hỏi khác nhau; hãy xác minh cả hai trước khi diễn giải.",
    ],
    extra: [
      `## Compare in a local NumPy notebook\nUse parentheses around each comparison and combine the masks element by element with &. Use Boolean indexing to select the retained observations.\n${py("import numpy as np\n\na = np.array([10, 9, 19])\nmask = (a >= 10) & (a <= 30)\nprint(a[mask].sum())")}\n${output("29")}\nRead [NumPy: Boolean array indexing](https://numpy.org/doc/stable/user/basics.indexing.html#boolean-array-indexing).`,
      `## So sánh trong notebook NumPy cục bộ\nĐặt mỗi phép so sánh trong ngoặc và dùng & để kết hợp từng phần tử của hai mặt nạ. Dùng chỉ mục Boolean để chọn quan sát.\n${py("import numpy as np\n\na = np.array([10, 9, 19])\nmask = (a >= 10) & (a <= 30)\nprint(a[mask].sum())")}\n${output("29")}\nXem [tài liệu chỉ mục Boolean của NumPy](https://numpy.org/doc/stable/user/basics.indexing.html#boolean-array-indexing).`,
    ],
  },
  {
    key: "pandas",
    title: ["aggregate rows by group", "tổng hợp các hàng theo nhóm"],
    context: [
      "Group totals answer a different question from a single grand total. Use the group label as a key. Keep count and total separate so duplicated rows and invalid rows are visible.",
      "Tổng theo nhóm trả lời câu hỏi khác với tổng toàn bộ. Dùng nhãn nhóm làm khóa. Tách số lượng và tổng giá trị để phát hiện hàng trùng và hàng không hợp lệ.",
    ],
    vars: ["north", "south", "later"],
    cases: (i) => [30 + 3 * i, 8 + 5 * i, i % 3 === 0 ? -1 : 20 + (i % 18)],
    boundary: [0, 22, -1],
    stages: [
      {
        code: "rows = [('N', north), ('S', south)]\nprint(sum(value for group, value in rows if group == 'N'))",
        solve: (a) => a,
        explain: [
          "Select rows by group before aggregation. The South value is not part of the North total.",
          "Chọn các hàng theo nhóm trước khi tổng hợp. Giá trị nhóm Nam không thuộc tổng nhóm Bắc.",
        ],
      },
      {
        code: "totals = {}\nfor group, value in [('N', north), ('S', south), ('N', later)]:\n    totals[group] = totals.get(group, 0) + value\nprint(totals['N'])",
        solve: (a, _, c) => a + c,
        explain: [
          "Initialize a missing group's accumulator with zero. Repeat labels add another amount; they do not overwrite the previous row.",
          "Khởi tạo tổng nhóm chưa có bằng 0. Nhãn lặp lại làm cộng thêm một giá trị, không ghi đè hàng trước.",
        ],
      },
      {
        code: "totals = {'N': 0, 'S': 0}\nfor group, value in [('N', north), ('S', south), ('N', later)]:\n    if value >= 0:\n        totals[group] += value\nprint(totals['N'] - totals['S'])",
        solve: (a, b, c) => Math.max(0, a) + Math.max(0, c) - Math.max(0, b),
        explain: [
          "Validate amounts before summing, then compare the two group totals. A missing negative marker is excluded, but a measured zero remains valid.",
          "Kiểm tra giá trị trước khi tính tổng rồi so sánh tổng của hai nhóm. Bỏ giá trị đánh dấu âm, nhưng giữ số 0 đo được.",
        ],
      },
    ],
    labGoal: [
      "The first and third observations belong to North; the second belongs to South. Exclude negative markers. Print North total minus South total.",
      "Quan sát thứ nhất và thứ ba thuộc nhóm Bắc; quan sát thứ hai thuộc nhóm Nam. Bỏ các giá trị đánh dấu âm. In tổng nhóm Bắc trừ tổng nhóm Nam.",
    ],
    review: [
      "Test a case where North is zero and the later North row is missing. The difference may be negative, even though the retained observations are nonnegative.",
      "Thử trường hợp giá trị nhóm Bắc bằng 0 và hàng Bắc tiếp theo bị thiếu. Hiệu có thể âm dù những quan sát được giữ lại đều không âm.",
    ],
    extra: [
      `## Compare in a local pandas notebook\nFilter the invalid marker before grouping; name the value column to specify what should be summed.\n${py("import pandas as pd\n\nrows = pd.DataFrame({'group': ['N', 'S', 'N'], 'value': [18, 22, -1]})\ntotals = rows[rows['value'] >= 0].groupby('group')['value'].sum()\nprint(totals.get('N', 0) - totals.get('S', 0))")}\n${output("-4")}\nRead [pandas: Group by](https://pandas.pydata.org/pandas-docs/stable/user_guide/groupby.html).`,
      `## So sánh trong notebook pandas cục bộ\nLọc các giá trị không hợp lệ trước khi phân nhóm; chỉ định rõ cột cần tính tổng.\n${py("import pandas as pd\n\nrows = pd.DataFrame({'group': ['N', 'S', 'N'], 'value': [18, 22, -1]})\ntotals = rows[rows['value'] >= 0].groupby('group')['value'].sum()\nprint(totals.get('N', 0) - totals.get('S', 0))")}\n${output("-4")}\nXem [tài liệu phân nhóm của pandas](https://pandas.pydata.org/pandas-docs/stable/user_guide/groupby.html).`,
    ],
  },
  {
    key: "audit",
    title: [
      "audit an average before publishing it",
      "kiểm tra số trung bình trước khi báo cáo",
    ],
    context: [
      "A dashboard should state which rows contribute to the numerator and denominator. In this toy report, -1 is missing, zero is valid, and all measurements are integer units.",
      "Báo cáo cần nêu rõ hàng nào góp vào tử số và mẫu số. Trong báo cáo mẫu này, -1 là thiếu, 0 là hợp lệ và mọi phép đo tính bằng đơn vị nguyên.",
    ],
    vars: ["one", "two", "three"],
    cases: (i) => [
      i % 4 === 0 ? -1 : 6 + i * 3,
      i % 3 === 0 ? -1 : i * 5,
      i % 2 === 0 ? -1 : 10 + i,
    ],
    boundary: [0, 6, -1],
    stages: [
      {
        code: "values = [one, two, three]\nprint(sum(x != -1 for x in values))",
        solve: (...a) => a.filter((x) => x !== -1).length,
        explain: [
          "Count measured rows, not the total row count. Report this denominator so users can see when the average summarizes only a small sample.",
          "Đếm số hàng có phép đo, không đếm tổng số hàng. Báo cáo mẫu số để người đọc biết khi giá trị trung bình chỉ dựa trên ít quan sát.",
        ],
      },
      {
        code: "values = [one, two, three]\nprint(sum(x for x in values if x != -1))",
        solve: (...a) => a.filter((x) => x !== -1).reduce((x, y) => x + y, 0),
        explain: [
          "Exclude the sentinel from the numerator as well. Treating missing values as zeros changes the meaning of later statistics.",
          "Bỏ giá trị đánh dấu khỏi cả tử số. Coi dữ liệu thiếu là 0 làm thay đổi ý nghĩa của thống kê sau đó.",
        ],
      },
      {
        code: "kept = [x for x in [one, two, three] if x != -1]\nif len(kept) < 2:\n    print(-1)\nelse:\n    print(sum(kept) // len(kept))",
        solve: (...a) => {
          const kept = a.filter((x) => x !== -1);
          return kept.length < 2
            ? -1
            : Math.floor(kept.reduce((x, y) => x + y, 0) / kept.length);
        },
        explain: [
          "This reporting contract suppresses a metric if fewer than two rows have data. Otherwise divide by the count of retained rows and round down deliberately. The cutoff is a teaching example, not a statistical rule.",
          "Quy ước này không công bố chỉ số khi có dưới hai hàng có dữ liệu. Nếu đủ, chia cho số hàng được giữ và chủ động làm tròn xuống. Ngưỡng hai hàng chỉ để minh họa, không phải quy tắc thống kê.",
        ],
      },
    ],
    labGoal: [
      "Exclude -1 markers. Print -1 if fewer than two values remain; otherwise print their mean rounded down to an integer.",
      "Bỏ các giá trị đánh dấu -1. In -1 nếu còn dưới hai giá trị; nếu không, in trung bình đã làm tròn xuống số nguyên.",
    ],
    review: [
      "Try a valid zero alongside one nonzero and one missing row. The denominator is two, not one or three. Then try only one measured row: reporting a number there would violate the stated contract.",
      "Thử một số 0 hợp lệ cùng một số khác 0 và một hàng thiếu. Mẫu số là hai, không phải một hay ba. Thử tiếp khi chỉ có một hàng có dữ liệu: báo cáo một giá trị trong trường hợp đó sẽ vi phạm quy ước.",
    ],
    extra: [
      "In a local notebook, repeat the case with pandas. Replace the sentinel with a missing value and compare count() to the physical row count. Read [pandas: Working with missing data](https://pandas.pydata.org/pandas-docs/stable/user_guide/missing_data.html).",
      "Trong notebook cục bộ, làm lại ví dụ bằng pandas. Đổi giá trị đánh dấu thành giá trị thiếu và so sánh count() với tổng số hàng. Xem [tài liệu xử lý dữ liệu thiếu của pandas](https://pandas.pydata.org/pandas-docs/stable/user_guide/missing_data.html).",
    ],
  },
];
