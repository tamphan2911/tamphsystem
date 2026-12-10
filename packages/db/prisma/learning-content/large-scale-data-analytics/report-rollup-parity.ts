import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, outputFence, pythonFence } from "./contract";

export const reportRollupParityCode = `from collections import defaultdict
from fractions import Fraction

# hub, service, total manifest, measured, confirmed on time
detail = [("N", "express", 6, 5, 4), ("N", "standard", 14, 3, 1),
          ("S", "express", 3, 0, 0), ("S", "standard", 7, 5, 3)]
claimed = {"N": (20, 8, 5), "S": (10, 5, 3), "ALL": (30, 13, 8)}

def aggregate(rows):
    totals = defaultdict(lambda: [0, 0, 0])
    keys = set()
    for hub, service, total, measured, timely in rows:
        if hub == "ALL" or (hub, service) in keys or not 0 <= timely <= measured <= total:
            raise ValueError("invalid detail grain or counts")
        keys.add((hub, service))
        for group in (hub, "ALL"):
            for i, count in enumerate((total, measured, timely)):
                totals[group][i] += count
    return {hub: tuple(counts) for hub, counts in totals.items()}

totals = aggregate(detail)
print("same count rollups:", claimed == totals)
for hub in ("N", "S", "ALL"):
    total, measured, timely = totals[hub]
    print(hub, "coverage", Fraction(measured, total) if total else "NA",
          "on-time", Fraction(timely, measured) if measured else "NA")
express = aggregate(row for row in detail if row[1] == "express")
print("express-only counts are full counts:", express == totals)`;

export const reportRollupParityOutput = `same count rollups: True
N coverage 2/5 on-time 5/8
S coverage 1/2 on-time 3/5
ALL coverage 13/30 on-time 8/13
express-only counts are full counts: False`;

export const readingReportRollupParity = note(
  "verify-detail-subtotal-and-fleet-report-counts",
  b(
    "Check that detail, subtotals and fleet rates tell the same story",
    "Kiểm tra chi tiết, tổng theo điểm và tỷ lệ toàn hệ thống",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A report may publish a service table, a hub table and a fleet summary. For nonoverlapping details at the same cutoff, counts add across levels, but rates do not. A summary computed from a filtered detail table can look plausible and still describe the wrong roster.",
          "Một báo cáo có thể công bố bảng theo dịch vụ, bảng theo điểm và tổng toàn hệ thống. Nếu các nhóm chi tiết không chồng lặp và dùng cùng mốc, số đếm cộng được giữa các cấp, còn tỷ lệ thì không. Tổng hợp từ bảng đã lọc có thể nhìn hợp lý nhưng mô tả sai phạm vi đơn.",
        )[lang],
        method: b(
          "Use the four embedded rows. Each manifest shipment belongs to exactly one hub-service pair. Rebuild the hub and fleet counts from one detail row per pair and compare every key to the published rollup. Only then derive coverage (measured / roster) and observed on-time (on time / measured). An empty denominator has no rate.",
          "Dùng bốn dòng có sẵn. Mỗi vận đơn chỉ thuộc một cặp điểm-dịch vụ. Tính lại số đếm theo điểm và toàn bộ từ đúng một dòng mỗi cặp, rồi so từng khóa với bản công bố. Sau đó mới lấy số có đo chia tổng đơn và số đúng hẹn chia số có đo. Mẫu số bằng 0 thì không có tỷ lệ.",
        )[lang],
        worked: [
          pythonFence(reportRollupParityCode),
          outputFence(reportRollupParityOutput),
          b(
            "N has coverage 8/20 and observed on-time 5/8. Averaging the exact observed rates of its two services gives (4/5 + 1/3)/2 = 17/30, not 5/8. S express contributes three dispatches to coverage even though it contributes no measured outcome. Fleet on-time is 8/13 rather than the mean of 5/8 and 3/5.",
            "N có 8/20 đơn có số đo và 5/8 đúng hẹn trong nhóm đó. Trung bình hai tỷ lệ dịch vụ là (4/5 + 1/3)/2 = 17/30, không phải 5/8. Dịch vụ nhanh ở S vẫn góp ba đơn vào mẫu số dù không có đơn nào có số đo. Tỷ lệ quan sát toàn bộ là 8/13, không phải trung bình của 5/8 và 3/5.",
          )[lang],
        ].join("\n\n"),
        variationHeading: b(
          "Don’t silently compare different report scopes",
          "Không so ngầm hai báo cáo khác phạm vi",
        ),
        variation: b(
          "A filter on express answers a legitimate question if the table and its title explicitly say express-only. It cannot be a check of the all-service report. For overlapping labels this procedure is also insufficient: first establish a true partition of dispatch IDs or use a separate count of distinct IDs.",
          "Lọc dịch vụ nhanh là hợp lý nếu bảng và tiêu đề ghi rõ chỉ tính dịch vụ nhanh. Kết quả đó không kiểm tra được báo cáo mọi dịch vụ. Nếu nhãn có thể chồng lặp thì cách cộng này cũng chưa đủ: trước hết cần chia các mã đơn thành nhóm không trùng hoặc đếm mã phân biệt riêng.",
        )[lang],
        practice: [
          b(
            "In claimed, change S's total from ten to seven but leave ALL untouched. Which exact group must fail, and what source row is consistent with that loss?",
            "Trong claimed, đổi tổng của S từ mười thành bảy, giữ nguyên ALL. Nhóm nào lệch và có thể đã bỏ dòng nguồn nào?",
          ),
          b(
            "Only S's claimed subtotal fails. Its express row has three dispatches with no measured outcomes; dropping it would preserve S's on-time numerator but undercount its roster.",
            "Chỉ tổng theo S lệch. Dòng dịch vụ nhanh ở S có ba đơn và không có số đo; bỏ dòng này không đổi số đúng hẹn nhưng làm thiếu tổng đơn.",
          ),
        ],
      },
      lang,
    ),
  ),
  b(
    "What lets a reviewer reconstruct the fleet on-time rate?",
    "Thông tin gì cho phép người kiểm tra tính lại tỷ lệ đúng hẹn toàn hệ thống?",
  ),
  [
    b(
      "Sum on-time and measured counts separately, then divide.",
      "Cộng riêng số đúng hẹn và số có số đo rồi chia.",
    ),
    b(
      "Average each label on the displayed chart.",
      "Lấy trung bình các nhãn tỷ lệ trên biểu đồ.",
    ),
    b(
      "Ignore every row whose on-time rate is undefined, including its roster.",
      "Bỏ mọi dòng chưa tính được tỷ lệ đúng hẹn, kể cả tổng đơn của dòng đó.",
    ),
  ],
  { correct: 0, minutes: 37 },
);
