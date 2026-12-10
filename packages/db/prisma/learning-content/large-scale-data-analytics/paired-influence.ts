import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, outputFence, pythonFence } from "./contract";

export const pairedInfluenceCode = `from statistics import correlation

shipments = [
    ("001", 10, 25), ("002", 20, 30), ("003", 30, 35),
    ("004", 40, 40), ("005", 85, 8), ("006", 23, None),
]

def corr(pairs):
    if len(pairs) < 3:
        return None
    _, x, y = zip(*pairs)
    return correlation(x, y) if len(set(x)) > 1 and len(set(y)) > 1 else None

def display(value):
    return f"{value:+.3f}" if value is not None else "NA"

valid = [row for row in shipments if row[1] is not None and row[2] is not None]
full = corr(valid)
print(f"all:pairs={len(valid)}/{len(shipments)},r={display(full)}")
defined = []
for i, (shipment, _, _) in enumerate(valid):
    estimate = corr(valid[:i] + valid[i + 1:])
    print(f"omit,{shipment}:r={display(estimate)}")
    if full is not None and estimate is not None:
        defined.append((abs(estimate - full), shipment, estimate))
if defined:
    change, shipment, estimate = min(defined, key=lambda row: (-row[0], row[1]))
    print(f"largest_change:{shipment},delta={change:.3f},sign_flip={int(estimate * full < 0)}")
else:
    print("largest_change:NA")`;

export const pairedInfluenceOutput = `all:pairs=5/6,r=-0.647
omit,001:r=-0.835
omit,002:r=-0.651
omit,003:r=-0.645
omit,004:r=-0.824
omit,005:r=+1.000
largest_change:005,delta=1.647,sign_flip=1`;

export const readingPairedInfluence = note(
  "audit-influential-pairs-with-leave-one-out",
  b(
    "Find which shipment changes a correlation most",
    "Tìm vận đơn làm hệ số tương quan thay đổi nhiều nhất",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A correlation can be sensitive to one unusual but genuine shipment. Removing the most extreme record by eye and reporting only the improved coefficient hides that sensitivity. Compute the correlation on all usable pairs, then omit each usable shipment once to see whether the conclusion depends on a single record.",
          "Hệ số tương quan có thể rất nhạy với một vận đơn khác thường nhưng hoàn toàn có thật. Nếu chỉ nhìn rồi loại điểm nổi bật và báo hệ số trông đẹp hơn, ta che mất độ nhạy ấy. Hãy tính trên mọi cặp dùng được, sau đó lần lượt bỏ từng đơn đúng một lần để xem kết luận có phụ thuộc vào một dòng hay không.",
        )[lang],
        method: b(
          "Use local Python 3.12 and the embedded shipments, with distance in kilometers and elapsed time in minutes. Keep only complete pairs for the coefficient, but show paired coverage against the full manifest. In this exercise report no coefficient if fewer than three pairs remain or either field is constant. Rank deletions by absolute change from the full coefficient, and break exact ties by string shipment ID. This direct recomputation is appropriate for a tiny audit sample, not for millions of rows.",
          "Dùng Python 3.12 với các đơn có sẵn. Quãng đường tính bằng kilômét, thời gian theo phút. Chỉ dùng cặp đủ số đo để tính hệ số, nhưng báo tỷ lệ có đủ cặp trên cả danh sách. Trong bài, không hiện hệ số nếu còn dưới ba cặp hoặc một đại lượng không đổi. Xếp các lần bỏ dòng theo độ chênh tuyệt đối so với hệ số ban đầu, nếu bằng nhau thì ưu tiên mã chuỗi đứng trước. Tính lại trực tiếp phù hợp với mẫu nhỏ, không phù hợp với hàng triệu dòng.",
        )[lang],
        worked: [
          b(
            "Five of six shipments have a complete pair. Shipments 001–004 follow a rising line, while 005 takes only eight minutes over 85 km. The all-pair result is negative. Omitting 005 changes it to +1 on four pairs, more than any other single omission. Shipment 006 is missing time, so it does not get a deletion row. The result identifies a record to check, not permission to remove it.",
            "Năm trong sáu đơn có đủ hai số đo. Các đơn 001–004 nằm trên một đường đi lên, còn 005 đi 85 km chỉ mất tám phút. Tính trên mọi cặp thì hệ số âm. Bỏ 005 thì hệ số thành +1 trên bốn cặp, thay đổi nhiều hơn khi bỏ bất kỳ dòng nào khác. Đơn 006 thiếu thời gian nên không có lần bỏ riêng. Kết quả giúp tìm dòng cần kiểm tra, không cho phép tự ý xóa dòng đó.",
          )[lang],
          pythonFence(pairedInfluenceCode),
          outputFence(pairedInfluenceOutput),
        ].join("\n\n"),
        variationHeading: b(
          "Verify the original record before changing it",
          "Xác minh bản ghi gốc trước khi sửa",
        ),
        variation: b(
          "Check the scan timestamps, units, source join and route type for the flagged shipment. If it is an error, correct it using evidence and keep the previous audit. If it is genuine, report both the full result and the sensitivity, or stratify using a documented service distinction. Trying many deletions and selecting the best-looking result is not a confirmatory test.",
          "Với đơn được đánh dấu, hãy kiểm tra dấu thời gian, đơn vị, phép nối nguồn và loại tuyến. Nếu dữ liệu sai, sửa theo bằng chứng và giữ báo cáo cũ để đối chiếu. Nếu đơn là thật, báo cả kết quả đầy đủ và độ nhạy, hoặc tách theo khác biệt dịch vụ có căn cứ. Thử bỏ nhiều dòng rồi chọn kết quả đẹp nhất không phải là phép kiểm định xác nhận.",
        )[lang],
        practice: [
          b(
            "In a copy, make shipment 005 take 62.5 minutes instead of eight. Rerun and inspect the coefficients after deletion.",
            "Trong bản sao, đổi thời gian của đơn 005 từ tám thành 62,5 phút. Chạy lại và xem các hệ số sau khi bỏ từng dòng.",
          ),
          b(
            "The five points now lie on the same increasing line. The full and deletion estimates are all +1 at the shown precision, so no deletion causes a sign flip.",
            "Năm điểm nay cùng nằm trên một đường đi lên. Hệ số đầy đủ và các hệ số khi bỏ dòng đều là +1 ở độ chính xác hiển thị, nên không lần nào đổi dấu.",
          ),
        ],
        further: b(
          "[Source](https://www.itl.nist.gov/div898/handbook/eda/section3/eda33q.htm): NIST on scatter plots and outlying points. Use a plot and this deletion audit together, and identify which evidence would verify the unusual record.",
          "[Source](https://www.itl.nist.gov/div898/handbook/eda/section3/eda33q.htm): NIST về biểu đồ phân tán và điểm khác thường (tiếng Anh). Dùng biểu đồ cùng kết quả bỏ từng dòng và nêu bằng chứng cần có để xác minh đơn khác thường.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "One deletion flips the sign of the coefficient. What comes next?",
    "Bỏ một dòng làm hệ số đổi dấu. Nên làm gì tiếp?",
  ),
  [
    b(
      "Verify the record and disclose the sensitivity, whether or not it proves erroneous.",
      "Xác minh dòng đó và báo độ nhạy, dù sau cùng có xác định được lỗi hay không.",
    ),
    b(
      "Delete it permanently and publish only the larger coefficient.",
      "Xóa hẳn dòng và chỉ công bố hệ số lớn hơn.",
    ),
    b(
      "Treat the original coefficient as proof of a causal effect.",
      "Coi hệ số ban đầu là bằng chứng nhân quả.",
    ),
  ],
  { correct: 0, minutes: 35 },
);
