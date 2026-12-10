import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, courseFiles, outputFence, pythonFence } from "./contract";

export const reportFlagOverlapCode = `import csv
from collections import Counter

delivery, routes, overlap = Counter(), Counter(), Counter()
seen = set()
with open("project-rehearsal-flags.csv", encoding="utf-8", newline="") as file:
    for row in csv.DictReader(file):
        ident, state, route = (row[key] for key in ("shipment_id", "delivery_state", "route_state"))
        if (not ident or ident in seen
                or state not in {"measured", "pending", "no_scan", "invalid", "conflict"}
                or route not in {"matched", "no_route", "blank_distance"}):
            raise ValueError("invalid or duplicate shipment")
        seen.add(ident)
        delivery[state] += 1
        routes[route] += 1
        if state != "measured" and route != "matched":
            overlap[route] += 1

n = len(seen)
assert sum(delivery.values()) == sum(routes.values()) == n
unmeasured = n - delivery["measured"]
route_issue = routes["no_route"] + routes["blank_distance"]
both = sum(overlap.values())
print("dispatches:", n)
print("unmeasured:", unmeasured)
print("route issue:", route_issue)
print("both:", both, sorted(overlap.items()))
print("either:", unmeasured + route_issue - both)`;

export const reportFlagOverlapOutput = `dispatches: 6
unmeasured: 3
route issue: 4
both: 2 [('blank_distance', 1), ('no_route', 1)]
either: 5`;

export const readingReportFlagOverlap = note(
  "audit-overlap-between-delivery-states-and-route-flags",
  b(
    "Keep route issues separate from delivery states",
    "Tách vấn đề về tuyến khỏi trạng thái giao hàng",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "Every manifest shipment has one delivery state and one route-lookup state. Each axis partitions the roster on its own, but the two axes can overlap. A measured delivery can lack a route match; an unresolved delivery can have a matching route. Do not treat route quality as a new delivery state.",
          "Mỗi vận đơn có một trạng thái giao hàng và một trạng thái tra tuyến. Từng nhóm trạng thái chia đủ danh sách, nhưng hai chiều có thể chồng lên nhau. Đơn có số đo vẫn có thể không tìm thấy tuyến; đơn chưa rõ kết quả vẫn có thể khớp tuyến. Đừng ghép chất lượng tra tuyến thành một trạng thái giao hàng mới.",
        )[lang],
        method: [
          b(
            "Download this small rehearsal fixture and run the code in its folder with Python 3.12. The rows are already classified and represent distinct dispatches. A route issue here is either an absent lookup row or a present row with blank distance. Unmeasured covers all non-measured delivery states. Count each axis and also count their intersection by route issue.",
            "Tải tệp diễn tập nhỏ rồi chạy mã trong thư mục đó bằng Python 3.12. Các dòng đã phân loại, mỗi dòng là một vận đơn khác nhau. Vấn đề về tuyến ở đây gồm không tìm thấy dòng tra hoặc tìm thấy nhưng thiếu quãng đường. Nhóm chưa có số đo gồm mọi trạng thái giao ngoài measured. Đếm từng chiều rồi đếm phần giao theo loại vấn đề tuyến.",
          )[lang],
          b(
            `[Download the rehearsal flags CSV](${courseFiles}/project-rehearsal-flags.csv)`,
            `[Tải CSV trạng thái để diễn tập](${courseFiles}/project-rehearsal-flags.csv)`,
          )[lang],
        ].join("\n\n"),
        worked: [
          pythonFence(reportFlagOverlapCode),
          outputFence(reportFlagOverlapOutput),
          b(
            "Three are unmeasured and four have a route issue. Adding those totals gives seven issue mentions, not seven shipments. M03 and M04 have both issues, so five distinct shipments have at least one. M02 and M06 remain measured even though the route checks fail for them.",
            "Ba đơn chưa có số đo và bốn đơn có vấn đề về tuyến. Cộng hai số ra bảy lượt ghi vấn đề, không phải bảy vận đơn. M03 và M04 có cả hai nên chỉ năm đơn có ít nhất một vấn đề. M02 và M06 vẫn có số đo dù phần tra tuyến có vấn đề.",
          )[lang],
        ].join("\n\n"),
        variationHeading: b(
          "Use the pre-join grain when documenting counts",
          "Ghi cấp đếm trước khi nối bảng",
        ),
        variation: b(
          "If the route table contains multiple matches for a hub and service, stop and verify the lookup key. Counting the joined rows can inflate both axes. The fixture starts after valid classification; for the capstone you must check key uniqueness before deriving these states.",
          "Nếu bảng tuyến có nhiều dòng cùng điểm và dịch vụ, dừng lại để kiểm tra khóa. Đếm sau phép nối có thể làm phình cả hai nhóm. Tệp diễn tập bắt đầu từ dữ liệu đã phân loại hợp lệ; trong bài cuối khóa phải kiểm tra khóa không trùng trước khi gán trạng thái.",
        )[lang],
        practice: [
          b(
            "On a copy, change M03's route to matched without changing its delivery state. Which counts change?",
            "Trên bản sao, đổi trạng thái tuyến của M03 thành matched, giữ nguyên trạng thái giao. Các số nào thay đổi?",
          ),
          b(
            "The route issue count falls to three and overlap falls to one. Unmeasured stays at three and either stays at five.",
            "Số có vấn đề tuyến giảm còn ba, phần giao giảm còn một. Số chưa có số đo vẫn là ba, số có ít nhất một vấn đề vẫn là năm.",
          ),
        ],
      },
      lang,
    ),
  ),
  b(
    "Should a measured delivery with a missing route be removed from measurement coverage?",
    "Có nên bỏ đơn có số đo nhưng thiếu tuyến khỏi tỷ lệ có số đo?",
  ),
  [
    b(
      "No. Count it measured and flag the route issue separately.",
      "Không. Vẫn tính có số đo và ghi riêng vấn đề tuyến.",
    ),
    b(
      "Yes. Use the missing route as its only delivery state.",
      "Có. Dùng thiếu tuyến làm trạng thái giao duy nhất.",
    ),
    b(
      "Yes. Remove it from the roster too.",
      "Có. Bỏ luôn khỏi danh sách điều phối.",
    ),
  ],
  { correct: 0, minutes: 38 },
);
