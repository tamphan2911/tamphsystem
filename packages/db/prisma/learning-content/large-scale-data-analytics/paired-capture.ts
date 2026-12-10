import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, outputFence, pythonFence } from "./contract";

export const pairedCaptureCode = `from collections import Counter
from fractions import Fraction
from math import comb

paired_counts = Counter({(1, 1): 12, (1, 0): 2, (0, 1): 9, (0, 0): 5})
unknown = 3
both, old_only, new_only, neither = (paired_counts[k] for k in ((1, 1), (1, 0), (0, 1), (0, 0)))
complete = both + old_only + new_only + neither
old, new = both + old_only, both + new_only
print(f"paired:{complete},excluded_unknown:{unknown}")
print(f"old:{old}/{complete},new:{new}/{complete}")
difference = 100 * (new_only - old_only) / complete
print(f"new_minus_old:{difference:.1f} percentage points")

discordant = old_only + new_only
tail = sum(comb(discordant, k) for k in range(min(old_only, new_only) + 1))
p = min(Fraction(1), Fraction(2 * tail, 2 ** discordant))
print(f"old_only:{old_only},new_only:{new_only},two_sided_p:{float(p):.4f}")`;

export const pairedCaptureOutput = `paired:28,excluded_unknown:3
old:14/28,new:21/28
new_minus_old:25.0 percentage points
old_only:2,new_only:9,two_sided_p:0.0654`;

export const readingPairedCapture = note(
  "compare-capture-methods-on-the-same-shipments",
  b(
    "Compare two capture methods on the same shipments",
    "So hai cách ghi nhận trên cùng các vận đơn",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "Before adopting a new capture method, the team runs both methods on the same shipments over the same observation window. Each method gets a success flag if the required records arrive. An explicit failure is different from an unknown test result, such as a missing run log. The paired comparison uses only shipments with a known result for both methods and reports how many were excluded.",
          "Trước khi dùng cách ghi nhận mới, nhóm chạy cả hai cách trên cùng các vận đơn và cùng khoảng thời gian theo dõi. Mỗi cách được tính là thành công nếu nhận đủ bản ghi bắt buộc. Biết một cách thất bại khác với chưa biết kết quả vì thiếu nhật ký chạy. Khi so theo cặp, chỉ dùng đơn biết kết quả ở cả hai cách và ghi rõ đã loại bao nhiêu đơn.",
        )[lang],
        method: b(
          "Run the built-in example with standard Python. Tabulate four outcomes: both, old only, new only, and neither. The change in success rate is the difference between the discordant counts divided by the number of complete pairs. If pairs are independent and either direction is equally likely under the null of equal marginal success probabilities, the exact paired test conditions on the number of discordant pairs. Compute a two-sided binomial tail at probability 1/2; the concordant pairs do not enter this test statistic.",
          "Chạy ví dụ có sẵn bằng Python, không cần cài thêm gói. Lập bảng bốn kết quả: cả hai thành công, chỉ cách cũ, chỉ cách mới, hoặc cả hai thất bại. Mức chênh tỷ lệ thành công bằng hiệu số giữa hai nhóm chỉ thành công ở một cách, chia cho số cặp biết đủ kết quả. Nếu các cặp độc lập và dưới giả thuyết hai tỷ lệ thành công bằng nhau thì hai chiều chênh có xác suất như nhau, kiểm định chính xác theo cặp xét riêng tổng số cặp bất đồng. Tính xác suất hai phía của phân phối nhị thức với xác suất 1/2; các cặp có kết quả giống nhau không đi vào thống kê kiểm định này.",
        )[lang],
        worked: [
          b(
            "Of 31 trials, 28 have complete pairs. Twelve succeed both ways and five fail both ways. The old method succeeds alone twice, the new one nine times. On the paired set that is 14/28 versus 21/28, a 25-percentage-point difference. Conditional on 11 discordant pairs, the exact two-sided p-value is 0.0654. At a predeclared 5% level this does not reject equal success probabilities; it is not proof of equality or of an effect on delivery performance.",
            "Trong 31 lần thử, 28 đơn có đủ hai kết quả. Mười hai đơn thành công ở cả hai cách, năm đơn thất bại ở cả hai. Hai đơn chỉ thành công với cách cũ, chín đơn chỉ thành công với cách mới. Trên cùng 28 đơn, tỷ lệ lần lượt là 14/28 và 21/28, chênh 25 điểm phần trăm. Với 11 cặp bất đồng, giá trị p chính xác hai phía là 0,0654. Ở mức 5% đã chọn trước, chưa bác bỏ giả thuyết hai xác suất thành công bằng nhau. Điều này không chứng minh hai cách tương đương, cũng không cho biết giao hàng có nhanh hơn không.",
          )[lang],
          pythonFence(pairedCaptureCode),
          outputFence(pairedCaptureOutput),
        ].join("\n\n"),
        variationHeading: b(
          "Check independence and excluded shipments",
          "Kiểm tra tính độc lập và các đơn bị loại",
        ),
        variation: b(
          "Several shipments handled by one device in one outage may fail together, breaking the simple independent-pair calculation. Report results by hub and shift, collect independent operating periods, and use a design that accounts for the shared failure unit before interpreting a p-value. Examine the three unknown results separately; if those cases are selective, complete-pair performance may not generalize to every shipment.",
          "Nhiều đơn qua cùng một thiết bị trong một sự cố có thể thất bại cùng lúc, nên không còn phù hợp với phép tính giả định các cặp độc lập. Hãy báo kết quả theo điểm và ca, thu thập thêm các đợt vận hành độc lập, rồi dùng thiết kế có xét cụm chịu chung sự cố trước khi diễn giải giá trị p. Kiểm tra riêng ba đơn chưa rõ kết quả; nếu chúng tập trung vào một nhóm đặc biệt thì số liệu của các cặp đầy đủ có thể không đại diện cho mọi đơn.",
        )[lang],
        practice: [
          b(
            "Add ten more trials where both methods succeed, leaving the discordant counts fixed. Rerun. Which output changes and which does not?",
            "Thêm mười đơn thành công ở cả hai cách, giữ nguyên hai nhóm bất đồng, rồi chạy lại. Kết quả nào đổi, kết quả nào giữ nguyên?",
          ),
          b(
            "The paired denominator becomes 38 and the gap falls to 18.4 percentage points. The exact p-value remains 0.0654 because the discordant counts are unchanged.",
            "Mẫu số tăng lên 38 và chênh lệch giảm còn 18,4 điểm phần trăm. Giá trị p chính xác vẫn là 0,0654 vì hai số đếm bất đồng không đổi.",
          ),
        ],
        further: b(
          "[Source](https://itl.nist.gov/div898/software/dataplot/refman1/auxillar/mcnemar.htm): NIST's description of McNemar's paired binary comparison. Review its independence assumption and identify the discordant cells.",
          "[Source](https://itl.nist.gov/div898/software/dataplot/refman1/auxillar/mcnemar.htm): NIST giải thích phép so McNemar cho kết quả nhị phân theo cặp (tiếng Anh). Xem giả định độc lập và xác định hai ô bất đồng.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "What changes the exact paired test here: ten new concordant successes, or two new successes unique to the new method?",
    "Thêm mười cặp cùng thành công hay thêm hai cặp chỉ cách mới thành công sẽ làm đổi phép kiểm định chính xác trong ví dụ?",
  ),
  [
    b(
      "The two successes unique to the new method; they change the discordant counts.",
      "Hai cặp chỉ cách mới thành công, vì làm đổi số đếm bất đồng.",
    ),
    b(
      "Only the ten pairs where both succeeded.",
      "Chỉ mười cặp cùng thành công.",
    ),
    b(
      "Neither, because the original success rate was already calculated.",
      "Không thay đổi trong cả hai trường hợp vì tỷ lệ ban đầu đã tính xong.",
    ),
  ],
  { correct: 0, minutes: 37 },
);
