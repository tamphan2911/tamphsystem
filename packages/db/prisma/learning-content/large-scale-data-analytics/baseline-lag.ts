import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, outputFence, pythonFence } from "./contract";

export const baselineLagCode = `from fractions import Fraction

# id, shift, minute dispatched, first minute at which proof was available
rows = [
    ("001", "day", 0, 4), ("002", "day", 9, 14),
    ("003", "day", 20, 27), ("004", "night", 10, 31),
    ("005", "night", 22, None), ("006", "night", 12, 19),
    ("007", "night", 35, None),
]
extract = 40

def audit(shift, horizon):
    cohort = [r for r in rows if r[1] == shift and r[2] + horizon <= extract]
    counted = sum(arrived is not None and arrived <= sent + horizon
                  for _, _, sent, arrived in cohort)
    return counted, len(cohort), str(Fraction(counted, len(cohort))) if cohort else "NA"

for horizon in (10, 20):
    for shift in ("day", "night"):
        found, eligible, share = audit(shift, horizon)
        print(f"{horizon} min {shift}: {found}/{eligible} ({share})")
print("known by extract:", sum(arrived is not None and arrived <= extract
                               for _, _, _, arrived in rows))`;

export const baselineLagOutput = `10 min day: 3/3 (1)
10 min night: 1/3 (1/3)
20 min day: 3/3 (1)
20 min night: 1/2 (1/2)
known by extract: 5`;

export const readingBaselineLag = note(
  "audit-proof-arrival-at-equal-dispatch-ages",
  b(
    "Compare proof arrival at the same age of each shipment",
    "So thời điểm có bằng chứng khi các đơn đã chờ cùng khoảng thời gian",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A scan extract taken at minute 40 gives an older dispatch more time to accumulate evidence than a recent dispatch. Compare shifts at a fixed age after dispatch instead. This measures when evidence became available, not how fast the parcel was delivered.",
          "Bản trích ở phút 40 cho đơn điều phối sớm nhiều thời gian có bằng chứng hơn đơn mới đi. Để so các ca, hãy dùng cùng một khoảng chờ tính từ lúc điều phối. Chỉ tiêu này đo lúc có bằng chứng, không đo kiện hàng đi nhanh hay chậm.",
        )[lang],
        method: b(
          "Use only a shipment whose full deadline has passed at extraction, counting equality as eligible. Among those shipments, count first proof timestamps at or before dispatch minute plus horizon. A blank timestamp means no proof is recorded by extraction; a later recorded timestamp never counts as early.",
          "Chỉ tính đơn đã chờ đủ thời gian khi trích dữ liệu, kể cả đúng mốc. Trong nhóm đó, đếm đơn có bằng chứng đầu tiên không muộn hơn phút điều phối cộng khoảng chờ. Ô trống nghĩa là chưa ghi nhận bằng chứng lúc trích; bằng chứng ghi nhận sau mốc không được tính là đến kịp.",
        )[lang],
        worked: [
          pythonFence(baselineLagCode),
          outputFence(baselineLagOutput),
          b(
            "At ten minutes, dispatch 007 is too recent. Only one of three eligible night shipments has proof. At twenty minutes 005 also becomes ineligible; 004's proof at minute 31 misses its twenty-minute deadline by one minute. The move from 1/3 to 1/2 changes the denominator, not the number with proof.",
            "Ở mốc mười phút, đơn 007 còn quá mới. Chỉ một trong ba đơn đủ điều kiện của ca đêm có bằng chứng. Khi tăng lên hai mươi phút, đơn 005 cũng chưa chờ đủ; đơn 004 có bằng chứng ở phút 31, muộn hơn hạn một phút. Từ 1/3 lên 1/2 là do đổi mẫu số, không phải có thêm đơn có bằng chứng.",
          )[lang],
        ].join("\n\n"),
        variationHeading: b(
          "Keep cohort membership fixed when comparing horizons",
          "Giữ nguyên danh sách đơn khi so hai mốc chờ",
        ),
        variation: b(
          "To attribute a difference to allowing more time, restrict both analyses to shipments eligible under the longer horizon. On that common night roster (004 and 006), both ten and twenty minutes give 1/2. Counting all proof present by minute 40 would give 004 extra time and answer a different question.",
          "Muốn xem chờ lâu hơn có giúp không, chỉ dùng các đơn đủ thời gian theo mốc dài hơn trong cả hai phép tính. Với cùng hai đơn ca đêm 004 và 006, cả hai mốc đều cho 1/2. Nếu cứ có bằng chứng khi trích ở phút 40 là tính, đơn 004 được thêm thời gian và câu hỏi đã khác.",
        )[lang],
        practice: [
          b(
            "Set both horizons to 21 for a single run. Which night shipment newly qualifies as having proof by its deadline?",
            "Thử chạy một lần với mốc 21 phút. Đơn ca đêm nào có thêm bằng chứng đúng hạn?",
          ),
          b(
            "004 arrives exactly at its deadline and counts. Both eligible night shipments now have proof by the specified age.",
            "Đơn 004 có bằng chứng đúng mốc nên được tính. Cả hai đơn ca đêm đủ điều kiện nay đều có bằng chứng trong khoảng chờ.",
          ),
        ],
      },
      lang,
    ),
  ),
  b(
    "Why can the share increase between horizons even without one more verification?",
    "Vì sao tỷ lệ có thể tăng khi đổi mốc dù không xác minh thêm đơn nào?",
  ),
  [
    b(
      "The longer horizon may exclude more recent shipments from the denominator.",
      "Mốc dài hơn có thể loại các đơn mới khỏi mẫu số.",
    ),
    b(
      "Every shipment without proof becomes on time.",
      "Mọi đơn chưa có bằng chứng trở thành đúng hẹn.",
    ),
    b(
      "Any timestamp seen at extraction met the shorter horizon.",
      "Mọi mốc ghi nhận khi trích đều đạt hạn ngắn hơn.",
    ),
  ],
  { correct: 0, minutes: 34 },
);
