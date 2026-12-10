import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, outputFence, pythonFence } from "./contract";

export const fleetBoundsCode = `from fractions import Fraction

# (hub, manifest size, confirmed on time, confirmed late)
rows = [("N", 40, 33, 2), ("S", 120, 78, 12), ("W", 20, 0, 0)]
target = Fraction(4, 5)

def report(hub, total, on_time, late):
    if min(total, on_time, late) < 0 or on_time + late > total:
        raise ValueError("counts do not reconcile")
    if total == 0:
        print(f"{hub}:measured_rate=NA,bounds=NA,decision=unknown")
        return
    unresolved = total - on_time - late
    low = Fraction(on_time, total)
    high = Fraction(on_time + unresolved, total)
    measured = Fraction(on_time, on_time + late) if on_time + late else "NA"
    status = "meets" if low >= target else "below" if high < target else "unresolved"
    print(f"{hub}:measured_rate={measured},bounds={low}..{high},decision={status}")

for row in rows:
    report(*row)
fleet = tuple(sum(row[i] for row in rows) for i in (1, 2, 3))
report("ALL", *fleet)
needed = (target.numerator * fleet[0] + target.denominator - 1) // target.denominator
print(f"additional_on_time_to_reach_target:{max(0, needed-fleet[1])}")`;

export const fleetBoundsOutput = `N:measured_rate=33/35,bounds=33/40..19/20,decision=meets
S:measured_rate=13/15,bounds=13/20..9/10,decision=unresolved
W:measured_rate=NA,bounds=0..1,decision=unresolved
ALL:measured_rate=111/125,bounds=37/60..83/90,decision=unresolved
additional_on_time_to_reach_target:33`;

export const readingFleetBounds = note(
  "bound-fleet-on-time-performance-with-unresolved-shipments",
  b(
    "Bound fleet-wide performance when some outcomes are unknown",
    "Tính cận tỷ lệ đúng hẹn toàn bộ khi còn đơn chưa rõ kết quả",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A high on-time fraction among known shipments is not a guarantee for the full fleet. If each dispatch is either on time or not on time, the confirmed on-time count gives the smallest possible fleet numerator. The largest possible numerator also includes every unknown outcome. These are bounds on this fixed manifest, not a confidence interval for future shipments.",
          "Tỷ lệ đúng hẹn cao trong nhóm đã biết chưa bảo đảm tỷ lệ của toàn bộ. Nếu mỗi đơn hoặc đúng hẹn hoặc không, số đã xác nhận đúng hẹn là tử số nhỏ nhất có thể. Tử số lớn nhất cộng thêm mọi đơn chưa rõ. Đây là hai cận cho danh sách cố định này, không phải khoảng tin cậy cho các đơn tương lai.",
        )[lang],
        method: b(
          "Run the embedded Python example. Hubs are disjoint; each row contains the full manifest size, known on-time count, and known late count. Assume these classifications are correct and the rest are genuinely unresolved. Compute lower and upper bounds against the entire roster. Pool counts across hubs before dividing. The target is at least 4/5: it is established if the lower bound reaches it and impossible if the upper bound is strictly below; otherwise the evidence is unresolved.",
          "Chạy ví dụ Python có sẵn. Các điểm không giao nhau; mỗi dòng có tổng số đơn, số xác nhận đúng hẹn và số xác nhận trễ. Giả sử các nhãn này đúng và phần còn lại thật sự chưa rõ. Tính hai cận trên mẫu số toàn danh sách. Khi tính chung, cộng số đếm giữa các điểm rồi mới chia. Mục tiêu là ít nhất 4/5: đạt chắc nếu cận dưới chạm mức này, không thể đạt nếu cận trên thấp hơn; các trường hợp khác chưa kết luận.",
        )[lang],
        worked: [
          b(
            "The fleet has 180 dispatches. The observed rate is 111/125, but the full range is 111/180 to 166/180 because 55 outcomes are unknown. The target requires 144 on-time shipments, so at least 33 more unknown cases must be on time for the target to be true. W contributes 20 unknowns, not zero on-time deliveries. N alone already meets the target even if all five of its unknowns were late.",
            "Toàn bộ có 180 đơn. Tỷ lệ trong nhóm đã biết là 111/125, nhưng trên cả danh sách tỷ lệ có thể từ 111/180 tới 166/180 vì 55 đơn chưa rõ. Mục tiêu cần 144 đơn đúng hẹn, nên ít nhất 33 đơn chưa rõ phải đúng hẹn thì mới đạt. W góp 20 đơn chưa rõ, không phải 20 đơn đều trễ. Riêng N đã đạt mục tiêu ngay cả khi cả năm đơn chưa rõ đều trễ.",
          )[lang],
          pythonFence(fleetBoundsCode),
          outputFence(fleetBoundsOutput),
        ].join("\n\n"),
        variationHeading: b(
          "Tighten a bound with evidence, not a guess",
          "Thu hẹp khoảng bằng bằng chứng, không bằng phỏng đoán",
        ),
        variation: b(
          "A newly confirmed late shipment lowers only the upper bound; a newly confirmed on-time shipment raises only the lower bound. The roster stays fixed. If your data include disputed status rather than just missing status, treat disputes as unresolved until the verifier can independently resolve them. If the manifest itself is incomplete, these bounds do not cover shipments absent from it.",
          "Xác nhận thêm một đơn trễ chỉ hạ cận trên; xác nhận thêm một đơn đúng hẹn chỉ nâng cận dưới. Danh sách đơn giữ nguyên. Nếu có số đo mâu thuẫn chứ không chỉ thiếu, hãy giữ nhóm đó ở trạng thái chưa rõ tới khi xác minh độc lập. Nếu danh sách điều phối thiếu đơn, hai cận này không bao gồm các đơn vắng mặt.",
        )[lang],
        practice: [
          b(
            "Resolve all 20 W outcomes as late without changing the roster. Rerun. Is the fleet target now impossible?",
            "Xác minh cả 20 đơn W đều trễ, giữ nguyên danh sách rồi chạy lại. Mục tiêu toàn bộ có trở thành không thể đạt không?",
          ),
          b(
            "The fleet ceiling drops from 166/180 to 146/180, so 144/180 is still possible, but only if at least 33 of the remaining 35 unknown outcomes are on time.",
            "Cận trên toàn bộ giảm từ 166/180 xuống 146/180, nên 144/180 vẫn có thể đạt, nhưng cần ít nhất 33 trong 35 đơn chưa rõ còn lại đúng hẹn.",
          ),
        ],
        further: b(
          "[Source](https://doi.org/10.1016/j.ijar.2004.10.006): Manski on partial identification with missing data. For this binary case, identify what the lower and upper endpoints assume about each unresolved shipment.",
          "[Source](https://doi.org/10.1016/j.ijar.2004.10.006): Manski về nhận diện một phần khi thiếu dữ liệu (tiếng Anh). Với kết quả nhị phân trong bài, nêu giả định tại mỗi đầu mút về các đơn chưa rõ.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "A fleet has no resolved shipments, but its manifest contains 20. Which result is appropriate?",
    "Toàn bộ có 20 đơn trong danh sách nhưng chưa xác minh đơn nào. Kết quả nào phù hợp?",
  ),
  [
    b(
      "The measured rate is undefined and the fleet bounds are 0 to 1.",
      "Tỷ lệ trong nhóm có số đo chưa xác định; cận toàn bộ là 0 tới 1.",
    ),
    b(
      "Both the measured and fleet rates are exactly zero.",
      "Cả tỷ lệ có số đo lẫn tỷ lệ toàn bộ đều đúng bằng 0.",
    ),
    b(
      "The fleet bounds cannot be computed because there is no denominator.",
      "Không tính được hai cận vì không có mẫu số.",
    ),
  ],
  { correct: 0, minutes: 36 },
);
