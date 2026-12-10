import { baLesson, baPractice, t } from "./model";

export const enterpriseEvidence = [
  baLesson({
    key: "separate-volume-and-mix-in-segmented-results",
    title: t(
      "Compare process performance within comparable groups",
      "So hiệu quả quy trình trong các nhóm tương đồng",
    ),
    minutes: 24,
    concept: t(
      "An overall rate is a weighted average of group rates, weighted by each group's denominator. A change in the mix of easy and difficult work can raise the overall rate even when no group's own rate improves. The overall result still describes the workload served; it cannot by itself identify improvement in the process.",
      "Tỷ lệ chung là bình quân các tỷ lệ nhóm, với trọng số theo số hồ sơ trong từng nhóm. Nếu đợt sau có nhiều hồ sơ dễ hơn, tỷ lệ chung có thể tăng dù trong từng nhóm không làm tốt hơn. Tỷ lệ chung vẫn mô tả kết quả đã phục vụ, nhưng riêng nó chưa cho biết quy trình có tiến bộ không.",
    ),
    method: t(
      "Report totals and group rates with the same eligibility and cutoff. If the mix changed, recompute both periods at one fixed mix. Also inspect whether the change altered how cases were classified. A consistent definition matters more than making the two tables look alike.",
      "Báo cả tỷ lệ chung lẫn tỷ lệ nhóm, với cùng điều kiện chọn hồ sơ và cách chốt. Nếu cơ cấu thay đổi, tính lại hai đợt theo một cơ cấu cố định. Kiểm luôn cách xếp loại có đổi theo quy trình mới không. Cùng định nghĩa quan trọng hơn hai bảng trông giống nhau.",
    ),
    worked: t(
      "Baseline: 27 of 30 straightforward claims and 35 of 70 exceptions were timely (62/100). Pilot: 63 of 70 straightforward and 15 of 30 exceptions were timely (78/100). Rates inside each group stayed 90% and 50%. At the baseline mix, pilot performance is 0.3×90% + 0.7×50% = 62%. The 16-point headline gain is explained by the mix in this comparison; neither group shows an observed gain.",
      "Trước thử: đúng hạn 27/30 hồ sơ thường và 35/70 hồ sơ ngoại lệ, tổng 62/100. Khi thử: đúng hạn 63/70 hồ sơ thường và 15/30 hồ sơ ngoại lệ, tổng 78/100. Tỷ lệ từng nhóm vẫn là 90% và 50%. Dùng cơ cấu cũ cho đợt thử: 0,3×90% + 0,7×50% = 62%. Trong phép so này, cơ cấu giải thích toàn bộ mức tăng 16 điểm phần trăm; chưa thấy nhóm nào tiến bộ.",
    ),
    variation: t(
      "If a new intake rule recategorizes old exceptions as straightforward, verify the grouping using fixed evidence such as the original document count. Comparing renamed categories can mislead even with the same weights.",
      "Nếu quy định mới xếp một số ngoại lệ cũ thành hồ sơ thường, hãy kiểm lại cách chia nhóm bằng chứng cứ không đổi, chẳng hạn số chứng từ ban đầu. Gán trọng số giống nhau cũng không cứu được phép so nếu ý nghĩa nhóm đổi.",
    ),
    practice: [
      t(
        "Both periods achieve 80% for ordinary and 40% for special files. The ordinary share rises from 50% to 75%. Compute the two headlines and compare at the original mix.",
        "Cả hai đợt đều đạt 80% ở hồ sơ thường và 40% ở hồ sơ đặc biệt. Tỷ trọng hồ sơ thường tăng từ 50% lên 75%. Tính tỷ lệ chung hai đợt rồi so theo cơ cấu ban đầu.",
      ),
      t(
        "The headlines are 60% and 70%. At 50/50 both are 60%. Report the changed workload mix, not a 10-point process gain.",
        "Tỷ lệ chung là 60% và 70%. Đặt cùng cơ cấu 50/50 thì cả hai là 60%. Báo thay đổi cơ cấu, không kết luận quy trình tốt hơn 10 điểm.",
      ),
    ],
    check: [
      t(
        "The overall on-time rate rises while every stable group rate is unchanged. What should you inspect first?",
        "Tỷ lệ chung tăng nhưng các nhóm định nghĩa nhất quán đều không đổi. Nên kiểm gì trước?",
      ),
      t(
        "How the weights or group sizes changed.",
        "Trọng số hoặc số hồ sơ mỗi nhóm đã đổi thế nào.",
      ),
      t(
        "Whether the overall numerator can replace every group numerator.",
        "Có thể lấy tử số chung thay tử số từng nhóm không.",
      ),
      t(
        "Whether the new screen has a different colour.",
        "Màn hình mới có đổi màu không.",
      ),
    ],
  }),
  baLesson({
    key: "reconcile-same-claim-across-sources",
    title: t(
      "Reconcile handoffs without double-counting retries",
      "Đối chiếu bàn giao mà không đếm lặp lần gửi lại",
    ),
    minutes: 24,
    concept: t(
      "One claim can produce several events. The grain is what one row represents. Count distinct claims for service coverage but count valid repeated contact events for workload when each requires staff effort. Neither duplicate-looking text nor a same-day timestamp tells you which records are the same.",
      "Một hồ sơ có thể phát sinh nhiều sự kiện. Trước khi đếm, xác định mỗi dòng đại diện cho một hồ sơ hay một lần thao tác. Đo độ bao phủ thì đếm hồ sơ không lặp; đo công xử lý thì có thể cần đếm từng lần liên hệ thực sự tốn công. Nội dung giống nhau hay cùng ngày chưa nói hai dòng có phải một bản ghi hay không.",
    ),
    method: t(
      "Agree the key at each level: claim ID for cases, event ID for attempts to send, and a receipt tied to that claim for accepted handoffs. Flag missing keys rather than inventing one. Compare sent claims against accepted claims in both directions and keep retries in the workload ledger.",
      "Thống nhất mã theo từng cấp: mã hồ sơ để đếm hồ sơ, mã sự kiện để đếm lượt gửi và xác nhận gắn mã hồ sơ để kiểm bàn giao đã nhận. Đánh dấu mã thiếu, đừng tự đặt cho khớp. So danh sách đã chuyển với đã nhận theo cả hai chiều, và giữ các lượt gửi lại trong sổ theo dõi công.",
    ),
    worked: t(
      "Intake sends R-4 twice and R-5 once. Review accepts R-4 and logs R-6, which was accepted from an older batch not in today's report. There are three send events, two distinct claims sent and one matched claim. R-5 needs a handoff check. R-6 needs batch reconciliation, not automatic deletion. Reporting two accepts out of two sends wrongly treats unrelated R-6 as evidence for R-5.",
      "Tiếp nhận gửi R-4 hai lần và R-5 một lần. Nhóm xét nhận R-4 và ghi R-6 thực ra thuộc đợt trước, không nằm trong báo cáo hôm nay. Có ba lượt gửi, hai hồ sơ được chuyển và một hồ sơ khớp. Cần kiểm bàn giao R-5. R-6 cần đối chiếu theo đợt, không xóa tự động. Báo nhận hai trên hai là lấy R-6 làm bằng chứng cho R-5 dù chúng không liên quan.",
    ),
    variation: t(
      "If R-4's second message contains corrected proof, both sends should remain in the event history. Still count one claim and require the reviewer to confirm which version was accepted.",
      "Nếu lần hai của R-4 có chứng từ đã sửa, giữ cả hai lượt gửi trong lịch sử. Vẫn đếm một hồ sơ và yêu cầu người xét xác nhận đã nhận bản nào.",
    ),
    practice: [
      t(
        "Sent IDs are A9, A9, A10, A11. Accepted IDs are A9, A11, A15. State the number of send events, distinct sent claims and unmatched IDs on both sides.",
        "Mã đã chuyển: A9, A9, A10, A11. Mã đã nhận: A9, A11, A15. Đếm lượt chuyển, số hồ sơ không lặp và nêu mã không khớp ở hai phía.",
      ),
      t(
        "Four events; three distinct claims sent. A10 was sent but not found accepted. A15 was accepted but not found among these sends.",
        "Có bốn lượt chuyển; ba hồ sơ không lặp. A10 đã chuyển nhưng chưa thấy nhận. A15 đã nhận nhưng không nằm trong danh sách chuyển này.",
      ),
    ],
    check: [
      t(
        "One claim generates two distinct send events. How many claims contribute to coverage?",
        "Một hồ sơ có hai lượt gửi khác nhau. Đo độ bao phủ thì tính mấy hồ sơ?",
      ),
      t("One claim.", "Một hồ sơ."),
      t("Two claims.", "Hai hồ sơ."),
      t(
        "Zero until both events have separate claim IDs.",
        "Không hồ sơ nào cho đến khi hai lượt có mã hồ sơ riêng.",
      ),
    ],
  }),
  baLesson({
    key: "audit-the-enterprise-pilot-in-a-worksheet",
    title: t(
      "Audit timeliness and the document-check guardrail in a spreadsheet",
      "Dùng bảng tính kiểm đúng hạn và việc giữ bước kiểm chứng từ",
    ),
    minutes: 38,
    workshop: true,
    concept: t(
      "A pilot needs a primary outcome and a separate rule for unacceptable losses. A higher timely-outcome rate does not compensate for a required document check going missing. In this pilot those metrics have different denominators: due eligible claims for timeliness, all decided eligible claims for the check.",
      "Đợt thử cần một kết quả chính và một điều kiện riêng về rủi ro không chấp nhận được. Tỷ lệ đúng hạn cao lên không bù được việc thiếu bước kiểm bắt buộc. Hai chỉ số ở đây có mẫu số khác nhau: đúng hạn tính trên hồ sơ đủ điều kiện đã đến hạn; giữ bước kiểm tính trên mọi hồ sơ đủ điều kiện đã ra quyết định.",
    ),
    method: t(
      "Import the [synthetic pilot CSV](" +
        baPractice +
        "/enterprise-service-pilot.csv). Each row is one claim. Minutes are on a common clock within each period; both periods are evaluated at minute 60. Filter to `scope = standard`. A blank decision means not yet decided. With a filter or separate columns, mark (a) due by 60, (b) due and decided by its own deadline, (c) decided by 60, and (d) decided by 60 with `check_recorded = 0`. Blank decisions must not be treated as zero. Compare ratios after checking the counts.",
      "Mở [CSV dữ liệu thử giả định](" +
        baPractice +
        "/enterprise-service-pilot.csv) bằng bảng tính. Mỗi dòng là một hồ sơ. Các mốc phút dùng chung một đồng hồ trong mỗi đợt; cả hai đợt chốt ở phút 60. Lọc `scope = standard`. Ô quyết định trống nghĩa là chưa quyết định. Dùng bộ lọc hoặc cột cờ để xác định: (a) đã đến hạn ở phút 60; (b) đã đến hạn và có quyết định không muộn hơn hạn riêng; (c) đã ra quyết định đến phút 60; (d) đã ra quyết định đến phút 60 nhưng `check_recorded = 0`. Không coi ô quyết định trống là 0. Kiểm số đếm trước khi chia.",
    ),
    worked: t(
      "| Period | Due standard claims | On time | Decided by cutoff | Missing check among decided |\n| --- | ---: | ---: | ---: | ---: |\n| Baseline | 5 | 3 | 4 | 0 |\n| Pilot | 5 | 4 | 4 | 1 |\n\nP03 is timely (decision 39, due 44) but its check is not recorded. P04 is still open and overdue, while P05 is still open but not due. On-time moves from 60% to 80%. The missing-check rate moves from 0/4 to 1/4, so a zero-missing requirement fails. Hold expansion and trace P03 before drawing a conclusion about why it happened.",
      "| Đợt | Hồ sơ thường đã đến hạn | Đúng hạn | Đã quyết ở mốc chốt | Thiếu ghi nhận kiểm trong số đã quyết |\n| --- | ---: | ---: | ---: | ---: |\n| Trước thử | 5 | 3 | 4 | 0 |\n| Khi thử | 5 | 4 | 4 | 1 |\n\nP03 đúng hạn (quyết ở phút 39, hạn 44) nhưng không có ghi nhận kiểm. P04 còn mở và đã quá hạn; P05 còn mở nhưng chưa đến hạn. Đúng hạn tăng từ 60% lên 80%. Tỷ lệ thiếu kiểm đổi từ 0/4 thành 1/4 nên không đạt yêu cầu không được thiếu trường hợp nào. Chưa mở rộng; truy lại P03 trước khi kết luận nguyên nhân.",
    ),
    variation: t(
      "If the signed check for P03 is found in an approved source, reconcile its reference and rerun the report. Do not silently replace a zero with one or assert the check did not happen solely because the export lacks it.",
      "Nếu tìm được xác nhận đã ký của P03 ở nguồn được chấp nhận, đối chiếu mã chứng từ rồi chạy lại báo cáo. Không tự đổi 0 thành 1; cũng không kết luận chưa kiểm chỉ vì tệp xuất thiếu bằng chứng.",
    ),
    practice: [
      t(
        "Repeat at minute 45 for the standard cases. Report both rates per period and explain whether the pilot is eligible for expansion.",
        "Tính lại ở mốc phút 45 cho hồ sơ thường. Báo hai tỷ lệ mỗi đợt và giải thích đợt thử có được mở rộng không.",
      ),
      t(
        "Baseline: due C01–C03; 1/3 timely; 0/3 missing check among decisions. Pilot: due P01–P03; 3/3 timely; 1/3 missing check among decisions. P03 still breaches the guardrail; do not expand.",
        "Trước thử: C01–C03 đã đến hạn; 1/3 đúng hạn; thiếu kiểm 0/3 trong số đã quyết. Khi thử: P01–P03 đã đến hạn; 3/3 đúng hạn; thiếu kiểm 1/3 trong số đã quyết. P03 vẫn vi phạm điều kiện; chưa mở rộng.",
      ),
    ],
    check: [
      t(
        "At minute 60, why is P05 excluded from timeliness?",
        "Ở phút 60, vì sao P05 không vào mẫu số đúng hạn?",
      ),
      t(
        "Its deadline is minute 73, which has not arrived.",
        "Hạn của P05 là phút 73, lúc chốt vẫn chưa đến.",
      ),
      t("All open cases should be excluded.", "Mọi hồ sơ còn mở đều bị loại."),
      t(
        "A missing check always excludes a claim from timeliness.",
        "Thiếu ghi nhận kiểm là loại khỏi tỷ lệ đúng hạn.",
      ),
    ],
  }),
];
