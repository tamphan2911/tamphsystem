import { pair as p, topic as t } from "./model";
import type { Studio } from "./model";

type Labels = Parameters<typeof t>[3];
type Calc = Studio["calculate"];
function task(
  id: string,
  en: string,
  vi: string,
  definition: ReturnType<typeof p>,
  enLabels: Labels,
  viLabels: Labels,
  rule: ReturnType<typeof p>,
  cases: Studio["examples"],
  insight: ReturnType<typeof p>,
  code: string,
  solve: Calc,
  notebook?: string,
) {
  return t(
    `ds-${id}`,
    p(en, vi),
    definition,
    enLabels,
    viLabels,
    rule,
    cases,
    insight,
    solve,
    code,
    notebook,
  );
}

export const scienceStudios = [
  [
    task(
      "grain",
      "Row grain and repeated entities",
      "Cấp quan sát và thực thể lặp lại",
      p(
        "Grain answers what one row represents. In a purchases table, one buyer can have multiple rows; an order count is not a buyer count.",
        "Cấp quan sát trả lời mỗi hàng đại diện cho điều gì. Trong bảng giao dịch, một người mua có thể có nhiều hàng; đếm đơn không phải đếm người.",
      ),
      [
        "Buyer ID on row 1",
        "Buyer ID on row 2",
        "Buyer ID on row 3",
        "Distinct buyers",
      ],
      [
        "Mã người mua hàng 1",
        "Mã người mua hàng 2",
        "Mã người mua hàng 3",
        "Số người mua phân biệt",
      ],
      p(
        "Build a set from the three buyer IDs and report its size.",
        "Tạo tập hợp từ ba mã người mua và đếm phần tử.",
      ),
      [
        [
          p("Two orders by the same buyer", "Hai đơn cùng người mua"),
          [101, 101, 202],
        ],
        [
          p("All orders from one buyer", "Mọi đơn từ một người"),
          [101, 101, 101],
        ],
        [p("Three buyers", "Ba người mua"), [102, 104, 106]],
      ],
      p(
        "Repeated buyers are not necessarily duplicate order rows. Use the order key to check transaction duplication.",
        "Người mua lặp không đồng nghĩa trùng đơn. Hãy dùng khóa đơn để kiểm tra giao dịch lặp.",
      ),
      "answer = len({a, b, c})",
      (...v) => new Set(v).size,
    ),
    task(
      "parse",
      "Parsing blank and zero values",
      "Đọc giá trị trống và số 0",
      p(
        "Parsing turns text into data with explicit types. A zero count can be valid. A missing marker represents a value that was not observed.",
        "Phân tích cú pháp đổi chuỗi thành kiểu dữ liệu rõ ràng. Đếm được 0 vẫn có thể hợp lệ. Dấu thiếu đại diện cho giá trị chưa quan sát.",
      ),
      [
        "Monday readings",
        "Tuesday readings",
        "Wednesday readings",
        "Days with reported readings",
      ],
      ["Số đo thứ Hai", "Số đo thứ Ba", "Số đo thứ Tư", "Số ngày có báo cáo"],
      p(
        "Use -999 as the agreed missing marker. Count all reported days, including genuine zeros.",
        "Dùng -999 làm mã thiếu đã quy ước. Đếm mọi ngày có báo cáo, kể cả ngày có giá trị 0.",
      ),
      [
        [p("A valid zero", "Một số 0 hợp lệ"), [0, -999, 4]],
        [p("Sensor repaired", "Đã sửa cảm biến"), [0, 2, 4]],
        [p("All days missing", "Thiếu cả ba ngày"), [-999, -999, -999]],
      ],
      p(
        "Filter missing markers explicitly. Using if value would drop a legitimate zero but retain -999.",
        "Lọc mã thiếu rõ ràng. Dùng if value sẽ bỏ số 0 hợp lệ nhưng giữ -999.",
      ),
      "answer = sum(value != -999 for value in [a, b, c])",
      (...v) => v.filter((x) => x !== -999).length,
    ),
    task(
      "constraints",
      "Audit a valid range with inclusive bounds",
      "Kiểm tra miền hợp lệ gồm cả biên",
      p(
        "A domain constraint describes values that can occur. An integer questionnaire score must be in 1–5; a value outside this range should be flagged rather than silently replaced.",
        "Ràng buộc miền mô tả giá trị có thể xảy ra. Điểm khảo sát nguyên phải thuộc 1–5; giá trị ngoài miền cần gắn cờ, không tự ý thay.",
      ),
      ["Response A", "Response B", "Response C", "Out-of-range responses"],
      ["Trả lời A", "Trả lời B", "Trả lời C", "Số trả lời ngoài miền"],
      p(
        "Count scores strictly below 1 or strictly above 5.",
        "Đếm điểm nhỏ hơn 1 hoặc lớn hơn 5.",
      ),
      [
        [p("Endpoints are valid", "Điểm biên hợp lệ"), [1, 3, 5]],
        [p("One impossible score", "Một điểm không thể có"), [1, 3, 6]],
        [p("Import errors", "Lỗi nhập"), [0, 8, 2]],
      ],
      p(
        "A valid range check cannot spot a 4 that was supposed to be a 5. Compare with source records when the stakes are high.",
        "Kiểm tra miền không phát hiện điểm 4 lẽ ra là 5. Hãy đối chiếu nguồn khi sai sót có hậu quả lớn.",
      ),
      "answer = sum(not 1 <= score <= 5 for score in [a, b, c])",
      (...v) => v.filter((x) => x < 1 || x > 5).length,
    ),
    task(
      "signed-gap",
      "Difference, magnitude, and sign",
      "Chênh lệch, độ lớn và dấu",
      p(
        "A reconciliation compares observations with an expected value. A signed gap tells you which side is larger; an absolute gap describes how far apart they are.",
        "Đối chiếu so số quan sát với số kỳ vọng. Chênh có dấu cho biết bên nào lớn hơn; chênh tuyệt đối cho biết khoảng cách.",
      ),
      [
        "Morning blocks",
        "Afternoon blocks",
        "Expected blocks",
        "Absolute reconciliation gap",
      ],
      [
        "Số lô sáng",
        "Số lô chiều",
        "Số lô kỳ vọng",
        "Chênh đối chiếu tuyệt đối",
      ],
      p(
        "Combine the two observed counts, subtract the expected count and take the absolute value.",
        "Cộng hai số quan sát, trừ số kỳ vọng rồi lấy trị tuyệt đối.",
      ),
      [
        [p("Two extra blocks", "Thừa hai lô"), [12, 8, 18]],
        [p("Two missing blocks", "Thiếu hai lô"), [12, 8, 22]],
        [p("Exact match", "Khớp hoàn toàn"), [17, 9, 26]],
      ],
      p(
        "Positive and negative discrepancies of the same size have the same absolute gap. Retain the signed residual in an investigation report.",
        "Chênh dương và âm cùng độ lớn có cùng trị tuyệt đối. Hãy giữ phần dư có dấu trong báo cáo điều tra.",
      ),
      "answer = abs(a + b - c)",
      (a, b, c) => Math.abs(a + b - c),
    ),
    task(
      "coverage",
      "Coverage and its denominator",
      "Độ bao phủ và mẫu số",
      p(
        "Coverage is the share of eligible records present in a dataset. The denominator comes from an independent eligibility frame, not from the observed records alone.",
        "Độ bao phủ là tỷ lệ bản ghi đủ điều kiện xuất hiện trong bộ dữ liệu. Mẫu số lấy từ khung đối tượng độc lập, không chỉ các bản ghi quan sát.",
      ),
      [
        "Eligible units",
        "Recorded units",
        "Ineligible rows within recorded count",
        "Coverage (%)",
      ],
      [
        "Đơn vị đủ điều kiện",
        "Đơn vị ghi nhận",
        "Hàng không đủ điều kiện trong số ghi nhận",
        "Độ bao phủ (%)",
      ],
      p(
        "Subtract ineligible rows and divide by the eligible count; multiply by 100. Assume the recorded units are distinct and the frame contains at least one unit.",
        "Trừ hàng không đủ điều kiện rồi chia cho số đủ điều kiện; nhân 100. Giả sử các đơn vị ghi nhận phân biệt và khung có ít nhất một đơn vị.",
      ),
      [
        [p("Inventory check", "Kiểm kho"), [80, 72, 0]],
        [p("Out-of-scope locations", "Có điểm ngoài phạm vi"), [80, 72, 8]],
        [p("Updated register", "Danh sách cập nhật"), [125, 105, 5]],
      ],
      p(
        "Coverage and accuracy are different. A complete extract can still contain incorrect values.",
        "Độ bao phủ và độ chính xác khác nhau. Tệp đủ vẫn có thể có giá trị sai.",
      ),
      "answer = 100 * (b - c) / a",
      (a, b, c) => (100 * (b - c)) / a,
    ),
    task(
      "quantiles",
      "Median versus an extreme reading",
      "Trung vị và một số đo cực đoan",
      p(
        "The median is the middle ordered observation for an odd sample. Its resistance to one extreme reading is useful in a quick profile.",
        "Trung vị là quan sát giữa sau sắp xếp với mẫu lẻ. Trung vị ít bị một giá trị cực đoan chi phối nên hữu ích khi khảo sát nhanh.",
      ),
      ["Duration 1", "Duration 2", "Duration 3", "Median (minutes)"],
      ["Thời lượng 1", "Thời lượng 2", "Thời lượng 3", "Trung vị (phút)"],
      p(
        "Sort the three durations and select the second observation. Retain repeated values.",
        "Sắp xếp ba thời lượng và lấy quan sát thứ hai. Giữ các giá trị lặp.",
      ),
      [
        [p("Routine tickets", "Phiếu hỗ trợ thường"), [5, 8, 11]],
        [p("One stalled ticket", "Một phiếu bị treo"), [5, 8, 950]],
        [p("A new queue", "Hàng đợi mới"), [36, 18, 18]],
      ],
      p(
        "The second scenario has the same median, but a service-level report still needs a measure of long waits.",
        "Kịch bản hai có cùng trung vị, nhưng báo cáo dịch vụ vẫn cần chỉ tiêu về thời gian chờ dài.",
      ),
      "answer = sorted([a, b, c])[1]",
      (...v) => v.sort((a, b) => a - b)[1]!,
    ),
  ],
  [
    task(
      "shape",
      "Array shape and reshaping constraints",
      "Hình dạng mảng và điều kiện đổi chiều",
      p(
        "An array’s shape specifies the length along each axis. For a reshape without copying or deleting values, the product of the new dimensions must equal the original element count.",
        "Hình dạng mảng cho biết độ dài mỗi trục. Đổi chiều mà không thêm bớt dữ liệu đòi hỏi tích chiều mới bằng số phần tử ban đầu.",
      ),
      [
        "Original rows",
        "Columns per row",
        "Desired columns",
        "Complete new rows, or -1 if incompatible",
      ],
      [
        "Hàng ban đầu",
        "Cột mỗi hàng",
        "Số cột mới",
        "Số hàng mới đầy đủ, hoặc -1 nếu không tương thích",
      ],
      p(
        "Compute rows × columns. If the desired positive width divides that count exactly, give the quotient. Otherwise return -1.",
        "Tính hàng × cột. Nếu số cột mới dương chia hết số phần tử, lấy thương. Nếu không, trả -1.",
      ),
      [
        [p("Twelve cells, width four", "Mười hai ô, rộng bốn"), [3, 4, 4]],
        [p("Incompatible reshape", "Đổi chiều không hợp lệ"), [3, 4, 5]],
        [p("Flatten to a single column", "Đổi sang một cột"), [2, 7, 1]],
      ],
      p(
        "The shape alone says nothing about what a row means. A reshape can destroy the mapping between customers and months.",
        "Chỉ biết hình dạng không biết hàng đại diện cho gì. Đổi chiều có thể làm mất ánh xạ giữa khách hàng và tháng.",
      ),
      "size = a * b\nanswer = size // c if size % c == 0 else -1",
      (a, b, c) => ((a * b) % c === 0 ? (a * b) / c : -1),
      "import numpy as np\n\nvalues = np.arange(12).reshape(3, 4)\nprint(values.reshape(4, 3).shape)",
    ),
    task(
      "axis",
      "Axis reductions preserve the other dimension",
      "Phép rút gọn theo trục giữ chiều còn lại",
      p(
        "A reduction summarizes cells along one axis. In a 2-D sales array with stores on rows, sum(axis=0) combines stores and leaves one total per day.",
        "Phép rút gọn tổng hợp ô dọc một trục. Trong mảng doanh số có cửa hàng theo hàng, sum(axis=0) gộp cửa hàng, giữ một tổng mỗi ngày.",
      ),
      [
        "Store A on Monday",
        "Store B on Monday",
        "Store C on Monday",
        "Monday column total",
      ],
      [
        "Cửa hàng A thứ Hai",
        "Cửa hàng B thứ Hai",
        "Cửa hàng C thứ Hai",
        "Tổng cột thứ Hai",
      ],
      p(
        "Sum all store values for Monday only. In a matrix, this is element 0 of the column totals computed with axis=0.",
        "Cộng mọi giá trị của thứ Hai. Với ma trận, đây là phần tử 0 của tổng các cột tính bằng axis=0.",
      ),
      [
        [p("Ordinary Monday", "Thứ Hai bình thường"), [14, 18, 21]],
        [p("Store B closed", "Cửa hàng B đóng"), [14, 0, 21]],
        [p("Promotional Monday", "Thứ Hai khuyến mại"), [31, 27, 15]],
      ],
      p(
        "Do not mix the Monday total across stores with the weekly total for a single store. They answer different questions.",
        "Không nhầm tổng thứ Hai qua nhiều cửa hàng với tổng tuần một cửa hàng. Hai số trả lời hai câu hỏi khác nhau.",
      ),
      "answer = sum([a, b, c])",
      (a, b, c) => a + b + c,
      "import numpy as np\n\nsales = np.array([[14, 10], [18, 9], [21, 13]])\nprint(sales.sum(axis=0)[0])",
    ),
    task(
      "mask-boundary",
      "A joint mask with two endpoints",
      "Mặt nạ kết hợp hai điểm biên",
      p(
        "A joint mask retains an observation only when all required tests are true. In NumPy, combine parenthesized array comparisons with & rather than Python's scalar and.",
        "Mặt nạ kết hợp chỉ giữ quan sát khi mọi điều kiện đúng. Trong NumPy, đặt so sánh mảng trong ngoặc và ghép bằng &, không dùng and vô hướng.",
      ),
      [
        "Observed reading",
        "Lower limit",
        "Upper limit",
        "Retained? (1 yes, 0 no)",
      ],
      ["Số đo", "Cận dưới", "Cận trên", "Được giữ? (1 có, 0 không)"],
      p(
        "Return 1 if the lower limit is at most the reading and the reading is strictly below the upper limit. Return 0 otherwise.",
        "Trả 1 nếu số đo không nhỏ hơn cận dưới và nhỏ hơn hẳn cận trên. Trả 0 nếu không.",
      ),
      [
        [p("At the included endpoint", "Tại mút được lấy"), [10, 10, 30]],
        [p("At the excluded endpoint", "Tại mút không lấy"), [30, 10, 30]],
        [p("Interior reading", "Số đo bên trong"), [18, 10, 30]],
      ],
      p(
        "A half-open interval lets adjacent bins meet without counting the boundary twice.",
        "Khoảng nửa mở cho phép các nhóm kề nhau mà không đếm điểm biên hai lần.",
      ),
      "answer = int(b <= a < c)",
      (a, b, c) => Number(b <= a && a < c),
      "import numpy as np\n\nvalues = np.array([9, 10, 29, 30])\nprint(values[(10 <= values) & (values < 30)])",
    ),
    task(
      "broadcast",
      "Broadcast one calibration offset",
      "Phát rộng một độ lệch hiệu chuẩn",
      p(
        "Broadcasting applies a compatible scalar or small array to many elements without writing a Python loop. In calibration, a constant offset corrects a shifted instrument zero.",
        "Phát rộng áp dụng số vô hướng hoặc mảng nhỏ tương thích lên nhiều phần tử mà không viết vòng lặp Python. Độ lệch hiệu chuẩn điều chỉnh điểm 0 bị trôi.",
      ),
      [
        "Raw reading 1",
        "Raw reading 2",
        "Offset to subtract",
        "Corrected pair total",
      ],
      [
        "Số đo thô 1",
        "Số đo thô 2",
        "Độ lệch cần trừ",
        "Tổng cặp sau hiệu chuẩn",
      ],
      p(
        "Subtract the offset from each of the two readings, then add the corrected readings.",
        "Trừ độ lệch ở từng số đo trong cặp rồi cộng hai số đã sửa.",
      ),
      [
        [p("Instrument offset +2", "Máy lệch +2"), [22, 28, 2]],
        [p("No offset", "Không lệch"), [22, 28, 0]],
        [p("Negative offset", "Độ lệch âm"), [12, 16, -3]],
      ],
      p(
        "Subtracting the offset once from the total corrects only one element. A constant offset leaves the difference between readings unchanged.",
        "Chỉ trừ một lần khỏi tổng thì mới sửa một phần tử. Độ lệch chung không thay đổi chênh lệch giữa hai số đo.",
      ),
      "answer = (a - c) + (b - c)",
      (a, b, c) => a + b - 2 * c,
      "import numpy as np\n\nraw = np.array([22, 28])\nprint((raw - 2).sum())",
    ),
    task(
      "clipping",
      "Clip tails without deleting rows",
      "Chặn giá trị cực trị mà không xóa hàng",
      p(
        "Clipping replaces values above or below chosen bounds with the bounds. It preserves array length and row alignment; filtering instead discards rows.",
        "Chặn thay giá trị vượt cận bằng chính cận. Phép này giữ độ dài và căn hàng; lọc thì loại hàng.",
      ),
      [
        "Value 1",
        "Value 2",
        "Upper cap (positive)",
        "Sum after clipping to [0, cap]",
      ],
      ["Giá trị 1", "Giá trị 2", "Trần dương", "Tổng sau chặn trong [0, trần]"],
      p(
        "Replace each negative value by 0 and each value greater than the cap by the cap. Sum the resulting pair.",
        "Thay số âm bằng 0 và số vượt trần bằng mức trần. Cộng cặp kết quả.",
      ),
      [
        [p("Outlier at the high end", "Ngoại lệ ở đầu cao"), [15, 120, 60]],
        [p("Cap raised", "Nâng trần"), [15, 120, 100]],
        [p("Negative reading", "Số đo âm"), [-12, 38, 30]],
      ],
      p(
        "Clipping changes statistics and should be disclosed. Keep the raw values and record which values were clipped.",
        "Chặn làm thay đổi thống kê và cần công bố. Hãy giữ dữ liệu thô và ghi giá trị nào bị chặn.",
      ),
      "answer = sum(min(c, max(0, x)) for x in [a, b])",
      (a, b, c) => [a, b].reduce((s, x) => s + Math.min(c, Math.max(0, x)), 0),
      "import numpy as np\n\nprint(np.clip(np.array([15, 120]), 0, 60).sum())",
    ),
    task(
      "nan-mean",
      "A mean with missing values",
      "Giá trị trung bình khi có số liệu thiếu",
      p(
        "A missing observation should not automatically contribute zero. NumPy nanmean ignores NaNs in both the sum and denominator. A dataset with no observed values does not have a measured mean.",
        "Quan sát thiếu không tự động góp số 0. NumPy nanmean bỏ NaN ở cả tử và mẫu. Bộ dữ liệu không có quan sát thì không có trung bình đo được.",
      ),
      ["Reading 1", "Reading 2", "Reading 3", "Mean of reported readings"],
      ["Số đo 1", "Số đo 2", "Số đo 3", "Trung bình các số đã báo cáo"],
      p(
        "Discard -99. Average the remaining values, including zero. For this practice only, use -1 when no values remain.",
        "Loại -99. Lấy trung bình phần còn lại, kể cả 0. Riêng bài này, dùng -1 nếu không còn giá trị.",
      ),
      [
        [p("One missing result", "Thiếu một kết quả"), [0, 12, -99]],
        [p("Third result recovered", "Khôi phục số đo thứ ba"), [0, 12, 15]],
        [p("No observations", "Không có quan sát"), [-99, -99, -99]],
      ],
      p(
        "The -1 convention is for the lab interface. In analysis, show the observation count and keep an undefined value distinct from a real number.",
        "Quy ước -1 dùng cho giao diện bài tập. Khi phân tích, hiển thị số quan sát và phân biệt giá trị chưa xác định với số thật.",
      ),
      "present = [x for x in [a, b, c] if x != -99]\nanswer = sum(present) / len(present) if present else -1",
      (...v) => {
        const z = v.filter((x) => x !== -99);
        return z.length ? z.reduce((s, x) => s + x, 0) / z.length : -1;
      },
      "import numpy as np\n\nreadings = np.array([0.0, 12.0, np.nan])\nprint(np.nanmean(readings))",
    ),
  ],
  [
    task(
      "group-count",
      "Count rows versus count known values",
      "Đếm hàng và đếm giá trị đã biết",
      p(
        "Group size includes every row. Counting a field within a group typically excludes missing values. Report both when completeness varies across groups.",
        "Kích thước nhóm gồm mọi hàng. Đếm một cột trong nhóm thường loại giá trị thiếu. Báo cả hai nếu độ đầy đủ khác giữa các nhóm.",
      ),
      [
        "Rows in branch",
        "Rows missing amount",
        "Rows missing other fields only",
        "Nonmissing amounts in branch",
      ],
      [
        "Số hàng chi nhánh",
        "Hàng thiếu số tiền",
        "Hàng chỉ thiếu trường khác",
        "Số tiền có dữ liệu tại chi nhánh",
      ],
      p(
        "Subtract only rows missing amount from group size. A missing note is not a missing amount.",
        "Chỉ trừ hàng thiếu số tiền khỏi kích thước nhóm. Thiếu ghi chú không phải thiếu số tiền.",
      ),
      [
        [
          p("Branch with missing amounts", "Chi nhánh thiếu số tiền"),
          [40, 6, 2],
        ],
        [
          p("Notes missing, amounts present", "Thiếu ghi chú, đủ số tiền"),
          [40, 0, 8],
        ],
        [p("Smaller branch", "Chi nhánh nhỏ hơn"), [14, 3, 5]],
      ],
      p(
        "In pandas, groupby().size() and groupby()[column].count() are interchangeable only for a fully populated column.",
        "Trong pandas, groupby().size() và groupby()[column].count() chỉ cho cùng kết quả nếu cột đầy đủ.",
      ),
      "answer = a - b",
      (a, b) => a - b,
      'import pandas as pd\n\ndf = pd.DataFrame({"branch": ["A", "A", "A"], "amount": [0, None, 20]})\nprint(df.groupby("branch")["amount"].count())',
    ),
    task(
      "join-fanout",
      "Join cardinality and fanout",
      "Lực lượng phép nối và số hàng nhân lên",
      p(
        "Key cardinality describes how many rows share a join key. Joining two tables with repeats on both sides pairs every matching left row with every matching right row.",
        "Lực lượng khóa mô tả có bao nhiêu hàng cùng khóa nối. Nối hai bảng đều lặp khóa sẽ ghép mỗi hàng trái với mọi hàng phải cùng khóa.",
      ),
      [
        "Left rows for key X",
        "Right rows for key X",
        "Other matched rows",
        "Inner-join output rows",
      ],
      [
        "Hàng trái khóa X",
        "Hàng phải khóa X",
        "Hàng khớp ở khóa khác",
        "Số hàng sau nối trong",
      ],
      p(
        "Multiply left by right for key X, then add the already counted matches from other keys.",
        "Nhân số hàng trái với số hàng phải ở X rồi cộng các khớp khóa khác đã đếm.",
      ),
      [
        [p("Unique lookup", "Bảng tra khóa duy nhất"), [5, 1, 3]],
        [p("Lookup key duplicated", "Khóa bảng tra bị lặp"), [5, 4, 3]],
        [p("Unmatched key X", "Khóa X không khớp"), [9, 0, 4]],
      ],
      p(
        "Unexpected fanout can inflate totals. Declare validate='many_to_one' on a pandas merge when the lookup key should be unique.",
        "Hàng tăng ngoài dự kiến có thể làm phồng tổng. Dùng validate='many_to_one' khi khóa bảng tra phải duy nhất.",
      ),
      "answer = a * b + c",
      (a, b, c) => a * b + c,
      'import pandas as pd\n\nleft = pd.DataFrame({"key": ["X"] * 5})\nright = pd.DataFrame({"key": ["X"] * 4})\nprint(len(left.merge(right, on="key")))',
    ),
    task(
      "weighted-groups",
      "Combine group summaries correctly",
      "Gộp thống kê nhóm đúng cách",
      p(
        "A mean per group is calculated at group grain. Averaging group means without weights answers a different question from the mean across all individuals.",
        "Trung bình nhóm tính ở cấp nhóm. Lấy trung bình đều các trung bình nhóm trả lời câu hỏi khác so với trung bình trên mọi cá nhân.",
      ),
      [
        "Group A count (mean = 20)",
        "Group B count (mean = 50)",
        "Group C count (mean = 80)",
        "Overall individual mean",
      ],
      [
        "Cỡ nhóm A (trung bình = 20)",
        "Cỡ nhóm B (trung bình = 50)",
        "Cỡ nhóm C (trung bình = 80)",
        "Trung bình chung theo cá nhân",
      ],
      p(
        "Multiply each mean by its group size, sum the three products, then divide by the total count. At least one group has observations.",
        "Nhân từng trung bình với cỡ nhóm, cộng ba tích rồi chia cho tổng số quan sát. Có ít nhất một nhóm có quan sát.",
      ),
      [
        [p("Balanced branches", "Chi nhánh cân bằng"), [10, 10, 10]],
        [
          p("More customers in group A", "Nhiều khách hơn ở nhóm A"),
          [40, 10, 10],
        ],
        [p("Unequal sample", "Mẫu không đều"), [8, 3, 9]],
      ],
      p(
        "Storing counts and sums allows exact recombination. A published mean alone loses information needed for aggregation.",
        "Lưu số đếm và tổng giúp gộp chính xác. Chỉ giữ trung bình đã công bố làm mất thông tin cần để tổng hợp.",
      ),
      "answer = (20*a + 50*b + 80*c) / (a+b+c)",
      (a, b, c) => (20 * a + 50 * b + 80 * c) / (a + b + c),
    ),
    task(
      "pivot",
      "Summarize repeated pivot cells",
      "Tổng hợp ô lặp trong bảng xoay",
      p(
        "A pivot maps row and column keys to cells. When several source rows share both keys, decide which aggregation is appropriate before reshaping.",
        "Bảng xoay ánh xạ khóa hàng và cột vào ô. Khi nhiều hàng nguồn chung cả hai khóa, chọn phép tổng hợp phù hợp trước khi đổi dạng.",
      ),
      [
        "Sales in target cell",
        "Refunds in target cell",
        "Sales in another cell",
        "Net sales in target cell",
      ],
      [
        "Doanh thu ô đích",
        "Hoàn tiền ô đích",
        "Doanh thu ô khác",
        "Doanh thu ròng ô đích",
      ],
      p(
        "Net the sales and refunds only within the target cell. Ignore the sales belonging to another row or column key.",
        "Lấy doanh thu trừ hoàn tiền chỉ trong ô đích. Bỏ doanh thu thuộc khóa hàng hoặc cột khác.",
      ),
      [
        [p("A store-month cell", "Ô cửa hàng-tháng"), [100, 25, 80]],
        [p("Higher refunds", "Hoàn tiền cao"), [100, 75, 80]],
        [p("Refund-heavy month", "Tháng hoàn tiền nhiều"), [55, 70, 120]],
      ],
      p(
        "pandas pivot requires unique key pairs. Use pivot_table with an explicit sum when multiple transactions legitimately belong to a cell.",
        "pivot của pandas yêu cầu cặp khóa duy nhất. Dùng pivot_table với tổng rõ ràng khi một ô hợp lệ có nhiều giao dịch.",
      ),
      "answer = a - b",
      (a, b) => a - b,
      'import pandas as pd\n\ndf = pd.DataFrame({"store": ["A", "A", "B"], "month": [1, 1, 1], "net": [100, -25, 80]})\nprint(df.pivot_table(index="store", columns="month", values="net", aggfunc="sum"))',
    ),
    task(
      "unique-keys",
      "Audit duplicate key excess",
      "Kiểm tra số hàng dư do trùng khóa",
      p(
        "A primary key is meant to identify each record uniquely. An excess-duplicate count measures how many rows would have to be removed to leave one per key; it does not decide which rows to keep.",
        "Khóa chính nhằm nhận diện duy nhất từng bản ghi. Số hàng trùng dư đo số cần bỏ để giữ một hàng mỗi khóa; không quyết định giữ hàng nào.",
      ),
      [
        "Rows for ID 1",
        "Rows for ID 2",
        "Rows for ID 3",
        "Rows beyond the first per ID",
      ],
      [
        "Hàng mã 1",
        "Hàng mã 2",
        "Hàng mã 3",
        "Số hàng thừa sau hàng đầu mỗi mã",
      ],
      p(
        "For each key, count all rows after the first, with zero excess for an absent key. Add across the three keys.",
        "Với mỗi khóa, đếm hàng sau hàng đầu; khóa vắng có số dư bằng 0. Cộng qua ba khóa.",
      ),
      [
        [p("One duplicated key", "Một khóa trùng"), [3, 1, 1]],
        [p("A missing ID", "Thiếu một mã"), [3, 0, 1]],
        [p("Two duplicated keys", "Hai khóa trùng"), [4, 2, 1]],
      ],
      p(
        "Flag duplicate rows for review before deletion. The later row could be a legitimate correction.",
        "Gắn cờ hàng trùng để kiểm tra trước khi xóa. Hàng sau có thể là bản sửa hợp lệ.",
      ),
      "answer = sum(max(0, n - 1) for n in [a, b, c])",
      (...v) => v.reduce((s, x) => s + Math.max(0, x - 1), 0),
      'import pandas as pd\n\nids = pd.Series([1, 1, 1, 2, 3])\nprint(ids.duplicated(keep="first").sum())',
    ),
    task(
      "derived-margin",
      "Derive a margin before grouping",
      "Tạo biến lãi gộp trước khi phân nhóm",
      p(
        "A derived column applies a consistent definition to every row. Gross profit is revenue minus cost; gross margin is that profit divided by revenue, not by cost.",
        "Cột dẫn xuất áp dụng định nghĩa nhất quán trên từng hàng. Lãi gộp là doanh thu trừ chi phí; tỷ suất lãi gộp chia cho doanh thu, không chia chi phí.",
      ),
      ["Units sold", "Price per unit", "Cost per unit", "Gross margin (%)"],
      [
        "Số lượng bán",
        "Giá bán đơn vị",
        "Chi phí đơn vị",
        "Tỷ suất lãi gộp (%)",
      ],
      p(
        "Compute unit count × price as revenue and unit count × cost as cost. Divide the difference by positive revenue and multiply by 100.",
        "Tính số lượng × giá là doanh thu và số lượng × chi phí đơn vị là chi phí. Chia chênh lệch cho doanh thu dương rồi nhân 100.",
      ),
      [
        [p("Standard price", "Giá thông thường"), [20, 50, 30]],
        [p("Twice the volume", "Gấp đôi lượng bán"), [40, 50, 30]],
        [p("Discount offered", "Có giảm giá"), [15, 40, 30]],
      ],
      p(
        "Volume alone does not change the margin when prices and costs per unit are constant. Group margins should use group total revenue as weights.",
        "Chỉ đổi lượng không làm đổi tỷ suất nếu giá và chi phí đơn vị không đổi. Gộp tỷ suất nên dùng tổng doanh thu mỗi nhóm làm trọng số.",
      ),
      "revenue = a * b\nanswer = 100 * (revenue - a * c) / revenue",
      (a, b, c) => (100 * (a * b - a * c)) / (a * b),
    ),
  ],
  [
    task(
      "drift",
      "Compare rates in percentage points",
      "So tỷ lệ bằng điểm phần trăm",
      p(
        "A percentage-point change subtracts two percentage rates. A relative percent change divides by the original rate first; they have different meanings.",
        "Thay đổi theo điểm phần trăm là hiệu hai tỷ lệ phần trăm. Thay đổi tương đối chia cho tỷ lệ ban đầu trước; hai khái niệm khác nhau.",
      ),
      [
        "New events",
        "New eligible observations",
        "Baseline rate (%)",
        "Change (percentage points)",
      ],
      [
        "Sự kiện mới",
        "Quan sát mới đủ điều kiện",
        "Tỷ lệ gốc (%)",
        "Thay đổi (điểm phần trăm)",
      ],
      p(
        "Divide new events by eligible observations, multiply by 100, then subtract the baseline percentage.",
        "Chia sự kiện mới cho quan sát đủ điều kiện, nhân 100 rồi trừ tỷ lệ gốc.",
      ),
      [
        [p("Same cohort definition", "Cùng định nghĩa đoàn hệ"), [24, 100, 20]],
        [p("Eligibility expanded", "Mở rộng diện đủ điều kiện"), [24, 120, 20]],
        [p("Rate declined", "Tỷ lệ giảm"), [30, 200, 22]],
      ],
      p(
        "Before attributing drift to behaviour, confirm that measurement rules and cut-off dates are consistent.",
        "Trước khi quy biến động cho hành vi, hãy kiểm tra quy tắc đo và mốc thời gian nhất quán.",
      ),
      "answer = 100 * a / b - c",
      (a, b, c) => (100 * a) / b - c,
    ),
    task(
      "event-grain",
      "Keep sparse conversion rates in context",
      "Đặt tỷ lệ chuyển đổi hiếm vào bối cảnh",
      p(
        "A conversion rate counts successes within an eligible cohort. Displaying a percentage without its count can make a small group look as stable as a large group.",
        "Tỷ lệ chuyển đổi đếm thành công trong đoàn hệ đủ điều kiện. Chỉ hiện phần trăm có thể khiến nhóm nhỏ trông ổn định như nhóm lớn.",
      ),
      [
        "Successful users",
        "Eligible users",
        "Visits (not users)",
        "Conversions per 1,000 users",
      ],
      [
        "Người thành công",
        "Người đủ điều kiện",
        "Lượt truy cập (không phải người)",
        "Chuyển đổi mỗi 1.000 người",
      ],
      p(
        "Divide successful users by eligible users and multiply by 1,000. Do not use visits as the denominator.",
        "Chia người thành công cho người đủ điều kiện rồi nhân 1.000. Không dùng lượt truy cập làm mẫu số.",
      ),
      [
        [p("Four successes", "Bốn thành công"), [4, 200, 410]],
        [p("More repeat visits", "Nhiều lượt lặp"), [4, 200, 1200]],
        [p("Small eligible cohort", "Đoàn hệ đủ điều kiện nhỏ"), [2, 25, 90]],
      ],
      p(
        "The first two rates agree because repeat visits did not change the number of eligible users.",
        "Hai tỷ lệ đầu bằng nhau vì lượt lặp không đổi số người đủ điều kiện.",
      ),
      "answer = 1000 * a / b",
      (a, b) => (1000 * a) / b,
    ),
    task(
      "flows",
      "Reconcile a cohort flow",
      "Đối chiếu luồng đoàn hệ",
      p(
        "A flow report accounts for eligible records across mutually exclusive outcomes. If every record is assigned exactly once, the opening count equals the sum of outcome counts.",
        "Báo cáo luồng đối chiếu các bản ghi đủ điều kiện qua các kết cục loại trừ nhau. Nếu mỗi bản ghi được gán đúng một lần, tổng ban đầu bằng tổng kết cục.",
      ),
      ["Eligible at opening", "Finished", "Withdrawn", "Still unaccounted for"],
      ["Đủ điều kiện ban đầu", "Hoàn thành", "Rút", "Chưa đối chiếu được"],
      p(
        "Subtract finished and withdrawn records from the opening count.",
        "Trừ số hoàn thành và đã rút khỏi tổng ban đầu.",
      ),
      [
        [p("Fully reconciled", "Đối chiếu đủ"), [60, 54, 6]],
        [p("Five unresolved", "Năm chưa rõ"), [60, 49, 6]],
        [p("Outcome counts overlap", "Số kết cục chồng lặp"), [50, 47, 8]],
      ],
      p(
        "A negative remainder cannot mean negative people. It flags inconsistent snapshots or double counting.",
        "Phần dư âm không phải số người âm. Đó là dấu hiệu ảnh chụp khác mốc hoặc đếm trùng.",
      ),
      "answer = a - b - c",
      (a, b, c) => a - b - c,
    ),
    task(
      "resolution",
      "Report the resolution of a rate",
      "Báo cáo độ phân giải của tỷ lệ",
      p(
        "With a fixed denominator, changing one binary outcome moves the rate by exactly 1/n. This step size is not a confidence interval, but reveals misleading display precision.",
        "Với mẫu số cố định, đổi một kết cục nhị phân làm tỷ lệ đổi đúng 1/n. Đây không phải khoảng tin cậy, nhưng cho thấy độ chính xác hiển thị gây hiểu nhầm.",
      ),
      [
        "Cohort size",
        "Outcomes reclassified",
        "Dashboard display decimals",
        "Smallest related movement (percentage points)",
      ],
      [
        "Cỡ đoàn hệ",
        "Kết cục được phân loại lại",
        "Số lẻ hiển thị",
        "Mức dịch chuyển (điểm phần trăm)",
      ],
      p(
        "Assume all reclassifications move the rate in the same direction. Divide their count by cohort size and multiply by 100; ignore display precision.",
        "Giả sử mọi phân loại lại đẩy tỷ lệ cùng chiều. Chia số phân loại lại cho cỡ đoàn hệ, nhân 100; không dùng số lẻ hiển thị.",
      ),
      [
        [p("One change in forty", "Một thay đổi trong bốn mươi"), [40, 1, 2]],
        [p("Larger sample", "Mẫu lớn hơn"), [200, 1, 2]],
        [p("Two corrections", "Hai lần sửa"), [80, 2, 3]],
      ],
      p(
        "Increasing decimal places creates no new observations. Show the numerator and denominator near the rate.",
        "Tăng số chữ số lẻ không tạo quan sát mới. Hiện tử số và mẫu số cạnh tỷ lệ.",
      ),
      "answer = 100 * b / a",
      (a, b) => (100 * b) / a,
    ),
    task(
      "missing-envelope",
      "Bound a rate when outcomes are missing",
      "Đặt cận cho tỷ lệ khi thiếu kết cục",
      p(
        "Sensitivity analysis asks how a result changes under different assumptions. Without knowing the missing outcomes, compute an envelope by assigning all unknown cases first to failure, then to success.",
        "Phân tích độ nhạy hỏi kết quả đổi ra sao theo giả định. Khi kết cục còn thiếu, lập khoảng bằng cách lần lượt gán tất cả trường hợp chưa biết là thất bại rồi thành công.",
      ),
      [
        "Known successes",
        "Known failures",
        "Unknown outcomes",
        "Width of feasible rates (percentage points)",
      ],
      [
        "Thành công đã biết",
        "Thất bại đã biết",
        "Kết cục chưa biết",
        "Độ rộng tỷ lệ khả dĩ (điểm phần trăm)",
      ],
      p(
        "Compute the all-fail and all-success percentages using the full cohort as denominator. Return upper minus lower.",
        "Tính phần trăm khi tất cả chưa biết thất bại và khi tất cả thành công, dùng mẫu số toàn đoàn hệ. Trả cận trên trừ cận dưới.",
      ),
      [
        [p("Mostly observed", "Phần lớn đã quan sát"), [55, 40, 5]],
        [p("Less follow-up", "Theo dõi ít hơn"), [55, 25, 20]],
        [p("Complete outcome capture", "Ghi đủ kết cục"), [66, 54, 0]],
      ],
      p(
        "This envelope shows uncertainty from missing outcomes, not sampling uncertainty. The envelope collapses when every outcome is known.",
        "Khoảng này mô tả bất định do thiếu kết cục, không phải do lấy mẫu. Khoảng co về một điểm khi biết mọi kết cục.",
      ),
      "total = a + b + c\nanswer = 100 * c / total",
      (a, b, c) => (100 * c) / (a + b + c),
    ),
    task(
      "outlier-impact",
      "Audit how one record moved a mean",
      "Kiểm tra một bản ghi làm đổi trung bình ra sao",
      p(
        "A deletion sensitivity check compares the full mean with the mean after excluding one record. It is a diagnostic, not an automatic reason to discard the record.",
        "Kiểm tra độ nhạy khi bỏ một bản ghi so trung bình đầy đủ với trung bình khi loại một hàng. Đây là chẩn đoán, không phải lý do tự động xóa.",
      ),
      [
        "Full sample size (> 1)",
        "Full sum",
        "Value under review",
        "Mean without the flagged record",
      ],
      [
        "Cỡ mẫu đầy đủ (> 1)",
        "Tổng đầy đủ",
        "Giá trị cần kiểm tra",
        "Trung bình khi bỏ bản ghi gắn cờ",
      ],
      p(
        "Remove one observation from the count and subtract its value from the numerator before dividing.",
        "Trừ một quan sát khỏi số đếm và trừ giá trị đó khỏi tử trước khi chia.",
      ),
      [
        [p("Unusual high value", "Giá trị cao bất thường"), [10, 235, 100]],
        [
          p("Ordinary value under review", "Xét một giá trị thông thường"),
          [10, 235, 19],
        ],
        [p("Short sample", "Mẫu ngắn"), [4, 84, 36]],
      ],
      p(
        "Removing an ordinary value can move a mean upward. Investigate why the record was flagged and report both versions where appropriate.",
        "Bỏ một giá trị bình thường có thể đẩy trung bình lên. Kiểm tra lý do gắn cờ và báo cả hai phiên bản khi phù hợp.",
      ),
      "answer = (b - c) / (a - 1)",
      (a, b, c) => (b - c) / (a - 1),
    ),
    task(
      "version-delta",
      "Separate version corrections from real change",
      "Tách chỉnh sửa phiên bản khỏi thay đổi thực",
      p(
        "A versioned dataset records which snapshot produced a report. Comparing an old snapshot with a revised one can reflect correction of measurement, not change in the population.",
        "Bộ dữ liệu có phiên bản ghi ảnh chụp tạo ra báo cáo. So tệp cũ với bản sửa có thể phản ánh chỉnh đo, không phải quần thể thay đổi.",
      ),
      [
        "Previously published count",
        "Late additions",
        "Records invalidated",
        "Revised count for the same period",
      ],
      [
        "Số công bố trước",
        "Bổ sung muộn",
        "Bản ghi bị hủy",
        "Số điều chỉnh cùng kỳ",
      ],
      p(
        "Add late eligible records to the previous count and subtract invalidated records from that previous count. Assume there is no overlap.",
        "Cộng bản ghi hợp lệ đến muộn vào số cũ rồi trừ bản ghi cũ bị hủy. Giả sử không chồng lặp.",
      ),
      [
        [
          p("Small net upward revision", "Điều chỉnh ròng tăng nhẹ"),
          [180, 12, 7],
        ],
        [p("Corrections offset", "Các sửa triệt tiêu"), [180, 7, 7]],
        [p("Revision downward", "Điều chỉnh giảm"), [240, 4, 18]],
      ],
      p(
        "Keep the original report and label the revised snapshot date. Do not plot the two versions as if they were consecutive periods.",
        "Giữ báo cáo gốc và ghi ngày ảnh chụp bản sửa. Không vẽ hai phiên bản như hai kỳ liên tiếp.",
      ),
      "answer = a + b - c",
      (a, b, c) => a + b - c,
    ),
    task(
      "relative-magnitude",
      "Choose an absolute or relative alert",
      "Chọn ngưỡng báo động tuyệt đối hay tương đối",
      p(
        "Relative tolerance scales with baseline volume. An absolute tolerance flags the same numeric deviation at any volume. Choosing one changes which cases an audit will prioritize.",
        "Dung sai tương đối đổi theo quy mô gốc. Dung sai tuyệt đối gắn cờ cùng độ lệch số ở mọi quy mô. Lựa chọn làm thay đổi trường hợp ưu tiên kiểm tra.",
      ),
      [
        "Expected positive count",
        "Observed count",
        "Relative tolerance (%)",
        "Alert? (1 yes, 0 no)",
      ],
      [
        "Số kỳ vọng dương",
        "Số quan sát",
        "Dung sai tương đối (%)",
        "Cảnh báo? (1 có, 0 không)",
      ],
      p(
        "Flag when the absolute count gap divided by expected count is strictly greater than tolerance / 100. Compare integer cross-products to avoid rounding near the boundary.",
        "Gắn cờ nếu chênh tuyệt đối chia số kỳ vọng lớn hơn dung sai / 100. So tích chéo nguyên để tránh làm tròn gần biên.",
      ),
      [
        [p("At the threshold", "Ngay ngưỡng"), [200, 210, 5]],
        [
          p("Same gap on a smaller base", "Cùng chênh trên nền nhỏ"),
          [100, 110, 5],
        ],
        [p("Unexpected decline", "Giảm bất ngờ"), [240, 204, 12]],
      ],
      p(
        "Zero baseline needs its own rule. Never divide by zero or treat a genuinely new event stream as a minor variation.",
        "Mức gốc 0 cần quy tắc riêng. Không chia cho 0 hay coi luồng sự kiện mới là dao động nhỏ.",
      ),
      "answer = int(100 * abs(b - a) > a * c)",
      (a, b, c) => Number(100 * Math.abs(b - a) > a * c),
    ),
    task(
      "privacy-cells",
      "Check complementary disclosure",
      "Kiểm tra tiết lộ từ ô bổ sung",
      p(
        "Suppressing one cell of a count table may not hide it if readers can subtract the visible cells from a published total. Complementary suppression hides additional related values.",
        "Ẩn một ô đếm có thể không giấu được nếu người đọc trừ các ô hiện khỏi tổng đã công bố. Ẩn bổ sung che thêm các giá trị liên quan.",
      ),
      [
        "Published total",
        "Published cell A",
        "Published cell B",
        "Recoverable suppressed count",
      ],
      [
        "Tổng công bố",
        "Ô A công bố",
        "Ô B công bố",
        "Số ô bị ẩn có thể suy ra",
      ],
      p(
        "Assume the total contains exactly three mutually exclusive cells. Subtract the two visible counts to infer the third.",
        "Giả sử tổng gồm đúng ba ô loại trừ nhau. Trừ hai số hiện để suy ra ô thứ ba.",
      ),
      [
        [p("Only one cell hidden", "Chỉ ẩn một ô"), [49, 24, 23]],
        [p("A larger hidden cell", "Ô ẩn lớn hơn"), [49, 20, 18]],
        [p("Exact complement", "Phần bù chính xác"), [71, 30, 38]],
      ],
      p(
        "This is a synthetic privacy exercise. If a cell is sensitive, check across all released tables and totals, not just the one table.",
        "Đây là bài quyền riêng tư với dữ liệu giả. Nếu một ô nhạy cảm, hãy kiểm tra tất cả bảng và tổng đã công bố, không chỉ một bảng.",
      ),
      "answer = a - b - c",
      (a, b, c) => a - b - c,
    ),
  ],
] as const;
