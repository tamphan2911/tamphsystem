import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, outputFence, pythonFence } from "./contract";

export const reportActionSensitivityCode = `from itertools import product

# Fixed roster: 16 shipments, including 10 confirmed on time and 2 late.
# Verify exactly two of the four unresolved shipments before the next decision.
def action(timely, late):
    measured = timely + late
    if 4 * measured < 3 * 16:
        return "check-source"
    return "review-route" if 5 * timely < 4 * measured else "monitor"

scenarios = {}
for evidence in product(("LATE", "ON"), repeat=2):
    new_on_time = evidence.count("ON")
    scenarios[new_on_time] = action(10 + new_on_time, 4 - new_on_time)
print("now:", action(10, 2))
for successes, decision in sorted(scenarios.items()):
    print(f"new on time {successes}: measured 14/16, on time {10+successes}/14, {decision}")`;

export const reportActionSensitivityOutput = `now: monitor
new on time 0: measured 14/16, on time 10/14, review-route
new on time 1: measured 14/16, on time 11/14, review-route
new on time 2: measured 14/16, on time 12/14, monitor`;

export const readingReportActionSensitivity = note(
  "show-which-new-evidence-would-change-the-investigation",
  b(
    "State what new evidence would change the recommendation",
    "Nêu rõ bằng chứng mới nào sẽ làm đổi đề xuất",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A credible decision brief does more than name an action. It names an attainable check and shows which possible findings would change that action. This is sensitivity to new evidence on the same roster, not a forecast of which finding will occur.",
          "Bản đề xuất thuyết phục không chỉ nêu hành động. Nó chỉ ra bước kiểm tra làm được và kết quả nào sẽ làm đổi hành động đó. Đây là thử độ nhạy với bằng chứng mới trên cùng danh sách, không dự báo kết quả nào sẽ xảy ra.",
        )[lang],
        method: b(
          "One route has sixteen dispatches: ten confirmed on time, two confirmed late and four unresolved. First check the source if fewer than 3/4 are measured; otherwise review the route if the on-time fraction among measured is below 4/5, and monitor in the remaining case. The proof desk can resolve exactly two more cases this shift. Enumerate both possible outcomes for each and preserve the two other unresolved cases.",
          "Một tuyến có mười sáu đơn: mười xác nhận đúng hẹn, hai xác nhận trễ và bốn chưa rõ. Nếu dưới 3/4 có số đo thì kiểm tra nguồn trước; nếu đã qua mốc, kiểm tra tuyến khi tỷ lệ đúng hẹn trong nhóm có số đo dưới 4/5, còn lại tiếp tục theo dõi. Ca này nhóm xác minh chỉ xử lý được đúng hai đơn nữa. Liệt kê hai khả năng cho mỗi đơn và giữ nguyên hai đơn chưa kiểm tra.",
        )[lang],
        worked: [
          pythonFence(reportActionSensitivityCode),
          outputFence(reportActionSensitivityOutput),
          b(
            "Now 12/16 have measured evidence and 10/12 were on time, so monitor. At 14 measured dispatches at least twelve must be on time to stay at or above 4/5. If either of the two new case outcomes is late, the route-review rule triggers. That does not show that newly verified deliveries occurred after the prior report.",
            "Hiện có 12/16 đơn có số đo và 10/12 đúng hẹn, nên tiếp tục theo dõi. Khi có 14 đơn có số đo, cần ít nhất mười hai đơn đúng hẹn để đạt 4/5. Chỉ cần một trong hai đơn vừa xác minh bị trễ thì chuyển sang kiểm tra tuyến. Điều này không có nghĩa hai lượt giao vừa xác minh xảy ra sau báo cáo trước.",
          )[lang],
        ].join("\n\n"),
        variationHeading: b(
          "Treat a failed verification as unresolved",
          "Xác minh không thành thì vẫn ghi chưa rõ",
        ),
        variation: b(
          "Ask the proof desk to check the same two preselected IDs against recipient acknowledgments, not just cases with easy-to-find records. If one cannot be resolved, compute the rule with only one new known outcome. Do not turn an inconclusive attempt into an on-time or late record, and do not interpret the selected cases as representative without an appropriate design.",
          "Đề nghị nhóm đối chiếu hai mã đã chọn trước với xác nhận của người nhận, không chỉ chọn hồ sơ dễ tìm. Nếu một mã vẫn chưa rõ, chạy quy tắc với đúng một kết quả mới đã biết. Đừng biến ca xác minh không thành thành đúng hẹn hay trễ, cũng đừng coi hai ca là đại diện khi chưa thiết kế mẫu phù hợp.",
        )[lang],
        practice: [
          b(
            "Only one of the two requested cases can be verified. Use action to test it first as on time and then as late. Write one sentence for the next shift.",
            "Chỉ xác minh được một trong hai ca. Dùng action để thử lần lượt đúng hẹn và trễ. Viết một câu bàn giao cho ca sau.",
          ),
          b(
            "11/13 stays on monitoring; 10/13 triggers route review. Keep the other case unresolved and name which separate proof could resolve it.",
            "11/13 vẫn theo dõi; 10/13 chuyển sang kiểm tra tuyến. Giữ ca còn lại ở trạng thái chưa rõ và nêu bằng chứng độc lập cần tìm.",
          ),
        ],
      },
      lang,
    ),
  ),
  b(
    "What does the scenario table establish?",
    "Bảng tình huống cho biết điều gì?",
  ),
  [
    b(
      "Which outcomes change the action, not how likely they are.",
      "Kết quả nào làm đổi hành động, không phải khả năng xảy ra.",
    ),
    b(
      "A probability for each of the possible outcomes.",
      "Xác suất của từng kết quả có thể.",
    ),
    b(
      "That the remaining unresolved shipments must be late.",
      "Các đơn còn chưa rõ chắc chắn giao trễ.",
    ),
  ],
  { correct: 0, minutes: 35 },
);
